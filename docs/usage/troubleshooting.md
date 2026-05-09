# Troubleshooting

Huong dan xu ly loi thuong gap khi dung repo.

## `pnpm install` fail

Thu:

```bash
pnpm --version
node --version
pnpm store prune
pnpm install
```

Neu CI fail do lockfile:

```bash
pnpm install
```

Commit `pnpm-lock.yaml` sau khi dependency hop le.

## Web khong len

Kiem tra:

```bash
pnpm --filter @template/web dev
```

Neu port 3000 bi dung:

- Tat process dang dung port.
- Hoac doi script dev tam thoi sang port khac.

## API khong len

Kiem tra env:

```bash
cp .env.example .env
pnpm --filter @template/api dev
```

API can:

- `JWT_ACCESS_SECRET` dai toi thieu 32 ky tu
- `JWT_REFRESH_SECRET` dai toi thieu 32 ky tu
- `DATABASE_URL` hop le

## DB/Redis khong len

```bash
docker compose ps
docker compose logs postgres
docker compose logs redis
docker compose up -d
```

Neu data local hong:

```bash
docker compose down -v
docker compose up -d
```

## Prisma generate fail

Kiem tra:

```bash
pnpm db:generate
```

Neu schema sai, doc loi dau tien trong `apps/api/prisma/schema.prisma`.

## Typecheck web fail voi `.next/types`

Chay:

```bash
pnpm --filter @template/web typecheck
```

Script web se chay `next typegen` truoc `tsc`.

## Audit fail

```bash
pnpm audit
pnpm why <package>
```

Huong xu ly:

- Update package truc tiep.
- Them `pnpm.overrides` cho transitive dependency neu co patch.
- Tao issue neu advisory chua co patch.

## CI fail nhung local xanh

Kiem tra:

- Node/pnpm version
- Lockfile da commit chua
- Env can thiet trong CI
- Path case-sensitive tren Linux runner
- Workflow permissions

## Khi bi ket

Tao session note co:

- Command da chay
- Loi day du
- Gia thuyet da thu
- File nghi ngo
- Next step de nguoi/agent khac tiep tuc
