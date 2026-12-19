// topicVisualsGenerator.ts — Topic-specific & Section-specific Maroon & White tables (black text, labeled columns)
// and Maroon-on-White Cartesian coordinate graphs across Linear Algebra, Calculus 1, Calculus 2, and GEC 4.

export interface TopicTableSpec {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface TopicGraphSpec {
  caption: string;
  svg: string;
}

const MAROON = "#800018";
const MAROON_SOFT = "rgba(128, 0, 24, 0.14)";
const SERIF_FONT = "'Times New Roman', Georgia, serif";

/**
 * Builds a clean Maroon-on-White Cartesian Coordinate Plane matching the reference graph:
 * White background, maroon axes (-5 to 5) with arrowheads, tick marks, italic x/y labels,
 * and custom maroon SVG plot elements inside the coordinate space.
 */
function buildCartesianSvg(plotContent: string, titleLabel?: string): string {
  const cx = 250;
  const cy = 160;
  const sx = 38;
  const sy = 25;

  const xTicks = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]
    .map((n) => {
      const px = cx + n * sx;
      return `
        <line x1="${px}" y1="${cy - 5}" x2="${px}" y2="${cy + 5}" stroke="${MAROON}" stroke-width="2"/>
        <text x="${px}" y="${cy + 20}" text-anchor="middle" font-family="${SERIF_FONT}" font-weight="bold" font-size="13" fill="${MAROON}">${n < 0 ? `−${Math.abs(n)}` : n}</text>
      `;
    })
    .join("");

  const yTicks = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]
    .map((n) => {
      const py = cy - n * sy;
      return `
        <line x1="${cx - 5}" y1="${py}" x2="${cx + 5}" y2="${py}" stroke="${MAROON}" stroke-width="2"/>
        <text x="${cx - 12}" y="${py + 4.5}" text-anchor="end" font-family="${SERIF_FONT}" font-weight="bold" font-size="13" fill="${MAROON}">${n < 0 ? `−${Math.abs(n)}` : n}</text>
      `;
    })
    .join("");

  const labelBadge = titleLabel
    ? `<text x="486" y="24" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-weight="bold" font-size="13" fill="${MAROON}">${titleLabel}</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320" width="500" height="320">
  <defs>
    <marker id="maroon-arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${MAROON}"/>
    </marker>
    <marker id="maroon-vec-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="${MAROON}"/>
    </marker>
  </defs>
  <rect width="500" height="320" rx="12" fill="#ffffff"/>
  <g stroke="#FCE7EC" stroke-width="1">
    ${[-4, -3, -2, -1, 1, 2, 3, 4].map((n) => `<line x1="${cx + n * sx}" y1="22" x2="${cx + n * sx}" y2="298"/>`).join("")}
    ${[-4, -3, -2, -1, 1, 2, 3, 4].map((n) => `<line x1="36" y1="${cy - n * sy}" x2="464" y2="${cy - n * sy}"/>`).join("")}
  </g>
  ${plotContent}
  <line x1="22" y1="${cy}" x2="478" y2="${cy}" stroke="${MAROON}" stroke-width="2.4" marker-start="url(#maroon-arrow-end)" marker-end="url(#maroon-arrow-end)"/>
  <line x1="${cx}" y1="304" x2="${cx}" y2="16" stroke="${MAROON}" stroke-width="2.4" marker-start="url(#maroon-arrow-end)" marker-end="url(#maroon-arrow-end)"/>
  <text x="486" y="${cy - 8}" text-anchor="end" font-family="${SERIF_FONT}" font-style="italic" font-weight="bold" font-size="16" fill="${MAROON}">x</text>
  <text x="${cx + 12}" y="22" text-anchor="start" font-family="${SERIF_FONT}" font-style="italic" font-weight="bold" font-size="16" fill="${MAROON}">y</text>
  ${xTicks}
  ${yTicks}
  ${labelBadge}
</svg>`;
}

function mapPt(x: number, y: number): [number, number] {
  return [250 + x * 38, 160 - y * 25];
}

