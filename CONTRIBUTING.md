# 한국어판에 기여하기

번역 제안과 변경 요청은 [롭폴드 한국어판](https://github.com/robfold/emdash-ko)에서 받습니다. [이슈](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)에 재현할 화면과 바꾸고 싶은 표현을 적거나, 아래 순서로 번역을 수정하세요.

## 번역 수정하기

Node.js 22 이상과 npm이 필요합니다. 첫 실행 시 [기준 커밋](upstream.json)의 원문과 한국어 번역, 언어 설정을 내려받아 SHA-256을 대조합니다. 이후에는 `.cache/`에 저장한 파일을 검사해 재사용합니다.

```sh
npm ci --ignore-scripts
npm test
npm run --silent list
```

1. [대조표](REVIEW.md)에서 화면에 나온 문구를 찾아 해당 [번역 파일](translations/)의 `ko`를 수정합니다. 대조표에 없는 미번역 항목은 `npm run --silent list -- EmailSettings.tsx`처럼 파일 이름이나 원문으로 찾습니다. 미번역 문구가 없으면 빈 배열이 나옵니다.
2. 새 번역은 같은 주제의 JSON 배열에 추가합니다. `id`, `context`, `source`는 출력 그대로 둡니다. `source`가 있으면 해당 문장을 번역합니다.
3. 원본의 기존 한국어를 교정할 때는 [corrections.json](translations/corrections.json)에 `previous`로 원본 한국어를 함께 적습니다. 원본에서 이미 바뀐 번역을 실수로 덮어쓰지 않도록 이전 값이 일치할 때만 적용합니다.
4. 변수, 태그, 복수형 분기와 수량 기호를 보존하세요. [용어 기준](GLOSSARY.md)을 확인하고 아래 명령을 실행합니다.

```sh
npm run build
npm test
```

빌드가 `STATUS.md`와 `REVIEW.md`를 다시 쓰고 `build/messages.po`와 `build/locales.ts`를 만듭니다. 변경 요청에 번역 파일과 갱신한 표를 포함하세요. 테스트는 전체 번역의 누락과 변수·태그·복수형 오류, 표의 갱신 여부를 검사합니다.

## 실행 화면 확인하기

[한국어판 실행 방법](README.md#내-컴퓨터에서-실행하기)의 `git clone` 명령으로 이 저장소 옆에 `emdash-korean`을 준비하고 의존성을 설치합니다. 이 단계에는 Git 이력이 필요해 ZIP으로 받은 소스는 쓸 수 없습니다. 실행 중인 데모를 종료한 뒤 번역 저장소에서 아래 명령을 실행하세요. 두 파일에 로컬 변경이 있으면 복사를 멈춥니다.

```sh
(
  set -eu
  src=../emdash-korean
  dir=packages/admin/src/locales
  git -C "$src" diff --quiet HEAD -- "$dir/ko/messages.po" "$dir/locales.ts"
  npm run build
  npm test
  cp build/messages.po "$src/$dir/ko/messages.po"
  cp build/locales.ts "$src/$dir/locales.ts"
  npm run compare -- "$src"
  cd "$src"
  pnpm build
  pnpm --filter emdash-demo dev --host localhost
)
```

`npm run compare`는 파일을 수정하지 않습니다. 실행용 소스의 영문, 한국어 번역, 언어 설정을 현재 번역으로 만든 결과와 대조합니다. 관리자 화면에서 한국어 선택, 새로고침 후 언어 유지, 바꾼 문구와 긴 버튼을 확인하세요. AI를 사용했다면 사용 범위와 직접 검수한 화면을 구분해 적으세요.

## 원본 업데이트 반영하기

1. [원본](https://github.com/emdash-cms/emdash)의 적용할 커밋을 정하고 양쪽 저장소에 작업 브랜치를 만듭니다. 실행용 소스의 `ko` 브랜치에는 같은 원본 커밋을 병합합니다. 원본의 새 한국어 번역과 충돌한 부분은 양쪽 문구를 비교합니다.
2. 번역 저장소에서 `npm run sync -- <원본의 40자리 커밋 SHA>`를 실행합니다. 기존 문구가 삭제되거나 바뀌어 중단되면 해당 번역을 원본과 대조한 뒤 다시 실행합니다. 원본과 일치하게 된 교정은 중복으로 남기지 않습니다.
3. `npm run --silent list`에 나오는 새 문구를 번역하고, `npm run build`와 `npm test`로 확인합니다. 기준 커밋과 두 표의 변경도 검토합니다.
4. 위 절차로 실행용 소스와 번역을 대조하고 화면을 확인합니다. 검수한 두 파일을 실행용 소스에 반영하고 롭폴드의 두 저장소에서 변경 사항을 관리합니다. 원본에 자동으로 제출하지 않습니다.
