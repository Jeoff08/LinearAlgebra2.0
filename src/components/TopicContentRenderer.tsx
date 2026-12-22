import React, { useState, useMemo } from "react";
import { FileText, ZoomIn, X, Image as ImageIcon, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import {
  getSectionVisuals,
  getTopicGraphForTopic,
  getTopicTableForTopic,
  type TopicTableSpec,
} from "../utils/topicVisualsGenerator";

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
    .replace(/^[ \t]*[\-─━═_]{5,}[ \t]*$/gm, "")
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
            /* Render SVG vector diagram directly on crisp white background */
            <div
              className="relative p-2 sm:p-3 bg-white border border-[#800018]/25 flex items-center justify-center cursor-pointer overflow-hidden rounded-2xl w-full"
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
            className="relative max-w-5xl max-h-[90vh] bg-white rounded-2xl p-4 shadow-2xl border-2 border-[#800018] overflow-hidden cursor-default flex flex-col items-center justify-center"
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

function InteractiveLabeledBlock({
  label,
  body,
  isDark,
  defaultOpen = true,
}: {
  label: string;
  body: string;
  isDark: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);
  const isExample = /example/i.test(label);

  return (
    <div
      className={`my-2.5 rounded-2xl border transition-all duration-200 overflow-hidden ${
        isExample
          ? "border-[#800018]/25 dark:border-[#9F1239]/50 bg-[#FDF2F4]/60 dark:bg-[#24131B]/70 hover:border-[#800018]/50"
          : "border-gray-200/90 dark:border-slate-700/80 bg-gray-50/70 dark:bg-slate-800/40 hover:border-[#800018]/35 dark:hover:border-emerald-500/40"
      }`}
    >
      <div
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between px-4 py-2.5 cursor-pointer select-none group/hdr"
      >
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
              isExample
                ? "bg-[#800018] text-white"
                : "bg-[#800018]/10 dark:bg-[#9F1239]/30 text-[#800018] dark:text-[#FDA4AF]"
            }`}
          >
            {label}
          </span>
          {!open && (
            <span className="text-[11px] text-gray-500 dark:text-slate-400 truncate max-w-[260px] sm:max-w-[420px]">
              {body.split("\n")[0]}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(`${label}: ${body}`);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
            className="opacity-0 group-hover/hdr:opacity-100 p-1 rounded-md text-gray-400 hover:text-[#800018] dark:hover:text-white transition cursor-pointer"
            title="Copy section"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[11px] font-semibold text-gray-400 dark:text-slate-400 flex items-center gap-1">
            {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-3 pt-0.5 text-xs sm:text-[13.5px] leading-relaxed text-gray-700 dark:text-slate-300 whitespace-pre-line break-words text-justify border-t border-black/5 dark:border-white/5">
          {renderFormattedText(body, isDark)}
        </div>
      )}
    </div>
  );
}

function InteractiveTopicSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="my-4 rounded-2xl border border-gray-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-[#131B2B]/60 shadow-2xs hover:border-[#800018]/35 dark:hover:border-emerald-500/35 transition-all duration-200 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left cursor-pointer hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors"
      >
        <h3 className="text-sm sm:text-base font-black tracking-tight text-gray-900 dark:text-slate-100">
          {heading}
        </h3>
        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300">
          {expanded ? (
            <>
              <span>Hide</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>Show</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </span>
      </button>
      {expanded && <div className="px-4 sm:px-5 pb-4 space-y-3">{children}</div>}
    </div>
  );
}

function MaroonWhiteTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
}) {
  return (
    <div className="my-5">
      {caption && (
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#800018] dark:text-[#FDA4AF] mb-2">
          {caption}
        </p>
      )}
      <div className="overflow-x-auto rounded-2xl border-2 border-[#800018] dark:border-[#9F1239] bg-[#FFFFFF] dark:bg-[#1E1016] shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#800018] dark:bg-[#7F1D1D] text-white font-bold border-b-2 border-[#800018] dark:border-[#9F1239]">
            <tr className="divide-x divide-white/25">
              {headers.map((h, hIdx) => (
                <th
                  key={hIdx}
                  className="py-3 px-4 uppercase tracking-wider text-[11px] font-extrabold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#800018]/25 dark:divide-[#9F1239]/40">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`divide-x divide-[#800018] dark:divide-[#9F1239]/50 transition-colors ${
                  rIdx % 2 === 0
                    ? "bg-[#FFFFFF] dark:bg-[#1B131B]"
                    : "bg-[#FCE7EC] dark:bg-[#2D1420]"
                } hover:bg-[#FAD4DE] dark:hover:bg-[#3B1829]`}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="py-2.5 px-4 text-black dark:text-slate-100 font-semibold"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Detects structured multi-line blocks (Steps, Case/Examples, Quick Reference key:value,
 * arrow mappings => / ->, or 3+ space aligned columns) and converts them into a
 * Maroon & White table with descriptive column headers.
 */
export function tryParseStructuredTableBlock(
  para: string
): { caption?: string; headers: string[]; rows: string[][] } | null {
  const rawLines = para
    .split("\n")
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);

  if (rawLines.length < 2) return null;

  // Optional single-line header above the list (e.g. "Examples:", "VELOCITY v(t):", "Case A: ...")
  let caption: string | undefined;
  let dataLines = rawLines;
  const firstTrimmed = rawLines[0].trim();
  if (
    rawLines.length >= 3 &&
    firstTrimmed.endsWith(":") &&
    !firstTrimmed.startsWith("•") &&
    !firstTrimmed.startsWith("-") &&
    !/^Step\s+\d+/i.test(firstTrimmed)
  ) {
    caption = firstTrimmed.slice(0, -1).trim();
    dataLines = rawLines.slice(1);
  }

  // Merge wrapped continuation lines (deeply indented lines that don't start a bullet/step/key)
  const mergedLines: string[] = [];
  for (const line of dataLines) {
    const t = line.trim();
    const isNewEntry =
      /^[•\-*]\s+/.test(t) ||
      /^Step\s+\d+[:.\s]/i.test(t) ||
      /^[^:]{1,42}:\s+/.test(t) ||
      /\s{3,}\S/.test(t) ||
      /\s(?:⇒|→)\s/.test(t);
    if (mergedLines.length > 0 && !isNewEntry && /^\s{8,}/.test(line)) {
      mergedLines[mergedLines.length - 1] += " " + t;
    } else {
      mergedLines.push(t);
    }
  }

  if (mergedLines.length < 2) return null;

  // 1. Consecutive Step N lines -> [Step | Action / Procedure]
  const stepLines = mergedLines.filter((l) => /^Step\s+\d+[:.\s]/i.test(l));
  if (stepLines.length >= 2 && stepLines.length === mergedLines.length) {
    const rows = mergedLines.map((l) => {
      const m = l.match(/^(Step\s+\d+)[:.\s]+(.*)$/i);
      return m ? [m[1].trim(), m[2].trim()] : [l, ""];
    });
    return { caption, headers: ["Step", "Action / Procedure"], rows };
  }

  // Clean leading bullet markers for key/arrow parsing
  const cleanLines = mergedLines.map((l) => l.replace(/^[•\-*]\s+/, "").trim());

  // 2. Three-column: "Condition : Analysis ⇒ Result" (e.g., v = 5, a = 3: moving in + direction ⇒ speeding up.)
  const threeColMatches = cleanLines.map((l) =>
    l.match(/^([^:]{1,45}):\s+(.+?)\s*(?:⇒|→)\s*(.+)$/)
  );
  if (threeColMatches.filter(Boolean).length >= 2 && threeColMatches.filter(Boolean).length >= Math.ceil(cleanLines.length * 0.7)) {
    const rows = cleanLines
      .map((l, idx) => {
        const m = threeColMatches[idx];
        if (m) return [m[1].trim(), m[2].trim(), m[3].trim()];
        const c = l.match(/^([^:]{1,45}):\s+(.+)$/);
        return c ? [c[1].trim(), c[2].trim(), "—"] : [l, "—", "—"];
      });
    return {
      caption,
      headers: ["Case / Condition", "Behavior / Analysis", "Outcome / Result"],
      rows,
    };
  }

  // 3. Arrow mapping: "Condition ⇒ Result" or "Condition → Result"
  const arrowMatches = cleanLines.map((l) => l.match(/^(.+?)\s*(?:⇒|→)\s*(.+)$/));
  if (arrowMatches.filter(Boolean).length >= 2 && arrowMatches.filter(Boolean).length >= Math.ceil(cleanLines.length * 0.7)) {
    const rows = cleanLines.map((l, idx) => {
      const m = arrowMatches[idx];
      return m ? [m[1].trim(), m[2].trim()] : [l, "—"];
    });
    return {
      caption,
      headers: ["Condition / Expression", "Meaning / Result"],
      rows,
    };
  }

  // 4. Key: Value lines (e.g. Quick Reference "Distance: d = ...", or "v = 0, a ≠ 0: momentarily at rest...")
  const colonMatches = cleanLines.map((l) => l.match(/^([^:]{1,45}):\s+(.+)$/));
  if (colonMatches.filter(Boolean).length >= 2 && colonMatches.filter(Boolean).length >= Math.ceil(cleanLines.length * 0.7)) {
    const rows = cleanLines.map((l, idx) => {
      const m = colonMatches[idx];
      return m ? [m[1].trim(), m[2].trim()] : [l, "—"];
    });
    return {
      caption,
      headers: ["Concept / Case", "Formula / Description"],
      rows,
    };
  }

  // 5. Aligned 3+ space columns (e.g. "v > 0     the object is moving in the positive direction")
  const spaceMatches = cleanLines.map((l) => l.match(/^(.{1,38}?)\s{3,}(.+)$/));
  if (spaceMatches.filter(Boolean).length >= 2 && spaceMatches.filter(Boolean).length >= Math.ceil(cleanLines.length * 0.7)) {
    const rows = cleanLines.map((l, idx) => {
      const m = spaceMatches[idx];
      return m ? [m[1].trim(), m[2].trim()] : [l, "—"];
    });
    return {
      caption,
      headers: ["Condition / Term", "Meaning / Formula"],
      rows,
    };
  }

  return null;
}

/**
 * Parses and renders Markdown tables or text lines.
 */
function renderContentWithTables(
  text: string,
  isDark: boolean,
  topicTitle?: string,
  category?: string,
  seenVisualKeys?: Set<string>
) {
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
        <MaroonWhiteTable
          key={`tbl-block-${bIdx}`}
          headers={block.headers}
          rows={block.rows}
        />
      );
    }

    const paragraphs = block.lines.join("\n").split(/\n{2,}/);

    const renderParagraphNode = (para: string, pIdx: number, sectionHeading?: string): React.ReactNode => {
      const trimmed = para.trim();
      if (!trimmed) return null;

      // Strip standalone horizontal divider lines
      if (/^━+$/.test(trimmed.replace(/\s+/g, "")) || /^[\-─━═_]{5,}$/.test(trimmed)) {
        return null;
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

      // Structured Table Block (Steps, Quick Reference, Cases, Examples with : / ⇒ / → / aligned columns)
      const structuredTbl = tryParseStructuredTableBlock(trimmed);
      if (structuredTbl) {
        return (
          <MaroonWhiteTable
            key={`stbl-${pIdx}`}
            caption={structuredTbl.caption}
            headers={structuredTbl.headers}
            rows={structuredTbl.rows}
          />
        );
      }

      // Interactive Labeled Profile / Example / Interpretation / Integration / Form / Graph blocks
      const labeledMatch = trimmed.match(
        /^(Form|Graph|Calculus profile|Integration|Interpretation|Example|Worked Example(?:\s+\d+)?|Key Idea|Properties|Important|Warning|Note):\s*([\s\S]+)$/i
      );
      if (labeledMatch && trimmed.length > 55) {
        return (
          <InteractiveLabeledBlock
            key={`lbl-${pIdx}`}
            label={labeledMatch[1]}
            body={labeledMatch[2].trim()}
            isDark={isDark}
            defaultOpen={!/^example/i.test(labeledMatch[1]) || trimmed.length < 320}
          />
        );
      }

      // Inline Graph description block: e.g. "Graph: horizontal line at height c." -> show text + Maroon-on-White graph (only if not already shown)
      if (/^Graph:\s*/i.test(trimmed)) {
        const inlineGraph = getTopicGraphForTopic(`${sectionHeading || ""} ${trimmed}`, category);
        const inlineGraphKey = inlineGraph ? `grp:${inlineGraph.caption}` : undefined;
        let showInlineGraph = false;
        if (inlineGraph && inlineGraphKey) {
          if (!seenVisualKeys || !seenVisualKeys.has(inlineGraphKey)) {
            showInlineGraph = true;
            seenVisualKeys?.add(inlineGraphKey);
          }
        }
        return (
          <div key={`p-${pIdx}`} className="space-y-2.5">
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-gray-700 dark:text-slate-300 whitespace-pre-line break-words text-justify">
              {renderFormattedText(trimmed, isDark)}
            </p>
            {showInlineGraph && inlineGraph && (
              <TopicImage
                src={inlineGraph.svg}
                alt={inlineGraph.caption}
                size="md"
                isDark={false}
              />
            )}
          </div>
        );
      }

      // Standard paragraph
      return (
        <p
          key={`p-${pIdx}`}
          className="text-xs sm:text-[13.5px] leading-relaxed text-gray-700 dark:text-slate-300 whitespace-pre-line break-words text-justify"
        >
          {renderFormattedText(trimmed, isDark)}
        </p>
      );
    };

    // Group paragraphs under each numbered section heading into collapsible InteractiveTopicSection cards
    const groups: Array<{ heading?: string; headingIdx: number; items: Array<{ para: string; idx: number }> }> = [];
    paragraphs.forEach((para, pIdx) => {
      const trimmed = para.trim();
      if (!trimmed) return;
      const isSectionHeading =
        trimmed.startsWith("### ") ||
        /^\d+\.\s+[A-Z\s]{4,}/.test(trimmed) ||
        /^(QUICK REFERENCE|KEY TAKEAWAYS|THE BIG IDEA|SUMMARY)(\s|$|\/)/i.test(trimmed);

      if (isSectionHeading && !trimmed.startsWith("### 🎯") && !trimmed.startsWith("### 📝")) {
        groups.push({ heading: trimmed.replace(/^###\s*/, ""), headingIdx: pIdx, items: [] });
      } else {
        if (groups.length === 0) {
          groups.push({ headingIdx: -1, items: [] });
        }
        groups[groups.length - 1].items.push({ para, idx: pIdx });
      }
    });

    return (
      <div key={`txt-block-${bIdx}`} className="space-y-4 my-2.5">
        {groups.map((grp, gIdx) => {
          if (!grp.heading) {
            return (
              <React.Fragment key={`grp-${gIdx}`}>
                {grp.items.map((it) => renderParagraphNode(it.para, it.idx))}
              </React.Fragment>
            );
          }

          const headingText = grp.heading;
          const secVisuals = topicTitle
            ? getSectionVisuals(headingText, topicTitle, category)
            : { table: null, graph: null };

          let showSecTable = false;
          if (secVisuals.table && secVisuals.tableKey) {
            if (!seenVisualKeys || !seenVisualKeys.has(secVisuals.tableKey)) {
              showSecTable = true;
              seenVisualKeys?.add(secVisuals.tableKey);
            }
          }

          let showSecGraph = false;
          if (secVisuals.graph && secVisuals.graphKey) {
            if (!seenVisualKeys || !seenVisualKeys.has(secVisuals.graphKey)) {
              showSecGraph = true;
              seenVisualKeys?.add(secVisuals.graphKey);
            }
          }

          return (
            <InteractiveTopicSection key={`sec-${gIdx}-${grp.headingIdx}`} heading={headingText}>
              {showSecGraph && secVisuals.graph && (
                <TopicImage
                  src={secVisuals.graph.svg}
                  alt={secVisuals.graph.caption}
                  size="md"
                  isDark={false}
                />
              )}
              {showSecTable && secVisuals.table && (
                <MaroonWhiteTable
                  caption={secVisuals.table.caption}
                  headers={secVisuals.table.headers}
                  rows={secVisuals.table.rows}
                />
              )}
              {grp.items.map((it) => renderParagraphNode(it.para, it.idx, headingText))}
            </InteractiveTopicSection>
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

  const topicTable: TopicTableSpec | null = useMemo(() => {
    if (!title) return null;
    return getTopicTableForTopic(title, category);
  }, [title, category]);

  const topicGraph = useMemo(() => {
    if (!title) return null;
    return getTopicGraphForTopic(title, category);
  }, [title, category]);

  const seenVisualKeys = new Set<string>();
  if (topicTable) {
    seenVisualKeys.add(`tbl:${topicTable.caption}`);
  }
  if (topicGraph) {
    seenVisualKeys.add(`grp:${topicGraph.caption}`);
  }

  return (
    <div className={`overflow-x-hidden max-w-full break-words ${className}`}>
      {/* Topic-Specific Maroon & White Graph (White Background, Maroon Axes & Plot) */}
      {topicGraph && (
        <TopicImage
          src={topicGraph.svg}
          alt={topicGraph.caption}
          size="lg"
          isDark={false}
        />
      )}

      {/* Topic-Specific Maroon & White Table (Maroon Header, Alternating White/Rose Rows, Black Text) */}
      {topicTable && (
        <MaroonWhiteTable
          caption={topicTable.caption}
          headers={topicTable.headers}
          rows={topicTable.rows}
        />
      )}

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
            {renderContentWithTables(
              seg.value,
              effectiveDark,
              title,
              category,
              seenVisualKeys
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
