# Configuration And Secrets

Repo dung typed env de fail closed. Config sai phai loi som, truoc khi serve
traffic.

## File local

- `.env.example`: template duoc commit.
- `.env`: local secret, khong commit.
- `.env.local`, `.env.*.local`: local override, khong commit.

Tao local env:

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

## Nguyen tac secret

- Khong commit secret that.
- Khong paste secret vao issue, PR, docs, chat, screenshot.
- Moi environment production/staging co secret rieng.
- JWT access va refresh secret phai khac nhau.
- Rotate secret khi nghi ngo leak.
- Log phai redact token, cookie, password, authorization header.

## Web env

Bien co prefix `NEXT_PUBLIC_` se vao browser bundle. Chi dua gia tri public vao
day.

Dang co:

- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_API_URL`

Khong dua vao `NEXT_PUBLIC_`:

- API keys private
- DB URL
- JWT secret
- Payment secret
- OAuth client secret

## API env

API env duoc validate trong `apps/api/src/config/env.ts`.

Bien quan trong:

- `PORT`
- `API_PREFIX`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `CORS_ORIGIN`
- `DATABASE_URL`
- `REDIS_URL`
- `LOG_LEVEL`
- `SENTRY_DSN`

## Production setup

Truoc deploy:

1. Tao secret trong platform secret manager.
2. Khong dung gia tri `change-me-*`.
3. Set `NODE_ENV=production`.
4. Set `LOG_LEVEL=info` hoac `warn`.
5. Cau hinh CORS origin dung domain production.
6. Kiem tra app boot fail neu thieu env required.

## Multi-tenant va enterprise

Neu san pham co tenant/org:

- Tenant ID khong duoc lay tu client ma khong verify membership.
- Moi query data nhay cam phai scope theo tenant.
- Audit log nen ghi actor, action, target, timestamp, request id.
- Support impersonation neu co phai co approval va audit trail.
