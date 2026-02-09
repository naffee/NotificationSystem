import { Queue, Worker, QueueEvents } from 'bullmq';
import { redisConnection } from '../config/redis';

// Define queue names
export const NOTIFICATION_QUEUE = 'notification-queue';

// Create a new queue
export const notificationQueue = new Queue(NOTIFICATION_QUEUE, {
    connection: redisConnection,
});

// Queue Events (for tracking progress)
const queueEvents = new QueueEvents(NOTIFICATION_QUEUE, {
    connection: redisConnection,
});

queueEvents.on('completed', ({ jobId }) => {
    console.log(`Job ${jobId} completed!`);
});

queueEvents.on('failed', ({ jobId, failedReason }) => {
    console.error(`Job ${jobId} failed with reason: ${failedReason}`);
});

/**
 * Add a notification job to the queue
 * @param type - Notification type (email, in-app, push)
 * @param data - Payload for the notification
 * @param options - BullMQ job options
 */
export const addNotificationJob = async (type: string, data: any, options?: any) => {
    await notificationQueue.add(type, data, {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 1000,
        },
        removeOnComplete: true,
        removeOnFail: false,
        ...options,
    });
};
