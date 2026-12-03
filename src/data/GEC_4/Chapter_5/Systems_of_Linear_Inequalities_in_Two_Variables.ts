// filename: systems-of-linear-inequalities-in-two-variables.ts

const topic = {
  id: "systems-of-linear-inequalities-in-two-variables",
  title: "Systems of Linear Inequalities in Two Variables",
  summary: "Graph systems of two or more linear inequalities, identify the feasible solution region, and find corner points (vertices) of the region.",
  details: `
When a problem involves multiple constraints—such as limited budget, labor hours, and storage space—each constraint is a linear inequality. The solution to a system of linear inequalities is the overlapping region where ALL inequalities are simultaneously true.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPHING A SYSTEM OF LINEAR INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To graph the solution set (feasible region) of a system of linear inequalities:
1. Graph each inequality on the SAME coordinate plane:
   • Draw a SOLID boundary line for ≤ or ≥; a DASHED boundary line for < or >.
   • Use a test point (like (0, 0)) to determine which half-plane to shade for each inequality.
2. Identify the INTERSECTION (overlap) of all shaded half-planes.
3. Highlight the overlapping region clearly—this is the solution set.

Worked Example 1: Graph the system:
  y ≤ x + 2
  y > -2x + 5
• Inequality 1: Solid line y = x + 2. Test (0, 0): 0 ≤ 2 (True) → shade below/right of line.
• Inequality 2: Dashed line y = -2x + 5. Test (0, 0): 0 > 5 (False) → shade above/right of line.
• Solution: The wedge-shaped region to the right where both shadings overlap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BOUNDED VS. UNBOUNDED REGIONS AND CORNER POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Bounded Region: Can be completely enclosed inside a circle (forms a closed polygon).
• Unbounded Region: Extends infinitely in at least one direction.
• Corner Point (Vertex): A point where two boundary lines intersect on the edge of the feasible region.
  To find a corner point, solve the system of the two intersecting boundary equations!

Worked Example 2: Find the corner points of the system:
  x ≥ 0,   y ≥ 0,   x + y ≤ 6,   2x + y ≤ 8
Boundary lines: x = 0 (y-axis), y = 0 (x-axis), x + y = 6, 2x + y = 8.
• Intersection of x = 0 and y = 0 → (0, 0).
• Intersection of x = 0 and x + y = 6 → (0, 6). (Check in 2x+y ≤ 8: 0 + 6 ≤ 8 ✓)
• Intersection of y = 0 and 2x + y = 8 → (4, 0). (Check in x+y ≤ 6: 4 + 0 ≤ 6 ✓)
• Intersection of x + y = 6 and 2x + y = 8:
  Subtract Eq. 1 from Eq. 2: x = 2 → y = 4 → (2, 4).
Corner points of the bounded quadrilateral: (0, 0), (0, 6), (2, 4), and (4, 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CHECKING TEST POINTS IN A SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A point (x₀, y₀) is a solution to the system if and only if it makes EVERY inequality in the system true.
Example: Is (3, 2) in the feasible region of { x + y ≤ 6, 2x + y ≤ 8, x ≥ 0, y ≥ 0 }?
  • 3 + 2 = 5 ≤ 6 ✓
  • 2(3) + 2 = 8 ≤ 8 ✓
  • 3 ≥ 0 ✓, 2 ≥ 0 ✓
  Yes, (3, 2) is a solution! (In fact, it lies on the boundary 2x + y = 8.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• The solution to a system of inequalities is the intersection (overlap) of all individual shaded regions.
• Always check whether boundary lines are solid (≤, ≥) or dashed (<, >).
• Non-negativity constraints x ≥ 0 and y ≥ 0 restrict the region to Quadrant I.
• Corner points are found by solving pairs of intersecting boundary equations.
`,
  examples: [
    "Test point (2, 1) in { x + y > 2, x - y ≤ 3 }: 2+1=3 > 2 (True) and 2-1=1 ≤ 3 (True) → (2, 1) is a solution.",
    "Non-negativity constraints x ≥ 0, y ≥ 0 restrict solutions to Quadrant I (including axes).",
    "Parallel strip: y ≥ x - 1 and y ≤ x + 3 forms an infinite strip between two parallel solid lines.",
    "No solution: y > x + 4 and y < x + 1 have no overlapping region (parallel lines shading away from each other).",
    "Corner point of x + 2y = 10 and x = 2: 2 + 2y = 10 → y = 4 → (2, 4).",
    "Rectangle constraint: 1 ≤ x ≤ 5 and 2 ≤ y ≤ 4 forms a closed 4×2 rectangle with corners (1,2), (5,2), (5,4), (1,4).",
  ],
};

export default topic;
