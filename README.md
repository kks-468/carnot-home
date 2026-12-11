# 카르노(Carnot) 회사 홈페이지

빌드 없이 바로 열리는 정적 웹사이트예요. `index.html`을 브라우저로 열면 그대로 보여요.

| 페이지 | 한국어 | 영어 |
| --- | --- | --- |
| 홈 | `index.html` | `en/index.html` |
| 회사소개 | `company.html` | `en/company.html` |
| 01 Platform | `platform.html` | `en/platform.html` |
| 02 Energy | `energy.html` | `en/energy.html` |
| 03 Research | `research.html` | `en/research.html` |
| Our Product (Carnot Office) | `product.html` | `en/product.html` |
| 고객지원 | `support.html` | `en/support.html` |

- 공통 디자인: `assets/site.css`, 공통 동작(메뉴·슬라이드·문의 폼): `assets/site.js`
- 이미지: `img/` (회사 브로셔에서 잘라 낸 그림)
- 문의 폼은 서버 없이 메일 앱을 열어 `carnot@carnot.co.kr`로 보내요.

## Render에 올리기 (carnot.onrender.com)

1. https://dashboard.render.com → **New → Blueprint** → 이 저장소(`kks-468/carnot-home`) 선택
2. `render.yaml`의 설정대로 **Static Site `carnot`** 이 만들어져요 (빌드 없음, 저장소 루트를 그대로 공개)
3. 주소: https://carnot.onrender.com — 이름 `carnot`을 이미 다른 사람이 쓰고 있으면 뒤에 글자가 붙어요. 그럴 땐 Settings → Custom Domains에서 회사 도메인을 연결하세요.

Blueprint 대신 **New → Static Site**로 만들어도 돼요: Name `carnot`, Build Command 비움, Publish Directory `.`

`main` 브랜치에 올리면 Render가 자동으로 다시 배포해요.
