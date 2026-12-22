import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name is too long'),
  email: z.string().trim().email('Enter a valid email address').max(254, 'Email is too long'),
  phone: z.string().trim().min(7, 'Enter a valid phone number').max(30, 'Phone number is too long')
    .regex(/^[+()\d .-]+$/, 'Enter a valid phone number'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000, 'Message is too long'),
  consent: z.literal(true, { error: 'Consent is required' }),
}).strict();
