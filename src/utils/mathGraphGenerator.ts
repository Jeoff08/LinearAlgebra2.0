// filename: src/utils/mathGraphGenerator.ts

export interface GeneratedGraphResult {
  svgDataUrl: string;
  title: string;
  description: string;
  graphType: string;
}

/**
 * Checks if the text or topic discusses a graph, curve, plot, or geometric visual.
 */
export function detectsGraphRequirement(text: string, title: string): boolean {
  const combined = (text + " " + title).toLowerCase();
  const graphKeywords = [
    "graph",
    "curve",
    "plot",
    "sketch",
    "parabola",
    "tangent",
    "derivative",
    "extrema",
    "maximum",
    "minimum",
    "inflection",
    "asymptote",
    "integral",
    "area under",
    "sine",
    "cosine",
    "trigonometric",
    "vector",
    "coordinate",
    "cartesian",
    "intercept",
    "linear equation",
    "system of equations",
    "line",
    "slope",
    "plane",
    "distance",
    "midpoint",
  ];
  return graphKeywords.some((k) => combined.includes(k));
}

/**
 * Generates an authentic, high-resolution SVG math diagram based on the topic concepts.
 */
export function generateMathGraphSvg(
  topicTitle: string,
  topicContent: string = "",
  category: string = ""
): GeneratedGraphResult {
  const combined = (topicTitle + " " + topicContent + " " + category).toLowerCase();

  // 1. Matrix Transformations, Determinants, Eigenvalues & Linear Spaces
  if (
    combined.includes("matrix") ||
    combined.includes("matrices") ||
    combined.includes("determinant") ||
    combined.includes("eigen") ||
    combined.includes("linear transformation") ||
    combined.includes("transformation") ||
    combined.includes("subspace") ||
    combined.includes("nullity") ||
    combined.includes("rank")
  ) {
    return generateMatrixTransformationGraph(topicTitle);
  }

  // 2. Limits, Continuity & Asymptotes
  if (
    combined.includes("limit") ||
    combined.includes("continuity") ||
    combined.includes("continuous") ||
    combined.includes("asymptote") ||
    combined.includes("l'hopital") ||
    combined.includes("squeeze")
  ) {
    return generateLimitContinuityGraph(topicTitle);
  }

  // 3. Tangent Line & Derivative Graph
  if (combined.includes("tangent") || combined.includes("derivative") || combined.includes("rate of change") || combined.includes("differentiation")) {
    return generateTangentCurveGraph(topicTitle);
  }

  // 4. Extrema / Optimization / Critical Points / Curve Sketching
  if (
    combined.includes("extrema") ||
    combined.includes("concavity") ||
    combined.includes("inflection") ||
    combined.includes("maximum") ||
    combined.includes("minimum") ||
    combined.includes("curve sketch")
  ) {
    return generateCubicExtremaGraph(topicTitle);
  }

  // 5. Definite Integral & Area Under Curve
  if (combined.includes("integral") || combined.includes("area under") || combined.includes("antiderivative") || combined.includes("riemann")) {
    return generateIntegralAreaGraph(topicTitle);
  }

  // 6. Vectors, Vector Spaces & Linear Combinations
  if (combined.includes("vector") || combined.includes("linear combination") || combined.includes("span") || combined.includes("basis") || combined.includes("projection") || combined.includes("cross product")) {
    return generateVectorCoordinateGraph(topicTitle);
  }

  // 7. Linear Systems & Line Intersections (Slope, Equations of a Line)
  if (combined.includes("line") || combined.includes("slope") || combined.includes("linear equation") || combined.includes("system") || combined.includes("intercept")) {
    return generateLinearIntersectionGraph(topicTitle);
  }

  // 8. Trigonometric Waves (Sine, Cosine, Periodic)
  if (combined.includes("sine") || combined.includes("cosine") || combined.includes("trig") || combined.includes("period")) {
    return generateTrigWaveGraph(topicTitle);
  }

  // 9. Distance & Midpoint Formula / Coordinate Plane
  if (combined.includes("distance") || combined.includes("midpoint") || combined.includes("coordinate") || combined.includes("cartesian")) {
    return generateDistanceMidpointGraph(topicTitle);
  }

  // 10. General Parabola & Quadratic Curve (Default high-clarity math plot)
  return generateStandardParabolaGraph(topicTitle);
}

