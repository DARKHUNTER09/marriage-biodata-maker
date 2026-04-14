import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType,
} from "docx";
import { SECTIONS } from "../data/sections.js";

function makeRow(label, value) {
  const cellBorder = {
    top:    { style: BorderStyle.NONE },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" },
    left:   { style: BorderStyle.NONE },
    right:  { style: BorderStyle.NONE },
  };
  return new TableRow({
    children: [
      new TableCell({
        width: { size: 3600, type: WidthType.DXA },
        borders: cellBorder,
        shading: { fill: "F8F8F8", type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 80 },
        children: [
          new Paragraph({
            children: [new TextRun({ text: label, bold: true, size: 22, color: "555555", font: "Arial" })],
          }),
        ],
      }),
      new TableCell({
        width: { size: 5760, type: WidthType.DXA },
        borders: cellBorder,
        margins: { top: 80, bottom: 80, left: 120, right: 80 },
        children: [
          new Paragraph({
            children: [new TextRun({ text: value || "—", size: 22, font: "Arial" })],
          }),
        ],
      }),
    ],
  });
}

/**
 * Builds and downloads a .docx file from the biodata form data.
 *
 * @param {object} formData
 * @param {string} accentColor  - hex with #
 */
export async function exportWord(formData, accentColor) {
  const accentHex = accentColor.replace("#", "");

  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [new TextRun({ text: "ॐ श्री गणेशाय नमः", size: 24, color: accentHex, font: "Arial" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [new TextRun({ text: formData.fullName || "Biodata", bold: true, size: 44, color: accentHex, font: "Arial" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 300 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: accentHex, space: 6 } },
      children: [new TextRun({ text: "Marriage Biodata", size: 26, color: "888888", font: "Arial" })],
    }),

    // All sections
    ...SECTIONS.flatMap((section) => {
      const filled = section.fields.filter((f) => formData[f.id]);
      if (filled.length === 0) return [];
      return [
        new Paragraph({
          spacing: { before: 320, after: 120 },
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: accentHex, space: 4 } },
          children: [
            new TextRun({ text: `${section.icon}  ${section.label}`, bold: true, size: 28, color: accentHex, font: "Arial" }),
          ],
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [3600, 5760],
          rows: filled.map((f) => makeRow(f.label, formData[f.id])),
        }),
      ];
    }),

    // Footer
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 400 },
      border: { top: { style: BorderStyle.SINGLE, size: 2, color: "DDDDDD", space: 8 } },
      children: [
        new TextRun({ text: "❦ Created with Marriage Biodata Maker ❦", size: 18, color: "AAAAAA", font: "Arial" }),
      ],
    }),
  ];

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
        },
      },
      children,
    }],
  });

  const blob = await Packer.toBlob(doc);
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `${formData.fullName || "biodata"}_biodata.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
