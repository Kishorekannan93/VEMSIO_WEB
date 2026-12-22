import mongoose from 'mongoose';
import { env } from '../config/env.js';

export async function connectDatabase(logger = console) {
  if (!env.MONGODB_URI) {
    logger.info('MongoDB URI not configured; contact persistence is disabled.');
    return false;
  }
  try {
    await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    logger.info('MongoDB connected.');
    return true;
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    return false;
  }
}

export function databaseState() {
  if (!env.MONGODB_URI) return 'not_configured';
  return mongoose.connection.readyState === 1 ? 'connected' : 'unavailable';
}
