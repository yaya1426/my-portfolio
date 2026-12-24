# Task 02: Design System

> Phase 1 في `docs/portfolio.md`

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
| **Branch** | `task/02-design-system` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الـ Tokens والخطوط والـ Theme والـ Primitives خلصوا؛ الـ Lint والـ Build عدّوا؛ تجربة الـ Focus بالـ `Tab` لسه يدوي |
| 2026-12-24 | 🔵 In Progress | Code Review ❌: 1 blocking finding |
| 2026-12-24 | 🟣 Implemented | اتصلح الـ 🔴 (`resolveTheme` + `try/catch`) |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ |

## What is the problem?

المشروع دلوقتي Next.js نضيف ومفيهوش أي Design. `app/globals.css` فيه سطر Tailwind والـ Mapping بتاع Geist بس، و `app/layout.tsx` لسه بالـ Fonts الافتراضية، ومفيش Themes ولا أي Component في `components/ui/`.

محتاجين نبني الـ Design System بتاع الـ Neumorphism اللي متوصف في القسم 6 من `docs/portfolio.md`:

- الـ Design Tokens (ألوان، ظلال Raised و Inset، Radius، Spacing) للـ Light والـ Dark كـ CSS Variables في `globals.css`
- ربط الـ Tokens بـ Tailwind عن طريق `@theme`، عشان نكتب Classes زي `bg-surface` و `shadow-raised` بدل ألوان Hardcoded
- الخطوط النهائية بـ `next/font`
- الـ Theme Logic: Inline Script في الـ `<head>` + `ThemeToggle` + `localStorage` + `prefers-color-scheme`
- الـ UI Primitives: `NeuCard`, `NeuButton`, `NeuInput`, `NeuTextarea`, `Badge`, `Section`
- مراجعة الـ Contrast والـ Focus States في الـ Theme الاتنين

## Why is it a problem?

- كل الـ Phases اللي جاية (Layout، Home، Projects، Contact) بتتبني من الـ Primitives والـ Tokens دي. لو بدأنا الصفحات من غيرها، هنكتب ظلال وألوان Hardcoded في كل Component، وأي تعديل في الشكل هيبقى في عشرين مكان.
- الـ Neumorphism حساس جداً للألوان: الخلفية والعناصر تقريباً نفس اللون، فلو الـ Tokens مش مظبوطة من الأول، الـ Contrast هيقع تحت WCAG AA والموقع هيبان باهت.
- الـ Theme لو اتعمل غلط (مثلاً `useEffect` أو `cookies()` في الـ Layout) يا إما هيعمل Flash مع كل Load، يا إما هيلغي الـ Static Prerendering للموقع كله. لازم يتعمل صح مرة واحدة قبل ما نبني فوقه.
- الـ Fonts بتأثر على الـ Layout والـ Spacing بتاع كل حاجة، فلازم تتحسم قبل الصفحات.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/02-design-system
```

### 2. الـ Design Tokens في `app/globals.css`

نعرّف الـ Tokens الأساسية على `:root` (المشتركة بين الـ Themes)، والألوان والظلال على `[data-theme="light"]` و `[data-theme="dark"]`:

```css
@import "tailwindcss";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root {
  --radius-sm: 0.75rem;
  --radius: 1.25rem;
  --radius-lg: 2rem;
  --shadow-distance: 6px;
  --shadow-blur: 14px;
}

