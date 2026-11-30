# ABITER — 나만의 우주 친구

어린이 창작형 SF 우주 탐험 웹앱 MVP입니다.

## 주요 기능
- 홈: 대표 외계인, 우주 마을, 추천 활동
- 외계인 만들기: 몸체 색상, 눈, 안테나, 성격, 이름(최대 8자) 설정 및 저장
- 나만의 지도: 4가지 가상 테마, 드래그 앤 드롭 캐릭터 배치, Clean View
- 탐험하기: 밤 친구 모드, 별 조각 찾기(5개), 패턴 기억하기
- 내 도감: 캐릭터 상세, 별 조각 및 해금 아이템
- 보호자 영역: 곱셈 퀴즈 게이트, 사운드/밝기/사용 가이드, 데이터 초기화

## 기술
React 18 · Vite · TypeScript · Tailwind CSS · Lucide React · Framer Motion  
전역 상태: React Context API  
저장: localStorage 단일 키 `abiter:v1`

## 실행
```bash
npm install
npm run dev
```
브라우저에서 Vite가 안내하는 주소를 엽니다.

## 빌드
```bash
npm run build
npm run preview
```

## GitHub 업로드
1. GitHub에서 새 Repository를 만듭니다.
2. 압축을 푼 프로젝트 파일 전체를 Repository에 업로드합니다.
3. 로컬 실행은 `npm install` 후 `npm run dev`를 실행합니다.

## GitHub Pages 배포 참고
Vite 프로젝트는 기본적으로 빌드 산출물 `dist`를 배포합니다. GitHub Pages를 사용하려면 Repository 설정의 Pages 배포 방식을 GitHub Actions로 설정하고 Vite 공식 가이드에 따라 base 경로를 Repository 이름으로 지정하세요.

## 안전 및 범위
초기 MVP는 브라우저 로컬 저장만 사용합니다. GPS, 공개 채팅, 외부 백엔드, 광고, 결제 기능은 포함하지 않습니다. 브라우저 데이터를 삭제하면 저장된 진행 정보도 사라질 수 있습니다.
