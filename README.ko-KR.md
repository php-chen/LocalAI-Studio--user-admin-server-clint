# Local Admin Server Client

[**English**](README.md) | [**简体中文**](README.zh-CN.md) | [**日本語**](README.ja-JP.md) | [**Español**](README.es-ES.md) | [**Français**](README.fr-FR.md) | [**Deutsch**](README.de-DE.md) | [**Back to Home**](README.md)

---

## 📋 프로젝트 소개

이 프로젝트는 React + TypeScript + Vite 기반의 모던 백엔드 관리 시스템 프론트엔드 프로젝트로, LocalAI Studio에 사용자 관리, 작품 관리, 포인트 관리, 작업 관리 등 완전한 백엔드 기능 지원을 제공합니다.

## 🛠️ 기술 스택

- **프레임워크**: React 19 + TypeScript
- **빌드 도구**: Vite
- **UI 컴포넌트 라이브러리**: Ant Design 6
- **스타일링**: Tailwind CSS
- **라우팅**: React Router DOM 7
- **HTTP 클라이언트**: Axios
- **코드 품질**: ESLint

## ✨ 기능

### 🔐 사용자 인증 시스템
- 보안 로그인: RSA-OAEP 비밀번호 암호화
- 캡차 보호: 무차별 대입 공격 방지
- 토큰 관리: 자동 갱신 메커니즘
- 권한 제어: 프라이빗 라우트 보호
- 사용자 등록

### 📊 백엔드 관리
- **대시보드**: 데이터 개요
- **사용자 관리**: 완전한 CRUD 작업
- **작품 관리**: 이미지/동영상 미리보기, 파일 다운로드
- **포인트 관리**: 사용자 포인트 관리
- **작업 관리**: 작업 상태 추적
- **AI 모델 설정**: 모델 파라미터 관리
- **설정**: 시스템 설정

### 🎨 UI 기능
- 반응형 디자인: 다양한 화면 크기에 적응
- 모던 UI: Ant Design 기반
- 상태 매핑: 영어 상태 코드를 중국어 표시로 변환
- 스마트 잘림: 긴 ID와 UUID 자동 잘림
- 원클릭 복사: 클릭으로 전체 내용 복사

## 📁 프로젝트 구조

```
user-admin-server-clint/
├── public/                # 정적 자산
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/              # API 관련
│   │   ├── axios.ts      # Axios 인스턴스 설정
│   │   └── openapi.json  # API 문서
│   ├── components/       # 공통 컴포넌트
│   │   ├── Header.tsx    # 헤더 네비게이션
│   │   ├── Layout.tsx    # 레이아웃 컴포넌트
│   │   └── Sidebar.tsx   # 사이드바
│   ├── pages/            # 페이지 컴포넌트
│   │   ├── Dashboard.tsx # 홈페이지
│   │   ├── Login.tsx     # 로그인 페이지
│   │   ├── Register.tsx  # 등록 페이지
│   │   ├── Users.tsx     # 사용자 관리
│   │   ├── Works.tsx     # 작품 관리
│   │   ├── Points.tsx    # 포인트 관리
│   │   ├── Tasks.tsx     # 작업 관리
│   │   ├── AIModels.tsx  # AI 모델 설정
│   │   └── Settings.tsx  # 설정
│   ├── routes/           # 라우트 설정
│   │   └── index.tsx
│   ├── utils/            # 유틸리티 함수
│   │   └── passwordEncryptor.ts # 비밀번호 암호화 유틸리티
│   ├── App.tsx           # 루트 컴포넌트
│   └── main.tsx          # 진입 파일
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 빠른 시작

### 요구 사항
- Node.js >= 18
- pnpm >= 8

### 의존성 설치
```bash
pnpm install
```

### 개발 모드
```bash
pnpm dev
```

### 프로덕션 빌드
```bash
pnpm build
```

### 빌드 결과 미리보기
```bash
pnpm preview
```

### 코드 린트
```bash
pnpm lint
```

## 📡 API 설정

프로젝트는 `/api`를 기본 경로로 사용하며, `src/api/axios.ts`에서 설정합니다：

```typescript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  withCredentials: true,
});
```

백엔드 주소를 변경하려면 `baseURL` 설정을 업데이트하세요.

## 🔧 설정

### Vite 설정
- 개발 서버 포트: 기본 5173
- 프록시: `vite.config.ts`에서 API 프록시 설정

### 환경 변수
`.env`, `.env.development`, `.env.production` 파일을 생성하여 환경 변수를 설정하세요.

## 📝 개발 가이드

### 새 페이지 추가
1. `src/pages/`에 새 페이지 컴포넌트 생성
2. `src/routes/index.tsx`에 라우트 설정 추가
3. (필요한 경우) `src/components/Sidebar.tsx`에 네비게이션 메뉴 추가

### API 호출
`src/api/axios.ts`에서 내보낸 `api` 인스턴스를 사용하여 HTTP 요청을 실행하세요：

```typescript
import api from '../api/axios';

const response = await api.get('/your-endpoint');
```

## 📄 라이선스

[MIT License](LICENSE)

## 🤝 기여

Issue나 Pull Request를 환영합니다!

## 📮 문의

질문이 있으시면 다음 방법으로 문의하세요：
- Issue 제출
- 이메일 보내기

---

## 🌍 다른 언어

- [English](README.md)
- [简体中文](README.zh-CN.md)
- [日本語](README.ja-JP.md)
- [Español](README.es-ES.md)
- [Français](README.fr-FR.md)
- [Deutsch](README.de-DE.md)

---

[**Back to Top ↑**](#local-admin-server-client)
