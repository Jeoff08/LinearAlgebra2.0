// filename: arithmetic-sequences.ts

const topic = {
  id: "arithmetic-sequences",
  title: "Arithmetic Sequences",
  summary: "Identify arithmetic sequences by their common difference, find the nth term, and compute the sum of a finite arithmetic series.",
  details: `
An arithmetic sequence is a list of numbers in which each term after the first is obtained by adding a constant amount. Such patterns appear in linear growth, installment payments, and uniform spacing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND COMMON DIFFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A sequence a₁, a₂, a₃, ..., aₙ, ... is an arithmetic sequence if there is a constant d, called the common difference, such that for every n ≥ 1:
  aₙ₊₁ - aₙ = d   (or equivalently, aₙ₊₁ = aₙ + d)

• If d > 0, the sequence is increasing (e.g., 3, 7, 11, 15, ...; d = 4).
• If d < 0, the sequence is decreasing (e.g., 20, 15, 10, 5, ...; d = -5).
• If d = 0, the sequence is constant (e.g., 6, 6, 6, 6, ...; d = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE NTH TERM FORMULA (GENERAL TERM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Given the first term a₁ and common difference d, the nth term aₙ is:
  aₙ = a₁ + (n - 1)d

Why (n - 1)? To reach the nth term from the 1st term, you add d exactly (n - 1) times.

Worked Example 1: Find the 25th term of the arithmetic sequence 5, 9, 13, 17, ...
Step 1: Identify a₁ = 5 and d = 9 - 5 = 4.
Step 2: Substitute n = 25 into the formula:
  a₂₅ = 5 + (25 - 1)(4) = 5 + 24(4) = 5 + 96 = 101.

Worked Example 2: Which term of the sequence 40, 37, 34, ... is -2?
Step 1: a₁ = 40, d = 37 - 40 = -3, and aₙ = -2.
Step 2: Solve -2 = 40 + (n - 1)(-3):
  -42 = -3(n - 1)
   14 = n - 1
    n = 15. So -2 is the 15th term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ARITHMETIC SERIES (SUM OF THE FIRST N TERMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The sum Sₙ of the first n terms of an arithmetic sequence is called an arithmetic series:
  Sₙ = (n / 2)(a₁ + aₙ)

Alternatively, substituting aₙ = a₁ + (n - 1)d gives:
  Sₙ = (n / 2)[2a₁ + (n - 1)d]

Worked Example 3: Find the sum of the first 20 terms of 3, 7, 11, 15, ...
Step 1: a₁ = 3, d = 4, n = 20.
Step 2: Find a₂₀ = 3 + (20 - 1)(4) = 3 + 76 = 79.
Step 3: Compute S₂₀ = (20 / 2)(3 + 79) = 10(82) = 820.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ARITHMETIC MEAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
If a, m, b form three consecutive terms of an arithmetic sequence, then m is the arithmetic mean (average) of a and b:
  m = (a + b) / 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• An arithmetic sequence has a constant common difference d = aₙ₊₁ - aₙ.
• General term: aₙ = a₁ + (n - 1)d.
• Sum of first n terms: Sₙ = (n/2)(a₁ + aₙ) = (n/2)[2a₁ + (n - 1)d].
`,
  examples: [
    "Identify d in 12, 7, 2, -3, ...: d = 7 - 12 = -5.",
    "Find the 10th term of 4, 10, 16, ...: a₁₀ = 4 + (9)(6) = 58.",
    "Sum of integers 1 to 100: S₁₀₀ = (100/2)(1 + 100) = 50 × 101 = 5,050.",
    "Find the arithmetic mean between 14 and 38: (14 + 38)/2 = 26.",
    "Theater seating: 15 seats in row 1, +3 seats each row. Row 12 has 15 + 11(3) = 48 seats.",
    "Find a₁ if a₅ = 22 and d = 3: 22 = a₁ + 4(3) → a₁ = 10.",
  ],
};

export default topic;
