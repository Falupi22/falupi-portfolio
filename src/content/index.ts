/**
 * Loads everything in the top-level /content folder (YAML + images), checks it,
 * and exports typed data for the pages.
 *
 * You normally never edit this file: edit the files in /content instead.
 * If a content file has a mistake, the build (and `npm run dev`) stops with a
 * message that names the file and the field, e.g.
 *   [content] content/projects/wi-bye/project.yml: "es.title" is missing
 */
import { LANGS, type Lang } from '../i18n/languages';
import profileYml from '../../content/profile.yml';
import servicesYml from '../../content/services.yml';
import moreReposYml from '../../content/more-repos.yml';

/* ---------------------------------------------------------------- types */

export type PerLang<T> = Record<Lang, T>;
export type Category = 'web' | 'backend' | 'desktop' | 'plugins';
export type Status = 'live' | 'beta' | 'archived' | 'exercise';
export type CoverIcon = 'bike' | 'alert' | 'calendar' | 'chart' | 'cloud' | 'wifi' | 'cube' | 'puzzle';

export interface ProjectText {
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  order: number;
  featured: boolean;
  status?: Status;
  year: number;
  repo: string;
  live?: string;
  /** Where to download or install the app, such as a GitHub release page. */
  download?: string;
  categories: Category[];
  stack: string[];
  icon: CoverIcon;
  /** Built URL of the cover image, if the project has one. */
  cover?: string;
  screenshots: { src: string; alt: PerLang<string> }[];
  text: PerLang<ProjectText>;
}

export interface Profile {
  name: PerLang<string>;
  initials: string;
  photo?: string;
  links: { github: string; linkedin: string };
  slogan: PerLang<string[]>;
  roles: PerLang<string[]>;
  intro: PerLang<string>;
  about: PerLang<string[]>;
  experience: {
    summary: PerLang<string>;
    items: { time: PerLang<string>; text: PerLang<{ title: string; body: string }> }[];
  };
  spoken: PerLang<{ name: string; level: string }>[];
  skills: { title: PerLang<string>; items: string[] }[];
  ticker: string[];
}

export interface Service {
  id: string;
  icon: 'code' | 'pen' | 'feather' | 'spark';
  /** Shows an "Experimental" badge. */
  experimental: boolean;
  text: PerLang<{
    title: string;
    body: string;
    points: string[];
    /** Optional extra line, e.g. a language limitation. */
    note?: string;
    /** Optional samples of published work. */
    linksTitle?: string;
    links: { title: string; year: string; url: string }[];
  }>;
}

export interface MoreRepo {
  name: string;
  repo: string;
  language: string;
  text: PerLang<string>;
}

/* ----------------------------------------------------------- validation */

type Obj = Record<string, unknown>;

