/**
 * Auto-Loader for Modular Post Files
 * ----------------------------------
 * Uses Vite's `import.meta.glob` so you NEVER have to manually import new posts.
 * Just drop a new `.js` file into:
 *   - src/data/projects/
 *   - src/data/code-garage/
 *   - src/data/diary/
 *   - src/data/notes/
 *
 * Posts are automatically sorted LATEST FIRST by `date` (with filename as tie-breaker).
 */

import {resolveAsset} from './assets.js';

function getSlugFromPath(path) {
  return path.split('/').pop().replace(/\.js$/, '');
}

function getDateValue(dateStr) {
  if (!dateStr) return 0;
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function resolvePostContent(folder, content) {
  if (!Array.isArray(content)) return [];
  return content.map((block) => {
    if (block && typeof block === 'object' && block.type === 'image') {
      return {
        ...block,
        src: resolveAsset(folder, block.src || block.image),
      };
    }
    return block;
  });
}

function normalizePost(folder, path, mod) {
  const raw = mod.default || mod.post || mod;
  const slug = raw.slug || getSlugFromPath(path);

  const links = [];
  if (raw.liveUrl) links.push({label: 'Live Demo', url: raw.liveUrl});
  if (raw.repoUrl) links.push({label: 'Source Code', url: raw.repoUrl});
  if (Array.isArray(raw.links)) {
    for (const link of raw.links) {
      if (link && link.url && link.label) {
        links.push(link);
      }
    }
  }

  return {
    ...raw,
    slug,
    id: raw.id || slug,
    folder,
    image: resolveAsset(folder, raw.image),
    content: resolvePostContent(folder, raw.content),
    links,
    _sortTime: getDateValue(raw.date),
  };
}

function loadCollection(folder, modules) {
  return Object.entries(modules)
    .map(([path, mod]) => normalizePost(folder, path, mod))
    .filter((post) => !post.draft)
    .sort((a, b) => {
      if (b._sortTime !== a._sortTime) {
        return b._sortTime - a._sortTime;
      }
      return b.slug.localeCompare(a.slug, undefined, {numeric: true});
    });
}

const projectModules = import.meta.glob('./projects/*.js', {eager: true});
const garageModules = import.meta.glob('./code-garage/*.js', {eager: true});
const diaryModules = import.meta.glob('./diary/*.js', {eager: true});
const noteModules = import.meta.glob('./notes/*.js', {eager: true});

export const PROJECTS = loadCollection('projects', projectModules);
export const CODE_GARAGE_ITEMS = loadCollection('code-garage', garageModules);
export const DIARY_ENTRIES = loadCollection('diary', diaryModules);
export const NOTES_ITEMS = loadCollection('notes', noteModules);

export const CODE_GARAGE_INTRO =
  'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veniam laboriosam non nisi, maxime corporis cum minima facilis consequatur inventore deleniti fugiat necessitatibus dicta ad accusamus optio soluta! Earum, asperiores unde. Similique, libero. Earum nesciunt sed fugit eius alias maxime aut accusamus delectus sequi impedit, quisquam similique molestiae quod labore aliquam.';

export const COLLECTIONS = {
  projects: {
    route: 'projects',
    label: 'Projects',
    singular: 'Project',
    items: PROJECTS,
  },
  'code-garage': {
    route: 'code-garage',
    label: 'Code Garage',
    singular: 'Code Garage',
    items: CODE_GARAGE_ITEMS,
  },
  'my-diary': {
    route: 'my-diary',
    label: 'My Diary',
    singular: 'Diary Entry',
    items: DIARY_ENTRIES,
  },
  notes: {
    route: 'notes',
    label: 'Notes',
    singular: 'Note',
    items: NOTES_ITEMS,
  },
};

export function formatPostDate(dateStr) {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
