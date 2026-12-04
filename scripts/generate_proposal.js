#!/usr/bin/env node
/**
 * Generate a movimento.ai branded commercial proposal (.docx) from a JSON config.
 *
 * Usage:
 *   node generate_proposal.js <config.json> <output.docx>
 *
 * See ../references/schema.md for the full JSON schema and
 * ../references/example-*.json for worked examples.
 */
const {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  VerticalAlign, TableLayoutType, ImageRun,
} = require("docx");
const fs = require("fs");
const path = require("path");

// ---------- Brand palette (movimento.ai) ----------
const BLACK = "000000";
const GREEN = "1F9D55";
const GREEN_BRIGHT = "27AE60";
const LIGHTGREEN_BG = "E9F7EE";
const LIGHTGRAY_BG = "F2F2F0";
const GRAY = "666666";
const TEXT = "222222";
const WHITE = "FFFFFF";
const FONT = "Calibri";
const CONTENT_WIDTH = 10106; // DXA — matches A4 page with 900 dxa margins on each side

// ---------- Low-level building blocks ----------
function sectionHeader(text) {
  return new Paragraph({
    spacing: { before: 380, after: 160 },
    border: { bottom: { color: GREEN, space: 4, style: BorderStyle.SINGLE, size: 10 } },
    children: [new TextRun({ text, bold: true, color: BLACK, size: 25, font: FONT })],
  });
}

function body(text) {
  return new Paragraph({
    spacing: { after: 140, line: 300 },
    children: [new TextRun({ text, size: 20, font: FONT, color: TEXT })],
  });
}

function boldLead(text) {
  return new Paragraph({
    spacing: { before: 100, after: 80 },
    children: [new TextRun({ text, bold: true, size: 20, font: FONT, color: TEXT })],
  });
}

function arrowBullet(text) {
  return new Paragraph({
    spacing: { after: 60, line: 280 },
    indent: { left: 260 },
    children: [
      new TextRun({ text: "▸ ", bold: true, color: GREEN, size: 20, font: FONT }),
      new TextRun({ text, size: 20, font: FONT, color: TEXT }),
    ],
  });
}

// NOTE: avoid emoji glyphs in the label — many renderers (incl. LibreOffice,
// used to preview the doc) don't have a color-emoji font and show a tofu box.
// Use short bold text labels instead, e.g. "Nota —", "Pagamento —".
function calloutBox(label, text) {
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, color: "auto", fill: LIGHTGREEN_BG },
            margins: { top: 140, bottom: 140, left: 200, right: 200 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: label + "  ", bold: true, size: 20, font: FONT, color: "1A5C33" }),
                  new TextRun({ text, italics: true, bold: true, size: 20, font: FONT, color: "1A5C33" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function spacer(h = 120) {
  return new Paragraph({ spacing: { before: h }, children: [] });
}

// The icon (green nested chevrons) bundled with the skill at assets/logo-icon.png.
// `brand.icon` in the config can override this with a different absolute path.
function resolveIconPath(brand) {
  if (brand && brand.icon) {
    return fs.existsSync(brand.icon) ? brand.icon : null;
  }
  const bundled = path.join(__dirname, "..", "assets", "logo-icon.png");
  return fs.existsSync(bundled) ? bundled : null;
}

function brandBar(brand) {
  const textParagraphs = [
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: brand.name || "MOVIMENTO.AI", bold: true, color: WHITE, size: 26, font: FONT })],
    }),
    new Paragraph({
      children: [new TextRun({ text: brand.tagline || "Inteligência Artificial Aplicada aos Negócios", color: "DDDDDD", size: 18, font: FONT })],
    }),
  ];

  const iconPath = resolveIconPath(brand);

  if (!iconPath) {
    // Fallback: text-only bar (no icon asset available).
    return new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      layout: TableLayoutType.FIXED,
      columnWidths: [CONTENT_WIDTH],
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: CONTENT_WIDTH, type: WidthType.DXA },
              shading: { type: ShadingType.CLEAR, color: "auto", fill: BLACK },
              margins: { top: 160, bottom: 160, left: 220, right: 220 },
              children: textParagraphs,
            }),
          ],
        }),
      ],
    });
  }

  const iconColW = 820;
  const textColW = CONTENT_WIDTH - iconColW;
  const iconBuffer = fs.readFileSync(iconPath);

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [iconColW, textColW],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: iconColW, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, color: "auto", fill: BLACK },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 160, bottom: 160, left: 220, right: 120 },
            children: [
              new Paragraph({
                children: [
                  new ImageRun({
                    data: iconBuffer,
                    type: "png",
                    transformation: { width: 42, height: 42 },
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: textColW, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, color: "auto", fill: BLACK },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 160, bottom: 160, left: 0, right: 220 },
            children: textParagraphs,
          }),
        ],
      }),
    ],
  });
}