// ─────────────────────────────────────────────────────────────────────────────
// SPECIFIC SVG GENERATORS
// ─────────────────────────────────────────────────────────────────────────────

function createSvgDataUrl(svgXml: string): string {
  const cleanSvg = svgXml.trim();
  try {
    if (typeof window !== "undefined" && typeof window.btoa === "function") {
      const utf8Bytes = new TextEncoder().encode(cleanSvg);
      const binStr = Array.from(utf8Bytes, (b) => String.fromCharCode(b)).join("");
      const b64 = window.btoa(binStr);
      return `data:image/svg+xml;base64,${b64}`;
    }
  } catch (err) {
    console.warn("btoa encoding failed, using charset=utf-8 fallback:", err);
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanSvg)}`;
}

/**
 * Common Grid & Axes Template
 */
function createBaseGridSvg(
  content: string,
  title: string,
  equationLabel: string,
  width = 540,
  height = 320
): string {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" style="background:#0b1610; font-family:Inter,system-ui,sans-serif; width:100%; height:auto; aspect-ratio:${width}/${height}; display:block;">
  <defs>
    <linearGradient id="curveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399" />
      <stop offset="50%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#10b981" stop-opacity="0.05" />
    </linearGradient>
    <pattern id="gridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1f3b29" stroke-width="0.8" opacity="0.6" />
    </pattern>
    <marker id="arrowX" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6ee7b7" />
    </marker>
    <marker id="arrowY" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6ee7b7" />
    </marker>
    <marker id="vectorArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
    </marker>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="0.5" />
    </filter>
  </defs>

  <!-- Background Grid -->
  <rect width="${width}" height="${height}" fill="#08140c" />
  <rect x="25" y="25" width="${width - 50}" height="${height - 50}" fill="url(#gridPattern)" rx="14" />
  <rect x="25" y="25" width="${width - 50}" height="${height - 50}" fill="none" stroke="#1b432a" stroke-width="1.5" rx="14" />

  <!-- Title Badge -->
  <g transform="translate(40, 48)">
    <rect x="0" y="-16" width="230" height="26" rx="6" fill="#0f2b19" stroke="#166534" stroke-width="1" />
    <circle cx="12" cy="-3" r="4" fill="#34d399" />
    <text x="24" y="1" font-size="11" font-weight="700" fill="#a7f3d0" letter-spacing="0.3">${title}</text>
  </g>

  <!-- Equation Pill -->
  <g transform="translate(${width - 180}, 48)">
    <rect x="0" y="-16" width="145" height="26" rx="6" fill="#0f2b19" stroke="#166534" stroke-width="1" />
    <text x="72" y="1" font-size="11" font-weight="600" fill="#34d399" font-family="'JetBrains Mono', monospace" text-anchor="middle">${equationLabel}</text>
  </g>

  <!-- Content Layer -->
  ${content}

  <!-- Footer Watermark / Legend -->
  <text x="${width / 2}" y="${height - 12}" font-size="10" font-weight="500" fill="#4ade80" opacity="0.6" text-anchor="middle">
    Mathematics Visualization Engine • St. Peter's College
  </text>
</svg>
`;
}

/**
 * 0A. Matrix Transformation, Basis Vectors & Determinant Area
 */
