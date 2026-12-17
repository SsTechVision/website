import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getPool, initDatabase } from './db.js';
import { sendNotificationEmail, notifyWhatsAppWebhook } from './mailer.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      const normalized = origin ? origin.replace(/\/+$/, '') : '';
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin not allowed by CORS: ${origin}`));
    },
  })
);
app.use(express.json({ limit: '100kb' }));

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

app.get('/api/health', async (_req, res) => {
  try {
    await getPool().query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (error) {
    res.status(503).json({
      ok: false,
      database: 'disconnected',
      message: error.message,
    });
  }
});

app.post('/api/inquiries', async (req, res) => {
  const { name, email, phone, service, budget, description } = req.body || {};

  if (
    !name?.trim() ||
    !isValidEmail(email) ||
    !phone?.trim() ||
    phone.replace(/\D/g, '').length < 8 ||
    !service?.trim() ||
    !budget?.trim() ||
    !description?.trim() ||
    description.trim().length < 10
  ) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in all required fields with valid details.',
    });
  }

  try {
    const cleanData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: service.trim(),
      budget: budget.trim(),
      description: description.trim(),
    };

    const [result] = await getPool().execute(
      `INSERT INTO inquiries (name, email, phone, service, budget, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        cleanData.name,
        cleanData.email,
        cleanData.phone,
        cleanData.service,
        cleanData.budget,
        cleanData.description,
      ]
    );

    const emailResult = await sendNotificationEmail({
      subject: `New Project Inquiry: ${cleanData.service} — ${cleanData.name}`,
      replyTo: cleanData.email,
      text: [
        `Name: ${cleanData.name}`,
        `Email: ${cleanData.email}`,
        `Phone: ${cleanData.phone}`,
        `Service: ${cleanData.service}`,
        `Budget: ${cleanData.budget}`,
        `Description:\n${cleanData.description}`,
      ].join('\n'),
      html: `
        <h2>New Project Inquiry — SS TechVision</h2>
        <p><strong>Name:</strong> ${cleanData.name}</p>
        <p><strong>Email:</strong> ${cleanData.email}</p>
        <p><strong>Phone:</strong> ${cleanData.phone}</p>
        <p><strong>Service:</strong> ${cleanData.service}</p>
        <p><strong>Budget:</strong> ${cleanData.budget}</p>
        <p><strong>Description:</strong><br/>${cleanData.description.replace(/\n/g, '<br/>')}</p>
      `,
    }).catch((err) => ({ sent: false, error: err.message }));

    const whatsappResult = await notifyWhatsAppWebhook({
      type: 'inquiry',
      leadId: result.insertId,
      ...cleanData,
    }).catch((err) => ({ sent: false, error: err.message }));

    return res.status(201).json({
      ok: true,
      id: result.insertId,
      notifications: {
        email: emailResult.sent,
        whatsappWebhook: whatsappResult.sent,
      },
      message: 'Your project inquiry has been saved successfully.',
    });
  } catch (error) {
    console.error('Error saving inquiry:', error);
    return res.status(500).json({
      ok: false,
      error: 'Unable to save inquiry right now. Please try WhatsApp or email directly.',
    });
  }
});

app.post('/api/audits', async (req, res) => {
  const { businessName, websiteUrl, phone, focusAreas } = req.body || {};

  if (!businessName?.trim() || !phone?.trim() || phone.replace(/\D/g, '').length < 8) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide your business name and a valid phone/WhatsApp number.',
    });
  }

  try {
    const cleanFocus = Array.isArray(focusAreas) && focusAreas.length > 0
      ? focusAreas.join(', ')
      : 'General Audit';

    const cleanData = {
      businessName: businessName.trim(),
      websiteUrl: websiteUrl?.trim() || null,
      phone: phone.trim(),
      focusAreas: cleanFocus,
    };

    const [result] = await getPool().execute(
      `INSERT INTO audits (business_name, website_url, phone, focus_areas)
       VALUES (?, ?, ?, ?)`,
      [cleanData.businessName, cleanData.websiteUrl, cleanData.phone, cleanData.focusAreas]
    );

    const emailResult = await sendNotificationEmail({
      subject: `Free Site Audit Request: ${cleanData.businessName}`,
      text: [
        `Business: ${cleanData.businessName}`,
        `Website URL: ${cleanData.websiteUrl || 'Not provided'}`,
        `Phone / WhatsApp: ${cleanData.phone}`,
        `Focus Areas: ${cleanData.focusAreas}`,
      ].join('\n'),
      html: `
        <h2>New Free Site Audit Request — SS TechVision</h2>
        <p><strong>Business:</strong> ${cleanData.businessName}</p>
        <p><strong>Website URL:</strong> ${cleanData.websiteUrl || 'Not provided'}</p>
        <p><strong>Phone / WhatsApp:</strong> ${cleanData.phone}</p>
        <p><strong>Focus Areas:</strong> ${cleanData.focusAreas}</p>
      `,
    }).catch((err) => ({ sent: false, error: err.message }));

    const whatsappResult = await notifyWhatsAppWebhook({
      type: 'audit',
      auditId: result.insertId,
      ...cleanData,
    }).catch((err) => ({ sent: false, error: err.message }));

    return res.status(201).json({
      ok: true,
      id: result.insertId,
      notifications: {
        email: emailResult.sent,
        whatsappWebhook: whatsappResult.sent,
      },
      message: 'Your audit request has been received.',
    });
  } catch (error) {
    console.error('Error saving audit request:', error);
    return res.status(500).json({
      ok: false,
      error: 'Unable to submit audit request right now. Please try WhatsApp directly.',
    });
  }
});

initDatabase()
  .then(() => {
    console.log('MySQL connected and tables verified.');
  })
  .catch((err) => {
    console.warn('MySQL initialization skipped/failed (check server/.env):', err.message);
  });

app.listen(PORT, () => {
  console.log(`SS TechVision API running on http://localhost:${PORT}`);
});
