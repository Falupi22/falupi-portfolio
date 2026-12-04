/**
 * Technical, site-wide settings. Your name, photo, links and texts live in
 * /content/profile.yml, not here.
 * Everything here is public (it ends up in the HTML), so never put secrets here.
 */
import { profile } from '../content';

export const site = {
  /** Public URL, no trailing slash. Set VITE_SITE_URL at build time (Railway variable). */
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://falupi-portfolio.up.railway.app').replace(/\/$/, ''),
  github: profile.links.github,
  /** The CV PDF in public/ (replace the file to update it). */
  cv: '/tal-frumkin-cv.pdf',
  githubUser: profile.links.github.replace(/\/$/, '').split('/').pop() ?? '',
  linkedin: profile.links.linkedin,
  /** Image used when a page is shared (1200x630). Lives in /public. */
  ogImage: '/og.png',
  photo: profile.photo ?? '',
  initials: profile.initials,
  /** ISO country code for structured data. */
  country: 'IL',
  /** Google Tag Manager container (public). Override with VITE_GTM_ID; set it to "off" to disable analytics. */
  gtmId: ((import.meta.env.VITE_GTM_ID as string | undefined) || 'GTM-MTVWKBLP').replace(/^off$/i, ''),
  /** Date the accessibility statement and privacy policy were last reviewed (YYYY-MM-DD). */
  policiesUpdated: '2026-12-04',
} as const;
