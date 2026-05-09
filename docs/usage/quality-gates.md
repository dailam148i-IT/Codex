# Quality Gates

Quality gate la bang chung toi thieu rang thay doi khong pha base. Chay gate
hep truoc, gate rong truoc handoff.

## Gate mac dinh

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```

## Khi nao chay gate nao

| Thay doi          | Gate toi thieu                                           |
| ----------------- | -------------------------------------------------------- |
| Docs only         | `pnpm format`                                            |
| UI/CSS            | `pnpm lint`, `pnpm typecheck`, `pnpm build`              |
| Shared helper     | `pnpm lint`, `pnpm typecheck`, `pnpm test`               |
| API logic         | `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` |
| Dependency        | `pnpm install`, `pnpm audit`, `pnpm build`               |
| Prisma schema     | `pnpm db:generate`, test lien quan, migration review     |
| CI/workflow       | Review permissions, dry-run neu co the, `pnpm format`    |
| Production-facing | Full default gate                                        |

## Test strategy

- Unit test cho helper, service, validation, business rule.
- Integration test cho API/module/db boundary quan trong.
- E2E/browser test cho critical user journey.
- Regression test cho bug da fix neu loi co kha nang lap lai.

## Acceptance evidence

PR/session note nen ghi:

- Command da chay va ket qua
- Endpoint/UI da kiem tra
- Screenshot/log neu can
- Test gap con lai
- Risk con lai va owner

## Khi gate fail

1. Doc loi dau tien co y nghia.
2. Sua nguyen nhan, khong bypass gate.
3. Chay lai gate bi fail.
4. Neu fail do dependency/advisory chua co patch, ghi ro advisory, package path,
   mitigation, va follow-up issue.

## Coverage

Khong dat coverage % co dinh cho moi task. Uu tien:

- Risk cao thi test sau hon.
- Shared code thi test rong hon.
- UI tinh thi test nho hon nhung can build/runtime check.
