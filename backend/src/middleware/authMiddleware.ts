import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { env } from '../config/env';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const token = auth.split(' ')[1];
  const decoded = jwt.verify(token, env.jwtSecret) as { id: string };
  const user = await User.findById(decoded.id).select('-password');

  if (!user || user.isBlocked) {
    res.status(401);
    throw new Error('Invalid or blocked user');
  }

  req.user = user;
  next();
};

export const authorize = (...roles: string[]) => (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || !roles.includes(req.user.role)) {
    res.status(403);
    throw new Error('Access denied');
  }
  next();
};
