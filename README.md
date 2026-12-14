# 무소속연구소 홈페이지

Astro로 만든 정적 사이트입니다. GitHub(main)에 올리면 Cloudflare Workers(`musosok-hp`)가 자동으로 배포합니다.

- 현재 주소: https://musosok-hp.thevostok13.workers.dev/
- musosoklab.com 도메인은 아직 예전 워드프레스를 가리킵니다 (전환 예정).

## 지금까지 한 일 (2026-12)

- 워드프레스 사이트의 About us / Now / Portfolio / Contact를 그대로 옮김
- 포트폴리오 77개 프로젝트, 그중 75개에 사진 갤러리(1,275장)
  - 사진 출처: 구글 공유 드라이브 `musosoklab / 포폴정리_무소속연구소 / 01업로드포폴`(pp_img)
- 상세 페이지: 사진 격자 + 클릭하면 전체 화면 보기
- 예전 워드프레스 주소는 새 주소로 자동 연결 (`public/_redirects`)
- 사진이 없는 프로젝트: A-Stand Shade Structure, Modular Moving Wall
- 자세한 작업 기록과 남은 일: [docs/작업기록.md](docs/작업기록.md)

## 자주 하는 수정

| 하고 싶은 것 | 고칠 파일 |
|---|---|
| 연락처, 주소, SNS 링크, 메뉴 | `src/data/site.ts` |
| About us 소개글, 연혁 | `src/data/about.ts` |
| 포트폴리오 추가·수정 | `src/content/portfolio/<주소이름>/` 폴더 |
| 색상, 글자 크기 등 디자인 | `src/styles/global.css` |

### 포트폴리오 추가하기

1. `src/content/portfolio/` 안에 새 폴더를 만듭니다. 폴더 이름이 주소가 됩니다 (예: `my-project` → `/portfolio/my-project/`).
2. 폴더에 `cover.jpg`(대표 사진)와 다른 사진들을 넣습니다.
3. `index.md` 파일을 만듭니다:

```md
---
title: "프로젝트 제목"
date: 2026-12-14
categories: [exhibition, local]
cover: ./cover.jpg
gallery: [./01.jpg, ./02.jpg]
---

본문 내용을 여기에 씁니다.
```

**사진을 한꺼번에 넣으려면** (맥에서):

```bash
node scripts/add-photos.mjs <폴더이름> <사진이-들어있는-폴더>
```

사진을 1600px JPG로 줄여서 `01.jpg, 02.jpg…`로 저장하고 `gallery` 목록을 자동으로 채웁니다. 기존 갤러리를 바꾸려면 끝에 `--replace`를 붙입니다.

분류 이름: `space-design`, `public-art`, `study`, `art-education`, `object`, `exhibition`, `local`, `books-goods`
잠시 숨기려면 `draft: true`를 추가합니다.

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev
```

http://localhost:4321 에서 확인할 수 있습니다.

## Cloudflare 배포 설정값 (Workers)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (설정은 `wrangler.jsonc`)
- Node 버전: `.node-version` 파일(24)로 자동 지정
