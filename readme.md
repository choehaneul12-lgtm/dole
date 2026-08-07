# 🌿 프로젝트 기획서 (Markdown)

# 프로젝트명

**LUMORA**
> AI 기반 스킨케어 & 퍼스널 뷰티 추천 플랫폼

---

# 프로젝트 개요

LUMORA는 사용자의 피부 타입과 관심사를 기반으로 맞춤형 스킨케어 제품과 뷰티 정보를 추천하는 반응형 웹 서비스입니다.

AI 추천 기능을 중심으로 사용자에게 가장 적합한 화장품을 쉽고 빠르게 찾을 수 있도록 도와주며, 직관적인 UI와 감성적인 디자인을 통해 편안한 사용자 경험(UX)을 제공합니다.

---

# 프로젝트 목적

본 프로젝트의 목표는 다음과 같습니다.

- 사용자 피부 타입에 맞는 제품 추천
- AI 기반 퍼스널 뷰티 경험 제공
- 최신 인기 화장품 소개
- 카테고리별 제품 탐색
- 사용자 리뷰 제공
- 이벤트 및 할인 정보 제공
- 모바일에서도 편리한 이용
- UI/UX 포트폴리오 제작

---

# 대상 사용자

주요 사용자

- 20~30대 여성
- 피부 고민이 있는 사용자
- 화장품을 처음 구매하는 사람
- 퍼스널 컬러에 관심 있는 사용자
- 온라인 쇼핑 이용자
- 모바일 중심 사용자

---

# 개발 환경

### Front-End

- HTML5
- CSS3
- JavaScript (ES6)

### Layout

- Flexbox
- CSS Grid

### Responsive

- Mobile First
- Media Query

### Development Tool

- VS Code
- GitHub
- GitHub Copilot
- Chrome DevTools
- Figma

### Deployment

- GitHub Pages

---

# 페이지 구성

| 페이지 | 설명 |
|---------|------|
| Home | 메인 랜딩페이지 |
| About | 브랜드 소개 |
| AI Recommend | AI 피부 추천 |
| Products | 인기 화장품 |
| Reviews | 사용자 리뷰 |
| FAQ | 자주 묻는 질문 |
| Contact | 문의하기 |

---

# 사이트맵

```
Home
│
├── About
├── AI Recommend
├── Products
│      ├── Skincare
│      ├── Makeup
│      └── Best Items
├── Reviews
├── FAQ
└── Contact
```

---

# 화면 구성

## Header

포함 요소

- 브랜드 로고
- Navigation Menu
- 로그인 버튼
- 회원가입 버튼
- 다크모드 버튼
- 모바일 햄버거 메뉴

고정(Header Sticky)

스크롤 시 상단 고정

---

## Hero Section

### 구성

- Full Screen Background
- Gradient Overlay
- 메인 슬로건

```
Reveal Your Best Skin,
Powered by AI
```

### 설명

AI가 당신의 피부를 분석하고
가장 잘 맞는 스킨케어 루틴을 추천합니다.

### 버튼

Primary

> Start Analysis

Secondary

> Explore Products

### 효과

- Fade In Animation
- Scroll Down Icon
- Parallax Background

---

## AI Recommendation Section

카드 형태

- 피부 분석
- 피부 타입
- 퍼스널 컬러
- 맞춤 제품

각 카드 Hover 효과

클릭 시 상세페이지 이동

---

## Product Section

Grid Layout

제품 카드

포함 내용

- 제품 이미지
- 브랜드
- 제품명
- 평점
- 가격
- 좋아요 버튼
- 구매하기 버튼

Hover

- 이미지 Zoom
- Shadow
- Lift Animation

---

## Features Section

아이콘 + 설명

- AI Recommendation
- Fast Search
- Trusted Reviews
- Personalized Routine

4개의 Feature Card 구성

---

## Statistics Section

숫자로 보여주는 서비스

- 50,000+
- Users

- 8,500+
- Reviews

- 2,000+
- Products

- 97%
- Satisfaction

Counter Animation 적용

---

## Review Section

Card Slider

내용

- 프로필 사진
- 사용자 이름
- 별점
- 후기

자동 슬라이드

---

## FAQ

Accordion

질문 클릭

↓

답변 펼치기

---

## Newsletter

이메일 입력

Subscribe 버튼

간단한 Validation

---

## Footer

포함

- 회사 소개
- 이메일
- 전화번호
- SNS

Instagram

Facebook

YouTube

GitHub

Copyright

```
© 2026 LUMORA.
All Rights Reserved.
```

---

# 디자인 요구사항

## Design Concept

Modern

Minimal

Luxury

Clean

Soft UI

Premium

Glassmorphism

---

## Color Palette

### Primary

```
#6C63FF
```

### Secondary

```
#A78BFA
```

### Accent

```
#F472B6
```

### Background

```
#F8FAFC
```

### Surface

```
#FFFFFF
```

