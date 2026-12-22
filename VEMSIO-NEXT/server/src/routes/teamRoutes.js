import { Router } from 'express';
import { createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

const router = Router();
const dataFile = resolve(dirname(fileURLToPath(import.meta.url)), '../../data/team.json');
const uploadDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../../client/public/uploads/team');
const demoTeam = [
  { id: 'team-leadership', name: 'Arun Mehta', role: 'Project Director', bio: 'Leads survey planning, client coordination and delivery quality across aerial mapping, scanning and engineering data projects.', image: '', imageFile: 'team-leadership.jpg', active: true, demo: true, updatedAt: Date.now() },
  { id: 'team-field-operations', name: 'Priya Nair', role: 'Survey Engineer', bio: 'Plans and captures field observations with GNSS, total station, UAV and terrestrial scanning workflows for dependable project data.', image: '', imageFile: 'team-field-operations.jpg', active: true, demo: true, updatedAt: Date.now() },
  { id: 'team-spatial-delivery', name: 'Karthik Raman', role: 'GIS Specialist', bio: 'Transforms imagery, measurements and point clouds into practical maps, models and clear project-ready spatial information.', image: '', imageFile: 'team-spatial-delivery.jpg', active: true, demo: true, updatedAt: Date.now() },
];
let mutationQueue = Promise.resolve();

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many login attempts. Try again later.' } });

async function readTeam() {
  try {
    const parsed = JSON.parse(await readFile(dataFile, 'utf8'));
    if (Array.isArray(parsed) && parsed.length) return parsed;
    await writeTeam(demoTeam);
    return demoTeam;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeTeam(demoTeam);
    return demoTeam;
  }
}

async function writeTeam(team) {
  await mkdir(dirname(dataFile), { recursive: true });
  const temporaryFile = `${dataFile}.${randomUUID()}.tmp`;
  await writeFile(temporaryFile, JSON.stringify(team, null, 2), 'utf8');
  await rename(temporaryFile, dataFile);
}

function changeTeam(change) {
  const operation = mutationQueue.then(async () => {
    const current = await readTeam();
    const result = await change(current);
    if (result?.team) await writeTeam(result.team);
    return result?.value;
  });
  mutationQueue = operation.catch(() => {});
  return operation;
}

function signature(expiresAt) {
  return createHmac('sha256', env.ADMIN_SESSION_SECRET).update(String(expiresAt)).digest('hex');
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
}

function sessionCookie(req, res, expiresAt) {
  const secure = env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `vemsio_admin=${expiresAt}.${signature(expiresAt)}; HttpOnly; SameSite=Strict; Path=/api/team; Max-Age=${Math.max(0, Math.floor((expiresAt - Date.now()) / 1000))}${secure}`);
}

function clearSession(res) {
  const secure = env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `vemsio_admin=; HttpOnly; SameSite=Strict; Path=/api/team; Max-Age=0${secure}`);
}

function isAuthenticated(req) {
  const cookie = req.headers.cookie?.split(';').map(part => part.trim()).find(part => part.startsWith('vemsio_admin='));
  const token = cookie?.slice('vemsio_admin='.length) || '';
  const [expiresAt, suppliedSignature] = token.split('.');
  if (!/^\d+$/.test(expiresAt || '') || Number(expiresAt) < Date.now() || !suppliedSignature) return false;
  return safeEqual(suppliedSignature, signature(expiresAt));
}

function requireAdmin(req, res, next) {
  if (!isAuthenticated(req)) return res.status(401).json({ error: 'Please sign in to manage team profiles.' });
  return next();
}

function validateProfile(body, requireImage = false) {
  const fields = ['name', 'role', 'bio'];
  const result = {};
  for (const field of fields) {
    if (typeof body?.[field] !== 'string') return { error: `${field} is required.` };
    result[field] = body[field].trim();
    const maximum = field === 'bio' ? 700 : 100;
    if (!result[field] || result[field].length > maximum) return { error: `${field} must be between 1 and ${maximum} characters.` };
  }
  if (body.active !== undefined && typeof body.active !== 'boolean') return { error: 'active must be true or false.' };
  result.active = body.active ?? true;
  result.demo = false;
  if (body.imageData !== undefined) {
    const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(body.imageData);
    if (!match) return { error: 'Choose a JPG, PNG or WebP image.' };
    const imageBytes = Buffer.from(match[2], 'base64');
    if (!imageBytes.length || imageBytes.length > 5 * 1024 * 1024) return { error: 'Image size must be 5 MB or less.' };
    const extensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
    result.imageBytes = imageBytes;
    result.imageExtension = extensions[match[1]];
  } else if (requireImage) {
    return { error: 'Choose an employee image.' };
  }
  return { value: result };
}

