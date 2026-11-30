// filename: src/utils/pdfTopicExtractor.ts
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// Configure worker safely for browser environments
if (typeof window !== "undefined") {
  try {
    if (pdfjsWorker) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;
    } else {
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || "4.10.38"}/pdf.worker.min.mjs`;
    }
  } catch {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs`;
  }
}

export interface ExtractedPageText {
  pageNumber: number;
  text: string;
}

export interface ExtractedDocumentResult {
  fileName: string;
  totalPages: number;
  fullText: string;
  pages: ExtractedPageText[];
}

/**
 * Extracts raw textual content page-by-page from an uploaded PDF File.
 */
export async function extractTextFromPdf(
  file: File,
  onProgress?: (progressPercent: number, currentPage: number, totalPages: number) => void
): Promise<ExtractedDocumentResult> {
  // If plain text or markdown file was uploaded as fallback
  if (file.type.includes("text") || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
    const text = await file.text();
    return {
      fileName: file.name,
      totalPages: 1,
      fullText: text,
      pages: [{ pageNumber: 1, text }],
    };
  }

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const pages: ExtractedPageText[] = [];
  const fullTextParts: string[] = [];

  for (let i = 1; i <= numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();

    // Group items into coherent lines and paragraphs based on spatial vertical and horizontal coordinates
    const items = (textContent.items as Array<{
      str: string;
      transform?: number[];
      width?: number;
      height?: number;
      hasEOL?: boolean;
    }>).filter((item) => typeof item.str === "string" && item.str.length > 0);

    let pageText = "";

    if (items.length > 0 && Array.isArray(items[0].transform) && items[0].transform.length >= 6) {
      // Cluster items by vertical line position (Y coordinate: transform[5])
      // Round to nearest 4px to accommodate minor font baseline jitter
      const lineMap = new Map<number, typeof items>();
      for (const it of items) {
        const rawY = it.transform ? it.transform[5] : 0;
        const bucketY = Math.round(rawY / 4) * 4;
        if (!lineMap.has(bucketY)) {
          lineMap.set(bucketY, []);
        }
        lineMap.get(bucketY)!.push(it);
      }

      // PDF coordinate system has Y increasing upwards (top of page has highest Y)
      const sortedYs = Array.from(lineMap.keys()).sort((a, b) => b - a);
      const lines: string[] = [];
      let lastY = sortedYs[0] || 0;

      for (const y of sortedYs) {
        const lineItems = lineMap.get(y)!;
        // Sort items left-to-right (X coordinate: transform[4])
        lineItems.sort((a, b) => (a.transform ? a.transform[4] : 0) - (b.transform ? b.transform[4] : 0));

        const lineStr = lineItems
          .map((it) => it.str)
          .join(" ")
          .replace(/[ \t]+/g, " ")
          .trim();

        if (lineStr.length > 0) {
          const yGap = Math.abs(lastY - y);
          // If vertical jump between lines is larger than normal line height (> 18px), create paragraph break
          if (lines.length > 0 && yGap > 18) {
            lines.push(""); // Produces an extra newline for \n\n
          }
          lines.push(lineStr);
          lastY = y;
        }
      }
      pageText = lines.join("\n").trim();
    } else {
      // Fallback if transform coordinates are absent
      pageText = items
        .map((item) => item.str + (item.hasEOL ? "\n" : " "))
        .join("")
        .replace(/[ \t]+/g, " ")
        .trim();
    }

    pages.push({ pageNumber: i, text: pageText });
    fullTextParts.push(pageText);

    if (onProgress) {
      const percent = Math.round((i / numPages) * 100);
      onProgress(percent, i, numPages);
    }
  }

  return {
    fileName: file.name,
    totalPages: numPages,
    fullText: fullTextParts.join("\n\n"),
    pages,
  };
}
