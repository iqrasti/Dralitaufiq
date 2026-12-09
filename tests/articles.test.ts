import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split, toHtml } from '../src/lib/article-loader.ts';

/* The article files the editor writes: a YAML header, then a Markdoc body. */

test('split reads the header and keeps the body', () => {
  const { data, body } = split('---\ntitle: Patience\npublished: true\ncover:\n  image: null\n  alt: ""\n---\nFirst.\n\nSecond.\n');
  assert.deepEqual(data, { title: 'Patience', published: true, cover: { image: null, alt: '' } });
  assert.equal(body, 'First.\n\nSecond.\n');
});

test('a file without a header is all body', () => {
  assert.deepEqual(split('Just text.'), { data: {}, body: 'Just text.' });
});

test('toHtml makes paragraphs, headings and lists, and escapes raw tags', () => {
  const html = toHtml('## Heading\n\nA <script>x</script> line.\n\n- one\n- two\n');
  assert.match(html, /<h2[^>]*>Heading<\/h2>/);
  assert.match(html, /<li>one<\/li>/);
  assert.doesNotMatch(html, /<script>/);
});
