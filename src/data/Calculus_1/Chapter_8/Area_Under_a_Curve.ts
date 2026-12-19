// filename: area-under-a-curve.ts

const topic = {
  id: "area-under-a-curve",
  title: "Area Under a Curve A Calculus Perspective",
  summary:
    "The region bounded by the graph of y = f(x), the x-axis, and the vertical lines x = a and x = b, computed as the definite integral ∫ₐᵇ f(x) dx = F(b) − F(a) where F' = f. This treatment develops the Riemann-sum definition, the signed-vs-geometric area distinction, the crossing-point split technique, the Fundamental Theorem of Calculus (both parts), properties of definite integrals, the method for computing exact areas from antiderivatives, and the bridge to areas between curves and applied accumulation problems.",
  details: `
The area under a curve is the first major application of integration and the historical problem that motivated the integral. It asks: how much two-dimensional space is enclosed between a curve and an axis over a given interval? Calculus answers this exactly, by approximating the region with thin rectangles, taking a limit, and evaluating the result via antiderivatives.

The one-sentence idea:

  The area under y = f(x) from x = a to x = b is the definite integral
  ∫ₐᵇ f(x) dx, which equals F(b) − F(a) for any antiderivative F of f.

The one-formula summary:

  Signed area:     ∫ₐᵇ f(x) dx = F(b) − F(a),  F' = f.
  Geometric area:  ∫ₐᵇ |f(x)| dx  (split at zeros of f).
  Area above axis:  A = ∫ₐᵇ f(x) dx  if f(x) ≥ 0 on [a, b].
  Area below axis:  A = −∫ₐᵇ f(x) dx  if f(x) ≤ 0 on [a, b].

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT "AREA UNDER A CURVE" MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area under a curve is the region bounded by four lines:

  • Top:       the curve y = f(x).
  • Bottom:    the x-axis (y = 0).
  • Left:      the vertical line x = a.
  • Right:     the vertical line x = b.

This region is sometimes called a curvilinear trapezoid a trapezoid with one curved side.

  For a function f that is non-negative on [a, b], the region is well-defined
  and has a positive geometric area, denoted A.

  For a function f that is negative on [a, b], the region lies below the
  x-axis. Its geometric area is still positive, but its signed integral is
  negative.

  For a function f that changes sign on [a, b], the region consists of
  positive parts (above the axis) and negative parts (below the axis). The
  integral gives the net signed area; the geometric area requires splitting
  the integral at each sign change.

Example: f(x) = x² on [0, 2].

  The region is bounded above by the parabola y = x², below by the x-axis
  (y = 0), on the left by the y-axis (x = 0), and on the right by the
  vertical line x = 2.

  The region is entirely above the axis (x² ≥ 0 for all x). So the geometric
  area equals the signed integral.

  A = ∫₀² x² dx = 8/3 square units (§5).

The area-under-a-curve concept is the foundation of every integral application:

  • Physics: distance from a velocity-time graph, work from a force-distance
    graph, charge from a current-time graph.
  • Economics: total revenue from a marginal revenue curve, consumer surplus
    from demand curves, present value from cash-flow curves.
  • Probability: probabilities from probability density functions (P(a ≤ X ≤ b)
    = ∫ₐᵇ f(x) dx).
  • Statistics: expected values, cumulative distribution functions.
  • Engineering: total material from a cross-section profile, energy from
    power curves.

Every one of these reduces to the same mathematical question: what is the area under the curve?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE RIEMANN-SUM DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is *defined* as the limit of a sum of rectangle areas. This is the Riemann-sum definition, and it is the rigorous foundation for everything that follows.

  THE CONSTRUCTION:

    Step 1 Partition the interval.
      Divide [a, b] into n subintervals of equal width:
        Δx = (b − a)/n.
      The partition points are:
        a = x₀ < x₁ < x₂ < ... < xₙ = b,
      with xᵢ = a + iΔx for i = 0, 1, ..., n.

    Step 2 Choose a sample point in each subinterval.
      In each [x_{i−1}, xᵢ], choose any sample point xᵢ*. (Common choices:
      left endpoints, right endpoints, midpoints, or arbitrary points.)

    Step 3 Form the rectangle sum.
      The i-th rectangle has width Δx and height f(xᵢ*). Its area is
      f(xᵢ*) Δx.

    Step 4 Sum the rectangle areas.
      The Riemann sum is:
        Sₙ = Σᵢ₌₁ⁿ f(xᵢ*) Δx.

    Step 5 Take the limit as n → ∞ (equivalently, Δx → 0).
      If the limit exists (independent of the choice of sample points) and
      is finite, it defines the definite integral:
        ∫ₐᵇ f(x) dx = lim(n→∞) Σᵢ₌₁ⁿ f(xᵢ*) Δx.

The geometric intuition: as n grows without bound, the rectangles become thinner and thinner, and their union approximates the curved region more and more precisely. In the limit, the approximation becomes exact.

Worked example: approximate ∫₀² x² dx with n = 4 rectangles, right endpoints.

  Δx = (2 − 0)/4 = 0.5.

  Sample points (right endpoints): 0.5, 1.0, 1.5, 2.0.

  Heights: f(0.5) = 0.25, f(1) = 1, f(1.5) = 2.25, f(2) = 4.

  Sum: 0.5 · (0.25 + 1 + 2.25 + 4) = 0.5 · 7.5 = 3.75.

  Exact integral: ∫₀² x² dx = 8/3 ≈ 2.667.

  The right-endpoint Riemann sum (3.75) overestimates the integral because
  x² is increasing every rectangle's height is at the right edge, which
  is the tallest point in each subinterval.

  With left endpoints: heights are f(0) = 0, f(0.5) = 0.25, f(1) = 1,
  f(1.5) = 2.25; sum = 0.5 · 3.5 = 1.75 (underestimate).

  With midpoints: midpoints are 0.25, 0.75, 1.25, 1.75; heights are
  0.0625, 0.5625, 1.5625, 3.0625; sum = 0.5 · 5.25 = 2.625 (very close
  to 8/3).

The limit as n → ∞ gives the exact integral. Different choices of sample point give different finite-n approximations, but all converge to the same value.

The existence condition: if f is continuous on [a, b], the Riemann sums converge to a unique limit independent of the partition and sample points. This is a theorem the integrability of continuous functions.

For discontinuous functions, the limit may fail to exist (non-integrable), or it may exist for some classes of discontinuities (bounded functions with finitely many discontinuities are Riemann-integrable).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DEFINITE INTEGRAL NOTATION AND INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is written:

  ∫ₐᵇ f(x) dx

Each piece has meaning:

  ∫:       the integral sign (from Leibniz's "summa" the limit of a sum).
  a:       the lower limit of integration (start of the interval).
  b:       the upper limit of integration (end of the interval).
  f(x):    the integrand (the function being integrated).
  dx:      the differential (indicates integration with respect to x; also
           represents the infinitesimal width in the Riemann-sum limit).

The definite integral is a *number* not a function. It represents:

  • The signed area between f(x) and the x-axis from a to b, when f is
    non-negative on [a, b] (positive) or non-positive (negative).

  • The net signed area, in general: the sum of positive contributions (above
    the axis) minus the sum of negative contributions (below).

Distinctions to keep straight:

  DEFINITE INTEGRAL (with limits a, b):
    ∫ₐᵇ f(x) dx a number.
    Depends on f, a, b.
    Does not depend on the variable name: ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt = ∫ₐᵇ f(u) du.

  INDEFINITE INTEGRAL (no limits):
    ∫ f(x) dx = F(x) + C a family of functions.
    The "C" is the constant of integration.
    Not an area a function.

  PRIMITIVE / ANTIDERIVATIVE:
    F such that F' = f.
    The indefinite integral represents the family of all primitives.

The definite integral is evaluated using the Fundamental Theorem of Calculus (§6), which reduces the computation to finding an antiderivative and evaluating at endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHEN THE CURVE LIES ABOVE THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If f(x) ≥ 0 for all x in [a, b], then the definite integral is exactly the geometric area of the region:

  A = ∫ₐᵇ f(x) dx     (when f ≥ 0 on [a, b]).

Every rectangle height f(xᵢ*) is non-negative, so every rectangle contributes positive area, and the sum approximates the geometric area from below (or above, depending on sample points). The limit is the exact geometric area.

Worked example: f(x) = x² on [0, 2].

  The parabola y = x² is non-negative on [0, 2].

  A = ∫₀² x² dx = [x³/3]₀² = 8/3 − 0 = 8/3 ≈ 2.667 square units.

  The answer is the geometric area of the region between the parabola and
  the x-axis over [0, 2].

Worked example: f(x) = 2x on [0, 3].

  The line y = 2x is non-negative on [0, 3]. The region is a triangle with
  base 3 (along the x-axis) and height 2(3) = 6.

  Geometric area: (1/2)(3)(6) = 9.

  Integral: ∫₀³ 2x dx = [x²]₀³ = 9 − 0 = 9. ✓

  The integral matches the geometric computation, confirming the
  interpretation.

Worked example: f(x) = sin x on [0, π].

  The sine curve is non-negative on [0, π].

  A = ∫₀^π sin x dx = [−cos x]₀^π = (−cos π) − (−cos 0) = 1 − (−1) = 2.

  The area under one arch of the sine curve is exactly 2 square units.

These examples illustrate the standard case the function is non-negative, so the integral equals the geometric area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE f(x) = x² ON [0, 2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the area under y = x² from x = 0 to x = 2.

  Step 1 Set up the integral.

    A = ∫₀² x² dx.

  Step 2 Find an antiderivative.

    For x², an antiderivative is x³/3 (since d/dx [x³/3] = 3x²/3 = x²).

  Step 3 Apply the Fundamental Theorem of Calculus.

    A = [x³/3]₀².

  Step 4 Evaluate at the upper and lower limits.

    Upper: 2³/3 = 8/3.
    Lower: 0³/3 = 0.

  Step 5 Subtract.

    A = 8/3 − 0 = 8/3 square units (≈ 2.667).

Structural observations:

  • The function f(x) = x² is non-negative on [0, 2], so the integral equals
    the geometric area.

  • The antiderivative x³/3 is not unique x³/3 + 5, x³/3 − 7 are also
    antiderivatives. But any antiderivative gives the same definite integral
    (the constant cancels in F(b) − F(a)). This is why the "+C" of the
    indefinite integral does not appear in definite-integral computations.

  • The result 8/3 is exact (a fraction), not an approximation. The
    Riemann-sum approach would converge to this same value as n → ∞.

  • The units: the answer is in "square units" because the integral
    accumulates (value of f) × (width in x) = area.

Comparison with geometry: there is no elementary geometric formula for the
area under a parabola. The integral provides the exact answer, demonstrating
the power of calculus for regions that elementary geometry cannot handle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FUNDAMENTAL THEOREM OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Fundamental Theorem of Calculus (FTC) is the bridge between differentiation and integration. It has two parts.

  FTC PART 1 (Differentiation of an accumulation function):

    If f is continuous on [a, b] and g(x) = ∫ₐˣ f(t) dt, then:
      g'(x) = f(x)   for all x ∈ (a, b).

    In words: the derivative of the accumulation function recovers the
    integrand. Integration and differentiation are inverse operations.

  FTC PART 2 (Evaluation of definite integrals):

    If f is continuous on [a, b] and F is any antiderivative of f on [a, b]
    (i.e., F' = f), then:
      ∫ₐᵇ f(x) dx = F(b) − F(a).

    In words: to compute a definite integral, find an antiderivative, evaluate
    it at the endpoints, and subtract.

FTC Part 2 is the practical engine: it reduces the computation of areas (and every other definite integral) to finding antiderivatives. Without it, every area computation would require taking a limit of Riemann sums infeasible for anything but the simplest functions.

Why it works (sketch of FTC Part 2):

  Consider the accumulation function A(x) = ∫ₐˣ f(t) dt the area from a to x.

  By FTC Part 1, A'(x) = f(x). So A is an antiderivative of f.

  Any two antiderivatives differ by a constant. So if F is any antiderivative
  of f, then F(x) = A(x) + C for some constant C.

  Evaluate at x = a: A(a) = ∫ₐᵃ f(t) dt = 0 (zero-width interval). So
  F(a) = 0 + C = C.

  Evaluate at x = b: A(b) = F(b) − C = F(b) − F(a).

  So the area from a to b is A(b) = F(b) − F(a). This is the FTC.

Worked example: ∫₁³ x² dx.

  An antiderivative is F(x) = x³/3.

  F(3) = 27/3 = 9.
  F(1) = 1/3.

  ∫₁³ x² dx = F(3) − F(1) = 9 − 1/3 = 26/3 ≈ 8.667.

The FTC's role in area problems: it converts "compute the limit of infinitely many rectangles" into "evaluate an antiderivative at two points and subtract." This is the practical content of every area calculation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE f(x) = 2x ON [0, 3]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the area under y = 2x from x = 0 to x = 3.

  Step 1 Set up.

    A = ∫₀³ 2x dx.

  Step 2 Antiderivative.

    ∫ 2x dx = x² (since d/dx [x²] = 2x).

  Step 3 Apply FTC.

    A = [x²]₀³ = 3² − 0² = 9.

  Step 4 Result.

    A = 9 square units.

Geometric verification:

  The region under the line y = 2x from x = 0 to x = 3 is a right triangle.
  Base = 3 (along the x-axis).
  Height = f(3) = 2(3) = 6 (at the right edge).
  Area = (1/2) · base · height = (1/2)(3)(6) = 9. ✓

The integral and the geometric computation agree as they must, since the FTC is exact.

Structural observations:

  • For linear functions, the integral always matches the geometric triangle
    area. The integral is a generalisation: it handles curved shapes as
    well as flat ones.

  • The region is a triangle (not a rectangle), because the function is not
    constant its height grows linearly from 0 to 6.

  • The answer is positive because f(x) = 2x ≥ 0 on [0, 3]. The integral
    and geometric area coincide.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. SIGNED VS. GEOMETRIC AREA THE KEY DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral gives *signed* area, not geometric area. This distinction is the most common source of errors in area problems.

  SIGNED AREA (the definite integral):

    • Positive where f(x) > 0 (region above the axis).
    • Negative where f(x) < 0 (region below the axis).
    • Zero if positive and negative contributions cancel.
    • The integral ∫ₐᵇ f(x) dx gives the net signed area.

  GEOMETRIC AREA (the actual physical area):

    • Always non-negative.
    • For f ≥ 0 on [a, b]: geometric area = integral.
    • For f ≤ 0 on [a, b]: geometric area = −integral.
    • For f crossing the axis: geometric area = integral of |f|, which equals
      the sum of |integral| over each sign-constant subinterval.

  THE RELATIONSHIP:

    Geometric area from a to b  =  ∫ₐᵇ |f(x)| dx.

    When f doesn't change sign, this reduces to ±∫ₐᵇ f(x) dx (with the
    appropriate sign to make the result non-negative).

    When f changes sign, the integral of |f| must be split at each zero
    of f (§9).

Worked example: f(x) = −x on [0, 2].

  The function is negative throughout [0, 2] (a line going down from 0
  to −2).

  Signed integral: ∫₀² (−x) dx = [−x²/2]₀² = −4/2 − 0 = −2.

  The signed area is −2 the region is below the axis.

  Geometric area: the region is a triangle with base 2 and height 2 (at
  x = 2, f(2) = −2, magnitude 2).

  Area = (1/2)(2)(2) = 2.

  Or via integral: geometric area = −∫₀² (−x) dx = 2. ✓

Worked example: f(x) = x on [−2, 2].

  The function is negative on [−2, 0] and positive on [0, 2] (symmetric
  line through the origin).

  Signed integral: ∫_{−2}^{2} x dx = [x²/2]_{−2}^{2} = (2²/2) − ((−2)²/2)
    = 2 − 2 = 0.

  Signed area = 0. But there IS geometric area!

  Geometric area:
    |∫_{−2}^{0} x dx| + |∫₀² x dx|
    = |[x²/2]_{−2}^{0}| + |[x²/2]₀²|
    = |0 − 2| + |2 − 0|
    = 2 + 2 = 4.

  Or: ∫_{−2}^{2} |x| dx = 4 (two triangles, each area 2).

The signed integral can be zero while the geometric area is nonzero they measure different things.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WHEN THE CURVE CROSSES THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If f(x) changes sign on [a, b], the definite integral computes the *net* signed area, with positive and negative contributions partially cancelling. To find the geometric area, split the integral at each zero of f:

  PROCEDURE:

    1. Solve f(x) = 0 to find all crossing points c₁, c₂, ... in (a, b).
    2. These divide [a, b] into subintervals on which f has constant sign.
    3. Compute the integral on each subinterval and take the absolute value.
    4. Sum: A = |∫_{a}^{c₁} f| + |∫_{c₁}^{c₂} f| + ... + |∫_{cₙ}^{b} f|.

  Equivalently:

    A = ∫ₐᵇ |f(x)| dx,

  which is the integral of the absolute value of the function.

Worked example: f(x) = x − 1 on [0, 3].

  Step 1 Find zeros. x − 1 = 0 ⇒ x = 1.

  Step 2 Split at x = 1.

    [0, 1]:  f(x) = x − 1 ≤ 0 (negative).
    [1, 3]:  f(x) = x − 1 ≥ 0 (positive).

  Step 3 Compute each integral.

    ∫₀¹ (x − 1) dx = [x²/2 − x]₀¹ = (1/2 − 1) − (0 − 0) = −1/2.

    ∫₁³ (x − 1) dx = [x²/2 − x]₁³ = (9/2 − 3) − (1/2 − 1) = (3/2) − (−1/2) = 2.

  Step 4 Absolute values and sum.

    Geometric area = |−1/2| + |2| = 1/2 + 2 = 5/2 = 2.5 square units.

  Compare with the signed integral:

    ∫₀³ (x − 1) dx = −1/2 + 2 = 3/2 = 1.5 (net signed area).

  The signed integral (1.5) is smaller than the geometric area (2.5) the
  negative region partially cancelled the positive one. Only the absolute-
  value approach gives the true geometric area.

Verification via geometry: the region consists of two triangles.

  Triangle 1 (below axis, from 0 to 1): base 1, height 1 (at x = 0, f = −1).
    Area = (1/2)(1)(1) = 1/2.

  Triangle 2 (above axis, from 1 to 3): base 2, height 2 (at x = 3, f = 2).
    Area = (1/2)(2)(2) = 2.

  Total geometric area = 1/2 + 2 = 5/2. ✓

The absolute-value approach works for any function, whether the crossing points are obvious or require solving a transcendental equation. The key is to identify every sign change, split the interval, and integrate |f| over each piece.

For functions that oscillate (sin x, cos x), there are infinitely many crossings in a finite interval, and the sum of infinitely many absolute integrals gives the total swept area. For example:

  ∫₀^{2π} |sin x| dx = ∫₀^π sin x dx − ∫_π^{2π} sin x dx = 2 − (−2) = 4.

  The signed integral ∫₀^{2π} sin x dx = 0, but the geometric area (the
  "total area swept") is 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. PROPERTIES OF DEFINITE INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral satisfies a set of algebraic properties that make computations tractable and connect the integral to other operations.

  LINEARITY:

    ∫ₐᵇ [α f(x) + β g(x)] dx = α ∫ₐᵇ f(x) dx + β ∫ₐᵇ g(x) dx,

    for any constants α, β. The integral is a linear operator.

  ADDITIVITY (splitting the interval):

    ∫ₐᵇ f(x) dx = ∫ₐᶜ f(x) dx + ∫_cᵇ f(x) dx,

    for any c ∈ [a, b]. This is the property used to split at crossing points.

  REVERSAL OF LIMITS:

    ∫ₐᵇ f(x) dx = −∫_bᵃ f(x) dx.

    Reversing the limits of integration reverses the sign.

  ZERO-WIDTH INTERVAL:

    ∫ₐᵃ f(x) dx = 0.

    An interval of zero length has zero area.

  POSITIVITY:

    If f(x) ≥ 0 on [a, b], then ∫ₐᵇ f(x) dx ≥ 0.
    If f(x) ≤ 0 on [a, b], then ∫ₐᵇ f(x) dx ≤ 0.

  COMPARISON:

    If f(x) ≤ g(x) on [a, b], then ∫ₐᵇ f(x) dx ≤ ∫ₐᵇ g(x) dx.

  ABSOLUTE VALUE BOUND:

    |∫ₐᵇ f(x) dx| ≤ ∫ₐᵇ |f(x)| dx.

    The absolute value of an integral is at most the integral of the absolute
    value equality holds when f doesn't change sign on [a, b].

These properties are used constantly in applications:

  • Linearity lets you integrate sums and constant multiples term by term.
  • Additivity lets you split oscillating functions at their zeros.
  • Reversal lets you change the direction of integration when convenient.
  • Positivity, comparison, and absolute-value bound are used in inequalities
    and bounds (e.g., proving convergence of improper integrals).

Example: ∫₀² (3x² + 2x + 1) dx.

  By linearity:

    = 3∫₀² x² dx + 2∫₀² x dx + ∫₀² 1 dx
    = 3(8/3) + 2(4/2) + 2
    = 8 + 4 + 2 = 14.

  Verification by direct antiderivative:

    ∫₀² (3x² + 2x + 1) dx = [x³ + x² + x]₀² = (8 + 4 + 2) − 0 = 14. ✓

The properties are also the *reason* the definite integral can be computed piecewise split at discontinuities, crossing points, or domain boundaries, and integrate each piece separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE f(x) = x² ON [1, 3]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the area under y = x² from x = 1 to x = 3.

  Set up: A = ∫₁³ x² dx.

  Antiderivative: x³/3.

  Apply FTC:

    A = [x³/3]₁³ = 3³/3 − 1³/3 = 27/3 − 1/3 = 26/3.

  A = 26/3 ≈ 8.667 square units.

Structural observations:

  • The answer is positive because x² ≥ 0 on [1, 3].

  • The interval [1, 3] excludes the origin, but the function is still smooth
    and non-negative throughout. The integral computes the area of the region
    between the parabola, the x-axis, x = 1, and x = 3.

  • Comparison with ∫₀³ x² dx = 9: the integral from 1 to 3 is 26/3 ≈ 8.67,
    which is less than 9. This makes sense the region from 0 to 1 has been
    removed, and that region's area is ∫₀¹ x² dx = 1/3. And 9 − 1/3 = 26/3. ✓
    This is the additivity property in action:
      ∫₀³ = ∫₀¹ + ∫₁³.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. AREA ABOVE AND BELOW SUMMARY FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the sign of the function, the area formula changes:

  FUNCTION NON-NEGATIVE (f(x) ≥ 0 on [a, b]):

    A = ∫ₐᵇ f(x) dx.

    All rectangles have non-negative height; the integral equals the geometric
    area directly.

  FUNCTION NON-POSITIVE (f(x) ≤ 0 on [a, b]):

    A = −∫ₐᵇ f(x) dx.

    The integral gives a negative number (since all rectangles have
    non-positive height); the geometric area is the absolute value.

  FUNCTION CHANGES SIGN (crosses the x-axis in (a, b)):

    A = ∫ₐᵇ |f(x)| dx = |∫ₐ^{c₁} f| + |∫_{c₁}^{c₂} f| + ... + |∫_{cₙ}ᵇ f|.

    The absolute value splits the region into positive and negative parts,
    each contributing its geometric area to the total.

These three formulas cover every case. The choice depends entirely on the sign behaviour of f on [a, b].

The general rule that ties them together:

  Geometric area = ∫ₐᵇ |f(x)| dx.

  When f doesn't cross the axis, this simplifies to ±∫ₐᵇ f (with the sign
  chosen to make the result positive). When f crosses, the integral of |f|
  must be evaluated by splitting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE STEPS FOR SOLVING AREA PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every area-under-a-curve problem follows the same procedure:

  Step 1 Identify the function and interval.
    What is f(x)? What are a and b?

  Step 2 Check the sign of f on [a, b].
    • Is f ≥ 0 throughout? (Direct integral.)
    • Is f ≤ 0 throughout? (Negated integral.)
    • Does f cross the axis? (Split integral.)

  Step 3 Find crossing points.
    Solve f(x) = 0 on (a, b). These are the split points.

  Step 4 Set up the integral(s).
    Use the appropriate formula from §12.

  Step 5 Find antiderivatives.
    For each subinterval, compute the antiderivative of f (or of |f|).

  Step 6 Evaluate via FTC.
    Compute F(b) − F(a) on each subinterval, or sum the absolute values of
    the subinterval integrals.

  Step 7 Interpret the result.
    Report the answer with units (square units). If the problem asked for
    "signed area," the integral's value is the answer. If it asked for
    "geometric area" or "total area," use the absolute-value approach.

The workflow is: sign → split → integrate → evaluate → interpret.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE CROSSING THE AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the total geometric area between f(x) = x − 1 and the x-axis on [0, 3].

  Step 1 f(x) = x − 1, [a, b] = [0, 3].

  Step 2 Sign check. f(0) = −1 < 0, f(3) = 2 > 0. So f crosses the axis.

  Step 3 Crossing point: x − 1 = 0 ⇒ x = 1.

  Step 4 Split: [0, 1] (f ≤ 0) and [1, 3] (f ≥ 0).

  Step 5 Integrate each piece:

    A₁ = |∫₀¹ (x − 1) dx| = |[x²/2 − x]₀¹| = |(1/2 − 1) − 0| = 1/2.

    A₂ = |∫₁³ (x − 1) dx| = |[x²/2 − x]₁³| = |(9/2 − 3) − (1/2 − 1)|
       = |3/2 − (−1/2)| = |2| = 2.

  Step 6 Total area:

    A = A₁ + A₂ = 1/2 + 2 = 5/2 = 2.5 square units.

  Step 7 Interpretation.

    The total geometric area is 5/2 square units. The signed integral
    ∫₀³ (x − 1) dx = 3/2 gives the *net* signed area (positive minus
    negative), which is different.

Alternative approach (integral of absolute value):

  A = ∫₀³ |x − 1| dx.

  Since |x − 1| = { 1 − x for x ≤ 1; x − 1 for x ≥ 1 }:

    A = ∫₀¹ (1 − x) dx + ∫₁³ (x − 1) dx
      = [x − x²/2]₀¹ + [x²/2 − x]₁³
      = (1 − 1/2) + (9/2 − 3 − (1/2 − 1))
      = 1/2 + 2 = 5/2.

  Same result, expressed as a single integral of |f|. The split is the
  practical computation; the |f| integral is the clean formulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. AREA UNDER A CURVE AND TOTAL ACCUMULATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is often interpreted as *total accumulation* the sum of contributions weighted by the function's values over each subinterval.

  For a function v(t) (velocity), ∫ₐᵇ v(t) dt gives the net displacement
  over [a, b]. |v(t)| integrated over [a, b] gives total distance travelled.

  For a function P(t) (power), ∫ₐᵇ P(t) dt gives total energy consumed.

  For a function R(x) (marginal revenue), ∫ₐᵇ R(x) dx gives total revenue
  from a to b units.

  For a function f(x) (probability density), ∫ₐᵇ f(x) dx gives P(a ≤ X ≤ b).

In each case, the definite integral accumulates a rate over an interval exactly the geometric idea of "area under a curve" generalised to different interpretations.

The signed-vs-absolute distinction is essential here:

  • Net displacement (signed) uses ∫ v(t) dt.
  • Total distance (unsigned) uses ∫ |v(t)| dt.

  • Total revenue (positive) uses ∫ R(x) dx.
  • Net cash flow (signed) uses ∫ C(t) dt, where C(t) may be negative.

The geometric area problem is the same as the total-accumulation problem, interpreted through different physical or economic lenses.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. AREA BETWEEN CURVES A NATURAL EXTENSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area-under-a-curve problem extends naturally to the area *between* two curves:

  If f(x) ≥ g(x) on [a, b], the area between f and g is:
    A = ∫ₐᵇ [f(x) − g(x)] dx.

  If f and g cross inside [a, b], split at the crossing points and integrate
  |f − g| over each piece:
    A = ∫ₐᵇ |f(x) − g(x)| dx.

The area-under-a-curve problem is the special case g(x) = 0 (the x-axis). The formula for "area between curves" reduces to the formula for "area under curve" when g = 0.

This extension is heavily used in applications:

  • Consumer surplus: area between demand curve and price line.
  • Producer surplus: area between price line and supply curve.
  • Area bounded by two parabolas, a circle and a line, etc.
  • Cross-sectional area for volume-of-revolution computations (the "washer
    method").

The conceptual structure is identical: identify the region, set up the integral, evaluate via FTC. Only the integrand changes (f − g instead of f, |f − g| instead of |f|).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the limits of integration.
    ∫ x² dx is an indefinite integral (a function), not a definite one (a
    number). Area problems require definite integrals: ∫ₐᵇ x² dx.

  Mistake 2: Confusing signed area with geometric area.
    The definite integral gives signed area (can be negative). Geometric
    area is always non-negative. For a function below the axis, the geometric
    area is −∫ₐᵇ f(x) dx.

  Mistake 3: Not splitting when the function crosses the axis.
    If f changes sign, the integral computes net signed area, not total
    geometric area. ∫₀³ (x − 1) dx = 3/2, but the geometric area is 5/2.
    Split at the zeros of f.

  Mistake 4: Forgetting units.
    Area is measured in square units. "A = 8/3" without "square units" is
    incomplete.

  Mistake 5: Confusing the area with the antiderivative.
    The antiderivative F(x) is a function. The area is the *number* F(b) − F(a).
    Reporting F(x) as the answer confuses the computational step with the result.

  Mistake 6: Using the wrong antiderivative.
    For x², the antiderivative is x³/3 not x³, not 2x, not x²/2. Errors in
    antiderivation propagate through the FTC evaluation.

  Mistake 7: Arithmetic errors in F(b) − F(a).
    The evaluation step is where many errors occur. Substitute carefully,
    subtract cleanly, keep fractions or exact forms (not decimals) unless
    asked otherwise.

  Mistake 8: Forgetting the "+C" is irrelevant for definite integrals.
    The indefinite integral has a "+C", but the definite integral cancels it:
    (F(b) + C) − (F(a) + C) = F(b) − F(a). Do not include "+C" in a definite
    integral answer.

  Mistake 9: Assuming the integral is always positive.
    Integrals can be negative (function below axis), zero (cancellation), or
    positive. The *sign* is information, not error.

  Mistake 10: Confusing the integral with the Riemann sum approximation.
    The Riemann sum with finite n is an approximation. The integral is the
    exact limit. Reporting a finite-n approximation as the answer is incorrect.

  Mistake 11: Forgetting to check continuity.
    The FTC requires f to be continuous on [a, b] (or at least piecewise
    continuous with removable/integrable discontinuities). If f has an
    infinite discontinuity in [a, b], the integral is improper and may diverge.

  Mistake 12: Misinterpreting "area" in applied problems.
    Some problems ask for "net signed area" (distance as ∫v(t)dt with
    sign). Others ask for "total area" (distance as ∫|v(t)|dt). Read the
    problem carefully the intended answer depends on this distinction.

  Mistake 13: Using the wrong variable in the differential.
    ∫ₐᵇ f(x) dx requires dx, ∫ₐᵇ f(t) dt requires dt. The variable must
    match. For functions of a single variable, this is usually obvious,
    but in composed problems it can be missed.

  Mistake 14: Not recognizing when the area is zero.
    If f is symmetric about the x-axis and the interval is symmetric, the
    integral may be zero (e.g., ∫_{−a}^{a} x dx = 0). The geometric area is
    NOT zero only the signed integral is zero. Use |f| to get geometric area.

  Mistake 15: Failing to break a piecewise function at its definition boundaries.
    If f is defined piecewise on [a, b], the integral must be split at every
    boundary between definitions. The antiderivative changes across those
    boundaries, and a single integration misses the piecewise structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    ∫ₐᵇ f(x) dx = lim(n→∞) Σᵢ₌₁ⁿ f(xᵢ*) Δx, where Δx = (b−a)/n.
    The definite integral is the limit of Riemann sums.

  FUNDAMENTAL THEOREM OF CALCULUS
    Part 1: d/dx [∫ₐˣ f(t) dt] = f(x).
    Part 2: ∫ₐᵇ f(x) dx = F(b) − F(a), where F' = f.

  AREA FORMULAS
    f ≥ 0 on [a, b]:  A = ∫ₐᵇ f(x) dx.
    f ≤ 0 on [a, b]:  A = −∫ₐᵇ f(x) dx.
    f crosses axis:   A = ∫ₐᵇ |f(x)| dx, split at zeros of f.

  STEPS FOR AREA PROBLEMS
    1. Identify f and [a, b].
    2. Check the sign of f (split if f crosses the axis).
    3. Set up the appropriate integral(s).
    4. Find antiderivative(s).
    5. Apply FTC on each piece.
    6. Sum absolute values (if split) or take absolute value (if single sign).
    7. Report in square units.

  PROPERTIES
    Linearity:       ∫(αf + βg) = α∫f + β∫g.
    Additivity:      ∫ₐᵇ = ∫ₐᶜ + ∫_cᵇ.
    Reversal:        ∫ₐᵇ = −∫_bᵃ.
    Zero-width:      ∫ₐᵃ = 0.
    Positivity:      f ≥ 0 ⇒ ∫ₐᵇ f ≥ 0.
    Comparison:      f ≤ g ⇒ ∫f ≤ ∫g.
    Absolute bound:  |∫ₐᵇ f| ≤ ∫ₐᵇ |f|.

  COMMON ANTIDERIVATIVES
    ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1).
    ∫ 1/x dx = ln|x| + C.
    ∫ eˣ dx = eˣ + C.
    ∫ sin x dx = −cos x + C.
    ∫ cos x dx = sin x + C.
    ∫ 1/(1+x²) dx = arctan x + C.

  APPLICATIONS
    Physics:      distance = ∫ speed dt, work = ∫ force dx.
    Economics:    total revenue = ∫ marginal revenue dx.
    Probability:  P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.
    Geometry:     area between curves = ∫(f − g) dx.

  SIGNED VS. GEOMETRIC
    Signed area = the integral's value (can be negative, zero, or positive).
    Geometric area = ∫ |f| dx (always non-negative).

  CONNECTIONS
    Riemann sums: approximate integrals by rectangle sums.
    FTC: connects integration to differentiation.
    Area between curves: generalises area under curve (g = 0 case).
    Volume of revolution: builds on area between curves (disk/washer methods).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The area under a curve is the definite integral of the function over the
  interval. It is computed by finding an antiderivative, evaluating at the
  endpoints, and subtracting the Fundamental Theorem of Calculus.

The five operational truths:

  1. The integral is a limit of Riemann sums.
       The definite integral is defined as lim(n→∞) Σ f(xᵢ*) Δx. Every
       computational shortcut (FTC, properties, tables of antiderivatives)
       is justified by this definition. The limit is what makes the
       approximation exact.

  2. Signed area ≠ geometric area.
       The integral gives signed area, which can be negative or zero. The
       geometric area is always non-negative it is ∫|f| dx. For a function
       below the axis, the geometric area is the negative of the integral.
       For a crossing function, split at the zeros and sum absolute values.

  3. The Fundamental Theorem of Calculus is the engine.
       To compute an area, don't take limits of Riemann sums. Find an
       antiderivative, evaluate at the endpoints, subtract. This is the
       practical content of the FTC, and it turns every area problem into
       an antiderivative computation.

  4. Antiderivatives are the computational tool; the FTC is the connection.
       Every area problem requires two pieces: (i) the ability to find an
       antiderivative, and (ii) the FTC to convert the antiderivative into
       the area. Missing either piece means the problem cannot be solved
       by elementary methods.

  5. The geometric interpretation is the physical interpretation.
       Area under a curve, total accumulation from a rate, net change in a
       quantity, distance from velocity these are all the same mathematical
       object. The area interpretation is the geometric picture; the
       accumulation interpretation is the applied meaning. They reinforce
       each other.

The connection to the rest of calculus:

  The area under a curve is the first major application of integration, and
  it opens up the entire integral calculus:

    • Riemann sums and the integral definition: the rigorous foundation.
    • FTC: the bridge from antiderivatives to definite integrals.
    • Antiderivative techniques (substitution, parts, partial fractions,
      trigonometric substitution): the machinery for finding F.
    • Area between curves: the direct generalisation of area under curve.
    • Volume of revolution: built on the same area concept (rotating a
      region around an axis).
    • Improper integrals: extending the area concept to unbounded intervals
      and discontinuous integrands.
    • Probability: density functions integrate to probabilities.
    • Physics: work, energy, momentum, centre of mass all expressible
      as areas.
    • Economics: consumer/producer surplus, present value all areas.

  The single most important formula:
    ∫ₐᵇ f(x) dx = F(b) − F(a),  F' = f.

  The single most important idea:
    The area under a curve is the limit of a sum of rectangle areas as the
    rectangles become infinitely thin. The integral is exact where the
    rectangles are approximations. Geometric area is always non-negative;
    the integral is signed. Split at crossing points; negate for regions
    below the axis; otherwise, the integral is the area.
  `,
  examples: [
    "f(x) = x² on [0, 2]: A = ∫₀² x² dx = [x³/3]₀² = 8/3 ≈ 2.667 square units",
    "f(x) = 2x on [0, 3]: A = ∫₀³ 2x dx = [x²]₀³ = 9 square units (triangle with base 3, height 6, area 9)",
    "f(x) = x² on [1, 3]: A = ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3 ≈ 8.667 square units",
    "f(x) = sin x on [0, π]: A = ∫₀^π sin x dx = [−cos x]₀^π = 2 square units",
    "f(x) = −x on [0, 2]: ∫₀² (−x) dx = [−x²/2]₀² = −2 (signed); geometric area = 2 square units",
    "f(x) = x on [−2, 2]: ∫_{−2}^{2} x dx = 0 (signed); geometric area = ∫_{−2}^{2} |x| dx = 4",
    "f(x) = x − 1 on [0, 3]: ∫₀³ (x−1) dx = 3/2 (signed); geometric area = 5/2, split at x = 1",
    "f(x) = sin x on [0, 2π]: ∫₀^{2π} sin x dx = 0 (signed); total geometric area = 4",
    "Riemann sum approximation: ∫₀² x² dx with n=4 right endpoints ≈ 3.75; left endpoints ≈ 1.75; midpoint ≈ 2.625; exact = 8/3",
    "FTC part 2: ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3",
    "FTC part 1: d/dx [∫₀ˣ t² dt] = x² (differentiating the accumulation function recovers the integrand)",
    "Linearity: ∫₀² (3x² + 2x + 1) dx = 3∫₀² x² dx + 2∫₀² x dx + ∫₀² 1 dx = 8 + 4 + 2 = 14",
    "Additivity: ∫₀³ x² dx = ∫₀¹ x² dx + ∫₁³ x² dx = 1/3 + 26/3 = 9",
    "Reversal: ∫ₐᵇ f(x) dx = −∫_bᵃ f(x) dx",
    "Zero-width: ∫ₐᵃ f(x) dx = 0",
    "Absolute-value bound: |∫ₐᵇ f(x) dx| ≤ ∫ₐᵇ |f(x)| dx",
    "Area between curves: A = ∫ₐᵇ [f(x) − g(x)] dx when f ≥ g",
    "Area between curves crossing: A = ∫ₐᵇ |f(x) − g(x)| dx, split at crossings",
    "Consumer surplus: area between demand curve and price line",
    "Physics application: distance = ∫ v(t) dt (net displacement); total distance = ∫ |v(t)| dt",
    "Probability: P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx for a probability density function",
    "Antiderivatives: ∫x² dx = x³/3 + C; ∫2x dx = x² + C; ∫sin x dx = −cos x + C; ∫eˣ dx = eˣ + C",
    "Definite vs. indefinite: ∫₀² x² dx = 8/3 (a number); ∫ x² dx = x³/3 + C (a function family)",
    "Common error: forgetting limits ∫x² dx is indefinite; ∫₀² x² dx is definite",
    "Common error: ∫₀² −x dx = −2 is signed; geometric area = 2 (negate)",
    "Common error: ∫₀³ (x−1) dx = 3/2 is signed; geometric area = 5/2 (split at x = 1)",
    "Common error: omitting square units the answer is 8/3 square units, not just 8/3",
    "Common error: including +C in a definite integral the constant cancels in F(b) − F(a)",
    "Common error: confusing antiderivative F(x) with the definite integral value the antiderivative is a function; the integral is F(b) − F(a), a number",
    "Common error: applying FTC without checking continuity improper integrals require separate analysis",
    "Procedure: identify function and interval → check sign → split at zeros if needed → integrate each piece → apply FTC → take absolute values for geometric area → report in square units",
  ],
};

export default topic;