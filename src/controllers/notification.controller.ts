import { Request, Response } from 'express';
import { addNotificationJob } from '../services/queue.service';

export const sendNotification = async (req: Request, res: Response) => {
    try {
        const { type, userId, data } = req.body;

        if (!type || !userId || !data) {
            res.status(400).json({ error: 'Missing required fields: type, userId, data' });
            return;
        }

        await addNotificationJob(type, { type, userId, data });

        res.status(202).json({
            message: 'Notification queued successfully',
            details: { type, userId },
        });
    } catch (error) {
        console.error('Error sending notification:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
