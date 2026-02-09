import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

let io: Server;

export const initSocket = (httpServer: HttpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: '*', // Allow all origins for now
            methods: ['GET', 'POST'],
        },
    });

    io.on('connection', (socket: Socket) => {
        console.log(`User connected: ${socket.id}`);

        // Join a room based on user ID (simulated by query param for now)
        const userId = socket.handshake.query.userId as string;
        if (userId) {
            socket.join(userId);
            console.log(`User ${userId} joined room ${userId}`);
        }

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

/**
 * Send a notification to a specific user via WebSocket
 * @param userId - The user ID to send to
 * @param data - The notification data
 */
export const sendSocketNotification = (userId: string, data: any) => {
    try {
        const ioInstance = getIO();
        ioInstance.to(userId).emit('notification', data);
    } catch (error) {
        console.error('Error sending socket notification:', error);
    }
};
