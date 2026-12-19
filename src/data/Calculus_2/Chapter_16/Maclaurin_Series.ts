// filename: MaclaurinSeries.ts

const topic = {
  id: "maclaurin-series",
  title: "Maclaurin Series",
  summary:
    "An expanded, self-contained guide to Maclaurin series (Taylor series centered at 0). It develops the definition and formula, the derivative-at-zero construction, the factorial and coefficient structure, the standard expansions (eˣ, sin x, cos x, 1/(1−x), 1/(1+x), ln(1+x), arctan x, arcsin x, sinh x, cosh x, and the binomial series), the techniques of substitution, differentiation, and integration for generating new series, the radius and interval of convergence with endpoint analysis, the Maclaurin polynomials and the Lagrange remainder, the error bounds and numerical approximation, the connections to differential equations and to the exponential/trigonometric/hyperbolic families, the applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The Maclaurin Series is a special type of Taylor Series where the center of
expansion is a = 0. It is one of the most important topics in Calculus 2
because it lets us represent many functions as infinite polynomials in powers
of x. The functions eˣ, sin x, cos x, ln(1 + x), arctan x, sinh x, cosh x, and
(1 + x)^α can all be represented by Maclaurin series on appropriate intervals,
and those representations are the basis of numerical approximation, the
solution of differential equations, and the evaluation of integrals that have
no elementary antiderivatives.

This guide develops the definition and formula, the derivative-at-zero
construction, the factorial/coefficient structure, the standard expansions,
the generation techniques (substitution, differentiation, integration,
multiplication, division), the radius and interval of convergence including
endpoint analysis, the Maclaurin polynomials and the Lagrange remainder with
error bounds, the applications, the standard mistakes, a practice set, a
quick-reference sheet, and the big idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the derivative as a limit and the standard differentiation rules (power,
    product, quotient, chain, and the derivatives of eˣ, sin x, cos x, ln x,
    arctan x, and the inverse trigonometric and hyperbolic functions);
  - higher-order derivatives: the notation f′, f″, f‴, f⁽⁴⁾, ..., f⁽ⁿ⁾ and the
    computation of a sequence of derivatives;
  - the factorial: n! = n(n − 1)(n − 2)···1, with 0! = 1, 1! = 1, 2! = 2,
    3! = 6, 4! = 24, 5! = 120, and the growth property n! ≫ aⁿ for any fixed
    a > 0 as n → ∞;
  - the geometric series Σ_{n=0}^∞ rⁿ = 1/(1 − r) for |r| < 1, and the
    alternating version 1/(1 + r) = Σ (−1)ⁿ rⁿ;
  - the ratio test and the root test for the radius of convergence of a power
    series, and the meaning of the interval of convergence (including the
    separate endpoint check);
  - the integration of power series term by term (as covered in the
    Integration of Power Series topic);
  - the notion of an alternating series and the alternating series remainder
    estimate |R_N| ≤ b_{N+1};
  - the elementary trigonometric identities and the hyperbolic functions sinh x,
    cosh x, tanh x (as background for the hyperbolic series);
  - the binomial coefficient C(α, n) = α(α − 1)···(α − n + 1)/n! for a general
    exponent α (as background for the binomial series).

The single most important prerequisite is the ability to compute a sequence of
derivatives f⁽ⁿ⁾(x) and evaluate them at x = 0, because the Maclaurin
coefficients are precisely f⁽ⁿ⁾(0)/n!.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Maclaurin series represents a function in the form

  f(x) = c₀ + c₁ x + c₂ x² + c₃ x³ + ...

The coefficients are determined using the derivatives of f(x) evaluated at
x = 0.

THE GENERAL FORMULA

  f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ

  = f(0) + f′(0) x + f″(0)/2! · x² + f‴(0)/3! · x³ + f⁽⁴⁾(0)/4! · x⁴ + ....

This is the central formula of the topic.

THE COEFFICIENT STRUCTURE

  The coefficient of xⁿ is

    cₙ = f⁽ⁿ⁾(0)/n!.

  It has three parts:

  - f⁽ⁿ⁾(0): the n-th derivative of f evaluated at x = 0;
  - n!: the factorial n(n−1)(n−2)···1 (with 0! = 1);
  - the factor xⁿ: the power of x.

  So the coefficient depends ONLY on the derivatives of f at the single point
  x = 0. This is what "centered at 0" means.

THE DOMAIN OF VALIDITY

  The series converges on an interval of convergence centered at 0 (the
  "interval around 0" where the representation is valid). The series converges
  at least at x = 0 (trivially), and on an open interval (−R, R) where R is
  the radius of convergence. Inside (−R, R), the series equals f(x). At the
  endpoints x = ±R, the series may or may not converge and, if it does, may or
  may not equal f(x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY IS IT CALLED MACLAURIN?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Maclaurin series is simply a Taylor series centered at zero.

THE GENERAL TAYLOR SERIES

  f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ,

  centered at x = a.

SETTING a = 0

  If we choose a = 0, then x − a = x, and the Taylor series becomes

    f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ,

  which is the Maclaurin series.

THE RELATIONSHIP

  Maclaurin series = Taylor series centered at 0.

  Every Maclaurin series is a Taylor series (with a = 0), and every Taylor
  series centered at a = 0 is a Maclaurin series. The two names refer to the
  same object; "Maclaurin" is the traditional name for the special case
  centered at 0.

WHY CENTER AT 0?

  The center a = 0 is the simplest possible center (no shift), so the series
  involves pure powers xⁿ rather than (x − a)ⁿ. This makes the standard
  expansions (eˣ, sin x, cos x, 1/(1 − x), ln(1 + x), arctan x) particularly
  clean and memorable, and it is the natural setting for functions whose
  behavior "around 0" is the object of study.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. EXPANDED MACLAURIN FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sigma notation

  Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ

can be expanded as

  f(x) = f(0) + f′(0) x + f″(0)/2! · x² + f‴(0)/3! · x³
         + f⁽⁴⁾(0)/4! · x⁴ + f⁽⁵⁾(0)/5! · x⁵ + ....

Each derivative is evaluated at 0, and each is divided by the factorial of
its order.

THE FIRST FEW TERMS EXPLICITLY

  Term 0:  f(0)             (the constant term)
  Term 1:  f′(0) x          (the linear term)
  Term 2:  f″(0)/2 · x²     (the quadratic term)
  Term 3:  f‴(0)/6 · x³     (the cubic term)
  Term 4:  f⁽⁴⁾(0)/24 · x⁴  (the quartic term)
  Term 5:  f⁽⁵⁾(0)/120 · x⁵ (the quintic term)

THE KEY OBSERVATION

  The term of degree n is f⁽ⁿ⁾(0)/n! · xⁿ. Its coefficient is the value of the
  n-th derivative at 0 divided by n!. The sequence of coefficients
  cₙ = f⁽ⁿ⁾(0)/n! completely determines the series, and conversely the series
  is a complete "fingerprint" of the derivatives of f at 0.

THE EXPANDED FORM FOR DERIVATIVES WITH SIMPLE PATTERNS

  When f⁽ⁿ⁾(0) follows a pattern in n (constant, alternating, periodic,
  factorial, binomial), the series can be written in closed sigma form.
  Section 6 through Section 13 work through the standard cases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. UNDERSTANDING THE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider one general term:

  f⁽ⁿ⁾(0)/n! · xⁿ.

It contains three important parts:

  f⁽ⁿ⁾(0): the n-th derivative evaluated at zero.

  n!: the factorial, n! = n(n − 1)(n − 2)···1. For example:
    4! = 4 · 3 · 2 · 1 = 24,
    5! = 120,
    0! = 1.

  xⁿ: the power of x (x⁰ = 1, x¹ = x, x² = x·x, ...).

Therefore:

  Coefficient of xⁿ = f⁽ⁿ⁾(0)/n!.

THE DERIVATIVE SEQUENCE

  To build the series, compute:

    f(x), f′(x), f″(x), f‴(x), f⁽⁴⁾(x), ..., f⁽ⁿ⁾(x), ...

  then evaluate each at x = 0:

    f(0), f′(0), f″(0), f‴(0), ..., f⁽ⁿ⁾(0), ...

  then divide by the factorials:

    f(0)/0!, f′(0)/1!, f″(0)/2!, f‴(0)/3!, ..., f⁽ⁿ⁾(0)/n!.

  The resulting sequence of coefficients is the Maclaurin series's
  coefficients.

THE ROLE OF THE FACTORIAL

  The factorial n! grows very fast (faster than any exponential aⁿ for fixed
  a). This is why many Maclaurin series have infinite radius of convergence:
  the coefficients f⁽ⁿ⁾(0)/n! often decay fast enough that the ratio test gives
  |x|·(coefficient ratio) → 0 for every x. When the derivatives themselves
  grow like n! (e.g., ln(1 + x) or 1/(1 − x)), the factorial cancels part of
  the growth and the radius is finite (R = 1).

THE ROLE OF THE DERIVATIVES AT 0

  The values f⁽ⁿ⁾(0) encode the function's behavior near 0: f(0) is the value,
  f′(0) is the slope, f″(0) is the concavity, and so on. For functions that
  are "infinitely flat" or "periodic" at 0 (e.g., sin, cos, eˣ), the
  derivatives at 0 follow simple patterns that give clean series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. HOW TO FIND A MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When given a function, follow this procedure.

STEP 1 IDENTIFY f(x).

  For example, f(x) = eˣ.

STEP 2 FIND THE DERIVATIVES.

  Calculate f′(x), f″(x), f‴(x), ..., and look for a pattern. The derivatives
  of elementary functions often repeat (sin, cos), stay proportional (eˣ),
  or have a factorial/combinatorial structure (ln, arctan).

STEP 3 EVALUATE EACH DERIVATIVE AT x = 0.

  Find f(0), f′(0), f″(0), f‴(0), ....

STEP 4 SUBSTITUTE INTO THE FORMULA.

  Use f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ.

STEP 5 SIMPLIFY AND IDENTIFY THE PATTERN.

  Look for the pattern in the coefficients (sign, parity, factorial, binomial,
  etc.) and write the series in closed sigma form with a general term.

STEP 6 DETERMINE THE INTERVAL OF CONVERGENCE.

  Find the radius R (by the ratio or root test on the coefficients) and check
  the endpoints x = ±R separately.

STEP 7 VERIFY THE REPRESENTATION (OPTIONAL).

  For the standard functions, the representation is a theorem (the Taylor
  series converges to f(x) on the interval of convergence if the remainder
  tends to 0). For special functions (e.g., e^{−1/x²}), the Taylor series
  may converge yet not equal the function; the verification via the Lagrange
  remainder or an explicit estimate is what rules this out.

THE SHORTCUT: USE KNOWN SERIES

  For many functions, computing derivatives from scratch is unnecessary: the
  Maclaurin series can be obtained from a known series by substitution,
  differentiation, integration, or algebra (Section 18). The derivative method
  is the definition; the manipulation method is the practical shortcut.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EXAMPLE: MACLAURIN SERIES OF eˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f(x) = eˣ.

DERIVATIVES

  f′(x) = eˣ,
  f″(x) = eˣ,
  f‴(x) = eˣ,
  ...

Every derivative is eˣ.

EVALUATE AT 0

  f(0) = e⁰ = 1,
  f′(0) = 1,
  f″(0) = 1,
  f‴(0) = 1,
  ...

Every derivative at 0 is 1.

SUBSTITUTE INTO THE FORMULA

  eˣ = 1 + 1·x + 1/2! · x² + 1/3! · x³ + 1/4! · x⁴ + ...

THEREFORE

  eˣ = Σ_{n=0}^∞ xⁿ/n! = 1 + x + x²/2! + x³/3! + x⁴/4! + ...

THE INTERVAL OF CONVERGENCE

  Ratio test: |a_{n+1}/aₙ| = |x|^{n+1}/(n+1)! · n!/|x|ⁿ = |x|/(n + 1) → 0
  for every x. So the series converges for all real x:

    R = ∞,   interval (−∞, ∞).

  ✓

A NUMERICAL CHECK

  e ≈ e¹ = 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 + ... = 2.718281828... ✓

THE SIGNIFICANCE

  The series eˣ = Σ xⁿ/n! is the single most important Maclaurin series: it
  defines the exponential function for complex arguments, it underlies the
  solution of the differential equation y′ = y, and it is the source of the
  e^{ix} Euler identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: MACLAURIN SERIES OF sin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f(x) = sin x.

DERIVATIVES

  f(x) = sin x,
  f′(x) = cos x,
  f″(x) = −sin x,
  f‴(x) = −cos x,
  f⁽⁴⁾(x) = sin x,
  ...

The derivatives repeat every four steps: sin, cos, −sin, −cos, sin, ...

EVALUATE AT 0

  f(0) = sin 0 = 0,
  f′(0) = cos 0 = 1,
  f″(0) = −sin 0 = 0,
  f‴(0) = −cos 0 = −1,
  f⁽⁴⁾(0) = sin 0 = 0,
  f⁽⁵⁾(0) = cos 0 = 1,
  ...

The sequence is 0, 1, 0, −1, 0, 1, 0, −1, ...

SUBSTITUTE

  sin x = 0 + 1·x + 0/2! · x² + (−1)/3! · x³ + 0/4! · x⁴ + 1/5! · x⁵ + ...

  = x − x³/3! + x⁵/5! − x⁷/7! + ...

THEREFORE

  sin x = Σ_{n=0}^∞ (−1)ⁿ · x^{2n+1}/(2n + 1)!

  = x − x³/6 + x⁵/120 − x⁷/5040 + ...

THE INTERVAL OF CONVERGENCE

  Ratio test on the coefficients: |a_{n+1}/aₙ| = |x|²/((2n+3)(2n+2)) → 0 for
  every x. So R = ∞, interval (−∞, ∞). ✓

THE PATTERN

  Only ODD powers of x occur (x, x³, x⁵, ...), because the even-order
  derivatives at 0 all vanish (sin is an odd function). The signs alternate
  because the derivative sequence is periodic with period 4.

A NUMERICAL CHECK

  sin(1) ≈ 1 − 1/6 + 1/120 − 1/5040 + ... ≈ 0.841471... ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: MACLAURIN SERIES OF cos x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f(x) = cos x.

DERIVATIVES

  cos x, −sin x, −cos x, sin x, cos x, ...

They repeat every four steps.

EVALUATE AT 0

  1, 0, −1, 0, 1, 0, −1, ...

SUBSTITUTE

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...

THEREFORE

  cos x = Σ_{n=0}^∞ (−1)ⁿ · x^{2n}/(2n)!

  = 1 − x²/2 + x⁴/24 − x⁶/720 + ...

THE INTERVAL OF CONVERGENCE

  R = ∞, interval (−∞, ∞). ✓

THE PATTERN

  Only EVEN powers of x occur (1, x², x⁴, ...), because the odd-order
  derivatives at 0 all vanish (cos is an even function). The signs alternate.

THE SYMMETRY BETWEEN sin AND cos

  sin is odd → only odd powers; cos is even → only even powers. This is the
  series manifestation of the parity of the functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SINE VS. COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is a useful pattern to memorize:

  SINE

    sin x = x − x³/3! + x⁵/5! − x⁷/7! + ...

    Odd powers: x, x³, x⁵, x⁷, ..., with alternating signs.

  COSINE

    cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...

    Even powers: 1, x², x⁴, x⁶, ..., with alternating signs.

THE DERIVATIVE CONNECTION

  Differentiating the sine series term by term gives

    d/dx [x − x³/3! + x⁵/5! − ...] = 1 − x²/2! + x⁴/4! − ... = cos x.

  Integrating the cosine series term by term gives

    ∫ [1 − x²/2! + x⁴/4! − ...] dx = x − x³/3! + x⁵/5! − ... + C = sin x + C.

  So the two series are derivatives/integrals of each other, matching the
  derivative/integral relation between the functions.

THE EULER CONNECTION (optional preview)

  Adding the cosine series and i times the sine series gives

    cos x + i sin x = Σ (ix)ⁿ/n! = e^{ix},

  the Euler formula, which unifies the trigonometric and exponential series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: MACLAURIN SERIES OF ln(1 + x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let f(x) = ln(1 + x).

DERIVATIVES

  f′(x) = 1/(1 + x),
  f″(x) = −1/(1 + x)²,
  f‴(x) = 2/(1 + x)³,
  f⁽⁴⁾(x) = −6/(1 + x)⁴,
  f⁽⁵⁾(x) = 24/(1 + x)⁵,
  ...

THE PATTERN

  f⁽ⁿ⁾(x) = (−1)^{n−1} (n − 1)!/(1 + x)ⁿ   for n ≥ 1.

EVALUATE AT 0

  f(0) = ln 1 = 0,
  f′(0) = 1,
  f″(0) = −1,
  f‴(0) = 2,
  f⁽⁴⁾(0) = −6,
  f⁽⁵⁾(0) = 24,
  ...

In general f⁽ⁿ⁾(0) = (−1)^{n−1} (n − 1)! for n ≥ 1.

DIVIDE BY FACTORIALS

  For n ≥ 1: f⁽ⁿ⁾(0)/n! = (−1)^{n−1} (n − 1)!/n! = (−1)^{n−1}/n.

  So the coefficient of xⁿ is (−1)^{n−1}/n.

SUBSTITUTE

  ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + x⁵/5 − ...

THEREFORE

  ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} · xⁿ/n.

THE INTERVAL OF CONVERGENCE

  Ratio test: |a_{n+1}/aₙ| = |x|^{n+1}/(n+1) · n/|x|ⁿ = |x| · n/(n+1) → |x|.
  Converges for |x| < 1: R = 1.

  Endpoints:
    x = 1: Σ (−1)^{n−1}/n = 1 − 1/2 + 1/3 − ... (alternating harmonic)
           CONVERGES to ln 2 by Abel's theorem.
    x = −1: Σ (−1)^{n−1}(−1)ⁿ/n = −Σ 1/n (harmonic) DIVERGES.

  Interval of convergence: (−1, 1].

THE ALTERNATIVE DERIVATION (INTEGRATION)

  Start from 1/(1 + x) = Σ (−1)ⁿ xⁿ and integrate term by term:

    ln(1 + x) = ∫ dx/(1 + x) = Σ (−1)ⁿ xⁿ⁺¹/(n + 1) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n.

  Same result, faster derivation. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: MACLAURIN SERIES OF 1/(1 − x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most important series because many other Maclaurin series
can be derived from it.

THE GEOMETRIC SERIES

  We know the geometric series

    1 + r + r² + r³ + ... = 1/(1 − r)   for |r| < 1.

SET r = x

  1/(1 − x) = 1 + x + x² + x³ + x⁴ + ...

THEREFORE

  1/(1 − x) = Σ_{n=0}^∞ xⁿ   for |x| < 1.

This is already a Maclaurin series (centered at 0, with all coefficients = 1).

THE INTERVAL OF CONVERGENCE

  R = 1 (the geometric series with ratio x). Endpoints: x = 1 gives
  1 + 1 + 1 + ... (diverges); x = −1 gives 1 − 1 + 1 − ... (diverges by
  oscillation). Interval of convergence: (−1, 1). ✓

WHY THIS SERIES IS IMPORTANT

  Because the geometric series is the "generator" of many other Maclaurin
  series:

  - Substituting −x gives 1/(1 + x) = Σ (−1)ⁿ xⁿ;
  - Substituting x² gives 1/(1 − x²) = Σ x^{2n} = 1 + x² + x⁴ + ...;
  - Substituting −x² gives 1/(1 + x²) = Σ (−1)ⁿ x^{2n} = 1 − x² + x⁴ − ...,
    which integrates to arctan x;
  - Integrating 1/(1 − x) gives −ln(1 − x) = Σ xⁿ/n.

  Nearly every elementary Maclaurin series of Section 17 can be traced back
  to the geometric series by substitution, differentiation, or integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE: MACLAURIN SERIES OF 1/(1 + x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Starting from

  1/(1 − x) = 1 + x + x² + x³ + ...,

replace x with −x:

  1/(1 + x) = 1 − x + x² − x³ + x⁴ − ...

THEREFORE

  1/(1 + x) = Σ_{n=0}^∞ (−1)ⁿ xⁿ   for |x| < 1.

THE INTERVAL OF CONVERGENCE

  R = 1. Endpoints: x = 1 gives 1 − 1 + 1 − ... (diverges); x = −1 gives
  1 + 1 + 1 + ... (diverges). Interval of convergence: (−1, 1). ✓

THE INTEGRATION CONSEQUENCE

  Integrating 1/(1 + x) term by term gives

    ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n,

  the logarithm series (Section 10).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXAMPLE: MACLAURIN SERIES OF arctan x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE GEOMETRIC SERIES IN x²

  We know

    1/(1 + x²) = 1 − x² + x⁴ − x⁶ + ...

  for |x²| < 1, i.e., |x| < 1.

THE DERIVATIVE OF arctan

  d/dx (arctan x) = 1/(1 + x²).

INTEGRATE TERM BY TERM

  arctan x = ∫ dx/(1 + x²) = ∫ (1 − x² + x⁴ − x⁶ + ...) dx
           = x − x³/3 + x⁵/5 − x⁷/7 + ... + C.

MATCH THE CONSTANT

  Since arctan 0 = 0 and the series vanishes at x = 0, C = 0.

THEREFORE

  arctan x = x − x³/3 + x⁵/5 − x⁷/7 + ...

  = Σ_{n=0}^∞ (−1)ⁿ · x^{2n+1}/(2n + 1).

THE INTERVAL OF CONVERGENCE

  R = 1. Endpoints:

  - x = 1: Σ (−1)ⁿ/(2n + 1) = 1 − 1/3 + 1/5 − ... = π/4 (Leibniz formula),
    CONVERGES conditionally.
  - x = −1: Σ (−1)ⁿ (−1)^{2n+1}/(2n + 1) = −Σ (−1)ⁿ/(2n+1) = −π/4,
    CONVERGES conditionally.

  Interval of convergence: [−1, 1]. ✓

THE LEIBNIZ FORMULA FOR π

  Setting x = 1 in the arctan series gives

    π/4 = 1 − 1/3 + 1/5 − 1/7 + ...

  a famous series for π, derived by integrating the geometric series in x².
  (It converges very slowly about 10⁹ terms for 10 decimal digits but it
  is exact.)

THE DERIVATIVE-METHOD CHECK

  Alternatively, compute derivatives of arctan x at 0:

    f(0) = 0,
    f′(x) = 1/(1 + x²), f′(0) = 1,
    f″(x) = −2x/(1 + x²)², f″(0) = 0,
    f‴(x) = (6x² − 2)/(1 + x²)³, f‴(0) = −2,
    ...

  Dividing by factorials: coefficients 0, 1, 0, −2/6 = −1/3, 0, ... which
  matches the series x − x³/3 + x⁵/5 − ... ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. MACLAURIN SERIES FOR APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Maclaurin series are used to approximate function values numerically.

EXAMPLE: APPROXIMATE sin(0.1)

  Using sin x = x − x³/6 + x⁵/120 − ...

  Substitute x = 0.1:

    sin(0.1) ≈ 0.1 − 0.1³/6 + 0.1⁵/120
            = 0.1 − 0.001/6 + 0.00001/120
            = 0.1 − 0.0001666667 + 0.00000008333
            = 0.099833416... ✓

  The exact value is sin(0.1) = 0.0998334166..., so the three-term
  approximation is accurate to about 10 digits.

THE PRINCIPLE

  When x is small, the higher powers x³, x⁵, x⁷, ... are much smaller than
  x, so a few terms give high accuracy. The smaller |x|, the fewer terms are
  needed for a given accuracy.

THE ERROR ESTIMATE

  For an alternating series (like sin x for small positive x), the error of
  truncating after N terms is at most the absolute value of the first omitted
  term:

    |sin x − P_N(x)| ≤ |x|^{2N+3}/(2N + 3)!.

  For sin(0.1) with the three-term approximation (through x⁵), the error is at
  most 0.1⁷/7! ≈ 1.98 × 10^{−11}. ✓

A SECOND EXAMPLE: APPROXIMATE e^{0.5}

  eˣ = 1 + x + x²/2 + x³/6 + x⁴/24 + ...

  e^{0.5} ≈ 1 + 0.5 + 0.125 + 0.020833 + 0.002604 + 0.000260 = 1.648697...

  The exact value is 1.648721..., so the five-term approximation is accurate
  to about 5 decimal places.

THE PRACTICAL RULE

  For |x| ≤ 1, typically 5–10 terms give high accuracy for the standard
  functions. For |x| > 1, more terms are needed (or the function should be
  reduced to a smaller argument via identities or argument-reduction
  formulas).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. MACLAURIN POLYNOMIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If we stop after a finite number of terms, we have a Maclaurin polynomial.

DEFINITION

  The Maclaurin polynomial of degree n for f(x) is

    Pₙ(x) = Σ_{k=0}^n f⁽ᵏ⁾(0)/k! · xᵏ

         = f(0) + f′(0) x + f″(0)/2! · x² + ... + f⁽ⁿ⁾(0)/n! · xⁿ.

EXAMPLES FOR eˣ

  P₃(x) = 1 + x + x²/2 + x³/6,
  P₅(x) = 1 + x + x²/2 + x³/6 + x⁴/24 + x⁵/120.

EXAMPLES FOR sin x

  P₁(x) = x,
  P₃(x) = x − x³/6,
  P₅(x) = x − x³/6 + x⁵/120.

THE DISTINCTION

  Maclaurin polynomial = FINITE truncation (an ordinary polynomial).
  Maclaurin series = INFINITE expansion (the limit of the polynomials).

THE APPROXIMATION QUALITY

  As the degree n increases, the polynomial Pₙ(x) matches f(x) at x = 0 to
  higher and higher order (the derivatives of Pₙ at 0 match those of f up to
  order n). Near x = 0, this makes Pₙ a very good approximation to f. The
  error is controlled by the remainder (Section 16).

THE TAYLOR POLYNOMIAL APPROXIMATION THEOREM

  If f is (n + 1)-times differentiable on an interval containing 0 and x,
  then

    f(x) = Pₙ(x) + Rₙ(x),

  where Rₙ(x) is the remainder (Section 16), which is "small" when x is close
  to 0 and n is large.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE LAGRANGE REMAINDER AND ERROR BOUNDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE LAGRANGE REMAINDER

  If f is (n + 1)-times differentiable on an interval containing 0 and x,
  then

    Rₙ(x) = f(x) − Pₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · xⁿ⁺¹

  for some c between 0 and x.

THE STRUCTURE OF THE REMAINDER

  The remainder looks like the "next term" of the series, except that the
  derivative f⁽ⁿ⁺¹⁾ is evaluated at an UNKNOWN point c (between 0 and x)
  rather than at 0. The bound on the remainder is obtained by bounding
  f⁽ⁿ⁺¹⁾(c) over the interval between 0 and x.

THE ERROR BOUND

  If |f⁽ⁿ⁺¹⁾(c)| ≤ M for all c between 0 and x, then

    |Rₙ(x)| ≤ M/(n + 1)! · |x|ⁿ⁺¹.

EXAMPLE: BOUNDING sin(0.1) WITH P₃

  For sin x, f⁽⁴⁾(x) = sin x, and |sin x| ≤ 1. With n = 3, x = 0.1:

    |R₃(0.1)| ≤ 1/4! · 0.1⁴ = 0.0001/24 ≈ 4.17 × 10^{−6}.

  Actually, since f⁽⁴⁾(c) = sin c and |sin c| ≤ |sin 0.1| ≈ 0.0998 for c ∈
  [0, 0.1], the bound improves to ≈ 0.0998 · 0.0001/24 ≈ 4.16 × 10^{−7}. Either
  way, P₃(0.1) is accurate to about 6–7 digits. ✓

EXAMPLE: BOUNDING e^{0.5} WITH P₅

  For eˣ, f⁽⁶⁾(x) = eˣ, and for c ∈ [0, 0.5], e^c ≤ e^{0.5} ≈ 1.6487. With
  n = 5, x = 0.5:

    |R₅(0.5)| ≤ 1.6487/6! · 0.5⁶ = 1.6487/720 · 0.015625 ≈ 3.58 × 10^{−5}.

  So P₅(0.5) is accurate to about 4 decimal places. ✓

THE CONVERGENCE CRITERION

  The Maclaurin series of f converges to f(x) on an interval if and only if

    lim_{n→∞} Rₙ(x) = 0

  for every x in that interval. For the standard functions (eˣ, sin, cos,
  ln(1 + x) on (−1, 1), etc.), this holds; for pathological functions (e.g.,
  e^{−1/x²} with f(0) = 0, whose Maclaurin series is identically 0), it fails
 the series converges (to 0) but does not equal the function away from 0.

THE ALTERNATING SERIES REMAINDER (SPECIAL CASE)

  For an alternating series satisfying the alternating series test, the
  remainder is bounded by the first omitted term:

    |R_N| ≤ b_{N+1}.

  This is often sharper than the Lagrange bound and is the preferred estimate
  for sin, cos, arctan, and ln(1 + x) at positive x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. KEY MACLAURIN SERIES TO MEMORIZE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  eˣ = Σ_{n=0}^∞ xⁿ/n!                                 (R = ∞)
  sin x = Σ_{n=0}^∞ (−1)ⁿ · x^{2n+1}/(2n+1)!           (R = ∞)
  cos x = Σ_{n=0}^∞ (−1)ⁿ · x^{2n}/(2n)!               (R = ∞)
  1/(1 − x) = Σ_{n=0}^∞ xⁿ                              (R = 1)
  1/(1 + x) = Σ_{n=0}^∞ (−1)ⁿ xⁿ                        (R = 1)
  ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} · xⁿ/n               (R = 1)
  arctan x = Σ_{n=0}^∞ (−1)ⁿ · x^{2n+1}/(2n+1)         (R = 1)
  arcsin x = Σ_{n=0}^∞ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1)    (R = 1)
  sinh x = Σ_{n=0}^∞ x^{2n+1}/(2n+1)!                  (R = ∞)
  cosh x = Σ_{n=0}^∞ x^{2n}/(2n)!                      (R = ∞)
  (1 + x)^α = Σ_{n=0}^∞ C(α, n) xⁿ                     (R = 1, binomial)
  tan x = x + x³/3 + 2x⁵/15 + 17x⁷/315 + ...           (R = π/2)
  sec x = 1 + x²/2 + 5x⁴/24 + 61x⁶/720 + ...           (R = π/2)

THE PATTERNS TO NOTICE

  - eˣ: all powers, coefficients 1/n!.
  - sin x: only odd powers, alternating, denominator (2n+1)!.
  - cos x: only even powers, alternating, denominator (2n)!.
  - sinh x: only odd powers, all positive, denominator (2n+1)!.
  - cosh x: only even powers, all positive, denominator (2n)!.
  - 1/(1 ∓ x): all powers, constant coefficients, alternating for +.
  - ln(1 + x): all powers, alternating, denominator n.
  - arctan x: only odd powers, alternating, denominator 2n+1.
  - arcsin x: only odd powers, all positive, central binomial /4ⁿ, denom 2n+1.
  - (1 + x)^α: all powers, binomial coefficients.

THE RELATIONSHIPS AMONG THEM

  - sin x and cos x are derivatives/integrals of each other.
  - sinh x and cosh x are the "no-sign" versions of sin x and cos x.
  - e^{ix} = cos x + i sin x unifies the exponential and trigonometric series.
  - ln(1 + x) is the integral of 1/(1 + x).
  - arctan x is the integral of 1/(1 + x²).
  - arcsin x is the integral of 1/√(1 − x²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. CONSTRUCTING NEW MACLAURIN SERIES BY MANIPULATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You don't always need to calculate derivatives from scratch. The known series
of Section 17 can be transformed into new series by substitution,
differentiation, integration, multiplication, and division.

SUBSTITUTION

  Replace x by a simple expression in a known series, adjusting the interval of
  convergence by the same substitution.

  EXAMPLE: e^{2x}.

    eˣ = 1 + x + x²/2! + x³/3! + ...
    Replace x with 2x:
    e^{2x} = 1 + 2x + (2x)²/2! + (2x)³/3! + ...
           = 1 + 2x + 2x² + (4/3)x³ + (2/3)x⁴ + ...

    Valid for all real x (the interval is unchanged because R = ∞). ✓

  EXAMPLE: 1/(1 − 2x).

    1/(1 − x) = 1 + x + x² + ...
    Replace x with 2x:
    1/(1 − 2x) = 1 + 2x + 4x² + 8x³ + ...
               = Σ 2ⁿ xⁿ.

    Valid for |2x| < 1, i.e., |x| < 1/2 (R = 1/2). ✓

  EXAMPLE: ln(1 − x).

    ln(1 + x) = x − x²/2 + x³/3 − ...
    Replace x with −x:
    ln(1 − x) = −x − x²/2 − x³/3 − ... = −Σ xⁿ/n.

    Valid for −1 ≤ x < 1. ✓

DIFFERENTIATION

  Differentiate a known series term by term to get the series of its
  derivative.

  EXAMPLE: 1/(1 − x)².

    Differentiate 1/(1 − x) = Σ xⁿ:
    d/dx [Σ xⁿ] = Σ n xⁿ⁻¹ = 1/(1 − x)².
    So 1/(1 − x)² = Σ_{n=1}^∞ n xⁿ⁻¹ = 1 + 2x + 3x² + 4x³ + ...

    Valid for |x| < 1. ✓

INTEGRATION

  Integrate a known series term by term to get the series of its integral.

  EXAMPLE: ln(1 + x) from 1/(1 + x).

    ∫ dx/(1 + x) = ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n. ✓

  EXAMPLE: arctan x from 1/(1 + x²). (Section 13.)

MULTIPLICATION

  Multiply known series to get the series of the product.

  EXAMPLE: x·sin x.

    x·sin x = x(x − x³/6 + x⁵/120 − ...) = x² − x⁴/6 + x⁶/120 − ...
    = Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n+1)!.

  EXAMPLE: eˣ·cos x (first terms).

    eˣ = 1 + x + x²/2 + x³/6 + ...
    cos x = 1 − x²/2 + x⁴/24 − ...
    Product (to x³): 1 + x + (x²/2 − x²/2) + (x³/6 − x³/2) = 1 + x + 0 − x³/3 + ...

    (The x² terms cancel; the x³ terms combine to −x³/3.)

DIVISION (SERIES DIVISION)

  To find the series of f(x)/g(x), assume the series has unknown coefficients
  and solve recursively from the identity f = g·(f/g).

  EXAMPLE: tan x = sin x/cos x.

    Suppose tan x = a₁ x + a₃ x³ + a₅ x⁵ + ... (odd, since tan is odd).
    Multiply by cos x = 1 − x²/2 + x⁴/24 − ...:
    (a₁ x + a₃ x³ + a₅ x⁵ + ...)(1 − x²/2 + x⁴/24 − ...)
    = a₁ x + (a₃ − a₁/2) x³ + (a₅ − a₃/2 + a₁/24) x⁵ + ...
    Set equal to sin x = x − x³/6 + x⁵/120 − ...:
    a₁ = 1,
    a₃ − 1/2 = −1/6 → a₃ = 1/3,
    a₅ − 1/6 + 1/24 = 1/120 → a₅ = 1/120 + 1/6 − 1/24 = 1/120 + 4/24 − 1/24
      = 1/120 + 1/8 = 1/120 + 15/120 = 16/120 = 2/15.
    So tan x = x + x³/3 + 2x⁵/15 + ... ✓

THE STRATEGY

  When a function is built from known functions by simple operations
  (substitution, +, −, ×, ÷, differentiation, integration), its Maclaurin
  series can be built from the known series using the same operations, with
  the interval of convergence adjusted accordingly. The derivative method
  (Sections 6–13) is the definition; the manipulation method is the practical
  shortcut.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. RADIUS AND INTERVAL OF CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every Maclaurin series has a region where it converges.

THE RADIUS OF CONVERGENCE

  The Maclaurin series Σ cₙ xⁿ converges for |x| < R and diverges for
  |x| > R, where R is the radius of convergence found by the ratio test or
  root test on the coefficients:

    R = 1/limsup |cₙ|^{1/n}.

THE INTERVAL OF CONVERGENCE

  The interval of convergence is one of (−R, R), [−R, R), (−R, R], or [−R, R],
  depending on the endpoint behavior. The endpoints x = ±R must be checked
  separately (Section 20).

EXAMPLES

  - eˣ, sin x, cos x: R = ∞, interval (−∞, ∞).
  - 1/(1 − x), 1/(1 + x): R = 1, interval (−1, 1).
  - ln(1 + x): R = 1, interval (−1, 1].
  - arctan x: R = 1, interval [−1, 1].
  - arcsin x: R = 1, interval [−1, 1].
  - (1 + x)^α: R = 1 (for α not a non-negative integer), interval depends on
    α (endpoints analyzed via the alternating series test or the p-test).
  - tan x: R = π/2, interval (−π/2, π/2).
  - sec x: R = π/2, interval (−π/2, π/2).

THE GEOMETRIC REASON FOR FINITE R

  For functions with singularities in the complex plane (e.g., 1/(1 − x) has
  a pole at x = 1; tan x has poles at ±π/2; arctan x has branch points at
  ±i), the radius of convergence equals the distance from 0 to the nearest
  singularity. This is a general phenomenon (the Cauchy–Hadamard theorem in
  complex analysis): the power series of a function cannot extend beyond the
  nearest complex singularity.

THE RATIO TEST IN PRACTICE

  For a series Σ cₙ xⁿ, compute

    L = lim_{n→∞} |c_{n+1}/cₙ|.

  Then R = 1/L (with R = ∞ if L = 0, R = 0 if L = ∞). For series with missing
  powers (e.g., sin x with only odd powers), use the general-term ratio and
  remember that the missing coefficients are 0.

  EXAMPLE: sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!.

    |a_{n+1}/aₙ| = |x|² / ((2n+3)(2n+2)) → 0 as n → ∞, for any fixed x.
    So L = 0, R = ∞. ✓

  EXAMPLE: ln(1 + x) = Σ (−1)^{n−1} xⁿ/n.

    |a_{n+1}/aₙ| = (n/(n+1))|x| → |x|.
    So L = |x|; convergence for |x| < 1, R = 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. ENDPOINT ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The radius R gives the open interval (−R, R) of convergence. The endpoints
x = ±R need separate testing.

THE GEOMETRIC SERIES

  1/(1 − x) = Σ xⁿ, R = 1.

  - x = 1: Σ 1 = ∞ (diverges).
  - x = −1: Σ (−1)ⁿ oscillates (diverges).

  Interval: (−1, 1). ✓

THE LOGARITHM SERIES

  ln(1 + x) = Σ (−1)^{n−1} xⁿ/n, R = 1.

  - x = 1: Σ (−1)^{n−1}/n (alternating harmonic) CONVERGES to ln 2.
  - x = −1: Σ (−1)^{n−1}(−1)ⁿ/n = −Σ 1/n (harmonic) DIVERGES.

  Interval: (−1, 1]. ✓

THE ARCTANGENT SERIES

  arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1), R = 1.

  - x = 1: Σ (−1)ⁿ/(2n+1) = π/4 (alternating) CONVERGES.
  - x = −1: converges (to −π/4) by the alternating series test.

  Interval: [−1, 1]. ✓

THE ARCSINE SERIES

  arcsin x = Σ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1), R = 1.

  - x = 1: Σ C(2n,n)/4ⁿ · 1/(2n+1) = arcsin 1 = π/2, CONVERGES.
  - x = −1: converges to −π/2.

  Interval: [−1, 1]. ✓

