# HR Management Demo Prompt Playbook

File nay la chuoi prompt mau de tao demo du an quan ly nhan su tu luc khoi tao
den deploy. Co the dung cho repo hien tai voi `Next.js + NestJS`, hoac dieu
chinh sang `Nuxt.js + API` neu team chon Vue ecosystem.

## Cach dung

- Chay tung prompt theo thu tu.
- Sau moi prompt, yeu cau agent ghi ro files da sua, commands da chay, risk con
  lai.
- Neu ket qua prompt truoc chua dat, sua hoac hoi lai truoc khi sang prompt sau.
- Neu dung repo nay, uu tien stack mac dinh: `apps/web` Next.js, `apps/api`
  NestJS, PostgreSQL, Redis, Prisma.
- Neu muon Nuxt.js, dung prompt 03B de tao ADR doi frontend stack truoc khi code.

## Bien chung de thay vao prompt

```text
PROJECT_NAME = PeopleOps Demo
PRODUCT_TYPE = HR management system
PRIMARY_USERS = HR Admin, Manager, Employee
DEFAULT_STACK = Next.js + NestJS + PostgreSQL + Redis + Prisma
ALT_STACK = Nuxt.js + NestJS/API + PostgreSQL + Redis + Prisma
REPO_ROOT = D:\Manhinh\CodeX
```

## Prompt 00 - Repo orientation

```text
Doc README.md, AGENTS.md, docs/architecture.md, docs/usage/README.md,
docs/skills/production-readiness.md.

Muc tieu: hieu base repo hien tai de lam demo PROJECT_NAME.
Chua code.

Output mong doi:
- Tom tat stack hien tai.
- Cac folder se dung cho web, api, shared config, docs.
- Cac quality gates phai chay truoc handoff.
- Rui ro neu bien repo nay thanh demo quan ly nhan su.
```

## Prompt 01 - Product idea brief

```text
Dung discovery skill.

Tao idea brief cho PROJECT_NAME: PRODUCT_TYPE phuc vu PRIMARY_USERS.
Demo can the hien tinh chuyen nghiep nhung van gon de build nhanh.

Hay tao file docs/ideas/peopleops-demo.md theo template docs/templates/idea-brief.md.

Can bao gom:
- Problem
- Target users
- Core workflows
- Non-goals
- Success metrics
- Key risks
- Open questions

Chua code app.
Verification: pnpm format.
```

## Prompt 02 - PRD production-minded

```text
Dung planning skill va production-readiness skill.

Tu docs/ideas/peopleops-demo.md, tao PRD cho PROJECT_NAME tai
docs/prd/peopleops-demo.md.

PRD phai bao gom:
- Objective
- Personas: HR Admin, Manager, Employee
- Scope MVP
- Out of scope
- User journeys
- Data touchpoints
- Permission matrix
- Acceptance criteria
- Security/privacy notes
- Rollout plan
- Test strategy

Chua code app.
Verification: pnpm format.
```

## Prompt 03A - Architecture plan for Next.js

Dung prompt nay neu giu stack mac dinh cua repo.

```text
Dung documentation-and-adrs style trong docs/templates/adr.md.

Tao ADR docs/adr/peopleops-next-nest-architecture.md cho demo PROJECT_NAME
voi stack:
- Next.js in apps/web
- NestJS in apps/api
- PostgreSQL + Prisma
- Redis reserved for session/cache/rate limit
- packages/ui for reusable UI
- packages/config for env/schema/shared constants

ADR phai noi ro:
- Ly do chon Next.js cho dashboard HR
- Module boundary web/api/packages
- Auth va permission direction
- Data model direction
- Testing/deployment implications
- Alternatives considered: Nuxt.js, monolith Next-only, serverless-only

Chua code app.
Verification: pnpm format.
```

## Prompt 03B - Architecture plan for Nuxt.js alternative

Dung prompt nay neu muon demo Nuxt.js thay cho Next.js. Khong chay 03A va 03B
cung luc.

