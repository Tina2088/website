const fs = require('fs');
const path = require('path');

const filePath = path.join(process.env.TEMP || process.env.TMP, 'trending.html');
const html = fs.readFileSync(filePath, 'utf8');

const repoMatches = [...html.matchAll(/h2 class="h3 lh-condensed"[^>]*>([\s\S]*?)<\/h2>/g)];
const repos = repoMatches.map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());

const descMatches = [...html.matchAll(/class="col-9 color-fg-muted my-1 pr-4"[^>]*>([\s\S]*?)<\/p>/g)];
const descs = descMatches.map(m => m[1].replace(/<[^>]+>/g, '').trim());

const langMatches = [...html.matchAll(/itemprop="programmingLanguage">(.*?)<\/span>/g)];
const langs = langMatches.map(m => m[1]);

const starMatches = [...html.matchAll(/(\d[\d,]*)\s*stars today/g)];
const stars = starMatches.map(m => m[1]);

for (let i = 0; i < Math.min(15, repos.length); i++) {
  console.log((i+1) + '. ' + repos[i]);
  console.log('   语言: ' + (langs[i]||'N/A') + ' | 今日新增⭐ ' + (stars[i]||'N/A'));
  console.log('   ' + (descs[i]||'').substring(0,100));
  console.log();
}
