import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { UnifiedTopicItem } from "../types/dashboard";
import {
  getSectionVisuals,
  getTopicGraphForTopic,
  getTopicTableForTopic,
} from "./topicVisualsGenerator";
import { tryParseStructuredTableBlock } from "../components/TopicContentRenderer";

export type TopicPaperSize = "a4" | "short" | "long";

export const TOPIC_PAPER_SIZES: Record<
  TopicPaperSize,
  { label: string; dimensions: [number, number] }
> = {
  a4: { label: "A4", dimensions: [210, 297] },
  short: { label: 'Short (8.5×11")', dimensions: [215.9, 279.4] },
  long: { label: 'Long (8.5×13")', dimensions: [215.9, 330.2] },
};

/**
 * Converts Unicode math symbols to PDF-safe ASCII/Latin-1 equivalents so Helvetica in jsPDF
 * never renders missing-glyph boxes.
 */
function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2212\u2013\u2014]/g, "-")
    .replace(/×/g, "x")
    .replace(/÷/g, "/")
    .replace(/·/g, "*")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/≠/g, "!=")
    .replace(/≈/g, "~=")
    .replace(/≡/g, "===")
    .replace(/⇒/g, "=>")
    .replace(/→/g, "->")
    .replace(/↔/g, "<->")
    .replace(/∞/g, "infinity")
    .replace(/√/g, "sqrt")
    .replace(/∑/g, "sum")
    .replace(/∫/g, "integral ")
    .replace(/∂/g, "d")
    .replace(/Δ/g, "Delta ")
    .replace(/π/g, "pi")
    .replace(/θ/g, "theta")
    .replace(/λ/g, "lambda")
    .replace(/μ/g, "mu")
    .replace(/σ/g, "sigma")
    .replace(/ε/g, "epsilon")
    .replace(/δ/g, "delta")
    .replace(/∪/g, " U ")
    .replace(/∩/g, " n ")
    .replace(/∈/g, " in ")
    .replace(/∉/g, " not in ")
    .replace(/⊆/g, " subseteq ")
    .replace(/⊂/g, " subset ")
    .replace(/∅/g, "empty set")
    .replace(/∧/g, " AND ")
    .replace(/∨/g, " OR ")
    .replace(/¬/g, "~")
    .replace(/ℝ/g, "R")
    .replace(/ℤ/g, "Z")
    .replace(/ℕ/g, "N")
    .replace(/ℚ/g, "Q")
    .replace(/⁰/g, "^0")
    .replace(/¹/g, "^1")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4")
    .replace(/⁵/g, "^5")
    .replace(/ⁿ/g, "^n")
    .replace(/⁻¹/g, "^-1")
    .replace(/ᵀ/g, "^T")
    .replace(/′/g, "'")
    .replace(/″/g, '"')
    .replace(/₀/g, "_0")
    .replace(/₁/g, "_1")
    .replace(/₂/g, "_2")
    .replace(/₃/g, "_3")
    .replace(/ᵢ/g, "_i")
    .replace(/ⱼ/g, "_j")
    .replace(/ₙ/g, "_n")
    .replace(/🎯|📝|💡|✓/g, "")
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, "");
}

/**
 * Renders an SVG string onto an offscreen canvas and returns a crisp PNG data URL.
 */
async function svgToPngDataUrl(svgString: string, width = 1000, height = 640): Promise<string | null> {
  return new Promise((resolve) => {
    try {
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            URL.revokeObjectURL(url);
            resolve(null);
            return;
          }
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const pngUrl = canvas.toDataURL("image/png");
          URL.revokeObjectURL(url);
          resolve(pngUrl);
        } catch {
          URL.revokeObjectURL(url);
          resolve(null);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    } catch {
      resolve(null);
    }
  });
}