```text
Dung documentation-and-adrs style trong docs/templates/adr.md.

Muc tieu: danh gia va de xuat cach thay apps/web Next.js bang Nuxt.js cho
PROJECT_NAME, trong khi giu API NestJS/PostgreSQL/Prisma.

Tao ADR docs/adr/peopleops-nuxt-nest-architecture.md.

ADR phai bao gom:
- Ly do chon Nuxt.js/Vue ecosystem
- Migration steps tu apps/web hien tai sang apps/web-nuxt hoac thay apps/web
- Folder structure de xuat
- Typed API client strategy
- Testing strategy
- Deployment notes
- Tradeoffs so voi Next.js

Chua code migration neu user chua approve.
Verification: pnpm format.
```

## Prompt 04 - Backlog issue plan

```text
Dung planning-and-task-breakdown approach.

Doc docs/prd/peopleops-demo.md va ADR da chon.
Tao docs/sessions/<today>-peopleops-backlog-plan.md theo
docs/templates/session-note.md.

De xuat backlog gom 8-12 issues nho cho MVP:
- Auth and role foundation
- Employee directory
- Department and position management
- Employee profile detail
- Leave request workflow
- Attendance summary
- HR dashboard metrics
- Audit log direction
- Seed/demo data
- Deployment readiness

Moi issue de xuat phai co:
- title
- type/area/priority/risk labels
- allowed scope
- acceptance criteria
- verification commands

Chua code app.
Verification: pnpm format.
```

## Prompt 05 - Data model and Prisma schema

```text
Dung API implementation skill va production-readiness skill.

Implement data model MVP cho PROJECT_NAME trong apps/api/prisma/schema.prisma.

Entities can co:
- User
- Session
- Employee
- Department
- Position
- LeaveRequest
- AttendanceRecord
- AuditLog

Yeu cau:
- Khong luu raw refresh token.
- Employee link duoc voi User neu co account.
- LeaveRequest co status flow: PENDING, APPROVED, REJECTED, CANCELLED.
- AttendanceRecord co ngay, checkIn, checkOut, status.
- AuditLog co actorId, action, targetType, targetId, metadata, createdAt.
- Them index hop ly cho employee, department, leave status, attendance date.

Cap nhat docs/prd/peopleops-demo.md neu data contract thay doi dang ke.
Chay:
- pnpm db:generate
- pnpm lint
- pnpm typecheck
- pnpm test

Output: files changed, migration risk, next step.
```

## Prompt 06 - API module foundation

```text
Dung API implementation skill.

Tao module foundation trong apps/api/src/modules cho PROJECT_NAME:
- employees
- departments
- leave-requests
- attendance
- audit-log

Trong slice nay chi can:
- module/controller/service skeleton
- DTO validation cho create/update/list query mau
- in-memory placeholder hoac service stubs neu Prisma service chua co
- Swagger tags
- unit tests cho validation/service behavior don gian

Khong implement auth full neu chua co issue rieng.
Khong de business logic trong controller.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 07 - API real persistence

```text
Dung API implementation skill va production-readiness skill.

Ket noi modules employees/departments/positions voi Prisma persistence.

Scope:
- Tao PrismaService pattern on dinh.
- CRUD employees.
- CRUD departments.
- CRUD positions.
- List employees co filter: departmentId, status, search keyword.
- Error mapping: not found, duplicate, invalid relation.

Acceptance criteria:
- Controller mong.
- Service chua business logic.
- DTO validate input.
- Tests cover service happy path va error path.
- Swagger docs co request/response ro.

Verification:
- pnpm db:generate
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 08 - Web app information architecture

```text
Dung frontend-ui-engineering va planning skill.

Thiet ke information architecture cho dashboard HR trong apps/web.

Tao hoac cap nhat docs/sessions/<today>-peopleops-web-ia.md.

Can bao gom:
- Routes
- Navigation
- Primary screens
- Empty/loading/error states
- Table/filter/search behavior
- Accessibility notes
- Which components belong in packages/ui vs apps/web

Chua code UI neu chua can.
Verification: pnpm format.
```

## Prompt 09A - Build Next.js dashboard shell

Dung prompt nay neu dung Next.js.

```text
Dung Web implementation skill.

Implement dashboard shell cho PROJECT_NAME trong apps/web:
- App layout co sidebar nav va topbar
- Routes:
  - /
  - /employees
  - /employees/[id]
  - /departments
  - /leave
  - /attendance
  - /settings
- Shared UI components neu reusable thi dua vao packages/ui
- Khong dung landing page marketing; first screen la dashboard su dung duoc
- Responsive desktop/mobile
- Keyboard accessible navigation

Dung demo data local neu API client chua san sang.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
Neu co browser tool, mo http://localhost:3000 va chup/kiem tra UI.
```

