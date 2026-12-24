# Task 07: Projects Page

> Phase 5 في `docs/portfolio.md`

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
| **Branch** | `task/07-projects-page` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | صفحة `/projects` (Work) بـ `WorkGrid` و Filter بالـ `type` |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

مفيش Route اسمه `/projects` لسه، والـ Navbar والـ Home بيشاوروا عليه. محتاجين صفحة بتعرض كل الشغل (13 عنصر: 6 Experience، و 4 Consultations، و 3 Projects) في Grid واحد، مع Filter بالـ `type`.

`ProjectCard` اتعمل في Task 06، فالتاسك دي بتستخدمه بس.

## Why is it a problem?

- دي الصفحة اللي العميل أو الـ Recruiter بيروحلها بعد الـ Home عشان يشوف الشغل كله. من غيرها الـ CTA الأساسي في الـ Hero (View my work) بيوصّل على 404.
- العميل اللي جاي عشان Consultation محتاج يشوف الـ Consultations بس من غير ما يدوّر وسط الـ Experience، والـ Recruiter العكس. ده الهدف من الـ `type` Field في section 2.
- الـ Filter لو اتعمل بـ `searchParams` في الـ Server Component، الصفحة هتبقى Dynamic وتخسر الـ Static Prerendering (`docs/nextjs-best-practices.md` section 4). لازم نختار طريقة تحافظ على الصفحة Static.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/07-projects-page
```

### 2. `app/projects/page.tsx`

```tsx
export const metadata: Metadata = {
  title: "Work",
  description: "Projects, experience, and consultations by Yahya ElAraby.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const work = getAllWork();
  return (
    <Section>
      <h1>Work</h1>
      <p>…</p>
      <WorkGrid items={work} />
    </Section>
  );
}
```

- الـ Page Server Component، وبتقرا من `data/` بس.
- الـ Intro سطر واحد بيشرح الـ 3 أنواع.

### 3. الـ Filter في `components/sections/WorkGrid.tsx`

Client Component بـ `useState` بس (الـ URL مبيتغيرش):

- `"use client"`، بياخد `items: Work[]` (Serializable: الـ `StaticImageData` Object عادي).
- Tabs: `All (13)`، `Experience (6)`، `Consultations (4)`، `Projects (3)`. العدد بيتحسب من البيانات، مش مكتوب.
- الـ Tabs: Group من الـ Buttons (`role="group"` و `aria-label="Filter by type"`) وكل Button عليه `aria-pressed`. مش `role="tablist"`، فمش محتاجة Arrow Keys.
- الـ Active Tab شكله `shadow-inset` + `text-accent`، والباقي `shadow-raised`.
- تحت الـ Tabs: `<ul>` Grid (عمود واحد على الموبايل، 2 على `md`، 3 على `lg`) وكل `ProjectCard` جوه `<li>`.
- بيعرض عدد النتايج لقارئ الشاشة بـ `aria-live="polite"` (مثلاً "Showing 4 consultations").
- أول Render (على السيرفر) بيبقى `All`، فالـ HTML المبدئي فيه كل الشغل، وده أحسن للـ SEO.

### 4. الترتيب

نفس ترتيب `getAllWork()` من Task 04: اللي شغال دلوقتي الأول، وبعدين الأحدث.

### 5. تحديث `docs/portfolio.md`

- section 4: نضيف `WorkGrid`.
- section 10: نعلّم على بنود Phase 5.

### 6. التحقق (Definition of Done)

- [x] `/projects` بترجع 200 وبتعرض الـ 13 عنصر
- [x] الـ Filter بيعرض العدد الصح لكل نوع، وبيغير الـ Grid من غير Reload
- [x] الـ Filter شغال بالـ Keyboard (`Tab` و `Enter`/`Space`)، والـ Active عليه `aria-pressed="true"`
- [x] كل Card بتودّي على `/projects/[slug]`
- [x] من غير JS الصفحة بتعرض كل الشغل
- [x] الـ Grid سليم على Mobile و Tablet و Desktop، وفي الـ Theme الاتنين
- [x] الـ `<title>` بيطلع `Work — Yahya ElAraby`، والـ Navbar معلّم على Work
- [x] `WorkGrid` هو الـ Client Component الوحيد الجديد
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/projects` بتطلع `○ (Static)` أو `◐ (Partial Prerender)`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Implementation Notes

