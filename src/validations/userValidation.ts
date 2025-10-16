import Joi from 'joi';
import { UserType } from '../enums/types';

export const signupSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Invalid email format',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters',
    'any.required': 'Password is required',
  }),
  username: Joi.string().required().messages({
    'any.required': 'Username is required',
    'string.empty': 'Username is required',
  }),
  user_type: Joi.string()
    .valid(...Object.values(UserType))
    .required()
    .messages({
      'any.only': `User type must be one of: ${Object.values(UserType).join(', ')}`,
      'any.required': 'User type is required',
    }),
});
