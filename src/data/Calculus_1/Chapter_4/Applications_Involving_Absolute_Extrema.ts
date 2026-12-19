// filename: applications-involving-absolute-extrema.ts

const topic = {
  id: "applications-involving-absolute-extrema",
  title: "Applications Involving Absolute Extrema A Calculus Perspective",
  summary:
    "Real-world optimisation problems in which the absolute maximum or minimum of a function on a closed interval determines the best or worst outcome: maximum area, minimum cost, maximum profit, maximum height, minimum distance, minimum surface area, and many others. This treatment develops the optimisation workflow (define variables, write the constraint, form the objective, restrict to a closed interval, apply the closed-interval method, interpret the result), the crucial distinction between the location of the extremum and the extremum value, why endpoints must always be checked, a set of fully-worked classical problems, the recognition strategies that identify which quantity to optimise, and the discipline of interpretation that turns a calculus computation into an actionable answer.",
  details: `
Applications involving absolute extrema are the point of calculus where derivatives do real work. The closed-interval method differentiate, find critical numbers, evaluate at critical numbers and endpoints, compare is a complete algorithm. In applications, that algorithm is the engine that solves "what is the best possible outcome?" for any quantity expressible as a function of one variable on a closed interval.

The one-sentence idea:

  An optimisation problem is a question about the greatest or smallest value of
  a quantity; the closed-interval method answers it.

The one-workflow summary:

  Define variables → write the constraint → form the objective function →
  determine the domain → differentiate → find critical numbers → evaluate
  at critical numbers and endpoints → compare → interpret in context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS AN ABSOLUTE MAXIMUM?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An absolute maximum of a function f on a set D is the highest value the function attains on D. Formally:

  f has an absolute maximum at c ∈ D if:
    f(c) ≥ f(x)   for every x ∈ D.

  The value f(c) is the absolute maximum value, and c is a location where
  the maximum is attained.

Key points:

  • The absolute maximum is *global* no point in the domain produces a
    larger output. This is stronger than a local maximum, which requires only
    that f(c) be ≥ all nearby values.

  • The maximum *value* is unique: there is only one largest value of a
    function on a set. But the *location* need not be unique the maximum
    value can be attained at several different points.

  • In applications, the absolute maximum is the "best possible outcome":
    the largest area, the highest profit, the greatest height, the maximum
    volume, the greatest efficiency.

  • The maximum must occur somewhere on the domain. If the domain is a
    closed interval [a, b] and f is continuous, the Extreme Value Theorem
    guarantees that the maximum exists (see §3).

Example: f(x) = −x² + 4 on [−3, 3].

  The graph is a downward-opening parabola with vertex at x = 0.
  f(0) = 4.
  f(−3) = f(3) = −5.
  f(1) = 3, f(−1) = 3, etc.

  So f(x) ≤ 4 for all x in [−3, 3], with equality at x = 0.
  Absolute maximum value = 4, attained at x = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT IS AN ABSOLUTE MINIMUM?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An absolute minimum of f on D is the lowest value the function attains on D. Formally:

  f has an absolute minimum at c ∈ D if:
    f(c) ≤ f(x)   for every x ∈ D.

  The value f(c) is the absolute minimum value, and c is a location where
  the minimum is attained.

Key points:

  • The absolute minimum is *global* no point in the domain produces a
    smaller output.

  • In applications, the absolute minimum is the "worst-case scenario" (if
    we want to avoid it) or the "best case" (if we want to minimise something
    like cost or distance). The word "minimum" usually refers to the smaller
    of two possible extremes; in optimisation, "minimise" means "find the
    smallest value of the objective."

  • Like the maximum, the minimum value is unique, but its location need not
    be.

Example: f(x) = −x² + 4 on [−3, 3].

  f(−3) = f(3) = −5.
  f(0) = 4.
  The function's values lie in [−5, 4].

  So f(x) ≥ −5 for all x, with equality at x = −3 and x = 3.
  Absolute minimum value = −5, attained at x = −3 and x = 3.

Note: this function has no interior minimum (the vertex is a maximum).
The minimum occurs at both endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY EXTREMA MATTER THE OPTIMISATION FRAME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In applications, we rarely study functions for their own sake. We study them to make decisions:

  • A business wants to maximise profit.
  • A manufacturer wants to minimise cost per unit.
  • An engineer wants to minimise material used for a fixed strength.
  • A farmer wants to maximise crop yield for a fixed plot area.
  • A logistics planner wants to minimise delivery time.
  • A physicist wants to maximise the range of a projectile.
  • A packaging designer wants to minimise surface area for a fixed volume.

Every one of these questions can be modelled as an optimisation problem finding the absolute maximum or minimum of a function on a specific domain. The closed-interval method answers all of them, provided the domain is a closed interval and the function is continuous.

The full workflow:

  Real-world question
        ↓
  Identify the quantity to optimise (objective)
        ↓
  Define variables for the unknowns
        ↓
  Write the constraint (the given relationship between variables)
        ↓
  Express the objective as a function of one variable
        ↓
  Determine the domain of that variable
        ↓
  Apply the closed-interval method
        ↓
  Interpret the result in the original problem

This workflow turns a word problem into a calculus computation. Every step is essential especially the interpretation step, which is often skipped and yet is what makes the answer useful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CLOSED-INTERVAL METHOD A QUICK RECAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The method was developed in detail in the dedicated topic. For applications, the essential points are:

  HYPOTHESES
    f must be continuous on a closed interval [a, b].

  EVT GUARANTEE
    Under those hypotheses, f has both an absolute maximum and an absolute
    minimum on [a, b].

  PROCEDURE
    Step 1 Find f'(x).
    Step 2 Find all critical numbers in (a, b): solve f'(x) = 0 and
             identify points where f'(x) does not exist.
    Step 3 Evaluate f at all critical numbers.
    Step 4 Evaluate f at both endpoints: f(a) and f(b).
    Step 5 Compare. The largest value is the absolute maximum; the
             smallest is the absolute minimum.
    Step 6 Report both the value and the location.

For applications, the additional steps are:

  Step 0 Set up the objective function and domain (the modelling step).

  Step 7 Interpret in context: state what the optimum value means in terms
           of the original problem (units, dimensions, quantities, etc.).

The modelling and interpretation steps are what make applications different from pure-function problems. Everything else is the same computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE MAXIMUM AREA (FENCING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The original file left this problem with steps but no computations. Here is the full solution.

Problem: 40 metres of fencing is to enclose a rectangular field. What dimensions maximise the enclosed area?

  Step 1 Define variables.
    Let x = one side of the rectangle (metres).
    Let y = the adjacent side of the rectangle (metres).
    Let A = the area (square metres) the quantity to maximise.

  Step 2 Write the constraint.
    The fencing covers the perimeter of the rectangle:
      2x + 2y = 40.

    Solve for y:
      y = (40 − 2x) / 2 = 20 − x.

  Step 3 Express the objective as a function of one variable.
    A = x · y = x(20 − x) = 20x − x².

    So the objective function is A(x) = 20x − x², depending only on x.

  Step 4 Determine the domain.
    Since x and y are lengths, both must be non-negative:
      x ≥ 0 and y ≥ 0.
      y ≥ 0 means 20 − x ≥ 0, i.e. x ≤ 20.

    So x ∈ [0, 20]. The domain is the closed interval [0, 20].

  Step 5 Differentiate.
    A'(x) = 20 − 2x.

  Step 6 Find critical numbers.
    A'(x) = 0 ⇒ 20 − 2x = 0 ⇒ x = 10.
    x = 10 is in (0, 20). ✓
    A' is defined everywhere (polynomial), so no non-differentiability
    critical numbers.

  Step 7 Evaluate at critical numbers and endpoints.

    A(0)  = 20(0) − 0² = 0.            (degenerate: zero-width rectangle)
    A(10) = 20(10) − 10² = 200 − 100 = 100.
    A(20) = 20(20) − 20² = 400 − 400 = 0.   (degenerate: zero-height rectangle)

  Step 8 Compare.

    Maximum area = 100 m², at x = 10.
    Minimum area = 0 m², at x = 0 or x = 20 (degenerate cases).

  Step 9 Interpret.

    At x = 10, y = 20 − 10 = 10.

    So the rectangle should be a 10 m × 10 m square to maximise the enclosed
    area. The maximum area is 100 m².

Structural observations:

  • The maximum occurs at an *interior* critical point (x = 10), not at an
    endpoint. The endpoints give the minimum (degenerate rectangles).

  • The answer that the square maximises area for a given perimeter is a
    classical result (the "isoperimetric inequality" for rectangles). The
    calculus computation reproduces it.

  • The constraint reduction (using y = 20 − x) was essential. Without it,
    we would have had two variables and no way to apply the closed-interval
    method.

  • The domain came from the physical constraint that lengths are
    non-negative. Ignoring this constraint (working on x ∈ ℝ) would have
    given a maximum at x = 10 but no endpoints and would have missed the
    fact that the physical domain is bounded.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE MINIMUM COST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a company's cost of producing x units is

  C(x) = x² − 20x + 150,

with production restricted to 0 ≤ x ≤ 20. What production level minimises cost?

  Step 1 Objective function and domain.
    C(x) = x² − 20x + 150, on [0, 20].

  Step 2 Differentiate.
    C'(x) = 2x − 20.

  Step 3 Find critical numbers.
    C'(x) = 0 ⇒ 2x − 20 = 0 ⇒ x = 10.
    x = 10 is in (0, 20). ✓

  Step 4 Evaluate.

    C(0)  = 0 − 0 + 150 = 150.
    C(10) = 100 − 200 + 150 = 50.
    C(20) = 400 − 400 + 150 = 150.

  Step 5 Compare.
    Minimum cost = 50, at x = 10.
    Maximum cost = 150, at x = 0 and x = 20.

  Step 6 Interpret.
    The company minimises cost by producing 10 units, at a total cost of 50.

Structural observations:

  • The minimum occurs at the interior critical point x = 10. The endpoints
    give the maximum cost (because the parabola opens upward, so the vertex
    is the minimum and the endpoints are higher).

  • This illustrates a general pattern: for a convex cost function (upward-
    opening parabola), the minimum is at the vertex, and the endpoints give
    the maximum. For a concave function (downward-opening), the reverse.

  • The cost function C(x) = x² − 20x + 150 has both a fixed-cost component
    (150) and a variable-cost component (x² − 20x). The variable component
    has a minimum at x = 10, where marginal cost 2x − 20 equals zero.

  • The minimisation is *interior* this is typical of cost-minimisation
    problems with convex costs. Endpoint minima occur when the function is
    monotone (always decreasing on the interval) or when the cost has a
    different shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE MAXIMUM PROFIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a company's revenue and cost functions are

  R(x) = 100x − x²,   C(x) = 20x + 100.

What production level maximises profit, on 0 ≤ x ≤ 80?

  Step 1 Objective function.
    Profit P(x) = R(x) − C(x) = (100x − x²) − (20x + 100)
                 = −x² + 80x − 100.

    Domain: [0, 80].

  Step 2 Differentiate.
    P'(x) = −2x + 80.

  Step 3 Find critical numbers.
    P'(x) = 0 ⇒ −2x + 80 = 0 ⇒ x = 40.
    x = 40 is in (0, 80). ✓

  Step 4 Evaluate.

    P(0)  = −0 + 0 − 100 = −100.       (loss at zero production fixed costs)
    P(40) = −1600 + 3200 − 100 = 1500.
    P(80) = −6400 + 6400 − 100 = −100.

  Step 5 Compare.
    Maximum profit = 1500, at x = 40.
    Minimum profit = −100, at x = 0 and x = 80.

  Step 6 Interpret.
    The company maximises profit by producing 40 units, with a profit of
    1500.

Structural observations:

  • This is the classic "marginal revenue = marginal cost" optimum:
    P'(x) = R'(x) − C'(x) = 0 ⇒ R'(x) = C'(x).
    R'(x) = 100 − 2x, C'(x) = 20. Setting equal: 100 − 2x = 20 ⇒ x = 40.

  • The domain [0, 80] is determined by the requirement that revenue be
    non-negative: R(x) = 100x − x² = x(100 − x) ≥ 0 for x ∈ [0, 100]. The
    problem restricts to [0, 80], possibly for production-capacity reasons,
    but the maximum at x = 40 is comfortably inside.

  • The negative profit at the endpoints illustrates the reality of fixed
    costs: producing zero units still incurs costs (100), and producing at
    maximum capacity loses money because the marginal revenue is negative
    at x = 80 (R'(80) = 100 − 160 = −60, while marginal cost is 20).

  • The profit function is concave (coefficient of x² is negative), so the
    critical point is a maximum. The endpoint check confirms that the
    interior maximum is absolute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE MAXIMUM HEIGHT (PROJECTILE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a ball is thrown upward, and its height (in feet) after t seconds is

  h(t) = −16t² + 64t + 5.

What is the maximum height, and when does it occur?

  Step 1 Domain.
    The ball is in the air for some time interval. The physics question asks
    for the maximum height during flight; the domain is [0, t_ground], where
    t_ground is the time when h(t) = 0 (the ball hits the ground).

    Solve −16t² + 64t + 5 = 0:
      16t² − 64t − 5 = 0
      t = [64 ± √(4096 + 320)] / 32
        = [64 ± √4416] / 32
        ≈ [64 ± 66.46] / 32.

    Positive root: t ≈ (64 + 66.46)/32 ≈ 4.077 seconds.

    So domain ≈ [0, 4.077].

  Step 2 Differentiate.
    h'(t) = −32t + 64.

  Step 3 Find critical numbers.
    h'(t) = 0 ⇒ −32t + 64 = 0 ⇒ t = 2.
    t = 2 is in (0, 4.077). ✓

  Step 4 Evaluate.

    h(0)     = 5.
    h(2)     = −16(4) + 64(2) + 5 = −64 + 128 + 5 = 69.
    h(4.077) ≈ 0 (by definition of the ground time).

  Step 5 Compare.
    Maximum height = 69 feet, at t = 2 seconds.

  Step 6 Interpret.
    The ball reaches its maximum height of 69 feet exactly 2 seconds after
    it is thrown. It then falls back to the ground at about 4.08 seconds.

Structural observations:

  • The maximum occurs at the vertex of the parabola, t = 2. This is where
    the vertical velocity h'(t) equals zero the moment the ball stops
    rising and begins to fall.

  • The distinction between location and value is crucial here:
    • t = 2 seconds is the *time* of maximum height.
    • 69 feet is the *maximum height value*.

  • The initial conditions are visible in the function:
    • h(0) = 5 ft the ball is released from a height of 5 ft.
    • h'(0) = 64 ft/s the initial upward velocity.
    • h''(t) = −32 ft/s² the acceleration due to gravity (in imperial units).

  • The same function's derivative h'(t) = −32t + 64 is the vertical velocity.
    Its zero at t = 2 is exactly the moment when the ball stops rising.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE MINIMUM SURFACE AREA (PACKAGING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a closed rectangular box is to have a square base and volume 64 cm³. What dimensions minimise the surface area (and hence the material required)?

  Step 1 Define variables.
    Let x = side of the square base (cm).
    Let h = height of the box (cm).
    Let S = surface area (cm²) the quantity to minimise.

  Step 2 Constraint.
    Volume: V = x²h = 64.

    Solve for h:
      h = 64/x².

  Step 3 Objective.
    Surface area of a closed box: top + bottom + 4 sides.

      S = 2x² + 4xh = 2x² + 4x(64/x²) = 2x² + 256/x.

    So S(x) = 2x² + 256/x, depending only on x.

  Step 4 Domain.
    x > 0 (physical side must be positive). The domain is (0, ∞), which is
    not closed. We will need to argue about the endpoints via limits.

  Step 5 Differentiate.
    S'(x) = 4x − 256/x².

  Step 6 Critical numbers.

    S'(x) = 0 ⇒ 4x = 256/x² ⇒ 4x³ = 256 ⇒ x³ = 64 ⇒ x = 4.

    x = 4 is in (0, ∞). ✓

  Step 7 Behaviour at the boundaries of the domain.
    As x → 0⁺, S(x) → ∞ (the box becomes infinitely tall and thin).
    As x → ∞, S(x) → ∞ (the box becomes infinitely flat and wide).

    So S has a minimum in the interior, and the minimum is achieved at x = 4.

  Step 8 Evaluate.

    S(4) = 2(16) + 256/4 = 32 + 64 = 96 cm².

  Step 9 Interpret.

    At x = 4, h = 64/16 = 4.

    So the optimal box is a 4 cm × 4 cm × 4 cm cube, with surface area 96 cm².

Structural observations:

  • The domain (0, ∞) is open, so the EVT does not directly apply. The
    minimum is established by the boundary behaviour: since S → ∞ at both
    ends of the domain and has a single critical point in the interior, the
    interior critical point must be the minimum.

  • The result (the cube minimises surface area for a given volume) is the
    3D analogue of the square-maximises-area result. It is also the classical
    isoperimetric-type answer.

  • The technique of "argue by limits at the boundary" is common in
    applications when the natural domain is open. It is a variant of the
    closed-interval method extended to intervals with infinite limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE DISTINCTION BETWEEN LOCATION AND VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In every application, the answer has two parts:

  LOCATION the value of the independent variable that produces the
             extremum.
  VALUE    the extremum value itself (the optimal outcome).

These are different, and both are needed.

Example: f(3) = 10 is the absolute maximum.

  • Location: x = 3.
  • Value: 10.
  • Point on the graph: (3, 10).

In an application, the two parts typically have different units:

  • Fencing problem (§5): location = 10 m (side length); value = 100 m²
    (area). The location is a dimension, the value is an area.

  • Cost problem (§6): location = 10 units (production level); value = 50
    dollars (cost). Different units.

  • Profit problem (§7): location = 40 units; value = 1500 dollars.

  • Projectile problem (§8): location = 2 seconds (time); value = 69 feet
    (height). One is a time, the other a length.

  • Packaging problem (§9): location = 4 cm (side length); value = 96 cm²
    (surface area).

Confusing the two produces nonsense:

  "The maximum profit is 40" WRONG (40 is the number of units;
    profit is 1500).

  "The maximum area occurs at 100" WRONG (100 is the area; it occurs
    at x = 10).

The discipline: always report both, and always state the units.

  "The maximum area is 100 m², attained when the rectangle is 10 m × 10 m."

This is the complete, correct answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WHY ENDPOINTS MUST BE CHECKED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most common error in optimisation applications: solving f'(x) = 0, finding the critical points, and stopping. Endpoints are always candidates, and they are often where the optimum occurs.

Example: f(x) = x³ − 3x on [−2, 2].

  f'(x) = 3x² − 3 = 3(x − 1)(x + 1).
  Critical numbers: x = −1 and x = 1.
  Endpoints: x = −2 and x = 2.

  Evaluate all four candidates:

    f(−2) = −8 + 6 = −2.
    f(−1) = −1 + 3 = 2.
    f(1)  = 1 − 3 = −2.
    f(2)  = 8 − 6 = 2.

  Compare:
    Maximum value = 2, at x = −1 (interior) AND x = 2 (endpoint).
    Minimum value = −2, at x = −2 (endpoint) AND x = 1 (interior).

  Both the maximum and the minimum are shared by interior critical points
  and endpoints. If we had only checked the interior, we would have found
  the same values (because the interior critical points happen to give the
  extrema in this symmetric case). But in general, endpoints can dominate.

Example where endpoints *strictly* dominate: f(x) = x² on [−3, 1].

  f'(x) = 2x ⇒ critical x = 0.
  Candidates: −3, 0, 1.

    f(−3) = 9.
    f(0)  = 0.
    f(1)  = 1.

  Absolute maximum = 9, at x = −3 (endpoint).
  Absolute minimum = 0, at x = 0 (interior).

  The maximum is at an endpoint checking only the interior would give 0,
  which is the *minimum*, not the maximum. This is the catastrophic
  failure of forgetting endpoints.

In applications, endpoints often correspond to physical constraints:

  • Zero production (x = 0).
  • Full capacity (x = max production).
  • Zero dimension (degenerate rectangle).
  • Maximum dimension (from a perimeter constraint).
  • Ground level (t = 0 for a projectile).
  • Time of impact (t = t_ground).

In every case, the endpoint is a real physical possibility and often the
optimal one. Never skip it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE GENERAL STRATEGY FOR APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every optimisation application follows the same ten-step workflow.

  Step 1 Identify the quantity to optimise.
    Read the problem carefully. What is being maximised or minimised?
    Area, volume, cost, profit, height, distance, surface area, time,
    efficiency, or some other quantity? This becomes the objective.

  Step 2 Define variables.
    Assign a symbol to each quantity that appears in the problem. Choose
    one variable as the *independent* variable the one the objective will
    depend on.

  Step 3 Write the constraint.
    What fixed relationship connects the variables? A perimeter, a volume,
    a distance, a sum, a budget this becomes an equation that relates the
    variables. It is used to eliminate all but one variable.

  Step 4 Write the objective function in one variable.
    Use the constraint to express all the other variables in terms of the
    independent variable. The objective becomes a function of that one
    variable.

  Step 5 Determine the domain.
    What range of values can the independent variable take? This is
    usually determined by physical constraints (lengths non-negative,
    production non-negative, dimensions bounded by the constraint).
    The domain is usually a closed interval [a, b]. If it is not closed,
    consider one-sided limits at the boundaries.

  Step 6 Differentiate the objective function.
    Compute f'(x).

  Step 7 Find critical numbers in (a, b).
    Solve f'(x) = 0, and identify any points where f'(x) does not exist
    (but f is defined).

  Step 8 Evaluate the objective at critical numbers and endpoints.
    Compute f(a), f(b), and f(c) for each critical number c.

  Step 9 Compare.
    The largest value is the absolute maximum; the smallest is the
    absolute minimum.

  Step 10 Interpret.
    Return to the original problem. State what the optimum value means
   with units, dimensions, or quantities. Report both the location
    and the value.

The workflow is sequential: each step depends on the previous one. The
modelling steps (1–5) are often the hardest; the calculus steps (6–9) are
routine once the objective is set up; the interpretation (10) is what makes
the answer useful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. A TAXONOMY OF COMMON APPLICATION TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Optimisation applications fall into recognisable categories, each with its
own natural constraint type and objective function.

  GEOMETRIC

    • Maximise area for fixed perimeter (rectangle → square; circle → disk).
    • Maximise volume for fixed surface area (cube for box; sphere for
      general shape).
    • Minimise surface area for fixed volume (cube for box; sphere for
      general shape).
    • Maximise volume of a box cut from a sheet of cardboard.
    • Minimise distance from a point to a curve.

  ECONOMIC

    • Maximise profit given revenue and cost functions.
    • Minimise cost given a cost function and production bounds.
    • Maximise revenue given a demand function.
    • Minimise average cost per unit.

  PHYSICAL

    • Maximise height of a projectile.
    • Maximise range of a projectile.
    • Minimise time of travel.
    • Maximise the efficiency of an engine cycle.

  GEOMETRIC-APPLIED

    • Minimise material for a cylindrical can (fixed volume).
    • Maximise volume of a cylinder inscribed in a sphere.
    • Minimise distance from a point to a plane or line.
    • Maximise area of a rectangle inscribed in a triangle or semicircle.

  LOGISTICS

    • Minimise delivery time or distance.
    • Minimise fuel consumption.
    • Optimise scheduling (continuous versions).

Each category has a characteristic setup. Recognising the category often
suggests the constraint and the objective.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. RECOGNISING WHICH QUANTITY TO OPTIMISE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The objective is usually stated by words like "largest," "smallest,"
"maximum," "minimum," "greatest," "least," "optimal," "best," or "cheapest."

  • "Maximise profit" → objective = profit.
  • "Minimise cost" → objective = cost.
  • "Largest possible area" → objective = area.
  • "Smallest possible material usage" → objective = surface area.
  • "Greatest height" → objective = height.
  • "Shortest distance" → objective = distance.

Sometimes the objective is implicit:

  • "Efficient use of material" → likely minimise surface area.
  • "Good design" or "optimal shape" → likely minimise some cost, maximise
    some benefit, or satisfy a standard geometric criterion.
  • "Best profit margin" → likely maximise profit per unit.

When ambiguous, ask: what is the decision the problem wants to support? The
quantity whose choice matters most is the objective.

The two common failures:

  1. Optimising the wrong quantity.
     Example: "minimise the perimeter of a field of fixed area" vs.
     "maximise the area of a field of fixed perimeter." The two are different
     problems the first has no solution (perimeter can always be smaller
     for a very elongated shape), the second has a solution (the square).

  2. Forgetting to state the units.
     The objective's units should be clear from its definition. If the
     answer is a number without units, the interpretation is incomplete.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the endpoints.
    The single most common error. Solving f'(x) = 0 and stopping gives only
    interior candidates. Endpoints are always candidates for absolute
    extrema on a closed interval.

  Mistake 2: Forgetting the constraint.
    Without using the constraint to eliminate one variable, the objective
    has two independent variables, and the closed-interval method cannot
    be applied. Always substitute out one variable first.

  Mistake 3: Misidentifying the domain.
    The domain of the objective is not always the largest interval on
    which the formula makes sense it is the interval dictated by the
    physical problem. For example, a rectangle's side cannot exceed the
    half-perimeter, and production cannot be negative.

  Mistake 4: Confusing location with value.
    Reporting "the maximum is 40" when 40 is the production level, not the
    profit. Always distinguish the input (the choice) from the output (the
    outcome).

  Mistake 5: Forgetting to interpret.
    Answering "x = 4" without explaining that this means "a 4 × 4 × 4 cube
    minimises material use." The interpretation is what makes the answer
    meaningful.

  Mistake 6: Forgetting units.
    "The maximum height is 69" 69 what? Feet, metres, centimetres?
    Units are part of the answer.

  Mistake 7: Optimising the wrong quantity.
    Reading "maximise the area given the perimeter" as "maximise the
    perimeter given the area" the two problems have different setups.

  Mistake 8: Not testing whether a critical point is a maximum or minimum.
    f'(x) = 0 gives a critical point. Whether it is a maximum or minimum
    depends on context. The comparison with endpoints and other critical
    points resolves it do not stop after finding the critical point.

  Mistake 9: Ignoring the physical meaning of x.
    If x is a length, x must be non-negative. If x is a time, x ≥ 0.
    If x is a production level, x ≥ 0 and x ≤ capacity. The physical
    constraints define the domain.

  Mistake 10: Applying the closed-interval method on an open domain without
              justification.
    When the domain is (0, ∞) (e.g. for the packaging problem), the EVT
    does not directly apply. You must argue via the boundary behaviour
    (limits as x → 0⁺ and x → ∞) that the interior critical point is a
    minimum.

  Mistake 11: Using a constraint incorrectly.
    If 2x + 2y = 40, then y = 20 − x not y = 40 − x, and not y = x − 20.
    Algebraic errors in the constraint propagate through the whole solution.

  Mistake 12: Missing a secondary constraint.
    In some problems, x and y must also satisfy a secondary condition
    (e.g. x ≤ y, or x ≥ 2y). These secondary constraints can affect the
    domain and must be incorporated.

  Mistake 13: Reporting a single critical point without checking endpoints.
    If the critical point happens to be a local maximum but the endpoints
    are higher, the critical point is not the absolute maximum. Always
    compare.

  Mistake 14: Forgetting the second derivative test is a *local* test, not
              a *global* test.
    f''(c) < 0 means c is a local maximum. It does not mean f(c) is the
    absolute maximum you still need to compare with other critical points
    and endpoints.

  Mistake 15: Forgetting to set up the problem before doing algebra.
    Rushing to differentiate without a clear objective function leads to
    differentiating the wrong expression. Always write out the objective
    and its domain before differentiating.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Absolute maximum at c:  f(c) ≥ f(x) for all x in D.
    Absolute minimum at c:  f(c) ≤ f(x) for all x in D.
    Location:               the c where the extremum occurs.
    Value:                  the f(c) (the actual extremum).

  THE WORKFLOW
    1. Identify the quantity to optimise.
    2. Define variables.
    3. Write the constraint.
    4. Express the objective in one variable.
    5. Determine the domain.
    6. Differentiate.
    7. Find critical numbers.
    8. Evaluate at critical numbers and endpoints.
    9. Compare.
    10. Interpret in context (with units).

  THE CANDIDATE SET
    Candidates = {a, b} ∪ {c in (a, b) : f'(c) = 0 or f'(c) DNE}
    Absolute maximum = max{ f(x) : x in Candidates }.
    Absolute minimum = min{ f(x) : x in Candidates }.

  KEY DISTINCTIONS
    Location (input, decision variable) vs. value (output, outcome).
    Absolute vs. local.
    Endpoint vs. interior critical point.

  SETUP PATTERNS
    Fixed perimeter, max area:      2x + 2y = P;  A = xy;  y = P/2 − x.
    Fixed volume, min surface:      x²h = V;     S = 2x² + 4xh;  h = V/x².
    Max profit:                     P(x) = R(x) − C(x);  P'(x) = 0.
    Max height (projectile):        h(t) = −½gt² + v₀t + h₀;  h'(t) = 0.
    Max area inscribed in a shape:  relate dimensions via geometry;  max xy.
    Min distance from point:        D² = (x − a)² + (y − b)²;  minimise D².

  WHY ENDPOINTS MATTER
    The optimum often occurs at a physical boundary:
    zero production, full capacity, zero dimension, impact time, etc.
    Checking only interior critical points misses these.

  WHEN DOMAIN IS OPEN
    Argue via one-sided limits at the boundary. If f → ∞ at both ends and
    the unique critical point is finite, it must be the minimum.

  COMMON APPLICATION TYPES
    Geometric (area, volume, surface area).
    Economic (profit, cost, revenue).
    Physical (height, range, time).
    Logistics (distance, fuel, time).
    Constrained geometry (inscribed shapes, cut-and-fold boxes).

  INTERPRETATION CHECKLIST
    • State the location.
    • State the value.
    • Attach units to both.
    • Relate to the original problem's wording.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Applications involving absolute extrema are optimisation problems: the
  quantity to be maximised or minimised is expressed as a function of one
  variable on a closed interval, and the closed-interval method finds its
  optimum.

The five operational truths:

  1. Every optimisation is an absolute-extrema problem in disguise.
       Once the objective is reduced to a function of one variable on a
       closed interval, the problem is exactly the closed-interval method.
       The modelling is what makes the problem hard; the calculus is routine.

  2. The modelling steps are the crux.
       Identify the objective, define variables, write the constraint,
       eliminate all but one variable, determine the domain. These five
       modelling steps turn a word problem into a calculus problem. Get them
       right, and the calculus is mechanical; get them wrong, and no amount
       of computation will save the answer.

  3. Endpoints are candidates.
       In applications, endpoints often correspond to physical boundaries
       zero production, zero dimension, maximum capacity, impact time. These
       are frequently where the optimum occurs. Checking only the interior
       misses the most important candidates.

  4. Location and value are distinct.
       The location is the choice (which x, which dimensions, which
       production level); the value is the outcome (which profit, which
       area, which cost). Report both, with units. Conflating them produces
       answers that are numerically right but physically wrong.

  5. Interpretation closes the loop.
       The answer is not x = 4 or f = 100 the answer is "a 10 m × 10 m
       square maximises the enclosed area at 100 m²." The interpretation
       translates the calculus back into the language of the original
       problem, making the solution useful.

The connection to the rest of calculus:

  Applications of absolute extrema are the point of calculus. All the
  machinery differentiation rules, critical points, the closed-interval
  method, the Extreme Value Theorem exists to solve problems like the ones
  in this topic. The connection runs both ways:

    • Differentiation rules: compute f'(x) accurately and efficiently.
    • Closed-interval method: finds the absolute extrema once f'(x) is known.
    • Interpretation: turns the result into a decision, a design, a forecast.

  The same workflow model, optimise, interpret appears throughout applied
  mathematics, economics, engineering, and physics. Constrained optimisation
  (Lagrange multipliers), linear programming, dynamic programming, and
  modern numerical optimisation are all generalisations of the closed-interval
  method to more complex settings. The core idea find the function, find its
  optimum, interpret the answer is the same at every level.

  The single most important formula:
    The closed-interval method's comparison:
      Absolute max = max{f(a), f(b), f(c₁), ..., f(cₙ)}
      Absolute min = min{f(a), f(b), f(c₁), ..., f(cₙ)}
    where c₁, ..., cₙ are the critical numbers in (a, b).

  The single most important discipline:
    Set up the problem completely before differentiating. State the
    objective, the constraint, the domain, and the interpretation all
    in words, with units. Then the calculus confirms the answer. Skipping
    the modelling produces impressive computations that answer the wrong
    question; skipping the interpretation produces correct computations
    that nobody can act on.

  The point of calculus is not to compute derivatives. It is to solve
  problems and the applications of absolute extrema are where that purpose
  becomes concrete.
  `,
  examples: [
    "Maximum area with 40 m of fencing: constraint 2x + 2y = 40 ⇒ y = 20 − x; A(x) = 20x − x² on [0, 20]; A'(x) = 20 − 2x ⇒ x = 10; A(0) = 0, A(10) = 100, A(20) = 0; max area 100 m² at x = 10, y = 10 (square)",
    "Minimum cost: C(x) = x² − 20x + 150 on [0, 20]; C'(x) = 2x − 20 ⇒ x = 10; C(0) = 150, C(10) = 50, C(20) = 150; min cost 50 at x = 10",
    "Maximum profit: R(x) = 100x − x², C(x) = 20x + 100 ⇒ P(x) = −x² + 80x − 100 on [0, 80]; P'(x) = −2x + 80 ⇒ x = 40; P(0) = −100, P(40) = 1500, P(80) = −100; max profit 1500 at x = 40",
    "Maximum height: h(t) = −16t² + 64t + 5 on [0, 4.08]; h'(t) = −32t + 64 ⇒ t = 2; h(0) = 5, h(2) = 69, h(4.08) ≈ 0; max height 69 ft at t = 2 s",
    "Minimum surface area: closed box with square base and volume 64 cm³; V = x²h = 64 ⇒ h = 64/x²; S(x) = 2x² + 4xh = 2x² + 256/x on (0, ∞); S'(x) = 4x − 256/x² ⇒ x = 4; S → ∞ as x → 0⁺ and x → ∞; S(4) = 96 cm²; optimal box is 4×4×4 cube",
    "Max area of rectangle inscribed in semicircle of radius R: vertices at (±x, 0) and (±x, √(R²−x²)); area A = 2x · √(R²−x²); max area at x = R/√2, area = R²",
    "Max volume of cylinder inscribed in sphere of radius R: V = πr²h with r² + (h/2)² = R²; V(h) = π(R² − h²/4)h; max at h = 2R/√3",
    "Min distance from point (1, 0) to y = x²: minimise D² = (x−1)² + (x²)²; D²'(x) = 2(x−1) + 4x³; critical x ≈ 0.589",
    "Endpoint dominates: f(x) = x² on [−3, 1]; f'(x) = 2x ⇒ x = 0; f(−3) = 9, f(0) = 0, f(1) = 1; max 9 at x = −3 (endpoint), min 0 at x = 0",
    "Endpoints share with interior: f(x) = x³ − 3x on [−2, 2]; f'(x) = 3x² − 3 ⇒ x = ±1; f(−2) = −2, f(−1) = 2, f(1) = −2, f(2) = 2; max 2 at x = −1 and x = 2; min −2 at x = −2 and x = 1",
    "Interpretation: not 'x = 10' but 'the rectangle is 10 m × 10 m, maximum area 100 m²'",
    "Interpretation: not 'x = 40' but 'produce 40 units to achieve a maximum profit of 1500 dollars'",
    "Units: maximum height 69 feet (not just '69'); maximum area 100 m² (not just '100')",
    "The workflow: identify objective → variables → constraint → one-variable objective → domain → differentiate → critical numbers → evaluate at critical numbers and endpoints → compare → interpret",
    "Constraint elimination: 2x + 2y = 40 ⇒ y = 20 − x; substitute into A = xy to get A(x) = x(20 − x)",
    "Domain from constraint: rectangle sides ≥ 0 ⇒ x ∈ [0, 20]; production ≥ 0 ⇒ x ∈ [0, 20]",
    "Open-domain handling: for the packaging problem, the domain is (0, ∞); argue via limits that S → ∞ at both ends, so the interior critical point must be the minimum",
    "Common error: forgetting endpoints (f(x) = x² on [−3, 1] maximum is at x = −3, not at the vertex x = 0)",
    "Common error: confusing location (x = 40 units) with value (profit = 1500 dollars)",
    "Common error: forgetting to interpret the answer is not the number, it's what the number means",
    "Common error: not using the constraint leaving two variables means no closed-interval method applies",
    "Common error: misidentifying the domain the physical constraints determine it, not the formula's natural domain",
    "Common error: reporting only the maximum when asked for both max and min usually problems ask for one, but always check the problem statement",
    "Common error: reporting a positive value as the minimum when the objective can be negative (e.g. profit −100 at zero production)",
    "Second-derivative test is a local test: f''(c) < 0 means local maximum, not necessarily absolute maximum compare with other candidates",
    "The Extreme Value Theorem: f continuous on closed [a, b] guarantees absolute max and min exist so the search is guaranteed to succeed",
  ],
};

export default topic;