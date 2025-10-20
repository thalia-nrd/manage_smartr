import dotenv from 'dotenv';

dotenv.config();

export const env = {
  PORT: process.env.PORT ?? '4000',
  SUPABASE_URL: process.env.SUPABASE_URL!,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  SUPABASE_BUCKET: process.env.SUPABASE_BUCKET ?? 'pdfs',
  SUPABASE_JWT_SECRET: process.env.SUPABASE_JWT_SECRET!,
  DATABASE_URL: process.env.DATABASE_URL ?? '',
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  MAIL_PROVIDER: process.env.MAIL_PROVIDER ?? 'nodemailer',
  FRONTEND_URL: process.env.FRONTEND_URL ?? 'http://localhost:3000',
};
