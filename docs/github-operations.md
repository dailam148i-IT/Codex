# GitHub Operations Guide

Tai lieu nay mo ta cach repo su dung GitHub lam `system of record` cho backlog, trang thai va traceability.

## Project columns

GitHub Project nen co 6 cot co dinh:

1. `Inbox`
2. `Ready`
3. `In Progress`
4. `Blocked`
5. `Review`
6. `Done`

## Label taxonomy

### Type

- `type:idea`
- `type:feature`
- `type:task`
- `type:bug`
- `type:chore`
- `type:status-report`

### Area

- `area:web`
- `area:api`
- `area:shared`
- `area:docs`
- `area:infra`
- `area:workflow`
- `area:unassigned`

### Status

- `status:inbox`
- `status:ready`
- `status:in-progress`
- `status:blocked`
- `status:review`
- `status:done`

### Priority

- `priority:low`
- `priority:medium`
- `priority:high`
- `priority:critical`

### Risk

- `risk:unknown`
- `risk:low`
- `risk:medium`
- `risk:high`

## Traceability rules

- Moi feature bat dau bang mot GitHub Issue.
- Moi PR phai link toi issue.
- Moi session note phai link issue/PR lien quan, hoac ghi ro vi sao chua co.
- Moi ADR phai link issue hoac PR da tao ra quyet dinh do.
- Neu contract hoac schema doi, PR phai link toi PRD/ADR lien quan.

## Issue flow

1. Y tuong moi vao bang issue form `Idea`.
2. Sau khi ro scope, chuyen thanh `Feature` hoac `Task`.
3. Workflow `issue-triage` them label mac dinh va chuan hoa status.
4. Issue duoc keo theo project columns thay vi doi ten label tuy y.

## PR flow

1. Tao PR tu template co san.
2. Dien day du `Linked issue`, `Session note`, `Acceptance evidence`.
3. Workflow `pull-request-guard` se fail neu body khong co cac phan bat buoc.

## Session flow

1. Moi phien thuc thi tao mot file `docs/sessions/<yyyy-mm-dd>-<slug>.md`
2. Session note ghi ro:
   - objective
   - input references
   - changes made
   - decisions
   - blockers
   - validation
   - next step
3. Session note la noi de agent tiep theo resume cong viec ma khong can hoi lai.

## Automation co san

- `sync-labels.yml`: dong bo label taxonomy len GitHub
- `issue-triage.yml`: them `status`, `priority`, `area`, `risk` labels mac dinh
- `weekly-status-summary.yml`: tao weekly status report tu issue state
- `ops-digest.yml`: tong hop blocker va next actions theo yeu cau

## Weekly review checklist

Sau moi tuan, repo phai tra loi duoc 4 cau hoi:

1. Dang lam gi
2. Ai dang giu viec gi
3. Blocker la gi
4. Buoc tiep theo la gi
