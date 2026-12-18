import assert from 'node:assert/strict';
import { parse } from '@messageformat/parser';
import { po } from 'gettext-parser';

// Ignore prose and allow Korean word order. Keep each ICU branch and tag scope.
function shape(tokens) {
  const stack = [];
  const parts = [];
  for (const t of tokens) {
    const scope = stack.join('/');
    if (t.type === 'content') {
      for (const [tag, close, id, single] of t.value.matchAll(/<(\/?)(\d+)\s*(\/?)>/g)) {
        if (close) {
          assert.equal(stack.pop(), id, '태그를 닫는 순서가 다릅니다.');
        } else {
          parts.push([stack.join('/'), tag]);
          if (!single) stack.push(id);
        }
      }
    } else if (t.cases) {
      const branches = t.cases.map(c => [c.key, shape(c.tokens)]).sort();
      parts.push([scope, t.type, t.arg, t.pluralOffset ?? 0, branches]);
    } else if (t.type === 'function') {
      parts.push([scope, t.type, t.arg, t.key, t.param?.map(p => p.ctx.text).join('')]);
    } else {
      parts.push([scope, t.type, t.arg]);
    }
  }
  assert.equal(stack.length, 0, '닫히지 않은 태그가 있습니다.');
  return parts.sort();
}

export function validate(source, ko) {
  assert.equal(typeof ko, 'string');
  assert(ko.trim(), '빈 번역은 등록할 수 없습니다.');
  assert.deepEqual(shape(parse(ko)), shape(parse(source)), '변수, 복수형 또는 태그가 다릅니다.');
}

const key = (id, context = '') => JSON.stringify([context, id]);

function readPO(text) {
  const { translations } = po.parse(text, { validation: true });
  return Object.values(translations).flatMap(Object.values).filter(m => m.msgid);
}

export function catalog(en, ko) {
  const english = new Map(readPO(en).map(m => [key(m.msgid, m.msgctxt), m.msgstr[0]]));
  const rows = new Map();
  for (const m of readPO(ko)) {
    const k = key(m.msgid, m.msgctxt);
    const source = english.get(k);
    assert(source && !rows.has(k), '영어와 한국어 목록이 일치하지 않습니다. ' + k);
    rows.set(k, {
      id: m.msgid, context: m.msgctxt, source, current: m.msgstr[0],
      refs: m.comments.reference.split(/\s+/)
    });
  }
  assert.equal(rows.size, english.size);
  return rows;
}

export function addTranslations(rows, batch, filename) {
  assert(Array.isArray(batch) && batch.length > 0, filename);
  for (const item of batch) {
    const k = key(item.id, item.context);
    const row = rows.get(k);
    assert(row, '원문 또는 문맥을 확인하세요. ' + k);
    assert(!row.file, '번역이 중복됩니다. ' + k);
    assert.equal(item.previous ?? '', row.current, '기존 번역이 다릅니다. 원본을 확인하세요. ' + k);
    assert.notEqual(item.ko, row.current, '원본과 같은 번역입니다. 이 항목을 제외하세요. ' + k);
    assert.deepEqual(Object.keys(item).sort(), [
      ...(row.context ? ['context'] : []), 'id', 'ko', ...(row.current ? ['previous'] : []), ...(row.source !== row.id ? ['source'] : [])
    ], '필드를 확인하세요. ' + k);
    if (row.source !== row.id) assert.equal(item.source, row.source, '영어 원문이 변경됐습니다. ' + k);
    try { validate(row.source, item.ko); }
    catch (error) { throw new Error(filename + ' ' + k + ' — ' + error.message, { cause: error }); }
    row.file = filename;
    row.translated = item.ko;
  }
}

// Keep upstream formatting, order, source references and untouched translations byte-for-byte.
export function renderPO(ko, rows) {
  const output = ko.split('\n\n').map(block => {
    if (!block.trim()) return block;
    const [m] = readPO(block);
    if (!m) return block;
    const row = rows.get(key(m.msgid, m.msgctxt));
    if (!row?.translated) return block;
    return block.replace(/\nmsgstr "[^\n]*"(?:\n"[^\n]*")*(?=\n?$)/, () => '\nmsgstr ' + JSON.stringify(row.translated));
  }).join('\n\n');
  const check = readPO(output);
  assert.equal(check.length, rows.size);
  for (const m of check) {
    const row = rows.get(key(m.msgid, m.msgctxt));
    assert.equal(m.msgstr[0], row.translated ?? row.current, m.msgid);
    if (m.msgstr[0]) {
      try { validate(row.source, m.msgstr[0]); }
      catch (error) { throw new Error(m.msgid + ' — ' + error.message, { cause: error }); }
    }
  }
  return output;
}