function generateMatrixTransformationGraph(title: string): GeneratedGraphResult {
  const ox = 180;
  const oy = 230;

  const content = `
    <!-- Axes -->
    <line x1="50" y1="${oy}" x2="490" y2="${oy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${ox}" y1="270" x2="${ox}" y2="60" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="495" y="${oy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x₁</text>
    <text x="${ox - 5}" y="55" fill="#a7f3d0" font-size="11" font-weight="bold">x₂</text>
    <text x="${ox - 14}" y="${oy + 14}" fill="#6ee7b7" font-size="10">0</text>

    <!-- Transformed Parallelogram (Determinant Area) -->
    <!-- T(e1) = (130, -30) -> (310, 200), T(e2) = (50, -110) -> (230, 120), sum = (360, 90) -->
    <polygon points="${ox},${oy} 310,200 360,90 230,120" fill="url(#areaGrad)" stroke="#34d399" stroke-width="1.8" stroke-dasharray="5 3" />
    <text x="270" y="155" fill="#a7f3d0" font-size="11" font-weight="bold" text-anchor="middle">det(A) Area</text>

    <!-- Standard Basis: e1 and e2 -->
    <line x1="${ox}" y1="${oy}" x2="${ox + 50}" y2="${oy}" stroke="#93c5fd" stroke-width="2.5" marker-end="url(#arrowX)" />
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 50}" stroke="#93c5fd" stroke-width="2.5" marker-end="url(#arrowY)" />
    <text x="${ox + 35}" y="${oy + 15}" fill="#93c5fd" font-size="10" font-weight="bold">ê₁</text>
    <text x="${ox - 16}" y="${oy - 35}" fill="#93c5fd" font-size="10" font-weight="bold">ê₂</text>

    <!-- Transformed Vector T(e1) -->
    <line x1="${ox}" y1="${oy}" x2="310" y2="200" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowX)" />
    <text x="318" y="210" fill="#f59e0b" font-size="11" font-weight="bold">T(ê₁) = A·ê₁</text>

    <!-- Transformed Vector T(e2) -->
    <line x1="${ox}" y1="${oy}" x2="230" y2="120" stroke="#10b981" stroke-width="3" marker-end="url(#arrowX)" />
    <text x="210" y="110" fill="#34d399" font-size="11" font-weight="bold">T(ê₂) = A·ê₂</text>

    <!-- Formula Badge -->
    <g transform="translate(330, 75)">
      <rect x="0" y="0" width="165" height="48" rx="8" fill="#142e1d" stroke="#166534" stroke-width="1.2" />
      <text x="82" y="19" fill="#fef08a" font-size="10" font-weight="bold" text-anchor="middle">Linear Mapping T: ℝ² → ℝ²</text>
      <text x="82" y="37" fill="#34d399" font-size="11" font-weight="bold" font-family="'JetBrains Mono', monospace" text-anchor="middle">A·v = λ·v  (λ ∈ ℝ)</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Linear Algebra: Matrix Mapping & Basis", "T(x) = A·x");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Matrix Transformation & Basis`,
    description: "Geometric depiction of linear transformation T(v) = Av, standard basis deformation, and determinant area scaling.",
    graphType: "matrix_transformation",
  };
}

/**
 * 0B. Limits & Continuity (Delta-Epsilon & Neighborhood)
 */
