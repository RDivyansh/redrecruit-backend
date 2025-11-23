import jwt from 'jsonwebtoken';
export const signAccess = (payload:{[k:string]:any}) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET || 'dev_access', { expiresIn: '15m' });
};
export const signRefresh = (payload:{[k:string]:any}) => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET || 'dev_refresh', { expiresIn: '7d' });
};
export const verifyAccess = (token:string) => jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'dev_access');
export const verifyRefresh = (token:string) => jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'dev_refresh');
