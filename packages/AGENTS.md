# AGENTS.md

Huong dan nay ap dung cho `packages/*`.

## Muc tieu

Shared packages phai:

- framework-agnostic neu co the
- API nho, ro, on dinh
- khong gom business logic cua app cu the

## Skill nen dung

- Discovery: `docs/skills/discovery.md`
- Review khi doi public API: `docs/skills/review.md`
- QA khi doi package dung chung: `docs/skills/qa.md`

## Quy tac

- `packages/ui`: chi chua UI tai su dung, design tokens, utility cho presentational layer
- `packages/config`: config, constants, schemas, helper dung chung
- Khong import nguoc tu `apps/*` vao `packages/*`
- Moi package phai co README ngan noi ro muc dich, public API, va cach dung
- Khi thay doi public API, cap nhat docs hoac changelog noi bo
