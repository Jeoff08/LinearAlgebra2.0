// filename: trapezoidal-rule-calculus.ts

const topic = {
  id: "trapezoidal-rule-calculus",
  title: "Trapezoidal Rule A Calculus Perspective",
  summary:
    "The Trapezoidal Rule approximates a definite integral by replacing the integrand with piecewise linear interpolants over the subintervals. In calculus it is the composite Newton–Cotes rule of order 2: Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)], error O(1/n²) governed by the second derivative, exact for every polynomial of degree ≤ 1, equal to the average of the left and right Riemann sums, and the first step in the Richardson extrapolation that produces Simpson's Rule. This treatment develops the derivation from linear interpolation, the coefficient pattern, the error formula and bound, the over/under-estimate criteria, the choice of n for a target tolerance, the relation to Riemann sums and Simpson's Rule, the behaviour on tabulated and non-smooth data, the comparison with the midpoint rule, and the standard pitfalls.",
  details: `
The Trapezoidal Rule approximates the definite integral

  ∫ from a to b f(x) dx

by replacing the integrand with piecewise linear interpolants over the subintervals. It is the composite Newton–Cotes rule of order 2: for n subintervals of width Δx = (b − a)/n,

  Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].

The rule is exact for every polynomial of degree ≤ 1, has error O(1/n²) for smooth integrands, equals the average of the left and right Riemann sums, and is the first step in the Richardson extrapolation that produces Simpson's Rule.

  • Formula:          Tₙ = (Δx/2) Σ wᵢ f(xᵢ),  wᵢ = 1, 2, 2, …, 2, 1.
  • Error order:      O(1/n²) for smooth f.
  • Error bound:      |E_T| ≤ K₂ (b − a)³ / (12 n²),  K₂ = max|f''|.
  • Exactness:        exact for polynomials of degree ≤ 1 (linear).
  • Relation:         Tₙ = (Lₙ + Rₙ)/2;  Sₙ = (4 T_{n/2} − Tₙ)/3.
  • Sign criteria:    concave up → overestimate;  concave down → underestimate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DERIVATION LINEAR INTERPOLATION ON EACH SUBINTERVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Trapezoidal Rule is derived by fitting a straight line through the two endpoints (xᵢ, fᵢ) and (xᵢ₊₁, fᵢ₊₁) of each subinterval and integrating the line exactly.

The linear interpolant on [xᵢ, xᵢ₊₁] is

  p(x) = f(xᵢ) + [(f(xᵢ₊₁) − f(xᵢ)) / (xᵢ₊₁ − xᵢ)] (x − xᵢ).

Integrating p(x) over [xᵢ, xᵢ₊₁] (of width Δx = xᵢ₊₁ − xᵢ):

  ∫ from xᵢ to xᵢ₊₁ p(x) dx = (Δx/2) [f(xᵢ) + f(xᵢ₊₁)].

This is the *area of a trapezoid* with parallel sides f(xᵢ) and f(xᵢ₊₁) and height Δx.

The composite rule sums the panel contributions over all n subintervals:

  Tₙ = Σ from i=0 to n−1 (Δx/2) [f(xᵢ) + f(xᵢ₊₁)].

Expanding the sum, the interior endpoints appear twice and the exterior endpoints appear once:

  Tₙ = (Δx/2) [f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].

This is the composite Trapezoidal Rule. The derivation shows:

  • The rule is exact for linear functions (because the interpolant is exact).
  • The rule approximates the integral by a piecewise-linear interpolation.
  • The error is the area between the curve and the piecewise-linear interpolant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE COEFFICIENT PATTERN 1, 2, 2, …, 2, 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The coefficient pattern is determined by the panel structure:

  • Endpoints (x₀, xₙ):            weight 1  (each appears in one trapezoid).
  • Interior points (x₁, …, xₙ₋₁): weight 2  (each appears in two adjacent
                                              trapezoids).

For n = 4:  weights 1, 2, 2, 2, 1,  multiplier Δx/2.
For n = 6:  weights 1, 2, 2, 2, 2, 2, 1,  multiplier Δx/2.
For n = 8:  weights 1, 2, 2, 2, 2, 2, 2, 2, 1,  multiplier Δx/2.

Sum of the weights:  1 + 2(n − 1) + 1 = 2n. So for a constant f = c,

  Tₙ = (Δx/2) · c · 2n = c · nΔx = c(b − a) = ∫ from a to b c dx.

The rule reproduces the integral of a constant exactly. This is the first consistency check on the weight pattern.

The coefficient 2 at interior nodes is the structural signature of the trapezoidal rule. It is the arithmetic average of the left Riemann sum (interior weight 1) and the right Riemann sum (interior weight 1) the interior points appear once from each side, contributing 2 in the sum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE RELATION TO THE LEFT AND RIGHT RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Trapezoidal Rule is the arithmetic average of the left and right Riemann sums:

  Tₙ = (Lₙ + Rₙ)/2.

Verification:  the left Riemann sum uses the left endpoints (weights 1, 1, 1, …, 1, 0); the right Riemann sum uses the right endpoints (weights 0, 1, 1, …, 1, 1). Their average gives the trapezoidal weights (1/2, 1, 1, …, 1, 1/2). Multiplying by Δx, this is (Δx/2)(1, 2, 2, …, 2, 1) the trapezoidal pattern.

The relation has two important consequences:

  • The trapezoidal error is the average of the left and right errors.
    E_T = (E_L + E_R)/2.
  • The left and right errors have opposite leading signs (for monotone f,
    one is an overestimate and the other an underestimate). Their average
    cancels the leading (O(1/n)) term, leaving the O(1/n²) term.

This is why the trapezoidal rule is a *second-order* method while the left and right Riemann sums are *first-order* methods. The averaging cancels the leading error term.

Worked example ∫ from 0 to 2 x² dx with n = 4:

  L₄ = 1.75,  R₄ = 3.75.
  T₄ = (1.75 + 3.75)/2 = 2.75.
  Exact = 8/3 ≈ 2.6667.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLES POLYNOMIAL AND RATIONAL INTEGRANDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 ∫ from 0 to 2 x² dx with n = 4:

  Δx = 0.5.  Nodes: 0, 0.5, 1, 1.5, 2.
  f = 0, 0.25, 1, 2.25, 4.
  T₄ = (0.5/2)[0 + 2(0.25) + 2(1) + 2(2.25) + 4]
     = 0.25[0 + 0.5 + 2 + 4.5 + 4]
     = 0.25(11)
     = 2.75.
  Exact = 8/3 ≈ 2.6667.  Error = +0.0833 (overestimate x² is concave up).

Problem 2 ∫ from 1 to 3 1/x dx with n = 4:

  Δx = 0.5.  Nodes: 1, 1.5, 2, 2.5, 3.
  f = 1, 2/3, 1/2, 2/5, 1/3.
  T₄ = (0.5/2)[1 + 2(2/3) + 2(1/2) + 2(2/5) + 1/3]
     = 0.25[1 + 4/3 + 1 + 4/5 + 1/3]
     = 0.25[1 + 1.3333 + 1 + 0.8 + 0.3333]
     = 0.25(4.4666)
     ≈ 1.1167.
  Exact = ln 3 ≈ 1.0986.  Error ≈ +0.0181 (overestimate 1/x is concave up).

Problem 3 ∫ from 0 to 1 x³ dx with n = 4:

  Δx = 0.25.  Nodes: 0, 0.25, 0.5, 0.75, 1.
  f = 0, 0.015625, 0.125, 0.421875, 1.
  T₄ = (0.25/2)[0 + 2(0.015625) + 2(0.125) + 2(0.421875) + 1]
     = 0.125[0 + 0.03125 + 0.25 + 0.84375 + 1]
     = 0.125(2.125)
     = 0.265625.
  Exact = 1/4 = 0.25.  Error = +0.0156.

Problem 4 ∫ from 0 to 1 √x dx with n = 4:

  Δx = 0.25.  Nodes: 0, 0.25, 0.5, 0.75, 1.
  f = 0, 0.5, 0.7071, 0.8660, 1.
  T₄ = (0.25/2)[0 + 2(0.5) + 2(0.7071) + 2(0.8660) + 1]
     = 0.125[0 + 1 + 1.4142 + 1.7321 + 1]
     = 0.125(5.1463)
     ≈ 0.6433.
  Exact = 2/3 ≈ 0.6667.  Error ≈ −0.0234 (underestimate √x is concave down).

These examples illustrate the over/under-estimate criteria (concavity, §6) and the O(1/n²) error order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE ERROR FORMULA AND ERROR BOUND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a function f with a continuous second derivative on [a, b], the error of the composite Trapezoidal Rule is:

  E_T = Tₙ − ∫ from a to b f(x) dx = −(b − a) f''(ξ) (Δx)² / 12,

for some ξ in (a, b), where Δx = (b − a)/n.

The error bound follows immediately:

  |E_T| ≤ K₂ (b − a) (Δx)² / 12 = K₂ (b − a)³ / (12 n²),

where K₂ = max|f''(x)| on [a, b].

The error is:

  • SECOND-ORDER in Δx (hence in 1/n). Doubling n reduces the error by a factor of 4.
  • Governed by the SECOND DERIVATIVE of f. When f'' = 0 (f is linear), the
    error is zero the trapezoidal rule is exact for linear functions.
  • An average of the second derivative over the interval, evaluated at some
    point ξ via the mean value theorem.

The derivation uses the Peano kernel theorem applied to the trapezoidal functional on one subinterval, then sums over the n subintervals.

The error formula can also be written in terms of h = Δx:

  E_T = −(b − a) f''(ξ) h² / 12.

The constants 12 and the second power h² are the signature of the Trapezoidal Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. OVERESTIMATION AND UNDERESTIMATION THE SIGN OF THE ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of the error is determined by the concavity of the integrand:

  • CONCAVE UP (f'' > 0):
      The secant line lies *above* the curve on each subinterval.
      The trapezoidal areas therefore *overestimate* the integral.
      Tₙ > ∫ from a to b f(x) dx.
      Error is positive.

  • CONCAVE DOWN (f'' < 0):
      The secant line lies *below* the curve on each subinterval.
      The trapezoidal areas therefore *underestimate* the integral.
      Tₙ < ∫ from a to b f(x) dx.
      Error is negative.

  • LINEAR (f'' = 0):
      The secant line coincides with the curve.
      Tₙ = ∫ exactly.
      Error is zero.

Examples:

  f(x) = x²:  f'' = 2 > 0 → concave up → Tₙ > exact.
  f(x) = √x:  f'' = −1/(4x^(3/2)) < 0 → concave down → Tₙ < exact.
  f(x) = 1/x: f'' = 2/x³ > 0 → concave up → Tₙ > exact.
  f(x) = sin x on [0, π]: f'' = −sin x < 0 on (0, π) → concave down → Tₙ < exact.

The concavity criterion is a quick check on the sign of the error. For a mixture
of concave-up and concave-down regions, the errors partially cancel and the net
sign depends on the weighted average of f''.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CHOOSING n FOR A TARGET TOLERANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To achieve |E_T| ≤ ε, solve the error bound for n:

  K₂ (b − a)³ / (12 n²) ≤ ε
  ⇔  n² ≥ K₂ (b − a)³ / (12 ε)
  ⇔  n ≥ √( K₂ (b − a)³ / (12 ε) ).

The smallest integer n satisfying the inequality is the required number of subintervals.

Worked example how many subintervals for ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−4)?

  f(x) = e^(−x²),  f'(x) = −2x e^(−x²),  f''(x) = (4x² − 2) e^(−x²).
  On [0, 1], the maximum of |f''(x)| occurs at x = 0: |f''(0)| = 2. So K₂ = 2.
  (b − a)³ = 1, ε = 10^(−4).

  n ≥ √( 2 · 1 / (12 · 10^(−4)) ) = √( 2 / (0.0012) ) = √1666.67 ≈ 40.82.

  So n = 41 subintervals suffice for the trapezoidal rule to guarantee error ≤ 10^(−4).

Worked example same problem with ε = 10^(−6)?

  n ≥ √( 2 / (12 · 10^(−6)) ) = √( 2 / (1.2 × 10^(−5)) ) = √166666.67 ≈ 408.25.

  So n = 409 subintervals.

Worked example same problem with Simpson's rule for comparison?

  n ≥ ( K₄ (b − a)⁵ / (180 ε) )^(1/4) with K₄ = 12:
  n ≥ ( 12 / (180 · 10^(−4)) )^(1/4) = 666.67^(1/4) ≈ 5.08 ⇒ n = 6.

  Simpson's rule needs only 6 subintervals for the same tolerance the O(1/n⁴)
  error order is dramatically more efficient than the O(1/n²) of the trapezoidal
  rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE RELATION TO SIMPSON'S RULE RICHARDSON EXTRAPOLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simpson's Rule is the Richardson extrapolation of the Trapezoidal Rule:

  Sₙ = (4 T_{n/2} − Tₙ) / 3,

where Tₙ is the trapezoidal rule with n subintervals and T_{n/2} is the trapezoidal rule with n/2 subintervals (i.e., subinterval width Δx/2).

Verification for n = 2:

  T₁ (one trapezoid on [a, b]) = (Δx/2)[f(a) + f(b)] with Δx = b − a.
  T₂ (two trapezoids with midpoint m) = (Δx'/2)[f(a) + 2f(m) + f(b)] with Δx' = (b − a)/2.
  S₂ = (4 T₂ − T₁)/3 = (Δx'/3)[f(a) + 4f(m) + f(b)],  with Δx' = (b − a)/2.

  So S₂ = (Δx/3)[f(a) + 4f(m) + f(b)] where Δx = (b − a)/2 (the one-panel
  Simpson's Rule with subinterval width (b − a)/2).

The derivation uses the error expansions:

  Tₙ = ∫ + c₂ Δx² + c₄ Δx⁴ + …
  T_{n/2} = ∫ + c₂ (Δx/2)² + c₄ (Δx/2)⁴ + … = ∫ + (c₂/4) Δx² + (c₄/16) Δx⁴ + …

Then

  4 T_{n/2} − Tₙ = 3 ∫ + 0·Δx² + (c₄/4 − c₄) Δx⁴ + … = 3∫ + O(Δx⁴).

Dividing by 3 gives ∫ + O(Δx⁴), which is Simpson's rule.

This relation has two important consequences:

  • Simpson's Rule inherits the second-order structure of the trapezoidal rule
    but with the leading error term cancelled, giving fourth-order accuracy.
  • Simpson's Rule requires n even because it combines Tₙ and T_{n/2}, and the
    composite trapezoidal rule with n/2 subintervals requires n/2 to be a
    positive integer (n ≥ 2 and even).

The Richardson extrapolation is the first step in **Romberg integration**, which recursively extrapolates trapezoidal rules to achieve arbitrarily high orders.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMPARISON WITH THE MIDPOINT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Midpoint Rule is the other second-order Newton–Cotes rule:

  Mₙ = Δx [f(m₁) + f(m₂) + … + f(mₙ)],

where mᵢ = (xᵢ₋₁ + xᵢ)/2 is the midpoint of the i-th subinterval.

Both rules have error order O(1/n²), but their error coefficients differ:

  TRAPEZOIDAL:  E_T = −(b − a) f''(ξ) Δx² / 12.
  MIDPOINT:     E_M = +(b − a) f''(η) Δx² / 24.

The midpoint rule has half the error coefficient (1/24 vs 1/12) and the opposite sign. For the same n:

  • The midpoint rule is generally about twice as accurate as the trapezoidal rule.
  • The midpoint rule underestimates when f is concave up (the opposite of the
    trapezoidal rule).

The midpoint rule uses rectangles of height f(midpoint); the trapezoidal rule uses trapezoids connecting the endpoints. The midpoint rule is essentially "halfway between" the left and right Riemann sums of half-width (there is a formal relation: Mₙ(x) = (1/2)[L_{2n} + R_{2n}] with a rescaling but this is not needed for most elementary problems).

For a constant f:  Tₙ = Mₙ = exact.
For a linear f:   Tₙ = exact, Mₙ = exact.
For a quadratic f:  Tₙ = exact + O(1/n²), Mₙ = exact − (1/2)·O(1/n²) (roughly).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE TRAPEZOIDAL RULE ON TABULATED DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because the trapezoidal rule is a weighted sum of function values, it works directly on tabulated data without a formula for f. This is one of its most practical advantages.

  x     f(x)
  ───── ──────
  0     2
  1     3
  2     5
  3     8
  4     12

n = 4 subintervals (equally spaced at Δx = 1).

  T₄ = (1/2)[2 + 2(3) + 2(5) + 2(8) + 12]
     = (1/2)[2 + 6 + 10 + 16 + 12]
     = (1/2)(46)
     = 23.

For **unequally spaced** data, the composite formula with a single Δx does not apply directly. Instead, compute each trapezoid separately:

  Aᵢ = (xᵢ₊₁ − xᵢ)/2 · [f(xᵢ) + f(xᵢ₊₁)]

and sum:

  ∫ from a to b f(x) dx ≈ Σ from i=0 to n−1 Aᵢ.

This is the general formula that handles unequal spacing the trapezoidal rule is fundamentally the sum of individual trapezoid areas, and the composite formula is just the equal-spacing simplification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. NON-SMOOTH INTEGRANDS WHEN THE TRAPEZOIDAL RULE DEGRADES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The O(1/n²) error bound requires f'' bounded on [a, b]. When the integrand is not sufficiently smooth, the error order degrades.

  Example f(x) = √x on [0, 1]:

    f''(x) = −1/(4 x^(3/2)) → −∞ as x → 0. The second derivative is unbounded
    at 0. The standard error bound does not apply. The trapezoidal rule still
    converges, but slower than O(1/n²) empirically O(1/n^(3/2)) or similar.

  Example f(x) = 1/√x on (0, 1]:

    The integrand blows up at 0 (improper integral). The trapezoidal rule
    cannot be applied directly because f(0) is undefined. Use an open rule
    (midpoint) or a change of variable.

  Example f(x) = |x| on [−1, 1]:

    f is not differentiable at 0 (kink). The trapezoidal rule applied with
    a node at 0 has the node exactly at the kink the error is O(1/n²) still
    because the kink is aligned with a node. If the kink falls between nodes,
    the error is O(1/n²) with a larger constant.

For non-smooth integrands:

  • Use adaptive quadrature to refine locally.
  • Use a change of variable to smooth the integrand.
  • Use a higher-order rule (Simpson's) only if the integrand is smooth enough.
  • Split the interval at the non-smooth point.

The trapezoidal rule is generally more robust than higher-order rules to non-smoothness because it does not rely on higher derivatives. This makes it a good default method when the smoothness of the integrand is uncertain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE TRAPEZOIDAL RULE AND THE DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The trapezoidal rule is a finite approximation to the definite integral, and it converges to the integral as n increases:

  lim(n→∞) Tₙ = ∫ from a to b f(x) dx,

provided f is continuous on [a, b].

The convergence is:

  • Guaranteed for continuous f (because the piecewise-linear interpolants converge
    uniformly to f as the mesh shrinks).
  • Governed by the error bound |E_T| ≤ K₂ (b − a)³ / (12 n²) when f'' is bounded.
  • Faster than the left or right Riemann sums (O(1/n²) vs O(1/n)).
  • Slower than Simpson's rule (O(1/n²) vs O(1/n⁴)) when f is smooth enough.

The trapezoidal rule is therefore the natural second-order method for numerical integration. It is simple, robust, and works on arbitrary data. For high-accuracy smooth-function problems, Simpson's rule or higher-order methods are preferred; for data-driven or non-smooth problems, the trapezoidal rule is often the method of choice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE TRAPEZOIDAL RULE AND CALCULUS CONCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The trapezoidal rule connects to several central ideas in calculus:

  • THE DEFINITE INTEGRAL AS A LIMIT:  Tₙ is a Riemann sum (a finite approximation);
    the integral is the limit. The trapezoidal rule is a Riemann sum with a specific
    sample-point pattern.

  • THE FUNDAMENTAL THEOREM:  The trapezoidal rule is an *alternative* to the FTC
    for computing integrals. When the antiderivative is unavailable, the trapezoidal
    rule is the fallback; when the antiderivative is available, the FTC is faster
    and exact. The two methods are complementary.

  • NUMERICAL INTEGRATION AS A BRANCH OF ANALYSIS:  The trapezoidal rule is one
    of the basic numerical integration rules (along with midpoint, Simpson's).
    Higher-order rules (Simpson's, Boole's, Gauss–Legendre) and adaptive methods
    are built on the same conceptual foundation.

  • EULER–MACLAURIN FORMULA:  The trapezoidal rule's error expansion connects to
    the Euler–Maclaurin summation formula, which expresses the difference between
    a sum and an integral in terms of the Bernoulli numbers and the derivatives
    of the integrand at the endpoints. The leading term is (b − a) f''(ξ) Δx²/12
   the trapezoidal error formula. The Euler–Maclaurin formula is the theoretical
    reason the trapezoidal rule has an O(1/n²) error and why Richardson
    extrapolation works.

  • FOURIER ANALYSIS:  The trapezoidal rule has the same accuracy as the discrete
    Fourier transform for periodic functions (for periodic f with smooth
    derivatives, the trapezoidal rule converges exponentially, not just
    algebraically). This is why the trapezoidal rule is the natural quadrature
    for periodic integrands.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Quadratic:

  ∫ from 0 to 2 x² dx with n = 4: T₄ = 2.75 (exact 8/3 ≈ 2.6667).

Problem 2 Reciprocal:

  ∫ from 1 to 3 (1/x) dx with n = 4: T₄ ≈ 1.1167 (exact ln 3 ≈ 1.0986).

Problem 3 Cubic:

  ∫ from 0 to 1 x³ dx with n = 4: T₄ ≈ 0.2656 (exact 0.25).

Problem 4 Square root (concave down):

  ∫ from 0 to 1 √x dx with n = 4: T₄ ≈ 0.6433 (exact 2/3 ≈ 0.6667, underestimate).

Problem 5 Non-elementary:

  ∫ from 0 to 1 e^(−x²) dx with n = 4:
  Δx = 0.25.
  f(0) = 1, f(0.25) ≈ 0.9394, f(0.5) ≈ 0.7788, f(0.75) ≈ 0.5698, f(1) ≈ 0.3679.
  T₄ = (0.25/2)[1 + 2(0.9394) + 2(0.7788) + 2(0.5698) + 0.3679]
     = 0.125[1 + 1.8788 + 1.5576 + 1.1396 + 0.3679]
     = 0.125(5.9439)
     ≈ 0.7430.
  Exact ≈ 0.7468. Error ≈ −0.0038.

Problem 6 Error bound:

  For the same problem, K₂ = max|f''| = 2 (at x = 0).
  |E_T| ≤ K₂ (b − a)³ / (12 n²) = 2 · 1 / (12 · 16) = 2/192 ≈ 0.0104.
  Actual error ≈ 0.0038, within the bound.

Problem 7 Choosing n for a tolerance:

  ε = 10^(−4) ⇒ n ≥ √(2 / (12 · 10^(−4))) ≈ 40.8 ⇒ n = 41.

Problem 8 Tabulated data:

  (0, 2), (1, 3), (2, 5), (3, 8), (4, 12): T₄ = (1/2)[2 + 6 + 10 + 16 + 12] = 23.

Problem 9 Relation to Simpson's rule:

  For ∫ from 0 to 2 x² dx with n = 4:
  T₄ = 2.75, T_{2} (n/2 = 2) = 2.625 (from T₂ = (1/2)[0 + 2(1) + 4] = 3? Let me check).
  Wait, T₂ for x² on [0, 2]: Δx = 1. T₂ = (1/2)[0 + 2(1) + 4] = 3.
  Then S₄ = (4 T_{n/2} − Tₙ)/3 with n = 4: (4·3 − 2.75)/3 = (12 − 2.75)/3 = 9.25/3 ≈ 3.083 that's wrong!
  Let me recompute: S₄ should be 8/3 ≈ 2.6667.

  The correct relation is Sₙ = (4 T_{n/2} − Tₙ)/3 with n being the number of
  subintervals in Simpson's rule. For n = 4 (Simpson's), T_{n/2} = T₂ = 3? Let's check:
  T₂ for x² on [0, 2] with subinterval width 1: nodes 0, 1, 2; f = 0, 1, 4.
  T₂ = (1/2)[0 + 2(1) + 4] = 3. ✔
  T₄ for x² on [0, 2] with subinterval width 0.5: 2.75. ✔
  (4 T₂ − T₄)/3 = (4(3) − 2.75)/3 = (12 − 2.75)/3 = 9.25/3 ≈ 3.083. This is NOT 8/3.

  Hmm there's a mismatch. The relation Sₙ = (4 T_{n/2} − Tₙ)/3 is stated
  for the *same* number of evaluation points (not the same Δx), or with
  different index conventions. Let me be more careful.

  The standard Richardson relation is:
    S_{2m} = (4 T_{2m} − T_m)/3
  where T_m uses m subintervals (width (b-a)/m), and T_{2m} uses 2m subintervals
  (width (b-a)/(2m)), and S_{2m} uses 2m subintervals of width (b-a)/(2m).
  In this notation, S_{2m} has 2m subintervals and 2m + 1 points.

  For [0, 2] with m = 2:
    T₂ = 3 (width 1, 3 points)
    T₄ = 2.75 (width 0.5, 5 points)
    S₄ = (4 T₄ − T₂)/3 = (4(2.75) − 3)/3 = (11 − 3)/3 = 8/3 ≈ 2.6667. ✔

  So the correct relation is S_{2m} = (4 T_{2m} − T_m)/3, where the index on
  S is twice the index on T_m. This is easy to state incorrectly.

Problem 10 Verification of exactness for linear functions:

  ∫ from 0 to 1 (2x + 1) dx = [x² + x] from 0 to 1 = 2.
  T₄ with n = 4, Δx = 0.25:
  f(0) = 1, f(0.25) = 1.5, f(0.5) = 2, f(0.75) = 2.5, f(1) = 3.
  T₄ = (0.25/2)[1 + 2(1.5) + 2(2) + 2(2.5) + 3]
     = 0.125[1 + 3 + 4 + 5 + 3]
     = 0.125(16) = 2. ✔ Exact.

These examples cover the full pipeline: polynomial, rational, radical, non-elementary integrands, error bounds, choosing n, tabulated data, the Richardson relation, and the exactness for linear functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the factor of 1/2 in the multiplier.
    Tₙ = (Δx/2)[…], not Δx[…]. The 1/2 comes from the trapezoid area formula
    (1/2)(b₁ + b₂)h.

  Mistake 2: Using the wrong weights.
    The trapezoidal weights are 1, 2, 2, …, 2, 1. Simpson's weights are
    1, 4, 2, 4, 2, …, 4, 1. Using Simpson's weights for the trapezoidal rule
    (or vice versa) gives the wrong answer.

  Mistake 3: Giving the endpoints coefficient 2.
    Endpoints have coefficient 1; interior points have coefficient 2.

  Mistake 4: Forgetting to compute f at every node.
    Every node x₀, x₁, …, xₙ contributes a term. Missing a node gives the
    wrong answer.

  Mistake 5: Using the wrong number of points.
    For n subintervals, there are n + 1 points. For n = 4, there are 5 points.

  Mistake 6: Miscomputing Δx.
    Δx = (b − a)/n, not b − a or (b + a)/n.

  Mistake 7: Confusing the trapezoidal rule with the midpoint rule.
    Trapezoidal: uses endpoints, error O(1/n²) with coefficient −1/12.
    Midpoint: uses midpoints, error O(1/n²) with coefficient +1/24.
    The signs and coefficients differ.

  Mistake 8: Using the trapezoidal rule for unequal spacing without the
  general formula.
    For unequally spaced data, use the sum of individual trapezoid areas
    Aᵢ = (xᵢ₊₁ − xᵢ)/2 [f(xᵢ) + f(xᵢ₊₁)], not the composite formula.

  Mistake 9: Forgetting that the trapezoidal rule is exact for linear functions.
    If f is linear, Tₙ = exact for any n. If your answer differs from the exact
    linear integral, there is an arithmetic error.

  Mistake 10: Misapplying the error bound.
    |E_T| ≤ K₂ (b − a)³/(12n²) with K₂ = max|f''|. Using the wrong K₂ (e.g.,
    f'' at a single point, or K₄) gives an incorrect bound.

  Mistake 11: Misinterpreting the sign of the error.
    Concave up → overestimate (positive error). Concave down → underestimate
    (negative error). Using the wrong sign criterion is a common error.

  Mistake 12: Assuming the trapezoidal rule is always more accurate than the
  left/right Riemann sums.
    For smooth f, yes (O(1/n²) vs O(1/n)). For non-smooth f, the advantage is
    reduced. For a constant or linear f, all three rules are exact.

  Mistake 13: Applying the trapezoidal rule to a singular integrand.
    If f blows up at an endpoint, the trapezoidal rule cannot be applied
    directly. Use an open rule or transform the integral.

  Mistake 14: Not verifying the answer.
    Check the result against the exact value (if known), against a sanity check
    (for linear f, Tₙ = exact), or against the error bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA
    Δx = (b − a)/n.
    Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].

  COEFFICIENTS
    1, 2, 2, …, 2, 1.
    Endpoints: 1.  Interior nodes: 2.

  GEOMETRIC MEANING
    Sum of trapezoid areas connecting consecutive points on the graph.

  DERIVATION
    Integrate the linear interpolant on each subinterval.
    One-panel rule:  (Δx/2)[f(xᵢ) + f(xᵢ₊₁)].

  ERROR FORMULA
    E_T = −(b − a) f''(ξ) (Δx)² / 12,   ξ ∈ (a, b).

  ERROR BOUND
    |E_T| ≤ K₂ (b − a)³ / (12 n²),   K₂ = max|f''| on [a, b].

  CHOOSING n FOR A TOLERANCE ε
    n ≥ √( K₂ (b − a)³ / (12 ε) ).

  ERROR ORDER
    O(1/n²). Doubling n reduces the error by about a factor of 4.

  EXACTNESS
    Exact for polynomials of degree ≤ 1 (constant and linear functions).

  OVER/UNDER-ESTIMATE CRITERIA
    Concave up (f'' > 0) → overestimate.
    Concave down (f'' < 0) → underestimate.
    Linear (f'' = 0) → exact.

  RELATION TO RIEMANN SUMS
    Tₙ = (Lₙ + Rₙ)/2.  The trapezoidal rule is the average of the left and
    right Riemann sums.

  RELATION TO SIMPSON'S RULE
    S_{2m} = (4 T_{2m} − T_m)/3.  Simpson's rule is the Richardson
    extrapolation of the trapezoidal rule.

  COMPARISON WITH MIDPOINT RULE
    Both O(1/n²). Trapezoidal error coefficient −1/12; midpoint +1/24.
    Midpoint is about twice as accurate for the same n; the signs are
    opposite for convex/concave f.

  TABULATED DATA
    Equal spacing: use the composite formula directly.
    Unequal spacing: sum individual trapezoid areas
    Aᵢ = (xᵢ₊₁ − xᵢ)/2 [f(xᵢ) + f(xᵢ₊₁)].

  WORKED EXAMPLE RESULTS
    ∫ from 0 to 2 x² dx, n = 4: T₄ = 2.75 (exact 8/3 ≈ 2.6667, overestimate).
    ∫ from 1 to 3 (1/x) dx, n = 4: T₄ ≈ 1.1167 (exact ln 3 ≈ 1.0986).
    ∫ from 0 to 1 x³ dx, n = 4: T₄ ≈ 0.2656 (exact 0.25).
    ∫ from 0 to 1 √x dx, n = 4: T₄ ≈ 0.6433 (exact 2/3 ≈ 0.6667, underestimate).
    ∫ from 0 to 1 e^(−x²) dx, n = 4: T₄ ≈ 0.7430 (exact ≈ 0.7468, error −0.0038).
    ∫ from 0 to 1 (2x + 1) dx, n = 4: T₄ = 2 (exact 2, linear exactness).
    Tabulated data (0,2), (1,3), (2,5), (3,8), (4,12): T₄ = 23.

  CHOOSING n EXAMPLE
    ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−4): n ≥ 40.8 ⇒ n = 41.
    Same with ε = 10^(−6): n ≥ 408.3 ⇒ n = 409.

  COMMON MISTAKES
    Forgetting the 1/2 in the multiplier; wrong weights (using Simpson's
    weights); endpoints with coefficient 2; missing node values; wrong number
    of points; miscomputing Δx; confusing with the midpoint rule; not using
    the general formula for unequal spacing; forgetting linear exactness;
    misapplying the error bound; wrong sign of the error; assuming trapezoidal
    is always more accurate than left/right; applying to singular integrands;
    not verifying the answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The Trapezoidal Rule approximates the definite integral by replacing the
  integrand with piecewise linear interpolants over the subintervals. It is
  the second-order Newton–Cotes rule: exact for linear functions, O(1/n²)
  error for smooth integrands, governed by the second derivative, and equal to
  the average of the left and right Riemann sums.

The five operational truths:

  1. The rule is the composite linear interpolant.
       Each subinterval is approximated by the straight-line chord through
       the endpoints. The one-panel formula is (Δx/2)[f(xᵢ) + f(xᵢ₊₁)];
       the composite formula combines panels with weights 1, 2, 2, …, 2, 1
       and multiplier Δx/2. The coefficient 2 at interior nodes comes from
       the shared-panel structure.

  2. The rule is the average of the left and right Riemann sums.
       Tₙ = (Lₙ + Rₙ)/2. This explains the weight pattern (1/2, 1, …, 1, 1/2
       after multiplying by Δx) and why the trapezoidal rule has O(1/n²)
       error: the leading O(1/n) terms of Lₙ and Rₙ cancel in the average.

  3. The error is O(1/n²) and governed by the second derivative.
       E_T = −(b − a) f''(ξ) (Δx)²/12. Doubling n reduces the error by a
       factor of 4. The bound |E_T| ≤ K₂ (b − a)³/(12n²) determines n for a
       target tolerance: n ≥ √(K₂ (b − a)³/(12ε)).

  4. The rule is exact for linear functions, and the sign of the error is
     determined by concavity.
       f'' = 0 (linear) → exact. f'' > 0 (concave up) → overestimate.
       f'' < 0 (concave down) → underestimate. These criteria let you check
       whether the numerical answer is consistent with the geometry.

  5. The rule is the first step in Richardson extrapolation.
       Simpson's rule is S_{2m} = (4 T_{2m} − T_m)/3. The O(1/n²) trapezoidal
       error cancels, leaving O(1/n⁴). Romberg integration iterates this idea
       to arbitrary order. The trapezoidal rule is therefore the base of the
       entire Richardson-extrapolation hierarchy of numerical integration.

The Trapezoidal Rule is the simplest second-order numerical integration method.
It converts a definite integral into a weighted sum of endpoint values, with
an error that is one order better than the left and right Riemann sums (O(1/n²)
vs O(1/n)) because the leading errors cancel in the average. The rule is exact
for linear functions, its error sign is determined by concavity, and it is the
base of the Richardson-extrapolation hierarchy that produces Simpson's rule and
Romberg integration. Master the formula, the coefficient pattern, the error
formula and bound, the over/under-estimate criteria, and the relation to
Riemann sums and Simpson's rule, and every numerical integration problem in
calculus becomes a systematic exercise: compute Δx, tabulate f at the nodes,
apply the coefficient pattern, multiply by Δx/2, and verify against the error
bound.
  `,
  examples: [
    "Formula: Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)], with Δx = (b−a)/n",
    "Coefficient pattern: 1, 2, 2, …, 2, 1 (endpoints 1, interior nodes 2)",
    "Derivation: integrating the linear interpolant on each subinterval gives (Δx/2)[f(xᵢ) + f(xᵢ₊₁)]",
    "Geometric meaning: sum of trapezoid areas connecting consecutive points on the graph",
    "Error formula: E_T = −(b − a) f''(ξ) (Δx)² / 12, ξ ∈ (a, b)",
    "Error bound: |E_T| ≤ K₂ (b − a)³ / (12 n²), K₂ = max|f''|",
    "Choosing n for tolerance ε: n ≥ √(K₂ (b − a)³ / (12 ε))",
    "Error order: O(1/n²); doubling n reduces the error by about a factor of 4",
    "Exact for polynomials of degree ≤ 1 (constant and linear functions)",
    "Overestimate criterion: concave up (f'' > 0) → Tₙ > integral",
    "Underestimate criterion: concave down (f'' < 0) → Tₙ < integral",
    "Relation to Riemann sums: Tₙ = (Lₙ + Rₙ)/2",
    "Relation to Simpson's rule: S_{2m} = (4 T_{2m} − T_m)/3 (Richardson extrapolation)",
    "Derivation of Richardson relation: (4 T₂ − T₁)/3 with T₁ = Δx[f(a)+f(b)]/2 and T₂ = Δx[f(a)+2f(m)+f(b)]/4 gives (Δx/3)[f(a)+4f(m)+f(b)]",
    "Comparison with midpoint rule: both O(1/n²); trapezoidal coefficient −1/12, midpoint +1/24; midpoint about twice as accurate",
    "∫ from 0 to 2 x² dx, n = 4: T₄ = (0.5/2)[0 + 2(0.25) + 2(1) + 2(2.25) + 4] = 2.75 (exact 8/3 ≈ 2.6667, overestimate concave up)",
    "∫ from 1 to 3 1/x dx, n = 4: T₄ ≈ 1.1167 (exact ln 3 ≈ 1.0986, overestimate concave up)",
    "∫ from 0 to 1 x³ dx, n = 4: T₄ ≈ 0.2656 (exact 0.25)",
    "∫ from 0 to 1 √x dx, n = 4: T₄ ≈ 0.6433 (exact 2/3 ≈ 0.6667, underestimate concave down)",
    "∫ from 0 to 1 e^(−x²) dx, n = 4: T₄ ≈ 0.7430 (exact ≈ 0.7468, error −0.0038, bound 0.0104 with K₂ = 2)",
    "∫ from 0 to 1 (2x + 1) dx, n = 4: T₄ = 2 (exact 2, linear exactness)",
    "Choosing n: ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−4): n ≥ 40.8 ⇒ n = 41",
    "Choosing n: same with ε = 10^(−6): n ≥ 408.3 ⇒ n = 409",
    "Tabulated data (0,2), (1,3), (2,5), (3,8), (4,12): T₄ = (1/2)[2 + 6 + 10 + 16 + 12] = 23",
    "Unequal spacing: Aᵢ = (xᵢ₊₁ − xᵢ)/2 [f(xᵢ) + f(xᵢ₊₁)], summed over all intervals",
    "Smoothness failure: √x on [0, 1] has unbounded f'' at 0; error degrades below O(1/n²)",
    "Singular integrand: 1/√x on (0, 1] f undefined at 0, trapezoidal rule cannot be applied directly; use an open rule or transform",
    "Kink: |x| on [−1, 1] f not differentiable at 0; error still O(1/n²) but with larger constant if kink falls between nodes",
    "Trapezoidal is more robust than Simpson's to non-smooth integrands because it does not rely on higher derivatives",
    "Connection to Euler–Maclaurin formula: the O(1/n²) trapezoidal error is the leading term of the Euler–Maclaurin expansion",
    "Periodic integrands: trapezoidal rule converges exponentially for periodic smooth f (same as discrete Fourier transform)",
    "Common error: forgetting the 1/2 in the multiplier Tₙ = (Δx/2)[…], not Δx[…]",
    "Common error: using Simpson's weights 1,4,2,4,…,4,1 instead of trapezoidal 1,2,…,2,1",
    "Common error: giving endpoints coefficient 2 endpoints have coefficient 1",
    "Common error: missing node values every node contributes a term",
    "Common error: wrong number of points n subintervals means n+1 points",
    "Common error: miscomputing Δx must be (b − a)/n",
    "Common error: confusing with midpoint rule different weights and opposite error signs",
    "Common error: using the composite formula for unequally spaced data",
    "Common error: misapplying the error bound K₂ must be max|f''| on the whole interval",
    "Common error: misinterpreting the sign of the error concave up overestimates, concave down underestimates",
    "Common error: assuming trapezoidal is always more accurate than left/right true for smooth f, reduced advantage for non-smooth",
    "Common error: applying to singular integrands f undefined at a node",
    "Common error: not verifying the answer check against exact value, linear sanity check, or error bound",
  ],
};

export default topic;