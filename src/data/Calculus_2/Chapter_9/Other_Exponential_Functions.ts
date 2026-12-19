// filename: other-exponential-functions.ts

const topic = {
  id: "other-exponential-functions",
  title: "Other Exponential Functions A Calculus Perspective",
  summary:
    "Variations of the basic exponential form f(x) = aˣ, obtained by changing the base, the exponent, the coefficient, or the vertical shift: f(x) = C a^(kx) + d, or equivalently C e^(kx) + d. This treatment develops the base-change identity aˣ = e^(x ln a) that reduces every exponential to the natural base, the coefficient C as the initial value, the rate parameter k, the vertical shift d as the asymptote, the reflection and transformation rules, the derivative and integral formulas for aˣ and aᵘ (with the Chain Rule), solving exponential equations with logarithms, and the applications to population growth, radioactive decay, compound interest, and general exponential models.",
  details: `
The "other" exponential functions are all the variations of the basic form f(x) = aˣ the ones that carry a coefficient, a modified exponent, a vertical shift, or a base different from e. Every such function can be rewritten in the "natural form" C e^(kx) + d, and every derivative, integral, and equation-solving technique reduces to the rules for eᵘ applied to that natural form.

The one-sentence idea:

  Every exponential function can be written as f(x) = C e^(kx) + d, and
  the natural-base form is the one all the calculus rules act on directly.

The one-formula summary:

  GENERAL FORM:     f(x) = C a^(kx) + d,   a > 0, a ≠ 1.
  NATURAL FORM:     f(x) = C e^(kx) + d,   with k = (base-change constant).
  BASE IDENTITY:    aˣ = e^(x ln a);   so a^(kx) = e^(kx ln a).
  INITIAL VALUE:    f(0) = C + d.
  HORIZONTAL ASYMPTOTE:  y = d.
  DERIVATIVE:       d/dx (aˣ) = aˣ ln a;   d/dx (aᵘ) = aᵘ (ln a) u′;
                    d/dx (C e^(kx)) = Ck e^(kx).
  INTEGRAL:         ∫ aˣ dx = aˣ / ln a + C;   ∫ e^(kx) dx = (1/k) e^(kx) + C.
  SOLVING:          aˣ = b  ⇒  x = ln b / ln a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FAMILY OF EXPONENTIAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The basic exponential function is f(x) = aˣ with a > 0, a ≠ 1. From this basic form, an enormous family of exponential variations can be constructed by introducing parameters:

  THE GENERAL PARAMETRIC FORM:

    f(x) = C a^(k(x − h)) + d

    where:
      C = vertical coefficient (scales the graph).
      a = base (> 0, a ≠ 1) determines growth or decay.
      k = rate modifier in the exponent.
      h = horizontal shift.
      d = vertical shift (the asymptote).

  THE "NATURAL" FORM (base e):

    f(x) = C e^(kx) + d    (with the same interpretation of the parameters).

  THE MOST-COMMON SPECIAL CASES:

    f(x) = aˣ                basic (C = 1, k = 1, h = 0, d = 0).
    f(x) = C aˣ              scaled (coefficient only).
    f(x) = C e^(kx)          natural form (base e, rate k).
    f(x) = C e^(kx) + d      with vertical shift (asymptote at y = d).
    f(x) = C a^(x − h) + d   shifted horizontally.

  THE BASE-CHANGE REDUCTION:

    Every exponential function is a rescaling of eˣ. Using the identity:

      a = e^(ln a)   ⇒   aˣ = e^(x ln a),

    any aˣ can be written as e^(kx) with k = ln a:

      aˣ = e^(kx),   k = ln a.

    Similarly, a^(kx) = e^(kx ln a) = e^((k ln a) x), so the "effective
    rate constant" of a^(kx) is k ln a not k itself.

  WHY THE NATURAL FORM IS PREFERRED IN CALCULUS:

    The derivative rule for e^(kx) is simple: (e^(kx))′ = k e^(kx) with
    no extra logarithm factor. The derivative rule for a^(kx) is
    a^(kx) · (k ln a) with the extra ln a factor. So the natural form
    absorbs all the messy constants into k, and calculus acts on the
    clean e^(kx) form.

  THE LESSON:

    When a problem involves aˣ with a ≠ e, immediately rewrite it as
    e^(x ln a) (or C e^(kx) with k = ln a) to simplify the differentiation
    and integration. The base-a form is useful for *interpreting* the
    rate (a = 2 means doubling per unit x; a = 1/2 means halving), but
    the base-e form is cleaner for *calculus*.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DIFFERENT BASES GROWTH RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = aˣ with a > 1, the function is exponential growth, but the *rate* of growth depends on a.

  COMPARING DIFFERENT BASES:

    y = 2ˣ:  2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, ...
    y = 3ˣ:  3⁰ = 1, 3¹ = 3, 3² = 9, 3³ = 27, 3⁴ = 81, 3⁵ = 243, ...
    y = 10ˣ: 10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1000, 10⁴ = 10000, ...

    Larger base → faster growth. 10ˣ outruns 3ˣ which outruns 2ˣ.

  THE COMMON POINT:

    Every aˣ passes through (0, 1) since a⁰ = 1 for all a > 0.

    The graphs *fan out* from (0, 1): steeper to the right for larger a,
    and steeper to the left for smaller a (since a^(−x) = (1/a)^x grows
    faster to the left when a is larger).

  THE SLOPES AT (0, 1):

    The slope of y = aˣ at x = 0 is:

      y′(0) = a⁰ ln a = ln a.

    • For a = 2:   slope ln 2 ≈ 0.693.
    • For a = e:   slope ln e = 1.
    • For a = 10:  slope ln 10 ≈ 2.303.

    Only for a = e is the slope at the y-intercept exactly 1 this is
    the defining property of e (the natural base).

  THE RATE-CONSTANT INTERPRETATION:

    Writing a = e^r (so r = ln a), the function aˣ = e^(rx) has
    "continuous rate constant" r = ln a:

      a = 2:   r = ln 2 ≈ 0.693 per unit.
      a = 3:   r = ln 3 ≈ 1.099 per unit.
      a = 10:  r = ln 10 ≈ 2.303 per unit.

    The rate r is the "continuous growth rate" the instantaneous
    relative growth rate P′(x)/P(x) at every x. A base of 2 gives an
    instantaneous growth rate of about 69.3% per unit of x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPONENTIAL DECAY BASES IN (0, 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = aˣ with 0 < a < 1, the function is exponential decay.

  EXAMPLES:

    y = (1/2)ˣ:  1, 1/2, 1/4, 1/8, 1/16, ...
    y = (1/3)ˣ:  1, 1/3, 1/9, 1/27, ...
    y = (0.8)ˣ:  decreasing, slowly.
    y = (0.1)ˣ:  decreasing, fast.

  THE DECAY IDENTITY:

    aˣ with 0 < a < 1 can always be written as (1/b)^x for b = 1/a > 1:

      (1/2)ˣ = 2^(−x) = e^(−x ln 2).
      (1/3)ˣ = 3^(−x) = e^(−x ln 3).
      (0.8)ˣ = e^(x ln 0.8) = e^(−x ln 1.25).

    So decay is just growth with a *negative* exponent (equivalently,
    a negative effective rate constant). The "decay rate" is |ln a|.

  THE DECAY CONSTANT:

    For a = e^(−k) with k > 0, the function is aˣ = e^(−kx), and the
    decay constant is k = −ln a > 0.

    Examples:
      a = 1/2:  k = ln 2 ≈ 0.693.   Half-life = ln 2 / k = 1 unit.
      a = 1/3:  k = ln 3 ≈ 1.099.   Half-life = ln 2 / 1.099 ≈ 0.631 units.
      a = 0.8:  k = −ln 0.8 ≈ 0.223.  Half-life = ln 2 / 0.223 ≈ 3.106 units.

  THE HORIZONTAL ASYMPTOTE:

    Every decay curve approaches y = 0 as x → ∞ never reaches it, but
    becomes arbitrarily close. The decay curve is the reflection of the
    growth curve across the vertical axis.

  COMPARING DECAY RATES:

    (1/2)ˣ decays faster than (1/3)ˣ? No (1/2) has |k| = 0.693, while
    (1/3) has |k| = 1.099. Larger |k| means faster decay. So (1/3)ˣ
    decays *faster* than (1/2)ˣ. The "smaller base" gives faster decay.

  THE KEY LESSON:

    For decay, "smaller base" → faster decay. For growth, "larger base"
    → faster growth. In both cases, the *distance from 1* of the base
    determines the speed:  the closer the base is to 1, the slower the
    change; the further from 1, the faster.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COEFFICIENTS f(x) = C aˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The coefficient C scales the graph vertically and shifts the y-intercept.

  EFFECT OF C:

    • C > 0: the graph is scaled vertically by C. It lies entirely above
      the x-axis. The y-intercept is (0, C).
    • C < 0: the graph is reflected across the x-axis (see §5). It lies
      entirely below the x-axis. The y-intercept is (0, C), a negative
      number.
    • C = 0: the function is identically zero. Not exponential (trivial).

  THE Y-INTERCEPT:

    f(0) = C a⁰ = C · 1 = C.

    So the coefficient IS the y-intercept. In applications, C is the
    *initial value* (the amount at t = 0).

  THE HORIZONTAL ASYMPTOTE:

    For f(x) = C aˣ with a > 0:
      • As x → ∞:  if a > 1, C aˣ → ±∞ (sign of C);
                    if 0 < a < 1, C aˣ → 0.
      • As x → −∞: if a > 1, C aˣ → 0;
                    if 0 < a < 1, C aˣ → ±∞.

    In all cases with 0 < a < 1 (decay), the horizontal asymptote is y = 0.
    In all cases with a > 1 (growth), there is no finite asymptote in the
    direction of growth.

  EXAMPLES:

    f(x) = 3 · 2ˣ:
      Passes through (0, 3).  Growth, base 2, y-intercept 3.
      As x → ∞: f → ∞. As x → −∞: f → 0 (asymptote y = 0).

    f(x) = 5 e^(−2x):
      Passes through (0, 5).  Decay, base e, rate constant k = 2.
      As x → ∞: f → 0. As x → −∞: f → ∞.

    f(x) = 0.5 · (1/3)^x:
      Passes through (0, 0.5). Decay, base 1/3 (fast decay).
      As x → ∞: f → 0.

  THE PARAMETER INTERPRETATION:

    For f(t) = C e^(kt) (the canonical form):
      • C = f(0) = the *initial value*.
      • k = the *continuous growth (or decay) rate*.
      • t = the *time* (or position, or other independent variable).
      • P(t) = C e^(kt) is the amount at time t.

    This is the form used in every growth/decay application. C is the
    starting amount; k is the rate constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. NEGATIVE COEFFICIENTS REFLECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A negative coefficient reflects the graph across the x-axis.

  f(x) = −C aˣ  (with C > 0, a > 1):

    • The graph is the reflection of C aˣ across the x-axis.
    • Range: (−∞, 0) instead of (0, ∞).
    • y-intercept: (0, −C) instead of (0, C).
    • As x → ∞:  −C aˣ → −∞ (large negative values).
    • As x → −∞: −C aˣ → 0⁻ (approaches 0 from below).
    • Horizontal asymptote: y = 0 (same as the positive-coefficient case,
      but the graph approaches from below).

  f(x) = −C aˣ  (with C > 0, 0 < a < 1):

    • Also reflected across the x-axis.
    • Range: (−∞, 0).
    • As x → ∞: −C aˣ → 0⁻ (approaches 0 from below).
    • As x → −∞: −C aˣ → −∞.

  WORKED EXAMPLE:

    f(x) = −2ˣ:
      Passes through (0, −1).  Range (−∞, 0).
      As x → ∞: f → −∞.  As x → −∞: f → 0⁻ (from below).
      Reflection of y = 2ˣ across the x-axis.

  THE DOUBLE REFLECTION:

    f(x) = −C a^(−x) = −C (1/a)^x:
      Two reflections one across the x-axis (from the minus sign), one
      across the y-axis (from the −x in the exponent). The result is
      equivalent to the reflection across the origin.

    Example: f(x) = −2^(−x) = −(1/2)^x.
      Reflect 2ˣ across the y-axis (gives (1/2)^x) then across the x-axis
      (gives −(1/2)^x). Net: reflection across the origin.

  THE CALCULUS IS UNCHANGED:

    The derivative and integral rules are unaffected by the sign of C
    C is a constant multiple and pulls out of derivatives and integrals:

      d/dx (C aˣ) = C aˣ ln a.
      ∫ C aˣ dx = C aˣ / ln a + C′.

    The minus sign just carries through.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. MODIFIED EXPONENTS a^(kx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the exponent is kx instead of x, the function is a "compressed" or "stretched" exponential.

  THE IDENTITY:

    a^(kx) = (a^k)^x = b^x    with b = a^k.

    So a modified exponent is the same as a modified base. The
    "effective base" is b = a^k.

  EXAMPLES:

    2^(3x) = (2³)^x = 8ˣ.      Faster growth than 2ˣ (base 8 vs 2).
    2^(x/2) = (2^(1/2))^x = √2^x ≈ 1.414ˣ.  Slower growth than 2ˣ.
    3^(2x) = 9ˣ.               Faster growth.
    2^(−x) = (1/2)^x.          Decay (reflection of 2ˣ across y-axis).

  THE BASE-e VERSION:

    a^(kx) = e^(kx ln a) = e^(K x)   where K = k ln a.

    The "effective continuous rate" of a^(kx) is K = k ln a (not k).

    Example: 2^(3x) = e^(3x ln 2) = e^(2.079x) effective rate 2.079 per
    unit x.

    Example: 2^(−x) = e^(−x ln 2) = e^(−0.693x) decay with rate 0.693.

  THE SIGN OF k:

    • k > 0, a > 1: growth (effective rate K = k ln a > 0).
    • k > 0, 0 < a < 1: decay (since ln a < 0, K < 0).
    • k < 0, a > 1: decay (K = k ln a < 0).
    • k < 0, 0 < a < 1: growth (K = k ln a > 0, since both factors negative).

    In short: growth ⟺ K = k ln a > 0; decay ⟺ K < 0.

  THE DERIVATIVE:

    d/dx [a^(kx)] = a^(kx) · k ln a.

    (Chain Rule: derivative of aᵘ times u′ = k.)

    Example: d/dx [2^(3x)] = 2^(3x) · (3 ln 2) = 3 ln 2 · 2^(3x).
    Or equivalently: d/dx [8^x] = 8^x ln 8 = 8^x ln(2³) = 8^x · 3 ln 2. ✓
    (Same answer.)

  THE INTEGRAL:

    ∫ a^(kx) dx = a^(kx) / (k ln a) + C.

    Example: ∫ 2^(3x) dx = 2^(3x) / (3 ln 2) + C.

  THE COMPRESSION/STRETCHING EFFECT:

    The parameter k "compresses" the graph horizontally (if k > 1, faster
    growth in x) or "stretches" it (if 0 < k < 1, slower growth in x).
    Equivalently, the effective base is a^k, which is > a if k > 1 and
    < a if 0 < k < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE NATURAL FORM C e^(kx) + d
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common advanced exponential form in calculus and applications is:

  f(x) = C e^(kx) + d.

  PARAMETERS:

    • C: initial offset above the asymptote (f(0) = C + d).
    • k: continuous rate constant.  k > 0 → growth; k < 0 → decay.
    • d: horizontal asymptote (the "equilibrium" or "baseline" value).
    • x (or t): the independent variable.

  SPECIAL CASES:

    • d = 0:  f(x) = C e^(kx) pure exponential (asymptote at y = 0).
    • C > 0, k > 0: growth from C + d toward ∞.
    • C > 0, k < 0: decay from C + d toward d.
    • C < 0: reflection approaches d from below.

  THE ASYMPTOTE:

    As x → ∞ (if k < 0) or x → −∞ (if k > 0), the exponential factor
    e^(kx) → 0, so:

      f(x) → d.

    The horizontal asymptote is y = d.

  THE INITIAL VALUE:

    f(0) = C e⁰ + d = C + d.

    So the function starts at C + d the asymptote d plus the initial
    offset C.

  THE DERIVATIVE:

    d/dx (C e^(kx) + d) = Ck e^(kx).

    (The constant d differentiates to 0.)

  THE INTEGRAL:

    ∫ (C e^(kx) + d) dx = (C/k) e^(kx) + d x + C′.

  THE APPLICATION INTERPRETATION:

    • Population growth with a nonzero baseline:  P(t) = P₀ e^(rt) + d.
      (Rare usually d = 0 for population models.)
    • Newton's cooling:  T(t) = T_env + (T₀ − T_env) e^(−kt).
      Here d = T_env (the ambient temperature), C = T₀ − T_env.
    • Logistic growth (approximated):  approaches a carrying capacity K,
      not a fixed d.
    • Drug concentration with a background level:  d = baseline level.

  WORKED EXAMPLE:

    Newton's cooling:  T(t) = 20 + 75 e^(−0.1t).
      d = 20 (ambient temperature).
      C = 75 (initial temperature excess above ambient).
      T(0) = 20 + 75 = 95°C (initial temperature).
      As t → ∞: T → 20°C (asymptote).

  THE NATURAL FORM vs. THE a^(kx) FORM:

    C e^(kx) + d    and    C a^(kx) + d

    are the same family related by k = ln a (if a is the "effective
    base" for the e-form). The e-form is standard in calculus; the
    a-form is standard for interpreting rates in terms of doubling or
    halving times.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DERIVATIVES OF OTHER EXPONENTIAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative rules for the full family:

  BASIC FORM:

    d/dx (aˣ) = aˣ ln a.

  COEFFICIENT:

    d/dx (C aˣ) = C aˣ ln a = C ln a · aˣ.

    The constant C pulls out.

  CHAIN RULE (exponent is a function u(x)):

    d/dx (a^(u(x))) = a^(u(x)) · (ln a) · u′(x).

  NATURAL FORM:

    d/dx (C e^(kx)) = Ck e^(kx).

    Equivalently:  d/dx (e^(kx)) = k e^(kx).

  NATURAL FORM WITH u(x):

    d/dx (e^(u(x))) = e^(u(x)) · u′(x).

  WORKED EXAMPLES:

    d/dx (3ˣ)      = 3ˣ ln 3.
    d/dx (10ˣ)     = 10ˣ ln 10.
    d/dx (2^(x²))  = 2^(x²) · (ln 2) · 2x = 2x ln 2 · 2^(x²).
    d/dx (5e^(2x)) = 5 · 2 e^(2x) = 10 e^(2x).
    d/dx (e^(−x))  = −e^(−x).
    d/dx (e^(x²))  = 2x e^(x²).
    d/dx (e^(sin x)) = cos x · e^(sin x).
    d/dx (2^(3x))  = 3 ln 2 · 2^(3x).
    d/dx (x · 3ˣ)  = (Product Rule) 3ˣ + x · 3ˣ ln 3 = 3ˣ(1 + x ln 3).
    d/dx (a^(x) / x) = (Quotient Rule) [aˣ ln a · x − aˣ] / x².

  THE PATTERN:

    The exponential part (aᵘ or eᵘ) always reappears in the derivative,
    multiplied by the chain-rule factor u′ and (for base a ≠ e) by ln a.
    For a = e, ln e = 1 and the extra factor disappears which is why
    e is the natural base.

  THE SPECIAL-CASE DERIVATIVES:

    d/dx (eˣ) = eˣ (self-similar the defining property of e).
    d/dx (aˣ) = aˣ ln a (differs by a constant factor from the function).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTEGRALS OF OTHER EXPONENTIAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral rules for the full family:

  BASE e:

    ∫ eˣ dx = eˣ + C.
    ∫ e^(kx) dx = (1/k) e^(kx) + C   (for k ≠ 0).
    ∫ e^(u(x)) u′(x) dx = e^(u(x)) + C.

  BASE a:

    ∫ aˣ dx = aˣ / ln a + C    (a > 0, a ≠ 1).
    ∫ a^(kx) dx = a^(kx) / (k ln a) + C.
    ∫ C aˣ dx = C aˣ / ln a + C′.

  THE DIVISION BY ln a:

    The base-a integral involves dividing by ln a the "exchange rate"
    between the base-a exponential and the base-e exponential. For a = e,
    ln e = 1 and the division disappears.

  WORKED EXAMPLES:

    ∫ 2ˣ dx = 2ˣ / ln 2 + C.
    ∫ 3ˣ dx = 3ˣ / ln 3 + C.
    ∫ 2^(3x) dx = 2^(3x) / (3 ln 2) + C.
    ∫ 5 e^(2x) dx = (5/2) e^(2x) + C.
    ∫ e^(−x) dx = −e^(−x) + C.
    ∫ x e^(x²) dx = (1/2) e^(x²) + C    (u = x², du = 2x dx).
    ∫ e^(sin x) cos x dx = e^(sin x) + C    (u = sin x, du = cos x dx).
    ∫ C a^(kx) dx = C a^(kx) / (k ln a) + C′.

  THE PATTERN RECOGNITION:

    An integral of the form  ∫ (exponential of u) · (derivative of u) dx
    is a "substitution-ready" integral: let u be the exponent, and the
    integral reduces to ∫ eᵘ du = eᵘ + C  (or ∫ aᵘ (ln a) du / ... for
    base a). This is the single most common situation in textbook
    exercises.

  THE EXCEPTIONAL CASES:

    • ∫ aˣ dx the standard formula aˣ / ln a.
    • ∫ e^(kx) dx the standard formula (1/k) e^(kx).
    • ∫ eᵘ · u′ dx requires the u′ factor to be present.

    If the u′ factor is absent or "wrong" (up to a constant), it may be
    possible to adjust with a constant multiple: ∫ e^(3x) dx = (1/3) e^(3x),
    because 3 is the derivative of 3x and can be pulled out as 1/3.

    If the exponent is nonlinear (e^(x²)), no simple substitution works
    unless the derivative (2x) appears in the integrand.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SOLVING EXPONENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Equations involving other exponential functions are solved by taking logarithms.

  THE BASIC STRATEGY:

    To solve a^(f(x)) = b (with a > 0, a ≠ 1, b > 0):

      Step 1 Take ln of both sides:
                 ln(a^(f(x))) = ln b.
      Step 2 Use the power law:
                 f(x) · ln a = ln b.
      Step 3 Solve for f(x):
                 f(x) = ln b / ln a.
      Step 4 Solve for x.

  THE GENERAL FORMULA:

    aˣ = b   ⇒   x = ln b / ln a.

    (Equivalently, x = log_a b the "change of base" formula.)

  WORKED EXAMPLES:

    3ˣ = 10:
      x = ln 10 / ln 3 ≈ 2.096.

    2^(3x) = 7:
      3x = ln 7 / ln 2  ⇒  x = (ln 7)/(3 ln 2) ≈ 0.936.

    5 e^(2x) = 20:
      e^(2x) = 4
      2x = ln 4  ⇒  x = (ln 4)/2 = ln 2 ≈ 0.693.

    2 · 3^(x+1) = 18:
      3^(x+1) = 9 = 3²
      x + 1 = 2  ⇒  x = 1.

    e^(2x) − 3eˣ + 2 = 0:
      Let u = eˣ (so e^(2x) = u²):
      u² − 3u + 2 = 0
      (u − 1)(u − 2) = 0
      u = 1 or u = 2
      eˣ = 1 → x = 0;  eˣ = 2 → x = ln 2.
      Solutions: x = 0, x = ln 2.

  THE QUADRATIC-IN-DISGUISE PATTERN:

    Any equation of the form:

      A e^(2x) + B eˣ + C = 0

    reduces to a quadratic in u = eˣ:

      A u² + B u + C = 0.

    Solve for u, then x = ln u (for each positive root u). Negative or
    zero roots are rejected (since eˣ > 0 for all real x).

  THE EQUATION WITH A SHIFTED ASYMPTOTE:

    For a model like f(t) = 20 + 75 e^(−0.1t), solving f(t) = T_target:

      T_target = 20 + 75 e^(−0.1t)
      T_target − 20 = 75 e^(−0.1t)
      (T_target − 20)/75 = e^(−0.1t)
      −0.1 t = ln((T_target − 20)/75)
      t = −10 ln((T_target − 20)/75).

    Requires T_target > 20 (above the asymptote) for a real solution.

  DOMAIN CHECKS:

    Whenever taking a logarithm of both sides:
      • The arguments must be positive (ln of non-positive is undefined).
      • Extraneous solutions may arise from squaring, sign flips, or
        quadratic substitution; always verify each solution in the
        original equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TRANSFORMATIONS THE FULL PARAMETER PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general exponential function f(x) = C a^(k(x − h)) + d has five parameters, each with a clear geometric effect.

  PARAMETER EFFECTS:

    C vertical scale and reflection.

      |C| > 1: vertical stretch (graph taller).
      |C| < 1: vertical compression (graph shorter).
      C < 0:   reflection across the x-axis.
      |C|:     the "height" of the graph above its asymptote at x = 0.

    a base (determines growth or decay).

      a > 1:   growth (increasing).
      0 < a < 1: decay (decreasing).

    k horizontal stretch/compression (rate modifier).

      k > 1:   faster growth/decay (compressed horizontally).
      0 < k < 1: slower growth/decay (stretched horizontally).
      k < 0:   reflection across the y-axis.

    h horizontal shift.

      h > 0:   shift right by h units.
      h < 0:   shift left by |h| units.

    d vertical shift (asymptote).

      d > 0:   shift up by d units.
      d < 0:   shift down by |d| units.
      The asymptote is y = d.

  THE COMBINED FORM:

    f(x) = C a^(k(x − h)) + d.

    Note the (x − h) inside the exponent: the shift *inside* the
    exponent is by h/k, not h (because a^(k(x−h)) = a^(kx − kh) shifts
    by kh in the exponent, i.e., by h in x after dividing by k).

    More precisely: for a^(k(x−h)) = a^(kx) · a^(−kh), the "shift" relative
    to a^(kx) is by h in the x-variable. So the parameter h *is* the
    horizontal shift relative to a^(kx).

  WORKED EXAMPLE IDENTIFYING ALL PARAMETERS:

    f(x) = 3 · 2^(4(x − 1)) + 5.

    • C = 3:      vertical scale, y-offset above asymptote.
    • a = 2:      base 2 (growth).
    • k = 4:      compressed horizontally by 4 (4× faster growth).
    • h = 1:      shifted right by 1.
    • d = 5:      asymptote y = 5.

    • Asymptote:  y = 5 (since as x → −∞, 2^(4(x−1)) → 0).
    • y-intercept: f(0) = 3 · 2^(−4) + 5 = 3/16 + 5 = 83/16 ≈ 5.19.
    • Growth: k = 4 > 0, a = 2 > 1, C = 3 > 0 → grows without bound
      as x → ∞.

  THE BASE-CHANGE TO NATURAL FORM:

    f(x) = 3 · 2^(4(x−1)) + 5 = 3 · e^(4(x−1) ln 2) + 5
                               ≈ 3 · e^(2.7726(x−1)) + 5.

    The effective continuous rate is 2.7726 per unit x.

  THE GRAPHICAL TRANSFORMATION SEQUENCE:

    Starting with the basic graph y = eˣ (or y = aˣ):

      1. Horizontal compression/stretch (k):  y = e^(kx).
      2. Horizontal shift (h):                 y = e^(k(x−h)).
      3. Vertical scale/reflection (C):        y = C e^(k(x−h)).
      4. Vertical shift (d):                   y = C e^(k(x−h)) + d.

    Applying the transformations in this order gives the final graph.
    The horizontal asymptote is the result of step 4: it is y = d
    regardless of the other parameters (for decay or for the relevant
    asymptote direction).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. APPLICATIONS GROWTH, DECAY, INTEREST, COOLING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The other exponential functions with coefficients, bases, and shifts model every "proportional rate" phenomenon.

  POPULATION GROWTH:

    P(t) = P₀ e^(kt)     (k > 0).
    P₀ = initial population, k = growth rate.

    Alternative:  P(t) = P₀ · 2^(t/T)   (T = doubling time).

    These are the same model:  2^(t/T) = e^(t ln 2 / T), so k = ln 2 / T.

  RADIOACTIVE DECAY:

    A(t) = A₀ e^(−kt)    (k > 0).
    A₀ = initial activity, k = decay constant.

    Alternative:  A(t) = A₀ · (1/2)^(t/T_half)   (T_half = half-life).

    These are the same:  (1/2)^(t/T) = e^(−t ln 2 / T), so k = ln 2 / T_half.

  DISCRETE COMPOUND INTEREST:

    A(t) = P (1 + r/n)^(nt)    (n = compounding periods per year).

    This is discrete not a continuous exponential. For n → ∞
    (continuous compounding):

    A(t) = P e^(rt).

  CONTINUOUS COMPOUND INTEREST:

    A(t) = P e^(rt).
    P = principal, r = continuous annual rate.

  BACTERIAL GROWTH:

    If a colony doubles every T hours:

      P(t) = P₀ · 2^(t/T) = P₀ e^(t ln 2 / T).

    The effective rate constant is k = ln 2 / T.

  NEWTON'S COOLING:

    T(t) = T_env + (T₀ − T_env) e^(−kt).

    Here d = T_env is the asymptote, C = T₀ − T_env is the initial offset,
    and k > 0 is the cooling rate.

  DRUG CLEARANCE / PHARMACOKINETICS:

    C(t) = C₀ e^(−kt).
    k = elimination rate; half-life = ln 2 / k.

  THE UNIFYING FORM:

    Every one of these is of the form:

      P(t) = C e^(kt) + d

    (with d = 0 for pure exponential models, d = T_env for cooling,
    etc.). Recognizing the model class means the same calculus tools
    derivative, integral, solve-for-t apply to every case.

  THE DOUBLING / HALF-LIFE CONNECTION:

    For growth with doubling time T:
      k = ln 2 / T,   P(t) = P₀ · 2^(t/T).

    For decay with half-life T:
      k = ln 2 / T,   P(t) = P₀ · (1/2)^(t/T) = P₀ e^(−kt).

    The connection between the "base 2" form (doubling/halving) and the
    "base e" form is the identity 2 = e^(ln 2), (1/2) = e^(−ln 2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  EXAMPLE 1 DERIVATIVE OF A COEFFICIENTS TIMES BASE:

    Problem:  differentiate y = 4 · 3ˣ.

    Solution:

      y′ = 4 · 3ˣ ln 3.

    (Constant multiple rule: pull out the 4.)

  EXAMPLE 2 DERIVATIVE OF A MODIFIED EXPONENT:

    Problem:  differentiate y = 2^(x²).

    Solution:

      u = x², u′ = 2x.
      y′ = 2^(x²) · (ln 2) · 2x = 2x ln 2 · 2^(x²).

  EXAMPLE 3 DERIVATIVE OF C e^(kx):

    Problem:  differentiate y = 4e^(3x).

    Solution:

      y′ = 4 · 3e^(3x) = 12e^(3x).

  EXAMPLE 4 INTEGRAL OF A BASE:

    Problem:  evaluate ∫ 2ˣ dx.

    Solution:

      ∫ 2ˣ dx = 2ˣ / ln 2 + C.

  EXAMPLE 5 INTEGRAL WITH MODIFIED EXPONENT:

    Problem:  evaluate ∫ 2^(3x) dx.

    Solution:

      ∫ 2^(3x) dx = 2^(3x) / (3 ln 2) + C.

  EXAMPLE 6 SOLVING AN EQUATION:

    Problem:  solve 3ˣ = 10.

    Solution:

      ln(3ˣ) = ln 10
      x ln 3 = ln 10
      x = ln 10 / ln 3 ≈ 2.096.

  EXAMPLE 7 NEWTON COOLING:

    Problem:  a cup of coffee at 95°C in a 20°C room cools to 70°C in
    5 minutes. Find T(t).

    Solution:

      T(t) = 20 + 75 e^(−kt).
      T(5) = 20 + 75 e^(−5k) = 70.
      75 e^(−5k) = 50.
      e^(−5k) = 2/3.
      −5k = ln(2/3) ≈ −0.4055.
      k ≈ 0.0811 per minute.

      T(t) = 20 + 75 e^(−0.0811 t).

    After 15 minutes:

      T(15) = 20 + 75 e^(−0.0811 · 15) ≈ 20 + 22.2 ≈ 42.2°C.

  EXAMPLE 8 DOUBLING TIME FROM BASE:

    Problem:  how long does it take for y = 2^(3x) to double?

    Solution:

      y(0) = 1. Need x such that 2^(3x) = 2.
      3x = 1  ⇒  x = 1/3.

      Doubling time is 1/3 unit (since 2^(3·(1/3)) = 2¹ = 2).

      Alternatively: k = 3 ln 2, so doubling time T = ln 2 / k = ln 2 / (3 ln 2) = 1/3. ✓

  EXAMPLE 9 COMPARING GROWTH RATES:

    Problem:  which grows faster, 2^(3x) or 3^(2x)?

    Solution:

      2^(3x) = 8ˣ.
      3^(2x) = 9ˣ.

      9 > 8, so 3^(2x) grows faster.

      (Effective bases: 8 vs 9.)

  EXAMPLE 10 GRAPHICAL IDENTIFICATION:

    Problem:  identify the parameters in f(x) = 5 · 2^(4(x − 3)) + 7.

    Solution:

      C = 5 (vertical scale).
      a = 2 (growth, base 2).
      k = 4 (rate; effective base 2⁴ = 16).
      h = 3 (shift right 3).
      d = 7 (asymptote y = 7).

      f(0) = 5 · 2^(−12) + 7 ≈ 7 + 0.00122 ≈ 7.001.

      The graph sits above the asymptote y = 7 for all x, grows rapidly
      for x > 3, and approaches 7 from above as x → −∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the problem type:

  DIFFERENTIATION aˣ, aᵘ, C aˣ, C e^(kx):

    Step 1 Identify the form:
      • aˣ (base a, exponent x): derivative = aˣ ln a.
      • a^(u(x)): derivative = a^(u(x)) · (ln a) · u′.
      • C aˣ: pull out C, differentiate aˣ.
      • C e^(kx): derivative = Ck e^(kx).
      • e^(u(x)): derivative = e^(u(x)) · u′.
    Step 2 Apply the appropriate rule.
    Step 3 Simplify.

  INTEGRATION aˣ, a^(kx), e^(kx), e^(u(x)) u′:

    Step 1 Check whether the integrand is in a standard form:
      • aˣ: ∫ aˣ dx = aˣ / ln a + C.
      • a^(kx): ∫ a^(kx) dx = a^(kx) / (k ln a) + C.
      • e^(kx): ∫ e^(kx) dx = (1/k) e^(kx) + C.
      • e^(u) u′: substitution u → eᵘ + C.
    Step 2 If the integrand is a multiple of a standard form, pull out
             the constant.
    Step 3 If the integrand is e^(u) but u′ is missing or wrong,
             check whether a substitution is possible.
    Step 4 Report with +C (indefinite) or evaluate limits.

  SOLVING EQUATIONS a^(f(x)) = b:

    Step 1 Isolate the exponential term on one side.
    Step 2 Take ln of both sides (only valid if both sides are positive).
    Step 3 Use the power law: f(x) ln a = ln b.
    Step 4 Solve for f(x), then for x.
    Step 5 Check domain: original arguments to any log must be > 0.

  MODEL IDENTIFICATION / PARAMETER EXTRACTION:

    Step 1 Write the model in the general form C a^(k(x−h)) + d (or C e^(kx) + d).
    Step 2 Match the given constants to the parameters.
    Step 3 Use the parameters to answer the question (asymptote, initial
             value, rate, doubling time, etc.).

  GRAPH SKETCHING:

    Step 1 Identify the base and sign of k: growth vs. decay.
    Step 2 Identify the asymptote y = d.
    Step 3 Identify the y-intercept f(0) = C · a^(−kh) + d (if h is in
             the general form) or f(0) = C + d (if h = 0).
    Step 4 Identify the direction of growth: as x → ∞, does the graph
             rise above d (growth) or approach d (decay)?
    Step 5 Sketch the graph approaching the asymptote at the relevant
             end and rising/falling away at the other end.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing aˣ with x^a.
    aˣ (exponential) and x^a (power) have completely different derivatives:
      d/dx(aˣ) = aˣ ln a.
      d/dx(x^a) = a x^(a−1).
    For a = 2, x = 3: 2³ = 8 (exponential), 3² = 9 (power). Different.

  Mistake 2: Forgetting the ln a factor.
    d/dx(aˣ) = aˣ ln a, not aˣ. Only for a = e does ln a = 1 and the
    factor disappears.

  Mistake 3: Applying Power Rule to aˣ.
    d/dx(aˣ) ≠ x a^(x−1). The Power Rule applies to x^n with constant n,
    not to aˣ with constant a. Different function, different rule.

  Mistake 4: Applying Exponential Rule to x^n.
    d/dx(x^n) ≠ x^n ln x. The Exponential Rule applies to aˣ with constant
    a, not to x^n with constant n.

  Mistake 5: Forgetting the Chain Rule factor u′.
    d/dx(a^(x²)) = a^(x²) · (ln a) · 2x, not a^(x²) · (ln a). The u′ = 2x
    must be included.

  Mistake 6: Confusing C a^(kx) with (C a)^(kx).
    C a^(kx) has coefficient C multiplied by the exponential a^(kx).
    (C a)^(kx) has the entire product C·a raised to the kx power. These
    are different (C a)^(kx) = C^(kx) a^(kx) ≠ C a^(kx) in general.
    Read parentheses carefully.

  Mistake 7: Forgetting C in the initial value.
    For f(x) = C a^(kx) + d, f(0) = C + d (not just C, and not just d).
    The y-intercept includes the vertical shift.

  Mistake 8: Forgetting the asymptote y = d.
    For f(x) = C a^(kx) + d, the horizontal asymptote is y = d, not
    y = 0. The shift d moves the asymptote.

  Mistake 9: Writing the asymptote as y = 0 for a shifted exponential.
    For f(x) = 3(2ˣ) + 5, the asymptote is y = 5, not y = 0. The +5 shift
    moves the entire graph up, including its asymptote.

  Mistake 10: Forgetting the k factor in ∫ e^(kx) dx.
    ∫ e^(kx) dx = (1/k) e^(kx) + C, not e^(kx) + C. The 1/k comes from
    the substitution.

  Mistake 11: Forgetting the ln a denominator in ∫ aˣ dx.
    ∫ aˣ dx = aˣ / ln a + C, not aˣ + C (which would only hold for a = e).

  Mistake 12: Using the wrong base in ln.
    Solving 3ˣ = 10: x = ln 10 / ln 3, not log₁₀ 10 / log₁₀ 3 (though
    the ratio is the same base-10 log of 10 is 1 and base-10 log of 3
    is log₁₀ 3, so log₁₀ 10/log₁₀ 3 = 1/log₁₀ 3 = ln 3 / ln 10? Let me
    check). Actually log_b(10)/log_b(3) = (ln 10 / ln b) / (ln 3 / ln b)
    = ln 10 / ln 3 any base gives the same ratio. So the base doesn't
    matter for the *ratio*, but the *numerator* must be ln b (target) and
    *denominator* must be ln a (base). In solving aˣ = b, x = log_a b
    = ln b / ln a. The formula "x = log_b a" is WRONG (that's the
    reciprocal).

  Mistake 13: Swapping the target and base in the equation-solving formula.
    x = ln b / ln a, not ln a / ln b. The base of the log is the base of
    the exponential (a), and the argument is the target (b).

  Mistake 14: Confusing growth/decay based on a vs. the sign of k in a^(kx).
    Growth if effective rate K = k ln a > 0; decay if K < 0. The base a
    alone doesn't determine growth/decay when k ≠ 1:
      a = 2, k = 1:   growth (K = ln 2 > 0).
      a = 2, k = −1:  decay (K = −ln 2 < 0).
      a = 1/2, k = 1: decay (K = ln(1/2) = −ln 2 < 0).
      a = 1/2, k = −1: growth (K = −ln(1/2) = ln 2 > 0).

  Mistake 15: Forgetting that e is a constant when e appears with a variable.
    d/dx(e) = 0, but d/dx(eˣ) = eˣ. e itself is the constant 2.718...,
    not a function.

  Mistake 16: Assuming a negative coefficient makes the function decay.
    A negative coefficient reflects the graph across the x-axis it does
    not change the growth/decay classification. For example, −2ˣ is a
    "negative growth" function (it grows to −∞ as x → ∞, but the
    *magnitude* grows). It's still exponential growth in magnitude.

  Mistake 17: Treating f(x) = C a^(k(x−h)) + d as if it were always growth.
    If C < 0, the graph lies below the asymptote. If k < 0, the
    exponential factor decreases. If a < 1, the base makes it decay.
    All these cases must be checked. The function can be:
      • Increasing (k ln a > 0, C > 0): grows from d to ∞.
      • Increasing (k ln a > 0, C < 0): increases from −∞ to d.
      • Decreasing (k ln a < 0, C > 0): decreases from ∞ to d.
      • Decreasing (k ln a < 0, C < 0): decreases from d to −∞.
    The combination of signs determines the full shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL FORM:
    f(x) = C a^(k(x − h)) + d    (with a > 0, a ≠ 1).

  NATURAL FORM:
    f(x) = C e^(kx) + d.

  BASE-CHANGE IDENTITY:
    aˣ = e^(x ln a);   a^(kx) = e^(kx ln a).

  PARAMETERS:
    C = vertical scale / reflection;  initial offset = C + d at x = 0.
    a = base (a > 1 growth, 0 < a < 1 decay).
    k = rate modifier (also determines growth/decay via sign of k ln a).
    h = horizontal shift.
    d = vertical shift (= asymptote y = d).

  ASYMPTOTE:
    y = d   (for both growth and decay).

  Y-INTERCEPT:
    f(0) = C · a^(−kh) + d = C + d   (if h = 0).

  DERIVATIVES:
    d/dx (aˣ) = aˣ ln a.
    d/dx (a^u) = a^u · (ln a) · u′.
    d/dx (C aˣ) = C aˣ ln a.
    d/dx (eˣ) = eˣ.
    d/dx (e^(kx)) = k e^(kx).
    d/dx (C e^(kx)) = Ck e^(kx).
    d/dx (e^u) = e^u · u′.

  INTEGRALS:
    ∫ aˣ dx = aˣ / ln a + C.
    ∫ a^(kx) dx = a^(kx) / (k ln a) + C.
    ∫ eˣ dx = eˣ + C.
    ∫ e^(kx) dx = (1/k) e^(kx) + C.
    ∫ e^u u′ dx = e^u + C.
    ∫ C a^(kx) dx = C a^(kx) / (k ln a) + C.

  SOLVING EQUATIONS:
    a^(f(x)) = b  ⇒  f(x) ln a = ln b  ⇒  f(x) = ln b / ln a.
    aˣ = b  ⇒  x = ln b / ln a = log_a b.
    Quadratic-in-disguise:  Ae^(2x) + Beˣ + C = 0  ⇒  u = eˣ, solve
      A u² + B u + C = 0, reject u ≤ 0.

  GROWTH / DECAY CLASSIFICATION:
    Effective continuous rate:  K = k ln a.
    K > 0:  growth.
    K < 0:  decay.

  DOUBLING / HALF-LIFE:
    Doubling time (growth):  T = ln 2 / K = ln 2 / (k ln a).
    Half-life (decay):        T = ln 2 / |K| = ln 2 / |k ln a|.

  STANDARD WORKED EXAMPLES:
    y = 2ˣ, 3ˣ, 10ˣ  growth;  3ˣ faster than 2ˣ, 10ˣ faster than 3ˣ.
    y = (1/2)ˣ, (1/3)ˣ  decay;  (1/3)ˣ decays faster than (1/2)ˣ.
    y = 3(2ˣ)  passes through (0, 3), asymptote y = 0.
    y = −2ˣ    reflected across x-axis, range (−∞, 0).
    y = 2^(3x) = 8ˣ  faster growth (effective base 8).
    d/dx (4 e^(3x)) = 12 e^(3x).
    d/dx (2^(x²)) = 2x ln 2 · 2^(x²).
    ∫ 2ˣ dx = 2ˣ / ln 2 + C.
    Solve 3ˣ = 10:  x = ln 10 / ln 3 ≈ 2.096.
    Newton's cooling:  T(t) = T_env + (T₀ − T_env) e^(−kt).

  APPLICATIONS:
    Population growth:       P(t) = P₀ e^(kt).
    Radioactive decay:       A(t) = A₀ e^(−kt).
    Compound interest (discrete):  A = P(1 + r/n)^(nt).
    Continuous interest:     A(t) = P e^(rt).
    Bacterial growth:        P(t) = P₀ · 2^(t/T).
    Newton's cooling:        T(t) = T_env + (T₀ − T_env) e^(−kt).
    Drug clearance:          C(t) = C₀ e^(−kt).

  CONNECTIONS:
    • Basic exponential function (the family ancestor).
    • Natural exponential function eˣ (the "clean" case).
    • Growth and decay laws (the differential-equation framework).
    • Logarithms (needed to solve for x in the exponent).
    • Inverse functions (aˣ and log_a x are inverses).
    • Chain Rule (for a^(u(x)) and e^(u(x))).
    • Integration by substitution (for e^(u) u′ dx).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  "Other exponential functions" are all the variations of f(x) = aˣ obtained
  by changing the base, the exponent, the coefficient, or the shift. Every
  such function can be written as f(x) = C a^(k(x−h)) + d, or equivalently
  as C e^(kx) + d, and the natural-base form is the one all the calculus
  rules act on directly.

The five operational truths:

  1. Every exponential function reduces to base e.
       aˣ = e^(x ln a) is the master identity. The base-a form is useful
       for interpreting rates ("doubling every T", "halving every T"),
       but the base-e form is what calculus rules apply to without
       effort. Convert to e^(kx) before differentiating or integrating.

  2. The four parameters C, k, d, and the base a each have a
       distinct role.
       C scales vertically and can reflect; k sets the rate; d shifts the
       asymptote; a sets the growth/decay classification. The interaction
       between k and a (through k ln a) determines the effective continuous
       rate which is what really matters for calculus.

  3. The derivative of an exponential is itself times a rate factor.
       d/dx(aˣ) = aˣ ln a the function reappears, multiplied by ln a.
       For e, ln e = 1 and the factor disappears: d/dx(eˣ) = eˣ. The
       Chain Rule adds a u′ factor when the exponent is a function.

  4. The integral is the derivative's inverse operation.
       ∫ aˣ dx = aˣ / ln a + C.  ∫ eˣ dx = eˣ + C. The base-a integral
       divides by ln a the "exchange rate" between base-a and base-e.
       The e^(u) u′ pattern is the most common substitution.

  5. Exponential equations are solved by logarithms.
       To solve a^(f(x)) = b, take ln of both sides: f(x) ln a = ln b,
       so f(x) = ln b / ln a. The base-a logarithm and the base-a
       exponential are inverses; ln is the bridge that makes the equation
       solvable. The quadratic-in-disguise substitution u = eˣ handles
       equations of the form Ae^(2x) + Beˣ + C = 0.

The connection to the rest of calculus:

  The family of other exponential functions brings together:

    • Basic exponential function: the aˣ ancestor.
    • Natural exponential: the eˣ special case with clean calculus.
    • Logarithm laws: needed to solve equations and simplify expressions.
    • Chain Rule: essential for a^(u(x)) and e^(u(x)).
    • Substitution (integration): essential for e^(u) u′ dx.
    • Differential equations: the model dP/dt = kP has solution C e^(kt).
    • Growth and decay: the applied interpretation of the model.
    • Function transformations: C, k, h, d correspond to vertical scale,
      horizontal stretch, horizontal shift, and vertical shift.
    • Asymptotes: the vertical shift d sets the horizontal asymptote.

  The single most important formula:
    aˣ = e^(x ln a)    and    d/dx(aˣ) = aˣ ln a    and    ∫ aˣ dx = aˣ/ln a + C.

  The single most important idea:
    Every exponential function regardless of base, coefficient, or
    exponent modification is a rescaled version of e^(kx) for some k.
    The parameter k (the effective continuous rate) is what determines
    growth vs. decay, the speed of change, and the calculus rules.
    Converting to the natural-base form C e^(kx) + d reduces every problem
    to the calculus of eᵘ and the same growth/decay/interest/cooling
    interpretations apply to the entire family.
  `,
  examples: [
    "y = 2ˣ, 3ˣ, 10ˣ → growth with increasing rate; all pass through (0, 1); 10ˣ fastest",
    "y = (1/2)ˣ, (1/3)ˣ, (0.8)ˣ → decay; smaller base → faster decay",
    "y = 3(2ˣ) → passes through (0, 3), asymptote y = 0, growth",
    "y = −2ˣ → reflected below x-axis, range (−∞, 0), y-intercept (0, −1)",
    "y = 2^(3x) = 8ˣ → faster growth (effective base 8)",
    "y = 2^(x/2) = √2ˣ ≈ 1.414ˣ → slower growth",
    "y = 5 e^(−2x) → decay with initial value 5, asymptote y = 0",
    "y = 20 + 75 e^(−0.1t) → Newton cooling, asymptote y = 20, initial 95",
    "y = 5 · 2^(4(x−3)) + 7 → C=5, a=2, k=4, h=3, d=7 (asymptote y=7)",
    "Base-change: 2ˣ = e^(x ln 2); 3ˣ = e^(x ln 3); 10ˣ = e^(x ln 10)",
    "Effective base: 2^(3x) = 8ˣ; effective rate K = 3 ln 2 ≈ 2.079",
    "d/dx (3ˣ) = 3ˣ ln 3",
    "d/dx (10ˣ) = 10ˣ ln 10",
    "d/dx (2^(x²)) = 2x ln 2 · 2^(x²)",
    "d/dx (4 e^(3x)) = 12 e^(3x)",
    "d/dx (e^(−x)) = −e^(−x)",
    "d/dx (x · 3ˣ) = 3ˣ(1 + x ln 3)",
    "d/dx (C a^(kx)) = Ck ln a · a^(kx)",
    "d/dx (e^(u(x))) = e^(u(x)) u′(x)",
    "∫ 2ˣ dx = 2ˣ / ln 2 + C",
    "∫ 3ˣ dx = 3ˣ / ln 3 + C",
    "∫ 2^(3x) dx = 2^(3x) / (3 ln 2) + C",
    "∫ 5 e^(2x) dx = (5/2) e^(2x) + C",
    "∫ e^(−x) dx = −e^(−x) + C",
    "∫ x e^(x²) dx = (1/2) e^(x²) + C (substitution u = x²)",
    "∫ e^(sin x) cos x dx = e^(sin x) + C (substitution u = sin x)",
    "Solve 3ˣ = 10: x = ln 10 / ln 3 ≈ 2.096",
    "Solve 2^(3x) = 7: x = ln 7 / (3 ln 2) ≈ 0.936",
    "Solve 5 e^(2x) = 20: x = ln 2 ≈ 0.693",
    "Solve e^(2x) − 3eˣ + 2 = 0: x = 0 or x = ln 2",
    "Doubling time for 2^(3x): T = ln 2 / (3 ln 2) = 1/3",
    "Half-life for (1/2)^(t/5): T = ln 2 / (ln 2 / 5) = 5",
    "Comparing 2^(3x) vs. 3^(2x): effective bases 8 vs 9; 3^(2x) grows faster",
    "Growth classification: K = k ln a; K > 0 growth, K < 0 decay",
    "Newton cooling: T(t) = T_env + (T₀ − T_env) e^(−kt); asymptote y = T_env",
    "Compound interest (discrete): A = P(1 + r/n)^(nt); continuous: P e^(rt)",
    "Population: P₀ e^(kt) ↔ P₀ · 2^(t/T) with k = ln 2 / T",
    "Radioactive decay: A₀ e^(−kt) ↔ A₀ · (1/2)^(t/T_half) with k = ln 2 / T_half",
    "Common error: confusing aˣ (exponential) with x^a (power) different derivatives",
    "Common error: forgetting ln a in d/dx(aˣ) must multiply by ln a",
    "Common error: applying Power Rule to aˣ wrong rule",
    "Common error: forgetting u′ in d/dx(a^(u(x))) Chain Rule factor required",
    "Common error: forgetting the C in f(x) = C a^(kx) + d f(0) = C + d, not just C or d",
    "Common error: forgetting the asymptote is y = d, not y = 0, for shifted exponentials",
    "Common error: forgetting 1/k in ∫ e^(kx) dx = (1/k) e^(kx) + C",
    "Common error: forgetting / ln a in ∫ aˣ dx = aˣ / ln a + C",
    "Common error: swapping ln a and ln b in x = ln b / ln a (must be ln(target)/ln(base))",
    "Common error: assuming negative C makes the function decay negative C reflects below axis, doesn't change growth/decay classification",
    "Procedure (derivative): identify form → apply rule → chain rule if needed → simplify",
    "Procedure (integral): identify form → substitute u = exponent if appropriate → integrate → back-substitute",
    "Procedure (solve): isolate exponential → take ln → solve → check domain",
    "Procedure (model): identify C, k, d → write C e^(kx) + d → answer question",
  ],
};

export default topic;