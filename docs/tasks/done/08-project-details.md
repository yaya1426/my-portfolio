# Task 08: Project Details

> Phase 6 في `docs/portfolio.md`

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
| **Branch** | `task/08-project-details` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الـ 13 صفحة + OG Images + `proxy.ts` للـ 404 |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

الـ Cards في الـ Home و `/projects` وعناصر الـ Timeline كلها بتشاور على `/projects/[slug]`، والـ Route ده مش موجود. محتاجين Template واحد بيعرض أي Work (Project أو Experience أو Consultation) بالتفصيل، ومعاه:

- `generateStaticParams` لكل الـ Slugs (13 صفحة Static).
- `generateMetadata` لكل صفحة (Title و Description و Open Graph).
- Layout الصفحة: Header، الـ Role والـ Period، الوصف، الـ Highlights، الـ Tech Stack، الصور، الـ Links.
- Navigation للعنصر اللي قبله واللي بعده.
- `notFound()` لو الـ Slug مش موجود.
- `opengraph-image.tsx` لكل صفحة.

## Why is it a problem?

- من غيرها كل Card في الموقع بتوصّل على 404.
- صفحات التفاصيل هي اللي بتتشير على LinkedIn وفي الرسايل للعملاء. من غير Metadata و OG Image مخصوصين، الـ Preview بيطلع فاضي أو بعنوان الموقع العام.
- مع `cacheComponents`، `dynamicParams` مش متاحة (`docs/nextjs-best-practices.md` section 5). لو `generateStaticParams` مش راجعة كل الـ Slugs، أو `notFound()` مش متعاملة صح، الـ Build ممكن يفشل أو الصفحة تبقى Dynamic.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/08-project-details
```

### 2. `app/projects/[slug]/page.tsx`

```tsx
export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: `/projects/${work.slug}` },
    openGraph: { type: "article", title: work.title, description: work.summary },
  };
}

export default async function WorkPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();
  const { prev, next } = getAdjacentWork(slug);
  return <WorkDetails work={work} prev={prev} next={next} />;
}
```

- `params` Promise، فلازم `await` (`app/api-reference/functions/generate-static-params.md`).
- `notFound()` من `next/navigation`، وبيعرض `app/not-found.tsx` من Task 05.

### 3. Helper جديد في `data/work.ts`

```ts
export function getAdjacentWork(slug: string): { prev?: Work; next?: Work }
```

بيمشي على العناصر اللي من نفس الـ `type` بس، بنفس ترتيب `getAllWork(type)` (Experience ← Experience).

### 4. `WorkDetails` في `components/sections/WorkDetails.tsx`

Server Component، بالترتيب ده:

1. **Back Link:** `← All work` لـ `/projects`.
2. **Header:** `Badge` للـ `type`، `h1` = `title` (و `titleAr` لو موجود بـ `lang="ar" dir="rtl"`)، وتحته الـ `role` والـ `client` و `formatPeriod(period)`.
3. **الوصف:** `description` لو موجود، وإلا الـ `summary`.
4. **Highlights:** `<ul>` بـ Bullets من الـ Accent.
5. **Tech Stack:** `Badge`s (لو موجود).
6. **الصور:** Gallery بـ `next/image` و `sizes` مظبوط، وكل صورة بالـ `alt` بتاعها (لو موجودة).
7. **Links:** `NeuButton` لكل Link خارجي (`target="_blank"` و `rel="noopener noreferrer"`)، و Icon صغير يوضح إنه خارجي.
8. **Prev / Next:** `<nav aria-label="More work">` فيه Link للي قبله وللي بعده بالعنوان.

### 5. `app/projects/[slug]/opengraph-image.tsx`

```tsx
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "…"; // أو generateImageMetadata لو محتاجين alt مختلف لكل Slug

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  return new ImageResponse(/* الـ title، والـ type، والـ role، والاسم، بألوان الـ Dark Theme والـ Accent */, size);
}
```

- بيستخدم نفس `generateStaticParams` بتاع الصفحة، فالصور بتتولد وقت الـ Build (نتأكد من `app/api-reference/file-conventions/metadata/opengraph-image.md`).
- Dark Theme بس، ومن غير الصورة الشخصية (الصورة في الـ OG بتاع الموقع في Task 10).
- الألوان: Hex Values من الـ Tokens (`#23262d` و `#e8eaf0` و `#f97316`) لأن `ImageResponse` مبيقراش CSS Variables. نكتبهم في Constant واحد في `lib/og.ts` عشان Task 10 تستخدمه في الـ OG بتاع الموقع.
- الخط: Manrope. نضيف ملف `.ttf` (Weights اللي هنستخدمها بس) في `assets/fonts/`، ونقراه بـ `readFile` في Helper في `lib/og.ts` عشان Task 10 و `app/icon.tsx` يستخدموه كمان. نتأكد إن رخصة الخط (OFL) بتسمح بكده ونحط ملف الـ License جنبه.

