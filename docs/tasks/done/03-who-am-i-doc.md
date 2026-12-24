# Task 03: Who Am I Doc

> تمهيد لـ Phase 2 (Data Layer) في `docs/portfolio.md`

## Status

| البند | القيمة |
| --- | --- |
| **Status** | 🟢 Done |
| **Implemented** | ✅ Yes |
| **Code Review** | ⏭️ Skipped (Docs بس، وبطلب منك) |
| **Merged** | ✅ Yes |
| **Created** | 2026-12-24 |
| **Started** | 2026-12-24 |
| **Implemented On** | 2026-12-24 |
| **Reviewed On** | — |
| **Merged On** | 2026-12-24 |
| **Branch** | `task/03-who-am-i-doc` |

### Status History

| التاريخ | الحالة | ملاحظات |
| --- | --- | --- |
| 2026-12-24 | 🟡 To Do | اتكتبت التاسك |
| 2026-12-24 | 🔵 In Progress | بدأنا التنفيذ، واتضافت الصورة الشخصية `data/images/yahya.jpeg` |
| 2026-12-24 | 🟣 Implemented | الـ Docs اتحدثت، والـ Lint والـ Build والـ Dev عدّوا |
| 2026-12-24 | 🟢 Done | اتعملها Merge على main واتنقلت لـ done/ (من غير Code Review بطلبك) |

## What is the problem?

ضفنا ملف جديد `docs/who-am-i.md` فيه كل بياناتي الشخصية: الـ Profile، والـ Skills، والـ Experience، والـ Consultations، والـ Projects، والـ Contact، والصور. الملف ده هيبقى المصدر الوحيد اللي ملفات `data/` بتتبني منه في Phase 2.

بس الملف لسه Untracked في Git، ومش متسجل في أي مكان في الـ Docs:

- مش موجود في الـ Folder Structure في `docs/portfolio.md` (section 4).
- مفيش قرار مكتوب إنه الـ Source of Truth للمحتوى، وإن `data/` بتتبني منه.
- الـ To-Do بتاع Phase 2 مش بيشاور عليه.
- `AGENTS.md` مش بيقول للـ Agents إن البيانات الشخصية تيجي منه بس.

وكمان فيه حاجات في الملف مش متطابقة مع الـ Data Models (section 5)، ولازم تتسجل عشان Phase 2 متتفاجئش بيها.

## Why is it a problem?

- لو الملف مش متسجل، أي Agent أو أنا بعد فترة ممكن يكتب محتوى `data/` من دماغه أو يخترع تواريخ وأرقام، وده بالظبط اللي الملف معمول عشان يمنعه.
- Phase 2 معتمدة عليه بالكامل. من غير ما نسجل الفروقات بينه وبين الـ Data Models، هنكتشفها في نص الـ Implementation.
- القاعدة في `docs/portfolio.md` إن أي Folder أو Convention جديد يتكتب في الـ Structure والـ Decisions.

## How should it be achieved?

التاسك دي Docs بس، مفيش كود.

### 1. Commit الملف نفسه

```bash
git add docs/who-am-i.md
git commit -m "docs: add who-am-i.md as the source for personal content"
```

### 2. تحديث الـ Folder Structure في `docs/portfolio.md` (section 4)

نضيف سطر جوه `docs/`:

```
├── docs/
│   ├── portfolio.md          # الملف ده
│   ├── who-am-i.md           # بياناتي الشخصية: مصدر محتوى data/
│   ├── nextjs-best-practices.md  # مرجع الـ Code Review
│   └── tasks/{todo,done}/    # ملفات الـ Tasks
```

### 3. قرار جديد في section 4

نضيف تحت **قرارات:**

- `docs/who-am-i.md` هو المصدر الوحيد للبيانات الشخصية. ملفات `data/` بتتبني منه، وأي تعديل في المحتوى يحصل فيه الأول وبعدين في `data/`.
- ممنوع نخترع أي تاريخ أو رقم أو شركة أو Link مش مكتوب فيه، وأي حاجة مكتوب عليها TODO نسأل عليها.

