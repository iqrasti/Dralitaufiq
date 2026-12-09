# Articles

Articles are written in an editor at `/keystatic` and published by saving. Each save is a commit
to this repository, Vercel rebuilds, and the article is on the site a minute or two later. The site
itself stays static.

## Writing an article

1. Open `/keystatic` and sign in with GitHub.
2. Articles, then Add. Fill in the title, date, language, a one or two sentence summary, and write the text.
   A picture is optional; keep it under 500 KB.
3. Tick **Publish on the website** and press Create (or Save). Without the tick the article is saved but not shown.

An article dated in the future appears at the first rebuild after that date.
Arabic articles are set right to left. The article page, the list at `/articles` and the sitemap
update by themselves.

## Where the files go

`src/content/articles/<slug>/index.mdoc` is the text, with its header (title, date, language and so on) on top.
Pictures go to `public/articles/<slug>/`. They are read by `src/lib/article-loader.ts`. An editor and a
hand-written file are the same thing.

## On this machine

`npm run dev`, then http://localhost:4321/keystatic. Local mode writes the files directly and needs no login.

## Switching the editor on in production (once)

Until this is done `/keystatic` does not exist on the live site and the build is the plain static one.

1. **GitHub App.** github.com/organizations/iqrasti/settings/apps, New GitHub App (an organisation-owned app
   lets every editor sign in). Callback URL: `https://www.alimohamedsalah.com/api/keystatic/github/oauth/callback`.
   Tick "Request user authorization (OAuth) during installation". Permissions: Repository, Contents, Read and write.
   Untick Webhook. Install it on `iqrasti/Dralitaufiq` only. Add `http://127.0.0.1:4321/api/keystatic/github/oauth/callback`
   as a second callback URL if you want to test GitHub mode locally.
2. **Vercel variables** (Project, Settings, Environment Variables):
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (any long random string)
   and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (the app's name in its URL).
   Set them on **Preview** first. The first time, check a preview deploy: with the variables set, `astro.config.mjs`
   adds the Vercel adapter, which replaces `vercel.json`'s role for routing, so check that the pages, the security
   headers and the contact form still behave before setting them on Production.
3. **Editors.** Each person needs a GitHub account with write access to `iqrasti/Dralitaufiq`.

With the variables set the contact form is served from `src/server/contact.ts` (the same code as `api/contact.ts`),
because the adapter no longer deploys the root `api/` folder.
