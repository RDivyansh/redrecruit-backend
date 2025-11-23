import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';
const router = Router();

router.get('/me/applications', requireAuth, async (req:any, res) => {
  const userId = req.user.sub;
  const apps = await prisma.application.findMany({ where: { userId }, include: { job: true }, orderBy: { appliedAt: 'desc' }});
  res.json({ applications: apps });
});

export default router;
