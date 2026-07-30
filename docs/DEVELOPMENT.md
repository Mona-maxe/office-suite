# ═══════════════════════════════════════════════════════════
# OmniSuite — توثيق المشروع
# ═══════════════════════════════════════════════════════════

## 🚀 البداية السريعة

### المتطلبات
- Node.js 20+
- Docker & docker-compose
- pnpm (مثبت تلقائياً عبر Docker)

### التشغيل باستخدام Docker (موصى به)

```bash
# 1. نسخ ملف البيئة
cp .env.example .env

# 2. تشغيل جميع الخدمات
bash scripts/start.sh

# أو يدوياً:
docker-compose up -d

# 3. تشغيل migrations
docker-compose exec api npx prisma migrate dev --name init
```

### التشغيل يدوياً (للتطوير)

```bash
# 1. تثبيت التبعيات
pnpm install

# 2. تشغيل قاعدة البيانات و Redis
docker-compose up -d postgres redis mailhog

# 3. تشغيل migrations
cd packages/database && npx prisma migrate dev

# 4. تشغيل الباك إند
cd apps/api && pnpm dev

# 5. تشغيل الفرونت إند (نافذة جديدة)
cd apps/web && pnpm dev
```

## 📁 هيكل المشروع

```
office-suite/
├── apps/
│   ├── web/              # Next.js 14 Frontend
│   │   ├── src/
│   │   │   ├── app/      # App Router pages
│   │   │   ├── components/
│   │   │   ├── lib/      # Utilities, API client
│   │   │   ├── providers/ # Auth, Theme providers
│   │   │   └── styles/   # Global CSS
│   │   └── public/       # Static files, PWA
│   │
│   └── api/              # NestJS Backend
│       └── src/
│           ├── modules/  # Business logic (auth, users, files...)
│           ├── common/   # Filters, guards, interceptors
│           ├── database/ # Prisma service
│           └── providers/ # Redis, Mail, Storage
│
├── packages/
│   ├── shared/           # Shared TypeScript types
│   ├── ui/               # Shared UI components
│   ├── config/           # Shared configs (ESLint, TS)
│   └── database/         # Prisma schema & client
│
├── docker/               # Dockerfiles
├── scripts/             # Utility scripts
└── docs/                # Documentation
```

## 🔐 نظام المصادقة

يدعم OmniSuite طرق متعددة للمصادقة:

| الطريقة | الوصف | الحالة |
|---------|-------|--------|
| Email + Password | تسجيل تقليدي | ✅ مكتمل |
| Google OAuth | تسجيل عبر Google | ✅ مكتمل |
| Microsoft OAuth | تسجيل عبر Microsoft | ✅ مكتمل |
| Apple OAuth | تسجيل عبر Apple | ✅ مكتمل |
| GitHub OAuth | تسجيل عبر GitHub | ✅ مكتمل |
| 2FA | مصادقة ثنائية | ✅ مكتمل |

## 📊 قاعدة البيانات

يستخدم Prisma ORM مع PostgreSQL:

```bash
# إنشاء migration جديد
cd packages/database
npx prisma migrate dev --name add_feature

# فتح Prisma Studio
npx prisma studio

# توليد Prisma Client
npx prisma generate
```

### الموديلز الرئيسية:
- **User** — المستخدمين والصلاحيات
- **Document** — مستندات Word
- **Spreadsheet** — جداول Excel
- **Presentation** — عروض PowerPoint
- **Email** — البريد الإلكتروني
- **CalendarEvent** — أحداث التقويم
- **File** — نظام الملفات
- **Notification** — الإشعارات
- **AuditLog** — سجل التدقيق

## 🛣️ خريطة الطريق — Roadmap

### المرحلة 1 ✅ (الحالية)
- [x] Monorepo مع Turborepo
- [x] NestJS API مع JWT + OAuth
- [x] Next.js واجهة المستخدم
- [x] Dark/Light Mode + RTL
- [x] Docker setup كامل

### المرحلة 2 (قادمة)
- [ ] محرر Word (Tiptap/ProseMirror)
- [ ] جداول Excel (Handsontable/AG Grid)
- [ ] نظام الملفات مع Drag & Drop
- [ ] التعاون اللحظي (WebSocket + Yjs)
- [ ] التدقيق الإملائي العربي

### المرحلة 3
- [ ] تطبيق PWA كامل
- [ ] تطبيقات الموبايل (React Native)
- [ ] دعم 50+ لغة
- [ ] الذكاء الاصطناعي المتكامل
- [ ] البريد الإلكتروني المتكامل

### المرحلة 4
- [ ] Whiteboard تعاوني
- [ ] مؤتمرات الفيديو
- [ ] Kubernetes deployment
- [ ] Marketplace للتطبيقات الإضافية
- [ ] واجهة برمجة تطبيقات عامة

## 📝 ملاحظات التطوير

- جميع طلبات API تمر عبر `/api/v1/`
- الـ refresh token يُخزن في httpOnly cookie
- الـ access token يُخزن في localStorage
- دعم RTL في جميع الصفحات
- Glassmorphism UI في الواجهات
- Animations باستخدام Framer Motion