THE BINOMIAL SERIES (1 + x)^α

  R = 1 (for α not a non-negative integer). Endpoint analysis depends on α:

  - α > 0: converges at x = 1 and x = −1 (both endpoints) except when α is
    a positive integer, in which case the series terminates (no endpoints).
  - −1 < α < 0: converges at x = 1 (conditionally), diverges at x = −1.
  - α ≤ −1: diverges at both endpoints.

  (The endpoint tests use the p-test and the alternating series test.)

THE GENERAL PRINCIPLE

  The endpoint behavior is decided by the specific series at x = ±R. The
  radius R itself does not tell you whether the endpoints converge. Always
  test x = R and x = −R separately using comparison, p-test, alternating
  series test, or absolute convergence.

THE ABEL THEOREM (ENDPOINT CONTINUITY)

  If the Maclaurin series converges at an endpoint x = R (or x = −R), then
  the sum of the series equals the limit of the function as x approaches that
  endpoint from inside the interval. For example, the arctan series at x = 1
  converges to π/4 = lim_{x→1⁻} arctan x = arctan 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE MACLAURIN SERIES AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Maclaurin series are a standard tool for solving linear differential equations
with variable coefficients, and they explain why the elementary functions
have the series they do.

THE EXPONENTIAL

  The function y = eˣ satisfies y′ = y with y(0) = 1. Suppose
  y = Σ cₙ xⁿ. Then y′ = Σ n cₙ xⁿ⁻¹ = Σ (n+1) c_{n+1} xⁿ. Setting y′ = y
  gives (n+1) c_{n+1} = cₙ, i.e., c_{n+1} = cₙ/(n+1). With c₀ = 1, this
  gives cₙ = 1/n!. So eˣ = Σ xⁿ/n!. ✓

