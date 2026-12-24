# Task 01: Project Setup

> Phase 0 في `docs/portfolio.md`

## Status

| البند | القيمة |
| --- | --- |
| **Status** | 🟢 Done |
| **Implemented** | ✅ Yes |
| **Merged** | ✅ Yes (اتعملت مباشرة على `main`) |
| **Created** | 2026-12-24 |
| **Started** | 2026-12-24 |
| **Implemented On** | 2026-12-24 |
| **Merged On** | 2026-12-24 |
| **Branch** | `main` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🔵 In Progress | كل الخطوات خلصت ما عدا أول Commit: مستني Git Identity |
| 2026-12-24 | 🟣 Implemented | اتعمل الـ Commit (`2cfdc28`)، ومستنية تجربتك والموافقة عشان تتنقل لـ `done/` |
| 2026-12-24 | 🟢 Done | اتجربت واتوافق عليها، واتنقلت لـ `done/` |

## What is the problem?

المشروع لسه مش موجود. الفولدر فيه `docs/` بس، ومفيش أي كود أو Next.js App نبني عليه.

محتاجين نعمل مشروع Next.js نضيف، شغال، ومتظبط على القرارات اللي في `docs/portfolio.md`:

- آخر إصدار من Next.js، معمول بالـ Installer الرسمي
- App Router
- TypeScript و ESLint و Tailwind CSS
- من غير `src/`، والـ Import Alias هو `@/*`
- Folders جاهزة: `app/` و `components/` و `data/`
- Git متظبط وفيه أول Commit

## Why is it a problem?

- كل الـ Tasks اللي جاية (الـ Design System، والـ Data، والصفحات) معتمدة على الأساس ده. لو الـ Setup غلط، هنلاقي نفسنا بنصلح Config في نص الشغل.
- الـ Boilerplate الافتراضي بتاع Next فيه صفحة Demo وصور وـ Styles مش محتاجينها، ولو سبناه هيلخبط الـ Design System بتاعنا لما نبدأه.
- من غير Git مش هنعرف نرجع لنقطة شغالة لو حاجة باظت، ومش هنعرف نتابع التغييرات Task بعد Task.
- لازم نتأكد من الأول إن `dev` و `lint` و `build` شغالين نضيف، عشان أي Error يظهر بعد كده نعرف إنه من شغلنا مش من الـ Setup.

## How should it be achieved?

### 1. عمل المشروع

من جوه `my-portifolio/`:

```bash
npx create-next-app@latest . \
  --ts \
  --eslint \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*" \
  --use-npm
```

- النقطة `.` معناها إن المشروع يتعمل في الفولدر الحالي. `create-next-app` بيسمح بوجود `docs/` فمش هيعترض.
- لو سأل أسئلة زيادة (زي Turbopack أو React Compiler)، نختار الـ Default.
- `create-next-app` بيعمل `git init` وأول Commit لوحده. لو معملهوش، نعمله إحنا في الخطوة 5.

### 2. التأكد إن المشروع شغال قبل أي تعديل

```bash
npm run dev
```

نفتح `http://localhost:3000` ونتأكد إن صفحة Next الافتراضية ظاهرة.

### 3. تنضيف الـ Boilerplate

- `app/page.tsx`: نشيل الـ Demo كله، ونسيب Component بسيط فيه عنوان مؤقت (مثلاً اسمي و "Portfolio — coming soon").
- `app/globals.css`: نسيب سطر Tailwind (`@import "tailwindcss";`) بس، ونشيل أي Variables أو Styles افتراضية. الـ Design Tokens هتيجي في Task الـ Design System.
- `app/layout.tsx`: نسيبه بالـ Fonts الافتراضية دلوقتي، ونغير الـ `metadata` لـ Title و Description مؤقتين بتوعي.
- `public/`: نمسح الـ SVGs الافتراضية (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
- `README.md`: نستبدله بوصف قصير للمشروع، وإزاي نشغله، ولينك لـ `docs/portfolio.md`.

### 4. عمل الـ Folders

```
components/
  ui/
  layout/
  sections/
data/
  images/
```

Git مبيحفظش الـ Folders الفاضية، فنحط ملف `.gitkeep` في كل واحد منهم.

### 5. Git

```bash
git status
git add .
git commit -m "chore: project setup with Next.js, TypeScript, Tailwind"
```

ونتأكد إن `.gitignore` فيه `node_modules` و `.next` و `.env*`.

### 6. التحقق (Definition of Done)

- [x] `npm run dev` شغال، والصفحة الرئيسية بتعرض العنوان المؤقت من غير Errors في الـ Terminal أو الـ Browser Console
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors
- [x] `package.json` فيه آخر إصدار من `next` و `react`
- [x] مفيش `src/`، و `app/` في الـ Root
- [x] `tsconfig.json` فيه الـ Alias `"@/*": ["./*"]`
- [x] الـ Folders `components/ui` و `components/layout` و `components/sections` و `data/images` موجودين
- [x] `git log` فيه Commit الـ Setup، و `git status` نضيف

## Implementation Notes

اللي حصل فعلاً وقت التنفيذ (2026-12-24):

- **الإصدارات:** Next.js `16.5.3`، React `19.3.1`، Tailwind CSS `4.3.3`، ESLint `10`، Node `v24.22.1`، npm `11.19.1`.
- **`next.config.ts`:** الـ Installer فعّل `cacheComponents` و `partialPrefetching`، وربط Tailwind بـ Turbopack عن طريق `@tailwindcss/turbopack`. سبناهم زي ما هما.
- **`AGENTS.md`:** الـ Installer عمله، و `next dev` بيرجّعه لو اتمسح، فهيفضل في الـ Repo.
- **`globals.css`:** سبنا جنب `@import "tailwindcss";` الـ Mapping بتاع Geist (`--font-sans` و `--font-mono`)، عشان الـ Font يشتغل لحد Task الـ Design System.
- **`public/`:** بعد ما مسحنا الـ SVGs بقى فاضي، فحطينا فيه `.gitkeep`.
- **Git:** الـ Installer معملش `git init`، فعملناه يدوي بـ Branch اسمه `main`. الـ Commit اتأجل لحد ما اتظبط الـ Git Identity، وبعدها اتعمل (`2cfdc28`).

## Open questions / Notes

- **Remote Repository:** نرفع المشروع على GitHub من دلوقتي ولا بعدين؟ لو هنعمل Deploy على Vercel، ربط GitHub بيسهل الـ Deploy الأوتوماتيك مع كل Push.
- **Node.js Version:** آخر Next محتاج Node حديث. نتأكد بـ `node -v` قبل ما نبدأ، ولو قديم نحدثه. ممكن كمان نثبت الإصدار في `.nvmrc`.
- **Prettier:** مش جزء من الـ Installer. نضيفه عشان الـ Formatting يبقى موحد، ولا نكتفي بـ ESLint وإعدادات الـ Editor؟
- **الـ Fonts:** هنسيب Geist الافتراضي دلوقتي، والاختيار النهائي هيكون في Task الـ Design System.
- **Branching:** نشتغل على `main` على طول، ولا Branch لكل Task (مثلاً `task/01-project-setup`) ونعمل Merge بعد ما نجربها؟
