# AGENTS.md

Huong dan nay ap dung cho `apps/web`.

## Muc tieu tang web

Frontend nay phuc vu trai nghiem nguoi dung, khong chua business logic cot loi. Moi thay doi nen uu tien:

- render nhanh
- typed data flow
- UI de tai su dung
- it Client Component nhat co the

## Skill nen dung

- Discovery: `docs/skills/discovery.md`
- Planning neu co contract doi: `docs/skills/planning.md`
- Implementation chinh: `docs/skills/implementation-web.md`
- QA truoc handoff: `docs/skills/qa.md`

## Quy tac thuc hien

- Mac dinh dung `Server Components`.
- Chi tao `Client Component` khi can state UI, browser APIs, form interaction, hoac event handlers.
- Tach `page`, `layout`, `components`, `features`, `lib` ro rang.
- Moi request den backend nen di qua mot lop client typed, khong `fetch` tung noi mot.
- Validation form dung `Zod`.
- Server state uu tien `TanStack Query` neu can cache/phuc hoi tren client.
- Loading/error/empty state la mot phan cua feature, khong xem la phu.

## Design va UI

- Uu tien design system trong `packages/ui`.
- Khong copy component hoc lenh duoi dang "one-off" neu no co the tai su dung.
- Neu thay doi visual lon, phai ghi ro anh huong responsive va accessibility.
- Form phai co label, helper text, error state, va keyboard support.

## Testing de xuat

- Component logic: `Vitest` + `Testing Library`
- Luong quan trong: `Playwright`
- Contract voi API: mock typed hoac test qua boundary ro rang

## Dinh nghia hoan thanh

- UI dung voi use case
- Co loading/error state hop ly
- Khong lam vo typed boundary
- Co test neu thay doi logic hoac flow quan trong
- Session note va docs duoc cap nhat neu flow hoac contract thay doi
