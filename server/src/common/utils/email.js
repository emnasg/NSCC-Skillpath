import nodemailer from 'nodemailer';
import { logger } from '../../config/logger.js';

/**
 * Email service utility using nodemailer with Google SMTP
 */

/**
 * Create nodemailer transporter
 * Uses Google SMTP if configured, otherwise falls back to logging
 */
const createTransporter = () => {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  // If SMTP is not configured, return null (will log instead)
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    return null;
  }

  return nodemailer.createTransport({
    host: smtpHost,
    port: parseInt(smtpPort, 10),
    secure: smtpPort === '465', // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    // For Google SMTP, use TLS
    tls: {
      rejectUnauthorized: false, // Allow self-signed certificates (for local dev)
    },
  });
};

/**
 * Send email notification
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML email body
 * @param {string} options.text - Plain text email body (optional)
 */
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    const fromEmail = process.env.FROM_EMAIL || process.env.SMTP_USER;

    // If SMTP is not configured, log the email instead
    if (!transporter) {
      logger.info(
        {
          to,
          subject,
          emailBody: text || html,
          note: 'SMTP not configured - email logged instead of sent',
        },
        'Email notification (logged)'
      );
      return { success: true, logged: true };
    }

    // Send email via SMTP
    const info = await transporter.sendMail({
      from: fromEmail,
      to,
      subject,
      html,
      text: text || html, // Fallback to HTML if text not provided
    });

    logger.info(
      {
        to,
        subject,
        messageId: info.messageId,
      },
      'Email notification sent successfully'
    );

    return { success: true, messageId: info.messageId };
  } catch (error) {
    logger.error(
      {
        error: error.message,
        stack: error.stack,
        to,
        subject,
      },
      'Failed to send email'
    );
    // Don't throw error - email failures shouldn't break the main flow
    return { success: false, error: error.message };
  }
};

/**
 * Send handshake request notification email
 * @param {Object} options
 * @param {string} options.receiverEmail - Receiver's email
 * @param {string} options.receiverName - Receiver's name
 * @param {string} options.senderName - Sender's name
 * @param {string} options.message - Handshake message
 */
export const sendHandshakeRequestEmail = async ({
  receiverEmail,
  receiverName,
  senderName,
  message,
}) => {
  const subject = `New Handshake Request from ${senderName}`;
  const text = `Hello ${receiverName},\n\nYou have received a new handshake request from ${senderName}.\n\nMessage:\n${message}\n\nPlease log in to your account to view and respond to this request.\n\nBest regards,\nNSCC SkillPath Team`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">New Handshake Request</h2>
      <p>Hello ${receiverName},</p>
      <p>You have received a new handshake request from <strong>${senderName}</strong>.</p>
      <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p style="margin: 0; font-style: italic;">"${message}"</p>
      </div>
      <p>Please log in to your account to view and respond to this request.</p>
      <p>Best regards,<br>NSCC SkillPath Team</p>
    </div>
  `;

  return sendEmail({
    to: receiverEmail,
    subject,
    html,
    text,
  });
};

