import app from './app';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { initSocket } from './services/socket.service';
import { connectDB } from './config/database';
import { startKeepAliveService } from './services/keepAlive.service';
import './workers/notification.worker';

dotenv.config();

// Connect to Database
connectDB();
startKeepAliveService();

const PORT = process.env.PORT || 3000;

const httpServer = createServer(app);
initSocket(httpServer);

httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Documentation available at http://localhost:${PORT}/api-docs`);
});