function generateLimitContinuityGraph(title: string): GeneratedGraphResult {
  const cx = 260;
  const cy = 160;

  const content = `
    <!-- Axes -->
    <line x1="60" y1="240" x2="480" y2="240" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="120" y1="270" x2="120" y2="60" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="485" y="244" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="115" y="55" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>
    <text x="105" y="255" fill="#6ee7b7" font-size="10">0</text>

    <!-- Epsilon Band on Y Axis -->
    <rect x="120" y="${cy - 35}" width="330" height="70" fill="#10b981" fill-opacity="0.12" />
    <line x1="120" y1="${cy - 35}" x2="450" y2="${cy - 35}" stroke="#34d399" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
    <line x1="120" y1="${cy + 35}" x2="450" y2="${cy + 35}" stroke="#34d399" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
    <text x="80" y="${cy - 30}" fill="#34d399" font-size="10">L + ε</text>
    <text x="90" y="${cy + 4}" fill="#f59e0b" font-size="11" font-weight="bold">L</text>
    <text x="80" y="${cy + 40}" fill="#34d399" font-size="10">L - ε</text>

    <!-- Delta Band on X Axis -->
    <rect x="${cx - 40}" y="60" width="80" height="180" fill="#3b82f6" fill-opacity="0.08" />
    <line x1="${cx - 40}" y1="60" x2="${cx - 40}" y2="240" stroke="#60a5fa" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
    <line x1="${cx + 40}" y1="60" x2="${cx + 40}" y2="240" stroke="#60a5fa" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
    <text x="${cx - 40}" y="256" fill="#60a5fa" font-size="10" text-anchor="middle">c - δ</text>
    <text x="${cx}" y="257" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">c</text>
    <text x="${cx + 40}" y="256" fill="#60a5fa" font-size="10" text-anchor="middle">c + δ</text>

    <!-- Curve: Continuous function y = f(x) passing through (c, L) -->
    <path d="M 140 220 C 190 200, 220 180, ${cx} ${cy} C 300 140, 360 110, 440 95" fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />
    <text x="445" y="90" fill="#34d399" font-size="12" font-weight="bold">f(x)</text>

    <!-- Limit Target Point (c, L) -->
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />

    <!-- Approach Arrows -->
    <path d="M ${cx - 65} ${cy + 18} L ${cx - 20} ${cy + 6}" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arrowX)" />
    <path d="M ${cx + 65} ${cy - 18} L ${cx + 20} ${cy - 6}" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arrowX)" />

    <!-- Formula Pill -->
    <g transform="translate(290, 70)">
      <rect x="0" y="0" width="180" height="34" rx="8" fill="#142e1d" stroke="#166534" stroke-width="1.2" />
      <text x="90" y="22" fill="#fef08a" font-size="11" font-weight="bold" font-family="'JetBrains Mono', monospace" text-anchor="middle">lim (x → c) f(x) = L</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Calculus: Limit & Continuity", "lim x→c f(x) = L");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Limit & Continuity`,
    description: "Rigorous delta-epsilon definition of a limit demonstrating continuous behavior as x approaches c.",
    graphType: "limit_continuity",
  };
}

/**
 * 1. Tangent Line & Derivative Graph
 */
function generateTangentCurveGraph(title: string): GeneratedGraphResult {
  const cx = 270;
  const cy = 180;

  const content = `
    <!-- Axes -->
    <line x1="60" y1="${cy}" x2="480" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="260" x2="${cx}" y2="70" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="485" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${cx - 5}" y="65" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>
    <text x="${cx - 14}" y="${cy + 15}" fill="#6ee7b7" font-size="10">0</text>

    <!-- Curve: y = f(x) (smooth cubic S-curve) -->
    <path d="M 110 240 C 190 230, 240 160, 310 120 C 370 85, 420 80, 460 75" fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />
    <text x="435" y="65" fill="#34d399" font-size="12" font-weight="bold" font-family="'JetBrains Mono', monospace">f(x)</text>

    <!-- Tangent Point P(x0, y0) -->
    <!-- Point at x=310, y=120 -->
    <!-- Tangent Line: slope ~ -0.6 (descending towards left, ascending to right) -->
    <line x1="170" y1="204" x2="440" y2="42" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6 3" />
    <text x="420" y="38" fill="#f59e0b" font-size="11" font-weight="bold">Tangent Line: y - y₀ = f'(x₀)(x - x₀)</text>

    <!-- Tangent Point Dot -->
    <circle cx="310" cy="120" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <line x1="310" y1="120" x2="310" y2="${cy}" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" />
    <text x="310" y="${cy + 16}" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">x₀</text>

    <!-- Slope Callout -->
    <g transform="translate(140, 115)">
      <rect x="0" y="0" width="110" height="28" rx="6" fill="#142e1d" stroke="#166534" />
      <text x="55" y="18" fill="#fef08a" font-size="10.5" font-weight="bold" text-anchor="middle">Slope m = f'(x₀)</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Calculus: Tangent & Derivative", "y = f(x)");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Derivative & Tangent Line`,
    description: "Cartesian representation of the function f(x) with the instantaneous rate of change and tangent line at (x0, y0).",
    graphType: "derivative_tangent",
  };
}

