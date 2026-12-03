// filename: linear-programming.ts

const topic = {
  id: "linear-programming",
  title: "Linear Programming",
  summary: "Formulate linear programming models with objective functions and constraints, and use the Corner Point Theorem to find optimal maximum or minimum values.",
  details: `
Linear programming (LP) is a powerful optimization technique used in business, logistics, manufacturing, and economics to maximize profit or minimize cost subject to limited resources.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPONENTS OF A LINEAR PROGRAMMING PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Decision Variables: Quantities you control (e.g., x = units of Product A, y = units of Product B).
2. Objective Function: A linear expression to maximize or minimize, typically written as:
     Z = ax + by   (or P = ax + by for profit, C = ax + by for cost).
3. Constraints: A system of linear inequalities representing limits on resources, time, budget, or demand, usually including non-negativity constraints x ≥ 0, y ≥ 0.
4. Feasible Region: The set of all points (x, y) satisfying every constraint.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CORNER POINT (FUNDAMENTAL) THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Fundamental Theorem of Linear Programming:
If a linear objective function Z = ax + by has a maximum or minimum value on a non-empty feasible region, that optimal value MUST occur at one (or more) of the CORNER POINTS (vertices) of the feasible region.

(If two adjacent corner points give the same optimal value, then every point on the line segment connecting them also gives that optimal value.)

Five-Step Graphical Method:
1. Define decision variables, objective function, and constraints.
2. Graph the system of constraints to identify the feasible region.
3. Find the coordinates of all corner points of the feasible region.
4. Evaluate the objective function Z = ax + by at each corner point.
5. Select the largest value (for maximization) or smallest value (for minimization).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED APPLICATION EXAMPLE (MAXIMIZING PROFIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A bakery makes cakes (x) and pies (y).
• Profit: $12 per cake and $8 per pie → Maximize P = 12x + 8y.
• Baking time limit (at most 18 hours): 2x + y ≤ 18.
• Frosting/prep limit (at most 24 hours): 2x + 3y ≤ 24.
• Non-negativity: x ≥ 0, y ≥ 0.

Step 1: Find the corner points of the feasible region:
  • (0, 0)
  • y-intercept of 2x + 3y = 24: (0, 8)
  • x-intercept of 2x + y = 18: (9, 0)
  • Intersection of 2x + y = 18 and 2x + 3y = 24:
    Subtract Eq. 1 from Eq. 2: 2y = 6 → y = 3.
    Substitute y = 3: 2x + 3 = 18 → 2x = 15 → x = 7.5.
    Corner point: (7.5, 3).

Step 2: Evaluate P = 12x + 8y at each corner point:
  • At (0, 0): P = 12(0) + 8(0) = $0
  • At (0, 8): P = 12(0) + 8(8) = $64
  • At (9, 0): P = 12(9) + 8(0) = $108
  • At (7.5, 3): P = 12(7.5) + 8(3) = 90 + 24 = $114  ← MAXIMUM!

Conclusion: The bakery should make 7.5 cakes (or test nearest integer feasible points if whole cakes are required) and 3 pies for a maximum profit of $114.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Linear programming optimizes a linear objective function Z = ax + by subject to linear inequality constraints.
• By the Corner Point Theorem, optimal values always occur at vertices of the feasible region.
• Always verify that every candidate intersection point satisfies ALL constraints before including it as a corner point.
`,
  examples: [
    "Objective function: Maximize P = 40x + 30y where x = tables and y = chairs.",
    "Resource constraint: 'Up to 100 hours of labor; tables take 4h, chairs take 2h' → 4x + 2y ≤ 100.",
    "Evaluate Z = 5x + 2y at corners (0,0), (0,6), (4,3), (5,0): values are 0, 12, 26, 25 → Max is 26 at (4,3).",
    "Minimization: Minimize C = 3x + 6y at corners (0,8), (2,4), (6,0): values are 48, 30, 18 → Min is 18 at (6,0).",
    "Corner point check: If two lines intersect at (-2, 5), discard it when x ≥ 0 is a constraint.",
    "Multiple optimal solutions: If Z = 2x + 2y gives 10 at both (1,4) and (5,0), every point on that edge yields 10.",
  ],
};

export default topic;
