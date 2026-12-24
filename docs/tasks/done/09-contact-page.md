# Task 09: Contact Page

> Phase 7 في `docs/portfolio.md`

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
| **Branch** | `task/09-contact-page` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ |
| 2026-12-24 | 🟣 Implemented | الصفحة والفورم والـ Action جاهزين؛ تجربة الإيميل الحقيقي قبل الـ Finalize |
| 2026-12-24 | 🟣 Implemented | Code Review ✅ Approved |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ (تجربة الإيميل الحقيقي اتنقلت لـ Task 11) |

## What is the problem?

مفيش Route اسمه `/contact`، والـ Navbar والـ Hero (Get in touch) بيشاوروا عليه. محتاجين صفحة فيها:

- بيانات التواصل من `data/contact.ts`: الـ Socials بس (اتقرر في Task 04 إن مفيش إيميل عام ولا تليفون).
- Contact Form بـ `NeuInput` و `NeuTextarea`.
- Server Action في `app/contact/actions.ts` فيه Validation و Honeypot.
- حالات الـ Loading والـ Success والـ Error بـ `useActionState`.
- ربط الفورم بوسيلة إرسال حقيقية. ده لسه قرار مفتوح في section 7 و section 9 في `docs/portfolio.md`.

## Why is it a problem?

- الهدف الأساسي من الموقع إن العميل أو الـ Recruiter يتواصل. من غير الصفحة دي الموقع بيعرض الشغل ومفيش طريقة توصله ليا غير الـ Socials.
- الفورم هو الحتة الوحيدة في الموقع اللي بتستقبل Input من برّه وبتشغّل كود على السيرفر. لو الـ Validation على الـ Client بس، أو الـ API Key اتسرب للـ Browser، أو مفيش حماية من الـ Spam، هتبقى ثغرة حقيقية (`docs/nextjs-best-practices.md` section 9).
- وسيلة الإرسال لازم تتحسم قبل التنفيذ، لأنها بتحدد محتاجين Account و API Key و Env Variables ولا لأ.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/09-contact-page
```

### 2. `app/contact/page.tsx`

- Server Component، `metadata` بـ `title: "Contact"` و `description` و `alternates.canonical`.
- Layout بعمودين على الـ Desktop:
  - **الشمال:** `h1` (Let's work together)، سطر عن الـ 3 أسباب للتواصل (Hiring، Freelance، Consultation)، و `NeuCard` فيه الـ Socials بـ `SocialIcon` من Task 05 (بالـ Label جنب كل Icon هنا، مش Icon بس). الإيميل (`mailto:`) والتليفون (`tel:`) بيظهروا بس لو اتضافوا في `data/contact.ts` بعدين، ودلوقتي فاضيين.
  - **اليمين:** `ContactForm`.
- عمود واحد على الموبايل (البيانات فوق، والفورم تحت).

### 3. الـ Server Action في `app/contact/actions.ts`

```ts
"use server";

const REASONS = ["hiring", "freelance", "consultation", "other"] as const;
type ContactField = "name" | "email" | "reason" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<ContactField, string>>; values?: Record<ContactField, string> };

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // 1. Honeypot: لو حقل "company" مليان، نرجع success من غير ما نبعت حاجة (البوت ميعرفش إنه اتمسك)
  // 2. Validation: name (2–100)، email (Format)، reason (واحد من REASONS)، message (10–5000)، كله بعد trim()
  // 3. لو فيه Errors نرجعها كـ Value مع الـ values عشان الفورم ميتمسحش
  // 4. نبعت الرسالة عن طريق sendEmail() من lib/email.ts
  // 5. لو الإرسال فشل: نرجع error عام ("Something went wrong. Please try again, or message me on LinkedIn.")، ومن غير تفاصيل داخلية
}
```

- مفيش إيميل عام، فرسالة الـ Error العامة بتشاور على LinkedIn (الـ URL من `data/contact.ts`)، مش على إيميل.

- الأخطاء المتوقعة بترجع كـ Values، مش `throw` (`docs/nextjs-best-practices.md` section 10).
- الـ Validation يدوي (3 حقول بس)، من غير مكتبة.
- الـ Server Action ده Public Endpoint، فمش بنثق في أي حاجة جاية من الـ `formData`.

### 4. وسيلة الإرسال في `lib/email.ts`

Resend بـ `fetch` على الـ REST API، من غير SDK:

```ts
import "server-only";

