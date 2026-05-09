# Usage Handbook

Thu muc nay la huong dan su dung repo theo chuan lam san pham that: tu luc co y
tuong, chay local, giao task cho agent, implement, review, release, den xu ly su
co. Doc theo nhu cau, khong can doc tu dau den cuoi.

## Doc nhanh theo vai tro

| Vai tro             | Bat dau tu dau                                  | Muc tieu                                               |
| ------------------- | ----------------------------------------------- | ------------------------------------------------------ |
| Founder/Product     | `product-lifecycle.md`                          | Bien y tuong thanh PRD, issue, va acceptance criteria. |
| Engineer            | `quickstart.md`, `development-workflow.md`      | Chay local, sua dung scope, verify truoc handoff.      |
| Agent/AI operator   | `agent-playbook.md`                             | Giao task ro, giu context, cap nhat session note.      |
| Tech lead           | `architecture-extension.md`, `quality-gates.md` | Mo rong repo ma khong vo boundary.                     |
| DevOps/Release      | `deployment-and-release.md`                     | Chuan bi env, CI/CD, rollout, rollback.                |
| Security/Compliance | `security-and-compliance.md`                    | Secrets, auth, data, audit, access control.            |
| Support/On-call     | `troubleshooting.md`                            | Chuan doan loi local, CI, API, DB, web.                |

## Duong dan 30 phut cho nguoi moi

1. Doc `quickstart.md`.
2. Chay `pnpm install`, `cp .env.example .env`, `pnpm dev`.
3. Mo `http://localhost:3000` va `http://localhost:3001/api/health`.
4. Doc `development-workflow.md` de biet cach sua code.
5. Doc `quality-gates.md` va chay:

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```

## Quy tac vang

- Moi viec co tac dong san pham nen co issue hoac task brief.
- Moi phien thuc thi nen co session note trong `docs/sessions/`.
- Moi thay doi contract/schema/security phai cap nhat docs lien quan.
- Moi feature user-facing phai co loading, empty, error state va accessibility path.
- Moi thay doi production-facing phai qua `docs/skills/production-readiness.md`.
- Khong dua secret that vao repo, screenshot, log, issue, PR, hoac session note.

## Ban do handbook

- `quickstart.md`: cai dat, chay local, endpoint mac dinh.
- `development-workflow.md`: workflow hang ngay cho feature, bug, refactor.
- `product-lifecycle.md`: tu y tuong den PRD, issue, session, PR.
- `architecture-extension.md`: cach them domain, module API, route web, package dung chung.
- `configuration-and-secrets.md`: env, secrets, typed config, local vs production.
- `quality-gates.md`: format, lint, typecheck, test, build, audit, acceptance evidence.
- `security-and-compliance.md`: hardening, auth, CORS, data nhay cam, dependency audit.
- `deployment-and-release.md`: release checklist, migration, rollout, rollback.
- `agent-playbook.md`: cach giao viec cho agent va nhan handoff chuyen nghiep.
- `troubleshooting.md`: loi thuong gap va cach xu ly.
- `hr-management-demo-prompts.md`: chuoi prompt demo quan ly nhan su tu khoi tao
  den deploy.

## Nguon su that lien quan

- Rule repo: `AGENTS.md`
- Kien truc: `docs/architecture.md`
- GitHub operations: `docs/github-operations.md`
- Agent skills: `docs/agent-skills.md`
- Production readiness: `docs/skills/production-readiness.md`
