import fs from 'node:fs';
import path from 'node:path';

const geoTs = fs.readFileSync('src/types/geo.ts', 'utf8');
const codeBlock = geoTs.split('export type CountryCode =')[1].split(';')[0];
const countryCodes = [...codeBlock.matchAll(/'([A-Z]{2})'/g)].map((m) => m[1]);

const duelFiles = [
  'duels.ts',
  'duelsExtra.ts',
  'duelsAfricaAsia.ts',
  'duelsGlobalRest.ts',
  'duelsIslands.ts',
];
const duelIds = [];
for (const f of duelFiles) {
  const txt = fs.readFileSync(path.join('src/data', f), 'utf8');
  for (const m of txt.matchAll(/id:\s*'([^']+)',\s*\r?\n\s*title:/g)) {
    duelIds.push(m[1]);
  }
}

const brTs = fs.readFileSync('src/data/brazilStates.ts', 'utf8');
const ufIds = [...brTs.matchAll(/id:\s*'([a-z]{2})',\s*\r?\n\s*uf:/g)].map((m) => m[1]);

const base = 'https://geoguia.kaversgames.com.br';
const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: `${base}/`, priority: '1.0', changefreq: 'weekly' },
  { loc: `${base}/?tab=duels`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=duels&amp;filtro=Ilhas`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=maps&amp;sub=world`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=maps&amp;sub=brazil`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${base}/?tab=scripts`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=roadLines`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=bollards`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=signs`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=plates`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=poles`, priority: '0.85', changefreq: 'monthly' },
  { loc: `${base}/?tab=catalog&amp;cat=googleCar`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=catalog&amp;sub=vegetation`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=countries`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${base}/?tab=training&amp;sub=quiz`, priority: '0.95', changefreq: 'weekly' },
  { loc: `${base}/?tab=training&amp;sub=eliminator`, priority: '0.9', changefreq: 'weekly' },
];

for (const d of duelIds) {
  urls.push({ loc: `${base}/?tab=duels&amp;duel=${d}`, priority: '0.8', changefreq: 'monthly' });
}
for (const c of countryCodes) {
  urls.push({ loc: `${base}/?tab=countries&amp;pais=${c}`, priority: '0.8', changefreq: 'monthly' });
}
for (const uf of ufIds) {
  urls.push({
    loc: `${base}/?tab=maps&amp;sub=brazil&amp;uf=${uf}`,
    priority: '0.75',
    changefreq: 'monthly',
  });
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n') +
  `\n</urlset>\n`;

fs.writeFileSync('public/sitemap.xml', xml, 'utf8');
console.log(
  `Generated sitemap.xml with ${urls.length} URLs (duels: ${duelIds.length}, countries: ${countryCodes.length}, UFs: ${ufIds.length})`
);
