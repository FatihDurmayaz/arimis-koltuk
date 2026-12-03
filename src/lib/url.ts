// Every internal href goes through u() so the site works at the GitHub Pages sub-path and at /.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => (/^(https?:|mailto:|tel:|#)/.test(p) ? p : BASE + (p.startsWith('/') ? p : '/' + p));
export const img = (p: string) => u('/img/' + p);