THE SINE AND COSINE

  The function y = sin x satisfies y″ = −y with y(0) = 0, y′(0) = 1.
  Substituting y = Σ cₙ xⁿ gives the recursion (n+2)(n+1) c_{n+2} = −cₙ, which
  with c₀ = 0, c₁ = 1 gives the odd-power alternating series. Similarly cos x
  satisfies y″ = −y with y(0) = 1, y′(0) = 0, giving the even-power
  alternating series.

THE HYPERBOLIC FUNCTIONS

  sinh x and cosh x satisfy y″ = y with the corresponding initial conditions,
  giving the all-positive odd/even power series.

THE BESSEL FUNCTIONS AND BEYOND

  The method of power-series solutions (Frobenius method) is the standard
  technique for linear ODEs with variable coefficients. It produces special
  functions (Bessel, Legendre, Hermite, Laguerre) as power series whose
  coefficients satisfy recursions derived from the ODE. The Maclaurin series
  is the a = 0 special case.

THE PRACTICAL SIGNIFICANCE

  Power-series solutions of ODEs are the basis of:
  - the exact solutions of the classical special-function equations;
  - perturbation theory in physics;
  - the numerical solution of ODEs (truncated series);
  - the definition of new special functions (via their series).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE MACLAURIN SERIES AND EULER'S FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series of eˣ, sin x, and cos x combine into Euler's formula.

