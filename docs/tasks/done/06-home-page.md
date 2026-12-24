# Task 06: Home Page

> Phase 4 في `docs/portfolio.md`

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
| **Branch** | `task/06-home-page` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الـ Home اتبنت (Hero + About + Skills + Experience + Featured) بـ CSS Animations و Scroll Reveal |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

`app/page.tsx` لسه صفحة الـ Preview المؤقتة بتاعة الـ Design System (من Task 02). محتاجين نبني الـ Home الحقيقية اللي بتوصّل في ثواني: أنا مين، بعرف إيه، اشتغلت فين، وإزاي يتواصلوا معايا.

المحتوى حسب section 2 و Phase 4 في `docs/portfolio.md`:

- `Hero`: الاسم، الـ Title، الـ Short Intro، الصورة، و CTA للـ Projects والـ Contact.
- Animated Background Shapes.
- `SkillsSection`: الـ Skills متقسمة بالـ Category.
- `ExperienceSection`: Timeline للخبرات.
- `FeaturedProjects`: العناصر اللي عليها `featured`.
- Scroll Reveal Animations مع احترام `prefers-reduced-motion`.

## Why is it a problem?

- الـ Home هي أول حاجة الـ Recruiter أو العميل بيشوفها. لو لسه Preview، الموقع مش قابل للنشر.
- `ProjectCard` محتاجينه هنا في `FeaturedProjects` وفي صفحة `/projects` (Task 07). لو اتعمل مرتين هيبقى فيه شكلين مختلفين لنفس البيانات، فبيتعمل هنا مرة واحدة ويتستخدم هناك.
- القرار المفتوح في section 9 (مكتبة Animation ولا CSS بس) لازم يتحسم هنا، لأن دي أول صفحة فيها Animations حقيقية.
- الـ Scroll Reveal لو اتعمل غلط (مثلاً العناصر `opacity: 0` من الـ CSS ومستنية JS) هيخفي المحتوى عن محركات البحث، وعن أي حد الـ JS عنده بطيء أو مقفول.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/06-home-page
```

### 2. `app/page.tsx`

Server Component بيقرا من `data/` ويبعت Props بس:

```tsx
export const metadata: Metadata = {
  title: { absolute: `${profile.name} — ${profile.title}` },
};

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <AboutSection bio={profile.bio} />
      <SkillsSection skills={skills} />
      <ExperienceSection items={getAllWork("experience")} />
      <FeaturedProjects items={getFeaturedWork()} />
    </>
  );
}
```

- صفحة الـ Preview بتتشال بالكامل. لو محتاجين نرجعلها، هي موجودة في الـ Git History (`51da07a`).
- `h1` واحد بس في الصفحة، وهو الاسم في الـ `Hero`.

### 3. `Hero` في `components/sections/Hero.tsx`

- Server Component. Layout بعمودين على الـ Desktop (النص + الصورة) وعمود واحد على الموبايل (الصورة فوق).
- `h1` = `profile.name`، وتحته `profile.title`، وبعده `profile.shortIntro`، و `profile.location` صغير بـ `text-muted`.
- الصورة: `next/image` بـ Static Import، `alt="Portrait of Yahya ElAraby"`، و `preload` (مش `priority`، لأنه Deprecated من Next 16 حسب `app/api-reference/components/image.md`)، و `sizes` مظبوط، جوه إطار دايري Neumorphic (`shadow-raised`).
- الـ CTAs: `NeuButton variant="accent" href="/projects"` (View my work) و `NeuButton href="/contact"` (Get in touch).
- **Stats Strip** تحت الـ CTAs: `profile.stats` (من Task 04) في `<dl>`، كل Stat في `NeuCard` صغير: الـ `value` كبير بالـ Accent (`dd`) والـ `label` بـ `text-muted` (`dt`). 2 عمود على الموبايل و 4 على الـ Desktop.

### 3.1 `AboutSection` في `components/sections/AboutSection.tsx`

- Server Component، بياخد `bio: string`، و `Section` بعنوان `About` (`h2`) والـ Bio في فقرة واحدة بعرض مقروء (`max-w-prose`).

### 4. Animated Background Shapes في `components/sections/BackgroundShapes.tsx`

- Server Component، Shapes بـ `div` و CSS بس (دواير وأشكال Soft بـ `shadow-raised` أو Gradient خفيف من الـ `--accent`)، `aria-hidden="true"` و `pointer-events-none`.
- الحركة بـ `@keyframes float` في `app/globals.css` (Translate و Rotate بطيئين).
- الـ Media Query الموجودة لـ `prefers-reduced-motion` بتوقفها أوتوماتيك. نتأكد إنها مش بتعمل Layout Shift ولا Horizontal Scroll على الموبايل (`overflow-hidden` على الـ Container).

### 5. `SkillsSection` في `components/sections/SkillsSection.tsx`

- Server Component، بياخد `skills: Skill[]` ويجمعهم بالـ Category.
- كل Category في `NeuCard` بعنوان (`Backend`، `Frontend`، `Tools`، `Architecture`، `Soft skills`)، والـ Skills جواه `Badge`s.
- الترتيب ثابت: Backend، Architecture، Frontend، Tools، Soft skills (الأقوى الأول).

### 6. `ExperienceSection` في `components/sections/ExperienceSection.tsx`

- Server Component، Timeline رأسي بـ `<ol>`: خط بـ `shadow-inset` ونقطة لكل عنصر.
- كل عنصر: الـ `title` (والـ `client` لو موجود)، الـ `role`، `formatPeriod(period)`، والـ `summary`.
- كل عنصر Link لـ `/projects/[slug]` (Task 08).

### 7. `ProjectCard` و `FeaturedProjects`

- `components/sections/ProjectCard.tsx`: Server Component بياخد `work: Work`. بيعرض `Badge` للـ `type`، والـ `title`، والـ `role` و `formatPeriod`، والـ `summary`، وأول 4 من `techStack` كـ Badges (لو موجود)، والصورة الأولى لو موجودة. الـ Card كلها Link لـ `/projects/[slug]` (بـ `next/link`، وفيه Link واحد بس في الـ Card عشان الـ Keyboard).
- `components/sections/FeaturedProjects.tsx`: Grid من `ProjectCard` بكل الـ Featured (6 عناصر: 3 أعمدة × 2 صفوف على `lg`)، وتحته `NeuButton href="/projects"` (See all work).
- مفيش صور مشاريع دلوقتي (قرار Task 04)، فالـ Card لازم تبان كاملة من غير صورة.

### 8. Scroll Reveal في `components/sections/Reveal.tsx`

Client Component صغير بيلف أي Section:

```tsx
"use client";

