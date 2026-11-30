import React, { useState, useMemo } from "react";
import { FileText, ZoomIn, X, Image as ImageIcon } from "lucide-react";

export interface ContentSegment {
  type: "text" | "image";
  value: string;
  alt?: string;
  size?: TopicImageSize;
}

/**
 * Regular expression to match various ways an image can be declared in topic details:
 * 1) "image": "/images/cbum.jpg", or {"image": "...", "size": "sm"} or 'image': '...'
 * 2) ![alt text](/images/cbum.jpg)
 * 3) <img src="/images/cbum.jpg" alt="..." />
 * 4) [image: /images/cbum.jpg]
 */
export const TOPIC_IMAGE_REGEX = /(?:\{?\s*["']?image["']?\s*:\s*["']([^"'\r\n]+)["'](?:\s*,\s*["']?size["']?\s*:\s*["'](sm|md|lg|xl|full)["'])?\s*,?\s*\}?|!\[([^\]]*)\]\(([^)]+)\)|<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>|\[image:\s*([^\s\]]+)\])/gi;

/**
 * Strips raw leaked URL-encoded SVG markup (e.g. "%3Csvg", "3%38%20font-family")
 * that might have accidentally leaked into text segments.
 */
function sanitizeTextContent(text: string): string {
  if (!text) return "";
  return text
    .replace(/%3Csvg[\s\S]*?(?:%3C%2Fsvg%3E|%3c%2fsvg%3e)/gi, "")
    .replace(/3%38%20font-family[\s\S]*?(?=\n\n|━|$)/gi, "")
    .replace(/data:image\/svg\+xml;utf8,[^\s\n]+/g, "")
    .replace(/%20[a-zA-Z0-9%=-]{20,}/g, "")
    .replace(/\n{3,}/g, "\n\n");
}

/**
 * Extracts the first image URL declared in a text if any exists.
 */
export function extractFirstImage(text: string | undefined): string | null {
  if (!text) return null;
  const regex = new RegExp(TOPIC_IMAGE_REGEX.source, "i");
  const match = regex.exec(text);
  if (!match) return null;
  let url = (match[1] || match[4] || match[5] || match[6] || "").trim() || null;
  if (url && !url.startsWith("/") && !url.startsWith("http://") && !url.startsWith("https://") && !url.startsWith("data:")) {
    url = "/" + url;
  }
  return url;
}

/**
 * Parses raw text into segments of text and images.
 */
