# ai-jr-providers
## Create GitHub Issues

The V1 task list (Milestones 1–9 + Release Checklist) is tracked in `todo.md` and mirrored as GitHub Issue stubs in `tasks-issues.md` (generated from `AI/tasks.md`).

To create the issues on GitHub:

```sh
gh auth login
bash create-issues.sh
```

`create-issues.sh` creates one issue per task, labelled `milestone-1` … `milestone-9` plus `release-checklist`, targeting `JR-REPOS/ai-jr-providers` by default. Override the target with `REPO=owner/repo bash create-issues.sh`.