/**
 * 2. Definite Integral & Area Under Curve
 */
function generateIntegralAreaGraph(title: string): GeneratedGraphResult {
  const cx = 100;
  const cy = 230;

  const content = `
    <!-- Axes -->
    <line x1="70" y1="${cy}" x2="490" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="260" x2="${cx}" y2="70" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="495" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${cx - 5}" y="65" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Shaded Area Between a=180 and b=380 -->
    <!-- Curve: y = -0.0035 * (x - 280)^2 + 190 -->
    <!-- at x=180: y=155; at x=380: y=155; peak x=280: y=190 -->
    <path d="M 180 ${cy} L 180 155 Q 280 85, 380 155 L 380 ${cy} Z" fill="url(#areaGrad)" stroke="#10b981" stroke-width="1" stroke-dasharray="4 2" />

    <!-- Full Curve -->
    <path d="M 120 205 Q 280 65, 440 205" fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />
    <text x="445" y="195" fill="#34d399" font-size="12" font-weight="bold">y = f(x)</text>

    <!-- Boundary lines x=a and x=b -->
    <line x1="180" y1="${cy}" x2="180" y2="155" stroke="#f59e0b" stroke-width="2" />
    <line x1="380" y1="${cy}" x2="380" y2="155" stroke="#f59e0b" stroke-width="2" />

    <circle cx="180" cy="${cy}" r="3.5" fill="#f59e0b" />
    <circle cx="380" cy="${cy}" r="3.5" fill="#f59e0b" />
    <text x="180" y="${cy + 16}" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">a</text>
    <text x="380" y="${cy + 16}" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">b</text>

    <!-- Integral Area Symbol Label -->
    <g transform="translate(235, 145)">
      <rect x="0" y="0" width="95" height="32" rx="8" fill="#0f2b19" stroke="#34d399" stroke-width="1.2" />
      <text x="47" y="21" fill="#fef08a" font-size="12" font-weight="bold" text-anchor="middle">∫ₐᵇ f(x) dx</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Calculus: Definite Integral", "Area = ∫ₐᵇ f(x)dx");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Area Under Curve`,
    description: "Definite integral evaluation showing the bounded area under f(x) from x = a to x = b.",
    graphType: "definite_integral",
  };
}

/**
 * 3. Extrema, Critical Points & Curve Sketching
 */
