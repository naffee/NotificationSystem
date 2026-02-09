import { Redis } from 'ioredis';
import dotenv from 'dotenv';
import { EventEmitter } from 'events';

dotenv.config();

// Increase max listeners to prevent memory leak warnings
EventEmitter.defaultMaxListeners = 20;

const redisUrl = process.env.REDIS_URL;

let connection: Redis;

// Simple and robust connection logic
if (redisUrl) {
    console.log('Connecting to Redis...');
    connection = new Redis(redisUrl, {
        maxRetriesPerRequest: null,
        family: 4, // Force IPv4 to prevent ENOTFOUND
        tls: redisUrl.startsWith('rediss://') ? { rejectUnauthorized: false } : undefined,
    });
} else {
    // Fallback (not used with current .env)
    connection = new Redis({
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: null,
    });
}

connection.on('connect', () => {
    console.log('✅ Connected to Redis successfully');
});

connection.on('error', (err) => {
    console.error('❌ Redis Connection Error:', err.message);
});

export const redisConnection = connection;
