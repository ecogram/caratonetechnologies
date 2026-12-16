import nodemailer from 'nodemailer';

export async function sendEnquiryNotification(enquiry) {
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