function publicProfile(profile) {
  const { imageBytes: _ignored, imageExtension: _ignoredExtension, imageFile, ...safe } = profile;
  return { ...safe, image: imageFile ? `/api/team/${encodeURIComponent(profile.id)}/photo?v=${profile.updatedAt}` : profile.image };
}

router.use((req, res, next) => {
  if (req.method === 'GET' || req.method === 'DELETE') return next();
  return import('express').then(({ default: express }) => express.json({ limit: '8mb' })(req, res, next));
});

router.get('/', async (_req, res, next) => {
  try { return res.json({ team: (await readTeam()).filter(person => person.active).sort((a, b) => a.order - b.order).map(publicProfile) }); }
  catch (error) { return next(error); }
});

router.get('/:id/photo', async (req, res, next) => {
  try {
    const profile = (await readTeam()).find(person => person.id === req.params.id);
    if (!profile?.imageFile) return res.sendStatus(404);
    const safeName = profile.imageFile;
    if (safeName !== `${profile.id}${extname(safeName)}`) return res.sendStatus(404);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.sendFile(resolve(uploadDirectory, safeName));
  } catch (error) { return next(error); }
});

router.post('/admin/session', loginLimiter, (req, res) => {
  if (!env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) return res.status(503).json({ error: 'Admin access is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in server/.env.' });
  if (!safeEqual(req.body?.password || '', env.ADMIN_PASSWORD)) return res.status(401).json({ error: 'The password is incorrect.' });
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000;
  sessionCookie(req, res, expiresAt);
  return res.json({ authenticated: true, expiresAt });
});

router.get('/admin/session', (req, res) => res.json({ authenticated: isAuthenticated(req) }));
router.delete('/admin/session', (_req, res) => { clearSession(res); return res.status(204).end(); });

router.get('/admin/employees', requireAdmin, async (_req, res, next) => {
  try { return res.json({ team: (await readTeam()).sort((a, b) => a.order - b.order).map(publicProfile) }); }
  catch (error) { return next(error); }
});

router.post('/admin/employees', requireAdmin, async (req, res, next) => {
  const parsed = validateProfile(req.body, true);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  try {
    const profile = await changeTeam(async team => {
      const { imageBytes, imageExtension, ...fields } = parsed.value;
      const id = randomUUID();
      const imageFile = `${id}${imageExtension}`;
      await mkdir(uploadDirectory, { recursive: true });
      await writeFile(resolve(uploadDirectory, imageFile), imageBytes, { flag: 'wx' });
      const created = { id, ...fields, image: '', imageFile, order: team.length, updatedAt: Date.now() };
      return { team: [...team, created], value: created };
    });
    return res.status(201).json({ employee: publicProfile(profile) });
  } catch (error) { return next(error); }
});

router.patch('/admin/employees/:id', requireAdmin, async (req, res, next) => {
  const parsed = validateProfile(req.body, false);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  try {
    const updated = await changeTeam(async team => {
      const index = team.findIndex(person => person.id === req.params.id);
      if (index < 0) return { value: null };
      const current = team[index];
      const { imageBytes, imageExtension, ...fields } = parsed.value;
      let image = current.image;
      let imageFile = current.imageFile || '';
      if (imageBytes) {
        await mkdir(uploadDirectory, { recursive: true });
        const nextFile = `${current.id}${imageExtension}`;
        await writeFile(resolve(uploadDirectory, nextFile), imageBytes);
        if (imageFile && imageFile !== nextFile) await unlink(resolve(uploadDirectory, imageFile)).catch(() => {});
        imageFile = nextFile;
        image = '';
      }
      const employee = { ...current, ...fields, image, imageFile, updatedAt: Date.now() };
      const next = [...team];
      next[index] = employee;
      return { team: next, value: employee };
    });
    if (!updated) return res.status(404).json({ error: 'Employee was not found.' });
    return res.json({ employee: publicProfile(updated) });
  } catch (error) { return next(error); }
});

router.delete('/admin/employees/:id', requireAdmin, async (req, res, next) => {
  try {
    const removed = await changeTeam(async team => {
      const employee = team.find(person => person.id === req.params.id);
      if (!employee) return { value: null };
      if (employee.imageFile) await unlink(resolve(uploadDirectory, employee.imageFile)).catch(() => {});
      return { team: team.filter(person => person.id !== req.params.id), value: employee.id };
    });
    if (!removed) return res.status(404).json({ error: 'Employee was not found.' });
    return res.status(204).end();
  } catch (error) { return next(error); }
});

export default router;


