// topicFrontpageGenerator.ts — Generates crisp Maroon & White frontpage SVG previews with black text showing what each topic is all about
import type { UnifiedTopicItem } from '../types/dashboard';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // If there are remaining words truncated, append ellipsis to last line
  const usedWords = lines.join(' ').split(/\s+/).length;
  if (usedWords < words.length && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length > maxCharsPerLine - 1
        ? last.slice(0, maxCharsPerLine - 2) + '…'
        : last + '…';
  }

  return lines;
}

const topicFrontpageCache = new Map<string, string>();

export function getTopicFrontpageDataUrl(topic: UnifiedTopicItem): string {
  const cacheKey = `${topic.id}__${topic.title}__${topic.summary || ''}`;
  const cached = topicFrontpageCache.get(cacheKey);
  if (cached) return cached;

  const titleText = (topic.title || 'Mathematics Topic').trim();
  const aboutText = (topic.summary || topic.title || '').trim();

  const titleLines = wrapLines(titleText, 30, 2);
  const aboutLines = wrapLines(aboutText, 44, 2);

  const titleYStart = titleLines.length === 1 ? 52 : 44;
  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="200" y="${titleYStart + idx * 20}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="16" fill="#000000">${escapeXml(line)}</text>`
    )
    .join('');

  const dividerY = titleLines.length === 1 ? 66 : 75;
  const aboutYStart = dividerY + 20;
  const aboutSvg = aboutLines
    .map(
      (line, idx) =>
        `<text x="200" y="${aboutYStart + idx * 16}" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="11.5" fill="#111827">${escapeXml(line)}</text>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 136" width="400" height="136">
  <!-- White primary background with Maroon border -->
  <rect x="1.5" y="1.5" width="397" height="133" rx="10" fill="#ffffff" stroke="#800000" stroke-width="2.5"/>
  <!-- Maroon top header band -->
  <path d="M 2 11.5 Q 2 2 11.5 2 L 388.5 2 Q 398 2 398 11.5 L 398 20 L 2 20 Z" fill="#800000"/>
  <!-- Maroon bottom accent rule -->
  <rect x="2" y="128" width="396" height="6" rx="3" fill="#800000"/>
  <!-- Black text only: Topic Title & What it's all about -->
  ${titleSvg}
  <line x1="145" y1="${dividerY}" x2="255" y2="${dividerY}" stroke="#800000" stroke-width="1.8" stroke-linecap="round"/>
  ${aboutSvg}
</svg>`;

  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  topicFrontpageCache.set(cacheKey, dataUrl);
  return dataUrl;
}
