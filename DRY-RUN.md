# Dry run: Find a study room

## Case brief

A university library wants to help students find a room for the next hour. A student currently has to check several rooms to find one that fits their group. Build a web demo that takes a group size and shows the smallest available room that fits.

All rooms and availability below are fictional. Use the fixed snapshot for the rehearsal.

| Room ID | Room | Seats | Available |
|---|---|---:|---|
| birch | Birch | 2 | Yes |
| cedar | Cedar | 4 | Yes |
| maple | Maple | 6 | Yes |
| oak | Oak | 8 | No |

Deliver one screen with a group-size field, a Find room button, and a result. Show the room name and capacity, or tell the student that no room fits. For invalid input, ask for a whole number from 1 to 12. Accounts, bookings, live availability, and external services are out of scope.

## Rehearsal plan (75 minutes)

| Time | Team activity | Checkpoint |
|---|---|---|
| 0–15 min | Everyone syncs. Lead publishes the API and tasks. Lead, frontend, and product compare two quick sketches and choose one. Lead records the decision in `docs/DESIGN.md`. | Teammates pull the same API contract and see how the chosen design supports the main action. |
| 15–40 min | Frontend builds against a mock response. Backend implements the real endpoint. Product writes demo checks and prepares two sample slides. | Each teammate commits and pushes their own files and appends a short entry to their role's handoff file. |
| 40–55 min | Frontend switches to the real API after backend marks it DONE. Lead runs the full flow and reviews the actual screen and slides. | The result matches the test data and the team fixes the most distracting design issue before publishing. |
| 55–75 min | Lead publishes the demo via Vercel and verifies the API used by the published frontend. Product presents in 60 seconds. | A teammate opens the link in a private browser window and repeats the demo. If deployment fails, record the blocker and show the locally running demo. |

## Design and pitch exercise

Sketch two genuinely different ways to show the same search and result. For example, a **library wayfinding board** can organize the result around availability and seat count. A **library request slip** can make the request and its answer a single compact sequence. Both are starting points for the rehearsal. Use the actual search, result, and no-match content in both sketches.

Choose the direction that makes the result easiest to understand and has a recognizable feature tied to room finding. If the screen would work unchanged for an unrelated product after swapping the title, revisit its layout or interaction. Keep familiar form controls and reserve the distinctive treatment for the result.

Prepare two sample slides. The opening slide explains why students need the tool, and the demo slide uses a screenshot of the running prototype to show the result. Carry over the typography and one recognizable element from the product. Review the interface on a laptop and at a narrow viewport. Review both slides at the size the audience will see.

## Role handoff

| Role | Deliverable | Starting request for Codex or ChatGPT |
|---|---|---|
| Lead | Agreed API contract, task list, design tokens, local integration, and Vercel demo link | Start the rehearsal in DRY-RUN.md. Read AGENTS.md, publish the rehearsal contract and plan, and coordinate the end-to-end checks. |
| Backend | FastAPI endpoint in `backend/` with the supplied room snapshot | Read DRY-RUN.md and the agreed CONTRACT.md. Implement room selection and check the sample cases. Commit your files and mark the endpoint DONE in your handoff. |
| Frontend | Next.js page in `frontend/` with a mock response and then the real API | Read DRY-RUN.md, CONTRACT.md, and DESIGN.md. Build the form and result states with mock data. When backend marks the endpoint DONE, switch to the real API and verify the result. |
| Product | Demo checks in `data/DRY-RUN-CHECKS.md`, a 60-second pitch in `pitch/DRY-RUN-PITCH.md`, and two sample slides in `pitch/` | Read DRY-RUN.md and the agreed DESIGN.md. Prepare the demo script, expected outcomes, and sample slides. Frame time saved as a hypothesis and propose how to measure it. |

Each teammate works in their own clone. With local Codex, open the repository and paste the request for your role. With regular ChatGPT, provide this brief and the relevant contract, then save the result to your clone and use Git yourself. Sync before work with `./scripts/sync.sh`, stage only your intended files, commit, run `git pull --rebase`, and push to `main`.

## Proposed API for the lead to confirm

- `POST /api/recommendations` accepts JSON `{"group_size":4}`. The group size must be an integer from 1 to 12.
- HTTP 200 when a room fits. Example response is `{"room":{"id":"cedar","name":"Cedar","capacity":4}}`.
- HTTP 200 when no room fits. Return `{"room":null}`.
- HTTP 400 for invalid input. Return `{"error":{"code":"INVALID_GROUP_SIZE","message":"Enter a whole number from 1 to 12."}}`.
- Use the contract's frontend and backend ports, API base URL, and CORS settings. A deployed frontend needs a reachable API URL.

## Pass conditions

- [ ] GitHub shows a commit from each teammate. Pulling on a different computer makes their changes and handoff visible.
- [ ] A group of 4 gets Cedar, a group of 5 gets Maple, and a group of 7 gets no match. Oak remains unavailable.
- [ ] A group of 0 triggers input feedback. An invalid POST sent directly to the API returns HTTP 400.
- [ ] The working frontend fetches real API results locally and from the deployed link. Record either the verified URL or the blocker in the lead handoff.
- [ ] A teammate can find a room without prompting and explain the result. They can identify what ties the visual design to room finding.
- [ ] The two slides are readable from the audience's view and the demo slide shows the actual product result.
- [ ] Product presents the problem and shows the group-of-4 flow in 60 seconds. The team records any setup friction that cost time.
