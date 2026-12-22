import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './database/connect.js';

const logger = {
  info: message => console.info(message),
  error: message => console.error(message),
};

await connectDatabase(logger);
const app = createApp();
const server = app.listen(env.PORT, () => logger.info(`VEMSIO API listening on port ${env.PORT}`));

function shutdown(signal) {
  logger.info(`${signal} received; closing HTTP server.`);
  server.close(async () => {
    const mongoose = await import('mongoose');
    await mongoose.default.disconnect();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
