import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User.model';

// In TypeScript, we extend the Express Request object and 
// add a property called 'user' to it
declare global {
  namespace Express {
    interface Request {
      user?: IUser; // 'user' may or may not be present
    }
  }
}

const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction // <-- "Next" function
) => {
  let token;

  // 1. Checking if the user is sending the 'Authorization' header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Extracting only the token from 'Bearer <token>'
      token = req.headers.authorization.split(' ')[1];

      // 3.Verifying Token (using Login Secret)
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      // 4.Retrieve user from DB using ID in Token
    // (We only retrieve details other than password)
      const user = await User.findById(decoded.id).select('-password');

      if (!user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      // 5. Associating the user details with the req object
// (So that the next Controller can use this 'user' information)
      req.user = user;

      //6. All is well! Allowing you to move on to the next Middleware or Controller
      next();

    } catch (error) {
      console.error('Token verification failed:', error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // 1a.If there is no Token
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export default authMiddleware;