export function Reveal({ children }: { children: React.ReactNode }) {
  // IntersectionObserver بيحط data-revealed="true" لما العنصر يظهر، وبيعمل unobserve بعدها
}
```

- الإخفاء الأولي بيحصل بس لو الـ JS اشتغل: الـ CSS بيستهدف `[data-reveal="pending"]`، والـ Attribute ده بيتحط في الـ `useEffect`. كده من غير JS المحتوى ظاهر عادي.
- مع `prefers-reduced-motion: reduce` مفيش إخفاء خالص (المحتوى بيظهر على طول).
- الـ `Reveal` بياخد Server Components كـ `children`، فالـ Sections نفسها بتفضل Server (`docs/nextjs-best-practices.md` section 3).

### 9. تحديث `docs/portfolio.md`

- section 9: سؤال مكتبة الـ Animation اتقفل وقت التخطيط (CSS بس)، نتأكد بس إنه مطابق للي اتعمل.
- section 10: نعلّم على بنود Phase 4، ونعلّم على `ProjectCard` في Phase 5 ونكتب إنه اتعمل في Task 06.
- section 4: نضيف `Reveal` و `BackgroundShapes` و `AboutSection` و `FeaturedProjects` لو مش مذكورين.

### 10. التحقق (Definition of Done)

- [x] صفحة الـ Preview اتشالت، و `/` بتعرض الـ Hero (بالـ Stats) والـ About والـ Skills والـ Experience والـ 6 Featured
- [x] كل النصوص جاية من `data/`، ومفيش محتوى مكتوب جوه الـ Components
- [x] `h1` واحد في الصفحة، والـ Sections عليها `h2`
- [x] صورة الـ Hero بتتحمل الأول (Preload) ومفيش Layout Shift
- [x] الـ Background Shapes بتتحرك، وبتقف مع `prefers-reduced-motion: reduce`، ومفيش Horizontal Scroll على 360px
- [x] الـ Scroll Reveal شغال، والمحتوى ظاهر لو الـ JS مقفول (DevTools → Disable JavaScript)
- [x] الـ Experience Timeline مترتب من الأحدث، وكل عنصر بيودّي على صفحته
- [x] `ProjectCard` بيعرض الـ `type` والـ Period والـ Tech Stack صح، ومن غير Tech Stack لو فاضي
- [x] الـ Client Components الجديدة هي `Reveal` بس
- [x] شكل الصفحة سليم في الـ Theme الاتنين، وعلى Mobile و Tablet و Desktop
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/` لسه `○ (Static)` أو `◐ (Partial Prerender)`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Implementation Notes

