# 한국어 번역에 참여하기

[번역 현황](STATUS.md)에서 화면을 고른 뒤 [열린 이슈](https://github.com/robfold/emdash-ko/issues)와 [열린 변경 제안](https://github.com/robfold/emdash-ko/pulls)을 확인하세요. 코드 수정 없이 [번역을 제안](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)해도 됩니다. 화면을 공유할 때는 개인정보, 비공개 글, 토큰을 가려 주세요.

## 새 초안 만들기

Node.js 22 이상과 npm이 필요합니다. 첫 실행 때 [기준 커밋](upstream.json)의 영어·한국어 PO 파일과 언어 설정을 내려받고 SHA-256을 대조합니다. 다음 실행부터는 `.cache/`에 저장한 사본을 사용합니다.

```sh
npm ci --ignore-scripts
npm test
npm run --silent list -- EmailSettings.tsx
```

마지막 명령은 이메일 설정에서 아직 초안이 없는 문구를 JSON 배열로 출력합니다. 번역할 항목만 골라 `drafts/email-settings.json`처럼 주제별 파일에 넣고 `ko`를 채우세요.

```json
[
  {
    "id": "Email Provider",
    "ko": "이메일 제공업체"
  }
]
```

- 기존 초안은 [검수표](REVIEW.md)의 파일 이름을 눌러 수정합니다.
- `id`, `context`, `source`는 출력 그대로 둡니다. `source`가 있으면 해당 영어 문장을 번역하세요. 같은 영어 단어라도 문맥에 따라 번역이 다를 수 있습니다.
- `{name}`, `{0}` 같은 변수와 `<0>…</0>` 같은 태그를 유지합니다. 복수형의 각 분기와 수량 기호 `#`도 보존합니다.
- [용어 기준](GLOSSARY.md)을 확인하세요. 이미 공식 번역이 있는 문구의 수정은 원문과 사유를 이슈에 남겨 주세요.

```sh
npm run build
npm test
```

빌드는 검수표와 현황을 갱신하고, 로컬 미리보기용 파일 두 개를 `build/`에 만듭니다. 변경 제안에는 `drafts/`에서 고친 파일과 갱신된 `REVIEW.md`, `STATUS.md`를 포함합니다. 생성된 표는 직접 편집하지 않습니다.

## 로컬 미리보기

아래 명령은 위 빌드를 마친 뒤 이 저장소의 루트에서 실행하세요. 별도 임시 폴더에 기준 커밋을 받습니다. EmDash가 요구하는 Node.js 버전과 pnpm 버전은 [공식 package.json](https://github.com/emdash-cms/emdash/blob/main/package.json)에서 확인하세요.

```sh
(
  set -eu
  preview=$(mktemp -d)
  ref=$(node -p "require('./upstream.json').commit")
  git -C "$preview" init -q
  git -C "$preview" fetch --depth=1 https://github.com/emdash-cms/emdash.git "$ref"
  git -C "$preview" checkout --detach FETCH_HEAD
  cp build/messages.po "$preview/packages/admin/src/locales/ko/messages.po"
  cp build/locales.ts "$preview/packages/admin/src/locales/locales.ts"
  cd "$preview"
  pnpm install --frozen-lockfile
  pnpm run locale:compile
  pnpm build
  pnpm --filter emdash-demo dev
)
```

데모의 관리자 화면에서 언어를 한국어로 바꿉니다. 시험용 글로 저장과 게시를 구분할 수 있는지, 긴 제목과 숫자가 들어가도 버튼이 잘리지 않는지 확인하세요. 검수 기록에 화면, 수행한 동작, 확인한 문구와 결과를 적어 주세요. 미리 확인하지 못한 문구는 초안으로 남깁니다.

## 공식 프로젝트에 반영할 때

1. [EmDash의 번역 지침](https://github.com/emdash-cms/emdash/blob/main/docs/src/content/docs/contributing/translating.mdx)과 [진행 중인 한국어 제안](https://github.com/emdash-cms/emdash/pulls?q=is%3Apr+is%3Aopen+Korean)을 확인합니다.
2. 한국어에 능통한 사람이 모든 대상 문구를 읽고 실행 중인 화면에서 검수합니다. 자동 검사는 문장이 자연스러운지 판정하지 않습니다.
3. 공식 저장소를 포크하고 최신 `main`에서 검수가 끝난 문구의 `msgstr`만 반영합니다. 공식 기여 지침에 따라 변경 내역 파일을 추가하고 AI 사용 범위를 밝힙니다. 미리보기용 `locales.ts`와 검수 전 문구는 포함하지 않습니다.

## 운영자가 기준 커밋을 갱신할 때

공식 저장소의 전체 커밋 SHA를 확인하고 `npm run sync -- <40자리-SHA>`를 실행합니다. 기존 초안의 원문이 바뀌었거나 공식 번역이 생기면 검사가 중단됩니다. 해당 초안을 비교해 정리하고 다시 실행합니다. `upstream.json`과 두 표의 차이를 확인한 뒤 `npm test`로 검증합니다.