### Text

```
#1E293B
```

### Dark

```
#0F172A
```

---

# Typography

Google Font

```
Poppins
```

한글

```
Pretendard
```

---

# UI Style

- Glassmorphism
- Card UI
- Soft Shadow
- Rounded Corner (20px)
- Gradient Button
- Hover Animation
- Smooth Transition
- Floating Elements

---

# 아이콘

- Font Awesome
- Heroicons

---

# 애니메이션

적용 효과

- Fade In
- Slide Up
- Scale
- Floating
- Hover Lift
- Ripple Button
- Smooth Scroll
- Counter Animation
- Loading Spinner

---

# 기능 요구사항

## 필수 기능

- 반응형 웹
- Semantic HTML
- Sticky Header
- Smooth Scroll
- Navigation Highlight
- Hover Animation
- Scroll Animation
- Back To Top Button
- 이미지 Lazy Loading
- 모바일 메뉴

---

## 추가 기능

### Dark Mode

LocalStorage 저장

---

### Image Slider

자동 재생

수동 이동

---

### FAQ Accordion

한 번에 하나만 열림

---

### Product Search

실시간 검색

---

### Popup

신규 이벤트

오늘 하루 보지 않기

---

### Loading Screen

페이지 로딩 애니메이션

---

### Scroll Progress Bar

상단 진행바

---

### Toast Message

구독 완료

로그인 완료

---

# JavaScript 기능

사용 예정

- addEventListener
- querySelector
- querySelectorAll
- classList
- localStorage
- Intersection Observer
- Scroll Event
- setInterval
- Arrow Function
- Template Literal
- Array Method
- Fetch API (예시 데이터)

---

# 반응형 요구사항

## Desktop

≥1200px

- 4 Column Grid

---

## Laptop

992~1199px

- 3 Column

---

## Tablet

768~991px

- 2 Column

---

## Mobile

≤767px

- 1 Column
- Hamburger Menu
- Touch Friendly UI
- 큰 버튼 제공

---

# 접근성

반드시 고려

- Semantic HTML
- alt 작성
- aria-label
- aria-expanded
- Keyboard Navigation
- Focus Style
- Skip Navigation
- 명확한 Heading 구조
- WCAG AA 색상 대비 준수

---

# SEO

추가 적용

- meta description
- Open Graph
- favicon
- sitemap.xml
- robots.txt
- semantic structure

---

# 성능 최적화

이미지

- WebP 사용
- Lazy Loading
- Responsive Image

CSS

- Minify
- 불필요한 코드 제거

JavaScript

- Module 분리
- Minify
- Defer 사용

Font

- preload
- font-display: swap

---

# 파일 구조

```
lumora-project
│
├── index.html
│
├── css
│     ├── style.css
│     ├── responsive.css
│     └── animation.css
│
├── js
│     ├── script.js
│     ├── slider.js
│     ├── darkmode.js
│     └── search.js
│
├── images
│     ├── hero
│     ├── products
│     ├── icons
│     ├── logo
│     └── users
│
├── fonts
│
├── favicon.ico
│
├── README.md
│
└── LICENSE
```

---

# Copilot 작업 요청

아래 조건을 만족하도록 코드를 생성해주세요.

## HTML

- Semantic Tag 사용
- 접근성 고려
- SEO Meta Tag 작성
- 주석 작성
- 유지보수 가능한 구조

---

## CSS

- Flexbox와 Grid 혼합 사용
- CSS 변수(Color System) 적용
- 반응형 구현
- Hover Animation
- Transition
- Glassmorphism 스타일
- Card UI
- 코드마다 주석 작성

---

## JavaScript

- ES6 문법 사용
- 함수 단위로 분리
- 주석 작성
- 오류 처리 포함
- 모바일 메뉴 구현
- 다크모드(LocalStorage)
- 이미지 슬라이더
- FAQ Accordion
- Scroll Animation
- Back To Top
- Progress Bar
- 검색 기능
- Counter Animation

---

# 결과물

다음 파일을 생성해주세요.

1. index.html
2. css/style.css
3. js/script.js

추가 파일

- css/responsive.css
- css/animation.css
- js/slider.js
- js/darkmode.js
- js/search.js

각 파일을 순서대로 출력하며, 모든 코드는 **실행 가능한 완성본**으로 작성해주세요.

---

# 완성 목표

- ✅ UI/UX 포트폴리오 수준의 디자인
- ✅ 실제 서비스와 유사한 구조
- ✅ 유지보수가 쉬운 코드
- ✅ 초보자도 이해 가능한 주석
- ✅ 모바일부터 데스크톱까지 완벽한 반응형
- ✅ GitHub Pages에 바로 배포 가능한 프로젝트
- ✅ HTML/CSS/JavaScript 분리
- ✅ 최신 웹 표준 및 접근성 준수
- ✅ 심미성과 사용성을 모두 고려한 인터랙션 구현