function generateCubicExtremaGraph(title: string): GeneratedGraphResult {
  const cx = 270;
  const cy = 170;

  const content = `
    <!-- Axes -->
    <line x1="50" y1="${cy}" x2="490" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="270" x2="${cx}" y2="60" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="495" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${cx - 5}" y="55" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Cubic Curve with Local Max and Local Min -->
    <!-- Max at (180, 100), Min at (360, 230), Inflection at (270, 165) -->
    <path d="M 100 260 C 140 180, 150 100, 190 100 C 230 100, 240 230, 350 230 C 400 230, 430 150, 470 70" fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />

    <!-- Local Max horizontal tangent -->
    <line x1="140" y1="100" x2="240" y2="100" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3" />
    <circle cx="190" cy="100" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="2" />
    <text x="190" y="86" fill="#38bdf8" font-size="10.5" font-weight="bold" text-anchor="middle">Local Max (f'=0)</text>

    <!-- Local Min horizontal tangent -->
    <line x1="300" y1="230" x2="400" y2="230" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 3" />
    <circle cx="350" cy="230" r="5" fill="#f43f5e" stroke="#ffffff" stroke-width="2" />
    <text x="350" y="252" fill="#f43f5e" font-size="10.5" font-weight="bold" text-anchor="middle">Local Min (f'=0)</text>

    <!-- Inflection Point -->
    <circle cx="270" cy="165" r="4.5" fill="#facc15" stroke="#ffffff" stroke-width="1.5" />
    <text x="290" y="168" fill="#facc15" font-size="10" font-weight="bold">Inflection (f''=0)</text>
  `;

  const svg = createBaseGridSvg(content, "Curve Analysis & Extrema", "f'(x) = 0");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Extrema & Concavity`,
    description: "Visual analysis of critical points, local maximums, local minimums, and points of inflection.",
    graphType: "extrema_analysis",
  };
}

/**
 * 4. Vectors in 2D Coordinate Plane
 */
function generateVectorCoordinateGraph(title: string): GeneratedGraphResult {
  const ox = 160;
  const oy = 230;

  // Vector u: from (ox, oy) to (ox + 180, oy - 120) = (340, 110)
  // Vector v: from (ox, oy) to (ox + 90, oy - 140) = (250, 90)
  // Vector u+v: (ox + 270, oy - 260) = (430, -30) -> let's scale reasonably
  const content = `
    <!-- Axes -->
    <line x1="60" y1="${oy}" x2="480" y2="${oy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${ox}" y1="270" x2="${ox}" y2="60" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="485" y="${oy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${ox - 5}" y="55" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>
    <circle cx="${ox}" cy="${oy}" r="4" fill="#a7f3d0" />

    <!-- Vector u -->
    <line x1="${ox}" y1="${oy}" x2="330" y2="140" stroke="#38bdf8" stroke-width="3" marker-end="url(#arrowX)" />
    <text x="340" y="145" fill="#38bdf8" font-size="12" font-weight="bold">u = ⟨4, 2⟩</text>

    <!-- Vector v -->
    <line x1="${ox}" y1="${oy}" x2="220" y2="100" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowX)" />
    <text x="210" y="88" fill="#f59e0b" font-size="12" font-weight="bold">v = ⟨1, 3⟩</text>

    <!-- Parallelogram addition dotted lines -->
    <line x1="330" y1="140" x2="390" y2="10" stroke="#a7f3d0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.6" />
    <line x1="220" y1="100" x2="390" y2="10" stroke="#a7f3d0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.6" />

    <!-- Resultant u + v -->
    <line x1="${ox}" y1="${oy}" x2="390" y2="10" stroke="#34d399" stroke-width="3.5" marker-end="url(#arrowX)" />
    <text x="400" y="25" fill="#34d399" font-size="12" font-weight="bold">u + v = ⟨5, 5⟩</text>

    <!-- Vector Projection Callout -->
    <g transform="translate(240, 200)">
      <rect x="0" y="0" width="165" height="28" rx="6" fill="#142e1d" stroke="#166534" />
      <text x="82" y="18" fill="#fef08a" font-size="10" font-weight="bold" text-anchor="middle">Projection &amp; Angle θ</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Linear Algebra: Vector Space", "u + v = ⟨u₁+v₁, u₂+v₂⟩");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Vector Operations in ℝ²`,
    description: "Geometric representation of vectors, directional components, and vector addition in the coordinate plane.",
    graphType: "vector_plane",
  };
}

/**
 * 5. Linear Systems & Intersection of Lines
 */
