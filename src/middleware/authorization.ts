import { ObjectId } from '@mikro-orm/mongodb';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
interface UserPayload {
  userId: ObjectId;
  email: string;
  name: string;
}

// Extend Express Request to include `user`
declare module 'express-serve-static-core' {
  interface Request {
    user?: UserPayload;
  }
}

export const generateToken = (payload: UserPayload) => {
  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });
};


// export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
//   const authHeader = (req.headers['authorization'] || req.headers['Authorization']) as string;

//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ message: 'Unauthorized: No token provided', success: false });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserPayload;
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(403).json({ message: 'Forbidden: Invalid or expired token', success: false });
//   }
// };

export const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    console.log('deco ',decoded)
    req.user = decoded as any; // See step 2 for typing `req.user`
    next(); // ✅ Only call next if all checks pass
  } catch (err) {
    res.status(403).json({ message: 'Invalid token' });
  }
};
