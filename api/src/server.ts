import mongoose from 'mongoose';
import { app } from './app.js';
import { env } from './config/env.js';

async function main() {
  await mongoose.connect(env.MONGODB_URI);
  console.log('MongoDB connected');

  const server = app.listen(env.PORT, () => console.log(`API running on :${env.PORT}`));

  const shutdown = (signal: string) => {
    console.log(`${signal} received, shutting down`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
  console.error('Failed to start:', err);
  process.exit(1);
});