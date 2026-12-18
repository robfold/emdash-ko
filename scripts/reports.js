const code = s => '<code>' + s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('|', '&#124;').replaceAll('\n', '↵') + '</code>';
const compact = n => n.toLocaleString('en-US');
const describe = r => code(r.source) + (r.context ? ' · 문맥 ' + code(r.context) : '') +
  (r.id === r.source ? '' : ' · ID ' + code(r.id));

export function reports(commit, enabled, all, changed, todo) {
  const root = 'https://github.com/emdash-cms/emdash/blob/' + commit + '/';
  const upstream = '[EmDash ' + commit.slice(0, 7) + '](https://github.com/emdash-cms/emdash/commit/' + commit + ')';
  const corrections = changed.filter(r => r.current).length;
  const added = changed.length - corrections;
  const status = [
    '# 롭폴드 한국어판 번역 현황', '',
    '이 저장소에서 만든 한국어판은 관리자 언어 목록에 **한국어**를 표시합니다. 기준 원본인 ' + upstream +
      '에서는 한국어 선택이 ' + (enabled ? '켜져' : '꺼져') + ' 있습니다.', '',
    '| 전체 | 원본 번역 유지 | 새 번역 | 기존 번역 교정 | 미번역 |',
    '| ---: | ---: | ---: | ---: | ---: |',
    '| ' + [all.length, all.length - changed.length - todo.length, added, corrections, todo.length].map(compact).join(' | ') + ' |', '',
    '집계 범위는 관리자 번역 파일입니다. 사용자 콘텐츠와 플러그인이 별도로 표시하는 문구는 포함하지 않습니다.', '',
    '[수정한 문구](REVIEW.md) · [번역 참여](CONTRIBUTING.md) · [한국어판 실행 소스](https://github.com/robfold/emdash/tree/ko)', ''
  ];
  if (todo.length) status.push('## 번역할 문구', '', '여러 곳에서 쓰는 문구는 첫 파일에 한 번만 셉니다.', '');
  const groups = Object.entries(Object.groupBy(todo, r => r.refs[0].split(':')[0]));
  groups.sort(([a, x], [b, y]) => y.length - x.length || a.localeCompare(b, 'en'));
  for (const [path, items] of groups) {
    const file = path.replace('packages/admin/src/', '');
    status.push('<details>', '<summary>' + file + ' · ' + items.length + '개</summary>', '');
    for (const r of items) {
      const line = r.refs[0].split(':')[1];
      status.push('- [' + line + '행](' + root + path + '#L' + line + ') ' + describe(r));
    }
    status.push('', '</details>', '');
  }

  const review = [
    '# 한국어판 번역 대조표', '',
    upstream + ' 기준으로 새로 번역한 문구 ' + compact(added) + '개와 기존 번역을 다듬은 문구 ' +
      compact(corrections) + '개입니다. 파일 이름을 누르면 번역을, 줄 번호를 누르면 해당 코드를 볼 수 있습니다.', '',
    '[전체 현황](STATUS.md) · [용어 기준](GLOSSARY.md) · [수정 방법](CONTRIBUTING.md)', ''
  ];
  for (const [file, items] of Object.entries(Object.groupBy(changed, r => r.file)).sort()) {
    review.push('## [' + file + '](translations/' + file + ') · ' + items.length + '개', '',
      '| 원문 | 한국어판 | 코드 위치 |', '| --- | --- | --- |');
    for (const r of items) {
      const [path, line] = r.refs[0].split(':');
      const link = '[' + path.split('/').at(-1) + ' ' + line + '행](' + root + path + '#L' + line + ')';
      review.push('| ' + describe(r) + ' | ' + code(r.translated) + (r.current ? '<br>기존 번역 ' + code(r.current) : '') + ' | ' + link + ' |');
    }
    review.push('');
  }
  return { 'STATUS.md': status.join('\n'), 'REVIEW.md': review.join('\n') };
}
