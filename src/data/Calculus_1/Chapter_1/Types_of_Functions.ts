// filename: types-of-functions-calculus.ts

const topic = {
  id: "types-of-functions-calculus",
  title: "Types of Functions A Calculus Perspective",
  summary:
    "Classifying functions by equation, graph, and behaviour constant, linear, quadratic, cubic, polynomial, absolute value, square root, rational, exponential, logarithmic, trigonometric, piecewise, even/odd, one-to-one with the calculus profile of each type: its derivative, second derivative, differentiability, growth rate, symmetry, and the differentiation/integration technique it demands.",
  details: `
Functions are classified by their equations, behaviour, graphs, and relationships. In Algebra, this classification organises the zoo of formulas. In Calculus, it is a practical decision tree: the *type* of a function determines which differentiation rule to apply, whether the function is differentiable everywhere, how fast it grows, what its graph looks like, and which integration technique will work. Every function type has a characteristic calculus profile a derivative, a second derivative, a differentiability status, and a growth rate. This expanded treatment traces each type into the calculus tools it requires.

  • Constant:       f(x) = c        ⇒  f' = 0
  • Linear:         f(x) = mx + b   ⇒  f' = m
  • Quadratic:      f(x) = ax² + …  ⇒  f' = 2ax + b
  • Polynomial:     power rule      ⇒  easy to differentiate and integrate
  • Absolute value: corner at 0     ⇒  continuous, not differentiable at 0
  • Square root:    vertical tangent at 0  ⇒  f' = 1/(2√x)
  • Rational:       asymptotes      ⇒  quotient rule, partial fractions
  • Exponential:    f' ∝ f          ⇒  eˣ is its own derivative
  • Logarithmic:    f' = 1/x        ⇒  inverse of exponential
  • Trigonometric:  cyclic derivatives  ⇒  sin' = cos, cos' = -sin
  • Piecewise:      check differentiability at the joins
  • Even/odd:       integration symmetry  ⇒  odd function integrates to 0 on [-a, a]
  • One-to-one:     invertible  ⇒  inverse function theorem

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONSTANT FUNCTION ZERO RATE OF CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = c,  c ∈ ℝ.

Graph:  horizontal line at height c.

Calculus profile:
  f'(x) = 0  for all x.
  f''(x) = 0  for all x.
  No extrema (every point is both a flat max and a flat min, trivially).
  No inflection points (no concavity).
  Increasing on no interval; decreasing on no interval.

  ∫ c dx = cx + C
  ∫ from a to b c dx = c(b - a)   the area of a rectangle of height c and width (b - a).

Interpretation:  A constant function models a quantity that does not change. Its derivative being zero is the algebraic statement of "no change," and it is the benchmark against which all rates are measured. Every derivative f'(x) answers the question: "at x, is the function changing faster or slower than a constant?" and the answer for a constant is "not at all."

Example:  f(x) = 5,  f'(x) = 0,  ∫ from 2 to 4 5 dx = 5(4 - 2) = 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. LINEAR FUNCTION CONSTANT RATE OF CHANGE, THE PROTOTYPE OF THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = mx + b.

Graph:  straight line, slope m, y-intercept b.

Calculus profile:
  f'(x) = m  for all x.       the derivative is constant.
  f''(x) = 0  for all x.       no concavity.
  No local extrema (unless m = 0, in which case every point is flat).
  Monotone: increasing everywhere if m > 0, decreasing everywhere if m < 0.
  Differentiable everywhere; no corners, no vertical tangents.

  ∫ (mx + b) dx = (m/2)x² + bx + C
  ∫ from a to b (mx + b) dx = area of a trapezoid.

Interpretation:  The slope of a line is the prototype of the derivative. For a linear function, the average rate of change on any interval equals the instantaneous rate at every point. This is the defining property of linearity, and it is why "linear" and "constant rate of change" are synonyms. Every nonlinear derivative is a local linearisation: the tangent line is the linear function that best matches a curve at a point.

Example:  f(x) = 2x + 3,  f'(x) = 2,  f''(x) = 0,  ∫ from 0 to 1 (2x + 3) dx = [x² + 3x]₀¹ = 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. QUADRATIC FUNCTION LINEAR DERIVATIVE, PARABOLA, OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = ax² + bx + c,  a ≠ 0.

Graph:  parabola opens up if a > 0, down if a < 0.

Calculus profile:
  f'(x) = 2ax + b            a linear function.
  f''(x) = 2a                constant; sign determined by a.
  Concave up everywhere if a > 0; concave down everywhere if a < 0.
  Exactly one critical point: x = -b/(2a) the vertex.
    If a > 0: local minimum at the vertex.
    If a < 0: local maximum at the vertex.
  No inflection points (f'' never changes sign).
  Differentiable everywhere.

  ∫ (ax² + bx + c) dx = (a/3)x³ + (b/2)x² + cx + C

Interpretation:  The quadratic is the simplest function with a turning point. Its derivative is linear, so the derivative changes sign exactly once which is why a parabola has exactly one extremum. In optimization, quadratic models (cost = ax² + bx + c) are solved by setting f'(x) = 0. The vertex formula x = -b/(2a) is the first optimization result in calculus.

Example:  f(x) = x² - 4x + 3
  f'(x) = 2x - 4,  f''(x) = 2 > 0  (concave up).
  Critical point: 2x - 4 = 0  ⇒  x = 2.
  f(2) = 4 - 8 + 3 = -1  ⇒  local minimum at (2, -1).
  Intercepts: f(0) = 3;  x² - 4x + 3 = 0 ⇒ x = 1, 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CUBIC FUNCTION QUADRATIC DERIVATIVE, INFLECTION POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = ax³ + bx² + cx + d,  a ≠ 0.

Graph:  S-shaped; up to three x-intercepts; up to two turning points; exactly one inflection point.

Calculus profile:
  f'(x) = 3ax² + 2bx + c      a quadratic; up to two critical points.
  f''(x) = 6ax + 2b           linear; exactly one zero.
  Concavity changes at the single inflection point x = -b/(3a).
  Up to two local extrema (one max, one min, or none).
  End behaviour:  x → ∞ and x → -∞ lead to opposite signs of f (because of the odd degree).
  Differentiable everywhere.

  ∫ (ax³ + bx² + cx + d) dx = (a/4)x⁴ + (b/3)x³ + (c/2)x² + dx + C

Interpretation:  The cubic is the simplest function with an inflection point a point where the graph changes from concave down to concave up (or vice versa). Its second derivative is linear, so f'' changes sign exactly once. Cubics illustrate the distinction between critical points (f' = 0) and inflection points (f'' = 0): the derivative being zero does not guarantee an extremum. For f(x) = x³, f'(0) = 0 but there is no local extremum the function is increasing through the origin.

Example:  f(x) = x³ - 3x
  f'(x) = 3x² - 3 = 3(x - 1)(x + 1).
  f''(x) = 6x.
  Critical points: x = ±1.
    x = -1: f' changes + to -  ⇒  local max at (-1, 2).
    x = 1:  f' changes - to +  ⇒  local min at (1, -2).
  Inflection: x = 0, where f'' changes sign.
  Increasing on (-∞, -1) ∪ (1, ∞); decreasing on (-1, 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. POLYNOMIAL FUNCTION THE POWER RULE AND TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀,  n nonnegative integer.

Calculus profile:
  Power rule:  d/dx (xⁿ) = nxⁿ⁻¹.
  Sum rule:    differentiate term by term.
  f' is a polynomial of degree n - 1 (if aₙ ≠ 0).
  f⁽ⁿ⁾ is a constant; f⁽ⁿ⁺¹⁾ = 0.
  Continuous and differentiable everywhere.
  Number of critical points ≤ n - 1; number of inflection points ≤ n - 2.
  End behaviour determined by the leading term aₙxⁿ:
    even degree:   both ends go the same way (both up if aₙ > 0, both down if aₙ < 0).
    odd degree:    ends go opposite ways.
  Integrals:  ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C,  n ≠ -1.

Interpretation:  Polynomials are the easiest functions to differentiate and integrate, and they are the models for Taylor series: any sufficiently smooth function can be approximated by a polynomial near a point. The Taylor polynomial uses the derivatives of the function:

  f(x) ≈ f(a) + f'(a)(x - a) + f''(a)(x - a)²/2! + … + f⁽ⁿ⁾(a)(x - a)ⁿ/n!.

This is why the power rule matters beyond polynomial functions: every function's derivative is, locally, the derivative of its best polynomial approximation.

Example:  f(x) = x³ - 2x
  f'(x) = 3x² - 2.
  f''(x) = 6x.
  f'''(x) = 6.
  f⁽⁴⁾(x) = 0.
  ∫ (x³ - 2x) dx = x⁴/4 - x² + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ABSOLUTE VALUE FUNCTION CONTINUITY vs. DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = |x| = { x, if x ≥ 0 ; -x, if x < 0 }.

Graph:  V-shape, vertex at (0, 0).

Calculus profile:
  f'(x) = 1 for x > 0;  f'(x) = -1 for x < 0;  f'(0) does not exist.
  Continuous everywhere.
  Not differentiable at x = 0 (a corner).
  Left-hand derivative at 0: -1.  Right-hand derivative at 0: +1.
  f''(x) = 0 for x ≠ 0; undefined at 0.
  |x| = ∫ from 0 to x sgn(t) dt  (absolute value as an integral of the sign function).

Interpretation:  |x| is the *canonical example* of a function that is continuous but not differentiable. It demonstrates that continuity does not imply differentiability, and it is the source of most of the intuition about corners. In optimization, absolute value appears in penalty functions and least-absolute-deviations problems, which require subgradient methods because the derivative fails at the kink.

Inverse:  |x| is not one-to-one on ℝ (f(-1) = f(1) = 1); its restriction to [0, ∞) is one-to-one and is its own inverse.

Example:  f(x) = |x - 3|
  Shifted V-shape, vertex at (3, 0).
  f'(x) = 1 for x > 3; -1 for x < 3; undefined at x = 3.
  Continuous everywhere; not differentiable at x = 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SQUARE ROOT FUNCTION VERTICAL TANGENT AND FRACTIONAL POWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = √x = x^(1/2),  domain [0, ∞), range [0, ∞).

Graph:  starts at (0, 0), rises with decreasing steepness (concave down).

Calculus profile:
  f'(x) = 1/(2√x) = (1/2) x^(-1/2),   for x > 0.
  f'(0⁺) → +∞  the graph has a vertical tangent at the origin.
  f''(x) = -1/(4 x^(3/2)) < 0 for x > 0  concave down everywhere.
  f is continuous on [0, ∞), differentiable on (0, ∞), but NOT differentiable
  at x = 0 (vertical tangent, two-sided derivative does not exist).

  Power rule for fractional exponents:  d/dx (x^(p/q)) = (p/q) x^(p/q - 1),  x > 0.

  ∫ √x dx = ∫ x^(1/2) dx = (2/3) x^(3/2) + C.

Interpretation:  The square root illustrates the transition from power rule to vertical tangent. The exponent 1/2 makes the power rule produce a negative exponent in the derivative, and the resulting 1/√x blows up at the origin. This is why "differentiable on an open interval" matters: on [0, ∞), the derivative fails at the left endpoint.

Example:  f(x) = √(x - 2)
  Domain: [2, ∞).
  f'(x) = 1/(2√(x - 2)),  x > 2.
  Vertical tangent at x = 2 (f'(2⁺) → +∞).
  Concave down for all x > 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. RATIONAL FUNCTION ASYMPTOTES, QUOTIENT RULE, PARTIAL FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = P(x)/Q(x),  Q(x) ≠ 0.

Graph:  one or more branches with vertical and/or horizontal/oblique asymptotes.

Calculus profile:
  Quotient Rule:  f'(x) = [P'(x)Q(x) - P(x)Q'(x)] / [Q(x)]².
  Domain excludes zeros of Q. At those points, f is undefined and typically has
  a vertical asymptote (unless P also vanishes, giving a hole).
  Horizontal asymptote:  lim (x→±∞) P(x)/Q(x) determined by the degree comparison:
    deg P < deg Q  ⇒  y = 0.
    deg P = deg Q  ⇒  y = leading ratio.
    deg P = deg Q + 1  ⇒  oblique asymptote (find by long division).
  f' is also a rational function, so critical points occur where P'Q - PQ' = 0.

  Integration:  partial fractions decompose P/Q into simpler terms, each integrable:
    ∫ 1/(x - a) dx = ln|x - a| + C.
    ∫ 1/(x² + 1) dx = arctan x + C.

Interpretation:  Rational functions are the source of logarithmic and arctangent antiderivatives. Their quotient-rule derivatives and partial-fraction integrals are core skills. The domain restrictions and asymptotes make them good models of physical quantities that blow up (e.g., 1/x near the origin).

Example:  f(x) = 1/x
  Domain: x ≠ 0.
  f'(x) = -1/x²  < 0 for all x  ⇒  decreasing on each branch.
  f''(x) = 2/x³  changes sign at x = 0 (but f is undefined there, so no inflection point on the function itself).
  Vertical asymptote: x = 0.  Horizontal asymptote: y = 0.

  f(x) = (2x + 1)/(x - 3)
  Quotient Rule gives f'(x) = [(2)(x - 3) - (2x + 1)(1)] / (x - 3)² = -7/(x - 3)² < 0.
  Decreasing on each branch; vertical asymptote x = 3; horizontal asymptote y = 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXPONENTIAL FUNCTION THE SELF-DERIVATIVE AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = aˣ,  a > 0, a ≠ 1.  The natural exponential is f(x) = eˣ.

Graph:  always positive; passes through (0, 1); horizontal asymptote y = 0.
  a > 1: growth.  0 < a < 1: decay.

Calculus profile:
  d/dx (aˣ) = aˣ · ln(a).
  d/dx (eˣ) = eˣ           the natural exponential is its own derivative.
  f'(x) = f(x)  for f(x) = eˣ  ⇒  f''(x) = eˣ = f(x).
  Always positive, always concave up, increasing (if a > 1) or decreasing (if 0 < a < 1).
  No critical points, no extrema, no inflection points.

  ∫ eˣ dx = eˣ + C.
  ∫ aˣ dx = aˣ / ln(a) + C.

  Differential equation:  y' = ky  has solution y = Ce^(kx).

Interpretation:  The self-derivative property of eˣ is unique among elementary functions (up to scalar multiples). It is why the exponential function is the natural model for growth and decay: the rate of change is proportional to the current amount. It is also why e appears everywhere in differential equations, compound interest, population models, and physics.

Example:  f(x) = e^(2x)
  Chain rule:  f'(x) = 2e^(2x).
  f''(x) = 4e^(2x).
  Always positive, increasing, concave up.
  Solves y' = 2y with y(0) = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LOGARITHMIC FUNCTION THE INVERSE OF THE EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = logₐ(x),  a > 0, a ≠ 1.  Natural log: f(x) = ln(x).

Graph:  defined for x > 0; passes through (1, 0); vertical asymptote x = 0.
  Grows very slowly slower than any positive power of x.

Calculus profile:
  d/dx (logₐ x) = 1/(x ln a).
  d/dx (ln x) = 1/x.
  f'(x) = 1/x > 0 for x > 0  ⇒  increasing.
  f''(x) = -1/x² < 0 for x > 0  ⇒  concave down everywhere.
  Vertical tangent at x = 0⁺ (f'(0⁺) → +∞).
  No critical points, no extrema, no inflection points on (0, ∞).

  ∫ 1/x dx = ln|x| + C.           the absolute value is essential.
  Integration by parts uses ln:  ∫ ln x dx = x ln x - x + C.

  Inverse relationship:  ln(x) and eˣ are inverses;  ln(eˣ) = x, e^(ln x) = x.
  Derivative of inverse:  (ln)' = 1/(eˣ evaluated at ln x) = 1/x.

Interpretation:  The logarithm is the inverse of the exponential, and its derivative 1/x is the first derivative with a singularity it blows up at 0 but is integrable. The formula ∫ 1/x dx = ln|x| + C is the only power-rule case (n = -1) that produces a logarithm rather than a power. Logarithms are used to compress wide ranges (pH, decibels, Richter scale) and to simplify products into sums when differentiating (logarithmic differentiation).

Example:  f(x) = ln(x² + 1)
  Chain rule: f'(x) = 2x/(x² + 1).
  f'(0) = 0  ⇒  critical point at x = 0.
  f''(x) = 2(1 - x²)/(x² + 1)².
  Inflection where 1 - x² = 0  ⇒  x = ±1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TRIGONOMETRIC FUNCTIONS CYCLIC DERIVATIVES AND HARMONIC MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Forms:  sin x, cos x, tan x, and their reciprocals and inverses.

Graphs:  sin and cos oscillate between -1 and 1 with period 2π; tan has vertical asymptotes and period π.

Calculus profile:
  d/dx (sin x) =  cos x
  d/dx (cos x) = -sin x
  d/dx (tan x) =  sec² x = 1/cos² x
  d/dx (sec x) =  sec x tan x
  d/dx (csc x) = -csc x cot x
  d/dx (cot x) = -csc² x

  Second derivatives:
    (sin x)'' = -sin x   sine solves y'' = -y.
    (cos x)'' = -cos x   cosine solves y'' = -y.

  This is why sin and cos are the fundamental solutions of the harmonic-oscillator
  differential equation y'' + y = 0.

  Integrals:
    ∫ sin x dx = -cos x + C
    ∫ cos x dx =  sin x + C
    ∫ tan x dx = -ln|cos x| + C
    ∫ sec² x dx = tan x + C

  Inverse trigonometric derivatives:
    d/dx (arcsin x) = 1/√(1 - x²),      |x| < 1
    d/dx (arccos x) = -1/√(1 - x²),     |x| < 1
    d/dx (arctan x) = 1/(1 + x²)
  These appear in integrals of the form ∫ dx/(1 + x²) = arctan x + C.

Interpretation:  The cyclic nature of the derivatives sine → cosine → -sine → -cosine → sine is the analytic signature of periodicity. Trigonometric functions model any phenomenon that repeats: waves, tides, alternating current, harmonic motion. Their derivatives are used in every differential equation with periodic solutions, and their inverse derivatives produce the arctangent and arcsine antiderivatives.

Example:  f(x) = sin x
  f'(x) = cos x;  f''(x) = -sin x;  f'''(x) = -cos x;  f⁽⁴⁾(x) = sin x.
  The derivatives cycle with period 4.

  f(x) = sin(x²)   a composite function
  Chain rule:  f'(x) = 2x cos(x²).
  This is how the chain rule combines with trig derivatives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PIECEWISE FUNCTION DIFFERENTIABILITY AT THE JOINS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Form:  f(x) = { f₁(x), if x in I₁ ; f₂(x), if x in I₂ ; … }.

Graph:  may have jumps, corners, or changes of shape at the boundaries.

Calculus profile:
  At interior points of each piece: differentiate normally with the piece's rule.
  At a join point a:
    Continuity:  lim (x→a⁻) f(x) = lim (x→a⁺) f(x) = f(a)?
    Differentiability:  f'(a⁻) = f'(a⁺) AND f is continuous at a?

  If both one-sided derivatives exist and agree and the function is continuous,
  f is differentiable at a. Otherwise, the derivative does not exist at a.

  Example:  f(x) = |x| = { x, x ≥ 0 ; -x, x < 0 }
    At 0:  f(0⁺) = 0 = f(0⁻)    continuous.
    f'(0⁺) = 1;  f'(0⁻) = -1     different, so f is not differentiable at 0.

  Example:  f(x) = { x², x < 1 ; 2x - 1, x ≥ 1 }
    At 1:  f(1⁻) = 1 = f(1⁺) = 1   continuous.
    f'(1⁻) = 2;  f'(1⁺) = 2        equal, so f is differentiable at 1, with f'(1) = 2.

Interpretation:  Piecewise functions are where the distinction between continuity and differentiability is *tested* at the joins. The absolute value is the canonical case, but every "find a and b so that f is differentiable" problem is a piecewise-differentiability problem. The method: check continuity (matching values) and differentiability (matching one-sided derivatives).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EVEN AND ODD FUNCTIONS INTEGRATION SYMMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Even:   f(-x) = f(x)        symmetric about the y-axis.
Odd:    f(-x) = -f(x)       symmetric about the origin.

Examples:
  Even:   x², x⁴, cos x, |x|      (even powers and cosine)
  Odd:    x³, x⁵, sin x, tan x    (odd powers and sine)
  Neither: x² + x, eˣ

Calculus profile:

  Derivatives preserve parity:
    If f is even, then f' is odd:    f'(-x) = -f'(x).
    If f is odd,  then f' is even:   f'(-x) =  f'(x).

  Integrals over symmetric intervals:
    If f is odd,   ∫ from -a to a f(x) dx = 0.
    If f is even,  ∫ from -a to a f(x) dx = 2 ∫ from 0 to a f(x) dx.

Interpretation:  Symmetry simplifies integration. An odd function contributes zero net signed area on a symmetric interval the positive and negative regions cancel exactly. An even function contributes twice the area of one half. This is the first "integration trick" in calculus, and it is entirely a consequence of parity.

Example:
  ∫ from -2 to 2 x³ dx = 0        (x³ is odd).
  ∫ from -2 to 2 x² dx = 2∫ from 0 to 2 x² dx = 2[x³/3]₀² = 16/3  (x² is even).
  ∫ from -π to π sin x dx = 0      (sin x is odd).
  ∫ from -π to π cos x dx = 2∫ from 0 to π cos x dx = 0 wait, cos is even,
    so the first formula applies: 2[sin x]₀^π = 0. Both the odd and even cases
    give zero here, but for different reasons.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ONE-TO-ONE FUNCTION INVERTIBILITY AND THE INVERSE FUNCTION THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  f is one-to-one if f(a) = f(b) ⇒ a = b.
Graph test:  Horizontal Line Test no horizontal line meets the graph twice.

Calculus profile:
  Strictly monotone functions are one-to-one:
    f'(x) > 0 on an interval  ⇒  f is strictly increasing there  ⇒  one-to-one.
    f'(x) < 0 on an interval  ⇒  f is strictly decreasing there  ⇒  one-to-one.

  If f is one-to-one and differentiable, its inverse f⁻¹ satisfies the inverse function theorem:

    (f⁻¹)'(x) = 1 / f'( f⁻¹(x) ),     provided f'( f⁻¹(x) ) ≠ 0.

  Derivation:  differentiate f(f⁻¹(x)) = x via the chain rule:
    f'(f⁻¹(x)) · (f⁻¹)'(x) = 1.

Interpretation:  One-to-one functions are exactly the invertible functions. The horizontal line test is the geometric test for invertibility; the sign of f' is the analytic test. In calculus, the inverse function theorem is how the derivatives of inverse trig functions, logarithms, and other inverses are computed each inverse derivative is the reciprocal of the original derivative evaluated at the inverse point.

Examples:
  f(x) = 2x + 1  strictly increasing (f' = 2 > 0), one-to-one.
    Inverse: f⁻¹(x) = (x - 1)/2.
    Check: (f⁻¹)'(x) = 1/2 = 1/f'(f⁻¹(x)) = 1/2.  ✔

  f(x) = x²  NOT one-to-one on ℝ (f(-2) = f(2) = 4).
    Restrict to [0, ∞): one-to-one, inverse √x.
    Derivative of inverse:  (√x)' = 1/(2√x) = 1 / f'(√x) = 1/(2√x).  ✔

  f(x) = x³  strictly increasing (f' = 3x² ≥ 0, zero only at 0), one-to-one on ℝ.
    Inverse: f⁻¹(x) = ∛x.
    (∛x)' = 1 / (3(∛x)²) = 1/(3x^(2/3)).  ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. GRAPH SHAPES AS CALCULUS SIGNATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each type's graph is not just a picture it is a compact signature of the function's derivatives and integrals:

  Type            Graph              f'                f''             Calculus lesson
  ─────────────   ────────────────   ──────────────    ─────────────   ────────────────────────────
  Constant        horizontal line    0                 0               zero rate of change
  Linear          straight line      m (constant)      0               constant rate; derivative prototype
  Quadratic       parabola           linear            constant        one extremum; optimization
  Cubic           S-curve            quadratic         linear          inflection; f'=0 ≠ extremum
  Polynomial      smooth, no corners polynomial        polynomial      power rule; Taylor approximation
  Absolute value  V-shape            ±1, undefined@0   0 except @0     continuous, not differentiable
  Square root     half-parabola      1/(2√x)           negative        vertical tangent; fractional power
  Rational        branches           quotient rule      varies          asymptotes; partial fractions
  Exponential     rapid growth/decay aˣ ln a           aˣ ln²a         self-derivative; y' = ky
  Logarithmic     slow growth        1/x               negative        inverse of exponential; ∫1/x = ln
  Trigonometric   wave               cos / -sin        -sin / -cos     periodic; y'' = -y
  Piecewise       varies             piecewise         piecewise       check joins for differentiability

Reading the graph is reading the derivatives. This table is the visual counterpart of the differentiation rules.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHY TYPES OF FUNCTIONS ARE IMPORTANT IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The type of a function determines the *tool*:

  Polynomial:      Power Rule:        d/dx (xⁿ) = nxⁿ⁻¹.
  Product of two:  Product Rule:      (fg)' = f'g + fg'.
  Quotient:        Quotient Rule:     (f/g)' = (f'g - fg')/g².
  Composite:       Chain Rule:        (f ∘ g)' = f'(g(x)) · g'(x).
  Exponential:     d/dx (eˣ) = eˣ;     d/dx (aˣ) = aˣ ln a.
  Logarithmic:     d/dx (ln x) = 1/x;  d/dx (logₐ x) = 1/(x ln a).
  Trigonometric:   sin' = cos,  cos' = -sin,  tan' = sec².
  Inverse trig:    arcsin' = 1/√(1-x²),  arctan' = 1/(1+x²).
  Rational:        partial fractions for ∫; quotient rule for d/dx.
  Piecewise:       differentiate each piece; check joins for differentiability.
  Absolute value:  subgradient methods when derivative fails at the corner.
  Even/odd:        symmetry simplifies definite integrals.

And for integration:

  Polynomial:      Power Rule for ∫ xⁿ dx (n ≠ -1).
  Rational:        Partial fractions.
  Exponential:     ∫ eˣ dx = eˣ + C.
  Logarithmic:     ∫ (1/x) dx = ln|x| + C.
  Trigonometric:   standard antiderivatives (sin ↔ -cos, cos ↔ sin).
  Composite:       u-substitution (Chain Rule run backwards).
  Product:         integration by parts.
  Even/odd:        symmetry shortcuts.

The recognition step is not optional it is the first step of every calculus problem. Choosing the wrong rule wastes time and produces wrong answers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNCTION TYPE   FORM                DERIVATIVE                  INTEGRAL / NOTES
  ─────────────   ─────────────────   ─────────────────────────   ──────────────────────────────
  Constant        c                   0                           ∫c dx = cx + C
  Linear          mx + b              m                           ∫(mx+b) dx = (m/2)x² + bx + C
  Quadratic       ax² + bx + c        2ax + b                     ∫ = (a/3)x³ + (b/2)x² + cx + C
  Cubic           ax³ + …             3ax² + 2bx + c              ∫ = (a/4)x⁴ + …
  Polynomial      aₙxⁿ + …            nxⁿ⁻¹ (power rule)          ∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ -1
  Absolute value  |x|                 ±1; undefined at 0          ∫|x| dx = (x|x|)/2 + C
  Square root     √x                  1/(2√x)                      ∫√x dx = (2/3)x^(3/2) + C
  Rational        P/Q                 Quotient Rule               partial fractions
  Exponential     aˣ, eˣ              aˣ ln a; eˣ                 ∫eˣ dx = eˣ + C
  Logarithmic     logₐ x, ln x        1/(x ln a); 1/x              ∫(1/x) dx = ln|x| + C
  Sine            sin x               cos x                        ∫sin x dx = -cos x + C
  Cosine          cos x               -sin x                       ∫cos x dx = sin x + C
  Tangent         tan x               sec² x                       ∫tan x dx = -ln|cos x| + C
  Arcsine         arcsin x            1/√(1 - x²)                  appears in trig substitution
  Arctangent      arctan x            1/(1 + x²)                   ∫dx/(1+x²) = arctan x + C
  Piecewise       different rules     piecewise; check joins       split integral at joins
  Even            f(-x) = f(x)        f' is odd                    ∫ from -a to a = 2∫ from 0 to a
  Odd             f(-x) = -f(x)       f' is even                   ∫ from -a to a = 0
  One-to-one      Horizontal Line     (f⁻¹)' = 1/f'(f⁻¹(x))        inverse function theorem

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Every function type has a calculus profile a derivative, a second derivative,
  a differentiability status, and a characteristic behaviour. Recognising the
  type is recognising the tool.

The five operational truths:

  1. The type determines the differentiation rule.
       Polynomial → Power Rule.  Product → Product Rule.  Quotient → Quotient Rule.
       Composite → Chain Rule.  Exponential → self-derivative.  Logarithmic → 1/x.
       Trigonometric → cyclic derivatives.  Inverse trig → reciprocal derivatives.
     Choosing the wrong rule wastes effort and produces wrong answers.

  2. The type determines the integration technique.
       Polynomial → Power Rule for integrals.  Rational → partial fractions.
       Exponential → ∫eˣ = eˣ.  Logarithmic → ∫(1/x) = ln|x|.
       Trigonometric → standard antiderivatives.  Composite → u-substitution.
       Product → integration by parts.  Even/odd → symmetry shortcuts.

  3. The differentiability status is part of the profile.
       Polynomials, rationals (away from zeros of Q), exponentials, logarithms,
       and trigonometric functions are differentiable on their domains.
       Absolute value and square root fail at specific points (corners, vertical
       tangents).  Piecewise functions require checking the joins.

  4. Symmetry is a calculus tool.
       Even functions:  f' is odd;  integrals over [-a, a] double.
       Odd functions:   f' is even;  integrals over [-a, a] vanish.
     Parity is the first integration trick.

  5. Invertibility is a calculus property.
       One-to-one ⇔ Horizontal Line Test ⇔ strictly monotone on an interval.
       Inverse function theorem:  (f⁻¹)' = 1 / f'(f⁻¹(x)).
     This is how derivatives of inverses log, inverse trig, etc. are computed.

The classification of functions is not a taxonomy to memorise. It is the map of the calculus toolkit: each type points to a rule, and each rule is the tool for that type. Master the types, and the rules become inevitable.
  `,
  examples: [
    "Constant f(x) = 5: f' = 0, f'' = 0; ∫ from 2 to 4 5 dx = 10",
    "Linear f(x) = 2x + 3: f' = 2, f'' = 0; ∫ from 0 to 1 (2x+3) dx = 4",
    "Quadratic f(x) = x² - 4x + 3: f' = 2x - 4, f'' = 2; local min at (2, -1)",
    "Cubic f(x) = x³ - 3x: f' = 3x² - 3, f'' = 6x; local max (-1,2), local min (1,-2), inflection (0,0)",
    "Polynomial f(x) = x³ - 2x: f' = 3x² - 2, f'' = 6x, f''' = 6, f⁽⁴⁾ = 0; ∫ = x⁴/4 - x² + C",
    "Absolute value f(x) = |x|: continuous everywhere, f' = 1 for x>0, -1 for x<0, undefined at 0",
    "Absolute value f(x) = |x - 3|: not differentiable at x = 3 (corner)",
    "Square root f(x) = √x: f' = 1/(2√x), f'(0⁺) → ∞ (vertical tangent), concave down; ∫√x dx = (2/3)x^(3/2) + C",
    "Square root f(x) = √(x-2): domain [2,∞), vertical tangent at x = 2",
    "Rational f(x) = 1/x: f' = -1/x² < 0 (decreasing), vertical asymptote x = 0, horizontal asymptote y = 0",
    "Rational f(x) = (2x+1)/(x-3): f' = -7/(x-3)² < 0, vertical asymptote x = 3, horizontal asymptote y = 2",
    "Exponential f(x) = eˣ: f' = eˣ, f'' = eˣ (self-derivative); solves y' = y",
    "Exponential f(x) = e^(2x): f' = 2e^(2x), f'' = 4e^(2x); solves y' = 2y",
    "Exponential f(x) = aˣ: f' = aˣ ln a; ∫ aˣ dx = aˣ/ln a + C",
    "Logarithmic f(x) = ln x: f' = 1/x, f'' = -1/x² (concave down); ∫(1/x) dx = ln|x| + C",
    "Logarithmic f(x) = ln(x² + 1): f' = 2x/(x² + 1); critical point at x = 0; inflections at x = ±1",
    "Sine f(x) = sin x: f' = cos x, f'' = -sin x; solves y'' = -y (harmonic motion)",
    "Cosine f(x) = cos x: f' = -sin x, f'' = -cos x; solves y'' = -y",
    "Tangent f(x) = tan x: f' = sec² x; ∫tan x dx = -ln|cos x| + C",
    "Chain rule with trig: f(x) = sin(x²) ⇒ f'(x) = 2x cos(x²)",
    "Inverse trig: d/dx arcsin x = 1/√(1-x²); d/dx arctan x = 1/(1+x²); ∫dx/(1+x²) = arctan x + C",
    "Piecewise f(x) = |x|: at 0, f(0⁺)=f(0⁻)=0 (continuous), f'(0⁺)=1 ≠ f'(0⁻)=-1 (not differentiable)",
    "Piecewise f(x) = {x², x<1; 2x-1, x≥1}: at 1, f(1⁻)=f(1⁺)=1 and f'(1⁻)=f'(1⁺)=2 ⇒ differentiable at 1",
    "Even function x²: f' = 2x is odd; ∫ from -2 to 2 x² dx = 2∫ from 0 to 2 x² dx = 16/3",
    "Odd function x³: f' = 3x² is even; ∫ from -2 to 2 x³ dx = 0 (odd on symmetric interval)",
    "Odd function sin x: ∫ from -π to π sin x dx = 0",
    "One-to-one f(x) = 2x + 1: f' = 2 > 0 (strictly increasing); inverse (x-1)/2; (f⁻¹)' = 1/2 = 1/f'(f⁻¹(x))",
    "Not one-to-one: f(x) = x² on ℝ (f(-2) = f(2) = 4); restrict to [0,∞) for inverse √x",
    "Inverse function theorem: for f(x) = x³, (f⁻¹)'(x) = 1/(3x^(2/3)), since f'(x) = 3x²",
    "Differentiation rule selection: polynomial → Power Rule; product → Product Rule; quotient → Quotient Rule; composite → Chain Rule; exponential → self-derivative; log → 1/x; trig → cyclic; inverse trig → reciprocal derivatives",
    "Integration technique selection: polynomial → power rule for ∫; rational → partial fractions; exponential → eˣ; log → ln|x|; trig → standard antiderivatives; composite → u-substitution; product → integration by parts; even/odd → symmetry",
  ],
};

export default topic;