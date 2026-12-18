# EmDash 한국어

[롭폴드](https://github.com/robfold)가 운영하는 [EmDash CMS](https://github.com/emdash-cms/emdash) 관리자 화면의 비공식 한국어 번역 프로젝트입니다. 영어로 남은 문구를 찾아 번역하고, 실제 화면에서 검수한 뒤 공식 프로젝트에 제안합니다.

**[번역할 문구 찾기](STATUS.md)** · **[한국어 초안 읽기](REVIEW.md)** · **[번역 제안하기](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)**

## 지금 한국어를 선택할 수 있나요?

[EmDash 1.8.0](https://github.com/emdash-cms/emdash/releases/tag/emdash@1.8.0)의 [관리자 언어 목록](https://github.com/emdash-cms/emdash/blob/9787470108ded8a82d9a10b15e5953044ea48c46/packages/admin/src/locales/locales.ts#L208-L214)에서는 한국어 선택이 꺼져 있습니다. [한국어 번역 파일](https://github.com/emdash-cms/emdash/blob/9787470108ded8a82d9a10b15e5953044ea48c46/packages/admin/src/locales/ko/messages.po)에는 전체 4,037개 중 2,963개가 채워져 있고 1,074개가 비어 있습니다.

이곳에서는 **공식 개발판**을 기준으로 작업합니다. [번역 현황](STATUS.md)에 기준 커밋과 문구 수를 표시합니다. 초안은 공식 번역 수에 포함하지 않습니다. 한국어 선택을 켜는 결정은 EmDash 관리자가 합니다.

관리자 메뉴와 버튼의 언어는 사이트에 쓰는 글의 언어와 별개입니다. 여러 언어로 글을 게시하려면 [콘텐츠 다국어 설정](https://docs.emdashcms.com/guides/internationalization/)을 참고하세요.

## 첫 검수 주제는 저장과 게시입니다

| 화면에 나오는 원문 | 한국어 표현 | 확인할 점 |
| --- | --- | --- |
| Save draft | 초안 저장 | 아직 게시하지 않은 글을 저장한다는 뜻이 분명한가요? |
| Unpublish | 게시 취소 | 글이 삭제된다고 오해할 여지가 있나요? |
| Set to draft | 초안으로 변경 | 여러 항목을 선택했을 때 예약 취소 안내와 잘 이어지나요? |

‘초안으로 변경’은 기존 공식 번역입니다. ‘초안 저장’과 ‘게시 취소’는 검수 전 초안입니다. [용어 기준](GLOSSARY.md)에서 쓰임을 비교할 수 있습니다.

## 참여하기

- **문구 하나 제안하기**　[이슈](https://github.com/robfold/emdash-ko/issues/new?template=translation.yml)에 어느 화면에서 어떤 문구를 봤는지, 어떻게 바꾸면 좋을지 적어 주세요.
- **초안 검수하기**　[검수표](REVIEW.md)에서 원문과 한국어를 비교하세요. 코드 위치를 누르면 그 문구가 나오는 조건을 확인할 수 있습니다.
- **직접 번역하기**　[기여 안내](CONTRIBUTING.md)에 번역 파일을 만들고 로컬 관리자 화면에서 확인하는 방법이 있습니다.

첫 초안에는 AI를 사용했습니다. [공식 기여 기준](https://github.com/emdash-cms/emdash/blob/main/docs/src/content/docs/contributing/translating.mdx)에 따라 한국어에 능통한 사람이 문구별로 검토하고 실행 중인 관리자 화면에서 확인한 내용만 공식 프로젝트에 제안합니다.

## 출처와 라이선스

[기존 한국어 기여 기록](https://github.com/emdash-cms/emdash/commits/main/packages/admin/src/locales/ko/messages.po)과 [@huketo의 번역 확장](https://github.com/emdash-cms/emdash/pull/3718)을 바탕으로 작업합니다. EmDash 원문과 기존 번역에는 [Cloudflare의 MIT 라이선스](LICENSE.emdash)가 적용됩니다. 이 저장소에서 추가한 번역과 도구도 [MIT 라이선스](LICENSE)로 공개합니다.
