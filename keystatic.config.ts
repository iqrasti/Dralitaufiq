import { collection, config, fields } from '@keystatic/core';

/**
 * Keystatic: where articles are written and published.
 *
 * A git-based editor, as on the Iqra Foundation site. A save is a commit to the repository, so
 * Vercel rebuilds and the site stays static. Each article is a folder under src/content/articles/
 * with its text in index.mdoc and its pictures under public/articles/ (read by lib/articles.ts).
 *
 * Two modes. `local` writes the files on this machine under `npm run dev`, at
 * http://localhost:4321/keystatic. `github` is for editing from the browser in production and needs
 * a GitHub App and four environment variables (docs/articles.md).
 */
/* This file also runs in the browser, so it cannot read server variables: a built site is the online
   one (astro.config.mjs only builds the editor when KEYSTATIC_GITHUB_CLIENT_ID is set), `npm run dev` is local. */
const github = import.meta.env.PROD;

export default config({
  storage: github ? { kind: 'github', repo: { owner: 'iqrasti', name: 'Dralitaufiq' } } : { kind: 'local' },
  ui: { brand: { name: 'Prof. Dr. Ali Mohamed Salah' } },
  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/articles/*/',
      format: { contentField: 'content' },
      columns: ['date', 'language', 'published'],
      schema: {
        title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
        published: fields.checkbox({
          label: 'Published',
          description: 'Tick to put the article on the website. Left unticked, it is saved but not shown.',
          defaultValue: false,
        }),
        date: fields.date({ label: 'Date', validation: { isRequired: true }, defaultValue: { kind: 'today' } }),
        language: fields.select({
          label: 'Language',
          description: 'The language the article is written in. Arabic is set right to left.',
          options: [
            { label: 'English', value: 'en' },
            { label: 'العربية (Arabic)', value: 'ar' },
            { label: 'Soomaali', value: 'so' },
          ],
          defaultValue: 'en',
        }),
        author: fields.text({
          label: 'Written by',
          description: 'Shown under the title. Change it for a guest writer.',
          defaultValue: 'Prof. Dr. Ali Mohamed Salah',
          validation: { isRequired: true },
        }),
        summary: fields.text({
          label: 'Summary',
          description: 'One or two sentences. Shown in the list of articles and in search results.',
          multiline: true,
          validation: { isRequired: true, length: { max: 300 } },
        }),
        cover: fields.object(
          {
            image: fields.image({
              label: 'Picture',
              description: 'Optional. Keep it under 500 KB: a JPEG or WebP about 1600 px wide.',
              directory: 'public/articles',
              publicPath: '/articles/',
            }),
            alt: fields.text({ label: 'What the picture shows', description: 'For readers who cannot see it. Needed when there is a picture.' }),
          },
          { label: 'Cover picture' },
        ),
        content: fields.markdoc({
          label: 'Article',
          options: {
            image: { directory: 'public/articles', publicPath: '/articles/' },
          },
        }),
      },
    }),
  },
});
