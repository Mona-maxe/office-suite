# 🏢 OmniSuite — منصة المكتب المتكاملة

منصة ويب احترافية متكاملة تعمل كبديل كامل لـ Microsoft 365 وGoogle Workspace، مع تصميم عصري وأداء فائق.

## 🚀 التقنيات

### Frontend
- **Next.js 14** (App Router)
- **React 18** مع TypeScript
- **Tailwind CSS** + **Shadcn UI**
- **Framer Motion** للرسوم المتحركة
- **next-intl** لدعم 50+ لغة و RTL

### Backend
- **NestJS** مع TypeScript
- **PostgreSQL** قاعدة بيانات
- **Redis** للتخزين المؤقت والجلسات
- **Prisma ORM** لإدارة قاعدة البيانات
- **WebSocket** للتعاون اللحظي
- **GraphQL** + REST API

### DevOps
- **Docker** + **docker-compose**
- **Nginx** كـ reverse proxy
- **GitHub Actions** للـ CI/CD

## 📁 هيكل المشروع

```
office-suite/
├── apps/
│   ├── web/              # Next.js Frontend
│   └── api/              # NestJS Backend
├── packages/
│   ├── shared/           # Types, constants, utilities
│   ├── ui/               # مكتبة UI مشتركة
│   ├── config/           # ESLint, TypeScript, Tailwind configs
│   └── database/         # Prisma schema & migrations
├── docker/               # Docker configs
├── scripts/              # Build & deployment scripts
└── docs/                 # Documentation
```

## 🏃 البدء السريع

```bash
# تشغيل البيئة كاملة
docker-compose up -d

# أو يدوياً
cd apps/api && npm run start:dev
cd apps/web && npm run dev
```

## 📋 المميزات (المرحلة الأولى)

- [x] Monorepo مع Turborepo
- [ ] نظام المستخدمين (تسجيل، دخول، OAuth)
- [ ] مصادقة 2FA
- [ ] JWT Authentication
- [ ] واجهة RTL كاملة
- [ ] Dark/Light Mode
- [ ] Dashboard احترافية
- [ ] إدارة الملف الشخصي

## 🔒 الأمان

- AES-256 تشفير
- JWT + Refresh Tokens
- OAuth2 (Google, Microsoft, Apple, GitHub)
- CSRF Protection
- Rate Limiting
- Helmet.js
- Input Validation

## 📝 الترخيص

MIT License — انظر ملف `LICENSE`