export function parseContentWithImages(rawContent: string): ContentSegment[] {
  if (!rawContent) return [];

  const segments: ContentSegment[] = [];
  let lastIndex = 0;
  const regex = new RegExp(TOPIC_IMAGE_REGEX.source, "gi");
  let match: RegExpExecArray | null;

  while ((match = regex.exec(rawContent)) !== null) {
    if (match.index > lastIndex) {
      const text = rawContent.substring(lastIndex, match.index);
      const cleaned = sanitizeTextContent(text);
      if (cleaned.trim()) {
        segments.push({ type: "text", value: cleaned });
      }
    }

    let url = "";
    let alt = "";
    let size: TopicImageSize | undefined = undefined;

    if (match[1]) {
      // "image": "/images/cbum.jpg"
      url = match[1].trim();
      if (match[2]) {
        size = match[2].toLowerCase() as TopicImageSize;
      }
    } else if (match[4]) {
      // ![alt](url)
      alt = (match[3] || "").trim();
      url = match[4].trim();
    } else if (match[5]) {
      // <img src="url" />
      url = match[5].trim();
    } else if (match[6]) {
      // [image: url]
      url = match[6].trim();
    }

    if (url) {
      // Support size parameter in URL: e.g. "foo.png?size=sm" or "foo.png|sm"
      if (url.includes("|")) {
        const parts = url.split("|");
        url = parts[0].trim();
        const s = parts[1].trim().toLowerCase();
        if (s in TOPIC_SIZE_CONFIG) {
          size = s as TopicImageSize;
        }
      } else if (url.includes("?size=")) {
        const parts = url.split("?size=");
        url = parts[0].trim();
        const s = parts[1].trim().toLowerCase();
        if (s in TOPIC_SIZE_CONFIG) {
          size = s as TopicImageSize;
        }
      }

      // Normalize relative path if needed: e.g. "images/foo.jpg" -> "/images/foo.jpg"
      if (!url.startsWith("/") && !url.startsWith("http://") && !url.startsWith("https://") && !url.startsWith("data:")) {
        url = "/" + url;
      }
      segments.push({
        type: "image",
        value: url,
        alt: alt || "Topic Diagram",
        size,
      });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < rawContent.length) {
    const text = rawContent.substring(lastIndex);
    const cleaned = sanitizeTextContent(text);
    if (cleaned.trim()) {
      segments.push({ type: "text", value: cleaned });
    }
  }

  return segments;
}

export const TOPIC_SIZE_CONFIG = {
  sm: { container: "max-w-sm", height: "max-h-[200px]" },
  md: { container: "max-w-md", height: "max-h-[270px]" },
  lg: { container: "max-w-lg", height: "max-h-[340px]" },
  xl: { container: "max-w-xl", height: "max-h-[400px]" },
  full: { container: "max-w-2xl", height: "max-h-[440px]" },
} as const;

export type TopicImageSize = keyof typeof TOPIC_SIZE_CONFIG;

/**
 * Safely decodes any SVG format (Raw XML, Base64 Data URL, or URL-encoded Data URL)
 * with complete UTF-8 character preservation.
 */
export function decodeSvgSafe(src: string | undefined): string | null {
  if (!src || typeof src !== "string") return null;
  const trimmed = src.trim();

  // 1. Raw SVG markup
  if (trimmed.startsWith("<svg") && trimmed.includes("</svg>")) {
    return trimmed;
  }

  // 2. Base64 Data URL
  if (trimmed.includes(";base64,")) {
    try {
      const b64 = trimmed.split(";base64,")[1].trim();
      if (typeof window !== "undefined" && typeof window.atob === "function") {
        const binStr = window.atob(b64);
        const bytes = Uint8Array.from(binStr, (m) => m.charCodeAt(0));
        const decoded = new TextDecoder("utf-8").decode(bytes);
        if (decoded.includes("<svg") && decoded.includes("</svg>")) {
          return decoded;
        }
      }
    } catch (e) {
      console.warn("Base64 decode failed:", e);
    }
  }

  // 3. Percent-encoded Data URL (e.g. data:image/svg+xml;utf8,... or data:image/svg+xml,...)
  if (
    trimmed.includes("data:image/svg+xml") ||
    trimmed.includes("%3Csvg") ||
    trimmed.includes("%3csvg")
  ) {
    try {
      let rawPayload = trimmed;
      if (rawPayload.includes(",")) {
        rawPayload = rawPayload.substring(rawPayload.indexOf(",") + 1);
      }
      let decoded = "";
      try {
        decoded = decodeURIComponent(rawPayload);
      } catch {
        try {
          decoded = unescape(rawPayload);
        } catch {}
      }
      if (decoded.includes("<svg") && decoded.includes("</svg>")) {
        return decoded;
      }
    } catch (e) {
      console.warn("URL decode failed:", e);
    }
  }

  return null;
}

export function TopicImage({
  src,
  alt = "Topic Diagram",
  isDark = false,
  size = "md",
}: {
  src: string;
  alt?: string;
  isDark?: boolean;
  size?: TopicImageSize;
}) {
  const [loadError, setLoadError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const sizeCfg = TOPIC_SIZE_CONFIG[size] || TOPIC_SIZE_CONFIG.md;

  // Normalize image source to ensure leading slash for relative asset paths
  const normalizedSrc = useMemo(() => {
    if (!src) return "";
    let s = src.trim();
    if (
      !s.startsWith("/") &&
      !s.startsWith("http://") &&
      !s.startsWith("https://") &&
      !s.startsWith("data:")
    ) {
      s = "/" + s;
    }
    return s;
  }, [src]);

  // Decode direct SVG XML or SVG data-url without synthesizing artificial graphs
  const activeSvg = useMemo(() => {
    return decodeSvgSafe(src);
  }, [src]);

  return (
    <>
      <figure className="my-5 flex flex-col items-center justify-center w-full not-prose select-none">
        <div
          className={`group relative w-full ${sizeCfg.container} overflow-hidden rounded-2xl border transition-all duration-200 shadow-sm hover:shadow-md ${
            isDark
              ? "border-white/20 bg-[#0F172A] hover:border-white/40"
              : "border-[#BBF7D0] bg-white hover:border-[#166534]/50"
          }`}
        >
          {activeSvg ? (
            /* Render SVG vector diagram directly */
            <div
              className="relative p-2 sm:p-3 bg-[#0b1610] flex items-center justify-center cursor-pointer overflow-hidden rounded-2xl w-full"
              onClick={() => setIsZoomed(true)}
              title="Click to zoom diagram"
            >
              <div
                className="w-full h-auto min-h-[220px] max-h-[380px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-auto [&>svg]:aspect-[540/320] [&>svg]:max-h-[340px] [&>svg]:rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                dangerouslySetInnerHTML={{ __html: activeSvg }}
              />
              <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs text-white p-1.5 rounded-lg shadow-md hover:bg-black/80">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
            </div>
          ) : loadError ? (
            /* Clean fallback when an image file fails to load */
            <div
              className={`p-5 sm:p-6 text-center flex flex-col items-center justify-center space-y-3 ${
                isDark ? "bg-white/5" : "bg-[#F0FDF4]"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs ${
                  isDark
                    ? "bg-white/10 text-white/80"
                    : "bg-[#DCFCE7] text-[#166534]"
                }`}
              >
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p
                  className={`text-sm font-bold ${
                    isDark ? "text-white" : "text-[#166534]"
                  }`}
                >
                  Topic Diagram: {alt}
                </p>
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded inline-block ${
                    isDark
                      ? "bg-black/50 text-gray-300"
                      : "bg-[#166534]/5 text-[#166534] border border-[#166534]/20"
                  }`}
                >
                  {normalizedSrc || src}
                </code>
              </div>
            </div>
          ) : (
            /* Regular topic image */
            <div
              className="relative p-2 sm:p-3 bg-white dark:bg-slate-900 flex items-center justify-center cursor-pointer overflow-hidden"
              onClick={() => setIsZoomed(true)}
              title="Click to zoom image"
            >
              <img
                src={normalizedSrc}
                alt={alt}
                onError={() => setLoadError(true)}
                className={`w-full h-auto ${sizeCfg.height} object-contain rounded-xl mx-auto transition-transform duration-300 group-hover:scale-[1.01]`}
                loading="lazy"
              />
              <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs text-white p-1.5 rounded-lg shadow-md hover:bg-black/80">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
            </div>
          )}
        </div>
        {alt && alt !== "Topic Diagram" && (
          <figcaption
            className={`text-xs mt-2 font-medium tracking-wide ${
              isDark ? "text-gray-400" : "text-[#6B7280]"
            }`}
          >
            {alt}
          </figcaption>
        )}
      </figure>

      {/* Zoom Lightbox Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in cursor-zoom-out"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-[#0b1610] rounded-2xl p-4 shadow-2xl overflow-hidden cursor-default flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all shadow-md cursor-pointer"
              title="Close image view"
            >
              <X className="w-5 h-5" />
            </button>
            {activeSvg ? (
              <div
                className="w-full max-h-[82vh] overflow-auto flex items-center justify-center [&>svg]:max-h-[80vh] [&>svg]:w-auto [&>svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: activeSvg }}
              />
            ) : (
              <img
                src={normalizedSrc}
                alt={alt}
                className="w-auto h-auto max-h-[82vh] max-w-full object-contain rounded-xl mx-auto"
              />
            )}
            {alt && alt !== "Topic Diagram" && (
              <p className="text-center text-xs text-emerald-400 font-medium mt-2">{alt}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Parses and renders Markdown tables or text lines.
 */
function renderContentWithTables(text: string, isDark: boolean) {
  const lines = text.split("\n");
  const blocks: Array<{ type: "table"; headers: string[]; rows: string[][] } | { type: "text"; lines: string[] }> = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();

    // Check if current line starts a markdown table: e.g. "| col1 | col2 |"
    if (line.startsWith("|") && line.endsWith("|") && i + 1 < lines.length) {
      const nextLine = lines[i + 1].trim();
      // Next line must be delimiter: e.g. "| --- | --- |" or "|:---|:---:|"
      if (nextLine.startsWith("|") && nextLine.endsWith("|") && /^\|[\s:\-]+(\|[\s:\-]+)+\|$/.test(nextLine)) {
        const headers = line
          .slice(1, -1)
          .split("|")
          .map((h) => h.trim());

        const rows: string[][] = [];
        let j = i + 2;
        while (j < lines.length && lines[j].trim().startsWith("|") && lines[j].trim().endsWith("|")) {
          const rowCells = lines[j]
            .trim()
            .slice(1, -1)
            .split("|")
            .map((c) => c.trim());
          rows.push(rowCells);
          j++;
        }

        blocks.push({ type: "table", headers, rows });
        i = j;
        continue;
      }
    }

    // Accumulate regular text lines
    const lastBlock = blocks[blocks.length - 1];
    if (lastBlock && lastBlock.type === "text") {
      lastBlock.lines.push(lines[i]);
    } else {
      blocks.push({ type: "text", lines: [lines[i]] });
    }
    i++;
  }

  return blocks.map((block, bIdx) => {
    if (block.type === "table") {
      return (
        <div
          key={`tbl-block-${bIdx}`}
          className="overflow-x-auto my-4 rounded-xl border border-emerald-200/90 dark:border-slate-700 shadow-xs"
        >
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-emerald-50 dark:bg-emerald-950/70 text-[#166534] dark:text-emerald-300 font-bold border-b border-emerald-200 dark:border-slate-700">
              <tr>
                {block.headers.map((h, hIdx) => (
                  <th key={hIdx} className="py-2.5 px-3.5 uppercase tracking-wider text-[11px]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={`transition-colors ${
                    rIdx % 2 === 0
                      ? "bg-white dark:bg-[#161F30]"
                      : "bg-gray-50/60 dark:bg-slate-800/40"
                  } hover:bg-emerald-50/40 dark:hover:bg-slate-800`}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="py-2.5 px-3.5 text-gray-700 dark:text-slate-300 font-medium"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    const paragraphs = block.lines.join("\n").split(/\n{2,}/);
    return (
      <div key={`txt-block-${bIdx}`} className="space-y-4 my-2.5">
        {paragraphs.map((para, pIdx) => {
          const trimmed = para.trim();
          if (!trimmed) return null;

          // Horizontal divider
          if (/^━+$/.test(trimmed.replace(/\s+/g, "")) || /^[\-─━═_]{5,}$/.test(trimmed)) {
            return (
              <hr
                key={`hr-${pIdx}`}
                className="my-5 border-gray-200 dark:border-slate-700/80"
              />
            );
          }

          // Section Callout: Practice / Checkpoints ("YOUR TURN")
          if (trimmed.startsWith("### 🎯") || trimmed.startsWith("🎯 YOUR TURN")) {
            return (
              <div
                key={`p-${pIdx}`}
                className="my-4 p-4 rounded-2xl border border-emerald-300 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/40 shadow-xs"
              >
                <div className="font-extrabold text-sm text-[#166534] dark:text-emerald-300 flex items-center gap-2 mb-2">
                  <span>🎯 Checkpoint &amp; Practice Problems</span>
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed text-gray-800 dark:text-slate-200 whitespace-pre-line">
                  {renderFormattedText(trimmed.replace(/^###\s*🎯\s*/, ""), isDark)}
                </div>
              </div>
            );
          }

          // Section Callout: Example
          if (trimmed.startsWith("### 📝") || trimmed.startsWith("📝 Example")) {
            return (
              <div
                key={`p-${pIdx}`}
                className="my-4 p-4 rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/60 dark:bg-blue-950/30 shadow-xs"
              >
                <div className="font-extrabold text-sm text-blue-900 dark:text-blue-300 flex items-center gap-2 mb-2">
                  <span>📝 Worked Derivation / Example</span>
                </div>
                <div className="text-xs sm:text-[13.5px] leading-relaxed text-gray-800 dark:text-slate-200 whitespace-pre-line">
                  {renderFormattedText(trimmed.replace(/^###\s*📝\s*/, ""), isDark)}
                </div>
              </div>
            );
          }

          // Section Heading (e.g. "### Heading" or "1. UNDERSTANDING...")
          if (trimmed.startsWith("### ") || /^\d+\.\s+[A-Z\s]{4,}/.test(trimmed)) {
            const headingText = trimmed.replace(/^###\s*/, "");
            return (
              <div key={`p-${pIdx}`} className="pt-3 pb-1">
                <h3 className="text-base sm:text-lg font-black tracking-tight text-gray-900 dark:text-slate-100">
                  {headingText}
                </h3>
              </div>
            );
          }

          // Solution Callout Block
          if (trimmed.startsWith("**Solution") || trimmed.startsWith("Solution:")) {
            return (
              <div
                key={`p-${pIdx}`}
                className="my-3 p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-xs sm:text-[13.5px] leading-relaxed text-gray-800 dark:text-slate-200 whitespace-pre-line"
              >
                {renderFormattedText(trimmed, isDark)}
              </div>
            );
          }

          // Standard paragraph
          return (
            <p
              key={`p-${pIdx}`}
              className="text-xs sm:text-[13.5px] leading-relaxed text-gray-700 dark:text-slate-300 whitespace-pre-line break-words"
            >
              {renderFormattedText(trimmed, isDark)}
            </p>
          );
        })}
      </div>
    );
  });
}

function renderFormattedText(text: string, isDark: boolean) {
  const lines = text.split("\n");

  return lines.map((line, idx) => {
    // Check for numbered labels at the beginning of the line: e.g. "1. WHAT DOES...", "1. ", "2. The Cross-Sections..."
    const numMatch = line.match(/^(\s*)(\d+[\.\)])(\s+)(.*)$/);
    if (numMatch) {
      const [, indent, numLabel, space, rest] = numMatch;
      const isTitle =
        rest === rest.toUpperCase() ||
        (rest.length <= 80 && !rest.trim().endsWith("."));

      if (isTitle && rest.length > 0) {
        return (
          <React.Fragment key={idx}>
            {indent}
            <span className={`font-bold ${isDark ? "text-white" : "text-[#111827]"}`}>
              {numLabel}{space}{rest}
            </span>
            {idx < lines.length - 1 ? "\n" : ""}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          {indent}
          <strong className={`font-bold ${isDark ? "text-white" : "text-[#111827]"}`}>
            {numLabel}
          </strong>
          {space}
          {rest}
          {idx < lines.length - 1 ? "\n" : ""}
        </React.Fragment>
      );
    }

    // Step Clarification Callout: e.g. "💡 Clarification: ...", "💡 Step Clarification: ...", "Clarification: ..."
    const clarMatch = line.match(/^(\s*)(💡?\s*(?:Step\s+)?Clarification|Explanation|Why this step|Key Rationale|Conceptual Note)(:?\s*)(.*)$/i);
    if (clarMatch) {
      const [, indent, label, , rest] = clarMatch;
      const cleanLabel = label.replace(/^💡\s*/, "");
      return (
        <div
          key={idx}
          className={`my-2 p-2.5 sm:p-3 rounded-xl border text-xs sm:text-[13px] leading-relaxed transition-all shadow-2xs ${
            isDark
              ? "bg-[#0b1c14] border-emerald-500/40 text-emerald-100"
              : "bg-[#f0fdf4] border-emerald-300 text-[#064e3b]"
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-amber-500 shrink-0 select-none text-sm mt-0.5" aria-hidden="true">
              💡
            </span>
            <div>
              <span className="font-bold uppercase tracking-wider text-[11px] text-[#166534] dark:text-emerald-300 block mb-0.5">
                {cleanLabel}
              </span>
              <span className="font-sans font-normal opacity-95">{rest}</span>
            </div>
          </div>
        </div>
      );
    }

    // Final Answer Callout: e.g. "Final Answer: x = 3"
    const ansMatch = line.match(/^(\s*)(Final Answer|Verified Result|Final Solution)(:?\s*)(.*)$/i);
    if (ansMatch) {
      const [, indent, label, , rest] = ansMatch;
      return (
        <div
          key={idx}
          className={`my-2.5 p-3 rounded-xl border font-semibold text-xs sm:text-sm transition-all shadow-2xs flex items-center gap-2 ${
            isDark
              ? "bg-[#132d20] border-emerald-500/60 text-emerald-300"
              : "bg-[#dcfce7] border-emerald-400 text-[#14532d]"
          }`}
        >
          <span className="px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-extrabold bg-[#166534] text-white shrink-0">
            {label}
          </span>
          <span className="font-mono">{rest}</span>
        </div>
      );
    }

    // Step 1:, Example 1:, Case 1:, Rule 1:, Method 1:, Part 1:, Problem 1:
    const stepMatch = line.match(/^(\s*)(Step\s+\d+|Example\s+\d+|Case\s+\d+|Rule\s+\d+|Method\s+\d+|Part\s+\d+|Problem\s+\d+)(:?\s*)(.*)$/i);
    if (stepMatch) {
      const [, indent, label, colonSpace, rest] = stepMatch;
      const isTitle = rest.length <= 80 && !rest.trim().endsWith(".");

      if (isTitle && rest.length > 0) {
        return (
          <React.Fragment key={idx}>
            {indent}
            <span className={`font-bold ${isDark ? "text-emerald-300" : "text-[#166534]"}`}>
              {label}{colonSpace}{rest}
            </span>
            {idx < lines.length - 1 ? "\n" : ""}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          {indent}
          <strong className={`font-bold ${isDark ? "text-emerald-400" : "text-[#166534]"}`}>
            {label}{colonSpace}
          </strong>
          {rest}
          {idx < lines.length - 1 ? "\n" : ""}
        </React.Fragment>
      );
    }

    return (
      <React.Fragment key={idx}>
        {line}
        {idx < lines.length - 1 ? "\n" : ""}
      </React.Fragment>
    );
  });
}

/**
 * Main component that parses string content and renders text with embedded images.
 */
export default function TopicContentRenderer({
  content,
  image,
  alt = "Topic Diagram",
  title,
  category,
  isDark,
  className = "",
  defaultImageSize = "md",
}: {
  content: string;
  image?: string;
  alt?: string;
  title?: string;
  category?: string;
  isDark?: boolean;
  className?: string;
  defaultImageSize?: TopicImageSize;
}) {
  if (!content) return null;

  const effectiveDark =
    typeof isDark === "boolean"
      ? isDark
      : typeof document !== "undefined" &&
        document.documentElement.classList.contains("dark");

  const segments = useMemo(() => {
    // 1. Directly parse images from content so no image tags are ever altered or broken
    const parsed = parseContentWithImages(content);

    // 2. If no image was found in content segments, but an image was passed as prop (e.g. topic.image)
    if (!parsed.some((s) => s.type === "image") && image) {
      return [
        {
          type: "image" as const,
          value: image,
          alt: alt || "Topic Diagram",
          size: "lg" as TopicImageSize,
        },
        ...parsed,
      ];
    }

    return parsed;
  }, [content, image, alt]);

  return (
    <div className={`overflow-x-hidden max-w-full break-words ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === "image") {
          return (
            <TopicImage
              key={`seg-img-${idx}-${seg.value}`}
              src={seg.value}
              alt={seg.alt}
              size={seg.size || defaultImageSize}
              isDark={effectiveDark}
            />
          );
        }

        return (
          <React.Fragment key={`seg-txt-${idx}`}>
            {renderContentWithTables(seg.value, effectiveDark)}
          </React.Fragment>
        );
      })}
    </div>
  );
}
