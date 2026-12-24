# Task 10: SEO and Polish

> Phase 8 في `docs/portfolio.md`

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
| **Branch** | `task/10-seo-and-polish` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | Sitemap و Robots و OG و Icons و JSON-LD، و Lighthouse 100 في الأربع Categories |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

بعد Tasks 04 لـ 09 كل الصفحات هتبقى موجودة، بس الموقع لسه مش جاهز للنشر:

- مفيش `sitemap.ts` ولا `robots.ts`، فمحركات البحث مش هتعرف الصفحات.
- مفيش Open Graph Image للموقع (`/` و `/projects` و `/contact`)، والـ Share على LinkedIn هيطلع من غير صورة.
- الـ Favicon لسه بتاع `create-next-app` (`app/favicon.ico`)، ومفيش App Icons.
- محتاجين مراجعة شاملة للـ Responsive، والـ Accessibility، والـ Performance (Lighthouse أكتر من 90 في الأربع Categories حسب section 8).
- فيه 🟡 و 🟢 Findings من الـ Code Review بتاع Task 02 متأجلة للـ Polish:
  - `hover:shadow-raised-sm` بيفضل لازق بعد الـ Tap على الموبايل.
  - `Section` من غير `id` مبيبقاش له `aria-labelledby`.
  - `NeuButton` كـ Link مالوش Disabled State.

## Why is it a problem?

