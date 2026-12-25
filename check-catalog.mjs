// Run with node check-catalog.mjs before publishing.
import {readFileSync, readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {strict as assert} from 'node:assert';
import {posix} from 'node:path';
const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const volumes = runInNewContext(read('catalog.js') + '\ncatalog', {}, {timeout:1000});
const ids = new Set(), pages = new Map();
function register(id) {
  assert.match(id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert(!ids.has(id), '重复 ID '+id);
  ids.add(id);
}
assert(volumes.length);
for (const v of volumes) {
  register(v.id);
  assert(v.name && v.environment && v.reports.length);
  for (const r of v.reports) {
    register(r.id);
    for (const key of ['hero','title','version','path']) assert.equal(typeof r[key], 'string', r.id+' / '+key);
    assert(r.hero.trim() && r.title.trim() && r.version.trim());
    assert.match(r.path,/^Sanmou\/(?:[^/\\?#]+\/)*[^/\\?#]+\.html$/);
    assert.equal(posix.normalize(r.path),r.path);
    assert(!pages.has(r.path),'重复文件 '+r.path);
    const html = read(r.path);
    assert.match(html,/<title>[^<]+<\/title>/i);
    pages.set(r.path,html);
  }
}
const files = readdirSync(new URL('Sanmou/',import.meta.url),{recursive:true})
  .filter(f=>f.endsWith('.html')).map(f=>'Sanmou/'+f.replaceAll('\\','/'));
assert.deepEqual([...pages.keys()].sort(),files.sort(),'目录与 HTML 文件列表不同');
for(const [file, html] of pages) {
  for(const [,href] of html.matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["']/gi)) {
    if (/^(https?:|mailto:)/i.test(href)) continue;
    const [path,anchor]=decodeURI(href).split('#');
    const dest=path?posix.join(posix.dirname(file),path):file;
    assert(pages.has(dest),file+' → '+href);
    if(anchor)assert(pages.get(dest).includes('id="'+anchor+'"')||pages.get(dest).includes("id='"+anchor+"'"),file+' → '+href);
  }
}
console.log('目录通过 · '+volumes.length+' 卷 · '+pages.size+' 篇');
