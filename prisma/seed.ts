import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main(){
  const adminPass = await bcrypt.hash('AdminPass123!', 10);
  const userPass = await bcrypt.hash('CandidatePass123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { name: 'Admin', email: 'admin@example.com', passwordHash: adminPass, role: 'admin' }
  });

  const user = await prisma.user.upsert({
    where: { email: 'candidate@example.com' },
    update: {},
    create: { name: 'Candidate', email: 'candidate@example.com', passwordHash: userPass, role: 'user' }
  });

  const job1 = await prisma.job.upsert({
    where: { id: 'job-1' },
    update: {},
    create: { id: 'job-1', title: 'Frontend Engineer', company: 'RedTech', location: 'Remote', type: 'Full-time', description: 'Build and maintain frontend apps', tags: ['React','Next.js'] }
  });

  await prisma.application.createMany({
    data: [
      { userId: user.id, jobId: job1.id, resumeUrl: '/uploads/sample-resume.pdf', resumeFilename: 'sample-resume.pdf', status: 'Applied' }
    ]
  });

  console.log('Seed done');
}

main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());
