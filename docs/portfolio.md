# Portfolio — قرارات المشروع

## 1. الهدف

ويب سايت شخصي بيعرّف أنا مين وباعمل إيه. هستخدمه مع:

- الـ Recruiters
- عملاء الـ Freelance
- العملاء اللي بقدم لهم Consultation

الموقع لازم يوصّل في ثواني: أنا مين، بعرف إيه، اشتغلت على إيه، وإزاي يتواصلوا معايا.

---

## 2. الصفحات (Routes)

| الصفحة | الـ Route | المحتوى |
| --- | --- | --- |
| Home | `/` | Intro قصير + Skills + Experience + Animations وألوان وأشكال |
| Work | `/projects` | كل المشاريع والخبرات (Projects / Experience / Consultation) |
| Work Details | `/projects/[slug]` | صفحة واحدة لكل مشروع أو Experience أو Consultation بالتفصيل |
| Contact | `/contact` | فورم Contact + Social Links |

**قرارات:**

- كل المشاريع والخبرات والـ Consultations هتتعرض في نفس الـ Data Model، وبيفرّق بينهم حقل `type` (`project` | `experience` | `consultation`). كده صفحة `/projects` تقدر تعمل Filter عليهم، وصفحة التفاصيل تبقى Template واحد.
- الصفحة اسمها **Work** في الـ Nav والـ `h1` والـ `title`، والـ Route بيفضل `/projects` (Task 07).
- مفيش إيميل عام ولا رقم تليفون على الموقع. التواصل بيبقى بالـ Contact Form والـ Socials بس (Task 04).

---

## 3. الـ Tech Stack

- **Framework:** Next.js، آخر إصدار، والمشروع هيتعمل بالـ Installer الرسمي `create-next-app@latest`.
- **Router:** الـ App Router.
- **Language:** TypeScript.
- **Styling:** Tailwind CSS (الـ Default بتاع الـ Installer) + CSS Variables للـ Design Tokens بتاعة الـ Neumorphism والـ Themes.
- **Linting:** ESLint (من الـ Installer).
- **Package Manager:** npm.

### المبدأ الأساسي: نستخدم الـ Built-in بتاع Next الأول

| الاحتياج | الحل الـ Built-in |
| --- | --- |
| Routing و Layouts | App Router (`layout.tsx`, `page.tsx`, `not-found.tsx`, `loading.tsx`) |
| Dynamic Pages | `[slug]` + `generateStaticParams` (الصفحات تتبني Static وقت الـ Build) |
| SEO | Metadata API (`metadata`, `generateMetadata`)، `sitemap.ts`، `robots.ts` |
| Social Share Images | `opengraph-image.tsx` |
| الصور | `next/image` |
| الخطوط | `next/font` |
| Links | `next/link` |
| Contact Form | Server Actions |
| Rendering | Server Components افتراضياً، و Client Components بس للحاجات التفاعلية |

**قرار:** مفيش مكتبات خارجية إلا لو الـ Built-in مش كفاية، وأي مكتبة هتتضاف لازم تتكتب هنا هي والسبب.

---

## 4. الـ Folder Structure

