import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create a transporter
// For development, we can use Ethereal or just console.log if no creds are provided
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendEmail = async (to: string, subject: string, text: string, html?: string) => {
    try {
        if (!process.env.SMTP_USER) {
            console.log(`[MOCK EMAIL] To: ${to}, Subject: ${subject}, Text: ${text}`);
            return { messageId: 'mock-id' };
        }

        const info = await transporter.sendMail({
            from: process.env.SMTP_FROM || '"Notification System" <no-reply@example.com>',
            to,
            subject,
            text,
            html: html || text,
        });

        console.log('Message sent: %s', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};
