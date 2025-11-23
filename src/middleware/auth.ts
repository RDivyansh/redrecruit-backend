import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
export function requireAuth(req:Request,res:Response,next:NextFunction){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.split(' ')[1];
  try{
    const payload:any = jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'dev_access');
    (req as any).user = payload;
    return next();
  }catch(e){
    return res.status(401).json({ error: 'Invalid token' });
  }
}
export function requireAdmin(req:Request,res:Response,next:NextFunction){
  const user:any = (req as any).user;
  if(!user || user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  return next();
}
