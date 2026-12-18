import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const websiteRoot = resolve('website');
const htmlPath = resolve(websiteRoot, 'index.html');
const html = readFileSync(htmlPath, 'utf8');

const references = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((reference) => reference.startsWith('./'));

for (const reference of references) {
  const assetPath = resolve(websiteRoot, reference);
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

console.log(`Website validation passed (${references.length} local references checked).`);
