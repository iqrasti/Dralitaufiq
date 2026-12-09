import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

/* The article editor (Keystatic, at /keystatic) needs a server for its login and its saves; the site
   itself does not. So the editor is switched on only where it is wanted:
   - `npm run dev`: always, in local mode (it writes the files on this machine).
   - in production: only when KEYSTATIC_GITHUB_CLIENT_ID is set in Vercel (docs/articles.md). Then the
     Vercel adapter is added, the pages stay built as files, and only /keystatic and its API run as
     functions.
   Without either, the build is the plain static site it always was. */
const dev = process.argv.includes('dev');
const online = process.env.KEYSTATIC_GITHUB_CLIENT_ID !== undefined;
const editor = dev || online;

/* With the adapter, the root api/ folder is no longer deployed, so the contact form's sender is
   served as a route of the site instead (same code, api/contact.ts). */
const contactRoute = {
  name: 'contact-route',
  hooks: {
    'astro:config:setup': ({ injectRoute }) =>
      injectRoute({ pattern: '/api/contact', entrypoint: './src/server/contact.ts', prerender: false }),
  },
};

export default defineConfig({
  site: 'https://www.alimohamedsalah.com',
  output: 'static',
  /* One address per page, without a trailing slash (/books/wacyi): pages are built as files, and
     vercel.json sends /books/wacyi/ on to /books/wacyi, so search engines see each page once. */
  trailingSlash: 'never',
  build: { inlineStylesheets: 'auto', format: 'file' },
  devToolbar: { enabled: false },
  ...(online ? { adapter: vercel() } : {}),
  /* The editor's page imports react-dom/client itself; without this the dev server serves it unbundled
     and the editor stays blank ("does not provide an export named 'createRoot'"). */
  ...(editor ? { vite: { optimizeDeps: { include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'] } } } : {}),
  integrations: editor ? [react(), keystatic(), ...(online ? [contactRoute] : [])] : [],
});
