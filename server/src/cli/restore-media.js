// Copies bundled copies of the site's uploaded images into the upload folder when they are missing there.
// This lets a fresh server (for example a new Hostinger account) show every image after an imported database.
// Existing files are never overwritten.
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';

const SOURCE = path.join(config.paths.seeds, 'media');

async function listFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? listFiles(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  );
  return files.flat();
}

export async function restoreMedia({ log = () => {} } = {}) {
  const target = config.uploads.dir;
  let copied = 0;
  for (const file of await listFiles(SOURCE)) {
    const rel = path.relative(SOURCE, file);
    const dest = path.join(target, rel);
    try {
      await fs.access(dest);
    } catch {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.copyFile(file, dest);
      copied += 1;
    }
  }
  if (copied) log(`Restored ${copied} missing image file(s) into the upload folder.`);
  return copied;
}
