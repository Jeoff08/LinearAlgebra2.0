// MeasurementGeometryVotingGraphSolvers.ts — GEC 4 Chapters 9, 10, 11 & 12 (Calculators 36-42)
import { type SolverResult, errorResult } from '../../Calculus_One_Calculator/SolverTypes';

const METRIC_FACTORS: Record<string, { base: string; factor: number }> = {
  km: { base: 'm', factor: 1000 }, hm: { base: 'm', factor: 100 }, dam: { base: 'm', factor: 10 },
  m: { base: 'm', factor: 1 }, dm: { base: 'm', factor: 0.1 }, cm: { base: 'm', factor: 0.01 }, mm: { base: 'm', factor: 0.001 },
  kg: { base: 'g', factor: 1000 }, hg: { base: 'g', factor: 100 }, dag: { base: 'g', factor: 10 },
  g: { base: 'g', factor: 1 }, dg: { base: 'g', factor: 0.1 }, cg: { base: 'g', factor: 0.01 }, mg: { base: 'g', factor: 0.001 },
  kl: { base: 'l', factor: 1000 }, l: { base: 'l', factor: 1 }, dl: { base: 'l', factor: 0.1 }, cl: { base: 'l', factor: 0.01 }, ml: { base: 'l', factor: 0.001 },
};

// 36. Metric Unit Converter
export function solveMetricConverter(input: string): SolverResult {
  const m = input.trim().match(/^(-?\d+(?:\.\d+)?)\s*([a-zA-Z]+)\s+to\s+([a-zA-Z]+)$/i);
  if (!m) return errorResult('Enter like: 5.5 km to m  or  2500 mg to g  or  3.2 L to mL');

  const val = parseFloat(m[1]);
  const fromU = m[2].toLowerCase();
  const toU = m[3].toLowerCase();
  const f1 = METRIC_FACTORS[fromU];
  const f2 = METRIC_FACTORS[toU];
  if (!f1 || !f2 || f1.base !== f2.base) {
    return errorResult('Use compatible metric units (km/m/cm/mm, kg/g/mg, kL/L/mL).');
  }
  const result = (val * f1.factor) / f2.factor;

  return {
    success: true,
    answer: `${val} ${m[2]} = ${Number(result.toFixed(6))} ${m[3]}`,
    steps: [
      { title: 'Convert to Base Unit', expression: `${val} ${m[2]} = ${val * f1.factor} ${f1.base}`, explanation: `Multiply the given value by ${f1.factor} (since 1 ${m[2]} = ${f1.factor} ${f1.base}) to standardize into the metric base unit.` },
      { title: 'Convert to Target Unit', expression: `${Number(result.toFixed(6))} ${m[3]}`, explanation: `Divide the base-unit quantity by ${f2.factor} to express the measurement in the requested ${m[3]} unit.` },
    ],
  };
}

// 37. Temperature Converter
export function solveTemperatureConverter(input: string): SolverResult {
  const m = input.trim().match(/^(-?\d+(?:\.\d+)?)\s*°?\s*([CFK])$/i);
  if (!m) return errorResult('Enter temperature with unit, e.g.: 100 C  or  212 F  or  300 K');

  const val = parseFloat(m[1]);
  const unit = m[2].toUpperCase();
  let c: number, f: number, k: number;
  if (unit === 'C') { c = val; f = (c * 9) / 5 + 32; k = c + 273.15; }
  else if (unit === 'F') { f = val; c = ((f - 32) * 5) / 9; k = c + 273.15; }
  else { k = val; c = k - 273.15; f = (c * 9) / 5 + 32; }

  return {
    success: true,
    answer: `${c.toFixed(2)} °C = ${f.toFixed(2)} °F = ${k.toFixed(2)} K`,
    steps: [
      { title: 'Celsius', expression: `${c.toFixed(2)} °C`, explanation: 'Convert to Celsius by subtracting 32 and multiplying by 5/9 from Fahrenheit, or by subtracting 273.15 from Kelvin.' },
      { title: 'Fahrenheit', expression: `${f.toFixed(2)} °F`, explanation: 'Convert Celsius to Fahrenheit by scaling by 9/5 (to match the 180-degree span) and adding the 32°F freezing offset.' },
      { title: 'Kelvin', expression: `${k.toFixed(2)} K`, explanation: 'Shift the Celsius temperature up by 273.15 so that 0 K aligns with absolute zero on the Kelvin scale.' },
    ],
  };
}