EULER'S FORMULA

  For real x,

    e^{ix} = cos x + i sin x,

  where i = √(−1).

DERIVATION VIA SERIES

  e^{ix} = Σ (ix)ⁿ/n! = Σ iⁿ xⁿ/n!.

  Separate into even and odd powers:

    Even powers (n = 2k): i^{2k} = (−1)^k, giving
      Σ (−1)^k x^{2k}/(2k)! = cos x.

    Odd powers (n = 2k+1): i^{2k+1} = i(−1)^k, giving
      i Σ (−1)^k x^{2k+1}/(2k+1)! = i sin x.

  Hence e^{ix} = cos x + i sin x. ✓

THE CONSEQUENCES

  - e^{iπ} = −1 (Euler's identity), by setting x = π.
  - e^{ix} is the complex exponential, whose modulus is 1 and whose argument
    is x.
  - The trigonometric and exponential series are three "slices" of the single
    complex exponential series.

THE UNIFICATION

  The three real series eˣ, sin x, cos x are, in the complex domain, the
  even/odd real/imaginary parts of one series e^z = Σ zⁿ/n!. This is why the
  three series have such closely related structures (the same factorial
  denominators, the same alternating signs, the periodic derivative behavior).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE MACLAURIN SERIES AND THE TAYLOR SERIES RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series is the Taylor series with a = 0. A Taylor series
centered at a general point a can be "translated" to a Maclaurin series by
substituting u = x − a.

THE TRANSLATION

  If f has the Taylor series

    f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ

  centered at a, then the function g(u) = f(u + a) has the Maclaurin series

    g(u) = Σ f⁽ⁿ⁾(a)/n! · uⁿ.

  So the Taylor series of f at a is the Maclaurin series of the shifted
  function g(u) = f(a + u).

EXAMPLE

  The Taylor series of eˣ at a = 1 is

    eˣ = e + e(x − 1) + e/2! · (x − 1)² + e/3! · (x − 1)³ + ...

  because f⁽ⁿ⁾(1) = e for all n. This is the Maclaurin series of g(u) = e^{1+u}
  = e·e^u with u = x − 1.

WHY THE RELATIONSHIP MATTERS

  - Maclaurin series are the special case a = 0; the same formula
    f⁽ⁿ⁾(a)/n! · (x − a)ⁿ covers both.
  - Problems at a ≠ 0 are reduced to Maclaurin problems by shifting the
    variable.
  - The convergence theory (radius, endpoints, remainder) is identical, with
    the interval centered at a for the general Taylor series and at 0 for the
    Maclaurin series.

THE CHOICE OF CENTER

  For a given function, the Taylor series at different centers have different
  intervals of convergence (bounded by the nearest singularity to the center)
  and different approximation behavior. The Maclaurin series (center 0) is the
  natural choice when the function is well-behaved at 0 and the approximation
  is needed near 0; a different center is chosen when the approximation is
  needed elsewhere or when the nearest singularity to 0 limits the interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMMON MACLAURIN SERIES DERIVATION SHORTCUTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rather than computing derivatives at 0 for every function, use the following
"chain of generation" from the geometric series and the exponential series.

FROM THE GEOMETRIC SERIES 1/(1 − x) = Σ xⁿ (|x| < 1):

  - Replace x by −x:  1/(1 + x) = Σ (−1)ⁿ xⁿ.
  - Replace x by x²:  1/(1 − x²) = Σ x^{2n}.
  - Replace x by −x²: 1/(1 + x²) = Σ (−1)ⁿ x^{2n}.
  - Replace x by 2x:  1/(1 − 2x) = Σ 2ⁿ xⁿ, |x| < 1/2.
  - Integrate:        −ln(1 − x) = Σ xⁿ/n, |x| ≤ 1 (x ≠ 1).
  - Integrate 1/(1 + x): ln(1 + x) = Σ (−1)^{n−1} xⁿ/n.
  - Integrate 1/(1 + x²): arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1).
  - Differentiate:    1/(1 − x)² = Σ n xⁿ⁻¹.
  - Multiply by x:    x/(1 − x)² = Σ n xⁿ.

