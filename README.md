# 구락부 서가

빈티지 책방 분위기의 홈 화면 앱(PWA). 아이콘을 누르면 구락부 서가 페이지가 바로 열립니다.

- 앱 주소: https://jiyun-dongsik.github.io/gurakbu-seoga/
- 대상 페이지: https://script.google.com/a/macros/kdu.ac.kr/s/AKfycbwS_IGlf1oeuTXYQZ5tuiMZ_JCA7xU0G7QG1E2UQFAmkCugEa7WtNozJXsRSYO-9qI7/exec

## 구성
- `index.html` — ?setup=1 일 때만 홈 화면 추가 안내, 그 외 모든 접속은 즉시 대상 페이지로 이동
- `manifest.webmanifest` — 앱 이름·아이콘·테마 (`start_url: "./"`)
- `sw.js` — 서비스 워커 (캐시 `gurakbu-seoga-v2`, 페이지 이동은 네트워크 우선)
- `icon-192.png`, `icon-512.png` — 빈티지 책방 아이콘

## 주소
- 아이콘·기본 주소: https://jiyun-dongsik.github.io/gurakbu-seoga/ → 곧바로 서가로 이동
- 설치 안내를 다시 볼 때: https://jiyun-dongsik.github.io/gurakbu-seoga/?setup=1

## 홈 화면에 추가
- 삼성 인터넷: `≡` → 현재 페이지 추가 → 홈 화면
- 크롬: `⋮` → 앱 설치 (또는 홈 화면에 추가)
