# Task 08: Project Details

> Phase 6 في `docs/portfolio.md`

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
| **Branch** | `task/08-project-details` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |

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

- [ ] الـ 13 Slug كلهم بيرجعوا 200، وكل صفحة بتعرض البيانات الصح من `data/`
- [ ] `/projects/missing` بترجع 404 وبتعرض `not-found.tsx`
- [ ] العناصر اللي مفيهاش `techStack` أو `images` أو `links` بتتعرض من غير Sections فاضية
- [ ] الـ Prev / Next شغالين جوه نفس الـ `type` بس، وأول وآخر عنصر في كل `type` مفيهمش Link فاضي
- [ ] الـ `<title>` و `og:title` و `og:description` و `og:image` صح لكل صفحة (View Source)
- [ ] `/projects/tabby/opengraph-image` بيرجع صورة 1200×630 شكلها سليم
- [ ] الـ Links الخارجية بتفتح في Tab جديدة
- [ ] الـ Navbar معلّم على Work في صفحات التفاصيل
- [ ] `h1` واحد في كل صفحة
- [ ] مفيش Client Components جديدة
- [ ] `npm run lint` بيعدي من غير Errors
- [ ] `npm run build` بيعدي من غير Errors، و `/projects/[slug]` بتطلع `●` (SSG) أو `◐` بالـ 13 Path
- [ ] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console

## Open questions / Notes

- **الـ Prev / Next:** **Decision:** نفس الـ `type` بس.
- **خط الـ OG Image:** **Decision:** Manrope، بملف `.ttf` في `assets/fonts/` (Folder جديد يتكتب في section 4).
- **شكل الـ OG Image:** **Decision:** Dark Theme، ومن غير الصورة الشخصية.
- **الـ JSON-LD:** **Decision:** لأ دلوقتي؛ الـ `Person` JSON-LD في الـ Home (Task 10) كفاية.
- **Notes:** `description` Optional (قرار Task 04)، فالصفحة بتعرض الـ `summary` لو مش موجود. مفيش صور مشاريع دلوقتي، فالـ Gallery مش هتظهر في أي صفحة لحد ما الصور تتضاف. معتمدة على Tasks 04 و 05 و 06.