function pNum(input: string, key: string): number | undefined {
  const m = input.match(new RegExp(`${key}\\s*=\\s*(-?\\d+(?:\\.\\d+)?)`, 'i'));
  return m ? parseFloat(m[1]) : undefined;
}

// 38. Area & Perimeter
export function solveAreaPerimeter(input: string): SolverResult {
  const low = input.toLowerCase();
  if (low.includes('circle')) {
    const r = pNum(input, 'r') ?? parseFloat((input.match(/\d+(?:\.\d+)?/) || [])[0] || '');
    if (isNaN(r) || r <= 0) return errorResult('Enter like: circle r=5');
    const area = Math.PI * r * r;
    const circ = 2 * Math.PI * r;
    return {
      success: true,
      answer: `Area = ${area.toFixed(4)}, Circumference = ${circ.toFixed(4)}`,
      steps: [
        { title: 'Circle Area', expression: `A = πr² = π(${r})² = ${area.toFixed(4)}`, explanation: 'Square the radius r and multiply by π (≈ 3.14159) using A = πr² to find the 2D space inside the circle.' },
        { title: 'Circumference', expression: `C = 2πr = 2π(${r}) = ${circ.toFixed(4)}`, explanation: "Multiply the diameter 2r by π using C = 2πr to measure the total distance around the circle's boundary." },
      ],
    };
  }
  if (low.includes('triangle')) {
    const b = pNum(input, 'b') ?? 6, h = pNum(input, 'h') ?? 4;
    const area = 0.5 * b * h;
    return {
      success: true,
      answer: `Area = ${area.toFixed(4)}`,
      steps: [{ title: 'Triangle Area', expression: `A = ½ × b × h = ½(${b})(${h}) = ${area.toFixed(4)}`, explanation: 'Multiply base b by height h and take half (A = ½bh), since a triangle is half of a rectangle with the same base and height.' }],
    };
  }
  const l = pNum(input, 'l') ?? pNum(input, 's');
  const w = pNum(input, 'w') ?? l;
  if (l === undefined || w === undefined) return errorResult('Enter like: rectangle l=8, w=5  or  circle r=4  or  triangle b=6, h=4');
  const area = l * w;
  const perim = 2 * (l + w);
  return {
    success: true,
    answer: `Area = ${area}, Perimeter = ${perim}`,
    steps: [
      { title: 'Area', expression: `A = l × w = ${l} × ${w} = ${area}`, explanation: 'Multiply length l by width w (A = l × w) to count the total unit squares enclosed within the rectangle.' },
      { title: 'Perimeter', expression: `P = 2(l + w) = 2(${l} + ${w}) = ${perim}`, explanation: 'Add length and width and double the sum using P = 2(l + w) to total the lengths of all four outer sides.' },
    ],
  };
}