function generateLinearIntersectionGraph(title: string): GeneratedGraphResult {
  const cx = 260;
  const cy = 180;

  const content = `
    <!-- Axes -->
    <line x1="60" y1="${cy}" x2="480" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="260" x2="${cx}" y2="70" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="485" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${cx - 5}" y="65" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Line 1: y = 0.5x + 1 -->
    <line x1="80" y1="240" x2="440" y2="100" stroke="#38bdf8" stroke-width="2.8" />
    <text x="410" y="90" fill="#38bdf8" font-size="11" font-weight="bold">L₁: y = m₁x + b₁</text>

    <!-- Line 2: y = -0.8x + 3 -->
    <line x1="120" y1="80" x2="420" y2="250" stroke="#f43f5e" stroke-width="2.8" />
    <text x="380" y="260" fill="#f43f5e" font-size="11" font-weight="bold">L₂: y = m₂x + b₂</text>

    <!-- Intersection Point (280, 160) -->
    <circle cx="280" cy="160" r="5.5" fill="#facc15" stroke="#ffffff" stroke-width="2" />
    <line x1="280" y1="160" x2="280" y2="${cy}" stroke="#facc15" stroke-width="1.2" stroke-dasharray="3 3" />
    <line x1="280" y1="160" x2="${cx}" y2="160" stroke="#facc15" stroke-width="1.2" stroke-dasharray="3 3" />

    <!-- Solution Callout -->
    <g transform="translate(295, 140)">
      <rect x="0" y="0" width="135" height="28" rx="6" fill="#0f2b19" stroke="#facc15" stroke-width="1.2" />
      <text x="67" y="18" fill="#fef08a" font-size="10.5" font-weight="bold" text-anchor="middle">Unique Solution (x*, y*)</text>
    </g>
  `;

  const svg = createBaseGridSvg(content, "Linear Systems: Line Intersection", "A · x = b");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Linear System Intersection`,
    description: "Graphical solution of linear equations indicating the unique intersection point satisfying both relations.",
    graphType: "linear_intersection",
  };
}

/**
 * 6. Trigonometric Sine & Cosine Wave
 */
function generateTrigWaveGraph(title: string): GeneratedGraphResult {
  const cx = 100;
  const cy = 175;

  const content = `
    <!-- Axes -->
    <line x1="60" y1="${cy}" x2="490" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="265" x2="${cx}" y2="75" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="495" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x (rad)</text>
    <text x="${cx - 5}" y="68" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Wave: y = A sin(Bx) -->
    <!-- Two periods -->
    <path d="M ${cx} ${cy} 
             Q 145 105, 190 ${cy} 
             Q 235 245, 280 ${cy} 
             Q 325 105, 370 ${cy} 
             Q 415 245, 460 ${cy}" 
          fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />

    <!-- Amplitude bounds -->
    <line x1="60" y1="105" x2="480" y2="105" stroke="#6ee7b7" stroke-width="1" stroke-dasharray="4 4" opacity="0.4" />
    <line x1="60" y1="245" x2="480" y2="245" stroke="#6ee7b7" stroke-width="1" stroke-dasharray="4 4" opacity="0.4" />
    <text x="${cx - 18}" y="110" fill="#a7f3d0" font-size="10">+A</text>
    <text x="${cx - 18}" y="250" fill="#a7f3d0" font-size="10">-A</text>

    <!-- Period Marks: π, 2π -->
    <text x="280" y="${cy + 18}" fill="#f59e0b" font-size="10.5" font-weight="bold" text-anchor="middle">2π (Period)</text>
    <line x1="280" y1="${cy - 4}" x2="280" y2="${cy + 4}" stroke="#f59e0b" stroke-width="2" />

    <text x="420" y="95" fill="#34d399" font-size="12" font-weight="bold">y = sin(x)</text>
  `;

  const svg = createBaseGridSvg(content, "Trigonometric Function: Sine Wave", "y = A sin(Bx - C) + D");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Periodic Wave Plot`,
    description: "Harmonic trigonometric function plot illustrating wave amplitude, wavelength period, and radian intervals.",
    graphType: "trig_wave",
  };
}

/**
 * 7. Distance & Midpoint Formula
 */
