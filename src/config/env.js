import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 3000),
  dbHost: process.env.DB_HOST,
  dbPort: Number(process.env.DB_PORT || 5432),
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
  dbName: process.env.DB_NAME,
  dbSsl: process.env.DB_SSL || 'false',
  jwtSecret: process.env.JWT_SECRET || '10346505-967d-478a-aa7e-0945012138bfa4c080c4-46c6-420e-89ae-45d0bb8e657c',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',

  smtpHost: process.env.SMTP_HOST,
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  mailFrom: process.env.MAIL_FROM ,
  recoveryCodeMinutes: Number(process.env.RECOVERY_CODE_MINUTES || 15)

};