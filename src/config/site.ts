/**
 * Site-wide settings. Edit these first.
 * Everything here is public (it ends up in the HTML), so never put secrets here.
 */
export const site = {
  /** Public URL, no trailing slash. Override at build time with VITE_SITE_URL. */
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://falupi-portfolio.vercel.app').replace(/\/$/, ''),
  github: 'https://github.com/Falupi22',
  githubUser: 'Falupi22',
  /** Optional profiles. Leave empty ('') to hide. */
  linkedin: '',
  /** Image used when a page is shared (1200x630). Lives in /public. */
  ogImage: '/og.png',
  /** Your photo for the About section. Put the file in /public/images and set the path, or '' for initials. */
  photo: '',
  initials: 'TF',
  /** ISO country code for structured data. */
  country: 'IL',
  /** Date the accessibility statement and privacy policy were last reviewed (YYYY-MM-DD). */
  policiesUpdated: '2026-12-03',
} as const;
