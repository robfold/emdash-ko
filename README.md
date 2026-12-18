# EmDash 한국어판

[롭폴드](https://github.com/robfold)가 운영하는 [EmDash CMS](https://github.com/emdash-cms/emdash)의 비공식 한국어판입니다. 관리자 화면에서 한국어로 글을 편집하고 게시를 예약하거나 이전 버전을 복원할 수 있습니다.

**[한국어판 소스](https://github.com/robfold/emdash/tree/ko)** · **[소스 ZIP 다운로드](https://github.com/robfold/emdash/archive/refs/heads/ko.zip)** · **[번역 제안](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)**

## 내 컴퓨터에서 실행하기

Git, Node.js 24 이상, pnpm 11.9.0을 준비하세요. 공식 설치 명령은 원본 패키지를 설치하므로 한국어판은 아래처럼 `ko` 브랜치를 받으세요.

```sh
git clone --branch ko --single-branch https://github.com/robfold/emdash.git emdash-korean
cd emdash-korean
pnpm install --frozen-lockfile
pnpm build
pnpm --filter emdash-demo dev --host localhost
```

ZIP으로 받았다면 압축을 풀고 `pnpm-lock.yaml`이 있는 폴더에서 `pnpm install` 단계부터 실행하세요. 첫 빌드에는 시간이 걸립니다.

1. [관리자 화면](http://localhost:4321/_emdash/admin)을 엽니다. 포트가 다르면 터미널에 표시된 주소에 `/_emdash/admin`을 붙입니다. 패스키를 등록할 때와 로그인할 때는 같은 호스트 이름을 사용합니다.
2. 처음 실행할 때 사이트와 관리자 계정을 설정합니다. 데모 데이터는 로컬 SQLite에 저장됩니다.
3. 브라우저의 기본 언어가 한국어라면 한국어로 시작합니다. 다른 언어로 열리면 관리자 설정에서 **한국어**를 선택합니다. 직접 고른 언어가 우선합니다.

위 명령은 개발용 데모를 실행합니다. 외부에 공개하는 운영 서버로 사용하지 마세요.

## 한국어 적용 범위

관리자 메뉴, 편집기, 확인창, 오류 메시지 등 [관리자 번역 파일](https://github.com/robfold/emdash/blob/ko/packages/admin/src/locales/ko/messages.po)을 번역합니다. 사이트에 작성한 글, 템플릿의 예제 콘텐츠, 플러그인이 독자적으로 표시하는 문구는 별도입니다.

| 저장소 | 역할 |
| --- | --- |
| [robfold/emdash-ko](https://github.com/robfold/emdash-ko) | 번역 원고, 용어 기준, 번역 제안, 자동 검사 |
| [robfold/emdash의 ko 브랜치](https://github.com/robfold/emdash/tree/ko) | 한국어 번역과 언어 설정이 적용된 실행용 소스 |
| [emdash-cms/emdash](https://github.com/emdash-cms/emdash) | 기준 원본. 한국어판은 롭폴드에서 별도로 관리합니다. |

[번역 현황](STATUS.md)에서 기준 커밋과 미번역 수를 확인할 수 있습니다. [번역 대조표](REVIEW.md)에는 롭폴드가 추가하거나 교정한 문구와 원문이 있습니다. 초안에 AI를 사용했고, 한국어 사용자가 첫 한국어판의 변경 문구와 실행 화면을 검수했습니다.

## 번역에 참여하기

[문구 제안](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)에 어느 화면에서 어떤 문구가 어색했는지 적어 주세요. 화면을 첨부할 때는 비공개 글과 개인정보를 가려 주세요. 파일을 직접 수정하려면 [기여 안내](CONTRIBUTING.md)와 [용어 기준](GLOSSARY.md)을 참고하세요.

## 출처와 라이선스

[기존 한국어 기여 기록](https://github.com/emdash-cms/emdash/commits/main/packages/admin/src/locales/ko/messages.po)과 [@huketo의 번역 확장](https://github.com/emdash-cms/emdash/pull/3718)을 바탕으로 작업합니다. EmDash 원문과 기존 번역에는 [Cloudflare의 MIT 라이선스](LICENSE.emdash)가 적용됩니다. 이 저장소에서 추가한 번역과 도구도 [MIT 라이선스](LICENSE)로 공개합니다.
