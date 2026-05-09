# Development Workflow

Workflow nay giup team va agent sua code theo tung lat mong, co traceability va
co bang chung verify.

## Truoc khi code

1. Xac dinh scope: `web`, `api`, `packages`, `docs`, `infra`, hay `workflow`.
2. Doc file `AGENTS.md` trong scope lien quan.
3. Neu task mo ho, tao hoac cap nhat task brief.
4. Neu task den tu backlog, link issue vao session note.
5. Neu doi API/schema/security, xem `production-readiness.md`.

## Flow feature

1. Chot acceptance criteria.
2. Xac dinh contract: UI state, API request/response, schema, permissions.
3. Implement backend boundary truoc neu frontend phu thuoc contract.
4. Implement frontend qua typed client/boundary.
5. Them test theo muc rui ro.
6. Cap nhat docs neu behavior, contract, schema, hoac operating model doi.
7. Chay quality gates va ghi evidence vao PR/session note.

## Flow bug

1. Reproduce loi.
2. Localize vung gay loi.
3. Viet regression test neu hop ly.
4. Sua nho nhat co the.
5. Chay gate lien quan, sau do gate tong neu production-facing.
6. Ghi root cause va residual risk.

## Flow refactor

1. Ghi ro behavior nao phai giu nguyen.
2. Chay test truoc refactor neu co.
3. Refactor tung buoc nho.
4. Khong doi contract neu task chi la refactor.
5. Neu phat hien need thay doi behavior, tach task moi.

## Them API endpoint

1. Tao module/controller/service/dto theo `apps/api/AGENTS.md`.
2. Validate input tai boundary.
3. Map error thanh HTTP semantics ro rang.
4. Cap nhat Swagger/OpenAPI.
5. Them unit/integration test tuy muc rui ro.

## Them Web route/feature

1. Mac dinh dung Server Components.
2. Client Component chi khi can state, event, browser API, form interaction.
3. UI phai co loading, empty, error state neu co data.
4. Form dung validation schema.
5. Accessibility: label, focus, keyboard path, contrast.

## Them shared package API

1. Khong import nguoc tu `apps/*`.
2. Public API nho, ro, co README.
3. Them test cho helper logic.
4. Cap nhat changelog noi bo hoac docs neu API dung chung doi.

## Handoff tot

Handoff nen co:

- Files/scope da sua
- Commands da chay
- Acceptance criteria da chung minh
- Risk con lai
- Next step neu co