export async function exportTopicToPdf(
  topic: UnifiedTopicItem,
  paperSize: TopicPaperSize = "a4"
): Promise<void> {
  const cfg = TOPIC_PAPER_SIZES[paperSize] || TOPIC_PAPER_SIZES.a4;
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: cfg.dimensions,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  const bottomLimit = pageHeight - 18;
  let cursorY = margin;

  const ensureSpace = (neededHeight: number) => {
    if (cursorY + neededHeight > bottomLimit) {
      doc.addPage();
      cursorY = margin;
    }
  };

  const addWrappedParagraph = (
    text: string,
    opts?: { fontSize?: number; bold?: boolean; color?: [number, number, number]; lineHeight?: number; spaceAfter?: number }
  ) => {
    const clean = sanitizePdfText(text).trim();
    if (!clean) return;
    const fontSize = opts?.fontSize ?? 10;
    const lineHeight = opts?.lineHeight ?? 4.8;
    doc.setFont("helvetica", opts?.bold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    const [r, g, b] = opts?.color ?? [31, 41, 55];
    doc.setTextColor(r, g, b);

    const lines = doc.splitTextToSize(clean, contentWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, margin, cursorY);
      cursorY += lineHeight;
    }
    cursorY += opts?.spaceAfter ?? 2.5;
  };

  const addMaroonTable = (headers: string[], rows: string[][], caption?: string) => {
    if (caption) {
      ensureSpace(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(128, 0, 24);
      doc.text(sanitizePdfText(caption.toUpperCase()), margin, cursorY);
      cursorY += 4.5;
    }
    ensureSpace(18);
    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin, bottom: 18 },
      head: [headers.map((h) => sanitizePdfText(h))],
      body: rows.map((row) => row.map((c) => sanitizePdfText(c))),
      styles: {
        font: "helvetica",
        fontSize: 8.5,
        textColor: [0, 0, 0],
        cellPadding: 2.5,
        lineColor: [128, 0, 24],
        lineWidth: 0.25,
      },
      headStyles: {
        fillColor: [128, 0, 24],
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [252, 231, 236],
      },
      bodyStyles: {
        fillColor: [255, 255, 255],
      },
    });
    cursorY = ((doc as any).lastAutoTable?.finalY ?? cursorY + 20) + 5;
  };

  const addGraphImage = async (svg: string, caption?: string) => {
    const pngUrl = await svgToPngDataUrl(svg, 1000, 640);
    if (!pngUrl) return;
    const imgW = Math.min(contentWidth, 125);
    const imgH = imgW * 0.64;
    ensureSpace(imgH + 10);
    const xPos = margin + (contentWidth - imgW) / 2;
    doc.setDrawColor(128, 0, 24);
    doc.setLineWidth(0.35);
    doc.rect(xPos, cursorY, imgW, imgH);
    doc.addImage(pngUrl, "PNG", xPos, cursorY, imgW, imgH);
    cursorY += imgH + 3.5;
    if (caption) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(107, 114, 128);
      doc.text(sanitizePdfText(caption), pageWidth / 2, cursorY, { align: "center" });
      cursorY += 5;
    }
  };

  // ── 1. Header Banner ──
  doc.setFillColor(128, 0, 24);
  doc.roundedRect(margin, cursorY, contentWidth, 22, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(253, 230, 235);
  doc.text(
    sanitizePdfText(`${topic.categoryLabel || "Curriculum"}  •  ${topic.chapter || "Topic"}`),
    margin + 5,
    cursorY + 7
  );
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  const titleLines = doc.splitTextToSize(sanitizePdfText(topic.title), contentWidth - 10) as string[];
  doc.text(titleLines[0] || "", margin + 5, cursorY + 15.5);
  cursorY += 27;

  if (topic.summary) {
    addWrappedParagraph(topic.summary, { fontSize: 10, color: [55, 65, 81], spaceAfter: 4 });
  }

  // ── 2. Topic-Level Visuals (Graph & Table) ──
  const seenKeys = new Set<string>();
  const topGraph = getTopicGraphForTopic(topic.title, topic.categoryLabel);
  if (topGraph) {
    seenKeys.add(`grp:${topGraph.caption}`);
    await addGraphImage(topGraph.svg, topGraph.caption);
  }
  const topTable = getTopicTableForTopic(topic.title, topic.categoryLabel);
  if (topTable) {
    seenKeys.add(`tbl:${topTable.caption}`);
    addMaroonTable(topTable.headers, topTable.rows, topTable.caption);
  }

  // ── 3. Body Sections, Tables, and Graphs ──
  const cleanedDetails = (topic.details || "")
    .replace(/\{?\s*["']?image["']?\s*:\s*["'][^"'\r\n]+["'][^}]*\}?/gi, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/^[ \t]*[\-─━═_]{5,}[ \t]*$/gm, "");

  const lines = cleanedDetails.split("\n");
  let idx = 0;
  let currentHeading = "";
  let textBuffer: string[] = [];

  const flushTextParagraphs = async () => {
    const joined = textBuffer.join("\n").trim();
    textBuffer = [];
    if (!joined) return;
    const paras = joined.split(/\n{2,}/);
    for (const para of paras) {
      const trimmed = para.trim();
      if (!trimmed) continue;

      const isSectionHeading =
        trimmed.startsWith("### ") ||
        /^\d+\.\s+[A-Z\s]{4,}/.test(trimmed) ||
        /^(QUICK REFERENCE|KEY TAKEAWAYS|THE BIG IDEA|SUMMARY)(\s|$|\/)/i.test(trimmed);

      if (isSectionHeading) {
        currentHeading = trimmed.replace(/^###\s*/, "");
        cursorY += 2;
        addWrappedParagraph(currentHeading, {
          fontSize: 11.5,
          bold: true,
          color: [128, 0, 24],
          lineHeight: 5.5,
          spaceAfter: 2,
        });

        const secVisuals = getSectionVisuals(currentHeading, topic.title, topic.categoryLabel);
        if (secVisuals.graph && secVisuals.graphKey && !seenKeys.has(secVisuals.graphKey)) {
          seenKeys.add(secVisuals.graphKey);
          await addGraphImage(secVisuals.graph.svg, secVisuals.graph.caption);
        }
        if (secVisuals.table && secVisuals.tableKey && !seenKeys.has(secVisuals.tableKey)) {
          seenKeys.add(secVisuals.tableKey);
          addMaroonTable(secVisuals.table.headers, secVisuals.table.rows, secVisuals.table.caption);
        }
        continue;
      }

      const structured = tryParseStructuredTableBlock(trimmed);
      if (structured) {
        addMaroonTable(structured.headers, structured.rows, structured.caption);
        continue;
      }

      if (/^Graph:\s*/i.test(trimmed)) {
        addWrappedParagraph(trimmed, { fontSize: 9.8, spaceAfter: 2 });
        const inlineGraph = getTopicGraphForTopic(`${currentHeading} ${trimmed}`, topic.categoryLabel);
        if (inlineGraph) {
          const gKey = `grp:${inlineGraph.caption}`;
          if (!seenKeys.has(gKey)) {
            seenKeys.add(gKey);
            await addGraphImage(inlineGraph.svg, inlineGraph.caption);
          }
        }
        continue;
      }

      addWrappedParagraph(trimmed, { fontSize: 9.8, spaceAfter: 2.5 });
    }
  };

  while (idx < lines.length) {
    const line = lines[idx].trim();
    if (line.startsWith("|") && line.endsWith("|") && idx + 1 < lines.length) {
      const nextLine = lines[idx + 1].trim();
      if (nextLine.startsWith("|") && nextLine.endsWith("|") && /^\|[\s:\-]+(\|[\s:\-]+)+\|$/.test(nextLine)) {
        await flushTextParagraphs();
        const headers = line.slice(1, -1).split("|").map((h) => h.trim());
        const rows: string[][] = [];
        let j = idx + 2;
        while (j < lines.length && lines[j].trim().startsWith("|") && lines[j].trim().endsWith("|")) {
          rows.push(lines[j].trim().slice(1, -1).split("|").map((c) => c.trim()));
          j++;
        }
        addMaroonTable(headers, rows);
        idx = j;
        continue;
      }
    }
    textBuffer.push(lines[idx]);
    idx++;
  }
  await flushTextParagraphs();

  // ── 4. Practice Problems ──
  if (Array.isArray(topic.examples) && topic.examples.length > 0) {
    cursorY += 3;
    addWrappedParagraph(`Practice Problems (${topic.examples.length})`, {
      fontSize: 11.5,
      bold: true,
      color: [128, 0, 24],
      spaceAfter: 2,
    });
    const exRows = topic.examples.map((ex, i) => [
      `Problem ${i + 1}`,
      typeof ex === "string" ? ex : (ex as any).question || JSON.stringify(ex),
    ]);
    addMaroonTable(["#", "Practice Problem"], exRows);
  }

  // ── 5. Page Numbers Footer on Every Page ──
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.25);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(107, 114, 128);
    doc.text(sanitizePdfText(`MathWorkspace  |  ${topic.title}`), margin, pageHeight - 8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(128, 0, 24);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: "right" });
  }

  const safeFileName = (topic.title || "topic")
    .replace(/[^a-z0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
  doc.save(`${safeFileName}_${paperSize}.pdf`);
}
