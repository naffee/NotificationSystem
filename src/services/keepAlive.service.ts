import mongoose from 'mongoose';
import { redisConnection } from '../config/redis';

const KEEP_ALIVE_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours (once a day)

export const startKeepAliveService = () => {
    console.log('🔄 Keep-Alive Service Started');

    setInterval(async () => {
        try {
            // Ping Redis
            await redisConnection.ping();
            // console.log('✅ Keep-Alive: Redis pinged'); // Uncomment for verbose logs

            // Ping MongoDB
            if (mongoose.connection.readyState === 1) {
                await mongoose.connection.db?.admin().ping();
                // console.log('✅ Keep-Alive: MongoDB pinged'); // Uncomment for verbose logs
            }
        } catch (error) {
            console.error('❌ Keep-Alive Error:', error);
        }
    }, KEEP_ALIVE_INTERVAL);
};
