import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './routes/auth';
import jobsRoutes from './routes/jobs';
import adminRoutes from './routes/admin';
import usersRoutes from './routes/users';
import { ensureUploadsDir } from './utils/fs';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), process.env.UPLOADS_DIR || 'uploads')));

ensureUploadsDir();

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', usersRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
