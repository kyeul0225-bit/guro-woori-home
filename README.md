# 구로우리재가복지센터 공식 홈페이지

**건강한 일상, 따뜻한 돌봄, 행복한 동행**

- **기관명**: 구로우리재가복지센터 (1월 1일 신규 개소)
- **문의 전화**: 02-858-5658
- **센터 주소**: (08374) 서울 구로구 디지털로27라길 5, 1층
- **오시는 길**: 남구로역(7호선) 2번 출구, 구로3파출소 뒷편
- **상담 운영시간**: 평일 09:00 ~ 17:00 (점심시간 12:00 ~ 13:00, 주말 및 공휴일 휴무)

---

## 추후 간편 수정 방법 (`site-config.js`)

홈페이지 내용 중 자주 바뀌는 항목은 모두 [`site-config.js`](./site-config.js) 한 파일에 모아두었습니다.

1. **네이버 지도(플레이스) 등록 완료 시**: `naverMapUrl`을 등록된 네이버 플레이스 공유 링크로 교체하고 `naverMapRegistered: true`로 변경
2. **센터소식(공지사항) 추가 시**: `notices` 배열 맨 위에 새 공지 객체 추가
3. **카카오톡 상담 / 네이버 블로그 개설 시**: `kakaoChannelUrl`, `naverBlogUrl`에 링크 입력 시 상담 영역에 버튼 자동 생성
4. **온라인 상담 폼 이메일 수신 연동 시**: 무료 [Formspree](https://formspree.io/) 폼을 생성해 `formEndpoint`에 주소 입력

---

## 로고 파일 (`assets/`)

- `assets/logo-emblem.png` — 투명 배경 심볼 로고 (네이버 플레이스·카카오톡 프로필 등에 바로 사용 가능)
- `assets/logo.svg` — 확대해도 깨지지 않는 벡터 심볼 로고
- `assets/logo-horizontal.svg` — 기관명·슬로건 포함 가로형 벡터 로고

---

## GitHub에서 홈페이지 주소 발급 방법

### 방법 1. GitHub Pages (가장 간단 · 무료)
1. GitHub 저장소 상단 **`Settings`** → 왼쪽 메뉴 **`Pages`** 클릭
2. `Source`를 **`Deploy from a branch`** 선택 → Branch를 **`main`** / **`/(root)`** 선택 후 **`Save`** 클릭
3. 1~2분 뒤 `https://kyeul0225-bit.github.io/guro-woori-home/` 주소 생성 완료

### 방법 2. GitHub + Vercel (`guro-care-manager`와 동일 · 무료)
1. [vercel.com](https://vercel.com)에 GitHub 계정으로 로그인
2. **`Add New...` → `Project`** 클릭 후 `guro-woori-home` 옆 **`Import`** 클릭
3. 원하는 영문 `Project Name` 입력 후 **`Deploy`** 클릭 → `https://원하는이름.vercel.app` 주소 생성 완료
