// filename: graphing-linear-equations-and-inequalities.ts

const topic = {
  id: "graphing-linear-equations-and-inequalities",
  title: "Graphing Linear Equations and Inequalities",
  summary: "Plot points in the Cartesian plane, find slope and intercepts, graph linear equations in slope-intercept and standard forms, and shade half-planes for linear inequalities.",
  details: `
Visualizing algebraic relationships on the Cartesian coordinate plane connects equations to geometry. A linear equation in two variables forms a straight line, while a linear inequality in two variables represents an entire shaded region (a half-plane).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CARTESIAN PLANE AND INTERCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Ordered Pair (x, y): x is the horizontal coordinate; y is the vertical coordinate. The origin is (0, 0).
• x-intercept: Point where the line crosses the x-axis. Set y = 0 and solve for x → (x, 0).
• y-intercept: Point where the line crosses the y-axis. Set x = 0 and solve for y → (0, y).

Worked Example 1: Find the intercepts of 2x + 3y = 12.
• x-intercept (set y = 0): 2x = 12 → x = 6 → (6, 0).
• y-intercept (set x = 0): 3y = 12 → y = 4 → (0, 4).
Plot (6, 0) and (0, 4) and draw the line through them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SLOPE AND FORMS OF LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The slope m of a line passing through (x₁, y₁) and (x₂, y₂) measures its steepness ("rise over run"):
  m = (y₂ - y₁) / (x₂ - x₁)   (for x₂ ≠ x₁)

• m > 0: Line rises from left to right.
• m < 0: Line falls from left to right.
• m = 0: Horizontal line (y = c).
• m is undefined: Vertical line (x = c).

Key Forms of a Line:
1. Slope-Intercept Form: y = mx + b  (slope = m, y-intercept = (0, b))
2. Point-Slope Form: y - y₁ = m(x - x₁)
3. Standard Form: Ax + By = C

Parallel and Perpendicular Lines:
• Parallel lines have EQUAL slopes: m₁ = m₂.
• Perpendicular lines have NEGATIVE RECIPROCAL slopes: m₁ · m₂ = -1 (i.e., m₂ = -1/m₁).

Worked Example 2: Graph y = (-2/3)x + 4.
• Start at the y-intercept (0, 4).
• From (0, 4), use slope m = -2/3: go DOWN 2 units and RIGHT 3 units to (3, 2).
• Draw the line through (0, 4) and (3, 2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GRAPHING LINEAR INEQUALITIES IN TWO VARIABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An inequality such as Ax + By < C or y ≥ mx + b divides the plane into two half-planes separated by a boundary line.

Three-Step Graphing Procedure:
1. Graph the boundary line (replace the inequality sign with =):
   • Use a SOLID line for ≤ or ≥ (boundary points are included).
   • Use a DASHED line for < or > (boundary points are NOT included).
2. Choose a test point not on the line (usually (0, 0) if the line doesn't pass through the origin).
3. Substitute the test point into the original inequality:
   • If TRUE: shade the half-plane containing the test point.
   • If FALSE: shade the opposite half-plane.

Worked Example 3: Graph 2x - y < 4.
Step 1: Boundary line is 2x - y = 4 (or y = 2x - 4). Draw it DASHED because the sign is <.
Step 2: Test (0, 0): 2(0) - 0 < 4 → 0 < 4, which is TRUE!
Step 3: Shade the side of the dashed line that contains (0, 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Slope m = (y₂ - y₁)/(x₂ - x₁); y = mx + b gives slope m and y-intercept (0, b).
• Horizontal lines are y = c (m = 0); vertical lines are x = c (m undefined).
• For inequalities: ≤, ≥ use a solid line; <, > use a dashed line; use a test point like (0, 0) to determine which side to shade.
`,
  examples: [
    "Slope between (1, 3) and (5, 11): m = (11 - 3)/(5 - 1) = 8/4 = 2.",
    "Intercepts of 3x - 4y = 24: x-intercept is (8, 0), y-intercept is (0, -6).",
    "Convert 4x + 2y = 10 to slope-intercept form: 2y = -4x + 10 → y = -2x + 5 (m = -2, b = 5).",
    "Equation of line with m = 3 through (2, 1): y - 1 = 3(x - 2) → y = 3x - 5.",
    "Perpendicular slope: A line perpendicular to y = (2/5)x + 1 has slope m = -5/2.",
    "Graphing y ≥ -x + 2: Solid boundary line y = -x + 2; test (0,0) → 0 ≥ 2 (False), so shade above the line.",
  ],
};

export default topic;