FROM THE EXPONENTIAL SERIES eˣ = Σ xⁿ/n! (all x):

  - Replace x by −x:  e^{−x} = Σ (−1)ⁿ xⁿ/n!.
  - Replace x by kx:  e^{kx} = Σ kⁿ xⁿ/n!.
  - Replace x by x²:  e^{x²} = Σ x^{2n}/n!.
  - Replace x by −x²: e^{−x²} = Σ (−1)ⁿ x^{2n}/n!.
  - Add and subtract e^{ix} and e^{−ix} (complex): get cos x and sin x.
  - Add and subtract eˣ and e^{−x}: get cosh x and sinh x.
  - Integrate:        ∫₀ˣ e^{−t²} dt = Σ (−1)ⁿ x^{2n+1}/[(2n+1) n!].
  - Differentiate e^{x²}/...: get series for 2x e^{x²}, etc.

FROM THE BINOMIAL SERIES (1 + x)^α = Σ C(α, n) xⁿ (|x| < 1):

  - α = −1:   1/(1 + x) = Σ (−1)ⁿ xⁿ.
  - α = 1/2:  √(1 + x) = Σ C(1/2, n) xⁿ.
  - α = −1/2: 1/√(1 + x) = Σ C(−1/2, n) xⁿ.
  - Replace x by −x² with α = −1/2: 1/√(1 − x²) = Σ C(2n, n)/4ⁿ x^{2n}.
  - Integrate the last: arcsin x = Σ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1).
  - Replace x by −x² with α = −1/2, integrate: arccos series (or use
    arcsin).

FROM THE TRIGONOMETRIC SERIES:

  - Differentiate sin: get cos.
  - Differentiate cos: get −sin.
  - Integrate sin: get 1 − cos x (adjusted constant).
  - Integrate cos: get sin x.
  - Divide sin by cos: get tan x series.
  - 1/cos: get sec x series.
  - 1/sin: get csc x series (careful at 0: csc has a pole, so the series is
    in powers of x after factoring 1/x, not a Maclaurin series at 0).

THE PRACTICAL ADVICE

  Master the two "generators" (the geometric series and the exponential
  series) and the binomial series. Nearly every Maclaurin series you will
  encounter in Calculus 2 and in applications can be obtained from these by
  substitution, integration, differentiation, or algebra. Use the derivative
  method (Sections 6–13) when you need to derive a series from first
  principles or when the manipulation route is unclear; use the manipulation
  method (Section 18) for speed and insight.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. APPLICATIONS OF MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NUMERICAL EVALUATION OF FUNCTIONS

  - Calculators and libraries compute sin, cos, eˣ, ln, etc. via truncated
    Maclaurin (or Chebyshev/Taylor) series with argument reduction.
  - The approximation error is controlled by the Lagrange remainder or the
    alternating series remainder.

APPROXIMATION AND ESTIMATION

  - For small x, sin x ≈ x, cos x ≈ 1 − x²/2, eˣ ≈ 1 + x, ln(1 + x) ≈ x, etc.
  - These "first-term" approximations are ubiquitous in physics, engineering,
    and numerical analysis (small-angle approximation, linearization,
    perturbation theory).

LIMITS AND L'HÔPITAL'S RULE

  - Maclaurin series resolve indeterminate forms like 0/0 and ∞/∞ when
    L'Hôpital's rule is impractical or repetitive. For example,
    lim_{x→0} (sin x − x)/x³ = −1/6 (from the series).

EVALUATION OF DEFINITE INTEGRALS

  - Integrals with no elementary antiderivative (∫₀ˣ e^{−t²} dt, ∫₀ˣ sin(t)/t
    dt, ∫₀ˣ cos(t²) dt, ∫₀ˣ √(1 + t⁴) dt) are evaluated by integrating the
    Maclaurin series term by term.
  - This is the standard method for computing the error function, the sine
    integral, and the Fresnel integrals.

SOLVING DIFFERENTIAL EQUATIONS

  - Power-series solutions of linear ODEs (Frobenius method) are a principal
    application. The Maclaurin series is the simplest case (ordinary point).
  - Special functions (Bessel, Legendre, Hermite, Laguerre) arise from such
    ODEs and are defined by their series.

ANALYZING CONVERGENCE AND ASYMPTOTICS

  - The leading terms of a Maclaurin series give the asymptotic behavior of
    f(x) as x → 0 ("f(x) ~ x for sin x" means sin x/x → 1).
  - Comparing series coefficients gives inequalities and identities among
    functions.

COMPLEX ANALYSIS

  - The complex exponential e^z, the trigonometric functions, and the
    analytic continuation of real functions are all defined via Maclaurin
    series.
  - Euler's formula and the entire theory of complex power series rest on the
    Maclaurin series of e^z, sin z, cos z.

PHYSICS

  - Small-oscillation approximations (pendulum period, simple harmonic
    motion), the binomial approximation (1 + x)^α ≈ 1 + αx for small x,
    exponential-decay linearizations, and perturbative expansions in quantum
    mechanics and field theory all use Maclaurin series.

PROBABILITY AND STATISTICS

  - Moment generating functions M(t) = E[e^{tX}] are expanded via the
    Maclaurin series e^{tX} = Σ (tX)ⁿ/n!, giving M(t) = Σ E[Xⁿ] tⁿ/n!.
  - Cumulants, characteristic functions, and Edgeworth expansions are built
    on this series.

