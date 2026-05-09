# Product Lifecycle

Repo nay duoc thiet ke de bien y tuong thanh delivery co trace. Dung flow nay
cho SaaS, admin portal, internal tool, marketplace, AI feature, hoac bat ky san
pham production nao.

## Flow chuan

```text
Idea -> PRD -> Issues -> Session -> PR -> Release -> Learn
```

## 1. Idea

Dung khi y tuong con mo, chua ro user, scope, outcome.

Output nen co:

- User/problem
- Gia tri kinh doanh
- Non-goals
- Rui ro
- Gia dinh can validate

Template: `docs/templates/idea-brief.md`

## 2. PRD

Dung khi y tuong da du ro de chot scope.

PRD nen co:

- Objective
- User journey
- Acceptance criteria
- Data touchpoints
- Permission/security notes
- Rollout/risk
- Out of scope

Template: `docs/templates/prd.md`

## 3. Issues

Tach PRD thanh cac issue nho:

- `type:feature` cho user/system feature
- `type:task` cho implementation slice
- `type:bug` cho defect
- `type:chore` cho maintenance

Moi issue nen co area, priority, risk, verification commands.

## 4. Session

Moi phien thuc thi tao session note neu co code/doc thay doi dang ke.

Session note giup agent tiep theo resume ma khong hoi lai:

- Objective
- Input references
- Changes made
- Decisions
- Blockers
- Validation
- Next step

Template: `docs/templates/session-note.md`

## 5. PR

PR phai link:

- Issue
- Session note
- Acceptance evidence

Workflow `pull-request-guard` se bat cac section bat buoc.

## 6. Release

Truoc release production:

- Quality gates xanh
- Migration plan neu co DB/schema
- Rollback plan
- Monitoring/logging plan
- Security review neu co auth/data/external integration
- Release notes noi bo hoac external

## Khi nao can ADR

Tao ADR khi quyet dinh:

- Doi framework, hosting, DB, queue, auth model
- Doi public API hoac data ownership
- Them integration production-critical
- Chap nhan tradeoff lon ve performance/security/chi phi

Template: `docs/templates/adr.md`

## Vi du theo loai san pham

### SaaS

Tap trung som vao auth, organizations, roles, billing, audit logs, onboarding.

### Admin/Internal Tool

Tap trung vao permissions, data table, filters, exports, auditability, recovery.

### Marketplace

Tap trung vao user roles, trust/safety, payments, disputes, notifications.

### AI Feature

Tap trung vao prompt/data boundary, evals, logging co redact, fallback, cost guard.

### Public API Platform

Tap trung vao API contract, versioning, rate limit, docs, auth tokens, deprecation.
