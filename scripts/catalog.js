import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { addDrafts, catalog, renderPO } from './messages.js';
import { reports } from './reports.js';

const [action, arg] = process.argv.slice(2);
const read = path => readFileSync(path, 'utf8');
const sha = text => createHash('sha256').update(text).digest('hex');
const dir = 'packages/admin/src/locales';
const sync = action === 'sync';
const lock = sync ? { commit: arg, sha256: {} } : JSON.parse(read('upstream.json'));
assert(['sync', 'check', 'list', 'build'].includes(action));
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
for (const file of readdirSync('drafts').filter(f => f.endsWith('.json')).sort()) {
  assert.match(file, /^[a-z0-9-]+\.json$/);
  addDrafts(rows, JSON.parse(read('drafts/' + file)), file);
}

const all = [...rows.values()];
const missing = all.filter(r => !r.current);
const drafts = missing.filter(r => r.draft);
const todo = missing.filter(r => !r.draft);
console.error('공식 ' + (all.length - missing.length) + '/' + all.length + ' · 미번역 ' + missing.length +
  ' · 검수 전 초안 ' + drafts.length + ' · 초안 없음 ' + todo.length + ' · 한국어 선택 ' + (enabled ? '가능' : '불가'));

if (action === 'list') {
  const items = todo.filter(r => !arg || r.refs.some(ref => ref.includes(arg)) || r.source.includes(arg));
  console.log(JSON.stringify(items.map(r => ({
    id: r.id, context: r.context, ...(r.id !== r.source && { source: r.source }), ko: ''
  })), null, 2));
} else {
  const output = renderPO(ko, rows);
  const docs = reports(lock.commit, enabled, all, drafts, todo);
  if (action === 'check') {
    for (const [path, text] of Object.entries(docs)) {
      assert(read(path) === text, path + ' 갱신이 필요합니다. npm run build를 실행하세요.');
    }
  } else {
    mkdirSync('build', { recursive: true });
    writeFileSync('build/messages.po', output);
    const preview = enabled ? locales : locales.replace(locale[0], locale[0].replace(/false$/, 'true'));
    writeFileSync('build/locales.ts', preview);
    for (const [path, text] of Object.entries(docs)) writeFileSync(path, text);
    if (sync) {
      lock.sha256 = Object.fromEntries(Object.entries(lock.sha256).sort());
      writeFileSync('upstream.json', JSON.stringify(lock, null, 2) + '\n');
    }
  }
}