## Prompt 09B - Build Nuxt.js dashboard shell

Dung prompt nay neu da approve Nuxt.js ADR.

```text
Dung frontend-ui-engineering skill.

Implement Nuxt.js dashboard shell cho PROJECT_NAME theo ADR Nuxt da duoc approve.

Yeu cau:
- Tao structure Nuxt phu hop trong scope da approve.
- Routes:
  - /
  - /employees
  - /employees/[id]
  - /departments
  - /leave
  - /attendance
  - /settings
- Layout co sidebar nav va topbar.
- Demo data local neu API client chua san sang.
- Responsive va keyboard accessible.
- Cap nhat package scripts/CI neu thay doi command.

Verification:
- install/build/lint/typecheck/test commands phu hop voi Nuxt setup
- pnpm build o root neu CI duoc cap nhat
```

## Prompt 10 - Typed API client

```text
Dung API-and-interface-design va Web implementation skill.

Tao typed API client cho web de goi NestJS API.

Yeu cau:
- Khong fetch rai rac trong components.
- Co base URL tu typed env.
- Co error type chuan cho UI.
- Co functions:
  - listEmployees
  - getEmployee
  - createEmployee
  - updateEmployee
  - listDepartments
  - listLeaveRequests
- Tests cho URL construction/error handling neu hop ly.

Neu API chua day du, dung adapter interface de co the mock.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 11 - Employee directory UI

```text
Dung Web implementation skill.

Implement Employee Directory:
- Table/list employees
- Search by name/email/employee code
- Filter by department/status
- Empty state
- Loading state
- Error state
- Link to employee detail
- Button create employee neu role HR Admin

Dung typed API client hoac mock adapter da tao.
Khong hard-code business rule trong presentational component.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Browser check route /employees
```

## Prompt 12 - Employee profile detail

```text
Dung Web implementation skill.

Implement Employee Profile Detail:
- Header with employee identity/status
- Tabs/sections: Overview, Job, Contact, Leave, Attendance, Audit
- Edit action placeholder neu chua implement form
- Not found state
- Error state
- Responsive layout

Acceptance:
- /employees/[id] doc duoc data tu typed client/mock.
- UI khong overlap tren mobile.
- Accessibility labels cho tabs/actions.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Browser check /employees/<demo-id>
```

## Prompt 13 - Employee create/edit form

```text
Dung Web implementation skill va API implementation skill neu can.

Implement create/edit employee flow:
- Form fields: fullName, email, phone, department, position, startDate, status
- Validation schema
- Field labels, helper text, error state
- Submit loading state
- Success/error notification
- API error mapping

Security:
- Validate ca frontend va backend.
- Khong tin client-only validation.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Manual/browser form happy path va validation path
```

## Prompt 14 - Departments and positions

```text
Dung API va Web implementation skill.

Implement management cho departments va positions:
- List departments
- Create/update department
- List positions theo department
- Prevent delete neu dang co employees neu scope cho phep
- UI empty/loading/error

Acceptance:
- HR Admin co actions.
- Manager/Employee chi read-only neu auth mock co role.
- Error message ro neu duplicate name.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 15 - Leave request workflow

```text
Dung production-readiness skill vi co workflow va permissions.

Implement leave request MVP:
- Employee tao leave request
- Manager approve/reject
- HR Admin xem tat ca
- Status: PENDING, APPROVED, REJECTED, CANCELLED
- Audit log action khi approve/reject

API:
- DTO validation date range.
- Khong cho endDate truoc startDate.
- Permission boundary ro.

Web:
- List leave requests
- Create request form
- Approve/reject actions
- Empty/loading/error states

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Ghi permission test gap neu auth chua real
```

## Prompt 16 - Attendance summary

```text
Dung API va Web implementation skill.

Implement attendance summary MVP:
- Attendance records per employee
- Monthly summary
- Status: PRESENT, ABSENT, LATE, REMOTE, HOLIDAY
- Filter by month/department
- Dashboard metric cards

Acceptance:
- API list co pagination/filter.
- UI co empty/loading/error state.
- Date/time handling ro timezone assumption.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 17 - Role-based access model

```text
Dung security-and-hardening va API implementation skill.

