# Full-Stack Agent-First Hybrid Repo

Template nay bien repo thanh mot `hybrid operating system` cho san pham va agent. Repo khong chi chua code, ma con chua:

- quy trinh nhan va lam ro y tuong
- backlog va tien do theo GitHub-native
- session memory cho agent
- traceability giua `idea -> PRD -> issue -> session -> PR`
- skill base de agent lam viec nhat quan

Gia dinh ky thuat hien tai:

- `apps/web`: `Next.js`
- `apps/api`: `NestJS`
- `packages/ui`, `packages/config`: shared packages
- backlog/progress: GitHub Issues, Projects, PRs
- long-term context: `docs/*` va `AGENTS.md`

## Operating model

Repo nay duoc to chuc thanh 3 lop:

1. `Product memory`
   - `docs/ideas/`
   - `docs/prd/`
   - `docs/adr/`
   - `docs/sessions/`
2. `Agent operating rules`
   - `AGENTS.md`
   - `docs/agent-skills.md`
   - `docs/skills/*.md`
   - `docs/templates/*.md`
3. `Execution system`
   - GitHub Issue Forms
   - GitHub Labels
   - GitHub Project columns
   - PR template va GitHub Actions workflows

## Repo map

```text
.
|- AGENTS.md
|- README.md
|- apps/
|- packages/
|- docs/
|  |- architecture.md
|  |- agent-skills.md
|  |- github-operations.md
|  |- ideas/
|  |- prd/
|  |- adr/
|  |- sessions/
|  |- usage/
|  |- skills/
|  `- templates/
`- .github/
   |- ISSUE_TEMPLATE/
   |- PULL_REQUEST_TEMPLATE.md
   |- labels.json
   `- workflows/
```

## Thu tu doc cho agent

1. `README.md`
2. `docs/architecture.md`
3. `docs/github-operations.md`
4. `docs/agent-skills.md`
5. `AGENTS.md`
6. `AGENTS.md` trong scope dang sua

## Workflow de xuat

### 1. Tu y tuong den backlog

1. Viet `Idea Brief` tu `docs/templates/idea-brief.md`
2. Chot `PRD` tu `docs/templates/prd.md`
3. Tach thanh issues bang GitHub Issue Forms
4. Dua issue vao GitHub Project: `Inbox -> Ready -> In Progress -> Blocked -> Review -> Done`

### 2. Bat dau mot phien lam viec

1. Tao `Task Brief` hoac `Request Agent` tu `docs/templates/request-agent.md`
2. Mo `docs/sessions/<yyyy-mm-dd>-<slug>.md` theo template
3. Giao task cho agent, kem issue/PRD/session links
4. Ket thuc phien bang cap nhat `Decisions`, `Blockers`, `Validation`, `Next step`

### 3. Merge va handoff

1. Tao PR tu template
2. Link issue va session note
3. Xac nhan acceptance evidence
4. Cap nhat docs neu contract, behavior, hoac architecture doi

## GitHub-native operations

- Label taxonomy va project columns: xem `docs/github-operations.md`
- Issue Forms: `.github/ISSUE_TEMPLATE/*`
- PR template: `.github/PULL_REQUEST_TEMPLATE.md`
- Label sync: `.github/workflows/sync-labels.yml`
- Issue triage: `.github/workflows/issue-triage.yml`
- Weekly status summary: `.github/workflows/weekly-status-summary.yml`
- PR guard: `.github/workflows/pull-request-guard.yml`
- Ops digest thu cong: `.github/workflows/ops-digest.yml`
- Production readiness skill: `docs/skills/production-readiness.md`
- Upstream skill mapping: `docs/references/agent-skills-upstream.md`
- Usage handbook: `docs/usage/README.md`

## Huong dan su dung

Doc `docs/usage/README.md` de chon playbook phu hop:

- onboarding va quickstart
- workflow feature/bug/refactor
- product lifecycle tu idea den release
- security, secrets, deployment, troubleshooting
- cach giao task va nhan handoff tu agent
- prompt demo quan ly nhan su tu khoi tao den deploy

## Lenh khoi dong co ban

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm dev
```

## Quality gates

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm audit
```

Base nay uu tien dependency lockfile, typed env, local infra chi bind localhost,
CI least-privilege, va workflow co trace tu issue/session/PR.

## Prompt mau cho nguoi dung

```text
Doc README, docs/architecture.md, docs/github-operations.md, AGENTS.md va skill lien quan.
Muc tieu la chot spec va tach backlog cho tinh nang workspace invitations.
Cap nhat 1 session note, de xuat 3 issues con, va note rui ro contract/data neu co.
```

```text
Doc scope `apps/web`.
Implement man hinh onboarding theo PRD da co, link issue va session note, giu design system hien co, va bao cao verification da chay.
```

## Nguon su that

- Kien truc tong quan: `docs/architecture.md`
- Van hanh GitHub va traceability: `docs/github-operations.md`
- Ky nang agent: `docs/agent-skills.md`
- Rule toan repo: `AGENTS.md`
- Rule theo scope: `apps/*/AGENTS.md`, `packages/AGENTS.md`
