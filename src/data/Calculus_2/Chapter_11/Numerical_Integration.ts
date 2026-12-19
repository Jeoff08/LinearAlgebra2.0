// filename: numerical-integration-calculus.ts

const topic = {
  id: "numerical-integration-calculus",
  title: "Numerical Integration A Calculus Perspective",
  summary:
    "Numerical integration approximates a definite integral when no elementary antiderivative exists or when only data are available. In calculus it is the practical face of the Riemann-sum definition: the left, right, midpoint, trapezoidal, and Simpson's rules are weighted sums of function values, each with a known error order (O(1/n), O(1/n²), O(1/n²), O(1/n⁴)). This treatment develops the Riemann-sum origin, the five standard rules, the exact-versus-approximate distinction, the error bounds and their use to choose n for a target tolerance, the over/under-estimate criteria, the connections to Taylor approximation and the trapezoidal/Simpson error formulas, adaptive and Romberg methods, and the standard pitfalls.",
  details: `
Numerical integration is the branch of calculus that approximates a definite integral

  ∫ from a to b f(x) dx

when no elementary antiderivative exists (e.g., e^(−x²), sin(x)/x, √(1 + x³)), when the integrand is given only as data, or when a decimal answer is required. Every numerical method is a weighted sum of function values:

  I ≈ Σ from i=1 to n wᵢ f(xᵢ),

where the nodes xᵢ and the weights wᵢ define the method. The five standard rules are the left, right, and midpoint Riemann sums, the trapezoidal rule, and Simpson's rule. The error of each rule is analysed by comparison with the Taylor expansion of the integrand, giving error orders O(1/n), O(1/n²), O(1/n²), and O(1/n⁴) respectively.

  • Left/right Riemann sums:  O(1/n) error, piecewise-constant approximation.
  • Midpoint rule:            O(1/n²) error, piecewise-constant at midpoints.
  • Trapezoidal rule:         O(1/n²) error, piecewise-linear approximation.
  • Simpson's rule:           O(1/n⁴) error, piecewise-quadratic approximation.
  • Adaptive methods:         refine n locally where the error is large.
  • Romberg extrapolation:    combine trapezoidal rules with different n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE RIEMANN-SUM ORIGIN OF ALL NUMERICAL METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is defined as the limit of Riemann sums:

  ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx,

where Δx = (b − a)/n and xᵢ* is a sample point in the i-th subinterval. Every numerical integration rule is a *finite-n* version of this definition, with a specific choice of sample points:

  LEFT RIEMANN SUM:
    xᵢ* = xᵢ₋₁ = a + (i − 1)Δx.
    Lₙ = Δx · Σ from i=1 to n f(xᵢ₋₁) = Δx · Σ from i=0 to n−1 f(xᵢ).

  RIGHT RIEMANN SUM:
    xᵢ* = xᵢ = a + iΔx.
    Rₙ = Δx · Σ from i=1 to n f(xᵢ).

  MIDPOINT RULE:
    xᵢ* = (xᵢ₋₁ + xᵢ)/2 = a + (i − ½)Δx.
    Mₙ = Δx · Σ from i=1 to n f((xᵢ₋₁ + xᵢ)/2).

  TRAPEZOIDAL RULE:
    Average of the left and right sums on each subinterval:
    Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].
    Equivalently: Tₙ = (Lₙ + Rₙ)/2.

  SIMPSON'S RULE (n even):
    Weighted combination of function values with weights 1, 4, 2, 4, …, 4, 1:
    Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)].

Every rule is a finite approximation to the limit definition. As n increases, every rule converges to the integral provided f is Riemann integrable. The rates at which they converge differ, and the rates are what distinguish the methods in practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FIVE STANDARD RULES FORMULAS AND GEOMETRIC MEANINGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LEFT RIEMANN SUM (piecewise-constant approximation, left endpoint):

  Lₙ = Δx · Σ from i=0 to n−1 f(xᵢ).
  Geometric meaning: rectangles of height f(xᵢ₋₁) on each subinterval.

RIGHT RIEMANN SUM (piecewise-constant approximation, right endpoint):

  Rₙ = Δx · Σ from i=1 to n f(xᵢ).
  Geometric meaning: rectangles of height f(xᵢ) on each subinterval.

MIDPOINT RULE (piecewise-constant approximation, midpoint):

  Mₙ = Δx · Σ from i=1 to n f((xᵢ₋₁ + xᵢ)/2).
  Geometric meaning: rectangles of height f(midpoint) on each subinterval.
  The midpoint rule is often more accurate than the left/right sums because the
  midpoint's height is an unbiased estimate of the average height on the
  subinterval.

TRAPEZOIDAL RULE (piecewise-linear approximation):

  Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].
  Geometric meaning: trapezoids connecting (xᵢ₋₁, f(xᵢ₋₁)) to (xᵢ, f(xᵢ)) on
  each subinterval.
  Equivalent to the average of the left and right sums: Tₙ = (Lₙ + Rₙ)/2.

SIMPSON'S RULE (piecewise-quadratic approximation, n even):

  Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)].
  Geometric meaning: parabolas through (x₀, f(x₀)), (x₁, f(x₁)), (x₂, f(x₂)),
  then through (x₂, f(x₂)), (x₃, f(x₃)), (x₄, f(x₄)), and so on.
  The weights (1, 4, 2, 4, 2, …, 4, 1) come from integrating the Lagrange
  interpolating quadratic over each pair of subintervals.
  Simpson's rule requires n even the subintervals are paired.

The hierarchy of piecewise approximations:

  Left/right Riemann sums:  piecewise constant (degree 0).
  Midpoint rule:            piecewise constant at midpoints (degree 0).
  Trapezoidal rule:         piecewise linear (degree 1).
  Simpson's rule:           piecewise quadratic (degree 2).

Each increase in polynomial degree improves the approximation order (see §5).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED EXAMPLE ∫ from 0 to 2 x² dx WITH n = 4
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The interval [0, 2], n = 4 subintervals, Δx = 2/4 = 0.5. Nodes:
  x₀ = 0, x₁ = 0.5, x₂ = 1, x₃ = 1.5, x₄ = 2.
Function values:
  f(0) = 0, f(0.5) = 0.25, f(1) = 1, f(1.5) = 2.25, f(2) = 4.
Exact integral:
  ∫ from 0 to 2 x² dx = [x³/3] from 0 to 2 = 8/3 ≈ 2.6667.

Left Riemann sum:
  L₄ = 0.5(0 + 0.25 + 1 + 2.25) = 0.5(3.5) = 1.75.
  Error: 1.75 − 2.6667 = −0.9167 (underestimate).

Right Riemann sum:
  R₄ = 0.5(0.25 + 1 + 2.25 + 4) = 0.5(7.5) = 3.75.
  Error: 3.75 − 2.6667 = +1.0833 (overestimate).

Midpoint rule:
  Midpoints: 0.25, 0.75, 1.25, 1.75.
  f(0.25) = 0.0625, f(0.75) = 0.5625, f(1.25) = 1.5625, f(1.75) = 3.0625.
  M₄ = 0.5(0.0625 + 0.5625 + 1.5625 + 3.0625) = 0.5(5.25) = 2.625.
  Error: 2.625 − 2.6667 = −0.0417 (small underestimate).

Trapezoidal rule:
  T₄ = (0.5/2)[0 + 2(0.25) + 2(1) + 2(2.25) + 4]
     = 0.25[0 + 0.5 + 2 + 4.5 + 4]
     = 0.25(11) = 2.75.
  Error: 2.75 − 2.6667 = +0.0833 (overestimate).
  Check: T₄ = (L₄ + R₄)/2 = (1.75 + 3.75)/2 = 2.75. ✔

Simpson's rule (n = 4, even):
  S₄ = (0.5/3)[0 + 4(0.25) + 2(1) + 4(2.25) + 4]
     = (1/6)[0 + 1 + 2 + 9 + 4]
     = 16/6 = 8/3.
  Error: 8/3 − 8/3 = 0. Exact!
  Simpson's rule is exact for x² because x² is a quadratic and Simpson's rule
  integrates quadratics exactly.

Comparison of the five methods for this example:

  Method           Approximation     Error
  ──────────────   ───────────────   ──────────────
  Left Riemann     1.75              −0.9167
  Right Riemann    3.75              +1.0833
  Midpoint         2.625             −0.0417
  Trapezoidal      2.75              +0.0833
  Simpson          2.6667 (exact)    0.0000
  Exact            2.6667           

The error ordering (|midpoint| < |trapezoidal| < |left/right|) and the exactness of Simpson's rule are exactly what the theory predicts: the midpoint and trapezoidal rules are O(1/n²), the left/right sums are O(1/n), and Simpson's rule is exact for quadratics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE ERROR ORDER HOW FAST EACH RULE CONVERGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The error of each rule, for sufficiently smooth f, has a known asymptotic order in 1/n:

  LEFT RIEMANN SUM:     E_L = O(1/n).   (First-order.)
  RIGHT RIEMANN SUM:    E_R = O(1/n).   (First-order.)
  MIDPOINT RULE:        E_M = O(1/n²).  (Second-order.)
  TRAPEZOIDAL RULE:     E_T = O(1/n²).  (Second-order.)
  SIMPSON'S RULE:       E_S = O(1/n⁴).  (Fourth-order.)

Interpretation:

  • Left/right sums:  refining n by a factor of 10 reduces the error by a
    factor of 10.
  • Midpoint/trapezoidal: refining n by a factor of 10 reduces the error by
    a factor of 100.
  • Simpson's: refining n by a factor of 2 reduces the error by a factor of 16.

The errors of the midpoint and trapezoidal rules are related. For a smooth f:

  E_T ≈ −2 E_M

(i.e., the trapezoidal error is approximately twice the midpoint error with the opposite sign). This is why the trapezoidal error bound has denominator 12 and the midpoint error bound has denominator 24 the midpoint rule has half the error of the trapezoidal rule at the same n.

Simpson's rule is the Richardson extrapolation of the trapezoidal rule:

  Sₙ = (4 Tₙ − T_{n/2}) / 3,

which is why its error is O(1/n⁴): the O(1/n²) terms cancel between the two trapezoidal rules, leaving the O(1/n⁴) term as the leading error. This is the origin of Romberg integration (see §11).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ERROR BOUNDS THE RIGOROUS GUARANTEES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f with bounded derivatives on [a, b], the error bounds are:

  LEFT/RIGHT RIEMANN SUM:
    |E_L| ≤ K₁ (b − a)² / (2n),   |E_R| ≤ K₁ (b − a)² / (2n),
    where K₁ = max|f'(x)| on [a, b].

  MIDPOINT RULE:
    |E_M| ≤ K₂ (b − a)³ / (24 n²),
    where K₂ = max|f''(x)| on [a, b].

  TRAPEZOIDAL RULE:
    |E_T| ≤ K₂ (b − a)³ / (12 n²),
    where K₂ = max|f''(x)| on [a, b].

  SIMPSON'S RULE:
    |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴),
    where K₄ = max|f⁽⁴⁾(x)| on [a, b], and n is even.

The bounds allow *a priori* determination of n for a target tolerance ε. For example, for the trapezoidal rule, solving

  K₂ (b − a)³ / (12 n²) ≤ ε

gives

  n ≥ √( K₂ (b − a)³ / (12 ε) ).

For the midpoint rule, the same computation gives

  n ≥ √( K₂ (b − a)³ / (24 ε) ),

which is a factor of √2 smaller than for the trapezoidal rule the midpoint rule needs fewer subintervals for the same tolerance.

For Simpson's rule, the bound gives

  n ≥ ( K₄ (b − a)⁵ / (180 ε) )^(1/4),

which grows only as ε^(−1/4) dramatically fewer subintervals for high precision.

Worked example how many subintervals for the trapezoidal rule with ε = 10^(−4) on ∫ from 0 to 1 e^(−x²) dx?

  f(x) = e^(−x²),  f'(x) = −2x e^(−x²),  f''(x) = (4x² − 2) e^(−x²).
  On [0, 1], |f''(x)| ≤ 2 (attained at x = 0).
  (b − a)³ = 1, K₂ = 2, ε = 10^(−4).
  n ≥ √( 2 · 1 / (12 · 10^(−4)) ) = √( 2 / (0.0012) ) = √1666.67 ≈ 40.8.
  So n = 41 subintervals suffice for the trapezoidal rule to guarantee error ≤ 10^(−4).

  For the midpoint rule:
  n ≥ √( 2 / (24 · 10^(−4)) ) = √833.33 ≈ 28.9.
  n = 29 suffices.

  For Simpson's rule:
  f⁽⁴⁾(x) = (16x⁴ − 48x² + 12) e^(−x²); |f⁽⁴⁾| ≤ 12 on [0, 1].
  n ≥ ( 12 · 1 / (180 · 10^(−4)) )^(1/4) = ( 12 / 0.018 )^(1/4) = ( 666.67 )^(1/4) ≈ 5.08.
  n = 6 (even) suffices for Simpson's rule to guarantee error ≤ 10^(−4).

The error-bound calculation shows the dramatic efficiency of Simpson's rule: 6 subintervals vs 41 for the trapezoidal rule, for the same tolerance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. OVERESTIMATION AND UNDERESTIMATION THE SIGN OF THE ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of the error (whether the rule over- or under-estimates the integral) depends on the shape of the function:

  LEFT RIEMANN SUM:
    Increasing f:  underestimates.
    Decreasing f:  overestimates.
    (Because the left endpoint is the minimum for increasing f.)

  RIGHT RIEMANN SUM:
    Increasing f:  overestimates.
    Decreasing f:  underestimates.
    (Because the right endpoint is the maximum for increasing f.)

  TRAPEZOIDAL RULE:
    Concave up (f'' > 0):   overestimates.
    Concave down (f'' < 0): underestimates.
    (Because the chords lie above the curve for concave up, below for concave down.)

  MIDPOINT RULE:
    Concave up (f'' > 0):   underestimates.
    Concave down (f'' < 0): overestimates.
    (Because the midpoint is below the average height for concave up, above for concave down.)

  SIMPSON'S RULE:
    No general one-sided sign, but for f⁽⁴⁾ > 0, Simpson's rule overestimates;
    for f⁽⁴⁾ < 0, underestimates. The error formula involves f⁽⁴⁾:
      E_S = −(b − a) f⁽⁴⁾(c) (Δx)⁴ / 180   for some c in (a, b).

These sign criteria are useful for checking whether a numerical answer makes sense. For example, if f is concave up and the trapezoidal rule returns a value below a known lower bound (or below the left Riemann sum), there is likely an arithmetic error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHY THE ERROR FORMULAS WORK THE TAYLOR CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The error formulas are derived from Taylor's theorem applied to f on each subinterval.

TRAPEZOIDAL RULE ERROR (on one subinterval [xᵢ, xᵢ₊₁] of width Δx):

  Expand f around the midpoint m = (xᵢ + xᵢ₊₁)/2:
    f(x) = f(m) + f'(m)(x − m) + (1/2) f''(m)(x − m)² + (1/6) f'''(m)(x − m)³ + …

  Integrate over the subinterval:
    ∫ f = Δx · f(m) + (1/2) f''(m) · (Δx)³/12 + … = Δx · f(m) + f''(m) (Δx)³/24 + …

  Compare with the trapezoidal rule on the subinterval:
    T_sub = (Δx/2)(f(xᵢ) + f(xᵢ₊₁)) = Δx · f(m) + (1/2) f''(m) (Δx)²/4 + …
          = Δx · f(m) + f''(m) (Δx)³/8 + …

  The error on the subinterval is
    T_sub − ∫ = −(1/12) f''(m) (Δx)³.

  Summing over n subintervals and using the intermediate value theorem:
    Tₙ − ∫ = −(b − a) f''(c) (Δx)² / 12   for some c in (a, b).

  This is the source of the error bound |E_T| ≤ K₂ (b − a)³ / (12n²), where
  K₂ = max|f''|.

MIDPOINT RULE ERROR (on one subinterval):

  ∫ f = Δx · f(m) + f''(m) (Δx)³/24 + …
  M_sub = Δx · f(m).
  M_sub − ∫ = −f''(m) (Δx)³/24.

  Summing: Mₙ − ∫ = −(b − a) f''(c) (Δx)² / 24.

  This is the source of the error bound |E_M| ≤ K₂ (b − a)³ / (24n²).

SIMPSON'S RULE ERROR (on two subintervals of total width 2Δx):

  Simpson's rule is exact for polynomials of degree ≤ 3 on each pair of
  subintervals. The leading error term is of order (Δx)⁵ and involves f⁽⁴⁾:

  S_sub − ∫ = −(1/90) f⁽⁴⁾(c) (Δx)⁵.

  Summing over n/2 pairs: Sₙ − ∫ = −(b − a) f⁽⁴⁾(c) (Δx)⁴ / 180.

  This is the source of the error bound |E_S| ≤ K₄ (b − a)⁵ / (180n⁴).

The Taylor-based derivation shows:

  • The error order is determined by the first non-vanishing term in the
    Taylor expansion of the integrand on each subinterval.
  • Simpson's rule is exact for cubics (and hence quadratics) because the
    (Δx)⁵ term is the first non-vanishing term the lower-order terms cancel.
  • The midpoint rule has half the error of the trapezoidal rule because
    its error coefficient (1/24) is half the trapezoidal coefficient (1/12),
    with opposite sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE ERROR ESTIMATION FOR e^(−x²)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Approximate ∫ from 0 to 1 e^(−x²) dx with the trapezoidal rule (n = 4) and bound the error.

  Δx = 0.25.
  Nodes: 0, 0.25, 0.5, 0.75, 1.
  f(0) = 1,  f(0.25) ≈ 0.9394,  f(0.5) ≈ 0.7788,  f(0.75) ≈ 0.5698,  f(1) ≈ 0.3679.
  T₄ = (0.25/2)[1 + 2(0.9394) + 2(0.7788) + 2(0.5698) + 0.3679]
     = 0.125[1 + 1.8788 + 1.5576 + 1.1396 + 0.3679]
     = 0.125[5.9439]
     ≈ 0.7430.
  Error bound: |E_T| ≤ K₂ (b − a)³ / (12 n²) = 2 · 1 / (12 · 16) = 2/192 ≈ 0.0104.
  Actual value: ≈ 0.7468. Actual error: 0.7430 − 0.7468 = −0.0038, well
  within the bound.

With Simpson's rule (n = 4):
  S₄ = (0.25/3)[1 + 4(0.9394) + 2(0.7788) + 4(0.5698) + 0.3679]
     = (0.25/3)[1 + 3.7576 + 1.5576 + 2.2792 + 0.3679]
     = (0.25/3)[8.9623]
     ≈ 0.7469.
  Actual error: 0.7469 − 0.7468 ≈ 0.0001, far below the bound
  |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴) = 12 / (180 · 256) ≈ 0.00026.

This example shows both the practical computation and the verification of the error bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INCREASING n THE CONVERGENCE BEHAVIOUR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

As n increases (Δx → 0), every rule converges to the exact integral. The rate of convergence is the error order:

  • Left/right:    refining n by a factor of 10 reduces |E| by a factor of 10.
  • Midpoint:      refining n by a factor of 10 reduces |E| by a factor of 100.
  • Trapezoidal:   refining n by a factor of 10 reduces |E| by a factor of 100.
  • Simpson's:     refining n by a factor of 2 reduces |E| by a factor of 16.

Empirical convergence test: compute the approximation with n and with 2n, and compare. The ratio of the errors should match the theoretical order:

  • Left/right:    (error at n) / (error at 2n) ≈ 2.
  • Midpoint/trap: (error at n) / (error at 2n) ≈ 4.
  • Simpson's:     (error at n) / (error at 2n) ≈ 16.

If the observed ratio differs significantly from the theoretical one, the integrand may not be sufficiently smooth (the error bound requires bounded derivatives), or there may be an implementation error.

The convergence of the midpoint and trapezoidal rules can be accelerated by Richardson extrapolation (§11). Simpson's rule is itself the Richardson extrapolation of the trapezoidal rule, and Romberg integration iterates this idea to achieve even higher-order convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHEN NUMERICAL INTEGRATION IS REQUIRED THE DECISION CRITERIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Numerical integration is the standard method when:

  • NO ELEMENTARY ANTIDERIVATIVE EXISTS:
      ∫ e^(−x²) dx,  ∫ sin(x)/x dx,  ∫ √(1 + x³) dx,  ∫ 1/ln x dx.
      These have antiderivatives but not elementary ones (Liouville's theorem
      establishes this for the first two).

  • THE INTEGRAND IS GIVEN AS DATA:
      A table of (x, f(x)) values experimental data, discrete measurements
      has no formula and no antiderivative. Numerical integration approximates
      the area from the discrete data.

  • THE INTEGRAND IS TOO COMPLICATED FOR CLOSED-FORM INTEGRATION:
      Even when an elementary antiderivative exists, finding it may require
      pages of algebra (e.g., high-degree rational functions with complex
      partial fractions). Numerical integration is often faster.

  • A DECIMAL ANSWER IS REQUIRED:
      In engineering, physics, statistics, and computing, numerical results
      are the standard output. The exact symbolic form is not needed.

  • AN IMPROPER INTEGRAL IS TO BE APPROXIMATED NUMERICALLY:
      Some improper integrals (e.g., oscillatory integrals) have no closed
      form but can be approximated numerically.

  • THE INTEGRAL IS EMBEDDED IN AN OPTIMIZATION OR ROOT-FINDING ALGORITHM:
      The integral is a sub-computation in a larger numerical algorithm;
      closed-form evaluation is impractical.

The decision criteria are:

  IF an elementary antiderivative is available and the problem asks for an exact
     expression → use the Fundamental Theorem of Calculus.
  IF the antiderivative is not available, or only a decimal is required, or the
     integrand is data → use numerical integration.
  IF high precision is required → use Simpson's rule or an adaptive method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ADAPTIVE METHODS AND ROMBERG INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ADAPTIVE QUADRATURE:

  Instead of choosing a uniform partition, an adaptive method refines the
  partition locally where the integrand is difficult (large higher derivatives,
  rapid variation, sharp features). The algorithm typically compares the
  approximation with n subintervals to the approximation with 2n subintervals
  on each subinterval; if the local error exceeds a threshold, the subinterval
  is bisected and the process recurses.

  The output is an approximation with error below a target tolerance, using
  more subintervals in the difficult regions and fewer in the easy ones.
  Adaptive methods are the standard tool in numerical software (e.g., SciPy's
  quad, MATLAB's integral).

ROMBERG INTEGRATION:

  The trapezoidal rule with n subintervals has error O(h²) where h = (b − a)/n.
  Richardson extrapolation combines trapezoidal rules with different n:

    R_{1,1} = T_{n}.
    R_{2,1} = T_{2n}.
    R_{2,2} = (4 R_{2,1} − R_{1,1}) / 3 = S_{2n}.  (Simpson's rule at 2n!)
    R_{3,1} = T_{4n}.
    R_{3,2} = (4 R_{3,1} − R_{2,1}) / 3.
    R_{3,3} = (16 R_{3,2} − R_{2,2}) / 15.
    …
    R_{k,k} is the best approximation at level k, with error O(h^{2k}).

  The first extrapolation gives Simpson's rule; the second gives Boole's rule;
  the third gives Weddle's rule; and so on. The Romberg table is the systematic
  construction of higher-order quadrature rules from the trapezoidal rule.

  The Richardson extrapolation is the reason Simpson's rule has error O(h⁴):
  the O(h²) error terms of T_n and T_{2n} cancel in the combination
  (4 T_{2n} − T_n)/3.

Adaptive and Romberg methods are the standard tools in scientific computing.
The basic rules (trapezoidal, midpoint, Simpson's) are their building blocks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Left/right/midpoint/trapezoidal/Simpson comparison on x²:

  ∫ from 0 to 2 x² dx = 8/3 ≈ 2.6667.
  n = 4, Δx = 0.5.
  L₄ = 1.75, R₄ = 3.75, M₄ = 2.625, T₄ = 2.75, S₄ = 2.6667 (exact).

Problem 2 Error bound for trapezoidal rule:

  Approximate ∫ from 0 to 1 e^(−x²) dx with the trapezoidal rule (n = 4).
  T₄ = 0.7430.
  Error bound: K₂ = 2, |E_T| ≤ 2 · 1 / (12 · 16) = 0.0104.
  Actual error: −0.0038.

Problem 3 Error bound for Simpson's rule:

  Approximate ∫ from 0 to 1 e^(−x²) dx with Simpson's rule (n = 4).
  S₄ = 0.7469.
  Error bound: K₄ = 12, |E_S| ≤ 12 · 1 / (180 · 256) = 0.00026.
  Actual error: +0.0001.

Problem 4 Determining n for a tolerance:

  How many subintervals does the midpoint rule need for ∫ from 0 to 1
  e^(−x²) dx with error ≤ 10^(−4)?
  n ≥ √(K₂ / (24 ε)) = √(2 / 0.0024) ≈ 28.9 ⇒ n = 29.

Problem 5 Simpson's rule efficiency:

  How many subintervals does Simpson's rule need for the same tolerance?
  n ≥ (K₄ / (180 ε))^(1/4) = (12 / 0.018)^(1/4) ≈ 5.08 ⇒ n = 6.

Problem 6 When n is not even for Simpson's rule:

  Simpson's rule requires n even because each pair of subintervals is
  approximated by one quadratic. For n = 5, use n = 6 or split the integral
  into two pieces.

Problem 7 Behaviour on a "hard" integrand:

  ∫ from 0 to 1 √x dx = 2/3.
  The integrand has a vertical tangent at x = 0, so its second derivative
  is unbounded on [0, 1] (f'' = −1/(4 x^(3/2)) → −∞ as x → 0).
  The standard error bounds do not apply directly; adaptive methods are
  needed. Simpson's rule with uniform n still converges, but the convergence
  rate is slower than O(1/n⁴) because the smoothness hypothesis is violated.

Problem 8 Numerical integration with a trigonometric integrand:

  Approximate ∫ from 0 to π sin x dx = 2 with Simpson's rule (n = 4).
  Δx = π/4.
  f(0) = 0, f(π/4) ≈ 0.7071, f(π/2) = 1, f(3π/4) ≈ 0.7071, f(π) = 0.
  S₄ = (π/12)[0 + 4(0.7071) + 2(1) + 4(0.7071) + 0]
     = (π/12)[0 + 2.8284 + 2 + 2.8284]
     = (π/12)(7.6568) ≈ 2.0046.
  Error: +0.0046. Bound: |f⁽⁴⁾| = |sin x| ≤ 1, so |E_S| ≤ 1 · π⁵/(180 · 256)
  ≈ 0.0067. Error within bound.

Problem 9 A non-elementary integrand:

  Approximate ∫ from 0 to 1 sin(x)/x dx (the "sinc" integral) with
  Simpson's rule (n = 4). The value is ≈ 0.9461.
  This integrand has no elementary antiderivative but is smooth on [0, 1],
  so Simpson's rule achieves its O(1/n⁴) convergence. With n = 4:
  Δx = 0.25.
  f(0) = 1 (limit as x → 0 of sin x/x = 1),  f(0.25) ≈ 0.9896,
  f(0.5) ≈ 0.9589,  f(0.75) ≈ 0.9089,  f(1) ≈ 0.8415.
  S₄ = (0.25/3)[1 + 4(0.9896) + 2(0.9589) + 4(0.9089) + 0.8415]
     = (0.25/3)[1 + 3.9584 + 1.9178 + 3.6356 + 0.8415]
     = (0.25/3)[11.3533]
     ≈ 0.9461.
  Accurate to four decimal places with n = 4.

These examples cover the full range: comparison of all methods on a polynomial,
error bounds for trapezoidal and Simpson, determining n for a target tolerance,
the even-n requirement of Simpson's rule, the failure of the smoothness
hypothesis for √x, a trigonometric integrand, and a non-elementary integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using the wrong formula for the weight pattern.
    Trapezoidal: weights 1, 2, 2, …, 2, 1 multiplied by Δx/2.
    Simpson's: weights 1, 4, 2, 4, 2, …, 4, 1 multiplied by Δx/3.
    Mixing the weights gives the wrong answer.

  Mistake 2: Forgetting the factor of 1/2 in the trapezoidal rule.
    Tₙ = (Δx/2)[…], not Δx[…]. The 1/2 and the 2s come from averaging
    adjacent rectangles.

  Mistake 3: Forgetting the factor of 1/3 in Simpson's rule.
    Sₙ = (Δx/3)[…], not Δx[…]. The 1/3 comes from integrating the
    quadratic interpolant over two subintervals.

  Mistake 4: Using Simpson's rule with odd n.
    Simpson's rule requires n even because the subintervals are paired for
    the quadratic interpolation.

  Mistake 5: Forgetting to compute f at the endpoints.
    The trapezoidal and Simpson's formulas include f(x₀) and f(xₙ) with
    weight 1. Omitting them loses the boundary contributions.

  Mistake 6: Confusing the midpoints with the grid points.
    The midpoint rule uses (xᵢ₋₁ + xᵢ)/2, not xᵢ. Using grid points instead
    gives the left or right Riemann sum, not the midpoint rule.

  Mistake 7: Misapplying the error bound.
    The error bound |E_T| ≤ K₂ (b − a)³ / (12n²) requires K₂ to be the
    maximum of |f''(x)| on the entire interval [a, b]. Using a value of
    f'' at a single point, or a bound on a smaller interval, gives an
    incorrect guarantee.

  Mistake 8: Not checking that the integrand is smooth enough for the error
  bound.
    For √x on [0, 1] or x^(2/3) on [0, 1], the second derivative is unbounded
    at 0. The O(1/n²) or O(1/n⁴) error bound does not apply. Adaptive
    methods are needed.

  Mistake 9: Using a fixed grid for a function with a sharp feature.
    If the integrand has a sharp peak (e.g., e^(−1/x) near x = 0 or a
    step-like transition), a uniform grid may miss the feature entirely.
    Adaptive methods refine locally.

  Mistake 10: Rounding intermediate values too early.
    Premature rounding can accumulate error. Keep full precision through the
    intermediate steps and round only at the final answer.

  Mistake 11: Assuming Simpson's rule is always more accurate than the
  trapezoidal rule.
    Simpson's rule is more accurate for smooth functions (O(1/n⁴) vs O(1/n²)).
    For functions with singularities (like √x at 0), both rules may be
    inaccurate, and Simpson's advantage is reduced.

  Mistake 12: Forgetting the sign of the error when checking over/under-estimate.
    For concave up f, the trapezoidal rule overestimates (Tₙ > exact) and
    the midpoint rule underestimates (Mₙ < exact). For concave down f, the
    signs reverse. Using these criteria to check the sign of the error is
    standard.

  Mistake 13: Using numerical integration when exact integration is easy.
    For ∫ from 0 to 1 x dx, the exact answer is 1/2 and no numerical
    method is needed. Reserve numerical integration for cases where the
    antiderivative is unavailable or difficult.

  Mistake 14: Not checking convergence when increasing n.
    Computing Tₙ for n = 10 and n = 20 and observing that the difference
    is small is a practical convergence check. If the difference does not
    decrease, the method or the implementation has a problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE RIEMANN-SUM ORIGIN
    Every method is a weighted sum of function values:
    I ≈ Σ wᵢ f(xᵢ),  with nodes xᵢ and weights wᵢ determined by the method.

  THE FIVE STANDARD RULES
    Δx = (b − a)/n.

    Left:      Lₙ = Δx · Σ from i=0 to n−1 f(xᵢ).
    Right:     Rₙ = Δx · Σ from i=1 to n f(xᵢ).
    Midpoint:  Mₙ = Δx · Σ from i=1 to n f((xᵢ₋₁ + xᵢ)/2).
    Trapezoidal: Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)] = (Lₙ + Rₙ)/2.
    Simpson's (n even): Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 4f(xₙ₋₁) + f(xₙ)].

  ERROR ORDERS
    Left/right:    O(1/n).
    Midpoint:      O(1/n²).
    Trapezoidal:   O(1/n²).
    Simpson's:     O(1/n⁴).

  ERROR BOUNDS
    |E_L|, |E_R| ≤ K₁ (b − a)² / (2n),        K₁ = max|f'|.
    |E_M| ≤ K₂ (b − a)³ / (24 n²),            K₂ = max|f''|.
    |E_T| ≤ K₂ (b − a)³ / (12 n²).
    |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴),           K₄ = max|f⁽⁴⁾|,  n even.

  CHOOSING n FOR A TOLERANCE ε
    Trapezoidal:   n ≥ √( K₂ (b − a)³ / (12 ε) ).
    Midpoint:      n ≥ √( K₂ (b − a)³ / (24 ε) ).
    Simpson's:     n ≥ ( K₄ (b − a)⁵ / (180 ε) )^(1/4).

  OVER/UNDER-ESTIMATE CRITERIA
    Left sum:          increasing f → underestimate;  decreasing f → overestimate.
    Right sum:         increasing f → overestimate;   decreasing f → underestimate.
    Trapezoidal:       concave up → overestimate;     concave down → underestimate.
    Midpoint:          concave up → underestimate;    concave down → overestimate.
    Simpson's:         f⁽⁴⁾ > 0 → overestimate;      f⁽⁴⁾ < 0 → underestimate.

  WORKED EXAMPLE RESULTS (∫ from 0 to 2 x² dx = 8/3 ≈ 2.6667, n = 4)
    L₄ = 1.75,  R₄ = 3.75,  M₄ = 2.625,  T₄ = 2.75,  S₄ = 2.6667 (exact).

  WORKED EXAMPLE RESULTS (∫ from 0 to 1 e^(−x²) dx ≈ 0.7468)
    T₄ ≈ 0.7430 (error −0.0038, bound 0.0104).
    S₄ ≈ 0.7469 (error +0.0001, bound 0.00026).

  WORKED EXAMPLE RESULTS (∫ from 0 to 1 sin(x)/x dx ≈ 0.9461)
    S₄ ≈ 0.9461 (accurate to four decimals).

  ERROR-PERFORMANCE HIERARCHY
    Left/right sums:    O(1/n) simple, low accuracy.
    Midpoint rule:      O(1/n²) often the best second-order rule.
    Trapezoidal rule:   O(1/n²) most commonly used.
    Simpson's rule:     O(1/n⁴) best for smooth functions.
    Adaptive quadrature:  variable n best practical accuracy.
    Romberg integration:  O(1/n^{2k}) highest accuracy from extrapolation.

  ADAPTIVE AND ROMBERG
    Adaptive quadrature: refine the partition locally where the error is large.
    Romberg integration: Richardson extrapolation of the trapezoidal rule;
                          Simpson's rule is the first extrapolation step;
                          successive extrapolations give O(1/n⁴), O(1/n⁶), …

  COMMON MISTAKES
    Wrong weight pattern; missing factor 1/2 or 1/3; odd n for Simpson;
    missing endpoints; confusing midpoints with grid points; using wrong K
    in the error bound; not checking smoothness; fixed grid for sharp features;
    premature rounding; assuming Simpson is always more accurate; ignoring
    the over/under-estimate criteria; using numerical integration when exact
    integration is easy; not checking convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Numerical integration approximates the definite integral by weighted sums
  of function values. Each rule is a finite approximation to the Riemann-sum
  definition, with a known error order and a known error bound. The method of
  choice depends on the smoothness of the integrand, the required accuracy,
  and the computational budget.

The five operational truths:

  1. Every numerical rule is a Riemann sum with a specific sample-point choice.
       Left/right/midpoint: piecewise-constant rectangles. Trapezoidal:
       piecewise-linear. Simpson's: piecewise-quadratic. The hierarchy
       rectangles → trapezoids → parabolas gives increasing accuracy.

  2. The error order determines the convergence rate.
       Left/right: O(1/n). Midpoint/trapezoidal: O(1/n²). Simpson's: O(1/n⁴).
       Refining n reduces the error by a factor of 1/n, 1/n², or 1/n⁴
       respectively. Higher-order rules need fewer subintervals for the same
       accuracy.

  3. The error bounds give rigorous guarantees.
       |E_T| ≤ K₂ (b − a)³ / (12n²),  |E_M| ≤ K₂ (b − a)³ / (24n²),
       |E_S| ≤ K₄ (b − a)⁵ / (180n⁴). The bounds determine n for a target
       tolerance: n = √(K₂ (b − a)³ / (12 ε)) for the trapezoidal rule,
       n = (K₄ (b − a)⁵ / (180 ε))^(1/4) for Simpson's rule.

  4. The sign of the error is determined by the shape of the function.
       Left sum: increasing f → underestimate. Right sum: increasing f →
       overestimate. Trapezoidal: concave up → overestimate. Midpoint:
       concave up → underestimate. Simpson's: f⁽⁴⁾ > 0 → overestimate.
       These criteria let you check whether the numerical answer is
       consistent with the geometry.

  5. Numerical integration is the standard tool when exact integration is
     impossible or impractical.
       No elementary antiderivative (e^(−x²), sin(x)/x, √(1 + x³));
       data-only integrands; complicated integrands where closed-form is
       impractical; decimal answers required; improper integrals; integrals
       embedded in larger algorithms. Adaptive and Romberg methods extend
       the basic rules to high accuracy.

Numerical integration is the practical face of the definite integral. The
Riemann-sum definition is the conceptual object; the trapezoidal and Simpson's
rules are the computational tools; the error bounds are the quality guarantees;
and adaptive and Romberg methods are the high-accuracy refinements. Master the
five standard rules, the error orders and bounds, the over/under-estimate
criteria, and the decision criteria for when numerical integration is required,
and every definite integral becomes computable even those with no elementary
antiderivative, and even those given only as data.
  `,
  examples: [
    "Δx = (b − a)/n",
    "Left Riemann: Lₙ = Δx · Σ from i=0 to n−1 f(xᵢ)",
    "Right Riemann: Rₙ = Δx · Σ from i=1 to n f(xᵢ)",
    "Midpoint: Mₙ = Δx · Σ from i=1 to n f((xᵢ₋₁ + xᵢ)/2)",
    "Trapezoidal: Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)]",
    "Simpson's (n even): Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 4f(xₙ₋₁) + f(xₙ)]",
    "Trapezoidal = (Lₙ + Rₙ)/2",
    "Simpson's is exact for quadratics (and cubics)",
    "∫ from 0 to 2 x² dx with n = 4: L₄ = 1.75, R₄ = 3.75, M₄ = 2.625, T₄ = 2.75, S₄ = 2.6667 (exact), exact = 8/3 ≈ 2.6667",
    "Error orders: left/right O(1/n), midpoint O(1/n²), trapezoidal O(1/n²), Simpson's O(1/n⁴)",
    "Error bound trapezoidal: |E_T| ≤ K₂ (b − a)³ / (12n²)",
    "Error bound midpoint: |E_M| ≤ K₂ (b − a)³ / (24n²)",
    "Error bound Simpson: |E_S| ≤ K₄ (b − a)⁵ / (180n⁴), n even",
    "Error bound left/right: |E_L|, |E_R| ≤ K₁ (b − a)² / (2n)",
    "n for trapezoidal tolerance: n ≥ √(K₂ (b − a)³ / (12 ε))",
    "n for midpoint tolerance: n ≥ √(K₂ (b − a)³ / (24 ε))",
    "n for Simpson tolerance: n ≥ (K₄ (b − a)⁵ / (180 ε))^(1/4)",
    "Over/under: left sum increasing f underestimates, decreasing f overestimates",
    "Over/under: trapezoidal concave up overestimates, concave down underestimates",
    "Over/under: midpoint concave up underestimates, concave down overestimates",
    "Worked trapezoidal error: ∫ from 0 to 1 e^(−x²) dx, n = 4: T₄ ≈ 0.7430, error bound 0.0104, actual error −0.0038",
    "Worked Simpson error: ∫ from 0 to 1 e^(−x²) dx, n = 4: S₄ ≈ 0.7469, error bound 0.00026, actual error +0.0001",
    "Worked tolerance: midpoint needs n = 29 for ε = 10^(−4); Simpson needs n = 6 for ε = 10^(−4)",
    "Simpson exactness: ∫ from 0 to π sin x dx with n = 4 gives S₄ ≈ 2.0046 (error within bound)",
    "Non-elementary integrand: ∫ from 0 to 1 sin(x)/x dx ≈ 0.9461 via Simpson (n = 4)",
    "When numerical integration is required: no elementary antiderivative, data-only integrand, too complicated, decimal answer needed, improper integral, embedded in an algorithm",
    "Convergence test: compare n and 2n; the ratio of errors should match the theoretical order (2 for left/right, 4 for midpoint/trapezoidal, 16 for Simpson)",
    "Romberg integration: Simpson's rule = (4 T_{2n} − T_n)/3; successive extrapolations give O(1/n⁶), O(1/n⁸), …",
    "Adaptive quadrature: refine the partition locally where the error is large",
    "Smoothness failure: √x on [0, 1] has unbounded second derivative at 0, so the O(1/n²)/O(1/n⁴) bounds do not apply; adaptive methods needed",
    "Common error: wrong weight pattern trapezoidal uses 1, 2, …, 2, 1 with Δx/2; Simpson's uses 1, 4, 2, 4, …, 4, 1 with Δx/3",
    "Common error: using Simpson's rule with odd n requires n even",
    "Common error: forgetting the 1/2 in trapezoidal or the 1/3 in Simpson's rule",
    "Common error: missing the endpoint terms f(x₀) and f(xₙ) in the formulas",
    "Common error: confusing midpoints with grid points midpoint rule uses (xᵢ₋₁ + xᵢ)/2",
    "Common error: using the wrong K in the error bound must be max on the whole interval",
    "Common error: not checking smoothness the error bound requires bounded higher derivatives",
    "Common error: premature rounding accumulating error",
    "Common error: assuming Simpson is always more accurate for non-smooth integrands the advantage is reduced",
  ],
};

export default topic;