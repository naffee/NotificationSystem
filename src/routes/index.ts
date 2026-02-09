import { Router } from 'express';
import { sendNotification } from '../controllers/notification.controller';
import { getPreferences, updatePreferences } from '../controllers/preference.controller';
import { apiLimiter } from '../middleware/rateLimit';

const router = Router();

/**
 * @swagger
 * /status:
 *   get:
 *     summary: Check system status
 *     tags: [System]
 *     responses:
 *       200:
 *         description: System is running
 */
router.get('/status', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
    });
});

/**
 * @swagger
 * /send-notification:
 *   post:
 *     summary: Send a notification
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - userId
 *               - data
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [email, in-app, push, sms]
 *               userId:
 *                 type: string
 *               data:
 *                 type: object
 *                 properties:
 *                   to:
 *                     type: string
 *                     description: Required for email
 *                   subject:
 *                     type: string
 *                     description: Required for email
 *                   text:
 *                     type: string
 *                     description: Required for email
 *                   message:
 *                     type: string
 *                     description: For in-app/push/sms
 *                   phoneNumber:
 *                     type: string
 *                     description: Optional override for SMS
 *     responses:
 *       202:
 *         description: Notification queued
 *       400:
 *         description: Bad Request
 */
router.post('/send-notification', apiLimiter, sendNotification);

/**
 * @swagger
 * /preferences/{userId}:
 *   get:
 *     summary: Get user preferences
 *     tags: [Preferences]
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User preferences
 *       404:
 *         description: Preferences not found
 */
router.get('/preferences/:userId', getPreferences);

/**
 * @swagger
 * /preferences:
 *   post:
 *     summary: Update user preferences
 *     tags: [Preferences]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - email
 *             properties:
 *               userId:
 *                 type: string
 *               email:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *               channels:
 *                 type: object
 *                 properties:
 *                   email:
 *                     type: boolean
 *                   inApp:
 *                     type: boolean
 *                   sms:
 *                     type: boolean
 *                   push:
 *                     type: boolean
 *     responses:
 *       200:
 *         description: Preferences updated
 */
router.post('/preferences', updatePreferences);

export default router;
