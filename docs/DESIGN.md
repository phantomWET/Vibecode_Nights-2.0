# DESIGN.md — single source for colors, fonts, spacing

Owner: **lead**. Filled right after the case is understood (use theme-factory or a custom theme). Frontend and slides MUST use these values. Do not invent new colors or fonts.

## Direction (one sentence)
<mood, audience, what it should NOT look like>

## Design decision

- User, situation, and primary action:
- Two concepts and the meaningful difference in layout or interaction:
- Selected concept, why it serves the task, and the team decision:
- Product-specific element to carry into the pitch:
- Main screen, success state, and empty or error state to review:

Use the case context and the product's actual content to sketch two directions. Agree on the composition and the main interaction before choosing tokens. Check whether the defining design choice would still make sense in an unrelated product. If it would, find a feature of this task that can shape the screen more visibly.

Frontend and product use the approved visual direction. The interface prioritizes the user's next action. The deck prioritizes the argument, with screenshots of the working product where they show how the solution works. Review both at their intended display size before the freeze.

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
