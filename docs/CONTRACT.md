# Contract — Dance Rewind

Owner: lead. Browser at localhost:3000, FastAPI at localhost:8000. Allow the frontend origin via CORS. Frontend uses `NEXT_PUBLIC_API_URL`. The local VoiceOS tool adapter calls the same HTTP API. Use one backend process with in-memory demo state and UTF-8 JSON.

## State
```ts
type Phrase = { number: number; start_ms: number; end_ms: number };
type SavedLoop = { name: string; phrase_number: number; speed_percent: number };
type Playback = { revision: number; phrase_number: number; speed_percent: number; loop: boolean };
type State = { phrases: Phrase[]; playback: Playback | null; saved_loops: SavedLoop[] };
```

Seed six four-second phrases, numbered 1–6, from 0 to 24000 ms. Product supplies an original track at 120 BPM with the first downbeat at 0 ms. Frontend serves it as `/rehearsal.wav`.

## Endpoints

- `GET /api/health` → `200 {"status":"ok"}`.
- `GET /api/state` → `200 State`. Initially playback is null and saved_loops is empty. Return `Cache-Control: no-store`.
- `POST /api/play` body `{"phrase_number":3,"speed_percent":75,"loop":true}` or `{"name":"поворот","speed_percent":100,"loop":true}`. Exactly one target. Accept integer speeds from 50 to 125. Speed defaults to 100 for a numbered phrase or the saved speed for a name. Loop defaults to true. Return `200 State`; advance playback revision on every successful play, starting at 1.
- `POST /api/loops` body `{"name":"поворот"}`. Save current phrase and speed under the trimmed name. Match names case-insensitively and replace existing matches. Return `200 State`; preserve playback revision. Return 409 if no phrase has started.
- Error shape: `{"error":{"code":"string","message":"human readable"}}`. Unknown phrase or preset → 404; invalid fields → 400 or 422.

Browser: after an initial click to enable audio, poll state every 400 ms. Seek and start only on a new playback revision, apply speed, and use the selected phrase boundaries. Repeat jumps to the phrase start. Otherwise pause at its end. Saving updates the list without restarting playback.

## VoiceOS tools

| Tool | Input and behavior |
|---|---|
| `play_phrase` | `phrase_number` or `name`, optional `speed_percent` and `loop`. POST /api/play. Use to start a specific phrase or recall a named loop. |
| `save_current_loop` | `name`. POST /api/loops. Use when asked to name or save the active phrase. |

Check confirmation behavior on the installed app and use its supported settings. Use the standard Agent Mode shortcut for the first live run.