```
my-portifolio/
├── app/                      # الصفحات (App Router)
│   ├── layout.tsx            # Root Layout: Fonts + Theme + Navbar + Footer
│   ├── page.tsx              # Home
│   ├── globals.css           # Design Tokens + Themes
│   ├── fonts.ts              # الخطوط (next/font): Manrope + JetBrains Mono
│   ├── projects/
│   │   ├── page.tsx          # كل المشاريع
│   │   └── [slug]/
│   │       ├── page.tsx      # تفاصيل مشروع / Experience
│   │       └── opengraph-image.tsx  # OG Image لكل Slug
│   ├── contact/
│   │   ├── page.tsx
│   │   └── actions.ts        # Server Action بتاع الفورم
│   ├── not-found.tsx
│   ├── opengraph-image.tsx   # OG Image الموقع (/ و /projects و /contact)
│   ├── icon.tsx              # الـ Favicon: YE في دايرة
│   ├── apple-icon.tsx        # Apple Touch Icon: YE في مربع
│   ├── sitemap.ts
│   └── robots.ts
├── components/               # كل الـ Components (Server و Client)
│   ├── ui/                   # Primitives: NeuCard, NeuButton, NeuInput, Badge, SocialIcon (+ Menu/Close)...
│   ├── layout/               # Navbar, NavLink, MobileMenu, Footer, ThemeToggle, theme-script.ts
│   └── sections/             # Hero, BackgroundShapes, AboutSection, SkillsSection, ExperienceSection, ProjectCard, FeaturedProjects, WorkGrid, WorkDetails, ContactForm, Reveal
├── lib/                      # Helpers عامة مش Components
│   ├── cn.ts                 # دمج الـ className
│   ├── contact-form.ts       # الـ Reasons والـ Limits والـ ContactState (مشتركين بين الـ Action والفورم)
│   ├── email.ts              # sendEmail() بـ Resend (server-only)
│   ├── format-period.ts      # عرض الـ Period ("Aug 2025 – Present")
│   ├── icon.tsx              # renderMonogram(): الـ YE بتاع app/icon و app/apple-icon
│   ├── og.ts                 # ألوان ومقاس وخطوط والصورة الشخصية للـ OG Images
│   ├── site.ts               # siteConfig: الاسم، الـ URL، الـ Nav
│   └── work-type.ts          # أسماء الـ WorkType للعرض
├── assets/fonts/             # Manrope TTF + OFL.txt (للـ ImageResponse بس)
├── proxy.ts                  # 404 حقيقي للـ Slugs المش موجودة
├── .env.example              # أسماء الـ Env Variables من غير قيم (القيم في .env.local و Vercel)
├── data/                     # مصدر كل البيانات (Single Source of Truth)
│   ├── profile.ts            # الاسم، الـ Title، الـ Bio، الصورة، الـ Stats
│   ├── skills.ts
│   ├── experience.ts
│   ├── consultations.ts
│   ├── projects.ts
│   ├── work.ts               # getAllWork / getWorkBySlug / getAdjacentWork / getFeaturedWork
│   ├── contact.ts            # الـ Social Links (مفيش إيميل ولا تليفون)
│   ├── types.ts              # الـ TypeScript Types لكل البيانات
│   └── images/               # صور المشاريع والصورة الشخصية
├── public/                   # أي Static Files (الـ Icons بتتعمل من app/)
├── docs/
│   ├── portfolio.md          # الملف ده
│   ├── who-am-i.md           # بياناتي الشخصية: مصدر محتوى data/
│   ├── nextjs-best-practices.md  # مرجع الـ Code Review
│   └── tasks/{todo,done}/    # ملفات الـ Tasks
└── .cursor/skills/           # Skills الـ Task Workflow
```

**قرارات:**

- مفيش `src/`، والـ Folders تبقى في الـ Root على طول.
- Import Alias: `@/*`.
- أي Component ميبقاش Client (`"use client"`) إلا لو محتاج State أو Events أو Browser APIs.
- الـ Components مبتعرفش البيانات بتيجي منين، بتاخدها Props. الـ Pages بس هي اللي بتقرا من `data/`.
- تعديل المحتوى يحصل في `data/` بس، من غير ما نلمس الـ Components.
- `docs/who-am-i.md` هو المصدر الوحيد للبيانات الشخصية. ملفات `data/` بتتبني منه، وأي تعديل في المحتوى يحصل فيه الأول وبعدين في `data/`.
- ممنوع نخترع أي تاريخ أو رقم أو شركة أو Link مش مكتوب في `docs/who-am-i.md`، وأي حاجة مكتوب عليها TODO نسأل عليها.
- الـ Helpers العامة (زي `cn` لدمج الـ `className`) في `lib/`.
- الإعدادات العامة للموقع (الاسم، الـ URL، الـ Nav) في `lib/site.ts`، و `app/layout.tsx` هو اللي بيبعتها لـ `Navbar` و `Footer` كـ Props.
- الـ Links الخارجية اللي شكلها Button بتستخدم `<a>` مع `neuButtonClasses()` من `NeuButton.tsx`، بدل `NeuButton href` (اللي بيستخدم `next/link`).
- الـ Client Component اللي بيفلتر أو بيرتب Cards (زي `WorkGrid`) مبياخدش البيانات الكاملة. الـ Page بترندر الـ Cards على السيرفر وبتبعتها كـ `ReactNode` مع الحقول اللي الفلتر محتاجها بس (`{ slug, type, card }`).
- الـ Dynamic Pages بتقرا `params` جوه `<Suspense>` (مش في الـ Page نفسها)، عشان كل الـ Slugs يشتركوا في Shell واحد بيتعمله Prefetch.
- مع Cache Components، `notFound()` جوه صفحة بترجع 200 + `noindex` في الـ Production، لأن الـ Shell بيبدأ الـ Stream. عشان كده `proxy.ts` بيشيك على الـ Slug الأول ويرجع 404 حقيقي (Task 08). أي Dynamic Route جديد لازم يتضاف له.
- الـ Image Routes (`opengraph-image`) اللي بتقرا ملفات بتقراها من Helper عليه `"use cache"`، عشان تفضل Prerendered.
- Tailwind 4 بيحط `hover:` جوه `@media (hover: hover)` لوحده، فالـ Hover مبيلزقش بعد الـ Tap على الموبايل ومش محتاجين `[@media(hover:hover)]:` (Task 10).
- أي Link أو Button لوحده (مش جوه نص) أقل حاجة `min-h-11` (44px) عشان الـ Touch Target (Task 10).
- الـ Primitives بتستخدم Logical Properties (`ps-*` / `pe-*` / `ms-*` / `me-*`) بدل `pl-*` / `pr-*`، عشان لو ضفنا عربي بعدين يبقى الـ RTL سهل.

