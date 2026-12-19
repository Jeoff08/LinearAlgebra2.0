// NumbersAndAlgebraSolvers.ts — GEC 4 Chapters 3, 4 & 5 (Calculators 13-23)
import { type SolverResult, errorResult } from '../../Calculus_One_Calculator/SolverTypes';

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a * b) / gcd(a, b));
}

function primeFactorization(n: number): number[] {
  const factors: number[] = [];
  let num = Math.abs(Math.floor(n));
  let d = 2;
  while (d * d <= num) {
    while (num % d === 0) {
      factors.push(d);
      num /= d;
    }
    d++;
  }
  if (num > 1) factors.push(num);
  return factors;
}

// 13. Prime & Composite Numbers (factors, GCD, LCM)
export function solvePrimeComposite(input: string): SolverResult {
  const nums = (input.match(/\d+/g) || []).map((n) => parseInt(n, 10)).filter((n) => n > 0);
  if (nums.length === 0) return errorResult('Enter one or more positive integers, e.g.: 36, 48  or  29');

  if (nums.length === 1) {
    const n = nums[0];
    const pf = primeFactorization(n);
    const isPrime = n > 1 && pf.length === 1;
    const allFactors: number[] = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) allFactors.push(i);

    return {
      success: true,
      answer: `${n} is ${n === 1 ? 'Neither Prime nor Composite' : isPrime ? 'PRIME' : 'COMPOSITE'} | Prime Factors: ${pf.join(' × ') || '1'}`,
      steps: [
        {
          title: 'Classification',
          expression: `${n} → ${n === 1 ? 'Unit (neither)' : isPrime ? 'Prime' : 'Composite'}`,
          explanation: n === 1
            ? 'The number 1 has only one positive divisor, so it is classified as a unit (neither prime nor composite).'
            : isPrime
            ? 'A prime number is greater than 1 and has exactly two positive divisors: 1 and itself.'
            : 'A composite number is greater than 1 and has more than two positive divisors, meaning it can be factored.',
        },
        { title: 'All Positive Factors', expression: allFactors.join(', '), explanation: `Test integers from 1 to ${n} for zero remainder; this yields ${allFactors.length} positive factor(s) that divide ${n} evenly.` },
        { title: 'Prime Factorization', expression: pf.join(' × ') || '1', explanation: 'Repeatedly divide by the smallest prime factors until 1 remains, expressing the number as a unique product of primes.' },
      ],
    };
  }

  let g = nums[0];
  let l = nums[0];
  for (let i = 1; i < nums.length; i++) {
    g = gcd(g, nums[i]);
    l = lcm(l, nums[i]);
  }

  return {
    success: true,
    answer: `GCD = ${g}, LCM = ${l}`,
    steps: [
      ...nums.map((n) => ({
        title: `Prime Factorization of ${n}`,
        expression: `${n} = ${primeFactorization(n).join(' × ') || '1'}`,
        explanation: `Break ${n} down into prime factors so we can compare shared and highest-power primes (${n} is ${n > 1 && primeFactorization(n).length === 1 ? 'Prime' : 'Composite'}).`,
      })),
      { title: 'Greatest Common Divisor (GCD)', expression: `GCD(${nums.join(', ')}) = ${g}`, explanation: 'Multiply only the prime factors common to all numbers, using the lowest exponent of each to get the greatest common divisor.' },
      { title: 'Least Common Multiple (LCM)', expression: `LCM(${nums.join(', ')}) = ${l}`, explanation: 'Multiply every prime factor appearing in any number, using the highest exponent of each to get the least common multiple.' },
    ],
  };
}

