// filename: riemann-sums-calculus.ts

const topic = {
  id: "riemann-sums-calculus",
  title: "Riemann Sums A Calculus Perspective",
  summary:
    "A Riemann sum approximates the definite integral by summing rectangle areas over a partition of the interval. In calculus, Riemann sums are the constructive definition of the integral: the definite integral is the limit of Riemann sums as the partition becomes infinitely fine. This treatment develops the general Riemann sum, the left/right/midpoint/trapezoidal/sample-point variants, the explicit formulas in terms of a, b, n, the convergence theorem for continuous functions, the error behaviour of each variant, the connection to the Fundamental Theorem, the role of Riemann sums in numerical integration, the properties they inherit, and the standard pitfalls.",
  details: `
A Riemann sum is a finite sum of rectangle areas that approximates the definite integral of a function over an interval. It is the constructive object from which the definite integral is defined: the integral is the limit of Riemann sums as the partition becomes arbitrarily fine. This expanded treatment develops the general construction, the standard variants (left, right, midpoint, trapezoidal, upper, lower), the explicit formulas in terms of the interval and the number of subintervals, the convergence theorem, the error analysis, the role in numerical integration, and the relationship to the Fundamental Theorem of Calculus.

  • Approximation:    area under f ≈ Σ f(xᵢ*) Δx.
  • Limit definition: ∫ from a to b f(x) dx = lim(n→∞) Σ f(xᵢ*) Δx.
  • Width:           Δx = (b − a)/n for equal subintervals.
  • Variants:        left, right, midpoint, trapezoidal, upper, lower.
  • Convergence:     for continuous f, every variant converges to the integral.
  • Error:           left/right are O(Δx); midpoint and trapezoidal are O((Δx)²);
                     Simpson's is O((Δx)⁴).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION OF A RIEMANN SUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f be a function defined on [a, b]. A partition of [a, b] is a finite set of points

  a = x₀ < x₁ < x₂ < … < xₙ = b.

The partition divides [a, b] into n subintervals [xᵢ₋₁, xᵢ], each of width

  Δxᵢ = xᵢ − xᵢ₋₁.

A sample point xᵢ* is chosen in each subinterval [xᵢ₋₁, xᵢ]. The Riemann sum associated with this partition and these sample points is

  S = Σ from i=1 to n f(xᵢ*) Δxᵢ.

Geometrically, each term f(xᵢ*) Δxᵢ is the signed area of a rectangle of height f(xᵢ*) and width Δxᵢ. The sum S approximates the signed area under f over [a, b]: positive where f > 0, negative where f < 0.

The standard case is the equal partition, where all subintervals have the same width:

  Δx = (b − a)/n,   xᵢ = a + i Δx.

In this case the sum becomes

  Sₙ = Σ from i=1 to n f(xᵢ*) Δx.

The approximation improves as n increases: the rectangles become thinner, and the sum approaches the exact signed area. The definite integral is defined as the limit of these sums:

  ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx,

provided the limit exists and is independent of the choice of partition and sample points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE THREE STANDARD SAMPLE-POINT CHOICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general Riemann sum allows any sample point in each subinterval. The three standard choices are:

  LEFT RIEMANN SUM:
    xᵢ* = xᵢ₋₁ (left endpoint of each subinterval).
    Lₙ = Σ from i=1 to n f(xᵢ₋₁) Δx.

  RIGHT RIEMANN SUM:
    xᵢ* = xᵢ (right endpoint of each subinterval).
    Rₙ = Σ from i=1 to n f(xᵢ) Δx.

  MIDPOINT RIEMANN SUM:
    xᵢ* = (xᵢ₋₁ + xᵢ)/2 (midpoint of each subinterval).
    Mₙ = Σ from i=1 to n f((xᵢ₋₁ + xᵢ)/2) Δx.

For equal partitions, the explicit forms in terms of a, b, and n are:

  Δx = (b − a)/n.

  Left:
    xᵢ₋₁ = a + (i − 1)Δx.
    Lₙ = Σ from i=1 to n f(a + (i − 1)Δx) · (b − a)/n.

  Right:
    xᵢ = a + i Δx.
    Rₙ = Σ from i=1 to n f(a + i Δx) · (b − a)/n.

  Midpoint:
    xᵢ* = a + (i − 1/2)Δx.
    Mₙ = Σ from i=1 to n f(a + (i − 1/2)Δx) · (b − a)/n.

The three sums give different approximations to the integral. For a continuous f, all three converge to the same limit:

  lim(n→∞) Lₙ = lim(n→∞) Rₙ = lim(n→∞) Mₙ = ∫ from a to b f(x) dx.

The differences between them are the differences in the approximation error, which is analysed in §6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE INTEGRAL AS THE LIMIT OF RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is defined as the limit of Riemann sums. The formal definition:

  For a function f on [a, b], the definite integral is

    ∫ from a to b f(x) dx = L

  if, for every ε > 0, there exists δ > 0 such that for every partition of
  [a, b] with maximum subinterval width less than δ, and for every choice of
  sample points in each subinterval, the corresponding Riemann sum satisfies

    |Σ f(xᵢ*) Δxᵢ − L| < ε.

The definition says: no matter how fine the partition and no matter which sample points are chosen, the Riemann sum is close to L. This is a strong existence statement: it asserts that the limit exists and is independent of the partition and the sample-point choice.

The constructive version (for continuous functions):

  If f is continuous on [a, b], then for every partition and every choice of
  sample points, the Riemann sums converge to the integral:

    lim(max Δxᵢ → 0) Σ f(xᵢ*) Δxᵢ = ∫ from a to b f(x) dx.

For continuous f, the limit exists and is independent of the details of the partition. This is the version used in elementary calculus, and it is what allows us to use the convenient left, right, or midpoint sums without worrying about the general case.

The two-step structure:

  Step 1 Approximate the area by a Riemann sum (a finite computation).
  Step 2 Take the limit as the partition becomes fine (the integral).

The Riemann sum is the computational vehicle; the limit is the conceptual object.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SIGMA NOTATION AND THE SUM FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sigma notation compresses the sum:

  Σ from i=1 to n aᵢ = a₁ + a₂ + … + aₙ.

The three sums in sigma notation:

  Lₙ = Σ from i=1 to n f(a + (i − 1)Δx) · Δx.
  Rₙ = Σ from i=1 to n f(a + i Δx) · Δx.
  Mₙ = Σ from i=1 to n f(a + (i − 1/2)Δx) · Δx.

The sum formulas for i, i², i³ are useful for computing Riemann sums explicitly:

  Σ from i=1 to n i = n(n + 1)/2.
  Σ from i=1 to n i² = n(n + 1)(2n + 1)/6.
  Σ from i=1 to n i³ = [n(n + 1)/2]².
  Σ from i=1 to n c = cn (for a constant c).

Worked example right sum for f(x) = x² on [0, 1] with n subintervals:

  Δx = 1/n,  xᵢ = i/n.
  Rₙ = Σ from i=1 to n (i/n)² · (1/n) = (1/n³) Σ from i=1 to n i²
     = (1/n³) · n(n + 1)(2n + 1)/6
     = (n + 1)(2n + 1)/(6n²).
  As n → ∞:
    Rₙ → (2n²)/(6n²) = 1/3.
  So ∫ from 0 to 1 x² dx = 1/3.

Worked example left sum for f(x) = x on [0, 2] with n subintervals:

  Δx = 2/n,  xᵢ₋₁ = 2(i − 1)/n.
  Lₙ = Σ from i=1 to n [2(i − 1)/n] · (2/n) = (4/n²) Σ from i=1 to n (i − 1)
     = (4/n²) Σ from j=0 to n−1 j
     = (4/n²) · (n − 1)n/2 = 2(n − 1)/n.
  As n → ∞:
    Lₙ → 2.
  So ∫ from 0 to 2 x dx = 2.

These computations are the canonical examples of evaluating definite integrals from the definition. They demonstrate that the Riemann-sum limit gives the same answer as the FTC, but requires the sum formulas and the limit computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. OVERESTIMATE, UNDERESTIMATE, AND BOUNDEDNESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between the Riemann sum and the exact integral depends on the monotonicity of f:

  • INCREASING f:
      Left sum  ≤  integral  ≤  right sum.
      (Left uses the smallest height in each subinterval; right uses the largest.)

  • DECREASING f:
      Right sum  ≤  integral  ≤  left sum.

  • CONSTANT f:
      Left sum = right sum = integral.

  • NON-MONOTONE f:
      The inequality can go either way, and the sum can be above or below the
      integral depending on the behaviour of f on each subinterval.

The midpoint sum does not satisfy a general one-sided inequality, but for convex f (f'' > 0) the midpoint sum underestimates, and for concave f (f'' < 0) the midpoint sum overestimates. This is a consequence of the second-order error analysis (§6).

The upper and lower sums give the strongest two-sided bounds:

  LOWER SUM (using the infimum of f on each subinterval):
    L(f) = Σ (inf over [xᵢ₋₁, xᵢ] of f) Δx.

  UPPER SUM (using the supremum of f on each subinterval):
    U(f) = Σ (sup over [xᵢ₋₁, xᵢ] of f) Δx.

For continuous f, the infimum and supremum are attained (by the Extreme Value Theorem), so the lower and upper sums are themselves attained by specific choices of sample points. The lower sum is always ≤ the integral ≤ the upper sum:

  L(f) ≤ ∫ from a to b f dx ≤ U(f).

The Riemann integrability of f is exactly the condition that the lower and upper sums can be made arbitrarily close:

  f is Riemann integrable on [a, b]  ⇔  for every ε > 0, there is a partition
  with U(f) − L(f) < ε.

For continuous f, this condition holds (the gap U(f) − L(f) shrinks to zero as the partition becomes fine), so continuous functions are Riemann integrable. The upper and lower sums are the theoretical tool used to prove the convergence of Riemann sums for continuous functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ERROR ANALYSIS HOW FAST EACH SUM CONVERGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The error of a Riemann sum is the difference between the sum and the integral:

  E = Sₙ − ∫ from a to b f dx.

For each of the standard sums, the error has a known order of magnitude in terms of Δx:

  • LEFT AND RIGHT SUMS: error is O(Δx).
      For f ∈ C¹, the error of the left sum is approximately
        E_L ≈ −(b − a) f'(c) Δx / 2   for some c in (a, b),
      and the error of the right sum is approximately +(...) Δx / 2.
      So the left and right errors are first-order in Δx, and they have opposite
      signs (for monotone f, one is an overestimate and the other an underestimate).

  • MIDPOINT SUM: error is O((Δx)²).
      For f ∈ C², the error of the midpoint sum is approximately
        E_M ≈ −(b − a) f''(c) (Δx)² / 24   for some c in (a, b).
      The midpoint sum is second-order accurate the leading error term is
      of order (Δx)², a full order better than the left and right sums.

  • TRAPEZOIDAL RULE: error is O((Δx)²).
      For f ∈ C², the error of the trapezoidal rule is approximately
        E_T ≈ −(b − a) f''(c) (Δx)² / 12   for some c in (a, b).
      The trapezoidal rule is the average of the left and right sums, and its
      error is the average of their errors. The leading first-order terms of
      the left and right errors cancel, leaving a second-order error.

  • SIMPSON'S RULE: error is O((Δx)⁴).
      For f ∈ C⁴, the error of Simpson's rule is approximately
        E_S ≈ −(b − a) f⁽⁴⁾(c) (Δx)⁴ / 180   for some c in (a, b).
      Simpson's rule uses quadratic approximations instead of linear ones,
      and the cancellation of the lower-order terms gives fourth-order accuracy.

The error hierarchy:

  Left/right:       O(Δx)      (first order)
  Midpoint:         O((Δx)²)   (second order)
  Trapezoidal:      O((Δx)²)   (second order)
  Simpson's:        O((Δx)⁴)   (fourth order)

This is why the midpoint and trapezoidal rules are preferred over the left and right sums, and why Simpson's rule is preferred when high accuracy is needed.

Worked example error comparison for f(x) = e^x on [0, 1], n = 10 (Δx = 0.1):

  Integral: e − 1 ≈ 1.71828.
  Left sum:  ≈ 1.63396.  Error ≈ −0.0843.
  Right sum: ≈ 1.80567.  Error ≈ +0.0874.
  Midpoint:  ≈ 1.71929.  Error ≈ +0.0010.
  Trapezoidal: ≈ 1.71981. Error ≈ +0.0015.

The midpoint and trapezoidal errors are two orders of magnitude smaller than the left/right errors, exactly as the error analysis predicts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. TRAPEZOIDAL RULE AND SIMPSON'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The trapezoidal rule and Simpson's rule are systematic refinements of the Riemann sum that use more information about the function than a single sample point per subinterval.

  TRAPEZOIDAL RULE:
    Approximate f on each subinterval by a straight line (the chord through the
    endpoints). The area under the chord is the area of a trapezoid:

      ∫ from xᵢ₋₁ to xᵢ f ≈ (f(xᵢ₋₁) + f(xᵢ))/2 · Δx.

    Summing over all subintervals:

      Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].

    The trapezoidal rule is the average of the left and right sums:
      Tₙ = (Lₙ + Rₙ)/2.

    Its error is O((Δx)²), with the leading coefficient −(b − a) f''(c) / 12.

  SIMPSON'S RULE:
    Approximate f on each pair of subintervals by a quadratic (a parabola
    through three consecutive points). The area under the parabola is

      ∫ from xᵢ₋₁ to xᵢ₊₁ f ≈ (Δx/3) [f(xᵢ₋₁) + 4f(xᵢ) + f(xᵢ₊₁)].

    Summing over all pairs (requires n even):

      Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 4f(xₙ₋₁) + f(xₙ)].

    Simpson's rule is exact for quadratics (and for cubics), and its error is
    O((Δx)⁴), with the leading coefficient −(b − a) f⁽⁴⁾(c) / 180.

The three rules fit into a hierarchy of polynomial approximations:

  • Left/right Riemann sums: piecewise constant (degree 0).
  • Trapezoidal rule:          piecewise linear (degree 1).
  • Simpson's rule:            piecewise quadratic (degree 2).

Each refinement increases the accuracy by one or more orders in Δx:

  Constant → O(Δx).     Linear → O((Δx)²).     Quadratic → O((Δx)⁴).

The fourth-order accuracy of Simpson's rule is a consequence of the symmetry of the quadratic weights (1, 4, 1) the cubic error terms cancel between adjacent pairs of subintervals, leaving only the fourth-order term.

Worked example Simpson's rule for ∫ from 0 to 1 e^(−x²) dx with n = 4 (Δx = 0.25):

  f(0) = 1, f(0.25) ≈ 0.9394, f(0.5) ≈ 0.7788, f(0.75) ≈ 0.5698, f(1) ≈ 0.3679.

  S₄ = (0.25/3) [1 + 4(0.9394) + 2(0.7788) + 4(0.5698) + 0.3679]
     = (0.25/3) [1 + 3.7576 + 1.5576 + 2.2792 + 0.3679]
     = (0.25/3) [8.9623]
     ≈ 0.7469.

  Actual value ≈ 0.7468. Simpson's rule with only n = 4 gives an answer accurate
  to four decimal places a striking demonstration of the fourth-order accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. RIEMANN SUMS AND THE FUNDAMENTAL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Riemann sums are connected to the Fundamental Theorem of Calculus in two directions:

  • The FTC converts the Riemann-sum limit into an antiderivative evaluation.
      Without the FTC, the integral is defined as lim Σ f Δx. With the FTC,
      the same integral is computed as F(b) − F(a). The FTC is what makes
      Riemann sums unnecessary for computation but the Riemann-sum definition
      is still the rigorous foundation on which the FTC rests.

  • Riemann sums are used in the proof of the FTC.
      The proof of FTC Part 1 uses the Mean Value Theorem for Integrals,
      which itself relies on the comparison and boundedness properties of
      Riemann sums. The proof of FTC Part 2 uses the additivity of Riemann
      sums (the accumulation function A(x) = ∫ from a to x f is the limit of
      Riemann sums, and A(b) − A(a) = (A(b) − A(c)) + (A(c) − A(a)) for any
      c between a and b).

The relationship is therefore:

  Riemann sums → (limit) → definite integral → (FTC) → antiderivative evaluation.

The Riemann sum is the constructive definition; the FTC is the computational shortcut. Both are essential, and the FTC is proved using the Riemann-sum properties.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. NUMERICAL INTEGRATION RIEMANN SUMS IN PRACTICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the antiderivative of f is not available in closed form, the definite integral is approximated numerically. The Riemann-sum variants and their refinements are the standard numerical integration methods:

  • Left/right Riemann sums: the simplest, first-order accurate.
  • Midpoint rule: second-order accurate, often more accurate than trapezoidal.
  • Trapezoidal rule: second-order accurate, easy to implement.
  • Simpson's rule: fourth-order accurate, the standard for smooth integrands.

The error formulas give a priori bounds:

  |E_T| ≤ (b − a) max|f''| (Δx)² / 12.
  |E_M| ≤ (b − a) max|f''| (Δx)² / 24.
  |E_S| ≤ (b − a) max|f⁽⁴⁾| (Δx)⁴ / 180.

These bounds allow the number of subintervals to be chosen so that the approximation error is below a target tolerance. For example, to approximate ∫ from 0 to 1 e^(−x²) dx to within 10⁻⁴ using Simpson's rule:

  The fourth derivative of e^(−x²) is bounded on [0, 1] by roughly 12 (at x = 0).
  |E_S| ≤ (1) · 12 · (Δx)⁴ / 180 ≤ 10⁻⁴  ⇒  (Δx)⁴ ≤ 1.5 × 10⁻³
  ⇒  Δx ≤ 0.197  ⇒  n ≥ 1/0.197 ≈ 5.08.
  So n = 6 (even, for Simpson's rule) suffices. The actual error at n = 6 is
  far below 10⁻⁴, showing that the bound is conservative.

The numerical integration methods are the practical face of Riemann sums: they are used whenever the integral cannot be computed analytically, and their error analyses are direct consequences of the Riemann-sum error terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. PROPERTIES OF RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Riemann sums inherit the algebraic and order properties of finite sums:

  • Linearity:
      Σ (αf + βg)(xᵢ*) Δx = α Σ f(xᵢ*) Δx + β Σ g(xᵢ*) Δx.
      The linearity of the Riemann sum is the discrete analogue of the
      linearity of the integral.

  • Additivity over subintervals:
      A partition can be split at any point c: the sum over [a, b] is the sum
      over [a, c] plus the sum over [c, b].
      This is the discrete analogue of the additivity of the integral.

  • Comparison:
      If f(x) ≥ g(x) for all x, then f(xᵢ*) Δx ≥ g(xᵢ*) Δx for each term, so
      the Riemann sum for f is at least the Riemann sum for g.
      This is the discrete analogue of the comparison property of the integral.

  • Boundedness:
      If m ≤ f(x) ≤ M for all x, then m(b − a) ≤ Σ f(xᵢ*) Δx ≤ M(b − a).
      This is the discrete analogue of the boundedness property.

  • Absolute value:
      |Σ f(xᵢ*) Δx| ≤ Σ |f(xᵢ*)| Δx.
      This is the triangle inequality for finite sums.

  • Even/odd symmetry:
      For an even partition of [−a, a], the pairs x and −x contribute
      f(x)Δx + f(−x)Δx = 2f(x)Δx (even) or 0 (odd). In the limit, these
      give the even/odd symmetry properties of the integral.

All of these properties pass to the integral in the limit. The Riemann sums are the finite-dimensional objects whose properties determine the properties of the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Left, right, and midpoint sums for f(x) = x² on [0, 4] with n = 4:

  Δx = 1.

  Left endpoints: 0, 1, 2, 3.
    L₄ = (0 + 1 + 4 + 9) · 1 = 14.

  Right endpoints: 1, 2, 3, 4.
    R₄ = (1 + 4 + 9 + 16) · 1 = 30.

  Midpoints: 0.5, 1.5, 2.5, 3.5.
    M₄ = (0.25 + 2.25 + 6.25 + 12.25) · 1 = 21.

  Exact integral: ∫ from 0 to 4 x² dx = 64/3 ≈ 21.333.
  The midpoint sum is closest, the left sum underestimates (since x² is
  increasing), and the right sum overestimates.

Problem 2 Right sum for f(x) = x² on [0, 2] with n = 4:

  Δx = 0.5.
  Right endpoints: 0.5, 1.0, 1.5, 2.0.
  f-values: 0.25, 1, 2.25, 4.
  R₄ = (0.25 + 1 + 2.25 + 4)(0.5) = 7.5 · 0.5 = 3.75.
  Exact: 8/3 ≈ 2.667. Overestimate (x² is increasing).

Problem 3 Left sum for f(x) = x on [0, 2] with n = 4:

  Δx = 0.5.
  Left endpoints: 0, 0.5, 1.0, 1.5.
  L₄ = (0 + 0.5 + 1.0 + 1.5)(0.5) = 3 · 0.5 = 1.5.
  Exact: 2. Underestimate (x is increasing).

Problem 4 Right sum for f(x) = x² on [0, 1] with n subintervals, limit as n → ∞:

  Δx = 1/n, xᵢ = i/n.
  Rₙ = Σ (i/n)² (1/n) = (1/n³) Σ i² = (1/n³) n(n+1)(2n+1)/6
     = (n+1)(2n+1)/(6n²).
  As n → ∞: Rₙ → 2/6 = 1/3.
  So ∫ from 0 to 1 x² dx = 1/3. (Confirmed by FTC: [x³/3] from 0 to 1 = 1/3.)

Problem 5 Midpoint sum for f(x) = 1/x on [1, 2] with n = 4:

  Δx = 0.25.
  Midpoints: 1.125, 1.375, 1.625, 1.875.
  M₄ = (1/1.125 + 1/1.375 + 1/1.625 + 1/1.875)(0.25)
     ≈ (0.8889 + 0.7273 + 0.6154 + 0.5333)(0.25)
     = 2.7649 · 0.25 = 0.6912.
  Exact: ln 2 ≈ 0.6931. Midpoint is accurate to about 0.3%.

Problem 6 Trapezoidal rule for f(x) = sin x on [0, π] with n = 4:

  Δx = π/4.
  f(0) = 0, f(π/4) ≈ 0.7071, f(π/2) = 1, f(3π/4) ≈ 0.7071, f(π) = 0.
  T₄ = (π/8)[0 + 2(0.7071) + 2(1) + 2(0.7071) + 0]
     = (π/8)(4.8284) ≈ 1.896.
  Exact: ∫ from 0 to π sin x dx = 2. Error ≈ 0.104 (about 5%).

Problem 7 Simpson's rule for f(x) = e^x on [0, 1] with n = 4:

  Δx = 0.25.
  f(0) = 1, f(0.25) ≈ 1.2840, f(0.5) ≈ 1.6487, f(0.75) ≈ 2.1170, f(1) ≈ 2.7183.
  S₄ = (0.25/3)[1 + 4(1.2840) + 2(1.6487) + 4(2.1170) + 2.7183]
     = (0.25/3)[1 + 5.1360 + 3.2974 + 8.4680 + 2.7183]
     = (0.25/3)(20.6197) ≈ 1.7183.
  Exact: e − 1 ≈ 1.7183. Simpson's rule with n = 4 gives almost exactly the
  correct value the fourth-order accuracy at work.

These examples demonstrate every standard Riemann-sum computation: the three basic variants, the limit computation in terms of n, the trapezoidal rule, and Simpson's rule. They also show the accuracy hierarchy in practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using the wrong width Δx.
    For an equal partition, Δx = (b − a)/n, not (b − a) or b/n.

  Mistake 2: Using the wrong sample points.
    Left: xᵢ₋₁ = a + (i − 1)Δx.  Right: xᵢ = a + i Δx.
    Midpoint: xᵢ* = a + (i − 1/2)Δx.
    Mixing these up gives the wrong sum.

  Mistake 3: Forgetting to multiply by Δx.
    The Riemann sum is Σ f(xᵢ*) Δx, not Σ f(xᵢ*). The factor Δx is the width
    of each rectangle and is essential.

  Mistake 4: Using f(a) and f(b) as the only sample points.
    The Riemann sum uses one sample point per subinterval, not just the
    endpoints. (The trapezoidal rule uses both endpoints, but it is a
    different rule.)

  Mistake 5: Assuming the left sum underestimates for all functions.
    The left sum underestimates only for increasing f. For decreasing f, it
    overestimates. For non-monotone f, the inequality can go either way.

  Mistake 6: Confusing the Riemann sum with the integral.
    The Riemann sum is an approximation; the integral is the limit. For finite
    n, they are not equal (unless f is constant or the sum is exact for the
    particular f and n).

  Mistake 7: Using the wrong index range in sigma notation.
    Left sum: i = 1 to n with sample point xᵢ₋₁. Right sum: i = 1 to n with
    sample point xᵢ. The indices differ by the sample-point choice; getting
    them wrong shifts the sum.

  Mistake 8: Forgetting the factor of 1/2 in the trapezoidal rule.
    Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)]. The 1/2 and the 2s
    come from averaging adjacent rectangles.

  Mistake 9: Using an odd n in Simpson's rule.
    Simpson's rule requires n even (the subintervals are paired). Using odd n
    is undefined.

  Mistake 10: Forgetting the 1/3 in Simpson's rule.
    Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + f(xₙ)].
    The 1/3 and the 4s and 2s come from the quadratic approximation.

  Mistake 11: Using the midpoint rule for an integral that needs exactness for
  linear f.
    The midpoint rule is exact for linear f, and the trapezoidal rule is also
    exact for linear f. But for other functions, the two rules give different
    approximations; do not assume they are always equal.

  Mistake 12: Mixing left and right sums in the trapezoidal rule.
    Tₙ = (Lₙ + Rₙ)/2 is the correct formula, but it requires using the same
    partition and the same f for both Lₙ and Rₙ.

  Mistake 13: Using the Riemann-sum limit for a discontinuous function without
  checking integrability.
    The limit of Riemann sums exists (and equals the integral) only for
    Riemann integrable f. For functions with infinitely many discontinuities
    (like the Dirichlet function), the Riemann sums do not converge. The
    continuity hypothesis matters.

  Mistake 14: Forgetting the error order in numerical applications.
    Left/right sums are first-order; midpoint and trapezoidal are second-order;
    Simpson's is fourth-order. Choosing the wrong method for the required
    accuracy wastes computation or produces inaccurate results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Partition [a, b] into n subintervals.
    Δxᵢ = xᵢ − xᵢ₋₁.
    Sample point xᵢ* in [xᵢ₋₁, xᵢ].
    Riemann sum:  S = Σ from i=1 to n f(xᵢ*) Δxᵢ.

  EQUAL PARTITION
    Δx = (b − a)/n.
    xᵢ = a + i Δx.

  THREE STANDARD SUMS
    Left:     Lₙ = Σ from i=1 to n f(a + (i − 1)Δx) Δx.
    Right:    Rₙ = Σ from i=1 to n f(a + i Δx) Δx.
    Midpoint: Mₙ = Σ from i=1 to n f(a + (i − 1/2)Δx) Δx.

  DEFINITE INTEGRAL AS A LIMIT
    ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx.

  SUM FORMULAS (for explicit computations)
    Σ i = n(n + 1)/2.
    Σ i² = n(n + 1)(2n + 1)/6.
    Σ i³ = [n(n + 1)/2]².

  OVER/UNDER ESTIMATES
    Increasing f:  Lₙ ≤ ∫ ≤ Rₙ.
    Decreasing f:  Rₙ ≤ ∫ ≤ Lₙ.
    Convex f:      Mₙ ≤ ∫.
    Concave f:     Mₙ ≥ ∫.

  REFINED RULES
    Trapezoidal:  Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)].
    Simpson's:    Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + f(xₙ)],
                  with n even.

  ERROR ORDERS
    Left/right:   O(Δx).
    Midpoint:     O((Δx)²).
    Trapezoidal:  O((Δx)²).
    Simpson's:    O((Δx)⁴).

  ERROR BOUNDS
    |E_T| ≤ (b − a) max|f''| (Δx)² / 12.
    |E_M| ≤ (b − a) max|f''| (Δx)² / 24.
    |E_S| ≤ (b − a) max|f⁽⁴⁾| (Δx)⁴ / 180.

  WORKED EXAMPLES
    f(x) = x² on [0, 4], n = 4: L₄ = 14, R₄ = 30, M₄ = 21, exact = 64/3.
    f(x) = x² on [0, 2], n = 4: R₄ = 3.75, exact = 8/3.
    f(x) = x² on [0, 1], n → ∞: Rₙ → 1/3.
    f(x) = 1/x on [1, 2], n = 4: M₄ ≈ 0.6912, exact = ln 2 ≈ 0.6931.
    f(x) = sin x on [0, π], n = 4: T₄ ≈ 1.896, exact = 2.
    f(x) = e^x on [0, 1], n = 4: S₄ ≈ 1.7183, exact = e − 1 ≈ 1.7183.

  PROPERTIES INHERITED FROM FINITE SUMS
    Linearity, additivity, comparison, boundedness, absolute value, symmetry.

  CONNECTION TO THE FTC
    FTC converts the Riemann-sum limit into an antiderivative evaluation:
    ∫ from a to b f = F(b) − F(a). Riemann sums are the definition; the FTC
    is the computation.

  COMMON MISTAKES
    Wrong Δx; wrong sample points; forgetting the Δx factor; assuming the
    left sum always underestimates; confusing the sum with the integral;
    wrong index range; forgetting the 1/2 in trapezoidal or the 1/3 in
    Simpson's; using odd n in Simpson's; ignoring the error order; applying
    to non-integrable f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A Riemann sum approximates the definite integral by summing rectangle areas.
  The definite integral is the limit of Riemann sums as the partition becomes
  infinitely fine. This is the constructive definition of the integral, and it
  is the foundation on which the Fundamental Theorem of Calculus rests.

The five operational truths:

  1. The Riemann sum is the finite approximation; the integral is the limit.
       Sₙ = Σ f(xᵢ*) Δx approximates; ∫ from a to b f = lim(n→∞) Sₙ is exact.
       For finite n, the sum and the integral differ by the approximation
       error; in the limit, they agree.

  2. The width and the sample points are the two choices.
       Δx = (b − a)/n is the width of each subinterval.
       The sample point xᵢ* can be left, right, midpoint, or any other point
       in the subinterval. For continuous f, all choices converge to the
       same integral; the differences are in the error behaviour.

  3. The left and right sums bound the integral for monotone f.
       Increasing f: Lₙ ≤ ∫ ≤ Rₙ. Decreasing f: Rₙ ≤ ∫ ≤ Lₙ.
       This gives a two-sided estimate: the true integral lies between the
       two sums, and the gap shrinks to zero as n → ∞.

  4. The midpoint, trapezoidal, and Simpson's rules are refinements.
       Midpoint: second-order accurate, using the centre of each subinterval.
       Trapezoidal: second-order accurate, using the average of left and right.
       Simpson's: fourth-order accurate, using a quadratic approximation.
       The refinements achieve higher accuracy at the same n by using more
       information about f on each subinterval.

  5. The Riemann sum definition is the bridge from finite sums to the integral.
       It is the object that connects the discrete (sums) to the continuous
       (integrals). The properties of the integral (linearity, additivity,
       comparison, boundedness, symmetry) are inherited from the corresponding
       properties of finite sums. The Fundamental Theorem of Calculus is proved
       by using the Riemann-sum properties (particularly the Mean Value Theorem
       for Integrals, which relies on the comparison and boundedness of sums).

Riemann sums are the constructive foundation of integral calculus. They make the
integral computable in principle (as a limit of sums), and they connect the
properties of the integral to the properties of finite sums. The FTC makes the
integral computable in practice (as an antiderivative evaluation), but the
Riemann-sum definition is what makes the integral well-defined in the first place.
Master the Riemann sums, their variants, their error behaviour, and their
relationship to the FTC, and the entire structure of integral calculus becomes
visible: finite approximations → limit → integral → antiderivative → computation.
  `,
  examples: [
    "Riemann sum definition: Σ from i=1 to n f(xᵢ*) Δx",
    "Equal partition width: Δx = (b − a)/n",
    "Left sum: Lₙ = Σ from i=1 to n f(a + (i − 1)Δx) Δx",
    "Right sum: Rₙ = Σ from i=1 to n f(a + i Δx) Δx",
    "Midpoint sum: Mₙ = Σ from i=1 to n f(a + (i − 1/2)Δx) Δx",
    "Integral as limit: ∫ from a to b f(x) dx = lim(n→∞) Σ f(xᵢ*) Δx",
    "f(x) = x² on [0, 4], n = 4: L₄ = 14, R₄ = 30, M₄ = 21, exact = 64/3 ≈ 21.333",
    "f(x) = x² on [0, 2], n = 4: R₄ = 15/4 = 3.75, exact = 8/3 ≈ 2.667 (overestimate)",
    "f(x) = x on [0, 2], n = 4: L₄ = 1.5, exact = 2 (underestimate)",
    "f(x) = x² on [0, 1], n → ∞: Rₙ = (n+1)(2n+1)/(6n²) → 1/3",
    "Sum formulas: Σ i = n(n+1)/2, Σ i² = n(n+1)(2n+1)/6, Σ i³ = [n(n+1)/2]²",
    "Increasing f: Lₙ ≤ ∫ ≤ Rₙ (left underestimates, right overestimates)",
    "Decreasing f: Rₙ ≤ ∫ ≤ Lₙ (right underestimates, left overestimates)",
    "Convex f: Mₙ ≤ ∫ (midpoint underestimates); concave f: Mₙ ≥ ∫ (overestimates)",
    "Trapezoidal rule: Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)] = (Lₙ + Rₙ)/2",
    "Simpson's rule: Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + f(xₙ)] (n even)",
    "Error orders: left/right O(Δx); midpoint O((Δx)²); trapezoidal O((Δx)²); Simpson's O((Δx)⁴)",
    "Error bounds: |E_T| ≤ (b−a)max|f''|(Δx)²/12; |E_M| ≤ (b−a)max|f''|(Δx)²/24; |E_S| ≤ (b−a)max|f⁽⁴⁾|(Δx)⁴/180",
    "f(x) = 1/x on [1, 2], n = 4: M₄ ≈ 0.6912, exact = ln 2 ≈ 0.6931",
    "f(x) = sin x on [0, π], n = 4: T₄ ≈ 1.896, exact = 2 (error ≈ 5%)",
    "f(x) = e^x on [0, 1], n = 4: S₄ ≈ 1.7183, exact = e − 1 ≈ 1.7183 (Simpson's is essentially exact)",
    "f(x) = e^(−x²) on [0, 1], n = 4: S₄ ≈ 0.7469, exact ≈ 0.7468 (fourth-order accuracy)",
    "Properties inherited from finite sums: linearity, additivity, comparison, boundedness, absolute value, symmetry",
    "Connection to FTC: Riemann sum limit → integral → F(b) − F(a) by FTC",
    "Numerical integration: choose n from error bounds to achieve target tolerance",
    "Common error: forgetting to multiply by Δx in the Riemann sum",
    "Common error: using left endpoints in a right sum, or vice versa",
    "Common error: assuming the left sum always underestimates (only true for increasing f)",
    "Common error: using odd n in Simpson's rule (requires n even)",
    "Common error: forgetting the 1/2 in trapezoidal or the 1/3 in Simpson's rule",
    "Common error: applying Riemann sums to non-integrable functions",
  ],
};

export default topic;