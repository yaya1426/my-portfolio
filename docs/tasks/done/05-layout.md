# Task 05: Layout

> Phase 3 في `docs/portfolio.md`

## Status

| البند | القيمة |
| --- | --- |
| **Status** | 🟢 Done |
| **Implemented** | ✅ Yes |
| **Code Review** | ✅ Approved |
| **Merged** | ✅ Yes |
| **Created** | 2026-12-24 |
| **Started** | 2026-12-24 |
| **Implemented On** | 2026-12-24 |
| **Reviewed On** | 2026-12-24 |
| **Merged On** | 2026-12-24 |
| **Branch** | `task/05-layout` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الـ Navbar والـ Footer والـ 404 جاهزين، والـ Lint والـ Build عدّوا |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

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

- [x] الـ Navbar والـ Footer ظاهرين في `/` وفي صفحة 404 (`/missing`)
- [x] الـ Active Link بيتغير مع الـ Navigation، وعليه `aria-current="page"`
- [ ] على شاشة أصغر من `md` الـ Links بتستخبى ويظهر زرار الـ Menu، والـ Menu بيفتح ويقفل بالماوس وبالـ Keyboard (`Enter` و `Escape`)، وبيقفل بعد الضغط على Link (كله اتجرب ما عدا `Enter`، شوف الـ Implementation Notes)
- [x] الـ `ThemeToggle` في الـ Navbar وشغال، ومش موجود في صفحة الـ Preview تاني
- [x] الـ Skip Link بيظهر مع أول `Tab` وبيودّي على `#main`
- [x] الـ Social Links بتفتح في Tab جديدة، وكل واحد ليه `aria-label`
- [x] سنة الـ Copyright صح، ومفيش Blocking Prerender Insight في الـ Dev Overlay
- [x] الـ `<title>` في `/` بيطلع الـ Default، وفي `/missing` بيطلع `Not found — Yahya ElAraby`
- [x] `NavLink` و `MobileMenu` و `ThemeToggle` هما بس الـ Client Components، و `Navbar` و `Footer` Server
- [ ] كل Interactive Element ليه Focus State واضح في الـ Theme الاتنين (كل الـ Elements عليها `focus-visible:outline-accent`، بس اتشاف بالعين في الـ Skip Link بس في الـ Dark)
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/` لسه `○ (Static)` أو `◐ (Partial Prerender)`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Implementation Notes

**اللي اتعمل (Next.js 16.5.3، React 19.3.1، Tailwind 4.3.3):**

- `lib/site.ts`: `siteConfig` (الاسم، الـ URL من `NEXT_PUBLIC_SITE_URL` ← `NEXT_PUBLIC_VERCEL_URL` ← `localhost`، والـ Nav) + Type `NavItem`.
- `app/layout.tsx`: `metadataBase` و `title.template` و `description` و `openGraph`. الـ Body: Skip Link ← `Navbar` ← `<main id="main" tabIndex={-1}>` ← `Footer`. الـ Layout هو اللي بيقرا `profile` و `contact` و `siteConfig` ويبعتهم Props.
- `components/layout/Navbar.tsx` (Server): `<header>` Sticky + `<nav aria-label="Main">`، والـ Logo (الاسم من `md`، و `YE` في دايرة تحت `md`)، والـ Links، و `ThemeToggle`، و `MobileMenu`.
- `components/layout/NavLink.tsx` (Client): `usePathname()` + `aria-current="page"` + `shadow-inset text-accent`. `/` Exact، والباقي `pathname === href || startsWith(href + "/")`.
- `components/layout/MobileMenu.tsx` (Client): `open` Boolean + `lastPathname`، وأي تغيير في الـ Pathname بيقفل الـ Menu وقت الـ Render من غير `useEffect` (اتعدل في الـ Code Review Round 1). `Escape` بيقفل ويرجّع الـ Focus للزرار، والضغط على Link بيقفل. الـ Panel بـ `hidden` و `aria-controls` و `aria-expanded`.
- `components/layout/Footer.tsx` (Server، Async): الـ Socials كـ `<a target="_blank" rel="noopener noreferrer" aria-label>` بنفس شكل `NeuButton size="icon"`، والسنة من `getCurrentYear()` عليها `"use cache"` + `cacheLife("max")` (`messages/blocking-prerender-current-time.md`).
- `components/ui/SocialIcon.tsx`: `SocialIcon` (4 أيقونات Fill) + `MenuIcon` و `CloseIcon` (Stroke)، كلهم `aria-hidden`.
- `app/not-found.tsx`: `h1` + جملة + زرارين (`/` و `/projects`)، و `metadata.title = "Not found"`.
- صفحة الـ Preview: اتشال منها الـ `<main>` والـ `ThemeToggle`.

**التحقق:**

- `npm run lint` و `npm run build` عدّوا. الـ Routes `○ /` و `○ /_not-found`، والاتنين بقى عليهم `Revalidate 30d / Expire 1y`، وده تأثير `cacheLife("max")` بتاع سنة الـ Copyright.
- `npm run dev`: `/` = 200، و `/missing` و `/projects` = 404 جوه الـ Layout. مفيش Errors في الـ Terminal، ومفيش Issues في الـ Dev Overlay.
- في الـ Browser (عرض 380px):
  - الـ Menu بيفتح بالماوس، و `Escape` بيقفله ويرجّع الـ Focus، والضغط على Work بيقفله وبيودّي على `/projects` و Work بتبقى `aria-current`.
  - الـ ThemeToggle بيغيّر لـ Dark ويحفظ في `localStorage`، والـ Theme بيفضل بعد الـ Reload.
  - الـ Skip Link بيودّي على `#main` والـ Focus بيروح لـ `<main>`.
  - على 1280px: الـ Links والاسم ظاهرين، وزرار الـ Menu مستخبي.
