import { Worker } from 'bullmq';
import { NOTIFICATION_QUEUE } from '../services/queue.service';
import { redisConnection } from '../config/redis';
import { sendEmail } from '../services/email.service';
import { sendSocketNotification } from '../services/socket.service';
import { sendSMS } from '../services/sms.service';
import UserPreference from '../models/preference.model';

const worker = new Worker(
    NOTIFICATION_QUEUE,
    async (job) => {
        if (!job) return;

        console.log(`Processing job ${job.id} of type ${job.name}`);

        const { type, userId, data } = job.data;

        // Check User Preferences
        const preference = await UserPreference.findOne({ userId });

        // If preferences exist, check if the specific channel is enabled
        // If no preferences, default to allowing (or denial based on requirement - here we assume allow if not set, or we could strict check)
        if (preference) {
            const channelEnabled = preference.channels[type as keyof typeof preference.channels];
            if (channelEnabled === false) {
                console.log(`Notification of type ${type} blocked for user ${userId} due to preferences.`);
                return;
            }
        }

        try {
            switch (job.name) {
                case 'email':
                    await sendEmail(data.to, data.subject, data.text, data.html);
                    break;
                case 'in-app':
                    sendSocketNotification(userId, data);
                    break;
                case 'sms':
                    // Ensure phone number exists in preferences (or passed in data, but preferences is safer source of truth)
                    if (!preference?.phoneNumber && !data.phoneNumber) {
                        console.error(`Status: Failed. Reason: No phone number for user ${userId}`);
                        break;
                    }
                    await sendSMS(preference?.phoneNumber || data.phoneNumber, data.message);
                    break;
                case 'push':
                    console.log(`[PUSH] Sending push notification to ${userId}`);
                    // Implement Push notification logic here
                    break;
                default:
                    console.warn(`Unknown notification type: ${job.name}`);
            }
        } catch (error: any) {
            console.error(`Failed to process job ${job.id}:`, error);
            throw error; // Let BullMQ handle retries
        }
    },
    {
        connection: redisConnection,
    }
);

worker.on('completed', (job) => {
    console.log(`Job ${job.id} has completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`Job ${job?.id} has failed with ${err.message}`);
});

export default worker;
