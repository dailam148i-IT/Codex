# Architecture Extension

Huong dan nay giup mo rong repo ma khong lam mat boundary giua web, api, shared
packages, data, va workflow.

## Boundary mac dinh

| Layer          | Path              | Trach nhiem                                           |
| -------------- | ----------------- | ----------------------------------------------------- |
| Web            | `apps/web`        | UI, route, form UX, client/server state boundary      |
| API            | `apps/api`        | Auth, validation, business orchestration, data access |
| UI package     | `packages/ui`     | Reusable presentational components                    |
| Config package | `packages/config` | Shared schemas, constants, helpers framework-agnostic |
| Docs           | `docs`            | Product memory, ADR, PRD, sessions, skills            |

## Them domain backend

De xuat structure:

```text
apps/api/src/modules/<domain>/
|- <domain>.module.ts
|- <domain>.controller.ts
|- <domain>.service.ts
|- dto/
|- repositories/     # neu can
`- tests/
```

Quy tac:

- Controller mong, service chua business logic.
- DTO/pipe/schema validate input.
- Prisma access pattern on dinh theo domain.
- Error map ro thanh HTTP status.
- Swagger cap nhat khi endpoint doi.

## Them feature frontend

De xuat structure:

```text
apps/web/src/features/<feature>/
|- components/
|- lib/
|- queries/
|- schemas/
`- tests/
```

Quy tac:

- Page/layout chi compose.
- Business rule khong nam trong component UI.
- Data fetching di qua typed boundary.
- Moi state quan trong co loading/error/empty.
- Components reusable dua ve `packages/ui` khi co ly do that.

## Them data model

1. Cap nhat `apps/api/prisma/schema.prisma`.
2. Tao migration bang `pnpm db:migrate`.
3. Ghi migration risk trong PR/session.
4. Neu co data cu, ghi backfill/rollback plan.
5. Cap nhat API contract va docs.

## Them background jobs

Khi can jobs:

- Bat dau bang ADR neu job critical.
- Chon queue/runtime ro: Redis-backed queue, cron, managed scheduler.
- Dinh nghia retry, idempotency, poison queue, observability.
- Khong dua long-running work vao request handler.

## Them external integration

Checklist:

- Secret nam trong env/secret manager.
- Timeout va retry co gioi han.
- Webhook co signature verification.
- Request/response duoc validate.
- Log redact PII/token.
- Co sandbox/test mode.

## Khi nao tach package moi

Chi tach package khi:

- Duoc dung boi it nhat 2 apps/packages.
- API co the on dinh trong vong nhieu feature.
- Viec tach giam duplicate hoac giam coupling that su.

Khong tach package chi vi file dang dai.