function greenRule() {
  return new Paragraph({
    spacing: { before: 0, after: 200 },
    border: { bottom: { color: GREEN, space: 1, style: BorderStyle.SINGLE, size: 14 } },
    children: [],
  });
}

function titleBox(meta) {
  const lines = [
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: meta.tag || "PROPOSTA COMERCIAL", bold: true, color: GREEN, size: 18, font: FONT })],
    }),
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: meta.title, bold: true, color: BLACK, size: 40, font: FONT })],
    }),
  ];
  if (meta.subtitle) {
    lines.push(new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: meta.subtitle, bold: true, color: GREEN, size: 24, font: FONT })],
    }));
  }
  if (meta.meta_line) {
    lines.push(new Paragraph({
      children: [new TextRun({ text: meta.meta_line, color: GRAY, size: 19, font: FONT })],
    }));
  }
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, color: "auto", fill: LIGHTGREEN_BG },
            margins: { top: 220, bottom: 220, left: 240, right: 240 },
            children: lines,
          }),
        ],
      }),
    ],
  });
}

function infoBox(recipient, date) {
  const colW = CONTENT_WIDTH / 2;
  function cell(label, line1, line2) {
    return new TableCell({
      width: { size: colW, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, color: "auto", fill: LIGHTGRAY_BG },
      margins: { top: 160, bottom: 160, left: 220, right: 220 },
      children: [
        new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: label, bold: true, color: GREEN, size: 17, font: FONT })] }),
        new Paragraph({ spacing: { after: 30 }, children: [new TextRun({ text: line1, bold: true, color: BLACK, size: 21, font: FONT })] }),
        new Paragraph({ children: [new TextRun({ text: line2 || "", color: GRAY, size: 18, font: FONT })] }),
      ],
    });
  }
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [colW, colW],
    rows: [
      new TableRow({
        children: [
          cell(recipient.label || "DESTINATÁRIO", recipient.name, recipient.detail),
          cell(date.label || "DATA", date.value, date.validity),
        ],
      }),
    ],
  });
}

function bylineParagraph(text) {
  return new Paragraph({
    spacing: { before: 160, after: 100 },
    children: [new TextRun({ text, italics: true, color: GRAY, size: 18, font: FONT })],
  });
}

function headerCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: "auto", fill: BLACK },
    margins: { top: 110, bottom: 110, left: 140, right: 140 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: WHITE, size: 19, font: FONT })] })],
  });
}

function dataCell(text, width, opts = {}) {
  const align = opts.align === "center" ? AlignmentType.CENTER
    : opts.align === "right" ? AlignmentType.RIGHT
    : AlignmentType.LEFT;
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: "auto", fill: opts.fill || WHITE },
    margins: { top: 110, bottom: 110, left: 140, right: 140 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: align,
      children: [new TextRun({
        text: text || "",
        size: 19,
        font: FONT,
        bold: !!opts.bold,
        italics: !!opts.italics,
        color: opts.color || TEXT,
      })],
    })],
  });
}