// 39. Volume & Surface Area
export function solveVolumeSurfaceArea(input: string): SolverResult {
  const low = input.toLowerCase();
  if (low.includes('sphere')) {
    const r = pNum(input, 'r');
    if (r === undefined) return errorResult('Enter like: sphere r=5');
    const vol = (4 / 3) * Math.PI * Math.pow(r, 3);
    const sa = 4 * Math.PI * r * r;
    return {
      success: true,
      answer: `Volume = ${vol.toFixed(4)}, Surface Area = ${sa.toFixed(4)}`,
      steps: [
        { title: 'Sphere Volume', expression: `V = (4/3)πr³ = ${vol.toFixed(4)}`, explanation: 'Cube the radius r and multiply by (4/3)π using V = (4/3)πr³ to calculate the 3D space inside the sphere.' },
        { title: 'Sphere Surface Area', expression: `SA = 4πr² = ${sa.toFixed(4)}`, explanation: 'Multiply the squared radius by 4π (SA = 4πr²), which equals the area of four great-circle cross-sections.' },
      ],
    };
  }
  if (low.includes('cylinder')) {
    const r = pNum(input, 'r'), h = pNum(input, 'h');
    if (r === undefined || h === undefined) return errorResult('Enter like: cylinder r=3, h=7');
    const vol = Math.PI * r * r * h;
    const sa = 2 * Math.PI * r * (r + h);
    return {
      success: true,
      answer: `Volume = ${vol.toFixed(4)}, Surface Area = ${sa.toFixed(4)}`,
      steps: [
        { title: 'Cylinder Volume', expression: `V = πr²h = ${vol.toFixed(4)}`, explanation: 'Multiply the circular base area πr² by the height h (V = πr²h) to find the 3D capacity of the cylinder.' },
        { title: 'Cylinder Surface Area', expression: `SA = 2πr² + 2πrh = ${sa.toFixed(4)}`, explanation: 'Add the areas of the two circular ends (2πr²) and the unwrapped rectangular side (2πrh) for total surface area.' },
      ],
    };
  }
  const l = pNum(input, 'l') ?? pNum(input, 's');
  const w = pNum(input, 'w') ?? l;
  const h = pNum(input, 'h') ?? l;
  if (l === undefined || w === undefined || h === undefined) return errorResult('Enter like: box l=4, w=3, h=5  or  cylinder r=3, h=7  or  sphere r=5');
  const vol = l * w * h;
  const sa = 2 * (l * w + l * h + w * h);
  return {
    success: true,
    answer: `Volume = ${vol}, Surface Area = ${sa}`,
    steps: [
      { title: 'Rectangular Box / Cube Volume', expression: `V = l × w × h = ${vol}`, explanation: 'Multiply length, width, and height together (V = l × w × h) to count the cubic units filling the rectangular box.' },
      { title: 'Surface Area', expression: `SA = 2(lw + lh + wh) = ${sa}`, explanation: 'Compute the area of each pair of opposite faces (lw, lh, wh) and double their sum to cover all six surfaces.' },
    ],
  };
}

// 40. Right Triangle (Pythagorean & Trigonometry)
export function solveRightTriangle(input: string): SolverResult {
  const aIn = pNum(input, 'a');
  const bIn = pNum(input, 'b');
  const cIn = pNum(input, 'c');

  let a: number, b: number, c: number;
  if (aIn !== undefined && bIn !== undefined) {
    a = aIn; b = bIn; c = Math.sqrt(a * a + b * b);
  } else if (aIn !== undefined && cIn !== undefined && cIn > aIn) {
    a = aIn; c = cIn; b = Math.sqrt(c * c - a * a);
  } else if (bIn !== undefined && cIn !== undefined && cIn > bIn) {
    b = bIn; c = cIn; a = Math.sqrt(c * c - b * b);
  } else {
    return errorResult('Enter two sides like: a=3, b=4  or  a=5, c=13');
  }

  const angleA = (Math.atan2(a, b) * 180) / Math.PI;
  const angleB = 90 - angleA;

  return {
    success: true,
    answer: `a = ${Number(a.toFixed(4))}, b = ${Number(b.toFixed(4))}, c = ${Number(c.toFixed(4))} | ∠A = ${angleA.toFixed(2)}°, ∠B = ${angleB.toFixed(2)}°`,
    steps: [
      { title: 'Pythagorean Theorem', expression: `a² + b² = c² → c = ${Number(c.toFixed(4))}`, explanation: 'Apply the Pythagorean theorem a² + b² = c² relating the two legs and hypotenuse to solve for the unknown side.' },
      { title: 'Trigonometric Ratios (for ∠A)', expression: `sin(A) = ${(a / c).toFixed(4)}, cos(A) = ${(b / c).toFixed(4)}, tan(A) = ${(a / b).toFixed(4)}`, explanation: 'Use SOH-CAH-TOA ratios (opposite/hypotenuse, adjacent/hypotenuse, opposite/adjacent) to relate sides to angle ∠A.' },
    ],
  };
}