export async function sendEmail(input: { name: string; email: string; reason: string; message: string }): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      reply_to: input.email,
      subject: `Portfolio [${input.reason}]: message from ${input.name}`,
      text: input.message,
    }),
  });
  return res.ok;
}
```

- الـ Env Variables في `.env.local` (من غير `NEXT_PUBLIC_`): `RESEND_API_KEY` و `CONTACT_TO_EMAIL` و `CONTACT_FROM_EMAIL`.
- `CONTACT_TO_EMAIL`: Inbox خاص، موجود في `.env.local` و Vercel بس، ومش مكتوب في أي ملف في الـ Repo ولا في `docs/who-am-i.md`.
- `CONTACT_FROM_EMAIL`: `onboarding@resend.dev` مؤقتاً، ويتغير لإيميل على الـ Domain النهائي في Task 11. ملحوظة: Resend بيسمح للـ `onboarding@resend.dev` يبعت بس لإيميل الـ Account نفسه، فـ `CONTACT_TO_EMAIL` لازم يبقى نفس إيميل حساب Resend لحد Task 11.
- نضيف `.env.example` فيه أسماء الـ Variables من غير قيم، ونتأكد إن `.env*.local` في `.gitignore`.
- لو `server-only` مش متسطب، `npm install server-only`، ونكتبه في `docs/portfolio.md` هو والسبب.
- الـ `reply_to` هو إيميل الشخص، عشان الرد يبقى Reply عادي.

### 5. `ContactForm` في `components/sections/ContactForm.tsx`

```tsx
"use client";

