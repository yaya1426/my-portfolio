# Task 11: Launch

> Phase 9 في `docs/portfolio.md`

## Status

| البند | القيمة |
| --- | --- |
| **Status** | 🟡 To Do |
| **Implemented** | ❌ No |
| **Code Review** | ❌ Not Reviewed |
| **Merged** | ❌ No |
| **Created** | 2026-12-24 |
| **Started** | — |
| **Implemented On** | — |
| **Reviewed On** | — |
| **Merged On** | — |
| **Branch** | `task/11-launch` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |

## What is the problem?

بعد Task 10 الموقع هيبقى كامل، بس شغال على الجهاز بتاعي بس:

- الـ Repo مالوش Remote (`git remote -v` فاضي)، فمفيش نسخة برّه الجهاز، ومفيش حاجة نعمل منها Deploy.
- الـ Hosting والـ Domain لسه قرارات مفتوحة في section 9 من `docs/portfolio.md`.
- الـ Env Variables (`NEXT_PUBLIC_SITE_URL`، و `RESEND_API_KEY`، و `CONTACT_TO_EMAIL`، و `CONTACT_FROM_EMAIL`) موجودة في `.env.local` بس.
- الـ `README.md` لسه بتاع `create-next-app`.

دي آخر Task، ولما تخلص يبقى الـ Definition of Done بتاع الموقع كله اتحقق: الموقع Live على Domain، وكل الصفحات شغالة، والفورم بيوصّل رسايل، والـ Lighthouse أكتر من 90.

## Why is it a problem?

- الموقع معمول عشان الـ Recruiters والعملاء يشوفوه. طول ما هو Local مالوش أي قيمة.
- `metadataBase` والـ Sitemap والـ OG Images والـ Canonical URLs كلهم معتمدين على `NEXT_PUBLIC_SITE_URL`. من غير الـ Domain الحقيقي كل الـ Links دي بتطلع `localhost`.
- فيه حاجات مبتبانش غير في الـ Production: الـ Env Variables على السيرفر، وإرسال الإيميل الحقيقي، والـ OG Preview على LinkedIn، والـ HTTPS.

## How should it be achieved?

### 1. الـ Branch

```bash
git checkout main
git checkout -b task/11-launch
```

### 2. الـ Remote Repository

- نعمل Repo **Public** على GitHub (`yaya1426`)، ونعمل `git remote add origin …` و `git push -u origin main`.
- قبل أول Push: نتأكد إن `.env.local` مش في الـ Repo (`git ls-files | rg env` مبيطلعش غير `.env.example`)، وإن مفيش إيميل خاص أو تليفون في أي ملف (ولا في الـ Git History)، لأن الـ Repo Public.

### 3. `README.md`

بدل الـ Boilerplate: الموقع إيه، الـ Live URL، الـ Stack، الأوامر (`dev` و `build` و `lint`)، الـ Env Variables من `.env.example`، وإن المحتوى بيتعدل في `docs/who-am-i.md` ثم `data/`.

### 4. الـ Hosting

Vercel (حسب `app/getting-started/deploying.md`)، بنبدأ بالـ Hobby Plan:

- الـ Hobby Plan للاستخدام الشخصي مش التجاري. لو الموقع بقى بيجيب شغل Freelance أو Consulting بشكل واضح، ننقل لـ Pro.
- Import الـ Repo في Vercel، والـ Framework Preset بيتعرف لوحده (Next.js).
- الـ Env Variables في Vercel (Production و Preview): `NEXT_PUBLIC_SITE_URL`، و `RESEND_API_KEY`، و `CONTACT_TO_EMAIL`، و `CONTACT_FROM_EMAIL`.
- `NEXT_PUBLIC_SITE_URL` في الـ Preview Deployments: الـ URL بتاع الـ Preview نفسه. في Vercel، `NEXT_PUBLIC_SITE_URL` بيتحط للـ Production بس، و `siteConfig.url` في `lib/site.ts` (Task 05) بيقع على `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` لو الأول مش موجود، وبعدين `localhost`. ملحوظة: الـ Canonical في الـ Preview هيشاور على الـ Preview URL، وده مقبول لأن Vercel بيمنع الـ Indexing للـ Previews (`X-Robots-Tag: noindex`)، ونتأكد من ده في أول Preview.
- أول Deploy، ونتأكد إن الـ Build Log مفيهوش Errors، وإن الـ Routes نفس اللي طالعة محلياً.

### 5. الـ Domain

- الـ Domain بيتحسم في أول التاسك دي (شوف الـ Open Questions)، وبعدين نشتريه أو نستخدمه، ونضيفه في Vercel، ونظبط الـ DNS (`A` أو `CNAME` حسب اللي Vercel بيطلبه).
- الـ Primary من غير `www`، و `www` بيعمل Redirect عليه.
- HTTPS بيتعمل أوتوماتيك، نتأكد إنه شغال.
- نحدّث `NEXT_PUBLIC_SITE_URL` بالـ Domain النهائي ونعمل Redeploy.

