// filename: the-derivative-of-a-function.ts

const topic = {
  id: "the-derivative-of-a-function",
  title: "The Derivative of a Function A Calculus Perspective",
  summary:
    "The derivative as the foundational object of differential calculus: f'(x) = lim(h→0) [f(x+h) − f(x)]/h. This treatment develops the definition from first principles, the three equivalent interpretations (algebraic limit, geometric tangent slope, applied rate of change), the derivative function vs. derivative at a point, the conditions under which a derivative exists (differentiability, continuity, failure modes), the standard differentiation rules (Constant, Power, Constant Multiple, Sum, Product, Quotient, Chain), the tangent-line construction and linearisation, higher-order derivatives and their meaning, and a survey of applications across mathematics, physics, and beyond.",
  details: `
The derivative of a function is the foundational object of differential calculus. It measures how a function changes at a single, exact instant the instantaneous rate of change of the output with respect to the input. Geometrically, it is the slope of the tangent line to the graph at a point. Analytically, it is a limit of difference quotients. Practically, it answers the question "how fast is this changing?" for any quantity that can be modelled as a function.

The one-sentence idea:

  The derivative is the instantaneous rate of change of a function the
  limit of average rates of change over shrinking intervals.

  • Definition:     f'(x) = lim(h→0) [f(x + h) − f(x)] / h
  • Geometric:      f'(a) = slope of the tangent line at (a, f(a))
  • Applied:        f'(a) = instantaneous rate of change of f at a
  • Notations:      f'(x), y', dy/dx, d/dx[f(x)], Df(x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A DERIVATIVE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of a function f at a point x is the instantaneous rate of change of f at that point. Informally, it is the "steepness" of the graph at x how much f changes per unit change in x, in the limit as the change in x goes to zero.

For a function y = f(x), the derivative is a new function f' (read "f prime") defined by:

  f'(x) = lim(h→0) [f(x + h) − f(x)] / h.

The derivative at a specific point x = a is the number:

  f'(a) = lim(h→0) [f(a + h) − f(a)] / h.

Both quantities exist only when the limit exists. The function f'(x) is itself a function it gives the instantaneous rate of change at every x where the limit exists.

  • f is the original function (position, cost, population, temperature, etc.).
  • f' is its derivative (velocity, marginal cost, growth rate, cooling rate, etc.).
  • f'(a) is the value of the derivative at a specific point (velocity at time a,
    marginal cost at production a, etc.).

The derivative is sometimes called the "derived function" it is derived from f by the limit process. Newton called it a "fluxion"; Leibniz called it a "differential quotient." Both are the same object, seen from different angles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DEFINITION FROM FIRST PRINCIPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limit definition is the rigorous foundation of the derivative. Every derivative rule in calculus is proved from it, and every application reduces to it (though the rules make the computations fast).

The construction:

  Step 1 Secant slope.

    Take two points on the graph of f: (a, f(a)) and (a + h, f(a + h)), where h ≠ 0.

    The slope of the line connecting them (the secant line) is:

      m_sec = [f(a + h) − f(a)] / [(a + h) − a] = [f(a + h) − f(a)] / h.

    This is the average rate of change of f over the interval [a, a + h].
    It is a finite, computable number for every h ≠ 0.

  Step 2 Limit as the interval shrinks.

    Let h approach zero. The second point slides along the curve toward
    (a, f(a)). The secant line rotates, and its slope varies with h.

    If the slopes approach a limit L as h → 0, that limit is the slope of the
    tangent line at (a, f(a)) and it is defined as the derivative f'(a).

  Step 3 Definition.

    f'(a) = lim(h→0) [f(a + h) − f(a)] / h = L.

  If the limit does not exist (does not approach a single finite value from
  both sides), then f is not differentiable at a.

This is the entire content of the definition. The rest of differential calculus is the exploitation of this definition first to prove the rules, then to apply them.

Equivalent notation:

  f'(a) = lim(x→a) [f(x) − f(a)] / (x − a).

This is the same limit, written with x → a instead of h → 0 (substituting h = x − a). The two forms are interchangeable; the h → 0 form is standard for computation, the x → a form for conceptual proofs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WORKED EXAMPLE DIFFERENTIATING FROM THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1: f(x) = x².

  f'(x) = lim(h→0) [(x + h)² − x²] / h.

  Expand (x + h)² = x² + 2xh + h². Then:

    (x + h)² − x² = 2xh + h² = h(2x + h).

  Divide by h (valid for h ≠ 0):

    [h(2x + h)] / h = 2x + h.

  Take the limit:

    f'(x) = lim(h→0) (2x + h) = 2x.

  So the derivative of x² is 2x.

Example 2: f(x) = √x (for x > 0).

  f'(x) = lim(h→0) [√(x + h) − √x] / h.

  Multiply numerator and denominator by the conjugate √(x + h) + √x:

    = lim(h→0) [(√(x + h) − √x)(√(x + h) + √x)] / [h(√(x + h) + √x)]
    = lim(h→0) [(x + h) − x] / [h(√(x + h) + √x)]
    = lim(h→0) h / [h(√(x + h) + √x)]
    = lim(h→0) 1 / [√(x + h) + √x]
    = 1 / (2√x).

  So the derivative of √x is 1/(2√x).

Example 3: f(x) = 1/x (for x ≠ 0).

  f'(x) = lim(h→0) [1/(x + h) − 1/x] / h.

  Combine the fractions in the numerator:

    1/(x + h) − 1/x = [x − (x + h)] / [x(x + h)] = −h / [x(x + h)].

  Divide by h:

    [−h / (x(x + h))] / h = −1 / [x(x + h)].

  Take the limit:

    f'(x) = lim(h→0) −1 / [x(x + h)] = −1 / x².

  So the derivative of 1/x is −1/x².

Example 4: f(x) = sin x (using the limit sin(h)/h → 1).

  f'(x) = lim(h→0) [sin(x + h) − sin x] / h.

  Use the identity sin(x + h) = sin x cos h + cos x sin h:

    = lim(h→0) [sin x cos h + cos x sin h − sin x] / h
    = lim(h→0) [sin x (cos h − 1) / h + cos x (sin h) / h].

  Using the standard limits lim(h→0)(cos h − 1)/h = 0 and lim(h→0) sin h / h = 1:

    = sin x · 0 + cos x · 1 = cos x.

  So the derivative of sin x is cos x.

These four examples x², √x, 1/x, sin x illustrate the technique and produce three of the most important derivative formulas (Power Rule for n = 2, 1/2, −1, and the derivative of sine). Every other differentiation rule is derived in the same way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY A LIMIT? THE CONCEPTUAL CORE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a straight line, the slope is computed from two distinct points:

  m = (y₂ − y₁) / (x₂ − x₁).

If we try to use the *same* point twice, we get:

  (y − y) / (x − x) = 0/0,

which is undefined. Yet the derivative is supposed to be the slope "at a single point" how can that be meaningful?

The resolution is the limit. Instead of asking for the slope at exactly one point, we ask: what does the slope of the secant line approach as the second point slides toward the first? The limit may exist even though the direct quotient does not.

  The secant slope [f(a + h) − f(a)]/h is well-defined for every h ≠ 0.
  The limit as h → 0 captures the "would-be" slope when h = 0.

This is the technical innovation of calculus: it defines a quantity at a point by a limiting process from nearby points. The slope at a point is not "computed at the point" it is the limit of slopes computed from points nearby.

The geometric picture:

  • Secant line:  a line through two points on the curve.
  • Tangent line: the limiting line as the two points merge.
  • The tangent slope is the derivative.

  As h → 0, secant → tangent.

This limiting process is the same idea that will define the integral (as the limit of Riemann sums). The entire edifice of calculus rests on the concept of limits, and the derivative is the first place where this concept becomes essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE THREE INTERPRETATIONS OF THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative can be understood from three equivalent perspectives. They are not separate concepts they are the same concept seen from three angles.

  ALGEBRAIC (the limit):

    f'(x) = lim(h→0) [f(x + h) − f(x)] / h.

    The derivative is defined as a limit of a difference quotient. This is
    the foundational, rigorous definition from which every derivative rule
    is derived.

  GEOMETRIC (the tangent slope):

    f'(a) = slope of the tangent line to y = f(x) at (a, f(a)).

    The tangent line is the line that touches the curve at (a, f(a)) and has
    the same instantaneous direction as the curve there. It is the "best
    straight-line approximation" to the curve near that point.

  APPLIED (the rate of change):

    f'(a) = instantaneous rate of change of f at a.

    If f models a physical quantity that depends on another (position on time,
    cost on production, population on time), the derivative measures how fast
    the output is responding to the input. This is the interpretation that
    gives the derivative its practical power.

These three interpretations are all the same derivative. In any given problem, one of them is usually the most natural and knowing how to switch between them is the mark of fluency.

  Example f(x) = x² at x = 3:

    Algebraic: f'(3) = lim(h→0) [(3 + h)² − 9] / h = lim(h→0) (6 + h) = 6.
    Geometric: the tangent line to the parabola at (3, 9) has slope 6.
    Applied:     if y = x² with x in seconds and y in meters, then at the
                 instant x = 3 s, the quantity is growing at 6 units per
                 second.

All three say "6." The difference is only in how the 6 is being interpreted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE DERIVATIVE FUNCTION VS. THE DERIVATIVE AT A POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two related but distinct notions:

  f'(x) the derivative function.
    This is a function of x. It gives the derivative at every point where
    the limit exists. For f(x) = x², f'(x) = 2x the derivative function
    reports a different value for each x.

  f'(a) the derivative at a specific point.
    This is a number. It is the value of the derivative function at x = a.
    For f(x) = x², f'(3) = 6 a specific number, the slope at the specific
    point x = 3.

The relationship:

  f'(a) = f'(x) evaluated at x = a.

  In practice: differentiate f(x) to get the function f'(x), then substitute
  x = a to get the number f'(a).

The derivative function is the "global" object; the derivative at a point is the "local" evaluation. Both are essential:

  • The derivative function is used for sign analysis, curve sketching,
    finding critical points, and any question that asks about behaviour
    "across x."

  • The derivative at a point is used for tangent-line equations, evaluating
    rates at specific moments, and any question that asks about a specific
    instant.

The transition between them is trivial (substitute), but the conceptual
distinction matters: f' is a function; f'(a) is a number.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. NOTATIONS FOR THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several notations are in common use. All mean the same thing; the choice is a matter of context and convention.

  PRIME NOTATION (Newton, Lagrange):

    f'(x),   y',   f''(x),   f'''(x),   f⁽ⁿ⁾(x).

    Compact and standard in textbooks and pure mathematics. Best for
    functions with names. Becomes awkward beyond the third derivative (f⁗
    is visually problematic hence the parenthesised f⁽⁴⁾).

  LEIBNIZ NOTATION:

    dy/dx,   d²y/dx²,   d³y/dx³,   dⁿy/dxⁿ.

    The notation "dy/dx" suggests the ratio of an infinitesimal change in y
    to an infinitesimal change in x. It is particularly useful in the Chain
    Rule, related rates, implicit differentiation, and differential equations.
    It keeps the variable dependence explicit (dy/dx is the derivative of y
    with respect to x).

  OPERATOR NOTATION:

    d/dx [f(x)],   Df(x),   D_x f(x).

    The operator d/dx is "differentiate with respect to x." It emphasises
    the operation, not the result. Useful when dealing with operators
    (linearity, composition, adjoints).

  NEWTON'S FLUXION NOTATION:

    ẋ,   ẏ.

    Used mainly in physics to denote time derivatives. A dot over a quantity
    means "differentiate with respect to time."

The equivalences:

  f'(x) = y' = dy/dx = d/dx [f(x)] = Df(x).

  f''(x) = y'' = d²y/dx² = d²/dx² [f(x)] = D²f(x).

  f⁽ⁿ⁾(x) = dⁿy/dxⁿ.

All of these are the same object. Being fluent in all of them is essential for reading different sources.

  Notation warning: f⁽²⁾(x) means the second derivative, not [f(x)]². The
  parentheses distinguish derivative order from exponent. Similarly,
  d²y/dx² is the second derivative not (dy/dx)².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WHEN DOES A DERIVATIVE EXIST? DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function f is differentiable at x = a if the limit

  f'(a) = lim(h→0) [f(a + h) − f(a)] / h

exists and is finite. If the limit does not exist, f is not differentiable at a.

The limit can fail in several ways:

  (1) Discontinuity.
      If f is not continuous at a, the derivative cannot exist at a.

      Continuous is necessary for differentiable: differentiability ⇒
      continuity, but continuity does not imply differentiability.

      Example: f(x) = 1/x at x = 0 is not continuous, so not differentiable.
      Example: f(x) = {0 if x < 0; 1 if x ≥ 0} at x = 0 is discontinuous (jump),
      so not differentiable.

  (2) Corner.
      The one-sided derivatives exist but are unequal.

      Example: f(x) = |x| at x = 0.
      Left-hand derivative = −1; right-hand derivative = +1.
      Since they differ, f'(0) does not exist.

  (3) Cusp.
      The one-sided derivatives are infinite with opposite signs.

      Example: f(x) = x^(2/3) at x = 0.
      Derivative → +∞ from the right, −∞ from the left.

  (4) Vertical tangent.
      The derivative is infinite (both sides same sign).

      Example: f(x) = x^(1/3) at x = 0.
      Derivative → +∞ from both sides.

  (5) Oscillation.
      The function oscillates infinitely often near a, so the difference
      quotient does not converge.

      Example: f(x) = x sin(1/x) with f(0) = 0.
      Continuous at 0, but the difference quotient sin(1/h) has no limit.

The relationship to continuity:

  If f is differentiable at a, then f is continuous at a.
  (Differentiability ⇒ continuity.)

  If f is continuous at a, f is not necessarily differentiable at a.
  (Continuity ⇏ differentiability.)

  If f is not continuous at a, then f is not differentiable at a.
  (Not continuous ⇒ not differentiable.)

The last is the contrapositive of the first, and it provides a quick check: before
computing any derivative, verify continuity. If continuity fails, differentiability
fails automatically. (For the full treatment, see the differentiability-and-continuity
topic.)

The class of differentiable functions:

  C^0 = continuous functions.
  C^1 = functions with continuous first derivative.
  C^2 = functions with continuous second derivative.
  C^∞ = smooth functions (all derivatives exist and are continuous).

  Polynomials, exponentials, trigonometric functions: C^∞ on their domains.
  Rational functions: C^∞ where the denominator is nonzero.
  Logarithmic functions: C^∞ on (0, ∞).

Every elementary function is smooth on its domain differentiable as many
times as desired. Differentiability failure occurs only at special points
(corners, cusps, discontinuities) or for pathological functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE GEOMETRIC INTERPRETATION TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative at a point is the slope of the tangent line to the graph at that point. The tangent line is the unique line through (a, f(a)) with slope f'(a):

  y − f(a) = f'(a)(x − a).

Geometric meaning of the tangent line:

  • It is the "best straight-line approximation" to the curve at (a, f(a)).
    At small scales, the curve looks like the tangent line.

  • It is the line whose slope *is* the instantaneous rate of change of f
    at a.

  • It is the limit of secant lines as the second point approaches (a, f(a)).

The tangent line as linearisation:

  Near x = a, the function can be approximated by its tangent line:

    f(x) ≈ f(a) + f'(a)(x − a)   for x near a.

  This is the linear approximation (or first-order approximation) to f.
  It is exact to first order: the error is proportional to (x − a)², and
  the proportionality constant is f''(a)/2 (Taylor's theorem).

Applications of the tangent line:

  • Approximating function values near a known point.
  • Numerical methods (Newton's method uses tangent lines).
  • Local analysis of behaviour (increasing/decreasing, concavity).
  • Constraint conditions in optimisation (interior optima have horizontal
    tangent lines).

Worked example: find the tangent line to f(x) = x³ − 3x² + 2 at x = 2.

  f'(x) = 3x² − 6x = 3x(x − 2).
  f'(2) = 0.
  f(2) = 8 − 12 + 2 = −2.
  Point of tangency: (2, −2).
  Slope: 0 (horizontal tangent).
  Tangent line: y = −2.

The horizontal tangent at (2, −2) signals a critical point in this case, a
local minimum of f (verified by the second derivative test, since f''(2) = 6 > 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE APPLIED INTERPRETATION INSTANTANEOUS RATE OF CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is the instantaneous rate of change of one quantity with respect to another. This is the interpretation that makes calculus useful in the physical world.

The average rate of change of f over [a, b]:

  Δf/Δx = [f(b) − f(a)] / (b − a).

The instantaneous rate at a:

  f'(a) = lim(h→0) [f(a + h) − f(a)] / h.

The instantaneous rate is the limit of average rates as the interval shrinks.

Physical meaning:

  • If s(t) is position at time t, then s'(t) is velocity.
  • If v(t) is velocity, then v'(t) = s''(t) is acceleration.
  • If P(t) is population, then P'(t) is population growth rate.
  • If C(x) is cost, then C'(x) is marginal cost.
  • If T(t) is temperature, then T'(t) is rate of heating or cooling.
  • If V(r) is volume, then V'(r) is the rate of change of volume per unit
    change in radius.

Units of the derivative:

  The derivative always has units of (units of output) / (units of input).

  • Position in meters, time in seconds → velocity in m/s.
  • Cost in dollars, production in units → marginal cost in dollars/unit.
  • Population in people, time in years → growth rate in people/year.

The units are forced by the definition and provide a check on every computation.

The sign and magnitude of the derivative:

  • Sign: increasing (f' > 0), decreasing (f' < 0), momentarily flat (f' = 0).
  • Magnitude: steep change (|f'| large), shallow change (|f'| small).

Together, sign and magnitude give the complete local description of the
rate of change. (For full treatment of the rate-of-change interpretation, see
the derivative-as-a-rate-of-change topic.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE BASIC DIFFERENTIATION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

While the limit definition is the foundation, in practice we differentiate using rules each of which is proved from the limit definition. The rules make differentiation fast and reliable.

  CONSTANT RULE
    d/dx [c] = 0.
    A constant does not change, so its rate of change is zero.

  POWER RULE
    d/dx [xⁿ] = n xⁿ⁻¹,   for any real n.
    Works for negative, fractional, and irrational exponents (on domains
    where the power is defined).
    Examples:
      d/dx [x⁵] = 5x⁴
      d/dx [x^(1/2)] = (1/2) x^(−1/2) = 1/(2√x)
      d/dx [x^(−1)] = −x^(−2) = −1/x²
      d/dx [x^(π)] = π x^(π−1)

  CONSTANT MULTIPLE RULE
    d/dx [c f(x)] = c f'(x).
    Constants factor out of the derivative.
    Example: d/dx [7x⁴] = 7 · 4x³ = 28x³.

  SUM AND DIFFERENCE RULE
    d/dx [f(x) ± g(x)] = f'(x) ± g'(x).
    The derivative of a sum is the sum of the derivatives.
    Example: d/dx [x⁴ + 3x² − 5x + 7] = 4x³ + 6x − 5 + 0.

  PRODUCT RULE
    d/dx [f(x) g(x)] = f'(x) g(x) + f(x) g'(x).
    Memory: "first prime times second plus first times second prime."
    Example: d/dx [x²(x + 3)] = 2x(x + 3) + x²(1) = 3x² + 6x.

  QUOTIENT RULE
    d/dx [f(x) / g(x)] = [f'(x) g(x) − f(x) g'(x)] / [g(x)]²,   g(x) ≠ 0.
    Memory: "low d-high minus high d-low over low squared."
    Example: d/dx [x²/(x + 1)] = [2x(x + 1) − x²·1] / (x + 1)² = (x² + 2x)/(x + 1)².

  CHAIN RULE
    d/dx [f(g(x))] = f'(g(x)) · g'(x).
    Memory: "derivative of outside times derivative of inside."
    Example: d/dx [(3x + 1)⁴] = 4(3x + 1)³ · 3 = 12(3x + 1)³.

  STANDARD DERIVATIVES (each follows from the limit definition)

    d/dx [e^x]     = e^x
    d/dx [a^x]     = (ln a) a^x
    d/dx [ln x]    = 1/x
    d/dx [sin x]   = cos x
    d/dx [cos x]   = −sin x
    d/dx [tan x]   = sec² x
    d/dx [arcsin x] = 1/√(1 − x²)
    d/dx [arctan x] = 1/(1 + x²)

These rules are the working vocabulary of differentiation. With them, any
composition of polynomials, rationals, exponentials, logarithms, and trigonometric
functions can be differentiated quickly and reliably.

Every rule is a consequence of the limit definition. The Power Rule, for
instance, is proved by expanding (x + h)ⁿ via the binomial theorem and showing
that only the first two terms survive in the limit. The Product Rule is proved
by adding and subtracting f(x + h)g(x) in the difference quotient. The Chain
Rule is proved by the linearisation argument. None of the rules is independent
of the definition they are all corollaries of it, made into efficient
computational tools.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. HIGHER-ORDER DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is a function, so it can be differentiated again. This produces the higher-order derivatives.

  Notations:
    First:   f'(x)     dy/dx
    Second:  f''(x)    d²y/dx²
    Third:   f'''(x)   d³y/dx³
    Fourth:  f⁽⁴⁾(x)   d⁴y/dx⁴
    n-th:    f⁽ⁿ⁾(x)   dⁿy/dxⁿ

  Meanings:
    • f' is the rate of change of f.
    • f'' is the rate of change of f' the "acceleration" of f.
    • f''' is the rate of change of f''.
    • f⁽ⁿ⁾ is the n-th derivative.

  In motion, if s(t) is position:
    s'(t) = v(t)       velocity
    s''(t) = a(t)      acceleration
    s'''(t) = j(t)     jerk
    s⁽⁴⁾(t)           snap

Worked example: f(x) = x³.

  f'(x) = 3x²
  f''(x) = 6x
  f'''(x) = 6
  f⁽⁴⁾(x) = 0
  f⁽ⁿ⁾(x) = 0 for all n ≥ 4.

The derivatives eventually become zero for any polynomial this is the
characteristic pattern of polynomials. For transcendentals (e^x, sin x, cos x),
the derivatives never vanish; for e^x, all derivatives are e^x (self-similarity);
for sine and cosine, the derivatives cycle with period 4.

Higher-order derivatives are essential in:

  • Physics: position → velocity → acceleration → jerk.
  • Curve sketching: f'' determines concavity and inflection points.
  • Optimisation: the second-derivative test classifies critical points.
  • Taylor series: the coefficients involve f⁽ⁿ⁾(a)/n!.
  • Differential equations: the order of the equation equals the highest
    derivative present.
  • Curvature: κ = |f''| / (1 + f'²)^{3/2}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE DERIVATIVE AND THE SHAPE OF THE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of f' and the sign of f'' together describe the local shape of the graph:

  f'(x) > 0:   f is increasing (going up as we move right).
  f'(x) < 0:   f is decreasing (going down).
  f'(x) = 0:   f has a horizontal tangent (critical point).

  f''(x) > 0:  f is concave up (rate of change is increasing; graph is "cupped up").
  f''(x) < 0:  f is concave down (rate of change is decreasing; graph is "cupped down").
  f''(x) = 0:  inflection point candidate (concavity may change).

The four possible shapes at a point where f' ≠ 0:

  f' > 0, f'' > 0:  increasing and concave up (like x² for x > 0).
  f' > 0, f'' < 0:  increasing and concave down (like √x).
  f' < 0, f'' > 0:  decreasing and concave up (like 1/x for x > 0).
  f' < 0, f'' < 0:  decreasing and concave down (like −x² for x > 0).

The critical-point classification:

  f'(c) = 0 and f''(c) > 0  ⇒  local minimum at c.
  f'(c) = 0 and f''(c) < 0  ⇒  local maximum at c.
  f'(c) = 0 and f''(c) = 0  ⇒  inconclusive (check sign of f' around c).

Worked example: f(x) = x³ − 3x² + 2.

  f'(x) = 3x² − 6x = 3x(x − 2).
  f''(x) = 6x − 6 = 6(x − 1).

  Critical points: x = 0 and x = 2.

    At x = 0:  f''(0) = −6 < 0  ⇒  local maximum.
    At x = 2:  f''(2) = 6 > 0   ⇒  local minimum.

  Inflection point: f''(x) = 0 at x = 1; the concavity changes from down
  (x < 1) to up (x > 1), so (1, f(1)) = (1, 0) is an inflection point.

The derivative and its signs provide a complete qualitative picture of the
graph where it rises, falls, bends, and flattens without plotting it point
by point. This is the foundation of curve sketching.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. DERIVATIVE AND CONTINUITY THE RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between differentiability and continuity is one of the
structural facts of calculus:

  Differentiability ⇒ Continuity.
  Continuity ⇏ Differentiability.

  A differentiable function is continuous; a continuous function need not
  be differentiable.

Proof of the implication (differentiability ⇒ continuity):

  Suppose f is differentiable at a. Then f'(a) = lim(h→0) [f(a + h) − f(a)]/h
  exists. Write:

    f(a + h) − f(a) = [(f(a + h) − f(a))/h] · h.

  As h → 0, the first factor → f'(a) (by differentiability) and the second
  factor → 0. Therefore the product → f'(a) · 0 = 0. So f(a + h) → f(a),
  which is continuity at a.

The converse failure: |x| is continuous at 0 but not differentiable at 0
(the left and right slopes are −1 and +1, unequal).

So differentiability is a stronger property than continuity: it requires the
graph to be "smooth" (no sharp corners or vertical tangents), not just
connected. Continuity requires only that the graph have no breaks; differentiability
additionally requires that it have a well-defined tangent slope.

The contrapositive:

  Not continuous at a ⇒ not differentiable at a.

  This is used as a quick check: before computing a derivative at a point,
  verify continuity. If f is discontinuous at a, no further computation is
  needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WHY THE DERIVATIVE MATTERS THE QUESTIONS IT ANSWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is not just an abstract operation it answers fundamental
questions about the behaviour of functions and the dynamics of systems.

  ABOUT A FUNCTION'S BEHAVIOUR

    • How fast is the function changing at a point?
    • Is the function increasing or decreasing at a point, or over an interval?
    • Where is the function increasing most rapidly (max of |f'|)?
    • Where does the function have a horizontal tangent (critical points)?
    • Where are the local maxima and minima?
    • Where does the concavity change (inflection points)?
    • What is the shape of the graph near a point (linearisation)?

  ABOUT PHYSICAL MOTION

    • What is the instantaneous velocity at time t?
    • What is the acceleration at time t?
    • When is the object at rest (v = 0)?
    • When is the object speeding up or slowing down (signs of v and a)?
    • What is the jerk at time t (rate of change of acceleration)?

  ABOUT ECONOMICS AND OTHER FIELDS

    • What is the marginal cost of producing one more unit?
    • What is the marginal revenue from selling one more unit?
    • At what production level is profit maximised?
    • How fast is a population growing at time t?
    • How fast is temperature changing at time t?
    • How quickly is a chemical reaction proceeding?

  ABOUT MATHEMATICAL ANALYSIS

    • How do we approximate a complicated function with a linear one?
    • How do we approximate a function with a polynomial (Taylor series)?
    • How do we solve equations numerically (Newton's method)?
    • How do we define the rate of change of a function defined implicitly?
    • How do we relate the rates of change of interlinked quantities
      (related rates)?

Every one of these questions is answered by computing a derivative either
directly, or through the chain rule and the other differentiation rules.
The derivative is the universal tool for analysing change.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE DERIVATIVE AND THE TANGENT LINE THE CONSTRUCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line to the graph of y = f(x) at x = a has:

  • Point:  (a, f(a))
  • Slope:  f'(a)

Its equation, in point-slope form:

  y − f(a) = f'(a) (x − a).

Rearranged to slope-intercept form:

  y = f(a) + f'(a)(x − a) = f'(a) x + [f(a) − a f'(a)].

Worked example: find the tangent line to f(x) = x³ − 3x² + 2 at x = 2.

  f'(x) = 3x² − 6x, so f'(2) = 12 − 12 = 0.
  f(2) = 8 − 12 + 2 = −2.
  Point: (2, −2). Slope: 0.
  Tangent line: y − (−2) = 0 · (x − 2) ⇒ y = −2.

The tangent line is horizontal, consistent with f'(2) = 0 (a critical point).
This is the local minimum of f f'' (2) = 6 > 0 confirms it.

The tangent line as linearisation:

  Near x = 2, f(x) ≈ −2 + 0 · (x − 2) = −2.

  The function is approximated by the constant −2 near x = 2, because the
  tangent is horizontal. Further from x = 2, the quadratic and cubic terms
  of f become significant, and the approximation degrades.

The normal line (perpendicular to the tangent):

  Slope: −1/f'(a).
  Equation: y − f(a) = [−1/f'(a)](x − a).

Tangent and normal lines are standard applications of the derivative in
geometry. They appear in curve sketching, optics (reflection/refraction),
optimisation (constraint tangency), and numerical methods (Newton's method).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing f(x) with f'(x).
    f(x) is the function value (position, cost, temperature). f'(x) is its
    derivative (velocity, marginal cost, cooling rate). These are different
    quantities. Evaluating f(5) gives the value at x = 5; evaluating f'(5)
    gives the rate at x = 5.

  Mistake 2: Confusing f'(a) with f(a).
    f'(a) is a slope (a rate). f(a) is a value (a height, a cost). The tangent
    line uses both: it passes through (a, f(a)) with slope f'(a).

  Mistake 3: Confusing the derivative with the limit definition.
    The derivative is defined by the limit, but the rules compute it more
    efficiently. Using the limit definition every time is correct but
    inefficient differentiate with the rules, and reserve the limit definition
    for proofs and for functions where the rules don't apply.

  Mistake 4: Assuming a function is differentiable without checking.
    |x|, x^(2/3), x^(1/3), and piecewise functions with sharp joins are
    not differentiable at their "join points." Always verify differentiability
    (or at least continuity as a first check) before computing a derivative
    at a point.

  Mistake 5: Forgetting that differentiability implies continuity, but not vice versa.
    A continuous function is not necessarily differentiable. |x| at 0 is
    continuous but not differentiable. The implication is one-way only.

  Mistake 6: Confusing the notation f⁽²⁾(x) with [f(x)]².
    f⁽²⁾(x) is the second derivative. [f(x)]² is the square of f(x). The
    parentheses distinguish derivative order from exponent.
    For f(x) = x²: f''(x) = 2, but [f(x)]² = x⁴. These are entirely different.

  Mistake 7: Confusing the notation d²y/dx² with (dy/dx)².
    d²y/dx² is the second derivative. (dy/dx)² is the square of the first
    derivative. These are entirely different.

  Mistake 8: Misapplying the Chain Rule by forgetting the inner derivative.
    d/dx [(3x + 1)⁴] = 4(3x + 1)³ · 3 = 12(3x + 1)³ not 4(3x + 1)³.
    The inner derivative factor is essential.

  Mistake 9: Applying the Power Rule to expressions that are not pure powers of x.
    The Power Rule d/dx [xⁿ] = n xⁿ⁻¹ applies when the base is x. For
    d/dx [(3x + 1)⁴], the base is 3x + 1 not x so the Chain Rule is needed.

  Mistake 10: Forgetting the signs in derivatives of cos and e^(−x).
    d/dx [cos x] = −sin x (not +sin x).
    d/dx [e^(−x)] = −e^(−x) (not +e^(−x)).
    Sign errors are common when the outer function is decreasing.

  Mistake 11: Confusing velocity and speed.
    Velocity is the derivative of position (signed). Speed is the absolute
    value of velocity. Velocity tells you how fast and in which direction;
    speed tells you only how fast. A velocity of −20 m/s corresponds to a
    speed of 20 m/s.

  Mistake 12: Treating the derivative as a constant when it is not.
    For a polynomial of degree ≥ 2, the derivative varies with x it is a
    function, not a number. f'(1) and f'(3) are different quantities (unless
    f is linear or the derivative has a special symmetry). Only for linear
    functions is the derivative constant.

  Mistake 13: Evaluating the limit definition incorrectly by cancelling terms
              that don't cancel.
    In [(f(x + h) − f(x)) / h], the h in the denominator only cancels after
    the numerator is factored to expose an h in every term. It cannot be
    cancelled against terms that don't contain h. Algebra must be done carefully
    before taking the limit.

  Mistake 14: Assuming a zero derivative means a local extremum.
    f'(c) = 0 means a horizontal tangent a critical point. It may be a
    local maximum, a local minimum, or neither (e.g. f(x) = x³ at x = 0, a
    saddle point). The sign of f' around c, or the value of f''(c), distinguishes
    the cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    f'(a) = lim(h→0) [f(a + h) − f(a)] / h
    f'(x) = lim(h→0) [f(x + h) − f(x)] / h
    Equivalent: f'(a) = lim(x→a) [f(x) − f(a)] / (x − a)

  THREE INTERPRETATIONS
    Algebraic:  limit of the difference quotient
    Geometric:  slope of the tangent line at (a, f(a))
    Applied:    instantaneous rate of change of f with respect to x

  NOTATIONS
    f'(x),   y',   dy/dx,   d/dx [f(x)],   Df(x)
    f''(x),  y'',  d²y/dx², d²/dx² [f(x)], D²f(x)
    f⁽ⁿ⁾(x), dⁿy/dxⁿ

  DERIVATIVE FUNCTION VS. POINT
    f'(x) = derivative function (slope at each x)
    f'(a) = derivative at the specific point x = a (a number)

  DIFFERENTIABILITY
    f is differentiable at a if the limit exists and is finite.
    Differentiable ⇒ Continuous.
    Continuous ⇏ Differentiable.
    Failure modes: discontinuity, corner, cusp, vertical tangent, oscillation.

  DIFFERENTIATION RULES
    Constant:            d/dx [c]          = 0
    Power:               d/dx [xⁿ]         = n xⁿ⁻¹
    Constant multiple:   d/dx [c f(x)]     = c f'(x)
    Sum:                 d/dx [f + g]      = f' + g'
    Difference:          d/dx [f − g]      = f' − g'
    Product:             d/dx [f g]        = f'g + f g'
    Quotient:            d/dx [f/g]        = (f'g − fg')/g²,   g ≠ 0
    Chain:               d/dx [f(g(x))]    = f'(g(x)) · g'(x)

  STANDARD DERIVATIVES
    d/dx [x]          = 1
    d/dx [xⁿ]         = n xⁿ⁻¹
    d/dx [√x]         = 1/(2√x)
    d/dx [1/x]        = −1/x²
    d/dx [e^x]        = e^x
    d/dx [a^x]        = (ln a) a^x
    d/dx [ln x]       = 1/x
    d/dx [log_a x]    = 1/(x ln a)
    d/dx [sin x]      = cos x
    d/dx [cos x]      = −sin x
    d/dx [tan x]      = sec² x
    d/dx [cot x]      = −csc² x
    d/dx [sec x]      = sec x tan x
    d/dx [csc x]      = −csc x cot x
    d/dx [arcsin x]   = 1/√(1 − x²)
    d/dx [arccos x]   = −1/√(1 − x²)
    d/dx [arctan x]   = 1/(1 + x²)

  TANGENT LINE
    y − f(a) = f'(a)(x − a)
    Linearisation: f(x) ≈ f(a) + f'(a)(x − a)   for x near a
    Normal line slope: −1/f'(a)

  HIGHER DERIVATIVES
    Position → Velocity → Acceleration → Jerk → Snap
    s(t) → s'(t) = v(t) → s''(t) = a(t) → s'''(t) = j(t) → s⁽⁴⁾(t)
    Polynomials of degree n: f⁽ⁿ⁾ = n! a_n, f⁽ⁿ⁺¹⁾ = 0, f⁽ᵏ⁾ = 0 for k > n.
    e^x: f⁽ⁿ⁾ = e^x for all n.
    sin, cos: cyclic with period 4.

  SHAPE INFORMATION
    f'(x) > 0  ⇒  increasing
    f'(x) < 0  ⇒  decreasing
    f'(x) = 0  ⇒  horizontal tangent (critical point)
    f''(x) > 0 ⇒  concave up
    f''(x) < 0 ⇒  concave down
    f''(x) = 0 and sign changes  ⇒  inflection point

  CRITICAL POINT CLASSIFICATION
    f'(c) = 0 and f''(c) > 0  ⇒  local minimum
    f'(c) = 0 and f''(c) < 0  ⇒  local maximum
    f'(c) = 0 and f''(c) = 0  ⇒  inconclusive

  MEAN VALUE THEOREM
    If f continuous on [a, b] and differentiable on (a, b), then there is
    c in (a, b) with f'(c) = [f(b) − f(a)]/(b − a).
   the instantaneous rate equals the average rate at some interior point.

  APPLICATIONS
    Velocity, acceleration, jerk.
    Marginal cost, revenue, profit.
    Population growth rates.
    Temperature change rates.
    Related rates.
    Optimisation (max/min).
    Curve sketching.
    Linearisation and approximation.
    Taylor series.
    Differential equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The derivative is the instantaneous rate of change of a function. It is the
  slope of the tangent line, the limit of the difference quotient, and the
  foundational object of differential calculus. Every other topic in calculus
  differentiation rules, higher derivatives, implicit differentiation,
  related rates, optimisation, Taylor series, differential equations is
  built on this one concept.

The five operational truths:

  1. The derivative is a limit of average rates.
       f'(a) = lim(h→0) [f(a + h) − f(a)] / h.
       Every derivative is defined this way. The differentiation rules
       (Power, Product, Quotient, Chain) are all proved from this definition;
       they exist to make the computations fast, not to replace the definition.
       Understanding the definition is essential for understanding why the
       rules work.

  2. The derivative has three equivalent meanings.
       Algebraic: the limit of the difference quotient.
       Geometric: the slope of the tangent line.
       Applied: the instantaneous rate of change.
       These are the same object seen from three angles. Fluency means
       switching between the three at will solving any problem by choosing
       the interpretation that fits best.

  3. The derivative is a function, not a number.
       f' is a function of x. It gives the derivative at every point where
       it is defined. The number f'(a) is that function evaluated at a specific
       x = a. Both are useful: the function for global behaviour, the number
       for local analysis. The distinction matters.

  4. Differentiability is a strong condition.
       Differentiable ⇒ continuous. The converse fails: continuous does not
       imply differentiable (|x| at 0 is the counterexample). Differentiability
       is a local smoothness condition no corners, cusps, vertical tangents,
       or discontinuities. It is the condition under which linearisation,
       optimisation, and the theorems of calculus apply.

  5. The derivative unlocks the entire calculus.
       With the derivative, we can:
       • Analyse motion (velocity, acceleration, jerk).
       • Optimise functions (find maxima and minima).
       • Sketch curves (increasing/decreasing, concavity, inflection).
       • Approximate functions (linearisation, Taylor series).
       • Relate interdependent quantities (related rates, implicit differentiation).
       • Solve differential equations (the language of physics).
       The derivative is not just one tool among many it is the tool on
       which differential calculus is built.

The connection to the rest of calculus:

  The derivative is the first major concept of calculus, and it appears in
  one form or another in every subsequent topic:

    • Differentiation rules: formalise the derivative's computation.
    • Higher derivatives: extend the derivative's reach to acceleration,
      concavity, Taylor coefficients, and differential equations.
    • Implicit differentiation: applies the derivative to relations that
      cannot be solved for y.
    • Related rates: applies the derivative to interlinked quantities.
    • Optimisation: uses the derivative to find extrema.
    • Curve sketching: uses the derivative's sign to describe the graph.
    • Linearisation: uses the derivative for local approximation.
    • Taylor series: uses the derivative for global approximation.
    • Differential equations: use the derivative as the fundamental object
      of the equation itself.
    • Integrals: the derivative's inverse, with the Fundamental Theorem of
      Calculus connecting them.

  The single most important formula:
    f'(a) = lim(h→0) [f(a + h) − f(a)] / h.
  Every derivative computation is an evaluation of this limit either directly
  or (far more commonly) through the differentiation rules derived from it.

  The single most important idea:
    The derivative measures how a function changes at an exact point. It gives
    the slope of the tangent line and, in real-world applications, represents
    an instantaneous rate of change. From this single idea, everything else
    in differential calculus unfolds: the rules, the applications, the
    higher derivatives, the theorems. Mastering the derivative is the key to
    unlocking the power of calculus.
  `,
  examples: [
    "f(x) = x² → f'(x) = 2x (via limit definition: expand (x+h)², cancel h, take limit)",
    "f(x) = √x → f'(x) = 1/(2√x) (via limit definition: multiply by conjugate)",
    "f(x) = 1/x → f'(x) = −1/x² (via limit definition: combine fractions)",
    "f(x) = sin x → f'(x) = cos x (using sin(x+h) identity and standard limits)",
    "f(x) = x⁵ → f'(x) = 5x⁴ (Power Rule)",
    "f(x) = 7x⁴ → f'(x) = 28x³ (Constant Multiple Rule)",
    "f(x) = x⁴ + 3x² − 5x + 7 → f'(x) = 4x³ + 6x − 5 (Sum Rule; constant 7 vanishes)",
    "f(x) = x²(x + 3) → f'(x) = 3x² + 6x (Product Rule)",
    "f(x) = x²/(x + 1) → f'(x) = (x² + 2x)/(x + 1)² (Quotient Rule)",
    "f(x) = (3x + 1)⁴ → f'(x) = 12(3x + 1)³ (Chain Rule)",
    "f(x) = sin(2x) → f'(x) = 2 cos(2x) (Chain Rule)",
    "f(x) = e^(3x) → f'(x) = 3 e^(3x) (Chain Rule)",
    "f(x) = ln(x² + 1) → f'(x) = 2x/(x² + 1) (Chain Rule)",
    "Derivative function vs point: f(x) = x², f'(x) = 2x, f'(3) = 6 (slope at x = 3 is 6)",
    "Tangent line: f(x) = x³ − 3x² + 2 at x = 2: f'(2) = 0, f(2) = −2, tangent line y = −2 (horizontal)",
    "Velocity: s(t) = t² → s'(t) = 2t = v(t); at t = 5, v(5) = 10 units/s",
    "Acceleration: s(t) = t³ − 6t² + 9t → s''(t) = 6t − 12 = a(t)",
    "Sign analysis: f(x) = x², f'(x) = 2x; f'(x) > 0 for x > 0 (increasing), f'(x) < 0 for x < 0 (decreasing), f'(0) = 0 (minimum)",
    "Differentiability failure: |x| at 0 left derivative −1, right derivative +1, unequal → not differentiable; but continuous",
    "Differentiability ⇒ continuity: if f'(a) exists, then f(a+h) − f(a) = f'(a)h + o(h) → 0, so f is continuous",
    "C^∞ functions: polynomials, exponentials, trigonometric functions are differentiable arbitrarily many times on their domains",
    "Second derivative as concavity: f''(x) > 0 ⇒ concave up; f''(x) < 0 ⇒ concave down; f''(x) = 0 with sign change ⇒ inflection point",
    "Second derivative test: f(x) = x³ − 3x² + 2, f'(x) = 3x(x−2); at x = 0 f''(0) = −6 < 0 (local max); at x = 2 f''(2) = 6 > 0 (local min)",
    "Notations: f'(x) = y' = dy/dx = d/dx[f(x)] = Df(x) all the same derivative",
    "Important notation distinction: f⁽²⁾(x) is the second derivative, not [f(x)]²; d²y/dx² is the second derivative, not (dy/dx)²",
    "Higher derivatives: f(x) = x³ → f' = 3x² → f'' = 6x → f''' = 6 → f⁽⁴⁾ = 0 (polynomial terminates)",
    "Motion hierarchy: position → velocity → acceleration → jerk → snap (successive derivatives)",
    "Linearisation: f(x) ≈ f(a) + f'(a)(x − a) near x = a tangent line as local approximation",
    "Common error: confusing f'(a) (a slope) with f(a) (a value) the tangent line uses both",
    "Common error: assuming f'(c) = 0 always means a local extremum f(x) = x³ at 0 has f'(0) = 0 but is a saddle point",
    "Common error: forgetting the inner derivative in the Chain Rule d/dx[(3x+1)⁴] = 12(3x+1)³, not 4(3x+1)³",
    "Common error: applying Power Rule to composite bases d/dx[(3x+1)⁴] needs Chain Rule (base is not x)",
    "Common error: sign errors in derivatives of cos and e^(−x) d/dx[cos x] = −sin x, d/dx[e^(−x)] = −e^(−x)",
    "Common error: treating f' as a constant f'(1) ≠ f'(3) for x² (2 vs 6); only linear functions have constant derivatives",
    "The derivative answers: how fast is it changing? Is it increasing or decreasing? Where are the maxima and minima? What is the instantaneous velocity? Where is the tangent horizontal?",
  ],
};

export default topic;