[data-theme="light"] {
  color-scheme: light;
  --bg: #e6e9ef;
  --surface: #e6e9ef;
  --text: #1f2430;
  --text-muted: #4a5163;
  --accent: #b93f0b;
  --accent-contrast: #ffffff;
  --shadow-light: #ffffff;
  --shadow-dark: #b8bec9;
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg: #23262d;
  --surface: #23262d;
  --text: #e8eaf0;
  --text-muted: #a9afbd;
  --accent: #f97316;
  --accent-contrast: #0f1115;
  --shadow-light: #2d3139;
  --shadow-dark: #181a1f;
}
```

- القيم دي مبدئية، والقيم النهائية بتتحدد في الـ Implementation بعد ما نختار الـ Accent ونقيس الـ Contrast (الخطوة 8).
- الـ Spacing: نستخدم الـ Spacing Scale الافتراضي بتاع Tailwind، ومش هنعمل Scale خاص إلا لو احتجنا.

### 3. ربط الـ Tokens بـ Tailwind

في نفس الملف، بـ `@theme inline` عشان الـ Classes تقرا الـ Variables وقت الـ Runtime وتتغير مع الـ Theme:

```css
@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-text: var(--text);
  --color-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-contrast: var(--accent-contrast);

  --radius-neu-sm: var(--radius-sm);
  --radius-neu: var(--radius);
  --radius-neu-lg: var(--radius-lg);

  --shadow-raised:
    var(--shadow-distance) var(--shadow-distance) var(--shadow-blur) var(--shadow-dark),
    calc(var(--shadow-distance) * -1) calc(var(--shadow-distance) * -1) var(--shadow-blur) var(--shadow-light);
  --shadow-inset:
    inset var(--shadow-distance) var(--shadow-distance) var(--shadow-blur) var(--shadow-dark),
    inset calc(var(--shadow-distance) * -1) calc(var(--shadow-distance) * -1) var(--shadow-blur) var(--shadow-light);

  --font-sans: var(--font-sans-family);
  --font-mono: var(--font-mono-family);
}
```

كده نقدر نكتب `bg-surface text-text shadow-raised rounded-neu`. وكمان نضيف Base Styles بسيطة:

```css
body {
  background: var(--bg);
  color: var(--text);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

### 4. الخطوط بـ `next/font`

- نعرّف الخطوط مرة واحدة في `app/fonts.ts` (حسب الاختيار في الـ Open Questions)، وكل خط مربوط بـ CSS Variable (`--font-sans-family` و `--font-mono-family`).
- `app/layout.tsx` يعمل Import منه ويحط الـ `variable` Classes على `<html>`، ونشيل Geist.

```ts
// app/fonts.ts
import { JetBrains_Mono, Manrope } from "next/font/google";

export const fontSans = Manrope({ subsets: ["latin"], variable: "--font-sans-family" });
export const fontMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-family" });
```

### 5. الـ Theme Logic

**أ. الـ Inline Script في `app/layout.tsx`** (حسب `app/guides/preventing-flash-before-hydration.md`):

```tsx
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${fontSans.variable} ${fontMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
```

- ممنوع `cookies()` في الـ Layout، عشان الـ Static Prerendering.
- الـ Script String يتحط في Constant في نفس الملف أو في `components/layout/theme-script.ts` لو كبر.

**ب. `components/layout/ThemeToggle.tsx`** (Client Component، الوحيد في التاسك دي اللي عليه `"use client"`):

- الـ Toggle بيعرض الأيقونتين (شمس وقمر)، والـ CSS هو اللي بيخفي واحدة حسب `data-theme` (مثلاً `dark:hidden` و `hidden dark:block`). كده مفيش State محتاجة تتطابق مع الـ Server، ومفيش Hydration Mismatch.
- الـ `onClick` بيقرا `document.documentElement.dataset.theme`، يقلبه، ويحفظ في `localStorage.setItem("theme", next)`.
- `aria-label="Toggle theme"` و `type="button"`، وشغال بالـ Keyboard.
- بيستخدم `NeuButton` أو نفس الـ Styles بتاعته.

### 6. الـ UI Primitives في `components/ui/`

كلهم Server Components (من غير `"use client"`)، بياخدوا `className` و `children` وباقي الـ Native Props، ومفيش أي لون Hardcoded، كله من الـ Tokens.

| الـ Component | الملف | الوصف |
| --- | --- | --- |
| `NeuCard` | `components/ui/NeuCard.tsx` | `bg-surface shadow-raised rounded-neu-lg p-6`. Prop `as` اختياري (`div` / `article` / `li`) |
| `NeuButton` | `components/ui/NeuButton.tsx` | Variants: `default` (Raised) و `accent` (CTA). الـ `:active` يبقى `shadow-inset`. يدعم `href` فيرندر `next/link` بدل `<button>` |
| `NeuInput` | `components/ui/NeuInput.tsx` | `shadow-inset rounded-neu`، ومعاه `label` إجباري مربوط بـ `id` |
| `NeuTextarea` | `components/ui/NeuTextarea.tsx` | نفس `NeuInput` بس `<textarea>` |
| `Badge` | `components/ui/Badge.tsx` | Pill صغير للـ Tech Stack والـ `type` |
| `Section` | `components/ui/Section.tsx` | `<section>` بـ Container و Spacing موحد، و `title` اختياري بيطلع `h2` |

- الـ Focus State لكل Interactive Element: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`، مش معتمد على الظل بس.
- لدمج الـ `className` من غير مكتبة: Helper صغير في `lib/cn.ts` بيعمل `filter(Boolean).join(" ")`. (لو مش عايزين Folder `lib/`، يبقى جوه `components/ui/cn.ts`، شوف الـ Open Questions.)

### 7. صفحة Preview مؤقتة

عشان نجرب الـ Primitives والـ Themes بالإيد، نعرضهم في `app/page.tsx` مؤقتاً: كل الـ Primitives + `ThemeToggle`. الصفحة دي هتتشال وتتبني من جديد في Phase 4 (Home).

### 8. مراجعة الـ Contrast والـ Focus

- نقيس الـ Contrast لـ `--text` و `--text-muted` و `--accent` على `--bg` في الـ Theme الاتنين (Chrome DevTools أو WebAIM Contrast Checker). المطلوب: 4.5:1 للنص العادي، و 3:1 للنص الكبير والـ UI Components.
- نعدّي على الصفحة بالـ `Tab` بس ونتأكد إن كل Element ظاهر عليه الـ Focus في الـ Theme الاتنين.
- نجرب `prefers-reduced-motion` من DevTools (Rendering → Emulate CSS media feature).

### 9. تحديث `docs/portfolio.md`

- نعلّم على بنود Phase 1 اللي خلصت.
- نقفل القرارات المفتوحة اللي اتحسمت هنا في القسم 9 (Tailwind، الـ Accent Colors، والـ Fonts) ونكتب الاختيار.
- لو اتضاف `lib/`، نضيفه للـ Folder Structure في القسم 4.

### 10. التحقق (Definition of Done)

- [x] الـ Tokens كلها CSS Variables في `globals.css`، ومفيش لون أو ظل Hardcoded في أي Component
- [x] Classes زي `bg-surface` و `shadow-raised` و `shadow-inset` و `rounded-neu` شغالة وبتتغير مع الـ Theme
- [x] الخطوط الجديدة شغالة بـ `next/font`، و Geist اتشال
- [x] أول زيارة (من غير `localStorage`) بتمشي على `prefers-color-scheme` بتاع الجهاز
- [x] الـ `ThemeToggle` بيقلب الـ Theme، والاختيار بيفضل بعد الـ Refresh
- [x] مفيش Flash للـ Theme الغلط وقت الـ Refresh (نجرب على الـ Dark مع Hard Reload)
- [x] الـ Primitives الست موجودين في `components/ui/` وظاهرين في صفحة الـ Preview، وشكلهم سليم في الـ Theme الاتنين
- [x] `ThemeToggle` هو الـ Client Component الوحيد، والـ Primitives كلها Server Components
- [x] الـ Contrast بيعدي WCAG AA للنصوص والـ Accent في الـ Theme الاتنين
- [x] كل Interactive Element ليه Focus State واضح بالـ Keyboard (اتأكد في الـ Code Review بـ CDP Focus Emulation: الـ 8 Elements بيطلعوا `:focus-visible` بـ Outline 2px بلون الـ Accent في الـ Theme الاتنين)
- [x] الـ Transitions بتقف مع `prefers-reduced-motion: reduce`
- [x] `docs/portfolio.md` متحدث (Phase 1 والقرارات المفتوحة)
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/` لسه `○ (Static)` أو `◐ (Partial Prerender)`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Implementation Notes

**اللي اتعمل** (Next.js `16.5.3`، React `19.3.1`، Tailwind `4.3.3`):

- **الـ Tokens:** في `app/globals.css`. الـ Radius والـ Shadow Distance على `:root`، والألوان والظلال على `[data-theme="light"]` و `[data-theme="dark"]`، ومربوطين بـ Tailwind بـ `@theme inline`. الـ Classes المتاحة: `bg-bg` / `bg-surface` / `text-text` / `text-muted` / `bg-accent` / `text-accent` / `text-accent-contrast`، و `rounded-neu-sm` / `rounded-neu` / `rounded-neu-lg`، و `shadow-raised` / `shadow-raised-sm` / `shadow-inset` / `shadow-inset-sm`. والـ `dark:` Variant مربوط بـ `data-theme="dark"`.
- **الـ Accent (Orange):** `#b93f0b` في الـ Light و `#f97316` في الـ Dark. الـ `#e8590c` الأصلي كان هيوقع: 2.94:1 على الخلفية و 3.58:1 مع النص الأبيض.
- **الـ Contrast** (اتحسب بمعادلة WCAG):

  | | Light (`#e6e9ef`) | Dark (`#23262d`) |
  | --- | --- | --- |
  | `--text` | 12.76:1 | 12.59:1 |
  | `--text-muted` | 6.52:1 | 6.89:1 |
  | `--accent` على الخلفية (Links والـ Focus Outline) | 4.57:1 | 5.40:1 |
  | `--accent-contrast` على `--accent` (زرار الـ CTA) | 5.56:1 | 6.74:1 |

- **الخطوط:** `app/fonts.ts` فيه Manrope (`--font-sans-family`) و JetBrains Mono (`--font-mono-family`). الـ `layout.tsx` بيحط الـ Variables على `<html>`، و Geist اتشال.
- **الـ Theme:** الـ Inline Script في `<head>` بيقرا `localStorage` ولو مفيش يرجع لـ `prefers-color-scheme`. الـ Script String وثوابت الـ Theme في `components/layout/theme-script.ts`. الـ `ThemeToggle` بيعرض أيقونتين والـ CSS بيخفي واحدة (`dark:hidden` / `hidden dark:block`)، فمفيش State ومفيش Hydration Mismatch.
- **اتجرب في الـ Browser:** أول زيارة من غير `localStorage` والجهاز Dark طلعت Dark. الضغط على الـ Toggle خزّن `light`، والـ Reload فضل Light رغم إن الجهاز Dark (يعني الـ Script هو اللي بيحدد قبل الـ Paint). الخطين اتحملوا (`Manrope`، `JetBrains Mono`). مع `prefers-reduced-motion: reduce` الـ `transition-duration` بقى `0.01ms`. ومفيش Issues في الـ Next Dev Tools ولا Errors في الـ Terminal.
- **الـ Focus:** كل Element تفاعلي عليه `focus-visible:outline-2 outline-offset-2 outline-accent`، واتأكدنا إن الـ Rules دي متولدة في الـ CSS. بس `:focus-visible` متجربش بـ `Tab` حقيقي، لأن الـ Browser المستخدم في الاختبار شغال في الخلفية ومبياخدش Focus. محتاج تجربة يدوية سريعة بالـ `Tab` في الـ Theme الاتنين.

**الاختلافات عن الـ How:**

- `ThemeToggle` فيه `useLayoutEffect` بيرجّع الـ `data-theme`. السبب إن الـ Strict Mode في الـ Dev بيعمل Remount وبيمسح الـ Attributes اللي الـ Script حطها على `<html>` (حسب `app/guides/preventing-flash-before-hydration.md`). في الـ Production مبيعملش حاجة.
- `NeuButton` اتضاف له Prop `size` (`md` / `icon`). الـ `cn` بيعمل Join بس ومبيحلش التعارض بين Classes زي `px-6` و `p-0`، فزرار الـ Icon كان بياخد Padding الزرار العادي والأيقونة بتختفي. القاعدة من هنا: أي Override بيتعارض مع Class في Primitive يبقى Prop، مش `className`.
- اتضافوا `shadow-raised-sm` و `shadow-inset-sm` (للـ Hover وللـ `Badge`).
- `NeuInput` بيصدّر `fieldClasses` و `labelClasses` عشان `NeuTextarea` يستخدمهم ويفضل شكلهم واحد.
- `NeuInput` و `NeuTextarea` محتاجين `id` و `label` الاتنين إجباري.

**الملفات:**

- جديد: `app/fonts.ts`، `lib/cn.ts`، `components/layout/theme-script.ts`، `components/layout/ThemeToggle.tsx`، `components/ui/{NeuCard,NeuButton,NeuInput,NeuTextarea,Badge,Section}.tsx`
- اتعدل: `app/globals.css`، `app/layout.tsx`، `app/page.tsx` (Preview مؤقت)، `docs/portfolio.md`
- Folder جديد: `lib/`

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved (Re-review بعد إصلاح الـ 🔴)

**الـ Review الأولى (❌ Changes Requested):** كان فيه 🔴 واحد، وهو إن `resolveTheme()` من غير `try/catch`. اتصلح في `fix: fall back to system theme when localStorage is unavailable`: القراية من `localStorage` بقت جوه `try/catch`، ولو فشلت بيرجع لـ `prefers-color-scheme`. اتجرب بـ Node: لما الـ Storage بيعمل Throw بيرجع `dark` (الـ System)، ولما فيه `light` متخزن بيرجعه. الـ Lint والـ Build عدّوا تاني.

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `○ /`، `○ /_not-found`)
- `npm run dev`: ✅ (`/` 200، `/missing` 404 زي المتوقع، مفيش Errors في الـ Terminal، ومفيش Issues في الـ Next Dev Overlay)
- Focus: ✅ اتجرب بـ `Emulation.setFocusEmulationEnabled`. كل الـ 8 Interactive Elements بيطلعوا `:focus-visible` بـ `2px solid` بلون الـ Accent (`#b93f0b` في الـ Light و `#f97316` في الـ Dark).

