# 한국어 초안 검수

[EmDash f9e12e8](https://github.com/emdash-cms/emdash/commit/f9e12e82b3743c26dcb789c7272e48392ee4ff0b)의 빈 번역 중 **58개**에 초안이 있습니다. 사람의 화면 검수와 공식 반영은 별도입니다.

원문 옆의 코드 위치에서 쓰임을 확인하고, [로컬 미리보기 절차](CONTRIBUTING.md)를 따라 실제 화면에서 검수하세요.

[전체 현황](STATUS.md) · [용어 기준](GLOSSARY.md)

## [list.json](drafts/list.json) · 19개

| 원문 | 한국어 초안 | 코드 위치 |
| --- | --- | --- |
| <code>{collectionLabel} pagination</code> | <code>{collectionLabel} 페이지 이동</code> | [ContentList.tsx 963행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L963) |
| <code>{selectedCount, plural, one {Publish # item?} other {Publish # items?}}</code> | <code>{selectedCount, plural, one {항목 #개를 게시하시겠습니까?} other {항목 #개를 게시하시겠습니까?}}</code> | [ContentList.tsx 626행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L626) |
| <code>{selectedCount, plural, one {Set # item to draft?} other {Set # items to draft?}}</code> | <code>{selectedCount, plural, one {항목 #개를 초안으로 변경하시겠습니까?} other {항목 #개를 초안으로 변경하시겠습니까?}}</code> | [ContentList.tsx 667행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L667) |
| <code>{selectedCount, plural, one {This removes its schedule and publishes it immediately.} other {This removes their schedules and publishes them immediately.}}</code> | <code>{selectedCount, plural, one {예약을 취소하고 바로 게시합니다.} other {예약을 취소하고 바로 게시합니다.}}</code> | [ContentList.tsx 632행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L632) |
| <code>{selectedCount, plural, one {This removes its schedule. Visitors won't see it until you publish it again.} other {This removes their schedules. Visitors won't see them until you publish them again.}}</code> | <code>{selectedCount, plural, one {예약을 취소합니다. 다시 게시할 때까지 방문자에게 보이지 않습니다.} other {예약을 취소합니다. 다시 게시할 때까지 방문자에게 보이지 않습니다.}}</code> | [ContentList.tsx 673행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L673) |
| <code>{selectedCount, plural, one {Visitors will see it immediately.} other {Visitors will see them immediately.}}</code> | <code>{selectedCount, plural, one {방문자에게 바로 보입니다.} other {방문자에게 바로 보입니다.}}</code> | [ContentList.tsx 636행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L636) |
| <code>{selectedCount, plural, one {Visitors won't see it until you publish it again.} other {Visitors won't see them until you publish them again.}}</code> | <code>{selectedCount, plural, one {다시 게시할 때까지 방문자에게 보이지 않습니다.} other {다시 게시할 때까지 방문자에게 보이지 않습니다.}}</code> | [ContentList.tsx 678행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L678) |
| <code>Actions for {title}</code> | <code>‘{title}’ 작업</code> | [ContentList.tsx 1655행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1655) |
| <code>Ascending</code> | <code>오름차순</code> | [ContentList.tsx 1419행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1419) |
| <code>Descending</code> | <code>내림차순</code> | [ContentList.tsx 1423행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1423) |
| <code>Moving to trash...</code> | <code>휴지통으로 이동 중…</code> | [ContentList.tsx 1709행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1709) |
| <code>Order</code> | <code>정렬 순서</code> | [ContentList.tsx 1417행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1417) |
| <code>Sort</code> | <code>정렬</code> | [ContentList.tsx 1379행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1379) |
| <code>Sort by</code> | <code>정렬 기준</code> | [ContentList.tsx 1400행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1400) |
| <code>Sort by {label}, ascending</code> | <code>{label} 기준 오름차순 정렬</code> | [ContentList.tsx 1381행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1381) |
| <code>Sort by {label}, descending</code> | <code>{label} 기준 내림차순 정렬</code> | [ContentList.tsx 1382행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1382) |
| <code>Trash pagination</code> | <code>휴지통 페이지 이동</code> | [ContentList.tsx 1026행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1026) |
| <code>Unnamed user</code> | <code>이름 없는 사용자</code> | [ContentList.tsx 1138행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1138) |
| <code>View published</code> | <code>게시본 보기</code> | [ContentList.tsx 1683행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentList.tsx#L1683) |

## [editor.json](drafts/editor.json) · 23개

| 원문 | 한국어 초안 | 코드 위치 |
| --- | --- | --- |
| <code>Autosave paused</code> | <code>자동 저장 일시 중지</code> | [ContentEditor.tsx 283행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L283) |
| <code>Customize sidebar</code> | <code>사이드바 맞춤 설정</code> | [ContentEditor.tsx 3510행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3510) |
| <code>Dismiss save error</code> | <code>저장 오류 알림 닫기</code> | [ContentEditor.tsx 3810행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3810) |
| <code>Edit {itemLabel}: {tabEntryTitle}</code> | <code>{itemLabel} 편집 — {tabEntryTitle}</code> | [ContentEditor.tsx 2629행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L2629) |
| <code>Enter plain text...</code> | <code>서식 없는 텍스트 입력…</code> | [ContentEditor.tsx 4359행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L4359) |
| <code>Enter text...</code> | <code>텍스트 입력…</code> | [ContentEditor.tsx 4135행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L4135) |
| <code>Fix {field} in the {block} block to resume saving.</code> | <code>자동 저장을 다시 시작하려면 {block} 블록의 {field} 필드를 수정하세요.</code> | [ContentEditor.tsx 287행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L287) |
| <code>Fix the {block} block to resume saving.</code> | <code>자동 저장을 다시 시작하려면 {block} 블록을 수정하세요.</code> | [ContentEditor.tsx 286행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L286) |
| <code>Go back to editing first.</code> | <code>먼저 편집 화면으로 돌아가세요.</code> | [ContentEditor.tsx 2514행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L2514) |
| <code>Hide comments</code> | <code>편집 의견 숨기기</code> | [ContentEditor.tsx 3087행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3087) |
| <code>It has formatting this editor can’t keep.</code> | <code>이 편집기에서 유지할 수 없는 서식이 있습니다.</code> | [ContentEditor.tsx 3191행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3191) |
| <code>Joining…</code> | <code>공동 편집에 참여하는 중…</code> | [ContentEditor.tsx 3536행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3536) |
| <code>Not saved</code> | <code>저장되지 않음</code> | [ContentEditor.tsx 3540행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3540) |
| <code>Not saved yet</code> | <code>아직 저장하지 않음</code> | [ContentEditor.tsx 3552행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3552) |
| <code>Offline</code> | <code>오프라인</code> | [ContentEditor.tsx 3538행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3538) |
| <code>Save draft</code> | <code>초안 저장</code> | [ContentEditor.tsx 3440행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3440) |
| <code>Show</code> | <code>오류 위치 보기</code> | [ContentEditor.tsx 292행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L292) |
| <code>Show comments</code> | <code>편집 의견 보기</code> | [ContentEditor.tsx 3087행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3087) |
| <code>The plugin proposed a value this editor can't load.</code> | <code>플러그인이 제안한 값을 이 편집기에서 불러올 수 없습니다.</code> | [ContentEditor.tsx 2875행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L2875) |
| <code>The plugin result has formatting this editor can't show, so it wasn't applied.</code> | <code>플러그인 결과에 이 편집기에서 표시할 수 없는 서식이 있어 적용하지 않았습니다.</code> | [ContentEditor.tsx 2880행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L2880) |
| <code>This entry is still loading.</code> | <code>아직 항목을 불러오는 중입니다.</code> | [ContentEditor.tsx 2517행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L2517) |
| <code>Unsaved changes</code> | <code>저장하지 않은 변경 사항</code> | [ContentEditor.tsx 3545행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3545) |
| <code>Your change to {refusedFieldLabel} wasn’t saved</code> | <code>{refusedFieldLabel} 필드의 변경 사항을 저장하지 못했습니다</code> | [ContentEditor.tsx 3190행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentEditor.tsx#L3190) |

## [publishing.json](drafts/publishing.json) · 16개

| 원문 | 한국어 초안 | 코드 위치 |
| --- | --- | --- |
| <code>Change publication date: {0}</code> | <code>게시일 변경 ({0})</code> | [PublishingDateTimeEditor.tsx 656행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L656) |
| <code>Choose a date</code> | <code>날짜를 선택하세요.</code> | [PublishingDateTimeEditor.tsx 37행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L37) |
| <code>Choose a time in the future</code> | <code>현재보다 나중 시각을 선택하세요.</code> | [PublishingDateTimeEditor.tsx 41행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L41) |
| <code>Choose a valid date</code> | <code>올바른 날짜를 선택하세요.</code> | [PublishingDateTimeEditor.tsx 38행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L38) |
| <code>Choose the date this entry shows as published.</code> | <code>이 항목에 게시일로 표시할 날짜를 선택하세요.</code> | [PublishingDateTimeEditor.tsx 682행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L682) |
| <code>Choose when the unpublished changes go live.</code> | <code>아직 게시하지 않은 변경 사항을 공개할 시점을 선택하세요.</code> | [PublishingDateTimeEditor.tsx 524행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L524) |
| <code>Choose when this entry is published.</code> | <code>이 항목을 게시할 시점을 선택하세요.</code> | [PublishingDateTimeEditor.tsx 525행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L525) |
| <code>Edited by &lt;0&gt;{people}&lt;/0&gt;</code> | <code>편집한 사람 &lt;0&gt;{people}&lt;/0&gt;</code> | [ContentSettingsPanel.tsx 475행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L475) |
| <code>Enter a time</code> | <code>시간을 입력하세요.</code> | [PublishingDateTimeEditor.tsx 39행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L39) |
| <code>Enter a valid time</code> | <code>올바른 시간을 입력하세요.</code> | [PublishingDateTimeEditor.tsx 40행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L40) |
| <code>Saving creates a draft that stays off the site. You can publish it after the first save.</code> | <code>저장하면 사이트에 공개되지 않는 초안이 만들어집니다. 한 번 저장한 뒤 게시할 수 있습니다.</code> | [ContentSettingsPanel.tsx 180행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L180) |
| <code>Scheduled for {0}</code> | <code>{0}에 게시 예정</code> | [ContentSettingsPanel.tsx 156행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L156) |
| <code>That time does not exist in your time zone</code> | <code>설정한 시간대에 존재하지 않는 시각입니다.</code> | [PublishingDateTimeEditor.tsx 42행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/PublishingDateTimeEditor.tsx#L42) |
| <code>Unpublish</code> | <code>게시 취소</code> | [ContentSettingsPanel.tsx 534행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L534) |
| <code>Unpublish {itemLabel}?</code> | <code>{itemLabel} 게시를 취소하시겠습니까?</code> | [ContentSettingsPanel.tsx 532행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L532) |
| <code>Visitors won't see it until you publish it again. It stays as a draft.</code> | <code>초안으로 남습니다. 다시 게시할 때까지 방문자에게 보이지 않습니다.</code> | [ContentSettingsPanel.tsx 533행](https://github.com/emdash-cms/emdash/blob/f9e12e82b3743c26dcb789c7272e48392ee4ff0b/packages/admin/src/components/ContentSettingsPanel.tsx#L533) |
