# Next.js Best Practices (Project Reference)

المرجع اللي بنراجع عليه أي Task في الـ Code Review. مبني على الـ Official Docs الخاصة بالإصدار المتسطب في المشروع، وموجودة في `node_modules/next/dist/docs/`. كل بند عليه مسار الـ Doc بتاعه عشان نرجع للمصدر.

> **مهم:** لو اتعمل Upgrade لـ Next، الملف ده يتراجع على الـ Docs الجديدة. الإصدار الحالي: Next.js `16.5.3` مع React `19.3.1`.

مسارات الـ Docs تحت مكتوبة نسبةً لـ `node_modules/next/dist/docs/`.

---

## 1. إعدادات المشروع اللي بتأثر على كل حاجة

- `cacheComponents: true` و `partialPrefetching: true` مفعّلين في `next.config.ts`. ده معناه إن كل Route لازم يطلع Static Shell، وأي حاجة مبتخلصش وقت الـ Prerender لازم تتعامل صراحةً. (`app/getting-started/caching.md`)
- Turbopack هو الـ Bundler، و Tailwind متوصل بيه عن طريق `@tailwindcss/turbopack`.
- الـ Routes بتولّد Types أوتوماتيك: `PageProps<'/route'>` و `LayoutProps<'/route'>`. نستخدمهم بدل ما نكتب Types الـ Props بإيدينا.

## 2. Project Structure

(`app/getting-started/project-structure.md`)

- `app/` للـ Routing بس: `page.tsx` و `layout.tsx` و `not-found.tsx` و `error.tsx` و `loading.tsx`، والـ Metadata Files، و `actions.ts` الخاصة بالـ Route.
- أي Component قابل لإعادة الاستخدام يتحط في `components/`، والبيانات في `data/`. ممنوع Components جوه `app/` غير لو Private Folder (`_components`) مخصوص للـ Route ده، وده محتاج سبب.
- الـ Imports بالـ Alias `@/` بدل الـ Relative Paths الطويلة (`../../..`).
- ممنوع نستخدم أسماء الـ Special Files (`page`, `layout`, `route`, `template`, `default`, `error`, `loading`, `not-found`) لأي حاجة غير الغرض بتاعها.

## 3. Server و Client Components

(`app/getting-started/server-and-client-components.md`، `app/guides/server-and-client-boundary.md`)

- الـ Default هو Server Component. `"use client"` بيتحط بس لو محتاجين `useState` أو `useEffect` أو Event Handlers أو Browser APIs.
- الـ `"use client"` بيتحط عند مدخل الـ Client Subtree بس، مش على كل ملف جواه.
- الـ Boundary لازم تبقى في أصغر Component ممكن. مثلاً `ThemeToggle` يبقى Client، و `Navbar` يفضل Server.
- الـ Props اللي رايحة لـ Client Component لازم تبقى Serializable، ونبعت اللي الـ Component محتاجه بس، لأنها بتتبعت للـ Browser في الـ RSC Payload.
- ممنوع نبعت Functions كـ Props من Server لـ Client، ما عدا الـ Server Actions (اسم الـ Prop `action` أو آخره `Action`).
- عشان نحط Server Component جوه Client Component، نبعته كـ `children` أو Prop، مش Import.
- الـ Compound Components (زي `Menu.Item`) مبتعديش الـ Boundary. نستخدم Named Exports بدالها.
- حاجات زي `<details>` و `<form action={serverAction}>` مش محتاجة Client Component.

## 4. Cache Components و Prerendering

(`app/getting-started/caching.md`، `app/guides/keeping-pages-static.md`)

- الـ Imports والحسابات الـ Pure والقراية الـ Sync بتتعمل Prerender أوتوماتيك. البيانات اللي في `data/` (Static TS Modules) بتدخل الـ Static Shell من غير أي حاجة زيادة.
- `Math.random()` و `Date.now()` و `new Date()` و `crypto.randomUUID()` جوه الـ Render لازم يتعاملوا صراحةً: يا إما `"use cache"`، يا إما `await io()` جوه `<Suspense>`. (`messages/blocking-prerender-current-time.md`)
  - مثال عندنا: سنة الـ Copyright في الـ Footer. يا إما تتكتب ثابتة في `data/`، يا إما Component عليه `"use cache"`.
- `cookies()` و `headers()` و `searchParams` (الـ Request-time APIs) لازم يبقوا جوه `<Suspense>`. ممنوع يتقروا في الـ Root Layout لأنهم بيوقفوا الـ Prerender للموقع كله.
- لو استخدمنا `"use cache"`، نحط معاه `cacheLife(...)` دايماً.
- أي Validation Insight بيطلع في الـ Dev Overlay أو الـ Console عن Blocking Prerender لازم يتحل، مش يتجاهل.

## 5. Routing و Dynamic Routes

(`app/getting-started/layouts-and-pages.md`، `app/api-reference/functions/generate-static-params.md`)

