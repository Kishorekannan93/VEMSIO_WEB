import { storeContactInquiry } from '../services/contactService.js';
import { contactSchema } from '../validators/contact.js';

export async function submitContact(req, res, next) {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check the form fields.',
      fields: parsed.error.issues.map(issue => ({ field: issue.path[0], message: issue.message })),
    });
  }
  try {
    const inquiry = await storeContactInquiry(parsed.data);
    if (!inquiry) return res.status(503).json({ error: 'Contact submissions are temporarily unavailable. Please email info@vemsio.com.' });
    return res.status(201).json({ message: 'Your enquiry was saved successfully.', reference: inquiry.id });
  } catch (error) {
    return next(error);
  }
}
