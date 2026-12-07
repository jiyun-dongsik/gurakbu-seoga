# 구락부 서가

빈티지 책방 분위기의 홈 화면 앱(PWA). 아이콘을 누르면 구락부 서가 페이지가 바로 열립니다.

- 앱 주소: https://jiyun-dongsik.github.io/gurakbu-seoga/
- 대상 페이지: https://script.google.com/a/macros/kdu.ac.kr/s/AKfycbwS_IGlf1oeuTXYQZ5tuiMZ_JCA7xU0G7QG1E2UQFAmkCugEa7WtNozJXsRSYO-9qI7/exec

## 구성
- `index.html` — 설치 안내 화면 / 설치된 앱으로 열리면 대상 페이지로 자동 이동
- `manifest.webmanifest` — 앱 이름·아이콘·테마
- `sw.js` — 오프라인 캐시용 서비스 워커
- `icon-192.png`, `icon-512.png` — 빈티지 책방 아이콘

## 홈 화면에 추가
- 삼성 인터넷: `≡` → 현재 페이지 추가 → 홈 화면
- 크롬: `⋮` → 앱 설치 (또는 홈 화면에 추가)
