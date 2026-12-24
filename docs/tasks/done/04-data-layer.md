# Task 04: Data Layer

> Phase 2 في `docs/portfolio.md`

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
| **Branch** | `task/04-data-layer` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الـ Types والبيانات والـ Helpers جاهزة، والـ Lint والـ Build عدّوا |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

كل المحتوى بتاعي موجود في `docs/who-am-i.md`، بس مفيش ولا ملف في `data/` غير الصورة الشخصية `data/images/yahya.jpeg`. يعني مفيش Types، ولا Profile، ولا Skills، ولا Work، ولا Contact، ولا Helpers تقرا منهم.

وكمان فيه فروقات بين `docs/who-am-i.md` والـ Data Models في section 5 من `docs/portfolio.md`، واتسجلت في Task 03 (الخطوة 6):

- **Skill Categories:** الملف فيه `Architecture`، والـ Type فيه `frontend | backend | tools | soft` بس.
- **`Work.description`:** إجباري في الـ Type، ومش موجود في الملف (فيه `Summary` و `Highlights` بس).
- **`Work.links`:** الـ Type شكله `{ live, repo, caseStudy }`، والملف فيه URLs عادية (موقع، YouTube Playlist، YouTube Video).
- **`Work.techStack`:** إجباري في الـ Type، ومش موجود في Yehia Tech (Experience) ولا Kalam Fel Barmaga ولا Breadfast.
- **`Work.company`:** Andela شغالة مع Client (Truepill)، والـ Type مفيهوش مكان للـ Client.
- **`Work.period`:** فيه قيم مش تواريخ صافية زي `Jul 2026 (launch)` و `TODO`.
- **TODOs مفتوحة:** الإيميل، والتليفون، وصور المشاريع، وتاريخ بداية البودكاست.

## Why is it a problem?

- كل الصفحات اللي جاية (Home، Projects، Project Details، Contact) بتقرا من `data/`. من غيرها مفيش حاجة نعرضها، والـ Components هتتكتب بـ Placeholder Text وبعدين نرجع نعدلها.
- القاعدة في `docs/portfolio.md` إن الـ Components بتاخد البيانات Props، والـ Pages بس هي اللي بتقرا من `data/`. لازم الـ Types والـ Helpers تبقى جاهزة الأول عشان العقد ده يبقى واضح.
- لو الفروقات متحلتش دلوقتي، كل Task بعد كده هتلاقي نفسها بتحل نفس المشكلة بطريقة مختلفة (مثلاً `description` فاضي في صفحة التفاصيل، أو Link مش عارفين نعرضه إزاي).

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/04-data-layer
```

### 2. حل الفروقات وتحديث الـ Data Models

الـ Open Questions اتجاوبت، و section 5 في `docs/portfolio.md` اتحدث بالشكل النهائي ده وقت التخطيط. وقت التنفيذ نتأكد إن `data/types.ts` مطابق له:

```ts
// data/types.ts
import type { StaticImageData } from "next/image";

export type Stat = {
  value: string;          // "12+"، "390K+"
  label: string;          // "years of experience"
};

export type Profile = {
  name: string;
  title: string;
  shortIntro: string;
  bio: string;
  avatar: StaticImageData;
  location?: string;
  stats: Stat[];          // الـ Stats Strip في الـ Hero (Task 06)
};

export type SkillCategory = "backend" | "frontend" | "tools" | "architecture" | "soft";

export type Skill = {
  name: string;
  category: SkillCategory;
};

export type WorkType = "project" | "experience" | "consultation";

// "YYYY-MM"
export type YearMonth = `${number}-${number}`;

export type WorkLink = {
  label: string;
  url: string;
};

