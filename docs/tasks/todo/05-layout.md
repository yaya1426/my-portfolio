# Task 05: Layout

> Phase 3 في `docs/portfolio.md`

## Status

| البند | القيمة |
| --- | --- |
| **Status** | 🔵 In Progress |
| **Implemented** | ❌ No |
| **Code Review** | ❌ Not Reviewed |
| **Merged** | ❌ No |
| **Created** | 2026-12-24 |
| **Started** | 2026-12-24 |
| **Implemented On** | — |
| **Reviewed On** | — |
| **Merged On** | — |
| **Branch** | `task/05-layout` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |

## What is the problem?

`app/layout.tsx` دلوقتي فيه الـ Fonts والـ Theme Script والـ Metadata المبدئية بس (`title: "Yahya — Portfolio"`). مفيش `Navbar` ولا `Footer` ولا صفحة 404، والـ `ThemeToggle` معروض جوه صفحة الـ Preview بس.

محتاجين الـ Shell المشترك بين كل الصفحات:

- `app/layout.tsx`: الـ Metadata الأساسية (`metadataBase`، `title.template`، `description`، `openGraph`)، و `Navbar` و `<main>` و `Footer`.
- `Navbar`: Logo/اسم، Links للـ Home والـ Projects والـ Contact، Active Link، Mobile Menu، و `ThemeToggle`.
- `Footer`: الـ Social Links من `data/contact.ts` + الـ Copyright.
- `app/not-found.tsx`: صفحة 404 بنفس الـ Design.

## Why is it a problem?

- كل الصفحات اللي جاية (Home، Projects، Details، Contact) محتاجة الـ Navigation والـ Footer. لو اتعملوا جوه كل صفحة هيتكرروا، وده ضد قاعدة "الـ UI المشترك في `layout.tsx`" في `docs/nextjs-best-practices.md` (section 5).
- الـ `metadataBase` لازم يبقى موجود قبل أي `opengraph-image` أو `sitemap`، وإلا الـ URLs بتطلع Relative أو `localhost`.
- الـ Navbar فيه أول Client Components حقيقية في الموقع (Active Link والـ Mobile Menu). لو الـ Boundary اتحطت غلط (مثلاً `"use client"` على الـ Navbar كله، أو `usePathname` من غير ما نفهم تأثيره مع `cacheComponents`) الموقع كله ممكن يخسر الـ Static Prerendering.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/05-layout
```

### 2. إعدادات الموقع في `lib/site.ts`

```ts
export const siteConfig = {
  name: "Yahya ElAraby",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : "http://localhost:3000"),
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
```

- الـ Nav Label بتاع `/projects` هو **Work** (قرار Task 07)، والـ Route نفسه بيفضل `/projects`.

- الـ `url` الحقيقي بيتحدد في Task 11 (Launch) لما الـ Domain يتحسم. `NEXT_PUBLIC_SITE_URL` بيتحط للـ Production بس، والـ Preview Deployments بتستخدم الـ URL بتاعها (`NEXT_PUBLIC_VERCEL_URL`، قرار Task 11).
- `NEXT_PUBLIC_SITE_URL` مش Secret، فمسموح يبقى `NEXT_PUBLIC_`.

### 3. `app/layout.tsx`

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${profile.name} — ${profile.title}`, template: `%s — ${profile.name}` },
  description: profile.shortIntro,
  openGraph: { type: "website", siteName: profile.name, locale: "en_US" },
};
```

- الـ Body بيبقى: Skip Link ← `Navbar` ← `<main id="main" className="flex-1">{children}</main>` ← `Footer`.
- الـ Skip Link (`Skip to content`) مخفي لحد ما ياخد Focus، وبيروح لـ `#main`.
- الـ Pages نفسها متكتبش `<main>` تاني (صفحة الـ Preview المؤقتة نشيل منها الـ `<main>` والـ `ThemeToggle`).
- ممنوع `cookies()` أو `headers()` في الـ Layout.

### 4. `Navbar` في `components/layout/`

| الملف | النوع | الدور |
| --- | --- | --- |
| `components/layout/Navbar.tsx` | Server | `<header>` + `<nav aria-label="Main">`، الـ Logo كـ Link للـ Home (الاسم كامل من `md` وطالع، و `YE` في دايرة Neumorphic تحت `md`، والـ Link عليه `aria-label="Yahya ElAraby, home"`)، والـ Links من `siteConfig.nav`، و `ThemeToggle` |
| `components/layout/NavLink.tsx` | Client | بيستخدم `usePathname()` ويحط `aria-current="page"` و Style الـ Active (`shadow-inset` + `text-accent`) |
| `components/layout/MobileMenu.tsx` | Client | زرار Menu بيفتح Panel تحت `md`. بيقفل مع تغيير الـ Pathname، ومع `Escape`، ومع الضغط على Link |

