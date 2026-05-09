# Deployment And Release

Huong dan nay mo ta release production-friendly, doc lap voi platform cu the.

## Truoc khi deploy

1. Full quality gate xanh.
2. `pnpm audit` khong co high/critical unresolved.
3. Env production da set trong secret manager.
4. Migration/backfill plan da review.
5. Rollback plan ro.
6. Monitoring/logging/alerting da san sang.
7. Release notes da viet neu user-facing.

## Build artifacts

Web:

```bash
pnpm --filter @template/web build
```

API:

```bash
pnpm --filter @template/api build
pnpm --filter @template/api start
```

Full repo:

```bash
pnpm build
```

## Migration release

Neu co DB migration:

1. Kiem tra migration co backward-compatible khong.
2. Tach deploy code va migration neu rui ro cao.
3. Backfill theo batch neu data lon.
4. Co rollback hoac forward-fix plan.
5. Sau deploy, verify health va query chinh.

## Feature flags

Dung feature flag khi:

- Feature anh huong luong chinh.
- Rollout theo tenant/user cohort.
- Can kill switch.
- Integration ben thu ba chua on dinh.

Flag nen co owner va ngay cleanup.

## Rollout

Thu tu de xuat:

1. Deploy staging.
2. Smoke test.
3. Deploy production voi canary/small cohort neu co.
4. Monitor errors, latency, conversion, business metric.
5. Mo rong rollout.
6. Remove flag khi on dinh.

## Rollback

Rollback plan nen noi ro:

- Dieu kien rollback
- Lenh/thao tac rollback
- Ai approve
- Data migration co rollback duoc khong
- User communication neu co anh huong

## Post-release

- Cap nhat issue/PR/session status.
- Ghi incident/follow-up neu co.
- Cap nhat ADR/docs neu quyet dinh production thay doi.
