# Production Readiness Skill

Skill nay dung khi repo, feature, hoac release can dat chuan production thay vi chi chay duoc tren may dev.

## Nguon tham khao

Duoc tong hop tu skill base hien co trong repo va cac workflow phu hop trong
`addyosmani/agent-skills`:

- `spec-driven-development`
- `planning-and-task-breakdown`
- `incremental-implementation`
- `test-driven-development`
- `api-and-interface-design`
- `security-and-hardening`
- `ci-cd-and-automation`
- `shipping-and-launch`
- `frontend-ui-engineering`
- `source-driven-development`

Upstream: https://github.com/addyosmani/agent-skills

## Khi nao dung

- Tao product moi tu y tuong mo ho
- Chuan bi base repo cho team hoac agent khac dung lai
- Trien khai auth, billing, payment, data nhay cam, external integrations
- Truoc khi merge feature co contract, schema, infra, hoac UX quan trong
- Truoc khi release ra production

## Quy trinh

1. **Define**
   - Chot problem, user, non-goals, acceptance criteria.
   - Neu y tuong con mo, tao idea brief hoac PRD truoc khi code.

2. **Design Contract**
   - Xac dinh API, data model, env vars, permissions, error semantics.
   - Moi boundary nhan input tu user/network phai co validation.

3. **Implement Incrementally**
   - Lam theo vertical slice nho.
   - Mac dinh fail closed cho config, auth, permission, va feature flag.
   - Khong hard-code secret, URL, role, tenant, hoac environment-specific value.

4. **Prove**
   - Chay tu hep den rong: unit -> integration -> e2e/manual runtime.
   - Moi fix bug phai co regression guard neu hop ly.
   - Moi UI quan trong phai co loading, empty, error, keyboard path.

5. **Harden**
   - Kiem tra OWASP co ban: auth, access control, injection, secrets, CORS, headers.
   - Kiem tra dependency audit va workflow permissions.
   - Kiem tra logging khong ro ri PII/secrets.

6. **Ship**
   - Co rollout/rollback note cho thay doi rui ro.
   - Co migration plan neu doi schema hoac contract.
   - Co acceptance evidence trong PR/session note.

## Minimum Gate

Truoc handoff, phai co ket qua cho:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```

Neu mot lenh khong the chay, handoff phai ghi ro ly do, rui ro, va buoc tiep theo.

## Red Flags

- "Se them test sau"
- Config production co default secret hoac credential dev
- Endpoint moi khong co validation boundary
- Migration khong co rollback/backfill note
- UI flow khong co error/empty/loading state
- CI xanh nhung khong build dung app se deploy
- Workflow GitHub co write permission rong hon viec can lam

## Output mong doi

- Scope va acceptance criteria ro
- Code chay duoc qua quality gate
- Risk con lai duoc ghi ro
- Docs/session/ADR duoc cap nhat khi doi contract, schema, architecture, hoac operating model