// 41. Apportionment (Hamilton Method)
export function solveApportionmentHamilton(input: string): SolverResult {
  const seats = pNum(input, 'seats') ?? 10;
  const popMatch = input.match(/pop\s*=\s*([0-9.,\s]+)/i);
  const pops = popMatch
    ? popMatch[1].split(',').map((s) => parseFloat(s.trim())).filter((n) => !isNaN(n) && n > 0)
    : (input.match(/\d+/g) || []).slice(1).map(Number);

  if (pops.length < 2) return errorResult('Enter like: seats=10, pop=120, 250, 430');

  const totalPop = pops.reduce((s, x) => s + x, 0);
  const divisor = totalPop / seats;
  const quotas = pops.map((p) => p / divisor);
  const lower = quotas.map((q) => Math.floor(q));
  const remainders = quotas.map((q, i) => ({ i, rem: q - Math.floor(q) })).sort((a, b) => b.rem - a.rem);

  const alloc = [...lower];
  let remaining = seats - lower.reduce((s, x) => s + x, 0);
  for (let k = 0; k < remaining; k++) {
    alloc[remainders[k].i] += 1;
  }

  return {
    success: true,
    answer: `Allocated Seats: [${alloc.join(', ')}] (Standard Divisor = ${divisor.toFixed(2)})`,
    steps: [
      { title: 'Standard Divisor', expression: `D = ${totalPop} / ${seats} = ${divisor.toFixed(4)}`, explanation: 'Divide the total population by the number of seats to find the Standard Divisor, the ideal population per seat.' },
      { title: 'Standard Quotas & Lower Quotas', expression: quotas.map((q, i) => `Group ${i + 1}: ${q.toFixed(3)} → ${lower[i]}`).join(' | '), explanation: "Divide each group's population by the divisor for its exact quota, then round down to get the initial lower quotas." },
      { title: 'Hamilton Largest Remainder', expression: `Final Seats: [${alloc.join(', ')}]`, explanation: `Award the ${remaining} remaining seat(s) one by one to the groups with the largest decimal remainders under Hamilton's rule.` },
    ],
  };
}

// 42. Graph Counting (complete graphs & trees)
export function solveGraphCounting(input: string): SolverResult {
  const nMatch = input.match(/\d+/);
  if (!nMatch) return errorResult('Enter number of vertices, e.g.: n=6  or  K6');
  const n = parseInt(nMatch[0], 10);
  if (n < 1 || n > 100) return errorResult('Enter vertices n between 1 and 100.');

  const completeEdges = (n * (n - 1)) / 2;
  const treeEdges = n - 1;
  let hamiltonCircuits = 'N/A (n < 3)';
  if (n >= 3 && n <= 20) {
    let fact = 1;
    for (let i = 2; i <= n - 1; i++) fact *= i;
    hamiltonCircuits = String(fact / 2);
  } else if (n > 20) {
    hamiltonCircuits = `(${n - 1})! / 2`;
  }

  return {
    success: true,
    answer: `Complete Graph K_${n}: ${completeEdges} edges | Tree (${n} vertices): ${treeEdges} edges | Distinct Hamilton Circuits: ${hamiltonCircuits}`,
    steps: [
      { title: `Complete Graph K_${n}`, expression: `Edges = n(n - 1)/2 = ${n}(${n - 1})/2 = ${completeEdges}`, explanation: 'Use n(n − 1)/2 to count all unique pairs of vertices, since every vertex in a complete graph Kₙ connects to all others.' },
      { title: 'Tree Edges', expression: `Edges = n - 1 = ${n} - 1 = ${treeEdges}`, explanation: 'Subtract 1 from the vertex count, because any connected graph with no cycles (a tree) on n vertices has n − 1 edges.' },
      { title: 'Distinct Hamilton Circuits in Kₙ', expression: `(n - 1)! / 2 = ${hamiltonCircuits}`, explanation: 'Fix one starting vertex to get (n − 1)! paths, then divide by 2 to avoid counting clockwise and counterclockwise reverses twice.' },
    ],
  };
}
