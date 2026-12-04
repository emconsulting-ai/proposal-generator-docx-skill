# movimento.ai visual identity — as used in proposals

Extracted from the reference proposals (a training proposal and an AI-agents implementation proposal, both anonymized).
This is baked into `scripts/generate_proposal.js` already — you don't need to hand-craft docx-js
for this, just fill the JSON config. This file exists so you understand *why* the script looks
the way it does, in case you ever need to extend it.

## Color palette

| Role | Hex | Used for |
|---|---|---|
| Black | `000000` | Brand bar background, section-header text, table header row background |
| Green (primary) | `1F9D55` | Green rules, "PROPOSTA COMERCIAL" tag, subtitle, section-header underline, priority/emphasis text |
| Green (bright) | `27AE60` | The highlighted grand-total row in investment tables |
| Light green | `E9F7EE` | Title box background, callout box background, alternating table row shading |
| Light gray | `F2F2F0` | Destinatário/Data box background, label column in label-value tables, alternating table row shading |
| Gray | `666666` | Secondary/meta text (byline, "Incluso", footer role line) |
| Body text | `222222` | Default paragraph and table text |

## Typography

Single font throughout: Calibri. Roughly:
- Big title: 20pt bold black
- Subtitle: 12pt bold green
- Section headers: 12.5pt bold black, with a green bottom border spanning the full text width
- Body text: 10pt
- Table text: 9.5pt
- Meta/gray lines: 9–9.5pt

## Layout structure (top to bottom)

1. **Brand bar** — full-width black table, two cells: the logo icon (green nested chevrons,
   `assets/logo-icon.png`) at top-left, then "MOVIMENTO.AI" bold white + tagline below in light
   gray. The icon is the arrow mark only — no wordmark baked into the image — because the real
   logo file's wordmark is dark text meant for light backgrounds, which would disappear against
   this black bar. Override with `brand.icon` (absolute path) in the config if a different icon
   asset should be used; otherwise the bundled PNG is picked up automatically.
2. **Green rule** — thin horizontal line, full width.
3. **Title box** — light-green background: small caps tag ("PROPOSTA COMERCIAL"), big bold title,
   optional bold green subtitle, gray meta line (format/duration summary).
4. **Destinatário / Data box** — two light-gray cells side by side: left is who the proposal is
   for, right is the date + validity window.
5. **Byline** — italic gray, one line, credentials of the signatory.
6. **Green rule** again, then the numbered body sections.
7. **Footer** — green top rule, bold name, gray role line, gray contact line.

## Tables

Two visual families, both used depending on the content:

- **Data tables** (black header row, white bold text) — for anything tabular with more than 2
  columns: scope/modules, schedules, line-item pricing. Rows alternate white / light-gray or
  white / light-green shading for readability. A grand-total row (when there is one) is always
  solid bright-green with white bold text — it should visually "pop" more than anything else on
  the page.
- **Info tables** (no header row, bold left column) — for label→value pairs: audience profile,
  duration summary, monthly retainer terms, "why movimento.ai" value props. The label column
  background is light gray (label_value) or the label text is green (value_props) — pick
  whichever the section calls for.

## Callout boxes

A single light-green table cell with a bold-italic line, used for anything that needs to stand
out from the surrounding prose: payment terms, IP/ownership clauses, a "note to align in kickoff"
caveat, an exercise recap. Always start the callout with a short bold label ending in an em-dash,
e.g. `"Nota —"`, `"Pagamento —"`, `"Propriedade —"`. The reference PDFs use small emoji (🎯 💳) in
this spot, but emoji glyphs render as broken tofu boxes in LibreOffice/many non-Apple renderers —
stick to bold text labels instead so the doc looks right everywhere it's opened.
