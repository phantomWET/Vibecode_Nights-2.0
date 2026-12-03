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

## Rehearsal plan (60 minutes)

| Time | Team activity | Checkpoint |
|---|---|---|
| 0–10 min | Everyone syncs. Lead publishes the agreed API and tasks in `docs/CONTRACT.md` and `docs/PLAN.md`, and fills the minimal design tokens in `docs/DESIGN.md`. | Teammates pull the same contract and can see the lead's update. |
| 10–30 min | Frontend builds against a mock response. Backend implements the real endpoint. Product writes demo checks and a short pitch. | Each teammate commits and pushes their own files and appends a short entry to their role's handoff file. |
| 30–45 min | Everyone syncs. Frontend switches to the real API after backend marks it DONE. Lead runs the full flow locally. | A frontend request reaches the server and the displayed result matches the test data. |
| 45–60 min | Lead publishes the demo via Vercel and verifies the API used by the published frontend. Product presents in 60 seconds. | A teammate opens the link in a private browser window and repeats the demo. If deployment fails, record the blocker and show the locally running demo. |

## Role handoff

| Role | Deliverable | Starting request for Codex or ChatGPT |
|---|---|---|
| Lead | Agreed API contract, task list, design tokens, local integration, and Vercel demo link | Start the rehearsal in DRY-RUN.md. Read AGENTS.md, publish the rehearsal contract and plan, and coordinate the end-to-end checks. |
| Backend | FastAPI endpoint in `backend/` with the supplied room snapshot | Read DRY-RUN.md and the agreed CONTRACT.md. Implement room selection and check the sample cases. Commit your files and mark the endpoint DONE in your handoff. |
| Frontend | Next.js page in `frontend/` with a mock response and then the real API | Read DRY-RUN.md, CONTRACT.md, and DESIGN.md. Build the form and result states with mock data. When backend marks the endpoint DONE, switch to the real API and verify the result. |
| Product | Demo checks in `data/DRY-RUN-CHECKS.md` and a 60-second pitch in `pitch/DRY-RUN-PITCH.md` | Read DRY-RUN.md. Prepare the demo script, expected outcomes, and a short pitch. Frame time saved as a hypothesis and propose how to measure it. |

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
- [ ] Product presents the problem and shows the group-of-4 flow in 60 seconds. The team records any setup friction that cost time.