function fail(file: string, msg: string): never {
  throw new Error(`[content] ${file}: ${msg}`);
}
function obj(v: unknown, file: string, key: string): Obj {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v as Obj;
  return fail(file, `"${key}" is missing or is not a group of fields`);
}
function list(v: unknown, file: string, key: string): unknown[] {
  if (Array.isArray(v)) return v;
  return fail(file, `"${key}" must be a list`);
}
function text(v: unknown, file: string, key: string, optional = false): string {
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string' && (optional || v.trim())) return v.trim();
  if (optional && (v === undefined || v === null)) return '';
  return fail(file, `"${key}" is missing or empty`);
}
function texts(v: unknown, file: string, key: string): string[] {
  return list(v, file, key).map((x, i) => text(x, file, `${key}[${i + 1}]`));
}
function oneOf<T extends string>(v: unknown, allowed: readonly T[], file: string, key: string): T {
  if (allowed.includes(v as T)) return v as T;
  return fail(file, `"${key}" must be one of: ${allowed.join(', ')} (got "${String(v)}")`);
}
function perLang<T>(v: unknown, file: string, key: string, read: (x: unknown, k: string) => T): PerLang<T> {
  const o = obj(v, file, key);
  return Object.fromEntries(LANGS.map((l) => [l, read(o[l], `${key}.${l}`)])) as PerLang<T>;
}
function url(v: unknown, file: string, key: string, optional = false): string {
  const s = text(v, file, key, optional);
  if (s && !/^https:\/\//.test(s)) fail(file, `"${key}" must start with https://`);
  return s;
}

/* --------------------------------------------------------------- images */

// Every image in /content becomes a hashed, cacheable URL at build time.
const projectFiles = import.meta.glob<unknown>('../../content/projects/*/project.yml', { eager: true, import: 'default' });
const projectImages = import.meta.glob<string>('../../content/projects/*/*.{png,jpg,jpeg,webp,avif,gif,svg}', { eager: true, import: 'default' });
const sharedImages = import.meta.glob<string>('../../content/images/*.{png,jpg,jpeg,webp,avif,gif,svg}', { eager: true, import: 'default' });

function image(map: Record<string, string>, dir: string, name: string, file: string, key: string): string {
  const src = map[`${dir}/${name}`];
  if (!src) fail(file, `"${key}": no image called "${name}" in ${dir.replace('../../', '')}/`);
  return src;
}

/* ------------------------------------------------------------- profile */

const PF = 'content/profile.yml';
const p = obj(profileYml, PF, '(file)');
const links = obj(p.links, PF, 'links');
const photo = text(p.photo, PF, 'photo', true);

export const profile: Profile = {
  name: perLang(p.name, PF, 'name', (x, k) => text(x, PF, k)),
  initials: text(p.initials, PF, 'initials'),
  photo: photo ? image(sharedImages, '../../content/images', photo, PF, 'photo') : undefined,
  links: { github: url(links.github, PF, 'links.github'), linkedin: url(links.linkedin, PF, 'links.linkedin', true) },
  slogan: perLang(p.slogan, PF, 'slogan', (x, k) => texts(x, PF, k)),
  roles: perLang(p.roles, PF, 'roles', (x, k) => texts(x, PF, k)),
  intro: perLang(p.intro, PF, 'intro', (x, k) => text(x, PF, k)),
  about: perLang(p.about, PF, 'about', (x, k) => texts(x, PF, k)),
  skills: list(p.skills, PF, 'skills').map((s, i) => {
    const o = obj(s, PF, `skills[${i + 1}]`);
    return {
      title: perLang(o.title, PF, `skills[${i + 1}].title`, (x, k) => text(x, PF, k)),
      items: texts(o.items, PF, `skills[${i + 1}].items`),
    };
  }),
  experience: (() => {
    const e = obj(p.experience, PF, 'experience');
    return {
      summary: perLang(e.summary, PF, 'experience.summary', (x, k) => text(x, PF, k)),
      items: list(e.items, PF, 'experience.items').map((x, i) => {
        const o = obj(x, PF, `experience.items[${i + 1}]`);
        const key = `experience.items[${i + 1}]`;
        return {
          time: perLang(o.time, PF, `${key}.time`, (v, k) => text(v, PF, k)),
          text: perLang(o, PF, key, (v, k) => {
            const t = obj(v, PF, k);
            return { title: text(t.title, PF, `${k}.title`), body: text(t.body, PF, `${k}.body`) };
          }),
        };
      }),
    };
  })(),
  spoken: (p.spoken === undefined ? [] : list(p.spoken, PF, 'spoken')).map((x, i) =>
    perLang(x, PF, `spoken[${i + 1}]`, (v, k) => {
      const o = obj(v, PF, k);
      return { name: text(o.name, PF, `${k}.name`), level: text(o.level, PF, `${k}.level`) };
    }),
  ),
  ticker: p.ticker === undefined ? [] : texts(p.ticker, PF, 'ticker'),
};

/* ------------------------------------------------------------ projects */

const STATUSES = ['live', 'beta', 'archived', 'exercise'] as const;
const CATEGORIES = ['web', 'backend', 'desktop', 'plugins'] as const;
const ICONS = ['bike', 'alert', 'calendar', 'chart', 'cloud', 'wifi', 'cube', 'puzzle'] as const;

export const projects: Project[] = Object.entries(projectFiles)
  .map(([path, raw]) => {
    const dir = path.slice(0, path.lastIndexOf('/'));
    const slug = dir.slice(dir.lastIndexOf('/') + 1);
    const F = `content/projects/${slug}/project.yml`;
    if (!/^[a-z0-9-]+$/.test(slug)) fail(F, 'folder name may only use a-z, 0-9 and "-" (it becomes the URL)');
    const o = obj(raw, F, '(file)');
    const cover = text(o.cover, F, 'cover', true);
    const shots = o.screenshots === undefined || o.screenshots === null ? [] : list(o.screenshots, F, 'screenshots');
    const project: Project = {
      slug,
      order: Number(o.order) || 999,
      featured: o.featured === true,
      status: o.status ? oneOf(o.status, STATUSES, F, 'status') : undefined,
      year: Number(text(o.year, F, 'year')),
      repo: url(o.repo, F, 'repo'),
      live: url(o.live, F, 'live', true) || undefined,
      download: url(o.download, F, 'download', true) || undefined,
      categories: list(o.categories, F, 'categories').map((c, i) => oneOf(c, CATEGORIES, F, `categories[${i + 1}]`)),
      stack: texts(o.stack, F, 'stack'),
      icon: oneOf(o.icon ?? 'puzzle', ICONS, F, 'icon'),
      cover: cover ? image(projectImages, dir, cover, F, 'cover') : undefined,
      screenshots: shots.map((s, i) => {
        const so = obj(s, F, `screenshots[${i + 1}]`);
        return {
          src: image(projectImages, dir, text(so.file, F, `screenshots[${i + 1}].file`), F, `screenshots[${i + 1}].file`),
          alt: perLang(so.alt, F, `screenshots[${i + 1}].alt`, (x, k) => text(x, F, k)),
        };
      }),
      text: perLang(o, F, '', (x, k) => {
        const t = obj(x, F, k.replace(/^\./, ''));
        const key = k.replace(/^\./, '');
        return {
          title: text(t.title, F, `${key}.title`),
          tagline: text(t.tagline, F, `${key}.tagline`),
          summary: text(t.summary, F, `${key}.summary`),
          highlights: texts(t.highlights, F, `${key}.highlights`),
        };
      }),
    };
    return project;
  })
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export const findProject = (slug: string | undefined) => projects.find((pr) => pr.slug === slug);

/* ------------------------------------------------ services, repos */

const SF = 'content/services.yml';
export const services: Service[] = list(servicesYml, SF, '(file)').map((s, i) => {
  const o = obj(s, SF, `item ${i + 1}`);
  const id = text(o.id, SF, `item ${i + 1}: id`);
  return {
    id,
    icon: oneOf(o.icon ?? 'code', ['code', 'pen', 'feather', 'spark'] as const, SF, `${id}: icon`),
    experimental: o.experimental === true,
    text: perLang(o, SF, id, (x, k) => {
      const t = obj(x, SF, k);
      const links = t.links === undefined ? [] : list(t.links, SF, `${k}.links`);
      return {
        title: text(t.title, SF, `${k}.title`),
        body: text(t.body, SF, `${k}.body`),
        points: texts(t.points, SF, `${k}.points`),
        note: text(t.note, SF, `${k}.note`, true) || undefined,
        linksTitle: text(t.linksTitle, SF, `${k}.linksTitle`, true) || undefined,
        links: links.map((l, j) => {
          const lo = obj(l, SF, `${k}.links[${j + 1}]`);
          const lk = `${k}.links[${j + 1}]`;
          const u = text(lo.url, SF, `${lk}.url`);
          if (!/^(https:\/\/|\/[^/])/.test(u)) fail(SF, `"${lk}.url" must start with https:// or be a site path like /art/file.pdf`);
          return { title: text(lo.title, SF, `${lk}.title`), year: text(lo.year, SF, `${lk}.year`), url: u };
        }),
      };
    }),
  };
});

const MF = 'content/more-repos.yml';
export const moreRepos: MoreRepo[] = list(moreReposYml, MF, '(file)').map((x, i) => {
  const o = obj(x, MF, `item ${i + 1}`);
  return {
    name: text(o.name, MF, `item ${i + 1}: name`),
    repo: url(o.repo, MF, `item ${i + 1}: repo`),
    language: text(o.language, MF, `item ${i + 1}: language`, true),
    text: perLang(o, MF, `item ${i + 1}`, (v, k) => text(v, MF, k)),
  };
});