- `params` بقت Promise: `const { slug } = await params`.
- `/projects/[slug]` لازم يكون فيها `generateStaticParams` بترجع كل الـ Slugs من `data/`.
- `dynamicParams` مش متاحة مع Cache Components. الـ Slug المش موجود نتعامل معاه بـ `notFound()` من `next/navigation`.
- Navigation الداخلية تبقى بـ `<Link>` من `next/link`، مش `<a>`. الـ `<a>` للينكات الخارجية بس، ومعاها `target="_blank"` و `rel="noopener noreferrer"`.
- الـ UI المشترك بين الصفحات (Navbar و Footer) يتحط في `layout.tsx`.

## 6. Metadata و SEO

(`app/getting-started/metadata-and-og-images.md`)

- كل `page.tsx` فيها `export const metadata` أو `generateMetadata`.
- `metadata` و `generateMetadata` في Server Components بس.
- الـ Root Layout فيه `metadataBase` و `title.template` (مثلاً `"%s — Yahya"`).
- Open Graph Images بـ `opengraph-image.tsx`. و `sitemap.ts` و `robots.ts` و `icon` كـ File Conventions جوه `app/`.

## 7. Images و Fonts

(`app/getting-started/images.md`، `app/getting-started/fonts.md`)

- كل الصور بـ `next/image`، مش `<img>`.
- الصور المحلية في `data/images/` بتتعمل لها Static Import، فالـ `width` و `height` و `blurDataURL` بيتحسبوا لوحدهم.
- كل صورة ليها `alt` له معنى. الصور الديكورية `alt=""`.
- `priority` أو `preload` للصورة اللي فوق في الصفحة بس (زي صورة الـ Hero).
- الخطوط بـ `next/font` بس، ومتعرّفة مرة واحدة ومربوطة بـ CSS Variable. ممنوع `<link>` لـ Google Fonts.

## 8. Styling و Themes

(`app/getting-started/css.md`، `app/guides/preventing-flash-before-hydration.md`)

- الـ Global CSS (`globals.css`) بيتعمله Import في الـ Root Layout بس.
- الـ Design Tokens تبقى CSS Variables، و Tailwind بيقرأ منها عن طريق `@theme`. ممنوع نكتب ألوان أو ظلال Hardcoded في الـ Components.
- الـ Theme بيتحدد بـ `data-theme` على `<html>`، عن طريق Inline Script في الـ `<head>` بيقرا `localStorage` قبل أول Paint. ومعاه `suppressHydrationWarning` على `<html>`.
- ممنوع نقرا الـ Theme من `cookies()` في الـ Layout، لأنه بيلغي الـ Static Prerendering.
- كل Animation لازم تحترم `prefers-reduced-motion`.

## 9. Forms و Server Actions

(`app/guides/forms.md`، `app/getting-started/mutating-data.md`، `app/guides/data-security.md`)

- الفورم بيتبعت بـ Server Action (`"use server"`) في `actions.ts`.
- الـ Validation على السيرفر إجباري، حتى لو فيه Validation على الـ Client.
- الـ Pending والـ Errors بـ `useActionState` في Client Component.
- الـ Secrets في `.env.local` بس، ومن غير `NEXT_PUBLIC_`. وأي Module فيه Secrets يبتدي بـ `import "server-only"`.

## 10. Error Handling

(`app/getting-started/error-handling.md`)

- `not-found.tsx` للـ 404، و `notFound()` للـ Slugs المش موجودة.
- `error.tsx` لازم يبقى Client Component.
- الأخطاء المتوقعة (زي Validation الفورم) ترجع كـ Values من الـ Server Action، مش `throw`.

## 11. Accessibility

(`architecture/accessibility.md`)

- `npm run lint` بيشغّل `eslint-plugin-jsx-a11y`، وأي Warning فيه يتصلح.
- HTML Semantic: `<header>` و `<nav>` و `<main>` و `<section>` و `<footer>`، و `h1` واحد في كل صفحة.
- كل Interactive Element بيشتغل بالـ Keyboard، وليه Focus State واضح.
- الـ Contrast يعدي WCAG AA في الـ Theme الاتنين، ودي نقطة حساسة مع الـ Neumorphism.

## 12. TypeScript و Code Quality

- `strict` مفعّل. ممنوع `any` و `@ts-ignore` من غير سبب مكتوب.
- مفيش `console.log` متساب، ولا Imports أو Variables مش مستخدمة.
- أسماء الملفات: Components بـ `PascalCase.tsx`، والـ Routes والـ Utilities بـ `kebab-case` أو `camelCase` زي الموجود في المشروع.

## 13. Production Checks

(`app/guides/production-checklist.md`)

- `npm run lint` يعدي من غير Errors.
- `npm run build` يعدي من غير Errors أو Warnings جديدة، وكل الـ Routes المتوقعة تطلع `○ (Static)` أو `◐ (Partial Prerender)`.
- `npm run dev`: الصفحات المتأثرة ترجع 200، ومفيش Hydration Errors أو Warnings في الـ Console.