export type Work = {
  slug: string;
  type: WorkType;
  title: string;          // اسم الشركة أو المشروع
  titleAr?: string;       // الاسم العربي (كلام في البرمجة، موعد)
  client?: string;        // زي Truepill في Andela
  role?: string;
  period: { from?: YearMonth; to?: YearMonth; note?: string }; // to فاضي = Present، و from فاضي = من غير تاريخ
  summary: string;
  description?: string;   // لو مش موجود، صفحة التفاصيل بتعرض الـ summary
  highlights: string[];
  techStack?: string[];
  images?: { src: StaticImageData; alt: string }[];
  links?: WorkLink[];
  featured?: boolean;
};

export type Social = {
  label: string;
  url: string;
  icon: "linkedin" | "youtube" | "github" | "website";
};

export type Contact = {
  email?: string;         // مفيش إيميل عام دلوقتي
  phone?: string;         // مفيش تليفون
  socials: Social[];
};
```

- `level` في `Skill` اتشال لأن `docs/who-am-i.md` مفيهوش Levels، وممنوع نخترعها.
- `stats` في `Profile` اتضاف لقرار الـ Stats Strip في Task 06. الأرقام الأربعة (`12+ years`، `390K+ subscribers`، `80+ podcast episodes`، `8 product teams`) موجودة في الـ Short Intro والـ Bio والـ Highlights، فبنكتبها في `docs/who-am-i.md` section 1 كـ **Stats** الأول وبعدين في `data/profile.ts`.
- `titleAr` اتضاف لـ Kalam Fel Barmaga (`كلام في البرمجة`) و Mawid (`موعد`) بس.
- `email` و `phone` فاضيين في `data/contact.ts`. الـ Components لازم تشتغل من غيرهم.
- `company` اتشال، و `title` هو اسم الشركة في الـ Experience والـ Consultation، واسم المشروع في الـ Projects.
- `icon` في `Social` بقى Union بدل `string`، عشان الـ Footer والـ Contact يعرفوا يختاروا الـ SVG من غير Strings عشوائية.

### 3. ملفات البيانات

كل ملف بيعمل `export const` بـ Type صريح، والمحتوى منقول من `docs/who-am-i.md` حرفياً:

| الملف | المحتوى | من section في `who-am-i.md` |
| --- | --- | --- |
| `data/profile.ts` | `profile: Profile`، والـ `avatar` Static Import من `./images/yahya.jpeg` | 1 |
| `data/skills.ts` | `skills: Skill[]` | 2 |
| `data/experience.ts` | `experience: Work[]` (`type: "experience"`) | 3 |
| `data/consultations.ts` | `consultations: Work[]` (`type: "consultation"`) | 4 |
| `data/projects.ts` | `projects: Work[]` (`type: "project"`) | 5 |
| `data/contact.ts` | `contact: Contact` | 6 |

الـ Slugs المقترحة (Kebab-case من الاسم، ولازم تبقى Unique):

| النوع | الـ Slugs |
| --- | --- |
| Experience | `yehia-tech`, `tabby`, `yassir`, `andela`, `itps-corporate`, `alreq-almanshour` |
| Consultation | `breadfast`, `kemet-trading`, `barakah`, `the-brief` |
| Project | `yehia-tech-platform`, `kalam-fel-barmaga`, `mawid` |

### 4. الـ Helpers في `data/work.ts`

```ts
import { consultations } from "./consultations";
import { experience } from "./experience";
import { projects } from "./projects";
import type { Work, WorkType } from "./types";

const byNewest = (a: Work, b: Work) =>
  (b.period.to ?? "9999-12").localeCompare(a.period.to ?? "9999-12") ||
  (b.period.from ?? "").localeCompare(a.period.from ?? "");

const allWork = [...experience, ...consultations, ...projects].sort(byNewest);

export function getAllWork(type?: WorkType): Work[] {
  return type ? allWork.filter((w) => w.type === type) : allWork;
}

export function getWorkBySlug(slug: string): Work | undefined {
  return allWork.find((w) => w.slug === slug);
}

