import { Router } from 'express';
import { databaseState } from '../database/connect.js';

const router = Router();
router.get('/', (_req, res) => res.json({ status: 'ok', database: databaseState() }));
export default router;