// ---------- Table section builder (3 styles: header / label_value / value_props) ----------
function buildTableSection(section) {
  const style = section.style || "header";

  if (style === "label_value" || style === "value_props") {
    const labelColor = style === "value_props" ? GREEN : BLACK;
    const labelW = Math.round(CONTENT_WIDTH * 0.28);
    const colW = [labelW, CONTENT_WIDTH - labelW];
    return new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      layout: TableLayoutType.FIXED,
      columnWidths: colW,
      rows: section.rows.map(r => new TableRow({
        children: [
          dataCell(r.label, colW[0], { bold: true, color: labelColor, fill: LIGHTGRAY_BG }),
          dataCell(r.value, colW[1], { fill: WHITE }),
        ],
      })),
    });
  }

  // style === "header": black header row, optional highlighted total row
  const cols = section.columns || [];
  const weightSum = cols.reduce((a, c) => a + (c.width || 1), 0);
  const colW = cols.map(c => Math.round(CONTENT_WIDTH * ((c.width || 1) / weightSum)));

  const headerRow = new TableRow({
    tableHeader: true,
    children: cols.map((c, i) => headerCell(c.header, colW[i])),
  });

  const bodyRows = (section.rows || []).map(row => new TableRow({
    children: row.cells.map((cell, i) => {
      const c = typeof cell === "string" ? { text: cell } : cell;
      return dataCell(c.text, colW[i], c);
    }),
  }));

  const rows = [headerRow, ...bodyRows];

  if (section.totalRow) {
    rows.push(new TableRow({
      children: section.totalRow.cells.map((cell, i) => {
        const c = typeof cell === "string" ? { text: cell } : cell;
        return dataCell(c.text, colW[i], { ...c, bold: true, color: WHITE, fill: GREEN_BRIGHT });
      }),
    }));
  }

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: colW,
    rows,
  });
}

// ---------- Main ----------
function main() {
  const [, , configPath, outPath] = process.argv;
  if (!configPath || !outPath) {
    console.error("Usage: node generate_proposal.js <config.json> <output.docx>");
    process.exit(1);
  }
  const cfg = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const children = [];

  children.push(brandBar(cfg.brand || {}));
  children.push(greenRule());
  children.push(titleBox(cfg.meta));
  children.push(spacer(160));
  children.push(infoBox(cfg.recipient, cfg.date));
  if (cfg.byline) children.push(bylineParagraph(cfg.byline));
  children.push(greenRule());

  (cfg.sections || []).forEach(section => {
    children.push(sectionHeader(section.heading));
    if (section.intro) children.push(body(section.intro));

    if (section.type === "text") {
      (section.paragraphs || []).forEach(p => children.push(body(p)));
      if (section.bold_lead) children.push(boldLead(section.bold_lead));
      (section.bullets || []).forEach(b => children.push(arrowBullet(b)));
    } else if (section.type === "table") {
      children.push(buildTableSection(section));
      if (section.note) {
        children.push(spacer(160));
        children.push(calloutBox(section.note.label, section.note.text));
      }
    } else if (section.type === "callout") {
      children.push(calloutBox(section.label, section.text));
    } else if (section.type === "numbered_list") {
      (section.items || []).forEach((t, i) => {
        children.push(new Paragraph({
          spacing: { after: 80 },
          indent: { left: 260 },
          children: [new TextRun({ text: `${i + 1}. ${t}`, size: 20, font: FONT, color: TEXT })],
        }));
      });
    }
  });

  if (cfg.footer) {
    children.push(spacer(300));
    children.push(new Paragraph({
      spacing: { after: 140 },
      border: { top: { color: GREEN, space: 6, style: BorderStyle.SINGLE, size: 8 } },
      children: [],
    }));
    children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: cfg.footer.name, bold: true, size: 21, font: FONT, color: BLACK })] }));
    if (cfg.footer.role_line) {
      children.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: cfg.footer.role_line, size: 18, font: FONT, color: GRAY })] }));
    }
    if (cfg.footer.contact_line) {
      children.push(new Paragraph({ children: [new TextRun({ text: cfg.footer.contact_line, size: 18, font: FONT, color: GRAY })] }));
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 900, bottom: 900, left: 900, right: 900 },
          },
        },
        children,
      },
    ],
  });

  Packer.toBuffer(doc).then(buf => {
    fs.writeFileSync(outPath, buf);
    console.log("Wrote " + outPath);
  });
}

main();
