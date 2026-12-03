# PROMPTS.md — ready prompts for the lead (copy, replace <...>)

## 1. Case analysis (minute 0-15, Codex / ChatGPT)
```
Hackathon case below. We have 2.5 hours, 4 people, AI coding agents. Stack: Next.js + FastAPI.
Give me, concisely:
1. The core problem and target user in 2 sentences.
2. MVP scope: 3 must-have features for a demo, plus what to cut.
3. Top 3 risks and fallbacks.
4. 2-3 differentiators that would impress judges.
5. A single demo scenario (3 steps).
Case:
<paste case>
```

## 2. Contract + plan (minute 15-35, Codex in repo)
```
Read AGENTS.md. Based on this MVP: <paste MVP>.
Fill docs/CONTRACT.md (models, endpoints, env vars) and docs/PLAN.md (tasks split by roles
backend / frontend / product, with acceptance checks). Keep both short.
Then create the minimal skeleton: backend with /api/health, frontend shell with mocks
in frontend/mocks, both runnable. Do not implement features yet. Commit and push.
```

## 3. Review before integration
```
Run ./scripts/sync.sh. Review the latest commits of backend and frontend against
docs/CONTRACT.md. List mismatches only (file, expected, actual). Do not fix other roles' code.
```

## 4. Integration
```
Switch the frontend to real API (USE_MOCKS=false). Run both. Walk the demo path from docs/PLAN.md.
List what breaks, fix what is in your scope, write NEED entries for the rest.
```

## 5. Bug triage (keep tokens low)
```
Bug: <one line>. Reproduce: <steps>. Error: <paste only the last 20 lines>.
Find the root cause first, propose the smallest fix, then apply it.
```

## 6. Pitch help
```
Using docs/PLAN.md and the running demo, fill docs/PITCH.md: hook, problem number,
one-sentence solution, demo script, 6 slide titles with 1 line each, 5 likely judge questions with answers.
```

## 7. Freeze (T-30)
```
Feature freeze. Check: app runs from a clean clone using README steps, .env.example is complete,
no secrets in git history (git log -p | search for keys), deploy is up. Tag stable-final.
```

## 8. Theme + design tokens (right after the case analysis)
```
Use $theme-factory. Propose 3 themes (or a custom one) fitting this case and audience: <paste case summary>.
After I choose, write it into docs/DESIGN.md (colors with hex, fonts, spacing, radius). Check text contrast.
```

## 9. UI pass with design skills
```
Using $frontend-design and docs/DESIGN.md, restyle <screen/component> in /frontend. State the design direction
in one sentence first. Do not add new colors or fonts outside DESIGN.md. Then run $impeccable critique and fix
only the top 5 issues.
```

## 10. Pitch deck
```
Use $frontend-slides. Build the deck from docs/PITCH.md (6 slides max), theme from docs/DESIGN.md.
Slide 5 uses the architecture diagram from /pitch/diagram.png. Export a PDF backup to /pitch.
```

## 11. Architecture diagram
```
Use $excalidraw-diagram. Draw how our system works in 5-7 boxes: user -> frontend -> backend -> LLM/data.
Render to /pitch/diagram.png and check the render for overlaps.
```