### 6. تحديث `docs/portfolio.md`

- section 4: نضيف `WorkDetails` و `lib/og.ts` و `assets/fonts/`.
- section 10: نعلّم على بنود Phase 6.

### 7. التحقق (Definition of Done)

- [x] الـ 13 Slug كلهم بيرجعوا 200، وكل صفحة بتعرض البيانات الصح من `data/`
- [x] `/projects/missing` بترجع 404 وبتعرض `not-found.tsx` (في الـ Dev والـ Production، بفضل `proxy.ts`)
- [x] العناصر اللي مفيهاش `techStack` أو `images` أو `links` بتتعرض من غير Sections فاضية
- [x] الـ Prev / Next شغالين جوه نفس الـ `type` بس، وأول وآخر عنصر في كل `type` مفيهمش Link فاضي
- [x] الـ `<title>` و `og:title` و `og:description` و `og:image` صح لكل صفحة (View Source)
- [x] `/projects/tabby/opengraph-image` بيرجع صورة 1200×630 شكلها سليم
- [x] الـ Links الخارجية بتفتح في Tab جديدة
- [x] الـ Navbar معلّم على Work في صفحات التفاصيل
- [x] `h1` واحد في كل صفحة
- [x] مفيش Client Components جديدة
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/projects/[slug]` بتطلع `○` بالـ 13 Path و `◐` للـ Shell
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (الـ Hydration Warning الوحيد كان من `data-cursor-ref` بتاع أداة الـ Browser، ومبيظهرش في Load نضيف)

## Implementation Notes

- اتعمل على Next.js 16.5.3 (Turbopack) و React 19.3.1. 4 Commits على `task/08-project-details`.
- `app/projects/[slug]/page.tsx`: `generateStaticParams` و `generateMetadata` زي الـ How. الفرق:
  - الـ `og:title` بقى `` `${work.title} — ${profile.name}` `` ومعاه `siteName` و `locale`، عشان الـ Preview على LinkedIn يبين الاسم.
  - الـ `params` بيتقرا جوه `WorkContent` تحت `<Suspense>`، مش في الـ Page. الـ Dev Overlay كان طالع Insight إن قراية الـ URL برا Suspense بتربط الـ Shell بـ URL واحد (`messages/instant-shell-url-data.md`). دلوقتي الـ 13 صفحة بيشتركوا في Shell واحد (`WorkDetailsFrame` فيه الـ Back Link + `WorkDetailsSkeleton`)، وكل Slug لسه Prerendered كامل (`○`).
- `components/sections/WorkDetails.tsx`: `WorkDetails` و `WorkDetailsFrame` و `WorkDetailsSkeleton`، كلهم Server Components. الـ Links الخارجية `<a>` بـ `neuButtonClasses()` (قرار Task 06) بدل `NeuButton`، ومعاها `ExternalIcon` و "(opens in a new tab)" للـ Screen Readers.
- `data/work.ts`: `getAdjacentWork(slug)` زي الـ How.
- `lib/work-type.ts` (جديد): `workTypeLabels`، اتنقل من `ProjectCard` عشان `WorkDetails` و الـ OG Image بيستخدموه كمان.
- `components/ui/SocialIcon.tsx`: `ArrowLeftIcon` و `ArrowRightIcon` و `ExternalIcon`.
- `app/projects/[slug]/opengraph-image.tsx`: الفرق عن الـ How:
  - ليه `generateStaticParams` خاص بيه، لأن الـ Image Route مبياخدش بتاع الصفحة.
  - الخطوط بتتقرا من `readFont` في `lib/og.ts` عليه `"use cache"` و `cacheLife("max")`، لأن الـ `readFile` الـ Async كان بيخلي الـ Route `ƒ` Dynamic. دلوقتي الـ 13 صورة `●`.
  - حجم الـ Title بيصغر من 88 لـ 72 لو العنوان أطول من 20 حرف، عشان "The Brief (previously Creatopy)" مكانش بيكفي.
- `lib/og.ts` (جديد): `ogColors` و `ogSize` و `loadOgFonts()`، جاهزين لـ Task 10.
- `assets/fonts/` (جديد): `Manrope-Bold.ttf` و `Manrope-ExtraBold.ttf` (Static TTF من Google Fonts، لأن `ImageResponse` مبيقراش woff2 أو Variable Fonts) و `OFL.txt`.
- `proxy.ts` (جديد، مش في الـ How): مع Cache Components، `notFound()` في الصفحة كانت بترجع **200 + `noindex`** في الـ Production (`next start`)، لأن الـ Shell بيبدأ الـ Stream قبل الـ Check (`app/api-reference/file-conventions/loading.md` → Status codes). الـ Proxy بيشيك على `/projects/:slug` بـ `getWorkBySlug` ولو مش موجود بيعمل Rewrite لـ `/404`، فبيرجع 404 حقيقي ومعاه `not-found.tsx`. اتأكدنا إن الـ Client Navigation (Card ← Details ← Next) شغالة من غير Full Reload.
- `docs/portfolio.md`: section 4 (الـ Tree + 3 قرارات جديدة) و Phase 6.

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 0

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `/` ○، `/projects` ○، `/projects/[slug]` ◐ Shell + 13 Path ○، `/projects/[slug]/opengraph-image` ● × 13، `ƒ Proxy`)
- `npm run dev`: ✅ (الـ 13 Slug بـ 200، `/projects/missing` بـ 404، الـ OG Image بـ 200، `h1` واحد، `og:title` و `og:image` صح، ومفيش Errors أو Hydration Warnings أو Insights في الـ Terminal)

### Findings
- 🟡 `components/sections/WorkDetails.tsx:69`: الـ `titleAr` عليه `dir="rtl"` مع `text-start`، فبيتحاذى يمين. على الموبايل شكله كويس لأن الـ `h1` مالي العرض، بس على الشاشات العريضة (`max-w-3xl`) العنوان العربي بيبعد عن الـ `h1` القصير. ممكن `text-left` يخليه تحت العنوان الإنجليزي مباشرةً.
- 🟡 `app/projects/[slug]/opengraph-image.tsx:11`: الـ `alt` ثابت (`Work by Yahya ElAraby`) لكل الصور. `generateImageMetadata` أو `alt` فيه الـ `title` هيبقى أوضح للـ Screen Readers في الـ Previews (`app/api-reference/file-conventions/metadata/opengraph-image.md`).
- 🟢 `proxy.ts:9`: الـ Rewrite لـ `/404` معتمد إن مفيش Route بالاسم ده. لو اتعمل Route `/404` في يوم، الـ 404 هيبوظ. ممكن Comment أو Constant.
- 🟢 `proxy.ts:2`: الـ Proxy بيعمل Import لـ `data/work.ts` (البيانات كلها في الـ Proxy Bundle). مقبول لأنها TS خفيفة من غير صور، بس لو `data/` اتضاف لها Static Image Imports في الـ Work، يستاهل نعمل List بالـ Slugs بس.

## Open questions / Notes

- **الـ 404 للـ Slugs المش موجودة في الـ Production:** **Decision:** `proxy.ts` بيرجع 404 حقيقي (اتسأل أثناء التنفيذ).

- **الـ Prev / Next:** **Decision:** نفس الـ `type` بس.
- **خط الـ OG Image:** **Decision:** Manrope، بملف `.ttf` في `assets/fonts/` (Folder جديد يتكتب في section 4).
- **شكل الـ OG Image:** **Decision:** Dark Theme، ومن غير الصورة الشخصية.
- **الـ JSON-LD:** **Decision:** لأ دلوقتي؛ الـ `Person` JSON-LD في الـ Home (Task 10) كفاية.
- **Notes:** `description` Optional (قرار Task 04)، فالصفحة بتعرض الـ `summary` لو مش موجود. مفيش صور مشاريع دلوقتي، فالـ Gallery مش هتظهر في أي صفحة لحد ما الصور تتضاف. معتمدة على Tasks 04 و 05 و 06.
