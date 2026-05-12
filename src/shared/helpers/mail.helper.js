import nodemailer from 'nodemailer';
import { env } from '../../config/env.js';

const transporter = nodemailer.createTransport({
  host: env.smtpHost || 'smtp.gmail.com',
  port: env.smtpPort || 587,
  secure: false,
  auth: {
    user: env.smtpUser,
    pass: env.smtpPass
  }
});

export const sendRecoveryCodeEmail = async ({ to, nombre, codigo }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <h2>Recuperación de contraseña</h2>
      <p>Hola ${nombre},</p>
      <p>Tu código de recuperación es:</p>
      <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; margin: 16px 0;">
        ${codigo}
      </div>
      <p>Este código vence en pocos minutos.</p>
      <p>Si no solicitaste este cambio, ignora este correo.</p>
    </div>
  `;

  await transporter.sendMail({
    from: env.mailFrom,
    to,
    subject: 'Código de recuperación de contraseña',
    html
  });
};

export const sendBitacoraReportEmail = async ({ to, csvContent, fileName }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <h2>Reporte de Auditoría - Bitácora</h2>
      <p>Se adjunta el reporte de la bitácora solicitado en formato CSV.</p>
      <p>Este archivo puede ser abierto directamente en Excel.</p>
      <br>
      <p>Saludos,<br>Sistema QuickStore</p>
    </div>
  `;

  await transporter.sendMail({
    from: env.mailFrom,
    to,
    subject: `Reporte de Bitácora - ${new Date().toLocaleDateString()}`,
    html,
    attachments: [
      {
        filename: fileName,
        content: csvContent
      }
    ]
  });
};