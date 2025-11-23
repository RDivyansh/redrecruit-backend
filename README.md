# Recruitment Backend (Express + Prisma)

## Quick start

1. Copy `.env.example` to `.env` and set JWT secrets:
   ```
   cp .env.example .env
   ```

2. Install:
   ```
   npm install
   ```

3. Generate Prisma client:
   ```
   npx prisma generate
   ```

4. Run migrations and seed (will run against DATABASE_URL):
   ```
   npx prisma migrate dev --name init
   npm run seed
   ```

5. Start dev server:
   ```
   npm run dev
   ```

DATABASE_URL in `.env.example`:
postgresql://neondb_owner:@ep-icy-pond-admkaz3c-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

Seed accounts:
- admin@example.com / AdminPass123!
- candidate@example.com / CandidatePass123!

