# Agent Playbook

Huong dan nay giup giao viec cho AI agent ro rang, co context vua du, va nhan
handoff dung chuan.

## Prompt task tot

Nen co:

- Goal
- Scope duoc phep sua
- Scope khong duoc sua
- References: issue, PRD, ADR, session, file
- Acceptance criteria
- Verification mong doi
- Deadline/priority neu co

Mau:

```text
Doc README, AGENTS.md, docs/architecture.md va docs/usage/development-workflow.md.
Muc tieu: implement <feature>.
Allowed scope: apps/web/src/features/<feature>, apps/api/src/modules/<domain>.
Forbidden scope: billing, auth model.
Acceptance criteria:
- ...
Chay pnpm lint, pnpm typecheck, pnpm test va ghi risk con lai.
```

## Khi y tuong con mo

Dung:

```text
Dung discovery va planning skill.
Hay bien y tuong nay thanh idea brief, neu du ro thi tao PRD outline va de xuat issues.
Chua code.
```

## Khi can implement

Dung:

```text
Dung implementation skill phu hop.
Lam mot vertical slice nho, cap nhat docs/session neu contract hoac behavior doi.
Chay gate toi thieu va bao cao evidence.
```

## Khi can review

Dung:

```text
Dung review skill.
Uu tien bug, regression risk, security issue, contract mismatch, missing tests.
Findings truoc, summary sau.
```

## Handoff agent phai tra ve

- Thay doi chinh
- Files quan trong
- Commands da chay
- Ket qua verification
- Risk con lai
- Viec nen lam tiep

## Guardrails

- Khong de agent doc secret that neu khong can.
- Khong giao task "sua het moi thu" neu khong co scope.
- Khong merge neu gate quan trong chua xanh hoac gap chua duoc ghi ro.
- Neu agent gap thay doi ngoai scope, yeu cau no khong revert va phai bao lai.

## Skill nen dung

- Discovery: `docs/skills/discovery.md`
- Planning: `docs/skills/planning.md`
- Web: `docs/skills/implementation-web.md`
- API: `docs/skills/implementation-api.md`
- Review: `docs/skills/review.md`
- QA: `docs/skills/qa.md`
- Release: `docs/skills/release.md`
- Production: `docs/skills/production-readiness.md`