- **اللي اتعمل:** صفحة `/projects` على Next.js 16.5.3، بعنوان "Work" (`h1`)، و Intro سطر واحد، و `WorkGrid` بيعرض الـ 13 عنصر بترتيب `getAllWork()`. الـ Metadata: `title: "Work"` (بيطلع `Work — Yahya ElAraby` من الـ Template)، و `description` مبني من `profile.name`، و `alternates.canonical: "/projects"`.
- **`WorkGrid`:** Client Component بـ `useState`. 4 Buttons جوه `role="group"` و `aria-label="Filter by type"`، وكل واحد عليه `aria-pressed`. العدد بيتحسب من الـ `items`. الـ Active بـ `shadow-inset` + `text-accent`. فيه `<p aria-live="polite" className="sr-only">` بيقول مثلاً "Consultations: showing 4 of 13". الـ Grid: عمود على الموبايل، 2 على `md`، 3 على `lg`. الـ Cards بـ `ProjectCard headingLevel="h2"` عشان تبقى تحت الـ `h1` مباشرة. (بعد الـ Code Review: الـ Page بترندر الـ Cards على السيرفر وبتبعت `{ slug, type, card }` لـ `WorkGrid`، فـ `ProjectCard` بيفضل Server Component.)
- **انحرافات عن الـ How:**
  - الـ Tabs مش مبنية على `NeuButton`، لأن `NeuButton` فيه `shadow-raised` ثابت و `cn()` مبيشيلش الـ Classes المتعارضة، فالـ `shadow-inset` بتاع الـ Active مكانش هيشتغل. الـ Classes مكتوبة في `WorkGrid` بنفس أسلوب `NavLink`.
  - رسالة قارئ الشاشة بقت "<Filter>: showing N of 13" بدل "Showing 4 consultations"، عشان متحتاجش Singular/Plural لكل نوع.
  - الـ Labels بتتكتب كـ String واحد (`` `${label} (${count})` ``)، لأن الـ Text Nodes المنفصلة كانت بتطلع الـ Accessible Name "All ( 13 )".
- **التحقق:**
  - الـ Server HTML: `title` = `Work — Yahya ElAraby`، و `h1` واحد، و 13 `<article>`، و 13 Link مختلف لـ `/projects/<slug>`، و `All` عليه `aria-pressed="true"`، و Link الـ Work عليه `aria-current="page"`. يعني من غير JS كل الشغل ظاهر.
  - في الـ Browser: Consultations بيعرض 4 Cards كلها Consultation، والـ URL مبيتغيرش ومفيش Reload.
  - الـ Grid اتقاس: عمود على 380px، و 2 على 768px، و 3 على 1280px، ومفيش Horizontal Scroll.
  - الـ Screenshots في الـ Theme الاتنين سليمة. الـ Dev Overlay مفيهوش Issues، والـ Terminal كله 200.
  - **الـ Keyboard:** الـ Filters عناصر `<button type="button">` Native وبتاخد Focus (`tabIndex` 0)، فـ `Enter` و `Space` بيشتغلوا من الـ Browser نفسه. الـ Browser Tool بيبعت Key Events Untrusted، فالضغط الفعلي اتجرب بالـ `click()` بس.
- **ملفات اتضافت:** `app/projects/page.tsx`، `components/sections/WorkGrid.tsx`. اتعدّل: `docs/portfolio.md` (section 4 و Phase 5).

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 1

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `○ /`، `○ /_not-found`، `○ /projects`، كلهم `Revalidate 30d / Expire 1y`)
- `npm run dev`: ✅ (`/projects` → 200، ومفيش Errors في الـ Terminal. الـ Hydration Warning الوحيد في الـ Overlay كل سطوره `data-cursor-ref` اللي الـ Browser Tool بيحطها، مش من الكود)

### Findings
- 🔴 `components/sections/WorkGrid.tsx` (اتصلح في Round 1): `WorkGrid` كان بيستقبل `Work[]` كاملة ويعمل Import لـ `ProjectCard` جوه الـ Client Module. ده كان بيبعت `highlights` و `description` و `links` لكل الـ 13 عنصر في الـ RSC Payload من غير ما تتعرض، وبيحوّل `ProjectCard` و `next/image` و `Badge` و `NeuCard` لـ Client Code. ده ضد section 3 في `docs/nextjs-best-practices.md` ("نبعت اللي الـ Component محتاجه بس"، و "عشان نحط Server Component جوه Client Component، نبعته كـ Prop"). **الحل:** الـ Page بترندر `ProjectCard` على السيرفر وبتبعت `{ slug, type, card }` لـ `WorkGrid`، والـ Client بيفلتر بالـ `type` بس. الـ Payload مضغوط بقى 5.5KB بدل 5.8KB، ومفيش `highlights` فيه خالص.
- 🟢 `app/projects/page.tsx`: الـ Intro مكتوب في الـ Page (UI Copy زي عناوين الـ Sections)، مش من `who-am-i.md`. ده مقبول، بس لو حبيت تغيّر الصياغة هي هنا.
- 🟢 Canonical بيطلع `http://localhost:3000/projects` في الـ Dev، لأن `metadataBase` جاي من `siteConfig.url`. في الـ Production هيبقى الدومين الحقيقي.

## Open questions / Notes

- **طريقة الـ Filter:** **Decision:** Client Component بـ `useState` بس، والـ URL مبيتغيرش، والصفحة بتفضل Static. لو احتجنا Links مفلترة بعدين نروح لـ `?type=` بـ `useSearchParams`.
- **عنوان الصفحة:** **Decision:** "Work" في الـ `h1` والـ `title` والـ Nav Link (اتحدث في Task 05 و section 2 في `docs/portfolio.md`). الـ Route بيفضل `/projects`.
- **ترتيب الـ Tabs:** **Decision:** `All / Experience / Consultations / Projects`.
- **الـ Accessibility بتاع الـ Tabs:** **Decision:** Buttons بـ `aria-pressed`، مش ARIA Tablist.
- **Notes:** معتمدة على `ProjectCard` من Task 06. Links الـ Cards هتطلع 404 لحد Task 08.
