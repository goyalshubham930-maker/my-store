import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const generateToken = (id: string, role: string) =>
  jwt.sign({ id, role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn as any });