export function ContactForm({ action }: { action: (s: ContactState, f: FormData) => Promise<ContactState> }) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  // ...
}
```

- الـ Server Action بيتبعت كـ Prop اسمه `action` من الـ Page (`docs/nextjs-best-practices.md` section 3).
- الحقول: `NeuInput` (Name، `autoComplete="name"`)، و `NeuInput` (Email، `type="email"`، `autoComplete="email"`)، و **Reason** (Radio Buttons)، و `NeuTextarea` (Message). كلهم `required` و `maxLength` للـ UX، والـ Validation الحقيقي على السيرفر.
- الـ Reason: `<fieldset>` + `<legend>Reason</legend>` و 4 Radio Inputs (`Hiring` / `Freelance` / `Consultation` / `Other`) بـ `name="reason"`، والـ Option المختارة شكلها `shadow-inset` + `text-accent`. مفيش `NeuSelect` جديد. الـ Radio Input الحقيقي بيفضل موجود (مخفي بصرياً بس) عشان الـ Keyboard (Arrow Keys) وقارئ الشاشة، والـ Focus State واضح على الـ Label.
- الـ Honeypot: Input اسمه `company`، مخفي بـ CSS (`sr-only` + `tabIndex={-1}` + `autoComplete="off"` + `aria-hidden="true"`)، مش `type="hidden"` (البوتات بتتجاهله).
- الـ Errors: تحت كل حقل، مربوطة بـ `aria-describedby`، والحقل عليه `aria-invalid`.
- الـ Loading: الزرار `disabled` ونصه `Sending…` وقت `pending`.
- الـ Success: رسالة شكر مكان الفورم (أو فوقه) بـ `role="status"`.
- الـ Error العام: `role="alert"`.
- الحقول بتاخد `defaultValue` من `state.values` عشان React 19 بيعمل Reset للفورم بعد الـ Action.
- `NeuInput` و `NeuTextarea` ممكن يحتاجوا Prop `error` عشان يعرضوا الـ Error والـ `aria-*` بنفس الشكل في الاتنين (القاعدة من Task 02: أي Override يبقى Prop).

### 6. تحديث `docs/portfolio.md`

- section 7 و section 9: قرار وسيلة الإرسال اتقفل وقت التخطيط، نتأكد بس إنه مطابق للي اتعمل.
- section 4: نضيف `lib/email.ts` و `ContactForm` و `.env.example`.
- section 10: نعلّم على بنود Phase 7.

### 7. التحقق (Definition of Done)

- [x] `/contact` بترجع 200 وبتعرض الـ Socials من `data/contact.ts`، ومفيش إيميل أو تليفون فاضي ظاهر
- [x] الفورم الفاضي أو بإيميل غلط أو من غير Reason بيرجع Errors تحت الحقول الصح، والقيم (ومعاها الـ Reason) مبتتمسحش
- [ ] الـ Reason بيظهر في الـ Subject بتاع الإيميل، وقيمة Reason مش من الـ 4 (من الـ DevTools) بترجع Error. **الجزء التاني اتأكد** (`hacker` بترجع "Please choose a reason.")، والـ Subject اتنقل لـ Task 11.
- [x] الـ Validation شغال على السيرفر حتى لو شلنا `required` من الـ DevTools (ومعاه `noValidate`)
- [ ] رسالة حقيقية بتوصل على `CONTACT_TO_EMAIL`، و Reply عليها بيروح لإيميل اللي بعت. **اتنقل لـ Task 11** (التجربة على الـ Live Site).
- [x] لو الـ Honeypot مليان، الفورم بيقول Success ومفيش إيميل بيتبعت (مفيش أي محاولة إرسال في الـ Server Log)
- [x] لو الـ API Key غلط، بتظهر رسالة Error عامة بتشاور على LinkedIn، ومفيش تفاصيل داخلية في الـ Response (الـ 401 بيتسجل في الـ Server Log بس)
- [x] الزرار بيبقى `Sending…` و Disabled وقت الإرسال
- [x] الـ Errors بتتقري بقارئ الشاشة (`aria-invalid` و `aria-describedby` و `role="alert"`)
- [x] مفيش Secret في أي ملف بيروح للـ Browser (نعمل Search في `.next/static` على `RESEND`)
- [x] `ContactForm` هو الـ Client Component الوحيد الجديد
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors، و `/contact` بتطلع `○ (Static)` أو `◐ (Partial Prerender)`
- [x] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console (ومفيش Hydration Warnings)

## Implementation Notes

- اتعمل على Next.js 16.5.3 و React 19.3.1، من غير أي Dependency جديدة.
- `app/contact/page.tsx`: Server Component، `metadata` (title و description و canonical)، عمودين على الـ Desktop (`md:grid-cols-[2fr_3fr]`) وعمود واحد على الموبايل. الـ Socials في `NeuCard` بالـ Label جنب الـ Icon، والإيميل والتليفون بيظهروا بس لو اتضافوا في `data/contact.ts`. بتبعت `sendContactMessage` كـ Prop `action`، و `linkedInUrl` من `data/contact.ts`.
- `app/contact/actions.ts`: زي الـ How (Honeypot ← Validation يدوي بعد `trim()` ← `sendEmail`). الفرق:
  - الـ Constants والـ Types (`contactReasons` و `contactLimits` و `ContactState`) اتنقلوا لـ `lib/contact-form.ts`، لأن ملف `"use server"` بيعمل Export لـ Async Functions بس، والفورم محتاجهم كمان.
  - الإيميل عليه حد أقصى 254 حرف، والـ Subject بياخد الـ Label (`Hiring`) مش الـ Value (`hiring`).
  - رسالة الـ Error العامة نص بس، والـ Link لـ LinkedIn بيترندر في الفورم (`Open LinkedIn`) بدل ما الـ URL يتكتب في النص.
- `lib/email.ts`: زي الـ How، ومعاه:
  - لو أي Env Variable ناقص بيرجع `false` من غير Request.
  - `AbortSignal.timeout(10_000)`، و `try/catch` للـ Network Errors.
  - `console.error` بالـ Status بس (من غير الـ Key أو الـ Body).
  - الـ `text` فيه اسم وإيميل وسبب المرسل فوق الرسالة.
- `server-only`: **مااتسطبش**. Next بيتعامل مع `import "server-only"` داخلياً (`app/guides/data-security.md`: "The contents of these packages from NPM are not used")، والـ Lint والـ TypeScript عدّوا من غيره. ده أقل من الـ How (اللي كان بيقول نسطبه لو مش موجود)، واتكتب في `docs/portfolio.md` section 7.
- `components/sections/ContactForm.tsx` (Client): `useActionState` زي الـ How. تفاصيل:
  - الـ Reason: `<fieldset role="radiogroup">` بـ `aria-labelledby` على الـ `legend`، والـ Radios `sr-only` جوه Labels بـ `has-checked:` و `has-focus-visible:` (Tailwind 4). الـ `aria-invalid` على الـ Group مش على الـ Radios، لأن `jsx-a11y` قال إن `radio` مبيدعمهوش.
  - الـ Success: رسالة مكان الفورم جوه `role="status"`، والـ Focus بيروح لعنوانها، عشان الزرار اللي كان عليه الـ Focus بيختفي.
  - الـ Honeypot: `company` جوه `div` عليه `sr-only` و `aria-hidden`، والـ Input عليه `tabIndex={-1}` و `autoComplete="off"`.
- `NeuInput` و `NeuTextarea`: Prop `error` جديد بيضيف `aria-invalid` و `aria-describedby` و `FieldError` تحت الحقل. الـ Helpers (`errorProps` و `FieldError`) Exported من `NeuInput.tsx` جنب `fieldClasses`. الـ Errors بلون الـ Accent، والحقل الغلط عليه Outline بنفس اللون (`aria-invalid:outline-accent`)، لأن مفيش Token للـ Error.
- `.env.example` (جديد)، و `.gitignore` بقى فيه `!.env.example` لأن `.env*` كان بيتجاهله.
- التجارب:
  - اتعملت في الـ Browser على `npm run dev`.
  - الـ Wrong Key اتجرب بـ `.env.local` مؤقت (`re_invalid_test_key`) واتمسح بعدها.
  - الـ Search في `.next/static` على `RESEND` و `api.resend.com` والـ Key المؤقت ملقاش حاجة.
- **فاضل:** تجربة إرسال حقيقية بالـ Resend Key (البند ده والـ Subject مش متعلّم عليهم). اتنقلت لـ Task 11 وقت الـ Finalize.

## Code Review

**Date:** 2026-12-24 — **Result:** ✅ Approved
**Fix rounds:** 0

### Checks
- `npm run lint`: ✅
- `npm run build`: ✅ (routes: `/contact` ○، `/` ○، `/projects` ○، `/projects/[slug]` ◐ + 13 ○)
- `npm run dev`: ✅ (`/contact` و `/` و `/projects` و `/projects/tabby` بـ 200، `h1` واحد، الـ title والـ canonical صح، مفيش `mailto:` أو `tel:`، الـ Navbar معلّم على Contact، الـ Honeypot برا الـ Tab Order، عمودين 2:3 على 1280px، ومفيش Errors أو Hydration Warnings أو Insights)

### Findings
- 🟡 `app/contact/actions.ts:45`: الـ `name` بيدخل في الـ Subject. الـ `trim()` بيشيل المسافات من الأطراف بس، فـ Request متعمل بإيد ممكن يبعت `\r\n` جوه الاسم. Resend بياخد JSON (مفيش SMTP Header Injection)، بس يستاهل نشيل الـ Control Characters من الـ `name` قبل الـ Subject.
- 🟡 `components/sections/ContactForm.tsx:41`: لما فيه Field Errors، الـ Focus بيفضل على زرار الإرسال. نقل الـ Focus لأول حقل غلط بيسهّل التصليح بالـ Keyboard وقارئ الشاشة.
- 🟢 `app/contact/actions.ts:56`: الـ `!` على `reasonLabel` مضمون بعد الـ Validation، بس ممكن الـ `validate` يرجع الـ Reason المتحقق منه بدل البحث مرتين.
- 🟢 `components/sections/ContactForm.tsx:31`: بعد الـ Success مفيش طريقة تبعت رسالة تانية من غير Reload. مش مطلوب في الـ Task.
- ℹ️ تجربة الإيميل الحقيقي (والـ Subject) اتنقلت لـ Task 11 وقت الـ Finalize.

## Open questions / Notes

- **وسيلة استقبال الرسايل:** **Decision:** Resend بـ `fetch` على الـ REST API، من غير SDK. اتكتب في section 7 و section 9 في `docs/portfolio.md`.
- **الإيميل اللي بيستقبل (`CONTACT_TO_EMAIL`):** **Decision:** Inbox خاص، في الـ Env Variables بس (`.env.local` و Vercel). مفيش إيميل عام على الموقع (قرار Task 04).
- **الإيميل اللي بيبعت (`CONTACT_FROM_EMAIL`):** **Decision:** `onboarding@resend.dev` مؤقتاً، ويتغير لإيميل على الـ Domain النهائي في Task 11.
- **حقل "Reason":** **Decision:** نضيفه كـ Radio Buttons (Hiring / Freelance / Consultation / Other) جوه `ContactForm`، ومفيش `NeuSelect` جديد. الـ Reason بيظهر في الـ Subject.
- **Rate Limiting:** **Decision:** الـ Honeypot بس دلوقتي، ونضيف Cloudflare Turnstile بعدين لو جالنا Spam.
- **تجربة الإيميل الحقيقي:** **Decision:** اتأجلت لـ Task 11 (Launch)، واتضافت للـ Definition of Done بتاعها (رسالة على الـ Live Site + الـ Subject + الـ Reply). اتسأل وقت الـ Finalize، لأن `.env.local` لسه مش موجود.
- **Notes:** مفيش إيميل عام، فالفورم هو الطريقة الوحيدة المباشرة للتواصل غير LinkedIn. لازم يتجرب برسالة حقيقية قبل الـ Merge.
