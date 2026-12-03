# PLAN.md

Owner: **lead**. Event start: __:__  |  Feature freeze: __:__  |  Pitch: __:__

## Roles → people → tools
| Role     | Human | Tool          |
|----------|-------|---------------|
| lead     |       | Codex CLI (Mac, ChatGPT Plus) |
| backend  |       | Codex / ChatGPT |
| frontend |       | Codex / ChatGPT |
| product  |       | ChatGPT       |

## Timeline (for ~2.5 h, shift to real schedule)
| Time       | Phase |
|------------|-------|
| 0:00-0:15  | Read case together. Lead gets requirements, MVP, risks from Codex. |
| 0:15-0:35  | Lead fills CONTRACT + PLAN, creates skeleton, pushes. Others pull, say READY in handoff. |
| 0:35-2:00  | Parallel build. Small commits, handoff entries. |
| 2:00-2:30  | Integration, bugs, deploy. Feature freeze at 2:00. |
| last 30 min| Pitch: slides, demo script, backup demo video. |

## MVP scope
Must have (demo path):
1.
2.
3.
Nice to have (only if time remains):
-
Out of scope:
-

## Tasks
Status: `todo` / `doing` / `done` / `blocked`

| ID | Task | Owner | Depends on | Status | Acceptance check |
|----|------|-------|------------|--------|------------------|
| T1 | Repo skeleton, health endpoint, frontend shell | lead | — | todo | both run locally |
| T2 | | backend | T1 | todo | |
| T3 | | frontend | T1 | todo | |
| T4 | Pitch outline + test data | product | — | todo | |
| T5 | Integration with real API | lead | T2, T3 | todo | demo path works end to end |
| T6 | Deploy + backup demo video | lead | T5 | todo | public URL opens |

## Demo path (the one scenario we show)
1.
2.
3.

## Risks / fallbacks
- LLM API slow or down → cached sample responses.
- Deploy fails → run locally + demo video.
