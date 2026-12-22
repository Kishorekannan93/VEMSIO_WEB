import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readEnv = relative => {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) throw new Error(`Missing ${relative}`);
  return Object.fromEntries(fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(line => line && !line.trim().startsWith('#') && line.includes('='))
    .map(line => { const index = line.indexOf('='); return [line.slice(0, index).trim(), line.slice(index + 1).trim()]; }));
};

try {
  const client = readEnv('client/.env');
  const server = readEnv('server/.env');
  const requiredClient = ['VITE_API_BASE_URL', 'VITE_APP_NAME', 'VITE_APP_ENV'];
  const requiredServer = ['NODE_ENV', 'PORT', 'CLIENT_ORIGIN', 'MONGODB_URI', 'JWT_SECRET', 'LOG_LEVEL'];
  const missing = [...requiredClient.filter(key => !client[key]), ...requiredServer.filter(key => server[key] === undefined)];
  if (missing.length) throw new Error(`Missing or empty settings: ${missing.join(', ')}`);
  if (client.JWT_SECRET) throw new Error('Private secrets must never be placed in client/.env.');
  console.info('Environment files contain the expected keys; no values were printed.');
  if (!server.MONGODB_URI) console.warn('MONGODB_URI is empty: the site and API can start, but contact submissions will return 503 until MongoDB is configured.');
  if (server.JWT_SECRET.includes('placeholder')) console.warn('JWT_SECRET is a local placeholder and is not used by this application.');
} catch (error) { console.error(error.message); process.exit(1); }
