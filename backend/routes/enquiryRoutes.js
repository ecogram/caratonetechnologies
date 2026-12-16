import express from 'express';
import nodemailer from 'nodemailer';
import Enquiry, { ALLOWED_SERVICES } from '../models/Enquiry.js';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

function sanitizeText(value) {
  return String(value ?? '').replace(/[<>]/g, '').trim();
}

async function sendNotificationEmail(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECEIVER_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Caratone Website" <${SMTP_USER}>`,
    to: CONTACT_RECEIVER_EMAIL || SMTP_USER,
    replyTo: enquiry.email,
    subject: `New Enquiry: ${enquiry.service} - ${enquiry.name}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Service: ${enquiry.service}`,
      '',
      'Message:',
      enquiry.message,
    ].join('\n'),
  });

  return true;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, service, message, website } = req.body || {};

    // Honeypot check: bots often fill hidden fields
    if (website) {
      return res.status(200).json({
        success: true,
        message: 'Thank you for reaching out. We will get back to you soon.',
      });
    }

    const cleanName = sanitizeText(name);
    const cleanEmail = sanitizeText(email).toLowerCase();
    const cleanPhone = sanitizeText(phone);
    const cleanService = ALLOWED_SERVICES.includes(service) ? service : 'General Enquiry';
    const cleanMessage = sanitizeText(message);

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (name, email, phone, and message).',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const payload = {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      service: cleanService,
      message: cleanMessage,
    };

    let savedEnquiry = null;
    if (getDbStatus()) {
      savedEnquiry = await Enquiry.create(payload);
    }

    let emailSent = false;
    try {
      emailSent = await sendNotificationEmail(payload);
    } catch (mailError) {
      console.warn('Email notification failed:', mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      data: {
        id: savedEnquiry?._id || null,
        persisted: Boolean(savedEnquiry),
        emailSent,
      },
    });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while submitting your enquiry. Please try again.',
    });
  }
});

router.get('/', async (_req, res) => {
  if (!getDbStatus()) {
    return res.status(503).json({
      success: false,
      message: 'Database is not connected.',
      data: [],
    });
  }

  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(50);
    return res.json({ success: true, data: enquiries });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch enquiries.' });
  }
});

export default router;
