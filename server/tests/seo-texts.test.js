import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { query, queryOne, withTransaction } from '../src/db.js';
import { writeSeoTexts } from '../src/cli/seo-texts.js';
import { SERVICE_SEO } from '../../database/seeds/seo-content.js';
import { cache } from '../src/lib/cache.js';
import { getApp } from './helpers.js';

describe('search texts', () => {
  it('fill empty fields once and never replace texts from the admin', async () => {
    const [first, second] = await query("SELECT slug FROM services WHERE status = 'published' ORDER BY id LIMIT 2");
    await query("UPDATE services SET slug = 'seo-services', meta_title = '', meta_description = '', image_alt = '' WHERE slug = ?", [first.slug]);
    const own = `My own description that is long enough to be shown in full by search engines and says exactly what this service page is about, step by step.`;
    await query("UPDATE services SET slug = 'cloud-devops', meta_title = 'My own title', meta_description = ?, image_alt = 'My own text' WHERE slug = ?", [own, second.slug]);
    try {
      await withTransaction((conn) => writeSeoTexts(conn));
      const row = await queryOne("SELECT meta_title, meta_description, image_alt FROM services WHERE slug = 'seo-services'");
      expect([row.meta_title, row.meta_description, row.image_alt]).toEqual(SERVICE_SEO['seo-services'].slice(0, 3));
      const kept = await queryOne("SELECT meta_title, meta_description, image_alt FROM services WHERE slug = 'cloud-devops'");
      expect([kept.meta_title, kept.meta_description, kept.image_alt]).toEqual(['My own title', own, 'My own text']);
      cache.invalidate();
      const site = await request(await getApp()).get('/api/public/site');
      expect(site.status).toBe(200);
      expect(site.body.data.relatedContent).toBeTypeOf('object');
    } finally {
      await query("UPDATE services SET slug = ? WHERE slug = 'seo-services'", [first.slug]);
      await query("UPDATE services SET slug = ? WHERE slug = 'cloud-devops'", [second.slug]);
      cache.invalidate();
    }
  });
});
