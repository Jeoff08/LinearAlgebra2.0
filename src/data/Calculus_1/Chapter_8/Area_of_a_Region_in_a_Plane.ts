// filename: area-of-a-region-in-a-plane-calculus.ts

const topic = {
  id: "area-of-a-region-in-a-plane-calculus",
  title: "Area of a Region in a Plane A Calculus Perspective",
  summary:
    "The area of a planar region is the definite integral of the distance between its bounding curves. In calculus, every area problem area under one curve, area between two curves, area bounded by curves crossing the axes, area computed with horizontal slices, area in polar coordinates reduces to the same framework: identify the region, find the bounding curves, choose the slice orientation, integrate the distance between the boundaries, and sum the pieces if the boundaries change order. This treatment develops the unified framework, the vertical and horizontal slice formulas, the signed-vs-geometric distinction, the splitting-at-crossings technique, the area-under-one-curve and area-between-two-curves cases as special cases, the symmetry shortcuts, the applications (work, probability, economics, geometry), and the standard pitfalls.",
  details: `
The area of a region in a plane is the two-dimensional measure of the space enclosed by its boundary. In geometry, the boundary is made of straight segments or simple curves, and the area is computed from formulas (rectangle, triangle, circle). In calculus, the boundary is made of arbitrary curves, and the area is computed by the definite integral. Every area problem in calculus is a special case of the same framework:

  1. Identify the region and its bounding curves.
  2. Find the intersection points that determine the limits.
  3. Choose the slice orientation (vertical or horizontal).
  4. Determine which curve is the upper/right boundary and which is the lower/left.
  5. Integrate the distance between the boundaries over the interval.
  6. If the boundaries change order, split at the crossing points and sum the pieces.

The two formulas that encode this framework are:

  Vertical slices:    A = ∫ from a to b [top(x) − bottom(x)] dx.
  Horizontal slices:  A = ∫ from c to d [right(y) − left(y)] dy.

Every other area formula area under a positive curve, area under a sign-changing curve, area between two curves, area bounded by curves crossing each other is a special case or a direct application of these two formulas, with the appropriate handling of signs and crossings.

  • Area under one curve:        special case with bottom = 0 (the x-axis).
  • Area between two curves:      general case with two explicit boundary curves.
  • Signed vs geometric:          the integral gives signed area; geometric area requires |·| and splitting.
  • Symmetry:                     even/odd shortcuts reduce the integral on symmetric intervals.
  • General regions:              split at every point where the boundary order changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FUNDAMENTAL IDEA PARTITION, APPROXIMATE, INTEGRATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area of any planar region is defined by a limiting process:

  1. PARTITION the region into thin slices (vertical or horizontal).
  2. APPROXIMATE each slice by a rectangle whose height (or width) is the
     distance between the bounding curves at that point.
  3. SUM the rectangle areas to get a Riemann sum.
  4. INTEGRATE (take the limit as the slice width goes to zero) to get the exact area.

For vertical slices, the height of the rectangle at x is the vertical distance between the upper and lower boundaries:

  height(x) = top(x) − bottom(x),

and the area of the slice is height(x) · dx. Summing and taking the limit:

  A = ∫ from a to b [top(x) − bottom(x)] dx.

For horizontal slices, the width of the rectangle at y is the horizontal distance between the right and left boundaries:

  width(y) = right(y) − left(y),

and the area of the slice is width(y) · dy. Summing and taking the limit:

  A = ∫ from c to d [right(y) − left(y)] dy.

The two formulas are the same idea in two orientations. The choice between them is a matter of convenience: use whichever orientation makes the boundaries easier to describe and the integral easier to evaluate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. AREA UNDER ONE CURVE THE SIMPLEST CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest area problem is the area under a single curve y = f(x) from x = a to x = b, above the x-axis. This is the special case of the area-between-two-curves formula with the bottom boundary being the x-axis (g(x) = 0):

  A = ∫ from a to b [f(x) − 0] dx = ∫ from a to b f(x) dx,

provided f(x) ≥ 0 on [a, b].

  Worked example f(x) = x² on [0, 2]:

    A = ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3.

  Worked example f(x) = sin x on [0, π]:

    A = ∫ from 0 to π sin x dx = [−cos x] from 0 to π = 2.

  Worked example f(x) = e^x on [0, 1]:

    A = ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

The area-under-one-curve formula is the prototype. Every other area formula generalizes it by replacing the x-axis with another boundary curve or by orienting the slices horizontally.

When f is not non-negative on [a, b], the integral gives the signed area (positive where f > 0, negative where f < 0). To get the geometric area, use the absolute value and split at the zeros of f:

  A = ∫ from a to b |f(x)| dx,

  or equivalently, split at the zeros of f on [a, b] and sum the absolute values of the integrals on each piece.

This is the first and most important instance of the signed-vs-geometric distinction that runs through all area problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AREA BETWEEN TWO CURVES THE GENERAL CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is bounded above by y = f(x) and below by y = g(x), the area is

  A = ∫ from a to b [f(x) − g(x)] dx,

provided f(x) ≥ g(x) on [a, b]. The integrand is the vertical distance between the curves, and the limits are the intersection x-values (or given limits).

Worked example y = 2x above y = x² on [0, 2]:

  Intersection: 2x = x²  ⇒  x(x − 2) = 0  ⇒  x = 0, 2.
  A = ∫ from 0 to 2 (2x − x²) dx = [x² − x³/3] from 0 to 2 = 4 − 8/3 = 4/3.

Worked example y = x + 2 above y = x² on [−1, 2]:

  Intersection: x + 2 = x²  ⇒  x² − x − 2 = 0  ⇒  x = −1, 2.
  A = ∫ from −1 to 2 (x + 2 − x²) dx = [x²/2 + 2x − x³/3] from −1 to 2 = 9/2.

Worked example y = 4 − x² above y = x² on [−√2, √2]:

  Intersection: 4 − x² = x²  ⇒  x² = 2  ⇒  x = ±√2.
  A = ∫ from −√2 to √2 (4 − 2x²) dx = [4x − 2x³/3] from −√2 to √2 = 16√2/3.
  (Or by symmetry: A = 2 ∫ from 0 to √2 (4 − 2x²) dx.)

The area-between-two-curves formula is the general case: the area under one curve is the special case g(x) = 0, and the area between two curves that cross requires splitting at the crossings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. HORIZONTAL SLICES THE dy FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is bounded on the right by x = f(y) and on the left by x = g(y), or when vertical slicing would require splitting into many pieces, horizontal slicing is preferred:

  A = ∫ from c to d [right(y) − left(y)] dy.

The limits are the y-values of the intersection points (or given limits). The integrand is the horizontal distance between the curves.

Worked example x = 2y on the right, x = y² on the left, for y in [0, 2]:

  Intersection: 2y = y²  ⇒  y(y − 2) = 0  ⇒  y = 0, 2.
  A = ∫ from 0 to 2 (2y − y²) dy = [y² − y³/3] from 0 to 2 = 4/3.

Worked example x = y + 2 on the right, x = y² on the left, for y in [−1, 2]:

  Intersection: y + 2 = y²  ⇒  y² − y − 2 = 0  ⇒  y = −1, 2.
  A = ∫ from −1 to 2 (y + 2 − y²) dy = [y²/2 + 2y − y³/3] from −1 to 2 = 9/2.

The horizontal-slice formula is the same as the vertical-slice formula with x and y interchanged. The choice between them is purely a matter of convenience: whichever orientation makes the boundaries easier to express and the integral easier to evaluate is the better choice.

When the region is bounded by curves that are not functions of y (e.g., a circle), horizontal slicing may require splitting the curve into pieces. In such cases, vertical slicing may be preferred, or the region may be handled by converting to parametric or polar form (a more advanced topic).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SPLITTING AT CROSSINGS THE GENERAL RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the bounding curves cross inside the interval of interest, the top/bottom (or right/left) order changes at each crossing. The integral of the difference over the whole interval gives the *signed* area, not the geometric area. To get the geometric area:

  Step 1 Find all crossings in the interval.
  Step 2 Split the interval at each crossing.
  Step 3 On each subinterval, identify which curve is on top (or right).
  Step 4 Integrate the difference "top minus bottom" (or "right minus left")
            on each subinterval.
  Step 5 Sum the results.

The general formula:

  A = Σ over subintervals of ∫ [top − bottom] dx.

This is the same principle as splitting at the zeros for a single curve. The area between two curves is the sum of the absolute areas of the pieces, which is the integral of the absolute difference:

  A = ∫ from a to b |f(x) − g(x)| dx.

Worked example y = x³ and y = x on [−1, 1]:

  Crossings: x³ = x  ⇒  x = −1, 0, 1.
  On (−1, 0): x > x³ (the line is on top).
  On (0, 1): x > x³ (the line is on top).
  Signed integral: ∫ from −1 to 1 (x³ − x) dx = 0.
  Geometric area: ∫ from −1 to 1 |x − x³| dx
    = ∫ from −1 to 0 (x − x³) dx + ∫ from 0 to 1 (x − x³) dx
    = 1/4 + 1/4 = 1/2.

Worked example y = sin x and y = cos x on [0, π/2]:

  Crossing: x = π/4.
  On (0, π/4): cos > sin.
  On (π/4, π/2): sin > cos.
  A = ∫ from 0 to π/4 (cos − sin) dx + ∫ from π/4 to π/2 (sin − cos) dx
    = (√2 − 1) + (√2 − 1) = 2√2 − 2.

The splitting rule is what makes area a well-defined geometric quantity. Without it, the integral of the difference gives a signed value that can undercount or overcount the region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SIGNED AREA VERSUS GEOMETRIC AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral of a function gives the *signed* area: positive where the function is positive, negative where it is negative. The *geometric* area of the region is always non-negative. The two coincide only when the function has constant sign on the interval.

  Signed area:    ∫ from a to b f(x) dx.
  Geometric area: ∫ from a to b |f(x)| dx (split at the zeros of f).

For the area between two curves:

  Signed area:    ∫ from a to b [f(x) − g(x)] dx.
  Geometric area: ∫ from a to b |f(x) − g(x)| dx (split at the crossings).

The distinction is essential in applications:

  • If the problem asks for "the area of the region," the answer is the
    geometric area.
  • If the problem asks for "the integral" or "the net change," the answer is
    the signed area.

The signed area is the right tool for net-change problems (displacement, net
profit, net savings). The geometric area is the right tool for area problems
(region bounded by curves, surface area, total distance).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SYMMETRY SHORTCUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Symmetry reduces the integration interval and often simplifies the computation:

  • Even function on a symmetric interval:
      ∫ from −a to a f(x) dx = 2 ∫ from 0 to a f(x) dx.

  • Odd function on a symmetric interval:
      ∫ from −a to a f(x) dx = 0.

  • Region symmetric about the y-axis (between two curves):
      If the region is symmetric about the y-axis, A = 2 ∫ from 0 to a
      [top − bottom] dx, where a is the half-width of the region.

  • Region symmetric about the x-axis (bounded by y = f(x) and y = −f(x)):
      A = 2 ∫ from a to b f(x) dx   (for f ≥ 0).

Worked example y = x² and y = 4 − x²:

  The region is symmetric about the y-axis.
  A = 2 ∫ from 0 to √2 (4 − 2x²) dx = 2[4x − 2x³/3] from 0 to √2 = 16√2/3.

Symmetry shortcuts are especially useful when the integral is otherwise tedious, and they are a standard feature of exam problems involving symmetric regions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. AREA OF A REGION BOUNDED BY SEVERAL CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region is bounded by more than two curves, the general framework still applies:

  Step 1 Find all intersection points of the bounding curves.
  Step 2 Identify the region (sketch it).
  Step 3 Split the region into pieces such that on each piece, there is a
            clear top and bottom (or right and left) curve.
  Step 4 Integrate the difference on each piece.
  Step 5 Sum the results.

Worked example region bounded by y = x², y = 2 − x, and y = 0:

  Intersection of y = x² and y = 2 − x: x² = 2 − x ⇒ x² + x − 2 = 0 ⇒ x = 1, −2.
  The region is bounded on the left by x = −2 (where y = x² meets y = 0 at the
  origin? No: y = x² meets y = 0 at x = 0, not x = −2. Let me check:
    y = 2 − x meets y = 0 at x = 2.
    y = x² meets y = 0 at x = 0.
    y = x² and y = 2 − x meet at x = 1 (and x = −2, but that's outside the
    region bounded by y = 0).
  So the region is bounded by:
    y = x² from x = 0 to x = 1 (lower boundary: y = 0),
    y = 2 − x from x = 1 to x = 2 (lower boundary: y = 0).
  A = ∫ from 0 to 1 x² dx + ∫ from 1 to 2 (2 − x) dx
    = 1/3 + 1/2 = 5/6.

This example shows the general procedure: split at the intersection points, identify the region on each piece, and integrate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS OF AREA THE UNIVERSAL FRAMEWORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area-of-a-region framework applies to every "accumulate a difference" problem:

  • GEOMETRY:
      Area between curves, area bounded by curves, area of a region defined by
      inequalities.

  • PHYSICS:
      Work: W = ∫ from a to b F(x) dx (area under the force-displacement graph).
      Displacement: ∫ v(t) dt (signed area under the velocity-time graph).
      Distance: ∫ |v(t)| dt (geometric area under the velocity-time graph).

  • PROBABILITY:
      P(a ≤ X ≤ b) = ∫ from a to b f(x) dx (area under the probability density).

  • ECONOMICS:
      Consumer surplus: ∫ from 0 to q* [D(q) − p*] dq (area between the demand
      curve and the price line).
      Producer surplus: ∫ from 0 to q* [p* − S(q)] dq (area between the price
      line and the supply curve).
      Gini coefficient: twice the area between the Lorenz curve and the line
      of perfect equality.

  • BIOLOGY:
      Cardiac output: area under the concentration-time curve.

Each application is the same framework: identify the two boundaries (or the boundary and the axis), choose the slice orientation, integrate the distance, and handle signs and crossings. The geometry is universal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Area under one curve:

  f(x) = x² on [0, 2].
  A = ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3.

Problem 2 Area under a trigonometric curve:

  f(x) = sin x on [0, π].
  A = ∫ from 0 to π sin x dx = [−cos x] from 0 to π = 2.

Problem 3 Area between two curves:

  y = 2x and y = x² on [0, 2].
  Intersection: x = 0, 2.
  A = ∫ from 0 to 2 (2x − x²) dx = 4/3.

Problem 4 Area with horizontal slices:

  x = 2y and x = y² for y in [0, 2].
  Intersection: y = 0, 2.
  A = ∫ from 0 to 2 (2y − y²) dy = 4/3.

Problem 5 Signed vs geometric:

  f(x) = −x on [0, 2].
  Signed: ∫ from 0 to 2 (−x) dx = −2.
  Geometric: |−2| = 2.

Problem 6 Function crossing the axis:

  f(x) = x on [−1, 1].
  Signed: ∫ from −1 to 1 x dx = 0.
  Geometric: |∫ from −1 to 0 x dx| + |∫ from 0 to 1 x dx| = 1/2 + 1/2 = 1.

Problem 7 Curves crossing:

  y = x³ and y = x on [−1, 1].
  Signed: 0.  Geometric: 1/2 (split at x = 0).

Problem 8 Symmetry:

  y = x² and y = 4 − x².
  A = 2 ∫ from 0 to √2 (4 − 2x²) dx = 16√2/3.

Problem 9 Several curves:

  Region bounded by y = x², y = 2 − x, and y = 0.
  A = ∫ from 0 to 1 x² dx + ∫ from 1 to 2 (2 − x) dx = 1/3 + 1/2 = 5/6.

Problem 10 Economics application:

  Demand: D(q) = 100 − 2q, supply: S(q) = 20 + 2q.
  Equilibrium: q* = 20, p* = 60.
  Consumer surplus: ∫ from 0 to 20 (100 − 2q − 60) dq = 400.
  Producer surplus: ∫ from 0 to 20 (60 − 20 − 2q) dq = 400.

These examples cover the full range: area under one curve, area under a trigonometric curve, area between two curves, horizontal slices, signed vs geometric, functions crossing the axis, curves crossing each other, symmetry, several curves, and an economics application. The framework is the same throughout: identify the boundaries, choose the orientation, integrate the distance, and handle signs and crossings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing signed area with geometric area.
    ∫ f is signed; ∫ |f| is geometric. When f changes sign, they differ.

  Mistake 2: Subtracting in the wrong order.
    Top minus bottom, not bottom minus top. The wrong order gives the negative
    of the correct area.

  Mistake 3: Not finding intersection points.
    The limits of integration must be the x-coordinates (or y-coordinates) of
    the boundaries. Guessing or using the wrong limits gives the wrong answer.

  Mistake 4: Assuming the first-listed function is on top.
    Test a sample point in the interval, or read the graph.

  Mistake 5: Not splitting at crossings.
    If the curves cross, the integral of the difference gives the signed area,
    not the geometric area. Split at each crossing.

  Mistake 6: Using the wrong variable of integration.
    If the curves are given as x = f(y), integrate with respect to y. Mixing
    x-limits with dy (or vice versa) is a sign of incomplete setup.

  Mistake 7: Forgetting square units.
    Area is measured in square units (cm², m², etc.).

  Mistake 8: Misapplying symmetry.
    The shortcuts require the region to be symmetric about the axis. Not all
    symmetric-looking regions are.

  Mistake 9: Using a single integral when the region requires splitting.
    If the top/bottom (or right/left) order changes inside the interval, the
    region must be split at the crossing points.

  Mistake 10: Forgetting to check whether the integral gives a positive result.
    A negative answer for a geometric area signals a reversed subtraction, a
    missing split, or an arithmetic error.

  Mistake 11: Assuming all curves are functions of x.
    Some curves are better described as x = f(y) or as parametric curves.
    Choose the orientation that matches the description.

  Mistake 12: Using the wrong antiderivative for the difference.
    The antiderivative of f − g is F − G, where F' = f and G' = g. Do not
    integrate f and g over different intervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL FRAMEWORK
    1. Identify the region and its boundaries.
    2. Find the intersection points (limits).
    3. Choose the slice orientation (dx or dy).
    4. Identify top/bottom (or right/left).
    5. Integrate the distance between the boundaries.
    6. Split and sum if the boundaries change order.

  VERTICAL SLICES (dx)
    A = ∫ from a to b [top(x) − bottom(x)] dx.

  HORIZONTAL SLICES (dy)
    A = ∫ from c to d [right(y) − left(y)] dy.

  AREA UNDER ONE CURVE
    A = ∫ from a to b f(x) dx   (for f ≥ 0).
    A = ∫ from a to b |f(x)| dx  (for general f; split at zeros).

  AREA BETWEEN TWO CURVES
    A = ∫ from a to b [f(x) − g(x)] dx   (for f ≥ g).
    A = ∫ from a to b |f(x) − g(x)| dx  (for crossing curves; split at crossings).

  SIGNED VS GEOMETRIC
    Signed:    ∫ from a to b f(x) dx.
    Geometric: ∫ from a to b |f(x)| dx.

  SYMMETRY
    Even f on [−a, a]:  ∫ from −a to a f = 2∫ from 0 to a f.
    Odd f on [−a, a]:   ∫ from −a to a f = 0.
    Symmetric region:   A = 2∫ over half the region.

  SPLITTING AT CROSSINGS
    A = Σ over subintervals of ∫ [top − bottom] dx.
    Each crossing is a split point.

  WORKED EXAMPLE RESULTS
    f(x) = x² on [0, 2]:       A = 8/3.
    f(x) = sin x on [0, π]:    A = 2.
    y = 2x, y = x² on [0, 2]:  A = 4/3.
    x = 2y, x = y² on [0, 2]:  A = 4/3.
    f(x) = −x on [0, 2]:       signed −2, geometric 2.
    y = x³, y = x on [−1, 1]:  signed 0, geometric 1/2.
    y = x², y = 4 − x²:        A = 16√2/3.
    Region bounded by y = x², y = 2 − x, y = 0: A = 5/6.
    Consumer surplus (D = 100 − 2q, S = 20 + 2q, q* = 20, p* = 60): CS = 400.

  APPLICATIONS
    Work, displacement, distance, probability, consumer surplus, producer
    surplus, Gini coefficient, cardiac output, and any "accumulate a difference"
    problem.

  COMMON MISTAKES
    Confusing signed and geometric area; subtracting in the wrong order; not
    finding intersections; assuming the top function; not splitting at crossings;
    wrong variable of integration; forgetting square units; misapplying symmetry;
    not checking positivity; assuming all curves are functions of x; using the
    wrong antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The area of a region in a plane is the definite integral of the distance
  between its bounding curves. Every area problem in calculus area under one
  curve, area between two curves, area bounded by crossing curves, area computed
  with horizontal slices is a special case of the same framework: identify the
  boundaries, choose the orientation, integrate the distance, and split at the
  crossings.

The five operational truths:

  1. Every area is a definite integral of a distance.
       Area under one curve: ∫ f dx (distance from f to the x-axis).
       Area between two curves: ∫ [top − bottom] dx (distance between the curves).
       Area with horizontal slices: ∫ [right − left] dy (horizontal distance).
       The integrand is always a distance between two boundaries.

  2. The intersection points determine the limits.
       Solve the boundary equations for their intersection points, and use those
       values as the limits of integration. If the problem gives the limits
       explicitly, the intersection finding is skipped, but the order check is
       still required.

  3. The order of subtraction matters.
       Top minus bottom (or right minus left) gives a positive area. Bottom
       minus top (or left minus right) gives the negative of the correct area.
       Test a sample point to determine the order, or read the geometry of the
       graph.

  4. The integral gives signed area; geometric area requires absolute values
     and splitting.
       ∫ f is signed; ∫ |f| is geometric. For area between crossing curves,
       split at each crossing and take the absolute value of the difference on
       each piece. The geometric area is always non-negative.

  5. The framework is universal.
       The same procedure identify boundaries, choose orientation, integrate
       the distance, split at crossings applies to work, displacement,
       distance, probability, consumer surplus, producer surplus, Gini
       coefficient, and any "accumulate a difference" problem. The geometry is
       the same; only the interpretation of the boundaries and the integrand
       changes.

The area of a region in a plane is the first genuinely geometric application of
the definite integral. It is also the model for every accumulation-of-difference
problem in applied calculus. Master the general framework intersection finding,
orientation choice, top-minus-bottom ordering, splitting at crossings, and the
signed-versus-geometric distinction and every area problem becomes a
systematic exercise in setting up the right integral and evaluating it.
  `,
  examples: [
    "Area under f(x) = x² on [0, 2]: A = ∫ from 0 to 2 x² dx = 8/3",
    "Area under f(x) = sin x on [0, π]: A = ∫ from 0 to π sin x dx = 2",
    "Area under f(x) = e^x on [0, 1]: A = ∫ from 0 to 1 e^x dx = e − 1",
    "Area between y = 2x and y = x² on [0, 2]: A = ∫ from 0 to 2 (2x − x²) dx = 4/3",
    "Area between y = x + 2 and y = x² on [−1, 2]: A = 9/2",
    "Area between y = 4 − x² and y = x² on [−√2, √2]: A = 16√2/3 (or by symmetry: 2∫ from 0 to √2 (4 − 2x²) dx)",
    "Horizontal slices for x = 2y and x = y² on [0, 2]: A = ∫ from 0 to 2 (2y − y²) dy = 4/3",
    "Horizontal slices for x = y + 2 and x = y² on [−1, 2]: A = 9/2",
    "Signed vs geometric for f(x) = −x on [0, 2]: signed = −2; geometric = 2",
    "Signed vs geometric for f(x) = x on [−1, 1]: signed = 0; geometric = 1 (split at x = 0)",
    "Crossing curves y = x³ and y = x on [−1, 1]: signed = 0; geometric = 1/2 (split at x = 0)",
    "Crossing curves y = sin x and y = cos x on [0, π/2]: A = 2√2 − 2 (split at x = π/4)",
    "Symmetric region y = x² and y = 4 − x²: A = 2∫ from 0 to √2 (4 − 2x²) dx = 16√2/3",
    "Region bounded by y = x², y = 2 − x, y = 0: A = ∫ from 0 to 1 x² dx + ∫ from 1 to 2 (2 − x) dx = 1/3 + 1/2 = 5/6",
    "Consumer surplus: D = 100 − 2q, S = 20 + 2q, equilibrium q* = 20, p* = 60: CS = 400",
    "Producer surplus: PS = 400; total surplus = 800",
    "Work: W = ∫ from a to b F(x) dx (area under the force-displacement graph)",
    "Displacement: ∫ v(t) dt (signed area under velocity-time); distance: ∫ |v(t)| dt (geometric area)",
    "Probability: P(a ≤ X ≤ b) = ∫ from a to b f(x) dx (area under the density curve)",
    "Gini coefficient: twice the area between the Lorenz curve and the line y = x",
    "Vertical slice formula: A = ∫ from a to b [top − bottom] dx",
    "Horizontal slice formula: A = ∫ from c to d [right − left] dy",
    "Total geometric area: A = ∫ from a to b |f(x)| dx (split at zeros of f)",
    "Splitting at crossings: A = Σ over subintervals of ∫ [top − bottom] dx",
    "Symmetry: even f on [−a, a] ⇒ ∫ from −a to a f = 2∫ from 0 to a f; odd f ⇒ ∫ from −a to a f = 0",
    "Common error: confusing signed and geometric area ∫f is signed, ∫|f| is geometric",
    "Common error: subtracting bottom minus top gives the negative of the correct area",
    "Common error: not finding intersection points the limits must be the boundary coordinates",
    "Common error: assuming the first-listed function is on top test a sample point",
    "Common error: not splitting at crossings the integral of the difference gives signed area",
    "Common error: using x-limits with a dy integral the limits must match the integration variable",
    "Common error: forgetting square units area is measured in square units",
    "Common error: misapplying the symmetry shortcut the region must be symmetric about the axis",
    "Common error: not checking that the answer is positive for a geometric area",
  ],
};

export default topic;