ANALYTIC NUMBER THEORY (ADVANCED)

  - Generating functions for arithmetic functions, the Taylor coefficients of
    the Riemann zeta function, and the local expansions of L-functions all
    involve Maclaurin/Taylor series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MACLAURIN SERIES

    f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

  EXPANDED FORM

    f(x) = f(0) + f′(0) x + f″(0)/2! · x² + f‴(0)/3! · x³ + ...

  COEFFICIENT OF xⁿ

    cₙ = f⁽ⁿ⁾(0)/n!.

  LAGRANGE REMAINDER

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · xⁿ⁺¹   for some c between 0 and x.

  ERROR BOUND

    |Rₙ(x)| ≤ M/(n + 1)! · |x|ⁿ⁺¹,   where |f⁽ⁿ⁺¹⁾(c)| ≤ M.

  MACLAURIN POLYNOMIAL

    Pₙ(x) = Σ_{k=0}^n f⁽ᵏ⁾(0)/k! · xᵏ.

  CONVERGENCE CRITERION

    The series converges to f(x) on an interval iff Rₙ(x) → 0 there.

  RADIUS OF CONVERGENCE

    R = 1/limsup |cₙ|^{1/n} = 1/L, where L = lim |c_{n+1}/cₙ| (if finite).

  STANDARD SERIES

    eˣ = Σ xⁿ/n!                        (all x)
    sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!    (all x)
    cos x = Σ (−1)ⁿ x^{2n}/(2n)!        (all x)
    1/(1 − x) = Σ xⁿ                    (|x| < 1)
    1/(1 + x) = Σ (−1)ⁿ xⁿ              (|x| < 1)
    ln(1 + x) = Σ (−1)^{n−1} xⁿ/n       (−1 < x ≤ 1)
    arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1)  (−1 ≤ x ≤ 1)
    arcsin x = Σ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1)  (−1 ≤ x ≤ 1)
    sinh x = Σ x^{2n+1}/(2n+1)!         (all x)
    cosh x = Σ x^{2n}/(2n)!             (all x)
    (1 + x)^α = Σ C(α, n) xⁿ            (|x| < 1 for α not a non-negative
                                          integer)

  GENERATION TECHNIQUES

    Substitution (x → ax, x → x², x → −x, etc.)
    Differentiation (term by term)
    Integration (term by term)
    Multiplication, division (series algebra)

  EULER'S FORMULA (from series)

    e^{ix} = cos x + i sin x.

  ENDPOINT ANALYSIS

    R gives (−R, R); endpoints checked separately by alternating series test,
    p-test, or comparison; Abel's theorem for convergent endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING TO DIVIDE BY n!.
     The coefficient is f⁽ⁿ⁾(0)/n!, NOT f⁽ⁿ⁾(0). Omitting the factorial is the
     most common error (it turns eˣ into 1 + x + x² + ..., the geometric
     series).

  2. FORGETTING TO EVALUATE THE DERIVATIVES AT 0.
     The coefficients use f⁽ⁿ⁾(0), not f⁽ⁿ⁾(x). Evaluating at a general x
     gives the Taylor series (with a general center), not the Maclaurin
     series.

  3. USING THE DERIVATIVE AT THE WRONG POINT.
     For a Maclaurin series, the center is a = 0. If the problem asks for the
     series "at x = 2", that is a Taylor series centered at 2, not a Maclaurin
     series.

  4. CONFUSING MACLAURIN AND TAYLOR SERIES.
     Maclaurin = Taylor with a = 0. Every Maclaurin series is a Taylor series,
     but the converse is false. Be clear about which is needed.

  5. WRONG FACTORIAL INDEX IN THE SIGMA NOTATION.
     In Σ f⁽ⁿ⁾(0)/n! · xⁿ, the summation starts at n = 0 (the constant term
     uses 0! = 1). Starting at n = 1 loses the constant term; starting at
     n = 2 loses the linear term.

  6. FORGETTING 0! = 1.
     The n = 0 term is f(0)/0! · x⁰ = f(0). Using "0! = 0" would wrongly
     vanish the constant term.

  7. MISCOMPUTING HIGHER DERIVATIVES.
     A single differentiation error propagates through the entire series. For
     functions like ln(1 + x) or arctan x, the derivatives get more
     complicated; careful tabulation and pattern recognition are essential.

  8. MISIDENTIFYING THE PATTERN IN THE COEFFICIENTS.
     The signs, parities, and factorials must be correctly identified. For
     sin x, the pattern is (−1)ⁿ x^{2n+1}/(2n+1)!; writing x^{2n+1}/(2n+1)!
     (missing the sign) gives a divergent series at x = 1 (Σ 1/(2n+1) is
     divergent), which cannot equal sin 1.

  9. WRONG INTERVAL OF CONVERGENCE.
     The radius R comes from the ratio or root test on the coefficients. A
     common error is to take R as the interval itself, forgetting that the
     interval is (−R, R) (or with endpoints included if they converge).

  10. FORGETTING THE ENDPOINT ANALYSIS.
      The radius gives (−R, R); the endpoints x = ±R must be checked
      separately. For example, ln(1 + x) converges at x = 1 (alternating
      harmonic) but not at x = −1 (harmonic), giving (−1, 1].

  11. ASSUMING THE SERIES CONVERGES TO THE FUNCTION ON ITS INTERVAL.
      For standard functions, the Maclaurin series converges to f(x) on the
      interval of convergence (the remainder tends to 0). But there are
      functions (e.g., e^{−1/x²} at x = 0) whose Maclaurin series is 0 but
      which are nonzero elsewhere; the series does not represent the function
      away from 0. "Taylor series convergent" and "Taylor series equal to f"
      are different facts.

  12. FORGETTING THE CONSTANT OF INTEGRATION WHEN GENERATING SERIES.
      Integrating 1/(1 + x) gives ln(1 + x) + C; matching at x = 0 fixes
      C = 0. Forgetting the matching can leave a spurious constant.

  13. MIS-SHIFTING THE INDEX WHEN INTEGRATING/DERIVATING SERIES.
      When integrating Σ xⁿ, the result is Σ xⁿ⁺¹/(n+1), which is
      Σ_{n=1}^∞ xⁿ/n after the index shift. Reindexing the general term must
      be done consistently.

  14. WRONG SIGN WHEN SUBSTITUTING −x.
      Replacing x by −x flips the sign of the odd-power terms. The result is
      the "alternating" version. For example, 1/(1 + x) = Σ (−1)ⁿ xⁿ, not
      Σ xⁿ with a plus sign.

  15. FORGETTING THE INTERVAL ADJUSTMENT UNDER SUBSTITUTION.
      When replacing x by 2x, the radius is divided by 2 (from |x| < 1 to
      |x| < 1/2). Failing to adjust the interval gives the wrong domain of
      validity.

  16. MISUSING THE LAGRANGE REMAINDER.
      The remainder is f⁽ⁿ⁺¹⁾(c)/(n+1)! · xⁿ⁺¹ with c BETWEEN 0 and x (not
      at 0, not at x). Bounding |f⁽ⁿ⁺¹⁾(c)| over the interval gives the error
      bound. Using the derivative at 0 (instead of a bound over the interval)
      is incorrect.

  17. FORGETTING THE ALTERNATING SERIES REMAINDER IS OFTEN SHARPER.
      For alternating series, the error is at most the first omitted term,
      which is often easier and tighter than the Lagrange bound.

  18. CONFUSING THE MACLAURIN POLYNOMIAL WITH THE SERIES.
      Pₙ(x) is a finite polynomial (the truncation); the series is the limit
      of the Pₙ. The series is "infinite"; Pₙ is finite.

  19. THINKING THE MACLAURIN SERIES ALWAYS EXISTS.
      The Maclaurin series exists only if f is infinitely differentiable at
      0. Functions with a discontinuity or a non-differentiable kink at 0
      (e.g., |x|, √x) do not have a Maclaurin series at 0.

  20. MISCOMPUTING THE COEFFICIENT f⁽ⁿ⁾(0)/n! FOR FACTORIAL-DERIVATIVE
      FUNCTIONS.
      For ln(1 + x), the n-th derivative at 0 is (−1)^{n−1}(n − 1)!; dividing
      by n! gives (−1)^{n−1}/n. A common error is to write (−1)^{n−1}(n − 1)!
      without dividing by n!, or to simplify incorrectly.

  21. FORGETTING THE BINOMIAL COEFFICIENT IN THE BINOMIAL SERIES.
      (1 + x)^α = Σ C(α, n) xⁿ, where C(α, n) = α(α − 1)···(α − n + 1)/n!.
      For non-integer α, the coefficient is not a standard binomial
      coefficient but the generalized one; forgetting the denominator n!
      gives wrong coefficients.

  22. USING THE RATIO TEST ON A SERIES WITH MISSING POWERS.
      For sin x (only odd powers), the ratio test applied to consecutive
      nonzero terms uses |x|²/((2n+3)(2n+2)), not |x|·(something). A careless
      application can give the wrong radius.

  23. FORGETTING THAT SOME SERIES ARE ONLY VALID FOR |x| < R.
      For 1/(1 − x) = Σ xⁿ, the representation is valid only for |x| < 1.
      Evaluating at x = 2 (which is outside) gives a divergent series,
      not the function value 1/(1 − 2) = −1.

  24. CONFUSING THE DERIVATIVE-METHOD AND THE KNOWN-SERIES METHOD.
      The derivative method gives the series from the definition; the
      known-series method gives it from manipulation. Using the wrong
      coefficient (e.g., from a known series applied to the wrong argument)
      gives an incorrect result. Always check the argument and the interval.

  25. ASSUMING THE SERIES TERMINATES.
      For non-polynomial functions, the Maclaurin series is infinite. Only
      polynomials have terminating Maclaurin series (the series is the
      polynomial itself).

  26. IGNORING THE RADIUS OF CONVERGENCE IN NUMERICAL APPROXIMATION.
      For |x| > R, the series diverges and cannot be used for approximation.
      For |x| close to R, the convergence is slow (many terms needed).
      Always check that the approximation point is inside the interval of
      convergence, preferably well inside.

  27. MISUSING EULER'S FORMULA OR THE COMPLEX SERIES.
      e^{ix} = cos x + i sin x requires the series of e^z, cos z, sin z in
      the complex domain. Treating e^{ix} as a real power series without
      acknowledging the complex variable is a conceptual error.

  28. FORGETTING THE SPECIAL CASE OF THE GEOMETRIC SERIES AT x = 0.
      1/(1 − x) = Σ xⁿ has all terms = 1 at x = 0: 1/(1 − 0) = 1 = 1 + 0 + 0
      + ... ✓ (Only the constant term contributes at x = 0.)

  29. CONFUSING THE MACLAURIN SERIES OF sin x WITH THE SINC FUNCTION.
      sin x / x = 1 − x²/6 + x⁴/120 − ... is the series of the sinc function,
      obtained by dividing the sin x series by x. It is NOT the Maclaurin
      series of sin x (which has a factor x).

  30. TREATING SERIES WITH A POLE AT 0 AS MACLAURIN SERIES.
      Functions like tan x, sec x, csc x, cot x, 1/x, ln x have singularities
      at 0 and NO Maclaurin series (in the standard sense). tan x and sec x
      do have Maclaurin series (they are analytic at 0: tan 0 = 0, sec 0 = 1),
      but csc x, cot x, and 1/x have poles at 0 and require Laurent series
      (with negative powers) or shifted expansions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the Maclaurin series of f(x) = e^{3x}.
     Solution: Replace x with 3x in eˣ = Σ xⁿ/n!:
     e^{3x} = Σ (3x)ⁿ/n! = Σ 3ⁿ xⁿ/n!. R = ∞.

  2. Find the Maclaurin series of f(x) = e^{−x}.
     Solution: Replace x with −x in eˣ: e^{−x} = Σ (−1)ⁿ xⁿ/n!. R = ∞.

  3. Find the Maclaurin series of f(x) = e^{x²}.
     Solution: Replace x with x²: e^{x²} = Σ x^{2n}/n!. R = ∞.

  4. Find the Maclaurin series of f(x) = e^{−x²}.
     Solution: Replace x with −x²: e^{−x²} = Σ (−1)ⁿ x^{2n}/n!. R = ∞.

  5. Find the Maclaurin series of sin(2x).
     Solution: Replace x with 2x in sin x: sin(2x) = Σ (−1)ⁿ (2x)^{2n+1}/
     (2n+1)! = Σ (−1)ⁿ 2^{2n+1} x^{2n+1}/(2n+1)!. R = ∞.

  6. Find the Maclaurin series of cos(3x).
     Solution: cos(3x) = Σ (−1)ⁿ (3x)^{2n}/(2n)! = Σ (−1)ⁿ 3^{2n} x^{2n}/
     (2n)!. R = ∞.

  7. Find the Maclaurin series of 1/(1 − 4x).
     Solution: Geometric with r = 4x: Σ (4x)ⁿ = Σ 4ⁿ xⁿ, |4x| < 1, i.e.,
     |x| < 1/4. R = 1/4.

  8. Find the Maclaurin series of 1/(1 + x²).
     Solution: Geometric with r = −x²: Σ (−x²)ⁿ = Σ (−1)ⁿ x^{2n}, |x| < 1.
     R = 1.

  9. Find the Maclaurin series of ln(1 − x).
     Solution: Replace x with −x in ln(1 + x) = Σ (−1)^{n−1} xⁿ/n:
     ln(1 − x) = Σ (−1)^{n−1}(−x)ⁿ/n = −Σ xⁿ/n. Valid for −1 ≤ x < 1.

  10. Find the Maclaurin series of ln(1 + 2x).
      Solution: Replace x with 2x: Σ (−1)^{n−1} (2x)ⁿ/n = Σ (−1)^{n−1} 2ⁿ
      xⁿ/n. Valid for |2x| ≤ 1, i.e., |x| ≤ 1/2 (x ≠ −1/2 for the left
      endpoint divergence? Check: at x = −1/2, the series becomes
      −Σ 2ⁿ/2ⁿ/n = −Σ 1/n, harmonic, diverges; at x = 1/2, the series is
      Σ (−1)^{n−1}/n = ln 2, converges). Interval (−1/2, 1/2].

  11. Find the Maclaurin series of x·eˣ.
      Solution: Multiply Σ xⁿ/n! by x: Σ xⁿ⁺¹/n! = Σ_{n=1}^∞ xⁿ/(n−1)!.
      R = ∞.

  12. Find the Maclaurin series of x²·sin x.
      Solution: Multiply the sin series by x²: Σ (−1)ⁿ x^{2n+3}/(2n+1)!.
      R = ∞.

  13. Find the Maclaurin series of (eˣ − 1)/x.
      Solution: (Σ xⁿ/n! − 1)/x = Σ_{n=1}^∞ xⁿ⁻¹/n! = Σ_{n=0}^∞ xⁿ/(n+1)!.
      R = ∞.

  14. Find the Maclaurin series of sin(x)/x.
      Solution: Σ (−1)ⁿ x^{2n}/(2n+1)!. R = ∞.

  15. Find the Maclaurin series of ∫₀ˣ e^{−t²} dt.
      Solution: e^{−t²} = Σ (−1)ⁿ t^{2n}/n!; integrate term by term:
      Σ (−1)ⁿ x^{2n+1}/[(2n+1) n!]. R = ∞.

  16. Find the Maclaurin series of ∫₀ˣ sin(t)/t dt.
      Solution: sin(t)/t = Σ (−1)ⁿ t^{2n}/(2n+1)!; integrate:
      Σ (−1)ⁿ x^{2n+1}/[(2n+1)(2n+1)!]. R = ∞.

  17. Find the Maclaurin series of cos(√x).
      Solution: cos(√x) = Σ (−1)ⁿ (√x)^{2n}/(2n)! = Σ (−1)ⁿ xⁿ/(2n)!.
      Valid for all x ≥ 0 (as a power series in x, R = ∞).

  18. Find the Maclaurin series of e^{x}·sin x (first four nonzero terms).
      Solution: eˣ = 1 + x + x²/2 + x³/6 + ...; sin x = x − x³/6 + ...
      Multiply (to x⁴): x + x² + (1/2 − 1/6) x³ + (1/6 − 1/6) x⁴ + ...
      = x + x² + (1/3)x³ + 0·x⁴ + ...
      Higher terms: the product series continues with higher-order terms.

  19. Find the Maclaurin series of tan x (first three nonzero terms).
      Solution: Series division sin x / cos x:
      tan x = x + x³/3 + 2x⁵/15 + ...
      (Section 18 worked example.)

  20. Find the Maclaurin series of sec x (first three nonzero terms).
      Solution: 1/cos x, series division:
      sec x = 1 + x²/2 + 5x⁴/24 + ...
      R = π/2.

  21. Find the Maclaurin series of sinh x.
      Solution: sinh x = (eˣ − e^{−x})/2 = Σ x^{2n+1}/(2n+1)!. R = ∞.

  22. Find the Maclaurin series of cosh x.
      Solution: cosh x = (eˣ + e^{−x})/2 = Σ x^{2n}/(2n)!. R = ∞.

  23. Find the Maclaurin series of tanh x (first three nonzero terms).
      Solution: sinh x / cosh x:
      tanh x = (x + x³/6 + x⁵/120 + ...)/(1 + x²/2 + x⁴/24 + ...)
      = x − x³/3 + 2x⁵/15 − ... (alternating).

  24. Find the Maclaurin series of arcsin x (first three nonzero terms).
      Solution: arcsin x = x + x³/6 + 3x⁵/40 + ...
      From the binomial series of 1/√(1 − x²) integrated term by term.

  25. Find the Maclaurin series of arccos x (first terms).
      Solution: arccos x = π/2 − arcsin x = π/2 − x − x³/6 − 3x⁵/40 − ...
      (The constant π/2 appears because arccos 0 = π/2.)

  26. Find the Maclaurin polynomial of degree 4 for f(x) = eˣ.
      Solution: P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24.

  27. Find the Maclaurin polynomial of degree 5 for sin x.
      Solution: P₅(x) = x − x³/6 + x⁵/120.

  28. Estimate e^{0.1} using the degree-4 Maclaurin polynomial.
      Solution: P₄(0.1) = 1 + 0.1 + 0.005 + 0.00016667 + 0.00000417
      ≈ 1.1051708. The error bound: |R₄(0.1)| ≤ e^{0.1}·0.1⁵/120 ≈
      1.105·10^{−5}/120 ≈ 9.2 × 10^{−8}. So P₄(0.1) is accurate to about
      7 decimal places. ✓

  29. Estimate cos(0.2) using the degree-4 Maclaurin polynomial.
      Solution: P₄(0.2) = 1 − 0.04/2 + 0.0016/24 = 1 − 0.02 + 0.0000667
      = 0.9800667. Exact cos(0.2) ≈ 0.9800666. ✓

  30. Estimate the error in approximating sin(1) by x − x³/6 + x⁵/120.
      Solution: The next term is x⁷/5040, so the alternating series bound gives
      |R| ≤ 1/5040 ≈ 0.000198. (The Lagrange bound with f⁽⁷⁾(c) = −cos c
      gives |R| ≤ 1/5040 as well, since |cos c| ≤ 1.)

  31. Find the radius of convergence of Σ xⁿ/(n!).
      Solution: Ratio test: |a_{n+1}/aₙ| = |x|/(n+1) → 0 for all x, so
      R = ∞.

  32. Find the radius of convergence of Σ xⁿ/n.
      Solution: Ratio test: |a_{n+1}/aₙ| = n/(n+1) · |x| → |x|. Convergence
      for |x| < 1, R = 1. Endpoints: x = 1 (harmonic, diverges), x = −1
      (alternating harmonic, converges). Interval [−1, 1).

  33. Find the radius of convergence of Σ n! xⁿ.
      Solution: Ratio test: |a_{n+1}/aₙ| = (n+1)|x| → ∞ for x ≠ 0. So
      R = 0: converges only at x = 0.

  34. Find the radius of convergence of Σ x^{2n}/n!.
      Solution: Terms x^{2n}/n!: ratio = |x|²/(n+1) → 0 for all x. R = ∞.

  35. Find the radius of convergence of Σ xⁿ/2ⁿ.
      Solution: Geometric with r = x/2. Converges for |x/2| < 1, i.e.,
      |x| < 2. R = 2.

  36. Find the interval of convergence of Σ (−1)ⁿ xⁿ/n.
      Solution: This is the ln(1 + x) series. R = 1. At x = 1: Σ (−1)ⁿ/n =
      −ln 2 converges. At x = −1: Σ 1/n diverges. Interval (−1, 1].

  37. Find the interval of convergence of Σ xⁿ/n².
      Solution: R = 1. At x = 1: Σ 1/n² (p-series p = 2) converges. At
      x = −1: Σ (−1)ⁿ/n² converges absolutely. Interval [−1, 1].

  38. Find the interval of convergence of Σ xⁿ/n!.
      Solution: R = ∞. Interval (−∞, ∞).

  39. Use the Maclaurin series to evaluate lim_{x→0} (sin x − x)/x³.
      Solution: sin x − x = −x³/6 + x⁵/120 − ...; dividing by x³:
      −1/6 + x²/120 − ...; as x → 0, limit = −1/6. ✓

  40. Use the Maclaurin series to evaluate lim_{x→0} (1 − cos x)/x².
      Solution: 1 − cos x = x²/2 − x⁴/24 + ...; dividing by x²: 1/2 − x²/24
      + ...; limit = 1/2. ✓

  41. Use the Maclaurin series to evaluate lim_{x→0} (eˣ − 1 − x)/x².
      Solution: eˣ − 1 − x = x²/2 + x³/6 + ...; dividing by x²: 1/2 + x/6 +
      ...; limit = 1/2. ✓

  42. Find the Maclaurin series of f(x) = ln((1 + x)/(1 − x)).
      Solution: ln(1 + x) − ln(1 − x) = [Σ (−1)^{n−1} xⁿ/n] − [−Σ xⁿ/n]
      = 2 Σ_{n odd} xⁿ/n = 2(x + x³/3 + x⁵/5 + ...). R = 1. Interval
      (−1, 1) (both endpoints diverge for the combined series? Check: at
      x = 1, ln((1+1)/(1−1)) = ln(∞), diverges; at x = −1, ln(0/2) = ln 0,
      diverges. Interval (−1, 1)).

  43. Find the Maclaurin series of f(x) = x/(1 − x²).
      Solution: x·Σ x^{2n} = Σ x^{2n+1}. R = 1.

  44. Find the Maclaurin series of f(x) = (1 − x)^{−2}.
      Solution: Differentiate 1/(1 − x) = Σ xⁿ: 1/(1 − x)² = Σ n xⁿ⁻¹.
      Then (1 − x)^{−2} = Σ_{n=1}^∞ n xⁿ⁻¹ = Σ_{n=0}^∞ (n+1) xⁿ. R = 1.

  45. Find the Maclaurin series of f(x) = √(1 + x) (first four nonzero terms).
      Solution: Binomial with α = 1/2:
      √(1 + x) = 1 + (1/2)x − (1/8)x² + (1/16)x³ − (5/128)x⁴ + ...
      R = 1; converges at x = 1 and x = −1 (check: at x = 1, Σ C(1/2,n)
      converges to √2).

  46. Find the Maclaurin series of f(x) = 1/√(1 − x²).
      Solution: Binomial (1 − x²)^{−1/2} = Σ C(2n,n)/4ⁿ · x^{2n}.
      R = 1.

  47. Find the Maclaurin series of arcsin x by integrating 1/√(1 − x²).
      Solution: ∫₀ˣ Σ C(2n,n)/4ⁿ · t^{2n} dt = Σ C(2n,n)/4ⁿ ·
      x^{2n+1}/(2n+1). R = 1; converges at both endpoints ±1.

  48. Find the first three nonzero terms of the Maclaurin series of
      f(x) = e^{x}·cos x.
      Solution: eˣ = 1 + x + x²/2 + ...; cos x = 1 − x²/2 + ...
      Product: 1 + x + (1/2 − 1/2)x² + (higher) = 1 + x + 0·x² + ...
      Let me redo carefully. eˣ·cos x = eˣ · (1 − x²/2 + x⁴/24 − ...)
      = (1 + x + x²/2 + x³/6 + ...)(1 − x²/2 + x⁴/24 − ...)
      To x⁴: 1 + x + (1/2 − 1/2)x² + (1/6 − 1/2)x³ + (1/24 − 1/4 + 1/24)x⁴
      = 1 + x + 0 − (1/3)x³ + (1/24 − 6/24 + 1/24)x⁴ = 1 + x − x³/3 − x⁴/6 + ...
      Check x⁴: 1/24 (from eˣ x⁴·1) − 1/4 (from eˣ x² · (−x²/2): 1/2·(−1/2)
      = −1/4) + 1/24 (from eˣ 1 · x⁴/24) = 1/24 − 6/24 + 1/24 = −4/24 = −1/6.
      So eˣ cos x = 1 + x − x³/3 − x⁴/6 + ...

  49. Find the Maclaurin series of f(x) = e^{x}·e^{2x} = e^{3x} via
      multiplication, and confirm against the direct formula.
      Solution: eˣ·e^{2x} = e^{3x} = Σ 3ⁿ xⁿ/n! (by multiplication of the two
      series, the coefficients of the product equal 3ⁿ/n!). ✓

  50. Show that the Maclaurin series of f(x) = 1/(1 − x) is the geometric
      series, and find the first four partial sums.
      Solution: 1/(1 − x) = Σ xⁿ. Partial sums:
      P₀ = 1, P₁ = 1 + x, P₂ = 1 + x + x², P₃ = 1 + x + x² + x³.
      Each Pₙ approximates 1/(1 − x) near 0 with error xⁿ⁺¹/(1 − x). ✓

  51. Find the radius of convergence of the Maclaurin series of arctan x².
      Solution: arctan x² = Σ (−1)ⁿ x^{4n+2}/(2n+1). Ratio test on the
      substituted series: the underlying arctan u has R = 1 in u; with
      u = x², convergence for |x²| < 1, i.e., |x| < 1. R = 1.

  52. Find the Maclaurin series of sin(x²).
      Solution: Replace x with x² in sin x: Σ (−1)ⁿ x^{4n+2}/(2n+1)!.
      R = ∞.

  53. Find the Maclaurin series of (1 − cos x)/x².
      Solution: 1 − cos x = x²/2 − x⁴/24 + x⁶/720 − ...; divide by x²:
      1/2 − x²/24 + x⁴/720 − ... R = ∞.

  54. Use the Maclaurin series of ln(1 + x) to estimate ln(1.1) to 5 decimal
      places.
      Solution: ln(1.1) = 0.1 − 0.01/2 + 0.001/3 − 0.0001/4 + 0.00001/5 − ...
      = 0.1 − 0.005 + 0.000333 − 0.000025 + 0.000002 − ...
      ≈ 0.0953102. Exact ln(1.1) ≈ 0.0953102. ✓ (The alternating series
      bound gives |R| ≤ 0.1⁶/6 ≈ 1.67 × 10^{−7} after 5 terms.)

  55. Use the Maclaurin series to approximate ∫₀^{0.5} e^{−x²} dx to 4 decimal
      places.
      Solution: ∫₀^{0.5} e^{−x²} dx = Σ (−1)ⁿ (0.5)^{2n+1}/[(2n+1) n!]
      = 0.5 − (0.5)³/3 + (0.5)⁵/(5·2) − (0.5)⁷/(7·6) + ...
      = 0.5 − 0.041667 + 0.003125 − 0.000155 + ...
      ≈ 0.461281. ✓ (Exact ≈ 0.461281.)

  56. Show that the Maclaurin series of e^{x} at x = 1 (i.e., e) is
      1 + 1 + 1/2 + 1/6 + 1/24 + ..., and compute the first 6 terms.
      Solution: 1 + 1 + 0.5 + 0.166667 + 0.041667 + 0.008333 = 2.716667,
      close to e ≈ 2.71828. Adding more terms improves the accuracy.

  57. Find the Maclaurin series of f(x) = x²/(1 + x).
      Solution: x²·Σ (−1)ⁿ xⁿ = Σ (−1)ⁿ xⁿ⁺². R = 1.

  58. Show that ∫₀¹ sin(x²) dx equals Σ (−1)ⁿ/[ (2n+1)! (4n+3) ].
      Solution: sin(x²) = Σ (−1)ⁿ x^{4n+2}/(2n+1)!; integrate on [0, 1]:
      Σ (−1)ⁿ · 1/((4n+3)(2n+1)!). ✓

  59. Find the Maclaurin series of f(x) = x·cos(x²).
      Solution: x·Σ (−1)ⁿ x^{4n}/(2n)! = Σ (−1)ⁿ x^{4n+1}/(2n)!.
      R = ∞.

  60. Use the Maclaurin series to compute lim_{x→0} (tan x − sin x)/x³.
      Solution: tan x = x + x³/3 + ...; sin x = x − x³/6 + ...
      tan x − sin x = (1/3 + 1/6)x³ + ... = x³/2 + ...
      Dividing by x³: 1/2 + ...; limit = 1/2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Maclaurin series = Taylor series centered at a = 0:
    f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

  EXPANDED FORM
    f(x) = f(0) + f′(0)x + f″(0)/2! x² + f‴(0)/3! x³ + ...

  COEFFICIENT OF xⁿ
    cₙ = f⁽ⁿ⁾(0)/n!.

  MACLAURIN POLYNOMIAL
    Pₙ(x) = Σ_{k=0}^n f⁽ᵏ⁾(0)/k! · xᵏ.

  LAGRANGE REMAINDER
    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · xⁿ⁺¹   (c between 0 and x).

  ERROR BOUND
    |Rₙ(x)| ≤ M/(n+1)! · |x|ⁿ⁺¹   where |f⁽ⁿ⁺¹⁾(c)| ≤ M on the interval.

  ALTERNATING SERIES REMAINDER (often sharper)
    |R_N| ≤ (first omitted term).

  RADIUS OF CONVERGENCE
    R = 1/limsup |cₙ|^{1/n} = 1/lim |c_{n+1}/cₙ| (when finite).

  INTERVAL OF CONVERGENCE
    One of (−R, R), [−R, R), (−R, R], [−R, R]; endpoints tested separately.

  CONVERGENCE CRITERION
    The series converges to f(x) on an interval iff Rₙ(x) → 0 there.

  STANDARD SERIES (memorize)

    eˣ = Σ xⁿ/n!                          (R = ∞)
    sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!      (R = ∞)
    cos x = Σ (−1)ⁿ x^{2n}/(2n)!          (R = ∞)
    sinh x = Σ x^{2n+1}/(2n+1)!           (R = ∞)
    cosh x = Σ x^{2n}/(2n)!               (R = ∞)
    1/(1 − x) = Σ xⁿ                       (R = 1)
    1/(1 + x) = Σ (−1)ⁿ xⁿ                 (R = 1)
    ln(1 + x) = Σ (−1)^{n−1} xⁿ/n          (R = 1, interval (−1, 1])
    arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1)     (R = 1, interval [−1, 1])
    arcsin x = Σ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1)  (R = 1, interval [−1, 1])
    (1 + x)^α = Σ C(α, n) xⁿ               (R = 1 for non-integer α)
    tan x = x + x³/3 + 2x⁵/15 + ...        (R = π/2)
    sec x = 1 + x²/2 + 5x⁴/24 + ...        (R = π/2)

  PATTERNS

    - eˣ: all powers, 1/n!.
    - sin x: odd powers, alternating, (2n+1)!.
    - cos x: even powers, alternating, (2n)!.
    - sinh x: odd powers, all positive, (2n+1)!.
    - cosh x: even powers, all positive, (2n)!.
    - 1/(1 ∓ x): all powers, constant coefficient, alternating for +.
    - ln(1 + x): all powers, alternating, 1/n.
    - arctan x: odd powers, alternating, 1/(2n+1).

  GENERATION TECHNIQUES

    Substitution (x → ax, −x, x², −x², etc.) adjust interval.
    Differentiation (term by term) same R.
    Integration (term by term) same R, endpoints may change.
    Multiplication (series product).
    Division (series division, recursive).
    Euler's formula: e^{ix} = cos x + i sin x.

  COMMON MISTAKES

    - Forgetting to divide by n!
    - Forgetting to evaluate derivatives at 0
    - Wrong factorial index (start at n = 0)
    - Confusing Maclaurin (a = 0) and Taylor (a ≠ 0)
    - Misidentifying the sign/parity pattern (sin, cos, ln, arctan)
    - Wrong radius or interval (R vs. interval; endpoint analysis)
    - Assuming convergence ⟹ equality (check remainder)
    - Forgetting the constant of integration when generating series
    - Index-shift errors in term-by-term operations
    - Sign error under x → −x substitution
    - Not adjusting the interval after x → kx substitution
    - Misusing the Lagrange remainder (c unknown, between 0 and x)
    - Forgetting alternating remainder is often sharper
    - Confusing polynomial (truncation) with series (limit)
    - Assuming a Maclaurin series exists (needs infinite differentiability)
    - Miscomputing f⁽ⁿ⁾(0)/n! for ln(1 + x), arctan x (factorial derivatives)
    - Forgetting binomial coefficients in (1 + x)^α
    - Ratio test on missing-power series (use general-term ratio)
    - Using series outside its interval of convergence
    - Assuming the series terminates (only for polynomials)
    - Ignoring R in numerical approximation (need |x| < R, preferably well
      inside)
    - Misusing Euler's formula (complex variable)
    - Treating functions with poles at 0 (csc x, cot x, 1/x, ln x) as having
      Maclaurin series (they have Laurent or shifted series)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series is the Taylor series centered at a = 0. It represents a