- مش متجرب: `Enter` على زرار الـ Menu. أداة الـ Browser بتبعت Keyboard Events صناعية، والـ Browser مش بيحولها لـ Click. الزرار `<button>` Native بـ `onClick`، فالـ Keyboard الحقيقي بيفتحه. ومظهر الـ `:focus` الطبيعي (من غير `forcePseudoState`) مش متجرب لأن الـ Tab مكانش واخد Focus.

**الفروقات عن الـ How:**

- `NeuButton`: اتضاف `neuButtonClasses()` عشان الـ Footer يستخدم `<a>` للـ Links الخارجية بنفس الشكل (`next/link` للـ Links الداخلية بس، best-practices §5). وكمان `ButtonProps` بقى `ComponentProps<"button">` عشان `ref` يعدي (React 19) لـ `MobileMenu`.
- `Navbar` بياخد `name` و `items` Props من الـ Layout بدل ما يعمل Import لـ `siteConfig`، عشان يمشي على قاعدة "الـ Components بتاخد البيانات Props".
- السنة في Function `getCurrentYear()` جوه `Footer.tsx` (الـ Pattern اللي في الـ Doc) بدل Component منفصل، و `Footer` بقى Async.
- `metadata.title` اتشال من صفحة الـ Preview عشان `/` يطلع الـ Default Title (Definition of Done).
- Bug اتصلح وقت التحقق: `focus:not-sr-only` بيصفّر الـ `padding`، فالـ Padding بتاع الـ Skip Link بقى `focus:px-4 focus:py-2`.

**الملفات:**

- اتضافت: `lib/site.ts`، و `components/layout/{Navbar,NavLink,MobileMenu,Footer}.tsx`، و `components/ui/SocialIcon.tsx`، و `app/not-found.tsx`
- اتعدلت: `app/layout.tsx`، و `app/page.tsx`، و `components/ui/NeuButton.tsx`، و `docs/portfolio.md` (section 4 + Phase 3)

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 1

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `○ /` و `○ /_not-found`، الاتنين `Revalidate 30d / Expire 1y` بسبب `cacheLife("max")`)
- `npm run dev`: ✅ (`/` → 200، `/missing` و `/projects` → 404 جوه الـ Layout، ومفيش Errors من الكود)

