// filename: linear-equations-in-one-variable-with-applications.ts

const topic = {
  id: "linear-equations-in-one-variable-with-applications",
  title: "Linear Equations in One Variable with Applications",
  summary: "Solve linear equations in one variable, classify equations as conditional, identities, or contradictions, and model real-world word problems.",
  details: `
A linear equation in one variable is an equation that can be written in the form ax + b = 0 (with a ≠ 0). Solving it means finding the value(s) of x that make the equation true.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GENERAL STRATEGY FOR SOLVING LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Clear fractions or decimals (optional but helpful): Multiply both sides by the LCD (for fractions) or a power of 10 (for decimals).
2. Simplify each side separately: Remove parentheses using the distributive property and combine like terms.
3. Collect variable terms on one side and constant terms on the other using the addition/subtraction properties of equality.
4. Isolate the variable by dividing or multiplying both sides by the variable's coefficient.
5. Check your solution in the original equation.

Worked Example 1: Solve 3(2x - 4) + 5 = 4x - 1.
Step 1: Distribute: 6x - 12 + 5 = 4x - 1
Step 2: Combine like terms: 6x - 7 = 4x - 1
Step 3: Subtract 4x from both sides: 2x - 7 = -1
Step 4: Add 7 to both sides: 2x = 6
Step 5: Divide by 2: x = 3.
Check: 3(2(3) - 4) + 5 = 3(2) + 5 = 11;  4(3) - 1 = 11. ✓

Worked Example 2 (With Fractions): Solve (x / 3) + (1 / 2) = (5 / 6).
Multiply every term by LCD = 6:
  6(x / 3) + 6(1 / 2) = 6(5 / 6)
  2x + 3 = 5
  2x = 2  →  x = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TYPES OF LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Conditional Equation: True for exactly one value of x (e.g., 2x = 10 → x = 5).
• Identity: Simplifies to a true statement like 5 = 5 or 0 = 0. Solution set: All real numbers (infinitely many solutions).
• Contradiction (Inconsistent): Simplifies to a false statement like 3 = 7. Solution set: Empty set ∅ (no solution).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. APPLICATIONS (WORD PROBLEMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Five-Step Problem-Solving Strategy:
1. Read and identify what is unknown; assign a variable (e.g., let x = ...).
2. Express other quantities in terms of x.
3. Set up an equation from the problem statement.
4. Solve the equation.
5. Check that the answer makes sense in the context of the problem.

Worked Example 3 (Perimeter): The length of a rectangle is 4 meters more than twice its width. If the perimeter is 44 meters, find the dimensions.
  Let w = width. Then length L = 2w + 4.
  Perimeter formula: P = 2L + 2w
  44 = 2(2w + 4) + 2w
  44 = 4w + 8 + 2w
  44 = 6w + 8
  36 = 6w  →  w = 6 meters.
  Length L = 2(6) + 4 = 16 meters.

Worked Example 4 (Percent/Discount): A jacket is on sale for 25% off, and the sale price is $60. What was the original price?
  Let p = original price.
  p - 0.25p = 60  →  0.75p = 60  →  p = 60 / 0.75 = $80.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Clear fractions by multiplying every term on both sides by the LCD.
• Always perform the same operation to both sides to maintain equality.
• If variables cancel leaving a true statement → infinitely many solutions; false statement → no solution.
`,
  examples: [
    "Solve 5x - 9 = 2x + 12: 3x = 21 → x = 7.",
    "Solve 2(x + 3) = 2x + 6: 2x + 6 = 2x + 6 → 6 = 6 (Identity: all real numbers).",
    "Solve 4x - 1 = 4x + 5: -1 = 5 (Contradiction: no solution).",
    "Consecutive integers: Three consecutive integers sum to 72. x + (x+1) + (x+2) = 72 → 3x + 3 = 72 → x = 23 (23, 24, 25).",
    "Age problem: Maria is 5 years older than Juan. Sum of ages is 31. j + (j + 5) = 31 → j = 13, Maria = 18.",
    "Distance = Rate × Time: Two trains leave at 60 mph and 40 mph in opposite directions. Distance is 350 mi after 60t + 40t = 350 → t = 3.5 hours.",
  ],
};

export default topic;
