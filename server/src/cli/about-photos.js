// About page photos (from the owner's Google AI Studio redesign): each bundled photo becomes a media
// asset once, then the About page's header, intro, process steps, "What makes us different" cards
// and closing banner use them. Runs once; later changes in Admin → Pages → About are kept.
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';
import { query, queryOne, withTransaction } from '../db.js';
import { createAsset } from '../services/media.js';
import { updatePage } from './upgrades.js';

const SETTING = 'about_photos_v1';
const DIR = () => path.join(config.paths.seeds, 'assets', 'about');

// Steps and cards are matched by title, else by position. File key → alt text. Photos not placed on the page stay in the media library.
const PHOTOS = {
  'hero-studio-v2': 'Team working together around a table in a bright office',
  'hero-studio-team': 'Team meeting around a shared table with laptops and notes',
  'cap-research-v2': 'Two people talking through a project in a meeting area',
  'blog-usability-notes': 'Two colleagues reviewing notes and requirements together',
  'blog-design-critique': 'Designers reviewing page layouts pinned to a wall',
  'cap-engineering-v2': 'Developers reviewing code and a mobile layout on a monitor',
  'capability-engineering': 'Reviewing a finished website on a large monitor',
  'case-fintech-v2': 'Going through a dashboard together on a laptop',
  'capability-research': 'Talking directly with a client over a laptop',
  'case-study-logistics': 'A custom dashboard on screen in a logistics office',
  'blog-accessibility-review': 'Developer testing a website on a laptop',
  'case-study-fintech': 'Working on a laptop in an office overlooking the city',
  'case-healthcare-v2': 'Two people in a clinic reviewing information on a tablet',
  'case-study-healthcare': 'Two people walking through a clinic corridor with a tablet',
  'leader-portrait-maya': 'Portrait of a woman seated in a bright office',
  'leader-portrait-v2': 'Portrait of a woman standing in a bright office',
};
const STEPS = {
  'Sign Up': 'cap-research-v2',
  Research: 'blog-usability-notes',
  Design: 'blog-design-critique',
  Build: 'cap-engineering-v2',
  Launch: 'capability-engineering',
  Support: 'case-fintech-v2',
};
const CARDS = {
  'Direct Communication': 'capability-research',
  'Custom Solutions': 'case-study-logistics',
  'Quality & Support': 'blog-accessibility-review',
};

export async function placeAboutPhotos({ log = () => {} } = {}) {
  if (await queryOne('SELECT setting_key FROM settings WHERE setting_key = ?', [SETTING])) return 0;
  const ids = {};
  for (const [key, alt] of Object.entries(PHOTOS)) {
    const file = `about-${key}.webp`;
    const title = `About photo: ${key}`;
    const existing = await queryOne('SELECT id FROM media_assets WHERE title = ? AND deleted_at IS NULL ORDER BY id LIMIT 1', [title]);
    if (existing) ids[key] = Number(existing.id);
    else {
      let buffer;
      try {
        buffer = await fs.readFile(path.join(DIR(), file));
      } catch {
        continue;
      }
      ids[key] = await createAsset(buffer, { originalName: file, title, altText: alt });
    }
  }
  const img = (key) => (ids[key] ? { mediaId: ids[key], alt: PHOTOS[key] } : undefined);
  const withImage = (target, key) => (img(key) ? { ...target, image: img(key) } : target);
  await withTransaction(async (conn) => {
    await updatePage(
      conn,
      'about',
      (sections) =>
        sections.map((s) => {
          const d = s.data || {};
          if (s.type === 'page_header') return { ...s, data: withImage(d, 'hero-studio-v2') };
          if (s.type === 'about') return { ...s, data: withImage(d, 'hero-studio-team') };
          if (s.type === 'cta_banner') return { ...s, data: withImage(d, 'case-study-fintech') };
          if (s.type === 'process') return { ...s, data: { ...d, steps: (d.steps || []).map((x, i) => withImage(x, STEPS[x.title] || Object.values(STEPS)[i])) } };
          if (s.type === 'differentiators') return { ...s, data: { ...d, items: (d.items || []).map((x, i) => withImage(x, CARDS[x.title] || Object.values(CARDS)[i])) } };
          return s;
        }),
      'About page photos',
      { keepUnknown: true },
    );
    await query('INSERT INTO settings (setting_key, value_json) VALUES (?, ?)', [SETTING, JSON.stringify(ids)], conn);
  });
  log(`about photos: ${Object.keys(ids).length}`);
  return Object.keys(ids).length;
}
