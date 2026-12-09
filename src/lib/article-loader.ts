/**
 * Reads the articles the editor writes (keystatic.config.ts): src/content/articles/<slug>/index.mdoc,
 * a YAML header and a Markdoc body. Astro's own loaders do not read .mdoc without the Markdoc
 * integration, so this reads the files itself and turns the body into HTML with Markdoc.
 *
 * A folder with no articles in it is fine: the collection is then empty.
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Markdoc from '@markdoc/markdoc';
import { parse as yaml } from 'yaml';
import type { Loader } from 'astro/loaders';

/** Splits "---\nyaml\n---\nbody" into its parts. */
export function split(source: string): { data: unknown; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  return m ? { data: yaml(m[1]) ?? {}, body: m[2] } : { data: {}, body: source };
}

export function toHtml(body: string): string {
  const tree = Markdoc.parse(body);
  return Markdoc.renderers.html(Markdoc.transform(tree));
}

export function articleLoader(dir: string): Loader {
  return {
    name: 'articles',
    load: async ({ store, parseData, generateDigest, logger, watcher }) => {
      const read = async () => {
        store.clear();
        if (!existsSync(dir)) return;
        for (const e of await readdir(dir, { withFileTypes: true })) {
          const file = join(dir, e.name, 'index.mdoc');
          if (!e.isDirectory() || !existsSync(file)) continue;
          const source = await readFile(file, 'utf8');
          const { data, body } = split(source);
          try {
            const parsed = await parseData({ id: e.name, data: data as Record<string, unknown> });
            store.set({ id: e.name, data: parsed, body, digest: generateDigest(source), rendered: { html: toHtml(body) } });
          } catch (err) {
            logger.error(`articles/${e.name}: ${err instanceof Error ? err.message : err}`);
            throw err;
          }
        }
      };
      await read();
      /* In dev, saving in the editor writes a file here: read the folder again. */
      if (watcher) {
        watcher.add(dir);
        const again = (p: string) => p.split('\\').join('/').includes(dir) && read();
        watcher.on('change', again).on('add', again).on('unlink', again);
      }
    },
  };
}
