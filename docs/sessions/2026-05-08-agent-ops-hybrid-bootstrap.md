# Session Note

## Objective

Bootstrap repo thanh mot hybrid operating system cho agent, backlog va session management theo GitHub-native.

## Inputs

- Local workspace bootstrap
- `README.md`
- `AGENTS.md`
- `docs/architecture.md`
- Blueprint plan da duoc user phe duyet trong thread nay
- Remote issue/PR: chua co, vi day la local skeleton implementation

## Actions taken

- Them `docs/templates/*` cho request-agent, task-brief, idea-brief, PRD, ADR, va session-note
- Tao `docs/ideas/`, `docs/prd/`, `docs/adr/`, `docs/sessions/` voi README huong dan
- Tach skill base thanh `docs/skills/*.md`
- Them `docs/github-operations.md` de dinh nghia project columns, labels, traceability va workflows
- Them issue forms, PR template, label config, va GitHub Actions workflows cho triage, weekly summary, PR guard, ops digest
- Cap nhat root/scoped `AGENTS.md` va `README.md` de tro dung operating model moi

## Decisions

- GitHub duoc xem la system of record cho backlog va trang thai
- Markdown trong repo duoc xem la memory va handoff layer
- Weekly summary duoc luu thanh issue report da dong de giu lich su ma khong lam ban backlog
- Label taxonomy duoc sync tu `.github/labels.json` thay vi khai bao tay

## Blockers

- Chua co remote GitHub Project de gan cot va automation that
- Chua scaffold app Next.js/NestJS chay that, nen workflows hien tap trung vao van hanh va governance

## Artifacts changed

- `README.md`
- `AGENTS.md`
- `docs/github-operations.md`
- `docs/templates/*`
- `docs/skills/*`
- `.github/ISSUE_TEMPLATE/*`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/labels.json`
- `.github/workflows/*`

## Validation

- Rà lai cau truc file va source-of-truth sau khi scaffold
- Chua chay GitHub workflows vi dang o local workspace
- Chua chay app/test scripts vi skeleton hien tai tap trung vao docs va repo operations

## Next step

1. Sync labels va bat GitHub Actions tren remote repo
2. Tao GitHub Project voi 6 columns da dinh nghia
3. Scaffold `apps/web` va `apps/api` thanh runtime thuc te
4. Thu dry-run 1 idea -> 1 PRD -> 3 issues -> 1 session note