// 14. Order of Operations
export function solveOrderOfOperations(input: string): SolverResult {
  const expr = input.trim().replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**');
  if (!expr || !/^[0-9+\-*/().\s*]+$/.test(expr)) {
    return errorResult('Enter an arithmetic expression, e.g.: 3 + 4 * (2^3 - 5) / 2');
  }
  try {
    // eslint-disable-next-line no-new-func
    const val = Number(new Function(`return (${expr});`)());
    if (!Number.isFinite(val)) return errorResult('Result is undefined (e.g. division by zero).');
    return {
      success: true,
      answer: `${Number.isInteger(val) ? val : Number(val.toFixed(6))}`,
      steps: [
        { title: 'Original Expression', expression: input.trim(), explanation: 'Apply PEMDAS order of operations: Parentheses first, then Exponents, Multiplication/Division left-to-right, and Addition/Subtraction.' },
        { title: 'Evaluated Result', expression: `${input.trim()} = ${Number.isInteger(val) ? val : Number(val.toFixed(6))}`, explanation: 'Each sub-expression is simplified according to PEMDAS precedence rules to reach the unique final value.' },
      ],
    };
  } catch {
    return errorResult('Invalid arithmetic expression. Example: 3 + 4 * (2^3 - 5) / 2');
  }
}

// 15. Clock Arithmetic (modular)
export function solveClockArithmetic(input: string): SolverResult {
  const m = input.trim().match(/^(.+?)\s*(?:mod|%)\s*(\d+)$/i);
  if (!m) return errorResult('Enter modular expression like: 17 + 9 mod 12  or  25 mod 7');

  const expr = m[1].replace(/\^/g, '**').replace(/×/g, '*').trim();
  const mod = parseInt(m[2], 10);
  if (mod <= 0) return errorResult('Modulus must be a positive integer.');

  if (!/^[0-9+\-*/().\s*]+$/.test(expr)) return errorResult('Invalid expression before mod.');
  try {
    // eslint-disable-next-line no-new-func
    const rawVal = Math.round(Number(new Function(`return (${expr});`)()));
    const rem = ((rawVal % mod) + mod) % mod;
    const clock12 = mod === 12 && rem === 0 ? 12 : rem;

    return {
      success: true,
      answer: `${rem} (mod ${mod})${mod === 12 ? ` → ${clock12} o'clock` : ''}`,
      steps: [
        { title: 'Evaluate Expression', expression: `${m[1].trim()} = ${rawVal}`, explanation: 'Evaluate the arithmetic expression using normal integer rules before reducing the result onto the modular clock.' },
        { title: `Divide by Modulus (${mod})`, expression: `${rawVal} ≡ ${rem} (mod ${mod})`, explanation: `Divide ${rawVal} by the modulus ${mod} and take the non-negative remainder ${rem}, which wraps the value onto a ${mod}-hour clock.` },
      ],
    };
  } catch {
    return errorResult('Could not evaluate expression. Example: 17 + 9 mod 12');
  }
}

// 16. Exponents & Scientific Notation
export function solveExponentsScientific(input: string): SolverResult {
  const t = input.trim();
  if (!t) return errorResult('Enter a number or power, e.g.: 0.00045  or  4.5e5  or  2^5 * 2^3');

  if (/^[0-9.\-eE+]+$/.test(t)) {
    const val = Number(t);
    if (!Number.isFinite(val)) return errorResult('Invalid number.');
    const sci = val.toExponential();
    const [mantissa, exp] = sci.split('e');
    const expNum = parseInt(exp, 10);
    return {
      success: true,
      answer: `${mantissa} × 10^${expNum} (Standard: ${val})`,
      steps: [
        { title: 'Input Number', expression: t, explanation: 'Scientific notation writes any number as a × 10ⁿ where 1 ≤ |a| < 10, isolating the significant digits and magnitude.' },
        { title: 'Scientific Notation', expression: `${mantissa} × 10^${expNum}`, explanation: `Move the decimal point ${Math.abs(expNum)} place(s) ${expNum >= 0 ? 'left' : 'right'} to get ${mantissa}, making the power of 10 equal to ${expNum}.` },
      ],
    };
  }

  const expr = t.replace(/\^/g, '**').replace(/×/g, '*');
  try {
    // eslint-disable-next-line no-new-func
    const val = Number(new Function(`return (${expr});`)());
    if (!Number.isFinite(val)) return errorResult('Invalid exponent expression.');
    const [mantissa, exp] = val.toExponential(4).split('e');
    return {
      success: true,
      answer: `${val} (${parseFloat(mantissa)} × 10^${parseInt(exp, 10)})`,
      steps: [
        { title: 'Exponent Expression', expression: t, explanation: 'Apply the laws of exponents (such as adding exponents when multiplying like bases) to simplify the power expression.' },
        { title: 'Standard & Scientific Form', expression: `${val} = ${parseFloat(mantissa)} × 10^${parseInt(exp, 10)}`, explanation: 'Compute the standard numerical value first, then rewrite it as a normalized coefficient between 1 and 10 times a power of 10.' },
      ],
    };
  } catch {
    return errorResult('Enter a valid number or exponent expression, e.g. 0.00045 or 2^5 * 2^3');
  }
}

