import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, requireAdmin } from '../middleware/auth';
const router = Router();

router.get('/applications', requireAuth, requireAdmin, async (req, res) => {
  const apps = await prisma.application.findMany({ include: { user: true, job: true }, orderBy: { appliedAt: 'desc' }});
  res.json({ applications: apps });
});

router.put('/applications/:id/status', requireAuth, requireAdmin, async (req: any, res) => {
  const { status, notes } = req.body;
  const app = await prisma.application.update({ where: { id: req.params.id }, data: { status, notes }});
  res.json(app);
});

router.post('/jobs', requireAuth, requireAdmin, async (req, res) => {
  const { title, company, location, type, description, tags } = req.body;
  const job = await prisma.job.create({ data: { title, company, location, type, description, tags }});
  res.status(201).json(job);
});

export default router;
