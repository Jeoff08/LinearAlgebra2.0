// filename: irrational-numbers.ts

const topic = {
  id: "irrational-numbers",
  title: "Irrational Numbers",
  summary: "Recognize irrational numbers as non-terminating, non-repeating decimals, simplify radical expressions, and perform operations with square roots.",
  details: `
Not every length or number can be written as a ratio of two integers. For example, the diagonal of a 1×1 square has length √2, which the ancient Greeks discovered cannot be expressed as any fraction p/q. Such numbers are called irrational.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND RECOGNIZING IRRATIONAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An irrational number is a real number that CANNOT be written as a ratio p/q of two integers.
In decimal form, an irrational number is:
• Non-terminating (goes on forever) AND
• Non-repeating (never settles into a repeating block of digits).

Famous Examples of Irrational Numbers:
• √2 ≈ 1.41421356...
• √3 ≈ 1.73205080...
• √n for any positive integer n that is not a perfect square (e.g., √5, √6, √7, √10).
• π (pi) ≈ 3.14159265... (ratio of a circle's circumference to its diameter)
• e ≈ 2.71828182... (Euler's number, base of natural logarithms)
• Constructed non-repeating decimals like 0.101001000100001...

Caution: 22/7 and 3.14 are only RATIONAL APPROXIMATIONS of π, not equal to π.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SQUARE ROOTS AND RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Principal Square Root: For a ≥ 0, √a is the non-negative number b such that b² = a.
• Perfect Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, ...
  Their square roots are rational integers (e.g., √49 = 7).

Properties of Radicals (for a ≥ 0, b > 0):
• Product Rule: √(ab) = √a · √b
• Quotient Rule: √(a/b) = √a / √b

Simplifying Radicals:
Factor out the largest perfect square factor from inside the radical.
Worked Example 1: Simplify √72.
  72 = 36 × 2 (36 is the largest perfect square factor)
  √72 = √(36 × 2) = √36 · √2 = 6√2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. OPERATIONS WITH RADICALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Adding and Subtracting Like Radicals:
   Like radicals have the same index and the same radicand (number inside the root). Combine their coefficients just like algebraic like terms.
   Worked Example 2: Simplify 5√3 + √12 - 2√3.
     First simplify √12 = √(4 × 3) = 2√3.
     Then: 5√3 + 2√3 - 2√3 = (5 + 2 - 2)√3 = 5√3.

2. Multiplying Radicals:
   Use √a · √b = √(ab), then simplify.
   Example: √6 · √10 = √60 = √(4 × 15) = 2√15.

3. Rationalizing the Denominator:
   To eliminate a square root from a denominator, multiply numerator and denominator by that radical.
   Example: 6 / √3 = (6 / √3) × (√3 / √3) = (6√3) / 3 = 2√3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ESTIMATING IRRATIONAL SQUARE ROOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To estimate √n, bracket n between two consecutive perfect squares.
Example: Estimate √20.
  16 < 20 < 25  →  √16 < √20 < √25  →  4 < √20 < 5.
  Since 20 is slightly closer to 16 than 25, √20 ≈ 4.47.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Irrational numbers have non-terminating, non-repeating decimals and cannot be written as p/q.
• √n is irrational whenever n is a positive integer that is not a perfect square.
• Simplify radicals by factoring out the largest perfect square.
• Only like radicals (same radicand) can be combined by addition or subtraction.
`,
  examples: [
    "Classify √16, √18, 0.25, π: √16 = 4 (rational), √18 = 3√2 (irrational), 0.25 = 1/4 (rational), π (irrational).",
    "Simplify √50 = √(25 × 2) = 5√2.",
    "Combine like radicals: 4√5 + 3√5 - √20 = 7√5 - 2√5 = 5√5.",
    "Multiply: (2√3)(5√6) = 10√18 = 10(3√2) = 30√2.",
    "Rationalize: 10 / √5 = (10√5) / 5 = 2√5.",
    "Estimate √55: Since 49 < 55 < 64, 7 < √55 < 8 (approximately 7.42).",
  ],
};

export default topic;