### Findings
- 🔴 (اتصلح في Round 1) `components/layout/MobileMenu.tsx:15`: الـ State كان `openOn` (الـ Pathname اللي الـ Menu اتفتح عليه)، وكان بيقفل بس من الـ Handlers بتاعة الـ Menu. لو اليوزر فتح الـ Menu وساب الصفحة بطريقة تانية (Back، الـ Logo، Link في الصفحة) وبعدين رجع لنفس الصفحة، الـ Menu كان بيتفتح تاني لوحده. الحل: `open` Boolean + `lastPathname`، والـ Menu بيقفل وقت الـ Render لما الـ Pathname يتغير (React: "Adjusting state when a prop changes").
- 🟡 الحل ده متجربش على Client-side Navigation حقيقية، لأن `/` هو الـ Route الوحيد الموجود، والتنقل بينه وبين الـ 404 بيعمل Full Reload (`back_forward`). نجرّب Back/Forward والـ Menu مفتوح في Task 07 لما `/projects` يبقى موجود.
- 🟡 `Enter` على زرار الـ Menu، والـ Focus States بالعين في الـ Theme الاتنين، لسه محتاجين تجربة يدوية (أداة الـ Browser مبتبعتش Trusted Keyboard Events، والـ Tab مكانش واخد Focus).
- 🟢 `components/layout/Navbar.tsx:21`: على الموبايل الـ Text الظاهر `YE` مش جزء من الـ `aria-label` (`Yahya ElAraby, home`)، وده بيخالف WCAG 2.5.3 (Label in Name) بشكل بسيط. ممكن يتحل في Task 10 (مراجعة الـ Accessibility).
- 🟢 `components/ui/SocialIcon.tsx`: فيه `MenuIcon` و `CloseIcon` كمان (حسب الـ Decision)، فاسم الملف مش دقيق. ممكن يبقى `Icons.tsx` لو الأيقونات زادت.
- 🟢 Hydration Warning ظهر مرة واحدة في الـ Dev Overlay على `/missing`، والسبب `data-cursor-ref` اللي أداة الـ Browser بتحطها في الـ DOM قبل الـ Hydration. الـ HTML اللي جه بـ `curl` مفيهوش الـ Attributes دي، فده مش من الكود.

باقي المراجعة: الـ Client Boundary صغيرة (`NavLink` و `MobileMenu` و `ThemeToggle` بس)، والـ Props اللي بتعدي للـ Client كلها Serializable (§3). `usePathname` من غير `Suspense` صح لأن كل الـ Routes Static (`app/api-reference/functions/use-pathname.md`). سنة الـ Copyright بـ `"use cache"` + `cacheLife("max")` زي `messages/blocking-prerender-current-time.md`. مفيش `cookies()` ولا `headers()` في الـ Layout (§4). الـ Links الداخلية بـ `next/link`، والخارجية `<a>` بـ `target="_blank" rel="noopener noreferrer"` (§5). `metadataBase` و `title.template` موجودين (§6). الـ Components مبتقراش من `data/`، والـ Layout هو اللي بيبعت الـ Props (Structure).

## Open questions / Notes

- **سنة الـ Copyright:** **Decision:** Component صغير عليه `"use cache"` + `cacheLife("max")`، والسنة بتتحدث مع كل Deploy.
- **الأيقونات:** **Decision:** Inline SVG في `SocialIcon.tsx` (4 أيقونات + Menu/Close)، من غير مكتبة.
- **الـ Logo في الـ Navbar:** **Decision:** الاسم كامل على الـ Desktop، و `YE` في دايرة Neumorphic على الموبايل (نفس الـ `YE` بتاع الـ Favicon في Task 10).
- **ترتيب الـ Nav:** **Decision:** `Home / Work / Contact` بس (الـ Label "Work" من قرار Task 07)، و `yehia.tech` في الـ Footer Socials.
- **Notes:** `profile` و `contact` من Task 04، فالتاسك دي لازم تبدأ بعدها. Links الـ `/projects` و `/contact` هتطلع 404 لحد Tasks 07 و 09، وده متوقع.