Implement role-based access foundation:
- Roles: HR_ADMIN, MANAGER, EMPLOYEE
- Decorator/guard pattern cho API
- UI helper de an/hien action theo role nhung API van la source of truth
- Permission matrix doc trong docs/prd/peopleops-demo.md

Neu auth full chua san sang, tao mock auth strategy chi dung cho demo va ghi ro
khong dung production.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Tests cho guard/permission helper
```

## Prompt 18 - Demo data and seed

```text
Dung API implementation skill.

Tao seed/demo data cho PROJECT_NAME:
- 2 departments
- 5 positions
- 12 employees
- 6 leave requests voi status khac nhau
- attendance records cho 1 thang demo
- audit log mau

Yeu cau:
- Seed idempotent neu co the.
- Khong dung email/domain that cua nguoi that.
- Cap nhat README hoac usage docs cach chay seed neu them script.

Verification:
- pnpm db:generate
- seed command
- pnpm lint
- pnpm typecheck
- pnpm test
```

## Prompt 19 - Dashboard metrics

```text
Dung Web implementation skill.

Implement HR dashboard metrics:
- Total employees
- Active employees
- Leave pending
- Attendance today
- Department headcount
- Recent audit activity

Yeu cau:
- First screen la operational dashboard, khong phai marketing hero.
- Data co loading/error/empty.
- Metric cards khong shift layout khi data doi.
- Responsive.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Browser check /
```

## Prompt 20 - Audit logging

```text
Dung security-and-hardening skill.

Implement audit logging direction:
- Service helper recordAuditLog(actorId, action, targetType, targetId, metadata)
- Log create/update/delete employee
- Log approve/reject leave request
- UI read-only audit tab tren employee detail neu scope phu hop

Security:
- Metadata khong chua secret/token.
- Audit log khong sua/xoa qua public API trong MVP.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
```

## Prompt 21 - UX polish and accessibility

```text
Dung frontend-ui-engineering skill.

Review va polish UI PROJECT_NAME:
- Navigation clarity
- Forms labels/helper/errors
- Table empty/loading/error states
- Mobile layout
- Keyboard navigation
- Focus visible
- Color contrast
- Text overflow

Sua cac loi UI/accessibility trong scope apps/web va packages/ui.

Verification:
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- Browser check desktop va mobile viewport neu co browser tool
```

## Prompt 22 - Security hardening pass

```text
Dung security-and-hardening va production-readiness skill.

Review demo PROJECT_NAME voi goc nhin security:
- Secrets/env
- CORS
- Helmet/security headers
- Auth/session/token storage
- Role/access control
- Input validation
- Audit logging
- PII in logs
- Dependency audit
- Docker/local infra exposure

Neu phat hien issue, sua trong scope neu nho; neu lon, tao follow-up issue/task.

Verification:
- pnpm audit
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
Output findings va residual risk.
```

## Prompt 23 - Test strategy and coverage pass

```text
Dung QA va test-driven-development approach.

Review test coverage cho PROJECT_NAME.

Them hoac de xuat tests cho:
- API validation
- Service business rules
- Permission guard
- Web env/client helpers
- Critical UI workflows
- Regression risks

Khong chase coverage % may moc; uu tien risk.

Verification:
- pnpm test
- pnpm typecheck
- pnpm build
Output test gap con lai.
```

## Prompt 24 - CI/CD readiness

```text
Dung ci-cd-and-automation va production-readiness skill.

Review va cap nhat CI/CD cho PROJECT_NAME.

Can dam bao:
- pnpm install --frozen-lockfile
- format/lint/typecheck/test/build/audit
- permissions least privilege
- dependency updates qua Dependabot
- PR guard co acceptance evidence
- No secrets in logs

Neu them deploy workflow, dung environment secrets va manual approval cho production.

Verification:
- pnpm format
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- pnpm audit
```

## Prompt 25 - Staging deployment plan

```text
Dung deployment-and-release guide.

Tao docs/adr/peopleops-deployment-plan.md hoac docs/sessions/<today>-peopleops-deployment-plan.md.

Noi ro deploy plan cho:
- Web hosting option
- API hosting option
- Managed PostgreSQL
- Managed Redis
- Env/secrets
- Migration command
- Health checks
- Smoke tests
- Rollback
- Monitoring/logging