export function getFeaturedWork(): Work[] {
  return allWork.filter((w) => w.featured);
}
```

- الترتيب: اللي لسه شغال (`to` فاضي) الأول، وبعدين الأحدث.
- الـ Helpers Pure و Sync، فبتدخل الـ Static Shell من غير `"use cache"` (`app/getting-started/caching.md`).
- نضيف Check بسيط وقت الـ Build إن الـ Slugs Unique (مثلاً `throw` في `data/work.ts` لو فيه تكرار)، عشان `generateStaticParams` في Task 08 ميطلعش صفحتين بنفس الـ URL.

### 5. Helper لعرض الـ Period في `lib/format-period.ts`

```ts
// "2025-08" → "Aug 2025"، و to فاضي → "Present"
export function formatPeriod(period: Work["period"]): string
```

- بيستخدم `Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" })` عشان الناتج يبقى ثابت بين السيرفر والـ Browser.
- لو فيه `note` (زي `launch`)، بيتعرض جنب التاريخ: `Jul 2026 (launch) – Present`.
- لو `from` و `to` نفس الشهر (زي Mawid)، يتعرض شهر واحد بس.
- لو مفيش `from` (زي Kalam Fel Barmaga)، بترجع `""`.

### 6. الصور

- الصورة الشخصية موجودة: `data/images/yahya.jpeg`.
- مفيش صور مشاريع دلوقتي (قرار)، فـ `images` بيفضل فاضي في كل العناصر، والـ Cards والـ Details بيشتغلوا من غيره. الصور تتضاف بعدين من غير ما نلمس الكود.

### 7. تحديث `docs/who-am-i.md` و `docs/portfolio.md`

- `docs/who-am-i.md` (بيتعدل الأول، وبعدين `data/`):
  - section 1: نضيف **Stats** بالأرقام الأربعة.
  - section 2: نشيل الملحوظة بتاعة `Architecture` (اتقرر إنها Category خامسة).
  - section 5: الـ Period بتاع Kalam Fel Barmaga يبقى `None (no date shown)`.
  - section 6: **Email:** None (no public email)، و **Phone:** None.
  - section 7: صور المشاريع: None for now.
- `docs/portfolio.md`:
  - section 4: نضيف `data/consultations.ts` و `data/work.ts` و `lib/format-period.ts` للـ Folder Structure.
  - section 5: اتحدث وقت التخطيط، نتأكد بس إنه مطابق لـ `data/types.ts`.
  - section 10: نعلّم على بنود Phase 2.

### 8. التحقق (Definition of Done)

- [x] كل الفروقات اللي في Task 03 (الخطوة 6) اتحلت، و section 5 في `docs/portfolio.md` مطابق لـ `data/types.ts`
- [x] الملفات `types.ts` و `profile.ts` و `skills.ts` و `experience.ts` و `consultations.ts` و `projects.ts` و `contact.ts` و `work.ts` موجودة في `data/`
- [x] كل معلومة في `data/` موجودة في `docs/who-am-i.md` (مقارنة سطر بسطر)، ومفيش تاريخ أو رقم أو Link متخترع
- [x] مفيش TODO لسه مفتوح في `docs/who-am-i.md`، أو كل TODO متبقي عليه قرار مكتوب (مثلاً "مفيش تليفون")
- [x] `getAllWork()` بترجع 13 عنصر مترتبين من الأحدث، و `getAllWork("consultation")` بترجع 4
- [x] `getWorkBySlug("tabby")` بترجع Tabby، و `getWorkBySlug("missing")` بترجع `undefined`
- [x] `getFeaturedWork()` بترجع بس العناصر اللي عليها `Featured: yes` في `docs/who-am-i.md` (6 عناصر)
- [x] `profile.stats` فيه الأرقام الأربعة، وكلهم مكتوبين في `docs/who-am-i.md`
- [x] `formatPeriod` بيطلع `Aug 2025 – Oct 2026` و `Sep 2022 – Present` صح
- [x] مفيش `any` في `data/`، و `tsc` مش بيطلع Errors (جزء من `npm run build`)
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console

