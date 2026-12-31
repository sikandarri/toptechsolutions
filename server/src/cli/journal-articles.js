// The 17 articles from the owner's journal file (database/seeds/journal-articles.json and
// database/seeds/articles/<slug>.html): new text, title, intro and cover photo for each article.
// A cover changed in the admin to a picture of the owner's own choosing is kept.
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';
import { query, queryOne } from '../db.js';
import { upgradeLongArticles } from './long-articles.js';

const SETTING = 'bundled_article_covers';

export async function applyJournalArticles(conn, updatePage) {
  const meta = JSON.parse(await fs.readFile(path.join(config.paths.seeds, 'journal-articles.json'), 'utf8'));
  await upgradeLongArticles(conn, updatePage);

  const titles = {};
  for (const [slug, m] of Object.entries(meta)) {
    const page = await queryOne('SELECT id, og_media_id, published_revision_id FROM pages WHERE slug = ?', [slug], conn);
    if (!page) continue;
    titles[`/${slug}`] = m.title;
    await updatePage(
      conn,
      slug,
      (sections) => sections.map((s) => (s.type === 'page_header' ? { ...s, data: { ...s.data, heading: m.title, intro: m.intro } } : s)),
      'Article from the journal',
    );
    await query('UPDATE pages SET title = ? WHERE id = ?', [m.title, page.id], conn);
    const fresh = await queryOne('SELECT published_revision_id FROM pages WHERE id = ?', [page.id], conn);
    if (fresh?.published_revision_id) await query('UPDATE content_revisions SET title = ? WHERE id = ?', [m.title, fresh.published_revision_id], conn);

    // Cover photo: a bundled cover (or none) is swapped for the new photo by placeArticleCovers,
    // which runs right after the upgrades; a picture chosen in the admin is kept.
    const current = page.og_media_id ? await queryOne('SELECT title FROM media_assets WHERE id = ?', [page.og_media_id], conn) : null;
    if (current && !/^(Article cover|Design: blog)/.test(current.title || '')) continue;
    await query("UPDATE media_assets SET title = CONCAT(title, ' (earlier)') WHERE title = ?", [`Article cover: ${slug}`], conn);
    await query('UPDATE pages SET og_media_id = NULL WHERE id = ?', [page.id], conn);
    const row = await queryOne('SELECT value_json FROM settings WHERE setting_key = ?', [SETTING], conn);
    if (row) {
      const done = JSON.parse(row.value_json || '{}');
      delete done[`articles-${slug}`];
      await query('UPDATE settings SET value_json = ? WHERE setting_key = ?', [JSON.stringify(done), SETTING], conn);
    }
  }

  // "More articles" cards on other pages show the new titles.
  const pages = await query('SELECT slug FROM pages', [], conn);
  for (const { slug } of pages) {
    await updatePage(
      conn,
      slug,
      (sections) =>
        sections.map((s) =>
          s.type === 'link_grid' && Array.isArray(s.data?.items)
            ? { ...s, data: { ...s.data, items: s.data.items.map((it) => (titles[it.url] ? { ...it, title: titles[it.url] } : it)) } }
            : s,
        ),
      'New article titles',
    );
  }
}
