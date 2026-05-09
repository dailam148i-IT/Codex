# Security And Compliance

Huong dan nay la baseline. Neu san pham xu ly payment, healthcare, finance,
government, hoac data nhay cam, can security review rieng.

## Threat model nho truoc khi build

Hoi nhanh:

- Ai co the goi endpoint nay?
- Input nao den tu user/network?
- Data nao la PII hoac secret?
- Ai duoc xem/sua/xoa data?
- Neu token/DB/log leak thi hau qua la gi?
- Co webhook/external integration nao can verify signature?

## Auth va session

- Khong luu raw refresh token.
- Refresh token nen hash, rotate, revoke duoc.
- Access token ngan han.
- Permission check nam o API, khong chi o UI.
- Role/permission naming nhat quan.
- Admin actions nen co audit log.

## Input validation

- API input validate bang DTO/pipe/schema.
- Khong tin query/body/header/cookie tu client.
- File upload can gioi han type, size, scan policy, storage boundary.
- External webhook validate signature va timestamp.

## CORS va headers

- Production CORS chi allow domain can thiet.
- API dung Helmet.
- Khong expose `x-powered-by`.
- Cookie neu dung phai co `httpOnly`, `secure`, `sameSite` phu hop.

## Data va logging

- Log khong chua password, token, cookie, secret, card data.
- PII can data retention policy.
- Export/delete user data can audit.
- Backup/restore phai duoc test voi data production-like neu co.

## Dependency security

Chay:

```bash
pnpm audit
```

Neu co advisory:

1. Update dependency truc tiep neu co patch.
2. Dung `pnpm.overrides` cho transitive dependency neu hop ly.
3. Neu chua co patch, ghi mitigation va tao follow-up issue.

## Compliance readiness

Cho san pham enterprise, can bo sung:

- Data classification
- Access review
- Audit logs
- Incident response runbook
- Backup and restore runbook
- DPA/SOC2/GDPR mapping neu can
