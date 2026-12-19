// filename: DerivativesOfSineAndCosine.ts

const topic = {
  id: "derivatives-of-sine-and-cosine",
  title: "Derivatives of Sine and Cosine",
  summary:
    "The fundamental derivative rules for sine and cosine functions: when x is measured in radians, d/dx(sin x) = cos x and d/dx(cos x) = −sin x. These two formulas are the gateway to all trigonometric differentiation. Their general Chain Rule versions are d/dx[sin(u)] = cos(u)·u' and d/dx[cos(u)] = −sin(u)·u'. The derivatives encode the fundamental relationship between sine and cosine on the unit circle: the rate of change of the vertical coordinate (sin x) is given by the horizontal coordinate (cos x), and the rate of change of the horizontal coordinate (cos x) is the negative of the vertical coordinate (−sin x). The derivative cycle repeats every four steps: sin → cos → −sin → −cos → sin (and similarly starting from cos). This four-step cycle is the mathematical origin of simple harmonic motion, wave equations, and oscillatory phenomena throughout physics and engineering. The radian measure of angles is essential the formulas d/dx(sin x) = cos x and d/dx(cos x) = −sin x only hold in radians, not degrees. This treatment develops the formal statements, the limit-based derivations (using the special limits sin h/h → 1 and (cos h − 1)/h → 0 as h → 0), the geometric intuition on the unit circle, the four-step derivative cycle, the Chain Rule versions, the Product Rule and Quotient Rule applications, a full catalogue of worked examples (constants, polynomial multipliers, nested compositions, exponentials, logarithms), the connection to simple harmonic motion and the wave equation, the role of radians, the integration connection, and the fifteen common mistakes that produce wrong answers.",
  details: `
The derivatives of sine and cosine are the two most important trigonometric derivative rules in calculus. They are simple to state, but they open the door to the differentiation of every trigonometric function, to the analysis of oscillatory phenomena, and to the solution of differential equations that describe waves, vibrations, and periodic motion.

The one-sentence idea:

  With x in radians, the derivative of sine is cosine and the derivative
  of cosine is negative sine; with the Chain Rule, these generalize to
  d/dx[sin(u)] = cos(u)·u' and d/dx[cos(u)] = −sin(u)·u'.

The one-formula summary:

  THE BASIC RULES (x in radians):

    d/dx (sin x) = cos x.
    d/dx (cos x) = −sin x.

  THE CHAIN RULE VERSIONS:

    d/dx [sin(u)] = cos(u) · u'.
    d/dx [cos(u)] = −sin(u) · u'.

  THE FOUR-STEP DERIVATIVE CYCLE:

    From sine:  sin → cos → −sin → −cos → sin → ...
    From cosine: cos → −sin → −cos → sin → cos → ...

  THE UNIT CIRCLE INTERPRETATION:

    On the unit circle, sin x is the vertical coordinate and cos x is
    the horizontal coordinate. The rate of change of the vertical
    coordinate is the horizontal coordinate, and the rate of change of
    the horizontal coordinate is the negative of the vertical
    coordinate.

  THE RADIAN REQUIREMENT:

    The formulas d/dx(sin x) = cos x and d/dx(cos x) = −sin x hold
    ONLY when x is in radians. In degrees, extra factors of π/180
    appear. Always use radian mode in calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives of sine and cosine encode the fundamental relationship between these two functions: they are the vertical and horizontal coordinates of a point moving on the unit circle.

  THE TWO RULES:

    d/dx (sin x) = cos x.
    d/dx (cos x) = −sin x.

  WHAT THEY SAY:

    • The rate of change of sin x at any point is the value of cos x
      at that point. Where sine is rising fastest (x = 0), cosine is
      at its maximum (1). Where sine is at its peak (x = π/2), cosine
      is zero.

    • The rate of change of cos x is the negative of sin x. Where
      cosine is falling fastest (x = 0), sin x is zero. Where cosine
      is at its peak (x = 0), the slope is zero.

  WHY THESE FORMULAS MATTER:

    • They are the gateway to differentiating every trigonometric
      function (tan, cot, sec, csc), via the quotient and reciprocal
      rules.

    • They are the foundation of the differential equations that
      describe simple harmonic motion, waves, and oscillations
      y'' = −y has the general solution y = A sin x + B cos x.

    • They are the reverse of the standard antiderivatives:
      ∫ cos x dx = sin x + C, ∫ sin x dx = −cos x + C.

  THE MEMORY RULE:

    "Sine becomes cosine; cosine becomes negative sine."

    Or: "Derivative of sin is cos; derivative of cos is minus sin."

  THE CRITICAL CAVEAT:

    The formulas hold ONLY when the angle x is measured in radians.
    In degrees, d/dx(sin x°) = (π/180) cos(x°), with an extra
    conversion factor. In calculus, we always work in radians unless
    stated otherwise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  BASIC DERIVATIVE RULES:

    For all real numbers x (measured in radians):

      d/dx (sin x) = cos x.
      d/dx (cos x) = −sin x.

  CHAIN RULE VERSIONS:

    For any differentiable function u(x):

      d/dx [sin(u)] = cos(u) · u'.
      d/dx [cos(u)] = −sin(u) · u'.

  HIGHER-ORDER DERIVATIVES (PATTERN):

    Starting from f(x) = sin x:
      f'(x)   = cos x.
      f''(x)  = −sin x.
      f'''(x) = −cos x.
      f⁽⁴⁾(x) = sin x.
      (and the cycle repeats).

    Starting from f(x) = cos x:
      f'(x)   = −sin x.
      f''(x)  = −cos x.
      f'''(x) = sin x.
      f⁽⁴⁾(x) = cos x.
      (and the cycle repeats).

  STRUCTURAL POINTS:

    • The formulas are statements about the LIMIT DEFINITION of the
      derivative: f'(x) = lim(h→0) [f(x+h) − f(x)]/h. The derivations
      use the special limits lim(h→0) sin h / h = 1 and
      lim(h→0) (cos h − 1)/h = 0.

    • The formulas require x in radians. In degrees, the derivatives
      pick up a factor of π/180.

    • The Chain Rule generalizes the formulas to compositions
      sin(u(x)) and cos(u(x)).

    • The negative sign in d/dx(cos x) = −sin x is essential and easy
      to forget.

    • The four-step cycle reflects the periodicity: sine and cosine
      repeat every 2π, and their derivatives repeat every 4
      applications.

  THE CONTRAST WITH INVERSE TRIG DERIVATIVES:

    sin x and cos x: derivatives are COSINE and NEGATIVE SINE
      (trigonometric).

    arcsin x and arccos x: derivatives are ALGEBRAIC (1/√(1 − x²)
      and its negative).

    The forward trig functions differentiate to trig functions; the
    inverse trig functions differentiate to algebraic expressions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DERIVATION OF d/dx(sin x) = cos x USING THE LIMIT DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formula d/dx(sin x) = cos x is not a coincidence it follows from the limit definition of the derivative and two special trigonometric limits.

  THE LIMIT DEFINITION:

    f'(x) = lim(h→0) [f(x+h) − f(x)] / h.

  APPLIED TO f(x) = sin x:

    f'(x) = lim(h→0) [sin(x+h) − sin(x)] / h.

  THE TRIGONOMETRIC IDENTITY:

    sin(x+h) = sin x cos h + cos x sin h.

  SUBSTITUTING:

    f'(x) = lim(h→0) [sin x cos h + cos x sin h − sin x] / h
          = lim(h→0) [sin x (cos h − 1) + cos x sin h] / h
          = sin x · lim(h→0) (cos h − 1)/h + cos x · lim(h→0) sin h / h.

  THE TWO SPECIAL LIMITS:

    (1) lim(h→0) sin h / h = 1.
    (2) lim(h→0) (cos h − 1)/h = 0.

  SUBSTITUTING:

    f'(x) = sin x · 0 + cos x · 1 = cos x.

  THE RESULT:

    d/dx (sin x) = cos x.

  WHY THE SPECIAL LIMITS ARE TRUE (INFORMAL):

    • sin h / h → 1 as h → 0: for small positive h, sin h ≈ h − h³/6,
      so sin h / h ≈ 1 − h²/6 → 1. For small negative h, similar
      reasoning applies (by symmetry). The limit is 1.

    • (cos h − 1)/h → 0 as h → 0: use the identity
      cos h − 1 = −2 sin²(h/2). Then
      (cos h − 1)/h = −2 sin²(h/2)/h = −[sin(h/2)/(h/2)] · [sin(h/2)]
      → −1 · 0 = 0.

  WHY THE DERIVATION MATTERS:

    It shows that d/dx(sin x) = cos x is a CONSEQUENCE of the limit
    definition and the geometry of the sine function (encoded in the
    special limits). It is not an assumption or a memorized fact
    it can be re-derived from first principles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DERIVATION OF d/dx(cos x) = −sin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosine derivative follows from the sine derivative and the co-function identity.

  METHOD 1 DIRECT LIMIT DERIVATION:

    f(x) = cos x.

    f'(x) = lim(h→0) [cos(x+h) − cos x] / h.

    Use cos(x+h) = cos x cos h − sin x sin h:

    f'(x) = lim(h→0) [cos x cos h − sin x sin h − cos x] / h
          = lim(h→0) [cos x (cos h − 1) − sin x sin h] / h
          = cos x · lim(h→0) (cos h − 1)/h − sin x · lim(h→0) sin h / h
          = cos x · 0 − sin x · 1
          = −sin x.

    The result: d/dx (cos x) = −sin x.

  METHOD 2 VIA THE CO-FUNCTION IDENTITY:

    Use cos x = sin(π/2 − x).

    d/dx (cos x) = d/dx [sin(π/2 − x)].

    By the Chain Rule, with u = π/2 − x (u' = −1):

      d/dx [sin(u)] = cos(u) · u' = cos(π/2 − x) · (−1) = −sin x.

    (The last step uses cos(π/2 − x) = sin x.)

    So d/dx (cos x) = −sin x.

  WHY THE NEGATIVE SIGN APPEARS:

    The cosine function is decreasing at x = 0 (its slope is −1 = −sin 0
    at first order... wait, actually −sin 0 = 0, but the point is that
    the derivative picks up a negative sign because of the negative
    sign in the co-function identity or the negative sign in the
    (cos h − 1)/h limit). The cosine is falling as x increases through
    small positive values, so its derivative is negative.

  WHY THERE IS NO NEGATIVE SIGN IN THE SINE DERIVATIVE:

    The sine function is increasing at x = 0 (sin x ≈ x for small x,
    slope 1). So the derivative is +cos 0 = +1. As x increases, sine
    rises until x = π/2, then falls. The cosine captures this: cos x
    is positive for x ∈ (−π/2, π/2) and negative for x ∈ (π/2, 3π/2),
    matching the sign of the sine's slope.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE UNIT CIRCLE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The geometric origin of the derivative formulas is the unit circle.

  THE SETUP:

    A point moves along the unit circle x² + y² = 1. Its position is
    (cos t, sin t), where t is the angle from the positive x-axis.

    • sin t = vertical coordinate.
    • cos t = horizontal coordinate.

  THE DERIVATIVES:

    • The rate of change of the vertical coordinate (sin t) is the
      horizontal coordinate (cos t). Intuition: when the point is at
      the bottom of the circle (t = 3π/2), sin t = −1 and cos t = 0
     the vertical coordinate has momentarily stopped changing.
      When the point is at the rightmost position (t = 0), sin t = 0
      and cos t = 1 the vertical coordinate is changing fastest
      upward.

    • The rate of change of the horizontal coordinate (cos t) is the
      negative of the vertical coordinate (−sin t). Intuition: when
      the point is at the top (t = π/2), cos t = 0 and −sin t = −1
     the horizontal coordinate is changing fastest to the left.
      When the point is at the rightmost position (t = 0), cos t = 1
      and −sin t = 0 the horizontal coordinate has momentarily
      stopped changing.

  THE PICTURE:

    Imagine the point moving counter-clockwise around the circle.

    • At the top (t = π/2): moving purely leftward (horizontal
      velocity is negative), vertical velocity is zero. Matches:
      d/dt(cos t) = −sin(π/2) = −1, d/dt(sin t) = cos(π/2) = 0.

    • At the right (t = 0): moving purely upward, horizontal velocity
      is zero. Matches: d/dt(sin t) = cos 0 = 1, d/dt(cos t) = −sin 0 = 0.

    • At the bottom (t = 3π/2): moving purely rightward, vertical
      velocity is zero. Matches: d/dt(cos t) = −sin(3π/2) = 1,
      d/dt(sin t) = cos(3π/2) = 0.

    • At the left (t = π): moving purely downward. Matches:
      d/dt(sin t) = cos π = −1, d/dt(cos t) = −sin π = 0.

  WHY THIS MATTERS:

    The unit circle interpretation explains why the derivative formulas
    have the specific form they do. It also shows that the derivative
    of the position on the unit circle (cos t, sin t) is the velocity
    (−sin t, cos t) which is perpendicular to the position (a
    tangent vector). This geometric fact is the origin of the
    "perpendicular velocity" description of circular motion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FOUR-STEP DERIVATIVE CYCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most striking properties of sine and cosine is that their derivatives repeat in a four-step cycle.

  STARTING FROM SINE:

    f(x)      =  sin x.
    f'(x)     =  cos x.
    f''(x)    = −sin x.
    f'''(x)   = −cos x.
    f⁽⁴⁾(x)  =  sin x.
    f⁽⁵⁾(x)  =  cos x.
    ... (repeats every 4 derivatives).

  STARTING FROM COSINE:

    g(x)      =  cos x.
    g'(x)     = −sin x.
    g''(x)    = −cos x.
    g'''(x)   =  sin x.
    g⁽⁴⁾(x)  =  cos x.
    ... (repeats every 4 derivatives).

  THE PATTERN:

    sin → cos → −sin → −cos → sin → ...

    Every fourth derivative returns to the original function.

  WHY THIS HAPPENS:

    The derivative operator acts on the two-dimensional space spanned
    by sin x and cos x as a 90-degree rotation:
      d/dx(sin) = cos.
      d/dx(cos) = −sin.

    Applying this rotation four times returns to the start:
      sin → cos → −sin → −cos → sin.

    This is why sine and cosine are sometimes described as "the
    functions that are eigenfunctions of the derivative with
    eigenvalues ±i" (complex analysis) in the real setting, the
    rotation structure is the same, just viewed through the four-step
    cycle.

  WHY THIS MATTERS:

    • Higher-order derivatives: to find the 100th derivative of sin x,
      note that 100 = 4 · 25, so sin⁽¹⁰⁰⁾(x) = sin x (same as the
      0th derivative). No need to differentiate 100 times.

    • Differential equations: the equation y'' = −y is satisfied by
      both sin x and cos x (since (sin x)'' = −sin x and
      (cos x)'' = −cos x). This is the equation of simple harmonic
      motion.

    • Power series: the Taylor series of sin x and cos x have terms in
      pairs of opposite signs, reflecting the four-step cycle.

  THE CONCRETE COMPUTATION:

    Find the 7th derivative of sin x.

    7 = 4 · 1 + 3, so the 7th derivative is the same as the 3rd
    derivative: −cos x.

    Find the 26th derivative of cos x.

    26 = 4 · 6 + 2, so the 26th derivative is the same as the 2nd
    derivative: −cos x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CONSTANTS AND SCALAR MULTIPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a constant multiplies sine or cosine, the constant passes through the derivative unchanged.

  THE RULE:

    d/dx [c · sin x] = c · cos x.
    d/dx [c · cos x] = −c · sin x.

  THE RULE (GENERAL):

    The constant multiple rule: d/dx[c·f(x)] = c·f'(x).

  WORKED EXAMPLES:

    f(x) = 5 sin x  ⇒  f'(x) = 5 cos x.

    f(x) = 3 cos x  ⇒  f'(x) = −3 sin x.

    f(x) = −7 sin x  ⇒  f'(x) = −7 cos x.

    f(x) = −2 cos x  ⇒  f'(x) = 2 sin x.

    f(x) = (1/2) sin x  ⇒  f'(x) = (1/2) cos x.

  WHY THE CONSTANT STAYS:

    Multiplying by a constant scales the vertical direction of the
    graph without changing its "bendiness" (the slope is scaled by the
    same constant). So the derivative is the constant times the
    derivative of the original function.

  THE SIGN OF THE CONSTANT:

    If the constant is negative, the derivative has the same negative
    factor. E.g., d/dx[−5 sin x] = −5 cos x. Do not lose the sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE CHAIN RULE GENERAL FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Chain Rule generalizes the derivative formulas to compositions of sine or cosine with arbitrary inner functions u(x).

  THE CHAIN RULE VERSIONS:

    d/dx [sin(u)] = cos(u) · u'.
    d/dx [cos(u)] = −sin(u) · u'.

  THE PROCEDURE:

    Step 1: Identify the outer function (sin or cos) and the inner
            function u.
    Step 2: Differentiate the outer function, leaving u intact.
    Step 3: Multiply by u' (the derivative of the inner function).

  THE GENERAL PATTERN:

    "The derivative of the outside, evaluated at the inside, times
    the derivative of the inside."

  THE COMMON ERROR:

    Forgetting the u' factor. For sin(3x), the derivative is 3 cos(3x),
    NOT cos(3x). The 3 is the derivative of the inner function 3x.

  THE COMMON ERROR (SECOND FORM):

    Misapplying the chain rule by differentiating the inside function
    as if it were the outside. For sin(x²), the derivative is
    cos(x²) · 2x = 2x cos(x²), NOT 2x sin(x²) or 2 cos(x²). The
    outer derivative is applied to the inner expression.

  THE EXAMPLES:

    sin(3x):        3 cos(3x).
    cos(4x):        −4 sin(4x).
    sin(x²):        2x cos(x²).
    cos(x³):        −3x² sin(x³).
    sin(2x + 1):    2 cos(2x + 1).
    cos(5 − x):     sin(5 − x) · (wait let's re-derive: derivative
                    of 5 − x is −1; so d/dx[cos(5 − x)] = −sin(5 − x)
                    · (−1) = sin(5 − x). Correct.)
    sin(e^x):       e^x cos(e^x).
    cos(ln x):      −sin(ln x) · (1/x) = −sin(ln x) / x.

  THE NESTING:

    For nested compositions like sin(cos x), apply the Chain Rule twice:
      d/dx[sin(cos x)] = cos(cos x) · d/dx[cos x] = cos(cos x) · (−sin x).
    So d/dx[sin(cos x)] = −sin x · cos(cos x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE PRODUCT RULE WITH SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When sine or cosine multiplies another function, the Product Rule applies.

  THE PRODUCT RULE:

    (uv)' = u'v + uv'.

  THE EXAMPLES:

    x² sin x:
      u = x², v = sin x.
      u' = 2x, v' = cos x.
      d/dx[x² sin x] = 2x sin x + x² cos x.

    x cos x:
      u = x, v = cos x.
      u' = 1, v' = −sin x.
      d/dx[x cos x] = cos x + x(−sin x) = cos x − x sin x.

    e^x sin x:
      u = e^x, v = sin x.
      u' = e^x, v' = cos x.
      d/dx[e^x sin x] = e^x sin x + e^x cos x = e^x(sin x + cos x).

    x² cos x:
      u = x², v = cos x.
      u' = 2x, v' = −sin x.
      d/dx[x² cos x] = 2x cos x + x²(−sin x) = 2x cos x − x² sin x.

    (sin x)(cos x):
      u = sin x, v = cos x.
      u' = cos x, v' = −sin x.
      d/dx[sin x cos x] = cos x · cos x + sin x · (−sin x)
                          = cos²x − sin²x = cos(2x).
      (The last step uses the double-angle identity cos 2x = cos²x − sin²x.)

  THE PATTERN:

    When one factor is a trig function and the other is a polynomial
    or exponential, the Product Rule produces a sum of two terms:
    the derivative of the non-trig factor times the trig factor, plus
    the non-trig factor times the derivative of the trig factor.

  THE INTEGRATION CONNECTION:

    ∫ x cos x dx = x sin x + cos x + C (using integration by parts,
    which is the reverse of the product rule).

    ∫ e^x sin x dx = (e^x/2)(sin x − cos x) + C (a classic
    integration-by-parts exercise involving sine and cosine).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE QUOTIENT RULE WITH SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When sine or cosine appears in a quotient, the Quotient Rule applies.

  THE QUOTIENT RULE:

    (u/v)' = (u'v − uv')/v².

  THE EXAMPLES:

    sin x / x:
      u = sin x, v = x.
      u' = cos x, v' = 1.
      d/dx[sin x / x] = (x cos x − sin x)/x².

    cos x / (1 + sin x):
      u = cos x, v = 1 + sin x.
      u' = −sin x, v' = cos x.
      d/dx[cos x / (1 + sin x)] = [−sin x(1 + sin x) − cos x · cos x]
                                      / (1 + sin x)²
                                  = [−sin x − sin²x − cos²x]
                                      / (1 + sin x)²
                                  = [−sin x − 1]/ (1 + sin x)²
                                  = −1/(1 + sin x).
      (The simplification uses sin²x + cos²x = 1.)

  THE DERIVATION OF TANGENT:

    The derivative of tan x = sin x / cos x follows from the Quotient
    Rule:
      d/dx[tan x] = [cos x · cos x − sin x · (−sin x)] / cos²x
                  = (cos²x + sin²x)/cos²x
                  = 1/cos²x
                  = sec²x.

    So d/dx(tan x) = sec²x. This is a classic application of the
    sine and cosine derivatives the Quotient Rule applied to the
    ratio sin x / cos x.

  THE DERIVATION OF SECANT, COSECANT, COTANGENT:

    d/dx[sec x] = d/dx[1/cos x] = −(−sin x)/cos²x = sin x/cos²x
                 = (1/cos x)(sin x/cos x) = sec x tan x.

    d/dx[csc x] = d/dx[1/sin x] = −cos x/sin²x = −csc x cot x.

    d/dx[cot x] = d/dx[cos x/sin x] = (−sin x · sin x − cos x · cos x)/sin²x
                 = −(sin²x + cos²x)/sin²x = −1/sin²x = −csc²x.

  WHY THIS MATTERS:

    The derivatives of tan, cot, sec, and csc all follow from the
    sine and cosine derivatives plus the quotient/reciprocal rules.
    So d/dx(sin x) = cos x and d/dx(cos x) = −sin x are the source
    of ALL six trigonometric derivatives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 1 d/dx[sin(3x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A direct Chain Rule application.

  THE FUNCTION: y = sin(3x).

  STEP 1 IDENTIFY u.

    u = 3x, u' = 3.

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[sin(u)] = cos(u) · u' = cos(3x) · 3.

  STEP 3 STATE THE RESULT.

    y' = 3 cos(3x).

  THE COMMON ERROR:

    Answering "cos(3x)" is WRONG it forgets the u' = 3. The correct
    answer is 3 cos(3x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 2 d/dx[cos(4x)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with the negative sign.

  THE FUNCTION: y = cos(4x).

  STEP 1 IDENTIFY u.

    u = 4x, u' = 4.

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[cos(u)] = −sin(u) · u' = −sin(4x) · 4.

  STEP 3 STATE THE RESULT.

    y' = −4 sin(4x).

  THE COMMON ERROR:

    Answering "−sin(4x)" forgets the u' = 4; answering "sin(4x)" loses
    the negative sign. Both are wrong. The correct answer combines
    the negative sign of cos' with the u' = 4: −4 sin(4x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 3 d/dx[sin(x²)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with a polynomial inner function.

  THE FUNCTION: y = sin(x²).

  STEP 1 IDENTIFY u.

    u = x², u' = 2x.

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[sin(u)] = cos(u) · u' = cos(x²) · 2x.

  STEP 3 STATE THE RESULT.

    y' = 2x cos(x²).

  THE COMMON ERROR:

    Answering "cos(2x)" or "2x sin(x²)" or "cos(x²)" are all wrong.
    The correct answer is 2x cos(x²): the derivative of the outside
    (cos) evaluated at the inside (x²), times the derivative of the
    inside (2x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 4 d/dx[cos(x³)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Chain Rule application with a polynomial inner function.

  THE FUNCTION: y = cos(x³).

  STEP 1 IDENTIFY u.

    u = x³, u' = 3x².

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[cos(u)] = −sin(u) · u' = −sin(x³) · 3x².

  STEP 3 STATE THE RESULT.

    y' = −3x² sin(x³).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 5 d/dx[7 sin(2x + 1)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A constant multiple combined with a Chain Rule application.

  THE FUNCTION: y = 7 sin(2x + 1).

  STEP 1 IDENTIFY THE CONSTANT AND INNER FUNCTION.

    Constant: 7.
    u = 2x + 1, u' = 2.

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[7 sin(u)] = 7 · cos(u) · u' = 7 cos(2x + 1) · 2.

  STEP 3 SIMPLIFY.

    y' = 14 cos(2x + 1).

  THE ORDER OF OPERATIONS:

    The constant 7 passes through unchanged; the chain rule adds
    the factor u' = 2; the result is 7 · 2 = 14 cos(2x + 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 6 d/dx[5 cos(3x²)]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A constant multiple, a Chain Rule, and a negative sign from cos'.

  THE FUNCTION: y = 5 cos(3x²).

  STEP 1 IDENTIFY.

    Constant: 5.
    u = 3x², u' = 6x.

  STEP 2 APPLY THE CHAIN RULE.

    d/dx[5 cos(u)] = 5 · (−sin(u)) · u' = 5(−sin(3x²)) · 6x.

  STEP 3 SIMPLIFY.

    y' = −30x sin(3x²).

  THE SIGN CHECK:

    The negative sign comes from cos' = −sin, and the 30 comes from
    5 · 6x. Both must appear in the answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE 7 d/dx[x² sin x] (PRODUCT RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Product Rule application.

  THE FUNCTION: y = x² sin x.

  STEP 1 APPLY THE PRODUCT RULE.

    u = x², v = sin x.
    u' = 2x, v' = cos x.

  STEP 2 SUBSTITUTE.

    y' = u'v + uv' = 2x sin x + x² cos x.

  THE STRUCTURE:

    The answer is a sum of two terms: the derivative of the polynomial
    times the trig function, plus the polynomial times the derivative
    of the trig function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 8 d/dx[sin x cos x] (PRODUCT RULE + IDENTITY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Product Rule application whose result simplifies via a double-angle identity.

  THE FUNCTION: y = sin x · cos x.

  STEP 1 APPLY THE PRODUCT RULE.

    u = sin x, v = cos x.
    u' = cos x, v' = −sin x.

  STEP 2 SUBSTITUTE.

    y' = cos x · cos x + sin x · (−sin x) = cos²x − sin²x.

  STEP 3 SIMPLIFY USING THE DOUBLE-ANGLE IDENTITY.

    cos 2x = cos²x − sin²x.

    So y' = cos(2x).

  THE ALTERNATIVE ROUTE:

    Write y = sin x cos x = (1/2) sin(2x) (using the double-angle
    identity sin 2x = 2 sin x cos x). Then
      y' = (1/2) · 2 cos(2x) = cos(2x).

    Both routes give the same answer a useful consistency check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE 9 d/dx[sin(cos x)] (NESTED CHAIN RULE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A nested composition requiring the Chain Rule twice.

  THE FUNCTION: y = sin(cos x).

  STEP 1 OUTER FUNCTION.

    The outer function is sin(u) with u = cos x.

    d/dx[sin(u)] = cos(u) · u'.

  STEP 2 INNER FUNCTION.

    u = cos x, so u' = −sin x.

  STEP 3 SUBSTITUTE.

    y' = cos(cos x) · (−sin x).

  STEP 4 STATE THE RESULT.

    y' = −sin x · cos(cos x).

  THE STRUCTURE:

    The derivative of the outside (cos) evaluated at the inside
    (cos x), times the derivative of the inside (−sin x). Do not
    confuse sin(cos x) with cos(sin x) their derivatives differ
    in both sign and function order.

  THE CONTRAST:

    d/dx[sin(cos x)] = −sin x · cos(cos x).
    d/dx[cos(sin x)] = −cos x · sin(sin x).

    (The second formula: outer derivative is −sin evaluated at sin x,
    times the derivative of sin x = cos x; total: −cos x · sin(sin x).)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 10 HIGHER-ORDER DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computing higher-order derivatives using the four-step cycle.

  THE EXAMPLE:

    Find the 23rd derivative of f(x) = sin x.

  STEP 1 REDUCE MOD 4.

    23 = 4 · 5 + 3, so the 23rd derivative is the same as the 3rd
    derivative.

  STEP 2 COMPUTE THE 3RD DERIVATIVE.

    f'(x)   = cos x.
    f''(x)  = −sin x.
    f'''(x) = −cos x.

  STEP 3 CONCLUDE.

    f⁽²³⁾(x) = −cos x.

  THE GENERAL PATTERN:

    For f(x) = sin x, f⁽ⁿ⁾(x) depends only on n mod 4:
      n ≡ 0 (mod 4):  sin x.
      n ≡ 1 (mod 4):  cos x.
      n ≡ 2 (mod 4):  −sin x.
      n ≡ 3 (mod 4):  −cos x.

    For g(x) = cos x, g⁽ⁿ⁾(x) depends only on n mod 4:
      n ≡ 0 (mod 4):  cos x.
      n ≡ 1 (mod 4):  −sin x.
      n ≡ 2 (mod 4):  −cos x.
      n ≡ 3 (mod 4):  sin x.

  THE APPLICATION TO TAYLOR SERIES:

    The Taylor series for sin x uses the higher-order derivatives at
    0. The 4-step cycle produces the alternating-sign pattern:

      sin x = x − x³/3! + x⁵/5! − x⁷/7! + ...

    Odd powers, alternating signs a direct consequence of the
    derivative cycle.

    Similarly:
      cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...

    Even powers, alternating signs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE RADIAN REQUIREMENT WHY DEGREES GIVE DIFFERENT ANSWERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formulas d/dx(sin x) = cos x and d/dx(cos x) = −sin x hold ONLY when x is measured in radians. In degrees, extra factors appear.

  THE ISSUE:

    If x is measured in degrees, then sin(x°) is a different function
    from sin(x radians), because the same numerical x represents
    different angles. The chain rule then contributes a conversion
    factor:

      d/dx [sin(x°)] = d/dx [sin(πx/180)]  (converting degrees to radians)
                    = cos(πx/180) · (π/180)
                    = (π/180) cos(x°).

    So in degrees, the derivative is (π/180) cos(x°), not just
    cos(x°).

  WHY RADIANS ARE "NATURAL" FOR CALCULUS:

    The special limit lim(h→0) sin h / h = 1 holds ONLY in radians.
    In degrees, the limit is π/180. The whole structure of trigonometric
    calculus the clean formulas d/dx(sin x) = cos x, the Taylor
    series, the simple harmonic motion equation y'' = −y depends
    on the radian measure.

  THE PRACTICAL RULE:

    In calculus, always use radians unless the problem explicitly
    uses degrees. This is non-negotiable using degrees without the
    conversion factor gives wrong answers.

  THE MEMORY POINT:

    "The formula d/dx(sin x) = cos x is the definition of the radian
    measure. Radian is the unit in which the derivative of sine is
    cosine with no extra factor."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. CONNECTION TO SIMPLE HARMONIC MOTION AND WAVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives of sine and cosine are the mathematical foundation of oscillatory physics.

  SIMPLE HARMONIC MOTION (SHM):

    A mass on a spring displaced from equilibrium oscillates with
    position x(t) = A cos(ωt + φ), where A is amplitude, ω is angular
    frequency, and φ is phase.

    Velocity: v(t) = x'(t) = −Aω sin(ωt + φ).
    Acceleration: a(t) = x''(t) = −Aω² cos(ωt + φ) = −ω² x(t).

    The equation a = −ω² x is the defining differential equation of
    SHM: x'' + ω² x = 0. Both cos(ωt) and sin(ωt) satisfy it.

  THE WAVE EQUATION:

    A traveling wave is described by u(x, t) = A sin(kx − ωt).
    Its partial derivatives with respect to t produce cos(kx − ωt),
    and the second derivatives return to −sin(kx − ωt) matching
    the wave equation ∂²u/∂t² = c² ∂²u/∂x².

  THE FOURIER CONNECTION:

    Any periodic signal can be decomposed into a sum of sines and
    cosines (Fourier series). The derivatives of these building blocks
    are again sines and cosines, so differentiation acts diagonally
    on Fourier components a key fact in signal processing and PDE
    theory.

  THE CONNECTION TO EULER'S FORMULA:

    In complex analysis, e^(ix) = cos x + i sin x. Differentiating
    gives i e^(ix) = i(cos x + i sin x) = −sin x + i cos x. Equating
    real and imaginary parts recovers cos' = −sin and sin' = cos
    the two rules in one complex formula.

  WHY THIS MATTERS FOR CALCULUS:

    The derivative formulas for sin and cos are not just abstract
    calculus facts they are the reason calculus can describe waves,
    vibrations, and oscillations. Every physical theory involving
    periodic phenomena runs on these two formulas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. CONNECTION TO INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative formulas reverse into the standard antiderivatives.

  THE STANDARD ANTIDERIVATIVES:

    ∫ cos x dx = sin x + C.
    ∫ sin x dx = −cos x + C.

  THE RECOGNITION PATTERNS:

    When you see ∫ cos(u) · u' dx → sin(u) + C.
    When you see ∫ sin(u) · u' dx → −cos(u) + C.

  THE EXAMPLES:

    ∫ cos(3x) dx = (1/3) sin(3x) + C.
    ∫ sin(4x) dx = −(1/4) cos(4x) + C.
    ∫ 2x cos(x²) dx = sin(x²) + C (using u-substitution u = x²).
    ∫ sin x cos x dx = (1/2) sin²x + C = −(1/2) cos²x + C
                       (both are valid; the two constants differ).

  THE TRIGONOMETRIC INTEGRATION CONNECTION:

    The derivatives of sin and cos are also the basis of the
    integration of higher powers of sin and cos, via:
      ∫ sin²x dx = x/2 − sin(2x)/4 + C (using sin²x = (1 − cos 2x)/2).
      ∫ cos²x dx = x/2 + sin(2x)/4 + C (using cos²x = (1 + cos 2x)/2).

    These come from the double-angle identities plus the basic
    antiderivative formulas above.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the negative sign in d/dx(cos x) = −sin x.
    The single most common error. The derivative of cosine is NEGATIVE
    sine, not sine. Always check the sign.

  MISTAKE 2: Forgetting the Chain Rule factor u'.
    For sin(3x), the derivative is 3 cos(3x), NOT cos(3x). Always
    multiply by the derivative of the inner function.

  MISTAKE 3: Using degrees instead of radians.
    The formulas d/dx(sin x) = cos x and d/dx(cos x) = −sin x hold
    ONLY in radians. In degrees, you need an extra factor of π/180.
    In calculus, always use radians.

  MISTAKE 4: Confusing sin²x with sin(x²).
    sin²x means (sin x)², so d/dx[sin²x] = 2 sin x · cos x
      = sin(2x) (using the double-angle identity).
    sin(x²) means sin of (x²), so d/dx[sin(x²)] = 2x cos(x²).
    These are different functions with different derivatives.

  MISTAKE 5: Confusing sin(x²) with (sin x)² same as Mistake 4.
    The order of operations in the notation matters. sin(x²) is the
    sine of the square; (sin x)² = sin²x is the square of the sine.

  MISTAKE 6: Misapplying the Chain Rule order.
    For sin(3x), write cos(3x) · 3, not 3 sin(3x) or cos(3) · 3x.
    The derivative of the outside is cos, evaluated at the inside (3x),
    times the derivative of the inside (3).

  MISTAKE 7: Forgetting the sign from u' when u' is negative.
    For sin(5 − x), the derivative is cos(5 − x) · (−1) = −cos(5 − x),
    NOT cos(5 − x). The sign of u' must be included.

  MISTAKE 8: Confusing the derivative of sin(x) with the derivative
    of arcsin(x).

    d/dx(sin x) = cos x (trigonometric derivative).
    d/dx(arcsin x) = 1/√(1 − x²) (algebraic derivative).

    The forward trig function differentiates to a trig function; the
    inverse trig function differentiates to an algebraic expression.
    Do not mix them up.

  MISTAKE 9: Losing the negative sign when multiplying by a constant.
    d/dx[5 cos x] = −5 sin x, NOT 5 sin x. The negative sign of cos'
    is preserved under multiplication by a positive constant.

  MISTAKE 10: Forgetting the Product Rule when a polynomial multiplies
    a trig function.

    d/dx[x sin x] is NOT x' · sin x or x · sin' x alone; it is
    x' · sin x + x · sin' x = sin x + x cos x. Both terms appear.

  MISTAKE 11: Confusing sin(x) with csc(x) or 1/sin(x).
    sin x is the sine function. csc x = 1/sin x is the cosecant
    (reciprocal). These are different functions with different
    derivatives. Similarly, sin⁻¹x means arcsin x (inverse), not
    1/sin x.

  MISTAKE 12: Not simplifying using trigonometric identities.
    d/dx[sin x cos x] = cos²x − sin²x = cos(2x). Leaving the answer
    as cos²x − sin²x is correct but not simplified. Recognizing the
    double-angle identity makes the answer cleaner.

  MISTAKE 13: Forgetting the double-angle or sum identities when
    differentiating composite trig functions.

    For sin(2x), d/dx[sin(2x)] = 2 cos(2x). Do not confuse with
    d/dx[2 sin x cos x] = 2(cos²x − sin²x) = 2 cos(2x) same answer
    by a different route.

  MISTAKE 14: Misapplying the Chain Rule to nested compositions.
    For sin(cos x), the derivative is cos(cos x) · (−sin x) =
    −sin x · cos(cos x), NOT sin(−sin x) or cos(−sin x) alone.
    Apply the Chain Rule twice once for each level of composition.

  MISTAKE 15: Applying the wrong derivative formula to sine and cosine
    with a negative argument.

    For sin(−x), the derivative is cos(−x) · (−1) = −cos(−x).
    But by evenness of cos, cos(−x) = cos x, so the derivative
    simplifies to −cos x. (Note: sin(−x) = −sin x, so the derivative
    is also d/dx[−sin x] = −cos x. Consistent.)

    For cos(−x), the derivative is −sin(−x) · (−1) = sin(−x) = −sin x
    (using oddness of sin: sin(−x) = −sin x). Same as d/dx[cos x]
    because cos(−x) = cos x (even function). Consistent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE BASIC RULES (x in radians)
    d/dx (sin x) = cos x.
    d/dx (cos x) = −sin x.

  THE CHAIN RULE VERSIONS
    d/dx [sin(u)] = cos(u) · u'.
    d/dx [cos(u)] = −sin(u) · u'.

  THE FOUR-STEP CYCLE
    sin → cos → −sin → −cos → sin → ...
    cos → −sin → −cos → sin → cos → ...

  THE HIGHER-ORDER PATTERN
    For f(x) = sin x, f⁽ⁿ⁾ depends on n mod 4:
      n ≡ 0: sin x;  n ≡ 1: cos x;  n ≡ 2: −sin x;  n ≡ 3: −cos x.
    For g(x) = cos x, g⁽ⁿ⁾ depends on n mod 4:
      n ≡ 0: cos x;  n ≡ 1: −sin x;  n ≡ 2: −cos x;  n ≡ 3: sin x.

  THE MEMORY RULE
    "Sine becomes cosine; cosine becomes negative sine."

  THE RADIAN REQUIREMENT
    The formulas hold ONLY when x is in radians. In degrees, an extra
    factor π/180 appears.

  THE CONSTANT MULTIPLE RULE
    d/dx[c sin x] = c cos x.
    d/dx[c cos x] = −c sin x.

  THE UNIT CIRCLE INTERPRETATION
    sin t = vertical coordinate, cos t = horizontal coordinate.
    d/dt(sin t) = cos t = horizontal coordinate.
    d/dt(cos t) = −sin t = negative vertical coordinate.

  THE CONNECTION TO TAN, COT, SEC, CSC
    d/dx(tan x) = sec²x = 1/cos²x (from sin x / cos x via Quotient Rule).
    d/dx(cot x) = −csc²x.
    d/dx(sec x) = sec x tan x.
    d/dx(csc x) = −csc x cot x.

  THE INTEGRATION CONNECTION
    ∫ cos x dx = sin x + C.
    ∫ sin x dx = −cos x + C.

  THE PHYSICS CONNECTION
    Simple harmonic motion: x(t) = A cos(ωt + φ).
    Velocity: v(t) = −Aω sin(ωt + φ).
    Acceleration: a(t) = −Aω² cos(ωt + φ) = −ω² x(t).
    The differential equation x'' + ω² x = 0 is satisfied by both
    sin(ωt) and cos(ωt).

  THE WORKED EXAMPLES (summary)
    sin(3x):       3 cos(3x).
    cos(4x):       −4 sin(4x).
    sin(x²):       2x cos(x²).
    cos(x³):       −3x² sin(x³).
    7 sin(2x + 1): 14 cos(2x + 1).
    5 cos(3x²):    −30x sin(3x²).
    x² sin x:      2x sin x + x² cos x.
    sin x cos x:   cos²x − sin²x = cos(2x).
    sin(cos x):    −sin x · cos(cos x).
    sin⁽²³⁾x:      −cos x (since 23 = 4·5 + 3).

  COMMON ERRORS
    Forgetting the negative sign in d/dx(cos x) = −sin x.
    Forgetting the Chain Rule factor u'.
    Using degrees instead of radians.
    Confusing sin²x with sin(x²).
    Misapplying the Chain Rule order.
    Forgetting the sign of u' when u' is negative.
    Confusing sin(x) derivative with arcsin(x) derivative.
    Losing the negative sign when multiplying by a constant.
    Forgetting the Product Rule when a polynomial multiplies a trig
      function.
    Confusing sin(x) with csc(x) or 1/sin(x).
    Not simplifying using trig identities.
    Misapplying the Chain Rule to nested compositions.
    Applying the wrong formula to sine/cosine with negative arguments.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The derivatives of sine and cosine encode the fundamental relationship
  between the two functions on the unit circle: the rate of change of
  the vertical coordinate is the horizontal coordinate, and the rate of
  change of the horizontal coordinate is the negative of the vertical
  coordinate. These two rules are the gateway to trigonometric calculus,
  the origin of the four-step derivative cycle, and the mathematical
  foundation of every oscillatory phenomenon in physics.

The five operational truths:

  1. The formulas are simple but the caveats are essential.
       d/dx(sin x) = cos x and d/dx(cos x) = −sin x. But they hold
       ONLY in radians, and the negative sign in the cosine derivative
       is easy to lose. In degrees, extra factors appear. In radians,
       the formulas are clean and universal.

  2. The Chain Rule is always needed.
       For any composition sin(u(x)) or cos(u(x)), the derivative is
       cos(u)·u' or −sin(u)·u'. The u' factor is the most commonly
       forgotten piece. Every composition requires it no exceptions.

  3. The four-step cycle explains higher derivatives and Taylor series.
       sin → cos → −sin → −cos → sin. The cycle repeats every 4
       derivatives, which is why the nth derivative depends only on
       n mod 4, and why the Taylor series of sin and cos have
       alternating signs and step by 2 in the exponent.

  4. The unit circle is the geometric origin.
       sin t and cos t are the vertical and horizontal coordinates
       of a point on the unit circle. Their derivatives give the
       velocity vector of the moving point, which is perpendicular to
       the position vector. This geometric fact is the origin of the
       "perpendicular velocity" description of circular motion and
       of simple harmonic motion.

  5. These formulas unlock all of trigonometric calculus and oscillation
     physics.

       • All six trig derivatives follow from sin' and cos' via
         Quotient/Reciprocal Rules: tan' = sec², cot' = −csc², etc.
       • Simple harmonic motion, wave equations, and Fourier series
         all rest on the sin/cos derivative cycle.
       • The antiderivatives ∫ cos x dx = sin x + C and ∫ sin x dx
         = −cos x + C are the reverse of the basic formulas.

The connection to the rest of calculus:

  The chain of implications is:

    Limit definition  →  d/dx(sin x) = cos x (using special limits).
    Co-function identity  →  d/dx(cos x) = −sin x.
    Chain Rule  →  compositions like sin(u(x)), cos(u(x)).
    Product Rule  →  combinations like x sin x, e^x cos x.
    Quotient Rule  →  tan x, cot x, sec x, csc x derivatives.
    Higher-order derivatives  →  four-step cycle.
    Integration  →  antiderivatives and trigonometric identities.
    Physics  →  SHM, waves, oscillations, signals.

  The topic connects to:

    • The limit definition of the derivative: the derivation of
      d/dx(sin x) = cos x uses the special limits sin h/h → 1 and
      (cos h − 1)/h → 0.

    • The Chain Rule: sin(u(x)) and cos(u(x)) require the u' factor.

    • The Product Rule and Quotient Rule: combinations of sin/cos with
      polynomials, exponentials, or with each other.

    • Trigonometric identities: double-angle identities, Pythagorean
      identities, co-function identities simplify derivatives.

    • Inverse trigonometric functions: their derivatives are algebraic,
      distinct from the trigonometric derivatives of sin and cos.

    • Differentiation of all six trig functions: tan, cot, sec, csc
      are derived from sin and cos via quotient/reciprocal rules.

    • Integration: the reverse formulas and the basis of trigonometric
      integration.

    • Differential equations: simple harmonic motion y'' + ω²y = 0
      has solutions A sin(ωt) + B cos(ωt).

    • Physics and engineering: waves, vibrations, oscillations,
      alternating current, signal processing.

  The single most important formula:
    d/dx(sin x) = cos x.
    d/dx(cos x) = −sin x.
    (And with the Chain Rule: multiply by u'.)

  The single most important discipline:
    Use radians. Include the negative sign for cosine. Always multiply
    by u' when the argument is a function. Do not confuse sin²x with
    sin(x²). Apply the Product Rule when needed. Simplify with
    trigonometric identities. Every sine/cosine differentiation
    problem reduces to these steps, and every common error is a
    failure to follow one of them.
  `,
  examples: [
    "d/dx (sin x) = cos x, all x (radians)",
    "d/dx (cos x) = −sin x, all x (radians)",
    "d/dx (sin(3x)) = 3 cos(3x) Chain Rule: cos(3x) · 3",
    "d/dx (cos(4x)) = −4 sin(4x) Chain Rule: −sin(4x) · 4",
    "d/dx (sin(x²)) = 2x cos(x²) Chain Rule: cos(x²) · 2x",
    "d/dx (cos(x³)) = −3x² sin(x³) Chain Rule: −sin(x³) · 3x²",
    "d/dx (7 sin(2x + 1)) = 14 cos(2x + 1) constant 7 × inner derivative 2 = 14",
    "d/dx (5 cos(3x²)) = −30x sin(3x²) constant 5 × cos' (−sin) × inner 6x = −30x sin",
    "d/dx (x² sin x) = 2x sin x + x² cos x Product Rule",
    "d/dx (x cos x) = cos x − x sin x Product Rule",
    "d/dx (e^x sin x) = e^x(sin x + cos x) Product Rule",
    "d/dx (sin x cos x) = cos²x − sin²x = cos(2x) Product Rule + double-angle identity",
    "d/dx (sin(cos x)) = −sin x · cos(cos x) nested Chain Rule",
    "d/dx (cos(sin x)) = −cos x · sin(sin x) nested Chain Rule",
    "d/dx (sin x / x) = (x cos x − sin x)/x² Quotient Rule",
    "d/dx (tan x) = sec²x derived from sin x / cos x via Quotient Rule",
    "d/dx (cot x) = −csc²x derived from cos x / sin x",
    "d/dx (sec x) = sec x tan x derived from 1/cos x",
    "d/dx (csc x) = −csc x cot x derived from 1/sin x",
    "The four-step cycle from sin: sin → cos → −sin → −cos → sin",
    "The four-step cycle from cos: cos → −sin → −cos → sin → cos",
    "sin⁽⁴⁾(x) = sin x; sin⁽⁴ᵏ⁾(x) = sin x; sin⁽⁴ᵏ⁺¹⁾(x) = cos x; sin⁽⁴ᵏ⁺²⁾(x) = −sin x; sin⁽⁴ᵏ⁺³⁾(x) = −cos x",
    "cos⁽⁴ᵏ⁾(x) = cos x; cos⁽⁴ᵏ⁺¹⁾(x) = −sin x; cos⁽⁴ᵏ⁺²⁾(x) = −cos x; cos⁽⁴ᵏ⁺³⁾(x) = sin x",
    "The unit circle: sin t = vertical coordinate, cos t = horizontal coordinate; d/dt(sin t) = cos t, d/dt(cos t) = −sin t",
    "The derivation of d/dx(sin x) = cos x uses sin(x+h) = sin x cos h + cos x sin h and the special limits sin h/h → 1, (cos h − 1)/h → 0",
    "The derivation of d/dx(cos x) = −sin x uses cos(x+h) = cos x cos h − sin x sin h and the same special limits",
    "The radian requirement: formulas hold only in radians; in degrees, extra factor π/180 appears in the derivative",
    "The integration connection: ∫ cos x dx = sin x + C; ∫ sin x dx = −cos x + C",
    "The substitution connection: ∫ cos(3x) dx = (1/3) sin(3x) + C; ∫ sin(4x) dx = −(1/4) cos(4x) + C",
    "SHM: x(t) = A cos(ωt + φ) ⇒ x'(t) = −Aω sin(ωt + φ), x''(t) = −Aω² cos(ωt + φ) = −ω² x(t)",
    "The wave equation: u(x, t) = A sin(kx − ωt); ∂²u/∂t² = −ω²u, ∂²u/∂x² = −k²u, matching ∂²u/∂t² = (ω/k)² ∂²u/∂x²",
    "Euler's formula: e^(ix) = cos x + i sin x; differentiating gives i e^(ix) = −sin x + i cos x, recovering both derivative rules in one complex equation",
    "Common error: forgetting the negative sign in d/dx(cos x) = −sin x",
    "Common error: forgetting the Chain Rule factor u' sin(3x)' = 3 cos(3x), not cos(3x)",
    "Common error: using degrees instead of radians formulas fail in degrees",
    "Common error: confusing sin²x with sin(x²) different functions, different derivatives",
    "Common error: losing the negative sign when multiplying by a constant d/dx[5 cos x] = −5 sin x, not 5 sin x",
    "Common error: forgetting the Product Rule d/dx[x sin x] = sin x + x cos x, not x cos x or sin x alone",
    "Common error: confusing sin(x) with csc(x) or 1/sin(x)",
    "Common error: applying the wrong Chain Rule order for sin(3x), write cos(3x)·3, not 3 sin(3x)",
    "Common error: forgetting the negative sign when u' is negative sin(5 − x)' = −cos(5 − x)",
    "Common error: misapplying the Chain Rule to nested compositions sin(cos x)' = −sin x · cos(cos x)",
    "The Big Idea: d/dx(sin x) = cos x and d/dx(cos x) = −sin x (in radians); Chain Rule gives d/dx[sin(u)] = cos(u)·u' and d/dx[cos(u)] = −sin(u)·u'; the four-step cycle underlies higher derivatives, Taylor series, and SHM; the formulas are the gateway to all trig calculus and oscillatory physics",
  ],
};

export default topic;