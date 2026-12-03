// filename: systems-of-linear-equations-in-two-variables.ts

const topic = {
  id: "systems-of-linear-equations-in-two-variables",
  title: "Systems of Linear Equations in Two Variables",
  summary: "Solve 2×2 systems of linear equations by graphing, substitution, and elimination, classify solution types, and model real-world two-variable problems.",
  details: `
A system of linear equations consists of two or more linear equations considered together. A solution to a 2×2 system is an ordered pair (x, y) that satisfies BOTH equations simultaneously.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THREE POSSIBLE OUTCOMES (GEOMETRIC INTERPRETATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Two lines in a plane can interact in one of three ways:
1. Intersecting Lines (Consistent, Independent): Exactly ONE solution (x, y). Slopes are different.
2. Parallel Lines (Inconsistent): NO solution (∅). Slopes are equal, y-intercepts are different. Algebraically simplifies to a false statement like 0 = 5.
3. Coincident / Same Line (Consistent, Dependent): INFINITELY MANY solutions. Slopes and y-intercepts are equal. Algebraically simplifies to a true statement like 0 = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. METHOD 1: SUBSTITUTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Best when one variable is already isolated or has a coefficient of 1 or -1.
Steps:
1. Solve one equation for one variable (e.g., y = ...).
2. Substitute that expression into the OTHER equation.
3. Solve the resulting one-variable equation.
4. Back-substitute to find the second variable.

Worked Example 1: Solve the system:
  y = 2x - 1
  3x + 2y = 12
Step 1: y is already isolated. Substitute (2x - 1) for y in the second equation:
  3x + 2(2x - 1) = 12
Step 2: Solve for x:
  3x + 4x - 2 = 12 → 7x = 14 → x = 2.
Step 3: Find y: y = 2(2) - 1 = 3.
Solution: (2, 3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. METHOD 2: ELIMINATION (ADDITION METHOD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Best when both equations are in standard form Ax + By = C.
Steps:
1. Multiply one or both equations by constants so that the coefficients of x (or y) are opposites.
2. Add the equations together to eliminate that variable.
3. Solve for the remaining variable, then back-substitute.

Worked Example 2: Solve the system:
  2x + 3y = 13
  5x - 2y = 4
Multiply Eq. 1 by 2 and Eq. 2 by 3 to eliminate y (coefficients +6 and -6):
  4x + 6y = 26
  15x - 6y = 12
Add the two equations:
  19x = 38 → x = 2.
Substitute x = 2 into Eq. 1:
  2(2) + 3y = 13 → 4 + 3y = 13 → 3y = 9 → y = 3.
Solution: (2, 3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. APPLICATIONS (WORD PROBLEMS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Worked Example 3 (Ticket Sales): A theater sold 200 tickets for a total of $1,550. Adult tickets cost $10 and student tickets cost $5. How many of each were sold?
Let a = adult tickets, s = student tickets.
  a + s = 200        (quantity equation)
  10a + 5s = 1550    (value equation)
Multiply Eq. 1 by -5: -5a - 5s = -1000.
Add to Eq. 2: 5a = 550 → a = 110 adult tickets.
Then s = 200 - 110 = 90 student tickets.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• A 2×2 linear system has either 1 unique solution, no solution (parallel lines), or infinitely many solutions (same line).
• Substitution shines when a variable has coefficient ±1; Elimination shines when equations are in Ax + By = C form.
• Always check your ordered pair (x, y) in BOTH original equations.
`,
  examples: [
    "Substitution: x + y = 10 and x - y = 4 → x = y + 4 → (y+4) + y = 10 → y = 3, x = 7 → (7, 3).",
    "Elimination: 3x + y = 11 and 2x - y = 4 → add directly: 5x = 15 → x = 3, y = 2 → (3, 2).",
    "Inconsistent system: 2x + y = 5 and 2x + y = 9 → subtract: 0 = 4 (False) → No solution.",
    "Dependent system: x - 2y = 4 and 3x - 6y = 12 → 0 = 0 (True) → Infinitely many solutions.",
    "Mixture problem: Mix x L of 10% acid and y L of 30% acid for 20 L of 25% acid: x+y=20, 0.10x+0.30y=5 → x=5 L, y=15 L.",
    "Break-even point: Cost C = 500 + 4x and Revenue R = 9x break even when 9x = 500 + 4x → x = 100 units ($900).",
  ],
};

export default topic;
