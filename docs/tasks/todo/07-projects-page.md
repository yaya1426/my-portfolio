# Task 07: Projects Page

> Phase 5 في `docs/portfolio.md`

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
| **Branch** | `task/07-projects-page` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |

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

- [ ] `/projects` بترجع 200 وبتعرض الـ 13 عنصر
- [ ] الـ Filter بيعرض العدد الصح لكل نوع، وبيغير الـ Grid من غير Reload
- [ ] الـ Filter شغال بالـ Keyboard (`Tab` و `Enter`/`Space`)، والـ Active عليه `aria-pressed="true"`
- [ ] كل Card بتودّي على `/projects/[slug]`
- [ ] من غير JS الصفحة بتعرض كل الشغل
- [ ] الـ Grid سليم على Mobile و Tablet و Desktop، وفي الـ Theme الاتنين
- [ ] الـ `<title>` بيطلع `Work — Yahya ElAraby`، والـ Navbar معلّم على Work
- [ ] `WorkGrid` هو الـ Client Component الوحيد الجديد
- [ ] `npm run lint` بيعدي من غير Errors
- [ ] `npm run build` بيعدي من غير Errors، و `/projects` بتطلع `○ (Static)` أو `◐ (Partial Prerender)`
- [ ] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Open questions / Notes

- **طريقة الـ Filter:** **Decision:** Client Component بـ `useState` بس، والـ URL مبيتغيرش، والصفحة بتفضل Static. لو احتجنا Links مفلترة بعدين نروح لـ `?type=` بـ `useSearchParams`.
- **عنوان الصفحة:** **Decision:** "Work" في الـ `h1` والـ `title` والـ Nav Link (اتحدث في Task 05 و section 2 في `docs/portfolio.md`). الـ Route بيفضل `/projects`.
- **ترتيب الـ Tabs:** **Decision:** `All / Experience / Consultations / Projects`.
- **الـ Accessibility بتاع الـ Tabs:** **Decision:** Buttons بـ `aria-pressed`، مش ARIA Tablist.
- **Notes:** معتمدة على `ProjectCard` من Task 06. Links الـ Cards هتطلع 404 لحد Task 08.
