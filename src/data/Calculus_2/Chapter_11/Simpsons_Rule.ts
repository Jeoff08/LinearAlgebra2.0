// filename: simpsons-rule-calculus.ts

const topic = {
  id: "simpsons-rule-calculus",
  title: "Simpson's Rule A Calculus Perspective",
  summary:
    "Simpson's Rule approximates a definite integral by replacing the integrand with piecewise quadratic interpolants over pairs of subintervals. In calculus it is the composite Newton–Cotes rule of order 4: Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 4f(xₙ₋₁) + f(xₙ)] with n even, error O(1/n⁴) governed by the fourth derivative, and exactness for every polynomial of degree ≤ 3. This treatment develops the derivation from quadratic interpolation, the coefficient pattern, the even-n requirement, the error formula and bound, the choice of n for a target tolerance, the exactness-for-cubics property, the connection to the trapezoidal rule and Romberg extrapolation, the behaviour on nonsmooth integrands, and the standard pitfalls.",
  details: `
Simpson's Rule approximates the definite integral

  ∫ from a to b f(x) dx

by replacing the integrand with piecewise quadratic interpolants over pairs of subintervals. It is the composite Newton–Cotes rule of order 4: for n even subintervals of width Δx = (b − a)/n,

  Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)].

The rule is exact for every polynomial of degree ≤ 3, has error O(1/n⁴) for smooth integrands, and is the standard high-accuracy numerical integration method of elementary calculus.

  • Formula:          Sₙ = (Δx/3) Σ wᵢ f(xᵢ),  wᵢ = 1, 4, 2, 4, 2, …, 4, 1.
  • Requirement:      n even (subintervals paired).
  • Error order:      O(1/n⁴) for smooth f.
  • Error bound:      |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴),  K₄ = max|f⁽⁴⁾|.
  • Exactness:        exact for polynomials of degree ≤ 3.
  • Relation:         Sₙ = (4 Tₙ − T_{n/2}) / 3 (Richardson extrapolation of trapezoidal).
  • Data:             works directly on tabulated values (no formula needed).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DERIVATION QUADRATIC INTERPOLATION ON PAIRS OF SUBINTERVALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simpson's Rule is derived by fitting a parabola through three consecutive points (x₀, f₀), (x₁, f₁), (x₂, f₂) and integrating the parabola exactly. The parabola is the Lagrange interpolant of degree 2 through the three points:

  p(x) = f₀ · L₀(x) + f₁ · L₁(x) + f₂ · L₂(x),

where Lᵢ are the Lagrange basis polynomials:

  L₀(x) = (x − x₁)(x − x₂) / [(x₀ − x₁)(x₀ − x₂)],
  L₁(x) = (x − x₀)(x − x₂) / [(x₁ − x₀)(x₁ − x₂)],
  L₂(x) = (x − x₀)(x − x₁) / [(x₂ − x₀)(x₂ − x₁)].

Integrating p(x) over [x₀, x₂] with equal subintervals (x₁ − x₀ = x₂ − x₁ = Δx) gives:

  ∫ from x₀ to x₂ p(x) dx = (Δx/3) [f₀ + 4f₁ + f₂].

This is the **one-panel Simpson's Rule**. The weights (1, 4, 1) come from integrating the Lagrange basis polynomials:

  ∫ from x₀ to x₂ L₀(x) dx = Δx/3,
  ∫ from x₀ to x₂ L₁(x) dx = 4Δx/3,
  ∫ from x₀ to x₂ L₂(x) dx = Δx/3.

The **composite Simpson's Rule** applies this formula to each pair of subintervals. For n = 2m subintervals, the sum of the m panel contributions is:

  Sₙ = (Δx/3) [f₀ + 4f₁ + 2f₂ + 4f₃ + 2f₄ + … + 4f_{2m−1} + f_{2m}].

The interior even-indexed points (f₂, f₄, …, f_{2m−2}) are counted twice once from each adjacent panel which is why their coefficient is 2. The odd-indexed points (f₁, f₃, …, f_{2m−1}) appear once each with coefficient 4. The endpoints (f₀, f_{2m}) appear once each with coefficient 1.

The derivation also explains why n must be even: the panels are pairs of subintervals, so the total number of subintervals must be even.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE COEFFICIENT PATTERN 1, 4, 2, 4, 2, …, 4, 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The coefficient pattern is determined by the panel structure:

  • Endpoints (x₀, xₙ):             weight 1  (each appears in one panel).
  • Odd-indexed interior points:    weight 4  (midpoint of a panel).
  • Even-indexed interior points:   weight 2  (shared between two panels).

For n = 2:   weights 1, 4, 1.
For n = 4:   weights 1, 4, 2, 4, 1.
For n = 6:   weights 1, 4, 2, 4, 2, 4, 1.
For n = 8:   weights 1, 4, 2, 4, 2, 4, 2, 4, 1.

The coefficients sum to 3n/2 + 1 (for n even), which is the factor by which a constant function's value is multiplied (after dividing by the 1/3 in the formula) to recover the integral of the constant. For a constant f = c:

  Sₙ = (Δx/3) · c · (3n/2 + 1)  wait, let's compute: the weights sum to
  1 + 4 + 2 + 4 + 2 + … + 4 + 1 = 3n/2 + 1 for n even? Let me check:
  For n = 2: 1 + 4 + 1 = 6 = 3(2)/2 + 3? Hmm, that's 6, not 3(2)/2+1 = 4.
  Let me recompute: for n = 2, weights are (1, 4, 1), sum = 6.
  For n = 4: weights are (1, 4, 2, 4, 1), sum = 12.
  For n = 6: weights are (1, 4, 2, 4, 2, 4, 1), sum = 18.
  So the sum is 3n for n ≥ 2. For a constant f = c:
    Sₙ = (Δx/3) · c · 3n = (Δx/3) · c · 3n = c · Δx · n = c(b − a).
  Correct: the integral of a constant is c(b − a), and the rule reproduces this exactly.

For the general constant-sum check: the weights sum to 3n, so a constant function is integrated exactly:

  Sₙ(c) = (Δx/3) · c · 3n = c · Δx · n = c(b − a) = ∫ from a to b c dx.

The coefficient pattern therefore has the right total to integrate constants exactly. The additional structure weights 4 at odd nodes, 2 at even interior nodes makes the rule exact for cubics as well (see §6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE EVEN-n REQUIREMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simpson's Rule requires n even for two reasons:

  • STRUCTURAL:  each panel covers two subintervals (three points). The total
    number of subintervals must be a sum of pairs, so n must be even.

  • COEFFICIENT PATTERN:  the pattern 1, 4, 2, 4, 2, …, 4, 1 requires the last
    point to have coefficient 1. For odd n, the last point would fall on an
    "odd" position and would need coefficient 4 or 2, contradicting the
    formula.

When n is odd, the standard composite Simpson's Rule cannot be applied to the whole interval. Options:

  • Use n+1 (or n−1) subintervals but the subinterval width Δx changes.
  • Apply Simpson's Rule to the first n−1 subintervals and the Trapezoidal
    Rule to the last subinterval. This is the standard composite-Simpson-with-
    trapezoidal-endpoint approach; it has error O(1/n⁴) in the Simpson part
    and O(1/n²) in the trapezoidal part, so the overall error is O(1/n²).
  • Use the 3/8 rule (Simpson's 3/8 rule, a different composite rule that
    requires n divisible by 3) for the appropriate number of subintervals.

The most common textbook approach is to specify n even in the problem. If the problem gives an odd n, the problem is either testing the recognition of the even-n requirement, or it expects one of the hybrid approaches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLES POLYNOMIAL INTEGRANDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 ∫ from 0 to 2 x² dx with n = 2:

  Δx = (2 − 0)/2 = 1.
  x₀ = 0, x₁ = 1, x₂ = 2.
  f(0) = 0, f(1) = 1, f(2) = 4.
  S₂ = (1/3)[0 + 4(1) + 4] = 8/3.
  Exact: 8/3. Exact! (Because f = x² is a quadratic.)

Problem 2 ∫ from 0 to 2 x² dx with n = 4:

  Δx = 0.5.
  x₀ = 0, x₁ = 0.5, x₂ = 1, x₃ = 1.5, x₄ = 2.
  f = 0, 0.25, 1, 2.25, 4.
  S₄ = (0.5/3)[0 + 4(0.25) + 2(1) + 4(2.25) + 4]
     = (1/6)[0 + 1 + 2 + 9 + 4] = 16/6 = 8/3.
  Exact: 8/3. Exact! (Same quadratic; Simpson is exact regardless of n.)

Problem 3 ∫ from 0 to 2 x³ dx with n = 2:

  Δx = 1.
  f(0) = 0, f(1) = 1, f(2) = 8.
  S₂ = (1/3)[0 + 4(1) + 8] = 12/3 = 4.
  Exact: [x⁴/4] from 0 to 2 = 4. Exact! (Because Simpson's Rule is exact
  for cubics see §6.)

Problem 4 ∫ from 0 to 2 x³ dx with n = 4:

  Δx = 0.5.
  f(0) = 0, f(0.5) = 0.125, f(1) = 1, f(1.5) = 3.375, f(2) = 8.
  S₄ = (0.5/3)[0 + 4(0.125) + 2(1) + 4(3.375) + 8]
     = (1/6)[0 + 0.5 + 2 + 13.5 + 8]
     = 24/6 = 4.
  Exact: 4. Exact!

Problem 5 ∫ from 0 to 1 x⁴ dx with n = 2:

  Δx = 0.5.
  f(0) = 0, f(0.5) = 1/16 = 0.0625, f(1) = 1.
  S₂ = (0.5/3)[0 + 4(0.0625) + 1] = (1/6)[0.25 + 1] = 1.25/6 ≈ 0.20833.
  Exact: [x⁵/5] from 0 to 1 = 0.2.
  Error: +0.00833. Simpson's Rule is not exact for quartics (degree 4),
  as expected.

Problem 6 ∫ from 0 to 1 x⁴ dx with n = 4:

  Δx = 0.25.
  f(0) = 0, f(0.25) = 1/256 ≈ 0.00391, f(0.5) = 1/16 = 0.0625, f(0.75) = 81/256 ≈ 0.31641, f(1) = 1.
  S₄ = (0.25/3)[0 + 4(0.00391) + 2(0.0625) + 4(0.31641) + 1]
     ≈ (1/12)[0 + 0.01564 + 0.125 + 1.26563 + 1]
     ≈ (1/12)(2.40627) ≈ 0.20052.
  Exact: 0.2.
  Error: +0.00052. The error decreased by a factor of about 16 when n was
  doubled (0.00833/0.00052 ≈ 16), consistent with the O(1/n⁴) error order.

Problem 7 ∫ from 0 to 1 x⁵ dx with n = 4:

  Δx = 0.25.
  f(0) = 0, f(0.25) = 1/1024 ≈ 0.00098, f(0.5) = 1/32 = 0.03125,
  f(0.75) = 243/1024 ≈ 0.23730, f(1) = 1.
  S₄ = (0.25/3)[0 + 4(0.00098) + 2(0.03125) + 4(0.23730) + 1]
     ≈ (1/12)[0 + 0.00391 + 0.0625 + 0.94922 + 1]
     ≈ (1/12)(2.01563) ≈ 0.16797.
  Exact: 1/6 ≈ 0.16667.
  Error: +0.00130. Simpson's Rule is not exact for quintics.

These examples illustrate the exactness of Simpson's Rule for cubics and the
O(1/n⁴) convergence for higher-degree polynomials.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE ERROR FORMULA AND ERROR BOUND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a function f with a continuous fourth derivative on [a, b], the error of
the composite Simpson's Rule is:

  E_S = Sₙ − ∫ from a to b f(x) dx = −(b − a) f⁽⁴⁾(ξ) (Δx)⁴ / 180,

for some ξ in (a, b), where Δx = (b − a)/n and n is even.

The error bound follows immediately:

  |E_S| ≤ K₄ (b − a) (Δx)⁴ / 180 = K₄ (b − a)⁵ / (180 n⁴),

where K₄ = max|f⁽⁴⁾(x)| on [a, b].

The error is:

  • FOURTH-ORDER in Δx (hence in 1/n). Doubling n reduces the error by a factor
    of 16 (for sufficiently smooth f).
  • Governed by the FOURTH DERIVATIVE of f. When f⁽⁴⁾ = 0 (f is a polynomial of
    degree ≤ 3), the error is zero Simpson's Rule is exact.
  • An "average" of the fourth derivative via the mean value theorem: the
    point ξ is somewhere in (a, b), typically near the middle.

The derivation uses the Peano kernel theorem (a standard result in numerical
analysis) applied to the Simpson functional on one panel, then sums over the
n/2 panels.

The error can also be written in terms of the step size h = Δx:

  E_S = −(b − a) f⁽⁴⁾(ξ) h⁴ / 180.

The constants 180 and the fourth power h⁴ are the signature of Simpson's Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EXACTNESS FOR CUBICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Simpson's Rule is exact for every polynomial of degree ≤ 3. The proof has two parts:

  • For degree 0, 1, 2:  Simpson's Rule is derived from quadratic interpolation,
    so it is exact for quadratics (and hence for linear and constant functions).

  • For degree 3:  the error formula contains the fourth derivative. For a cubic,
    f⁽⁴⁾ = 0, so the error is zero. Hence Simpson's Rule is exact for cubics.

Worked example ∫ from 0 to 2 x³ dx with n = 2:

  S₂ = (1/3)[0 + 4(1) + 8] = 12/3 = 4.
  Exact: [x⁴/4] from 0 to 2 = 4. Exact.

Worked example ∫ from −1 to 1 x³ dx:

  S₂ with Δx = 1: f(−1) = −1, f(0) = 0, f(1) = 1.
  S₂ = (1/3)[−1 + 0 + 1] = 0.
  Exact: 0. Exact.

The exactness for cubics is unusual for a three-point rule (two subintervals)
and is a consequence of the symmetry of the weights (1, 4, 1). The fourth-order
term in the error expansion cancels because the basis functions' symmetry gives
a zero coefficient for the (Δx)⁵ term in the Peano kernel. This is the structural
reason Simpson's Rule achieves O(1/n⁴) rather than the O(1/n³) that would be
expected for a general three-point rule.

Simpson's Rule is NOT exact for quartics or higher. For a quartic, the error
is proportional to f⁽⁴⁾(ξ), which is nonzero in general. For a quintic, the
error involves f⁽⁴⁾(ξ) weighted by a constant that depends on the panel
structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE RELATION TO THE TRAPEZOIDAL RULE AND RICHARDSON EXTRAPOLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The composite trapezoidal rule Tₙ has error O(1/n²):

  Tₙ = (Δx/2)[f(x₀) + 2f(x₁) + 2f(x₂) + … + 2f(xₙ₋₁) + f(xₙ)].

Richardson extrapolation combines Tₙ and T_{n/2} to cancel the O(1/n²) term:

  Tₙ − ∫ = −(b − a) f''(ξ) (Δx)² / 12 + O(Δx)⁴.
  T_{n/2} − ∫ = −(b − a) f''(η) (Δx/2)² / 12 + O((Δx/2)⁴).

Forming the combination (4 T_{n/2} − Tₙ)/3 cancels the O(Δx²) term:

  (4 T_{n/2} − Tₙ)/3 = ∫ + O(Δx⁴).

This combination is exactly the composite Simpson's Rule:

  Sₙ = (4 T_{n/2} − Tₙ)/3.

So Simpson's Rule is the Richardson extrapolation of the trapezoidal rule its
fourth-order accuracy comes from cancelling the leading O(1/n²) error term of
the trapezoidal rule.

The relation can be verified directly. For n = 2, T₁ (one trapezoid) is:

  T₁ = (b − a)/2 [f(a) + f(b)].

And T₂ (two trapezoids, midpoint included) is:

  T₂ = (Δx/2)[f(a) + 2f(m) + f(b)],

where m = (a + b)/2 is the midpoint. Forming (4 T₂ − T₁)/3 gives:

  (4 T₂ − T₁)/3 = (1/3)[2Δx f(a) + 4Δx f(m) + 2Δx f(b) − (Δx f(a) + Δx f(b))]
                = (1/3)[Δx f(a) + 4Δx f(m) + Δx f(b)]
                = (Δx/3)[f(a) + 4f(m) + f(b)],

which is exactly the one-panel Simpson's Rule.

The same argument extends to the composite rule: Sₙ = (4 T_{2n} − Tₙ)/3, where
T_{2n} is the trapezoidal rule with subinterval width Δx/2 = (b − a)/(2n). The
composite Simpson's Rule therefore requires the trapezoidal rule at two
different granularities this is the structural reason for the even-n
requirement and the coefficient pattern 1, 4, 2, 4, 2, …, 4, 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE e^(−x²) WITH ERROR BOUND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Approximate ∫ from 0 to 1 e^(−x²) dx with Simpson's Rule (n = 4) and bound the error.

  Δx = 0.25.
  Nodes: 0, 0.25, 0.5, 0.75, 1.
  f(0) = 1, f(0.25) ≈ 0.93941, f(0.5) ≈ 0.77880, f(0.75) ≈ 0.56978, f(1) ≈ 0.36788.
  S₄ = (0.25/3)[1 + 4(0.93941) + 2(0.77880) + 4(0.56978) + 0.36788]
     = (1/12)[1 + 3.75764 + 1.55760 + 2.27912 + 0.36788]
     = (1/12)(8.96224)
     ≈ 0.74685.

Error bound:  f(x) = e^(−x²). The fourth derivative is
  f⁽⁴⁾(x) = (16x⁴ − 48x² + 12) e^(−x²).
On [0, 1], the maximum of |f⁽⁴⁾| occurs at x = 0: |f⁽⁴⁾(0)| = 12. So K₄ = 12.

  |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴) = 12 · 1 / (180 · 256) ≈ 0.00026.

Actual value: ∫ from 0 to 1 e^(−x²) dx ≈ 0.74682.
Actual error: 0.74685 − 0.74682 ≈ +0.00003. Well within the bound.

The error bound's conservatism is typical: the worst-case bound is larger than
the actual error because the bound uses max|f⁽⁴⁾| on the whole interval, whereas
the actual error uses f⁽⁴⁾(ξ) at a specific point ξ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CHOOSING n FOR A TARGET TOLERANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To achieve |E_S| ≤ ε, solve the error bound for n:

  K₄ (b − a)⁵ / (180 n⁴) ≤ ε
  ⇔  n⁴ ≥ K₄ (b − a)⁵ / (180 ε)
  ⇔  n ≥ ( K₄ (b − a)⁵ / (180 ε) )^(1/4).

Because n must be even, round up to the next even integer.

Worked example how many subintervals for ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−6)?

  K₄ = 12, (b − a)⁵ = 1, ε = 10^(−6).
  n⁴ ≥ 12 / (180 · 10^(−6)) = 12 / (1.8 × 10^(−4)) = 6.667 × 10⁴.
  n ≥ (6.667 × 10⁴)^(1/4) ≈ 16.06.
  Round up to even: n = 18.

  So n = 18 subintervals suffice for Simpson's Rule to guarantee error ≤ 10^(−6).
  (The actual error at n = 18 is far below 10^(−6).)

Worked example same problem with ε = 10^(−4):

  n⁴ ≥ 12 / (180 · 10^(−4)) = 12 / 0.018 = 666.67.
  n ≥ 666.67^(1/4) ≈ 5.08.
  Round up to even: n = 6.

  So n = 6 suffices for error ≤ 10^(−4).

The fourth power in the denominator makes Simpson's Rule dramatically more
efficient than the trapezoidal rule (which has n² in the denominator). For the
same tolerance, Simpson's Rule needs roughly n_trap^(1/2) subintervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SIMPSON'S RULE ON TABULATED DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because Simpson's Rule is a weighted sum of function values, it works directly on tabulated data without a formula for f.

  x     f(x)
  ───── ──────
  0     2
  1     4
  2     5
  3     7
  4     10

n = 4 subintervals (even), Δx = 1.

  S₄ = (1/3)[2 + 4(4) + 2(5) + 4(7) + 10]
     = (1/3)[2 + 16 + 10 + 28 + 10]
     = 66/3 = 22.

This is a standard application in experimental science: the data are measured at equally spaced points, and the integral (e.g., total heat, total mass, total work) is approximated by Simpson's Rule. The error bound requires an estimate of the fourth derivative, which may be available from a spline fit or from theoretical bounds.

The tabulated-data case is where numerical integration is most valuable: there is no formula, so there is no antiderivative. Simpson's Rule provides a high-accuracy integral from the data alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. NON-SMOOTH INTEGRANDS WHEN SIMPSON'S RULE LOSES ITS ADVANTAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The O(1/n⁴) error bound requires f⁽⁴⁾ to be bounded on [a, b]. When the integrand is not sufficiently smooth, the error order degrades.

  Example f(x) = √x on [0, 1]:

    f⁽⁴⁾(x) is unbounded at x = 0 (it behaves like x^(−7/2)). The standard error
    bound does not apply. Simpson's Rule still converges (because the rule is
    consistent), but the convergence rate is slower than O(1/n⁴). Empirical
    observations suggest O(1/n^(3/2)) or similar.

  Example f(x) = 1/√x on (0, 1]:

    The integrand blows up at 0. The integral is improper (convergent: ∫₀¹ x^(−1/2) dx = 2).
    Simpson's Rule applied directly to f will fail because f(0) is undefined.
    One must use an open rule (e.g., the midpoint rule) or transform the
    integral (u = √x) to make the integrand smooth.

  Example f(x) = |x| on [−1, 1]:

    f is not differentiable at 0. Simpson's Rule applied with a node at 0 sees
    a kink; the error is O(1/n²) rather than O(1/n⁴) because the integrand's
    "smoothness" is only Lipschitz, not C⁴.

For non-smooth integrands:

  • Use adaptive quadrature to place more nodes near the non-smooth point.
  • Use a change of variable to smooth the integrand (e.g., x = u²).
  • Use a low-order rule (trapezoidal) that does not rely on high-order
    derivatives.
  • Split the interval at the non-smooth point and apply Simpson's Rule
    separately on each smooth piece.

The smoothness requirement is intrinsic to the fourth-order error. Simpson's Rule is not a magic bullet for all integrands.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPARISON WITH THE TRAPEZOIDAL RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Feature              Trapezoidal Rule         Simpson's Rule
  ──────────────────── ──────────────────────── ────────────────────────────────
  Approximation        Piecewise linear         Piecewise quadratic
  Coefficients         1, 2, 2, …, 2, 1         1, 4, 2, 4, 2, …, 4, 1
  Multiplier           Δx/2                     Δx/3
  n requirement        any positive integer     n even
  Error order          O(1/n²)                  O(1/n⁴)
  Error coefficient    1/12                     1/180
  Exact for            linear (degree ≤ 1)      cubic (degree ≤ 3)
  Requires             f'' bounded              f⁽⁴⁾ bounded
  Accuracy for smooth  good                     much better
  Accuracy for kinks   moderate                 degrades to O(1/n²)

Simpson's Rule is more accurate than the trapezoidal rule for smooth integrands by a factor of O(1/n²) at the same n. For the same tolerance, Simpson's Rule needs far fewer subintervals. However, for non-smooth integrands (kinks, singularities), Simpson's Rule's advantage is reduced, and the trapezoidal rule may be competitive or even preferable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Quadratic:

  ∫ from 0 to 2 x² dx, n = 2: S₂ = (1/3)[0 + 4(1) + 4] = 8/3 (exact).

Problem 2 Cubic:

  ∫ from 0 to 2 x³ dx, n = 2: S₂ = (1/3)[0 + 4(1) + 8] = 4 (exact).

Problem 3 Quartic (not exact):

  ∫ from 0 to 1 x⁴ dx, n = 2: S₂ = (0.5/3)[0 + 4(0.0625) + 1] = 1.25/6 ≈ 0.20833 (exact 0.2, error +0.00833).

Problem 4 Quartic with larger n:

  ∫ from 0 to 1 x⁴ dx, n = 4: S₄ ≈ 0.20052 (error +0.00052, 16× smaller).

Problem 5 Non-elementary:

  ∫ from 0 to 1 e^(−x²) dx, n = 4: S₄ ≈ 0.74685 (exact ≈ 0.74682, error +0.00003).
  Error bound: 0.00026.

Problem 6 Choosing n:

  For ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−6): n ≥ (12/(180 × 10^(−6)))^(1/4) ≈ 16.06 ⇒ n = 18.

Problem 7 Tabulated data:

  Given (0, 2), (1, 4), (2, 5), (3, 7), (4, 10): S₄ = 22.

Problem 8 Trigonometric integrand:

  ∫ from 0 to π sin x dx, n = 4:
  Δx = π/4.
  f(0) = 0, f(π/4) ≈ 0.7071, f(π/2) = 1, f(3π/4) ≈ 0.7071, f(π) = 0.
  S₄ = (π/12)[0 + 4(0.7071) + 2(1) + 4(0.7071) + 0]
     = (π/12)(7.6568) ≈ 2.0046.
  Exact: 2. Error: +0.0046.

Problem 9 Exponential:

  ∫ from 0 to 1 e^x dx, n = 4:
  Δx = 0.25.
  f(0) = 1, f(0.25) ≈ 1.2840, f(0.5) ≈ 1.6487, f(0.75) ≈ 2.1170, f(1) ≈ 2.7183.
  S₄ = (0.25/3)[1 + 4(1.2840) + 2(1.6487) + 4(2.1170) + 2.7183]
     = (1/12)[1 + 5.1360 + 3.2974 + 8.4680 + 2.7183]
     = (1/12)(20.6197) ≈ 1.7183.
  Exact: e − 1 ≈ 1.7183. Error ≈ 0.

Problem 10 Simpson as Richardson extrapolation:

  For ∫ from 0 to 1 x² dx with n = 2:
  T₁ = (1/2)[0 + 1] = 0.5.
  T₂ = (0.5/2)[0 + 2(0.25) + 1] = 0.25[1.5] = 0.375.
  S₂ = (4 T₂ − T₁)/3 = (4(0.375) − 0.5)/3 = (1.5 − 0.5)/3 = 1/3. ✔
  (Exact: 1/3.)

These examples cover the full range: exact for cubics, error for quartics, non-elementary integrands, choosing n, tabulated data, trigonometric and exponential integrands, and the Richardson-extrapolation verification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using odd n.
    Simpson's Rule requires n even. If the problem gives odd n, the standard
    composite formula cannot be applied directly.

  Mistake 2: Using the trapezoidal coefficients.
    Trapezoidal: 1, 2, 2, …, 2, 1 with Δx/2.
    Simpson's: 1, 4, 2, 4, 2, …, 4, 1 with Δx/3.
    Mixing these gives the wrong answer.

  Mistake 3: Forgetting the 1/3 in the multiplier.
    Sₙ = (Δx/3)[…], not (Δx/2)[…] or Δx[…]. The 1/3 comes from integrating
    the quadratic interpolant.

  Mistake 4: Giving every interior point the same coefficient.
    The interior coefficients alternate 4, 2, 4, 2, …; they are not all
    equal.

  Mistake 5: Using the wrong number of points.
    For n subintervals, there are n + 1 points. For n = 4, there are 5 points
    (x₀, …, x₄).

  Mistake 6: Forgetting to compute f at all the nodes.
    Every node x₀, x₁, …, xₙ contributes a term. Omitting any node gives the
    wrong answer.

  Mistake 7: Miscomputing the x-values.
    xᵢ = a + iΔx for i = 0, 1, …, n. The endpoints must be a and b exactly.

  Mistake 8: Using the wrong error formula.
    |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴), with K₄ = max|f⁽⁴⁾|. Using K₂ (for the
    trapezoidal rule) or forgetting the fourth power gives the wrong bound.

  Mistake 9: Applying Simpson's Rule to a non-smooth integrand and expecting
  O(1/n⁴) accuracy.
    The O(1/n⁴) bound requires f⁽⁴⁾ bounded. For √x on [0, 1], for |x| on
    [−1, 1], or for singular integrands, the error order degrades.

  Mistake 10: Using Simpson's Rule on an integrand that is undefined at a node.
    If f blows up at x₀ or xₙ, Simpson's Rule cannot be applied directly.
    Use an open rule or transform the integral.

  Mistake 11: Confusing Simpson's Rule with the 3/8 rule.
    Simpson's 3/8 rule uses four points per panel (weights 1, 3, 3, 1) and
    requires n divisible by 3. It is a different rule with the same O(1/n⁴)
    error order.

  Mistake 12: Assuming Simpson's Rule is always more accurate than trapezoidal.
    For smooth f, Simpson's is O(1/n⁴) vs O(1/n²) Simpson's is much better.
    For non-smooth f, the advantage is reduced.

  Mistake 13: Forgetting to verify the answer.
    Check the result against the exact value (if known), against a
    quadrature-rule sanity check (for a constant or linear integrand), or
    against the error bound.

  Mistake 14: Using Simpson's Rule when the integrand is a cubic Simpson's
  is exact, but the exact integral is also easy to find by the FTC. Use the
  FTC when possible; use Simpson's when the antiderivative is unavailable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA
    Δx = (b − a)/n,  n even.
    Sₙ = (Δx/3) [f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 2f(xₙ₋₂) + 4f(xₙ₋₁) + f(xₙ)].

  COEFFICIENTS
    1, 4, 2, 4, 2, …, 4, 1.
    Endpoints: 1.  Odd interior nodes: 4.  Even interior nodes: 2.

  REQUIREMENT
    n even (subintervals paired into panels of two).

  ERROR FORMULA
    E_S = −(b − a) f⁽⁴⁾(ξ) (Δx)⁴ / 180,   ξ ∈ (a, b).

  ERROR BOUND
    |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴),   K₄ = max|f⁽⁴⁾| on [a, b].

  CHOOSING n FOR A TOLERANCE ε
    n ≥ ( K₄ (b − a)⁵ / (180 ε) )^(1/4),  rounded up to even.

  ERROR ORDER
    O(1/n⁴). Doubling n reduces the error by about a factor of 16.

  EXACTNESS
    Exact for polynomials of degree ≤ 3 (constant, linear, quadratic, cubic).

  RELATION TO TRAPEZOIDAL RULE
    Sₙ = (4 T_{n/2} − Tₙ)/3  (Richardson extrapolation).
    Simpson's Rule is the Richardson extrapolation of the trapezoidal rule;
    the O(1/n²) trapezoidal error cancels, leaving O(1/n⁴).

  WORKED EXAMPLE RESULTS
    ∫ from 0 to 2 x² dx, n = 2: S₂ = 8/3 (exact).
    ∫ from 0 to 2 x³ dx, n = 2: S₂ = 4 (exact).
    ∫ from 0 to 1 x⁴ dx, n = 2: S₂ ≈ 0.20833 (exact 0.2, error +0.00833).
    ∫ from 0 to 1 x⁴ dx, n = 4: S₄ ≈ 0.20052 (error +0.00052).
    ∫ from 0 to 1 e^(−x²) dx, n = 4: S₄ ≈ 0.74685 (exact ≈ 0.74682, error +0.00003, bound 0.00026).
    ∫ from 0 to π sin x dx, n = 4: S₄ ≈ 2.0046 (exact 2, error +0.0046).
    ∫ from 0 to 1 e^x dx, n = 4: S₄ ≈ 1.7183 (exact e − 1 ≈ 1.7183, error ≈ 0).
    Tabulated data (0,2), (1,4), (2,5), (3,7), (4,10): S₄ = 22.

  CHOOSING n EXAMPLE
    ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−6): n ≥ 16.06 ⇒ n = 18.
    ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−4): n ≥ 5.08 ⇒ n = 6.

  COMPARISON
    Trapezoidal: coefficients 1, 2, …, 2, 1; multiplier Δx/2; n any positive
    integer; error O(1/n²); exact for linear.
    Simpson's: coefficients 1, 4, 2, 4, …, 4, 1; multiplier Δx/3; n even;
    error O(1/n⁴); exact for cubics.

  COMMON MISTAKES
    Odd n; wrong coefficients; missing 1/3; uniform interior coefficients;
    wrong number of points; missing node values; wrong error formula;
    nonsmooth integrand; undefined integrand at a node; confusing with 3/8 rule;
    assuming Simpson's is always more accurate; forgetting to verify; using
    Simpson's when the FTC suffices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Simpson's Rule approximates the definite integral by replacing the integrand
  with piecewise quadratic interpolants over pairs of subintervals. It is the
  fourth-order Newton–Cotes rule: exact for cubics, O(1/n⁴) error for smooth
  integrands, governed by the fourth derivative, and equivalent to the
  Richardson extrapolation of the trapezoidal rule.

The five operational truths:

  1. The rule is the composite quadratic interpolant.
       Each panel of two subintervals is approximated by a parabola through
       three points. The one-panel formula is (Δx/3)[f₀ + 4f₁ + f₂]; the
       composite formula combines panels with the pattern 1, 4, 2, 4, 2, …, 4, 1.
       The coefficient 4 at odd interior nodes and 2 at even interior nodes
       come from the shared-panel structure.

  2. n must be even.
       Each panel covers two subintervals; the composite rule sums over panels.
       If n is odd, the standard composite formula cannot be applied to the
       whole interval. Use n even, or a hybrid rule.

  3. The error is O(1/n⁴) and governed by the fourth derivative.
       E_S = −(b − a) f⁽⁴⁾(ξ) (Δx)⁴/180. Doubling n reduces the error by
       about a factor of 16. The bound |E_S| ≤ K₄ (b − a)⁵/(180 n⁴) determines
       n for a target tolerance: n ≥ (K₄ (b − a)⁵/(180 ε))^(1/4).

  4. The rule is exact for polynomials of degree ≤ 3.
       Exactness for constants (weights sum to 3n), linear (symmetry), quadratic
       (derived from quadratic interpolant), and cubic (f⁽⁴⁾ = 0). Not exact
       for quartics or higher. This exactness-for-cubics property is unusual
       for a three-point rule and is the source of the fourth-order accuracy.

  5. The rule is the Richardson extrapolation of the trapezoidal rule.
       Sₙ = (4 T_{n/2} − Tₙ)/3. The O(1/n²) trapezoidal error cancels, leaving
       the O(1/n⁴) term. This connects Simpson's Rule to the general theory of
       Richardson extrapolation and Romberg integration, and it explains the
       coefficient pattern structurally.

Simpson's Rule is the standard high-accuracy numerical integration method of
elementary calculus. It converts a definite integral with no elementary
antiderivative into a weighted sum of function values, with a fourth-order
error that is orders of magnitude smaller than the trapezoidal rule for the
same number of subintervals. Master the formula, the even-n requirement, the
error bound, the exactness for cubics, and the connection to the trapezoidal
rule, and every numerical integration problem in calculus becomes a systematic
exercise: compute Δx, tabulate f at the nodes, apply the coefficient pattern,
multiply by Δx/3, and verify against the error bound.
  `,
  examples: [
    "Formula: Sₙ = (Δx/3)[f(x₀) + 4f(x₁) + 2f(x₂) + 4f(x₃) + … + 4f(xₙ₋₁) + f(xₙ)], with Δx = (b−a)/n and n even",
    "Coefficient pattern: 1, 4, 2, 4, 2, …, 4, 1 (endpoints 1, odd interior nodes 4, even interior nodes 2)",
    "Derivation: integrating the quadratic interpolant through three points gives weights (1, 4, 1) times Δx/3",
    "n must be even: each panel covers two subintervals",
    "Error formula: E_S = −(b − a) f⁽⁴⁾(ξ) (Δx)⁴ / 180",
    "Error bound: |E_S| ≤ K₄ (b − a)⁵ / (180 n⁴), K₄ = max|f⁽⁴⁾|",
    "Choosing n: n ≥ (K₄ (b − a)⁵ / (180 ε))^(1/4), rounded up to even",
    "Error order: O(1/n⁴); doubling n reduces the error by about a factor of 16",
    "Exact for polynomials of degree ≤ 3 (constant, linear, quadratic, cubic)",
    "Not exact for quartics or higher",
    "Richardson extrapolation: Sₙ = (4 T_{n/2} − Tₙ)/3; Simpson's Rule is the trapezoidal rule's first extrapolation",
    "Verification: (4 T₂ − T₁)/3 with T₁ = Δx[f(a)+f(b)]/2 and T₂ = Δx[f(a)+2f(m)+f(b)]/4 gives (Δx/3)[f(a)+4f(m)+f(b)]",
    "∫ from 0 to 2 x² dx, n = 2: S₂ = (1/3)[0 + 4(1) + 4] = 8/3 (exact)",
    "∫ from 0 to 2 x² dx, n = 4: S₄ = (0.5/3)[0 + 4(0.25) + 2(1) + 4(2.25) + 4] = 8/3 (exact)",
    "∫ from 0 to 2 x³ dx, n = 2: S₂ = (1/3)[0 + 4(1) + 8] = 4 (exact cubic exactness)",
    "∫ from 0 to 1 x⁴ dx, n = 2: S₂ = (0.5/3)[0 + 4(0.0625) + 1] ≈ 0.20833 (exact 0.2, error +0.00833)",
    "∫ from 0 to 1 x⁴ dx, n = 4: S₄ ≈ 0.20052 (error +0.00052, 16× smaller)",
    "∫ from 0 to 1 e^(−x²) dx, n = 4: S₄ ≈ 0.74685 (exact ≈ 0.74682, error +0.00003, bound 0.00026 with K₄ = 12)",
    "∫ from 0 to π sin x dx, n = 4: S₄ ≈ 2.0046 (exact 2, error +0.0046)",
    "∫ from 0 to 1 e^x dx, n = 4: S₄ ≈ 1.7183 (exact e−1 ≈ 1.7183, error ≈ 0)",
    "Tabulated data (0,2), (1,4), (2,5), (3,7), (4,10): S₄ = (1/3)[2 + 16 + 10 + 28 + 10] = 22",
    "Choosing n: ∫ from 0 to 1 e^(−x²) dx with ε = 10^(−6): n ≥ (12/(180×10^(−6)))^(1/4) ≈ 16.06 ⇒ n = 18",
    "Choosing n: same with ε = 10^(−4): n ≥ 5.08 ⇒ n = 6",
    "Smoothness failure: √x on [0, 1] has unbounded f⁽⁴⁾ at 0; error degrades below O(1/n⁴)",
    "Singular integrand: 1/√x on (0, 1] f undefined at 0, Simpson's Rule cannot be applied directly; use an open rule or transform u = √x",
    "Kink: |x| on [−1, 1] f not differentiable at 0; error degrades to O(1/n²)",
    "Comparison: trapezoidal coefficients 1,2,…,2,1 with Δx/2, n any positive integer, error O(1/n²), exact for linear",
    "Comparison: Simpson's coefficients 1,4,2,4,…,4,1 with Δx/3, n even, error O(1/n⁴), exact for cubics",
    "Common error: using odd n requires n even",
    "Common error: using trapezoidal coefficients 1,2,…,2,1 instead of Simpson's 1,4,2,4,…,4,1",
    "Common error: forgetting the 1/3 multiplier Sₙ = (Δx/3)[…], not Δx[…] or (Δx/2)[…]",
    "Common error: uniform interior coefficients interior coefficients alternate 4, 2, 4, 2, …",
    "Common error: wrong number of points n subintervals means n+1 points",
    "Common error: forgetting to compute f at all nodes every node contributes a term",
    "Common error: using the wrong error formula K₄ (b−a)⁵/(180n⁴), not K₂ (b−a)³/(12n²)",
    "Common error: applying Simpson's Rule to a nonsmooth integrand and expecting O(1/n⁴)",
    "Common error: confusing Simpson's Rule with the 3/8 rule weights 1,3,3,1 with Δx·3/8, n divisible by 3",
    "Common error: assuming Simpson's Rule is always more accurate than trapezoidal for non-smooth f, the advantage is reduced",
  ],
};

export default topic;