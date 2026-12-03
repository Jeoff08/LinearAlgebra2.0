// filename: rational-numbers.ts

const topic = {
  id: "rational-numbers",
  title: "Rational Numbers",
  summary: "Define rational numbers as ratios of integers, convert between fractions and decimals, and perform arithmetic operations with fractions.",
  details: `
When we divide one integer by another, the result is not always an integer. Rational numbers fill in the gaps between integers on the number line and allow us to represent parts of a whole, ratios, and exact measurements.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND FORMS OF RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A rational number is any number that can be written as a fraction p/q, where p and q are integers and q ≠ 0.
  Q = { p/q | p, q ∈ Z, q ≠ 0 }

Note: Every integer n is rational because n = n/1.

Decimal Representations of Rational Numbers:
Every rational number has a decimal form that either:
1. Terminates (ends): e.g., 3/4 = 0.75,  7/8 = 0.875
2. Repeats in a fixed pattern: e.g., 1/3 = 0.333... = 0.3̄,  5/11 = 0.4545... = 0.4̄5̄

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN FRACTIONS AND DECIMALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Fraction → Decimal: Divide the numerator by the denominator.
  Example: 3/8 = 3 ÷ 8 = 0.375.

Terminating Decimal → Fraction: Use place value and simplify.
  Example: 0.35 = 35/100 = 7/20.

Repeating Decimal → Fraction (Algebraic Method):
Worked Example 1: Convert x = 0.272727... to a simplified fraction.
  Step 1: Let x = 0.272727...
  Step 2: Multiply by 100 (since 2 digits repeat): 100x = 27.272727...
  Step 3: Subtract the original equation:
    100x - x = 27.272727... - 0.272727...
         99x = 27
  Step 4: Solve for x: x = 27/99 = 3/11.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SIMPLIFYING AND COMPARING FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Fundamental Principle of Fractions: (a × c) / (b × c) = a / b (for b ≠ 0, c ≠ 0).
• A fraction a/b is in lowest terms (simplest form) when GCF(a, b) = 1.
• Cross-Multiplication for Equality/Inequality (with positive denominators b, d > 0):
  a/b = c/d  if and only if  a × d = b × c.
  a/b < c/d  if and only if  a × d < b × c.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. OPERATIONS WITH RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Addition and Subtraction:
   • Same Denominator: a/c ± b/c = (a ± b)/c
   • Different Denominators: Find the Least Common Denominator (LCD = LCM of denominators), rewrite as equivalent fractions, then add or subtract numerators.
     a/b ± c/d = (ad ± bc) / bd

2. Multiplication:
   Multiply numerators together and denominators together (cross-cancel common factors first when possible):
     (a/b) × (c/d) = (ac) / (bd)

3. Division:
   Multiply by the reciprocal of the divisor ("Keep, Change, Flip"):
     (a/b) ÷ (c/d) = (a/b) × (d/c) = (ad) / (bc),  where c ≠ 0.

Worked Example 2: Evaluate (2/3 + 1/4) ÷ (5/6).
  Step 1: Add inside parentheses (LCD of 3 and 4 is 12):
    2/3 + 1/4 = 8/12 + 3/12 = 11/12.
  Step 2: Divide by 5/6 (multiply by reciprocal 6/5):
    (11/12) × (6/5) = 66/60 = 11/10 (or 1 1/10).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DENSITY PROPERTY OF RATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Between any two distinct rational numbers, there is always another rational number (for instance, their average (a + b)/2). Therefore, there are infinitely many rational numbers between any two rational numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Rational numbers are ratios p/q of integers with q ≠ 0.
• Their decimals always terminate or repeat.
• Addition/subtraction requires a common denominator; multiplication goes straight across; division multiplies by the reciprocal.
`,
  examples: [
    "Simplify 24/36: divide numerator and denominator by GCF(24, 36) = 12 to get 2/3.",
    "Add 5/6 + 3/8: LCD is 24, so 20/24 + 9/24 = 29/24.",
    "Multiply (4/9) × (3/10) = 12/90 = 2/15.",
    "Divide (7/8) ÷ (14/15) = (7/8) × (15/14) = 15/16.",
    "Convert 0.6̄ to a fraction: x = 0.666..., 10x - x = 6, so 9x = 6 → x = 2/3.",
    "Find a rational number between 1/3 and 1/2: Average = (1/3 + 1/2)/2 = (5/6)/2 = 5/12.",
  ],
};

export default topic;