### Findings
- ✅ ~~🔴~~ (اتصلح) `components/layout/theme-script.ts:5-9` و `components/layout/ThemeToggle.tsx:9-11`: `resolveTheme()` بيقرا `localStorage` من غير `try/catch`، وبيتنده جوه `useLayoutEffect`. لو الـ Storage مقفول (زي Chrome مع "Block all site data" أو Safari في بعض أوضاع الـ Privacy)، مجرد الوصول لـ `localStorage` بيعمل Throw لـ `SecurityError`، والـ Error جوه Layout Effect بيوصل لأقرب Error Boundary ويوقع الصفحة كلها. الـ Inline Script والـ `toggle()` محميين بـ `try/catch`، بس ده لأ. **الحل:** `resolveTheme()` يلف القراية بـ `try/catch` ويرجع لـ `prefers-color-scheme` لو حصل Error. (ref: `app/guides/preventing-flash-before-hydration.md`: "The `try/catch` handles cases where `localStorage` is unavailable.")
- 🟡 `components/ui/NeuButton.tsx:24`: الـ `disabled:*` Styles بتشتغل على `<button>` بس، ومالهاش تأثير على نسخة الـ `Link`. محدش بيستخدم Link Disabled دلوقتي، بس لو احتجناه بعدين يبقى Prop صريح (`aria-disabled` + Styles) بدل ما نعتمد على `disabled:`.
- 🟡 `components/layout/theme-script.ts`: الملف ده Logic مش Component، بس هو في `components/layout/`. مقبول لأنه خاص بالـ `ThemeToggle` والـ Layout بس، ومكتوب في الـ Folder Tree في `docs/portfolio.md`. لو اتضاف Theme Logic تاني ممكن يتنقل لـ `lib/theme.ts`.
- 🟢 `components/ui/NeuButton.tsx:23`: `hover:shadow-raised-sm` بيفضل لازق بعد الـ Tap على الموبايل. ممكن نخليه `[@media(hover:hover)]:hover:…` في Phase 8 (Polish).
- 🟢 `components/layout/ThemeToggle.tsx`: الـ Toggle مبيسمعش لـ `storage` Event، فلو اليوزر غيّر الـ Theme في Tab تانية، الـ Tab دي مش هتتغير غير بعد Refresh. مش مهم في Portfolio.
- 🟢 `components/ui/Section.tsx:9`: لو اتبعت `title` من غير `id`، الـ `<section>` مبيبقاش له `aria-labelledby`، فمش هيظهر كـ Region باسم. ممكن نستخدم `useId()` كـ Fallback.