## Implementation Notes

**اللي اتعمل (Next.js 16.5.3، TypeScript strict):**

- `data/types.ts` مطابق لـ section 5 في `docs/portfolio.md`، والفرق الوحيد عن الخطة الأصلية إن `period.from` بقى Optional (الـ Decision بتاع Kalam Fel Barmaga).
- ملفات البيانات اتنقلت من `docs/who-am-i.md` حرفياً: 6 Experience، 4 Consultations، 3 Projects، 21 Skill في 5 Categories، و 4 Socials. `email` و `phone` مش موجودين في `data/contact.ts`.
- `data/skills.ts` بيستخدم Helper صغير `group(category, names)` عشان الـ Category متتكررش على كل Skill.
- `data/work.ts`: الـ Helpers التلاتة + Check وقت الـ Import بيعمل `throw` لو فيه Slug متكرر (اتجرب بـ Slug متكرر في نسخة Compiled في `/tmp` وطلع الـ Error).
- `lib/format-period.ts`: `Intl.DateTimeFormat` بـ `timeZone: "UTC"` ومعمول مرة واحدة على مستوى الـ Module. بيرجع `""` لو مفيش `from`، وشهر واحد لو `from === to`، والـ `note` جنب تاريخ البداية.
- الـ Helpers اتجربت بـ `tsc` لـ CommonJS في `/tmp` و Node:
  - `getAllWork()` = 13 بالترتيب: `yehia-tech-platform`، `yehia-tech`، `kalam-fel-barmaga`، `mawid`، `tabby`، `breadfast`، `kemet-trading`، `yassir`، `barakah`، `the-brief`، `andela`، `itps-corporate`، `alreq-almanshour`.
  - `getAllWork("consultation")` = 4، و `getFeaturedWork()` = 6.
  - `formatPeriod`: `Jul 2026 (launch) – Present`، `Sep 2022 – Present`، `Oct 2026`، `Aug 2025 – Oct 2026`، و `""` لـ Kalam.
- `npm run lint` و `npm run build` عدّوا، و `/` بيرجع 200 في `npm run dev` من غير Errors أو Prerender Insights.

**الفروقات عن الـ How:**

- `period.from` Optional، و `byNewest` بيستخدم `from ?? ""`، فـ Kalam (من غير تاريخ ولسه شغال) بيجي آخر واحد بين الـ Present.
- عنوان The Brief اتكتب زي الملف بالظبط: `The Brief (previously Creatopy)`. لو عايزين `Creatopy` كـ Subtitle بعدين، ده محتاج Field جديد.
- الـ Link Labels: `Website` (yehia.tech)، `Playlist` (Kalam)، `Watch on YouTube` (Mawid)، زي أمثلة الـ Decision.
- لسه مفيش صفحة بتعمل Import لـ `data/`، فالـ Dev Server مجربش الـ Data بشكل مباشر. التحقق من الـ Types حصل في الـ `tsc` بتاع الـ Build (بيشمل كل ملفات `.ts`).

**الملفات اللي اتضافت:**

- `data/types.ts`، `data/profile.ts`، `data/skills.ts`، `data/experience.ts`، `data/consultations.ts`، `data/projects.ts`، `data/contact.ts`، `data/work.ts`
- `lib/format-period.ts`
- اتعدلوا: `docs/who-am-i.md` (Stats، وقفل كل الـ TODOs)، و `docs/portfolio.md` (sections 4 و 5 و 10)

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 0

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `○ /`، `○ /_not-found`)
- `npm run dev`: ✅ (`/` → 200، `/missing` → 404، مفيش Errors ولا Prerender Insights)

