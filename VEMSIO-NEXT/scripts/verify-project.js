import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = [
  'package.json', '.env.example', 'client/.env.example', 'client/package.json', 'client/index.html',
  'client/src/App.jsx', 'client/src/routes/AppRoutes.jsx', 'client/src/pages/Contact/Contact.jsx',
  'server/.env.example', 'server/package.json', 'server/src/app.js', 'server/src/server.js',
  'server/src/controllers/contactController.js', 'server/src/models/ContactInquiry.js', 'docs/ENVIRONMENT-SETUP.md',
];
const missing = required.filter(file => !fs.existsSync(path.join(root, file)) || fs.statSync(path.join(root, file)).size === 0);
for (const file of ['package.json', 'client/package.json', 'server/package.json']) {
  try { JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')); } catch (error) { missing.push(`${file}: invalid JSON (${error.message})`); }
}
if (missing.length) { console.error('Project verification failed:', ...missing); process.exit(1); }
console.info(`Project structure verified (${required.length} required files and 3 package manifests).`);
