# Design — Voice-controlled finance reporting

Owner: lead. Begin on a single review screen with the uploaded registers in the left column and the resulting monthly report on the right. The reporting area draws attention after a voice command. Show month and total prominently, then grouped rows, included count and excluded draft count. Place Download CSV next to the report title.

Show sample file names, row counts and the selected month. Give the empty report area a short instruction. If processing fails, surface the reason beside the file upload. Use a single column on mobile. Show the real downloadable result clearly on the projector.

| Token | Hex | Use |
|---|---|---|
| `--bg` | #F4F2ED | Page |
| `--surface` | #FFFFFF | Files and report |
| `--text` | #1F2926 | Text and totals |
| `--muted` | #515D56 | Secondary labels |
| `--primary` | #215C45 | Download and selected status |
| `--accent` | #ECD2A1 | Draft count highlight with dark text |
| `--danger` | #A12B3E | Error text |

Use Inter and tabular digits for amounts. Use 4px spacing units, fine dividers between rows and a visible keyboard focus.
