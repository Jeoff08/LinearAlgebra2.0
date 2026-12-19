// filename: area-between-curves-calculus.ts

const topic = {
  id: "area-between-curves-calculus",
  title: "Area Between Curves A Calculus Perspective",
  summary:
    "The area between two curves is the definite integral of the vertical (or horizontal) distance between them. In calculus, this is the first application of the definite integral beyond the signed-area-under-one-curve case: it requires identifying intersection points, choosing the right slice orientation (vertical vs horizontal), determining the top-minus-bottom (or right-minus-left) ordering on each subinterval, and summing the pieces when the curves cross. This treatment develops the derivation from the definite integral, the intersection-finding step, the vertical and horizontal slice formulas, the crossing-splitting technique, the symmetry shortcuts, the area-between-curves-as-net-change interpretation, the relation to probability and economics, and the standard pitfalls.",
  details: `
The area between two curves y = f(x) and y = g(x) over an interval [a, b] is the definite integral of the vertical distance between them:

  A = ∫ from a to b [top(x) − bottom(x)] dx,

provided f(x) ≥ g(x) on [a, b]. When the curves cross inside the interval, the integral must be split at the crossings, and on each subinterval the integral is the difference of the function that is on top minus the one that is on the bottom. When the curves are easier to describe as x = f(y) and x = g(y), the horizontal-slice version is used:

  A = ∫ from c to d [right(y) − left(y)] dy.

This is the first genuinely geometric application of the definite integral beyond the area under a single positive curve. It exercises every skill of integral calculus: intersection finding, splitting, sign analysis, and antiderivative evaluation.

  • Vertical slices:    A = ∫ from a to b [top − bottom] dx.
  • Horizontal slices:  A = ∫ from c to d [right − left] dy.
  • Intersections:      solve f(x) = g(x) (or f(y) = g(y)).
  • Splitting:          split at every x (or y) where the top/bottom order changes.
  • Signed vs geometric: the integral of the difference gives the geometric area
                        only when the split has been done correctly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION AND THE DERIVATION FROM THE DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area between two curves is the limit of a sum of thin vertical rectangles. Partition [a, b] into n subintervals of width Δx. On each subinterval, the rectangle has height equal to the vertical distance between the curves:

  height = f(xᵢ*) − g(xᵢ*)   (if f is above g at xᵢ*).

The area of the rectangle is

  ΔAᵢ = [f(xᵢ*) − g(xᵢ*)] Δx.

Summing and taking the limit:

  A = lim(n→∞) Σ from i=1 to n [f(xᵢ*) − g(xᵢ*)] Δx = ∫ from a to b [f(x) − g(x)] dx.

The derivation is the same as for the area under a single curve, except that the rectangle's height is the *distance between the curves* rather than the distance from the curve to the x-axis. This is why the formula is "top minus bottom": the top function's height above the x-axis, minus the bottom function's height above the x-axis, equals the distance between the curves.

The formula is valid when f(x) ≥ g(x) on [a, b]. When the inequality reverses on part of the interval, the integral of the difference is the *signed* area between the curves, not the geometric area. To get the geometric area, the integral must be split at the crossings and the absolute value of the difference taken on each piece:

  A = ∫ from a to b |f(x) − g(x)| dx,

or equivalently

  A = Σ over each subinterval where the order is constant of |∫ [f − g] dx|.

This is the analogue, for the area between two curves, of the signed-vs-geometric distinction for the area under one curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING THE INTERSECTION POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limits of integration for the area between two curves are usually the x-coordinates of the points where the curves intersect. To find them, solve

  f(x) = g(x).

The solutions are the x-values where the curves cross. These become the boundaries of the region (or the split points when there are more than two intersections).

  Example line and parabola:
    y = 2x and y = x².
    2x = x²  ⇒  x² − 2x = 0  ⇒  x(x − 2) = 0  ⇒  x = 0, 2.
    The region is bounded by x = 0 and x = 2.

  Example two parabolas:
    y = x² and y = 2x − x².
    x² = 2x − x²  ⇒  2x² − 2x = 0  ⇒  2x(x − 1) = 0  ⇒  x = 0, 1.
    The region is bounded by x = 0 and x = 1.

  Example trigonometric:
    y = sin x and y = cos x on [0, π/4].
    sin x = cos x  ⇒  tan x = 1  ⇒  x = π/4.
    The region is bounded by x = 0 and x = π/4 (or by other given limits).

If the problem gives the limits explicitly (e.g., "between x = a and x = b"), the intersection finding is unnecessary but the order check (which function is on top) is still required.

If the curves intersect more than twice, the region may consist of several separate pieces. Each piece must be identified and integrated separately, and the areas summed. This is the general "split at every crossing" principle.

For the horizontal-slice version, the intersection finding is the same, but solved for y:

  f(y) = g(y).

The solutions are the y-values where the curves cross, and they become the limits of integration for the dy integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. VERTICAL SLICES THE "TOP MINUS BOTTOM" FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is bounded by curves given as y = f(x) and y = g(x), the natural approach is vertical slicing:

  A = ∫ from a to b [top(x) − bottom(x)] dx.

The top function is the one with the larger y-value on the interval. The bottom function has the smaller y-value. The height of each vertical slice is the vertical distance between the curves, and the width is dx.

Procedure:

  Step 1 Find the intersections (or use the given limits) to determine a and b.
  Step 2 Determine which function is on top on [a, b]. Test a sample point,
            or use the geometry of the graph.
  Step 3 Set up the integral ∫ from a to b [top − bottom] dx.
  Step 4 Find the antiderivative and evaluate at the limits.
  Step 5 Check that the result is positive (it must be, since top − bottom ≥ 0).

Worked example line y = 2x above parabola y = x² on [0, 2]:

  Top: 2x.  Bottom: x².
  A = ∫ from 0 to 2 (2x − x²) dx = [x² − x³/3] from 0 to 2 = 4 − 8/3 = 4/3.

Worked example parabola y = 4x − x² above line y = x on [0, 3]:

  Intersection: 4x − x² = x  ⇒  x² − 3x = 0  ⇒  x(x − 3) = 0  ⇒  x = 0, 3.
  Test x = 1: 4(1) − 1 = 3 > 1, so the parabola is on top.
  A = ∫ from 0 to 3 [(4x − x²) − x] dx = ∫ from 0 to 3 (3x − x²) dx
    = [3x²/2 − x³/3] from 0 to 3 = 27/2 − 9 = 9/2.

Worked example line y = x + 2 above parabola y = x² on [−1, 2]:

  Intersection: x + 2 = x²  ⇒  x² − x − 2 = 0  ⇒  (x − 2)(x + 1) = 0  ⇒  x = −1, 2.
  Test x = 0: 2 > 0, so the line is on top.
  A = ∫ from −1 to 2 [(x + 2) − x²] dx = ∫ from −1 to 2 (−x² + x + 2) dx
    = [−x³/3 + x²/2 + 2x] from −1 to 2
    = (−8/3 + 2 + 4) − (1/3 + 1/2 − 2)
    = (10/3) − (−7/6) = 20/6 + 7/6 = 27/6 = 9/2.

The three worked examples all use the same three-step procedure: find intersections, determine top/bottom, integrate the difference. The only variation is the algebra of the intersection finding and the antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. HORIZONTAL SLICES THE "RIGHT MINUS LEFT" FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is bounded by curves given as x = f(y) and x = g(y), or when the vertical-slice approach would require splitting into many pieces, the horizontal-slice approach is preferable:

  A = ∫ from c to d [right(y) − left(y)] dy.

The right function has the larger x-value, the left function has the smaller. The width of each horizontal slice is the horizontal distance between the curves, and the height is dy.

Procedure:

  Step 1 Find the y-coordinates of the intersections (or use given limits).
  Step 2 Determine which curve is on the right on [c, d].
  Step 3 Set up the integral ∫ from c to d [right − left] dy.
  Step 4 Evaluate.
  Step 5 Check positivity.

Worked example x = 2y on the right, x = y² on the left, on [0, 2]:

  Intersection: y² = 2y  ⇒  y(y − 2) = 0  ⇒  y = 0, 2.
  Test y = 1: 2 > 1, so x = 2y is on the right.
  A = ∫ from 0 to 2 (2y − y²) dy = [y² − y³/3] from 0 to 2 = 4 − 8/3 = 4/3.

Worked example x = y + 2 on the right, x = y² on the left, on [−1, 2]:

  Intersection: y + 2 = y²  ⇒  y² − y − 2 = 0  ⇒  (y − 2)(y + 1) = 0  ⇒  y = −1, 2.
  Test y = 0: 2 > 0, so the line is on the right.
  A = ∫ from −1 to 2 [(y + 2) − y²] dy = [y²/2 + 2y − y³/3] from −1 to 2
    = (2 + 4 − 8/3) − (1/2 − 2 + 1/3) = (10/3) − (−7/6) = 27/6 = 9/2.

Worked example x = √y on the right, x = y²/4 on the left, on [0, 4]:

  Intersection: √y = y²/4  ⇒  4√y = y²  ⇒  y = 0 or y = 4^(2/3) = 2^(4/3) ≈ 2.52,
  and also y = 4? No for y > 0, 4√y = y² ⟺ y^(3/2) = 4 ⟺ y = 4^(2/3).
  So the two curves cross at y = 4^(2/3). For y in (0, 4^(2/3)), √y > y²/4; for
  y in (4^(2/3), 4), y²/4 > √y. The region between them must be split at
  y = 4^(2/3), or the problem is misstated.

  This example shows that even with horizontal slices, a crossing inside the
  interval requires splitting.

The horizontal-slice formula is exactly the vertical-slice formula with the roles of x and y interchanged. The principle is the same: integrate the distance between the curves, with the orientation (right vs left) taken into account.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SPLITTING AT CROSSINGS THE GENERAL CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the curves cross inside the interval of interest, the top/bottom (or right/left) order changes at each crossing. The integral of the difference over the whole interval gives the *signed* area between the curves, not the geometric area. To get the geometric area:

  Step 1 Find all crossings of the curves in the interval of interest.
  Step 2 Split the interval at the crossings.
  Step 3 On each subinterval, determine which function is on top (or right).
  Step 4 Integrate the difference "top minus bottom" (or "right minus left")
            on each subinterval.
  Step 5 Sum the results.

The formula:

  A = Σ over subintervals of ∫ [top − bottom] dx.

This is the horizontal-split version of the area between curves, and it is the analogue of splitting at the zeros for the signed-vs-geometric distinction under a single curve.

Worked example curves crossing twice:

  f(x) = x³ and g(x) = x on [−1, 1].
  Intersection: x³ = x  ⇒  x(x² − 1) = 0  ⇒  x = −1, 0, 1.
  On (−1, 0): x³ < x (the line is on top).
  On (0, 1): x > x³ (the line is on top).
  Signed integral over [−1, 1]: ∫ (x³ − x) dx = 0 (odd function).
  Geometric area:
    |∫ from −1 to 0 (x − x³) dx| + |∫ from 0 to 1 (x − x³) dx|
    = |1/4| + |1/4| = 1/2.

Worked example trigonometric:

  f(x) = sin x and g(x) = cos x on [0, π].
  Intersection: sin x = cos x  ⇒  x = π/4.
  On (0, π/4): cos x > sin x.
  On (π/4, π): sin x > cos x.
  A = ∫ from 0 to π/4 (cos x − sin x) dx + ∫ from π/4 to π (sin x − cos x) dx
    = [sin x + cos x] from 0 to π/4 + [−cos x − sin x] from π/4 to π
    = (√2/2 + √2/2 − 1) + (1 − √2/2 − √2/2 + ... )

  Careful computation:
    First integral: [sin x + cos x] from 0 to π/4 = (√2/2 + √2/2) − (0 + 1) = √2 − 1.
    Second integral: [−cos x − sin x] from π/4 to π
      = (−cos π − sin π) − (−cos(π/4) − sin(π/4))
      = (1 − 0) − (−√2/2 − √2/2) = 1 + √2.
    Total: (√2 − 1) + (1 + √2) = 2√2.

The splitting step is what makes the area between curves a well-defined geometric quantity. Without splitting, the integral would give a signed value that cancels parts of the region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SYMMETRY SHORTCUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region between the curves is symmetric about the y-axis or the origin, the area can be computed on one side and doubled, or computed using the even/odd symmetry of the difference function.

  • If the difference f(x) − g(x) is even on a symmetric interval [−a, a],
    the region is symmetric about the y-axis, and

      A = 2 ∫ from 0 to a [top − bottom] dx.

  • If the difference f(x) − g(x) is odd on [−a, a], the signed integral is zero,
    but the geometric area is

      A = 2 ∫ from 0 to a |top − bottom| dx,

    and the split at zero is required.

  • If the region is symmetric about the x-axis (e.g., bounded by y = f(x) and
    y = −f(x) on [a, b]), the area is twice the area above the axis:

      A = 2 ∫ from a to b f(x) dx   (for f ≥ 0).

Worked example symmetric region:

  y = x² and y = 4 − x².
  Intersection: x² = 4 − x²  ⇒  2x² = 4  ⇒  x = ±√2.
  The region is symmetric about the y-axis.
  Top: 4 − x².  Bottom: x².
  A = 2 ∫ from 0 to √2 [(4 − x²) − x²] dx
    = 2 ∫ from 0 to √2 (4 − 2x²) dx
    = 2 [4x − 2x³/3] from 0 to √2
    = 2 (4√2 − 2·2√2/3)
    = 2 (4√2 − 4√2/3) = 2 · (8√2/3) = 16√2/3.

The symmetry shortcut reduces the integration interval from [−√2, √2] to [0, √2], halving the work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. RELATION TO THE DEFINITE INTEGRAL AND NET CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area between curves is the definite integral of the difference:

  A = ∫ from a to b [f(x) − g(x)] dx,

when f ≥ g on [a, b]. This is exactly the definite integral of the function h(x) = f(x) − g(x), interpreted as a signed area. The area between the curves is the signed area under h.

This connects to the net-change interpretation: if h is a rate of change, the area between the curves is the net change in the corresponding quantity. For example:

  • If h(x) = marginal revenue − marginal cost, the area between the curves
    is the net change in profit.
  • If h(t) = income rate − expenditure rate, the area is the net savings.
  • If h(x) = supply − demand (or vice versa), the area is the consumer or
    producer surplus.

The area between curves is therefore not only a geometric quantity but also a rate-of-change interpretation: it measures the accumulated difference between two quantities.

When the curves cross, the signed integral of the difference gives the *net* accumulated difference (which may cancel), while the geometric area between the curves gives the *total* accumulated absolute difference. Both are meaningful; the problem's wording determines which is wanted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. AREA BETWEEN CURVES IN PROBABILITY AND ECONOMICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area-between-curves formula is the mathematical form of several important quantities:

  • CONSUMER SURPLUS:
      CS = ∫ from 0 to q* [D(q) − p*] dq,
    where D(q) is the demand curve and p* is the market price. The surplus is
    the area between the demand curve and the price line.

  • PRODUCER SURPLUS:
      PS = ∫ from 0 to q* [p* − S(q)] dq,
    where S(q) is the supply curve. The surplus is the area between the price
    line and the supply curve.

  • PROBABILITY BETWEEN VALUES:
      P(a ≤ X ≤ b) = ∫ from a to b f(x) dx,
    where f is the probability density. The probability is the area under the
    density curve between a and b.

  • LORENZ CURVE AND GINI COEFFICIENT:
      The Gini coefficient is twice the area between the Lorenz curve and the
      line of perfect equality y = x.

  • NET PRESENT VALUE:
      The area between the income rate curve and the discount curve gives the
      net present value of a continuous cash flow.

Each of these is the area between two curves: the top curve is the "benefit" or "upper" quantity, the bottom curve is the "cost" or "lower" quantity, and the integral is the accumulated difference. The geometry and the economics are the same.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Line and parabola (vertical):

  y = 2x and y = x².
  Intersections: x = 0, 2.
  Top: 2x.  Bottom: x².
  A = ∫ from 0 to 2 (2x − x²) dx = [x² − x³/3] from 0 to 2 = 4 − 8/3 = 4/3.

Problem 2 Two parabolas (vertical):

  y = x² and y = 2x − x².
  Intersections: x² = 2x − x²  ⇒  2x² − 2x = 0  ⇒  x = 0, 1.
  Top: 2x − x².  Bottom: x².
  A = ∫ from 0 to 1 (2x − 2x²) dx = [x² − (2/3)x³] from 0 to 1 = 1 − 2/3 = 1/3.

Problem 3 Exponential and line (vertical):

  y = e^x and y = x + 1 on [0, 1].
  e^x ≥ x + 1 on [0, 1] (since e^x is convex and tangent to x + 1 at x = 0).
  Top: e^x.  Bottom: x + 1.
  A = ∫ from 0 to 1 (e^x − x − 1) dx = [e^x − x²/2 − x] from 0 to 1
    = (e − 1/2 − 1) − (1 − 0 − 0) = e − 3/2.

Problem 4 Horizontal slices:

  x = 2y and x = y².
  Intersections: y = 0, 2.
  Right: 2y.  Left: y².
  A = ∫ from 0 to 2 (2y − y²) dy = [y² − y³/3] from 0 to 2 = 4 − 8/3 = 4/3.

Problem 5 Crossing curves (split):

  y = x³ and y = x on [−1, 1].
  Intersections: x = −1, 0, 1.
  On (−1, 0): top is x, bottom is x³.
  On (0, 1): top is x, bottom is x³.
  Signed: ∫ from −1 to 1 (x³ − x) dx = 0.
  Geometric: 2 ∫ from 0 to 1 (x − x³) dx = 2[x²/2 − x⁴/4] from 0 to 1 = 2(1/4) = 1/2.

Problem 6 Trigonometric crossing:

  y = sin x and y = cos x on [0, π/2].
  Intersection: x = π/4.
  On (0, π/4): cos > sin.  On (π/4, π/2): sin > cos.
  A = ∫ from 0 to π/4 (cos x − sin x) dx + ∫ from π/4 to π/2 (sin x − cos x) dx
    = (√2 − 1) + (√2 − 1) = 2√2 − 2.

Problem 7 Symmetric region:

  y = x² and y = 4 − x².
  Intersections: x = ±√2.
  Top: 4 − x².  Bottom: x².
  A = 2 ∫ from 0 to √2 (4 − 2x²) dx = 2[4x − 2x³/3] from 0 to √2 = 2(4√2 − 4√2/3)
    = 2(8√2/3) = 16√2/3.

Problem 8 Economics application:

  Demand: p = 100 − 2q.  Supply: p = 20 + 2q.
  Equilibrium: 100 − 2q = 20 + 2q  ⇒  80 = 4q  ⇒  q* = 20,  p* = 60.
  Consumer surplus: ∫ from 0 to 20 [(100 − 2q) − 60] dq = ∫ from 0 to 20 (40 − 2q) dq
    = [40q − q²] from 0 to 20 = 800 − 400 = 400.
  Producer surplus: ∫ from 0 to 20 [60 − (20 + 2q)] dq = ∫ from 0 to 20 (40 − 2q) dq
    = 400.
  Total surplus = 800.

These examples cover every skill of the topic: vertical slicing, horizontal slicing, crossing curves, symmetry, trigonometry, and economics. The pattern is the same throughout: find the intersections, determine the top/bottom (or right/left), integrate the difference, and split at the crossings if any.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Subtracting in the wrong order.
    The formula is top minus bottom, not bottom minus top. The wrong order
    gives the negative of the correct area.

  Mistake 2: Forgetting to find the intersection points.
    The limits of integration must be the x-coordinates (or y-coordinates) of
    the region's boundaries. Guessing or using the wrong limits gives the wrong
    area.

  Mistake 3: Assuming the first-listed function is on top.
    The order in which the curves are listed in the problem does not indicate
    which is on top. Test a sample point in the interval.

  Mistake 4: Not splitting at crossings.
    If the curves cross inside the interval, integrating the difference over
    the whole interval gives the signed area, not the geometric area. Split at
    each crossing.

  Mistake 5: Using the wrong variable of integration.
    If the curves are given as x = f(y), integrate with respect to y (using
    right minus left). Mixing x-limits with a dy integral (or vice versa)
    gives nonsense.

  Mistake 6: Not checking the sign of the answer.
    Area must be positive. A negative result signals a reversed subtraction or
    a missing split.

  Mistake 7: Forgetting square units.
    Area is measured in square units (cm², m², etc.). A bare number is not
    a complete answer.

  Mistake 8: Using the intersection equation incorrectly for horizontal slices.
    When integrating with respect to y, the intersections must be found by
    solving f(y) = g(y), not f(x) = g(x).

  Mistake 9: Misapplying the symmetry shortcut.
    The shortcut A = 2∫ from 0 to a requires the region to be symmetric about
    the y-axis. Not all symmetric-looking regions are symmetric in this sense.

  Mistake 10: Assuming the curves are functions of x.
    If a curve is given as x = f(y) or as an implicit equation, it may need to
    be converted or handled with horizontal slices. Not all curves can be
    written as y = f(x).

  Mistake 11: Using the wrong antiderivative for the difference.
    The integrand is f(x) − g(x); its antiderivative is F(x) − G(x), where F
    and G are the antiderivatives of f and g respectively. Do not integrate
    f and g separately over different intervals.

  Mistake 12: Forgetting the absolute value in geometric area.
    For geometric area between crossing curves, the integral of the difference
    must be split at the crossings, and each piece taken in absolute value.
    ∫ (f − g) dx is the signed area, not the geometric area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  VERTICAL SLICES (dx)
    A = ∫ from a to b [top(x) − bottom(x)] dx.
    Limits a, b: intersection x-values (or given limits).
    Top/bottom: the function with larger/smaller y-value on the interval.

  HORIZONTAL SLICES (dy)
    A = ∫ from c to d [right(y) − left(y)] dy.
    Limits c, d: intersection y-values (or given limits).
    Right/left: the function with larger/smaller x-value on the interval.

  INTERSECTION FINDING
    Vertical:   solve f(x) = g(x) for x.
    Horizontal: solve f(y) = g(y) for y.

  SPLITTING AT CROSSINGS
    A = Σ over subintervals of ∫ [top − bottom] dx.
    Each crossing is a split point. Each piece contributes positive area.

  SYMMETRY
    If f − g is even on [−a, a]: A = 2∫ from 0 to a [top − bottom] dx.
    If f − g is odd: signed area is 0, geometric area requires a split.

  SIGNED VS GEOMETRIC
    Signed:    ∫ from a to b [f(x) − g(x)] dx  (may cancel).
    Geometric: ∫ from a to b |f(x) − g(x)| dx  (split at crossings).

  NET CHANGE INTERPRETATION
    ∫ [f − g] dx = accumulated difference between f and g.
    If f and g are rates, the area is the net change in the accumulated quantity.

  ECONOMICS
    Consumer surplus: ∫ from 0 to q* [D(q) − p*] dq.
    Producer surplus: ∫ from 0 to q* [p* − S(q)] dq.

  WORKED EXAMPLE RESULTS
    y = 2x, y = x² on [0, 2]: A = 4/3.
    y = x², y = 2x − x² on [0, 1]: A = 1/3.
    y = x + 2, y = x² on [−1, 2]: A = 9/2.
    x = 2y, x = y² on [0, 2]: A = 4/3.
    y = x³, y = x on [−1, 1]: signed 0; geometric 1/2.
    y = sin x, y = cos x on [0, π/2]: A = 2√2 − 2.
    y = x², y = 4 − x²: A = 16√2/3.
    Consumer surplus: D = 100 − 2q, S = 20 + 2q, q* = 20, p* = 60: CS = 400.

  COMMON MISTAKES
    Wrong subtraction order; forgetting intersections; assuming top function;
    not splitting at crossings; wrong integration variable; negative answer;
    missing square units; wrong symmetry shortcut; non-functional curves;
    wrong antiderivative; missing absolute value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The area between two curves is the definite integral of the distance between
  them: top minus bottom for vertical slices, right minus left for horizontal
  slices. When the curves cross, the integral must be split at the crossings
  and the pieces summed.

The five operational truths:

  1. The area between curves is the integral of the difference.
       A = ∫ [top − bottom] dx (or ∫ [right − left] dy). The integrand is the
       vertical (or horizontal) distance between the curves, and the integral
       accumulates this distance over the interval.

  2. The intersection points determine the limits.
       Solve f(x) = g(x) (or f(y) = g(y)) to find the boundaries of the region.
       These become the limits of integration, or the split points when there
       are multiple crossings.

  3. The order (top/bottom or right/left) matters.
       Subtracting in the wrong order gives the negative of the correct area.
       Test a sample point to determine which function is on top, or read the
       geometry of the graph.

  4. Splitting at crossings gives the geometric area.
       When the curves cross, the integral of the difference gives the signed
       area. To get the geometric area, split at each crossing and take the
       absolute value of the difference on each piece. This is the analogue of
       splitting at zeros for the area under one curve.

  5. Vertical vs horizontal slices choose the simpler approach.
       Use vertical slices (dx) when the curves are given as y = f(x) and the
       top/bottom boundaries are easy to identify. Use horizontal slices (dy)
       when the curves are given as x = f(y) or when vertical slicing would
       require many splits. The choice can dramatically simplify the algebra.

The area between curves is the simplest application of the definite integral
beyond the area under one curve. It is the model for every accumulation-of-
difference problem: consumer and producer surplus, net savings, probability
between values, and the Gini coefficient. Master the intersection-finding step,
the top-minus-bottom (or right-minus-left) rule, and the splitting-at-crossings
technique, and every area-between-curves problem becomes a systematic exercise:
find the intersections, identify the ordering, integrate the difference, and
sum the pieces.
  `,
  examples: [
    "Area between y = 2x and y = x² on [0, 2]: A = ∫ from 0 to 2 (2x − x²) dx = 4/3",
    "Area between y = x² and y = 2x − x² on [0, 1]: A = ∫ from 0 to 1 (2x − 2x²) dx = 1/3",
    "Area between y = x + 2 and y = x² on [−1, 2]: A = ∫ from −1 to 2 (x + 2 − x²) dx = 9/2",
    "Area between y = e^x and y = x + 1 on [0, 1]: A = e − 3/2",
    "Area between x = 2y and x = y² on [0, 2]: A = ∫ from 0 to 2 (2y − y²) dy = 4/3",
    "Area between x = y + 2 and x = y² on [−1, 2]: A = 9/2",
    "Area between y = x³ and y = x on [−1, 1]: signed = 0; geometric = 1/2 (split at x = 0)",
    "Area between y = sin x and y = cos x on [0, π/2]: A = 2√2 − 2 (split at x = π/4)",
    "Area between y = x² and y = 4 − x² on [−√2, √2]: A = 2∫ from 0 to √2 (4 − 2x²) dx = 16√2/3 (symmetry)",
    "Area between y = √x and y = x² on [0, 1]: A = ∫ from 0 to 1 (√x − x²) dx = 2/3 − 1/3 = 1/3",
    "Consumer surplus: D = 100 − 2q, S = 20 + 2q, equilibrium q* = 20, p* = 60: CS = ∫ from 0 to 20 (40 − 2q) dq = 400",
    "Producer surplus: PS = ∫ from 0 to 20 [60 − (20 + 2q)] dq = 400",
    "Total surplus = CS + PS = 800",
    "Vertical slice formula: A = ∫ from a to b [top − bottom] dx",
    "Horizontal slice formula: A = ∫ from c to d [right − left] dy",
    "Intersection finding (vertical): solve f(x) = g(x) for x",
    "Intersection finding (horizontal): solve f(y) = g(y) for y",
    "Splitting at crossings: A = Σ over subintervals of ∫ [top − bottom] dx",
    "Signed vs geometric: ∫ (f − g) dx vs ∫ |f − g| dx",
    "Symmetry: if f − g is even on [−a, a], A = 2∫ from 0 to a [top − bottom] dx",
    "Net change interpretation: ∫ [f − g] dx is the accumulated difference between f and g",
    "Common error: subtracting bottom minus top gives the negative of the correct area",
    "Common error: not finding intersections the limits must be the x-coordinates of the boundaries",
    "Common error: assuming the first-listed function is on top test a sample point",
    "Common error: not splitting at crossings the integral of the difference gives signed area, not geometric area",
    "Common error: using x-limits with a dy integral the limits must match the integration variable",
    "Common error: forgetting square units area is measured in square units",
    "Common error: misapplying the symmetry shortcut the region must actually be symmetric about the axis",
  ],
};

export default topic;