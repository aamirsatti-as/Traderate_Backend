import bcrypt from 'bcrypt'
import { getEm } from '../orm';
import { User } from '../models/userModel';
import { ApiError } from '../utils/apiError';
import jwt from 'jsonwebtoken';
import { generateToken } from '../middleware/authorization';
import { PROVIDERS } from '../resources/constants';

// const userStorage = require('../models/userStorage')
const generateHash = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const findUserByEmail = async (email: string) => {
  const em = getEm();
  const user = await em.findOne(User, { email });
  return user;
};


export const createUser = async ({ email, password, username, provider = PROVIDERS.LOCAL, ...rest }: {
  password?: string;
  email: string;
  provider?: string
  image?: string
  username?: string
  // user_type?:string
}) => {
  const em = getEm();

  const existingUser = await em.findOne(User, { email });
  if (existingUser) {
    throw new ApiError('User with this email already exists', 409);
  }

  if (username) {
    const existingUsername = await em.findOne(User, { username });
    if (existingUsername) {
      throw new ApiError('Username is already taken', 409);
    }
  }

  // const hashedPassword = await generateHash(password);
  let hashedPassword: string | null = null;
  if (provider != PROVIDERS.GOOGLE && password) {
    hashedPassword = await generateHash(password);
  }
  const user = new User();
  Object.assign(user, {
    email,
    password: hashedPassword,
    username: username,
    provider,
    ...rest,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await em.persistAndFlush(user);
  return user;
};

export const loginUser = async (email: string, password: string) => {
  const em = getEm();
  const user = await em.findOne(User, { email });
  if (!user) {
    throw new ApiError('User not Found', 404);
  }

  if (user.provider === PROVIDERS.GOOGLE) {
    throw new ApiError('Email registered to login with google only', 400);
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {

    throw new ApiError('Invalid password', 401);
  }
  const token = generateToken({
    userId: user._id,
    email: user.email,
    name: user.name,
  });

  return {
    token,
    user
  };
};
