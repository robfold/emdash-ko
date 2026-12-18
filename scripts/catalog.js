import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { addTranslations, catalog, renderPO } from './messages.js';
import { reports } from './reports.js';

const [action, arg] = process.argv.slice(2);
const read = path => readFileSync(path, 'utf8');
const sha = text => createHash('sha256').update(text).digest('hex');
const dir = 'packages/admin/src/locales';
const sync = action === 'sync';
const lock = sync ? { commit: arg, sha256: {} } : JSON.parse(read('upstream.json'));
assert(['sync', 'check', 'list', 'build', 'compare'].includes(action));
assert.match(lock.commit ?? '', /^[a-f0-9]{40}$/, 'EmDash의 전체 커밋 SHA를 지정하세요.');
const cache = '.cache/' + lock.commit;
mkdirSync(cache, { recursive: true });

async function fetchSource(path) {
  const local = cache + '/' + path.replaceAll('/', '-');
  let text;
  if (!sync && existsSync(local)) {
    text = read(local);
  } else {
    const url = 'https://raw.githubusercontent.com/emdash-cms/emdash/' + lock.commit + '/' + dir + '/' + path;
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(res.status + ' ' + url);
    text = await res.text();
  }
  if (sync) lock.sha256[path] = sha(text);
  assert.equal(sha(text), lock.sha256[path], path + ' 지문 불일치. .cache의 사본을 확인하세요.');
  if (sync || !existsSync(local)) writeFileSync(local, text);
  return text;
}

const [en, ko, locales] = await Promise.all(['en/messages.po', 'ko/messages.po', 'locales.ts'].map(fetchSource));
const locale = locales.match(/\bcode:\s*"ko",[^{}]*?enabled:\s*(true|false)/g);
assert.equal(locale?.length, 1, '한국어 설정 위치를 확인하세요.');
const enabled = locale[0].endsWith('true');
const rows = catalog(en, ko);
for (const file of readdirSync('translations').filter(f => f.endsWith('.json')).sort()) {
  assert.match(file, /^[a-z0-9-]+\.json$/);
  addTranslations(rows, JSON.parse(read('translations/' + file)), file);
}

const all = [...rows.values()];
const changed = all.filter(r => r.translated);
const todo = all.filter(r => !r.current && !r.translated);
console.error('롭폴드 한국어판 ' + (all.length - todo.length) + '/' + all.length +
  ' · 번역 차이 ' + changed.length + ' · 미번역 ' + todo.length);
if (action === 'list') {
  const items = todo.filter(r => !arg || r.refs.some(ref => ref.includes(arg)) || r.source.includes(arg));
  console.log(JSON.stringify(items.map(r => ({
    id: r.id, context: r.context, ...(r.id !== r.source && { source: r.source }), ko: ''
  })), null, 2));
} else {
  const output = renderPO(ko, rows);
  const docs = reports(lock.commit, enabled, all, changed, todo);
  const config = enabled ? locales : locales.replace(locale[0], locale[0].replace(/false$/, 'true'));
  if (action === 'check' || action === 'compare') {
    assert.equal(todo.length, 0, '미번역 문구가 있습니다. npm run list로 확인하세요.');
  }
  if (action === 'compare') {
    assert(arg, '한국어판 소스 경로를 지정하세요.');
    const same = (path, text) => assert.equal(sha(read(join(arg, dir, path))), sha(text), path + ' 불일치');
    same('en/messages.po', en);
    same('ko/messages.po', output);
    same('locales.ts', config);
    console.log('영어 원문, 한국어 번역과 언어 설정이 일치합니다.');
  } else if (action === 'check') {
    for (const [path, text] of Object.entries(docs)) {
      assert(read(path) === text, path + ' 갱신이 필요합니다. npm run build를 실행하세요.');
    }
  } else {
    mkdirSync('build', { recursive: true });
    writeFileSync('build/messages.po', output);
    writeFileSync('build/locales.ts', config);
    for (const [path, text] of Object.entries(docs)) writeFileSync(path, text);
    if (sync) {
      lock.sha256 = Object.fromEntries(Object.entries(lock.sha256).sort());
      writeFileSync('upstream.json', JSON.stringify(lock, null, 2) + '\n');
    }
  }
}
