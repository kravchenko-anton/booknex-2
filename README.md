<p align="center">
  <a href="https://booknext.anton-kravchenko.com/">
    <img src="./screens/booknext-banner.png" alt="Booknext Apple App Store screenshots: classics catalog, Focus Mode, customizable IDE themes, and reading stats" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126"><img src="https://img.shields.io/badge/Apple_Store-Booknext-ffffff?style=flat-square&logo=apple&logoColor=111113" alt="Download Booknext on the Apple App Store" /></a>&nbsp;<a href="https://booknext.anton-kravchenko.com/"><img src="https://img.shields.io/badge/Website-booknext.anton--kravchenko.com-18191b?style=flat-square&logo=safari&logoColor=ffffff" alt="Booknext Official Website" /></a>&nbsp;<a href="https://anton-kravchenko.com"><img src="https://img.shields.io/badge/Author-Anton_Kravchenko-18191b?style=flat-square" alt="Built by Anton Kravchenko" /></a>
</p>

# Booknext — Offline-First epub Reader & Focus Mode

Full-stack mobile reading platform published on the **Apple App Store** ([Booknext: Book Reader & More](https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126)) and web ([booknext.anton-kravchenko.com](https://booknext.anton-kravchenko.com/)).

- **Live in Production:** Grown from 20 early testers to **150+ active readers**; weekly retention lifted **5% → 19%** via Google & Apple Sign-In and streamlined onboarding.
- **100% Offline-First epub Reader:** Local epub parsing with versioned device cache, public-domain classics from [Standard Ebooks](https://standardebooks.org/), personal `.epub` file uploads, **8 themes** (Nord, Gruvbox, Dracula's Castle & more), **5 fonts**, and **Focus Mode** with daily reading streaks.

---

## Monorepo Architecture

| Package | Role | Stack |
| :--- | :--- | :--- |
| **[`mobile/`](./mobile)** | iOS & Android app published on the App Store | Expo (React Native), TypeScript, NativeWind, TanStack Query (persistent cache), Zustand, MMKV, Reanimated, Apple & Google Sign-In, EAS Build & OTA updates, Sentry, PostHog |
| **[`backend/`](./backend)** | Production REST API, auth & Standard Ebooks ingestion | NestJS 12, TypeScript, Prisma ORM, PostgreSQL, Passport JWT, Apple/Google OAuth, OpenAPI/Swagger, AWS S3 / Backblaze storage, Docker, Prometheus, Sentry, PostHog, Vitest unit & E2E tests |
| **[`web/`](./web)** | Marketing site & App Store portal ([booknext.anton-kravchenko.com](https://booknext.anton-kravchenko.com/)) | Next.js 16, React, TypeScript, Tailwind CSS, Framer Motion, ISR catalog, JSON-LD SEO |

---

## Local Development

```bash
# 1. Infrastructure & Backend
docker compose up -d
cd backend && npm install && npx prisma migrate deploy && npm run start:dev

# 2. Web Portal
cd web && npm install && npm run dev

# 3. Mobile Client
cd mobile && npm install && cp .env.example .env && npx expo start
```

---

**Author:** **Anton Kravchenko** · Software Engineer & Computer Science @ [Adam Mickiewicz University](https://amu.edu.pl/en)  
[anton-kravchenko.com](https://anton-kravchenko.com) · [antkra3@st.amu.edu.pl](mailto:antkra3@st.amu.edu.pl) · [LinkedIn](https://www.linkedin.com/in/anton-kravchenko-/) · [Telegram (@AntonKravchenko10)](https://t.me/AntonKravchenko10)
