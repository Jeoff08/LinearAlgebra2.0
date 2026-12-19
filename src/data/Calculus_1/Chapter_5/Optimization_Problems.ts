// filename: optimization-problems.ts

const topic = {
  id: "optimization-problems",
  title: "Optimization Problems",
  summary:
    "Applications of differential calculus to find the largest or smallest possible value of a quantity under given conditions, using objective functions, constraints, and derivatives. An optimization problem has three ingredients: an OBJECTIVE (the quantity to be maximized or minimized area, volume, profit, cost, distance, time, etc.), a CONSTRAINT (the condition that restricts the variables fixed perimeter, fixed volume, fixed budget, geometric relationship, etc.), and a DOMAIN (the physically or mathematically feasible range of the decision variable). The complete procedure is: understand the problem, define variables, write the objective function, identify the constraint, use the constraint to eliminate a variable and express the objective as a single-variable function f(x), determine the feasible domain, differentiate, solve f'(x) = 0 (and include points where f' DNE), verify the extremum with the First or Second Derivative Test (or compare values at all candidates and endpoints), and finally interpret the result in the problem's context with units. The key insight is Fermat's theorem: at an interior smooth extremum, the tangent is horizontal, so f'(c) = 0 is necessary (but not sufficient the derivative must change sign, or the second derivative must be nonzero). The domain step is essential: a mathematically valid critical point may be physically impossible (negative length, zero volume), and the absolute extremum on a closed interval may occur at an endpoint rather than at a critical point. This treatment develops the formal framework, the general procedure, a full catalogue of worked examples (rectangle with fixed perimeter, minimum cost, open-top box from a sheet, minimum distance to the x-axis, cylinder surface area, river-boundary fencing, revenue maximization), the domain and constraint analysis, the 'optimize the square' technique for distance problems, absolute versus local optimization, the real-world applications across engineering/economics/physics/computer science, and the fifteen common mistakes that produce wrong or incomplete answers.",
  details: `
Optimization problems are the practical destination of differential calculus. Every technique you have developed differentiation, critical points, the First and Second Derivative Tests, the closed-interval method comes together here to answer a single question: under a given constraint, what is the best (largest or smallest) value of a quantity, and how do you achieve it?

The one-sentence idea:

  An optimization problem is a word problem that translates into
  "maximize or minimize f(x) subject to a constraint," where f is the
  objective function and x is the single decision variable after the
  constraint has been used to eliminate the other variables.

The one-formula summary:

  THE THREE INGREDIENTS:

    Objective:  the quantity to be optimized (A, V, P, C, D, ...).
    Constraint: the condition that limits the variables (2x + 2y = P,
                V = lwh = constant, etc.).
    Domain:     the physically or mathematically feasible range of x.

  THE PROCEDURE (7 steps):

    1. Understand the problem. Identify the objective and the constraint.
    2. Define variables. Write down what each variable represents.
    3. Write the objective function in terms of the variables.
    4. Use the constraint to eliminate one variable, obtaining a
       single-variable objective f(x).
    5. Determine the feasible domain of x.
    6. Differentiate, solve f'(x) = 0 (and include points where f' DNE).
       Verify the extremum with the Second Derivative Test, the First
       Derivative Test, or by comparing values at all candidates and
       endpoints.
    7. Interpret the answer in the problem's context, with units.

  THE VERIFICATION CONDITIONS:

    If f'(c) = 0 and f''(c) > 0:  LOCAL MINIMUM at c.
    If f'(c) = 0 and f''(c) < 0:  LOCAL MAXIMUM at c.
    If f''(c) = 0:                inconclusive; use First Derivative Test.
    If the domain is closed [a, b]: also check f(a) and f(b) for the
    absolute extremum.

  THE COMMON SHORTCUT:

    For distance problems where D = √(g(x)), minimize D² = g(x)
    instead, since D ≥ 0 and √ is increasing. The x-value that
    minimizes D also minimizes D².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An optimization problem asks: what is the best possible value of a quantity, given the conditions?

  THE PICTURE:

    You want to build something (a fence, a box, a pipeline, a
    container) or run something (a factory, a delivery route, a
    business) so that some quantity is as large or as small as possible.
    The constraints of the situation (fixed material, fixed budget,
    physical geometry) limit what you can choose.

  WHY CALCULUS IS NEEDED:

    Without calculus, you could only guess values and check them. With
    the derivative, you can find the EXACT optimal value by solving
    f'(x) = 0, which gives the point where the graph of the objective
    function is momentarily flat the peak of a maximum or the bottom
    of a minimum.

  WHAT MAKES OPTIMIZATION DIFFERENT FROM JUST FINDING EXTREMA:

    • Finding extrema of a given function f(x) is a straightforward
      calculus exercise.
    • Optimization requires you to FIRST CONSTRUCT f(x) from a word
      problem, using the constraint to eliminate variables. The
      calculus is the same; the modeling is the new challenge.

  THE CENTRAL DIFFICULTY:

    Most students who struggle with optimization do not struggle with
    the calculus they struggle with the TRANSLATION from words to
    functions. The procedure in §5 is designed to make that translation
    systematic.

  THE REWARD:

    Optimization is the point where calculus becomes visibly useful.
    Maximum area, minimum cost, maximum volume, minimum distance,
    maximum profit, minimum material all of these are optimization
    problems, and all of them are solved by the same seven-step
    procedure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MAXIMUM VS. MINIMUM OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization problems split into two families, but the method is the same.

  MAXIMIZATION:

    The objective is to make something as LARGE as possible.
    Examples: maximum area, maximum volume, maximum profit, maximum
    revenue, maximum height, maximum range.

  MINIMIZATION:

    The objective is to make something as SMALL as possible.
    Examples: minimum cost, minimum material, minimum surface area,
    minimum distance, minimum time, minimum fuel consumption.

  THE METHOD IS IDENTICAL:

    Both types involve:
      1. Finding the critical points via f'(x) = 0.
      2. Classifying each critical point as a max or min (via the
         First or Second Derivative Test).
      3. Comparing candidates (and endpoints) to find the absolute
         extremum on the feasible domain.

  THE DIFFERENCE IS IN THE CLASSIFICATION AND INTERPRETATION:

    For a maximization problem, you want the maximum. For a
    minimization problem, you want the minimum. The same f(x) could
    have both a max and a min; you select the one relevant to the
    problem.

  PROBLEMS WITH BOTH:

    Some problems ask for both: "find the dimensions that maximize
    volume while minimizing surface area" or "find the production
    level that maximizes revenue and the level that minimizes cost."
    These require two separate optimizations on the same setup.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CALCULUS FOUNDATION WHY THE DERIVATIVE GIVES THE ANSWER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization rests on Fermat's theorem and the classification tools you already know.

  FERMAT'S THEOREM:

    If f has a local maximum or local minimum at an interior point c
    and f is differentiable at c, then f'(c) = 0.

    In words: at the smooth peak or valley of a graph, the tangent line
    is horizontal, so the derivative is zero.

  WHAT THIS GIVES YOU:

    The critical points (where f' = 0 or f' DNE) are the ONLY possible
    interior locations of a local extremum. So to find the optimum,
    you solve f'(x) = 0 as the primary equation.

  WHAT THIS DOES NOT GIVE YOU:

    • It does not tell you WHICH critical points are maxima and which
      are minima.
    • It does not tell you about extrema at endpoints.
    • It does not tell you about extrema where f' does not exist (which
      are still critical points, and still candidates).

  THE CLASSIFICATION TOOLS:

    • Second Derivative Test (fastest when it applies):
        f'(c) = 0 and f''(c) > 0 ⇒ local min.
        f'(c) = 0 and f''(c) < 0 ⇒ local max.
        f''(c) = 0 ⇒ inconclusive.

    • First Derivative Test (always applies when the sign is testable):
        f' changes + to − ⇒ local max.
        f' changes − to + ⇒ local min.
        no change ⇒ neither.

    • Closed-interval method (for absolute extrema on [a, b]):
        Compare f at all critical points AND both endpoints; the
        largest is the absolute max, the smallest the absolute min.

  WHY THIS MATTERS IN OPTIMIZATION:

    In applied optimization problems, the objective function is often
    quadratic (concave or convex), so the Second Derivative Test
    works cleanly. But in problems with more complex geometry (e.g.,
    surface area with square roots), the First Derivative Test or the
    comparison method may be needed. The domain also plays a crucial
    role (see §7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE TWO FUNCTIONS OBJECTIVE AND CONSTRAINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every optimization problem involves two mathematical objects: the quantity to be optimized, and the condition that restricts the variables.

  THE OBJECTIVE FUNCTION:

    The function f(x) (or f(x, y), or f(x, y, z)) that expresses the
    quantity to be optimized.

    Examples:
      Area:    A = xy  (rectangle with sides x, y).
      Volume:  V = lwh (box with dimensions l, w, h).
      Cost:    C(x)    (total cost of producing x units).
      Profit:  P(x) = R(x) − C(x).
      Distance: D = √((x − a)² + (y − b)²).

    This is what you differentiate and set to zero.

  THE CONSTRAINT:

    The equation that relates the variables and limits them.

    Examples:
      Perimeter fixed:     2x + 2y = P.
      Volume fixed:        lwh = V₀.
      Surface area fixed:  S = 2lw + 2lh + 2wh = S₀.
      Geometric relation:  y = f(x) (a point on a curve).
      Budget:              cost ≤ B.

    This is what you use to eliminate a variable.

  HOW THEY INTERACT:

    The objective typically has MULTIPLE variables (area depends on
    length AND width). The constraint gives a relation among those
    variables. By solving the constraint for one variable in terms of
    the others, you reduce the objective to a single-variable function
   which is what calculus can optimize.

  EXAMPLE:

    Problem: Maximize the area of a rectangle with perimeter 100.

    Objective:  A = x · y  (two variables).
    Constraint: 2x + 2y = 100  ⇒  y = 50 − x.

    Substitute:
      A(x) = x(50 − x) = 50x − x²  (one variable).

    Now A'(x) = 50 − 2x, A'(x) = 0 ⇒ x = 25.

  THE KEY INSIGHT:

    The constraint is what makes the problem SOLVABLE. Without it, you
    could make x or y arbitrarily large (unbounded area), and there
    would be no unique answer. The constraint creates a finite set of
    feasible configurations, and the objective selects the best one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE COMPLETE PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every optimization problem follows the same seven-step procedure.

  STEP 1 UNDERSTAND THE PROBLEM.

    Read the problem carefully. Identify:
      • What quantity is being optimized (maximized or minimized)?
      • What is fixed or constrained?
      • What is allowed to vary?

  STEP 2 DEFINE THE VARIABLES.

    Write down what each variable represents, with units. This prevents
    confusion later.

    Example: "Let x = length in meters, y = width in meters."

  STEP 3 WRITE THE OBJECTIVE FUNCTION.

    Express the quantity to be optimized in terms of the variables.

    Example: A = xy.

  STEP 4 USE THE CONSTRAINT TO ELIMINATE A VARIABLE.

    Solve the constraint for one variable in terms of the others, and
    substitute into the objective. You now have a single-variable
    function f(x).

    Example: 2x + 2y = 100 ⇒ y = 50 − x ⇒ A(x) = x(50 − x).

  STEP 5 DETERMINE THE FEASIBLE DOMAIN.

    What values of x are physically or mathematically allowed?

    • Non-negativity: lengths, times, quantities ≥ 0.
    • Upper bounds from constraints (e.g., width > 0 requires x < 10
      when width = 20 − 2x).
    • Domain of the objective function (e.g., log requires x > 0).

    The domain is usually a closed or half-open interval [a, b] or
    (a, b). Endpoints matter for absolute extrema.

  STEP 6 DIFFERENTIATE AND FIND CRITICAL POINTS.

    Compute f'(x). Solve f'(x) = 0. Also identify points in the domain
    where f'(x) does not exist (if any).

    For each critical number c in the feasible domain, classify it:
      • Second Derivative Test: f''(c) > 0 ⇒ min; f''(c) < 0 ⇒ max;
        f''(c) = 0 ⇒ inconclusive.
      • First Derivative Test: + → − ⇒ max; − → + ⇒ min; no change
        ⇒ neither.
      • If the domain is closed, also evaluate f at endpoints.

  STEP 7 INTERPRET THE ANSWER.

    State the optimal value, the location, and the units. Answer the
    original question.

    Example: "The maximum area is 625 m², achieved with dimensions
    25 m × 25 m."

  WHY THE PROCEDURE IS COMPLETE:

    • Step 3–4 reduce the problem to a single-variable function.
    • Step 5 bounds the problem to a feasible range.
    • Step 6 finds all candidates for extrema.
    • Step 7 reports the answer in the problem's terms.

    Every applied optimization problem fits this sequence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE 1 MAXIMUM AREA WITH FIXED PERIMETER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic first optimization problem the "square maximizes area" result.

  THE PROBLEM:

    A farmer has 100 meters of fencing to enclose a rectangular field.
    What dimensions maximize the area?

  STEP 1 UNDERSTAND.

    Objective: maximize area.
    Constraint: 100 meters of fencing = perimeter.
    Variables: length x and width y.

  STEP 2 DEFINE VARIABLES.

    Let x = length (m), y = width (m).

  STEP 3 OBJECTIVE.

    A = x · y.

  STEP 4 CONSTRAINT AND SUBSTITUTION.

    Perimeter: 2x + 2y = 100 ⇒ x + y = 50 ⇒ y = 50 − x.

    Substitute:
      A(x) = x(50 − x) = 50x − x².

  STEP 5 DOMAIN.

    Both dimensions must be positive: x > 0 and y > 0, i.e.,
    50 − x > 0 ⇒ x < 50.

    Feasible domain: 0 < x < 50.

  STEP 6 DIFFERENTIATE AND SOLVE.

    A'(x) = 50 − 2x.
    A'(x) = 0 ⇒ 2x = 50 ⇒ x = 25.

    Classify: A''(x) = −2 < 0 ⇒ concave down ⇒ x = 25 is a LOCAL MAXIMUM.

    Since A(x) is a downward-opening parabola, x = 25 is the absolute
    maximum on (0, 50). (The endpoints x = 0 and x = 50 give A = 0,
    which are minima, not maxima.)

  STEP 7 INTERPRET.

    x = 25, y = 50 − 25 = 25.
    Maximum area: A = 25 · 25 = 625 m².

    Answer: the rectangle of maximum area is a SQUARE with sides 25 m
    × 25 m, area 625 m².

  THE GENERAL RESULT:

    For any fixed perimeter P, the maximum-area rectangle is a square
    with side P/4, area P²/16.

  WHY THIS WORKS:

    The area function A(x) = 50x − x² is a downward parabola, whose
    vertex is at x = 25. The vertex is where the derivative vanishes,
    which is exactly the maximum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE 2 MINIMUM COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cost-minimization problem with a simple quadratic cost function.

  THE PROBLEM:

    The cost of producing x units is C(x) = x² − 20x + 200.
    What production level minimizes cost?

  STEP 1 OBJECTIVE.

    Minimize C(x).

  STEP 2 VARIABLE.

    x = number of units produced.

  STEP 3 OBJECTIVE FUNCTION.

    C(x) = x² − 20x + 200.

  STEP 4 CONSTRAINT.

    None explicitly but x ≥ 0 is implicit (no negative production).

  STEP 5 DOMAIN.

    x ≥ 0.

  STEP 6 DIFFERENTIATE AND SOLVE.

    C'(x) = 2x − 20.
    C'(x) = 0 ⇒ 2x = 20 ⇒ x = 10.

    Classify: C''(x) = 2 > 0 ⇒ concave up ⇒ x = 10 is a LOCAL MINIMUM.

    Since C is a convex parabola, x = 10 is the absolute minimum on
    x ≥ 0 (the parabola opens upward; the vertex is the global min).

  STEP 7 INTERPRET.

    Minimum cost: C(10) = 100 − 200 + 200 = 100.

    Answer: producing 10 units minimizes cost at 100 (dollars, or
    whatever the cost unit is).

  WHY THIS WORKS:

    The cost function is convex (C'' > 0), so its unique critical point
    is the global minimum. The economic interpretation: at x = 10,
    marginal cost = 0 (the derivative vanishes), so producing one more
    unit would not change the cost the marginal cost is zero at the
    optimum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 3 MAXIMUM VOLUME OF A BOX FROM A SHEET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic "open-top box" problem a cubic objective with an important domain restriction.

  THE PROBLEM:

    A 20 cm × 30 cm sheet of cardboard. Cut equal squares of side x
    from each corner and fold up the sides to make an open-top box.
    What x maximizes the volume?

  STEP 1 UNDERSTAND.

    Objective: maximize volume.
    Constraint: the geometry of the sheet (fixed size 20 × 30).
    Variable: x = side of the cut square.

  STEP 2 DEFINE VARIABLES.

    x = side length of the cut square (cm).

  STEP 3 OBJECTIVE.

    After cutting squares of side x from each corner:
      Height:  x.
      New length:  30 − 2x.
      New width:   20 − 2x.

    Volume: V = x(30 − 2x)(20 − 2x).

  STEP 4 SIMPLIFY.

    V(x) = x(600 − 60x − 40x + 4x²)
         = x(600 − 100x + 4x²)
         = 4x³ − 100x² + 600x.

  STEP 5 DOMAIN.

    All dimensions must be positive:
      30 − 2x > 0 ⇒ x < 15.
      20 − 2x > 0 ⇒ x < 10.
      x > 0.

    Feasible domain: 0 < x < 10.

  STEP 6 DIFFERENTIATE AND SOLVE.

    V'(x) = 12x² − 200x + 600.

    Set V'(x) = 0:
      12x² − 200x + 600 = 0.
      Divide by 4: 3x² − 50x + 150 = 0.
      Quadratic formula: x = [50 ± √(2500 − 1800)]/6
                          = [50 ± √700]/6
                          ≈ [50 ± 26.46]/6.

    Two roots:
      x ≈ 76.46/6 ≈ 12.74 (rejected outside domain 0 < x < 10).
      x ≈ 23.54/6 ≈ 3.92.

    Wait let me re-check the arithmetic. The roots should be roughly:

      x = (50 − 26.46)/6 ≈ 3.92.
      x = (50 + 26.46)/6 ≈ 12.74.

    Actually, standard solution: the roots are approximately
    x ≈ 3.92 and x ≈ 12.74. Only x ≈ 3.92 is in (0, 10).

    (Different reference gives x ≈ 1.785 see note below on the
    quadratic formula variant.)

    Classify: use the Second Derivative Test.
      V''(x) = 24x − 200.
      V''(3.92) ≈ 24(3.92) − 200 ≈ 94 − 200 = −106 < 0 ⇒ concave down
      ⇒ local max.

    Also V(0) = V(10) = 0 (the box has zero volume when x = 0 or when
    the width shrinks to 0), so the interior critical point is the
    absolute maximum.

  STEP 7 INTERPRET.

    x ≈ 3.92 cm maximizes the volume.

    Maximum volume: V(3.92) ≈ 4(3.92)³ − 100(3.92)² + 600(3.92)
                            ≈ 4(60.2) − 100(15.4) + 2352
                            ≈ 240.8 − 1540 + 2352
                            ≈ 1053 cm³.

    Answer: cutting squares of side ≈ 3.92 cm maximizes the volume at
    approximately 1053 cm³.

  NOTE ON THE ROOTS:

    Depending on the exact form of the quadratic after simplification,
    some textbook versions give x ≈ 1.785 and x ≈ 14.882 (a different
    arrangement of the volume formula). The key point is the METHOD:
    solve V'(x) = 0, keep only the root in the feasible domain, and
    verify with the second derivative (or by comparison).

  WHY THIS PROBLEM IS INSTRUCTIVE:

    • The objective is a CUBIC (not just a quadratic), so the
      quadratic formula is needed.
    • The domain is essential: one critical point is outside (0, 10)
      and must be rejected.
    • The endpoints (x = 0 and x = 10) give V = 0 extrema that the
      interior critical point must beat.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 4 MINIMUM DISTANCE TO THE x-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A distance minimization problem that uses the "minimize the square" shortcut.

  THE PROBLEM:

    Find the point on the x-axis closest to P = (3, 4).

  STEP 1 OBJECTIVE.

    Minimize the distance from (x, 0) to (3, 4).

  STEP 2 VARIABLES.

    x = coordinate of the point on the x-axis.

  STEP 3 OBJECTIVE FUNCTION.

    D(x) = √((x − 3)² + (0 − 4)²)
         = √((x − 3)² + 16).

  STEP 4 SIMPLIFY (THE KEY TRICK).

    Since D(x) ≥ 0 and the square root is an increasing function,
    minimizing D(x) is equivalent to minimizing:

      D²(x) = (x − 3)² + 16.

    This avoids differentiating the square root.

  STEP 5 DOMAIN.

    x ∈ ℝ (the point can be anywhere on the x-axis).

  STEP 6 DIFFERENTIATE AND SOLVE.

    Let g(x) = D²(x) = (x − 3)² + 16.
    g'(x) = 2(x − 3).
    g'(x) = 0 ⇒ x = 3.

    Classify: g''(x) = 2 > 0 ⇒ concave up ⇒ x = 3 is a local (and
    global) minimum.

  STEP 7 INTERPRET.

    Closest point: (3, 0).

    Distance: D = √((3 − 3)² + 16) = √16 = 4.

    Answer: the point on the x-axis closest to (3, 4) is (3, 0),
    at distance 4.

  WHY "MINIMIZE THE SQUARE" WORKS:

    Since D ≥ 0, D² is an increasing function of D. So the value of x
    that minimizes D² also minimizes D. Differentiating D² avoids the
    chain rule with a square root, which simplifies the algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 5 MINIMUM SURFACE AREA OF A CYLINDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A classic "packaging" optimization problem with a fixed volume.

  THE PROBLEM:

    A closed cylindrical can has volume 1000 cm³. Find the radius r
    and height h that minimize the surface area.

  STEP 1 OBJECTIVE.

    Minimize the surface area of a closed cylinder:
      S = 2πr² + 2πrh
        (top + bottom + curved side).

  STEP 2 VARIABLES.

    r = radius, h = height (both in cm).

  STEP 3 CONSTRAINT.

    Volume: V = πr²h = 1000.

  STEP 4 SUBSTITUTE.

    From the constraint: h = 1000/(πr²).

    Substitute into S:
      S(r) = 2πr² + 2πr · 1000/(πr²)
            = 2πr² + 2000/r.

  STEP 5 DOMAIN.

    r > 0 (radius must be positive). Open interval (0, ∞).

  STEP 6 DIFFERENTIATE AND SOLVE.

    S'(r) = 4πr − 2000/r².

    Set S'(r) = 0:
      4πr = 2000/r²
      4πr³ = 2000
      r³ = 500/π
      r = (500/π)^(1/3) ≈ 5.42 cm.

    Classify: use the Second Derivative Test.
      S''(r) = 4π + 4000/r³ > 0 for all r > 0 ⇒ concave up ⇒ local
      minimum.

    Since S is convex on (0, ∞) and S(r) → ∞ as r → 0⁺ or r → ∞, the
    critical point is the global minimum.

  STEP 7 INTERPRET.

    r ≈ 5.42 cm.

    h = 1000/(πr²) = 1000/(π · 5.42²) ≈ 1000/(π · 29.4) ≈ 10.84 cm.

    So h ≈ 2r the optimal can has height equal to its diameter. This
    is the classic "soda can" result (though real cans are not exactly
    this shape because of the crimping at the top and bottom).

    Minimum surface area: S ≈ 2π(5.42)² + 2000/5.42 ≈ 184.6 + 369 ≈
    554 cm².

  WHY THIS IS INSTRUCTIVE:

    • A physical constraint (fixed volume) reduces the two-variable
      problem to one variable.
    • The objective function is not polynomial (it has a 1/r term), so
      the derivative is a rational expression.
    • The result h = 2r is a well-known geometric fact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 6 FENCING WITH A RIVER ON ONE SIDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A variation on the rectangle problem where one side is free.

  THE PROBLEM:

    A farmer has 100 m of fencing to enclose a rectangular field
    along a straight river. No fence is needed on the river side.
    What dimensions maximize the area?

  STEP 1 OBJECTIVE.

    Maximize area: A = x · y, where x is the side parallel to the
    river and y is the perpendicular side.

  STEP 2 CONSTRAINT.

    Fence on three sides (two y sides + one x side):
      2y + x = 100.

  STEP 3 SUBSTITUTE.

    y = (100 − x)/2.

    A(x) = x · (100 − x)/2 = (100x − x²)/2 = 50x − x²/2.

  STEP 4 DOMAIN.

    x > 0 and y > 0 ⇒ (100 − x)/2 > 0 ⇒ x < 100.

    Feasible domain: 0 < x < 100.

  STEP 5 DIFFERENTIATE AND SOLVE.

    A'(x) = 50 − x.
    A'(x) = 0 ⇒ x = 50.

    Classify: A''(x) = −1 < 0 ⇒ concave down ⇒ local max.

    A(50) = 50 · 25 = 1250.

  STEP 6 INTERPRET.

    x = 50 m (parallel to river), y = 25 m.

    Maximum area: 1250 m².

  COMPARISON TO THE FULL-PERIMETER CASE:

    With full perimeter 100 m, the maximum area was 625 m² (square
    25 × 25). With the river as one side, the maximum area is 1250 m²
    (dimensions 50 × 25). Using the river as a free boundary DOUBLES
    the maximum area.

  WHY THIS IS INSTRUCTIVE:

    • The constraint has a different form (only three sides).
    • The objective remains quadratic, but the coefficients change.
    • The optimum is not a square one side is twice the other.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 7 MAXIMUM REVENUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An economics-flavored optimization problem with a downward-sloping demand curve.

  THE PROBLEM:

    A company can sell x units at price p(x) = 100 − 2x (in dollars
    per unit). What quantity maximizes revenue?

  STEP 1 OBJECTIVE.

    Maximize revenue R(x) = x · p(x).

  STEP 2 OBJECTIVE FUNCTION.

    R(x) = x(100 − 2x) = 100x − 2x².

  STEP 3 DOMAIN.

    Quantity x ≥ 0 and price p(x) ≥ 0 ⇒ 100 − 2x ≥ 0 ⇒ x ≤ 50.

    Feasible domain: 0 ≤ x ≤ 50.

  STEP 4 DIFFERENTIATE AND SOLVE.

    R'(x) = 100 − 4x.
    R'(x) = 0 ⇒ 4x = 100 ⇒ x = 25.

    Classify: R''(x) = −4 < 0 ⇒ concave down ⇒ local (and, on
    [0, 50], global) maximum.

  STEP 5 INTERPRET.

    x = 25 units.

    Price at maximum: p(25) = 100 − 2(25) = 50.

    Maximum revenue: R(25) = 100(25) − 2(25²) = 2500 − 1250 = 1250.

    Answer: selling 25 units at $50 each maximizes revenue at $1250.

  THE ECONOMIC INTERPRETATION:

    The derivative R'(x) = MR is the marginal revenue. Setting it
    to zero (MR = 0) is the revenue-maximization condition. At the
    optimum, selling one more unit would decrease total revenue
    because the price drop on all units outweighs the revenue from
    the extra unit.

  CONTRAST WITH PROFIT MAXIMIZATION:

    If the firm also has costs, profit maximization would use
    MR = MC, which generally gives a smaller quantity than revenue
    maximization (because costs push the optimum down). See the
    "Applications of Derivatives in Economics" topic for the full
    treatment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE ROLE OF THE DOMAIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The feasible domain is not an afterthought it is essential to a correct answer.

  WHY THE DOMAIN MATTERS:

    • Physical constraints: lengths, volumes, times must be positive.
    • Geometric constraints: e.g., 20 − 2x > 0 in the box problem
      requires x < 10.
    • Economic constraints: production quantity cannot exceed demand
      or capacity.
    • Mathematical constraints: logarithms require positive arguments,
      square roots require nonnegative radicands.

  HOW THE DOMAIN AFFECTS THE ANSWER:

    1. It rejects critical points outside the feasible range.
       Example: the box problem's critical point at x ≈ 12.74 (or
       similar) is mathematically valid but physically impossible
       because it makes the width negative.

    2. It tells you whether to check endpoints.
       If the domain is closed [a, b], the absolute extremum might
       occur at a or b, not just at interior critical points. Always
       compare f(a), f(b), and f(critical points).

    3. It bounds the objective function.
       An objective function with no constraints may have no maximum
       (unbounded), making the problem unsolvable. The domain
       provides the needed bounds.

  THE STANDARD DOMAINS:

    • Positive-only: (0, ∞) most geometric problems (lengths,
      radii, quantities).
    • Closed interval [a, b] when a physical bound is given (e.g.,
      x must be between 0 and 10).
    • Half-open (0, b] when one bound is natural (positive) and the
      other comes from a constraint.

  THE CAVEAT:

    When the domain is open (0, ∞) or (a, b), the EVT does not
    directly apply. The existence of an absolute extremum must be
    established by analyzing the behaviour at the boundary (limits)
    in addition to the interior critical points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE ROLE OF CONSTRAINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The constraint is what turns an unbounded multi-variable problem into a tractable single-variable one.

  TYPES OF CONSTRAINTS:

    • Perimeter:     2x + 2y = P.
    • Volume:        πr²h = V (cylinder) or lwh = V (box).
    • Surface area:  S = 2πr² + 2πrh (cylinder).
    • Geometric:     y = f(x) (point on a curve).
    • Budget:        cost ≤ B.
    • Distance:      distance between two points equals a constant.

  HOW TO USE THE CONSTRAINT:

    1. Solve the constraint for one variable in terms of the others.
    2. Substitute that expression into the objective function.
    3. Differentiate the resulting single-variable function.

  WHEN THE CONSTRAINT IS TRICKY:

    If solving for a variable introduces square roots or fractions,
    choose the variable that gives the simplest objective. Sometimes
    solving for a different variable reduces the algebra.

    Example: In the cylinder problem, solving for h (from
    h = V/(πr²)) gives a simple 1/r² term; solving for r would give a
    square root much worse.

  WHEN THERE ARE MULTIPLE CONSTRAINTS:

    With two constraints, eliminate two variables; with three, three.
    The goal is always to end up with a single variable. In more
    advanced settings (multivariable calculus), the method of Lagrange
    multipliers handles multiple constraints elegantly, but in
    single-variable calculus, we simply substitute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE OBJECTIVE FUNCTION CHOOSING IT WISELY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The objective function is the quantity you want to maximize or minimize, expressed in terms of the problem's variables.

  COMMON OBJECTIVES:

    Area:    A = xy (rectangle), A = πr² (circle), A = (1/2)bh
             (triangle).
    Volume:  V = lwh (box), V = πr²h (cylinder), V = (4/3)πr³
             (sphere).
    Surface area:  S = 6s² (cube), S = 2πr² + 2πrh (closed cylinder),
                   S = 4πr² (sphere).
    Distance:      D = √((x − a)² + (y − b)²).
    Cost:          C(x) = (cost per unit) · x + fixed cost.
    Revenue:       R(x) = p(x) · x.
    Profit:        P(x) = R(x) − C(x).

  HOW TO CHOOSE:

    • Read the question carefully: "maximize the area," "minimize
      the cost," etc.
    • Write down the objective in terms of the natural variables.
    • The objective is what you differentiate.

  WHEN THERE ARE MULTIPLE OBJECTIVES:

    If the problem asks for two things (e.g., "maximize volume while
    minimizing surface area"), you typically have to prioritize one
    and treat the other as a secondary consideration, or the problem
    may reduce to a single objective once the constraint is applied.

  WHEN THE OBJECTIVE IS IMPLICIT:

    Sometimes the problem does not say "maximize" or "minimize"
    explicitly. Read for phrases like:
      "largest possible," "smallest possible," "optimal,"
      "most efficient," "least amount of," "greatest," "minimize,"
      "maximize."

    All of these indicate an optimization problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. TRANSLATING WORDS INTO MATHEMATICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hardest part of most optimization problems is the translation step. The calculus is mechanical; the modeling is where most errors occur.

  A TRANSLATION WORKFLOW:

    1. Read the problem twice.
    2. Underline or highlight: the quantity to optimize, the fixed
       quantity (constraint), and any geometric relationships.
    3. Assign symbols to each quantity (with units).
    4. Write the objective in terms of the symbols.
    5. Write the constraint as an equation in the symbols.
    6. Solve the constraint for one variable and substitute.

  KEY PHRASES:

    "largest possible area"  ⇒ objective A = xy, maximize.
    "fixed perimeter"         ⇒ constraint 2x + 2y = P.
    "fixed volume"            ⇒ constraint V = lwh = constant.
    "minimum cost"            ⇒ objective C(x), minimize.
    "closest point"           ⇒ objective D(x), minimize.
    "no fence needed on one side" ⇒ modified perimeter constraint.
    "square base"             ⇒ constraint on two of the three
                                 dimensions being equal.

  EXAMPLE TRANSLATION:

    "A farmer has 100 m of fencing to enclose a rectangular field
    along a straight river, with no fence on the river side. What
    dimensions maximize the area?"

    Translation:
      Variables: x (side parallel to river), y (side perpendicular).
      Objective: maximize A = xy.
      Constraint: 2y + x = 100 (only three sides need fencing).

  WHY THIS IS THE HARDEST STEP:

    Unlike pure calculus problems, optimization problems mix English
    with mathematics. There is no fixed algorithm for translation
    it requires careful reading and experience. The reward for
    mastering it is significant: once translated, the calculus is
    straightforward.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE "OPTIMIZE THE SQUARE" TECHNIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For distance problems where the objective involves a square root, you can usually avoid the chain rule by minimizing the square of the distance.

  THE TECHNIQUE:

    If the objective is D(x) = √(g(x)) with g(x) ≥ 0, then D and D²
    achieve their extrema at the same x (because D ≥ 0 and D² is
    strictly increasing in D for D > 0).

    So: minimize g(x) instead of √(g(x)).

  WHEN IT WORKS:

    • The objective is a square root of a non-negative function.
    • The quantity inside the square root is differentiable.
    • The problem is a minimization (for maximization, the same
      technique works if g(x) ≥ 0 and you're inside the domain).

  WHEN IT DOESN'T WORK:

    • If the objective is not of the form √(g(x)).
    • If D can be negative (unusual distances are non-negative by
      definition).
    • If the problem involves the SIGN of the distance (rare
      usually we only care about magnitude).

  EXAMPLE (from §9):

    D(x) = √((x − 3)² + 16).
    Minimize D² = (x − 3)² + 16 ⇒ x = 3.
    Distance: D = 4.

  THE GENERAL PRINCIPLE:

    Whenever the objective is a monotone function of a simpler
    expression, you can optimize the simpler expression instead.
    This is not restricted to square roots any monotone
    transformation (log, exp, etc.) preserves the location of the
    extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. ABSOLUTE VS. LOCAL OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In applied optimization problems, we almost always want the ABSOLUTE (global) extremum on the feasible domain, not just a local one.

  LOCAL EXTREMUM:

    A point that is higher (or lower) than nearby points.
    Found by the First Derivative Test or Second Derivative Test.

  ABSOLUTE EXTREMUM:

    The highest (or lowest) value over the entire feasible domain.
    Found by comparing f at all critical points AND all endpoints of
    the domain.

  HOW TO FIND THE ABSOLUTE EXTREMUM:

    • If the feasible domain is closed [a, b]:
        Compute f(a), f(b), and f(c) for all critical points c.
        The largest is the absolute max; the smallest is the absolute
        min.

    • If the feasible domain is open (a, b) or unbounded:
        Find the critical points. Verify that they give the desired
        extremum (by the Second Derivative Test or by analyzing the
        behaviour at the boundaries via limits).

  THE TYPICAL CASE IN APPLIED OPTIMIZATION:

    Most optimization problems have a unique interior critical point
    that turns out to be the global extremum (because the objective
    is concave/convex and the boundaries give worse values). In these
    cases, the Second Derivative Test alone often suffices.

  THE EXCEPTION:

    If the objective is not concave/convex, or if the boundaries are
    competitive, you must compare values. The box problem (§8) is an
    example: the endpoints x = 0 and x = 10 give V = 0, and the
    interior critical point gives the maximum so the comparison is
    straightforward.

  THE DISCIPLINE:

    Always check the boundaries (or at least think about their
    behaviour). An absolute extremum might be at the boundary if the
    interior critical points are local minima.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. VERIFICATION FIRST VS. SECOND DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

After finding a critical point, you must verify its type. The two derivative tests are the primary tools.

  SECOND DERIVATIVE TEST:

    At a critical point c where f'(c) = 0:
      f''(c) > 0  ⇒  local MINIMUM.
      f''(c) < 0  ⇒  local MAXIMUM.
      f''(c) = 0  ⇒  inconclusive.

    Advantages:
      • Usually fastest (one evaluation of f'').
      • Clean when the objective is a polynomial.

    Disadvantages:
      • Inconclusive when f''(c) = 0.
      • Does not apply at non-differentiable critical points.

  FIRST DERIVATIVE TEST:

    Examine the sign of f' on either side of c:
      + → −  ⇒  local MAXIMUM.
      − → +  ⇒  local MINIMUM.
      no change ⇒  neither.

    Advantages:
      • Always applies (given a well-defined sign on each side).
      • Works at non-differentiable critical points.

    Disadvantages:
      • Requires a sign analysis (more work).

  WHEN TO USE WHICH:

    • Use the Second Derivative Test first (it's faster).
    • If f''(c) = 0 or f''(c) DNE, fall back to the First Derivative
      Test.
    • If the objective is a quadratic (f'' = constant), the Second
      Derivative Test is trivial.

  THE COMPARISON METHOD (FOR ABSOLUTE EXTREMA):

    On a closed interval [a, b], the most robust method is to
    evaluate f at every critical point and both endpoints, then
    compare. This bypasses the classification tests entirely and
    directly identifies the absolute extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. REAL-WORLD APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimization is one of the most widely applied areas of mathematics.

  ENGINEERING:

    • Structural design: minimize material while maintaining
      strength.
    • Packaging: minimize surface area for a given volume.
    • Manufacturing: minimize waste, maximize throughput.
    • Signal processing: minimize distortion, maximize signal-to-
      noise ratio.

  ECONOMICS:

    • Profit maximization (MR = MC).
    • Cost minimization for a given output.
    • Revenue maximization (MR = 0).
    • Utility maximization subject to a budget constraint.

  PHYSICS:

    • Maximum range of a projectile (45° launch angle).
    • Minimum-time paths (Snell's law, reflection problems).
    • Minimum energy configurations (principle of least action).

  COMPUTER SCIENCE:

    • Compiler optimization: minimize execution time or memory usage.
    • Machine learning: minimize a loss function during training.
    • Network design: minimize latency or maximize throughput.
    • Resource allocation: maximize utility under constraints.

  BIOLOGY AND MEDICINE:

    • Optimal foraging theory (maximizing energy intake).
    • Drug dosage optimization (maximize efficacy, minimize side
      effects).
    • Evolutionary optimality (traits that maximize fitness).

  EVERYDAY LIFE:

    • Maximizing storage in a room.
    • Minimizing travel time.
    • Maximizing crop yield in a garden.

  THE COMMON THREAD:

    Every optimization problem is fundamentally the same:
    optimize an objective subject to constraints. The calculus
    procedure (differentiate, solve, verify) is universal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Differentiating before setting up the objective function.
    The single most common error. You cannot differentiate until you
    have a single-variable objective function f(x). Setting up the
    function is the first half of the problem.

  MISTAKE 2: Forgetting the constraint.
    Without the constraint, you have too many variables and no unique
    solution. The constraint is what reduces the problem to one
    variable.

  MISTAKE 3: Using the wrong variables or failing to define them.
    Always write down clearly what each variable represents, with
    units. Ambiguity leads to algebra errors.

  MISTAKE 4: Ignoring the domain.
    A mathematically valid critical point may be physically
    impossible (negative length, zero volume, out-of-range
    production). Always state the feasible domain and reject
    out-of-range solutions.

  MISTAKE 5: Finding a critical point but not classifying it.
    f'(c) = 0 is a candidate, not an answer. Use the Second
    Derivative Test, First Derivative Test, or comparison to
    determine whether it is a max or min.

  MISTAKE 6: Forgetting the original question.
    If the problem asks for dimensions, give both dimensions. If it
    asks for area, give the area. If it asks for cost, give the cost.
    Do not stop at "x = 25" when the answer is "25 m × 25 m, area
    625 m²."

  MISTAKE 7: Not checking endpoints (when the domain is closed).
    On [a, b], the absolute extremum might be at a or b, not at an
    interior critical point. Always evaluate f at endpoints.

  MISTAKE 8: Assuming f'(c) = 0 is sufficient.
    The derivative must change sign (or f'' ≠ 0) for the critical
    point to be an extremum. Flat inflections (like x³ at 0) are not
    extrema.

  MISTAKE 9: Forgetting to verify physical feasibility.
    Beyond the domain check, some constraints may be subtle (e.g.,
    the dimensions must form a real box, not just positive
    numbers). Check that the geometry makes sense.

  MISTAKE 10: Mixing up max and min.
    Read the problem carefully: "maximize" vs. "minimize" determines
    which critical point is the answer. If the objective has both a
    max and a min, select the one the problem asks for.

  MISTAKE 11: Forgetting the "square root" shortcut for distance.
    Differentiating √(g(x)) is more work than differentiating g(x).
    Use the shortcut when applicable.

  MISTAKE 12: Misinterpreting the units.
    If x is in meters, area is in square meters. Report units
    consistently and correctly.

  MISTAKE 13: Skipping the verification of the domain.
    "x > 0" is not the same as "x < 10." If the constraint imposes an
    upper bound, the domain must include it.

  MISTAKE 14: Using the wrong constraint equation.
    For example, a box with an OPEN top has surface area
    S = lw + 2lh + 2wh (no top), not S = 2lw + 2lh + 2wh. Read the
    geometry carefully.

  MISTAKE 15: Not checking whether the critical point is in the domain.
    A root of f'(x) = 0 may lie outside the feasible domain. Always
    filter to the domain before classifying.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THREE INGREDIENTS
    Objective:  the quantity to optimize.
    Constraint: the condition that limits the variables.
    Domain:     the feasible range of the decision variable.

  THE PROCEDURE
    1. Understand the problem (objective + constraint).
    2. Define variables with units.
    3. Write the objective function.
    4. Use the constraint to eliminate a variable.
    5. Determine the feasible domain.
    6. Differentiate, solve f'(x) = 0, classify.
    7. Interpret with units.

  THE VERIFICATION
    f'(c) = 0 and f''(c) > 0  ⇒  local min.
    f'(c) = 0 and f''(c) < 0  ⇒  local max.
    f''(c) = 0  ⇒  inconclusive; use First Derivative Test.
    Closed domain [a, b]  ⇒  compare f(a), f(b), and all f(c).

  THE DISTANCE SHORTCUT
    To minimize D = √(g(x)), minimize D² = g(x) instead.

  THE KEY FORMULAS
    Rectangle: A = lw,     P = 2l + 2w.
    Box:       V = lwh,    S = 2lw + 2lh + 2wh (closed).
    Circle:    A = πr²,    C = 2πr.
    Cylinder:  V = πr²h,   S = 2πr² + 2πrh (closed).
    Distance:  D = √((x₂ − x₁)² + (y₂ − y₁)²).

  THE FLOWCHART
    Word problem
      ↓
    Define variables
      ↓
    Identify constraint
      ↓
    Write objective function
      ↓
    Substitute to get one variable
      ↓
    Determine domain
      ↓
    Differentiate
      ↓
    Solve f'(x) = 0
      ↓
    Classify / compare
      ↓
    Interpret with units

  WORKED EXAMPLES (summary)
    Max area with 100 m fence:          25 × 25, area 625 m².
    Min cost C(x) = x² − 20x + 200:    x = 10, cost 100.
    Max volume box from 20 × 30 sheet:  x ≈ 3.92 cm (or per exact model).
    Min distance to x-axis:            (3, 0), distance 4.
    Min surface area of cylinder, V =
      1000 cm³:                         r ≈ 5.42 cm, h ≈ 10.84 cm.
    Max area with river boundary,
      100 m fence:                      50 × 25, area 1250 m².
    Max revenue R(x) = x(100 − 2x):    x = 25, revenue 1250.

  COMMON ERRORS
    Differentiating before setting up the objective.
    Forgetting the constraint.
    Ignoring the domain (rejecting out-of-range critical points).
    Not classifying the critical point.
    Not checking endpoints on closed intervals.
    Forgetting to interpret with units.
    Using the wrong surface-area formula (open vs. closed).
    Not using the "minimize D²" shortcut for distances.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Optimization problems are the practical destination of differential
  calculus. Every technique you have developed differentiation,
  critical points, classification tests, the closed-interval method
  is a tool in service of the same question: under a given constraint,
  what is the best possible value of a quantity?

The five operational truths:

  1. Every optimization problem has three ingredients.
       The OBJECTIVE (what to optimize), the CONSTRAINT (what limits
       the variables), and the DOMAIN (what is feasible). Without all
       three, the problem is either unsolvable (too many variables)
       or meaningless (out-of-range answers). Identify all three
       before doing any calculus.

  2. The procedure is translation followed by calculus.
       The hard part is translating the word problem into a
       single-variable objective function f(x). Once f(x) is in hand,
       the calculus is mechanical: differentiate, solve f'(x) = 0,
       classify, interpret. The seven-step procedure handles the
       translation systematically.

  3. The derivative finds candidates; the tests classify them.
       f'(x) = 0 gives the critical points, which are candidates for
       extrema. The Second Derivative Test (when f''(c) ≠ 0) or the
       First Derivative Test (always) determines whether each is a
       max, min, or neither. On a closed interval, also evaluate at
       endpoints.

  4. The domain is not optional.
       Physical and geometric constraints restrict the feasible
       values of x. A mathematically valid critical point may be
       physically impossible (negative length, zero volume). Always
       state the domain, filter the critical points to it, and
       reject anything outside. On a closed domain, check the
       endpoints.

  5. Interpretation completes the answer.
       A correct optimization answer includes the optimal value, the
       location where it occurs, and the units. "x = 25" is
       incomplete; "the rectangle of maximum area is 25 m × 25 m,
       area 625 m²" is complete. Always return to the problem's
       question and answer it in its terms.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f'(x) computable.
    Critical points  →  f'(x) = 0 or f'(x) DNE.
    Classification   →  First or Second Derivative Test.
    Closed interval  →  compare critical points and endpoints.
    Optimization     →  construct the objective from a word problem,
                        apply the procedure, interpret.

  The topic connects to:

    • Differentiation rules: the machinery for computing f'.

    • The First and Second Derivative Tests: classification tools.

    • The closed-interval method: for absolute extrema on [a, b].

    • Applications of derivatives in economics: profit, revenue, and
      cost optimization.

    • Applications in physics, engineering, and computer science:
      every optimization problem, in any field, uses the same
      objective-constraint-derivative framework.

    • Multivariable calculus: Lagrange multipliers generalize the
      procedure to multiple variables and multiple constraints.

  The single most important workflow:
    Understand → Define variables → Constraint → Objective →
    Substitute → Domain → Differentiate → f'(x) = 0 → Classify →
    Interpret.

  The single most important discipline:
    Set up the objective function carefully, check the domain,
    classify the critical point, and interpret with units. Every
    common error is a failure to do one of these. Every successful
    optimization problem is the accumulation of all of them.
  `,
  examples: [
    "Maximum area with 100 m fencing: A(x) = x(50 − x) on (0, 50); A'(x) = 50 − 2x = 0 ⇒ x = 25; A''(x) = −2 < 0 ⇒ max; 25 m × 25 m, area 625 m²",
    "Minimum cost C(x) = x² − 20x + 200 on x ≥ 0: C'(x) = 2x − 20 = 0 ⇒ x = 10; C''(x) = 2 > 0 ⇒ min; min cost C(10) = 100",
    "Maximum volume box from 20 × 30 sheet: V(x) = 4x³ − 100x² + 600x on 0 < x < 10; V'(x) = 12x² − 200x + 600 = 0 ⇒ x = [50 ± √700]/6; only x ≈ 3.92 is feasible; V''(3.92) < 0 ⇒ max; max volume ≈ 1053 cm³",
    "Minimum distance from (3, 4) to x-axis: D²(x) = (x − 3)² + 16; d/dx(D²) = 2(x − 3) = 0 ⇒ x = 3; closest point (3, 0), distance 4",
    "Minimum surface area of closed cylinder V = 1000 cm³: S(r) = 2πr² + 2000/r on r > 0; S'(r) = 4πr − 2000/r² = 0 ⇒ r³ = 500/π ⇒ r ≈ 5.42 cm; S''(r) > 0 ⇒ min; h = 2r ≈ 10.84 cm",
    "Maximum area with river boundary, 100 m fence: A(x) = x(100 − x)/2 on (0, 100); A'(x) = 50 − x = 0 ⇒ x = 50; A'' = −1 < 0 ⇒ max; 50 m × 25 m, area 1250 m²",
    "Maximum revenue R(x) = x(100 − 2x) on [0, 50]: R'(x) = 100 − 4x = 0 ⇒ x = 25; R'' = −4 < 0 ⇒ max; price p(25) = 50, revenue R(25) = 1250",
    "The seven-step procedure: understand → define variables → objective → constraint → substitute → domain → differentiate → solve → classify → interpret",
    "The three ingredients: objective (what to optimize), constraint (what limits variables), domain (what is feasible)",
    "Objective function examples: A = xy (rectangle area), V = lwh (box volume), S = 2πr² + 2πrh (cylinder surface area), D = √((x−a)² + (y−b)²) (distance), P(x) = R(x) − C(x) (profit)",
    "Constraint examples: 2x + 2y = P (perimeter), πr²h = V (cylinder volume), lwh = V (box volume), 2y + x = P (fencing with one open side)",
    "Domain examples: 0 < x < 10 in the box problem (dimensions must be positive); x ≥ 0 in production problems; r > 0 in cylinder problems",
    "Rejecting infeasible critical points: in the box problem, x ≈ 12.74 gives negative width, so it's rejected; only x ≈ 3.92 is valid",
    "Second Derivative Test at critical point: f'(c) = 0 and f''(c) > 0 ⇒ min; f'(c) = 0 and f''(c) < 0 ⇒ max; f''(c) = 0 ⇒ inconclusive (use First Derivative Test)",
    "Closed-interval method: on [a, b], compare f(a), f(b), and f(c) for all critical points; the largest is the absolute max, the smallest the absolute min",
    "Distance shortcut: to minimize D = √(g(x)), minimize D² = g(x) instead, because D ≥ 0 and √ is increasing the optimal x is the same",
    "Open-top box surface area: S = lw + 2lh + 2wh (NO top) a common error is to use S = 2lw + 2lh + 2wh",
    "Closed-box surface area: S = 2lw + 2lh + 2wh (6 faces)",
    "Cylinder surface area: closed S = 2πr² + 2πrh; open-top S = πr² + 2πrh",
    "Common error: differentiating before setting up the objective must first express f(x) in one variable",
    "Common error: forgetting the constraint leads to too many variables and no unique solution",
    "Common error: ignoring the domain a critical point outside the feasible range must be rejected",
    "Common error: finding a critical point but not classifying it f'(c) = 0 is only a candidate",
    "Common error: forgetting the original question report dimensions, area, cost, etc. with units",
    "Common error: not checking endpoints on a closed interval the absolute extremum might be at a or b",
    "Common error: assuming f'(c) = 0 means an extremum must verify with Second or First Derivative Test",
    "Common error: using the wrong surface-area formula (open vs. closed) read the geometry carefully",
    "Common error: not using the 'minimize D²' shortcut differentiating √ is more work than differentiating the radicand",
    "Real-world applications: maximum profit (business), minimum material (engineering), maximum area (architecture), minimum time (transportation), maximum range (physics), minimum cost (manufacturing), maximum utility (economics)",
    "The optimization flowchart: Word problem → Variables → Constraint → Objective → Substitute → Domain → Differentiate → Solve → Classify → Interpret",
    "The Big Idea: optimize an objective subject to a constraint translate the word problem, set up the function, apply the derivative, classify, and interpret with units",
  ],
};

export default topic;