# AGENTS.md

Huong dan nay ap dung cho `apps/api`.

## Muc tieu tang api

API nay la noi chua:

- business logic
- auth/authz
- validation boundary
- database orchestration

Controller mong, service day du, schema ro rang.

## Skill nen dung

- Discovery: `docs/skills/discovery.md`
- Planning neu doi contract/schema: `docs/skills/planning.md`
- Implementation chinh: `docs/skills/implementation-api.md`
- QA truoc handoff: `docs/skills/qa.md`

## Quy tac thuc hien

- Moi domain co `module`, `controller`, `service`, `dto`, va neu can thi `repository`.
- Khong de business logic dang ke trong controller.
- Validation phai o boundary vao: DTO, pipe, schema, hoac guard.
- Prisma khong nen bi goi truc tiep tu qua nhieu noi; uu tien mot access pattern on dinh theo domain.
- Errors phai map ro thanh HTTP semantics.
- Neu thay doi endpoint, cap nhat OpenAPI/Swagger docs.
- Neu thay doi data shape, cap nhat Prisma schema va tai lieu lien quan.

## Auth va security

- Tach rieng auth module
- Khong hard-code secrets
- Guard, decorator, va role naming phai nhat quan
- Input user phai duoc sanitize/validate truoc khi xu ly

## Testing de xuat

- `unit`: service va helper
- `integration`: module hoac endpoint quan trong
- `e2e`: login, refresh token, user permissions, checkout/payment flow neu co

## Dinh nghia hoan thanh

- Contract ro rang
- Validation boundary day du
- Business logic nam o service
- Test phu hop voi muc do rui ro
- Docs duoc cap nhat neu endpoint/schema thay doi
- Session note va trace issue/PR duoc cap nhat neu task bat dau tu backlog item
