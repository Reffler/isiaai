/** Where the site is served from: `/` locally, `/isiaai/` on GitHub Pages. Start every internal link with it. */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Shared links & copy used across the site. */
export const site = {
  name: 'ClarAI by ISIaAI',
  company: 'ISIaAI',
  companyLong: 'Inspire Sustainable Innovation for applied Artificial Intelligence',
  email: 'hello@isiaai.com',
  demoUrl: 'https://calendly.com/t-schmalz-isiaai',
  pilotUrl:
    'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=r11kHBvGIku2T7pDEBfwULWk3uzmx4FAkbBx7lTeDaxUNkFGQk5BRDVPMllaQVI3ODM4U0NUVk8yNy4u',
  linkedinUrl: 'https://www.linkedin.com/company/isiaai',
} as const;

/** Landing-page sections (with a #hash) are highlighted while you scroll; plain pages when you're on them. */
export const nav = [
  { label: 'For leaders', href: `${base}#leaders` },
  { label: 'Data protection', href: `${base}#protect` },
  { label: 'Team skills', href: `${base}#grow` },
  { label: 'EU AI Act', href: `${base}#answers` },
  { label: 'About us', href: `${base}#about` },
  { label: 'Product', href: `${base}product/` },
] as const;

/**
 * Sample figures for every usage illustration (prompts captured per week, one quarter).
 * Always shown with a "Sample data" label.
 */
export const sample = {
  weeks: [212, 248, 231, 276, 301, 288, 334, 352, 341, 389, 402, 436],
  scale: 500,
} as const;
