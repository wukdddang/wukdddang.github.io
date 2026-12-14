# 서버 일지

집 서버와 개인 서비스를 운영하며 겪은 장애 · 구축 · 이전 기록을 담백하게 모은 정적 사이트. 첫 화면은 최신 글 순서이고, 장애 · 구축 · 이전은 카테고리로 거른다. 머리글 메뉴는 분류(짧은 영어 이름: Fix · Guard · Rebuild · Scale · Design — 세 언어 공통)이고, 누르면 그 분류의 설명 · 글 · 아직 쓰지 못한 글이 보인다.

- 글은 일어난 순서대로: 판단 → 해 본 것 → 안 된 것 → 다시 본 것 → 된 것 → 다음엔
- 사진 위에 바로 글 · 오른쪽에 떠 있는 목차 · 그때의 터미널 재생

## 구조
```
index.html          껍데기
style.css
app.js              라우팅(#/ 최신순 · #/s/<분류 번호> Fix · Guard · Rebuild … (머리글 메뉴 = 첫 화면 필터) · #/r/<id> · #/about) · 떠 있는 목차 · 터미널 재생
content/records.js  기록 목록 · 메타 (LEVELS · PROFILE · NOW · RECORDS · QUESTS)
content/stories.js  글 본문 (STORIES — 소제목 · 문단 · 사진 · 터미널 · 다음엔)
content/i18n.en.js  영어 번역 (AI 번역 · 한국어가 원문)
content/i18n.ja.js  일본어 번역 (AI 번역 · 미검수)
img/bg.jpg          배경 — Clay LeConey, Unsplash (https://unsplash.com/photos/qzEeCMZjC7c · Unsplash License)
photos/             글 사진 (records.js 의 photos[].src · 글 안 위치는 stories.js 의 { photo: 번호 })
```
빌드 없음. GitHub Pages(main 브랜치 루트)로 바로 배포된다.

## 기록 추가
진행 중인 일도 올린다(`NOW` — 첫 화면에 짧게). 일정이나 조건이 바뀌면 덮어쓰지 않고 해당 기록의 `log` 에 날짜 · 제목 · 문장 · 바뀐 값(전 → 후)을 더한다. `log` 는 글 안 「바뀐 과정」에만 보인다. 사실이 바뀌면 원래 기록을 먼저 고치고 여기도 따라 고친다.

`content/records.js` 의 `RECORDS` 에 메타를, `content/stories.js` 의 `STORIES` 에 같은 id 로 본문을 추가.

## 고칠 때
index.html 의 `?v=` 값을 함께 올린다. Pages 는 파일을 10분 캐시해서, 안 올리면 새 index.html 과 옛 style.css 가 섞여 배경이 안 나올 수 있다.

## 언어
한국어 · English · 日本語. `?lang=en` 처럼 주소로 고르거나 머리글 버튼으로 바꾼다. 고르지 않으면 브라우저 언어(한국어/일본어/그 밖은 영어)를 따른다.
글을 고치면 같은 id 의 번역도 같이 고친다 — 번역이 없는 항목은 한국어로 나온다.

## 공개 전 확인
- 공인 IP · 내부 주소 · 시리얼 · 계정/프로젝트 ID · 버킷 이름 · 집 주소 없음
- 회사 일(`where: 'work'`, 목록에 「회사」 표시)은 「회사」로만 — 회사 · 사내 시스템 · 사람 이름, 사내 IP · 호스트 · 망 구성, 처리 파이프라인 내부, 고객 · 데이터 내용 없음
- 지어낸 출력 없음 — 다시 적은 출력은 `note` 로 표시
