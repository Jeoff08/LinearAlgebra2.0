// filename: exponential-function.ts

const topic = {
  id: "exponential-function",
  title: "Exponential Function A Calculus Perspective",
  summary:
    "A function in which the variable appears in the exponent: f(x) = aˣ with a > 0, a ≠ 1. This treatment develops the general exponential function, its domain/range and graph, the special role of the base e ≈ 2.71828 (whose defining property is d/dx eˣ = eˣ), the derivative and integral formulas for aˣ and eᵘ (including the Chain Rule), the inverse relationship with the natural logarithm, methods for solving exponential equations, and the standard applications: exponential growth, exponential decay, compound interest, radioactive decay, and population models.",
  details: `
An exponential function is a function whose variable appears in the exponent:

  f(x) = aˣ,   where a > 0 and a ≠ 1.

The base a is a positive constant; the variable x is the exponent. This single structural choice variable in the exponent, not the base is what distinguishes exponential functions from power functions and gives them their characteristic "repeated multiplication" behaviour.

The one-sentence idea:

  An exponential function has the form f(x) = aˣ. Its derivative and integral
  formulas follow from the base-e special case d/dx eˣ = eˣ, and its inverse
  is the logarithm.

The one-formula summary:

  GENERAL:        f(x) = aˣ  (a > 0, a ≠ 1).
  NATURAL (base e): f(x) = eˣ,  e ≈ 2.718281828...
  DERIVATIVE:     d/dx (aˣ) = aˣ ln a;   d/dx (eˣ) = eˣ.
  CHAIN RULE:     d/dx (eᵘ) = eᵘ · u′,   d/dx (aᵘ) = aᵘ (ln a) · u′.
  INTEGRAL:       ∫ eˣ dx = eˣ + C;   ∫ aˣ dx = aˣ / ln a + C.
  INVERSE:        ln x and eˣ are inverses:  ln(eˣ) = x,  e^(ln x) = x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT MAKES A FUNCTION EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The defining feature is where the variable sits.

  EXPONENTIAL:     y = 2ˣ,   y = 3ˣ,   y = eˣ,   y = (1/2)ˣ,   y = aˣ.
    → The variable x is in the exponent. The base is a constant.

  POWER FUNCTION:  y = x²,   y = x³,   y = x^(1/2),   y = x^π.
    → The variable x is in the base. The exponent is a constant.

  NOT EXPONENTIAL (neither, or a combination):
    y = xˣ  variable in *both* positions (treat with log differentiation).
    y = x · eˣ  product of power and exponential (an exponential-times-polynomial).

  DIAGNOSTIC:

    Ask: "Is the variable up top (in the exponent)?"
      Yes → exponential.
      No (variable at the base) → power.
      Both → neither in the pure sense.

  WHY IT MATTERS:

    Power functions and exponential functions have completely different
    derivatives, integrals, and growth patterns. Confusing them is one of
    the most common mistakes in calculus see §18.

  UNITS OF THE BASE:

    The base a of aˣ must be a *positive* real number (so that aˣ is defined
    for all real x). The restriction a ≠ 1 avoids the degenerate constant
    function 1ˣ = 1. The classical restriction a > 0 is needed because
    negative bases give undefined values at fractional exponents (e.g.,
    (−2)^(1/2) is not real).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL FORM AND TWO REGIMES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = aˣ with a > 0, a ≠ 1, the behaviour splits into two regimes.

  CASE 1 EXPONENTIAL GROWTH (a > 1):

    As x increases, aˣ increases. The growth is "multiplicative" every
    unit step in x multiplies the value by a.

    Examples:
      a = 2:  2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, ...
      a = e:  e⁰ = 1, e¹ ≈ 2.718, e² ≈ 7.389, e³ ≈ 20.086, ...
      a = 10: 10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1000, ...

    The number of digits grows linearly in x the classic signature of
    exponential growth. The *value* grows exponentially, not the exponent.

  CASE 2 EXPONENTIAL DECAY (0 < a < 1):

    As x increases, aˣ decreases. Written with a = 1/b where b > 1:

      aˣ = (1/b)ˣ = b^(−x).

    So exponential decay with base a is equivalent to exponential growth
    with base b = 1/a, with the sign of x reversed.

    Examples:
      a = 1/2:  (1/2)⁰ = 1, (1/2)¹ = 0.5, (1/2)² = 0.25, ...
      a = 1/e:  e^(−1) ≈ 0.368, e^(−2) ≈ 0.135, e^(−3) ≈ 0.050, ...

  THE CRITICAL THRESHOLD (a = 1):

    If a = 1, then 1ˣ = 1 for all x a constant function, not exponential.
    Hence the exclusion a ≠ 1.

  GROWTH RATE INTERPRETATION:

    For a = eᵏ (with k the "rate constant"):
      • k > 0 → exponential growth with rate constant k.
      • k < 0 → exponential decay with rate constant |k|.

    This reparametrisation is used in every application (§14–§15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DOMAIN, RANGE, AND THE "NEVER NEGATIVE" PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = aˣ (a > 0, a ≠ 1):

  DOMAIN:  (−∞, ∞).

    For every real x, aˣ is defined. This includes negative x (a⁻¹ = 1/a),
    zero (a⁰ = 1), fractional x (a^(1/2) = √a), and irrational x (a^π,
    defined via the exponential-logarithm identity aˣ = e^(x ln a)).

  RANGE:  (0, ∞).

    The output of aˣ is *always* strictly positive. There is no real x
    for which aˣ = 0, and there is no real x for which aˣ < 0.

  GRAPHICAL CONSEQUENCES:

    • The graph lies entirely above the x-axis.
    • The x-axis (y = 0) is a horizontal asymptote: aˣ → 0 as x → −∞.
    • There is no x-intercept.
    • There is exactly one y-intercept: at (0, 1).

  VERIFYING THE SIGN:

    For a > 1: aˣ ≥ 1 for x ≥ 0, and 0 < aˣ ≤ 1 for x ≤ 0.
    For 0 < a < 1: 0 < aˣ ≤ 1 for x ≥ 0, and aˣ ≥ 1 for x ≤ 0.

  A SMALL SUBTLETY:

    aˣ = e^(x ln a) this is the universal definition of a general
    exponential function, used to make sense of irrational exponents.
    It reduces every aˣ to the special function eᵘ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE UNIVERSAL POINT (0, 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every exponential function passes through (0, 1):

  a⁰ = 1  for every a > 0.

  CONSEQUENCES:

    • The y-intercept of y = aˣ is always (0, 1) independent of the base.
    • The graphs of all exponential functions of the form aˣ cross at this
      single point.
    • Comparing graphs: for x > 0, larger a gives larger aˣ; for x < 0,
      larger a gives smaller aˣ. At x = 0, all agree.

  THE SLOPE AT (0, 1):

    The slope of the tangent line to y = aˣ at x = 0 is:

      y′(0) = a⁰ ln a = ln a.

    • For a = e: slope = ln e = 1 (the unique base with slope 1 at (0, 1)).
    • For a > e: slope > 1 (steeper at the y-intercept).
    • For a < e: slope < 1 (shallower at the y-intercept).

  THIS IS THE DEFINING PROPERTY OF e:

    e is the unique positive base for which the exponential function has
    slope 1 at the y-intercept equivalently, for which the function equals
    its own derivative everywhere:

      d/dx (eˣ) = eˣ.

    Every other base a has derivative d/dx (aˣ) = aˣ ln a, which differs
    from aˣ by the constant factor ln a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE GRAPHS OF 2ˣ AND (1/2)ˣ GROWTH VS. DECAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The contrast between a > 1 (growth) and 0 < a < 1 (decay) is clearest when we plot them side by side.

  y = 2ˣ (GROWTH, a = 2 > 1):

    Key points: (−3, 0.125), (−2, 0.25), (−1, 0.5), (0, 1), (1, 2),
                (2, 4), (3, 8).

    As x → ∞: 2ˣ → ∞. The graph rises ever more steeply.
    As x → −∞: 2ˣ → 0⁺. The graph approaches the x-axis from above.
    Horizontal asymptote: y = 0 (left side only).

  y = (1/2)ˣ = 2^(−x) (DECAY, a = 1/2 < 1):

    Key points: (−3, 8), (−2, 4), (−1, 2), (0, 1), (1, 0.5), (2, 0.25),
                (3, 0.125).

    As x → ∞: (1/2)ˣ → 0⁺. The graph approaches the x-axis from above.
    As x → −∞: (1/2)ˣ → ∞. The graph rises steeply to the left.
    Horizontal asymptote: y = 0 (right side only).

  THE REFLECTION RELATIONSHIP:

    y = (1/2)ˣ = 2^(−x) is the reflection of y = 2ˣ across the y-axis.
    This is the geometric content of the "decay is growth with x reversed"
    observation from §2.

  BOTH GRAPHS:

    • Pass through (0, 1).
    • Are always positive.
    • Have the x-axis as a one-sided horizontal asymptote.
    • Are strictly monotonic (increasing for growth, decreasing for decay).
    • Never cross the x-axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EXPONENTIAL GROWTH MULTIPLICATIVE BEHAVIOUR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The defining characteristic of exponential growth: the value is multiplied by a fixed factor each time x increases by 1.

  FOR y = 2ˣ:

    Step from x = 0 to x = 1:  2⁰ → 2¹ = 1 → 2 (× 2).
    Step from x = 1 to x = 2:  2¹ → 2² = 2 → 4 (× 2).
    Step from x = 2 to x = 3:  2² → 2³ = 4 → 8 (× 2).
    Step from x = 3 to x = 4:  2³ → 2⁴ = 8 → 16 (× 2).

    Every unit step in x multiplies the value by 2.

  GENERAL: y = aˣ multiplies by a per unit step.

  EXPONENTIAL VS. LINEAR GROWTH:

    Linear:        y = 2x  →  outputs: 2, 4, 6, 8, 10, ...   (× adds 2 each step)
    Exponential:   y = 2ˣ  →  outputs: 2, 4, 8, 16, 32, ...   (× multiplies by 2 each step)

    The exponential "runs away" after enough steps, it will surpass any
    linear function (in fact, any polynomial function). This is the content
    of the growth-rate hierarchy (exponential ≫ polynomial ≫ log).

  COMPARISON: y = x² vs. y = 2ˣ

    | x | x²  | 2ˣ  |
    |---|-----|-----|
    | 0 | 0   | 1   |
    | 1 | 1   | 2   |
    | 2 | 4   | 4   |   ← equal here
    | 3 | 9   | 8   |
    | 4 | 16  | 16  |   ← equal here
    | 5 | 25  | 32  |
    | 6 | 36  | 64  |
    | 7 | 49  | 128 |
    | 8 | 64  | 256 |
    | 10| 100 | 1024|
    | 20| 400 | ~10⁶|

    Beyond x = 4, 2ˣ dominates x² forever. Polynomials grow like xⁿ, but
    exponentials grow like aˣ and aˣ eventually beats any fixed power.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXPONENTIAL DECAY MULTIPLICATIVE DECREASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For 0 < a < 1, every unit step in x multiplies the value by a factor less than 1.

  FOR y = (1/2)ˣ:

    Step from 0 to 1: (1/2)⁰ → (1/2)¹ = 1 → 0.5 (× 1/2).
    Step from 1 to 2: (1/2)¹ → (1/2)² = 0.5 → 0.25 (× 1/2).
    Step from 2 to 3: (1/2)² → (1/2)³ = 0.25 → 0.125 (× 1/2).
    ...

    Each unit step halves the value. The values decrease geometrically:
    1, 1/2, 1/4, 1/8, 1/16, 1/32, ...

  HALF-LIFE VIEW:

    For decay with base 1/2, the "half-life" (time for the value to halve)
    is 1 unit. For general decay with base a = e^(−k), the half-life is:

      t_{1/2} = ln(2) / k ≈ 0.693 / k.

    This is the radioactive-decay formula (§15).

  DECAY VS. "NEGATIVE GROWTH":

    Exponential decay is *not* the same as "negative exponential growth."
    A decaying function stays positive and approaches zero asymptotically.
    A negative function would cross the axis. The right mental model is:
    "multiplied by a factor < 1 each step" not "decreasing exponentially
    in the negative direction."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE NUMBER e DEFINITION AND SIGNIFICANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The base e is the single most important constant in calculus:

  e ≈ 2.718281828459045...

  DEFINITIONS OF e (any of these is standard):

    LIMIT DEFINITION:

      e = lim(n→∞) (1 + 1/n)ⁿ.

      This is the classic definition e arises from compound interest
      with continuous compounding: (1 + 1/n)ⁿ → e as n → ∞.

    SERIES DEFINITION:

      e = Σ_{n=0}^∞ 1/n! = 1 + 1/1! + 1/2! + 1/3! + 1/4! + ...
        = 1 + 1 + 0.5 + 0.1666... + 0.04166... + ...
        ≈ 2.71828.

    CALCULUS DEFINITION:

      e is the unique positive real number such that:

        d/dx (eˣ) = eˣ.

      Equivalently: the slope of y = aˣ at x = 0 is 1 if and only if a = e.

    INTEGRAL DEFINITION:

      e is the unique positive real number such that:

        ∫₁^e (1/x) dx = 1.

      Equivalently: ln(e) = 1.

  WHY e IS SPECIAL:

    For any other base a ≠ e, d/dx (aˣ) = aˣ · ln a carries an extra
    constant factor ln a. Only for a = e does ln a = 1, so the derivative
    simplifies to d/dx (eˣ) = eˣ the function equals its own derivative.

    This self-similarity is the defining property of the exponential
    function. It makes eᵘ the natural building block for every exponential
    derivative and integral in calculus, and it makes ln the natural
    logarithm (inverse of eˣ).

  OTHER BASE-RELATIONS:

    aˣ = e^(x ln a). Every exponential function is a base-e exponential
    with a rescaled exponent. This identity is used to differentiate,
    integrate, and solve equations involving aˣ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE DERIVATIVE OF aˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the general exponential function f(x) = aˣ (a > 0, a ≠ 1):

  d/dx (aˣ) = aˣ · ln a.

  DERIVATION (from the limit definition):

    f′(x) = lim(h→0) [a^(x+h) − aˣ] / h
          = lim(h→0) [aˣ · a^h − aˣ] / h
          = aˣ · lim(h→0) (a^h − 1) / h.

    The remaining limit is, by definition, ln a:

      lim(h→0) (a^h − 1) / h = ln a.

    Therefore: f′(x) = aˣ · ln a.

  ALTERNATIVE DERIVATION (via base e):

    Write aˣ = e^(x ln a). By the Chain Rule:

      d/dx (e^(x ln a)) = e^(x ln a) · d/dx (x ln a)
                       = e^(x ln a) · ln a
                       = aˣ · ln a.

  EXAMPLES:

    d/dx (2ˣ)  = 2ˣ ln 2.
    d/dx (3ˣ)  = 3ˣ ln 3.
    d/dx (10ˣ) = 10ˣ ln 10.
    d/dx (eˣ)  = eˣ ln e = eˣ · 1 = eˣ.

  THE SPECIAL CASE (a = e):

    d/dx (eˣ) = eˣ.

    The function equals its own derivative the defining property of e.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE FOR EXPONENTIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the exponent is a function u(x) rather than just x, the Chain Rule applies.

  FORMULA:

    d/dx (e^(u(x))) = e^(u(x)) · u′(x).

    d/dx (a^(u(x))) = a^(u(x)) · (ln a) · u′(x).

  STRUCTURE:

    "Derivative of the outside (exponential) times derivative of the
    inside (exponent)." The exponent's derivative becomes a multiplicative
    factor.

  WORKED EXAMPLES:

    d/dx (e^(3x))  = e^(3x) · 3 = 3e^(3x).

    d/dx (e^(x²))  = e^(x²) · 2x = 2x e^(x²).

    d/dx (e^(−x))  = e^(−x) · (−1) = −e^(−x).

    d/dx (e^(sin x)) = e^(sin x) · cos x.

    d/dx (e^(√x))  = e^(√x) · 1/(2√x).

    d/dx (2^(3x))  = 2^(3x) · (ln 2) · 3 = 3(ln 2) 2^(3x).

    d/dx (a^(x²))  = a^(x²) · (ln a) · 2x.

    d/dx (x · eˣ)  = (Product Rule) 1 · eˣ + x · eˣ = eˣ(1 + x).

    d/dx (eˣ / x)  = (Quotient Rule) [eˣ · x − eˣ · 1] / x²
                   = eˣ(x − 1) / x².

  THE PATTERN:

    The exponential part (eᵘ or aᵘ) always reappears in the derivative,
    multiplied by the exponent's derivative (and by ln a for non-e bases).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INTEGRAL OF aˣ AND eᵘ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FOR eˣ:

    ∫ eˣ dx = eˣ + C.

    The antiderivative of eˣ is itself mirror of the derivative property.

  FOR aˣ (a > 0, a ≠ 1):

    ∫ aˣ dx = aˣ / ln a + C.

    DERIVATION: differentiate aˣ / ln a to check:
      d/dx [aˣ / ln a] = [aˣ ln a] / ln a = aˣ. ✓

  FOR eᵘ (WITH CHAIN RULE):

    If the integrand has the form eᵘ · u′ (i.e., the exponent's derivative
    appears as a factor), substitute u:

      ∫ eᵘ · u′ dx = eᵘ + C.

  FOR aᵘ (WITH CHAIN RULE):

    ∫ aᵘ · (ln a) · u′ dx = aᵘ + C.

    In practice, integrate by substituting u = exponent, du = u′ dx:

      ∫ aᵘ dx = (1/ln a) aᵘ / ... but simpler is:

      ∫ aᵘ · (ln a) du / (ln a) = ∫ aᵘ du = aᵘ / ln a.

  WORKED EXAMPLES:

    ∫ eˣ dx = eˣ + C.

    ∫ 5eˣ dx = 5eˣ + C.        (constant multiple)

    ∫ (eˣ + x²) dx = eˣ + x³/3 + C.    (sum rule)

    ∫ 2ˣ dx = 2ˣ / ln 2 + C.

    ∫ e^(3x) dx = (1/3) e^(3x) + C.     (substitution u = 3x, du = 3 dx)

    ∫ x e^(x²) dx = (1/2) e^(x²) + C.   (substitution u = x², du = 2x dx;
                                          integrand = (1/2) eᵘ du)

    ∫ e^(−x) dx = −e^(−x) + C.

  PATTERN RECOGNITION:

    An integral of the form ∫ (exponential) · (derivative of the exponent) dx
    is a "substitution-ready" integral. This is the most common situation in
    textbook exercises.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SOLVING EXPONENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two strategies:

  STRATEGY 1 MATCH BASES (when both sides are powers of the same base):

    Solve 2ˣ = 8:
      8 = 2³, so 2ˣ = 2³ → x = 3.

    Solve 3^(2x) = 27:
      27 = 3³, so 3^(2x) = 3³ → 2x = 3 → x = 3/2.

    Solve 4ˣ = 2^(x+3):
      4ˣ = (2²)ˣ = 2^(2x). So 2^(2x) = 2^(x+3) → 2x = x + 3 → x = 3.

  STRATEGY 2 LOGARITHMS (when bases don't match):

    Solve 2ˣ = 7:
      Take ln of both sides: ln(2ˣ) = ln 7 → x ln 2 = ln 7 → x = ln 7 / ln 2.

    Solve e^(2x) = 5:
      ln both sides: 2x = ln 5 → x = (ln 5)/2.

    Solve 5 · e^(−3x) = 1:
      Divide by 5: e^(−3x) = 1/5.
      ln both sides: −3x = ln(1/5) = −ln 5 → x = (ln 5)/3.

  MULTI-STEP EXAMPLES:

    Solve e^(2x) − 3eˣ + 2 = 0:
      Let u = eˣ. Then e^(2x) = u². The equation becomes u² − 3u + 2 = 0.
      Factor: (u − 1)(u − 2) = 0 → u = 1 or u = 2.
      Back-substitute: eˣ = 1 → x = 0;  eˣ = 2 → x = ln 2.
      Solutions: x = 0 or x = ln 2.

    This is the "quadratic in disguise" pattern common in exponential
    equations of the form a · e^(2x) + b · eˣ + c = 0.

  THE PRINCIPLE:

    • Exponential equations can be solved by logarithms because logarithms
      "undo" the exponent they are the inverse operation.
    • The equation ln(aˣ) = x ln a is the key identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXPONENTIAL AND LOGARITHM INVERSE RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The natural exponential eˣ and the natural logarithm ln x are inverse functions.

  DEFINITION:

    y = eˣ  ⇔  x = ln y  (for y > 0).

  INVERSE IDENTITIES:

    ln(eˣ) = x       for all real x.
    e^(ln x) = x     for all x > 0.

  GRAPHICAL:

    The graphs of y = eˣ and y = ln x are reflections across the line y = x.

    Key point on eˣ: (0, 1) reflects to key point on ln: (1, 0).
    Horizontal asymptote of eˣ (y = 0) reflects to vertical asymptote
    of ln x (x = 0).

  DOMAIN-RANGE SWAP:

    eˣ:  domain (−∞, ∞),      range (0, ∞).
    ln:  domain (0, ∞),       range (−∞, ∞).

  LOGARITHM RULES (needed for solving exponential equations):

    ln(ab) = ln a + ln b.
    ln(a/b) = ln a − ln b.
    ln(aⁿ) = n ln a.
    ln 1 = 0.
    ln e = 1.
    log_a(x) = ln x / ln a  change of base.

  THE DERIVATIVE RELATIONSHIP:

    Since eˣ and ln x are inverses:

      d/dx (eˣ) = eˣ     (the function is its own derivative),
      d/dx (ln x) = 1/x   (the "missing" derivative that closes the circle).

  WHY THE BASE MUST BE e:

    For any other base a, the inverse is log_a x, whose derivative is
    1/(x ln a). Only when a = e (so ln a = 1) does the derivative simplify
    to 1/x. So the pair (eˣ, ln x) is the "clean" inverse pair in calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EXPONENTIAL GROWTH MODELS REAL-WORLD APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Standard form of an exponential growth model:

  P(t) = P₀ e^(kt),   k > 0,

where:

  P₀ = initial quantity (at t = 0).
  P(t) = quantity at time t.
  k = growth constant (units: 1/time).
  e^(kt) = the growth factor multiplied by eᵏ per unit time.

  DERIVATIVE (rate of change):

    P′(t) = k P₀ e^(kt) = k P(t).

    The rate of growth is proportional to the current quantity the hallmark
    of exponential growth.

  DOUBLING TIME:

    Time for the quantity to double:

      P(t) = 2P₀  ⇒  e^(kt) = 2  ⇒  kt = ln 2  ⇒  t_double = ln 2 / k.

  EXAMPLES:

    POPULATION GROWTH:

      A city of 100,000 people grows at 3% per year (k = 0.03).
      P(t) = 100,000 e^(0.03t).
      After 10 years: P(10) = 100,000 e^(0.3) ≈ 100,000 · 1.350 ≈ 135,000.
      Doubling time: ln 2 / 0.03 ≈ 23.1 years.

    COMPOUND INTEREST (CONTINUOUS):

      Money in an account earns continuous interest at rate r.
      A(t) = A₀ e^(rt).
      $1000 at 5% for 10 years: A(10) = 1000 e^(0.5) ≈ $1648.72.

    BACTERIAL GROWTH:

      A bacterial colony of 100 doubles every 30 minutes (k = ln 2 / 0.5 ≈ 1.386 per hour).
      After 3 hours: P(3) = 100 e^(1.386·3) ≈ 100 e^(4.159) ≈ 6400.

    AMORTISATION (DECAY OF A BALANCE, but growth of debt):

      With continuous compounding, a debt grows as D(t) = D₀ e^(rt).
      With regular payments, the ODE changes but the exponential is still
      the fundamental solution.

  THE KEY PATTERN:

    Exponential growth has a *constant doubling time* independent of
    how large the quantity has grown. This is what makes it feel "explosive"
    to human observers: every fixed interval of time sees the same *factor*
    of growth, but the *absolute* amount added per interval grows without
    bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. EXPONENTIAL DECAY MODELS REAL-WORLD APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Standard form of an exponential decay model:

  P(t) = P₀ e^(−kt),   k > 0.

  DERIVATIVE:

    P′(t) = −k P₀ e^(−kt) = −k P(t).

    The rate of decay is proportional to the current quantity a hallmark
    of exponential decay (radioactive decay, drug clearance, cooling).

  HALF-LIFE:

    Time for the quantity to halve:

      P(t) = P₀ / 2  ⇒  e^(−kt) = 1/2  ⇒  −kt = −ln 2  ⇒  t_{1/2} = ln 2 / k.

  EXAMPLES:

    RADIOACTIVE DECAY:

      Carbon-14 has a half-life of ~5730 years. If a sample has an activity
      of 100 Bq initially, after 10,000 years:

        k = ln 2 / 5730 ≈ 1.21 × 10⁻⁴ per year.
        P(10000) = 100 e^(−1.21×10⁻⁴ · 10000) = 100 e^(−1.21) ≈ 29.8 Bq.

    MEDICINE CLEARANCE:

      A drug with half-life 6 hours: initial concentration 100 mg/L.
      After 24 hours (4 half-lives): 100 / 2⁴ = 100/16 = 6.25 mg/L.

    NEWTON'S COOLING (simplified):

      An object at temperature T₀ cooling to ambient temperature T_env:

        T(t) = T_env + (T₀ − T_env) e^(−kt).

      As t → ∞: T(t) → T_env. Exponential decay of the temperature excess.

    DEPRECIATION:

      A car's value decays exponentially: V(t) = V₀ e^(−kt).
      Unlike straight-line depreciation, exponential depreciation gives
      a constant *percentage* decrease per year.

  THE KEY PATTERN:

    Exponential decay has a *constant half-life* independent of how much
    remains. Each half-life interval halves the quantity, no matter the
    starting value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE EULER IDENTITY AND EXPONENTIAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Extending the exponential to complex arguments yields Euler's formula:

  e^(iθ) = cos θ + i sin θ,   i² = −1.

  CONSEQUENCE (Euler's identity):

    e^(iπ) = −1  ⇒  e^(iπ) + 1 = 0.

  RELEVANCE TO THIS TOPIC:

    Euler's formula shows that the exponential function on ℂ wraps the
    exponential growth/decay of the real line into rotation on the unit
    circle of the complex plane. The exponential function is the *same*
    function at all levels real, complex, matrix and it unifies
    exponential growth, oscillation, and the trigonometric functions.

    This is beyond the immediate scope of single-variable calculus but is
    the reason the exponential function is considered one of the most
    important in all of mathematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Different problems involving exponential functions call for different workflows.

  DIFFERENTIATION PROBLEMS:

    Step 1 Identify the base: e, or some a ≠ e?
    Step 2 Identify whether the exponent is x or a function u(x).
    Step 3 Differentiate:
      eˣ → eˣ.
      aˣ → aˣ ln a.
      eᵘ → eᵘ u′.
      aᵘ → aᵘ (ln a) u′.
    Step 4 Apply Product, Quotient, or Chain Rule as needed.
    Step 5 Simplify.

  INTEGRATION PROBLEMS:

    Step 1 Check if the integrand has the form eᵘ · u′.
      If yes: ∫ eᵘ u′ dx = eᵘ + C.
    Step 2 Check if the integrand has the form aᵘ · (ln a) · u′.
      If yes: ∫ aᵘ (ln a) u′ dx = aᵘ + C.
    Step 3 If not, look for other patterns: split the integrand, use
      substitution, or apply integration by parts.
    Step 4 Report with +C (indefinite) or evaluate limits (definite).

  SOLVING EQUATIONS:

    Step 1 If both sides are powers of the same base, match exponents.
    Step 2 Otherwise, take the logarithm of both sides and apply log rules.
    Step 3 If the equation is quadratic in eˣ (or aˣ), substitute u = eˣ
      and solve the resulting quadratic.
    Step 4 Check the domain (x > 0 for logarithms, positive outputs for
      exponentials).

  MODELLING PROBLEMS:

    Step 1 Identify whether the situation involves growth or decay.
    Step 2 Fit the model P(t) = P₀ e^(kt) (k > 0 for growth, k < 0 for decay).
    Step 3 Use the given data to determine P₀ and k.
    Step 4 Answer the question asked (value at a time, doubling/half-life,
      rate of change, etc.).
    Step 5 Check units and sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing exponential and power functions.
    d/dx (x²) = 2x (Power Rule). d/dx (2ˣ) = 2ˣ ln 2 (exponential Rule).
    The two are entirely different variable in the base vs. variable in
    the exponent.

  Mistake 2: Forgetting the ln a factor.
    d/dx (aˣ) = aˣ ln a, not aˣ. Only for a = e does the ln a factor
    collapse to 1.

  Mistake 3: Forgetting the Chain Rule factor u′.
    d/dx (e^(3x)) = 3e^(3x), not e^(3x). The exponent's derivative is a
    multiplicative factor.

  Mistake 4: Applying the Power Rule to eˣ.
    d/dx (eˣ) ≠ x e^(x−1). The Power Rule does not apply the variable is
    in the *exponent*, not the base.

  Mistake 5: Applying the exponential Rule to xⁿ.
    d/dx (x³) ≠ x³ ln x. The variable is in the *base*, not the exponent
    use the Power Rule.

  Mistake 6: Forgetting the +C for indefinite integrals.
    ∫ eˣ dx = eˣ + C, not eˣ. Omitting the +C loses the family of
    antiderivatives.

  Mistake 7: Getting the sign wrong for e^(−x).
    d/dx (e^(−x)) = −e^(−x), not e^(−x). The chain-rule factor is −1.

  Mistake 8: Forgetting to divide by u′ when integrating.
    ∫ e^(3x) dx = (1/3) e^(3x) + C, not 3e^(3x) + C. The factor is 1/(the
    exponent's derivative), not the derivative itself.

  Mistake 9: Writing aˣ = xᵃ.
    aˣ (exponential) and xᵃ (power) are different. For a = 2 and x = 3:
    2³ = 8, but 3² = 9. They differ for almost every (a, x).

  Mistake 10: Taking ln of a sum.
    ln(a + b) ≠ ln a + ln b. The log rules apply to *products* and
    *quotients*, not sums. ln(a + b) does not simplify.

  Mistake 11: Forgetting that ln and e are inverse.
    ln(eˣ) = x. Do not confuse ln(eˣ) with (ln e)ˣ = 1ˣ = 1.

  Mistake 12: Misusing the change-of-base formula.
    log_a(x) = ln x / ln a, not ln(x/a) or (ln x)/(ln a) inverted.
    For solving aˣ = b, the correct step is x = ln b / ln a (or equivalently
    log_a b).

  Mistake 13: Treating 0⁰ as 1.
    0⁰ is indeterminate in general; 1 is the convention in some contexts
    (set theory, combinatorics), but for exponential-function purposes,
    a⁰ = 1 requires a ≠ 0 (and a > 0 for the full-domain exponential).
    In this topic, a > 0, so a⁰ = 1 is safe.

  Mistake 14: Forgetting the domain restriction on ln.
    ln x requires x > 0. Taking ln of both sides of an equation requires
    both sides to be positive. If one side can be negative, the log operation
    is invalid you may be missing solutions or introducing extraneous ones.

  Mistake 15: Misidentifying growth vs. decay.
    0 < a < 1 gives decay for increasing x but if the exponent is
    a *negative* multiple (e.g., (1/2)^(−x)), it's actually growth. Check
    both the base and the exponent's sign.

  Mistake 16: Confusing P′(t) = k P(t) with P′(t) = k P₀.
    The rate of exponential growth depends on the *current* quantity P(t),
    not the initial quantity P₀. This is what makes the growth exponential.

  Mistake 17: Using the linear formula instead of the exponential one.
    Compound interest with continuous compounding is A = A₀ e^(rt), not
    A = A₀(1 + rt) (simple interest) or A₀(1 + r)^t (annual compounding).
    The continuous form requires e.

  Mistake 18: Taking the derivative of ln a as a variable.
    In d/dx (aˣ) = aˣ ln a, the factor ln a is a *constant* (a does not
    depend on x). Do not treat it as if it could be differentiated or
    simplified. If the base a itself depended on x (as in xˣ), a different
    treatment is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    f(x) = aˣ,   a > 0, a ≠ 1.

  SPECIAL BASE:
    e ≈ 2.718281828..., the unique base with d/dx (eˣ) = eˣ.

  GROWTH vs. DECAY:
    a > 1: exponential growth.
    0 < a < 1: exponential decay.

  DOMAIN / RANGE:
    Domain: (−∞, ∞).
    Range: (0, ∞) always positive.
    Y-intercept: (0, 1).
    Horizontal asymptote: y = 0.
    No x-intercept.

  LOGARITHM (inverse):
    ln(eˣ) = x.
    e^(ln x) = x  (x > 0).
    Graphs are reflections across y = x.

  DERIVATIVES:
    d/dx (aˣ) = aˣ ln a.
    d/dx (eˣ) = eˣ.
    d/dx (eᵘ) = eᵘ · u′.
    d/dx (aᵘ) = aᵘ · (ln a) · u′.

  INTEGRALS:
    ∫ eˣ dx = eˣ + C.
    ∫ aˣ dx = aˣ / ln a + C.
    ∫ eᵘ · u′ dx = eᵘ + C  (when u′ appears as factor).
    ∫ aᵘ · (ln a) · u′ dx = aᵘ + C.

  USEFUL LIMITS:
    lim(x→−∞) eˣ = 0.
    lim(x→+∞) eˣ = ∞.
    lim(x→0⁺) ln x = −∞.
    lim(x→+∞) ln x = ∞.
    lim(n→∞) (1 + 1/n)ⁿ = e.

  STANDARD MACLAURIN SERIES:
    eˣ = Σ_{n=0}^∞ xⁿ / n! = 1 + x + x²/2! + x³/3! + ...

  GROWTH / DECAY MODELS:
    P(t) = P₀ e^(kt)   (k > 0: growth; k < 0: decay).
    Rate: P′(t) = k P(t).
    Doubling time: ln 2 / k  (k > 0).
    Half-life:      ln 2 / |k|  (k < 0).

  WORKED EXAMPLES:
    d/dx (2ˣ) = 2ˣ ln 2.
    d/dx (e^(3x)) = 3e^(3x).
    d/dx (e^(x²)) = 2x e^(x²).
    d/dx (x eˣ) = eˣ(1 + x).
    ∫ eˣ dx = eˣ + C.
    ∫ 5eˣ dx = 5eˣ + C.
    ∫ 2ˣ dx = 2ˣ / ln 2 + C.
    ∫ e^(3x) dx = (1/3) e^(3x) + C.
    ∫ x e^(x²) dx = (1/2) e^(x²) + C.
    Solve 2ˣ = 7:  x = ln 7 / ln 2 ≈ 2.807.
    Solve e^(2x) − 3eˣ + 2 = 0:  x = 0 or x = ln 2.
    Population 100,000, k = 0.03/yr: P(10) = 100,000 e^(0.3) ≈ 135,000;
      doubling time ≈ 23.1 years.
    Carbon-14 (t½ ≈ 5730 yr) after 10,000 yr: ~29.8% of initial activity.
    $1000 at 5% continuous for 10 yr: 1000 e^(0.5) ≈ $1648.72.

  UNITS AND SCALES:
    k has units of 1/time.
    P₀ has units of the quantity being modelled.
    t has units of time.

  CONNECTIONS:
    Exponential and logarithm are inverse.
    Euler's formula e^(iθ) = cos θ + i sin θ links exponential and
      trigonometric functions.
    e is the natural base because it makes d/dx (eˣ) = eˣ and
      ∫ (1/x) dx = ln x.
    Growth-rate hierarchy: exponential ≫ polynomial ≫ logarithm.
    The exponential function is the solution to y′ = y and to every
      linear differential equation with constant coefficients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An exponential function has the form f(x) = aˣ, with the variable in
  the exponent. Its defining behaviour is *repeated multiplication*: each
  unit step in x multiplies the value by a. The special base e makes the
  function self-similar (d/dx eˣ = eˣ and ∫ eˣ dx = eˣ + C), and it makes
  ln the natural inverse.

The five operational truths:

  1. The variable in the exponent that is the definition.
       aˣ with variable x, versus xᵃ with variable base, are different
       functions with different derivatives and different growth patterns.
       The distinguishing check: is the variable "up top"? If yes, it is
       exponential.

  2. Base e is the special base for calculus.
       Only for a = e does the derivative of the exponential equal the
       function itself. That self-similarity makes eᵘ the natural
       building block for every exponential derivative and integral:
       d/dx (eᵘ) = eᵘ u′, ∫ eᵘ u′ dx = eᵘ + C. Every other base is just
       e^(x ln a) in disguise.

  3. The derivative and integral rules reflect the base.
       d/dx (aˣ) = aˣ ln a, ∫ aˣ dx = aˣ / ln a + C, with ln a as the
       "exchange rate" between the base-a and base-e systems. For a = e,
       ln e = 1 and the exchange rate disappears.

  4. The Chain Rule is essential for composite exponents.
       When the exponent is u(x) rather than x, both the derivative and
       the integral pick up the u′ factor. This is the single most common
       technique in textbook problems involving e^(something).

  5. Exponential and logarithm are inverse one undoes the other.
       ln(eˣ) = x and e^(ln x) = x. Solving exponential equations requires
       logarithms; solving logarithmic equations requires exponentials.
       The graphs are reflections across y = x, and the domain/range swap
       accordingly.

The connection to the rest of calculus:

  The exponential function is the second-most fundamental function in
  calculus (after the polynomial), and it appears throughout:

    • Derivatives: eˣ, aˣ, eᵘ with the chain-rule factor u′.
    • Integrals: ∫ eᵘ u′ dx = eᵘ + C the "substitution-ready" pattern.
    • Differential equations: y′ = ky has solution y = Ce^(kt) the
      fundamental solution of exponential growth and decay.
    • Series: eˣ = Σ xⁿ/n! the Maclaurin series that converges everywhere.
    • Limits: e arises from lim(n→∞) (1 + 1/n)ⁿ; growth-rate comparisons
      (eˣ ≫ xⁿ ≫ ln x) use the exponential as the fastest standard growth.
    • Inverse functions: the ln function is the inverse of eˣ, and this
      inverse relationship drives all logarithmic differentiation.
    • Complex analysis: e^(iθ) = cos θ + i sin θ, connecting exponential
      to trigonometry.

  The single most important formula:
    d/dx (eᵘ) = eᵘ u′,   and its integral twin   ∫ eᵘ u′ dx = eᵘ + C.

  The single most important idea:
    Exponential functions change by *repeated multiplication* the
    defining feature that makes them the natural language for growth,
    decay, and any process where the rate of change is proportional to
    the current quantity. The base-e version (eˣ) is special because
    the function and its derivative are identical, which is why calculus
    uses e as the standard base for all exponential formulas.
  `,
  examples: [
    "f(x) = 2ˣ → exponential growth (a = 2 > 1), passes through (0, 1), HA y = 0",
    "f(x) = (1/2)ˣ → exponential decay (0 < a < 1), reflection of 2ˣ across y-axis",
    "e ≈ 2.71828 → the unique base with d/dx(eˣ) = eˣ",
    "d/dx (2ˣ) = 2ˣ ln 2",
    "d/dx (eˣ) = eˣ",
    "d/dx (e^(3x)) = 3e^(3x) (Chain Rule, u = 3x)",
    "d/dx (e^(x²)) = 2x e^(x²) (Chain Rule, u = x²)",
    "d/dx (e^(−x)) = −e^(−x)",
    "d/dx (x eˣ) = eˣ(1 + x) (Product Rule)",
    "d/dx (2^(3x)) = 3(ln 2) 2^(3x)",
    "∫ eˣ dx = eˣ + C",
    "∫ 5eˣ dx = 5eˣ + C",
    "∫ 2ˣ dx = 2ˣ / ln 2 + C",
    "∫ e^(3x) dx = (1/3) e^(3x) + C",
    "∫ x e^(x²) dx = (1/2) e^(x²) + C (substitution u = x²)",
    "Solve 2ˣ = 8: x = 3 (matching bases: 8 = 2³)",
    "Solve 2ˣ = 7: x = ln 7 / ln 2 ≈ 2.807",
    "Solve e^(2x) − 3eˣ + 2 = 0: substitute u = eˣ; u² − 3u + 2 = 0 ⇒ u = 1 or u = 2 ⇒ x = 0 or x = ln 2",
    "ln(eˣ) = x and e^(ln x) = x the inverse identity",
    "e and ln are inverses; their graphs reflect across y = x",
    "Domain of aˣ is (−∞, ∞); range is (0, ∞); y-intercept (0, 1); HA y = 0; no x-intercept",
    "Growth vs. linear: y = 2ˣ vs. y = 2x outputs 2, 4, 8, 16, ... vs. 2, 4, 6, 8, ...",
    "Exponential beats polynomial: 2ˣ > x² for x > 4, and remains greater for all x > 4",
    "Exponential growth model: P(t) = P₀ e^(kt), k > 0, rate P′(t) = k P(t)",
    "Exponential decay model: P(t) = P₀ e^(−kt), k > 0, rate P′(t) = −k P(t)",
    "Doubling time: ln 2 / k (for growth)",
    "Half-life: ln 2 / k (for decay)",
    "Population example: 100,000 growing at 3%/year ⇒ P(t) = 100,000 e^(0.03t); P(10) ≈ 135,000; doubling time ≈ 23.1 years",
    "Compound interest (continuous): A(t) = A₀ e^(rt); $1000 at 5% for 10 years ⇒ $1648.72",
    "Radioactive decay: C-14 half-life 5730 years; after 10,000 years, ~29.8% remains",
    "Euler's formula: e^(iθ) = cos θ + i sin θ; e^(iπ) + 1 = 0",
    "Standard Maclaurin series: eˣ = Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + ...",
    "Limit definition: e = lim(n→∞) (1 + 1/n)ⁿ ≈ 2.71828",
    "Common error: confusing 2ˣ (exponential) with x² (power) different derivatives and growth patterns",
    "Common error: forgetting the ln a factor when differentiating aˣ (d/dx aˣ = aˣ ln a, not aˣ)",
    "Common error: forgetting the chain-rule factor u′ in d/dx eᵘ",
    "Common error: applying the Power Rule to eˣ (d/dx eˣ ≠ x e^(x−1))",
    "Common error: forgetting +C in indefinite integrals",
    "Common error: getting the sign wrong for e^(−x): derivative is −e^(−x), not +e^(−x)",
    "Common error: forgetting the 1/u′ factor in integrals like ∫ e^(3x) dx = (1/3)e^(3x) + C",
    "Common error: taking ln(a + b) ≠ ln a + ln b log rules apply to products, not sums",
    "Common error: ln(eˣ) ≠ (ln e)ˣ the inverse identity is ln(eˣ) = x",
    "Common error: misusing the change-of-base formula log_a x = ln x / ln a",
    "Common error: forgetting the domain restriction of ln (requires x > 0)",
    "Common error: misidentifying growth vs. decay check both the base AND the exponent's sign",
    "Common error: confusing P′(t) = k P(t) with P′(t) = k P₀ rate depends on current quantity, not initial",
    "Common error: using simple interest formula for continuous compounding use A = A₀ e^(rt)",
    "Common error: treating ln a as variable in d/dx(aˣ) ln a is a constant since a is a constant",
  ],
};

export default topic;