Chua tao secret that.
Chua deploy neu user chua approve platform.

Verification: pnpm format.
```

## Prompt 26 - Production env checklist

```text
Dung configuration-and-secrets va security-and-compliance guide.

Tao checklist production env cho PROJECT_NAME trong docs/usage/peopleops-production-checklist.md.

Can gom:
- Required env vars
- Secret generation commands
- CORS origins
- Database URL
- Redis URL
- Sentry/observability
- Backup/restore check
- Access review
- Audit log review
- Incident contacts

Khong dua secret that vao file.
Verification: pnpm format.
```

## Prompt 27 - Staging deploy execution

Chi dung prompt nay khi user da chon platform va da co credentials/secret manager
san sang.

```text
Dung deployment-and-release skill.

Deploy PROJECT_NAME len staging theo deployment plan da approve.

Rules:
- Khong in secret ra output.
- Khong commit secret.
- Dung environment secret manager cua platform.
- Chay migration an toan.
- Sau deploy, chay smoke tests:
  - web home
  - API /api/health
  - login/auth demo neu co
  - employee list
  - leave request flow neu co

Output:
- URL staging
- Commands da chay
- Smoke test evidence
- Rollback command/path
- Risk con lai
```

## Prompt 28 - Production deploy execution

Chi dung prompt nay sau khi staging xanh va user approve production.

```text
Dung shipping-and-launch va production-readiness skill.

Deploy PROJECT_NAME len production.

Pre-check:
- Staging da smoke test xanh
- Full quality gates xanh
- pnpm audit xanh
- Migration/rollback plan da review
- Production env/secrets set
- Monitoring ready

Rules:
- Khong log secret.
- Khong bo qua failed migration.
- Neu smoke test fail, dung rollout va thuc hien rollback/forward-fix theo plan.

Output:
- Production URL
- Version/commit deployed
- Smoke test evidence
- Monitoring notes
- Rollback path
- Follow-up cleanup
```

## Prompt 29 - Post-launch review

```text
Dung release va review skill.

Lam post-launch review cho PROJECT_NAME.

Output vao docs/sessions/<today>-peopleops-post-launch.md:
- What shipped
- Evidence
- Incidents/issues
- Metrics observed
- User feedback
- Tech debt
- Security/compliance follow-ups
- Next iteration backlog

Verification: pnpm format.
```

## Prompt 30 - Cleanup and handoff

```text
Dung release skill.

Chuan bi handoff cuoi cho PROJECT_NAME.

Can bao gom:
- Product summary
- Architecture summary
- How to run local
- How to test
- How to deploy
- Known gaps
- Next recommended issues
- Demo script cho nguoi thuyet trinh

Cap nhat README/docs neu can.

Verification:
- pnpm format
- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm build
- pnpm audit
```

## Demo script de thuyet trinh

Dung prompt nay khi can tao kich ban demo cho stakeholder.

```text
Tao demo script 7-10 phut cho PROJECT_NAME.

Audience: founder, product owner, engineering lead.
Flow:
1. Mo dashboard.
2. Giai thich headcount/leave/attendance metrics.
3. Tim employee.
4. Mo employee profile.
5. Tao hoac review leave request.
6. Approve/reject voi role manager/HR.
7. Xem audit trail.
8. Noi ve security, quality gates, deploy readiness.

Output can co:
- Script noi
- Click path
- Data demo can co
- Backup plan neu API hoac network fail
```

## Prompt khi bi loi giua chung

```text
Dung debugging-and-error-recovery approach.

Loi hien tai:
<paste error>

Context:
- Prompt dang chay:
- Files vua sua:
- Commands da chay:

Hay:
1. Reproduce neu co the.
2. Localize root cause.
3. Sua nho nhat co the.
4. Them regression guard neu hop ly.
5. Chay lai gate lien quan.
6. Bao cao risk con lai.
```

## Definition of done cho demo nay

Demo PROJECT_NAME duoc xem la san sang khi:

- Web va API chay local.
- Core HR workflows co UI ro rang.
- API input validation co mat o boundary.
- Permission model duoc implement hoac mock co ghi ro gap.
- Seed/demo data san sang.
- Quality gates xanh.
- Audit khong co known vulnerabilities.
- Deployment plan co rollback.
- Handoff docs day du.
