# Architecture Overview

Tai lieu nay mo ta du an theo goc nhin de con nguoi va agent cung dung.

## Muc tieu san pham

Template nay phu hop voi SaaS, admin portal, internal tool, marketplace nho, hoac platform co:

- xac thuc nguoi dung
- dashboard
- CRUD theo domain
- permissions
- background jobs trong giai doan sau

## So do tong quan

```text
[Browser]
    |
    v
[Next.js Web]
    |
    v
[NestJS API]
    |
    +--> [PostgreSQL]
    |
    `--> [Redis]
```

## Phan tang

### 1. Presentation

- Thu muc: `apps/web`
- Trach nhiem: route, UI composition, form UX, cache client, SEO, accessibility

### 2. Application/API

- Thu muc: `apps/api`
- Trach nhiem: auth, validation, orchestration, business rules, API contract

### 3. Shared packages

- Thu muc: `packages/ui`, `packages/config`
- Trach nhiem: tai su dung, giam duplicate, giu public API ro rang

### 4. Data

- `PostgreSQL`: source of truth
- `Redis`: cache, session, rate limit, queue coordination neu can

## Luong request mac dinh

1. User thao tac tren `apps/web`
2. Web goi API typed client
3. API validate input
4. Service xu ly business rule
5. Prisma truy cap DB
6. API tra response typed
7. Web render loading/success/error state phu hop

## Quy tac boundary

- Frontend khong biet chi tiet DB
- Backend khong render HTML giao dien
- Packages khong import nguoc tu app
- Schema phai co owner ro rang

## Domain de xuat khi mo rong

```text
apps/api/src/modules/
|- auth/
|- users/
|- profiles/
|- organizations/
|- billing/
`- notifications/
```

```text
apps/web/src/features/
|- auth/
|- profile/
|- dashboard/
|- settings/
`- billing/
```

## Cross-cutting concerns

- Auth: JWT access + refresh, hoac session-based neu uu tien SSR
- Validation: Zod/class-validator tai boundary
- Error handling: mapping ro rang sang HTTP va UI state
- Logging: structured log theo request id
- Observability: Sentry/Axiom/OpenTelemetry tuy do lon du an

## Dinh huong deployment

- Web: Vercel hoac container
- API: container tren Fly.io, Railway, Render, ECS, Kubernetes
- DB: managed PostgreSQL
- Redis: managed Redis

## Checklist khi co feature moi

1. Dinh nghia use case
2. Xac dinh API contract
3. Xac dinh schema data
4. Implement backend
5. Implement frontend
6. Them test va docs

## Repository operating layer

- GitHub Issues va Projects la execution layer cho backlog va trang thai
- `docs/ideas`, `docs/prd`, `docs/adr`, `docs/sessions` la memory layer cho san pham va handoff
- `AGENTS.md` va `docs/skills/*` la behavior layer de agent lam viec nhat quan
