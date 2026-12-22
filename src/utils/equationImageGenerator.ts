// equationImageGenerator.ts — Generates crisp white-background, black-serif textbook SVG equation images for all calculator cards
import type { CalculatorCardMeta } from '../types/dashboard';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const SUP_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ', 'T': 'ᵀ', 't': 'ᵗ', 'x': 'ˣ',
  'k': 'ᵏ', 'm': 'ᵐ', 'p': 'ᵖ', 'r': 'ʳ',
};

const SUB_MAP: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  'a': 'ₐ', 'e': 'ₑ', 'i': 'ᵢ', 'j': 'ⱼ', 'k': 'ₖ',
  'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ', 'p': 'ₚ', 'r': 'ᵣ',
  's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ', 'v': 'ᵥ', 'x': 'ₓ',
};

function toSuperscript(s: string): string {
  return s.split('').map((c) => SUP_MAP[c] || c).join('');
}

function toSubscript(s: string): string {
  return s.split('').map((c) => SUB_MAP[c] || c).join('');
}

/**
 * Converts any raw LaTeX formula string into clean Unicode mathematical notation
 * so no raw backslashes or TeX commands ever appear.
 */
function formatLatexToMathText(raw: string): string {
  let s = raw.trim();

  // Fractions: \frac{a}{b} -> (a)/(b) or a/b for simple tokens
  for (let pass = 0; pass < 4; pass++) {
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num, den) => {
      const n = num.trim();
      const d = den.trim();
      const nWrap = n.length > 3 && /[+\-\s]/.test(n) ? `(${n})` : n;
      const dWrap = d.length > 3 && /[+\-\s]/.test(d) ? `(${d})` : d;
      return `${nWrap} / ${dWrap}`;
    });
  }

  // Sqrt: \sqrt{x} -> √(x)
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, (_, inner) =>
    inner.length <= 2 ? `√${inner}` : `√(${inner})`
  );

  // Common LaTeX commands
  s = s
    .replace(/\\mathbf\{([^{}]+)\}/g, '$1')
    .replace(/\\text\{([^{}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^{}]+)\}/g, '$1')
    .replace(/\\det\b/g, 'det')
    .replace(/\\lim\b/g, 'lim')
    .replace(/\\sin\b/g, 'sin')
    .replace(/\\cos\b/g, 'cos')
    .replace(/\\tan\b/g, 'tan')
    .replace(/\\ln\b/g, 'ln')
    .replace(/\\log\b/g, 'log')
    .replace(/\\exp\b/g, 'exp')
    .replace(/\\lambda\b/g, 'λ')
    .replace(/\\theta\b/g, 'θ')
    .replace(/\\alpha\b/g, 'α')
    .replace(/\\beta\b/g, 'β')
    .replace(/\\gamma\b/g, 'γ')
    .replace(/\\delta\b/g, 'δ')
    .replace(/\\sigma\b/g, 'σ')
    .replace(/\\Sigma\b/g, 'Σ')
    .replace(/\\mu\b/g, 'μ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\infty\b/g, '∞')
    .replace(/\\pm\b/g, '±')
    .replace(/\\mp\b/g, '∓')
    .replace(/\\times\b/g, '×')
    .replace(/\\cdot\b/g, '·')
    .replace(/\\div\b/g, '÷')
    .replace(/\\leq\b/g, '≤')
    .replace(/\\geq\b/g, '≥')
    .replace(/\\neq\b/g, '≠')
    .replace(/\\approx\b/g, '≈')
    .replace(/\\equiv\b/g, '≡')
    .replace(/\\in\b/g, '∈')
    .replace(/\\notin\b/g, '∉')
    .replace(/\\subseteq\b/g, '⊆')
    .replace(/\\subset\b/g, '⊂')
    .replace(/\\cup\b/g, '∪')
    .replace(/\\cap\b/g, '∩')
    .replace(/\\emptyset\b/g, '∅')
    .replace(/\\forall\b/g, '∀')
    .replace(/\\exists\b/g, '∃')
    .replace(/\\neg\b/g, '¬')
    .replace(/\\land\b/g, '∧')
    .replace(/\\lor\b/g, '∨')
    .replace(/\\rightarrow\b|\\to\b/g, '→')
    .replace(/\\leftrightarrow\b/g, '↔')
    .replace(/\\Rightarrow\b/g, '⇒')
    .replace(/\\sum\b/g, '∑')
    .replace(/\\prod\b/g, '∏')
    .replace(/\\int\b/g, '∫')
    .replace(/\\partial\b/g, '∂')
    .replace(/\\nabla\b/g, '∇')
    .replace(/\\left\|/g, '|')
    .replace(/\\right\|/g, '|')
    .replace(/\\left\(/g, '(')
    .replace(/\\right\)/g, ')')
    .replace(/\\left\[/g, '[')
    .replace(/\\right\]/g, ']')
    .replace(/\\left\\\{/g, '{')
    .replace(/\\right\\\}/g, '}')
    .replace(/\\left|\\right/g, '')
    .replace(/\\,|\\;|\\:|\\!/g, ' ')
    .replace(/\\quad|\\qquad/g, '  ');

  // Superscripts & Subscripts
  s = s.replace(/\^\{([^{}]+)\}/g, (_, g) => toSuperscript(g));
  s = s.replace(/\^([A-Za-z0-9\-+])/g, (_, c) => toSuperscript(c));
  s = s.replace(/_\{([^{}]+)\}/g, (_, g) => toSubscript(g));
  s = s.replace(/_([A-Za-z0-9])/g, (_, c) => toSubscript(c));

  // Clean up remaining braces / backslashes / extra spaces
  s = s.replace(/[{}]/g, '').replace(/\\/g, '').replace(/\s+/g, ' ').trim();
  return s;
}