## Open questions / Notes

- **Tailwind ولا CSS Modules:** **Decision:** Tailwind مع الـ Tokens في CSS Variables.
- **الـ Accent Color:** **Decision:** لون واحد بس، Orange، بدرجتين عشان الـ Contrast: `#b93f0b` في الـ Light و `#f97316` في الـ Dark. مفيش Accent تاني.
- **الخطوط:** **Decision:** Manrope للنصوص و JetBrains Mono للكود والـ Badges.
- **لغة الموقع (English بس ولا + عربي):** **Decision:** English بس دلوقتي، بس الـ Primitives بتستخدم Logical Properties (`ps-*` / `pe-*` / `ms-*` / `me-*`) من الأول عشان الـ RTL يبقى سهل بعدين.
- **مكان الـ `cn` Helper:** **Decision:** `lib/cn.ts` (Folder جديد اتضاف للـ Folder Structure).
- **صفحة الـ Preview:** **Decision:** `app/page.tsx` مؤقتاً، وتتشال في Phase 4.
- **Notes:** مكتبة الـ Animation (Motion) مش جزء من التاسك دي، هتتحسم في Phase 4. والـ `ThemeToggle` هيتحط في الـ `Navbar` في Phase 3، فهنا بيتعرض في صفحة الـ Preview بس.
