# Robotics Venue Guides — 학생을 위한 학회·저널 안내 (v2)

로보틱스의 주요 학회 6곳과 저널·매거진 5곳의 성격, 역사, 심사 문화, 투고 실무, 대표 논문 15선을 한곳에서 읽을 수 있는 한·영 전환형 가이드입니다.

## 공개 사이트

<https://gisbi-kim.github.io/robotics-venue-guides/>

## 구성 (v2)

- 학회: `ICRA`, `IROS`, `RSS`, `CoRL`, `SSRR`, `iSpaRo` (`./guides/<slug>.html`)
- 저널·매거진: `T-RO`, `IJRR`, `RA-L`, `T-FR`, `RAM` (`./guides/<slug>.html`)
- 허브 (`./index.html`): 11개 학회·저널 비교표, 분류별 카드 안내, 투고처 선택 Q&A
- 연동 링크: [2026–2030 학회 타임라인](https://gisbi-kim.github.io/conference-timeline/), [ICRA/IROS Globe](https://gisbi-kim.github.io/icra-iros-globe/src/icra_iros_globe.html)
- 초판 아카이브 (`./v1/index.html`): 기존 v1 허브와 외부 개별 가이드 링크 보존

## 기술 구성

- 외부 프레임워크·스크립트·CDN 의존성 없는 순수 정적 HTML / CSS / JS
- 상대 경로(`./`, `../`) 기반 링크로 로컬 서버와 GitHub Pages 하위 경로에서 동일하게 동작
- `assets/style.css`: 반응형 학술 핸드북 스타일시트 및 인쇄용 레이아웃(`@media print`)
- `assets/app.js`: 무깜빡임 한·영 전환(`?lang=en` 및 `localStorage`), 비교표 필터, 목차 위치 표시

## 브랜치 구조

- `v1`: 초판 허브 원본 스냅샷 보존
- `v2`: 개정판(v2) 통합 작업 브랜치
- `main`: GitHub Pages 배포 브랜치