### 4. تحديث Phase 2 في الـ To-Do List (section 10)

نضيف أول بند في Phase 2:

- [ ] مطابقة `docs/who-am-i.md` مع الـ Data Models وحل الفروقات (شوف الخطوة 6)

### 5. تحديث `AGENTS.md`

نضيف سطر في section **Project**:

> Personal content (profile, skills, work, contact) lives in [`docs/who-am-i.md`](docs/who-am-i.md). Build `data/` from it only, never invent facts, and ask about anything marked TODO.

### 6. تسجيل الفروقات مع الـ Data Models

دي حاجات لاحظناها وهتتحل في Phase 2، مش في التاسك دي. نكتبها في الـ Implementation Notes عشان تبقى Input لتاسك الـ Data Layer:

- **Skill Categories:** الملف فيه `Architecture`، والـ Type فيه `frontend | backend | tools | soft` بس. الملف نفسه بيقول نسأل قبل ما نضيفها.
- **`Work.description`:** الـ Type محتاجه لصفحة التفاصيل، والملف فيه `Summary` و `Highlights` بس.
- **`Work.links`:** الـ Type شكله `{ live, repo, caseStudy }`، والملف فيه URLs عادية (موقع، YouTube Playlist، YouTube Video).
- **`Work.techStack`:** إجباري في الـ Type، ومش موجود في Yehia Tech (Experience) ولا Kalam Fel Barmaga ولا Breadfast.
- **`Work.company`:** Andela شغالة مع Client (Truepill)، والـ Type مفيهوش مكان للـ Client.
- **`Work.period`:** فيه قيم مش تواريخ صافية زي `Jul 2026 (launch)` و `TODO`.
- **TODOs مفتوحة:** الإيميل، والتليفون، وصور المشاريع، وتاريخ بداية البودكاست.

### 7. التحقق (Definition of Done)

- [x] `docs/who-am-i.md` متعمله Commit
- [x] الـ Folder Structure في `docs/portfolio.md` فيه `who-am-i.md`
- [x] قرار الـ Source of Truth مكتوب في section 4
- [x] Phase 2 فيها بند المطابقة
- [x] `AGENTS.md` بيشاور على `docs/who-am-i.md`
- [x] الفروقات مع الـ Data Models متسجلة في الـ Implementation Notes
- [x] `npm run lint` بيعدي من غير Errors
- [x] `npm run build` بيعدي من غير Errors
- [x] `npm run dev` شغال، والصفحات الموجودة بتشتغل من غير Errors في الـ Terminal أو الـ Browser Console

## Implementation Notes

اللي حصل فعلاً وقت التنفيذ (2026-12-24):

- **الصورة الشخصية:** اتضافت `data/images/yahya.jpeg`، و `docs/who-am-i.md` بقى بيشاور عليها في الـ Avatar وفي section الصور. اتمسح `data/images/.gitkeep` لأن الفولدر بقى فيه ملف حقيقي.
- **`docs/portfolio.md`:** اتضاف `who-am-i.md` للـ Folder Structure، واتضاف قراري الـ Source of Truth ومنع اختراع المعلومات في section 4، واتضاف في Phase 2 بند متعلّم (الملف والصورة) وبند مفتوح (المطابقة مع الـ Data Models).
- **`AGENTS.md`:** اتضاف سطر في section **Project** بيشاور على `docs/who-am-i.md`.
- **الفروقات مع الـ Data Models:** متسجلة في الخطوة 6 زي ما هي، وهتتحل في تاسك الـ Data Layer. الـ Avatar اتشال من الـ TODOs.
- **Code Review:** اتعدّى بطلبك لأن التاسك Docs بس.

## Open questions / Notes

- **اسم الملف:** **Decision:** يفضل `who-am-i.md` (Kebab-case زي باقي ملفات `docs/`).
- **الفروقات مع الـ Data Models:** **Decision:** نسجلها بس، ونحلها في تاسك الـ Data Layer.
- **`AGENTS.md`:** **Decision:** اتضاف السطر اللي بيشاور على الملف.
