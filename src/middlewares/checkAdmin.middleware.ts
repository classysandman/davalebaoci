import type { Request, Response, NextFunction } from 'express';

export function checkAdmin(req: Request, res: Response, next: NextFunction) {
  const role = req.headers['role'];

  if (role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden: admin role required' });
  }

  next();
}