---

## 5. الـ Data Models

اتقفلت في Task 04، و `data/types.ts` لازم يبقى مطابق لها:

```ts
type Stat = {
  value: string;          // "12+"
  label: string;          // "years of experience"
};

type Profile = {
  name: string;
  title: string;
  shortIntro: string;
  bio: string;
  avatar: StaticImageData;
  location?: string;
  stats: Stat[];          // الـ Stats Strip في الـ Hero
};

type SkillCategory = "backend" | "frontend" | "tools" | "architecture" | "soft";

type Skill = {
  name: string;
  category: SkillCategory;
};

type WorkType = "project" | "experience" | "consultation";

type YearMonth = `${number}-${number}`; // "YYYY-MM"

type Work = {
  slug: string;
  type: WorkType;
  title: string;          // اسم الشركة أو المشروع
  titleAr?: string;       // الاسم العربي، بيتعرض بـ lang="ar" dir="rtl"
  client?: string;        // زي Truepill في Andela
  role?: string;
  period: { from?: YearMonth; to?: YearMonth; note?: string }; // to فاضي = Present، و from فاضي = من غير تاريخ
  summary: string;        // للـ Card
  description?: string;   // لصفحة التفاصيل، ولو فاضي بنعرض الـ summary
  highlights: string[];
  techStack?: string[];
  images?: { src: StaticImageData; alt: string }[];
  links?: { label: string; url: string }[];
  featured?: boolean;     // يظهر في الـ Home
};

type Social = {
  label: string;
  url: string;
  icon: "linkedin" | "youtube" | "github" | "website";
};

type Contact = {
  email?: string;         // فاضي: مفيش إيميل عام
  phone?: string;         // فاضي: مفيش تليفون
  socials: Social[];
};
```

**قرارات:**

- مفيش `Skill.level`، لأن `docs/who-am-i.md` مفيهوش Levels.
- مفيش `Work.company`، و `title` هو اسم الشركة أو المشروع.
- مفيش صور مشاريع دلوقتي، فكل الـ UI لازم يشتغل من غير `images`.
- `period.from` Optional (Kalam Fel Barmaga من غير تاريخ). `formatPeriod` بترجع `""`، والـ UI ميعرضش الـ Period لو فاضي.
- الـ Pages بتقرا الـ Work من `data/work.ts` بس، والترتيب: اللي لسه شغال الأول وبعدين الأحدث. الـ Slugs لازم تبقى Unique، والـ Build بيفشل لو فيه تكرار.

---

## 6. الـ Design System: Neumorphism

### المبادئ

- العناصر شكلها طالع من الخلفية أو داخل فيها، باستخدام ظلين: ظل فاتح من فوق-شمال وظل غامق من تحت-يمين.
- الخلفية والعناصر نفس اللون تقريباً، والعمق بييجي من الظلال.
- **Raised** (بارز) للـ Cards والـ Buttons، و **Inset** (غاطس) للـ Inputs وحالة الـ Pressed / Active.
- لون Accent واحد (Orange) للحاجات المهمة (CTA، Links، Active States) عشان الموقع ميبقاش باهت: `#b93f0b` في الـ Light و `#f97316` في الـ Dark، والاتنين بيعدوا WCAG AA.
- الخطوط: Manrope للنصوص و JetBrains Mono للكود والـ Badges، بـ `next/font`.
- Border Radius كبير ومتناسق.

