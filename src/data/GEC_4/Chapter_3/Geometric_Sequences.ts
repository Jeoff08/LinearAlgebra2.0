// filename: geometric-sequences.ts

const topic = {
  id: "geometric-sequences",
  title: "Geometric Sequences",
  summary: "Identify geometric sequences by their common ratio, find the nth term, and compute finite and infinite geometric series sums.",
  details: `
While arithmetic sequences grow by adding a constant, geometric sequences grow (or decay) by multiplying by a constant factor. They model compound interest, population growth, radioactive decay, and fractal patterns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND COMMON RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A sequence a₁, a₂, a₃, ..., aₙ, ... is a geometric sequence if there is a non-zero constant r, called the common ratio, such that for every n ≥ 1:
  aₙ₊₁ / aₙ = r   (or equivalently, aₙ₊₁ = aₙ · r)

Examples:
• 2, 6, 18, 54, ...  → r = 6/2 = 3 (exponential growth)
• 80, 40, 20, 10, ... → r = 40/80 = 1/2 (exponential decay)
• 3, -6, 12, -24, ... → r = -6/3 = -2 (alternating signs)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE NTH TERM FORMULA (GENERAL TERM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Given the first term a₁ and common ratio r, the nth term aₙ is:
  aₙ = a₁ · rⁿ⁻¹

Worked Example 1: Find the 7th term of the geometric sequence 3, 6, 12, 24, ...
Step 1: a₁ = 3, r = 6/3 = 2, n = 7.
Step 2: a₇ = 3 · 2⁷⁻¹ = 3 · 2⁶ = 3 · 64 = 192.

Worked Example 2: A car valued at $20,000 depreciates by 20% each year (retaining 80% of its value). What is its value at the start of year 4 (after 3 years)?
  a₁ = 20,000, r = 0.80, n = 4.
  a₄ = 20,000 · (0.80)³ = 20,000 · 0.512 = $10,240.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The sum Sₙ of the first n terms of a geometric sequence (with r ≠ 1) is:
  Sₙ = a₁ (1 - rⁿ) / (1 - r)   or equivalently   Sₙ = a₁ (rⁿ - 1) / (r - 1)

(If r = 1, all terms equal a₁, so Sₙ = n · a₁.)

Worked Example 3: Find the sum of the first 6 terms of 2, 6, 18, 54, ...
  a₁ = 2, r = 3, n = 6.
  S₆ = 2(3⁶ - 1) / (3 - 1) = 2(729 - 1) / 2 = 728.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INFINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If |r| < 1 (i.e., -1 < r < 1), the terms approach 0 and the infinite sum converges to:
  S_∞ = a₁ / (1 - r)

If |r| ≥ 1, the infinite geometric series diverges (has no finite sum).

Worked Example 4: Find the sum of the infinite series 12 + 4 + 4/3 + 4/9 + ...
  a₁ = 12, r = 4/12 = 1/3. Since |1/3| < 1, the sum exists:
  S_∞ = 12 / (1 - 1/3) = 12 / (2/3) = 18.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. GEOMETRIC MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a, g, b are positive consecutive terms of a geometric sequence, then g is the geometric mean of a and b:
  g = √(ab).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A geometric sequence has a constant common ratio r = aₙ₊₁ / aₙ.
• General term: aₙ = a₁ · rⁿ⁻¹.
• Finite sum (r ≠ 1): Sₙ = a₁(1 - rⁿ)/(1 - r).
• Infinite sum (|r| < 1): S_∞ = a₁/(1 - r).
`,
  examples: [
    "Find r in 5, 15, 45, 135, ...: r = 15/5 = 3.",
    "Find the 5th term of 64, 32, 16, ...: a₅ = 64 · (1/2)⁴ = 64/16 = 4.",
    "Alternating sequence: a₁ = 2, r = -3 gives 2, -6, 18, -54, 162, ...",
    "Finite sum of 1 + 2 + 4 + 8 + 16 (n=5, r=2): S₅ = 1(2⁵ - 1)/(2 - 1) = 31.",
    "Infinite sum of 9 + 3 + 1 + 1/3 + ...: S_∞ = 9 / (1 - 1/3) = 27/2 = 13.5.",
    "Geometric mean of 4 and 25: √(4 × 25) = √100 = 10.",
  ],
};

export default topic;
