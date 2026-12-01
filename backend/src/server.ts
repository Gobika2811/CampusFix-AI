import http from 'http';
import app from './app';
import { connectDB } from './config/db';
import { initSocket } from './config/socket';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = http.createServer(app);
    initSocket(server);

    server.listen(PORT, () => {
      console.log(`=================================================`);
      console.log(`🚀 CampusFix AI Backend running on port ${PORT}`);
      console.log(`📊 MongoDB: mongodb://127.0.0.1:27017/campusfix_ai`);
      console.log(`🤖 AI Engine Connected at: ${process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'}`);
      console.log(`=================================================`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();