### الـ Themes: Light و Dark

- الـ Tokens تبقى CSS Variables في `globals.css`: `--bg`, `--surface`, `--text`, `--text-muted`, `--accent`, `--shadow-light`, `--shadow-dark`, `--radius`.
- الـ Theme بيتغير بـ Attribute على `<html>`: `data-theme="light"` أو `data-theme="dark"`.
- أول زيارة: نمشي على `prefers-color-scheme` بتاع الجهاز.
- اختيار اليوزر يتحفظ في `localStorage`.
- Inline Script صغير في الـ `<head>` يحدد الـ Theme قبل الـ Render عشان الشاشة متعملش Flash.
- Tailwind مربوط بالـ Variables دي، عشان الـ Classes تشتغل في الـ Theme الاتنين.

### الـ Animations

- **قرار:** CSS بس، ومن غير مكتبة Animation زي `motion` (Task 06).
- CSS Transitions و Keyframes (Hover، Press، Fade-in، Floating Shapes في الخلفية).
- Scroll Reveal بـ `IntersectionObserver` جوه Client Component صغير، والمحتوى بيفضل ظاهر لو الـ JS مقفول.
- لازم نحترم `prefers-reduced-motion`.

### Accessibility (مهم مع الـ Neumorphism)

- الـ Neumorphism ممكن يطلع Contrast ضعيف، فالنصوص والـ Buttons لازم تعدي WCAG AA.
- Focus States واضحة، مش معتمدة على الظل بس.
- الموقع كله يشتغل بالـ Keyboard.

---

## 7. الـ Contact Form

- الفورم بيتبعت بـ Server Action في `app/contact/actions.ts`.
- Validation على السيرفر (والـ Client كمان للـ UX).
- الحقول: Name، Email، Reason (Hiring / Freelance / Consultation / Other)، Message.
- حماية بسيطة من الـ Spam: Honeypot Field بس، و Cloudflare Turnstile بعدين لو جالنا Spam.
- **قرار:** الرسايل بتوصل بـ Resend عن طريق `fetch` على الـ REST API، من غير SDK (Task 09).
- الإيميل اللي بيستقبل (`CONTACT_TO_EMAIL`) خاص، وفي الـ Env Variables بس. الإيميل اللي بيبعت `onboarding@resend.dev` لحد ما يبقى فيه Custom Domain نعمله Verify في Resend.
- الفورم هو الطريقة الوحيدة المباشرة للتواصل (مفيش إيميل عام)، فلازم يتجرب برسالة حقيقية.
- `import "server-only"` من غير ما نسطب الـ Package، لأن Next بيتعامل معاه داخلياً (`app/guides/data-security.md`). نسطبه بس لو Lint Rule اشتكت (Task 09).
- ملف `"use server"` بيعمل Export لـ Async Functions بس، فالـ Constants والـ Types المشتركة مع الفورم في `lib/contact-form.ts`.
- الـ Errors بلون الـ Accent (مفيش Token للـ Error)، والحقل عليه `aria-invalid` و Outline بنفس اللون. `NeuInput` و `NeuTextarea` بياخدوا Prop `error`.

---

## 8. Quality و Performance

- Lighthouse أكتر من 90 في الأربع Categories.
- Responsive: Mobile First، ويشتغل كويس على Mobile و Tablet و Desktop.
- كل الصفحات Static قد ما نقدر (SSG).
- Metadata و Open Graph لكل صفحة، وخصوصاً صفحات المشاريع.

---

## 9. قرارات لسه مفتوحة

- [x] لغة الموقع: **English بس** دلوقتي، والـ Primitives بـ Logical Properties عشان الـ RTL بعدين (Task 02).
- [x] Tailwind ولا CSS Modules: **Tailwind** مع الـ Tokens في CSS Variables (Task 02).
- [x] مكتبة Animation: **لأ**، CSS Keyframes + `IntersectionObserver` بس (Task 06).
- [x] وسيلة استقبال رسايل الـ Contact Form: **Resend** بـ `fetch` على الـ REST API (Task 09).
- [x] الـ Hosting: **Vercel**، بنبدأ بالـ Hobby وننقل لـ Pro لو الاستخدام بقى تجاري (Task 11).
- [x] الـ Domain: عنوان **`.vercel.app`** المجاني دلوقتي، و Custom Domain بعدين (الـ Primary من غير `www`) (Task 11).
- [x] الـ Git Host: **GitHub** (`yaya1426`) **Public** (Task 11).
- [x] Analytics: **مفيش** دلوقتي (Task 11).
- [x] الأيقونات: **Inline SVG**، من غير مكتبة (Task 05).
- [x] الـ Favicon والـ Logo على الموبايل: الحروف الأولى **`YE`** (Tasks 05 و 10).
- [x] الـ Accent Colors النهائية: **Orange** لون واحد، `#b93f0b` (Light) و `#f97316` (Dark) (Task 02).
- [x] الخطوط: **Manrope** + **JetBrains Mono** (Task 02).

