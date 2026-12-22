import mongoose from 'mongoose';
import { ContactInquiry } from '../models/ContactInquiry.js';

export async function storeContactInquiry(data) {
  if (mongoose.connection.readyState !== 1) return null;
  return ContactInquiry.create(data);
}
