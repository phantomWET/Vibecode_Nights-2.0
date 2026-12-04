# Plan — Voice-controlled finance reporting

New case direction confirmed on 4 December 2026. Target user: finance operations specialist consolidating expense registers for a department manager. Initial market hypothesis: teams in international companies. Use VoiceOS on the lead Mac and one local browser. A Russian voice layer is a later localization hypothesis, subject to technical validation.

## Parallel work

| Owner | Scope | Acceptance check |
|---|---|---|
| Lead (Egor) | VoiceOS sign-in and local adapter, integration and final submission | Two different spoken requests call the two correct tools and update the browser |
| Backend | Upload, validation, monthly filtering, department/category totals and CSV export | A draft is excluded, amounts match expected totals and employee columns are absent from download |
| Frontend | Upload, input summary, waiting and report states, download | Status and figures visibly change after a voice action; demo loads with sample data while backend is being built |
| Product | Fictional expense files, expected totals, timed baseline and required screen recording | Two files include November approved and draft rows, an adjacent month and fictional personal data; manual and voice runs reach the same result |

| QA and delivery | Verify the output and validate the submission package from a signed-out browser | Totals match the expected values, the CSV excludes personal fields, the one-take video opens on Yandex Disk, and the repository link opens without the team account |

## Live demo

1. Load two fictional CSVs from different departments.
2. «Какие реестры уже загружены?» VoiceOS picks the inspection tool.
3. «Собери отчёт за ноябрь 2026. Только утверждённые расходы, по отделам и категориям, без имён и почты». VoiceOS picks report generation.
4. Show totals, excluded drafts and the downloadable CSV. Check one expected group against the source.

## Time and business model

Time the same task from loaded files to a checked export, manually and with VoiceOS. Record the input size and manual steps, and use multiple runs if possible. Savings per month = time difference in hours × actual monthly runs. Multiply by fully loaded hourly cost for a scenario. Treat frequency and buyer willingness to pay as hypotheses until confirmed. Price hypothesis: team subscription. Validate on a paid pilot and measure per-customer operating costs separately.

| By (Moscow) | Outcome |
|---|---|
| 19:45 | Backend and frontend agree on sample totals; first VoiceOS tool-call attempt |
| 20:10 | Complete a live local run and verify the exported file |
| 20:20 | Stop adding features and rehearse the recording |
| 20:35 | Capture a complete screen recording in one take |
| 20:50 | Upload the video to Yandex Disk and prepare the repository link |
| 21:10 | Verify both links signed out and without VPN, then submit |
| 21:20 | Submission deadline confirmed by Egor. The PDF still displays 21:00. |

## Required video and submission

- Submit the repository URL and the Yandex Disk video URL via [the organizers' form](https://forms.yandex.ru/u/6b12981649af472a018789f8).
- Record the screen in one unedited take, up to 2 minutes. Include the VoiceOS integration, the spoken request, the agent response, and the actual result in the browser. The organizers recommend subtitles when speech is used.
- Suggested take: show the integration in VoiceOS, load the two demo files, speak the report request, show the VoiceOS response, then verify the totals and open the downloaded result. Product directs and records the take. QA and delivery uploads the approved recording to Yandex Disk, verifies the video and repository links, and hands both links to the lead. Lead resolves repository access and submits the form.
