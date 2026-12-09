import { createElement } from 'react';
import { collection, config, fields } from '@keystatic/core';

/**
 * Keystatic: where articles are written and published.
 *
 * A git-based editor, as on the Iqra Foundation site, set up the same way: his mark in the corner,
 * a text toolbar cut down to what an article needs, a picture that cannot be saved without its
 * description, and a web address that explains itself. A save is a commit to the repository, so
 * Vercel rebuilds and the site stays static. Each article is a folder under src/content/articles/
 * with its text in index.mdoc and its pictures under public/articles/ (read by lib/article-loader.ts).
 *
 * Two modes. `local` writes the files on this machine under `npm run dev`, at
 * http://localhost:4321/keystatic. `github` is for editing from the browser in production and needs
 * a GitHub App and four environment variables (docs/articles.md).
 */
/* This file also runs in the browser, so it cannot read server variables: a built site is the online
   one (astro.config.mjs only builds the editor when KEYSTATIC_GITHUB_CLIENT_ID is set), `npm run dev` is local. */
const github = import.meta.env.PROD;

const upload = { directory: 'public/articles', publicPath: '/articles/' };

/** His name in gilded calligraphy, in the editor's corner. The picture is white; the gold is the mask's colour. */
const mark = () =>
  createElement('span', {
    role: 'img',
    'aria-label': 'Prof. Dr. Ali Mohamed Salah',
    style: {
      display: 'block',
      height: 24,
      width: 69,
      background: 'linear-gradient(180deg, #f7e08c 0%, #e6bd4f 45%, #c9952f 100%)',
      WebkitMaskImage: 'url(/brand/calligraphy-name.png)',
      maskImage: 'url(/brand/calligraphy-name.png)',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
    },
  });

/** A picture's words, required: the picture will not save without them. */
const altText = () =>
  fields.text({ label: 'What the picture shows', description: 'For readers who cannot see it.', validation: { isRequired: true } });

/** A picture's file name inside an article: unique, so a replaced picture never reuses an old name. */
const uniqueName = (name: string) => `${Date.now().toString(36)}-${name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}`;

export default config({
  storage: github ? { kind: 'github', repo: { owner: 'iqrasti', name: 'Dralitaufiq' } } : { kind: 'local' },
  ui: { brand: { name: 'Articles', mark } },
  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/articles/*/',
      format: { contentField: 'content' },
      columns: ['date', 'language', 'published'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
          slug: { label: 'Web address', description: 'Made from the title. It does not need to be changed.' },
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
          description: 'The short text under the title in the list, and in search results. One or two sentences.',
          multiline: true,
          validation: { isRequired: true, length: { max: 300 } },
        }),
        cover: fields.conditional(fields.checkbox({ label: 'Picture', description: 'Tick to add a picture at the top of the article.' }), {
          true: fields.object(
            {
              src: fields.image({
                label: 'Picture file',
                description: 'A JPEG or WebP about 1600 px wide, under 500 KB.',
                ...upload,
                validation: { isRequired: true },
              }),
              alt: altText(),
            },
            { label: 'The picture' },
          ),
          false: fields.empty(),
        }),
        content: fields.markdoc({
          label: 'Article',
          description: 'The whole article. Headings, bold and italic, links, lists, quotes and pictures.',
          options: {
            heading: [2, 3],
            bold: true,
            italic: true,
            strikethrough: false,
            code: false,
            link: true,
            blockquote: true,
            orderedList: true,
            unorderedList: true,
            divider: true,
            table: false,
            codeBlock: false,
            image: { ...upload, transformFilename: uniqueName, schema: { alt: altText() } },
          },
        }),
        published: fields.checkbox({
          label: 'Publish on the website',
          description: 'Without the tick the article is saved but not shown on the website.',
          defaultValue: false,
        }),
      },
    }),
  },
});