function generateDistanceMidpointGraph(title: string): GeneratedGraphResult {
  const ox = 120;
  const oy = 230;

  const content = `
    <!-- Axes -->
    <line x1="80" y1="${oy}" x2="480" y2="${oy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${ox}" y1="260" x2="${ox}" y2="70" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="485" y="${oy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${ox - 5}" y="65" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Point A(160, 190) and Point B(380, 95) -->
    <!-- Right triangle for pythagorean distance -->
    <line x1="160" y1="190" x2="380" y2="190" stroke="#6ee7b7" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6" />
    <line x1="380" y1="190" x2="380" y2="95" stroke="#6ee7b7" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6" />
    <text x="270" y="206" fill="#a7f3d0" font-size="10">Δx = x₂ - x₁</text>
    <text x="390" y="145" fill="#a7f3d0" font-size="10">Δy = y₂ - y₁</text>

    <!-- Hypotenuse line segment d -->
    <line x1="160" y1="190" x2="380" y2="95" stroke="url(#curveGlow)" stroke-width="3" />

    <!-- Point A -->
    <circle cx="160" cy="190" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="2" />
    <text x="145" y="210" fill="#38bdf8" font-size="11" font-weight="bold">A(x₁, y₁)</text>

    <!-- Point B -->
    <circle cx="380" cy="95" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="2" />
    <text x="395" y="90" fill="#38bdf8" font-size="11" font-weight="bold">B(x₂, y₂)</text>

    <!-- Midpoint M(270, 142.5) -->
    <circle cx="270" cy="142.5" r="5" fill="#facc15" stroke="#ffffff" stroke-width="2" />
    <text x="270" y="130" fill="#facc15" font-size="11" font-weight="bold" text-anchor="middle">M((x₁+x₂)/2, (y₁+y₂)/2)</text>
  `;

  const svg = createBaseGridSvg(content, "Cartesian Plane: Distance & Midpoint", "d = √[(x₂-x₁)² + (y₂-y₁)²]");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Distance & Midpoint in ℝ²`,
    description: "Coordinate geometric layout defining distance between two points and exact midpoint calculation.",
    graphType: "distance_midpoint",
  };
}

/**
 * 8. Standard Parabola & Quadratic Curve
 */
function generateStandardParabolaGraph(title: string): GeneratedGraphResult {
  const cx = 270;
  const cy = 210;

  const content = `
    <!-- Axes -->
    <line x1="70" y1="${cy}" x2="470" y2="${cy}" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowX)" />
    <line x1="${cx}" y1="260" x2="${cx}" y2="70" stroke="#6ee7b7" stroke-width="1.5" marker-end="url(#arrowY)" />
    <text x="475" y="${cy + 4}" fill="#a7f3d0" font-size="11" font-weight="bold">x</text>
    <text x="${cx - 5}" y="65" fill="#a7f3d0" font-size="11" font-weight="bold">y</text>

    <!-- Parabola: y = a(x - h)^2 + k, vertex at (270, 210) opening upward -->
    <path d="M 120 80 Q 270 240, 420 80" fill="none" stroke="url(#curveGlow)" stroke-width="3.5" filter="url(#shadow)" />
    <text x="425" y="80" fill="#34d399" font-size="12" font-weight="bold">y = ax² + bx + c</text>

    <!-- Vertex -->
    <circle cx="${cx}" cy="210" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <text x="${cx}" y="235" fill="#f59e0b" font-size="10.5" font-weight="bold" text-anchor="middle">Vertex (h, k)</text>

    <!-- Axis of Symmetry -->
    <line x1="${cx}" y1="70" x2="${cx}" y2="250" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.6" />
    <text x="${cx + 10}" y="95" fill="#f59e0b" font-size="9.5">Axis: x = h</text>
  `;

  const svg = createBaseGridSvg(content, `${title} Graph`, "f(x) = ax² + bx + c");
  return {
    svgDataUrl: createSvgDataUrl(svg),
    title: `${title} - Function Curve`,
    description: "Cartesian function plot illustrating symmetry axis, vertex coordinates, and boundary values.",
    graphType: "standard_parabola",
  };
}
