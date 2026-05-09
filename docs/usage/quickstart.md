# Quickstart

Huong dan nay dua repo tu fresh clone den local runnable.

## Yeu cau

- Node.js `>=22`
- pnpm `>=9.12`
- Docker Desktop neu can PostgreSQL/Redis local
- GitHub CLI tuy chon neu thao tac issue/PR tu terminal

Kiem tra nhanh:

```bash
node --version
pnpm --version
docker --version
```

## Cai dat lan dau

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:generate
pnpm dev
```

Tren PowerShell co the dung:

```powershell
Copy-Item .env.example .env
```

## Endpoint local

| Dich vu    | URL                                | Ghi chu                     |
| ---------- | ---------------------------------- | --------------------------- |
| Web        | `http://localhost:3000`            | Next.js App Router          |
| API health | `http://localhost:3001/api/health` | Kiem tra API process        |
| API docs   | `http://localhost:3001/api/docs`   | Swagger                     |
| PostgreSQL | `localhost:5432`                   | Bind localhost trong Docker |
| Redis      | `localhost:6379`                   | Bind localhost trong Docker |

## Lenh co ban

```bash
pnpm dev
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```

## Dung local stack

```bash
docker compose down
```

Neu muon xoa data local:

```bash
docker compose down -v
```

## Khi nao can DB local

- Can migration Prisma
- Can auth/session/data flow
- Can test integration voi PostgreSQL hoac Redis

Khong can DB local cho:

- Sua UI tinh
- Sua docs
- Unit test khong cham DB
- Lint/typecheck package thuan TypeScript

## Check thanh cong

Repo san sang khi cac lenh sau xanh:

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```
