// filename: natural-logarithmic-function.ts

const topic = {
  id: "natural-logarithmic-function",
  title: "Natural Logarithmic Function A Calculus Perspective",
  summary:
    "The logarithm with base e ≈ 2.71828, written ln x, defined as the inverse of eˣ: ln x = y ⇔ eʸ = x. Its defining calculus properties are d/dx(ln x) = 1/x and ∫ (1/x) dx = ln|x| + C. This treatment develops the inverse-function definition, the domain (0, ∞) and range (−∞, ∞), the logarithm laws (product, quotient, power), the derivative via the inverse-function theorem and via the limit definition, the Chain Rule for ln(u), the absolute-value form ln|x|, the integral ∫ (1/x) dx and the ∫ f′/f dx pattern, integration by parts for ∫ ln x dx, the logarithmic-differentiation technique, the limits at 0⁺ and ∞, the Taylor series of ln(1 + x), and the applications to growth/decay, solving exponential equations, and exponential models.",
  details: `
The natural logarithmic function is the logarithm to the base e, the inverse of the natural exponential function eˣ. It is the single most important logarithm in calculus because it appears as the antiderivative of 1/x, as the inverse of eˣ, and as the solution to every separable differential equation of the form y′/y = f(x). Every other logarithm (log₁₀, log₂, etc.) is a constant multiple of ln: log_a x = ln x / ln a.

The one-sentence idea:

  ln x is the inverse of eˣ: ln x = y ⇔ eʸ = x, and this inverse
  relationship generates all the logarithm's calculus properties.

The one-formula summary:

  DEFINITION:       ln x = y   ⇔   eʸ = x       (x > 0).
  INVERSE:          ln(eˣ) = x,      e^(ln x) = x.
  DOMAIN / RANGE:   (0, ∞) → (−∞, ∞).
  DERIVATIVE:       d/dx (ln x) = 1/x.
  CHAIN RULE:       d/dx [ln u] = u′/u.
  INTEGRAL:         ∫ (1/x) dx = ln|x| + C.
  f′/f PATTERN:     ∫ [f′(x)/f(x)] dx = ln|f(x)| + C.
  LOG LAWS:         ln(ab) = ln a + ln b;
                    ln(a/b) = ln a − ln b;
                    ln(aⁿ) = n ln a.
  KEY VALUES:       ln 1 = 0;  ln e = 1;  ln eⁿ = n.
  LIMITS:           ln x → −∞ as x → 0⁺;   ln x → ∞ as x → ∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION WHAT ln x MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The natural logarithm is the logarithm with base e:

  ln x = log_e x.

  DEFINITION AS AN INVERSE:

    ln x = y  ⇔  eʸ = x     (for x > 0).

  IN WORDS:

    "ln x is the exponent to which e must be raised to produce x."

  THE OPERATIONAL MEANING:

    If someone asks "what is ln 5?", the answer is "the exponent y such
    that eʸ = 5." That y is approximately 1.609 because e^(1.609) ≈ 5.

  NUMERICAL ILLUSTRATION:

    ln 1 = 0     because e⁰ = 1.
    ln e = 1     because e¹ = e.
    ln(e²) = 2   because e² = e².
    ln(e³) = 3   because e³ = e³.
    ln 2 ≈ 0.693 because e^(0.693) ≈ 2.
    ln 5 ≈ 1.609 because e^(1.609) ≈ 5.
    ln 10 ≈ 2.303 because e^(2.303) ≈ 10.

  NOTATION:

    ln x   "natural log" (base e), the convention in calculus.
    log x  depending on context: base 10 (common log), or sometimes
              base e (in advanced mathematics). In calculus, "ln" is
              unambiguous; prefer it.
    log_a x logarithm with base a (for any a > 0, a ≠ 1).

  THE BASE-e SPECIAL PROPERTY:

    e is the unique positive base for which the exponential function's
    derivative is itself (d/dx eˣ = eˣ). This makes eˣ the "natural"
    exponential and its inverse ln x the "natural" logarithm. For
    any other base a, the corresponding logarithm log_a x has derivative
    1/(x ln a), which carries an extra constant factor the base-e version
    is the clean one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE INVERSE RELATIONSHIP THE ENGINE OF EVERYTHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ln x and eˣ are inverse functions. This single fact generates every calculus property of ln x.

  THE TWO INVERSE IDENTITIES:

    ln(eˣ) = x       for all real x.
    e^(ln x) = x     for all x > 0.

  THE COMPOSITION PROPERTIES:

    ln and exp "undo" each other:
      ln ∘ exp = id on ℝ,
      exp ∘ ln = id on (0, ∞).

  WORKED EXAMPLES:

    ln(e⁵) = 5.
    ln(e^(2x + 3)) = 2x + 3.
    e^(ln 7) = 7.
    e^(2 ln 3) = e^(ln 3²) = e^(ln 9) = 9.
    ln(e^(1/2) · e^(1/3)) = ln(e^(5/6)) = 5/6.

  THE GEOMETRIC CONSEQUENCE:

    The graph of y = ln x is the reflection of y = eˣ across the line
    y = x. This is why ln x's domain (0, ∞) is eˣ's range, and ln x's
    range ℝ is eˣ's domain. Every feature of eˣ (horizontal asymptote,
    y-intercept, concavity) reflects to a feature of ln x (vertical
    asymptote, x-intercept, concavity). (See §4.)

  HOW THE INVERSE RELATIONSHIP DRIVES CALCULUS:

    • Derivative of ln x: obtained from the inverse-function derivative
      formula (f⁻¹)′(x) = 1/f′(f⁻¹(x)), applied with f = exp. (§5)

    • Integral of 1/x: the fact that d/dx(ln x) = 1/x makes ln x the
      antiderivative of 1/x. (§8)

    • Logarithm laws: every log law (product, quotient, power) is a direct
      consequence of the corresponding exponential law. (§3)

    • Solving exponential equations: the inverse relationship is what
      allows "take ln of both sides" to solve for x. (§11)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LOGARITHM LAWS AND THEIR DERIVATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three standard logarithm laws follow directly from the exponential laws.

  PRODUCT LAW:

    ln(ab) = ln a + ln b    (a, b > 0).

    PROOF: Let y₁ = ln a and y₂ = ln b. Then e^(y₁) = a and e^(y₂) = b.
    So ab = e^(y₁) · e^(y₂) = e^(y₁ + y₂). By definition, ln(ab) = y₁ + y₂
    = ln a + ln b. ✓

    Example: ln 6 = ln(2·3) = ln 2 + ln 3.

  QUOTIENT LAW:

    ln(a/b) = ln a − ln b    (a, b > 0).

    PROOF: a/b = e^(y₁) / e^(y₂) = e^(y₁ − y₂). Hence ln(a/b) = y₁ − y₂
    = ln a − ln b. ✓

    Example: ln(10/2) = ln 5 = ln 10 − ln 2.

  POWER LAW:

    ln(aⁿ) = n ln a    (a > 0, n any real number).

    PROOF: aⁿ = (e^(ln a))ⁿ = e^(n ln a). Hence ln(aⁿ) = n ln a. ✓

    Example: ln(2³) = 3 ln 2; ln(√x) = (1/2) ln x; ln(1/x) = −ln x;
    ln(x^(1/3)) = (1/3) ln x.

  ADDITIONAL LAWS:

    ln 1 = 0.
    ln e = 1.
    ln(1/a) = −ln a.
    log_a x = ln x / ln a   (change of base).

  WHAT'S *NOT* A LAW:

    ln(a + b) ≠ ln a + ln b.
    ln(a − b) ≠ ln a − ln b.
    ln(a) / ln(b) ≠ ln(a − b) actually ln(a)/ln(b) = log_b a, not a
      "difference."

    The product, quotient, and power laws do NOT extend to sums or
    differences. This is the single most common algebraic error with
    logarithms.

  USES OF THE LAWS:

    • Simplification: ln(x² y³) = 2 ln x + 3 ln y.
    • Differentiation (logarithmic differentiation, §10): converting
      products into sums makes differentiation easier.
    • Integration: recognising a power-law pattern.
    • Solving equations: isolating a variable under an exponential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DOMAIN, RANGE, AND GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For f(x) = ln x:

  DOMAIN:  (0, ∞),   i.e.  x > 0.

    • ln 0 is undefined (no y makes eʸ = 0).
    • ln(negative) is undefined in the real number system (no y makes
      eʸ = negative).
    • ln x is defined for all positive x.

  RANGE:  (−∞, ∞).

    • For any real y, x = eʸ is positive and satisfies ln x = y.
    • So every real number is an output of ln.
    • No horizontal asymptote.

  GRAPH FEATURES:

    • Passes through (1, 0) the x-intercept.
    • No y-intercept (x = 0 is excluded).
    • Vertical asymptote at x = 0 (ln x → −∞ as x → 0⁺).
    • No horizontal asymptote (ln x → ∞ as x → ∞).
    • Strictly increasing (f′(x) = 1/x > 0 for x > 0).
    • Strictly concave down (f″(x) = −1/x² < 0 for x > 0).
    • No inflection points.
    • Reflection of y = eˣ across y = x.

  KEY PLOTTED POINTS:

    (1/e², −2) ≈ (0.135, −2).
    (1/e, −1)  ≈ (0.368, −1).
    (1, 0)     x-intercept.
    (e, 1)     ≈ (2.718, 1).
    (e², 2)    ≈ (7.389, 2).
    (e³, 3)    ≈ (20.086, 3).

  THE SLOPE AT (1, 0):

    f′(1) = 1/1 = 1. The tangent line at (1, 0) is y = x − 1.
    Inequality: ln x ≤ x − 1 for all x > 0, equality iff x = 1.

  BEHAVIOUR AT THE ENDS:

    As x → 0⁺:  ln x → −∞ (steep dive along the y-axis).
    As x → ∞:   ln x → ∞ (very slow rise).

    Full treatment in the graph-of-the-natural-logarithmic-function topic;
    here we summarise the calculus-relevant features.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DERIVATIVE OF ln x THREE DERIVATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative is one of the most important formulas in calculus:

  d/dx (ln x) = 1/x.

This formula can be derived in three independent ways each using a different aspect of the exponential/logarithm relationship.

  DERIVATION 1 INVERSE FUNCTION THEOREM:

    Let f(x) = eˣ, so f⁻¹(x) = ln x. The inverse-function derivative
    formula says:

      (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

    Here f′(x) = eˣ, so f′(f⁻¹(x)) = e^(ln x) = x. Therefore:

      (ln x)′ = 1 / x.

    This is the cleanest derivation: it exploits the fact that eˣ is its
    own derivative (d/dx eˣ = eˣ), and reads off ln x's derivative directly.

  DERIVATION 2 LIMIT DEFINITION:

    d/dx (ln x) = lim(h→0) [ln(x + h) − ln x] / h.

    Simplify the numerator using the quotient law:

      ln(x + h) − ln x = ln((x + h)/x) = ln(1 + h/x).

    So:

      d/dx (ln x) = lim(h→0) ln(1 + h/x) / h.

    Let u = h/x (so h = x u, and u → 0 as h → 0):

      = lim(u→0) ln(1 + u) / (x u)
      = (1/x) · lim(u→0) ln(1 + u) / u.

    The remaining limit is exactly 1:

      lim(u→0) ln(1 + u)/u = lim(u→0) (1/u) ln(1 + u)
                            = lim(u→0) ln((1 + u)^(1/u))
                            = ln(lim(u→0) (1 + u)^(1/u))
                            = ln e
                            = 1.

    (Using the limit definition e = lim(u→0) (1 + u)^(1/u).)

    Therefore:

      d/dx (ln x) = (1/x) · 1 = 1/x.

    This derivation connects ln's derivative directly to the definition
    of e the constant e is precisely the number for which the limit
    ln(1 + u)/u equals 1.

  DERIVATION 3 IMPLICIT DIFFERENTIATION:

    Start with the defining equation:

      y = ln x  ⇔  eʸ = x.

    Differentiate both sides with respect to x:

      d/dx (eʸ) = d/dx (x)
      eʸ · dy/dx = 1       (Chain Rule on the left)
      dy/dx = 1 / eʸ.

    Since eʸ = x:

      dy/dx = 1/x.

    Therefore d/dx (ln x) = 1/x. ✓

    This derivation is essentially the inverse-function derivation
    (§5.1) in disguise, but framed via implicit differentiation.

  THE THREE DERIVATIONS AGREE:

    All three approaches produce d/dx (ln x) = 1/x. The result is
    confirmed independently the mark of a well-founded formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE CHAIN RULE d/dx [ln u] = u′/u
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of the logarithm is a function u(x), the Chain Rule applies:

  d/dx [ln u(x)] = u′(x) / u(x).

  STRUCTURE:

    "Derivative of the inside" divided by "the inside itself." The
    logarithm's own derivative contributes the 1/u factor, and the
    Chain Rule contributes the u′ factor their product is u′/u.

  DERIVATION:

    Let F(x) = ln u(x). By the Chain Rule:

      F′(x) = (d/du ln u) · u′(x) = (1/u) · u′ = u′/u.

  WORKED EXAMPLES:

    d/dx [ln(x² + 1)] = 2x / (x² + 1).

    d/dx [ln(3x + 5)] = 3 / (3x + 5).

    d/dx [ln(sin x)] = cos x / sin x = cot x.

    d/dx [ln(e^x)] = e^x / e^x = 1.  ✓ (matches ln eˣ = x, derivative = 1)

    d/dx [ln(√x)] = (1/(2√x)) / √x = 1/(2x).  ✓ (matches (1/2) ln x)

    d/dx [ln(x⁵)] = 5x⁴ / x⁵ = 5/x.  ✓ (matches 5 ln x)

    d/dx [x · ln x] = (Product Rule) 1 · ln x + x · (1/x) = ln x + 1.

    d/dx [ln x / x] = (Quotient Rule) [(1/x) · x − ln x · 1] / x²
                   = (1 − ln x) / x².

    d/dx [ln|cos x|] = (1/cos x) · (−sin x) = −tan x.

  COMBINED WITH OTHER RULES:

    The Chain Rule with ln(u) frequently appears together with the Product,
    Quotient, or nested Chain Rules. In each case, compute u′/u and simplify.

  THE PATTERN RECOGNITION:

    If you can write an expression as (derivative of inside) / (inside),
    its antiderivative is ln|inside| + C. This is the integral pattern of
    §9, and the derivative pattern of §6 is its reverse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE ABSOLUTE-VALUE FORM ln|x|
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The "general" derivative formula uses the absolute value:

  d/dx (ln|x|) = 1/x     for all x ≠ 0.

  WHY THE ABSOLUTE VALUE:

    For x > 0:  |x| = x, so ln|x| = ln x, and d/dx (ln|x|) = d/dx (ln x) = 1/x.
    For x < 0:  |x| = −x, so ln|x| = ln(−x). Then (by the Chain Rule):
                    d/dx [ln(−x)] = (1/(−x)) · (−1) = 1/x.

    So in both cases, d/dx(ln|x|) = 1/x. The absolute value extends the
    domain of ln to include negative numbers (for the "log of magnitude"),
    and the derivative formula is the same 1/x in both branches.

  COMPARISON:

    ln x     defined only for x > 0.       d/dx (ln x) = 1/x, x > 0.
    ln|x|    defined for x ≠ 0.            d/dx (ln|x|) = 1/x, x ≠ 0.

    The "absolute value" version is what appears naturally in integration
    (∫ 1/x dx = ln|x| + C), because the integrand 1/x is defined for
    both positive and negative x.

  EXAMPLE:

    ∫ (1/x) dx = ln|x| + C  (for both x > 0 and x < 0).

    ∫ (−2)/x dx = −2 ln|x| + C.

    The absolute value is needed for full generality; if the domain is
    known to be positive (e.g., x = eᵗ for real t), then ln x works and
    ln|x| is unnecessary.

  THE PEDAGOGICAL POINT:

    Students are often careless about the absolute value, writing
    ∫ (1/x) dx = ln x + C which is correct only on the positive
    domain. The full statement is ln|x| + C. When a definite integral
    runs over a negative interval, the absolute value is essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE INTEGRAL ∫ (1/x) dx = ln|x| + C
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Since d/dx(ln|x|) = 1/x, the antiderivative of 1/x is ln|x|:

  ∫ (1/x) dx = ln|x| + C.

  THIS IS THE "EXCEPTIONAL" POWER-RULE CASE:

    The Power Rule ∫ xⁿ dx = x^(n+1)/(n+1) + C fails for n = −1 (because
    n + 1 = 0). The integral ∫ (1/x) dx = ln|x| + C is the *special case*
    for n = −1 the logarithm appears as the antiderivative of the
    reciprocal, not of any other power.

  SOME INTEGRALS THAT PRODUCE ln|x|:

    ∫ (1/x) dx = ln|x| + C.
    ∫ (k/x) dx = k ln|x| + C.
    ∫ (1/(x − a)) dx = ln|x − a| + C.
    ∫ (1/(x + b)) dx = ln|x + b| + C.
    ∫ (2x/(x² + 1)) dx = ln(x² + 1) + C  (see the f′/f pattern, §9).

  WORKED EXAMPLE DEFINITE INTEGRAL:

    ∫₁^e (1/x) dx = [ln|x|]₁^e = ln e − ln 1 = 1 − 0 = 1.

    This is one reason e is the "natural" base: the area under 1/x from
    1 to e is exactly 1.

  ANOTHER WORKED EXAMPLE NEGATIVE INTERVAL:

    ∫_{−e}^{−1} (1/x) dx = [ln|x|]_{−e}^{−1} = ln|−1| − ln|−e|
                          = ln 1 − ln e
                          = 0 − 1
                          = −1.

    The integrand 1/x is negative on this interval (for x < 0), so the
    integral is negative. The absolute value in the antiderivative gives
    the correct sign.

  THE LINK TO THE LOGARITHM DEFINITION:

    In some rigorous treatments, ln x is *defined* as ∫₁ˣ (1/t) dt.
    This makes the domain (0, ∞), the range ℝ, the value ln 1 = 0, and
    the derivative d/dx ln x = 1/x all immediate consequences without
    needing to introduce e first. The constant e is then defined as the
    x for which ∫₁^e (1/t) dt = 1.

  THE CONNECTION TO SEPARABLE DIFFERENTIAL EQUATIONS:

    The integral ∫ (1/P) dP = ln|P| + C is the essential step in solving
    dP/dt = kP the law of growth and decay. The logarithm's role there
    is precisely as the antiderivative of the reciprocal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE f′/f PATTERN ∫ [f′(x)/f(x)] dx = ln|f(x)| + C
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important integration pattern involving the logarithm:

  ∫ [f′(x) / f(x)] dx = ln|f(x)| + C.

  WHY:

    By the Chain Rule (in reverse):  d/dx [ln|f(x)|] = f′(x)/f(x).
    So ln|f(x)| is an antiderivative of f′(x)/f(x).

  PATTERN RECOGNITION:

    Look at the integrand. Is the numerator (up to a constant) the
    derivative of the denominator? If yes, the integral is ln|denominator| + C.

  WORKED EXAMPLES:

    ∫ (2x / (x² + 1)) dx.

      Let f = x² + 1, f′ = 2x. The integrand is exactly f′/f.
      ∫ = ln|x² + 1| + C = ln(x² + 1) + C  (since x² + 1 > 0 always).

    ∫ (cos x / sin x) dx = ∫ cot x dx.

      Let f = sin x, f′ = cos x. The integrand is f′/f.
      ∫ = ln|sin x| + C.

    ∫ (1 / (x ln x)) dx.

      Let f = ln x, f′ = 1/x. The integrand is f′/f (up to the "ln x"
      in the denominator).
      ∫ = ln|ln x| + C.

    ∫ (e^x / (e^x + 1)) dx.

      Let f = e^x + 1, f′ = e^x.
      ∫ = ln(e^x + 1) + C  (since e^x + 1 > 0).

    ∫ (sec² x / tan x) dx.

      Let f = tan x, f′ = sec² x.
      ∫ = ln|tan x| + C.

  WHEN THE NUMERATOR IS A CONSTANT MULTIPLE:

    If the numerator is k · f′(x) (not exactly f′), then:

    ∫ [k f′(x) / f(x)] dx = k ln|f(x)| + C.

    Example: ∫ (4x / (x² + 1)) dx = 2 ln(x² + 1) + C.
    (Here 4x = 2 · 2x, so pull out the factor 2.)

  WHEN THE NUMERATOR IS *ALMOST* f′ ADJUST BY SUBSTITUTION:

    If the numerator differs from f′ by a constant factor, use u-substitution:
    u = f(x), du = f′(x) dx.

    Example: ∫ (x / (x² + 1)) dx.

      Let u = x² + 1, du = 2x dx. Then x dx = du/2.

      ∫ (x / (x² + 1)) dx = (1/2) ∫ (du/u) = (1/2) ln|u| + C
                          = (1/2) ln(x² + 1) + C.

  THE PATTERN AS THE "INVERSE" OF THE CHAIN RULE:

    The f′/f pattern is the inverse of the Chain-Rule derivative
    d/dx[ln f(x)] = f′(x)/f(x). Recognising it in an integrand saves
    significant computation no need for partial fractions or trigonometric
    substitution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. LOGARITHMIC DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Logarithmic differentiation is a technique for differentiating complicated products, quotients, and variable-base exponentials by first taking the log of both sides.

  THE PROCEDURE:

    Step 1 Let y = f(x).
    Step 2 Take ln of both sides: ln y = ln f(x).
    Step 3 Simplify using log laws (products become sums, powers
             come down as coefficients, quotients become differences).
    Step 4 Differentiate implicitly with respect to x:
               (1/y) · y′ = d/dx [ln f(x)].
    Step 5 Solve for y′:  y′ = y · d/dx [ln f(x)].
    Step 6 Substitute y = f(x) back.

  WHEN TO USE IT:

    • PRODUCTS OF MULTIPLE FACTORS:  y = x² · eˣ · sin x · (x − 1)³.
      Taking ln converts the product into a sum: ln y = 2 ln x + x + ln(sin x)
      + 3 ln(x − 1), and differentiation is trivial per term.

    • QUOTIENTS WITH COMPLICATED FACTORS.

    • VARIABLE-BASE EXPONENTIALS:  y = xˣ, y = (sin x)ˣ, y = x^(x²).
      Standard differentiation rules do not apply (both base and exponent
      are variables). Logarithmic differentiation makes them tractable.

    • ANY PRODUCT/QUOTIENT WHERE THE PRODUCT RULE WOULD BE CUMBERSOME.

  WORKED EXAMPLE PRODUCT OF FACTORS:

    Problem: differentiate y = x² · eˣ · sin x · (x − 1)³.

    Step 1: ln y = ln[x² · eˣ · sin x · (x − 1)³].
    Step 2: ln y = 2 ln x + x + ln(sin x) + 3 ln(x − 1).
    Step 3: Differentiate:
             (1/y) · y′ = 2/x + 1 + (cos x / sin x) + 3/(x − 1).
    Step 4: y′ = y · [2/x + 1 + cot x + 3/(x − 1)].
    Step 5: Substitute y = x² eˣ sin x (x − 1)³:
             y′ = x² eˣ sin x (x − 1)³ · [2/x + 1 + cot x + 3/(x − 1)].

    Compare with using the Product Rule four times the logarithmic
    approach is much shorter.

  WORKED EXAMPLE VARIABLE BASE AND EXPONENT:

    Problem: differentiate y = xˣ.

    Step 1: ln y = ln(xˣ) = x ln x.
    Step 2: Differentiate: (1/y) y′ = (1) ln x + x (1/x) = ln x + 1.
    Step 3: y′ = y (ln x + 1) = xˣ (ln x + 1).

    Compare: the Power Rule d/dx(xⁿ) = n xⁿ⁻¹ does not apply here
    (exponent is variable), and the Exponential Rule d/dx(aˣ) = aˣ ln a
    does not apply either (base is variable). Logarithmic differentiation
    is the *only* standard technique.

  WORKED EXAMPLE ANOTHER VARIABLE BASE:

    Problem: differentiate y = (1 + x²)^(sin x).

    Step 1: ln y = sin x · ln(1 + x²).
    Step 2: Differentiate: (1/y) y′ = cos x · ln(1 + x²) + sin x · (2x)/(1 + x²).
    Step 3: y′ = (1 + x²)^(sin x) · [cos x · ln(1 + x²) + (2x sin x)/(1 + x²)].

  THE GENERAL PATTERN:

    For y = f(x)^(g(x)):

      ln y = g(x) ln f(x).
      y′ = y · [g′(x) ln f(x) + g(x) f′(x)/f(x)].

    This is the "generalized power rule" for variable-base, variable-exponent
    functions a formula that cannot be written using only the Power Rule
    or the Exponential Rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. SOLVING EQUATIONS WITH ln
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The natural logarithm is the tool for solving equations in which the variable appears in an exponent.

  THE BASIC TECHNIQUE:

    To solve an equation of the form a^(f(x)) = b (with a > 0, a ≠ 1):

      Take ln of both sides:  f(x) · ln a = ln b.
      Solve:  f(x) = ln b / ln a.
      Isolate x.

  WORKED EXAMPLES:

    e^(2x) = 10:
      ln(e^(2x)) = ln 10
      2x = ln 10
      x = (ln 10)/2 ≈ 1.151.

    2ˣ = 7:
      ln(2ˣ) = ln 7
      x ln 2 = ln 7
      x = ln 7 / ln 2 ≈ 2.807.

    3^(x+1) = 27:
      ln(3^(x+1)) = ln 27
      (x + 1) ln 3 = ln 27 = 3 ln 3    (since 27 = 3³)
      x + 1 = 3
      x = 2.

    5 e^(−0.3t) = 1:
      e^(−0.3t) = 1/5 = 0.2
      −0.3t = ln 0.2 = −ln 5
      t = (ln 5)/0.3 ≈ 5.365.

  QUADRATIC-IN-DISGUISE:

    e^(2x) − 3 eˣ + 2 = 0:
      Let u = eˣ, so e^(2x) = u².
      u² − 3u + 2 = 0
      (u − 1)(u − 2) = 0
      u = 1 or u = 2.
      So eˣ = 1 ⇒ x = 0;  eˣ = 2 ⇒ x = ln 2.
      Solutions: x = 0 or x = ln 2.

    This is the standard "substitute u = eˣ" pattern. Any equation of the
    form a e^(2x) + b eˣ + c = 0 reduces to a quadratic in u = eˣ.

  EQUATIONS WITH LOGARITHMS:

    ln x = 3:
      x = e³ ≈ 20.086.

    ln(x + 1) = 2:
      x + 1 = e², so x = e² − 1 ≈ 6.389.

    ln x + ln(x − 1) = 1:
      Combine: ln(x(x − 1)) = 1, so x(x − 1) = e, i.e., x² − x − e = 0.
      Solutions: x = [1 ± √(1 + 4e)]/2.
      The negative root is rejected (must be > 1 for both logs to be
      defined), so x = [1 + √(1 + 4e)]/2 ≈ 2.222.

    Note the domain check: the original equation requires x > 0 and
    x − 1 > 0 (so x > 1). Only solutions satisfying these survive.

  THE DOMAIN CHECK IS ESSENTIAL:

    When applying ln to both sides of an equation, both sides must be
    positive (since ln is only defined for positive arguments). Solutions
    that would make a logarithm's argument non-positive must be rejected
    as extraneous.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LIMITS INVOLVING ln
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several limits involving ln x are essential for calculus.

  THE TWO BASIC LIMITS:

    lim(x→0⁺) ln x = −∞.
    lim(x→∞) ln x = ∞.

    (Vertical asymptote at 0; slow unbounded growth at ∞.)

  THE "LOGARITHM LOSES TO ANY POWER" LIMITS:

    For every p > 0:

      lim(x→∞) (ln x) / x^p = 0.

    The logarithm grows slower than *every* positive power of x. In the
    growth-rate hierarchy:  ln x ≪ x^p for any p > 0.

    Special cases:
      lim(x→∞) (ln x)/x = 0.
      lim(x→∞) (ln x)/x² = 0.
      lim(x→∞) (ln x)/√x = 0.

  THE "LOGARITHM BEATS ANY SLOW DECAY" LIMIT:

    For every p > 0:

      lim(x→0⁺) x^p · ln x = 0.

    The logarithm's blow-up at 0 is *slower* than 1/x^p for any p > 0.
    The x^p factor crushes the logarithm to zero.

    Special cases:
      lim(x→0⁺) x ln x = 0.
      lim(x→0⁺) x² ln x = 0.
      lim(x→0⁺) √x ln x = 0.

  DERIVATION OF THE "LOSES TO ANY POWER" LIMIT:

    Apply L'Hôpital's rule to lim(x→∞) (ln x)/x^p (form ∞/∞):

      lim(x→∞) (ln x)/x^p = lim(x→∞) (1/x) / (p x^(p−1))
                          = lim(x→∞) 1 / (p x^p)
                          = 0.

    The 1/x numerator decays faster than x^(p−1) grows, so the ratio → 0.

  OTHER STANDARD LIMITS:

    lim(x→0) (1 + x)^(1/x) = e.
    lim(x→∞) (1 + 1/x)^x = e.
    lim(x→0) ln(1 + x) / x = 1.
    lim(x→0⁺) x ln x = 0.
    lim(x→∞) (ln x) / x = 0.

  WHY THESE LIMITS MATTER:

    • The growth-rate hierarchy (ln ≪ polynomial ≪ exponential) is
      essential for asymptotic analysis and convergence tests.
    • The ln(1 + x)/x → 1 limit is the basis for the derivative of ln
      at x = 1 and for small-angle approximations in physics.
    • The x ln x → 0 limit appears in the proof that ∫ ln x dx is finite
      on [0, 1] (improper integral) and in entropy calculations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. INTEGRALS INVOLVING ln BEYOND ∫ 1/x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The logarithm appears in integrals not just as the antiderivative of 1/x, but also as an *integrand* and these integrals require integration by parts.

  ∫ ln x dx:

    Use integration by parts with u = ln x, dv = dx:

      ∫ ln x dx = x ln x − ∫ (x · (1/x)) dx
                = x ln x − ∫ 1 dx
                = x ln x − x + C.

    Verify:  d/dx (x ln x − x) = (ln x + x · (1/x)) − 1 = ln x + 1 − 1
              = ln x. ✓

  ∫ x^n ln x dx:

    Integration by parts with u = ln x, dv = x^n dx:

      ∫ x^n ln x dx = (x^(n+1)/(n+1)) ln x − ∫ (x^(n+1)/(n+1)) · (1/x) dx
                    = (x^(n+1)/(n+1)) ln x − (1/(n+1)) ∫ x^n dx
                    = (x^(n+1)/(n+1)) ln x − x^(n+1)/(n+1)² + C.

    (Valid for n ≠ −1.)

  ∫ (ln x)/x dx:

    This is the f′/f pattern with f = ln x, f′ = 1/x:

      ∫ (ln x)/x dx = (1/2)(ln x)² + C.

    Verify:  d/dx [(1/2)(ln x)²] = ln x · (1/x) = (ln x)/x. ✓

  ∫ (ln x)² / x dx:

    Let u = ln x, du = dx/x:

      ∫ u² du = (1/3) u³ + C = (1/3)(ln x)³ + C.

  ∫ ln x / √x dx (n = −1/2 case of ∫ x^n ln x dx):

    = 2√x ln x − 4√x + C  (from the general formula with n = −1/2).

  ∫ (1/(x ln x)) dx:

    Let u = ln x, du = dx/x:

      ∫ (1/u) du = ln|u| + C = ln|ln x| + C.

  THE GENERAL PATTERN:

    Integrals of the form ∫ (ln x)^n · (1/x) dx are always tractable by
    substitution u = ln x. Integrals of the form ∫ x^n ln x dx are handled
    by integration by parts. These are the two standard families.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE TAYLOR SERIES OF ln(1 + x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The natural logarithm has a Maclaurin-style series centred at x = 0 (technically, the series of ln(1 + x)):

  ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + x⁵/5 − ...

  Convergence:  |x| < 1  (strictly); the series also converges (conditionally)
  at x = 1 (giving ln 2 = 1 − 1/2 + 1/3 − 1/4 + ...) and diverges for x > 1
  or x ≤ −1.

  DERIVATION FROM THE INTEGRAL DEFINITION:

    ln(1 + x) = ∫₁^(1+x) (1/t) dt.

    Substitute t = 1 + u (so dt = du, t from 1 to 1 + x becomes u from
    0 to x):

      ln(1 + x) = ∫₀ˣ (1/(1 + u)) du.

    Use the geometric series 1/(1 + u) = 1 − u + u² − u³ + ... (for |u| < 1):

      ln(1 + x) = ∫₀ˣ (1 − u + u² − u³ + ...) du
                = x − x²/2 + x³/3 − x⁴/4 + ...

    This is the term-by-term integration of the geometric series.

  THE SERIES AT x = 1:

    ln 2 = 1 − 1/2 + 1/3 − 1/4 + 1/5 − ...

    This is the alternating harmonic series a famous conditionally
    convergent series summing to ln 2 ≈ 0.6931.

  RELATED SERIES:

    ln(1 − x) = −x − x²/2 − x³/3 − x⁴/4 − ...   (|x| < 1).

    ln((1 + x)/(1 − x)) = 2(x + x³/3 + x⁵/5 + ...)   (|x| < 1).

    The latter converges more rapidly (only odd powers), useful for
    numerical computation of ln.

  NUMERICAL EXAMPLE:

    Estimate ln 1.1 using the series:

      ln 1.1 ≈ 0.1 − 0.01/2 + 0.001/3 − 0.0001/4
             ≈ 0.1 − 0.005 + 0.000333 − 0.000025
             ≈ 0.095308.

    Actual ln 1.1 ≈ 0.095310. The series is accurate to 5 decimal places
    after only 4 terms.

  THE CONVERGENCE RADIUS:

    The series converges for |x| < 1 equivalently, for 0 < 1 + x < 2,
    i.e., 0 < argument < 2. This reflects the singularity of ln at 0
    (the radius of convergence is 1 from the expansion point 1).

  FOR ARGUMENTS FAR FROM 1:

    For large x or small positive x, direct use of the series at 0 is
    impractical. Techniques:

    • ln x = ln(2^k · (x/2^k)) = k ln 2 + ln(x/2^k) reduce the argument
      into the range where the series converges.
    • Use the more rapidly convergent series ln((1 + x)/(1 − x)).
    • Use the continued fraction or Padé approximants.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. APPLICATIONS WHERE ln APPEARS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The natural logarithm is one of the most pervasive functions in applied mathematics.

  GROWTH AND DECAY:

    Solving dP/dt = kP gives P(t) = P₀ e^(kt). The inverse form
    t = (1/k) ln(P/P₀) uses ln to find the time. (§11)

  HALF-LIFE AND DOUBLING TIME:

    t_half = (ln 2) / |k|.
    t_double = (ln 2) / k.

    Both formulas involve ln 2 the "2" in "halving" and "doubling"
    is what brings ln 2 into the answer.

  CARBON DATING:

    Age = (T_half / ln 2) · ln(P₀ / P(t)) = −ln(P(t)/P₀) / k.

  COMPOUND INTEREST:

    A = P e^(rt)  →  t = (1/r) ln(A/P)  time to reach a target amount.
    APY = e^r − 1  effective annual yield from continuous compounding.

  INTEGRATION OF 1/x:

    The appearance of ln|x| as the antiderivative of 1/x is the deepest
    reason ln is natural it solves ∫ x^n dx for the case n = −1, the
    "gap" in the power rule.

  LOGARITHMIC DIFFERENTIATION:

    For products, quotients, and variable-base exponentials, taking ln
    converts the problem into simpler terms. (§10)

  ENTROPY AND INFORMATION THEORY:

    The Shannon entropy is H = −Σ pᵢ ln pᵢ the natural logarithm is the
    "natural" measure of information (in nats, base-e units).

  STATISTICS:

    The log-normal distribution, the maximum-likelihood estimator
    (involving ln L), and the logit function all use ln.

  THERMODYNAMICS:

    Entropy S = k_B ln Ω (Boltzmann's entropy formula) the natural
    logarithm appears as the measure of microstate multiplicity.

  CHEMISTRY:

    The Nernst equation, the Henderson-Hasselbalch equation (pH),
    and the Arrhenius equation all involve ln.

  COMPUTER SCIENCE:

    Logarithmic algorithms (binary search O(log n), sorting O(n log n)),
    information entropy (in nats), and natural log in analysis of
    complexity.

  THE UNIFYING THEME:

    Whenever a quantity's rate of change is proportional to its current
    amount, the natural logarithm appears as the inverse relation
    (solving for the "time" or the "exponent"). This covers the broad
    class of exponential-process models throughout science and engineering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the problem type:

  DIFFERENTIATION d/dx [ln u]:

    Step 1 Identify u (the argument of ln).
    Step 2 Compute u′.
    Step 3 Apply: (ln u)′ = u′/u.
    Step 4 Simplify (especially if u′/u reduces).

  DIFFERENTIATION VARIABLE-BASE EXPONENTIALS (logarithmic diff.):

    Step 1 Let y = f(x) and take ln of both sides.
    Step 2 Expand using log laws.
    Step 3 Differentiate implicitly: (1/y) y′ = derivative of RHS.
    Step 4 Solve for y′.

  INTEGRATION ∫ f′/f dx:

    Step 1 Check: is the numerator proportional to the derivative
             of the denominator?
    Step 2 If yes: ∫ f′/f dx = ln|f| + C (adjust the constant).
    Step 3 If not: try u-substitution (u = denominator).

  INTEGRATION ∫ (ln x)^n (1/x) dx:

    Step 1 Let u = ln x, du = dx/x.
    Step 2 Integral becomes ∫ u^n du = u^(n+1)/(n+1) + C.

  INTEGRATION ∫ x^n ln x dx:

    Step 1 Integration by parts with u = ln x, dv = x^n dx.
    Step 2 Apply the formula (see §13).

  SOLVING EQUATIONS WITH ln:

    Step 1 Isolate the exponential term (if present).
    Step 2 Take ln of both sides.
    Step 3 Solve for the variable.
    Step 4 Check the domain: original arguments to any log must be > 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: ln(a + b) ≠ ln a + ln b.
    The product law is ln(ab) = ln a + ln b. The product, not the sum.
    This is the single most common algebra error with logarithms.

  Mistake 2: ln(a − b) ≠ ln a − ln b.
    The quotient law is ln(a/b) = ln a − ln b. The quotient, not the
    difference.

  Mistake 3: (ln a)/(ln b) ≠ ln(a/b).
    The quotient ln(a)/ln(b) equals log_b a a change of base, not
    a difference or quotient of arguments.

  Mistake 4: ln(a) / ln(b) ≠ ln a − ln b.
    Same as above. ln a / ln b = log_b a ≠ ln a − ln b.

  Mistake 5: Forgetting the Chain Rule when differentiating ln u.
    d/dx [ln(x²)] = 2x/x² = 2/x, not 1/(x²). The u′ factor is essential.

  Mistake 6: Forgetting the absolute value in the integral.
    ∫ (1/x) dx = ln|x| + C, not ln x + C the absolute value handles
    the negative-x domain.

  Mistake 7: ln(eˣ) ≠ (ln e)ˣ.
    ln(eˣ) = x (the inverse identity). (ln e)ˣ = 1ˣ = 1. Different.

  Mistake 8: e^(ln x) ≠ (e^ln)^x = 1^x = 1.
    e^(ln x) = x (the inverse identity). The exponentiation has to be
    applied to ln x, not to a product.

  Mistake 9: Writing ln x for x ≤ 0.
    ln x is only defined for x > 0 in the real numbers. Writing ln(−5)
    or ln 0 as "the answer" is invalid. If the domain allows negative
    values, use ln|x|.

  Mistake 10: Applying the Power Rule to ln x.
    d/dx (ln x) = 1/x, not "the power rule gives 1/x⁰·⁰..." the Power
    Rule applies to xⁿ, not to ln x. Different function, different rule.

  Mistake 11: Confusing ln x with 1/ln x or with eˣ.
    ln x is its own function not the reciprocal of anything. ln is the
    inverse of exp, not its reciprocal.

  Mistake 12: Forgetting that e is a constant, not a variable.
    ln(e) = 1 not "1/e" or "e/x". e is a fixed number (~2.718), and ln e
    is the number y such that eʸ = e, which is y = 1.

  Mistake 13: Forgetting the +C in indefinite integrals involving ln.
    ∫ (1/x) dx = ln|x| + C. Omitting the +C is a mistake.

  Mistake 14: Misapplying ln in equations to isolate a variable that is
              not in an exponent.
    For example, solving 3x = 7 by "taking ln of both sides" gives
    ln(3x) = ln 7, so ln 3 + ln x = ln 7, so x = 7/3 but that's just
    the same algebra. Taking ln is a tool for exponentials, not a universal
    method. For linear equations, ordinary algebra is simpler.

  Mistake 15: Writing log x for ln x when a specific base is meant.
    "log" can mean base 10 in some textbooks and base e in others. In
    calculus, use "ln" for natural log unambiguous.

  Mistake 16: Applying the logarithm laws to incorrect domains.
    ln(x²) = 2 ln x only for x > 0. For x < 0, ln(x²) = 2 ln|x| ≠ 2 ln x
    (since ln x is undefined there). The equality ln(x²) = 2 ln x holds
    only when x is in the domain of both sides (x > 0).

  Mistake 17: Confusing the domain of ln u with the domain of u.
    If u = x² − 1, then ln(u) requires u > 0, i.e., |x| > 1. The domain
    of ln(x² − 1) is (−∞, −1) ∪ (1, ∞), not all x ≠ 0 or all x ≠ ±1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    ln x = y  ⇔  eʸ = x.
    ln x is the logarithm to the base e ≈ 2.71828.

  INVERSE IDENTITIES:
    ln(eˣ) = x       for all real x.
    e^(ln x) = x     for all x > 0.

  DOMAIN / RANGE:
    Domain: (0, ∞).    Range: (−∞, ∞).

  GRAPH:
    Passes through (1, 0).
    Vertical asymptote x = 0.
    Strictly increasing, strictly concave down.
    Reflection of y = eˣ across y = x.

  LOGARITHM LAWS:
    ln(ab)    = ln a + ln b.
    ln(a/b)   = ln a − ln b.
    ln(aⁿ)    = n ln a.
    ln 1 = 0.
    ln e = 1.
    ln(1/a)   = −ln a.
    log_a x   = ln x / ln a.

  KEY VALUES:
    ln 1 = 0;  ln e = 1;  ln(eⁿ) = n.
    ln 2 ≈ 0.6931.
    ln 10 ≈ 2.3026.

  DERIVATIVES:
    d/dx (ln x)       = 1/x.
    d/dx (ln|x|)      = 1/x   (x ≠ 0).
    d/dx [ln u]       = u′/u.
    d/dx [ln(u)]      = u′/u  (Chain Rule).
    d/dx [ln(f) × g]  use Product Rule after (ln f)′.

  INTEGRALS:
    ∫ (1/x) dx            = ln|x| + C.
    ∫ (f′/f) dx           = ln|f| + C.
    ∫ (ln x) dx           = x ln x − x + C.
    ∫ xⁿ ln x dx          = (x^(n+1)/(n+1)) ln x − x^(n+1)/(n+1)² + C.
    ∫ (ln x)/x dx         = (1/2)(ln x)² + C.
    ∫ (ln x)ⁿ / x dx      = (ln x)^(n+1) / (n+1) + C.
    ∫ (1/(x ln x)) dx     = ln|ln x| + C.

  LIMITS:
    lim(x→0⁺) ln x = −∞.
    lim(x→∞) ln x = ∞.
    lim(x→0⁺) x ln x = 0.
    lim(x→∞) (ln x)/x = 0.
    lim(x→∞) (ln x)/x^p = 0   for any p > 0.
    lim(x→0) ln(1 + x)/x = 1.

  LOGARITHMIC DIFFERENTIATION:
    For y = f(x)^g(x) (variable base, variable exponent):
      ln y = g(x) ln f(x).
      y′ = y · [g′ ln f + g f′/f].
    For products/quotients: take ln of both sides, expand, differentiate.

  TAYLOR SERIES:
    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ...   (|x| < 1).
    ln 2 = 1 − 1/2 + 1/3 − 1/4 + ...  (alternating harmonic series).

  THE FUNDAMENTAL INEQUALITY:
    ln x ≤ x − 1  for all x > 0,  equality iff x = 1.

  LINEARISATION AT x = 1:
    ln(1 + h) ≈ h  for small h.

  GROWTH-RATE HIERARCHY:
    ln x ≪ x^p (p > 0) ≪ eˣ ≪ x!    as x → ∞.

  SOLVING EQUATIONS:
    e^(2x) = 10  ⇒  x = (ln 10)/2.
    aˣ = b       ⇒  x = ln b / ln a.
    e^(2x) − 3eˣ + 2 = 0  ⇒  u = eˣ, quadratic → x = 0, ln 2.

  COMMON DOMAIN CHECKS:
    ln x           requires x > 0.
    ln u           requires u > 0.
    ln(x²)         requires x ≠ 0.
    ln(x² − 1)     requires |x| > 1.
    ln(sin x)      requires sin x > 0.

  APPLICATIONS:
    • Growth and decay:  solving P(t) = P₀ e^(kt) for t.
    • Half-life / doubling time:  t = (ln 2)/|k|.
    • Carbon dating:  age = −ln(P/P₀) / k.
    • Compound interest:  A = P e^(rt), solve for t.
    • Logarithmic differentiation (products, quotients, variable bases).
    • Entropy, information theory, statistics (log-likelihood, logit).
    • Thermodynamics (Boltzmann entropy S = k_B ln Ω).

  CONNECTIONS:
    • Inverse of eˣ.
    • Antiderivative of 1/x (the "missing" Power Rule case).
    • Basis for solving separable differential equations.
    • Gives the growth-rate hierarchy's slowest term.
    • Central to logarithmic differentiation.
    • Appears in the Taylor series of ln(1 + x) and the alternating
      harmonic series for ln 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The natural logarithm ln x is the inverse of eˣ: ln x = y ⇔ eʸ = x.
  Its calculus identity is d/dx(ln x) = 1/x, which makes ln|x| the
  antiderivative of 1/x filling the gap that the Power Rule leaves at
  n = −1. Every other property (log laws, Chain Rule, f′/f pattern,
  logarithmic differentiation, limits, Taylor series) follows from the
  inverse relationship with eˣ.

The five operational truths:

  1. ln x is the inverse of eˣ.
       ln x = y exactly when eʸ = x. This single fact generates the
       log laws (from exponential laws), the derivative (from the
       inverse-function theorem), the integral (from the reciprocal
       of the derivative), and the graph (by reflecting eˣ across
       y = x). Every formula involving ln is a shadow of the
       corresponding formula for eˣ.

  2. The derivative d/dx(ln x) = 1/x is the key calculus identity.
       This is why ln is the natural logarithm. It follows from the
       inverse-function theorem applied to f = eˣ (whose derivative
       is itself). It also makes ln|x| the antiderivative of 1/x the
       exceptional case in the Power Rule.

  3. The Chain Rule gives d/dx[ln u] = u′/u the most-used formula.
       Every ln derivative in a problem reduces to computing u′/u. The
       integral form, ∫ f′/f dx = ln|f| + C, is the reverse pattern and
       the most-used integral involving ln.

  4. The absolute value ln|x| extends the domain to all x ≠ 0.
       Without the absolute value, ln x is defined only for x > 0.
       With it, the antiderivative ∫ 1/x dx = ln|x| + C covers both
       positive and negative x. This is essential for definite integrals
       over negative intervals and for the derivation of growth/decay
       models (where the unknown can, in principle, be positive or negative).

  5. Logarithmic differentiation handles variable-base exponentials.
       For functions like y = xˣ or y = (1 + x²)^(sin x), no standard
       differentiation rule applies. Taking ln of both sides (using the
       log laws) converts the problem into implicit differentiation with
       (1/y) y′ on the left and simpler terms on the right. This is the
       single most important *technique* enabled by the logarithms'
       algebraic structure.

The connection to the rest of calculus:

  The natural logarithm is the single most important non-algebraic
  function in calculus, and it appears in:

    • Antiderivatives: ∫ (1/x) dx = ln|x| + C the "gap" in the Power Rule.
    • Integration of rational functions: partial fractions often produce
      ln terms for linear and quadratic factors.
    • Growth and decay models: P(t) = P₀ e^(kt) solving for t requires ln.
    • Differential equations: separable ODEs like dy/y = f(x) dx integrate
      to ln|y| the logarithm is the natural language for proportional
      growth.
    • Limits and L'Hôpital: the ln(1 + x)/x → 1 limit is fundamental; many
      other ln-based limits are handled by L'Hôpital's rule.
    • Taylor series: ln(1 + x) = Σ (−1)^(n+1) xⁿ/n a cornerstone example
      for power series.
    • Logarithmic differentiation: the technique for variable-base,
      variable-exponent functions.
    • Entropy and information theory: the natural logarithm is the
      "natural" measure of information content, and it appears in the
      definitions of Shannon entropy, KL divergence, and maximum likelihood.
    • The growth-rate hierarchy: ln x is the slowest function in the
      hierarchy ln x ≪ x^p ≪ eˣ ≪ x! this orders all of asymptotic
      analysis and algorithms complexity.

  The single most important formula:
    d/dx (ln x) = 1/x    and    ∫ (1/x) dx = ln|x| + C.

  The single most important idea:
    The natural logarithm is the inverse of the natural exponential. This
    makes it the natural base for calculus: its derivative is the simple
    reciprocal 1/x, its integral is the "exceptional" Power Rule case,
    its laws mirror the exponential laws, and its graph is the reflection
    of eˣ across y = x. Every appearance of ln in calculus in
    integration, in solving ODEs, in logarithmic differentiation, in
    growth/decay models traces back to this one inverse relationship.
  `,
  examples: [
    "ln(e) = 1, ln(1) = 0, ln(e³) = 3, ln(eˣ) = x, e^(ln x) = x (inverse identities)",
    "Log laws: ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln(aⁿ) = n ln a",
    "d/dx (ln x) = 1/x (three derivations: inverse theorem, limit, implicit)",
    "d/dx [ln(x² + 1)] = 2x/(x² + 1) (Chain Rule: u′/u)",
    "d/dx [ln(3x + 5)] = 3/(3x + 5)",
    "d/dx [ln(sin x)] = cot x",
    "d/dx [ln|x|] = 1/x for x ≠ 0",
    "d/dx [x ln x] = ln x + 1 (Product Rule)",
    "d/dx [ln x / x] = (1 − ln x)/x² (Quotient Rule)",
    "∫ (1/x) dx = ln|x| + C",
    "∫ (2x/(x² + 1)) dx = ln(x² + 1) + C (f′/f pattern)",
    "∫ (cos x / sin x) dx = ln|sin x| + C",
    "∫ (1/(x ln x)) dx = ln|ln x| + C",
    "∫ (ln x) dx = x ln x − x + C (integration by parts)",
    "∫ xⁿ ln x dx = (x^(n+1)/(n+1)) ln x − x^(n+1)/(n+1)² + C",
    "∫ (ln x)/x dx = (1/2)(ln x)² + C",
    "Logarithmic differentiation: d/dx (xˣ) = xˣ (ln x + 1)",
    "Logarithmic diff. for products: d/dx [x² eˣ sin x (x−1)³] via ln",
    "Solve e^(2x) = 10: x = (ln 10)/2",
    "Solve 2ˣ = 7: x = ln 7 / ln 2 ≈ 2.807",
    "Solve e^(2x) − 3eˣ + 2 = 0: x = 0 or x = ln 2 (quadratic in u = eˣ)",
    "Solve ln x = 3: x = e³",
    "Solve ln x + ln(x − 1) = 1: x = (1 + √(1 + 4e))/2 ≈ 2.222 (reject negative root)",
    "Limits: lim(x→0⁺) ln x = −∞; lim(x→∞) ln x = ∞",
    "lim(x→∞) (ln x)/x^p = 0 for any p > 0 (ln loses to any power)",
    "lim(x→0⁺) x ln x = 0 (the 'x beats ln' limit)",
    "lim(x→0) ln(1 + x)/x = 1 (fundamental limit, basis for derivative of ln at 1)",
    "Taylor series: ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... for |x| < 1",
    "ln 2 = 1 − 1/2 + 1/3 − 1/4 + ... (alternating harmonic series)",
    "Fundamental inequality: ln x ≤ x − 1 for x > 0, equality iff x = 1",
    "Linearisation: ln(1 + h) ≈ h for small h",
    "Growth-rate hierarchy: ln x ≪ x^p ≪ eˣ ≪ x! as x → ∞",
    "Domain checks: ln x requires x > 0; ln(x² − 1) requires |x| > 1",
    "Half-life: t_half = (ln 2)/|k|; doubling time: t_double = (ln 2)/k",
    "Carbon dating: age = −ln(P/P₀)/k = T_half · log₂(P₀/P)",
    "Continuous interest: A = P e^(rt); solve for t: t = (1/r) ln(A/P)",
    "Entropy: Shannon H = −Σ pᵢ ln pᵢ; Boltzmann S = k_B ln Ω",
    "Common error: ln(a + b) ≠ ln a + ln b (product law is for products)",
    "Common error: (ln a)/(ln b) ≠ ln(a/b); it equals log_b a",
    "Common error: forgetting the Chain Rule factor u′ in d/dx(ln u)",
    "Common error: forgetting |x| in ∫ (1/x) dx = ln|x| + C",
    "Common error: ln(eˣ) = x, not (ln e)ˣ = 1",
    "Common error: writing ln x for x ≤ 0 (real log is undefined)",
    "Common error: applying Power Rule to ln x (d/dx ln x = 1/x, not power-rule formula)",
    "Common error: forgetting e is a constant (ln e = 1, not 1/e or e/x)",
    "Common error: skipping the domain check after solving log equations",
    "Common error: ln(x²) = 2 ln x only for x > 0; for x < 0, ln(x²) = 2 ln|x|",
    "Procedure (derivative): identify u → compute u′ → apply u′/u → simplify",
    "Procedure (integral f′/f): check numerator ≈ derivative of denominator → ln|denominator| + C",
    "Procedure (logarithmic diff.): ln y = ln f(x) → expand → differentiate implicitly → solve for y′",
    "Procedure (solve equation): take ln of both sides → isolate variable → check domain",
  ],
};

export default topic;