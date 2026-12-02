# CONTRACT.md — single source of truth

Owner: **lead**. Others request changes via handoff (`NEED`/`CHANGE`). Last updated: HH:MM

## Case summary (3 lines max)
- Problem:
- User:
- MVP in one sentence:

## Runtime
| Item        | Value                         |
|-------------|-------------------------------|
| Frontend    | http://localhost:3000         |
| Backend     | http://localhost:8000         |
| Backend URL env for frontend | `NEXT_PUBLIC_API_URL=http://localhost:8000` |
| CORS        | backend allows `http://localhost:3000` (and deployed frontend URL) |
| Data format | JSON, UTF-8, `snake_case` keys |
| IDs         | strings                       |
| Dates       | ISO 8601 strings              |

## Env variables (names only, values in `.env`, never commit)
| Name | Used by | Purpose |
|------|---------|---------|
| `LLM_API_KEY` | backend | key for LLM provider (test key with spend limit) |
| `NEXT_PUBLIC_API_URL` | frontend | backend base URL |
| `USE_MOCKS` | frontend | `true` = use `frontend/mocks/*`, no backend needed |

## Error format (all endpoints)
```json
{ "error": { "code": "string", "message": "human readable" } }
```
HTTP status: 400 bad input, 404 not found, 500 server error.

## Data models
```
Item {
  id: string
  title: string
  created_at: string (ISO 8601)
}
```
(Replace with real models after the case is known.)

## Endpoints
Status: `TODO` → `MOCKED` → `DONE` (backend marks DONE in handoff, lead updates here).

### GET /api/health — DONE-by-default
Response 200: `{ "status": "ok" }`

### GET /api/items — TODO
Query: none
Response 200: `{ "items": [Item] }`

### POST /api/items — TODO
Body: `{ "title": string }`
Response 201: `Item`

(Copy this block for every endpoint. Keep it short: method, path, body, response, status.)

## Mocks
Frontend keeps mock responses in `frontend/mocks/<endpoint>.json`, identical in shape to the real response.

## Change log (lead appends)
- HH:MM — initial contract
