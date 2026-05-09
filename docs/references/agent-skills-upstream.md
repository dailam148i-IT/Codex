# Upstream Agent Skills Mapping

Repo nay co skill base rieng trong `docs/skills/*`. Khi can quy trinh sau hon,
tham khao `addyosmani/agent-skills` va ap dung co chon loc.

Nguon: https://github.com/addyosmani/agent-skills
License upstream: MIT

## Skill nen ap dung vao base nay

| Phase  | Upstream skill                | Cach dung trong repo nay                                             |
| ------ | ----------------------------- | -------------------------------------------------------------------- |
| Define | `idea-refine`                 | Bien y tuong mo thanh `docs/ideas/*` hoac PRD nhap.                  |
| Define | `spec-driven-development`     | Chot PRD, non-goals, acceptance criteria truoc khi code lon.         |
| Plan   | `planning-and-task-breakdown` | Tach PRD thanh issue/task nho co verification rieng.                 |
| Build  | `incremental-implementation`  | Lam vertical slice nho, moi slice co test/build evidence.            |
| Build  | `api-and-interface-design`    | Dung khi them endpoint, public package API, webhook, event contract. |
| Build  | `frontend-ui-engineering`     | Dung cho UX, accessibility, responsive, state boundaries.            |
| Verify | `test-driven-development`     | Dung cho logic moi, bug fix, regression guard.                       |
| Review | `code-review-and-quality`     | Dung truoc merge, uu tien bug/risk/missing tests.                    |
| Review | `security-and-hardening`      | Dung cho auth, data nhay cam, external input, dependency audit.      |
| Ship   | `ci-cd-and-automation`        | Dung khi sua CI, deploy, release gates.                              |
| Ship   | `shipping-and-launch`         | Dung truoc production release, rollout, rollback, monitoring.        |

## Cach ap dung

- Khong paste toan bo upstream skill vao prompt neu task nho.
- Doc skill upstream tuong ung, roi ghi lai quyet dinh vao session note.
- Neu skill upstream mau thuan voi `AGENTS.md`, uu tien rule trong repo nay.
- Neu them workflow moi, cap nhat `docs/skills/production-readiness.md`.
