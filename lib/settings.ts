import fs from 'fs/promises';
import path from 'path';
import { DEFAULT_SETTINGS, type Settings } from './contact';

// Not tracked in git, so a deploy never overwrites what was set in the live admin panel.
const FILE = path.join(process.cwd(), 'data', 'settings.json');

export async function readSettings(): Promise<Settings> {
  try {
    const saved = JSON.parse(await fs.readFile(FILE, 'utf8')) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...saved, hero: DEFAULT_SETTINGS.hero.map((d, i) => ({ ...d, ...saved.hero?.[i] })) };
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') console.error('settings.json could not be read', e);
    return DEFAULT_SETTINGS;
  }
}

export async function writeSettings(s: Settings) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(s, null, 2), 'utf8');
  await fs.rename(tmp, FILE);
}
