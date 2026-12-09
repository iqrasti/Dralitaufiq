/* The contact form's sender as a route of the site, used only when the editor is on and the Vercel
   adapter replaces the root api/ folder (astro.config.mjs). The work is in api/contact.ts. */
import type { APIRoute } from 'astro';
import { POST as send } from '../../api/contact';

export const prerender = false;
export const POST: APIRoute = ({ request }) => send(request);
