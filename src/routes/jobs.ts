import { Router } from 'express';
import { prisma } from '../lib/prisma';
import multer from 'multer';
import path from 'path';
import { requireAuth } from '../middleware/auth';
const router = Router();

const uploadDir = process.env.UPLOADS_DIR || './uploads';
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_, file, cb) => {
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
    cb(null, `${unique}-${file.originalname}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 5*1024*1024 } });

router.get('/', async (req, res) => {
  const jobs = await prisma.job.findMany({ orderBy: { postedAt: 'desc' }});
  res.json({ jobs });
});

router.get('/:id', async (req, res) => {
  const job = await prisma.job.findUnique({ where: { id: req.params.id }});
  if(!job) return res.status(404).json({ error: 'Not found' });
  res.json(job);
});

router.post('/:id/apply', requireAuth, upload.single('resume'), async (req: any, res) => {
  const userId = (req as any).user.sub;
  const jobId = req.params.id;
  if(!req.file) return res.status(400).json({ error: 'Resume required' });
  const resumeUrl = `/uploads/${req.file.filename}`;
  const application = await prisma.application.create({
    data: { userId, jobId, resumeUrl, resumeFilename: req.file.originalname }
  });
  res.status(201).json(application);
});

export default router;
