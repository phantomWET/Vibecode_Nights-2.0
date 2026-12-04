# Design — Dance Rewind

Owner: lead. The coach reads the screen from across the rehearsal room.

## Screen

The main visual is a strip of six eight-counts. Each block contains eight simple beat marks, with the current beat filled inside the active block. Show the selected phrase and speed in large type over the strip. Use a bordered strip of named loops underneath. Keep Play/Pause and the initial Enable audio control visible. Show the loop start immediately after a VoiceOS command, and show a small message when a preset is saved.

Use this over a large single count because the coach needs to recognize where they are in the full routine. On mobile, let the strip scroll without clipping the active phrase. The current segment must differ by outline and label as well as color. On a connection failure, keep the strip visible and show a short retry message. Use the same strip as the centerpiece of the presentation.

## Palette and type

| Token | Hex | Use |
|---|---|---|
| `--bg` | #F8F5EC | Rehearsal sheet |
| `--surface` | #FFFFFF | Controls and loop strip |
| `--text` | #142938 | Text and beat marks |
| `--muted` | #495A66 | Secondary labels |
| `--primary` | #00706C | Active segment and main CTA, white text |
| `--accent` | #F3C770 | Playhead and selected tempo with dark text |
| `--danger` | #A12B3E | Error text |

Use Barlow Condensed for large counts and tempo, Inter for controls. Both need Cyrillic support for Russian UI. Use 4px spacing units, 8px radius on buttons, 1px separators for the count strip, and visible keyboard focus.
