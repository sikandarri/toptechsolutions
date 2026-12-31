import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { query, queryOne, withTransaction } from '../src/db.js';
import { NEW_PROJECTS, addNewProjects } from '../src/cli/home-copy-and-screenshots.js';
import { cache } from '../src/lib/cache.js';
import { getApp } from './helpers.js';

const [salon] = NEW_PROJECTS;
const count = async () => Number((await queryOne('SELECT COUNT(*) AS n FROM projects')).n);
const add = () => withTransaction((conn) => addNewProjects(conn));
const load = async (slug) => {
  cache.invalidate();
  const res = await request(await getApp()).get(`/api/public/projects/${slug}`);
  expect(res.status).toBe(200);
  return res.body.data.project ?? res.body.data;
};
const complete = (project) => {
  expect(project.liveUrl).toBe(salon.liveUrl);
  expect(project.noindex).toBe(false);
  expect(project.cover.width).toBeGreaterThan(1200);
  expect(project.images).toHaveLength(salon.shots.length);
  expect(project.sections).toHaveLength(3);
  expect(project.tags.length).toBeGreaterThan(5);
};

// The starter content already has this salon as a bare project card.
describe('projects added after launch', () => {
  it('completes and publishes a draft that already exists, keeping its own texts', async () => {
    const before = await count();
    await query("UPDATE projects SET status = 'draft', summary = 'My own summary' WHERE slug = ?", [salon.slug]);
    await add();
    await add(); // a second run changes nothing
    expect(await count()).toBe(before);
    const project = await load(salon.slug);
    complete(project);
    expect(project.summary).toBe('My own summary');
  });

  it('does not double a project that has the same link under another address', async () => {
    const before = await count();
    await query("UPDATE projects SET slug = 'my-salon' WHERE slug = ?", [salon.slug]);
    await add();
    expect(await count()).toBe(before);
    complete(await load('my-salon'));
  });

  it('creates the project when it was deleted', async () => {
    await query('DELETE FROM projects WHERE live_url = ?', [salon.liveUrl]);
    const before = await count();
    await add();
    expect(await count()).toBe(before + 1);
    const project = await load(salon.slug);
    complete(project);
    expect(project).toMatchObject({ name: salon.name, category: salon.category, summary: salon.summary, tags: salon.tags });
  });
});
