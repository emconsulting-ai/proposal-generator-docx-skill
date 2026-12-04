# JSON schema — movimento.ai proposal config

`scripts/generate_proposal.js` reads one JSON file and produces the `.docx`. Build this JSON from
whatever the user tells you about the engagement (context, scope, price, timeline, bonuses...).
When something isn't provided, ask — don't invent numbers, dates, or client names.

Top-level fields:

```jsonc
{
  "brand": {
    "name": "MOVIMENTO.AI",
    "tagline": "Inteligência Artificial Aplicada aos Negócios"
    // "icon": "/absolute/path/to/logo.png"  — optional override; defaults to the bundled
    // assets/logo-icon.png (the green chevron mark, no wordmark) rendered top-left of the
    // black brand bar. Only omit/override if a different icon asset is needed.
  },
  "meta": {
    "tag": "PROPOSTA COMERCIAL",
    "title": "Big bold title, e.g. 'Implementação de Agentes de IA'",
    "subtitle": "Green bold line under the title (optional)",
    "meta_line": "Gray line, e.g. 'Desenvolvimento sob Medida · 3 Agentes · Prazo: 2 meses'"
  },
  "recipient": { "label": "DESTINATÁRIO", "name": "Client name", "detail": "email or company/context" },
  "date": { "label": "DATA", "value": "Julho de 2026", "validity": "Válida por 15 dias" },
  "byline": "Seu Nome · Cargo, Sua Empresa",
  "sections": [ /* see below */ ],
  "footer": {
    "name": "Seu Nome",
    "role_line": "Cargo · Sua Empresa",
    "contact_line": "contato@suaempresa.com · Cidade, UF"
  }
}
```

`brand`, `byline`, and `footer` rarely change between proposals — reuse the values above unless
the user says otherwise (e.g. a different signatory).

## Section types

Every section in `sections[]` needs a `heading` (e.g. `"1. Contexto e Objetivo"` — keep the
numbering sequential) and a `type`. An optional `intro` string renders as a plain paragraph right
under the heading, before the type-specific content.

### `"text"`
Prose section: context, objectives, explanations.
```jsonc
{
  "type": "text",
  "heading": "1. Contexto e Objetivo",
  "paragraphs": ["Paragraph one.", "Paragraph two."],
  "bold_lead": "Optional bold lead-in line before a bullet list, e.g. 'Ao final do projeto:'",
  "bullets": ["First outcome", "Second outcome"]
}
```
`bullets` render with a green ▸ arrow (matches the reference template's "Ao final da sessão"
list). Omit `bold_lead`/`bullets` if there's no list.

### `"table"`
Three styles, chosen with `style`:

- **`"header"`** (default) — black header row, like the module/investment tables in the
  reference proposal. Needs `columns` (array of `{ "header": "...", "width": 2 }` — `width` is a
  relative weight, not DXA, so `[2,4,2]` means the 2nd column is twice as wide as the 1st and 3rd)
  and `rows` (array of `{ "cells": [...] }`, one cell per column). A cell can be a plain string or
  an object `{ "text": "...", "bold": true, "color": "1F9D55", "fill": "E9F7EE", "align": "center", "italics": true }`
  for emphasis (e.g. highlighting a priority column, shading alternating rows).
  Optionally add `totalRow: { "cells": [...] }` — always rendered in solid green with white bold
  text, for a grand-total line (see the investment table in `example-implementacao-agentes.json`).
  Optionally add `note: { "label": "Pagamento —", "text": "..." }` to render a light-green callout
  box right after the table (payment terms, caveats, etc.) — do NOT use emoji in `label`, some
  renderers show a broken box instead of the icon; use a short bold word instead, e.g. `"Nota —"`,
  `"Pagamento —"`, `"Propriedade —"`.

- **`"label_value"`** — two-column info table, no header row, left column bold on light-gray
  background. Good for scope/duration/monthly-fee summaries. Needs `rows`:
  `[{ "label": "Duração total estimada", "value": "2 meses" }, ...]`.

- **`"value_props"`** — same shape as `label_value` but the left column is bold green instead of
  black. Use for a "Por que a Movimento.ai?" style section.

### `"callout"`
Standalone highlighted box (not tied to a table) — e.g. an IP/ownership clause.
```jsonc
{ "type": "callout", "heading": "6. Propriedade da Solução", "label": "Propriedade —", "text": "..." }
```

### `"numbered_list"`
Simple `1. 2. 3.` list, e.g. "Próximos Passos".
```jsonc
{ "type": "numbered_list", "heading": "8. Próximos Passos", "items": ["Step one", "Step two"] }
```

## Worked examples

- `example-implementacao-agentes.json` — AI-agent implementation proposal (milestone-based pricing split across
  3 deliverables, monthly retainer after go-live, IP/ownership clause, bonuses).
- `example-treinamento.json` — in-person training/workshop proposal (audience & prerequisites table,
  module-by-module curriculum table, schedule table, flat-fee investment table, value-props table).

Read whichever is closer to the current request and adapt it — these two examples already cover
most of the patterns (milestone pricing vs. flat fee, sequential delivery vs. single session,
recurring retainer vs. one-off).
