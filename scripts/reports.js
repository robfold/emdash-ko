const code = s => '<code>' + s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('|', '&#124;').replaceAll('\n', '↵') + '</code>';
const compact = n => n.toLocaleString('en-US');
const describe = r => code(r.source) + (r.context ? ' · 문맥 ' + code(r.context) : '') +
  (r.id === r.source ? '' : ' · ID ' + code(r.id));

export function reports(commit, enabled, all, drafts, todo) {
  const root = 'https://github.com/emdash-cms/emdash/blob/' + commit + '/';
  const upstream = '[EmDash ' + commit.slice(0, 7) + '](https://github.com/emdash-cms/emdash/commit/' + commit + ')';
  const current = all.length - todo.length - drafts.length;
  const status = [
    '# 한국어 번역 현황', '',
    upstream + ' 기준으로 관리자 화면의 한국어 선택은 **' + (enabled ? '켜져' : '꺼져') + ' 있습니다**.', '',
    '| 전체 | 공식 번역 | 공식 미번역 | 미번역 중 초안 있음 | 초안 없음 |',
    '| ---: | ---: | ---: | ---: | ---: |',
    '| ' + [all.length, current, all.length - current, drafts.length, todo.length].map(compact).join(' | ') + ' |', '',
    '[한국어 초안 검수](REVIEW.md) · [번역 참여 방법](CONTRIBUTING.md) · [원본 언어 설정](' + root + 'packages/admin/src/locales/locales.ts)', '',
    '## 초안이 필요한 문구', '',
    '파일 이름을 눌러 문구를 펼치세요. 줄 번호를 누르면 이 문구가 쓰이는 코드를 볼 수 있습니다. 여러 곳에서 쓰는 문구는 첫 파일에 한 번만 셉니다.', ''
  ];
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
    '# 한국어 초안 검수', '',
    upstream + '의 빈 번역 중 **' + drafts.length + '개**에 초안이 있습니다. 사람의 화면 검수와 공식 반영은 별도입니다.', '',
    '원문 옆의 코드 위치에서 쓰임을 확인하고, [로컬 미리보기 절차](CONTRIBUTING.md)를 따라 실제 화면에서 검수하세요.', '',
    '[전체 현황](STATUS.md) · [용어 기준](GLOSSARY.md)', ''
  ];
  for (const [file, items] of Object.entries(Object.groupBy(drafts, r => r.file))) {
    review.push('## [' + file + '](drafts/' + file + ') · ' + items.length + '개', '',
      '| 원문 | 한국어 초안 | 코드 위치 |', '| --- | --- | --- |');
    for (const r of items) {
      const [path, line] = r.refs[0].split(':');
      const link = '[' + path.split('/').at(-1) + ' ' + line + '행](' + root + path + '#L' + line + ')';
      review.push('| ' + describe(r) + ' | ' + code(r.draft) + ' | ' + link + ' |');
    }
    review.push('');
  }
  return { 'STATUS.md': status.join('\n'), 'REVIEW.md': review.join('\n') };
}