function f as an infinite power series

  f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ,

whose coefficients are the derivatives at 0 divided by the factorials. Inside
its interval of convergence (−R, R) (with possible endpoint inclusion), the
series equals f(x) if and only if the remainder Rₙ(x) tends to 0. The standard
series for eˣ, sin x, cos x, 1/(1 − x), ln(1 + x), arctan x, sinh x, cosh x,
and (1 + x)^α are the vocabulary of the topic; they are generated from the
geometric series, the exponential series, and the binomial series by
substitution, differentiation, integration, and algebra; and they are the
foundation of numerical approximation, the solution of differential equations,
and the evaluation of integrals that have no elementary antiderivatives.

The five operational truths:

  1. THE FORMULA IS THE DEFINITION.
     Every Maclaurin series has the form Σ f⁽ⁿ⁾(0)/n! · xⁿ. The n-th
     coefficient is the value of the n-th derivative at 0 divided by n!. The
     factorial n! is essential; the evaluation at 0 is essential; the power
     xⁿ is essential. Together they give the complete "fingerprint" of the
     function's behavior near 0.

  2. THE KNOWN SERIES ARE THE VOCABULARY.
     Memorize eˣ, sin x, cos x, 1/(1 − x), 1/(1 + x), ln(1 + x), arctan x,
     and the hyperbolic sinh/cosh (and recognize the patterns: parity,
     alternating signs, factorial denominators, constant coefficients). Most
     other Maclaurin series in practice are derived from these by
     substitution (x → kx, x → x², x → −x), differentiation, integration, or
     series algebra. Use the derivative method for first principles; use the
     manipulation method for speed.

  3. THE CONVERGENCE INTERVAL CONTROLS VALIDITY.
     The series converges on (−R, R), where R is determined by the ratio or
     root test on the coefficients. Endpoints x = ±R must be tested
     separately (alternating series test, p-test, comparison). Inside (−R, R),
     the series equals f(x) if and only if the Lagrange remainder tends to 0
     which is a theorem for the standard functions and must be checked for
     exotic ones. The radius R is the distance from 0 to the nearest complex
     singularity of f (Cauchy–Hadamard), so functions with poles or branch
     points close to 0 have small R.

  4. THE POLYNOMIALS APPROXIMATE; THE REMAINDER BOUNDS THE ERROR.
     The Maclaurin polynomial Pₙ(x) is the truncation of the series at degree
     n, and it approximates f(x) near 0. The Lagrange remainder
     Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · xⁿ⁺¹ (c between 0 and x) bounds the error;
     for alternating series, the sharper estimate |Rₙ| ≤ (first omitted term)
     applies. These bounds make Maclaurin series a rigorous numerical tool:
     sin(0.1) via three terms, e^{0.5} via five terms, ln(1.1) via six terms,
     all accurate to many digits.

  5. THE APPLICATIONS SPAN CALCULUS, PHYSICS, AND BEYOND.
     Maclaurin series evaluate functions numerically (calculators, libraries),
     resolve indeterminate limits (0/0 forms without repeated L'Hôpital),
     evaluate non-elementary definite integrals (erf, Si, Fresnel),
     solve differential equations (power-series solutions, Frobenius method),
     generate the special functions (Bessel, Legendre), express the complex
     exponential e^{iz} = cos z + i sin z (Euler's formula), and underpin
     perturbation theory and asymptotic expansions in physics and applied
     mathematics.

The connection to Taylor series. The Maclaurin series is the special case
a = 0 of the general Taylor series f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ. Shifting
the variable (u = x − a) reduces any Taylor series to a Maclaurin series of
the shifted function g(u) = f(a + u), and the convergence theory (radius,
endpoints, remainder) is identical with the interval centered at a for Taylor
and at 0 for Maclaurin. The choice of center trades simplicity (a = 0 gives
pure powers xⁿ) against locality (a chosen near the region of interest, and
inside the nearest singularity).

The connection to the elementary functions. The Maclaurin series are the
canonical series representations of the elementary functions: eˣ = Σ xⁿ/n!,
sin x and cos x (odd/even alternating series with factorials), the
hyperbolic functions (no-sign versions), the geometric series 1/(1 − x), the
logarithm ln(1 + x) (all powers with 1/n coefficients), the arctangent (odd
powers with 1/(2n+1)), the arcsine (central binomial coefficients), and the
binomial series (1 + x)^α. Euler's formula e^{ix} = cos x + i sin x unifies
the exponential and trigonometric series in the complex domain.

The connection to differentiation, integration, and differential equations.
The Maclaurin series are closed under term-by-term differentiation and
integration (with the same radius of convergence), and the standard
manipulations of Section 18 generate new series from known ones. The
differential-equation viewpoint (Section 21) shows that the Maclaurin
coefficients of the elementary functions arise as the solutions of simple
linear ODEs (y′ = y for eˣ; y″ = −y for sin/cos; y″ = y for sinh/cosh), and
the Frobenius method generalizes this to special functions (Bessel, Legendre,
Hermite, Laguerre), whose power series are the analytic tools of mathematical
physics.

The connection to the wider world. Maclaurin series are the mathematical
machinery behind scientific calculators (which compute sin, cos, eˣ, ln via
truncated series with argument reduction), behind the numerical evaluation of
the error function and the Fresnel integrals (which have no elementary
antiderivatives), behind small-angle and small-perturbation approximations in
physics (sin θ ≈ θ, (1 + x)^α ≈ 1 + αx, e^x ≈ 1 + x), and behind the
moment-generating functions and characteristic functions of probability
theory. Combined with the Taylor remainder bounds, they give both practical
approximations and rigorous error control, which is why they sit at the
center of the calculus curriculum and of applied mathematics.
`,
  examples: [
    "eˣ = 1 + x + x²/2! + x³/3! + ... = Σ xⁿ/n! (R = ∞)",
    "sin x = x − x³/3! + x⁵/5! − ... = Σ (−1)ⁿ x^{2n+1}/(2n+1)! (R = ∞)",
    "cos x = 1 − x²/2! + x⁴/4! − ... = Σ (−1)ⁿ x^{2n}/(2n)! (R = ∞)",
    "1/(1 − x) = 1 + x + x² + x³ + ... = Σ xⁿ (R = 1, interval (−1, 1))",
    "1/(1 + x) = 1 − x + x² − x³ + ... = Σ (−1)ⁿ xⁿ (R = 1, interval (−1, 1))",
    "ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... = Σ (−1)^{n−1} xⁿ/n (R = 1, interval (−1, 1])",
    "arctan x = x − x³/3 + x⁵/5 − x⁷/7 + ... = Σ (−1)ⁿ x^{2n+1}/(2n+1) (R = 1, interval [−1, 1])",
    "arcsin x = x + x³/6 + 3x⁵/40 + ... = Σ C(2n,n)/4ⁿ · x^{2n+1}/(2n+1) (R = 1)",
    "sinh x = x + x³/3! + x⁵/5! + ... = Σ x^{2n+1}/(2n+1)! (R = ∞)",
    "cosh x = 1 + x²/2! + x⁴/4! + ... = Σ x^{2n}/(2n)! (R = ∞)",
    "(1 + x)^α = 1 + αx + α(α−1)/2! x² + ... = Σ C(α, n) xⁿ (R = 1)",
    "e^{2x} = Σ (2x)ⁿ/n! = Σ 2ⁿ xⁿ/n! (substitution, R = ∞)",
    "x·sin x = Σ (−1)ⁿ x^{2n+2}/(2n+1)! (multiplication)",
    "tan x = x + x³/3 + 2x⁵/15 + ... (series division, R = π/2)",
    "Lagrange remainder: Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · xⁿ⁺¹, c between 0 and x",
    "Error bound: |Rₙ(x)| ≤ M/(n+1)! · |x|ⁿ⁺¹ when |f⁽ⁿ⁺¹⁾| ≤ M",
    "Alternating series bound: |R_N| ≤ (first omitted term)",
    "sin(0.1) ≈ 0.1 − 0.1³/6 + 0.1⁵/120 ≈ 0.0998334",
    "e^{0.5} ≈ 1 + 0.5 + 0.125 + 0.020833 + 0.002604 ≈ 1.6487",
    "ln(1.1) ≈ 0.1 − 0.005 + 0.000333 − 0.000025 ≈ 0.095310",
    "Euler: e^{ix} = cos x + i sin x (from the three Maclaurin series)",
    "Maclaurin = Taylor with a = 0; general Taylor: Σ f⁽ⁿ⁾(a)/n! (x − a)ⁿ",
  ],
};

export default topic;