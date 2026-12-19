// FinanceAndProbStatsSolvers.ts — GEC 4 Chapters 6, 7 & 8 (Calculators 24-35)
import { type SolverResult, errorResult } from '../../Calculus_One_Calculator/SolverTypes';

function factorial(n: number): number {
  if (n < 0) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function comb(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z >= 0 ? 1 - p : p;
}

function getNumParam(input: string, key: string): number | undefined {
  const re = new RegExp(`${key}\\s*=\\s*(-?\\d+(?:\\.\\d+)?)%?`, 'i');
  const m = input.match(re);
  return m ? parseFloat(m[1]) : undefined;
}

// 24. Percent
export function solvePercent(input: string): SolverResult {
  const ofM = input.match(/(-?\d+(?:\.\d+)?)\s*%\s*of\s*(-?\d+(?:\.\d+)?)/i);
  if (ofM) {
    const pct = parseFloat(ofM[1]);
    const base = parseFloat(ofM[2]);
    const val = (pct / 100) * base;
    return {
      success: true,
      answer: `${pct}% of ${base} = ${Number(val.toFixed(6))}`,
      steps: [
        { title: 'Convert Percent to Decimal', expression: `${pct}% = ${pct / 100}`, explanation: 'Convert the percentage into a decimal by dividing by 100, since "percent" means parts per hundred.' },
        { title: 'Multiply by Base', expression: `${pct / 100} × ${base} = ${Number(val.toFixed(6))}`, explanation: 'Multiply the decimal rate by the base number using Part = Rate × Base to find the fractional portion.' },
      ],
    };
  }
  const chM = input.match(/change\s+(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);
  if (chM) {
    const oldV = parseFloat(chM[1]), newV = parseFloat(chM[2]);
    if (oldV === 0) return errorResult('Original value cannot be zero.');
    const pctChange = ((newV - oldV) / oldV) * 100;
    return {
      success: true,
      answer: `${pctChange >= 0 ? '+' : ''}${pctChange.toFixed(2)}%`,
      steps: [
        { title: 'Difference', expression: `${newV} - ${oldV} = ${newV - oldV}`, explanation: 'Subtract the original value from the new value to measure the absolute amount of increase or decrease.' },
        { title: 'Percent Change', expression: `(${newV - oldV} / ${oldV}) × 100 = ${pctChange.toFixed(2)}%`, explanation: 'Divide the difference by the original value and multiply by 100 to express the change relative to the start.' },
      ],
    };
  }
  return errorResult('Enter like: 25% of 160  or  change 80 to 100');
}

// 25. Discount, Markup & Sales Tax
export function solveDiscountMarkupTax(input: string): SolverResult {
  const price = getNumParam(input, 'price') ?? getNumParam(input, 'cost') ?? 1000;
  const discount = getNumParam(input, 'discount') ?? 0;
  const markup = getNumParam(input, 'markup') ?? 0;
  const tax = getNumParam(input, 'tax') ?? 0;

  if (!/price|cost|discount|markup|tax/i.test(input)) {
    return errorResult('Enter like: price=1200, discount=20%, tax=12%  or  cost=500, markup=30%');
  }

  const afterMarkup = price * (1 + markup / 100);
  const discountAmt = afterMarkup * (discount / 100);
  const salePrice = afterMarkup - discountAmt;
  const taxAmt = salePrice * (tax / 100);
  const finalTotal = salePrice + taxAmt;

  return {
    success: true,
    answer: `Final Total = ${finalTotal.toFixed(2)} (Sale Price: ${salePrice.toFixed(2)}, Tax: ${taxAmt.toFixed(2)})`,
    steps: [
      { title: 'Base / Markup', expression: `Price = ${price.toFixed(2)}${markup ? ` → After ${markup}% Markup = ${afterMarkup.toFixed(2)}` : ''}`, explanation: 'Multiply the base price by (1 + markup%) to raise the cost by the given markup percentage before any discounts.' },
      { title: 'Discount', expression: `Discount (${discount}%) = -${discountAmt.toFixed(2)} → Sale Price = ${salePrice.toFixed(2)}`, explanation: 'Compute the discount amount from the marked-up price and subtract it to determine the reduced sale price.' },
      { title: 'Sales Tax & Final Total', expression: `Tax (${tax}%) = +${taxAmt.toFixed(2)} → Total = ${finalTotal.toFixed(2)}`, explanation: 'Multiply the sale price by the tax rate and add it to find the final amount owed at checkout.' },
    ],
  };
}

// 26. Simple Interest
export function solveSimpleInterest(input: string): SolverResult {
  const P = getNumParam(input, 'P');
  const rPct = getNumParam(input, 'r');
  const t = getNumParam(input, 't');
  if (P === undefined || rPct === undefined || t === undefined) {
    return errorResult('Enter like: P=10000, r=5%, t=3');
  }
  const r = rPct > 1 ? rPct / 100 : rPct;
  const I = P * r * t;
  const A = P + I;

  return {
    success: true,
    answer: `Interest I = ${I.toFixed(2)}, Total Amount A = ${A.toFixed(2)}`,
    steps: [
      { title: 'Simple Interest Formula', expression: `I = P × r × t = ${P} × ${r} × ${t} = ${I.toFixed(2)}`, explanation: 'Convert the annual rate to a decimal and multiply by principal and time (I = Prt) to find simple interest.' },
      { title: 'Total Future Amount', expression: `A = P + I = ${P} + ${I.toFixed(2)} = ${A.toFixed(2)}`, explanation: 'Add the earned interest I to the initial principal P (A = P + I) to get the total accumulated amount.' },
    ],
  };
}

// 27. Compound Interest
export function solveCompoundInterest(input: string): SolverResult {
  const P = getNumParam(input, 'P');
  const rPct = getNumParam(input, 'r');
  const n = getNumParam(input, 'n') ?? 1;
  const t = getNumParam(input, 't');
  if (P === undefined || rPct === undefined || t === undefined) {
    return errorResult('Enter like: P=10000, r=6%, n=4, t=5');
  }
  const r = rPct > 1 ? rPct / 100 : rPct;
  const A = P * Math.pow(1 + r / n, n * t);
  const I = A - P;

  return {
    success: true,
    answer: `Future Amount A = ${A.toFixed(2)}, Interest Earned = ${I.toFixed(2)}`,
    steps: [
      { title: 'Compound Formula', expression: `A = P(1 + r/n)^(nt) = ${P}(1 + ${r}/${n})^(${n}×${t})`, explanation: `Divide the annual rate by ${n} compounding periods per year and raise to ${n} × ${t} total periods to model exponential growth.` },
      { title: 'Result', expression: `A = ${A.toFixed(2)}, Interest = ${I.toFixed(2)}`, explanation: 'Evaluate the compound formula for the future amount A, then subtract principal P to isolate the interest earned.' },
    ],
  };
}

// 28. Loan Payment
export function solveLoanPayment(input: string): SolverResult {
  const P = getNumParam(input, 'P');
  const rPct = getNumParam(input, 'r');
  const n = getNumParam(input, 'n') ?? 12;
  const t = getNumParam(input, 't');
  if (P === undefined || rPct === undefined || t === undefined) {
    return errorResult('Enter like: P=100000, r=6%, n=12, t=5');
  }
  const r = rPct > 1 ? rPct / 100 : rPct;
  const ratePerPeriod = r / n;
  const totalPayments = n * t;
  const pmt =
    ratePerPeriod === 0
      ? P / totalPayments
      : (P * ratePerPeriod) / (1 - Math.pow(1 + ratePerPeriod, -totalPayments));
  const totalPaid = pmt * totalPayments;
  const totalInterest = totalPaid - P;

  return {
    success: true,
    answer: `Payment = ${pmt.toFixed(2)} / period | Total Paid = ${totalPaid.toFixed(2)}, Interest = ${totalInterest.toFixed(2)}`,
    steps: [
      { title: 'Amortization Formula', expression: `PMT = P(r/n) / [1 - (1 + r/n)^(-nt)]`, explanation: `Divide the annual rate by ${n} to get ${(ratePerPeriod * 100).toFixed(4)}% per period over ${totalPayments} total payments in the amortization formula.` },
      { title: 'Periodic Payment & Totals', expression: `PMT = ${pmt.toFixed(2)}, Total Paid = ${totalPaid.toFixed(2)}, Total Interest = ${totalInterest.toFixed(2)}`, explanation: 'Compute the fixed periodic payment, multiply by all periods for total paid, and subtract P to find total interest.' },
    ],
  };
}

// 29. Counting: Factorial, Permutations, Combinations
export function solveCounting(input: string): SolverResult {
  const factM = input.trim().match(/^(\d+)\s*!$/);
  if (factM) {
    const n = parseInt(factM[1], 10);
    if (n > 170) return errorResult('n must be ≤ 170.');
    return {
      success: true,
      answer: `${n}! = ${factorial(n)}`,
      steps: [{ title: 'Factorial', expression: `${n}! = ${factorial(n)}`, explanation: 'Multiply every positive integer from 1 up to n together to count all possible linear orderings of n items.' }],
    };
  }
  const n = getNumParam(input, 'n') ?? parseInt((input.match(/\d+/g) || [])[0] || '', 10);
  const r = getNumParam(input, 'r') ?? parseInt((input.match(/\d+/g) || [])[1] || '', 10);
  if (isNaN(n) || isNaN(r) || r > n || n < 0 || r < 0) {
    return errorResult('Enter like: n=8, r=3  or  P(8,3)  or  C(8,3)  or  6!');
  }
  const p = factorial(n) / factorial(n - r);
  const c = comb(n, r);

  return {
    success: true,
    answer: `P(${n}, ${r}) = ${p}, C(${n}, ${r}) = ${c}`,
    steps: [
      { title: 'Permutations (Order Matters)', expression: `P(${n}, ${r}) = ${n}! / (${n}-${r})! = ${p}`, explanation: 'Use P(n,r) = n!/(n−r)! to count ordered arrangements of r items from n, where different orders count separately.' },
      { title: 'Combinations (Order Does Not Matter)', expression: `C(${n}, ${r}) = ${n}! / (${r}!(${n}-${r})!) = ${c}`, explanation: 'Divide P(n,r) by r! using C(n,r) = n!/(r!(n−r)!) to remove duplicate orderings when order does not matter.' },
    ],
  };
}

// 30. Basic Probability & Odds
export function solveProbabilityOdds(input: string): SolverResult {
  const fav = getNumParam(input, 'fav') ?? getNumParam(input, 'favorable');
  const tot = getNumParam(input, 'total');
  let p: number;
  if (fav !== undefined && tot !== undefined && tot > 0) {
    p = fav / tot;
  } else {
    const pM = input.match(/p\s*=\s*(0?\.\d+|1(?:\.0+)?)/i);
    if (!pM) return errorResult('Enter like: favorable=3, total=10  or  p=0.25');
    p = parseFloat(pM[1]);
  }
  if (p < 0 || p > 1) return errorResult('Probability must be between 0 and 1.');
  const q = 1 - p;

  return {
    success: true,
    answer: `P(E) = ${p.toFixed(4)}, P(E') = ${q.toFixed(4)}, Odds in favor = ${p.toFixed(4)} : ${q.toFixed(4)}`,
    steps: [
      { title: 'Probability & Complement', expression: `P(E) = ${p.toFixed(4)} (${(p * 100).toFixed(2)}%), P(E') = 1 - P(E) = ${q.toFixed(4)}`, explanation: "Divide favorable outcomes by total outcomes for P(E), then subtract from 1 since an event and its complement total 1." },
      { title: 'Odds in Favor & Against', expression: `In favor: ${p.toFixed(4)} : ${q.toFixed(4)} | Against: ${q.toFixed(4)} : ${p.toFixed(4)}`, explanation: "Compare P(E) to P(E') for odds in favor, and reverse the ratio to express odds against the event occurring." },
    ],
  };
}

// 31. Binomial Distribution
export function solveBinomial(input: string): SolverResult {
  const n = getNumParam(input, 'n');
  const k = getNumParam(input, 'k') ?? getNumParam(input, 'x');
  const p = getNumParam(input, 'p');
  if (n === undefined || k === undefined || p === undefined || p < 0 || p > 1 || k > n) {
    return errorResult('Enter like: n=10, k=3, p=0.4');
  }
  const q = 1 - p;
  const prob = comb(n, k) * Math.pow(p, k) * Math.pow(q, n - k);
  const mean = n * p;
  const sd = Math.sqrt(n * p * q);

  return {
    success: true,
    answer: `P(X = ${k}) = ${prob.toFixed(6)} | μ = ${mean.toFixed(2)}, σ = ${sd.toFixed(4)}`,
    steps: [
      { title: 'Binomial Formula', expression: `P(X=${k}) = C(${n},${k})(${p})^${k}(${q.toFixed(4)})^${n - k} = ${prob.toFixed(6)}`, explanation: 'Multiply C(n,k) ways to arrange k successes by p^k and (1−p)^(n−k) to find the exact probability of k successes.' },
      { title: 'Mean & Standard Deviation', expression: `μ = np = ${mean.toFixed(4)}, σ = √(npq) = ${sd.toFixed(4)}`, explanation: 'Use μ = np for the expected number of successes and σ = √(npq) to measure typical variation around the mean.' },
    ],
  };
}

// 32. Expected Value
export function solveExpectedValue(input: string): SolverResult {
  const pairs = Array.from(input.matchAll(/(-?\d+(?:\.\d+)?)\s*:\s*(\d*\.?\d+)/g));
  if (pairs.length === 0) return errorResult('Enter value:probability pairs, e.g.: 100:0.2, -20:0.8');

  let ev = 0;
  let sumP = 0;
  const terms: string[] = [];
  pairs.forEach((m) => {
    const x = parseFloat(m[1]);
    const p = parseFloat(m[2]);
    ev += x * p;
    sumP += p;
    terms.push(`(${x})(${p})`);
  });

  return {
    success: true,
    answer: `E(X) = ${Number(ev.toFixed(4))}${Math.abs(sumP - 1) > 0.01 ? ` (Note: ΣP = ${sumP.toFixed(2)})` : ''}`,
    steps: [
      { title: 'Expected Value Formula', expression: `E(X) = Σ x·P(x) = ${terms.join(' + ')}`, explanation: 'Weight each numerical outcome x by its probability P(x) and sum all products to form the expected value.' },
      { title: 'Result', expression: `E(X) = ${Number(ev.toFixed(4))}`, explanation: 'Sum the weighted terms to obtain E(X), representing the theoretical average outcome over many repeated trials.' },
    ],
  };
}

// 33. Mean, Median, Mode & Standard Deviation
export function solveStatsSummary(input: string): SolverResult {
  const nums = (input.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (nums.length < 2) return errorResult('Enter a list of numbers, e.g.: 12, 15, 18, 15, 20, 25');

  const n = nums.length;
  const sorted = [...nums].sort((a, b) => a - b);
  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

  const freq: Record<number, number> = {};
  let maxFreq = 0;
  nums.forEach((x) => {
    freq[x] = (freq[x] || 0) + 1;
    if (freq[x] > maxFreq) maxFreq = freq[x];
  });
  const modes = maxFreq > 1 ? Object.keys(freq).filter((k) => freq[Number(k)] === maxFreq) : ['None'];
  const sqDiffSum = nums.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0);
  const sampleSd = Math.sqrt(sqDiffSum / (n - 1));
  const popSd = Math.sqrt(sqDiffSum / n);

  return {
    success: true,
    answer: `Mean = ${mean.toFixed(4)}, Median = ${median}, Mode = ${modes.join(', ')}, Sample SD = ${sampleSd.toFixed(4)}`,
    steps: [
      { title: 'Sorted Data & Mean', expression: `[${sorted.join(', ')}] | Mean = ${sum}/${n} = ${mean.toFixed(4)}`, explanation: 'Sort the dataset in ascending order, then divide the total sum of all values by the count n to find the mean.' },
      { title: 'Median, Mode & Range', expression: `Median = ${median}, Mode = ${modes.join(', ')}, Range = ${sorted[n - 1] - sorted[0]}`, explanation: 'Locate the middle value for median, identify the most frequent value(s) for mode, and subtract min from max for range.' },
      { title: 'Standard Deviation', expression: `Sample s = ${sampleSd.toFixed(4)} | Population σ = ${popSd.toFixed(4)}`, explanation: 'Take the square root of averaged squared deviations from the mean (dividing by n−1 for sample, n for population).' },
    ],
  };
}

// 34. Normal Distribution (z-score)
export function solveNormalZScore(input: string): SolverResult {
  const x = getNumParam(input, 'x');
  const mean = getNumParam(input, 'mean') ?? getNumParam(input, 'mu');
  const sd = getNumParam(input, 'sd') ?? getNumParam(input, 'sigma');
  if (x === undefined || mean === undefined || sd === undefined || sd <= 0) {
    return errorResult('Enter like: x=85, mean=75, sd=5');
  }
  const z = (x - mean) / sd;
  const pLess = normCdf(z);

  return {
    success: true,
    answer: `z = ${z.toFixed(4)}, P(Z ≤ z) = ${(pLess * 100).toFixed(2)}% (${pLess.toFixed(4)})`,
    steps: [
      { title: 'z-Score Formula', expression: `z = (x - μ) / σ = (${x} - ${mean}) / ${sd} = ${z.toFixed(4)}`, explanation: 'Subtract the mean μ from x and divide by σ to standardize the value into z, measuring distance in standard deviations.' },
      { title: 'Cumulative Probability', expression: `P(X ≤ ${x}) = ${pLess.toFixed(4)} (${(pLess * 100).toFixed(2)}%) | P(X > ${x}) = ${(1 - pLess).toFixed(4)}`, explanation: 'Use the standard normal CDF to find the area to the left of z for P(X ≤ x), and subtract from 1 for the upper tail.' },
    ],
  };
}

// 35. Correlation & Regression Line
export function solveCorrelationRegression(input: string): SolverResult {
  const pairs = Array.from(input.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/g)).map((m) => ({
    x: parseFloat(m[1]),
    y: parseFloat(m[2]),
  }));
  if (pairs.length < 2) return errorResult('Enter (x,y) points like: (1,2), (2,4), (3,5), (4,8)');

  const n = pairs.length;
  const sumX = pairs.reduce((s, p) => s + p.x, 0);
  const sumY = pairs.reduce((s, p) => s + p.y, 0);
  const sumXY = pairs.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = pairs.reduce((s, p) => s + p.x * p.x, 0);
  const sumY2 = pairs.reduce((s, p) => s + p.y * p.y, 0);

  const num = n * sumXY - sumX * sumY;
  const denX = n * sumX2 - sumX * sumX;
  const denY = n * sumY2 - sumY * sumY;
  if (denX === 0 || denY === 0) return errorResult('Cannot compute regression: variance of x or y is zero.');

  const r = num / Math.sqrt(denX * denY);
  const m = num / denX;
  const b = (sumY - m * sumX) / n;

  return {
    success: true,
    answer: `ŷ = ${m.toFixed(4)}x ${b >= 0 ? `+ ${b.toFixed(4)}` : `- ${Math.abs(b).toFixed(4)}`} | r = ${r.toFixed(4)} (r² = ${(r * r).toFixed(4)})`,
    steps: [
      { title: 'Pearson Correlation Coefficient (r)', expression: `r = ${r.toFixed(4)}, r² = ${(r * r).toFixed(4)}`, explanation: Math.abs(r) > 0.7 ? 'Compute Pearson r near ±1, indicating a strong linear relationship; r² shows the proportion of variance explained.' : 'Compute Pearson r to measure linear strength and direction; r² shows the proportion of y-variance explained by x.' },
      { title: 'Least-Squares Regression Line', expression: `ŷ = ${m.toFixed(4)}x ${b >= 0 ? `+ ${b.toFixed(4)}` : `- ${Math.abs(b).toFixed(4)}`}`, explanation: `Fit the least-squares line ŷ = mx + b using slope m = ${m.toFixed(4)} and intercept b = ${b.toFixed(4)} to minimize squared errors.` },
    ],
  };
}
