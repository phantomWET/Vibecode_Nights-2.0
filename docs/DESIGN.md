# DESIGN.md — single source for colors, fonts, spacing

Owner: **lead**. Filled right after the case is understood (use theme-factory or a custom theme). Frontend and slides MUST use these values. Do not invent new colors or fonts.

## Direction (one sentence)
<mood, audience, what it should NOT look like>

## Theme
Name:

## Colors
| Token | Hex | Use |
|-------|-----|-----|
| `--bg` | | page background |
| `--surface` | | cards, panels |
| `--text` | | main text |
| `--muted` | | secondary text |
| `--primary` | | main action, key accents |
| `--accent` | | highlights, charts |
| `--danger` | | errors |

Check contrast of text on background (at least 4.5:1).

## Fonts
| Role | Font | Fallback |
|------|------|----------|
| Headings | | system-ui, sans-serif |
| Body | | system-ui, sans-serif |

## Spacing and shape
- Base unit: 4px (use multiples)
- Radius: 
- Shadow: 

## Do not
- No default blue/purple gradients, no emoji as icons, no identical card grids, no lorem ipsum on screens.
