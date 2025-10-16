import { ObjectId } from '@mikro-orm/mongodb';

declare global {
  namespace Express {
    interface UserPayload {
      _id: ObjectId | string;
      email: string;
      name: string;
      // add more user props if needed
    }

    interface Request {
      user?: UserPayload;
    }
  }
}

export {};
