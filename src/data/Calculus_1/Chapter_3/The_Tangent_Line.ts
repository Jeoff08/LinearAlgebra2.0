// filename: the-tangent-line.ts

const topic = {
  id: "the-tangent-line",
  title: "The Tangent Line A Calculus Perspective",
  summary:
    "A straight line that represents the instantaneous direction of a curve at a point, with slope f'(a) and equation y − f(a) = f'(a)(x − a). This treatment develops the secant-to-tangent limit, the derivative as the tangent slope, the geometric picture of a line that grazes a curve (and may cross it), horizontal and vertical tangents, the tangent line as linearisation, tangent vs. normal, the tangent line in optimisation and curve sketching, and the many applications of the tangent-line idea across calculus.",
  details: `
The tangent line is the geometric heart of differential calculus. It is the straight line that represents the direction of a curve at a single point the line that "just touches" the curve with the same instantaneous slope. Its slope is the derivative, and its equation is one of the most frequently used formulas in all of calculus:

  y − f(a) = f'(a)(x − a).

This one equation links the algebra of the derivative to the geometry of the graph, and it opens the door to linearisation, optimisation, curve sketching, Newton's method, and the geometric interpretation of rates of change.

The one-sentence idea:

  The tangent line at x = a is the line through (a, f(a)) whose slope is f'(a),
  the instantaneous rate of change of f at a.

  • Slope:      f'(a) = lim(h→0) [f(a + h) − f(a)] / h
  • Point:      (a, f(a))
  • Equation:   y − f(a) = f'(a)(x − a)
  • Approx:     f(x) ≈ f(a) + f'(a)(x − a)   for x near a

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A TANGENT LINE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tangent line to a curve at a point is a straight line that:

  • passes through the point, and
  • has the same instantaneous slope as the curve at that point.

It is the line whose slope equals the derivative at that point. It does not merely "touch" the curve it aligns with the curve's instantaneous direction.

Formal characterisation: the tangent line is the limiting position of secant lines through (a, f(a)) and a nearby point (a + h, f(a + h)) as h → 0.

  Slope of the secant:   m_sec = [f(a + h) − f(a)] / h.
  Slope of the tangent:  m_tan = lim(h→0) m_sec = f'(a).

So the tangent line is the limit of secant lines as the second point slides toward the first.

The equation of the tangent line at x = a:

  Point: (a, f(a))
  Slope: f'(a)
  Point-slope form:

    y − f(a) = f'(a)(x − a).

Expanded:

    y = f(a) + f'(a)(x − a).

This is the standard form. It is one equation, valid for every differentiable f at every point a.

Geometric meaning: near x = a, the tangent line is the "best straight-line approximation" to the curve. If you zoom in on the graph at (a, f(a)), the curve and the tangent line become indistinguishable this is the local linearity of differentiable functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SECANT LINE VS. TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line is defined by contrast with the secant line, and understanding the secant-to-tangent transition is the key to understanding the derivative.

  SECANT LINE
    Passes through two distinct points on the curve:
      P = (a, f(a))
      Q = (a + h, f(a + h)),  with h ≠ 0.
    Slope: m_sec = [f(a + h) − f(a)] / h.
    This is the *average* rate of change over the interval [a, a + h].

  TANGENT LINE
    Passes through a single point P = (a, f(a)), in the limiting sense:
      m_tan = lim(h→0) m_sec.
    This is the *instantaneous* rate of change at a.

Geometric picture:

  • The secant line "cuts across" the curve at two points.
  • As Q slides toward P (as h → 0), the secant line rotates.
  • The limit of these rotated secant lines is the tangent line.

The secant-to-tangent transition is the *content* of the derivative definition. Every derivative is the slope of a tangent line, and every tangent line is a limiting secant line.

  Average rate (secant slope)  →  instantaneous rate (tangent slope)   as h → 0.

The relationship to slopes of secant lines can be captured compactly:

  m_sec = [f(a + h) − f(a)] / h

  m_tan = lim(h→0) [f(a + h) − f(a)] / h = f'(a)

This is why the derivative is called a "limit of slopes" or "limit of average rates" it is the slope of the tangent, and the tangent is the limit of the secants.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DEFINITION OF THE TANGENT SLOPE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope of the tangent line to y = f(x) at x = a is defined as:

  f'(a) = lim(h→0) [f(a + h) − f(a)] / h

provided the limit exists and is finite.

If the limit exists, f is differentiable at a, and the tangent line exists with finite slope. If the limit does not exist, one of the following is happening:

  (1) The curve has a corner at a one-sided slopes exist but are unequal.
      Example: |x| at 0 (left slope −1, right slope +1).
      There is no single tangent line; there are two "one-sided tangents."

  (2) The curve has a cusp at a the one-sided slopes are infinite with
      opposite signs.
      Example: x^(2/3) at 0.

  (3) The curve has a vertical tangent at a the slope is infinite (both
      sides same sign).
      Example: x^(1/3) at 0.
      Technically the tangent line exists (it is vertical), but its slope is
      not finite, so f'(a) does not exist as a finite number.

  (4) The function is discontinuous at a there is no tangent at all.
      Example: 1/x at 0, or {0, x<0; 1, x≥0} at 0.

  (5) The function oscillates too wildly near a for the difference quotient
      to converge.
      Example: x sin(1/x) at 0 (continuous, but derivative does not exist).

The existence of the tangent line's finite slope is exactly differentiability. This connects the geometry (existence of the tangent) to the analysis (existence of the limit) to the algebra (differentiability).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLE TANGENT TO f(x) = x² AT x = 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the tangent line to f(x) = x² at x = 2.

  Step 1 Find the point.
    f(2) = 2² = 4.
    Point of tangency: (2, 4).

  Step 2 Find the slope, using the limit definition.
    f'(2) = lim(h→0) [f(2 + h) − f(2)] / h
          = lim(h→0) [(2 + h)² − 4] / h
          = lim(h→0) [4 + 4h + h² − 4] / h
          = lim(h→0) (4h + h²) / h
          = lim(h→0) (4 + h)
          = 4.

    Slope: m = 4.

  Step 3 Write the equation in point-slope form.
    y − f(2) = f'(2)(x − 2)
    y − 4 = 4(x − 2).

  Step 4 Simplify (optional).
    y − 4 = 4x − 8
    y = 4x − 4.

  The tangent line is y = 4x − 4.

Sanity check: the line passes through (2, 4): 4 = 4(2) − 4 ✓. The slope is 4, matching f'(2) = 2(2) = 4 (computed by the Power Rule same answer, faster).

Geometric interpretation: the parabola opens upward, and at x = 2 it is steep (slope 4). The tangent line at (2, 4) rises 4 units for every 1 unit of rightward motion steeply, in other words. The parabola is well above the tangent line just below x = 2 and just above it just above x = 2, consistent with convexity (f'' = 2 > 0, concave up).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE TANGENT TO f(x) = x³ − 2x + 1 AT x = 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the tangent line to f(x) = x³ − 2x + 1 at x = 1.

  Step 1 Find the point.
    f(1) = 1³ − 2(1) + 1 = 1 − 2 + 1 = 0.
    Point of tangency: (1, 0).

  Step 2 Find the derivative function.
    f'(x) = 3x² − 2.

  Step 3 Evaluate at x = 1.
    f'(1) = 3(1)² − 2 = 3 − 2 = 1.
    Slope: m = 1.

  Step 4 Write the equation in point-slope form.
    y − f(1) = f'(1)(x − 1)
    y − 0 = 1(x − 1)
    y = x − 1.

  The tangent line is y = x − 1.

Sanity check: at x = 1, y = 0 ✓. Slope 1 means a 45° angle (in equal-axis scaling). The cubic f(x) = x³ − 2x + 1 crosses the x-axis at x = 1 (since f(1) = 0), and the tangent line is the linear approximation to that crossing. This is exactly what Newton's method uses: the root of the tangent line is a better approximation to the root of f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE TANGENT LINE GRAPHICALLY LOCAL LINEARITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

At the point of tangency, the tangent line and the curve are indistinguishable or more precisely, they become indistinguishable as you zoom in. This is the geometric content of differentiability: the function is *locally linear*.

Formalising "local linearity": the tangent line L(x) = f(a) + f'(a)(x − a) approximates f(x) near a to first order, in the sense that:

  f(x) − L(x) = o(x − a)   as x → a.

That is, the difference between f and its tangent line vanishes faster than the first power of (x − a). This is what "differentiable" means, expressed as an approximation statement.

Concretely, near a the error is quadratic (second order):

  f(x) − L(x) ≈ (1/2) f''(a)(x − a)²   for x near a.

This is the Taylor expansion to second order. The tangent line is the first-order approximation; the error is governed by the second derivative.

At small scales:

  • Within a tiny neighbourhood of a, the curve looks like a straight line.
  • That straight line is the tangent.
  • The slope of that straight line is f'(a).

This is why the tangent line is called the "best linear approximation" it captures the local behaviour of the function up to first order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE TANGENT LINE CAN CROSS THE CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A common misconception: the tangent line "just touches" the curve at one point and never crosses. This is false. The tangent line can cross the curve at the point of tangency or elsewhere.

Example 1: f(x) = x³ at x = 0.

  f'(x) = 3x², so f'(0) = 0.
  Tangent line: y − 0 = 0 · (x − 0), so y = 0 (the x-axis).

  The curve y = x³ crosses the x-axis at x = 0 (and only at x = 0). At the
  point of tangency (0, 0), the tangent line *crosses* the curve going from
  below (for x < 0) to above (for x > 0). Despite this crossing, y = 0 is
  still the tangent line: it has the same instantaneous slope as the curve
  at x = 0 (both are 0).

Example 2: f(x) = sin x at x = 0.

  f'(x) = cos x, so f'(0) = 1.
  Tangent line: y = x.

  The line y = x crosses the sine curve wherever sin x = x. Near x = 0, sin x
  ≈ x (the tangent line). At x = 0, they agree to first order; the sine curve
  dips below y = x for small x > 0 and rises above it for small x < 0. The
  tangent line crosses the curve at x = 0.

Example 3: f(x) = x⁴ at x = 0.

  f'(x) = 4x³, so f'(0) = 0.
  Tangent line: y = 0.

  Here the tangent line does *not* cross the curve at x = 0 (both x⁴ and 0
  touch tangentially, with x⁴ ≥ 0 everywhere and touching 0 only at x = 0).
  This is a "higher-order contact" the tangent line is tangent to the curve
  but does not cross it.

The correct definition of a tangent line:

  A tangent line at a point is defined by having the same *instantaneous
  slope* as the curve at that point. It is not defined by whether it crosses
  the curve.

This is why the tangent-line concept is subtle: the "touching at one point" intuition is a special case (convex curves at non-inflection points), not a definition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. HORIZONTAL TANGENT LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A horizontal tangent occurs when the slope is zero:

  f'(a) = 0.

The tangent line is then:

  y = f(a),

a horizontal line through the point of tangency.

These are critical points (or stationary points) of the function. Their significance:

  • They are candidates for local maxima, local minima, or neither (saddle points).
  • They are the points where the function is momentarily flat.
  • They are the primary tool for optimisation (§10).

Example: f(x) = x² at x = 0.

  f'(x) = 2x, so f'(0) = 0.
  Tangent line: y = f(0) = 0.
  This is the vertex of the parabola a local minimum.

Example: f(x) = x³ − 3x at x = 0, x = 1, x = −1.

  f'(x) = 3x² − 3 = 3(x − 1)(x + 1).

  Critical points at x = −1 and x = 1.

    At x = −1: f(−1) = −1 + 3 = 2; tangent line y = 2.
    At x = 1:  f(1) = 1 − 3 = −2; tangent line y = −2.

  Classifying: f''(x) = 6x. f''(−1) = −6 < 0 (local maximum at (−1, 2)).
  f''(1) = 6 > 0 (local minimum at (1, −2)). The horizontal tangents are at
  the peak and the trough of the cubic.

The relationship between horizontal tangents and local extrema:

  Horizontal tangent + f'' < 0 → local maximum.
  Horizontal tangent + f'' > 0 → local minimum.
  Horizontal tangent + f'' = 0 → inconclusive (check f' on either side).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. VERTICAL TANGENT LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A vertical tangent occurs when the slope is infinite:

  lim(h→0) [f(a + h) − f(a)] / h = ±∞.

The tangent line is vertical, and the derivative f'(a) does not exist as a finite number. Geometrically, the curve moves straight up or straight down at that point.

Examples:

  • f(x) = x^(1/3) at x = 0.
      f'(x) = (1/3) x^(−2/3) = 1/(3x^(2/3)).
      As x → 0, f'(x) → +∞ (from both sides).
      The tangent line at x = 0 is the y-axis (vertical).

  • f(x) = √x at x = 0.
      f'(x) = 1/(2√x) → +∞ as x → 0⁺.
      The tangent line at x = 0 is the y-axis (vertical); the function is only
      defined for x ≥ 0.

  • f(x) = arcsin x at x = ±1.
      f'(x) = 1/√(1 − x²), which → +∞ as x → ±1.
      Vertical tangents at x = ±1.

Vertical tangents are not differentiable in the standard sense the derivative is infinite, not finite. But the *tangent line* still exists (it is the vertical line through the point of tangency). This distinction is worth remembering: the tangent line can exist while the derivative does not.

Some contexts (such as the parametrisation of curves) allow vertical tangents to be treated as "derivatives equal to infinity." In single-variable calculus, we usually say the derivative does not exist but the vertical tangent is well-defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE TANGENT LINE AND THE DERIVATIVE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative f'(x) is the function that, at each x, gives the slope of the tangent line to the graph of f at that x. So the derivative encodes the entire family of tangent lines:

  For each a where f is differentiable, the tangent line at x = a is
    y = f(a) + f'(a)(x − a).

The derivative tells you:

  • At each point, what the tangent slope is.
  • Where the tangent is horizontal (f' = 0).
  • Where the tangent is undefined (f' does not exist).
  • Whether the tangent is steep (|f'| large) or shallow (|f'| small).
  • The sign of the tangent slope (increasing vs. decreasing).

The relationship between f and f' is essentially the relationship between the curve and its family of tangent lines one function yields infinitely many tangent lines, one per point.

Example: f(x) = x², f'(x) = 2x. The tangent at each a is y = a² + 2a(x − a).

  a = 0:  y = 0 (horizontal).
  a = 1:  y = 1 + 2(x − 1) = 2x − 1.
  a = 2:  y = 4 + 4(x − 2) = 4x − 4.
  a = 3:  y = 9 + 6(x − 3) = 6x − 9.
  a = −1: y = 1 − 2(x + 1) = −2x − 1.

The slopes of these tangent lines are 0, 2, 4, 6, −2 exactly the values of
f'(a) = 2a. So f' fully determines the geometry of the tangent-line family.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE GENERAL PROCEDURE FOR FINDING A TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a differentiable function f and a point x = a, the tangent line is found by five steps:

  Step 1 Find the point of tangency.
    Compute f(a). The point is (a, f(a)).

  Step 2 Differentiate f.
    Compute f'(x) using the differentiation rules.

  Step 3 Evaluate the slope.
    Compute m = f'(a).

  Step 4 Write the point-slope form.
    y − f(a) = f'(a)(x − a).

  Step 5 Simplify if desired.
    Rearrange into slope-intercept form (y = mx + b) or standard form
    (Ax + By = C), depending on what the problem requires.

This procedure is universal: it applies to any differentiable function, any
point of tangency, any context. Mastering it is one of the most basic skills
in calculus.

Variants:

  • If asked for the *equation* of the tangent line: give it in point-slope
    or slope-intercept form.

  • If asked for the *slope* of the tangent line: give f'(a).

  • If asked for the *point of tangency*: give (a, f(a)).

  • If asked for the *normal line*: the normal slope is −1/f'(a); use
    y − f(a) = [−1/f'(a)](x − a). (§12)

  • If asked where the tangent line is *horizontal*: solve f'(x) = 0.

  • If asked where the tangent line is *vertical*: find where f'(x) → ±∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. TANGENT LINE VS. NORMAL LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The normal line at a point on a curve is the line perpendicular to the tangent line at that point.

If the tangent slope is m = f'(a) (with m ≠ 0), the normal slope is:

  m_normal = −1/m = −1/f'(a).

The normal line equation:

  y − f(a) = [−1/f'(a)](x − a).

Note: if m = 0 (horizontal tangent), the normal is vertical: x = a. If m is
infinite (vertical tangent), the normal is horizontal: y = f(a).

The tangent and normal together form a local orthogonal coordinate system at the
point of tangency. They are used in:

  • Optics: the normal to a mirror surface determines the law of reflection.
  • Differential geometry: curvature is measured relative to the normal.
  • Numerical methods: search directions in optimisation are sometimes taken
    along the normal to constraint surfaces.
  • Geometry: perpendicular bisectors and tangent-normal pairs describe curves.

Example: f(x) = x² at x = 2.

  Slope of tangent: m = 4.
  Slope of normal: −1/4.
  Point: (2, 4).

  Tangent: y − 4 = 4(x − 2)  ⇒  y = 4x − 4.
  Normal:  y − 4 = (−1/4)(x − 2)  ⇒  y = −x/4 + 9/2.

The two lines meet at right angles at (2, 4), which is easy to verify by
multiplying the slopes: 4 · (−1/4) = −1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. LINEARISATION AND THE TANGENT LINE APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Near the point of tangency, the tangent line approximates the function:

  f(x) ≈ f(a) + f'(a)(x − a),   for x near a.

This is the linearisation (or first-order Taylor approximation) of f at a:

  L(x) = f(a) + f'(a)(x − a).

The idea: for x close to a, the curve and its tangent line are very close, so L(x) which is easy to compute (it is linear) can be used in place of f(x), which may be difficult to compute.

Worked example: approximate f(2.1) where f(x) = x² using the tangent line at a = 2.

  f(2) = 4
  f'(2) = 4
  L(x) = 4 + 4(x − 2)
  L(2.1) = 4 + 4(0.1) = 4.4.

  True value: f(2.1) = 2.1² = 4.41.
  Approximation: L(2.1) = 4.40.
  Error: 4.41 − 4.40 = 0.01.

The approximation is accurate to two decimal places over a 0.1 step. The error
is dominated by the second-order term (1/2) f''(a)(x − a)² = (1/2)(2)(0.1)² =
0.01 exactly the observed error.

Worked example: approximate √(101) using the tangent line to √x at a = 100.

  f(x) = √x,  f(100) = 10,  f'(x) = 1/(2√x),  f'(100) = 1/20.

  L(x) = 10 + (1/20)(x − 100).
  L(101) = 10 + (1/20)(1) = 10.05.

  True value: √101 ≈ 10.04987...
  Approximation: 10.05.
  Error: about 1.3 × 10⁻⁴.

The tangent-line approximation gives four significant figures with almost no work.
This is the practical power of linearisation.

Uses of linearisation:

  • Numerical computation: approximate function values near a known point.
  • Error analysis: estimate the error in a computation.
  • Newton's method: the next iterate is the root of the tangent line.
  • Differential equations: local linearisation near an equilibrium point.
  • Physics: small-angle approximations (sin θ ≈ θ, cos θ ≈ 1) are tangent-line
    approximations at θ = 0.
  • Engineering: linearising a nonlinear system around an operating point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE TANGENT LINE AND INSTANTANEOUS RATE OF CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope of the tangent line is the instantaneous rate of change of the function at that point. This ties the geometry of the tangent line to the analytic content of the derivative, and to the applied interpretation of the derivative as a rate.

Physical examples:

  • s(t) = position at time t.
    Tangent slope at t = a: s'(a) = velocity at time a.
    The tangent line to the position-time graph is the linearisation of position;
    its slope is the instantaneous velocity.

  • V(t) = volume at time t (a balloon inflating).
    Tangent slope at t = a: V'(a) = rate of volume increase.
    Units: volume per time (e.g., cm³/s).

  • P(t) = population at time t.
    Tangent slope at t = a: P'(a) = population growth rate.
    Units: people per year.

  • C(x) = cost at production level x.
    Tangent slope at x = a: C'(a) = marginal cost.
    Units: dollars per unit.

In every case: the tangent slope is the instantaneous rate of change of the
function at that point. The tangent line captures "how fast and in what
direction" the quantity is changing at the exact moment a.

Geometrically: the tangent line at (a, f(a)) is the straight line that has the
same "instantaneous direction" as the curve and that direction is measured by
the instantaneous rate of change, which is the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE TANGENT LINE IN OPTIMISATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line is the geometric key to finding maxima and minima:

  At a local extremum (max or min) of a differentiable function, the tangent
  line is horizontal: f'(c) = 0.

This is Fermat's theorem: if f has a local extremum at c and is differentiable
at c, then f'(c) = 0. Geometrically: at the peak or trough, the tangent line is
horizontal the curve is momentarily flat.

The optimisation procedure:

  Step 1 Find all critical points: solve f'(x) = 0.
  Step 2 Find any points where f' is undefined.
  Step 3 Classify each critical point:
    • f''(c) > 0 → local minimum (concave up at c).
    • f''(c) < 0 → local maximum (concave down at c).
    • f''(c) = 0 → inconclusive (check sign of f' on both sides).
  Step 4 Compare values at critical points and endpoints (if applicable) to
    find the global extremum.

The tangent line is what makes this work: "critical point" means "point where
the tangent line is horizontal," and "horizontal" corresponds to a potential
extremum. Optimisation is the geometric study of horizontal tangent lines.

Worked example: maximise f(x) = x³ − 3x on the interval [−2, 2].

  f'(x) = 3x² − 3 = 3(x − 1)(x + 1).
  Critical points at x = −1, x = 1.
  f(−1) = 2. f(1) = −2.
  Endpoints: f(−2) = −8 + 6 = −2. f(2) = 8 − 6 = 2.

  Comparing: the maximum is 2 (at both x = −1 and x = 2). The minimum is −2
  (at both x = 1 and x = −2).

  The horizontal tangents at x = −1 and x = 1 identify the local extrema
  in the interior. The endpoints, where the tangent lines exist but the
  derivative is not necessarily zero, can also be extrema this is why the
  full optimisation procedure checks both interior and endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE TANGENT LINE AND CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line's slope (the derivative) and its rate of change (the second
derivative) together describe the shape of a curve:

  f'(x) > 0:  tangent line slopes upward → f is increasing.
  f'(x) < 0:  tangent line slopes downward → f is decreasing.
  f'(x) = 0:  horizontal tangent → f is momentarily flat (candidate extremum).

  f''(x) > 0:  tangent slope is increasing → f is concave up.
  f''(x) < 0:  tangent slope is decreasing → f is concave down.
  f''(x) = 0 and sign changes:  inflection point (concavity changes).

The tangent line captures all this information: as you move along the curve,
the tangent line rotates. The *rate* at which it rotates (measured by the second
derivative) tells you the concavity. This is why curve sketching uses both f'
and f''.

A complete curve sketch using tangent information:

  1. Compute f'(x) and f''(x).
  2. Find where f'(x) = 0 (horizontal tangents) and where f' changes sign
     (local extrema).
  3. Find where f''(x) = 0 (candidate inflection points) and where f'' changes
     sign.
  4. Determine the sign of f' on each interval (increasing/decreasing).
  5. Determine the sign of f'' on each interval (concave up/down).
  6. Identify any vertical tangents (where f' → ±∞).
  7. Combine to sketch the curve.

This is the tangent-line method of curve analysis: every change in the curve's
behaviour corresponds to a change in its tangent lines.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE TANGENT LINE AND NUMERICAL METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line is the basis of some of the most important numerical methods
in applied mathematics.

NEWTON'S METHOD (Newton–Raphson) for finding roots of f(x) = 0:

  Start with an initial guess x₀.
  The tangent line to y = f(x) at x = x₀ is:

    y − f(x₀) = f'(x₀)(x − x₀).

  The x-intercept of this tangent line is the *next* approximation:

    0 − f(x₀) = f'(x₀)(x₁ − x₀)
    x₁ = x₀ − f(x₀)/f'(x₀).

  Iterate:

    x_{n+1} = x_n − f(x_n)/f'(x_n).

  The idea: replace the curve by its tangent line, solve the linear equation
  exactly, and repeat. If the curve is smooth and the initial guess is close,
  convergence is quadratic (very fast).

  Geometric meaning: each iteration moves from x_n to the x-intercept of the
  tangent line at x_n. The tangent line "linearises" the function, and its root
  is easy to compute this becomes the next point at which to linearise.

Other uses:

  • Euler's method: approximate solutions of differential equations by following
    the tangent line at each step.

  • Finite differences: approximate derivatives by secant slopes over small
    intervals (the tangent slope is the limit of these).

  • Halley's method: a third-order method that uses second derivatives and
    Taylor polynomial approximations, generalising Newton's tangent-line idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing the tangent slope with the function value.
    The slope is f'(a); the value is f(a). Both are needed for the tangent line
    equation y − f(a) = f'(a)(x − a). Mixing them up produces nonsense.

  Mistake 2: Forgetting the point of tangency.
    Even if the slope is correct, the tangent line must pass through (a, f(a)).
    Using the wrong point produces a wrong line.

  Mistake 3: Assuming the tangent line touches the curve at only one point.
    A tangent line can cross the curve (at the point of tangency or elsewhere).
    Example: y = x³ has tangent y = 0 at the origin, which crosses the curve
    there. The tangent is defined by slope, not by "touching at one point."

  Mistake 4: Assuming a tangent line always exists.
    If f is not differentiable at a, no tangent line (with finite slope) exists.
    Corners, cusps, discontinuities, and vertical tangents all prevent the
    existence of a finite-slope tangent line.

  Mistake 5: Treating a vertical tangent as "no tangent."
    A vertical tangent is a tangent line it is the vertical line through the
    point. The derivative is infinite, not the tangent line is absent. In single-
    variable calculus, we say f'(a) does not exist, but the vertical tangent
    is still well-defined.

  Mistake 6: Using the slope formula for the line through two points when the
    points are the same.
    The tangent slope is the limit of secant slopes, not the slope of the
    "secant" through one point (which would be 0/0). Use the derivative
    definition or differentiation rules.

  Mistake 7: Confusing the tangent line with the tangent *value* (the function
    value f(a)).
    The tangent line is a line; f(a) is a number. The tangent line passes through
    the point (a, f(a)), but it is not that point or that number.

  Mistake 8: Forgetting to evaluate the derivative at the point.
    If you have f'(x) = 3x², you need to substitute x = a to get the tangent slope
    at a. Leaving it as f'(x) is not the slope at a specific point; it is the
    slope function.

  Mistake 9: Getting the normal line slope sign wrong.
    The normal slope is −1/f'(a), not +1/f'(a), not f'(a), not −f'(a). The
    negative reciprocal is essential: (−1/m) · m = −1 (perpendicular lines
    multiply to −1).

  Mistake 10: Forgetting the tangent line as a linear approximation.
    The tangent line equation y = f(a) + f'(a)(x − a) is not just the tangent
    line; it is also the linear approximation L(x). Recognising this dual role
    is essential for numerical applications.

  Mistake 11: Confusing horizontal tangent with "local extremum."
    A horizontal tangent is necessary but not sufficient for a local extremum.
    f(x) = x³ has a horizontal tangent at x = 0 but no local extremum there
    (it is a saddle point). The classification requires further analysis
    (second-derivative test or first-derivative sign change).

  Mistake 12: Forgetting that the tangent line at a point exists only if the
    derivative exists at that point.
    For corners, cusps, discontinuities, and vertical tangents, the derivative
    does not exist as a finite number. The tangent line either does not exist
    (corners, cusps, discontinuities) or is vertical (vertical tangents).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    The tangent line to y = f(x) at x = a is the line through (a, f(a)) with
    slope f'(a).
    Slope: f'(a) = lim(h→0) [f(a + h) − f(a)] / h.
    It is the limiting position of secant lines as h → 0.

  EQUATION
    y − f(a) = f'(a)(x − a)            (point-slope form)
    y = f(a) + f'(a)(x − a)            (expanded)
    y = f'(a) x + [f(a) − a f'(a)]     (slope-intercept form)

  THE PROCEDURE
    1. Compute the point (a, f(a)).
    2. Compute f'(x).
    3. Evaluate f'(a) for the slope.
    4. Write y − f(a) = f'(a)(x − a).
    5. Simplify if desired.

  SPECIAL CASES
    Horizontal tangent: f'(a) = 0  ⇒  y = f(a).
    Vertical tangent: f'(a) → ±∞   ⇒  x = a (the vertical line).
    Normal line: y − f(a) = [−1/f'(a)](x − a).

  GEOMETRIC MEANING
    The tangent line is the best linear approximation to the curve near a.
    It has the same instantaneous slope as the curve at a.
    The tangent line can cross the curve; "touching at one point" is not the
    definition.

  LINEARISATION
    L(x) = f(a) + f'(a)(x − a)     ≈ f(x) for x near a.
    Error ≈ (1/2) f''(a) (x − a)²   (from Taylor's theorem).

  SECANT-TO-TANGENT LIMIT
    m_sec = [f(a + h) − f(a)] / h             (average rate)
    m_tan = lim(h→0) m_sec = f'(a)            (instantaneous rate)

  TANGENT AND OPTIMISATION
    Local extremum of a differentiable function at c ⇒ f'(c) = 0
    (tangent horizontal).
    Critical points: f'(c) = 0 or f'(c) undefined.
    Classification: f''(c) > 0 (min), f''(c) < 0 (max), f''(c) = 0 (inconclusive).

  TANGENT AND CURVE SKETCHING
    f' > 0 → increasing;  f' < 0 → decreasing;  f' = 0 → horizontal.
    f'' > 0 → concave up;  f'' < 0 → concave down;  f'' = 0 (sign change) → inflection.

  APPLICATIONS
    Instantaneous rate of change.
    Linearisation and approximation.
    Newton's method.
    Optimisation (finding extrema).
    Curve sketching.
    Tangent-normal pairs (optics, geometry).
    Related-rates geometry.

  NOTATION
    f'(a) = dy/dx at x = a = tangent slope at a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The tangent line is the straight line that has the same instantaneous direction
  as a curve at a point. Its slope is the derivative, and its equation is
  y − f(a) = f'(a)(x − a). It is the geometric realisation of the derivative,
  and it provides the best linear approximation to the function near the point.

The five operational truths:

  1. The tangent line is a limit of secant lines.
       As the second point slides toward the first, the secant rotates until
       it becomes the tangent. The slope of the tangent is the limit of the
       slopes of the secant lines, and this limit is the derivative. This is
       not just one way to define the tangent it is *the* definition, and
       every other geometric property follows from it.

  2. The tangent line is defined by slope, not by "touching at one point."
       A tangent line can cross the curve (at the point of tangency or
       elsewhere). What makes a line tangent is that it has the same
       instantaneous slope as the curve at the point. The "just touches"
       intuition is a special case, not a definition.

  3. The tangent line is the best linear approximation.
       Near the point of tangency, the curve and the tangent line are
       indistinguishable up to first order. The linearisation
       L(x) = f(a) + f'(a)(x − a) approximates f(x) for x near a, with an
       error that is quadratic in (x − a). This is the foundation of linear
       approximation, Newton's method, and error analysis in numerical methods.

  4. The tangent line carries the entire geometry of the derivative.
       The slope of the tangent at each point is the derivative; the horizontal
       tangent points are the critical points; the vertical tangent points are
       where the derivative fails; the concavity is the rate of change of the
       tangent slope. Every feature of the curve is visible in the tangent lines,
       and every feature of the derivative has a geometric interpretation in
       terms of them.

  5. The tangent line is the bridge between calculus and its applications.
       The instantaneous velocity is the slope of the tangent to the position-
       time graph. Marginal cost is the slope of the tangent to the cost curve.
       Population growth rate is the slope of the tangent to the population
       curve. The tangent line turns every derivative into a geometric
       quantity and every applied rate of change into a slope.

The connection to the rest of calculus:

  The tangent line is the geometric face of the derivative. It appears in
  nearly every topic:

    • Differentiation rules: they compute the tangent slopes efficiently.
    • Higher derivatives: f'' is the rate of change of the tangent slope, and
      thus measures concavity.
    • Implicit differentiation: finds the tangent slopes of curves given by
      implicit equations.
    • Related rates: computes how the tangent slope to a moving curve changes
      as the curve changes.
    • Optimisation: identifies where tangent lines are horizontal (candidates
      for extrema).
    • Curve sketching: uses tangent slopes and concavity to draw the graph.
    • Linearisation and Taylor series: use tangent lines (and higher-order
      polynomial approximations) to approximate functions.
    • Newton's method: iterates tangent lines to find roots.
    • Differential equations: the tangent line gives the local direction field.

  The single most important formula:
    y − f(a) = f'(a)(x − a).
  This is the equation of the tangent line, and every other application of the
  tangent line is built from it.

  The single most important idea:
    The tangent line tells us the instantaneous direction and rate of change
    of a curve at a specific point. It leads directly to the derivative, and
    from there to instantaneous rates of change, optimisation, curve sketching,
    and linear approximation. Mastering the tangent line is the first step in
    understanding what the derivative *is*, beyond what it *computes*.
  `,
  examples: [
    "f(x) = x² at x = 2: point (2, 4), slope f'(2) = 4, tangent line y = 4x − 4",
    "f(x) = x³ − 2x + 1 at x = 1: point (1, 0), slope f'(1) = 1, tangent line y = x − 1",
    "f(x) = x² at x = 0: slope 0, horizontal tangent y = 0 (vertex of parabola, local minimum)",
    "f(x) = x³ − 3x at x = −1: horizontal tangent y = 2 (local maximum); at x = 1: horizontal tangent y = −2 (local minimum)",
    "f(x) = x³ at x = 0: slope 0, tangent line y = 0 crosses the curve at the origin (horizontal inflection)",
    "f(x) = sin x at x = 0: slope 1, tangent line y = x (crosses the sine curve)",
    "f(x) = x^(1/3) at x = 0: vertical tangent x = 0 (derivative undefined/infinite)",
    "f(x) = √x at x = 0: vertical tangent x = 0 (right-hand vertical tangent)",
    "f(x) = |x| at x = 0: no tangent (corner left slope −1, right slope +1)",
    "Normal line: f(x) = x² at x = 2, tangent slope 4, normal slope −1/4, normal line y − 4 = (−1/4)(x − 2)",
    "Linearisation: f(x) = x² at a = 2, L(x) = 4 + 4(x − 2) = 4x − 4; L(2.1) = 4.4, true f(2.1) = 4.41 (error ≈ 0.01)",
    "Linearisation: √101 using tangent to √x at a = 100: L(101) = 10 + (1/20)(1) = 10.05, true value ≈ 10.04987 (error ≈ 1.3 × 10⁻⁴)",
    "Newton's method: x_{n+1} = x_n − f(x_n)/f'(x_n) x-intercept of the tangent line at x_n",
    "Optimisation: local extremum at c with f'(c) = 0 (horizontal tangent); classify with f''(c)",
    "Tangent slope = instantaneous rate: if s(t) is position, s'(a) = velocity at t = a",
    "Secant-to-tangent limit: m_sec = (f(a+h) − f(a))/h → m_tan = f'(a) as h → 0",
    "Point-slope derivation: slope m = f'(a), point (a, f(a)), line y − f(a) = m(x − a)",
    "Slope-intercept form: y = f'(a) · x + [f(a) − a · f'(a)]",
    "Tangent at a: y = f(a) + f'(a)(x − a) this is also the linearisation L(x)",
    "Tangent exists iff derivative exists (finite): corners, cusps, discontinuities → no tangent; vertical tangents → tangent exists but derivative is infinite",
    "Tangent to inverse relationship: tangent line to y = f(x) is the reflection of tangent line to y = f⁻¹(x) across y = x (if f is invertible and differentiable)",
    "Common error: assuming the tangent only touches at one point false (tangent can cross the curve)",
    "Common error: forgetting the point of tangency when constructing the line slope alone is not the line",
    "Common error: confusing slope f'(a) with function value f(a) both are needed for the tangent line equation",
    "Common error: mis-signing the normal slope it is −1/f'(a), the negative reciprocal",
    "Common error: assuming f'(c) = 0 means a local extremum it may be an inflection (f(x) = x³ at 0)",
    "Common error: treating a vertical tangent as 'no tangent' the tangent exists, but the derivative is infinite",
    "Common error: using secant slope between two identical points use the derivative, not 0/0",
    "Common error: leaving the slope as f'(x) instead of evaluating at the specific a",
  ],
};

export default topic;