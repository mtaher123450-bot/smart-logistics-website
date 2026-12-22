import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const websiteRoot = resolve('website');
const htmlFiles = readdirSync(websiteRoot)
  .filter((name) => name.endsWith('.html'))
  .map((name) => resolve(websiteRoot, name));
const html = readFileSync(resolve(websiteRoot, 'index.html'), 'utf8');

const references = htmlFiles.flatMap((htmlPath) => {
  const page = readFileSync(htmlPath, 'utf8');
  return [...page.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1])
    .filter((reference) =>
      !reference.includes('${') &&
      (reference.startsWith('./') || (reference.endsWith('.html') && !reference.includes('://')))
    );
});

for (const reference of references) {
  const cleanReference = reference.split(/[?#]/, 1)[0];
  const assetPath = resolve(websiteRoot, cleanReference);
  assert(
    assetPath.startsWith(`${websiteRoot}${sep}`),
    `Local reference escapes website/: ${reference}`,
  );
  assert(existsSync(assetPath), `Missing local reference: ${reference}`);
}

const jsonLd = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);
assert(jsonLd, 'Organization JSON-LD is missing');
JSON.parse(jsonLd[1]);

const sitemap = readFileSync(resolve(websiteRoot, 'sitemap.xml'), 'utf8');
assert(sitemap.includes('https://mtaher123450-bot.github.io/smart-logistics-website/'));
assert(existsSync(resolve(websiteRoot, 'robots.txt')));

console.log(`Website validation passed (${htmlFiles.length} pages, ${references.length} local references checked).`);
