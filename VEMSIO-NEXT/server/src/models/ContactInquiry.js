import mongoose from 'mongoose';

const contactInquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  consent: { type: Boolean, required: true, enum: [true] },
}, { timestamps: true, versionKey: false, strict: 'throw' });

contactInquirySchema.index({ createdAt: 1 });

export const ContactInquiry = mongoose.models.ContactInquiry
  || mongoose.model('ContactInquiry', contactInquirySchema);
