// filename: graphing-linear-equations-and-inequalities.ts

const topic = {
  id: "graphing-linear-equations-and-inequalities",
  title: "Graphing Linear Equations and Inequalities",
  summary:
    "Plot points in the Cartesian plane, find slope and intercepts, graph linear equations in slope-intercept and standard forms, and shade half-planes for linear inequalities.",
  details: `
Visualizing algebraic relationships on the Cartesian coordinate plane connects equations to geometry. A linear equation in two variables forms a straight line, while a linear inequality in two variables represents an entire shaded region (a half-plane). This connection between algebra and geometry is one of the most powerful ideas in all of mathematics. It was pioneered by René Descartes in the 17th century, who realized that every algebraic equation corresponds to a geometric curve, and every geometric curve corresponds to an algebraic equation. This insight now called analytic geometry unified two previously separate branches of mathematics and laid the foundation for calculus, physics, engineering, and computer graphics. Linear equations are the simplest and most important family of equations in this framework: they produce straight lines, they model constant rates of change, and they are the building blocks for more complex functions. Linear inequalities extend this idea to regions, allowing us to model constraints, feasible regions, and optimization problems. Understanding how to graph linear equations and inequalities is therefore essential for algebra, geometry, statistics, economics, and operations research. This topic covers the Cartesian plane and intercepts, slope and the various forms of a linear equation, and the three-step procedure for graphing linear inequalities in two variables.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CARTESIAN PLANE AND INTERCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Ordered Pair (x, y): x is the horizontal coordinate; y is the vertical coordinate. The origin is (0, 0).

The Cartesian plane is a two-dimensional surface formed by two perpendicular number lines: the horizontal x-axis and the vertical y-axis. The point where the axes intersect is called the origin, denoted (0, 0). Every point in the plane is identified by an ordered pair (x, y), where x tells you how far to move horizontally from the origin and y tells you how far to move vertically. The order matters: (3, 5) is a different point from (5, 3). This ordered-pair convention is what makes the Cartesian plane such a precise tool for representing relationships between two quantities. The plane is divided into four quadrants by the axes: Quadrant I (x > 0, y > 0), Quadrant II (x < 0, y > 0), Quadrant III (x < 0, y < 0), and Quadrant IV (x > 0, y < 0). These quadrants are labeled counterclockwise starting from the upper right, and they are used to describe the location of points and the behavior of graphs.

The Cartesian plane is not just a convenient way to draw pictures it is a fundamental mathematical structure. It allows us to translate algebraic equations into geometric shapes, and geometric shapes into algebraic equations. This two-way translation is the essence of analytic geometry, and it is the foundation for graphing functions, solving systems of equations, and understanding conic sections. The ability to plot points and interpret their positions is the first step toward mastering this structure. For example, the point (2, 3) is in Quadrant I because both coordinates are positive; the point (-1, 4) is in Quadrant II because x is negative and y is positive; the point (-5, -2) is in Quadrant III because both are negative; and the point (4, -1) is in Quadrant IV because x is positive and y is negative. Understanding which quadrant a point is in helps you visualize its location and interpret its meaning in context.

• x-intercept: Point where the line crosses the x-axis. Set y = 0 and solve for x → (x, 0).
• y-intercept: Point where the line crosses the y-axis. Set x = 0 and solve for y → (0, y).

Intercepts are the points where a graph crosses the axes. They are among the most important features of a line because they are easy to compute and they give you two points that determine the line uniquely. The x-intercept is the point where the line crosses the x-axis; at this point, the y-coordinate is 0, so you find it by setting y = 0 in the equation and solving for x. The y-intercept is the point where the line crosses the y-axis; at this point, the x-coordinate is 0, so you find it by setting x = 0 and solving for y. Once you have both intercepts, you can draw the line by plotting them and connecting them with a straight edge. This is one of the simplest and most reliable ways to graph a linear equation.

The intercepts have important interpretations in real-world contexts. In a cost function, the y-intercept represents the fixed cost (the cost when zero units are produced), and the x-intercept represents the break-even point (the number of units needed to cover the fixed cost). In a distance-time graph, the y-intercept represents the starting distance, and the x-intercept represents the time when the distance is zero. In an economic model, the intercepts often represent threshold values or starting conditions. Understanding what the intercepts mean in context is therefore just as important as computing them correctly.

Worked Example 1: Find the intercepts of 2x + 3y = 12.
• x-intercept (set y = 0): 2x = 12 → x = 6 → (6, 0).
• y-intercept (set x = 0): 3y = 12 → y = 4 → (0, 4).
Plot (6, 0) and (0, 4) and draw the line through them.

This example shows how to find both intercepts from a linear equation in standard form. To find the x-intercept, we set y = 0 and solve for x: 2x + 3(0) = 12, so 2x = 12, giving x = 6. The x-intercept is (6, 0). To find the y-intercept, we set x = 0 and solve for y: 2(0) + 3y = 12, so 3y = 12, giving y = 4. The y-intercept is (0, 4). Plotting these two points and drawing a line through them gives the graph of the equation. This is the "intercept method" for graphing linear equations, and it is often faster than making a table of values, especially when the intercepts are integers.

A common mistake is to mix up the x-intercept and y-intercept. Remember: the x-intercept is where the line crosses the x-axis, so y = 0 there. The y-intercept is where the line crosses the y-axis, so x = 0 there. Another common mistake is to forget to write the intercept as an ordered pair the x-intercept is (6, 0), not just 6, and the y-intercept is (0, 4), not just 4. Writing intercepts as ordered pairs is the standard convention, and it helps you plot them correctly on the Cartesian plane.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SLOPE AND FORMS OF LINEAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope m of a line passing through (x₁, y₁) and (x₂, y₂) measures its steepness ("rise over run"):
  m = (y₂ - y₁) / (x₂ - x₁)   (for x₂ ≠ x₁)

Slope is one of the most important concepts in algebra and calculus. It measures how steep a line is and in which direction it is going. The formula for slope is the change in y divided by the change in x between any two points on the line. This ratio is sometimes called "rise over run" the vertical change (rise) divided by the horizontal change (run). The slope of a line is constant: no matter which two points you choose on the line, you get the same value of m. This is what makes a line "straight" it has a constant rate of change. The slope is the single most important feature of a line because it determines the line's direction and steepness, and it appears in the equation of the line in slope-intercept form.

The interpretation of slope depends on the context. In a distance-time graph, the slope is the speed (distance per unit time). In a cost-revenue graph, the slope is the marginal cost or marginal revenue (cost or revenue per additional unit). In a temperature-time graph, the slope is the rate of heating or cooling. In a population-time graph, the slope is the growth rate. In each case, the slope tells you how quickly the dependent variable changes as the independent variable increases by 1. This is why slope is such a fundamental concept it is the mathematical expression of "rate of change," which is the central idea of calculus.

• m > 0: Line rises from left to right.
• m < 0: Line falls from left to right.
• m = 0: Horizontal line (y = c).
• m is undefined: Vertical line (x = c).

The sign and magnitude of the slope tell you the behavior of the line. A positive slope means the line goes up as you move to the right the dependent variable increases as the independent variable increases. A negative slope means the line goes down as you move to the right the dependent variable decreases as the independent variable increases. A slope of zero means the line is horizontal the dependent variable does not change as the independent variable changes. An undefined slope means the line is vertical the independent variable is constant while the dependent variable can take any value. These four cases cover all possible lines, and identifying which case applies is the first step in understanding a line's behavior.

Key Forms of a Line:
1. Slope-Intercept Form: y = mx + b  (slope = m, y-intercept = (0, b))
2. Point-Slope Form: y - y₁ = m(x - x₁)
3. Standard Form: Ax + By = C

Each form of a linear equation has its own advantages and uses. The slope-intercept form is the most intuitive for graphing, because it gives you the slope and y-intercept directly. The point-slope form is the most convenient when you know a point on the line and the slope it lets you write the equation immediately without solving for b. The standard form is the most symmetric and is often used in systems of equations and in linear programming. Converting between these forms is a standard algebra skill, and it is useful for solving a wide range of problems. For example, to convert from standard form to slope-intercept form, you solve for y: Ax + By = C → By = -Ax + C → y = (-A/B)x + C/B. To convert from point-slope form to slope-intercept form, you distribute and solve for y: y - y₁ = m(x - x₁) → y = mx - mx₁ + y₁ → y = mx + (y₁ - mx₁). These conversions are straightforward but require careful algebra.

Parallel and Perpendicular Lines:
• Parallel lines have EQUAL slopes: m₁ = m₂.
• Perpendicular lines have NEGATIVE RECIPROCAL slopes: m₁ · m₂ = -1 (i.e., m₂ = -1/m₁).

The relationships between parallel and perpendicular lines are among the most useful applications of slope. Parallel lines never intersect, which means they have the same steepness they have equal slopes. Perpendicular lines intersect at right angles, which means their slopes are negative reciprocals of each other their product is -1. For example, if one line has slope 2, a parallel line has slope 2, and a perpendicular line has slope -1/2. These relationships are used constantly in geometry, in coordinate proofs, and in optimization problems. They also have practical applications: in construction, in computer graphics, and in navigation, where parallel and perpendicular lines are used to represent walls, roads, and coordinate systems.

Worked Example 2: Graph y = (-2/3)x + 4.
• Start at the y-intercept (0, 4).
• From (0, 4), use slope m = -2/3: go DOWN 2 units and RIGHT 3 units to (3, 2).
• Draw the line through (0, 4) and (3, 2).

This example shows how to graph a line using the slope-intercept form. The equation y = (-2/3)x + 4 tells us that the slope is -2/3 and the y-intercept is (0, 4). We start by plotting the y-intercept at (0, 4). Then, using the slope, we move down 2 units and right 3 units to find another point: (0 + 3, 4 - 2) = (3, 2). We can repeat this process to find more points if needed for example, another move down 2 and right 3 gives (6, 0), which happens to be the x-intercept. Finally, we draw a straight line through the points. This "rise over run" method is the fastest way to graph a line in slope-intercept form, and it works for any slope.

A common mistake when graphing with slope is to move in the wrong direction. Remember: a negative slope means the line goes down as you move right (or up as you move left). So for m = -2/3, you can go down 2 and right 3, or up 2 and left 3 both give points on the line. Another common mistake is to confuse the slope and the y-intercept. In y = mx + b, m is the slope and b is the y-intercept. The y-intercept is the point (0, b), not just b. So for y = (-2/3)x + 4, the y-intercept is (0, 4), not (0, -2/3). Keeping these distinctions straight will help you graph accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GRAPHING LINEAR INEQUALITIES IN TWO VARIABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inequality such as Ax + By < C or y ≥ mx + b divides the plane into two half-planes separated by a boundary line.

Graphing a linear inequality is similar to graphing a linear equation, but with two important additions: the boundary line may be dashed or solid, and one side of the line must be shaded. The boundary line is the line you get by replacing the inequality sign with an equals sign. The shaded region represents all the points that satisfy the inequality. Together, the boundary line and the shaded region form the graph of the inequality a half-plane (or, if the boundary is included, a closed half-plane). This is a fundamentally different kind of graph from a line: a line represents a set of points that satisfy an equation, while a half-plane represents a set of points that satisfy an inequality. Understanding this distinction is essential for working with inequalities and for solving optimization problems.

Three-Step Graphing Procedure:
1. Graph the boundary line (replace the inequality sign with =):
   • Use a SOLID line for ≤ or ≥ (boundary points are included).
   • Use a DASHED line for < or > (boundary points are NOT included).
2. Choose a test point not on the line (usually (0, 0) if the line doesn't pass through the origin).
3. Substitute the test point into the original inequality:
   • If TRUE: shade the half-plane containing the test point.
   • If FALSE: shade the opposite half-plane.

The three-step procedure is systematic and reliable. The first step is to graph the boundary line, which is the line that separates the two half-planes. The choice of solid or dashed line is important: a solid line indicates that the points on the line satisfy the inequality (used for ≤ and ≥), while a dashed line indicates that they do not (used for < and >). The second step is to choose a test point a point that is not on the boundary line. The origin (0, 0) is usually the easiest choice, unless the line passes through the origin, in which case you should choose a different point like (1, 0) or (0, 1). The third step is to substitute the test point into the inequality and check whether the result is true or false. If it is true, the half-plane containing the test point is the solution region, so you shade that side. If it is false, you shade the opposite side. This procedure works for any linear inequality in two variables, no matter how complex the coefficients are.

Worked Example 3: Graph 2x - y < 4.
Step 1: Boundary line is 2x - y = 4 (or y = 2x - 4). Draw it DASHED because the sign is <.
Step 2: Test (0, 0): 2(0) - 0 < 4 → 0 < 4, which is TRUE!
Step 3: Shade the side of the dashed line that contains (0, 0).

This example shows the three-step procedure in action. First, we graph the boundary line 2x - y = 4, which can be rewritten as y = 2x - 4. We draw it as a dashed line because the inequality is strict (<), meaning points on the line are not part of the solution. Second, we test the origin (0, 0): substituting x = 0 and y = 0 into 2x - y < 4 gives 0 < 4, which is true. Third, we shade the side of the line that contains the origin the region below the line (since the origin is below it). The shaded region represents all the points (x, y) that satisfy the inequality. This is the complete graph of the inequality.

A common mistake is to forget to shade the correct side. Always test a point do not guess. Another common mistake is to use the wrong type of boundary line: remember, ≤ and ≥ mean solid (boundary included), while < and > mean dashed (boundary excluded). A third common mistake is to shade the wrong half-plane when the test point is on the line. If the test point is on the line, it is not a valid test point choose a different point. Following the three-step procedure carefully will help you avoid these mistakes and graph inequalities accurately.

Linear inequalities have many important applications. In economics, they represent budget constraints and production possibilities. In operations research, they define the feasible region in linear programming problems. In statistics, they describe confidence intervals and hypothesis tests. In everyday life, they model situations with limits "you can spend at most $50," "the temperature must be between 60° and 80°," "the speed limit is 65 mph." Understanding how to graph and interpret linear inequalities is therefore essential for solving real-world problems and for understanding the mathematics of optimization and decision-making.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Slope m = (y₂ - y₁)/(x₂ - x₁); y = mx + b gives slope m and y-intercept (0, b). The slope is the rate of change of the line, and it appears in the slope-intercept form. It is the single most important feature of a line because it determines its direction and steepness.

• Horizontal lines are y = c (m = 0); vertical lines are x = c (m undefined). These are the two special cases of linear equations. Horizontal lines have zero slope because they do not rise or fall; vertical lines have undefined slope because the change in x is zero, which would require division by zero in the slope formula.

• For inequalities: ≤, ≥ use a solid line; <, > use a dashed line; use a test point like (0, 0) to determine which side to shade. This is the three-step procedure for graphing linear inequalities. The boundary line separates the plane into two half-planes, and the test point tells you which half-plane contains the solutions.

• The x-intercept is found by setting y = 0; the y-intercept is found by setting x = 0. Intercepts are the points where the line crosses the axes. They are easy to compute and give you two points that determine the line, making them a convenient way to graph a linear equation.

• Parallel lines have equal slopes (m₁ = m₂); perpendicular lines have negative reciprocal slopes (m₁ · m₂ = -1). These relationships are essential for coordinate geometry, for solving problems involving parallel and perpendicular lines, and for applications in construction, graphics, and navigation.

• The slope-intercept form y = mx + b is the most convenient form for graphing. It gives you the slope and y-intercept directly, so you can plot the intercept and use the slope to find another point. The point-slope form y - y₁ = m(x - x₁) is useful when you know a point and the slope. The standard form Ax + By = C is useful for systems of equations and linear programming.

• Linear equations and inequalities are the foundation of analytic geometry. They connect algebra to geometry, and they are the building blocks for more complex functions, systems of equations, and optimization problems. Mastering them is essential for further study in algebra, geometry, calculus, and applied mathematics.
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