---

## 10. الـ To-Do List

### Phase 0: Setup

- [x] عمل المشروع بـ `npx create-next-app@latest .` (TypeScript، ESLint، Tailwind، App Router، من غير `src/`، Alias `@/*`)
- [x] تأكيد إن المشروع بيشتغل (`npm run dev`)
- [x] Git Init + أول Commit
- [x] تنضيف الـ Boilerplate الافتراضي
- [x] عمل الـ Folders: `components/` و `data/`

### Phase 1: Design System

- [x] تعريف الـ Design Tokens (ألوان، ظلال، Radius، Spacing) للـ Light والـ Dark في `globals.css`
- [x] ربط الـ Tokens بـ Tailwind
- [x] اختيار الخطوط وتحميلها بـ `next/font`
- [x] الـ Theme Logic: Inline Script + `ThemeToggle` (Client Component) + `localStorage`
- [x] الـ UI Primitives: `NeuCard`, `NeuButton`, `NeuInput`, `NeuTextarea`, `Badge`, `Section`
- [x] مراجعة الـ Contrast والـ Focus States في الـ Theme الاتنين

### Phase 2: Data Layer

- [x] كتابة `docs/who-am-i.md` كمصدر للبيانات الشخصية + الصورة الشخصية `data/images/yahya.jpeg` (Task 03)
- [x] مطابقة `docs/who-am-i.md` مع الـ Data Models وحل الفروقات (متسجلة في Task 03)
- [x] كتابة الـ Types في `data/types.ts`
- [x] `data/profile.ts`: الاسم، الـ Title، الـ Intro، الـ Bio، الصورة
- [x] `data/skills.ts`
- [x] `data/experience.ts` و `data/consultations.ts` و `data/projects.ts`
- [x] `data/contact.ts`: الـ Social Links (مفيش إيميل ولا تليفون)
- [x] Helper Functions: `getAllWork()`, `getWorkBySlug()`, `getFeaturedWork()` + `formatPeriod()`
- [x] صور المشاريع: مفيش دلوقتي، وتتضاف بعدين في `data/images/`

### Phase 3: Layout

- [x] `app/layout.tsx`: Fonts، Theme، Metadata الأساسية
- [x] `Navbar` (Responsive + Mobile Menu + ThemeToggle + Active Link)
- [x] `Footer` (Social Links + Copyright)
- [x] `not-found.tsx`

### Phase 4: Home Page (`/`)

- [x] `Hero`: Intro سريع + CTA (Work / Contact) + Stats Strip
- [x] `AboutSection` (الـ Bio)
- [x] Animated Background Shapes
- [x] `SkillsSection`
- [x] `ExperienceSection` (Timeline)
- [x] `FeaturedProjects`
- [x] Scroll Reveal Animations + `prefers-reduced-motion`

### Phase 5: Projects Page (`/projects`)

- [x] `ProjectCard` (اتعمل في Task 06)
- [x] Grid لكل المشاريع
- [x] Filter بالـ `type` (Projects / Experience / Consultation)
- [x] Metadata للصفحة

### Phase 6: Project Details (`/projects/[slug]`)

- [x] `generateStaticParams` لكل الـ Slugs
- [x] `generateMetadata` لكل مشروع
- [x] Layout الصفحة: Header، الـ Role والـ Period، الوصف، الـ Highlights، الـ Tech Stack، الصور، الـ Links
- [x] Navigation للعنصر اللي قبله واللي بعده من نفس الـ `type`
- [x] `notFound()` لو الـ Slug مش موجود (+ `proxy.ts` للـ 404 الحقيقي)
- [x] `opengraph-image.tsx` لكل مشروع

### Phase 7: Contact Page (`/contact`)

