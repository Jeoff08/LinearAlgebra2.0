// filename: the-definite-integral-calculus.ts

const topic = {
  id: "the-definite-integral-calculus",
  title: "The Definite Integral A Calculus Perspective",
  summary:
    "The definite integral ∫ from a to b f(x) dx is the limit of Riemann sums over partitions of [a, b]. In calculus it is the central object of integral calculus: the definition via Riemann sums makes the integral rigorous, the Fundamental Theorem of Calculus makes it computable, the signed-area interpretation makes it meaningful in applications, the properties (linearity, additivity, reversal, comparison, boundedness, symmetry) make it manipulable, and the numerical integration rules make it approximable when no antiderivative exists. This treatment develops the definition, the existence theorem for continuous functions, both parts of the FTC, the signed-vs-geometric distinction, the algebraic and order properties, the evaluation procedure, the applications (area, displacement, work, accumulated change), the numerical methods, the improper-integral preview, and the standard pitfalls.",
  details: `
The definite integral of a function f over an interval [a, b] is written

  ∫ from a to b f(x) dx,

where a is the lower limit, b is the upper limit, f(x) is the integrand, and dx indicates that x is the variable of integration. The integral represents the net accumulation of f over [a, b] signed area under the graph, or accumulated change when f is a rate of change. It is defined as the limit of Riemann sums as the partition becomes infinitely fine, and it is evaluated in practice by the Fundamental Theorem of Calculus.

  • Definition:      ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx.
  • Existence:       the limit exists whenever f is continuous (or Riemann integrable).
  • FTC Part 1:      d/dx ∫ from a to x f(t) dt = f(x).
  • FTC Part 2:      ∫ from a to b f(x) dx = F(b) − F(a),   F' = f.
  • Signed area:     the integral is signed; geometric area is ∫ |f|.
  • Properties:      linearity, additivity, reversal, comparison, boundedness, symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE PARTS OF THE NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ∫           the integral sign, meaning "accumulate"
  a           the lower limit of integration
  b           the upper limit of integration
  f(x)        the integrand (the function being accumulated)
  dx          the differential of the integration variable

The whole expression ∫ from a to b f(x) dx is read "the integral from a to b of f of x, dx." The dummy variable x can be renamed:

  ∫ from a to b f(x) dx = ∫ from a to b f(t) dt = ∫ from a to b f(u) du.

The result is a number (for a definite integral), independent of the choice of dummy variable. This is the fundamental distinction from the indefinite integral ∫ f(x) dx, which is a family of functions.

The number produced by the definite integral is the *net signed accumulation* of f over [a, b]:

  • Positive where f(x) > 0.
  • Negative where f(x) < 0.
  • Zero where f(x) = 0.

The sign is essential: the definite integral is not the same as the geometric area (see §5).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DEFINITION VIA RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Partition [a, b] into n subintervals with endpoints

  a = x₀ < x₁ < x₂ < … < xₙ = b.

Let Δxᵢ = xᵢ − xᵢ₋₁ be the width of the i-th subinterval, and choose a sample point xᵢ* in [xᵢ₋₁, xᵢ]. The Riemann sum is

  S = Σ from i=1 to n f(xᵢ*) Δxᵢ.

Each term is the signed area of a rectangle of height f(xᵢ*) and width Δxᵢ. The sum approximates the net accumulation of f over [a, b].

The definite integral is the limit of Riemann sums as the partition becomes fine:

  ∫ from a to b f(x) dx = lim(max Δxᵢ → 0) Σ from i=1 to n f(xᵢ*) Δxᵢ,

provided the limit exists and is independent of the partition and the sample-point choices.

For equal subintervals (Δx = (b − a)/n) the definition becomes the familiar

  ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx.

The sample point xᵢ* can be chosen as the left endpoint (left Riemann sum), the right endpoint (right Riemann sum), the midpoint (midpoint Riemann sum), or any point in the subinterval. For continuous f, all choices give the same limit the definite integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXISTENCE WHEN THE INTEGRAL EXISTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral exists (f is *Riemann integrable*) when the limit of Riemann sums exists. Two sufficient conditions:

  • CONTINUITY: every continuous function on [a, b] is Riemann integrable.
    (Proved by the uniform continuity of f on a closed interval: the gap
    between the upper and lower sums shrinks to zero as the partition becomes
    fine.)

  • BOUNDED WITH FINITELY MANY DISCONTINUITIES: a bounded function with
    finitely many jump discontinuities on [a, b] is Riemann integrable.

The integral may fail to exist for functions with infinitely many discontinuities dense in the interval. For example, the Dirichlet function (1 on rationals, 0 on irrationals) is not Riemann integrable on any interval, because every subinterval contains both rationals and irrationals, so the lower sum is 0 and the upper sum is (b − a) regardless of the partition.

In elementary calculus, the functions encountered polynomials, rationals on their domains, exponentials, logarithms, trigonometric and inverse trigonometric functions are continuous on their intervals of integration, so the integral always exists. The continuity hypothesis is what guarantees that both the Riemann-sum limit and the FTC apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE FUNDAMENTAL THEOREM OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The FTC connects the definition (Riemann sums) to computation (antiderivatives):

  PART 1 (the accumulation function):
    If f is continuous on [a, b], then F(x) = ∫ from a to x f(t) dt is
    differentiable on (a, b), and F'(x) = f(x).

  PART 2 (the evaluation theorem):
    If f is continuous on [a, b] and F is any antiderivative of f (F' = f),
    then ∫ from a to b f(x) dx = F(b) − F(a).

Part 1 says the accumulation function is an antiderivative. It is the bridge from the Riemann-sum definition to differentiation. Part 2 says any antiderivative evaluates the definite integral. It is the bridge from antiderivatives to the definite integral.

The two parts together are the precise statement that differentiation and integration are inverse operations. They are also the reason the definite integral is computable: Part 2 reduces the limit of Riemann sums to an endpoint difference of an antiderivative.

Worked example FTC Part 2:

  ∫ from 1 to 3 x² dx = [x³/3] from 1 to 3 = 27/3 − 1/3 = 26/3.

  ∫ from 0 to π/2 cos x dx = [sin x] from 0 to π/2 = 1.

  ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1.

  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

Each is a three-step procedure: find an antiderivative, evaluate at the upper limit, evaluate at the lower limit, subtract. The result is a number the net signed accumulation of f over the interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. SIGNED AREA VERSUS GEOMETRIC AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is the *signed* accumulation:

  ∫ from a to b f(x) dx = (positive contributions above the axis)
                          − (negative contributions below the axis).

Geometric area is the *unsigned* accumulation:

  Area = ∫ from a to b |f(x)| dx.

If f ≥ 0 on [a, b], the signed integral equals the geometric area:

  ∫ from a to b f(x) dx = Area.

If f changes sign on [a, b], the signed integral and the geometric area differ:

  Signed integral:  ∫ from a to b f(x) dx.
  Geometric area:   ∫ from a to b |f(x)| dx (split at the zeros of f).

Worked example f(x) = x on [−1, 1]:

  Signed:    ∫ from −1 to 1 x dx = 0 (the two regions cancel).
  Geometric: ∫ from −1 to 1 |x| dx = 1 (the two triangles add).

  The signed integral is 0; the geometric area is 1.

Worked example f(x) = x² − 1 on [−2, 2]:

  Zeros at x = ±1.
  Signed:    ∫ from −2 to 2 (x² − 1) dx = 4/3.
  Geometric: |∫ from −2 to −1| + |∫ from −1 to 1| + |∫ from 1 to 2|
           = |2/3| + |−4/3| + |2/3| = 8/3.

The additivity property is what makes the split-and-absolute-value procedure
rigorous: split at the zeros, take the absolute value of each piece, and sum.

Always check which quantity the problem is asking for. "Find the integral" or
"find the net change" wants the signed integral. "Find the area bounded by the
curve and the x-axis" wants the geometric area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE ALGEBRAIC AND ORDER PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral satisfies the following structural properties:

  ORIENTATION
    Zero width:  ∫ from a to a f = 0.
    Reversal:    ∫ from b to a f = −∫ from a to b f.

  ADDITIVITY
    For any c:
      ∫ from a to b f = ∫ from a to c f + ∫ from c to b f.

  LINEARITY
    Constant multiple: ∫ from a to b c·f = c·∫ from a to b f.
    Sum:               ∫ from a to b (f + g) = ∫ f + ∫ g.
    Difference:        ∫ from a to b (f − g) = ∫ f − ∫ g.
    General:           ∫ from a to b (αf + βg) = α∫ f + β∫ g.

  CONSTANT
    ∫ from a to b c dx = c(b − a).

  ORDER
    Comparison:  f ≥ g on [a, b]  ⇒  ∫ f ≥ ∫ g.
    Positivity:  f ≥ 0 on [a, b]  ⇒  ∫ f ≥ 0.
    Negativity:  f ≤ 0 on [a, b]  ⇒  ∫ f ≤ 0.
    Boundedness: m ≤ f ≤ M on [a, b]  ⇒  m(b − a) ≤ ∫ f ≤ M(b − a).
    Absolute value: |∫ f| ≤ ∫ |f|.

  SYMMETRY
    Even: f(−x) = f(x)  ⇒  ∫ from −a to a f = 2∫ from 0 to a f.
    Odd:  f(−x) = −f(x) ⇒  ∫ from −a to a f = 0.

These properties are the discrete-sum properties taken to the limit (or, equivalently, the FTC endpoint-difference properties). They make the integral computable and interpretable:

  • Additivity is what allows splitting at discontinuities, zeros, and crossings.
  • Linearity is what allows term-by-term integration of sums and constant multiples.
  • Order properties are what make integral estimates, bounds, and inequalities valid.
  • Symmetry shortcuts reduce half-integrals and zero-integrals.

Worked example linearity:

  ∫ from 0 to 2 (3x² + 4x − 5) dx
    = 3∫ from 0 to 2 x² dx + 4∫ from 0 to 2 x dx − 5∫ from 0 to 2 1 dx
    = 3(8/3) + 4(2) − 5(2)
    = 8 + 8 − 10 = 6.

Worked example symmetry:

  ∫ from −3 to 3 x² dx = 2∫ from 0 to 3 x² dx = 2(9) = 18.  (Even.)
  ∫ from −2 to 2 x³ dx = 0.                                  (Odd.)

Worked example comparison:

  x² + 2 ≥ x² on [0, 3]  ⇒  ∫ from 0 to 3 (x² + 2) dx ≥ ∫ from 0 to 3 x² dx.
  Check: 15 ≥ 9. ✔

Worked example boundedness:

  2 ≤ f(x) ≤ 5 on [1, 4]  ⇒  6 ≤ ∫ from 1 to 4 f dx ≤ 15.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE EVALUATION PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard procedure for evaluating ∫ from a to b f(x) dx:

  Step 1 Identify the integrand and the limits.
            Is the integrand continuous on [a, b]? (If not, split at the
            discontinuities.)

  Step 2 Find an antiderivative F of f.
            (Power rule, exponential rule, trigonometric rules, substitution,
            integration by parts, partial fractions, etc.)

  Step 3 Evaluate F at the upper limit: F(b).
  Step 4 Evaluate F at the lower limit: F(a).
  Step 5 Subtract: F(b) − F(a).

The constant of integration is omitted because it cancels:

  [F(x) + C] from a to b = (F(b) + C) − (F(a) + C) = F(b) − F(a).

Worked example polynomial:

  ∫ from 1 to 4 (3x² + 2x) dx = [x³ + x²] from 1 to 4 = (64 + 16) − (1 + 1) = 78.

Worked example exponential:

  ∫ from 0 to 1 e^x dx = [e^x] from 0 to 1 = e − 1.

Worked example trigonometric:

  ∫ from 0 to π/2 sin x dx = [−cos x] from 0 to π/2 = 0 + 1 = 1.

Worked example rational:

  ∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1.

Worked example requiring splitting:

  f(x) = |x| on [−1, 1].
  ∫ from −1 to 1 |x| dx = ∫ from −1 to 0 (−x) dx + ∫ from 0 to 1 x dx
                       = 1/2 + 1/2 = 1.

The evaluation procedure is mechanical once the antiderivative is found. The only nontrivial steps are finding the antiderivative (which requires the integration techniques) and checking for discontinuities or sign changes (which require splitting the integral).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. APPLICATIONS OF THE DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral is the tool for every "accumulate a rate" problem:

  • AREA UNDER A CURVE:
      A = ∫ from a to b f(x) dx   (for f ≥ 0).
      A = ∫ from a to b |f(x)| dx  (for general f).

  • AREA BETWEEN CURVES:
      A = ∫ from a to b [top(x) − bottom(x)] dx.
      Limits are the intersection points; split at crossings.

  • DISPLACEMENT AND DISTANCE:
      Displacement = ∫ from a to b v(t) dt.
      Distance     = ∫ from a to b |v(t)| dt.

  • NET CHANGE:
      If Q'(t) = r(t), then Q(b) − Q(a) = ∫ from a to b r(t) dt.
      (The integral of a rate of change is the net change in the quantity.)

  • WORK:
      W = ∫ from a to b F(x) dx   (force times displacement).

  • VOLUME (disk and washer methods):
      V = π∫ from a to b [R(x)]² dx.
      V = π∫ from a to b ([R(x)]² − [r(x)]²) dx.

  • AVERAGE VALUE:
      f_avg = (1/(b − a)) ∫ from a to b f(x) dx.

  • CONSUMER AND PRODUCER SURPLUS:
      CS = ∫ from 0 to q* [D(q) − p*] dq.
      PS = ∫ from 0 to q* [p* − S(q)] dq.

  • PROBABILITY:
      P(a ≤ X ≤ b) = ∫ from a to b f(x) dx   (f is a probability density).

  • MASS AND CENTER OF MASS:
      m = ∫ from a to b ρ(x) dx.
      x̄ = (1/m) ∫ from a to b x ρ(x) dx.

Each is the same structure: a rate or density is integrated over an interval to give the accumulated total. The signed-area interpretation of the integral makes all of these consistent, including the ones where the result can be negative (displacement, net profit change).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. NUMERICAL INTEGRATION WHEN NO ANTIDERIVATIVE EXISTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many continuous functions have no elementary antiderivative (e.g., e^(−x²), sin(x)/x, √(1 + x³)). For these, the definite integral is approximated numerically. The standard methods are refinements of the Riemann sum:

  • LEFT/RIGHT RIEMANN SUMS: first-order accuracy O(Δx).
  • MIDPOINT RULE: second-order O((Δx)²).
  • TRAPEZOIDAL RULE: second-order O((Δx)²).
  • SIMPSON'S RULE: fourth-order O((Δx)⁴).

The error bounds give a priori guarantees:

  |E_T| ≤ (b − a) max|f''| (Δx)² / 12.
  |E_M| ≤ (b − a) max|f''| (Δx)² / 24.
  |E_S| ≤ (b − a) max|f⁽⁴⁾| (Δx)⁴ / 180.

These bounds allow the number of subintervals to be chosen to meet a target
tolerance. The numerical methods are not a separate theory they are direct
consequences of the Riemann-sum definition and its error analysis. The definite
integral *is* the limit of Riemann sums, and numerical integration is a finite
approximation to that limit.

Worked example Simpson's rule for ∫ from 0 to 1 e^(−x²) dx with n = 4:

  Δx = 0.25.
  S₄ = (0.25/3)[1 + 4(0.9394) + 2(0.7788) + 4(0.5698) + 0.3679]
     ≈ 0.7469.
  Exact ≈ 0.7468. Fourth-order accuracy at n = 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. IMPROPER INTEGRALS A PREVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definite integral ∫ from a to b f(x) dx requires f to be defined and finite on [a, b]. When f has an infinite discontinuity inside the interval, or when one of the limits is infinite, the integral is *improper* and is defined as a limit:

  • Infinite limit:
      ∫ from a to ∞ f(x) dx = lim(t→∞) ∫ from a to t f(x) dx.

  • Infinite integrand at a:
      ∫ from a to b f(x) dx = lim(t→a⁺) ∫ from t to b f(x) dx.

The improper integral *converges* if the limit is finite, and *diverges* otherwise.

  Example ∫ from 1 to ∞ 1/x² dx = lim(t→∞) [−1/x] from 1 to t = 1 (converges).
  Example ∫ from 1 to ∞ 1/x dx = lim(t→∞) ln t = ∞ (diverges).
  Example ∫ from 0 to 1 1/√x dx = lim(t→0⁺) [2√x] from t to 1 = 2 (converges).

The p-test:

  ∫ from 1 to ∞ 1/x^p dx converges iff p > 1.
  ∫ from 0 to 1 1/x^p dx converges iff p < 1.

Improper integrals are the extension of the definite integral to unbounded intervals and unbounded integrands. They inherit the same properties (linearity, additivity, reversal) when the integrals converge, and they are evaluated by the same FTC after the limit is taken.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Basic polynomial:

  ∫ from 0 to 3 x² dx = [x³/3] from 0 to 3 = 9.

Problem 2 Linear polynomial:

  ∫ from 1 to 3 (2x + 1) dx = [x² + x] from 1 to 3 = 12 − 2 = 10.

Problem 3 Constant:

  ∫ from 2 to 5 4 dx = [4x] from 2 to 5 = 20 − 8 = 12.
  (Geometric check: rectangle of height 4 and width 3 → area 12.)

Problem 4 Trigonometric:

  ∫ from 0 to π sin x dx = [−cos x] from 0 to π = 1 + 1 = 2.

Problem 5 Exponential:

  ∫ from 0 to 1 e^(2x) dx = [(1/2)e^(2x)] from 0 to 1 = (e² − 1)/2.

Problem 6 Signed vs geometric area:

  f(x) = −x on [0, 2].
  Signed:    ∫ from 0 to 2 (−x) dx = [−x²/2] from 0 to 2 = −2.
  Geometric: |−2| = 2.

Problem 7 Function crossing the axis:

  f(x) = x − 1 on [0, 2].
  Signed:    ∫ from 0 to 2 (x − 1) dx = [x²/2 − x] from 0 to 2 = 0.
  Geometric: |∫ from 0 to 1 (x − 1) dx| + |∫ from 1 to 2 (x − 1) dx|
           = |−1/2| + |1/2| = 1.

Problem 8 Displacement vs distance:

  v(t) = t on [−1, 1] (regard t as time, v as velocity).
  Displacement = ∫ from −1 to 1 t dt = 0 (the object returns).
  Distance     = ∫ from −1 to 1 |t| dt = 1.

Problem 9 Numerical approximation:

  Approximate ∫ from 0 to 1 e^(−x²) dx with Simpson's rule (n = 4).
  S₄ ≈ 0.7469.  Exact ≈ 0.7468.

Problem 10 Improper integral:

  ∫ from 1 to ∞ 1/x² dx = lim(t→∞) [−1/x] from 1 to t = 0 − (−1) = 1.
  Converges.

These examples cover every skill in the topic: polynomials, linear, constant, trigonometric, exponential, signed-vs-geometric area, crossing the axis, displacement-vs-distance, numerical approximation, and improper integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the lower limit.
    ∫ from a to b f = F(b) − F(a), not just F(b).

  Mistake 2: Reversing the subtraction.
    F(b) − F(a), not F(a) − F(b). The result is the negative of the correct answer.

  Mistake 3: Adding +C to a definite integral.
    The constant cancels in F(b) − F(a) and should not appear in the answer.

  Mistake 4: Confusing signed area with geometric area.
    ∫ f is signed; ∫ |f| is geometric. When f changes sign, they differ.

  Mistake 5: Forgetting to split at the zeros of f for geometric area.
    ∫ |f| must be split at the zeros, and the absolute value taken on each piece.

  Mistake 6: Reversing the limits without changing the sign.
    ∫ from b to a f = −∫ from a to b f.

  Mistake 7: Using linearity with products or quotients.
    ∫ (f·g) ≠ ∫ f · ∫ g. Only sums and constant multiples split.

  Mistake 8: Applying the FTC to a discontinuous integrand without splitting.
    The standard FTC requires continuity. If f has a jump, split at the jump
    and apply the FTC on each piece.

  Mistake 9: Forgetting to check the existence of the integral.
    For unbounded integrands or infinite intervals, the integral is improper
    and requires a limit. The FTC applies only after convergence is established.

  Mistake 10: Treating the integral as a geometric area when the problem asks
  for signed accumulation.
    "Find the integral" wants the signed value; "find the area" wants the
    geometric value.

  Mistake 11: Forgetting the dummy-variable equivalence.
    ∫ from a to b f(x) dx = ∫ from a to b f(t) dt. The letter does not matter;
    do not confuse it with the upper limit x in the accumulation function.

  Mistake 12: Using the Riemann-sum approximation for the exact value.
    The Riemann sum is an approximation; the integral is the limit. The two
    coincide only in the limit n → ∞ (or for special functions and partitions).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  NOTATION
    ∫ from a to b f(x) dx.
    a = lower limit, b = upper limit, f(x) = integrand, dx = integration variable.

  DEFINITION
    ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx.

  EXISTENCE
    Continuous f on [a, b] is Riemann integrable.
    Bounded f with finitely many discontinuities is Riemann integrable.

  FUNDAMENTAL THEOREM
    Part 1:  d/dx ∫ from a to x f(t) dt = f(x).
    Part 2:  ∫ from a to b f(x) dx = F(b) − F(a),   F' = f.

  SIGNED VS GEOMETRIC
    Signed:    ∫ from a to b f(x) dx.
    Geometric: ∫ from a to b |f(x)| dx (split at the zeros of f).

  PROPERTIES
    Zero width:    ∫ from a to a f = 0.
    Reversal:      ∫ from b to a f = −∫ from a to b f.
    Additivity:    ∫ from a to b f = ∫ from a to c f + ∫ from c to b f.
    Constant:      ∫ from a to b c dx = c(b − a).
    Linear:        ∫ from a to b (αf + βg) = α∫f + β∫g.
    Comparison:    f ≥ g  ⇒  ∫f ≥ ∫g.
    Positivity:    f ≥ 0  ⇒  ∫f ≥ 0.
    Negativity:    f ≤ 0  ⇒  ∫f ≤ 0.
    Boundedness:   m ≤ f ≤ M  ⇒  m(b − a) ≤ ∫f ≤ M(b − a).
    Absolute value: |∫f| ≤ ∫|f|.
    Even:          f(−x) = f(x)  ⇒  ∫ from −a to a f = 2∫ from 0 to a f.
    Odd:           f(−x) = −f(x) ⇒  ∫ from −a to a f = 0.

  EVALUATION PROCEDURE
    1. Identify the integrand and limits (check continuity).
    2. Find an antiderivative F.
    3. Evaluate F(b).
    4. Evaluate F(a).
    5. Subtract: F(b) − F(a).

  WORKED EXAMPLE RESULTS
    ∫ from 0 to 3 x² dx = 9.
    ∫ from 1 to 3 (2x + 1) dx = 10.
    ∫ from 2 to 5 4 dx = 12.
    ∫ from 0 to π sin x dx = 2.
    ∫ from 0 to 1 e^(2x) dx = (e² − 1)/2.
    ∫ from 0 to 2 (−x) dx = −2 (signed); geometric area = 2.
    ∫ from 0 to 2 (x − 1) dx = 0 (signed); geometric area = 1.
    ∫ from −1 to 1 t dt = 0 (displacement); ∫ from −1 to 1 |t| dt = 1 (distance).

  NUMERICAL INTEGRATION
    Trapezoidal:  O((Δx)²).
    Midpoint:     O((Δx)²).
    Simpson's:    O((Δx)⁴).
    Error bounds: |E_T| ≤ (b−a)max|f''|(Δx)²/12; |E_M| ≤ (b−a)max|f''|(Δx)²/24;
                  |E_S| ≤ (b−a)max|f⁽⁴⁾|(Δx)⁴/180.

  IMPROPER INTEGRALS
    Infinite limit: ∫ from a to ∞ f = lim(t→∞) ∫ from a to t f.
    Infinite integrand: ∫ from a to b f = lim(t→a⁺) ∫ from t to b f.
    p-test: ∫ from 1 to ∞ 1/x^p converges iff p > 1.
            ∫ from 0 to 1 1/x^p converges iff p < 1.

  APPLICATIONS
    Area under a curve, area between curves, displacement, distance, net change,
    work, volume, average value, consumer/producer surplus, probability.

  COMMON MISTAKES
    Forgetting the lower limit; reversing the subtraction; adding +C; confusing
    signed and geometric area; not splitting at zeros; reversing limits without
    flipping the sign; using linearity with products; applying the FTC to
    discontinuous integrands; forgetting improper-integral limits; confusing
    the integral with a geometric area; misidentifying the dummy variable;
    treating a Riemann sum as exact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The definite integral is the limit of Riemann sums: it accumulates the signed
  contributions of f over [a, b]. It is computed by the Fundamental Theorem of
  Calculus as the endpoint difference of an antiderivative. Its signed-area
  interpretation makes it meaningful in every application, and its properties
  make it a well-behaved mathematical object.

The five operational truths:

  1. The definition is the limit of Riemann sums.
       ∫ from a to b f(x) dx = lim(n→∞) Σ f(xᵢ*) Δx. Every property, every
       numerical method, and both parts of the FTC are built on this definition.
       The integral is not an algebraic symbol it is a limit of finite sums,
       and the limit exists for continuous functions.

  2. The FTC makes the integral computable.
       Part 2: ∫ from a to b f = F(b) − F(a). This reduces the limit of
       Riemann sums to an endpoint difference of an antiderivative. The entire
       integration toolkit power rule, substitution, integration by parts,
       partial fractions, trigonometric integrals exists to find F and apply
       this formula.

  3. The integral is signed, not geometric.
       Positive where f > 0, negative where f < 0, zero where f = 0. The
       geometric area is ∫ |f| dx, obtained by splitting at the zeros of f and
       taking the absolute value of each piece. Reading the problem determines
       which quantity is wanted.

  4. The properties make the integral manipulable.
       Linearity, additivity, reversal, comparison, boundedness, absolute-value
       inequality, and even/odd symmetry are the algebraic and order rules that
       allow the integral to be broken apart, estimated, bounded, and simplified.
       Every integral computation uses at least one of these.

  5. The integral is the universal accumulation tool.
       Area, displacement, distance, net change, work, volume, average value,
       surplus, probability every "accumulate a rate" problem is a definite
       integral. The integral of a rate of change is the net change; the
       integral of a density is the total; the integral of a positive function
       is the area. The definite integral is the single object that unifies
       all of these applications.

The definite integral is the central object of integral calculus. Its Riemann-sum
definition makes it rigorous; its FTC evaluation makes it computable; its
signed-area interpretation makes it meaningful; its properties make it
manipulable; and its applications make it indispensable. Master the definition,
the FTC, the signed-versus-geometric distinction, the properties, and the
evaluation procedure, and every accumulation problem in calculus becomes a
systematic exercise in setting up the right integral and evaluating it.
  `,
  examples: [
    "∫ from 0 to 3 x² dx = [x³/3] from 0 to 3 = 9",
    "∫ from 1 to 3 (2x + 1) dx = [x² + x] from 1 to 3 = 10",
    "∫ from 2 to 5 4 dx = [4x] from 2 to 5 = 12",
    "∫ from 0 to π sin x dx = [−cos x] from 0 to π = 2",
    "∫ from 0 to 1 e^(2x) dx = [(1/2)e^(2x)] from 0 to 1 = (e² − 1)/2",
    "∫ from 1 to e (1/x) dx = [ln|x|] from 1 to e = 1",
    "∫ from 1 to 4 (3x² + 2x) dx = [x³ + x²] from 1 to 4 = 78",
    "∫ from 0 to 2 (−x) dx = −2 (signed); geometric area = 2",
    "∫ from 0 to 2 (x − 1) dx = 0 (signed); geometric area = 1 (split at x = 1)",
    "∫ from −1 to 1 t dt = 0 (displacement); ∫ from −1 to 1 |t| dt = 1 (distance)",
    "Definition: ∫ from a to b f(x) dx = lim(n→∞) Σ from i=1 to n f(xᵢ*) Δx",
    "FTC Part 1: d/dx ∫ from a to x f(t) dt = f(x)",
    "FTC Part 2: ∫ from a to b f(x) dx = F(b) − F(a), F' = f",
    "Linearity: ∫ from 0 to 2 (3x² + 4x − 5) dx = 3(8/3) + 4(2) − 5(2) = 6",
    "Reversal: ∫ from b to a f = −∫ from a to b f",
    "Additivity: ∫ from a to b f = ∫ from a to c f + ∫ from c to b f",
    "Comparison: x² + 2 ≥ x² on [0, 3] ⇒ ∫(x² + 2) ≥ ∫x² (15 ≥ 9)",
    "Boundedness: 2 ≤ f ≤ 5 on [1, 4] ⇒ 6 ≤ ∫f ≤ 15",
    "Absolute value: |∫ from 0 to 2π sin x dx| = 0 ≤ ∫ from 0 to 2π |sin x| dx = 4",
    "Even: ∫ from −3 to 3 x² dx = 2∫ from 0 to 3 x² dx = 18",
    "Odd: ∫ from −2 to 2 x³ dx = 0",
    "Improper: ∫ from 1 to ∞ 1/x² dx = lim(t→∞) [−1/x] from 1 to t = 1 (converges)",
    "Improper: ∫ from 1 to ∞ 1/x dx = lim(t→∞) ln t = ∞ (diverges)",
    "Improper: ∫ from 0 to 1 1/√x dx = lim(t→0⁺) [2√x] from t to 1 = 2 (converges)",
    "Numerical: Simpson's rule for ∫ from 0 to 1 e^(−x²) dx with n = 4 gives ≈ 0.7469 (exact ≈ 0.7468)",
    "Numerical error bounds: |E_T| ≤ (b−a)max|f''|(Δx)²/12; |E_S| ≤ (b−a)max|f⁽⁴⁾|(Δx)⁴/180",
    "Application: displacement = ∫ from a to b v(t) dt; distance = ∫ from a to b |v(t)| dt",
    "Application: net change = ∫ from a to b r(t) dt when Q' = r",
    "Application: work = ∫ from a to b F(x) dx",
    "Application: average value = (1/(b−a)) ∫ from a to b f(x) dx",
    "Application: area between curves = ∫ from a to b [top(x) − bottom(x)] dx",
    "Common error: forgetting the lower limit ∫ from a to b f = F(b) − F(a), not F(b)",
    "Common error: reversing the subtraction F(b) − F(a), not F(a) − F(b)",
    "Common error: adding +C to a definite integral the constant cancels",
    "Common error: confusing signed and geometric area ∫f is signed, ∫|f| is geometric",
    "Common error: not splitting at zeros of f for geometric area",
    "Common error: reversing limits without flipping the sign ∫ from b to a f = −∫ from a to b f",
    "Common error: using linearity with products ∫(f·g) ≠ ∫f · ∫g",
    "Common error: applying the FTC to a discontinuous integrand without splitting",
    "Common error: forgetting improper integrals require a limit",
  ],
};

export default topic;