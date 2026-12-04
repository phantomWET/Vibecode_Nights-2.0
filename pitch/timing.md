# Time to a checked CSV

Use the [two demo inputs](../data/README.md) for both workflows. Start when both inputs are loaded and the reporting brief is visible. Stop after opening the resulting CSV and checking its four headers, four group totals and EUR 500.00 grand total. Include corrections and repeated commands in elapsed time. Record failed trials and their failure stage.

| Workflow | Procedure | Observed time |
|---|---|---|
| Manual rehearsal | The product agent read ten preloaded rows, applied the filters and added the amounts by inspection, typed the aggregate CSV, and compared the saved file with the reference. | 10 s for one terminal rehearsal with familiar inputs and a scripted equality check |
| Manual pilot comparison | A finance operator prepares the same report in their usual spreadsheet workflow. Use their existing template if one is normally available. Export and verify the same result. | Pending |
| VoiceOS pilot comparison | The same operator requests the report in VoiceOS, downloads it in the browser and verifies the same result. | Pending live integration |

Run three paired trials if time permits. Alternate the workflow that goes first and reset to a loaded batch with no report. Record operator, workflow, seconds, pass/fail and notes for every run. Compare the median times for successful trials and report the failure counts separately.

The terminal rehearsal is a reference calculation by the product agent. Use matched operator runs for any savings claim. Monthly hours saved = (median manual seconds − median VoiceOS seconds) × actual monthly runs ÷ 3,600. Multiply by fully loaded hourly cost for a scenario. Validate report frequency and willingness to pay in the pilot.