### 6. الإيميل في الـ Production

- الـ `CONTACT_FROM_EMAIL` كان `onboarding@resend.dev` (قرار Task 09)، فنعمل Verify للـ Domain في Resend (DNS Records: SPF و DKIM)، ونغير الـ From لإيميل على الـ Domain. بعدها `CONTACT_TO_EMAIL` ممكن يبقى أي Inbox خاص.
- نبعت رسالة حقيقية من الفورم على الـ Live Site.

### 7. تجربة الموقع Live

على موبايل حقيقي (iOS أو Android) وعلى Desktop (Chrome و Safari):

- كل الصفحات والـ 13 صفحة تفاصيل بتفتح، والـ 404 شغالة.
- الـ Theme Toggle والـ Mobile Menu والـ Filter والفورم.
- الـ Share على LinkedIn و WhatsApp بيطلع الـ OG Image والعنوان الصح ([LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)).
- Lighthouse على الـ Live URL (أكتر من 90 في الأربع Categories).
- `https://<domain>/sitemap.xml` و `/robots.txt` فيهم الـ Domain الحقيقي.

### 8. بعد الـ Launch

- (اختياري) نضيف الموقع في Google Search Console ونبعت الـ Sitemap.
- نحط الـ Link في LinkedIn و YouTube (About) و GitHub Profile.

### 9. تحديث `docs/portfolio.md`

- section 9: الـ Hosting اتقفل وقت التخطيط، نقفل الـ Domain ونكتب الاسم.
- section 10: نعلّم على بنود Phase 9.
- نضيف الـ Live URL فوق في section 1.

### 10. التحقق (Definition of Done)

- [ ] الـ Repo على Remote، ومفيش Secrets فيه
- [ ] `README.md` متحدث
- [ ] `npm run build` محلياً وعلى Vercel من غير Errors
- [ ] الموقع Live على الـ Domain بـ HTTPS، والـ `www` بيعمل Redirect على الـ Domain من غير `www`
- [ ] `NEXT_PUBLIC_SITE_URL` هو الـ Domain النهائي، والـ Canonical والـ OG والـ Sitemap بيستخدموه
- [ ] رسالة من الفورم على الـ Live Site وصلت، والـ Subject فيه الـ Reason (`Portfolio [Hiring]: …`)، والـ Reply بيروح للي بعت. دي أول تجربة إرسال حقيقية (اتأجلت من Task 09).
- [ ] كل الصفحات شغالة على موبايل حقيقي وعلى Desktop في الـ Theme الاتنين
- [ ] الـ OG Preview سليم على LinkedIn
- [ ] Lighthouse على الـ Live URL أكتر من 90 في الأربع Categories
- [ ] كل بنود section 10 في `docs/portfolio.md` متعلّم عليها، وكل قرارات section 9 مقفولة
- [ ] `npm run lint` بيعدي من غير Errors
- [ ] `npm run build` بيعدي من غير Errors
- [ ] `npm run dev` شغال، والصفحات المتأثرة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console

## Open questions / Notes

- **الـ Hosting:** **Decision:** Vercel، بنبدأ بالـ Hobby وننقل لـ Pro لو الاستخدام بقى تجاري بشكل واضح. اتكتب في section 9 في `docs/portfolio.md`.
- **الـ Domain:** **Decision:** لسه متحسمش، ويتحسم في أول التاسك دي قبل أي Implementation (القاعدة: مفيش Implementation وفيه سؤال مفتوح). لما يتحسم، لازم الاسم بالظبط منك (ممنوع نخمّنه). لحد كده كل Tasks 05 لـ 10 بتشتغل بـ `NEXT_PUBLIC_SITE_URL`.
- **`www` ولا من غيره:** **Decision:** من غير `www` كـ Primary، و `www` بيعمل Redirect.
- **الـ Git Host:** **Decision:** GitHub (`yaya1426`) Public. ده آمن لأن مفيش إيميل ولا تليفون في `data/`، والـ Secrets في `.env.local` بس.
- **Analytics:** **Decision:** مفيش Analytics دلوقتي، ومفيش Package زيادة.
- **`NEXT_PUBLIC_SITE_URL` في الـ Preview Deployments:** **Decision:** الـ URL بتاع الـ Preview نفسه (`NEXT_PUBLIC_VERCEL_URL`)، والـ Production بس هو اللي عليه الـ Domain النهائي.
- **Notes:** معتمدة على كل الـ Tasks اللي قبلها. خطوات الـ Account والـ DNS محتاجة تعملها إنت بإيدك (Login و Payment)، والـ Agent بيجهز الباقي.
