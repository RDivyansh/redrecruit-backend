import { Router } from 'express';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcrypt';
import { signAccess, signRefresh } from '../lib/auth';
import cookie from 'cookie';

const router = Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'email & password required' });
  const exists = await prisma.user.findUnique({ where: { email } });
  if(exists) return res.status(400).json({ error: 'User exists' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, passwordHash }});
  res.json({ id: user.id, email: user.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email }});
  if(!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const access = signAccess({ sub: user.id, role: user.role });
  const refresh = signRefresh({ sub: user.id });
  res.setHeader('Set-Cookie', cookie.serialize('refreshToken', refresh, { httpOnly: true, path: '/api/auth', maxAge: 60*60*24*7 }));
  res.json({ accessToken: access, user: { id: user.id, name: user.name, email: user.email, role: user.role }});
});

router.post('/refresh', async (req, res) => {
  const cookies = cookie.parse(req.headers.cookie || '');
  const token = cookies.refreshToken;
  if(!token) return res.status(401).json({ error: 'No refresh token' });
  try{
    const payload:any = require('jsonwebtoken').verify(token, process.env.JWT_REFRESH_SECRET || 'dev_refresh');
    const user = await prisma.user.findUnique({ where: { id: payload.sub }});
    if(!user) return res.status(401).json({ error: 'Invalid token' });
    const access = signAccess({ sub: user.id, role: user.role });
    return res.json({ accessToken: access });
  }catch(e){
    return res.status(401).json({ error: 'Invalid refresh token' });
  }
});

export default router;
