import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npmCommand, ['install'], { cwd: projectRoot, stdio: 'inherit', shell: process.platform === 'win32' });
if (result.error) { console.error(`Could not start npm: ${result.error.message}`); process.exit(1); }
process.exit(result.status ?? 1);
