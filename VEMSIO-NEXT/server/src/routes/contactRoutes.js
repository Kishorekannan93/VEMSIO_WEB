import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactRateLimit } from '../middleware/rateLimit.js';

const router = Router();
router.post('/', contactRateLimit, submitContact);
export default router;
