# 김예원 (Yewon Kim) Portfolio

[craftz.dog](https://www.craftz.dog/) ([craftzdog-homepage](https://github.com/craftzdog/craftzdog-homepage)) 스타일을 기반으로 제작한 단일 메인페이지 포트폴리오입니다.

- **Tech Stack**: Next.js (Static Export), Chakra UI, Three.js (`public/bunny.glb`), Framer Motion
- **3D Model**: `public/bunny.glb` (마우스 드래그 및 휠 줌 지원)
- **Profile Image**: `public/me.jpg`

---

## 1. 로컬에서 실행하기

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하면 확인할 수 있습니다.

---

## 2. 내용 수정 및 추가하기

모든 메인 페이지 내용은 [`pages/index.js`](./pages/index.js) 한 파일에 정리되어 있어 쉽게 추가/수정할 수 있습니다.

- **소개글 수정**: `About` 섹션 (`id="about"`)
- **약력/활동 추가**: `Bio & Activities` 섹션 (`id="bio"`) 안의 `<BioSection>` 복사
- **프로젝트 추가**: `Featured Project` 섹션 (`id="projects"`) 안의 카드 `<Box>` 복사
- **자격증/어학 추가**: `Certifications & Language` 섹션 (`id="certifications"`)
- **SNS/GitHub 링크 추가**: `On the web` 섹션 (`id="web"`)

---

## 3. GitHub Pages 배포 방법 (자동 배포 설정 완료)

이 프로젝트에는 `.github/workflows/deploy.yml` 워크플로우가 포함되어 있어, 저장소 이름이 `아이디.github.io`이든 `portfolio`이든 **경로(`basePath`)를 자동으로 감지해 배포**합니다.

1. GitHub에서 새 Repository(예: `portfolio` 또는 `<본인아이디>.github.io`)를 생성합니다.
2. 생성한 저장소의 **Settings → Pages → Build and deployment → Source**를 **`GitHub Actions`**로 변경합니다.
3. 아래 명령어로 코드를 푸시하면 자동으로 빌드 및 배포가 완료됩니다:

```bash
git init
git add .
git commit -m "feat: 초기 포트폴리오 페이지 구현"
git branch -M main
git remote add origin https://github.com/kimyewon25/portfolio.git
git push -u origin main
```

---

## License & Credit

Design inspired by [Takuya Matsuyama's Homepage](https://github.com/craftzdog/craftzdog-homepage) (with custom 3D model `bunny.glb`).
