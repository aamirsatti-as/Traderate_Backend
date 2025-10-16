import { Request, Response } from 'express';
import config from '../../mikro-orm.config';
import { createUser, loginUser } from '../services/authService'
import { MikroORM } from '@mikro-orm/mongodb';
import { ApiError } from '../utils/apiError';
import { OAuth2Client } from "google-auth-library";
import { signupSchema } from '../validations/userValidation';
import { findUserByEmail } from '../services/authService';
import { TokenPayload } from 'google-auth-library';
import { generateToken } from '../middleware/authorization';
import { PROVIDERS } from '../resources/constants';
const client = new OAuth2Client("YOUR_GOOGLE_CLIENT_ID");
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.status(200).json({
      message: 'Login successful',
      data: result,
      success: true,
    });
  } catch (err) {
    console.error('Create User Error:', err);
    if (err instanceof ApiError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    res.status(500).json({ error: 'Failed to login' });
  }
};

const signup = async (req: Request, res: Response) => {
  try {
    const { error, value } = signupSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const message = error.details.map((detail) => detail.message).join(', ');
      return res.status(400).json({
        message,
        success: false,
      });
    }
    const user = await createUser(value);
    res.status(201).json({ user, success: true });
  } catch (err) {
    console.error('Create User Error:', err);
    if (err instanceof ApiError) {
      return res.status(err.statusCode).json({ error: err.message, success: false });
    }
    res.status(500).json({ error: 'Failed to create user', success: false });
  }
};

const googleLogin = async (req: Request, res: Response) => {
  const { token } = req.body;
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: "68915627063-4mtf7p2kc0qdv5ign1blhv9unefusr92.apps.googleusercontent.com",
    });

    // const payload = ticket.getPayload();
    const payload = ticket.getPayload() as TokenPayload;
    const { email, name, picture } = payload;
    if (!email || !name) {
      return res.send(400).json({ success: false, message: "Invalid Google token payload" })
    }
    let user = await findUserByEmail(email)
    if (!user) {
      // Create user without password
      const createUserPayload = {
        email,
        // password: 'aamir321',
        name,
        image: picture,
        provider: PROVIDERS.GOOGLE,
        user_type: "REGULAR"
      }
      user = await createUser(createUserPayload);
    }
    const jwtToken = generateToken({
      userId: user._id,
      email: user.email,
      name: user.name,
    });
    const { password, ...rest } = user;
    res.json({
      message: "Login successful",
      token: jwtToken,
      user: rest,
    });
  } catch (err) {
    console.error("Token verification failed", err);
    return res.status(401).json({ message: "Invalid Google token" });
  }
}

module.exports = {
  login,
  signup,
  googleLogin
};