- الـ Active Logic: `/projects` بتبقى Active كمان في `/projects/[slug]` (`pathname.startsWith(href)`، ما عدا `/` لازم تبقى Exact).
- `usePathname` مع `cacheComponents`: كل الـ Routes Static أو ليها `generateStaticParams`، فمش محتاج `<Suspense>` (`app/api-reference/functions/use-pathname.md`). لو الـ Build اشتكى، نلف `NavLink` بـ `<Suspense>` بـ Fallback هو نفس الـ Link من غير Active State.
- الـ Mobile Menu Button: `aria-expanded` و `aria-controls`، و `aria-label="Open menu"` / `"Close menu"`.
- الـ Navbar Sticky (`sticky top-0`) بخلفية `bg-bg` عشان المحتوى ميبانش تحتها.
- كل الـ Styles من الـ Tokens، ومفيش ألوان Hardcoded.

### 5. أيقونات الـ Socials في `components/ui/SocialIcon.tsx`

Server Component بياخد `icon: Social["icon"]` ويرجع Inline SVG (LinkedIn، YouTube، GitHub، Website) بـ `aria-hidden="true"` و `fill="currentColor"`. الـ Link اللي حواليه هو اللي عليه الـ `aria-label`.

### 6. `Footer` في `components/layout/Footer.tsx`

- Server Component، بياخد `socials` و `name` كـ Props (الـ Layout هو اللي بيقرا من `data/`).
- الـ Social Links خارجية: `<a target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">`، ومعروضة كـ Icon Buttons بنفس شكل `NeuButton size="icon"`.
- مفيش إيميل ولا تليفون في الـ Footer (قرار Task 04)، الـ Socials بس.
- الـ Copyright: `© {year} Yahya ElAraby`. الـ `new Date()` جوه الـ Render بيوقف الـ Prerender (`messages/blocking-prerender-current-time.md`)، فالسنة تبقى في Component صغير عليه `"use cache"` + `cacheLife("max")`.

### 7. `app/not-found.tsx`

- `h1`: "Page not found"، وجملة قصيرة، و `NeuButton href="/"` و `NeuButton href="/projects"`.
- `export const metadata = { title: "Not found" }`.
- بيظهر جوه الـ Layout، فالـ Navbar والـ Footer موجودين.

### 8. تحديث `docs/portfolio.md`

- section 4: نضيف `lib/site.ts` و `NavLink` و `MobileMenu` و `SocialIcon` للـ Folder Structure.
- section 10: نعلّم على بنود Phase 3.

### 9. التحقق (Definition of Done)

- [ ] الـ Navbar والـ Footer ظاهرين في `/` وفي صفحة 404 (`/missing`)
- [ ] الـ Active Link بيتغير مع الـ Navigation، وعليه `aria-current="page"`
- [ ] على شاشة أصغر من `md` الـ Links بتستخبى ويظهر زرار الـ Menu، والـ Menu بيفتح ويقفل بالماوس وبالـ Keyboard (`Enter` و `Escape`)، وبيقفل بعد الضغط على Link
- [ ] الـ `ThemeToggle` في الـ Navbar وشغال، ومش موجود في صفحة الـ Preview تاني
- [ ] الـ Skip Link بيظهر مع أول `Tab` وبيودّي على `#main`
- [ ] الـ Social Links بتفتح في Tab جديدة، وكل واحد ليه `aria-label`
- [ ] سنة الـ Copyright صح، ومفيش Blocking Prerender Insight في الـ Dev Overlay
- [ ] الـ `<title>` في `/` بيطلع الـ Default، وفي `/missing` بيطلع `Not found — Yahya ElAraby`
- [ ] `NavLink` و `MobileMenu` و `ThemeToggle` هما بس الـ Client Components، و `Navbar` و `Footer` Server
- [ ] كل Interactive Element ليه Focus State واضح في الـ Theme الاتنين
- [ ] `npm run lint` بيعدي من غير Errors
- [ ] `npm run build` بيعدي من غير Errors، و `/` لسه `○ (Static)` أو `◐ (Partial Prerender)`
- [ ] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Open questions / Notes

- **سنة الـ Copyright:** **Decision:** Component صغير عليه `"use cache"` + `cacheLife("max")`، والسنة بتتحدث مع كل Deploy.
- **الأيقونات:** **Decision:** Inline SVG في `SocialIcon.tsx` (4 أيقونات + Menu/Close)، من غير مكتبة.
- **الـ Logo في الـ Navbar:** **Decision:** الاسم كامل على الـ Desktop، و `YE` في دايرة Neumorphic على الموبايل (نفس الـ `YE` بتاع الـ Favicon في Task 10).
- **ترتيب الـ Nav:** **Decision:** `Home / Work / Contact` بس (الـ Label "Work" من قرار Task 07)، و `yehia.tech` في الـ Footer Socials.
- **Notes:** `profile` و `contact` من Task 04، فالتاسك دي لازم تبدأ بعدها. Links الـ `/projects` و `/contact` هتطلع 404 لحد Tasks 07 و 09، وده متوقع.
