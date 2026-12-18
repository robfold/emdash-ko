import test from 'node:test';
import assert from 'node:assert/strict';
import { addTranslations, catalog, renderPO, validate } from './messages.js';

test('변수 순서 변경은 허용하고 누락, 중복, 이름 변경을 감지한다', () => {
  validate('{name} · {count}', '{count}개 · {name}');
  for (const text of ['', '저장', '{label}', '{name}{name}']) {
    assert.throws(() => validate('Save {name}', text));
  }
});

test('태그 안의 변수와 태그 중첩을 보존한다', () => {
  const source = '<0><1>{name}</1></0> saved';
  validate(source, '저장한 사람 <0><1>{name}</1></0>');
  for (const text of ['<0><1></1>{name}</0>', '<0><1>{name}</0></1>', '<0>{name}</0>', '<1>{name}']) {
    assert.throws(() => validate(source, text));
  }
});

test('복수형 분기와 분기별 수량 기호를 검사한다', () => {
  const source = '{n, plural, one {# post} other {# posts}}';
  validate(source, '{n, plural, one {글 #개} other {글 #개}}');
  assert.throws(() => validate(source, '{n, plural, other {글 #개}}'));
  assert.throws(() => validate(source, '{n, plural, one {글} other {글 #개}}'));
  assert.throws(() => validate(source, '{n, plural, one {글 #개} other {글 #개}'));
});

const header = 'msgid ""\nmsgstr ""\n"Content-Type: text/plain; charset=utf-8\\n"\n\n';
const existing = '#: foo:1\nmsgid "Comment"\nmsgstr "댓글"\n\n';
const entry = '#: foo:2\nmsgctxt "edit"\nmsgid "Comment"\nmsgstr ';
const ko = header + existing + entry + '""\n';
const en = ko.replace('댓글', 'Comment').replace(/""\n$/, '"Comment"\n');
const draft = { id: 'Comment', context: 'edit', ko: '편집 의견' };

test('문맥이 다른 같은 원문을 구분하고 원본의 나머지 바이트를 유지한다', () => {
  const rows = catalog(en, ko);
  addTranslations(rows, [draft], 'editor.json');
  assert.equal(renderPO(ko, rows), header + existing + entry + '"편집 의견"\n');
  assert.throws(() => addTranslations(rows, [draft], 'again.json'));
});

test('기존 번역 덮어쓰기, 없는 원문, 명시적 ID가 가리키는 원문의 변경을 거부한다', () => {
  const rows = catalog(en, ko);
  for (const id of ['Comment', 'Unknown']) {
    assert.throws(() => addTranslations(rows, [{ id, ko: '의견' }], 'wrong.json'));
  }
  const changed = catalog(en.replace(/"Comment"\n$/, '"Reply"\n'), ko);
  assert.throws(() => addTranslations(changed, [{ ...draft, source: 'Comment' }], 'old.json'));
  addTranslations(changed, [{ ...draft, source: 'Reply' }], 'new.json');
});

test('교정할 때는 원본과 일치하는 이전 번역이 있어야 한다', () => {
  const correction = { id: 'Comment', previous: '댓글', ko: '답글' };
  const rows = catalog(en, ko);
  addTranslations(rows, [correction], 'corrections.json');
  assert.equal(renderPO(ko, rows), ko.replace('댓글', '답글'));
  for (const previous of ['옛 번역', '', undefined]) {
    assert.throws(() => addTranslations(catalog(en, ko), [{ ...correction, previous }], 'stale.json'));
  }
  assert.throws(() => addTranslations(catalog(en, ko), [{ ...correction, ko: '댓글' }], 'same.json'));
});

test('여러 줄인 번역도 다음 항목과 문맥을 보존하며 교정한다', () => {
  const multi = ko.replace('"댓글"', '""\n"댓"\n"글"');
  const rows = catalog(en, multi);
  addTranslations(rows, [{ id: 'Comment', previous: '댓글', ko: '답글' }], 'one.json');
  assert.equal(renderPO(multi, rows), ko.replace('댓글', '답글'));
});

test('원본에서 가져온 번역도 변수와 태그를 검증한다', () => {
  const broken = ko.replace('댓글', '댓글 {name}');
  assert.throws(() => renderPO(broken, catalog(en, broken)));
});
