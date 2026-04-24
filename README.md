# GitHub Pages Developer Portfolio

`Vite + React + TypeScript` 기반의 단일 페이지 개발자 포트폴리오입니다. 프로젝트 저장소형 GitHub Pages 배포를 전제로 구성되어 있습니다.

## 시작하기

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## 커스터마이징

- 주요 텍스트와 링크는 `src/data/portfolio.ts`에서 관리합니다.
- 이력서 PDF는 `public/resume.pdf`를 교체하면 됩니다.
- 프로젝트 썸네일은 `public/projects/` 아래에서 교체할 수 있습니다.

## 배포

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 GitHub Pages로 자동 배포합니다.

