// filename: other-logarithmic-functions.ts

const topic = {
  id: "other-logarithmic-functions",
  title: "Other Logarithmic Functions A Calculus Perspective",
  summary:
    "Logarithmic functions with bases other than e, written f(x) = logₐ x (a > 0, a ≠ 1), defined as the inverse of the exponential aˣ. This treatment develops the change-of-base identity logₐ x = ln x / ln a that reduces every logarithm to the natural logarithm, the domain (0, ∞) and range (−∞, ∞), the increasing/decreasing regimes (a > 1 vs. 0 < a < 1), the derivative d/dx(logₐ x) = 1/(x ln a) and its Chain Rule version, the integral ∫ logₐ x dx = (x ln x − x)/ln a + C, the common bases (ln, log₁₀, log₂) and their roles, equation-solving, and the applications to computer science (binary logs), science (logarithmic scales), engineering, and finance.",
  details: `
A logarithmic function with base a is the inverse of the exponential function aˣ. Where ln x is the natural logarithm (base e), logₐ x is the logarithm with base a any positive number other than 1. The change-of-base identity logₐ x = ln x / ln a reduces every logarithm to a constant multiple of the natural logarithm, and this single fact makes all the calculus of "other" logarithms follow from the calculus of ln.

The one-sentence idea:

  logₐ x is the exponent to which a must be raised to produce x; it
  equals ln x / ln a, so every logarithm is a rescaled natural logarithm.

The one-formula summary:

  DEFINITION:         logₐ x = y  ⇔  aʸ = x      (a > 0, a ≠ 1, x > 0).
  CHANGE OF BASE:     logₐ x = ln x / ln a.
  GENERAL:            logₐ x = log_b x / log_b a    (any valid base b).
  INVERSE:            a^(logₐ x) = x;   logₐ(aˣ) = x.
  DOMAIN / RANGE:     (0, ∞) → (−∞, ∞).
  DERIVATIVE:         d/dx (logₐ x) = 1 / (x ln a).
  CHAIN RULE:         d/dx [logₐ u] = u′ / (u ln a).
  INTEGRAL:           ∫ logₐ x dx = (x ln x − x) / ln a + C.
  SPECIAL VALUES:     logₐ 1 = 0;   logₐ a = 1.
  INCREASING:         a > 1.
  DECREASING:         0 < a < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS logₐ x THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any base a > 0, a ≠ 1, the logarithm base a is defined by:

  logₐ x = y   ⇔   aʸ = x        (x > 0).

  IN WORDS:

    "logₐ x is the exponent y such that aᶜ = x" the power to which the
    base a must be raised to produce x.

  CONCRETE EXAMPLES:

    log₂ 8 = 3       because 2³ = 8.
    log₂ 16 = 4      because 2⁴ = 16.
    log₂ 1 = 0       because 2⁰ = 1.
    log₃ 9 = 2       because 3² = 9.
    log₃ 27 = 3      because 3³ = 27.
    log₅ 125 = 3     because 5³ = 125.
    log₁₀ 100 = 2    because 10² = 100.
    log₁₀ 1000 = 3   because 10³ = 1000.
    log₁₀ 1 = 0      because 10⁰ = 1.

  THE UNIVERSAL ANCHOR:

    For any base a > 0, a ≠ 1:

      logₐ a = 1   (because a¹ = a).
      logₐ 1 = 0   (because a⁰ = 1).

  THE INVERSE IDENTITIES:

    For all valid bases a:

      a^(logₐ x) = x       for x > 0.
      logₐ(aˣ) = x         for all real x.

    This is the statement that aˣ and logₐ x are inverse functions.

  THE GEOMETRIC PICTURE:

    The graph of y = logₐ x is the reflection of y = aˣ across the line
    y = x. This means the "shape" of the log curve is determined by the
    shape of the corresponding exponential curve a reflection, not an
    independent shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASE WHY a > 0 AND a ≠ 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For logₐ x to be well-defined as a real-valued inverse of aˣ, the base a must satisfy:

  a > 0   and   a ≠ 1.

  WHY a > 0:

    For an exponential aˣ to be defined for all real x (including
    fractional and irrational exponents), the base must be positive.
    For negative a, expressions like a^(1/2) are not real numbers.

  WHY a ≠ 1:

    If a = 1, then 1ˣ = 1 for all x the exponential is a constant
    function with no inverse. The "logarithm" would have to satisfy
    1ʸ = x for arbitrary x, which is impossible (1ʸ can only be 1).

  THE TWO VALID REGIMES:

    a > 1:  exponential growth  →  logarithmic (increasing) function.
    0 < a < 1:  exponential decay  →  logarithmic (decreasing) function.

  THE TWO REGIMES ARE DIFFERENT IN BEHAVIOUR:

    logₐ x with a > 1:  increasing (as x grows, logₐ x grows).
    logₐ x with 0 < a < 1:  decreasing (as x grows, logₐ x shrinks).

  See §6 for the details.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CHANGE-OF-BASE FORMULA THE KEY IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important identity for "other" logarithms is the change-of-base formula:

  logₐ x = ln x / ln a.

  DERIVATION:

    Let y = logₐ x. Then aʸ = x (by definition).

    Take ln of both sides:

      ln(aʸ) = ln x
      y ln a = ln x        (power law for ln)
      y = ln x / ln a.

    So logₐ x = ln x / ln a.  ✓

  THE GENERAL CHANGE-OF-BASE FORMULA:

    logₐ x = log_b x / log_b a     (for any valid base b > 0, b ≠ 1).

    The base-b version reduces to the base-e version when b = e (since
    log_e = ln).

  INTERPRETATION:

    The change-of-base formula says: "the base-a logarithm is a constant
    multiple (1/ln a) of the natural logarithm."

    The constant 1/ln a is the "exchange rate" between the base-a and
    base-e logarithms. For a = e, the exchange rate is 1/ln e = 1, and
    log_e x = ln x no conversion needed.

  NUMERICAL EXAMPLES:

    log₂ 7 = ln 7 / ln 2 ≈ 1.9459 / 0.6931 ≈ 2.807.

    log₃ 10 = ln 10 / ln 3 ≈ 2.3026 / 1.0986 ≈ 2.096.

    log₁₀ 5 = ln 5 / ln 10 ≈ 1.6094 / 2.3026 ≈ 0.699.

  WHY THE FORMULA IS SO USEFUL:

    • Calculators typically have only ln and log₁₀ buttons. To compute
      log₂ 7, use ln 7 / ln 2.

    • Every calculus rule for logₐ x reduces to the ln rule, because
      logₐ x = (1/ln a) · ln x a constant multiple of ln x.

    • Every logarithm law (product, quotient, power) is inherited from
      ln, since the base-a version is just a rescaled ln.

  THE TWO COMMON REDUCTIONS:

    log₂ x = ln x / ln 2 = (1/ln 2) · ln x ≈ 1.4427 ln x.

    log₁₀ x = ln x / ln 10 = (1/ln 10) · ln x ≈ 0.4343 ln x.

    So log₂ x ≈ 1.44 · ln x  and  log₁₀ x ≈ 0.434 · ln x the base-2
    log is 1.44× the natural log, and the base-10 log is 0.434× the
    natural log.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE COMMON LOGARITHMIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three bases dominate applications:

  NATURAL LOGARITHM ln x = logₑ x:

    • Base e ≈ 2.71828.
    • The most important in calculus (d/dx ln x = 1/x).
    • Notation: "ln" is unambiguous.
    • Used in: growth/decay, ODEs, integration (∫ 1/x dx), thermodynamics,
      information theory (nats), probability.

  COMMON LOGARITHM log x = log₁₀ x:

    • Base 10.
    • Notation: "log" often means base 10 in schools and engineering;
      but "log" can mean base e in advanced mathematics always check
      context. "ln" is unambiguous.
    • Used in: pH (acidity), decibels (sound), Richter scale (earthquakes),
      chemistry, engineering, statistics (order-of-magnitude estimates).

  BINARY LOGARITHM log₂ x:

    • Base 2.
    • Notation: "log₂" or "lg" (in some contexts).
    • Used in: computer science (algorithm complexity, information in
      bits, binary trees), signal processing, music theory (octaves).

  THE COMPARISON:

    Function    Base        Calculus role           Applications
    ─────────────────────────────────────────────────────────────────────────
    ln x        e ≈ 2.718   d/dx = 1/x, integral   growth/decay, ODEs
    log₁₀ x     10          d/dx = 1/(x ln 10)      pH, dB, Richter
    log₂ x      2           d/dx = 1/(x ln 2)       CS, complexity, bits
    logₐ x      a           d/dx = 1/(x ln a)       general (rare)

  THE UNIVERSAL REDUCTION:

    All four are rescalings of ln:

      log₁₀ x = (1/ln 10) ln x.
      log₂ x = (1/ln 2) ln x.
      logₐ x = (1/ln a) ln x.

    The calculus for any logarithm follows from the calculus of ln multiplied
    by the appropriate constant 1/ln a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DOMAIN, RANGE, AND GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = logₐ x with a > 0, a ≠ 1:

  DOMAIN:  (0, ∞),  i.e.  x > 0.

    • logₐ 0 is undefined (no y such that aʸ = 0).
    • logₐ(negative) is undefined in the real number system (aʸ > 0 always).
    • logₐ x is defined for all positive x.

  RANGE:  (−∞, ∞).

    • For any real y, x = aʸ is positive and satisfies logₐ x = y.
    • So every real number is an output of logₐ.

  GRAPH FEATURES:

    • Passes through (1, 0) the x-intercept.
    • Passes through (a, 1) because logₐ a = 1.
    • No y-intercept (x = 0 is excluded).
    • Vertical asymptote at x = 0.
    • No horizontal asymptote.
    • If a > 1: strictly increasing, strictly concave down.
    • If 0 < a < 1: strictly decreasing, strictly concave up.

  THE UNIVERSAL POINT:

    Every logₐ x passes through (1, 0) because logₐ 1 = 0 for any
    valid base a. This is the analogue of the exponential's universal
    point (0, 1).

  THE SECOND ANCHOR:

    Every logₐ x passes through (a, 1) because logₐ a = 1. This point
    depends on the base: (2, 1) for log₂, (e, 1) for ln, (10, 1) for log₁₀.

  THE GRAPH COMPARISON:

    For a > 1: as the base grows, the graph of logₐ x rises more slowly
    (since log₂ x > log₃ x > log₁₀ x > ... for x > 1). The base-2 log is
    the "tallest," and the base-10 log is the "shortest" but all pass
    through (1, 0).

    For 0 < a < 1: the graphs are reflections (across the x-axis) of the
    corresponding a > 1 graphs with base 1/a. Since log_{1/b} x = −log_b x,
    the decreasing case is just the negative of the increasing case.

  THE REFLECTION RELATIONSHIP:

    logₐ x = log_{1/a}(?) no, wait, the relationship is:

      log_{1/a} x = ln x / ln(1/a) = ln x / (−ln a) = −ln x / ln a = −logₐ x.

    So log_{1/a} x = −logₐ x. The base-1/a log is the negative of the
    base-a log a reflection across the x-axis.

  THE REFLECTION WITH eᵃ:

    y = logₐ x is the reflection of y = aˣ across y = x.
    y = aˣ (a > 1) is increasing, concave up, horizontal asymptote y = 0.
    y = logₐ x (a > 1) is increasing, concave down, vertical asymptote x = 0.
    The reflection turns horizontal asymptote → vertical asymptote,
    concave up → concave down, y-intercept → x-intercept.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INCREASING VS. DECREASING THE TWO REGIMES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The base a determines whether logₐ x is increasing or decreasing.

  CASE 1 a > 1 (INCREASING):

    Examples: log₂ x, log₃ x, log₁₀ x, ln x.

    • As x increases, logₐ x increases.
    • Concave down (f″(x) = −1/(x² ln a) < 0 for a > 1).
    • Vertical asymptote at x = 0 (logₐ x → −∞ as x → 0⁺).
    • As x → ∞: logₐ x → ∞ (slowly).
    • The rate of growth: d/dx(logₐ x) = 1/(x ln a) > 0 for a > 1.

    Intuition: since a > 1, the exponential aˣ grows, so its inverse
    logₐ x also increases but slowly (logarithms always grow slower
    than any positive power of x).

  CASE 2 0 < a < 1 (DECREASING):

    Examples: log_{1/2} x, log_{1/3} x.

    • As x increases, logₐ x decreases.
    • Concave up (f″(x) = −1/(x² ln a): since ln a < 0, we have −1/(x² ln a)
      > 0, so f″ > 0 concave up).
    • Vertical asymptote at x = 0 (logₐ x → +∞ as x → 0⁺ note the sign
      flip!).
    • As x → ∞: logₐ x → −∞.
    • The rate of decay: d/dx(logₐ x) = 1/(x ln a) < 0 for 0 < a < 1.

    Intuition: since a < 1, the exponential aˣ decays, so its inverse
    logₐ x also decreases.

  THE REFLECTION RELATIONSHIP:

    For any a > 1: log_{1/a} x = −logₐ x. The base-1/a log is the negative
    of the base-a log a reflection across the x-axis.

    Example: log_{1/2} x = −log₂ x.
      At x = 4: log₂ 4 = 2, log_{1/2} 4 = ln 4 / ln(1/2) = ln 4 / (−ln 2)
      = −(2 ln 2)/ln 2 = −2. ✓

  THE DERIVATIVE SIGN CHECK:

    d/dx(logₐ x) = 1/(x ln a).

    For a > 1: ln a > 0, so derivative > 0 → increasing.
    For 0 < a < 1: ln a < 0, so derivative < 0 → decreasing.

    The sign of ln a (equivalently, whether a > 1 or 0 < a < 1) determines
    the monotonicity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE INVERSE RELATIONSHIP WITH EXPONENTIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every logarithm is the inverse of the corresponding exponential:

  aˣ ↔ logₐ x.

  THE COMPOSITION IDENTITIES:

    For all valid bases a:

      logₐ(aˣ) = x         for all real x.
      a^(logₐ x) = x       for all x > 0.

  WORKED EXAMPLES:

    log₂(2⁵) = 5.
    log₂(2^(3x+1)) = 3x + 1.
    3^(log₃ 7) = 7.
    10^(log 100) = 100 = 10².
    2^(log₂ 5) = 5.

  THE GRAPHICAL REFLECTION:

    logₐ x and aˣ are reflections across y = x:

      Point (a, 1) on logₐ  ↔  Point (1, a) on aˣ.
      Point (1, 0) on logₐ  ↔  Point (0, 1) on aˣ.
      Horizontal asymptote y = 0 on aˣ  ↔  Vertical asymptote x = 0 on logₐ.
      Domain-range swap:  aˣ: ℝ → (0, ∞),  logₐ: (0, ∞) → ℝ.

  THE COMPOSITION AS THE "UNDO":

    Applying aˣ then logₐ (or vice versa) returns the original input
    the two functions undo each other. This is why logarithms are used
    to solve exponential equations: applying logₐ to both sides of
    aˣ = b gives x = logₐ b.

  THE "DIFFERENT BASES" COMPARISON:

    aˣ and bˣ (different bases) are different exponential functions.
    logₐ x and log_b x (different bases) are different logarithmic
    functions. But the pair (aˣ, logₐ x) with the SAME base are inverses.
    Do not confuse: log₂ x is the inverse of 2ˣ, not of 10ˣ or eˣ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE DERIVATIVE d/dx(logₐ x) = 1/(x ln a)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of logₐ x follows from the change-of-base formula and the ln derivative.

  DERIVATION:

    logₐ x = (1/ln a) · ln x.

    Differentiate:

      d/dx(logₐ x) = (1/ln a) · d/dx(ln x)
                   = (1/ln a) · (1/x)
                   = 1 / (x ln a).

  THE RESULT:

    d/dx (logₐ x) = 1 / (x ln a).

  COMPARISON WITH ln:

    d/dx (ln x) = 1/x.
    d/dx (logₐ x) = 1/(x ln a).

    The "other base" adds a constant factor 1/ln a. For a = e, ln e = 1
    and the factor disappears, recovering d/dx(ln x) = 1/x.

  WORKED EXAMPLES:

    d/dx(log₂ x) = 1/(x ln 2).

    d/dx(log₃ x) = 1/(x ln 3).

    d/dx(log₁₀ x) = 1/(x ln 10).

    d/dx(log_{1/2} x) = 1/(x ln(1/2)) = 1/(−x ln 2) = −1/(x ln 2).

  THE SIGN:

    For a > 1: ln a > 0, so derivative > 0 the function is increasing.
    For 0 < a < 1: ln a < 0, so derivative < 0 the function is decreasing.
    The sign of the derivative reflects the monotonicity of the logarithm.

  THE SECOND DERIVATIVE:

    d²/dx² (logₐ x) = d/dx [1/(x ln a)]
                    = −1/(x² ln a).

    For a > 1: f″ < 0 → concave down.
    For 0 < a < 1: f″ > 0 → concave up.

    (The sign of f″ is opposite to the sign of ln a reflecting the
    concavity reversal for decreasing logarithms.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE CHAIN RULE d/dx[logₐ u] = u′/(u ln a)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of the logarithm is a function u(x), the Chain Rule applies:

  d/dx [logₐ u(x)] = u′(x) / (u(x) ln a).

  STRUCTURE:

    "Derivative of the inside" divided by "the inside times ln a." The
    1/(u ln a) comes from the log's own derivative, and the u′ comes from
    the Chain Rule.

  DERIVATION:

    Let F(x) = logₐ u(x). By the Chain Rule applied to logₐ (with base a):

      F′(x) = (d/du logₐ u) · u′(x)
            = (1/(u ln a)) · u′
            = u′/(u ln a).

  WORKED EXAMPLES:

    d/dx[log₂(x² + 1)]:
      u = x² + 1, u′ = 2x.
      = 2x / ((x² + 1) ln 2).

    d/dx[log₃(5x + 2)]:
      u = 5x + 2, u′ = 5.
      = 5 / ((5x + 2) ln 3).

    d/dx[log₁₀(sin x)]:
      u = sin x, u′ = cos x.
      = cos x / (sin x · ln 10) = cot x / ln 10.

    d/dx[log₂(x³)]:
      u = x³, u′ = 3x².
      = 3x² / (x³ ln 2) = 3/(x ln 2).

      Alternative via log laws: log₂(x³) = 3 log₂ x, derivative
      = 3/(x ln 2). ✓ (Same answer.)

    d/dx[logₐ(x · eˣ)]:
      Via product rule on the log argument:
      u = x eˣ, u′ = eˣ + x eˣ = eˣ(1 + x).
      = eˣ(1 + x) / (x eˣ ln a) = (1 + x)/(x ln a).

  THE PATTERN RECOGNITION:

    If you can write the integrand (in an integration problem) as
    u′/(u ln a), its antiderivative is logₐ|u| + C the reverse of the
    derivative formula. This is the analogue of ∫ f′/f dx = ln|f| + C
    for other bases (§11).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE INTEGRAL ∫ logₐ x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Using the change-of-base formula, ∫ logₐ x dx reduces to (1/ln a) times ∫ ln x dx.

  THE DERIVATION:

    logₐ x = (1/ln a) ln x.

    ∫ logₐ x dx = (1/ln a) ∫ ln x dx
                = (1/ln a) (x ln x − x) + C
                = (x ln x − x) / ln a + C.

  THE RESULT:

    ∫ logₐ x dx = (x ln x − x) / ln a + C.

  VALIDITY:

    The integral ∫ ln x dx = x ln x − x + C is obtained by integration
    by parts (u = ln x, dv = dx). The "other base" formula multiplies
    that result by the constant 1/ln a.

  WORKED EXAMPLES:

    ∫ log₂ x dx = (x ln x − x) / ln 2 + C.

    ∫ log₃ x dx = (x ln x − x) / ln 3 + C.

    ∫ log₁₀ x dx = (x ln x − x) / ln 10 + C.

  THE DEFINITE INTEGRAL:

    ∫₁ᵃ logₐ x dx = [(x ln x − x)/ln a]₁ᵃ
                   = [(a ln a − a) − (1·ln 1 − 1)] / ln a
                   = [(a ln a − a) − (0 − 1)] / ln a
                   = (a ln a − a + 1) / ln a.

    For a = e: ∫₁^e ln x dx = (e ln e − e + 1)/ln e = (e − e + 1)/1 = 1.
    So the area under ln x from 1 to e is exactly 1. (The companion to
    ∫₁^e (1/x) dx = 1 from §6 of the natural-logarithm topic.)

  THE PATTERN ∫ logₐ(u) · u′ dx:

    Using substitution u = logₐ(argument) or the reverse the general
    f′/f pattern (§11) handles these.

  INTEGRATION WITH OTHER FUNCTIONS:

    ∫ x logₐ x dx:
      Use integration by parts with u = logₐ x, dv = x dx:
      = (x²/2) logₐ x − (1/ln a) · x²/4 + C
      = x² logₐ x / 2 − x² / (4 ln a) + C.

    ∫ logₐ x / x dx:
      u = logₐ x, du = 1/(x ln a) dx:
      = (1/ln a) ∫ ln x · (1/x) dx
      = (1/ln a) · (1/2)(ln x)² + C
      = (1/2)(ln x)² / ln a + C = (ln a) / 2 · (logₐ x)² + C.

      Actually: ∫ (logₐ x)/x dx = (ln a/2)(logₐ x)² + C? Let me check:
      d/dx [(ln a/2)(logₐ x)²] = (ln a/2) · 2 logₐ x · 1/(x ln a)
                                = logₐ x / x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE f′/f PATTERN FOR OTHER BASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The f′/f integration pattern generalises to other bases:

  ∫ f′(x) / (f(x) ln a) dx = logₐ |f(x)| + C.

  Equivalently:

  (1/ln a) ∫ f′/f dx = logₐ |f(x)| + C.

  Equivalently:

  ∫ f′/f dx = ln a · logₐ |f(x)| + C  (though this is usually written
  in terms of ln, since ∫ f′/f dx = ln|f| + C naturally gives the
  ln antiderivative).

  THE PRACTICAL VERSION:

    If the integrand is u′/u (up to a constant factor), the
    antiderivative involves ln|u|. If the constant factor makes the
    integrand equal to (1/ln a)(u′/u), then the antiderivative is
    logₐ |u| but you rarely need to write it in logₐ form; the ln
    form is the natural answer.

  WORKED EXAMPLE:

    ∫ 1/(x ln 2) dx:
      = (1/ln 2) ∫ 1/x dx = (1/ln 2) ln|x| + C = log₂ |x| + C.

    Note: log₂ |x| is the antiderivative of 1/(x ln 2). Verified:
    d/dx(log₂|x|) = 1/(x ln 2). ✓

    ∫ 2x / (x² ln 3) dx:
      = (1/ln 3) ∫ 2x/x² dx = (1/ln 3) ∫ (2/x) dx = (2/ln 3) ln|x| + C.
      = 2 log₃ |x| + C.

  THE LESSON:

    When integrating "other base" log patterns, you'll almost always
    convert to ln internally (via change of base) and only convert back
    to logₐ form in the final answer if convenient. The constant 1/ln a
    pulls through.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SOLVING EQUATIONS WITH OTHER LOGARITHMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Logarithmic equations with base a are solved by converting to exponential form.

  BASIC STRATEGY:

    Convert:  logₐ(b) = c  ⇔  aᶜ = b.

    Solve the resulting exponential equation.

  WORKED EXAMPLES:

    log₂ x = 5:
      x = 2⁵ = 32.

    log₃(x + 1) = 2:
      x + 1 = 3² = 9
      x = 8.

    log₂(x − 1) + log₂(x + 1) = 3:
      Combine: log₂[(x − 1)(x + 1)] = 3.
      Convert: (x − 1)(x + 1) = 2³ = 8.
      x² − 1 = 8.
      x² = 9.
      x = 3 or x = −3.
      Check domain: log₂(x − 1) requires x > 1; log₂(x + 1) requires x > −1.
      The solution x = 3 works (all arguments positive). The solution x = −3
      makes log₂(x − 1) = log₂(−4) undefined. Reject.
      Final answer: x = 3.

    log₃(x) = log₃(2x − 5):
      Since log₃ is one-to-one (for a > 1), x = 2x − 5, so x = 5.
      Check: log₃ 5 = log₃ 5. ✓ Both sides defined (arguments positive).

    log₄(x² + 3x) = 2:
      x² + 3x = 4² = 16.
      x² + 3x − 16 = 0.
      x = [−3 ± √(9 + 64)] / 2 = [−3 ± √73] / 2.
      Both roots check: for the negative root, x² + 3x = 16 > 0, so
      log₄(16) = 2. ✓
      Both solutions valid (arguments positive).

  EQUATIONS WITH LOGARITHMS OF DIFFERENT BASES:

    log₂ x = log₃(x + 1)  mixed bases.

    Convert one to the other using change-of-base:
      ln x / ln 2 = ln(x + 1) / ln 3.
      ln x · ln 3 = ln(x + 1) · ln 2.

    This is usually transcendental (no closed form) solved numerically.
    For this specific example, the solution is x ≈ 2.44 (found by
    numerical methods or Newton's method).

  THE DOMAIN CHECK:

    Whenever solving log equations, every argument of every logarithm
    must end up positive. Reject any candidate solution that makes an
    argument non-positive. This is a common source of "extraneous roots."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE LOGARITHM LAWS FOR OTHER BASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All the standard logarithm laws hold for any valid base:

  PRODUCT LAW:

    logₐ(xy) = logₐ x + logₐ y.

  QUOTIENT LAW:

    logₐ(x/y) = logₐ x − logₐ y.

  POWER LAW:

    logₐ(xⁿ) = n logₐ x.

  EQUALITY OF BASES:

    logₐ x = logₐ y   ⇒   x = y.

  THE RECIPROCAL RELATION:

    logₐ(1/x) = −logₐ x.

  THE BASE-CHANGE TO THE RECIPROCAL BASE:

    log_{1/a} x = −logₐ x.

  THE "SAME BASE" PROPERTY:

    logₐ a = 1.
    logₐ 1 = 0.

  WHY THE LAWS HOLD:

    All these laws follow from the corresponding exponential laws via
    the inverse relationship. For example:

    logₐ(xy) = ln(xy) / ln a = (ln x + ln y) / ln a = ln x / ln a + ln y / ln a
             = logₐ x + logₐ y. ✓

    So the base-a log laws are derived from the natural log laws, which
    in turn come from the exponential laws.

  THE PRACTICAL USE:

    Simplify expressions before differentiating or integrating:

    log₂(x³) = 3 log₂ x so the derivative is 3/(x ln 2), not a messy
    quotient-rule computation.

    log₃(x² + 1) = ln(x² + 1)/ln 3 so the derivative is
    1/(ln 3) · 2x/(x² + 1) the change of base makes the calculation
    straightforward.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. APPLICATIONS OF OTHER LOGARITHMIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Logarithms with base ≠ e appear in every field that measures "orders of magnitude."

  COMPUTER SCIENCE BINARY LOGARITHMS (log₂):

    • Algorithm complexity:  O(log₂ n) for binary search, O(n log₂ n) for
      merge sort and heap sort.
    • Information theory:  log₂ of the number of possibilities gives bits
      of information. A coin flip is log₂ 2 = 1 bit; a fair die roll is
      log₂ 6 ≈ 2.585 bits.
    • Binary search:  20 questions to distinguish among 2²⁰ ≈ 10⁶ items,
      so log₂(10⁶) ≈ 20.
    • Binary tree height:  a balanced binary tree with n nodes has height
      log₂ n.
    • Hashing and bit manipulation.

  SCIENCE BASE-10 LOGARITHMS (log₁₀):

    • pH scale:  pH = −log₁₀[H⁺]. A pH of 7 means [H⁺] = 10⁻⁷ mol/L.
    • Decibels (sound):  dB = 10 log₁₀(I/I₀). Each 10 dB increase is ×10
      in sound intensity.
    • Richter scale (earthquakes):  magnitude = log₁₀(amplitude ratio).
      Each whole number increase is ×10 in amplitude and ~×32 in energy.
    • Absorption spectroscopy:  absorbance = −log₁₀(transmittance).
    • Astronomy:  apparent magnitude = −2.5 log₁₀(flux ratio).

  PHYSICS AND CHEMISTRY:

    • Arrhenius equation:  rate constant k = A e^(−Eₐ/(RT)).
      Taking ln: ln k = ln A − Eₐ/(RT) a linear plot in (1/T, ln k).
    • Nernst equation:  E = E° − (RT/(nF)) ln Q.
    • Henderson-Hasselbalch:  pH = pKₐ + log₁₀([A⁻]/[HA]).
    • Boltzmann entropy:  S = k_B ln Ω.
    • Shannon entropy:  H = −Σ pᵢ log₂ pᵢ (in bits) or −Σ pᵢ ln pᵢ (in nats).

  ENGINEERING:

    • Signal processing:  Bode plots (log frequency and log magnitude).
    • Control theory:  settling times and damping ratios.
    • Circuit analysis:  impedance in dB.

  FINANCE:

    • Compound interest (continuous):  A = P e^(rt), ln(A/P) = rt.
    • Doubling time of an investment:  t = ln 2 / r.
    • Rule of 72:  doubling time ≈ 72 / (percentage rate) an
      approximation derived from ln 2 ≈ 0.693 ≈ 72/104.

  MUSIC THEORY:

    • Octaves:  frequency ratios of powers of 2 (log₂).
    • Semitones:  2^(1/12) frequency ratio.
    • Cents:  1200 log₂(f₁/f₂) a fine-grained measure of pitch
      difference.

  GEOLOGY AND EARTH SCIENCES:

    • Richter scale (earthquakes, as above).
    • Geological time:  logarithmic age scales.

  STATISTICS:

    • Log-likelihood:  maximise Σ ln f(xᵢ | θ) the log converts the
      product of likelihoods into a sum.
    • Log-normal distributions.
    • Odds ratios and log-odds (logit).

  THE UNIFYING THEME:

    Logarithms convert multiplicative relations into additive ones.
    This is why they appear wherever quantities span orders of magnitude
    (all the logarithmic scales above) or where products need to be
    converted into sums (likelihood, entropy, algorithm complexity).
    The specific base (e for calculus and continuous processes, 10 for
    decimal scales, 2 for binary systems) depends on the natural
    decomposition of the application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMPARISON TABLE OF COMMON LOGARITHMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Property                ln x              log₁₀ x            log₂ x
  ──────────────────────────────────────────────────────────────────────────
  Base                    e ≈ 2.71828       10                 2
  Notation (calculus)     "ln"              "log" or "log₁₀"   "log₂"
  Domain                  (0, ∞)            (0, ∞)             (0, ∞)
  Range                   (−∞, ∞)           (−∞, ∞)            (−∞, ∞)
  X-intercept             (1, 0)            (1, 0)             (1, 0)
  Y-intercept             none              none               none
  Vertical asymptote      x = 0             x = 0              x = 0
  Increasing              yes (e > 1)       yes (10 > 1)       yes (2 > 1)
  Concave                 down              down               down
  Derivative              1/x               1/(x ln 10)        1/(x ln 2)
  Integral                x ln x − x        (x ln x − x)/ln 10 (x ln x − x)/ln 2
  Inverse                 eˣ                10ˣ                2ˣ
  Relative scale          1 (reference)     ≈ 0.434 · ln       ≈ 1.443 · ln
  Domain of inverse       ℝ                 ℝ                  ℝ
  Range of inverse        (0, ∞)            (0, ∞)             (0, ∞)
  Primary applications    calculus, growth, pH, dB, Richter    CS, algorithms,
                          ODEs              scales             information

  THE UNIVERSAL COMPARISON:

    For x > 1: log₂ x > ln x > log₁₀ x > log₃ x (since 2 < e < 3 < 10
    and smaller base → larger value at x > 1).

    Equivalently, the "spread" of a logarithm from 0 grows as the base
    gets closer to 1. The base-e log sits in the middle.

  THE CONVERSION TABLE:

    log₂ x = ln x / ln 2 ≈ 1.4427 ln x.
    ln x = ln 2 · log₂ x ≈ 0.6931 log₂ x.
    log₁₀ x = ln x / ln 10 ≈ 0.4343 ln x.
    ln x = ln 10 · log₁₀ x ≈ 2.3026 log₁₀ x.
    log₂ x = log₁₀ x / log₁₀ 2 = log₁₀ x / 0.3010 ≈ 3.3219 log₁₀ x.
    log₁₀ x = log₂ x / log₂ 10 = log₂ x / 3.3219 ≈ 0.3010 log₂ x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the problem type:

  DIFFERENTIATION d/dx[logₐ u]:

    Step 1 Identify u (the argument of the log).
    Step 2 Compute u′.
    Step 3 Apply: (logₐ u)′ = u′/(u ln a).
    Step 4 Simplify (especially if u′/u reduces).

  INTEGRATION ∫ logₐ x dx:

    Step 1 Use change of base: logₐ x = (1/ln a) ln x.
    Step 2 Pull out 1/ln a.
    Step 3 Integrate ln x via integration by parts:
             ∫ ln x dx = x ln x − x + C.
    Step 4 Multiply the antiderivative by 1/ln a.

  INTEGRATION ∫ f′/(f ln a) dx:

    Step 1 Check: is the integrand proportional to u′/u?
    Step 2 Pull out 1/ln a.
    Step 3 ∫ (1/ln a) u′/u dx = (1/ln a) ln|u| + C = logₐ |u| + C.

  SOLVING EQUATIONS logₐ(f(x)) = g(x):

    Step 1 Convert to exponential form: f(x) = a^(g(x)).
    Step 2 Solve for x.
    Step 3 Check domain: every argument of every logarithm must be
             positive. Reject extraneous roots.
    Step 4 Verify by substitution (optional but good practice).

  COMPUTING A NUMERICAL LOG:

    Step 1 Use change of base: logₐ x = ln x / ln a.
    Step 2 Compute with a calculator.
    Step 3 Round appropriately.

  MODEL IDENTIFICATION:

    Step 1 Identify the base a of the logarithm in the model.
    Step 2 Recognise whether logₐ x is increasing (a > 1) or decreasing
             (0 < a < 1).
    Step 3 Use the domain (x > 0) and asymptote (x = 0) for interpretation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing logₐ x with log xₐ (nonsense) or with aˣ.
    logₐ x is the logarithm of x with base a. aˣ is the exponential
    with base a. They are inverses, not the same function.

  Mistake 2: Treating logₐ x as if it were base e.
    The formula d/dx(logₐ x) = 1/(x ln a), not 1/x. The ln a factor is
    essential forgetting it gives the wrong answer for a ≠ e.

  Mistake 3: Applying the change-of-base formula in the wrong direction.
    logₐ x = ln x / ln a, not ln a / ln x. The base of the log (a) goes
    in the denominator; the argument (x) goes in the numerator.

  Mistake 4: Using a = 1 as a base.
    log₁ x is undefined (1ˣ = 1 for all x, so no inverse). Any valid
    logarithm requires a > 0 and a ≠ 1.

  Mistake 5: Evaluating logₐ(negative) or logₐ(0).
    Not real in the standard real-valued logarithm. logₐ x requires x > 0.

  Mistake 6: Forgetting the negative sign for 0 < a < 1.
    log_{1/2} x = −log₂ x, not log₂ x. The base-1/a log is the negative
    of the base-a log a reflection across the x-axis.

  Mistake 7: Misidentifying the concavity.
    For a > 1: logₐ x is concave down.
    For 0 < a < 1: logₐ x is concave up.
    The concavity depends on the base regime.

  Mistake 8: Mis-applying the Power Law to sums.
    logₐ(x + y) ≠ logₐ x + logₐ y. The product law is for products.
    This is the most common algebraic error with logarithms.

  Mistake 9: Applying logₐ(xy) = logₐ x + logₐ y only for x, y > 0.
    Both arguments must be positive. If either is negative, the law does
    not apply as stated (though logₐ|xy| = logₐ|x| + logₐ|y| can be used
    when the absolute values are taken).

  Mistake 10: Forgetting the +C in indefinite integrals involving logₐ.
    ∫ logₐ x dx = (x ln x − x)/ln a + C. The constant is essential.

  Mistake 11: Confusing the base-a log's derivative with the base-a
              exponential's derivative.
    d/dx(logₐ x) = 1/(x ln a).
    d/dx(aˣ) = aˣ ln a.
    Different functions, different rules, different signs.

  Mistake 12: Swapping a and x in the change-of-base formula.
    logₐ x = ln x / ln a the base goes in the denominator. Writing
    ln a / ln x gives the reciprocal, which is not the log (unless
    x happens to equal a).

  Mistake 13: Using the wrong base for the inverse.
    log₂ x is the inverse of 2ˣ, not of 10ˣ or eˣ. The base of the log
    must match the base of the exponential.

  Mistake 14: Forgetting that logₐ x grows slower than any power of x.
    For any p > 0 and any valid base a: lim(x→∞) logₐ x / x^p = 0.
    The logarithm loses to every positive power a common oversight in
    asymptotic comparison.

  Mistake 15: Forgetting that logₐ 1 = 0 and logₐ a = 1 for every valid a.
    These universal anchor points are independent of the base the
    log of 1 is always 0, and the log of the base is always 1.

  Mistake 16: Treating ln and log as interchangeable without checking.
    In calculus, "ln" is unambiguous (base e). "log" can mean base 10
    (in schools and engineering) or base e (in advanced mathematics) or
    even base 2 (in some computer-science contexts). Always check the
    base when reading "log."

  Mistake 17: Forgetting the domain check when solving logarithmic equations.
    Every argument of every logarithm must be positive in the solution.
    Extraneous roots are common in equations with multiple logarithms
    or after combining them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    logₐ x = y  ⇔  aʸ = x      (a > 0, a ≠ 1, x > 0).

  CHANGE OF BASE:
    logₐ x = ln x / ln a.
    logₐ x = log_b x / log_b a   (any valid base b).

  INVERSE IDENTITIES:
    a^(logₐ x) = x   (x > 0).
    logₐ(aˣ) = x     (all real x).

  DOMAIN / RANGE:
    Domain: (0, ∞).   Range: (−∞, ∞).

  ANCHOR POINTS:
    logₐ 1 = 0  →  (1, 0) is always on the graph.
    logₐ a = 1  →  (a, 1) is always on the graph.
    No y-intercept (x = 0 excluded).

  VERTICAL ASYMPTOTE:
    x = 0 (logₐ x → −∞ as x → 0⁺ for a > 1; → +∞ for 0 < a < 1).

  INCREASING VS. DECREASING:
    a > 1:     increasing, concave down.
    0 < a < 1: decreasing, concave up.

  RELATIONSHIP BETWEEN BASES:
    log_{1/a} x = −logₐ x   (reflection across x-axis).
    For x > 1:  smaller base → larger log value.
    For 0 < x < 1: smaller base → smaller (more negative) log value.

  LOGARITHM LAWS (all valid a):
    logₐ(xy) = logₐ x + logₐ y.
    logₐ(x/y) = logₐ x − logₐ y.
    logₐ(xⁿ) = n logₐ x.
    logₐ(1/x) = −logₐ x.
    logₐ a = 1;  logₐ 1 = 0.

  DERIVATIVE:
    d/dx (logₐ x) = 1 / (x ln a).

  CHAIN RULE:
    d/dx [logₐ u] = u′ / (u ln a).

  SECOND DERIVATIVE:
    d²/dx² (logₐ x) = −1 / (x² ln a).

  INTEGRAL:
    ∫ logₐ x dx = (x ln x − x) / ln a + C.

  INTEGRAL OF f′/(f ln a):
    ∫ f′ / (f ln a) dx = logₐ |f| + C.

  DEFINITE INTEGRAL:
    ∫₁ᵃ logₐ x dx = (a ln a − a + 1) / ln a.

  LIMITS:
    For a > 1:  lim(x→0⁺) logₐ x = −∞;   lim(x→∞) logₐ x = ∞.
    For 0 < a < 1:  lim(x→0⁺) logₐ x = +∞;   lim(x→∞) logₐ x = −∞.
    For any valid a, p > 0:  lim(x→∞) (logₐ x)/x^p = 0.

  SOLVING EQUATIONS:
    logₐ(x) = c  ⇒  x = aᶜ.
    Check domain:  all arguments of all logs must end positive.

  COMMON BASES:
    ln x     base e ≈ 2.71828, natural log (calculus).
    log₁₀ x  base 10, common log (pH, dB, Richter).
    log₂ x   base 2, binary log (CS, algorithms, bits).

  NUMERICAL CONVERSIONS:
    log₂ x = ln x / ln 2 ≈ 1.4427 ln x.
    log₁₀ x = ln x / ln 10 ≈ 0.4343 ln x.
    log₂ x = log₁₀ x / log₁₀ 2 ≈ 3.3219 log₁₀ x.
    ln x = ln 10 · log₁₀ x ≈ 2.3026 log₁₀ x.

  WORKED EXAMPLES:
    log₂ 8 = 3, log₂ 16 = 4.
    log₃ 27 = 3, log₃ 81 = 4.
    log₁₀ 100 = 2, log₁₀ 1000 = 3.
    log₂ 7 = ln 7 / ln 2 ≈ 2.807.
    d/dx (log₂ x) = 1/(x ln 2).
    d/dx (log₃(x² + 1)) = 2x/((x² + 1) ln 3).
    d/dx (log₁₀(sin x)) = cot x / ln 10.
    ∫ log₂ x dx = (x ln x − x) / ln 2 + C.
    ∫ log₃ x dx = (x ln x − x) / ln 3 + C.
    Solve log₂ x = 5 ⇒ x = 32.
    Solve log₃(x + 1) = 2 ⇒ x = 8.
    Solve log₂(x − 1) + log₂(x + 1) = 3 ⇒ x = 3 (reject −3).

  APPLICATIONS:
    Computer science:  log₂ n in algorithm complexity, information in bits.
    Chemistry:  pH = −log₁₀[H⁺].
    Acoustics:  dB = 10 log₁₀(I/I₀).
    Seismology:  Richter magnitude = log₁₀(amplitude).
    Music:  octaves = log₂(frequency ratio).
    Statistics:  log-likelihood, logit, log-normal.
    Thermodynamics:  Boltzmann entropy S = k_B ln Ω.
    Information theory:  Shannon entropy H = −Σ pᵢ log₂ pᵢ.

  CONNECTIONS:
    • Natural logarithm (base e) the calculus standard.
    • Exponential aˣ (inverse of logₐ).
    • Change of base reduces any log to ln.
    • Power/Product/Quotient laws inherited from ln.
    • Derivatives and integrals inherited from ln with 1/ln a factor.
    • Logarithmic scales the applications (pH, dB, Richter, complexity).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  "Other" logarithmic functions logₐ x with bases a ≠ e are rescalings
  of the natural logarithm: logₐ x = ln x / ln a. Every logarithm law, every
  derivative, and every integral for logₐ x follows from the corresponding
  rule for ln x, multiplied by the constant 1/ln a.

The five operational truths:

  1. The change-of-base formula is the master identity.
       logₐ x = ln x / ln a. This single equation reduces every problem
       about "other" logarithms to a problem about ln. Differentiate ln,
       multiply by 1/ln a; integrate ln, multiply by 1/ln a; apply ln's
       log laws and recognise that logₐ inherits them all.

  2. The base determines the monotonicity and concavity.
       For a > 1, logₐ x is increasing and concave down.
       For 0 < a < 1, logₐ x is decreasing and concave up.
       The rule: the sign of ln a determines both the derivative's sign
       (monotonicity) and the second derivative's sign (concavity). For
       a > 1, ln a > 0 and the sign is "positive derivative, negative
       second derivative"; for a < 1, the signs flip.

  3. The domain is (0, ∞) and the vertical asymptote is x = 0.
       Every logₐ x regardless of base shares the same domain (x > 0),
       the same range (all reals), the same x-intercept (1, 0), the same
       absence of y-intercept, and the same vertical asymptote. The base
       affects only the growth rate, the concavity, and the monotonicity
       not the qualitative domain-and-range facts.

  4. The logarithm is the inverse of the corresponding exponential.
       logₐ x is the inverse of aˣ (for the SAME base a). The graph of
       logₐ is the reflection of aˣ across y = x. The composition
       identities a^(logₐ x) = x and logₐ(aˣ) = x confirm the inverse
       relationship, which is the foundation of every equation-solving
       technique involving exponentials and logarithms.

  5. Different bases appear in different applications but the calculus
       is uniform.
       ln for continuous growth/decay and calculus; log₁₀ for pH, dB,
       Richter, and decimal orders of magnitude; log₂ for computer science
       algorithms and information in bits. The applications differ; the
       underlying calculus change of base, 1/(x ln a), (x ln x − x)/ln a
       is the same.

The connection to the rest of calculus:

  "Other" logarithmic functions are the second half of the logarithm story:

    • Natural logarithm (ln) the special case with the cleanest calculus:
      d/dx(ln x) = 1/x, ∫ (1/x) dx = ln|x| + C, no constants to track.

    • Other logarithms (logₐ) the general case, reduced to ln by the
      change-of-base formula, with a constant 1/ln a carried through every
      calculus operation.

    • Exponentials (aˣ, eˣ) the inverses of the logarithms; the derivative
      and integral rules mirror the logarithms with the base a playing
      the role of ln a.

  Beyond calculus:

    • Logarithmic scales (pH, dB, Richter) convert multiplicative
      relations in nature into additive ones on paper a pervasive
      application of the logarithm's fundamental property.

    • Information theory quantifies the number of "yes/no" questions
      needed to identify an element in terms of log₂ n the binary
      logarithm is the natural measure of information.

    • Algorithm complexity is measured in log₂ n the binary logarithm
      quantifies how many halvings are needed to reduce n to 1.

  The single most important formula:
    logₐ x = ln x / ln a,   and   d/dx(logₐ x) = 1/(x ln a).

  The single most important idea:
    Every logarithm is a rescaled version of the natural logarithm. The
    base of the logarithm e, 10, 2, or any a is not a fundamentally
    different function but a constant multiple of ln. The change-of-base
    formula logₐ x = ln x / ln a makes this explicit and reduces every
    problem about "other" logarithms to a problem about the natural
    logarithm. The specific base is chosen to suit the application: e for
    continuous growth, 10 for orders of magnitude, 2 for binary systems.
    The calculus, however, is the same for all of them.
  `,
  examples: [
    "log₂ 8 = 3 because 2³ = 8; log₂ 16 = 4 because 2⁴ = 16",
    "log₁₀ 100 = 2 because 10² = 100; log₁₀ 1000 = 3 because 10³ = 1000",
    "log₃ 27 = 3 because 3³ = 27; log₃ 81 = 4 because 3⁴ = 81",
    "logₐ 1 = 0 for every valid base a (since a⁰ = 1)",
    "logₐ a = 1 for every valid base a (since a¹ = a)",
    "Change of base: log₂ 7 = ln 7 / ln 2 ≈ 2.807",
    "Change of base: log₃ 10 = ln 10 / ln 3 ≈ 2.096",
    "Change of base: log₁₀ 5 = ln 5 / ln 10 ≈ 0.699",
    "d/dx(log₂ x) = 1/(x ln 2)",
    "d/dx(log₃ x) = 1/(x ln 3)",
    "d/dx(log₁₀ x) = 1/(x ln 10)",
    "d/dx(log₂(x² + 1)) = 2x/((x² + 1) ln 2)",
    "d/dx(log₃(5x + 2)) = 5/((5x + 2) ln 3)",
    "d/dx(log₁₀(sin x)) = cot x / ln 10",
    "∫ log₂ x dx = (x ln x − x)/ln 2 + C",
    "∫ log₃ x dx = (x ln x − x)/ln 3 + C",
    "∫ log₁₀ x dx = (x ln x − x)/ln 10 + C",
    "∫₁^e ln x dx = 1 (area under ln x from 1 to e)",
    "∫₁ᵃ logₐ x dx = (a ln a − a + 1)/ln a",
    "∫ (1/(x ln 2)) dx = log₂ |x| + C",
    "∫ (2x/(x² ln 3)) dx = 2 log₃ |x| + C",
    "Solve log₂ x = 5: x = 2⁵ = 32",
    "Solve log₃(x + 1) = 2: x + 1 = 9, x = 8",
    "Solve log₂(x − 1) + log₂(x + 1) = 3: x = 3 (reject x = −3 makes log₂(x − 1) undefined)",
    "Solve log₃ x = log₃(2x − 5): x = 2x − 5, x = 5 (check arguments positive)",
    "a > 1: logₐ x is increasing, concave down",
    "0 < a < 1: logₐ x is decreasing, concave up",
    "log_{1/2} x = −log₂ x (reflection across x-axis)",
    "log_{1/a} x = −logₐ x for any a > 0, a ≠ 1",
    "Universal anchors: every logₐ x passes through (1, 0) and (a, 1)",
    "Domain of logₐ x: (0, ∞); range: (−∞, ∞); vertical asymptote x = 0; no y-intercept",
    "For x > 1: log₂ x > ln x > log₃ x > log₁₀ x (smaller base = larger value)",
    "Numerical conversions: log₂ x ≈ 1.4427 ln x; log₁₀ x ≈ 0.4343 ln x",
    "Numerical conversions: log₂ x ≈ 3.3219 log₁₀ x; ln x ≈ 2.3026 log₁₀ x",
    "logₐ(xy) = logₐ x + logₐ y (product law holds for all valid bases)",
    "logₐ(xⁿ) = n logₐ x (power law pulls exponents down)",
    "Applications: pH = −log₁₀[H⁺]; dB = 10 log₁₀(I/I₀); Richter = log₁₀(amplitude)",
    "Applications: algorithm complexity O(log₂ n); binary search height log₂ n; information in bits = log₂ N",
    "Music: octaves = log₂(frequency ratio); cents = 1200 log₂(f₁/f₂)",
    "Statistics: log-likelihood (converts products to sums); logit = log-odds; log-normal distributions",
    "Thermodynamics: Boltzmann entropy S = k_B ln Ω",
    "Information theory: Shannon entropy H = −Σ pᵢ log₂ pᵢ (in bits) or −Σ pᵢ ln pᵢ (in nats)",
    "Common error: logₐ x is NOT the same as aˣ they are inverses, not identical",
    "Common error: d/dx(logₐ x) = 1/(x ln a), not 1/x the ln a factor is essential for a ≠ e",
    "Common error: change-of-base is logₐ x = ln x / ln a, not ln a / ln x",
    "Common error: a = 1 is not a valid base (1ˣ = 1 is not invertible)",
    "Common error: logₐ 0 and logₐ(negative) are undefined in the real system",
    "Common error: logₐ(x + y) ≠ logₐ x + logₐ y (product law is for products, not sums)",
    "Common error: log_{1/2} x = −log₂ x, not log₂ x (the decreasing base flips the sign)",
    "Common error: concavity is down for a > 1 but up for 0 < a < 1",
    "Common error: confusing logₐ x with log_b x for b ≠ a (different bases give different values)",
    "Common error: applying logₐ x for x ≤ 0 (real log requires x > 0)",
    "Common error: forgetting to check the domain after solving log equations extraneous roots",
    "Common error: assuming log₂ x's inverse is eˣ the inverse of log₂ x is 2ˣ, not eˣ",
    "Procedure (derivative): identify u → compute u′ → apply u′/(u ln a) → simplify",
    "Procedure (integral): change of base to ln → integrate ln via parts → multiply by 1/ln a",
    "Procedure (equation): convert logₐ(y) = c to aᶜ = y → solve → check domain",
    "Procedure (numeric): logₐ x = ln x / ln a compute via natural logs",
  ],
};

export default topic;