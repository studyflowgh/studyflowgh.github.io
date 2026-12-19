// Builds StudyFlow's shared lesson catalog: lessons/<query-slug>.json, one file per lesson search.
// Runs daily on GitHub Actions. YouTube allows about 100 searches a day per project, so each run
// searches only the missing or oldest queries, then stops. Students' phones read these files first
// and only search YouTube themselves for courses that are not in the catalog.
//
// Env: YT_SERVER_KEY (required, a YouTube Data API key restricted to that API), MAX_SEARCHES (default 90),
//      MOCK=1 to test without calling YouTube.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'lessons');
const KEY = process.env.YT_SERVER_KEY || '';
const MAX = Number(process.env.MAX_SEARCHES || 90);
const MOCK = process.env.MOCK === '1';
const REFRESH_DAYS = 30;

// Must match lessonSlug() in the apps.
export const slug = q => q.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120);

const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function search(q) {
  if (MOCK) return [{ id: 'mock' + slug(q).slice(0, 6), title: 'Mock lesson: ' + q, ch: 'Mock channel', th: '' }];
  const u = 'https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=15&safeSearch=strict' +
    '&videoEmbeddable=true&videoSyndicated=true&relevanceLanguage=en&regionCode=GH&q=' + encodeURIComponent(q) + '&key=' + KEY;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15000);
    let r;
    try { r = await fetch(u, { signal: ctl.signal }); } catch (e) { r = null; } finally { clearTimeout(t); }
    if (r && r.ok) {
      const j = await r.json();
      return (j.items || []).filter(o => o.id && o.id.videoId).map(o => ({
        id: o.id.videoId, title: dec(o.snippet.title), ch: dec(o.snippet.channelTitle || ''), th: o.snippet.thumbnails?.medium?.url || ''
      }));
    }
    if (r && r.status === 403) { const e = new Error('quota'); e.quota = true; throw e; }   // daily allowance used up: stop for today
    if (r && r.status === 400) throw new Error('bad request for ' + q);
    await sleep(1000 * 2 ** attempt + Math.random() * 500);                                    // 5xx or network: back off, max 3 tries
  }
  throw new Error('YouTube kept failing for ' + q);
}

async function main() {
  // A missing key is an error, not a quiet success: the run turns red and GitHub emails the owner.
  if (!KEY && !MOCK) { console.error('YT_SERVER_KEY is not set. Add it in GitHub: Settings › Secrets and variables › Actions › New repository secret.'); process.exit(1); }
  const { queries, courses } = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/courses.json'), 'utf8'));
  fs.mkdirSync(OUT, { recursive: true });
  const all = courses.flatMap(c => queries.map(q => `${c} ${q}`));
  const age = q => { try { return JSON.parse(fs.readFileSync(path.join(OUT, slug(q) + '.json'), 'utf8')).at; } catch { return 0; } };
  const due = all.map(q => [q, age(q)]).filter(([, at]) => Date.now() - at > REFRESH_DAYS * 864e5).sort((a, b) => a[1] - b[1]).slice(0, MAX);
  console.log(`${all.length} lesson searches in the catalog; ${due.length} to fetch now (max ${MAX}).`);
  let done = 0;
  for (const [q] of due) {
    try {
      const items = await search(q);
      if (items.length) fs.writeFileSync(path.join(OUT, slug(q) + '.json'), JSON.stringify({ q, at: Date.now(), items }));
      done++;
    } catch (e) {
      if (e.quota) { console.log('YouTube daily allowance reached; the rest will be fetched tomorrow.'); break; }
      console.log('Skipped:', e.message);
    }
    await sleep(250);
  }
  const have = fs.readdirSync(OUT).filter(f => f.endsWith('.json')).length;
  console.log(`Fetched ${done}. Catalog now holds ${have} of ${all.length}.`);
}
main().catch(e => { console.error(e); process.exit(1); });