- [x] بيانات التواصل (الـ Socials) من `data/contact.ts`
- [x] Contact Form بـ `NeuInput` و `NeuTextarea` و Reason (Radio Buttons)
- [x] Server Action + Validation + Honeypot
- [x] حالات الـ Loading والـ Success والـ Error (`useActionState`)
- [x] ربط الفورم بـ Resend (الكود جاهز، والتجربة برسالة حقيقية في Task 11)

### Phase 8: SEO و Polish

- [x] `sitemap.ts` و `robots.ts`
- [x] Open Graph Image للموقع
- [x] Favicon و App Icons
- [x] مراجعة الـ Responsive على كل الأحجام
- [x] مراجعة الـ Accessibility (Keyboard، Contrast، Alt Text)
- [x] Lighthouse Audit وتحسين النتايج

### Phase 9: Launch

- [ ] `npm run build` من غير Errors
- [ ] Deploy
- [ ] الموقع Live على `.vercel.app` (الـ Custom Domain بعدين)
- [ ] تجربة الموقع كله Live على الموبايل والديسكتوب

---

## 11. نظام الـ Tasks

كل Phase من الـ To-Do List بتتحول لـ Task File في `docs/tasks/`.

```
docs/tasks/
├── todo/    # التاسكات المفتوحة أو اللي شغالين عليها
└── done/    # التاسكات اللي اتعملها Implement و Merge خلاص
```

### تسمية الملفات

`NN-short-name.md`، والرقم بخانتين: `01-project-setup.md` و `02-design-system.md` وهكذا. الرقم مبيتغيرش لما الملف يتنقل.

### محتوى كل Task

1. **Status:** جدول الحالة + Status History بالتواريخ
2. **What is the problem?** إحنا بنعمل إيه
3. **Why is it a problem?** ليه محتاجين نعملها
4. **How should it be achieved?** الخطوات + Definition of Done
5. **Implementation Notes:** بتتضاف وقت التنفيذ
6. **Code Review:** بيتضاف وقت المراجعة
7. **Open questions / Notes**

القالب موجود في `.cursor/skills/plan-new-task/template.md`.

### الـ Workflow (Skills)

كل Task بتعدي على 4 Skills بالترتيب، وكلهم في `.cursor/skills/`:

| الخطوة | الـ Skill | بتعمل إيه | الحالة بعدها |
| --- | --- | --- | --- |
| 1 | `plan-new-task` | تكتب Task جديدة في `todo/` بالـ Index اللي عليه الدور | 🟡 To Do |
| 2 | `implement-task` | تجاوب كل الـ Open Questions مع اليوزر الأول، وبعدين تنفذ على Branch | 🔵 In Progress ← 🟣 Implemented |
| 3 | `code-review-task` | تراجع الشغل على `docs/nextjs-best-practices.md` والـ Structure، وتتأكد إن الـ Lint والـ Build عدّوا | 🟣 Implemented (Approved) أو 🔵 In Progress (Changes Requested) |
| 4 | `finalize-task` | تعمل Cleanup و Merge على `main`، وتنقل الملف لـ `done/` | 🟢 Done |

### الـ Branching

- كل Task ليها Branch: `task/NN-short-name`، بيتعمل من `main` في `implement-task`.
- الـ Merge على `main` بـ `--no-ff` في `finalize-task`، وبعدها الـ Branch بيتمسح.
- Task 01 اتعملت على `main` مباشرة قبل ما النظام ده يتعمل.

### الحالات

| الحالة | المعنى | الفولدر |
| --- | --- | --- |
| 🟡 To Do | اتكتبت ولسه مبدأناش | `todo/` |
| 🔵 In Progress | شغالين عليها | `todo/` |
| 🟣 Implemented | اتعملها Implement ومستنية Code Review أو Merge | `todo/` |
| 🟢 Done | اتعملها Merge ونهائية | `done/` |

### القواعد

- كل تغيير في الحالة يتحدث في جدول الـ Status، ويتضاف له سطر في الـ Status History بالتاريخ (`YYYY-MM-DD`).
- التاسك متتنقلش لـ `done/` غير لما تبقى Implemented و Reviewed و Merged.
- ممنوع نبدأ Implementation وفيه Open Question مالهاش إجابة.
- لو اتغير حاجة في الـ How وقت التنفيذ، تتكتب في الملف نفسه عشان يفضل مطابق للي اتعمل فعلاً.
