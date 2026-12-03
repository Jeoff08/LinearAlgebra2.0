// filename: scientific-notation.ts

const topic = {
  id: "scientific-notation",
  title: "Scientific Notation",
  summary: "Convert numbers between standard decimal form and scientific notation, and perform multiplication and division with very large or very small numbers.",
  details: `
Scientists, engineers, and astronomers frequently work with extremely large numbers (like the distance to a star) and extremely small numbers (like the mass of an electron). Scientific notation writes these numbers cleanly using powers of 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF SCIENTIFIC NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A number is in scientific notation when it is written in the form:
  a × 10ⁿ
where:
• 1 ≤ |a| < 10  (there is exactly one non-zero digit to the left of the decimal point)
• n is an integer (positive, negative, or zero).

Meaning of the Exponent n:
• n > 0: Represents a large number (≥ 10). Move decimal n places RIGHT.
• n < 0: Represents a small number between 0 and 1. Move decimal |n| places LEFT.
• n = 0: Number is already between 1 and 10 (10⁰ = 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONVERTING BETWEEN FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Standard Form → Scientific Notation:
1. Move the decimal point so that only one non-zero digit remains to its left (this gives a).
2. Count the number of places moved to find |n|:
   • Moved LEFT (original number ≥ 10) → n is POSITIVE.
   • Moved RIGHT (original number < 1) → n is NEGATIVE.

Worked Example 1:
• Convert 4,850,000 to scientific notation:
  Move decimal 6 places left: 4.85 × 10⁶.
• Convert 0.00032 to scientific notation:
  Move decimal 4 places right: 3.2 × 10⁻⁴.

Scientific Notation → Standard Form:
• 6.04 × 10⁵: Move decimal 5 places right → 604,000.
• 1.9 × 10⁻³: Move decimal 3 places left → 0.0019.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MULTIPLICATION AND DIVISION IN SCIENTIFIC NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Use the commutative/associative properties and the laws of exponents on the powers of 10:

1. Multiplication:
   (a × 10ᵐ) × (b × 10ⁿ) = (a × b) × 10ᵐ⁺ⁿ
   (Adjust the final result if a × b ≥ 10 so the coefficient stays between 1 and 10.)

   Worked Example 2: Multiply (4 × 10⁵) × (6 × 10⁻²).
     = (4 × 6) × 10⁵⁺⁽⁻²⁾
     = 24 × 10³
     Adjust 24 = 2.4 × 10¹:
     = (2.4 × 10¹) × 10³ = 2.4 × 10⁴.

2. Division:
   (a × 10ᵐ) ÷ (b × 10ⁿ) = (a ÷ b) × 10ᵐ⁻ⁿ

   Worked Example 3: Divide (1.5 × 10⁻⁴) ÷ (3 × 10²).
     = (1.5 ÷ 3) × 10⁻⁴⁻²
     = 0.5 × 10⁻⁶
     Adjust 0.5 = 5 × 10⁻¹:
     = (5 × 10⁻¹) × 10⁻⁶ = 5 × 10⁻⁷.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. REAL-WORLD APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Light travels at approximately 3.0 × 10⁸ meters per second. How far does light travel in 2.5 × 10³ seconds?
  Distance = Speed × Time = (3.0 × 10⁸) × (2.5 × 10³) = 7.5 × 10¹¹ meters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Scientific notation is a × 10ⁿ with 1 ≤ |a| < 10 and integer n.
• Large numbers (≥ 10) have positive exponents; small decimals (< 1) have negative exponents.
• Multiply/divide coefficients separately from powers of 10, then re-normalize if needed.
`,
  examples: [
    "Standard to scientific: 93,000,000 = 9.3 × 10⁷.",
    "Small decimal to scientific: 0.0000074 = 7.4 × 10⁻⁶.",
    "Scientific to standard: 3.08 × 10⁴ = 30,800.",
    "Scientific to standard: 8.2 × 10⁻⁴ = 0.00082.",
    "Multiply: (2.5 × 10⁴) × (4 × 10³) = 10 × 10⁷ = 1.0 × 10⁸.",
    "Divide: (8.4 × 10⁹) ÷ (2.1 × 10⁴) = 4.0 × 10⁵.",
  ],
};

export default topic;