- الـ Recruiter أو العميل غالباً هيوصل للموقع من Google أو من Link متشير. من غير Sitemap و OG Images الموقع بيبان مش احترافي أو مش بيبان خالص.
- الـ Neumorphism حساس للـ Contrast والـ Focus، وكل Task راجعت الصفحة بتاعتها بس. لازم مراجعة واحدة على الموقع كله قبل الـ Launch.
- الـ Lighthouse Score هو المقياس اللي حطيناه للـ Quality في section 8. من غير ما نقيسه على Production Build مش هنعرف إذا كنا وصلنا ولا لأ.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/10-seo-and-polish
```

### 2. `app/sitemap.ts` و `app/robots.ts`

```ts
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
    ...getAllWork().map((w) => ({ url: `${base}/projects/${w.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}

// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.url}/sitemap.xml` };
}
```

- من غير `lastModified` بـ `new Date()`، عشان ميوقفش الـ Prerender (`messages/blocking-prerender-current-time.md`).

### 3. Open Graph Image للموقع في `app/opengraph-image.tsx`

- `ImageResponse` بـ 1200×630: الاسم، والـ Title، والصورة الشخصية (`data/images/yahya.jpeg` بنقراها بـ `readFile`)، بنفس الألوان (Dark) والخط Manrope من `lib/og.ts` (Task 08).
- بيتطبق أوتوماتيك على `/` و `/projects` و `/contact`، وصفحات التفاصيل ليها الـ OG بتاعها من Task 08.
- نضيف `twitter: { card: "summary_large_image" }` في الـ Root Metadata.

### 4. الـ Favicon و App Icons

- نشيل `app/favicon.ico` الافتراضي.
- `app/icon.tsx` و `app/apple-icon.tsx` بـ `ImageResponse`: الحروف الأولى `YE` بالـ Accent على خلفية الـ Dark، بخط Manrope من `lib/og.ts`، وبنفس شكل الـ `YE` بتاع الـ Navbar على الموبايل (Task 05).
- لو الـ Icon اتعمل بـ `ImageResponse`، نتأكد إنه Static وقت الـ Build.

### 5. JSON-LD للـ Person في الـ Home

حسب `app/guides/json-ld.md`: `<script type="application/ld+json">` في `app/page.tsx` فيه `Person` (`name`، `jobTitle`، `url`، `image`، `sameAs` من الـ Socials). كل القيم من `data/`، ومن غير `email` ولا `telephone` (مفيش في `data/contact.ts`). الـ JSON يتعمل له Escape لـ `<` حسب الـ Guide.

### 6. إصلاح الـ Findings المتأجلة من Task 02

- `components/ui/NeuButton.tsx`: الـ Hover Shadow يبقى `[@media(hover:hover)]:hover:shadow-raised-sm`.
- `components/ui/Section.tsx`: لو فيه `title` ومفيش `id`، نستخدم `useId()` كـ Fallback للـ `aria-labelledby`.
- `NeuButton` كـ Link: لو احتجنا Disabled State في أي مكان، نضيف Prop صريح (`aria-disabled` + Styles). لو مش مستخدم، نسيبه ونكتب ده في الـ Notes.

### 7. مراجعة الـ Responsive

نعدّي على كل الصفحات (`/`، `/projects`، `/projects/tabby`، `/projects/mawid`، `/contact`، `/missing`) على الأحجام دي في الـ Theme الاتنين:

| الجهاز | العرض |
| --- | --- |
| Mobile صغير | 360px |
| Mobile | 390px |
| Tablet | 768px |
| Laptop | 1280px |
| Desktop كبير | 1536px |

- مفيش Horizontal Scroll، ومفيش نص مقطوع أو متداخل.
- الـ Touch Targets على الموبايل 44×44 على الأقل.

### 8. مراجعة الـ Accessibility

- الموقع كله بالـ Keyboard بس: Skip Link، الـ Nav، الـ Mobile Menu، الـ Filter، الـ Cards، الفورم.
- `h1` واحد في كل صفحة، والـ Headings مترتبة من غير قفز (`h1` ← `h2` ← `h3`).
- كل `next/image` عليه `alt` له معنى، والديكوري `alt=""`.
- الـ Contrast في الـ Theme الاتنين على كل الحالات (Hover و Active و Disabled و Errors).
- الـ Landmarks: `header` و `nav` و `main` و `footer`.
- Lighthouse Accessibility، و axe DevTools (لو متاح) من غير Issues.

### 9. Lighthouse Audit

```bash
npm run build && npm run start
```

- Lighthouse في Chrome (Incognito، Mobile و Desktop) على `/` و `/projects` و `/projects/tabby` و `/contact`.
- المطلوب: أكتر من 90 في Performance و Accessibility و Best Practices و SEO.
- النتايج تتكتب في جدول في الـ Implementation Notes، وأي حاجة أقل من 90 تتصلح أو يتكتب سببها.
- أماكن متوقعة للتحسين: حجم الصورة الشخصية (`sizes`)، الخطوط (`display: swap` و `subsets`)، والـ Animations (مفيش Layout Shift).

### 10. تحديث `docs/portfolio.md`

- section 4: نضيف `sitemap.ts` و `robots.ts` و `opengraph-image.tsx` و `icon.tsx` (لو مش موجودين).
- section 10: نعلّم على بنود Phase 8.

### 11. التحقق (Definition of Done)

- [x] `/sitemap.xml` فيها كل الصفحات (3 + 13 = 16 URL) بالـ `siteConfig.url`
- [x] `/robots.txt` بيسمح بكل حاجة وبيشاور على الـ Sitemap
- [x] `og:image` موجود في `/` و `/projects` و `/contact`، والصورة شكلها سليم (نجرب بـ [opengraph.xyz](https://www.opengraph.xyz) بعد الـ Deploy أو بفتح `/opengraph-image` محلياً)
- [x] الـ Favicon الجديد ظاهر في الـ Tab، و `apple-icon` موجود
- [x] الـ JSON-LD بيعدي في [Rich Results Test](https://search.google.com/test/rich-results) أو [Schema Validator](https://validator.schema.org)
- [x] الـ Findings المتأجلة من Task 02 اتصلحت أو اتكتب سبب تأجيلها
- [x] مراجعة الـ Responsive على الـ 5 أحجام في الـ Theme الاتنين من غير مشاكل
- [x] مراجعة الـ Accessibility كاملة (Keyboard، Headings، Alt، Contrast، Landmarks)
- [x] Lighthouse أكتر من 90 في الأربع Categories على الـ 4 صفحات، والنتايج متسجلة
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، وكل الـ Routes `○` أو `●` أو `◐`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console

## Implementation Notes

**اللي اتعمل (Next.js 16.5.3، React 19.3.1، Tailwind 4.3.3):**

- `app/sitemap.ts`: 16 URL (3 صفحات + 13 Slug) من `siteConfig.url`، من غير `lastModified`. `app/robots.ts` بيسمح بكل حاجة وبيشاور على `/sitemap.xml`.
- `app/opengraph-image.tsx`: 1200×630 Dark، فيه الاسم والـ Title والصورة الشخصية في دايرة بإطار Accent. الصورة بتتقرا من `loadOgAvatar()` في `lib/og.ts` (عليه `"use cache"` + `cacheLife("max")`) كـ Base64 Data URL. صفحات التفاصيل لسه بتستخدم الـ OG بتاعها من Task 08.
- `twitter: { card: "summary_large_image" }` في الـ Root Metadata.
- `app/favicon.ico` اتشال. `app/icon.tsx` (64×64، دايرة) و `app/apple-icon.tsx` (180×180، مربع) بيستخدموا `renderMonogram()` من `lib/icon.tsx`. الـ Apple Icon مربع لأن iOS بيدوّر الأركان لوحده وبيملا الـ Transparent بالأسود. الاتنين `○` Static في الـ Build.
- JSON-LD `Person` في `app/page.tsx` (`name`، `jobTitle`، `description`، `url`، `image`، `sameAs`)، كل القيم من `data/` و `lib/site.ts`، و `<` متعمله Escape لـ `\u003c`.
- `Section`: لو فيه `title` ومفيش `id` بيستخدم `useId()`، فكل Section عنده `aria-labelledby`.
- الـ Touch Targets: الـ Logo في الـ Navbar (كان 28px)، و Link الـ "All work" في صفحة التفاصيل (24px)، والـ Social Links في `/contact` (40px) بقوا `min-h-11` (44px).

**الانحرافات عن الـ How:**

- **الـ Hover على الموبايل (step 6):** مفيش تعديل في `NeuButton`. Tailwind 4 بيحط `hover:` جوه `@media (hover: hover)` لوحده (اتأكدنا من الـ CSS بعد الـ Build)، فالمشكلة مش موجودة أصلاً. اتكتب كقرار في `docs/portfolio.md`.
- **`NeuButton` كـ Link Disabled:** مش مستخدم في أي مكان، فسيبناه من غير Prop جديد.
- **Lighthouse و axe:** بدل Chrome DevTools يدوي، اتشغّل Lighthouse 13.9.1 Headless بـ `npx` على Google Chrome المتسطب، و axe-core و Puppeteer من نفس الـ Cache، على `next start`. مفيش أي Dependency اتضافت للمشروع.
- **الـ JSON-LD:** اتجرب على [Schema Validator](https://validator.schema.org) بالـ HTML بتاع `/`: Object واحد `Person`، 0 Errors و 0 Warnings. الـ Rich Results Test محتاج URL Public، ومفيش Rich Result لـ `Person` أصلاً.
- **الـ URLs لسه `localhost`** في الـ Sitemap والـ OG والـ JSON-LD، زي القرار، لحد ما `NEXT_PUBLIC_SITE_URL` يتظبط في Task 11.

**Lighthouse (Production Build، Headless):**

| الصفحة | الجهاز | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | Mobile | 100 | 100 | 100 | 100 |
| `/` | Desktop | 100 | 100 | 100 | 100 |
| `/projects` | Mobile | 100 | 100 | 100 | 100 |
| `/projects` | Desktop | 100 | 100 | 100 | 100 |
| `/projects/tabby` | Mobile | 100 | 100 | 100 | 100 |
| `/projects/tabby` | Desktop | 100 | 100 | 100 | 100 |
| `/contact` | Mobile | 100 | 100 | 100 | 100 |
| `/contact` | Desktop | 100 | 100 | 100 | 100 |

**مراجعة الـ Responsive والـ Accessibility:**

- الـ 6 صفحات على 360 و 390 و 768 و 1280 و 1536px في الـ Light والـ Dark: مفيش Horizontal Scroll في أي حالة، وبعد التصليح كل الـ Targets 44px أو أكتر (ما عدا الـ Skip Link وهو مخفي لحد الـ Focus، والـ Links اللي جوه النص).
- axe (WCAG 2.1 AA + Best Practices) على 390 و 1280 في الـ Theme الاتنين: من غير Issues. axe كان بيطلع Contrast في الـ Home بس لأن الـ Sections اللي لسه مظهرتش بالـ `Reveal` بتبقى `opacity: 0`. لما شلنا `data-reveal` النتيجة بقت نظيفة.
- الـ Keyboard: الـ Tab بيعدي على كل حاجة بالترتيب وعليها Focus Ring (الـ Cards الـ Ring بتاعها على الـ `::after`، والـ Reason Radios الـ Ring على الـ Label).
- الـ Headings: `h1` واحد في كل صفحة ومن غير قفز.

**Files اتضافت:** `app/sitemap.ts`، `app/robots.ts`، `app/opengraph-image.tsx`، `app/icon.tsx`، `app/apple-icon.tsx`، `lib/icon.tsx`. **اتشال:** `app/favicon.ico`.

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 0

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `/` و `/projects` و `/contact` و `/icon` و `/apple-icon` و `/opengraph-image` و `/robots.txt` و `/sitemap.xml` `○`، و `/projects/[slug]` `◐` مع الـ 13 Slug `○`، و `/projects/[slug]/opengraph-image` `●`)
- `npm run dev`: ✅ (كل الـ Routes 200، و `/missing` و `/projects/nope` 404، ومفيش Errors ولا Prerender Insights في الـ Terminal)

### Findings
- 🟡 `lib/og.ts:29`: `loadOgAvatar()` بيقرا `data/images/yahya.jpeg` بـ Path مكتوب يدوي، بينما `data/profile.ts` بيعمل Import لنفس الصورة. لو الصورة اتغيرت أو اتنقلت، الـ OG هيفضل على القديمة أو الـ Build هيقع. الأحسن الـ Path يبقى Constant واحد في `data/profile.ts` والاتنين يستخدموه.
- 🟢 `app/favicon.ico` اتشال، فـ `/favicon.ico` بقى 404. الـ Browsers بتاخد الـ Icon من `<link rel="icon">`، بس فيه Crawlers و RSS Readers بيطلبوا `/favicon.ico` مباشرة. ممكن نضيف `favicon.ico` من نفس الـ `YE` لو حبينا.
- 🟢 `app/page.tsx:26`: `image` في الـ JSON-LD هو الـ URL الـ Hashed بتاع `next/image` (`/_next/static/media/…`)، وبيتغير مع أي تعديل في الصورة. شغال، بس Google بيفضّل URL ثابت.
- ملاحظة: `twitter:image` بيتملا أوتوماتيك من `opengraph-image`، فمش محتاجين `twitter-image.tsx`.

## Open questions / Notes

- **الـ Favicon:** **Decision:** الحروف الأولى `YE` بـ `app/icon.tsx` و `app/apple-icon.tsx`، بنفس شكل الـ Logo على الموبايل.
- **الصورة الشخصية في الـ OG بتاع الموقع:** **Decision:** أيوه.
- **الـ JSON-LD:** **Decision:** أيوه، `Person` في الـ Home.
- **`siteConfig.url` قبل الـ Domain:** **Decision:** يفضل Env Variable (`NEXT_PUBLIC_SITE_URL`) ويتظبط وقت الـ Deploy في Task 11. لحد كده القيم بتطلع `localhost`، وده متوقع.
- **Notes:** معتمدة على كل الـ Tasks من 04 لـ 09.