### Findings
- 🟡 `data/work.ts:18`: `getAllWork()` من غير `type` بترجع نفس الـ Array الداخلي، فلو أي Page عملت `.sort()` أو `.reverse()` عليه هيتغير الترتيب لكل الصفحات. الأحسن نرجّع `readonly Work[]` أو نسخة (`[...allWork]`).
- 🟡 `data/work.ts:12`: الـ Duplicate Slug Check بيشتغل وقت الـ Import بس، ومفيش Page بتعمل Import لـ `data/work.ts` لحد Task 06. يعني الـ Build مش هيفشل على Slug متكرر غير لما الصفحات تستخدمه. ده متوقع، بس لازم ناخد بالنا منه.
- 🟢 `data/consultations.ts:46`: العنوان `The Brief (previously Creatopy)` طويل على الـ Card. لو احتجنا، نضيف Field زي `formerName` في Task 07 بدل ما نقص النص.
- 🟢 `lib/format-period.ts:15`: لو فيه `to` من غير `from` بترجع `""` من غير ما تعرض الـ `to`. مفيش حالة كده في الـ Data دلوقتي، والسلوك ده مطابق للـ Decision.

مطابقة الـ Data لـ `docs/who-am-i.md` سطر بسطر: كل التواريخ والأرقام والـ Links والـ Tech Stacks مطابقة، والـ Featured 6 عناصر. الـ Structure سليم: `lib/` بيعمل `import type` بس من `data/types`، ومفيش Component بيقرا من `data/`. الصورة الشخصية Static Import من `data/images/` (best-practices §7)، و `new Date(Date.UTC(...))` في `formatPeriod` مش Current Time فمش محتاج `"use cache"` (§4).

## Open questions / Notes

- **Skill Category `Architecture`:** **Decision:** نضيف `"architecture"` كـ Category خامسة.
- **`Skill.level`:** **Decision:** يتشال من الـ Type.
- **`Work.description`:** **Decision:** Optional، وصفحة التفاصيل بتعرض الـ `summary` والـ `highlights` لحد ما الأوصاف تتكتب في `who-am-i.md`.
- **`Work.links`:** **Decision:** `{ label, url }[]` (مثلاً `Website`، `Watch on YouTube`، `Playlist`).
- **`Work.techStack`:** **Decision:** Optional، والـ Section بتاعه ميظهرش لو فاضي.
- **Andela و Truepill:** **Decision:** `title: "Andela"` و `client: "Truepill"` في Field منفصل.
- **`Work.company`:** **Decision:** يتشال، و `title` هو اسم الشركة أو المشروع.
- **الـ Period بتاع Yehia Tech Platform:** **Decision:** `from: "2026-07"` و `note: "launch"` ومن غير `to` (Present).
- **تاريخ بداية Kalam Fel Barmaga:** **Decision:** `period.from` بقى Optional، و Kalam Fel Barmaga من غير تاريخ خالص (لا `from` ولا `to`). `formatPeriod` بترجع `""` لو مفيش `from`، والـ UI ميعرضش الـ Period لو فاضي. في الترتيب بيتحسب "لسه شغال" ويجي آخر واحد بين الـ Present.
- **الإيميل:** **Decision:** مفيش إيميل عام على الموقع. `email` Optional وفاضي، والتواصل بيبقى بالـ Contact Form والـ Socials بس.
- **التليفون:** **Decision:** مفيش تليفون. `phone` Optional وفاضي.
- **صور المشاريع:** **Decision:** مفيش صور دلوقتي. الـ Cards Text + Badges، والصور تتضاف بعدين.
- **الأسماء العربي:** **Decision:** نضيف `titleAr?: string`، ويتعرض كـ Subtitle بـ `lang="ar" dir="rtl"`.
- **الـ Slugs:** **Decision:** زي الجدول في الخطوة 3 (`andela` مش `andela-truepill`).
- **الـ Stats (من Task 06):** **Decision:** `stats: Stat[]` اتضاف لـ `Profile`، والأرقام تتكتب في `who-am-i.md` الأول.
- **Notes:** صفحة الـ Preview في `app/page.tsx` بتفضل زي ما هي لحد Task 06. التاسك دي مفيهاش أي UI.