function buildCurvePath(fn: (x: number) => number | null, xStart = -5, xEnd = 5, steps = 120): string {
  let d = "";
  let penDown = false;
  for (let i = 0; i <= steps; i++) {
    const x = xStart + ((xEnd - xStart) * i) / steps;
    const y = fn(x);
    if (y === null || !Number.isFinite(y) || Math.abs(y) > 5.4) {
      penDown = false;
      continue;
    }
    const [px, py] = mapPt(x, y);
    d += penDown ? ` L ${px.toFixed(1)} ${py.toFixed(1)}` : ` M ${px.toFixed(1)} ${py.toFixed(1)}`;
    penDown = true;
  }
  return d.trim();
}

export function getTopicGraphForTopic(title: string, _category?: string): TopicGraphSpec | null {
  const t = title.toLowerCase();

  if (/\bconstant function\b|\bhorizontal line\b/.test(t)) {
    const [x1, y1] = mapPt(-4.8, 2);
    const [x2, y2] = mapPt(4.8, 2);
    return {
      caption: "Constant Function Graph: y = c",
      svg: buildCartesianSvg(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MAROON}" stroke-width="2.8" stroke-linecap="round"/>`,
        "y = c"
      ),
    };
  }
  if (/\blinear function\b|\bstraight line\b|\bequations of a line\b/.test(t)) {
    const [x1, y1] = mapPt(-4.5, -2.6);
    const [x2, y2] = mapPt(4.5, 4.6);
    return {
      caption: "Linear Function Graph: y = mx + b",
      svg: buildCartesianSvg(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MAROON}" stroke-width="2.8" stroke-linecap="round"/>`,
        "y = mx + b"
      ),
    };
  }
  if (/\brational\b|\breciprocal\b|\basymptote\b|\bbranches\b/.test(t)) {
    const d1 = buildCurvePath((x) => (x > 0.25 ? 1.5 / x : null), 0.28, 4.8, 80);
    const d2 = buildCurvePath((x) => (x < -0.25 ? 1.5 / x : null), -4.8, -0.28, 80);
    return {
      caption: "Rational Function Graph with Asymptotes",
      svg: buildCartesianSvg(
        `<path d="${d1} ${d2}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`,
        "y = P(x)/Q(x)"
      ),
    };
  }
  if (/\bsquare root\b|\bradical\b/.test(t)) {
    const d = buildCurvePath((x) => (x >= 0 ? 1.6 * Math.sqrt(x) : null), 0, 4.8, 80);
    const [ox, oy] = mapPt(0, 0);
    return {
      caption: "Square Root Function Graph: y = √x",
      svg: buildCartesianSvg(
        `<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/><circle cx="${ox}" cy="${oy}" r="4.5" fill="${MAROON}"/>`,
        "y = √x"
      ),
    };
  }
  if (/\bcubic\b|\bcubing\b|\bpower function\b/.test(t)) {
    const d = buildCurvePath((x) => 0.12 * x * x * x, -3.5, 3.5, 100);
    return {
      caption: "Cubic / Power Function Graph: y = x³",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`, "y = x³"),
    };
  }
  if (/\bpiecewise\b/.test(t)) {
    const [ax1, ay1] = mapPt(-4.2, -1.5);
    const [ax2, ay2] = mapPt(0, -1.5);
    const [bx1, by1] = mapPt(0, 1.5);
    const [bx2, by2] = mapPt(4.2, 3.5);
    return {
      caption: "Piecewise Function Graph",
      svg: buildCartesianSvg(
        `<line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="${MAROON}" stroke-width="2.8"/>
         <circle cx="${ax2}" cy="${ay2}" r="4.5" fill="#ffffff" stroke="${MAROON}" stroke-width="2.4"/>
         <line x1="${bx1}" y1="${by1}" x2="${bx2}" y2="${by2}" stroke="${MAROON}" stroke-width="2.8"/>
         <circle cx="${bx1}" cy="${by1}" r="4.5" fill="${MAROON}"/>`,
        "f(x)"
      ),
    };
  }
  if (/\bhyperbolic\b/.test(t)) {
    const d = buildCurvePath((x) => Math.cosh(0.65 * x), -3.2, 3.2, 80);
    return {
      caption: "Hyperbolic Function Graph: y = cosh(x)",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`, "y = cosh(x)"),
    };
  }
  if (/\binverse trig\b|\barctan\b|\barcsin\b/.test(t)) {
    const d = buildCurvePath((x) => 2.2 * Math.atan(x), -4.8, 4.8, 100);
    return {
      caption: "Inverse Trigonometric Graph: y = arctan(x)",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`, "y = arctan(x)"),
    };
  }
  if (/\bsine\b/.test(t) && !t.includes("inverse")) {
    const d = buildCurvePath((x) => 2.5 * Math.sin(x), -5, 5);
    return {
      caption: "Graph of Sine Function: y = 2.5 sin(x)",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8" stroke-linecap="round"/>`, "y = sin(x)"),
    };
  }
  if (/\bcosine\b/.test(t) && !t.includes("inverse")) {
    const d = buildCurvePath((x) => 2.5 * Math.cos(x), -5, 5);
    return {
      caption: "Graph of Cosine Function: y = 2.5 cos(x)",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8" stroke-linecap="round"/>`, "y = cos(x)"),
    };
  }
  if (/\btangent function\b|\bcotangent\b|\bsecant\b|\bcosecant\b|\btrigonometric\b/.test(t)) {
    const d = buildCurvePath((x) => Math.tan(x), -4.4, 4.4, 240);
    return {
      caption: "Graph of Trigonometric Curve with Asymptotes",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.6"/>`, "y = tan(x)"),
    };
  }
  if (/\bcircle\b/.test(t)) {
    return {
      caption: "Graph of Circle: x² + y² = 9",
      svg: buildCartesianSvg(
        `<ellipse cx="250" cy="160" rx="${3 * 38}" ry="${3 * 25}" fill="${MAROON_SOFT}" stroke="${MAROON}" stroke-width="2.8"/>`,
        "x² + y² = 9"
      ),
    };
  }
  if (/\bellipse\b/.test(t)) {
    return {
      caption: "Graph of Ellipse: x²/16 + y²/9 = 1",
      svg: buildCartesianSvg(
        `<ellipse cx="250" cy="160" rx="${4 * 38}" ry="${3 * 25}" fill="${MAROON_SOFT}" stroke="${MAROON}" stroke-width="2.8"/>`,
        "x²/a² + y²/b² = 1"
      ),
    };
  }
  if (/\bhyperbola\b/.test(t)) {
    const d1 = buildCurvePath((x) => (Math.abs(x) >= 1.5 ? Math.sqrt(x * x - 2.25) : null), 1.5, 4.8, 80);
    const d2 = buildCurvePath((x) => (Math.abs(x) >= 1.5 ? -Math.sqrt(x * x - 2.25) : null), 1.5, 4.8, 80);
    const d3 = buildCurvePath((x) => (Math.abs(x) >= 1.5 ? Math.sqrt(x * x - 2.25) : null), -4.8, -1.5, 80);
    const d4 = buildCurvePath((x) => (Math.abs(x) >= 1.5 ? -Math.sqrt(x * x - 2.25) : null), -4.8, -1.5, 80);
    return {
      caption: "Graph of Hyperbola",
      svg: buildCartesianSvg(
        `<path d="${d1} ${d2} ${d3} ${d4}" fill="none" stroke="${MAROON}" stroke-width="2.6"/>`,
        "x²/a² − y²/b² = 1"
      ),
    };
  }
  if (/\bparabola\b|\bquadratic\b|\bconcavity\b|\bcurve sketching\b|\bextrema\b|\binflection\b|\bmaximum\b|\bminimum\b|\bfirst derivative\b|\bsecond derivative\b|\bincreasing\b/.test(t)) {
    const d = buildCurvePath((x) => 0.4 * x * x - 2, -4.2, 4.2);
    const [vx, vy] = mapPt(0, -2);
    return {
      caption: "Parabolic / Extrema Curve Graph",
      svg: buildCartesianSvg(
        `<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/><circle cx="${vx}" cy="${vy}" r="4.5" fill="${MAROON}"/>`,
        "y = 0.4x² − 2"
      ),
    };
  }
  if (/\bexponential\b|\bgrowth\b|\bdecay\b/.test(t)) {
    const d = buildCurvePath((x) => Math.exp(0.55 * x), -4.8, 3);
    return {
      caption: "Exponential Growth Curve",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`, "y = e^(0.55x)"),
    };
  }
  if (/\blogarithm\b/.test(t)) {
    const d = buildCurvePath((x) => (x > 0.05 ? 1.8 * Math.log(x) : null), 0.08, 5);
    return {
      caption: "Logarithmic Function Graph",
      svg: buildCartesianSvg(`<path d="${d}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`, "y = ln(x)"),
    };
  }
  if (/\babsolute value\b|\bcorner\b/.test(t)) {
    const [x1, y1] = mapPt(-4.5, 4.5);
    const [x2, y2] = mapPt(0, 0);
    const [x3, y3] = mapPt(4.5, 4.5);
    return {
      caption: "Absolute Value Graph: y = |x|",
      svg: buildCartesianSvg(
        `<polyline points="${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="none" stroke="${MAROON}" stroke-width="2.8" stroke-linejoin="round"/>`,
        "y = |x|"
      ),
    };
  }
  if (/\bdistance\b|\bmidpoint\b|\bcentroid\b|\bsecant line\b/.test(t)) {
    const [x1, y1] = mapPt(-3, -2);
    const [x2, y2] = mapPt(3, 4);
    const [mx, my] = mapPt(0, 1);
    return {
      caption: "Distance & Midpoint Segment on Coordinate Plane",
      svg: buildCartesianSvg(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MAROON}" stroke-width="2.8"/>
         <circle cx="${x1}" cy="${y1}" r="4.5" fill="${MAROON}"/>
         <circle cx="${x2}" cy="${y2}" r="4.5" fill="${MAROON}"/>
         <circle cx="${mx}" cy="${my}" r="5" fill="#ffffff" stroke="${MAROON}" stroke-width="2.5"/>`,
        "d, M"
      ),
    };
  }
  if (/\barea\b|\briemann\b|\bdefinite integral\b|\bantiderivative\b|\btrapezoidal\b|\bsimpson\b|\bdisk\b|\bwasher\b|\bshell\b|\bvolume\b|\bcenter of mass\b|\barc length\b|\bmidpoint rule\b/.test(t)) {
    const dCurve = buildCurvePath((x) => 0.25 * x * x + 1, -4, 4);
    const [ax0, ay0] = mapPt(0, 0);
    const [ax1, ay1] = mapPt(0, 1);
    const [ax2, ay2] = mapPt(1, 1.25);
    const [ax3, ay3] = mapPt(2, 2);
    const [ax4, ay4] = mapPt(3, 3.25);
    const [ax5, ay5] = mapPt(3, 0);
    return {
      caption: "Shaded Area Under Curve on [0, 3]",
      svg: buildCartesianSvg(
        `<polygon points="${ax0},${ay0} ${ax1},${ay1} ${ax2},${ay2} ${ax3},${ay3} ${ax4},${ay4} ${ax5},${ay5}" fill="${MAROON_SOFT}" stroke="none"/>
         <path d="${dCurve}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>`,
        "∫ f(x) dx"
      ),
    };
  }
  if (/\bnormal distribution\b|\bbell\b|\bz-score\b|\bpercentiles\b/.test(t)) {
    const d = buildCurvePath((x) => 4.2 * Math.exp(-0.5 * x * x), -4.8, 4.8);
    return {
      caption: "Standard Normal Distribution Curve",
      svg: buildCartesianSvg(`<path d="${d}" fill="${MAROON_SOFT}" stroke="${MAROON}" stroke-width="2.8"/>`, "N(0, 1)"),
    };
  }
  if (/\bscatter\b|\bcorrelation\b|\bregression\b|\bleast squares\b/.test(t)) {
    const pts: [number, number][] = [[-3.5, -2.1], [-2.2, -1.0], [-1.0, -0.4], [0.5, 0.9], [1.8, 1.6], [3.2, 2.7], [4.1, 3.2]];
    const dots = pts.map(([x, y]) => {
      const [px, py] = mapPt(x, y);
      return `<circle cx="${px}" cy="${py}" r="4.5" fill="${MAROON}"/>`;
    }).join("");
    const [lx1, ly1] = mapPt(-4.2, -2.5);
    const [lx2, ly2] = mapPt(4.5, 3.6);
    return {
      caption: "Scatter Plot & Best-Fit Regression Line",
      svg: buildCartesianSvg(
        `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${MAROON}" stroke-width="2.4" stroke-dasharray="6,4"/>${dots}`,
        "ŷ = mx + b"
      ),
    };
  }
  if (/\bvector\b|\bdot product\b|\binner product\b|\borthogonal\b|\bprojection\b|\bspan\b|\bchange of basis\b|\beigen\b|\blinear transformation\b/.test(t)) {
    const [ox, oy] = mapPt(0, 0);
    const [vx, vy] = mapPt(4, 2);
    const [ux, uy] = mapPt(1, 3.5);
    return {
      caption: "Geometric Vector Representation in ℝ²",
      svg: buildCartesianSvg(
        `<line x1="${ox}" y1="${oy}" x2="${vx}" y2="${vy}" stroke="${MAROON}" stroke-width="2.8" marker-end="url(#maroon-vec-arrow)"/>
         <line x1="${ox}" y1="${oy}" x2="${ux}" y2="${uy}" stroke="${MAROON}" stroke-width="2.4" stroke-dasharray="5,4" marker-end="url(#maroon-vec-arrow)"/>`,
        "u, v ∈ ℝ²"
      ),
    };
  }
  if (/\bline\b|\binequalit\b|\blinear programming\b|\bsystems of linear\b|\bnumber plane\b|\bgraphing\b|\bfunctions\b|\btangent line\b|\bderivative\b|\blimit\b|\bcontinuity\b|\basymptote\b|\brolle\b|\bmean value\b|\bpolar\b/.test(t)) {
    const dCurve = buildCurvePath((x) => 0.12 * x * x * x - 0.8 * x, -4.2, 4.2);
    const [tx1, ty1] = mapPt(-3, -2.5);
    const [tx2, ty2] = mapPt(4, 3.2);
    return {
      caption: "Function & Tangent Line Coordinate Graph",
      svg: buildCartesianSvg(
        `<path d="${dCurve}" fill="none" stroke="${MAROON}" stroke-width="2.8"/>
         <line x1="${tx1}" y1="${ty1}" x2="${tx2}" y2="${ty2}" stroke="${MAROON}" stroke-width="1.8" stroke-dasharray="5,4"/>`,
        "y = f(x)"
      ),
    };
  }
  if (/\bgraph\b|\beuler\b|\bhamilton\b|\btrees\b|\btraveling salesperson\b/.test(t)) {
    const nodes = [
      { id: "A", x: 130, y: 75 },
      { id: "B", x: 370, y: 75 },
      { id: "C", x: 410, y: 195 },
      { id: "D", x: 250, y: 265 },
      { id: "E", x: 90, y: 195 },
    ];
    const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 3], [1, 4]];
    const edgeSvg = edges
      .map(([i, j]) => `<line x1="${nodes[i].x}" y1="${nodes[i].y}" x2="${nodes[j].x}" y2="${nodes[j].y}" stroke="${MAROON}" stroke-width="2.4"/>`)
      .join("");
    const nodeSvg = nodes
      .map(
        (n) => `
          <circle cx="${n.x}" cy="${n.y}" r="18" fill="#ffffff" stroke="${MAROON}" stroke-width="2.8"/>
          <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-family="${SERIF_FONT}" font-weight="bold" font-size="14" fill="#000000">${n.id}</text>
        `
      )
      .join("");
    return {
      caption: "Graph Theory Vertex-Edge Diagram",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320" width="500" height="320">
        <rect width="500" height="320" rx="12" fill="#ffffff"/>
        ${edgeSvg}
        ${nodeSvg}
      </svg>`,
    };
  }

  return null;
}

export function getTopicTableForTopic(title: string, _category?: string): TopicTableSpec | null {
  const t = title.toLowerCase();

  if (/truth table|compound statement|conditional|biconditional|equivalent statement|de morgan|logical argument|quantifier/.test(t)) {
    return {
      caption: "Truth Table Reference for Logical Connectives",
      headers: ["p", "q", "Conjunction (p ∧ q)", "Disjunction (p ∨ q)", "Conditional (p → q)", "Biconditional (p ↔ q)"],
      rows: [
        ["T", "T", "T", "T", "T", "T"],
        ["T", "F", "F", "T", "F", "F"],
        ["F", "T", "F", "T", "T", "F"],
        ["F", "F", "F", "F", "T", "T"],
      ],
    };
  }
  if (/set concept|subset|venn diagram|set operation/.test(t)) {
    return {
      caption: "Set Operations & Notation Summary",
      headers: ["Operation", "Symbol", "Definition", "Example (A={1,2}, B={2,3})"],
      rows: [
        ["Union", "A ∪ B", "Elements in A or B (or both)", "{1, 2, 3}"],
        ["Intersection", "A ∩ B", "Elements in both A and B", "{2}"],
        ["Difference", "A − B", "Elements in A but not in B", "{1}"],
        ["Complement", "A′", "Elements in Universal Set U not in A", "U − A"],
      ],
    };
  }
  if (/base system|numeration|clock arithmetic/.test(t)) {
    return {
      caption: "Number Base Equivalence Table",
      headers: ["Decimal (Base 10)", "Binary (Base 2)", "Octal (Base 8)", "Hexadecimal (Base 16)"],
      rows: [
        ["8", "1000", "10", "8"],
        ["10", "1010", "12", "A"],
        ["12", "1100", "14", "C"],
        ["15", "1111", "17", "F"],
      ],
    };
  }
  if (/interest|loan|credit card|discount|markup|budget|savings|investment|income tax|car|homeownership/.test(t)) {
    return {
      caption: "Financial Mathematics Formula Reference",
      headers: ["Concept", "Formula", "Variables", "Use Case"],
      rows: [
        ["Simple Interest", "I = P · r · t", "P=Principal, r=Rate, t=Years", "Short-term loans"],
        ["Compound Interest", "A = P(1 + r/n)^(nt)", "n=Compounds per year", "Savings & investments"],
        ["Discount / Markup", "New = Orig × (1 ± r)", "r=Percent rate as decimal", "Retail pricing & tax"],
        ["Monthly Loan Payment", "PMT = P·i / (1 − (1+i)^−N)", "i=r/12, N=Total months", "Amortized loans"],
      ],
    };
  }
  if (/permutation|combination|counting|probability|odds|binomial|expected value|tree diagram/.test(t)) {
    return {
      caption: "Counting & Probability Formulas",
      headers: ["Method / Rule", "Formula", "Order Matters?", "Application"],
      rows: [
        ["Permutation", "nPr = n! / (n − r)!", "Yes", "Rankings, codes, schedules"],
        ["Combination", "nCr = n! / (r!(n − r)!)", "No", "Committees, subsets, hands"],
        ["Addition Rule", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "N/A", "Union of two events"],
        ["Expected Value", "E(X) = ∑ x · P(x)", "N/A", "Long-run average outcome"],
      ],
    };
  }
  if (/mean, median|standard deviation|metric|temperature|area|volume|weight|voting|apportionment|distance|midpoint/.test(t)) {
    return {
      caption: "Quick Reference Formulas & Properties",
      headers: ["Concept", "Formula / Unit", "Variables / Scale", "Meaning"],
      rows: [
        ["Distance Formula", "d = √[(x₂−x₁)² + (y₂−y₁)²]", "(x₁,y₁), (x₂,y₂)", "Straight-line length"],
        ["Midpoint Formula", "M = ((x₁+x₂)/2, (y₁+y₂)/2)", "Average of coordinates", "Exact center point"],
        ["Mean & Std Dev", "x̄ = ∑x/n,  s = √[∑(x−x̄)²/(n−1)]", "n = sample size", "Center & spread"],
        ["Metric / Temp", "1 km = 1000 m,  °F = 1.8°C + 32", "Base-10 & linear", "Standard conversions"],
      ],
    };
  }
  if (/matrix|determinant|matrix inverse|invertible|rank|eigen|diagonalization|factorization|\blu\b|\bqr\b|\bsvd\b|system of linear|vector space|advanced matrix/.test(t)) {
    return {
      caption: "Linear Algebra Matrix & Decomposition Properties",
      headers: ["Operation / Decomposition", "Form / Condition", "Requirement", "Primary Application"],
      rows: [
        ["Matrix Inverse (A⁻¹)", "A · A⁻¹ = I", "Square, det(A) ≠ 0", "Solving Ax = b when invertible"],
        ["Rank-Nullity", "rank(A) + nullity(A) = n", "m × n matrix A", "Column space & nullspace dims"],
        ["Eigen-decomposition", "A = P D P⁻¹", "n linearly indep. eigenvectors", "Matrix powers & dynamics"],
        ["LU / QR / SVD", "A=LU, A=QR, A=UΣVᵀ", "SVD works for any m × n", "Numerical solving & PCA"],
      ],
    };
  }
  if (/derivative|differentiation|chain rule|product rule|quotient rule/.test(t)) {
    return {
      caption: "Common Differentiation Rules",
      headers: ["Rule Name", "Function f(x)", "Derivative f′(x)", "Condition / Note"],
      rows: [
        ["Power Rule", "xⁿ", "n · xⁿ⁻¹", "Valid for any real n"],
        ["Product Rule", "u(x) · v(x)", "u′v + uv′", "Differentiate one factor at a time"],
        ["Quotient Rule", "u(x) / v(x)", "(u′v − uv′) / v²", "Requires v(x) ≠ 0"],
        ["Chain Rule", "f(g(x))", "f′(g(x)) · g′(x)", "Composite functions"],
      ],
    };
  }
  if (/integral|antiderivative|integration|convergence|comparison test|taylor|maclaurin|power series/.test(t)) {
    return {
      caption: "Integration & Series Reference Table",
      headers: ["Rule / Test", "Expression / Condition", "Result / Conclusion", "Notes"],
      rows: [
        ["Power Integral", "∫ xⁿ dx (n ≠ −1)", "xⁿ⁺¹ / (n + 1) + C", "Add integration constant C"],
        ["Fundamental Theorem", "∫ₐᵇ f(x) dx", "F(b) − F(a)", "F′(x) = f(x) on [a, b]"],
        ["p-Series Test", "∑ 1 / nᵖ", "Converges if p > 1", "Diverges if p ≤ 1"],
        ["Ratio Test", "L = lim |aₙ₊₁ / aₙ|", "L < 1 converges, L > 1 diverges", "L = 1 is inconclusive"],
      ],
    };
  }

  return null;
}

/**
 * Given a specific numbered section heading inside a topic (e.g. "1. MATRIX INVERSION",
 * "13. QUICK REFERENCE", "3. THE DISTANCE FORMULA AS THE ENGINE OF THE SECANT LINE"),
 * returns a section-specific Maroon & White table and/or Maroon-on-White graph if that section needs one.
 */
export function getSectionVisuals(
  sectionHeading: string,
  topicTitle: string,
  category?: string
): { table: TopicTableSpec | null; graph: TopicGraphSpec | null; tableKey?: string; graphKey?: string } {
  const h = sectionHeading.toLowerCase();
  const isQuickRef = /quick reference|key takeaways|summary|the big idea|special cases|comparing|properties|rules|formulas|classification/.test(h);

  let table: TopicTableSpec | null = null;
  let tableKey: string | undefined;

  if (isQuickRef) {
    table = getTopicTableForTopic(`${sectionHeading} ${topicTitle}`, category) || {
      caption: `${topicTitle} — Quick Reference Table`,
      headers: ["Concept / Rule", "Key Formula or Condition", "Meaning / Interpretation"],
      rows: [
        ["Core Definition", `Primary rule of ${topicTitle}`, "Foundational relationship"],
        ["Standard Procedure", "Apply step-by-step method", "Verify assumptions & domain"],
        ["Common Check", "Test boundary & special cases", "Confirm final result"],
      ],
    };
    tableKey = `tbl:${table.caption}`;
  } else {
    const matchedTable = getTopicTableForTopic(sectionHeading, category);
    if (matchedTable) {
      table = matchedTable;
      tableKey = `tbl:${matchedTable.caption}`;
    }
  }

  const matchedGraph = getTopicGraphForTopic(sectionHeading, category);
  const graph = matchedGraph;
  const graphKey = matchedGraph ? `grp:${matchedGraph.caption}` : undefined;

  return { table, graph, tableKey, graphKey };
}