- **اللي اتعمل:** الـ Home الحقيقية على Next.js 16.5.3 و Tailwind 4.3.3، وصفحة الـ Preview اتشالت. `app/page.tsx` بيقرا من `data/` بس ويبعت Props، والـ Title بـ `title.absolute` = `Yahya ElAraby — Staff Software Engineer & Founder of Yehia Tech`.
- **الـ Hero:** عمودين من `md` (`grid-cols-[1fr_auto]`)، والصورة فوق على الموبايل. الصورة 800×800 بـ Static Import و `preload` و `sizes="(min-width: 768px) 288px, 192px"`. الـ Stats في `<dl>` بـ `flex-col-reverse` عشان الـ `dt` ييجي قبل الـ `dd` في الـ DOM والرقم يبان فوق.
- **الـ Animations:** `--animate-float` (14s) و `--animate-float-slow` (22s، `reverse`) في `@theme`، و `@keyframes float` في `app/globals.css`. الـ Reveal بيستخدم الـ CSS `translate` Property مع Transition 0.6s.
- **الـ Reveal:** مش بيخفي العنصر لو كان ظاهر في الشاشة وقت الـ Mount (عشان ميحصلش Flash للي فوق)، ولا لو `prefers-reduced-motion: reduce`. الـ Attribute بيبقى `pending` ثم `done`، بدل `data-revealed="true"` اللي في الـ How، عشان الـ CSS يستهدف حالة الإخفاء بس.
- **`ProjectCard`:** بياخد `headingLevel` (`h3` افتراضي) عشان صفحة `/projects` في Task 07 تقدر تستخدم `h2`. الـ Card فيها Link واحد على العنوان بـ Stretched `::after` بيغطي الـ Card كلها، والـ Focus Outline على الـ `::after`. الـ `titleAr` بيظهر بـ `lang="ar" dir="rtl"`.
- **التحقق:**
  - الـ Server HTML فيه `h1` واحد و 4 `h2`، و 6 `<article>`، و Preload للصورة، ومفيش ولا `data-reveal`، فالمحتوى كله ظاهر من غير JS.
  - مع Reduced Motion مفيش `data-reveal` خالص، ومدة الـ `float` بتبقى `1e-05s`.
  - الـ Layout اتقاس بالـ JS: على 360px مفيش Horizontal Scroll والـ Stats عمودين. على 768px الـ Stats 4 والـ Skills والـ Featured عمودين. على 1280px الـ Skills والـ Featured 3 أعمدة والصورة 288px على يمين النص.
  - الـ Screenshots في الـ Theme الاتنين سليمة. الـ Terminal نضيف (كله `GET / 200`).
