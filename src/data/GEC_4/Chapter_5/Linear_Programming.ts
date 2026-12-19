// filename: linear-programming.ts

const topic = {
  id: "linear-programming",
  title: "Linear Programming",
  summary:
    "Formulate linear programming models with objective functions and constraints, and use the Corner Point Theorem to find optimal maximum or minimum values.",
  details: `
Linear programming (LP) is a powerful optimization technique used in business, logistics, manufacturing, and economics to maximize profit or minimize cost subject to limited resources. It is one of the most successful applications of mathematics to the real world linear programming models are used every day to schedule airline crews, plan production runs, allocate advertising budgets, route delivery trucks, and manage investment portfolios. The field was developed in the 1940s by George Dantzig, who invented the simplex method for solving LP problems, and it has since become a cornerstone of operations research and management science. The central idea of linear programming is simple but profound: many real-world decisions involve choosing how much of several activities to undertake (how many units of each product to make, how many acres of each crop to plant, how many hours to assign to each task) in order to optimize some objective (maximize profit, minimize cost, maximize output) subject to constraints (limited labor, limited materials, limited budget). When the objective and the constraints are linear, the problem has a beautiful geometric structure that makes it solvable. The key insight the Corner Point Theorem is that the optimal solution always occurs at a vertex of the feasible region, which reduces an infinite search problem to a finite one. This topic covers the components of a linear programming problem, the Corner Point Theorem and the graphical method for solving LP problems, and a detailed worked application showing how to maximize profit subject to resource constraints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. COMPONENTS OF A LINEAR PROGRAMMING PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every linear programming problem has four components: decision variables, an objective function, constraints, and a feasible region. Understanding each component is essential for formulating and solving LP problems correctly. The art of linear programming lies in translating a real-world situation into these four components once the model is set up correctly, the solution follows from the geometry of the feasible region.

1. Decision Variables: Quantities you control (e.g., x = units of Product A, y = units of Product B).

Decision variables are the quantities you are trying to determine the "levers" you can adjust to optimize the objective. In a production problem, they might be the number of units of each product to manufacture. In a diet problem, they might be the number of servings of each food to include. In a transportation problem, they might be the number of units shipped from each warehouse to each destination. The decision variables are the unknowns of the problem, and the goal of linear programming is to find the values of these variables that optimize the objective while satisfying all the constraints. Choosing the right decision variables is the first and most important step in formulating an LP model if you choose the wrong variables, the rest of the model will not make sense.

Decision variables are usually denoted by letters like x, y, z, or by subscripted letters like x₁, x₂, x₃. They are always non-negative in most LP problems, because you cannot produce a negative number of products or assign a negative number of hours. These non-negativity constraints (x ≥ 0, y ≥ 0) are typically stated explicitly and are essential for defining the feasible region.

2. Objective Function: A linear expression to maximize or minimize, typically written as:
     Z = ax + by   (or P = ax + by for profit, C = ax + by for cost).

The objective function is the quantity you want to optimize the "score" you are trying to maximize or minimize. In a business context, it is usually profit (to be maximized) or cost (to be minimized). In a manufacturing context, it might be production output (to be maximized) or waste (to be minimized). In a scheduling context, it might be the total time to complete a set of tasks (to be minimized). The objective function is always a linear expression in the decision variables, which means it has the form Z = ax + by + cz + ..., where a, b, c are constants (the coefficients) and x, y, z are the decision variables. The coefficients represent the "value" or "cost" of each unit of the corresponding decision variable.

The goal of linear programming is to find the values of the decision variables that make the objective function as large as possible (maximization) or as small as possible (minimization), while satisfying all the constraints. The objective function and the constraints together define the LP problem, and the solution is the optimal value of the objective function together with the values of the decision variables that achieve it. The linearity of the objective function is what makes the problem tractable if the objective were nonlinear, the problem would be much harder (and would fall into the realm of nonlinear programming, which is a different and more complex field).

3. Constraints: A system of linear inequalities representing limits on resources, time, budget, or demand, usually including non-negativity constraints x ≥ 0, y ≥ 0.

Constraints are the restrictions that limit what values the decision variables can take. They represent the real-world limitations of the problem the amount of labor available, the amount of raw material on hand, the capacity of a machine, the budget for a project, the minimum level of demand that must be met, and so on. Constraints are always expressed as linear inequalities (or occasionally linear equations), such as 2x + y ≤ 18 (baking time limit), 2x + 3y ≤ 24 (frosting limit), or x + y ≥ 10 (minimum production requirement). Each constraint defines a half-plane in the (x, y) plane, and the feasible region is the intersection of all these half-planes.

The non-negativity constraints x ≥ 0, y ≥ 0 are almost always included in LP problems, because negative quantities usually do not make sense. For example, you cannot produce a negative number of cakes, and you cannot assign a negative number of hours to a task. The non-negativity constraints restrict the feasible region to the first quadrant (or the non-negative orthant in higher dimensions), which simplifies the geometry of the problem.

Constraints can be of three types: "≤" (less than or equal to, representing a maximum limit), "≥" (greater than or equal to, representing a minimum requirement), or "=" (exactly equal, representing a precise balance). In practice, most constraints are inequalities, because real-world limits are usually upper or lower bounds rather than exact equalities. The inequalities define a feasible region, and the goal is to find the point in that region that optimizes the objective function.

4. Feasible Region: The set of all points (x, y) satisfying every constraint.

The feasible region is the set of all possible solutions to the LP problem the points (x, y) that satisfy every constraint simultaneously. Geometrically, it is the intersection of all the half-planes defined by the constraints, along with the non-negativity constraints. The feasible region is always a convex polygon (or polyhedron in higher dimensions), which means that any line segment connecting two points in the region lies entirely within the region. This convexity is a crucial property it is what guarantees that the optimal solution occurs at a corner point (vertex) of the region, which is the subject of the Corner Point Theorem.

The feasible region can be empty (if the constraints are contradictory), bounded (if it is enclosed by the constraints), or unbounded (if it extends infinitely in some direction). An empty feasible region means the problem has no solution there is no way to satisfy all the constraints. A bounded feasible region guarantees that both maximization and minimization problems have optimal solutions. An unbounded feasible region may or may not have optimal solutions, depending on the direction of the objective function it is possible for the objective function to increase without bound on an unbounded region, in which case the problem has no finite maximum.

The feasible region is the central object in linear programming. Every LP problem is really a question about the feasible region: "What point in this region optimizes the objective function?" The geometry of the region its shape, its vertices, its edges determines the answer. This is why linear programming is often taught as a graphing topic: the feasible region is a geometric object, and the solution is a geometric property of that object. Understanding the feasible region visually is the key to understanding linear programming.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CORNER POINT (FUNDAMENTAL) THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Fundamental Theorem of Linear Programming:
If a linear objective function Z = ax + by has a maximum or minimum value on a non-empty feasible region, that optimal value MUST occur at one (or more) of the CORNER POINTS (vertices) of the feasible region.

The Corner Point Theorem is the theoretical heart of linear programming. It says that you do not need to check every point in the feasible region to find the optimal solution you only need to check the corner points (vertices). This reduces an infinite search problem (there are infinitely many points in the feasible region) to a finite one (there are only finitely many corner points). The theorem is what makes linear programming computationally feasible: even for problems with thousands of variables and constraints, the optimal solution can be found by checking a finite (though possibly large) set of vertices.

The intuition behind the theorem is geometric. The objective function Z = ax + by represents a family of parallel lines (called "level curves" or "iso-profit lines") for different values of Z. As Z increases (for maximization), the line moves in a particular direction, and the goal is to push it as far as possible while still touching the feasible region. The farthest the line can go is when it just touches the region at a boundary point and because the region is a convex polygon, the last point of contact must be a corner (or an entire edge, if the line is parallel to an edge). This geometric argument is the essence of the proof: the maximum (or minimum) of a linear function over a convex polygon always occurs at a vertex.

(If two adjacent corner points give the same optimal value, then every point on the line segment connecting them also gives that optimal value.)

This parenthetical remark is important: the optimal solution does not always occur at a unique corner point. If the objective function is parallel to one of the edges of the feasible region, then every point on that edge gives the same optimal value. In this case, the problem has multiple optimal solutions any point on the edge is optimal. This situation is common in practice, and it is not a problem it just means there are many ways to achieve the same optimal outcome. The theorem still holds: the optimal value occurs at corner points (at least two of them), even though the optimal solution is not unique.

Five-Step Graphical Method:
1. Define decision variables, objective function, and constraints.
2. Graph the system of constraints to identify the feasible region.
3. Find the coordinates of all corner points of the feasible region.
4. Evaluate the objective function Z = ax + by at each corner point.
5. Select the largest value (for maximization) or smallest value (for minimization).

The five-step graphical method is the practical procedure for solving LP problems with two decision variables. Each step is essential, and skipping a step can lead to errors.

Step 1 is the formulation step: you read the problem, identify the decision variables, write the objective function, and write down all the constraints. This is often the hardest step, because it requires translating a verbal description into a mathematical model. The key is to identify what you are trying to optimize (the objective) and what limits you (the constraints), and to express both in terms of the decision variables.

Step 2 is the graphing step: you graph each constraint as a line (by finding its intercepts or by rewriting it in slope-intercept form) and shade the half-plane that satisfies the inequality. The intersection of all the shaded half-planes is the feasible region. This step requires careful graphing, because errors in the graph lead to errors in the corner points and hence in the final answer.

Step 3 is the corner point step: you find the coordinates of every vertex of the feasible region. Each vertex is either an intercept of one of the constraint lines or an intersection of two constraint lines. You find the intersections by solving systems of two equations (the two lines that meet at the vertex). You must also check that each candidate point satisfies all the other constraints if it does not, it is not actually a corner point of the feasible region and should be discarded.

Step 4 is the evaluation step: you plug the coordinates of each corner point into the objective function and compute the value of Z. This gives you the objective value at each vertex.

Step 5 is the selection step: you compare the values from Step 4 and choose the largest (for maximization) or smallest (for minimization). The corner point that gives the optimal value is the optimal solution, and the optimal value is the value of the objective function at that point.

The five-step method is simple and reliable, and it works for any two-variable LP problem. The main challenges are accurate graphing (Step 2), careful calculation of the corner points (Step 3), and correct evaluation of the objective function (Step 4). With practice, these steps become routine, and you can solve LP problems quickly and accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED APPLICATION EXAMPLE (MAXIMIZING PROFIT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A bakery makes cakes (x) and pies (y).
• Profit: $12 per cake and $8 per pie → Maximize P = 12x + 8y.
• Baking time limit (at most 18 hours): 2x + y ≤ 18.
• Frosting/prep limit (at most 24 hours): 2x + 3y ≤ 24.
• Non-negativity: x ≥ 0, y ≥ 0.

This problem is a classic example of a production planning LP. The bakery has two products (cakes and pies), each of which requires time on two resources (baking and frosting/prep). The bakery wants to maximize profit, but it is limited by the available time on each resource. The decision variables are x (number of cakes) and y (number of pies). The objective function is P = 12x + 8y, which represents the total profit from making x cakes and y pies. The constraints represent the resource limitations: 2x + y ≤ 18 (baking time), 2x + 3y ≤ 24 (frosting/prep time), and x ≥ 0, y ≥ 0 (non-negativity).

The constraint 2x + y ≤ 18 says that each cake requires 2 hours of baking and each pie requires 1 hour of baking, and the total baking time available is 18 hours. The constraint 2x + 3y ≤ 24 says that each cake requires 2 hours of frosting/prep and each pie requires 3 hours of frosting/prep, and the total frosting/prep time available is 24 hours. These constraints are linear, which is what makes the problem an LP problem. The non-negativity constraints reflect the fact that the bakery cannot make a negative number of cakes or pies.

Step 1: Find the corner points of the feasible region:
  • (0, 0)
  • y-intercept of 2x + 3y = 24: (0, 8)
  • x-intercept of 2x + y = 18: (9, 0)
  • Intersection of 2x + y = 18 and 2x + 3y = 24:
    Subtract Eq. 1 from Eq. 2: 2y = 6 → y = 3.
    Substitute y = 3: 2x + 3 = 18 → 2x = 15 → x = 7.5.
    Corner point: (7.5, 3).

This step finds the corner points of the feasible region. The origin (0, 0) is always a corner point when the non-negativity constraints are present. The y-intercept of the second constraint line is (0, 8), which is found by setting x = 0 in 2x + 3y = 24, giving 3y = 24, so y = 8. The x-intercept of the first constraint line is (9, 0), which is found by setting y = 0 in 2x + y = 18, giving 2x = 18, so x = 9. The intersection of the two constraint lines is found by solving the system 2x + y = 18 and 2x + 3y = 24 simultaneously. Subtracting the first equation from the second gives 2y = 6, so y = 3. Substituting y = 3 into the first equation gives 2x + 3 = 18, so 2x = 15, and x = 7.5. The corner point is (7.5, 3).

Note that the point (0, 8) is the y-intercept of the second constraint, but we must check that it satisfies the first constraint: 2(0) + 8 = 8 ≤ 18, which is true, so (0, 8) is a valid corner point. Similarly, (9, 0) is the x-intercept of the first constraint, and we must check that it satisfies the second: 2(9) + 3(0) = 18 ≤ 24, which is true, so (9, 0) is a valid corner point. This check is essential not every intersection of two constraint lines is a corner point of the feasible region; only those that satisfy all the constraints are.

Step 2: Evaluate P = 12x + 8y at each corner point:
  • At (0, 0): P = 12(0) + 8(0) = $0
  • At (0, 8): P = 12(0) + 8(8) = $64
  • At (9, 0): P = 12(9) + 8(0) = $108
  • At (7.5, 3): P = 12(7.5) + 8(3) = 90 + 24 = $114  ← MAXIMUM!

This step evaluates the objective function at each corner point. At the origin, the profit is $0 (no cakes, no pies). At (0, 8), the profit is $64 (0 cakes, 8 pies). At (9, 0), the profit is $108 (9 cakes, 0 pies). At (7.5, 3), the profit is $114 (7.5 cakes, 3 pies). The maximum profit is $114, achieved at (7.5, 3). This makes intuitive sense: the bakery should make some of both products to take advantage of the different resource requirements and maximize the total profit. The point (7.5, 3) uses all of both resources: 2(7.5) + 3 = 18 (all baking time) and 2(7.5) + 3(3) = 15 + 9 = 24 (all frosting time). So the solution is "tight" it uses every available resource, which is typical of optimal solutions in LP problems.

Conclusion: The bakery should make 7.5 cakes (or test nearest integer feasible points if whole cakes are required) and 3 pies for a maximum profit of $114.

The conclusion raises an important practical point: in real life, you often cannot make a fractional number of products you either make a whole cake or none at all. This means the true problem is an integer linear programming problem, which is harder to solve than a continuous LP problem. However, the LP solution (7.5, 3) gives an upper bound on the achievable profit, and the true integer solution will be close to it. To find the integer solution, you would test the nearby integer points that are feasible: (7, 3) gives P = 12(7) + 8(3) = 84 + 24 = $108, and (8, 2) gives P = 12(8) + 8(2) = 96 + 16 = $112. The maximum integer solution is (8, 2), giving $112. This is slightly less than the LP bound of $114, which is typical the integer solution is always at most the LP solution. The process of rounding and testing nearby integer points is a common heuristic for solving integer programming problems, although exact algorithms (like branch and bound) are needed for guaranteed optimality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Linear programming optimizes a linear objective function Z = ax + by subject to linear inequality constraints. The objective function represents the quantity to be maximized or minimized (profit, cost, output, etc.), and the constraints represent the limits on the decision variables (resources, time, budget, etc.).

• By the Corner Point Theorem, optimal values always occur at vertices of the feasible region. This reduces the search for the optimal solution from infinitely many points to a finite set of corner points, making the problem tractable.

• Always verify that every candidate intersection point satisfies ALL constraints before including it as a corner point. Not every intersection of two constraint lines is a corner point of the feasible region only those that satisfy every constraint are. This is a common source of errors, so always check.

• The five-step graphical method is: formulate, graph, find corner points, evaluate the objective function, and select the optimal value. Following this procedure systematically ensures that you do not miss any corner points and that you correctly identify the optimal solution.

• The feasible region is the intersection of all the half-planes defined by the constraints. It is always a convex polygon, which is why the Corner Point Theorem holds. An empty feasible region means no solution; an unbounded feasible region may or may not have an optimal solution, depending on the objective function.

• Multiple optimal solutions occur when the objective function is parallel to an edge of the feasible region. In this case, every point on that edge gives the same optimal value. This is not an error it just means there are many ways to achieve the same optimal outcome.

• Integer constraints often arise in practice. In real-world problems, decision variables are often required to be integers (you cannot make a fractional number of products). The LP solution gives an upper bound (for maximization) or lower bound (for minimization) on the true integer solution, and nearby integer points can be tested to find the best integer solution.

• Linear programming is one of the most widely used optimization techniques in business, logistics, manufacturing, and economics. It is the foundation for more advanced optimization methods (integer programming, nonlinear programming, dynamic programming), and it is a standard tool in operations research and management science.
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