import nodemailer from 'nodemailer';

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass || pass === 'your_16_char_app_password') {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  });
}

export async function sendNotificationEmail({ subject, text, html, replyTo }) {
  const transporter = createTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP credentials not configured' };
  }

  const recipient = process.env.NOTIFY_EMAIL || 'contact.sstechvision@gmail.com';
  await transporter.sendMail({
    from: `"SS TechVision Leads" <${process.env.SMTP_USER}>`,
    to: recipient,
    replyTo,
    subject,
    text,
    html,
  });

  return { sent: true };
}

export async function notifyWhatsAppWebhook(payload) {
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (!webhookUrl) {
    return { sent: false, reason: 'WHATSAPP_WEBHOOK_URL not configured' };
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return { sent: response.ok, status: response.status };
}