const SERIF_FONT = "'Times New Roman', 'Cambria Math', Georgia, serif";

/**
 * Helper to build a fraction SVG group centered at (cx, cy)
 */
function svgFrac(cx: number, cy: number, num: string, den: string, size = 20, width = 76): string {
  const halfW = width / 2;
  return `
    <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="${size}" fill="#111827">${escapeXml(num)}</text>
    <line x1="${cx - halfW}" y1="${cy}" x2="${cx + halfW}" y2="${cy}" stroke="#111827" stroke-width="1.8"/>
    <text x="${cx}" y="${cy + size}" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="${size}" fill="#111827">${escapeXml(den)}</text>
  `;
}

/**
 * Helper to build a centered single-line textbook equation
 */
function svgSingleLine(text: string, fontSize?: number): string {
  const len = text.length;
  const fs = fontSize ?? (len > 36 ? 19 : len > 26 ? 23 : len > 18 ? 27 : 31);
  return `
    <text x="200" y="75" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="${fs}" fill="#111827">${escapeXml(text)}</text>
  `;
}

/**
 * Custom textbook SVG equation layouts for specific calculator IDs
 */
function getCustomEquationSvgBody(calc: CalculatorCardMeta): string | null {
  const id = (calc.calculusDefId || calc.id || '').toLowerCase();

  switch (id) {
    // ── Linear Algebra ──────────────────────────────────────────────
    case 'la-system-equations':
      // Exact match to the 2nd reference image: braced 3-equation system
      return `
        <path d="M 86 20 C 74 20 73 28 73 42 L 73 57 C 73 65 67 68 62 70 C 67 72 73 75 73 83 L 73 98 C 73 112 74 120 86 120"
              fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
        <text x="95" y="42" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">Ax + By + Cz = D</text>
        <text x="95" y="77" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">A′x + B′y + C′z = D′</text>
        <text x="95" y="112" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">A″x + B″y + C″z = D″</text>
      `;

    case 'la-matrix-ops':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">C = A + B ,   C = A − B</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">C = A × B ,   kA</text>
      `;

    case 'la-determinant':
      return `
        <text x="122" y="77" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">det(A) =</text>
        <line x1="138" y1="32" x2="138" y2="108" stroke="#111827" stroke-width="2.2"/>
        <text x="165" y="58" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="24" fill="#111827">a</text>
        <text x="205" y="58" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="24" fill="#111827">b</text>
        <text x="165" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="24" fill="#111827">c</text>
        <text x="205" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="24" fill="#111827">d</text>
        <line x1="230" y1="32" x2="230" y2="108" stroke="#111827" stroke-width="2.2"/>
        <text x="246" y="77" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">= ad − bc</text>
      `;

    case 'la-matrix-inv':
      return `
        <text x="130" y="76" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">A⁻¹ =</text>
        ${svgFrac(182, 68, '1', 'det(A)', 22, 76)}
        <text x="234" y="76" text-anchor="start" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">adj(A)</text>
      `;

    case 'la-eigenvalues':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">Av = λv</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">det(A − λI) = 0</text>
      `;

    case 'la-dot-product':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="27" fill="#111827">u · v = ∑ uᵢ vᵢ</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">u · v = ‖u‖ ‖v‖ cos θ</text>
      `;

    case 'la-cross-product':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">u × v = (u₂v₃ − u₃v₂)i + …</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">‖u × v‖ = ‖u‖ ‖v‖ sin θ</text>
      `;

    case 'la-vector-proj':
      return `
        <text x="152" y="76" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">projᵥ(u) =</text>
        ${svgFrac(222, 68, 'u · v', 'v · v', 22, 68)}
        <text x="268" y="76" text-anchor="start" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">v</text>
      `;

    case 'la-vector-calc':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">‖v‖ = √(v₁² + v₂² + … + vₙ²)</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">û = v / ‖v‖</text>
      `;

    case 'la-rank-nullity':
      return svgSingleLine('rank(A) + nullity(A) = n', 28);

    case 'la-linear-indep':
      return svgSingleLine('c₁v₁ + c₂v₂ + … + cₙvₙ = 0  ⇒  cᵢ = 0', 22);

    case 'la-linear-comb':
      return svgSingleLine('w = c₁v₁ + c₂v₂ + … + cₖvₖ', 26);

    case 'la-basis-calculator':
      return svgSingleLine('B = { v₁, v₂, …, vₙ },   dim(V) = n', 25);

    case 'la-span-calc':
      return svgSingleLine('span(S) = { ∑ cᵢvᵢ  |  cᵢ ∈ ℝ }', 26);

    case 'la-lu-decomp':
      return svgSingleLine('PA = LU', 32);

    case 'la-qr-decomp':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="29" fill="#111827">A = QR</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">QᵀQ = I</text>
      `;

    case 'la-svd':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="29" fill="#111827">A = U Σ Vᵀ</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="23" fill="#111827">σ₁ ≥ σ₂ ≥ … ≥ σᵣ &gt; 0</text>
      `;

    case 'la-diagonalization':
      return svgSingleLine('A = P D P⁻¹', 32);

    case 'la-transpose':
      return svgSingleLine('(Aᵀ)ᵢⱼ = Aⱼᵢ', 30);

    case 'la-least-squares':
      return svgSingleLine('AᵀA x̂ = Aᵀb', 30);

    case 'la-linear-trans':
      return svgSingleLine('T(au + bv) = aT(u) + bT(v)', 26);

    case 'la-quadratic-form':
      return svgSingleLine('Q(x) = xᵀAx = ∑ aᵢⱼ xᵢ xⱼ', 26);

    case 'la-matrix-suite':
      return svgSingleLine('rref(A),  det(A),  A⁻¹,  rank(A)', 26);

    // ── Calculus 1 & 2 Highlights ───────────────────────────────────
    case 'limits':
      return `
        <text x="200" y="56" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="29" fill="#111827">lim   f(x) = L</text>
        <text x="155" y="76" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="16" fill="#111827">x → a</text>
        <text x="200" y="106" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="20" fill="#111827">|f(x) − L| &lt; ε  whenever  0 &lt; |x − a| &lt; δ</text>
      `;

    case 'derivatives':
    case 'derivative-rules':
      return `
        <text x="130" y="75" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">f′(x) =</text>
        <text x="172" y="75" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">lim</text>
        <text x="172" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="16" fill="#111827">h → 0</text>
        ${svgFrac(265, 68, 'f(x + h) − f(x)', 'h', 21, 130)}
      `;

    case 'integrals':
    case 'definite-integrals':
      return `
        <text x="200" y="75" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="29" fill="#111827">∫ₐᵇ f(x) dx = F(b) − F(a)</text>
      `;

    case 'taylor-series':
      return `
        <text x="115" y="76" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">f(x) = ∑ₙ</text>
        ${svgFrac(180, 68, 'f⁽ⁿ⁾(a)', 'n!', 21, 74)}
        <text x="225" y="76" text-anchor="start" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">(x − a)ⁿ</text>
      `;

    // ── GEC 4 Highlights ────────────────────────────────────────────
    case 'gec4-quadratic-equation':
      return `
        <text x="112" y="76" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">x =</text>
        ${svgFrac(215, 68, '−b ± √(b² − 4ac)', '2a', 22, 175)}
      `;

    case 'gec4-linear-equation':
      return `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="29" fill="#111827">ax + b = c</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="25" fill="#111827">x = (c − b) / a</text>
      `;

    case 'gec4-system-two-linear':
      return `
        <path d="M 104 28 C 93 28 92 36 92 48 L 92 59 C 92 66 86 68 82 70 C 86 72 92 74 92 81 L 92 92 C 92 104 93 112 104 112"
              fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
        <text x="114" y="58" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">a₁x + b₁y = c₁</text>
        <text x="114" y="98" font-family="${SERIF_FONT}" font-style="italic" font-size="26" fill="#111827">a₂x + b₂y = c₂</text>
      `;

    case 'gec4-simple-interest':
      return svgSingleLine('I = P · r · t ,   A = P(1 + rt)', 27);

    case 'gec4-compound-interest':
      return svgSingleLine('A = P(1 + r / n)ⁿᵗ', 29);

    case 'gec4-right-triangle':
      return svgSingleLine('a² + b² = c² ,   sin θ = opp / hyp', 26);

    case 'gec4-normal-distribution':
      return `
        <text x="148" y="76" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-size="28" fill="#111827">z =</text>
        ${svgFrac(200, 68, 'x − μ', 'σ', 23, 76)}
      `;

    default:
      return null;
  }
}

const equationImageCache = new Map<string, string>();

export function getEquationImageDataUrl(calc: CalculatorCardMeta): string {
  const cacheKey = `${calc.id}__${calc.calculusDefId || ''}__${calc.formula || ''}`;
  const cached = equationImageCache.get(cacheKey);
  if (cached) return cached;

  const customBody = getCustomEquationSvgBody(calc);
  let innerSvg = customBody;

  if (!innerSvg) {
    const clean = formatLatexToMathText(calc.formula || calc.title || '');
    const lines: string[] = [];
    if (clean.length > 36 && clean.includes(',')) {
      const parts = clean.split(',').map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const mid = Math.ceil(parts.length / 2);
        lines.push(parts.slice(0, mid).join(', '), parts.slice(mid).join(', '));
      } else {
        lines.push(clean);
      }
    } else if (clean.length > 38 && clean.includes(';')) {
      const parts = clean.split(';').map((p) => p.trim()).filter(Boolean);
      lines.push(parts[0], parts.slice(1).join('; '));
    } else {
      lines.push(clean.length > 48 ? clean.slice(0, 45) + '…' : clean);
    }

    if (lines.length >= 2) {
      const fs = Math.max(lines[0].length, lines[1].length) > 30 ? 20 : 24;
      innerSvg = `
        <text x="200" y="54" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="${fs}" fill="#111827">${escapeXml(lines[0])}</text>
        <text x="200" y="96" text-anchor="middle" font-family="${SERIF_FONT}" font-style="italic" font-size="${fs}" fill="#111827">${escapeXml(lines[1])}</text>
      `;
    } else {
      innerSvg = svgSingleLine(lines[0]);
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 136" width="400" height="136">
  <rect width="400" height="136" rx="10" fill="#ffffff"/>
  ${innerSvg}
</svg>`;

  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  equationImageCache.set(cacheKey, dataUrl);
  return dataUrl;
}