- **ملاحظة عن بيئة التحقق:** الـ Browser Tab اللي اتستخدم في الخلفية مش بيرسم Frames غير وقت الـ Screenshot، فالـ `IntersectionObserver` كان بيشتغل مع كل Screenshot بس. الـ Reveal اتأكد بالـ Attribute (`done`) والـ `opacity: 1` بعد الـ Scroll. الـ Transition نفسه (الحركة) يتشاف يدوي بالـ Scroll في Browser عادي.
- **ملفات اتضافت:** `components/sections/{Hero,BackgroundShapes,AboutSection,SkillsSection,ExperienceSection,ProjectCard,FeaturedProjects,Reveal}.tsx`. اتعدّل: `app/page.tsx`، `app/globals.css`، `docs/portfolio.md` (section 4 و Phase 4 و `ProjectCard` في Phase 5).

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 1

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `○ /`، `○ /_not-found`، الاتنين `Revalidate 30d / Expire 1y` بسبب سنة الـ Footer المتعملها Cache)
- `npm run dev`: ✅ (`/` → 200، `/projects/yassir` → 404 متوقع لحد Task 08، ومفيش Errors ولا Insights في الـ Terminal)

### Findings
- 🔴 `components/sections/Hero.tsx:29` (اتصلح في Round 1): الـ `p-4` على `NeuCard` بتاع الـ Stats مكانش بيشتغل. `cn()` مبيشيلش الـ Classes المتعارضة، و `.p-6` بتاعة `NeuCard` جاية بعد `.p-4` في الـ CSS المتبني، فالـ `p-6` هي اللي بتكسب دايماً. الـ Class اتشالت، والشكل بالـ `p-6` اتشاف سليم في الـ Screenshots على 360px.
- 🟡 `app/globals.css`: لو حد عمل Print للصفحة قبل ما يعمل Scroll، الـ Sections اللي لسه `pending` هتطلع فاضية. ممكن نضيف `@media print { [data-reveal="pending"] { opacity: 1; translate: none; } }`.
- 🟡 `components/ui/NeuCard.tsx`: أي `className` بيغيّر الـ Padding أو الـ Shadow أو الـ Background مش هيشتغل لنفس السبب. لو Task 07 أو 08 احتاجوا Card بـ Padding مختلف، الأحسن نضيف Prop (زي `padding`) بدل `className`.
- 🟢 `components/sections/ProjectCard.tsx`: الـ Stretched Link بيغطي الـ Card كلها، فالـ Text Selection جوه الـ Card مش سهل. ده Trade-off مقبول للـ Pattern ده.
- 🟢 `components/sections/ProjectCard.tsx`: الـ `titleAr` بـ `dir="rtl"` بيتحاذى يمين تحت عنوان إنجليزي متحاذي شمال. ده صح للعربي، بس لو الشكل مش عاجبك ممكن نخليه `text-left` مع الاحتفاظ بالـ `dir`.

## Open questions / Notes

- **مكتبة الـ Animation:** **Decision:** CSS بس (Keyframes + `IntersectionObserver`)، من غير `motion`. اتكتب في section 6 و section 9 في `docs/portfolio.md`.
- **الـ Consultations في الـ Timeline:** **Decision:** الـ `ExperienceSection` بيعرض الـ Experience بس، والـ Consultations في `/projects` وفي الـ Featured.
- **Stats في الـ Hero:** **Decision:** نضيف الـ Stats Strip بالأرقام الأربعة. الـ `stats` Field والأرقام نفسها بيتعملوا في Task 04 (في `who-am-i.md` الأول ثم `data/profile.ts`)، والتاسك دي بتعرضهم بس.
- **الـ Bio:** **Decision:** Section "About" قصير بعد الـ Hero (`AboutSection`).
- **عدد الـ Featured:** **Decision:** الـ 6 كلهم (Grid بـ 3 أعمدة × 2 صفوف).
- **Notes:** Links الـ `/projects/[slug]` هتطلع 404 لحد Task 08، وده متوقع. التاسك دي معتمدة على Task 04 (البيانات) و Task 05 (الـ Layout).
