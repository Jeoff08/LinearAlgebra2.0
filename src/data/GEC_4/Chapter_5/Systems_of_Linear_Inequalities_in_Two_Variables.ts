// filename: systems-of-linear-inequalities-in-two-variables.ts

const topic = {
  id: "systems-of-linear-inequalities-in-two-variables",
  title: "Systems of Linear Inequalities in Two Variables",
  summary:
    "Graph systems of two or more linear inequalities using solid and dashed boundaries and half-plane shading, identify bounded and unbounded feasible regions, find corner points by solving intersecting boundary equations, and test whether a point is a solution by checking every inequality simultaneously.",
  details: `
When a problem involves multiple constraints  such as limited budget, labor hours, and storage space  each constraint is a linear inequality. The solution to a system of linear inequalities is the overlapping region where ALL inequalities are simultaneously true. This is the geometric heart of constrained optimization, and it is the foundation on which linear programming is built. A single inequality divides the plane in two; a system of inequalities carves out a region, and that region is the set of all possible combinations of choices that respect every constraint at once.

The shift from equations to inequalities is conceptually important. A linear equation like 2x + y = 18 describes a single line: exactly the combinations that use precisely 18 hours of baking time. But real constraints are rarely exact  a bakery has "at most 18 hours," a budget allows "no more than $500," a warehouse can hold "up to 1,000 units." These are inequalities, and each one shades an entire half-plane of acceptable choices rather than a single line. When several such constraints are imposed together, the acceptable choices are those that satisfy all of them, which means the shaded half-planes must overlap. That overlap  the feasible region  is the central object of this topic, and the ability to graph it accurately and identify its corner points is the essential skill.

The topic is also the direct prerequisite for linear programming. There, the feasible region is the same object you will graph here, and the corner points you will find here are exactly the candidates for the optimal solution. Everything in this topic is preparation for that: the solid and dashed boundary rules, the test-point method for choosing the correct half-plane, the distinction between bounded and unbounded regions, and the systematic procedure for finding the vertices by solving pairs of boundary equations. Master these and linear programming becomes a matter of evaluating an objective function at the vertices you already know how to find.

This topic covers the graphing procedure for systems of inequalities, the classification of feasible regions as bounded or unbounded, the method for finding corner points, and the point-testing procedure for checking membership in a system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GRAPHING A SYSTEM OF LINEAR INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To graph the solution set (feasible region) of a system of linear inequalities:

1. Graph each inequality on the SAME coordinate plane:
   • Draw a SOLID boundary line for ≤ or ≥; a DASHED boundary line for < or >.
   • Use a test point (like (0, 0)) to determine which half-plane to shade for each inequality.
2. Identify the INTERSECTION (overlap) of all shaded half-planes.
3. Highlight the overlapping region clearly  this is the solution set.

The solid-versus-dashed rule is the first thing to get right, and it has a precise meaning. A solid boundary line means the line itself is part of the solution  the inequality is non-strict (≤ or ≥), so points exactly on the boundary are acceptable. A dashed boundary line means the line itself is NOT part of the solution  the inequality is strict (< or >), so the boundary is only a limiting edge, not a member of the set. In applied problems, this distinction often corresponds to whether a constraint can be met exactly: "at most 18 hours" allows using exactly 18 hours (solid), while "strictly less than 18 hours" does not (dashed). When in doubt, the mathematical symbol is the authority.

The test-point method is the reliable way to decide which side of a line to shade. The boundary line divides the plane into two half-planes; exactly one of them satisfies the inequality (except for the line itself). To determine which, pick any point that is not on the line  the origin (0, 0) is the easiest choice whenever the line does not pass through it  and substitute it into the inequality. If the result is true, the half-plane containing the test point is the solution half-plane; if false, the other half-plane is. The test point need not be a point you care about; it is a diagnostic device, and any convenient point works. When the line passes through the origin, choose a different test point, such as (1, 0) or (0, 1).

The final step is to shade only the intersection of all the individual half-planes. This is the step that distinguishes a system from a single inequality. Each inequality gives you a half-plane; the system's solution is the set of points lying in every one of those half-planes at once. In a careful graph, you shade each half-plane lightly and then darken the overlap, or you shade the "rejected" side of each line so that the unshaded region is the feasible set. Either convention works, but the overlap must be clearly identified, because it is the answer.

Worked Example 1: Graph the system:
  y ≤ x + 2
  y > -2x + 5

• Inequality 1: y ≤ x + 2 is non-strict, so draw a SOLID line y = x + 2. Test (0, 0): 0 ≤ 0 + 2 = 2 is True, so shade the half-plane containing the origin (below and to the right of the line).
• Inequality 2: y > -2x + 5 is strict, so draw a DASHED line y = -2x + 5. Test (0, 0): 0 > 0 + 5 = 5 is False, so shade the half-plane NOT containing the origin (above and to the left of the line).
• Solution: The wedge-shaped region on the right where both shadings overlap.

This example is worth studying carefully because it shows both boundary types and both test-point outcomes in one problem. The two boundary lines intersect at a single point, and the feasible region is the wedge between them opening to the right. The solid boundary contributes its edge to the region; the dashed boundary does not. Reading a graph of this system, you can tell at a glance which edge is included and which is excluded, and that is exactly the information a constrained optimization problem needs.

Worked Example 2: Graph the system:
  x + y ≤ 6
  x - y < 2
  x ≥ 0
  y ≥ 0

• x + y ≤ 6: solid line through (6, 0) and (0, 6); test (0, 0) gives 0 ≤ 6 True, so shade toward the origin (below-left of the line).
• x - y < 2: dashed line through (2, 0) and (0, -2); test (0, 0) gives 0 < 2 True, so shade toward the origin (above-left of the line).
• x ≥ 0: solid vertical line x = 0 (the y-axis); shade to the right.
• y ≥ 0: solid horizontal line y = 0 (the x-axis); shade above.

The overlapping region is a bounded quadrilateral in the first quadrant. The two non-negativity constraints are so common in applied problems that they deserve special mention: they restrict the feasible region to Quadrant I, and they almost always appear in production, mixture, and allocation problems because negative quantities are physically meaningless. Including them from the start prevents the common error of finding corner points with negative coordinates that have no real-world interpretation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BOUNDED VS. UNBOUNDED REGIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Bounded Region: Can be completely enclosed inside a circle (forms a closed polygon).

A bounded feasible region is the nicest possible case. It is a closed polygon with a finite set of corner points, and every point in the region lies within some finite distance of the origin. Because the region has no escape routes to infinity, a linear objective function is guaranteed to attain both a maximum and a minimum somewhere in the region (by the Corner Point Theorem of linear programming), and both will occur at vertices. Bounded regions arise when the constraints include limits in every direction  for example, non-negativity plus a set of "at most" resource constraints that close off the region on all sides.

• Unbounded Region: Extends infinitely in at least one direction.

An unbounded feasible region has at least one direction in which it continues forever. This happens when the constraints impose limits in some directions but not others  for example, only "at least" constraints, or only constraints whose boundary lines are parallel. Unbounded regions can still have corner points, and those corner points are still the candidates for optimal solutions, but the region itself is not closed. In linear programming, an unbounded region may still have a maximum (if the objective function points away from the unbounded direction) or may not (if the objective function increases without bound in the unbounded direction). Recognizing the bounded-unbounded distinction is therefore the first step in knowing what kind of answer to expect.

• Corner Point (Vertex): A point where two boundary lines intersect on the edge of the feasible region.

A corner point is where two boundary lines meet, and it is a vertex of the feasible region  a place where the boundary changes direction. Corner points are where the optimal value of a linear objective function must occur, so finding them accurately is the single most important skill in this topic. Not every intersection of two boundary lines is a corner point, however: an intersection is a corner point only if it satisfies every other inequality in the system. This is the check that many students skip, and it is the source of most errors in this topic. An intersection of two lines that lies outside the feasible region is not a vertex of the region, no matter how neatly the lines cross.

To find a corner point, solve the system of the two intersecting boundary equations!

The procedure is exactly that: identify which two boundary lines meet at the vertex, write their two equations as a 2×2 system, and solve it by substitution or elimination. The solution is the candidate vertex. Then check the candidate against all the other constraints; if it satisfies them, it is a genuine corner point of the feasible region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINDING CORNER POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked Example 3: Find the corner points of the system:
  x ≥ 0,   y ≥ 0,   x + y ≤ 6,   2x + y ≤ 8

Boundary lines: x = 0 (y-axis), y = 0 (x-axis), x + y = 6, 2x + y = 8.

• Intersection of x = 0 and y = 0 → (0, 0).
• Intersection of x = 0 and x + y = 6 → (0, 6). Check in 2x + y ≤ 8: 0 + 6 ≤ 8 ✓, so (0, 6) is a valid corner point.
• Intersection of y = 0 and 2x + y = 8 → (4, 0). Check in x + y ≤ 6: 4 + 0 ≤ 6 ✓, so (4, 0) is a valid corner point.
• Intersection of x + y = 6 and 2x + y = 8:
  Subtract Eq. 1 from Eq. 2: (2x + y) - (x + y) = 8 - 6 → x = 2.
  Substitute x = 2 into x + y = 6: 2 + y = 6 → y = 4. So (2, 4).
  Check in the other constraints: x ≥ 0 ✓, y ≥ 0 ✓.

Corner points of the bounded quadrilateral: (0, 0), (0, 6), (2, 4), and (4, 0).

This example is the model problem for the entire topic, and it repays close study. There are four boundary lines, so there are six possible pairs of lines, but only four of the six intersections are corner points of the feasible region. The two that are missing are the intersection of x = 0 with 2x + y = 8, which is (0, 8), and the intersection of y = 0 with x + y = 6, which is (6, 0). Each of these fails a constraint: (0, 8) fails 2x + y ≤ 8 by being on the wrong side of x + y ≤ 6 (0 + 8 = 8 > 6), and (6, 0) fails 2x + y ≤ 8 (12 + 0 = 12 > 8). Checking candidates against all constraints is what distinguishes the true vertices from the spurious intersections, and skipping this check is the single most common error in the topic.

The resulting region is a quadrilateral with vertices (0, 0), (0, 6), (2, 4), and (4, 0). It is bounded, because the two non-negativity constraints and the two resource constraints close it off on all sides. Note the role of each line in the picture: the y-axis and x-axis form two sides, x + y = 6 forms the upper-left edge, and 2x + y = 8 forms the lower-right edge. The vertex (2, 4) is where the two resource constraints cross, and it is typically the most interesting point in an optimization problem because it represents a solution that uses both resources fully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CHECKING TEST POINTS IN A SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A point (x₀, y₀) is a solution to the system if and only if it makes EVERY inequality in the system true.

Testing a point is the simplest operation in the topic, but it is also the most commonly underestimated. The rule is absolute: every inequality must be satisfied. A point that satisfies three of four constraints is not a solution; it fails, just as surely as if it satisfied none. In applied problems, a point that fails even one constraint represents an infeasible plan  a production schedule that exceeds some resource, a diet that misses some nutritional requirement, an investment that exceeds the budget  and it is not admissible regardless of how good it looks on the other measures.

Example: Is (3, 2) in the feasible region of { x + y ≤ 6, 2x + y ≤ 8, x ≥ 0, y ≥ 0 }?
  • 3 + 2 = 5 ≤ 6 ✓
  • 2(3) + 2 = 8 ≤ 8 ✓
  • 3 ≥ 0 ✓, 2 ≥ 0 ✓
  Yes, (3, 2) is a solution! (In fact, it lies on the boundary 2x + y = 8.)

The point (3, 2) satisfies the second inequality exactly  it makes 2x + y equal to 8 rather than less than 8  and that is perfectly acceptable, because the constraint is non-strict. Points on the boundary of a solid constraint are included in the feasible region, and in optimization problems they are often the most important points, since optimal solutions typically occur on the boundary. The check also confirms that (3, 2) is in the first quadrant, so it satisfies the non-negativity constraints.

The point-testing procedure is also useful in reverse: if you are unsure which side of a boundary line to shade, you are testing a point. The difference is only one of purpose  in shading, the test point tells you which half-plane to include; in membership checking, the test point tells you whether a specific point is inside the feasible region. Both rely on the same principle: an inequality is true or false at a given point, and the feasible region is exactly the set of points where all of them are true.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON STRUCTURES AND SPECIAL CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several recurring structures are worth recognizing, because they account for a large fraction of the systems that arise in practice and because they illustrate the bounded-unbounded distinction clearly.

• Non-negativity constraints: x ≥ 0 and y ≥ 0. These are almost universal in applied problems, and they restrict the feasible region to the first quadrant. They are solid constraints, and they are essential: without them, a system can have corner points with negative coordinates that have no meaning in the problem context.

• The parallel strip: a system of the form y ≥ x - 1 and y ≤ x + 3. The two boundary lines are parallel, so the feasible region is the infinite strip between them. It is unbounded in both horizontal directions and has no corner points at all. Such a system has infinitely many solutions but no vertices, which is an important reminder that not every feasible region has corner points.

• The empty system: y > x + 4 and y < x + 1. The two half-planes point away from each other and never overlap, so there is no feasible region. In applied terms, the constraints are contradictory and the problem has no solution. Recognizing this case quickly saves wasted effort.

• The rectangle: a system such as 1 ≤ x ≤ 5 and 2 ≤ y ≤ 4. This is a bounded region with four corners, and it is the simplest illustration of how inequality bounds on each variable separately combine into a closed polygon. Each pair of adjacent bounds intersects at a corner, and the four corners are (1, 2), (5, 2), (5, 4), and (1, 4).

These special cases are worth committing to memory as patterns. Recognizing a parallel-strip system or an empty system immediately tells you what kind of answer to expect, and recognizing a rectangular system tells you where the corners are without any algebra. Pattern recognition is a powerful efficiency in this topic, where the algebra is simple but the graphing can be tedious.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• The solution to a system of inequalities is the intersection (overlap) of all individual shaded regions. Each inequality contributes a half-plane; the system's solution is the set of points lying in every one of them.

• Always check whether boundary lines are solid (≤, ≥) or dashed (<, >). Solid means the boundary is included in the region; dashed means it is excluded. This distinction affects which corner points are actually in the solution set.

• Use a test point  usually (0, 0), unless the line passes through the origin  to determine which half-plane to shade for each inequality. The test point need not be a point of interest; it is a diagnostic device.

• Non-negativity constraints x ≥ 0 and y ≥ 0 restrict the region to Quadrant I. They are almost universal in applied problems and should be included from the start.

• Bounded regions are closed polygons with finitely many corner points and are contained in a circle. Unbounded regions extend infinitely in at least one direction and may or may not have corner points. An empty system has no feasible region at all.

• Corner points are found by solving pairs of intersecting boundary equations  exactly as you would solve any 2×2 system. The solution is a candidate vertex, not yet a confirmed one.

• Always check each candidate corner point against every other constraint in the system. An intersection of two boundary lines is a corner point of the feasible region only if it satisfies all the other inequalities. Skipping this check is the most common error in the topic.

• A point is in the feasible region if and only if it makes every inequality true simultaneously. A point that satisfies all but one constraint is not a solution, and in applied problems it represents an infeasible plan.

• The feasible region is the object on which linear programming operates. The corner points found here are the candidates for optimal solutions there, so the graphing and vertex-finding skills in this topic are directly preparatory for constrained optimization.
`,
  examples: [
    "Test point (2, 1) in { x + y > 2, x - y ≤ 3 }: 2+1=3 > 2 (True) and 2-1=1 ≤ 3 (True) → (2, 1) is a solution.",
    "Non-negativity constraints x ≥ 0, y ≥ 0 restrict solutions to Quadrant I (including axes).",
    "Parallel strip: y ≥ x - 1 and y ≤ x + 3 forms an infinite strip between two parallel solid lines with no corner points.",
    "No solution: y > x + 4 and y < x + 1 have no overlapping region (parallel lines shading away from each other).",
    "Corner point of x + 2y = 10 and x = 2: 2 + 2y = 10 → y = 4 → (2, 4).",
    "Rectangle constraint: 1 ≤ x ≤ 5 and 2 ≤ y ≤ 4 forms a closed 4×2 rectangle with corners (1,2), (5,2), (5,4), (1,4).",
    "Reject a spurious corner: the lines x = 0 and 2x + y = 8 meet at (0, 8), but (0, 8) fails x + y ≤ 6 (8 > 6), so it is not a corner point.",
    "Bounded region from x ≥ 0, y ≥ 0, x + y ≤ 4: corners (0,0), (4,0), (0,4); the region is a triangle in Quadrant I.",
    "Solid vs. dashed: 2x + y ≤ 5 uses a solid line, so (1, 3) is in the solution (2 + 3 = 5 ≤ 5 ✓); 2x + y < 5 uses a dashed line, so (1, 3) is NOT in the solution.",
    "Unbounded region: x ≥ 1 and y ≥ 2 has a corner point (1, 2) but extends infinitely up and to the right.",
    "Empty region from contradictory bounds: x ≥ 5 and x ≤ 3 cannot both hold, so the system has no solution.",
    "Point on the boundary of a system: (3, 2) satisfies 2x + y ≤ 8 with equality, and also satisfies x + y ≤ 6, x ≥ 0, y ≥ 0, so it is feasible.",
  ],
};

export default topic;