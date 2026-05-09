# AGENTS.md

Huong dan nay ap dung cho toan bo repo, tru khi co `AGENTS.md` sau hon trong thu muc con.

## Muc tieu repo

Day la template full-stack theo huong agent-first. Moi thay doi phai uu tien:

- de doc
- de verify
- de mo rong
- it phu thuoc ngam

## Kien truc mac dinh

- `apps/web`: frontend `Next.js`
- `apps/api`: backend `NestJS`
- `packages/ui`: UI dung chung
- `packages/config`: shared config, constants, helpers khong phu thuoc framework
- `docs/`: kien truc, runbook, issue/session templates, va skill base cho agent

## Thu tu doc truoc khi sua code

1. `README.md`
2. `docs/architecture.md`
3. `docs/github-operations.md`
4. `docs/agent-skills.md`
5. `AGENTS.md` trong scope sap sua

## Quy tac lam viec mac dinh

- Luon xac dinh pham vi sua: `web`, `api`, `packages`, hay `docs`.
- Uu tien sua dung tang: UI o web, business o api, schema o prisma, docs o `docs/`.
- Neu thay doi contract API, phai cap nhat docs, validation, test, va neu can thi versioning plan.
- Neu thay doi schema DB, phai cap nhat `schema.prisma`, migration/seed plan, va tai lieu lien quan.
- Neu task mo ho, chot gia dinh ro rang trong phan handoff.
- Chay validation nho nhat co the truoc, sau do moi mo rong.
- Neu task bat dau tu y tuong hoac feature moi, uu tien lap duong dan `idea -> PRD -> issue -> session`.
- Moi task co tac dong thuc thi nen co session note trong `docs/sessions/`.
- Moi feature/bug/task nen co trace toi issue va neu co thi toi session note va PR.

## Skill operating model

- `planner/orchestrator`: lam ro spec, tach backlog, cap nhat session state
- `web specialist`: UI, route, form, UX, data fetching boundary
- `api specialist`: auth, service, DTO, Prisma, contract
- `review specialist`: review rui ro, regression, missing tests
- `qa specialist`: verification plan, test cases, acceptance evidence

## Skill files phai uu tien

- Discovery: `docs/skills/discovery.md`
- Planning va backlog: `docs/skills/planning.md`
- Web implementation: `docs/skills/implementation-web.md`
- API implementation: `docs/skills/implementation-api.md`
- Review: `docs/skills/review.md`
- QA: `docs/skills/qa.md`
- Release/handoff: `docs/skills/release.md`
- Production readiness: `docs/skills/production-readiness.md`
- Upstream skill mapping: `docs/references/agent-skills-upstream.md`

## Lenh mac dinh

- Cai dat: `pnpm install`
- Chay local: `pnpm dev`
- Build: `pnpm build`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Test: `pnpm test`
- Security audit: `pnpm audit`
- Prisma generate: `pnpm db:generate`
- Prisma migrate: `pnpm db:migrate`

## Dinh nghia hoan thanh

Mot task duoc xem la xong khi:

- Sua dung tang va dung scope
- Khong tao side effect vo tinh sang package khac
- Co command verify phu hop
- Neu task production-facing, qua `production-readiness` gate hoac ghi ro gap
- Co note ro neu con no ky thuat, rui ro, hoac buoc tiep theo
- Tai lieu duoc cap nhat neu thay doi anh huong cach van hanh hoac kien truc

## Dieu khong nen lam

- Khong de business logic trong component UI hoac controller
- Khong hard-code secrets, URL, role IDs, feature flags
- Khong sua nhieu tang cung luc neu chua can thiet
- Khong tao helper "god file" dung cho moi noi
- Khong them dependency moi neu van co the tan dung stack san co

## Cach ung xu voi task lon

Neu task can sua o nhieu vung, chia theo trinh tu:

1. contract
2. schema/data
3. backend logic
4. frontend integration
5. test va docs

## Nguon su that

- Quy tac repo: `AGENTS.md`
- Kien truc tong quan: `docs/architecture.md`
- Van hanh GitHub va traceability: `docs/github-operations.md`
- Ky nang nen va prompt mau: `docs/agent-skills.md`
- Huong dan su dung repo: `docs/usage/README.md`
- Templates van hanh: `docs/templates/*.md`
