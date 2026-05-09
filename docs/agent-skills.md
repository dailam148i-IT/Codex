# Agent Skills Base

Tai lieu nay la index cho `skill base` cua repo. Muc tieu la giup agent lam viec nhu mot doi ky su nho: co ngu canh, co quy trinh, co handoff, va co cach verify.

## Operating model

- `planner/orchestrator`: chot spec, tach backlog, cap nhat session va giu traceability
- `specialist/web`: implement UI, route, form, client state boundary
- `specialist/api`: implement service, auth, schema, contract
- `specialist/review`: tim regression risk, behavioral gap, missing tests
- `specialist/qa`: chot verification, acceptance evidence, release readiness

## Skill index

- Discovery: `docs/skills/discovery.md`
- Planning va backlog: `docs/skills/planning.md`
- Web implementation: `docs/skills/implementation-web.md`
- API implementation: `docs/skills/implementation-api.md`
- Review: `docs/skills/review.md`
- QA: `docs/skills/qa.md`
- Release va handoff: `docs/skills/release.md`
- Production readiness: `docs/skills/production-readiness.md`
- Upstream mapping: `docs/references/agent-skills-upstream.md`

## Cach dung

1. Bat dau bang `discovery`
2. Neu task chua ro scope hoac doi contract, chuyen sang `planning`
3. Chon `implementation-web` hoac `implementation-api` theo vung tac dong
4. Ket thuc bang `review`, `qa`, va `release`

## Skill composition de xuat

- Task nho: `discovery -> implementation -> qa -> release`
- Task vua: `discovery -> planning -> implementation -> qa -> release`
- Task lon: `discovery -> planning -> web/api split -> review -> qa -> release`
- Production task: `discovery -> planning -> implementation -> production-readiness -> release`

## Prompt framework ngan

```text
Context:
- Business goal:
- Scope cua phien nay:
- Constraints:
- References:

Instructions:
1. Doc skill phu hop truoc khi lam.
2. Giu dung scope va traceability.
3. Cap nhat session note neu co thay doi thuc thi.
4. Bao cao verification va risk con lai.
```
