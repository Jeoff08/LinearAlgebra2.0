// filename: exponents.ts

const topic = {
  id: "exponents",
  title: "Exponents",
  summary: "Understand exponential notation, zero and negative exponents, and apply the laws of exponents to simplify algebraic and numerical expressions.",
  details: `
Exponents provide a compact way to write repeated multiplication. Mastering the laws of exponents is essential for algebra, scientific notation, and exponential growth models.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF EXPONENTIAL NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For any real number b (the base) and positive integer n (the exponent or power):
  bⁿ = b × b × b × ... × b   (n factors of b)

Examples:
• 2⁵ = 2 × 2 × 2 × 2 × 2 = 32
• (-3)⁴ = (-3)(-3)(-3)(-3) = 81
• -3⁴ = -(3 × 3 × 3 × 3) = -81

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ZERO AND NEGATIVE EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Zero Exponent Rule (for b ≠ 0):
   b⁰ = 1
   (Note: 0⁰ is indeterminate.)
   Examples: 5⁰ = 1, (-12)⁰ = 1, (3x)⁰ = 1 (for x ≠ 0).

2. Negative Exponent Rule (for b ≠ 0):
   b⁻ⁿ = 1 / bⁿ   and   1 / b⁻ⁿ = bⁿ
   A negative exponent indicates the reciprocal—it does NOT make the number negative!
   Examples:
   • 2⁻³ = 1 / 2³ = 1/8
   • (2/3)⁻² = (3/2)² = 9/4

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE LAWS OF EXPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For real numbers a, b ≠ 0 and integers m, n:

1. Product Rule (same base → add exponents):
   bᵐ · bⁿ = bᵐ⁺ⁿ
   Example: x³ · x⁵ = x⁸

2. Quotient Rule (same base → subtract exponents):
   bᵐ / bⁿ = bᵐ⁻ⁿ
   Example: 5⁷ / 5⁴ = 5³ = 125

3. Power of a Power Rule (multiply exponents):
   (bᵐ)ⁿ = bᵐⁿ
   Example: (y²)⁴ = y⁸

4. Power of a Product Rule:
   (ab)ⁿ = aⁿ bⁿ
   Example: (3x²)³ = 3³ · (x²)³ = 27x⁶

5. Power of a Quotient Rule:
   (a/b)ⁿ = aⁿ / bⁿ
   Example: (2/x)⁴ = 16 / x⁴

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. STEP-BY-STEP SIMPLIFICATION EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example 1: Simplify (2x³y⁻²)³ · (x⁻¹y⁴).
Step 1: Apply the power of a product rule to the first factor:
  (2x³y⁻²)³ = 2³ · (x³)³ · (y⁻²)³ = 8x⁹y⁻⁶
Step 2: Multiply by (x⁻¹y⁴) using the product rule:
  8 · x⁹⁺⁽⁻¹⁾ · y⁻⁶⁺⁴ = 8x⁸y⁻²
Step 3: Rewrite with positive exponents only:
  8x⁸ / y².

Worked Example 2: Simplify (12a⁴b⁻³) / (4a⁻²b⁵).
Step 1: Divide coefficients: 12 / 4 = 3.
Step 2: Apply the quotient rule to each variable:
  a⁴⁻⁽⁻²⁾ = a⁶
  b⁻³⁻⁵ = b⁻⁸
Step 3: Write with positive exponents:
  3a⁶ / b⁸.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• b⁰ = 1 (for b ≠ 0), and b⁻ⁿ = 1/bⁿ.
• Multiply same bases → add exponents; divide same bases → subtract exponents.
• Raise a power to a power → multiply exponents.
• Final simplified expressions are conventionally written with positive exponents only.
`,
  examples: [
    "Product rule: 3² × 3⁴ = 3⁶ = 729.",
    "Quotient rule: x⁹ / x⁴ = x⁵.",
    "Zero exponent: (7x²y)⁰ = 1 (for x, y ≠ 0).",
    "Negative exponent: 4⁻² = 1 / 4² = 1/16.",
    "Power of a power: (2a³)⁴ = 2⁴ a¹² = 16a¹².",
    "Mixed simplification: (x⁻²y³) / (x⁴y⁻¹) = x⁻⁶y⁴ = y⁴ / x⁶.",
  ],
};

export default topic;