// 17. Arithmetic Sequence
export function solveArithmeticSequence(input: string): SolverResult {
  const a1Match = input.match(/a1\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const dMatch = input.match(/d\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const nMatch = input.match(/n\s*=\s*(\d+)/i);

  let a1: number, d: number;
  const n = nMatch ? parseInt(nMatch[1], 10) : 10;

  if (a1Match && dMatch) {
    a1 = parseFloat(a1Match[1]);
    d = parseFloat(dMatch[1]);
  } else {
    const nums = (input.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 2) return errorResult('Enter like: a1=3, d=4, n=10  or  3, 7, 11, 15');
    a1 = nums[0];
    d = nums[1] - nums[0];
  }

  const an = a1 + (n - 1) * d;
  const sn = (n / 2) * (a1 + an);

  return {
    success: true,
    answer: `a_${n} = ${an}, S_${n} = ${sn} (d = ${d})`,
    steps: [
      { title: 'Parameters', expression: `a₁ = ${a1}, d = ${d}, n = ${n}`, explanation: 'Identify the first term a₁ and the constant common difference d = a₂ - a₁ added between consecutive terms.' },
      { title: 'nth Term Formula', expression: `a_${n} = ${a1} + (${n} - 1)(${d}) = ${an}`, explanation: 'Use aₙ = a₁ + (n - 1)d because reaching the nth term requires adding the common difference d a total of (n - 1) times.' },
      { title: 'Sum of First n Terms', expression: `S_${n} = (${n}/2)(${a1} + ${an}) = ${sn}`, explanation: 'Use Sₙ = (n/2)(a₁ + aₙ), which pairs the first and last terms to average them and multiplies by the n terms.' },
    ],
  };
}

// 18. Geometric Sequence
export function solveGeometricSequence(input: string): SolverResult {
  const a1Match = input.match(/a1\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const rMatch = input.match(/r\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const nMatch = input.match(/n\s*=\s*(\d+)/i);

  let a1: number, r: number;
  const n = nMatch ? parseInt(nMatch[1], 10) : 5;

  if (a1Match && rMatch) {
    a1 = parseFloat(a1Match[1]);
    r = parseFloat(rMatch[1]);
  } else {
    const nums = (input.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 2 || nums[0] === 0) return errorResult('Enter like: a1=2, r=3, n=5  or  2, 6, 18');
    a1 = nums[0];
    r = nums[1] / nums[0];
  }

  const an = a1 * Math.pow(r, n - 1);
  const sn = r === 1 ? a1 * n : (a1 * (1 - Math.pow(r, n))) / (1 - r);

  return {
    success: true,
    answer: `a_${n} = ${Number(an.toFixed(6))}, S_${n} = ${Number(sn.toFixed(6))} (r = ${r})`,
    steps: [
      { title: 'Parameters', expression: `a₁ = ${a1}, r = ${r}, n = ${n}`, explanation: 'Identify the first term a₁ and the constant common ratio r = a₂ / a₁ multiplied between consecutive terms.' },
      { title: 'nth Term Formula', expression: `a_${n} = ${a1} × (${r})^(${n}-1) = ${Number(an.toFixed(6))}`, explanation: 'Use aₙ = a₁·rⁿ⁻¹ because reaching the nth term multiplies the starting term a₁ by the common ratio r, (n - 1) times.' },
      {
        title: 'Sum of First n Terms',
        expression: `S_${n} = ${Number(sn.toFixed(6))}`,
        explanation: r === 1
          ? 'Since r = 1, every term equals a₁, so the sum of n identical terms is simply Sₙ = n·a₁.'
          : 'Use Sₙ = a₁(1 - rⁿ)/(1 - r), the closed-form geometric series formula derived from telescoping (1 - r)Sₙ.',
      },
    ],
  };
}

// 19. Base Converter
export function solveBaseConverter(input: string): SolverResult {
  const m = input.trim().match(/^([0-9A-Za-z]+)\s+(?:base\s+)?(\d+)\s+to\s+(?:base\s+)?(\d+)$/i);
  if (!m) return errorResult('Enter like: 45 base 10 to 2  or  101101 base 2 to 10  or  2F base 16 to 10');

  const numStr = m[1].toUpperCase();
  const fromBase = parseInt(m[2], 10);
  const toBase = parseInt(m[3], 10);
  if (fromBase < 2 || fromBase > 36 || toBase < 2 || toBase > 36) {
    return errorResult('Bases must be between 2 and 36.');
  }

  const dec = parseInt(numStr, fromBase);
  if (isNaN(dec)) return errorResult(`"${numStr}" is not valid in base ${fromBase}.`);
  const converted = dec.toString(toBase).toUpperCase();

  return {
    success: true,
    answer: `${numStr} (base ${fromBase}) = ${converted} (base ${toBase})`,
    steps: [
      { title: 'Convert to Base 10', expression: `${numStr}_${fromBase} = ${dec}_10`, explanation: 'Multiply each digit by its positional power of the source base and sum them to translate the number into decimal (base 10).' },
      { title: `Convert to Base ${toBase}`, expression: `${dec}_10 = ${converted}_${toBase}`, explanation: `Repeatedly divide the base-10 value by ${toBase} and record remainders from bottom to top to form the base-${toBase} digits.` },
    ],
  };
}

// 20. Linear Equation: ax + b = c
export function solveLinearEquationGec4(input: string): SolverResult {
  const m = input.replace(/\s+/g, '').match(/^(-?\d*(?:\.\d+)?)x([+\-]\d+(?:\.\d+)?)?=(-?\d+(?:\.\d+)?)$/i);
  if (!m) {
    const aM = input.match(/a\s*=\s*(-?\d+(?:\.\d+)?)/i);
    const bM = input.match(/b\s*=\s*(-?\d+(?:\.\d+)?)/i);
    const cM = input.match(/c\s*=\s*(-?\d+(?:\.\d+)?)/i);
    if (!aM || !bM || !cM) return errorResult('Enter like: 3x + 5 = 20  or  a=3, b=5, c=20');
    const a = parseFloat(aM[1]), b = parseFloat(bM[1]), c = parseFloat(cM[1]);
    if (a === 0) return errorResult('Coefficient a cannot be zero.');
    const x = (c - b) / a;
    return {
      success: true,
      answer: `x = ${Number(x.toFixed(6))}`,
      steps: [
        { title: 'Equation', expression: `${a}x + (${b}) = ${c}`, explanation: 'Identify the linear equation ax + b = c; our goal is to isolate the variable x using inverse operations on both sides.' },
        { title: 'Subtract b', expression: `${a}x = ${c - b}`, explanation: `Subtract ${b} from both sides (${c} - (${b}) = ${c - b}) to cancel the constant term and leave only ${a}x on the left.` },
        { title: 'Divide by a', expression: `x = ${c - b} / ${a} = ${Number(x.toFixed(6))}`, explanation: `Divide both sides by the coefficient ${a} to isolate x, giving the unique solution that satisfies the original equation.` },
      ],
    };
  }

  const aStr = m[1];
  const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : parseFloat(aStr);
  const b = m[2] ? parseFloat(m[2]) : 0;
  const c = parseFloat(m[3]);
  if (a === 0) return errorResult('Coefficient a cannot be zero.');
  const x = (c - b) / a;

  return {
    success: true,
    answer: `x = ${Number(x.toFixed(6))}`,
    steps: [
      { title: 'Original Equation', expression: `${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} = ${c}`, explanation: 'Identify the coefficients in ax + b = c so we can undo addition/subtraction first and multiplication/division second.' },
      { title: 'Isolate x Term', expression: `${a}x = ${c - b}`, explanation: 'Move the constant term to the right side by applying its opposite operation to both sides, keeping the equation balanced.' },
      { title: 'Solve for x', expression: `x = ${Number(x.toFixed(6))}`, explanation: `Divide both sides by ${a} (the coefficient of x) to isolate x and obtain the final solution.` },
    ],
  };
}

// 21. Quadratic Equation: ax^2 + bx + c = 0
export function solveQuadraticEquationGec4(input: string): SolverResult {
  const aM = input.match(/a\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const bM = input.match(/b\s*=\s*(-?\d+(?:\.\d+)?)/i);
  const cM = input.match(/c\s*=\s*(-?\d+(?:\.\d+)?)/i);
  let a: number, b: number, c: number;

  if (aM && bM && cM) {
    a = parseFloat(aM[1]); b = parseFloat(bM[1]); c = parseFloat(cM[1]);
  } else {
    const clean = input.replace(/\s+/g, '').replace(/=0$/i, '');
    const m = clean.match(/^(-?\d*(?:\.\d+)?)x\^?2([+\-]\d*(?:\.\d+)?)x([+\-]\d+(?:\.\d+)?)?$/i);
    if (!m) return errorResult('Enter like: x^2 - 5x + 6 = 0  or  a=1, b=-5, c=6');
    a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : parseFloat(m[1]);
    b = m[2] === '+' ? 1 : m[2] === '-' ? -1 : parseFloat(m[2]);
    c = m[3] ? parseFloat(m[3]) : 0;
  }

  if (a === 0) return errorResult('Coefficient a cannot be zero in a quadratic equation.');
  const disc = b * b - 4 * a * c;

  if (disc > 0) {
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    return {
      success: true,
      answer: `x₁ = ${Number(x1.toFixed(6))}, x₂ = ${Number(x2.toFixed(6))}`,
      steps: [
        { title: 'Coefficients', expression: `a = ${a}, b = ${b}, c = ${c}`, explanation: 'Read the coefficients a, b, and c from standard form ax² + bx + c = 0 so they can be substituted into the quadratic formula.' },
        { title: 'Discriminant', expression: `Δ = b² - 4ac = ${disc}`, explanation: 'Compute the discriminant Δ = b² - 4ac; since Δ > 0, taking ±√Δ produces two distinct real-number solutions.' },
        { title: 'Quadratic Formula', expression: `x = (-b ± √Δ) / 2a → x₁ = ${Number(x1.toFixed(6))}, x₂ = ${Number(x2.toFixed(6))}`, explanation: 'Substitute a, b, and √Δ into x = (-b ± √Δ)/(2a), evaluating both the + and - branches to find the two roots.' },
      ],
    };
  } else if (disc === 0) {
    const x = -b / (2 * a);
    return {
      success: true,
      answer: `x = ${Number(x.toFixed(6))} (double root)`,
      steps: [
        { title: 'Discriminant', expression: `Δ = 0`, explanation: 'Compute the discriminant Δ = b² - 4ac; when Δ = 0, the ±√Δ term vanishes, leaving one repeated real root.' },
        { title: 'Root', expression: `x = -b / 2a = ${Number(x.toFixed(6))}`, explanation: 'With √Δ = 0, the quadratic formula simplifies to x = -b / (2a), which is the x-coordinate where the parabola touches the x-axis.' },
      ],
    };
  } else {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-disc) / (2 * a);
    return {
      success: true,
      answer: `x = ${Number(real.toFixed(4))} ± ${Number(imag.toFixed(4))}i`,
      steps: [
        { title: 'Discriminant', expression: `Δ = ${disc} < 0`, explanation: 'Because Δ = b² - 4ac is negative, √Δ is imaginary, producing a pair of complex conjugate roots.' },
        { title: 'Complex Roots', expression: `x = ${Number(real.toFixed(4))} ± ${Number(imag.toFixed(4))}i`, explanation: 'Rewrite √Δ as i√|Δ| and divide both the real part (-b) and imaginary part (√|Δ|) by 2a to form a ± bi.' },
      ],
    };
  }
}

// 22. Ratios & Proportions: a/b = c/x
export function solveRatiosProportions(input: string): SolverResult {
  const m = input.replace(/\s+/g, '').match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)\s*=\s*(-?\d+(?:\.\d+)?)\/x$/i);
  let a: number, b: number, c: number;
  if (m) {
    a = parseFloat(m[1]); b = parseFloat(m[2]); c = parseFloat(m[3]);
  } else {
    const nums = (input.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 3) return errorResult('Enter proportion like: 3/4 = 12/x  or  a=3, b=4, c=12');
    [a, b, c] = nums;
  }
  if (a === 0 || b === 0) return errorResult('Denominator or divisor cannot be zero.');
  const x = (b * c) / a;

  return {
    success: true,
    answer: `x = ${Number(x.toFixed(6))}`,
    steps: [
      { title: 'Proportion Setup', expression: `${a}/${b} = ${c}/x`, explanation: 'Two equal ratios form a proportion; cross-multiplying (a·x = b·c) eliminates fractions by multiplying both sides by bx.' },
      { title: 'Cross-Multiply & Solve', expression: `${a}x = ${b * c} → x = ${b * c}/${a} = ${Number(x.toFixed(6))}`, explanation: `Divide both sides of ${a}x = ${b * c} by ${a} to isolate x and find the missing proportional value.` },
    ],
  };
}

// 23. System of Two Linear Equations
export function solveSystemTwoLinear(input: string): SolverResult {
  const parts = input.split(/;|,/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) return errorResult('Enter two equations separated by ; e.g.: 2x + y = 5; x - y = 1');

  const parseEq = (eq: string) => {
    const clean = eq.replace(/\s+/g, '');
    const m = clean.match(/^(-?\d*(?:\.\d+)?)x([+\-]\d*(?:\.\d+)?)y=(-?\d+(?:\.\d+)?)$/i);
    if (!m) return null;
    const a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : parseFloat(m[1]);
    const b = m[2] === '+' ? 1 : m[2] === '-' ? -1 : parseFloat(m[2]);
    const c = parseFloat(m[3]);
    return { a, b, c };
  };

  const e1 = parseEq(parts[0]);
  const e2 = parseEq(parts[1]);
  if (!e1 || !e2) return errorResult('Format each equation as ax + by = c, e.g.: 2x + y = 5; x - y = 1');

  const det = e1.a * e2.b - e2.a * e1.b;
  if (det === 0) {
    return {
      success: true,
      answer: 'No unique solution (parallel or coincident lines)',
      steps: [
        { title: 'Determinant Check', expression: `D = (${e1.a})(${e2.b}) - (${e2.a})(${e1.b}) = 0`, explanation: 'The determinant D = a₁b₂ - a₂b₁ is 0, meaning the two lines have equal slopes (parallel or coincident) and no unique intersection.' },
      ],
    };
  }

  const x = (e1.c * e2.b - e2.c * e1.b) / det;
  const y = (e1.a * e2.c - e2.a * e1.c) / det;

  return {
    success: true,
    answer: `x = ${Number(x.toFixed(6))}, y = ${Number(y.toFixed(6))}`,
    steps: [
      { title: 'System Determinant', expression: `D = ${det}`, explanation: 'Compute the coefficient determinant D = a₁b₂ - a₂b₁; since D ≠ 0, Cramer’s Rule guarantees a single unique intersection point.' },
      { title: 'Solve for x and y', expression: `x = ${Number(x.toFixed(6))}, y = ${Number(y.toFixed(6))}`, explanation: 'Apply Cramer’s Rule: x = (c₁b₂ - c₂b₁)/D and y = (a₁c₂ - a₂c₁)/D to solve for both variables simultaneously.' },
    ],
  };
}
