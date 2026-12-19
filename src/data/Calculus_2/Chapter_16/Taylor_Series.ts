// filename: TaylorSeries.ts

const topic = {
  id: "taylor-series",
  title: "Taylor Series",
  summary:
    "An expanded, self-contained guide to Taylor series. It develops the definition and general form, the Taylor coefficients and their derivation, the distinction between Taylor polynomials and Taylor series, the Maclaurin series as the a = 0 special case, the standard Maclaurin expansions (eˣ, sin x, cos x, ln(1 + x), arctan x, 1/(1 − x), (1 + x)^p), Taylor series centered at a ≠ 0, the radius and interval of convergence, the three possible behaviors of the remainder, the Lagrange remainder and error estimates, term-by-term differentiation and integration, algebraic operations on series, the standard techniques for deriving new series from known ones (substitution, multiplication, division, differentiation, integration), the connection to power series and differential equations, applications in calculus, physics, probability, finance, and numerical analysis, worked examples for every technique, comparison tables, the standard mistakes, a practice set with full solutions, a quick-reference sheet, and the big idea.",
  details: `
A Taylor series is an infinite power series that represents a sufficiently
smooth function using the function's derivatives at a chosen point. The
central idea is that the local behavior of a function at one point its value,
slope, curvature, and all higher derivatives determines the function's global
behavior within its interval of convergence.

Taylor series are one of the most important topics in Calculus 2 and in
power-series methods. They are the bridge between differentiation (the
derivatives that build the coefficients) and infinite series (the sum that
reconstructs the function). They are the foundation of numerical methods
(approximating functions by polynomials), differential equations (solving
them by power series), and the theory of analytic functions.

For a function f and a center a, the Taylor series is:

  f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

Expanded:

  f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + ….

The polynomial truncation of this series is the Taylor polynomial P_N(x),
which approximates f(x) near a. The remainder R_N(x) = f(x) − P_N(x)
measures the error of the approximation, and the Lagrange remainder formula
gives a way to estimate it.

The two special cases to keep straight: a Maclaurin series is a Taylor
series with center a = 0, and a Taylor series with a ≠ 0 is a power series
in powers of (x − a) rather than in powers of x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a power series Σ cₙ(x − a)ⁿ and its radius and
    interval of convergence;
  - the meaning of f⁽ⁿ⁾(x), the n-th derivative of f, and the notation
    f⁽⁰⁾(x) = f(x);
  - the factorials n! and the convention 0! = 1;
  - the standard derivative rules for eˣ, ln x, sin x, cos x, arctan x,
    1/(1 − x), and (1 + x)^p;
  - the standard indefinite integrals of these functions;
  - the geometric series Σ rⁿ = 1/(1 − r) for |r| < 1, which is the prototype
    for all power-series manipulations;
  - the Ratio and Root Tests for convergence of series;
  - the Alternating Series Test and the notion of absolute convergence;
  - L'Hôpital's Rule and the algebra of limits;
  - the concept of a remainder in polynomial approximation;
  - the Mean Value Theorem and the generalized Mean Value Theorem (for the
    Lagrange remainder proof).

The single most important prerequisite is the GEOMETRIC SERIES
Σ xⁿ = 1/(1 − x) for |x| < 1. Almost every Maclaurin series in this topic is
derived from the geometric series by substitution, differentiation,
integration, or multiplication. If that identity is not secure, the
derivation techniques in Section 15 will feel like unmotivated tricks; once
it is secure, they are obvious manipulations.

The second most important prerequisite is the DERIVATIVE CYCLE of sin and
cos, and the behavior of eˣ under differentiation. These are what make the
sin, cos, and eˣ series computable by hand.

The third most important prerequisite is the POWER-SERIES RADIUS AND
INTERVAL OF CONVERGENCE. Every Taylor series has an interval of convergence,
and the series may fail to converge to f outside it. The topic of Taylor
series is inseparable from the topic of power series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA OF A TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a function:

  f(x)

and a point:

  a

near which we want to represent f. The idea is to find an infinite polynomial
in powers of (x − a) that agrees with f (and with all its derivatives) at
x = a:

  P(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + ….

The coefficients c₀, c₁, c₂, … are chosen so that P and its derivatives
match f and its derivatives at a. The result is the Taylor series:

  f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

THE THREE PIECES OF EACH TERM

  f⁽ⁿ⁾(a)     the n-th derivative of f at the center a,
  n!          the factorial that scales the coefficient,
  (x − a)ⁿ    the n-th power of the distance from the center.

THE INTUITION

  The Taylor series is built so that, at the center a:

    P(a)    = f(a)      (same value),
    P'(a)   = f'(a)     (same slope),
    P''(a)  = f''(a)    (same curvature),
    P'''(a) = f'''(a)   (same third derivative),
    and so on.

  Matching all derivatives at a makes the polynomial a "local replica" of f
  near a. The Taylor series is the limit of these replicas as the degree
  increases.

THE KEY POINT

  The Taylor series is determined ENTIRELY by the derivatives of f at the
  single point a. No other information about f is used. This is why Taylor
  series are local objects: they describe f near a, and their validity away
  from a must be checked by convergence analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY DO WE USE TAYLOR SERIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor series turn complicated functions into polynomial-like expressions.

For example:

  eˣ

is not a polynomial, but near x = 0 it can be represented by:

  1 + x + x²/2! + x³/3! + ….

THE PRACTICAL ADVANTAGES OF POLYNOMIALS

  Polynomials are easy to:

    - evaluate (just arithmetic),
    - differentiate (term by term),
    - integrate (term by term),
    - approximate (truncate to a few terms),
    - graph and manipulate algebraically,
    - implement in numerical calculations (computers work with polynomials
      natively),
    - solve in differential equations (power-series solutions).

THE EXAMPLES OF THIS POWER

  - sin x, cos x, eˣ are transcendental but have simple Taylor series.
  - ln(1 + x) has a Taylor series that lets you compute logarithms by
    arithmetic.
  - arctan x has a Taylor series that lets you compute π via
    π/4 = 1 − 1/3 + 1/5 − 1/7 + … (the Leibniz formula, from arctan 1).
  - 1/(1 − x) has the geometric series, which is the prototype for all
    power-series manipulations.

THE APPLICATIONS

  Taylor series are used in:

    - numerical approximation (calculators compute sin, cos, exp using
      truncated Taylor series),
    - solving differential equations (power-series methods),
    - physics (small-angle approximations, perturbation theory),
    - probability (moment generating functions, characteristic functions),
    - finance (bond pricing, option pricing models),
    - computer science (algorithm analysis, floating-point arithmetic).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHERE DOES THE FORMULA COME FROM? (DERIVATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor formula is not something to memorize; it comes from a simple
requirement: the polynomial must match f and all its derivatives at the
center a.

THE REQUIREMENT

  Suppose:

    P(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + ….

  We want P to agree with f at a, and we want P's derivatives to agree with
  f's derivatives at a:

    P(a) = f(a),
    P'(a) = f'(a),
    P''(a) = f''(a),
    P'''(a) = f'''(a),
    ….

STEP 1: MATCH THE VALUE

  At x = a, all terms containing (x − a) vanish:

    P(a) = c₀.

  Since P(a) = f(a):

    c₀ = f(a).

STEP 2: MATCH THE FIRST DERIVATIVE

  Differentiate term by term:

    P'(x) = c₁ + 2c₂(x − a) + 3c₃(x − a)² + 4c₄(x − a)³ + ….

  At x = a:

    P'(a) = c₁.

  Since P'(a) = f'(a):

    c₁ = f'(a).

STEP 3: MATCH THE SECOND DERIVATIVE

  Differentiate again:

    P''(x) = 2c₂ + 6c₃(x − a) + 12c₄(x − a)² + ….

  At x = a:

    P''(a) = 2c₂.

  Since P''(a) = f''(a):

    c₂ = f''(a)/2 = f''(a)/2!.

STEP 4: MATCH THE THIRD DERIVATIVE

  Differentiate again:

    P'''(x) = 6c₃ + 24c₄(x − a) + ….

  At x = a:

    P'''(a) = 6c₃ = 3! c₃.

  Since P'''(a) = f'''(a):

    c₃ = f'''(a)/3!.

STEP 5: THE GENERAL PATTERN

  By induction:

    cₙ = f⁽ⁿ⁾(a)/n!.

  This is the Taylor coefficient. The factorial appears because each
  differentiation produces a factor of n, so the n-th derivative of
  (x − a)ⁿ at x = a is n!.

THE RESULT

  Substituting the coefficients back into the polynomial:

    P(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + ….

  This is the Taylor series of f at a.

THE KEY IDEA OF THE DERIVATION

  The factorial n! is precisely the factor that converts the n-th derivative
  of (x − a)ⁿ at x = a into 1. It is the "normalizing constant" that makes
  the coefficients come out right. Without the factorial, the derivatives
  would not match.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE TAYLOR SERIES FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE COMPLETE FORMULA

  f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

THE EXPANDED FORM

  f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + ….

THE CONDITION FOR VALIDITY

  The formula holds only where the series converges to f(x). This is called
  the region of convergence (or the interval of convergence). Inside that
  region, the partial sums converge to f(x); outside, the series may diverge
  or converge to a different value.

THE NOTATION

  - f⁽ⁿ⁾(a) is the n-th derivative of f evaluated at a.
  - f⁽⁰⁾(a) = f(a).
  - n! = n(n − 1)(n − 2) ⋯ 1, with 0! = 1.
  - (x − a)ⁿ is the n-th power of the distance from the center.

THE IMPORTANT NOTE ABOUT f⁽ⁿ⁾(a)

  The n-th derivative is evaluated at the center a, not at the variable x.
  This is a common source of confusion: the coefficients are NUMBERS (once
  f and a are fixed), and the variable part is only (x − a)ⁿ.

THE EXAMPLE: n = 0 TERM

  The n = 0 term is:

    f⁽⁰⁾(a)/0! · (x − a)⁰ = f(a) · 1 = f(a).

  So the first term is always the function value at the center.

THE EXAMPLE: n = 1 TERM

  The n = 1 term is:

    f⁽¹⁾(a)/1! · (x − a)¹ = f'(a)(x − a).

  So the second term is the tangent-line approximation.

THE EXAMPLE: n = 2 TERM

  The n = 2 term is:

    f⁽²⁾(a)/2! · (x − a)² = f''(a)/2 · (x − a)².

  This is the quadratic correction that makes the approximation match the
  curvature of f.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. UNDERSTANDING EACH PART
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Look at the general term:

  f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

There are three major components.

DERIVATIVE: f⁽ⁿ⁾(a)

  Tells us information about the function's behavior at a. The sequence of
  derivatives at a encodes the function's local geometry: value, slope,
  curvature, and all higher-order curvature.

FACTORIAL: n!

  Scales the coefficient. Without it, the n-th derivative of (x − a)ⁿ would
  be too large by a factor of n!. The factorial makes the Taylor coefficients
  decrease rapidly for well-behaved functions, which is what makes the series
  converge.

POWER: (x − a)ⁿ

  Determines how far we are from the center. When x is close to a, the
  powers (x − a)ⁿ shrink rapidly, so a few terms give a good approximation.
  When x is far from a, more terms are needed, and eventually the series may
  diverge.

THE INTERPRETATION

  The Taylor series is essentially:

    (derivative information at a) × (power of distance from a).

  Each term adds finer and finer detail about how f behaves near a. The
  constant term gives the value; the linear term gives the slope; the
  quadratic term gives the curvature; the cubic term gives the rate of
  change of curvature; and so on.

THE GEOMETRIC PICTURE

  Imagine the graph of f near a. The constant term places the polynomial at
  the right height. The linear term tilts it to match the slope. The
  quadratic term bends it to match the curvature. Each additional term makes
  the polynomial hug the graph more closely in a neighborhood of a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. TAYLOR POLYNOMIAL VS. TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two concepts are related but different.

THE TAYLOR POLYNOMIAL

  A Taylor polynomial uses only a finite number of terms. The n-th-degree
  Taylor polynomial centered at a is:

    Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

  Expanded:

    Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + … + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

  It is a polynomial of degree at most n, and it approximates f near a.

THE TAYLOR SERIES

  A Taylor series continues indefinitely:

    f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + ….

  It is an infinite series whose partial sums are the Taylor polynomials.

THE RELATIONSHIP

  The Taylor polynomials are the partial sums of the Taylor series:

    P₀(x) = f(a),
    P₁(x) = f(a) + f'(a)(x − a),
    P₂(x) = P₁(x) + f''(a)/2! · (x − a)²,
    ….

  The Taylor series is the limit of the Taylor polynomials as n → ∞:

    f(x) = lim_{n→∞} Pₙ(x).

THE KEY DISTINCTION

  - Taylor polynomial: FINITE, always defined, gives an approximation.
  - Taylor series: INFINITE, defined only where it converges, gives the
    function (when it converges to f).

THE PRACTICAL ADVICE

  When a problem asks for a Taylor POLYNOMIAL of degree n, compute the first
  n + 1 terms (k = 0, 1, …, n) and stop.

  When a problem asks for the Taylor SERIES, write the infinite sum (or the
  sigma notation) and discuss convergence.

  Confusing the two (giving an infinite series when a polynomial is asked
  for, or stopping at n terms when the full series is asked for) is a common
  error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Maclaurin series is simply a Taylor series centered at:

  a = 0.

THE FORMULA

  Substituting a = 0 into the Taylor formula gives:

    f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

  Expanded:

    f(x) = f(0) + f'(0)x + f''(0)/2! · x² + f'''(0)/3! · x³ + ….

THE SPECIAL STATUS

  Maclaurin series are the most commonly used Taylor series because:

    - many functions (eˣ, sin x, cos x, ln(1 + x), arctan x) are best
      analyzed near 0,
    - the derivatives at 0 are often simple (0, 1, −1),
    - the resulting series are power series in x, matching the standard
      power-series formalism,
    - the geometric series 1/(1 − x) = Σ xⁿ is itself a Maclaurin series.

THE IMPORTANT CONSEQUENCE

  Every Maclaurin series is a Taylor series (with a = 0), but a Taylor series
  does not have to be centered at zero. The distinction matters when the
  function is naturally analyzed around a different point (e.g., ln x around
  a = 1, or 1/x around a = 2).

THE TERMINOLOGY

  - "Taylor series at 0" = "Maclaurin series".
  - "Taylor series at a" with a ≠ 0 is sometimes called a "general Taylor
    series" or a "Taylor series about a".

THE PRACTICAL NOTE

  In Calculus 2, the terms "Taylor series" and "Maclaurin series" are often
  used loosely; when a problem specifies "centered at 0," it means Maclaurin.
  When it specifies a center a, use the general formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: TAYLOR SERIES OF eˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's derive the Maclaurin series of:

  f(x) = eˣ.

STEP 1: COMPUTE THE DERIVATIVES

  f(x)   = eˣ,
  f'(x)  = eˣ,
  f''(x) = eˣ,
  f'''(x) = eˣ,

  and in general:

    f⁽ⁿ⁾(x) = eˣ.

STEP 2: EVALUATE AT a = 0

  f(0)    = e⁰ = 1,
  f'(0)   = 1,
  f''(0)  = 1,
  f'''(0) = 1,

  and in general:

    f⁽ⁿ⁾(0) = 1 for every n ≥ 0.

STEP 3: SUBSTITUTE INTO THE TAYLOR FORMULA

  eˣ = Σₙ₌₀^∞ 1/n! · xⁿ.

  Expanded:

    eˣ = 1 + x + x²/2! + x³/3! + x⁴/4! + ….

STEP 4: DETERMINE THE INTERVAL OF CONVERGENCE

  Use the Ratio Test:

    |aₙ₊₁/aₙ| = |x^(n+1)/(n+1)!| / |xⁿ/n!| = |x|/(n+1).

  As n → ∞:

    |x|/(n+1) → 0.

  So the series converges for every x. The radius of convergence is R = ∞,
  and the interval of convergence is (−∞, ∞).

STEP 5: CHECK THAT IT CONVERGES TO eˣ

  For every real x, the remainder R_N(x) satisfies:

    |R_N(x)| ≤ e^|x| · |x|^(N+1)/(N+1)! → 0 as N → ∞,

  so the Taylor series converges to eˣ for every real x.

THE RESULT

  eˣ = Σₙ₌₀^∞ xⁿ/n!    for all x ∈ ℝ.

THE SPECIAL CASE

  At x = 1:

    e = Σₙ₌₀^∞ 1/n! = 1 + 1 + 1/2! + 1/3! + ….

  This is a famous series for e.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE: TAYLOR SERIES OF sin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let:

  f(x) = sin x.

STEP 1: COMPUTE THE DERIVATIVES

  f(x)    = sin x,
  f'(x)   = cos x,
  f''(x)  = −sin x,
  f'''(x) = −cos x,
  f⁽⁴⁾(x) = sin x,

  and the pattern repeats every four derivatives.

STEP 2: EVALUATE AT a = 0

  f(0)    = sin 0    = 0,
  f'(0)   = cos 0    = 1,
  f''(0)  = −sin 0   = 0,
  f'''(0) = −cos 0   = −1,
  f⁽⁴⁾(0) = sin 0    = 0,
  f⁽⁵⁾(0) = cos 0    = 1,
  ….

  The derivatives at 0 are: 0, 1, 0, −1, 0, 1, 0, −1, ….

  In other words:

    f⁽²ᵏ⁾(0)     = 0      (even derivatives vanish),
    f⁽²ᵏ⁺¹⁾(0)   = (−1)ᵏ  (odd derivatives alternate ±1).

STEP 3: SUBSTITUTE INTO THE TAYLOR FORMULA

  sin x = Σₙ₌₀^∞ f⁽ⁿ⁾(0)/n! · xⁿ

  Only odd terms survive:

    sin x = x − x³/3! + x⁵/5! − x⁷/7! + ….

  In sigma notation:

    sin x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k+1)/(2k+1)!.

STEP 4: INTERVAL OF CONVERGENCE

  Use the Ratio Test on the odd terms:

    |aₙ₊₂/aₙ| = |x^(2k+3)/(2k+3)!| / |x^(2k+1)/(2k+1)!|
              = |x|²/[(2k+3)(2k+2)] → 0.

  So R = ∞, and the series converges for all x.

THE RESULT

  sin x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k+1)/(2k+1)!    for all x ∈ ℝ.

THE OBSERVATION

  Only ODD powers appear, consistent with the fact that sin is an odd
  function (sin(−x) = −sin x). This is a general pattern: even functions
  have only even powers in their Maclaurin series, and odd functions have
  only odd powers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: TAYLOR SERIES OF cos x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let:

  f(x) = cos x.

STEP 1: COMPUTE THE DERIVATIVES

  f(x)    = cos x,
  f'(x)   = −sin x,
  f''(x)  = −cos x,
  f'''(x) = sin x,
  f⁽⁴⁾(x) = cos x,

  and the pattern repeats.

STEP 2: EVALUATE AT a = 0

  f(0)    = cos 0    = 1,
  f'(0)   = −sin 0   = 0,
  f''(0)  = −cos 0   = −1,
  f'''(0) = sin 0    = 0,
  f⁽⁴⁾(0) = cos 0    = 1,
  ….

  The derivatives at 0 are: 1, 0, −1, 0, 1, 0, −1, 0, ….

  In other words:

    f⁽²ᵏ⁾(0)     = (−1)ᵏ  (even derivatives alternate ±1),
    f⁽²ᵏ⁺¹⁾(0)   = 0      (odd derivatives vanish).

STEP 3: SUBSTITUTE INTO THE TAYLOR FORMULA

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ….

  In sigma notation:

    cos x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k)/(2k)!.

STEP 4: INTERVAL OF CONVERGENCE

  Similar to sin x, R = ∞. The series converges for all x.

THE RESULT

  cos x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k)/(2k)!    for all x ∈ ℝ.

THE OBSERVATION

  Only EVEN powers appear, consistent with cos being an even function
  (cos(−x) = cos x).

THE CONNECTION TO sin x

  Differentiating the sin series term by term gives the cos series:

    d/dx [x − x³/3! + x⁵/5! − …] = 1 − x²/2! + x⁴/4! − ….

  This is a consequence of term-by-term differentiation (Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: TAYLOR SERIES OF ln(1 + x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let:

  f(x) = ln(1 + x).

STEP 1: COMPUTE THE DERIVATIVES

  f(x)    = ln(1 + x),
  f'(x)   = 1/(1 + x),
  f''(x)  = −1/(1 + x)²,
  f'''(x) = 2/(1 + x)³,
  f⁽⁴⁾(x) = −6/(1 + x)⁴,

  and in general for n ≥ 1:

    f⁽ⁿ⁾(x) = (−1)^(n−1) · (n − 1)!/(1 + x)ⁿ.

STEP 2: EVALUATE AT a = 0

  f(0)    = ln 1     = 0,
  f'(0)   = 1/(1 + 0) = 1,
  f''(0)  = −1/(1 + 0)² = −1,
  f'''(0) = 2/(1 + 0)³ = 2,
  f⁽⁴⁾(0) = −6/(1 + 0)⁴ = −6.

  So the derivatives at 0 are: 0, 1, −1, 2, −6, 24, ….

  In general:

    f⁽ⁿ⁾(0) = (−1)^(n−1) · (n − 1)!.

STEP 3: SUBSTITUTE INTO THE TAYLOR FORMULA

  The n-th coefficient (for n ≥ 1) is:

    f⁽ⁿ⁾(0)/n! = (−1)^(n−1) · (n − 1)!/n! = (−1)^(n−1)/n.

  The n = 0 coefficient is f(0) = 0.

  Therefore:

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + x⁵/5 − ….

  In sigma notation:

    ln(1 + x) = Σₙ₌₁^∞ (−1)^(n+1) · xⁿ/n.

STEP 4: INTERVAL OF CONVERGENCE

  Use the Ratio Test on the coefficients:

    |aₙ₊₁/aₙ| = |x^(n+1)/(n+1)| / |xⁿ/n| = |x| · n/(n+1) → |x|.

  So the series converges for |x| < 1.

  AT THE ENDPOINTS:

    - x = 1: the series is 1 − 1/2 + 1/3 − 1/4 + …, the alternating
      harmonic series, which converges (to ln 2).

    - x = −1: the series is −1 − 1/2 − 1/3 − 1/4 − …, the negative of the
      harmonic series, which diverges.

  Therefore the interval of convergence is:

    −1 < x ≤ 1.

THE RESULT

  ln(1 + x) = Σₙ₌₁^∞ (−1)^(n+1) · xⁿ/n    for −1 < x ≤ 1.

THE IMPORTANT NOTE

  This series is derived directly from the derivatives, but it can also be
  derived by integrating the geometric series (Section 15). The direct
  derivation is a good exercise; the integral derivation is the practical
  method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE: TAYLOR SERIES CENTERED AT a ≠ 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor series don't have to be centered at zero. Consider:

  f(x) = ln x

centered at:

  a = 1.

STEP 1: COMPUTE THE DERIVATIVES

  f(x)    = ln x,
  f'(x)   = 1/x,
  f''(x)  = −1/x²,
  f'''(x) = 2/x³,
  f⁽⁴⁾(x) = −6/x⁴,

  and in general for n ≥ 1:

    f⁽ⁿ⁾(x) = (−1)^(n−1) · (n − 1)!/xⁿ.

STEP 2: EVALUATE AT a = 1

  f(1)    = ln 1     = 0,
  f'(1)   = 1/1      = 1,
  f''(1)  = −1/1²    = −1,
  f'''(1) = 2/1³     = 2,
  f⁽⁴⁾(1) = −6/1⁴    = −6.

  In general:

    f⁽ⁿ⁾(1) = (−1)^(n−1) · (n − 1)!.

STEP 3: SUBSTITUTE INTO THE TAYLOR FORMULA

  The n-th coefficient (for n ≥ 1) is:

    f⁽ⁿ⁾(1)/n! = (−1)^(n−1) · (n − 1)!/n! = (−1)^(n−1)/n.

  Therefore:

    ln x = (x − 1) − (x − 1)²/2 + (x − 1)³/3 − (x − 1)⁴/4 + ….

  In sigma notation:

    ln x = Σₙ₌₁^∞ (−1)^(n+1) · (x − 1)ⁿ/n.

STEP 4: INTERVAL OF CONVERGENCE

  The Ratio Test gives |x − 1| < 1, i.e.:

    0 < x < 2.

  At x = 2: the series is 1 − 1/2 + 1/3 − 1/4 + …, which converges.

  At x = 0: the series is −1 − 1/2 − 1/3 − …, which diverges.

  Therefore the interval of convergence is:

    0 < x ≤ 2.

THE RESULT

  ln x = Σₙ₌₁^∞ (−1)^(n+1) · (x − 1)ⁿ/n    for 0 < x ≤ 2.

THE COMPARISON WITH THE ln(1 + x) SERIES

  The two series are related by the substitution u = x − 1. Indeed:

    ln x = ln(1 + (x − 1)),

  so the series is just the ln(1 + u) series with u = x − 1. This is a
  practical technique: recenter by substitution (Section 15).

THE LESSON

  When centering at a ≠ 0, the general term involves (x − a)ⁿ, and the
  interval of convergence is centered at a. The radius is determined by the
  distance from a to the nearest singularity of f (here, the singularity is
  at x = 0, which is distance 1 from a = 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. TAYLOR SERIES AS AN APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the biggest uses of Taylor series is approximation.

THE SETUP

  Suppose we want to approximate:

    e^0.1.

  Instead of using a calculator, we can use the Maclaurin series:

    eˣ = 1 + x + x²/2! + x³/3! + ….

THE COMPUTATION

  Using the first four terms:

    e^0.1 ≈ 1 + 0.1 + (0.1)²/2 + (0.1)³/6.

  Calculate:

    1        = 1,
    0.1      = 0.1,
    0.01/2   = 0.005,
    0.001/6  ≈ 0.0001667.

  Sum:

    e^0.1 ≈ 1 + 0.1 + 0.005 + 0.0001667 = 1.1051667.

THE ACCURACY

  The actual value is e^0.1 ≈ 1.1051709. The approximation with four terms
  is accurate to about 4 × 10⁻⁶. Adding a fifth term (0.0001/24 ≈ 0.0000042)
  would improve it further.

THE GENERAL PRINCIPLE

  The more terms we use, the better the approximation becomes, provided we
  are within the interval of convergence. The remainder formula (Section 16)
  quantifies the error.

THE PRACTICAL NOTE

  Taylor approximation is the basis for how calculators and computers compute
  transcendental functions. They use truncated Taylor (or Chebyshev) series
  with enough terms to achieve the desired precision.

THE WARNING

  Taylor approximations are only reliable near the center of the series. If
  you approximate e^x using the Maclaurin series at x = 10, you need many
  terms because |x| is far from the center 0. In practice, one recenters
  (uses a Taylor series about a nearby point) or reduces the argument to a
  small value first.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. TAYLOR POLYNOMIAL NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor polynomial of degree n centered at a is:

  Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.

THE EXPLICIT FORMS

  P₀(x) = f(a)                                        (constant),
  P₁(x) = f(a) + f'(a)(x − a)                         (tangent line),
  P₂(x) = P₁(x) + f''(a)/2! · (x − a)²                (quadratic),
  P₃(x) = P₂(x) + f'''(a)/3! · (x − a)³               (cubic),
  ….

THE EXAMPLE: eˣ

  For f(x) = eˣ centered at 0:

    P₀(x) = 1,
    P₁(x) = 1 + x,
    P₂(x) = 1 + x + x²/2,
    P₃(x) = 1 + x + x²/2 + x³/6,
    P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24.

THE OBSERVATION

  Each Pₙ is obtained from P_(n−1) by adding the n-th term:

    Pₙ(x) = P_(n−1)(x) + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

  This recursive structure is convenient for computation.

THE ERROR

  The error of the approximation is the remainder:

    Rₙ(x) = f(x) − Pₙ(x).

  See Section 16 for the Lagrange remainder formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. TECHNIQUES FOR DERIVING TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computing derivatives directly is one way to find a Taylor series, but it is
often tedious. The following techniques let you derive new series from known
ones.

THE SEVEN STANDARD TECHNIQUES

  1. DIRECT COMPUTATION: compute f⁽ⁿ⁾(a) for several n and find the pattern.

  2. SUBSTITUTION: if f(x) = g(h(x)) and you know the series of g, substitute
     h(x) for the variable in g's series.

  3. MULTIPLICATION: multiply two known series to get the series of the
     product.

  4. DIVISION: divide two known series to get the series of the quotient
     (long division of power series).

  5. DIFFERENTIATION: differentiate a known series term by term to get the
     series of the derivative.

  6. INTEGRATION: integrate a known series term by term to get the series of
     the antiderivative.

  7. PARTIAL FRACTIONS: decompose a rational function into simpler pieces
     whose series are known, then add.

THE KEY REFERENCE SERIES

  All of these techniques are built on the geometric series:

    1/(1 − x) = Σₙ₌₀^∞ xⁿ    for |x| < 1.

  Most other series are derived from this one.

THE EXAMPLE: SERIES OF 1/(1 + x)

  Using substitution (x → −x) in the geometric series:

    1/(1 − (−x)) = Σ (−x)ⁿ = Σ (−1)ⁿ xⁿ.

  Therefore:

    1/(1 + x) = 1 − x + x² − x³ + …    for |x| < 1.

THE EXAMPLE: SERIES OF 1/(1 + x²)

  Substitute x → x²:

    1/(1 + x²) = Σ (x²)ⁿ = Σ x^(2n) = 1 + x² + x⁴ + …    for |x| < 1.

THE EXAMPLE: SERIES OF arctan x

  Differentiate arctan x:

    d/dx [arctan x] = 1/(1 + x²).

  Integrate the series of 1/(1 + x²) term by term:

    arctan x = ∫₀^x [1 − t² + t⁴ − t⁶ + …] dt
             = x − x³/3 + x⁵/5 − x⁷/7 + ….

  Therefore:

    arctan x = Σₙ₌₀^∞ (−1)ⁿ · x^(2n+1)/(2n+1)    for |x| ≤ 1.

THE EXAMPLE: SERIES OF ln(1 + x)

  Differentiate ln(1 + x):

    d/dx [ln(1 + x)] = 1/(1 + x).

  Integrate the series of 1/(1 + x) term by term:

    ln(1 + x) = ∫₀^x [1 − t + t² − t³ + …] dt
              = x − x²/2 + x³/3 − x⁴/4 + ….

  Therefore:

    ln(1 + x) = Σₙ₌₁^∞ (−1)^(n+1) · xⁿ/n    for −1 < x ≤ 1.

THE EXAMPLE: SERIES OF x/(1 − x)

  Multiply the geometric series by x:

    x/(1 − x) = x · Σ xⁿ = Σ x^(n+1) = Σₘ₌₁^∞ xᵐ.

  Therefore:

    x/(1 − x) = x + x² + x³ + …    for |x| < 1.

THE EXAMPLE: SERIES OF 1/(2 − x)

  Factor out 2:

    1/(2 − x) = (1/2) · 1/(1 − x/2).

  Substitute x → x/2 in the geometric series:

    (1/2) Σ (x/2)ⁿ = Σ xⁿ/2^(n+1).

  Therefore:

    1/(2 − x) = Σₙ₌₀^∞ xⁿ/2^(n+1)    for |x| < 2.

THE EXAMPLE: SERIES OF (1 + x)^p (BINOMIAL SERIES)

  For any real p, the binomial series is:

    (1 + x)^p = Σₙ₌₀^∞ C(p, n) xⁿ

  where the generalized binomial coefficient is:

    C(p, n) = p(p − 1)(p − 2)⋯(p − n + 1)/n!.

  The series converges for |x| < 1 (and possibly at endpoints depending on p).

  Examples:

    - p = 2: (1 + x)² = 1 + 2x + x² (polynomial, terminates).
    - p = 1/2: (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − ….
    - p = −1: (1 + x)^(−1) = 1 − x + x² − x³ + … (geometric series).

THE IMPORTANT LESSON

  Almost every Taylor series in Calculus 2 is derived from the geometric
  series by substitution, differentiation, or integration. Direct derivative
  computation is useful for eˣ, sin x, and cos x, but for everything else the
  derivation techniques are faster and more reliable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. TAYLOR SERIES REMAINDER AND ERROR ESTIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Taylor polynomial is an approximation, so we want to know how much error
we made.

THE REMAINDER

  The remainder is the difference between f(x) and its Taylor polynomial:

    Rₙ(x) = f(x) − Pₙ(x).

THE LAGRANGE REMAINDER FORMULA

  If f has n + 1 continuous derivatives on an interval containing a and x,
  then there exists a number c between a and x such that:

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹.

THE IMPORTANCE

  This formula gives an EXACT expression for the error in terms of the
  (n + 1)-th derivative at some unknown point c. Since c is unknown, we
  usually bound it:

    |Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹

  where M is an upper bound for |f⁽ⁿ⁺¹⁾(c)| on the interval between a and x.

THE EXAMPLE: ERROR OF THE eˣ APPROXIMATION

  For f(x) = eˣ and a = 0, the Lagrange remainder is:

    Rₙ(x) = e^c/(n + 1)! · xⁿ⁺¹

  for some c between 0 and x.

  On the interval between 0 and x, e^c ≤ e^|x|, so:

    |Rₙ(x)| ≤ e^|x| · |x|ⁿ⁺¹/(n + 1)!.

  For x = 0.1 and n = 3:

    |R₃(0.1)| ≤ e^0.1 · 0.1⁴/24 ≈ 1.105 · 0.0001/24 ≈ 4.6 × 10⁻⁶.

  So the four-term approximation 1 + 0.1 + 0.005 + 0.0001667 differs from
  e^0.1 by at most about 4.6 × 10⁻⁶, consistent with the observed error. ✓

THE EXAMPLE: ERROR OF THE sin x APPROXIMATION

  For f(x) = sin x and a = 0, the Lagrange remainder is:

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · xⁿ⁺¹.

  Since |f⁽ⁿ⁺¹⁾(c)| ≤ 1 for all c (all derivatives of sin are sin, cos, −sin,
  −cos, all bounded by 1), we have:

    |Rₙ(x)| ≤ |x|ⁿ⁺¹/(n + 1)!.

  For x = 0.5 and n = 4:

    |R₄(0.5)| ≤ 0.5⁵/120 ≈ 0.03125/120 ≈ 2.6 × 10⁻⁴.

  So the degree-4 approximation of sin 0.5 is accurate to about 2.6 × 10⁻⁴.

THE EXAMPLES WITH BOUNDING M

  In practice, the steps for an error estimate are:

  1. Write the Lagrange remainder formula for the given f, a, and n.
  2. Bound |f⁽ⁿ⁺¹⁾(c)| over the interval between a and x by a constant M.
  3. Bound |x − a|ⁿ⁺¹ by its maximum value on that interval.
  4. Multiply to get an upper bound on |Rₙ(x)|.
  5. If needed, increase n until the bound is below the desired tolerance.

THE IMPORTANT NOTE

  The Lagrange remainder is an existence statement: it says some c produces
  the exact error. For numerical bounds, you bound the derivative term. For
  exact evaluations, you cannot determine c, so you work with bounds.

THE ALTERNATING SERIES ESTIMATE

  For an alternating series with terms decreasing in magnitude, the error
  after N terms is at most the magnitude of the next term:

    |R_N| ≤ |a_(N+1)|.

  This is often easier than the Lagrange remainder and applies to the
  Taylor series of sin, cos, and ln(1 + x) within their intervals of
  convergence (when the series alternates).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MACLAURIN SERIES TO MEMORIZE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The following Maclaurin series should be memorized. They are the building
blocks for all Taylor-series derivations.

EXPONENTIAL:

  eˣ = Σₙ₌₀^∞ xⁿ/n! = 1 + x + x²/2! + x³/3! + x⁴/4! + …    (all x).

SINE:

  sin x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k+1)/(2k+1)!
        = x − x³/3! + x⁵/5! − x⁷/7! + …                    (all x).

COSINE:

  cos x = Σₖ₌₀^∞ (−1)ᵏ · x^(2k)/(2k)!
        = 1 − x²/2! + x⁴/4! − x⁶/6! + …                    (all x).

GEOMETRIC:

  1/(1 − x) = Σₙ₌₀^∞ xⁿ = 1 + x + x² + x³ + …               (|x| < 1).

ALTERNATING GEOMETRIC:

  1/(1 + x) = Σₙ₌₀^∞ (−1)ⁿ xⁿ = 1 − x + x² − x³ + …         (|x| < 1).

LOGARITHM:

  ln(1 + x) = Σₙ₌₁^∞ (−1)^(n+1) · xⁿ/n
            = x − x²/2 + x³/3 − x⁴/4 + …                    (−1 < x ≤ 1).

ARCTANGENT:

  arctan x = Σₙ₌₀^∞ (−1)ⁿ · x^(2n+1)/(2n+1)
           = x − x³/3 + x⁵/5 − x⁷/7 + …                     (|x| ≤ 1).

BINOMIAL (general p):

  (1 + x)^p = Σₙ₌₀^∞ C(p, n) xⁿ = 1 + px + p(p−1)/2! · x² + …    (|x| < 1).

THE SPECIAL CASES OF THE BINOMIAL SERIES

  1/(1 + x) = (1 + x)^(−1) = 1 − x + x² − x³ + …    (p = −1),
  √(1 + x) = (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − …    (p = 1/2),
  1/√(1 + x) = (1 + x)^(−1/2) = 1 − x/2 + 3x²/8 − …    (p = −1/2).

THE IMPORTANT NOTE

  The interval of convergence matters. sin, cos, and eˣ converge everywhere,
  but ln(1 + x), arctan x, and the geometric series converge only on bounded
  intervals. Always state the interval when writing a series expansion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. TAYLOR SERIES AND DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A very important feature of Taylor series is that the coefficients are
directly connected to derivatives.

THE COEFFICIENT-DERIVATIVE RELATIONSHIP

  For:

    f(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + …,

  we have:

    c₀ = f(a),
    c₁ = f'(a),
    c₂ = f''(a)/2!,
    c₃ = f'''(a)/3!,

  and in general:

    cₙ = f⁽ⁿ⁾(a)/n!.

THE RECONSTRUCTION FORMULA

  Conversely, if you know the coefficients of a power series centered at a,
  you can recover the derivatives of f at a:

    f⁽ⁿ⁾(a) = n! · cₙ.

THE IMPORTANT CONSEQUENCE

  The Taylor series is the UNIQUE power series in powers of (x − a) that
  matches f and all its derivatives at a. If any other power series
  Σ dₙ(x − a)ⁿ agrees with f and its derivatives at a, then dₙ = cₙ for all
  n. This uniqueness is what makes the derivation techniques of Section 15
  valid: any series you obtain that matches f at a is THE Taylor series.

THE PRACTICAL USE

  Uniqueness lets you derive series by any valid method (substitution,
  differentiation, integration, multiplication, division) and know the result
  is the Taylor series, without recomputing all the derivatives.

THE EXAMPLE: SERIES OF e^(x²)

  Using substitution x → x² in the eˣ series:

    e^(x²) = Σₙ₌₀^∞ (x²)ⁿ/n! = Σₙ₌₀^∞ x^(2n)/n!.

  This is the Taylor series of e^(x²) at 0, by uniqueness. No need to compute
  the derivatives of e^(x²) directly (which would be messy).

THE EXAMPLE: SERIES OF cos²x

  Using cos²x = (1 + cos 2x)/2 and the cos series:

    cos²x = 1/2 + 1/2 · Σₖ₌₀^∞ (−1)ᵏ · (2x)^(2k)/(2k)!
          = 1/2 + 1/2 · [1 − (2x)²/2! + (2x)⁴/4! − …]
          = 1 − x² + x⁴/3 − ….

  Again, uniqueness guarantees this is the Taylor series at 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. TERM-BY-TERM DIFFERENTIATION AND INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series can be differentiated and integrated term by term within its
interval of convergence.

THEOREM (TERM-BY-TERM DIFFERENTIATION)

  If f(x) = Σ cₙ(x − a)ⁿ has radius of convergence R > 0, then for |x − a| < R:

    f'(x) = Σₙ₌₁^∞ n cₙ (x − a)^(n−1).

  The differentiated series has the same radius of convergence R.

THEOREM (TERM-BY-TERM INTEGRATION)

  For |x − a| < R:

    ∫ₐ^x f(t) dt = Σₙ₌₀^∞ cₙ/(n + 1) · (x − a)^(n+1).

  The integrated series has the same radius of convergence R (though the
  behavior at the endpoints may change).

THE IMPORTANT NOTES

  - Differentiation can LOSE convergence at the endpoints of the interval.
  - Integration can GAIN convergence at the endpoints.
  - The radius of convergence R is unchanged by either operation.
  - Both operations are valid inside the open interval |x − a| < R.

THE EXAMPLE: DERIVING THE cos SERIES FROM sin

  Starting with:

    sin x = x − x³/3! + x⁵/5! − x⁷/7! + ….

  Differentiate term by term:

    d/dx [sin x] = 1 − 3x²/3! + 5x⁴/5! − 7x⁶/7! + …
                 = 1 − x²/2! + x⁴/4! − x⁶/6! + ….

  This is exactly the cos series. ✓

THE EXAMPLE: DERIVING THE arctan SERIES FROM 1/(1 + x²)

  Starting with:

    1/(1 + x²) = 1 − x² + x⁴ − x⁶ + ….

  Integrate term by term from 0 to x:

    arctan x = x − x³/3 + x⁵/5 − x⁷/7 + ….

  This is the arctan series. ✓

THE EXAMPLE: DERIVING THE ln(1 + x) SERIES FROM 1/(1 + x)

  Starting with:

    1/(1 + x) = 1 − x + x² − x³ + ….

  Integrate term by term from 0 to x:

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ….

  This is the ln(1 + x) series. ✓

THE EXAMPLE: DERIVING THE SERIES OF 1/(1 − x)²

  Starting with:

    1/(1 − x) = 1 + x + x² + x³ + ….

  Differentiate term by term:

    d/dx [1/(1 − x)] = 1/(1 − x)²,
    d/dx [Σ xⁿ] = Σ n x^(n−1) = 1 + 2x + 3x² + 4x³ + ….

  Therefore:

    1/(1 − x)² = Σₙ₌₁^∞ n x^(n−1)    for |x| < 1.

THE EXAMPLE: DERIVING THE SERIES OF ln((1 + x)/(1 − x))

  Starting with ln(1 + x) and ln(1 − x):

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …,
    ln(1 − x) = −x − x²/2 − x³/3 − x⁴/4 − ….

  Subtract:

    ln((1 + x)/(1 − x)) = ln(1 + x) − ln(1 − x)
                        = 2x + 2x³/3 + 2x⁵/5 + ….

  Only odd powers survive. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 20.1 (DIRECT COMPUTATION, eˣ AT 1)

  Find the Taylor series of eˣ centered at a = 1.

  f⁽ⁿ⁾(x) = eˣ, so f⁽ⁿ⁾(1) = e for all n.

  Therefore:

    eˣ = Σₙ₌₀^∞ e/n! · (x − 1)ⁿ = e[1 + (x − 1) + (x − 1)²/2! + …].

  Radius of convergence: R = ∞. ✓

EXAMPLE 20.2 (DIRECT COMPUTATION, sin x AT π/2)

  Find the Taylor series of sin x centered at a = π/2.

  f(x) = sin x,  f(π/2) = 1,
  f'(x) = cos x,  f'(π/2) = 0,
  f''(x) = −sin x,  f''(π/2) = −1,
  f'''(x) = −cos x,  f'''(π/2) = 0,
  f⁽⁴⁾(x) = sin x,  f⁽⁴⁾(π/2) = 1,
  ….

  Only even derivatives are nonzero, alternating 1, −1, 1, −1.

  Therefore:

    sin x = Σₖ₌₀^∞ (−1)ᵏ · (x − π/2)^(2k)/(2k)!
          = 1 − (x − π/2)²/2! + (x − π/2)⁴/4! − ….

  Note: this is just the cos series in (x − π/2), reflecting sin x = cos(x − π/2). ✓

EXAMPLE 20.3 (DIRECT COMPUTATION, 1/x AT a = 2)

  Find the Taylor series of f(x) = 1/x centered at a = 2.

  f(x) = x^(−1),  f(2) = 1/2,
  f'(x) = −x^(−2),  f'(2) = −1/4,
  f''(x) = 2x^(−3),  f''(2) = 2/8 = 1/4,
  f'''(x) = −6x^(−4),  f'''(2) = −6/16 = −3/8,
  ….

  In general, f⁽ⁿ⁾(x) = (−1)ⁿ n! x^(−(n+1)), so f⁽ⁿ⁾(2) = (−1)ⁿ n!/2^(n+1).

  Therefore:

    1/x = Σₙ₌₀^∞ (−1)ⁿ n!/(n! 2^(n+1)) · (x − 2)ⁿ
        = Σₙ₌₀^∞ (−1)ⁿ/2^(n+1) · (x − 2)ⁿ
        = (1/2) Σₙ₌₀^∞ (−(x − 2)/2)ⁿ.

  This is a geometric series with ratio −(x − 2)/2. It converges when
  |x − 2| < 2, i.e. 0 < x < 4. ✓

EXAMPLE 20.4 (SUBSTITUTION, e^(−x²))

  Find the Maclaurin series of e^(−x²).

  Start with eᵘ = Σ uⁿ/n!. Substitute u = −x²:

    e^(−x²) = Σ (−x²)ⁿ/n! = Σ (−1)ⁿ x^(2n)/n!.

  Expanded:

    e^(−x²) = 1 − x² + x⁴/2 − x⁶/6 + ….

  Radius of convergence: R = ∞. ✓

EXAMPLE 20.5 (SUBSTITUTION, 1/(1 − 2x))

  Find the Maclaurin series of 1/(1 − 2x).

  Start with 1/(1 − u) = Σ uⁿ for |u| < 1. Substitute u = 2x:

    1/(1 − 2x) = Σ (2x)ⁿ = Σ 2ⁿ xⁿ.

  Convergence: |2x| < 1, i.e. |x| < 1/2. ✓

EXAMPLE 20.6 (SUBSTITUTION, x/(1 + x²))

  Find the Maclaurin series of x/(1 + x²).

  Start with 1/(1 + u) = Σ (−1)ⁿ uⁿ for |u| < 1. Substitute u = x²:

    1/(1 + x²) = Σ (−1)ⁿ x^(2n).

  Multiply by x:

    x/(1 + x²) = Σ (−1)ⁿ x^(2n+1).

  Convergence: |x| < 1. ✓

EXAMPLE 20.7 (INTEGRATION, erf(x))

  Find the Maclaurin series of erf(x) = (2/√π) ∫₀^x e^(−t²) dt.

  Use the series from Example 20.4:

    e^(−t²) = Σₙ₌₀^∞ (−1)ⁿ t^(2n)/n!.

  Integrate term by term:

    ∫₀^x e^(−t²) dt = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/[n! (2n + 1)].

  Therefore:

    erf(x) = (2/√π) Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/[n! (2n + 1)].

  Radius of convergence: R = ∞. ✓

EXAMPLE 20.8 (INTEGRATION, Si(x))

  Find the Maclaurin series of Si(x) = ∫₀^x sin t/t dt.

  Use the sin series:

    sin t/t = 1 − t²/3! + t⁴/5! − t⁶/7! + ….

  Integrate term by term:

    Si(x) = x − x³/(3 · 3!) + x⁵/(5 · 5!) − x⁷/(7 · 7!) + ….

  Radius of convergence: R = ∞. ✓

EXAMPLE 20.9 (DIFFERENTIATION, 1/(1 − x)²)

  Find the Maclaurin series of 1/(1 − x)².

  Differentiate the geometric series:

    d/dx [1/(1 − x)] = 1/(1 − x)²,
    d/dx [Σ xⁿ] = Σₙ₌₁^∞ n x^(n−1).

  Therefore:

    1/(1 − x)² = Σₙ₌₁^∞ n x^(n−1) = 1 + 2x + 3x² + 4x³ + ….

  Convergence: |x| < 1. ✓

EXAMPLE 20.10 (MULTIPLICATION, eˣ · sin x)

  Find the first four terms of eˣ sin x at 0.

  eˣ = 1 + x + x²/2 + x³/6 + …,
  sin x = x − x³/6 + ….

  Multiply, keeping terms up to x³:

    1 · (x − x³/6)        = x − x³/6,
    x · (x − 0)           = x²,
    x²/2 · (x − 0)        = x³/2,
    x³/6 · (x − 0)        = 0 (x⁴ and higher).

  Sum:

    eˣ sin x = x + x² + (−1/6 + 1/2)x³ + O(x⁴)
             = x + x² + (1/3)x³ + O(x⁴).

  ✓

EXAMPLE 20.11 (DIVISION, tan x)

  Find the first three terms of tan x = sin x/cos x.

  sin x = x − x³/6 + O(x⁵),
  cos x = 1 − x²/2 + O(x⁴).

  Use long division:

    (x − x³/6)/(1 − x²/2) = x · (1 − x²/6)/(1 − x²/2)
                          = x · (1 − x²/6)(1 + x²/2 + …)
                          = x · (1 + x²/2 − x²/6 + …)
                          = x · (1 + x²/3 + …)
                          = x + x³/3 + O(x⁵).

  ✓

EXAMPLE 20.12 (PARTIAL FRACTIONS, 1/(1 − x²))

  Find the Maclaurin series of 1/(1 − x²).

  Partial fractions:

    1/(1 − x²) = 1/2 · [1/(1 − x) + 1/(1 + x)].

  Use the geometric series:

    1/(1 − x) = Σ xⁿ,
    1/(1 + x) = Σ (−1)ⁿ xⁿ.

  Add:

    1/(1 − x²) = 1/2 Σ [1 + (−1)ⁿ] xⁿ = Σ x^(2n).

  This is the geometric series in x², consistent with direct substitution. ✓

EXAMPLE 20.13 (PARTIAL FRACTIONS, 1/(1 − x)(1 − 2x))

  Find the Maclaurin series of 1/[(1 − x)(1 − 2x)].

  Partial fractions:

    1/[(1 − x)(1 − 2x)] = A/(1 − x) + B/(1 − 2x).

  Solve: 1 = A(1 − 2x) + B(1 − x). At x = 1: 1 = −A → A = −1. At x = 1/2:
  1 = B/2 → B = 2.

  So:

    1/[(1 − x)(1 − 2x)] = −1/(1 − x) + 2/(1 − 2x).

  Expand:

    = −Σ xⁿ + 2 Σ (2x)ⁿ = Σ (2^(n+1) − 1) xⁿ.

  Convergence: |x| < 1/2 (the smaller radius). ✓

EXAMPLE 20.14 (RECENTERING, eˣ AT a = 2)

  Find the Taylor series of eˣ centered at a = 2 using substitution.

  Write eˣ = e² · e^(x − 2). Then use the eᵘ series with u = x − 2:

    eˣ = e² Σₙ₌₀^∞ (x − 2)ⁿ/n!.

  Radius of convergence: R = ∞. ✓

EXAMPLE 20.15 (RECENTERING, ln x AT a = 3)

  Find the Taylor series of ln x centered at a = 3.

  Write ln x = ln(3 + (x − 3)) = ln 3 + ln(1 + (x − 3)/3).

  Use the ln(1 + u) series with u = (x − 3)/3:

    ln x = ln 3 + Σₙ₌₁^∞ (−1)^(n+1) · (x − 3)ⁿ/(n · 3ⁿ).

  Convergence: |(x − 3)/3| < 1, i.e. 0 < x < 6. ✓

EXAMPLE 20.16 (ERROR ESTIMATE, sin 0.1)

  Approximate sin 0.1 using P₃(x) = x − x³/6, and estimate the error.

  P₃(0.1) = 0.1 − 0.001/6 ≈ 0.0998333.

  Lagrange remainder (n = 3, a = 0):

    R₃(x) = f⁽⁴⁾(c)/4! · x⁴ = sin(c)/24 · x⁴

  (since f⁽⁴⁾(x) = sin x). On [0, 0.1], |sin c| ≤ sin 0.1 < 0.1, so:

    |R₃(0.1)| ≤ 0.1 · 0.1⁴/24 = 10⁻⁵/24 ≈ 4.2 × 10⁻⁷.

  So the approximation is accurate to about 4 × 10⁻⁷. ✓

EXAMPLE 20.17 (ERROR ESTIMATE, ln 1.1)

  Approximate ln 1.1 using P₃(x) = x − x²/2 + x³/3, and estimate the error.

  P₃(0.1) = 0.1 − 0.005 + 0.000333… ≈ 0.0953333.

  Lagrange remainder (n = 3, a = 0):

    R₃(x) = f⁽⁴⁾(c)/4! · x⁴.

  f⁽⁴⁾(x) = −6/(1 + x)⁴, so |f⁽⁴⁾(c)| ≤ 6 for c ∈ [0, 0.1]. Thus:

    |R₃(0.1)| ≤ 6/24 · 0.1⁴ = 0.25 · 10⁻⁴ = 2.5 × 10⁻⁵.

  So the approximation is accurate to about 2.5 × 10⁻⁵. ✓

EXAMPLE 20.18 (FINDING A DEGREE FOR A TOLERANCE)

  How many terms of the eˣ series are needed to approximate e^1 to within
  10⁻⁴?

  Lagrange remainder for eˣ at 0:

    |Rₙ(1)| ≤ e/ (n + 1)!.

  We need e/(n+1)! < 10⁻⁴, i.e. (n+1)! > e · 10⁴ ≈ 2.7 × 10⁴.

  Check: 8! = 40320 > 2.7 × 10⁴. So n + 1 = 8, i.e. n = 7.

  So the degree-7 Taylor polynomial (8 terms) suffices. ✓

EXAMPLE 20.19 (BINOMIAL SERIES, √1.1)

  Approximate √1.1 = (1 + 0.1)^(1/2) using the binomial series.

  (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + ….

  At x = 0.1:

    1 + 0.05 − 0.00125 + 0.0000625 − … ≈ 1.0488125.

  The actual value is √1.1 ≈ 1.0488088, so the four-term approximation is
  accurate to about 4 × 10⁻⁶. ✓

EXAMPLE 20.20 (SERIES OF A RATIONAL FUNCTION VIA GEOMETRIC SERIES)

  Find the Maclaurin series of (3x + 2)/(1 − x²).

  Write:

    (3x + 2)/(1 − x²) = (3x + 2) Σ x^(2n)
                      = 3x Σ x^(2n) + 2 Σ x^(2n)
                      = 3 Σ x^(2n+1) + 2 Σ x^(2n)
                      = 2 + 3x + 2x² + 3x³ + 2x⁴ + 3x⁵ + ….

  Convergence: |x| < 1. ✓

EXAMPLE 20.21 (SERIES OF cos x / x)

  Find the Maclaurin series of cos x/x (for x ≠ 0).

  cos x = 1 − x²/2! + x⁴/4! − ….

  Divide by x:

    cos x/x = 1/x − x/2! + x³/4! − ….

  Note: this is a Laurent-type series (includes x⁻¹), not a Taylor series
  at 0 (since cos x/x is not defined at 0). However, it converges for all
  x ≠ 0. ✓

EXAMPLE 20.22 (SERIES OF sin(x²))

  Find the Maclaurin series of sin(x²).

  Substitute u = x² in sin u = u − u³/6 + u⁵/120 − …:

    sin(x²) = x² − x⁶/6 + x¹⁰/120 − ….

  ✓

EXAMPLE 20.23 (SERIES OF arctan(x/2))

  Find the Maclaurin series of arctan(x/2).

  Use arctan u = u − u³/3 + u⁵/5 − … with u = x/2:

    arctan(x/2) = x/2 − x³/24 + x⁵/160 − ….

  Convergence: |x/2| ≤ 1, i.e. |x| ≤ 2. ✓

EXAMPLE 20.24 (SERIES OF ln((1 + x)/(1 − x)))

  Find the Maclaurin series of ln((1 + x)/(1 − x)).

  Use ln(1 + x) − ln(1 − x):

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …,
    ln(1 − x) = −x − x²/2 − x³/3 − x⁴/4 − ….

  Subtract:

    ln((1 + x)/(1 − x)) = 2x + 2x³/3 + 2x⁵/5 + ….

  Convergence: |x| < 1. ✓

EXAMPLE 20.25 (INTEGRATION, ∫₀^x cos t² dt)

  Find the Maclaurin series of ∫₀^x cos t² dt.

  cos u = 1 − u²/2 + u⁴/24 − ….

  Substitute u = t²:

    cos t² = 1 − t⁴/2 + t⁸/24 − ….

  Integrate:

    ∫₀^x cos t² dt = x − x⁵/10 + x⁹/216 − ….

  ✓

EXAMPLE 20.26 (TERM-BY-TERM INTEGRATION, π)

  Use the arctan series to approximate π.

  arctan 1 = π/4, and:

    arctan x = x − x³/3 + x⁵/5 − x⁷/7 + ….

  At x = 1:

    π/4 = 1 − 1/3 + 1/5 − 1/7 + …,

  so:

    π = 4(1 − 1/3 + 1/5 − 1/7 + …).

  This is the Leibniz formula for π. It converges slowly (alternating
  harmonic-like), but it is a famous example of a Taylor-series identity. ✓

EXAMPLE 20.27 (SERIES OF eˣ / (1 − x))

  Find the first four terms of eˣ/(1 − x) at 0.

  Multiply the two series:

    eˣ = 1 + x + x²/2 + x³/6 + …,
    1/(1 − x) = 1 + x + x² + x³ + ….

  Convolution up to x³:

    coefficient of x⁰: 1·1 = 1,
    coefficient of x¹: 1·1 + 1·1 = 2,
    coefficient of x²: 1·1 + 1·1 + 1/2·1 = 2.5,
    coefficient of x³: 1·1 + 1·1 + 1/2·1 + 1/6·1 = 8/3 ≈ 2.667.

  So:

    eˣ/(1 − x) = 1 + 2x + (5/2)x² + (8/3)x³ + O(x⁴).

  ✓

EXAMPLE 20.28 (SERIES OF ∫₀^x e^(−t²) dt)

  Find the Maclaurin series of ∫₀^x e^(−t²) dt.

  e^(−t²) = Σ (−1)ⁿ t^(2n)/n!.

  Integrate:

    ∫₀^x e^(−t²) dt = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/[n! (2n + 1)].

  ✓

EXAMPLE 20.29 (ERROR ESTIMATE WITH ALTERNATING SERIES)

  Estimate the error in approximating sin 0.5 by P₅(x) = x − x³/6 + x⁵/120.

  The sin series at x = 0.5 is alternating with decreasing terms (once
  beyond a point), so the alternating series estimate gives:

    |R₅(0.5)| ≤ |next term| = |−0.5⁷/7!| = 0.5⁷/5040 ≈ 7.8 × 10⁻⁶.

  So the approximation is accurate to about 8 × 10⁻⁶. ✓

EXAMPLE 20.30 (CONVERGENCE OF A RECENTERED SERIES)

  Find the interval of convergence of the Taylor series of 1/(1 + x)
  centered at a = 2.

  Write 1/(1 + x) = 1/(3 + (x − 2)) = (1/3) · 1/(1 + (x − 2)/3).

  This is geometric with ratio −(x − 2)/3, so it converges when
  |x − 2|/3 < 1, i.e. |x − 2| < 3, i.e. −1 < x < 5.

  So the interval is (−1, 5). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (CALCULUS AND ANALYSIS)

  - Power-series solutions of differential equations (series methods for
    y' = f(x, y), linear ODEs with variable coefficients, Bessel's equation,
    Legendre's equation).
  - Approximation of transcendental functions (calculators, numerical
    libraries).
  - Computing definite integrals that have no elementary antiderivative
    (e.g., ∫ e^(−x²) dx, ∫ sin(x²) dx) by term-by-term integration.
  - Evaluating limits using series (Taylor expansions often resolve
    indeterminate forms faster than L'Hôpital).
  - Proving inequalities and estimating constants.
  - The theory of analytic functions (complex analysis): every analytic
    function has a Taylor series, and the radius of convergence is the
    distance to the nearest singularity.

PHYSICS AND ENGINEERING

  - Small-angle approximations: sin θ ≈ θ, cos θ ≈ 1 − θ²/2, tan θ ≈ θ for
    small θ, derived from Taylor series.
  - Linearization of nonlinear systems: replacing f(x) by its tangent line
    near an equilibrium point.
  - Perturbation theory: expanding solutions in a small parameter ε.
  - Wave mechanics: expanding the dispersion relation for small wavenumbers.
  - Relativistic corrections: expanding 1/√(1 − v²/c²) in powers of v/c.
  - Quantum mechanics: the harmonic oscillator and the hydrogen atom use
    series expansions.

PROBABILITY AND STATISTICS

  - Moment generating functions: M(t) = E[e^(tX)] = 1 + t E[X] + t²/2! E[X²] + ….
  - Characteristic functions: φ(t) = E[e^(itX)], similarly expanded.
  - Delta method: approximating the distribution of a function of a random
    variable by a first- or second-order Taylor expansion.
  - Central Limit Theorem proof: using characteristic-function expansions.

FINANCE AND ECONOMICS

  - Bond pricing: the price of a bond is a present-value sum, and Taylor
    expansions give duration and convexity (sensitivity to interest rates).
  - Option pricing: the Black-Scholes formula uses Taylor expansions of the
    log-normal distribution.
  - Risk management: Taylor approximations (delta, gamma) of portfolio
    sensitivities.

COMPUTER SCIENCE AND NUMERICAL ANALYSIS

  - Floating-point arithmetic: computing sin, cos, exp, log uses truncated
    Taylor (or minimax/Chebyshev) series.
  - Numerical differentiation and integration: finite-difference formulas are
    derived from Taylor expansions.
  - ODE solvers: Runge-Kutta methods and multistep methods are derived from
    Taylor expansions.
  - Automatic differentiation: propagating derivatives through a computation
    is equivalent to manipulating Taylor series.
  - Algorithm analysis: Taylor expansions of running-time expressions.

EVERYDAY ANALOGIES

  - Approximating a curve by its tangent line (first-order Taylor) is like
    approximating a hill by its slope at a point.
  - Approximating by a parabola (second-order Taylor) captures the curvature
    as well.
  - Higher-order Taylor polynomials hug the curve more closely near the
    center.
  - The Taylor series is the "infinite" version, becoming exact on its
    interval of convergence.

THE UNIFYING IDEA

  Taylor series encode the local behavior of a function (value, slope,
  curvature, …) at a single point and reconstruct the function from that
  data. They are the bridge between differentiation (which produces the
  coefficients) and infinite series (which sum them back to the function).
  The two special cases Maclaurin series (center 0) and general Taylor
  series (center a) cover all the standard expansions. The remainder
  formula quantifies the approximation error, making Taylor series a
  practical numerical tool as well as a theoretical device. Every standard
  expansion in Calculus 2 is derived from the geometric series by
  substitution, differentiation, or integration, so mastering those
  techniques is the key to the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING THE FACTORIAL IN THE DENOMINATOR.
     The coefficient is f⁽ⁿ⁾(a)/n!, not f⁽ⁿ⁾(a). Omitting the factorial is
     the single most common error. It produces a divergent series or a
     wrong function.

  2. EVALUATING THE DERIVATIVES AT x INSTEAD OF a.
     The coefficients are f⁽ⁿ⁾(a), not f⁽ⁿ⁾(x). If you leave x in the
     coefficients, you have not produced a power series at all.

  3. USING THE WRONG POWER OF (x − a).
     The n-th term has (x − a)ⁿ, not (x − a)^(n−1) or (x − a)^(n+1). The
     index n starts at 0, so the first term is f(a)(x − a)⁰ = f(a).

  4. CONFUSING TAYLOR POLYNOMIAL AND TAYLOR SERIES.
     A Taylor polynomial is a finite truncation. A Taylor series is the
     infinite sum. When asked for a polynomial of degree n, stop at the
     n-th term; when asked for the series, write the infinite sum.

  5. CONFUSING MACLAURIN AND GENERAL TAYLOR.
     A Maclaurin series is centered at 0. A Taylor series can be centered at
     any a. Forgetting the (x − a) vs x distinction leads to wrong answers
     for centered series.

  6. FORGETTING THE INTERVAL OF CONVERGENCE.
     Every Taylor series has an interval of convergence. Writing the series
     without stating the interval (or using it outside the interval) is
     incomplete. For sin, cos, and eˣ, the interval is all reals; for
     ln(1 + x), arctan x, and 1/(1 − x), it is bounded.

  7. ASSUMING THE TAYLOR SERIES ALWAYS CONVERGES TO f.
     A Taylor series can diverge, or can converge to a different function
     (especially for non-analytic functions like e^(−1/x²)). For the standard
     functions in Calculus 2, the Taylor series converges to f on its
     interval of convergence, but this must be checked (using the remainder
     formula) for rigorous statements.

  8. MISCOMPUTING THE DERIVATIVES OF ln(1 + x) OR arctan x.
     The derivatives of ln(1 + x) alternate in sign and involve factorials;
     the derivatives of arctan x cycle in a more subtle way. Careful
     computation (or, better, derivation via integration of the geometric
     series) avoids errors.

  9. FORGETTING THAT THE DERIVATIVE OF sin IS cos AND THE DERIVATIVE OF cos
     IS −sin.
     The sign alternation in the sin and cos series comes directly from this.
     A sign error in the derivative cycle produces a wrong series.

  10. FORGETTING THE (−1)ⁿ OR (−1)^(n+1) SIGN IN ALTERNATING SERIES.
      The sin, cos, ln(1 + x), and arctan series alternate. The signs are
      (−1)ᵏ, (−1)ᵏ, (−1)^(n+1), and (−1)ⁿ respectively. Confusing the
      starting sign produces wrong series.

  11. USING THE WRONG SIGN IN THE LAGRANGE REMAINDER.
      The remainder is Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹, with
      (n + 1) in both the derivative and the factorial, and (x − a) raised
      to n + 1 (not n). A common error is to write n instead of n + 1.

  12. FORGETTING THAT c IS UNKNOWN IN THE LAGRANGE REMAINDER.
      The Lagrange remainder is an existence statement: there exists some c
      between a and x. You cannot compute c; you bound it. Presenting a
      numerical value for c (except in special cases) is an error.

  13. MISCOMPUTING THE INTERVAL OF CONVERGENCE FOR A CENTERED SERIES.
      For a series centered at a, the interval is centered at a. For
      ln x centered at a = 1, the interval is 0 < x ≤ 2 (not −1 < x ≤ 1).
      Forgetting to shift the interval is a common error.

  14. FORGETTING TO CHECK THE ENDPOINTS OF THE INTERVAL.
      The Ratio Test gives the open interval; the endpoints must be checked
      separately (using the Alternating Series Test, the p-series test, or
      the nth-term test). Forgetting this can miss a convergent endpoint.

  15. ASSUMING TERM-BY-TERM DIFFERENTIATION OR INTEGRATION IS ALWAYS VALID.
      Term-by-term operations are valid only inside the interval of
      convergence (|x − a| < R). Using them outside the interval (or at the
      endpoints without checking) is an error.

  16. LOSING THE CONSTANT OF INTEGRATION IN TERM-BY-TERM INTEGRATION.
      When integrating a series to get a new series (e.g., arctan x from
      1/(1 + x²)), the constant is determined by evaluating at the center
      (arctan 0 = 0). Forgetting to check the constant gives the wrong
      series.

  17. CONFUSING THE SERIES FOR ln(1 + x) AND ln(1 − x).
      ln(1 + x) = x − x²/2 + x³/3 − …,
      ln(1 − x) = −x − x²/2 − x³/3 − ….
      The signs are different; confusing them produces wrong results.

  18. USING THE SERIES FOR ln(1 + x) TO COMPUTE ln x WITHOUT RECENTERING.
      The series ln(1 + x) is valid for −1 < x ≤ 1. To compute ln x for
      x > 1, you must recenter (e.g., ln x = ln(1 + (x − 1)) around a = 1)
      or use a different series. Using the series outside its interval is an
      error.

  19. FORGETTING THAT THE BINOMIAL SERIES TERMINATES FOR NONNEGATIVE
      INTEGER p.
      For p a nonnegative integer, (1 + x)^p is a polynomial of degree p,
      and the binomial series truncates after p + 1 terms. Forgetting this
      (and writing an infinite series) is unnecessary but not wrong; more
      importantly, the generalized binomial coefficient C(p, n) = 0 for
      n > p when p is a nonnegative integer, so the infinite series reduces
      to the polynomial.

  20. MISCOMPUTING THE GENERALIZED BINOMIAL COEFFICIENT.
      C(p, n) = p(p − 1)(p − 2)⋯(p − n + 1)/n!. For p = 1/2 and n = 3, this
      is (1/2)(−1/2)(−3/2)/6 = 3/8/6 = 1/16. Careless sign or arithmetic
      errors are common.

  21. APPLYING THE RATIO TEST TO A SERIES WITH MISSING TERMS.
      The sin and cos series have only odd or even powers. The Ratio Test
      must be applied to the ratio of consecutive NONZERO terms (which
      differ by a factor of x²), not to aₙ₊₁/aₙ (which may be 0/0 or
      undefined). Alternatively, treat the series as Σ bₖ in the even/odd
      index.

  22. FORGETTING THAT THE REMAINDER FORMULA REQUIRES n + 1 CONTINUOUS
      DERIVATIVES.
      The Lagrange remainder requires f⁽ⁿ⁺¹⁾ continuous on the interval
      between a and x. For most standard functions this holds, but it must
      be checked for piecewise-defined or non-smooth functions.

  23. CONFUSING THE TAYLOR SERIES OF f(x) WITH THE TAYLOR SERIES OF f(x + a).
      The Taylor series of f(x) centered at a is a series in (x − a). The
      Taylor series of f(x + a) centered at 0 is the same series written in
      x. These are the same object, re-expressed. Confusing the variable
      shift is a common source of errors in recentering problems.

  24. ASSUMING THE TAYLOR SERIES IS UNIQUE TO THE FUNCTION.
      The Taylor series is unique GIVEN THE FUNCTION AND CENTER, but
      different functions can have the same Taylor series at a point (for
      example, e^(−1/x²) for x ≠ 0 and 0 at x = 0 has the zero Taylor
      series at 0, same as the zero function). This is why analyticity
      matters: analytic functions are uniquely determined by their Taylor
      series, but non-analytic functions are not.

  25. FORGETTING THAT THE SERIES FOR sin x AND cos x CONVERGE EVERYWHERE,
      BUT ln(1 + x) AND arctan x DO NOT.
      This is a practical point: when approximating sin or cos, you can use
      the series at any x (though many terms are needed for large |x|). When
      approximating ln(1 + x) or arctan x, you must stay within the interval
      of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the Maclaurin series of e^(2x).
     Solution: eᵘ = Σ uⁿ/n! with u = 2x gives Σ 2ⁿ xⁿ/n!. ✓

  2. Find the Maclaurin series of e^(−x).
     Solution: Σ (−x)ⁿ/n! = Σ (−1)ⁿ xⁿ/n!. ✓

  3. Find the Maclaurin series of e^(x²).
     Solution: Σ x^(2n)/n!. ✓

  4. Find the Maclaurin series of sin(3x).
     Solution: Σₖ₌₀^∞ (−1)ᵏ (3x)^(2k+1)/(2k+1)! = Σ (−1)ᵏ 3^(2k+1) x^(2k+1)/(2k+1)!. ✓

  5. Find the Maclaurin series of cos(2x).
     Solution: Σₖ₌₀^∞ (−1)ᵏ (2x)^(2k)/(2k)! = Σ (−1)ᵏ 4ᵏ x^(2k)/(2k)!. ✓

  6. Find the Maclaurin series of cos(x²).
     Solution: Substitute u = x² into cos u: Σ (−1)ᵏ x^(4k)/(2k)!. ✓

  7. Find the Maclaurin series of x sin x.
     Solution: Multiply x by sin x: Σ (−1)ᵏ x^(2k+2)/(2k+1)!. ✓

  8. Find the Maclaurin series of sin²x.
     Solution: Use sin²x = (1 − cos 2x)/2 and the cos 2x series:
     (1 − Σ (−1)ᵏ (2x)^(2k)/(2k)!)/2 = x² − x⁴/3 + 2x⁶/45 − …. ✓

  9. Find the Maclaurin series of 1/(1 − 3x).
     Solution: Σ (3x)ⁿ = Σ 3ⁿ xⁿ, |x| < 1/3. ✓

  10. Find the Maclaurin series of 1/(1 + 2x).
      Solution: Σ (−2x)ⁿ = Σ (−1)ⁿ 2ⁿ xⁿ, |x| < 1/2. ✓

  11. Find the Maclaurin series of 1/(3 − x).
      Solution: (1/3)Σ (x/3)ⁿ = Σ xⁿ/3^(n+1), |x| < 3. ✓

  12. Find the Maclaurin series of 1/(1 + x²).
      Solution: Σ (−1)ⁿ x^(2n), |x| < 1. ✓

  13. Find the Maclaurin series of x/(1 + x).
      Solution: x Σ (−1)ⁿ xⁿ = Σ (−1)ⁿ x^(n+1) = Σₘ₌₁^∞ (−1)^(m−1) xᵐ, |x| < 1. ✓

  14. Find the Maclaurin series of ln(1 + 2x).
      Solution: Σₙ₌₁^∞ (−1)^(n+1) (2x)ⁿ/n = Σ (−1)^(n+1) 2ⁿ xⁿ/n, |x| < 1/2. ✓

  15. Find the Maclaurin series of ln(1 − x).
      Solution: −Σₙ₌₁^∞ xⁿ/n, |x| < 1. ✓

  16. Find the Maclaurin series of arctan(2x).
      Solution: Σₙ₌₀^∞ (−1)ⁿ (2x)^(2n+1)/(2n+1) = Σ (−1)ⁿ 2^(2n+1) x^(2n+1)/(2n+1), |x| ≤ 1/2. ✓

  17. Find the Maclaurin series of x arctan x.
      Solution: x Σ (−1)ⁿ x^(2n+1)/(2n+1) = Σ (−1)ⁿ x^(2n+2)/(2n+1), |x| ≤ 1. ✓

  18. Find the Maclaurin series of (1 + x)^(1/2).
      Solution: 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …, |x| < 1. ✓

  19. Find the Maclaurin series of (1 − x)^(−1/2).
      Solution: Substitute u = −x in (1 + u)^(−1/2): 1 + x/2 + 3x²/8 + 5x³/16 + …, |x| < 1. ✓

  20. Find the Taylor series of eˣ centered at a = 3.
      Solution: e³ Σ (x − 3)ⁿ/n!. ✓

  21. Find the Taylor series of sin x centered at a = π/4.
      Solution: f(π/4) = 1/√2, f'(π/4) = 1/√2, f''(π/4) = −1/√2, f'''(π/4) = −1/√2. The series is
      (1/√2)[1 + (x − π/4) − (x − π/4)²/2! − (x − π/4)³/3! + (x − π/4)⁴/4! + …]. ✓

  22. Find the Taylor series of ln x centered at a = 2.
      Solution: ln 2 + Σₙ₌₁^∞ (−1)^(n+1) (x − 2)ⁿ/(n · 2ⁿ), 0 < x ≤ 4. ✓

  23. Find the Taylor series of 1/x centered at a = 1.
      Solution: Σₙ₌₀^∞ (−1)ⁿ (x − 1)ⁿ, 0 < x < 2. ✓

  24. Find the Taylor series of 1/x centered at a = 3.
      Solution: (1/3) Σₙ₌₀^∞ (−1)ⁿ (x − 3)ⁿ/3ⁿ = Σ (−1)ⁿ (x − 3)ⁿ/3^(n+1), 0 < x < 6. ✓

  25. Find the Taylor series of √x centered at a = 1.
      Solution: √x = (1 + (x − 1))^(1/2) = Σₙ₌₀^∞ C(1/2, n)(x − 1)ⁿ. The first terms:
      1 + (x − 1)/2 − (x − 1)²/8 + (x − 1)³/16 − …, 0 < x < 2. ✓

  26. Approximate e^0.2 using the first four terms of the eˣ series.
      Solution: 1 + 0.2 + 0.04/2 + 0.008/6 = 1 + 0.2 + 0.02 + 0.0013333 ≈ 1.2213333. ✓

  27. Approximate sin 0.2 using the first three terms.
      Solution: 0.2 − 0.008/6 + 0.00032/120 = 0.2 − 0.0013333 + 0.0000027 ≈ 0.1986694. ✓

  28. Approximate cos 0.2 using the first three terms.
      Solution: 1 − 0.04/2 + 0.0016/24 = 1 − 0.02 + 0.0000667 ≈ 0.9800667. ✓

  29. Approximate ln 1.2 using the first three terms of the ln(1 + x) series.
      Solution: 0.2 − 0.04/2 + 0.008/3 = 0.2 − 0.02 + 0.0026667 ≈ 0.1826667. ✓

  30. Approximate arctan 0.5 using the first three terms.
      Solution: 0.5 − 0.125/3 + 0.03125/5 = 0.5 − 0.0416667 + 0.00625 ≈ 0.4645833. ✓

  31. Estimate the error in approximating e^0.5 by P₃(0.5) = 1 + 0.5 + 0.125 + 0.0208333.
      Solution: Lagrange remainder |R₃(0.5)| ≤ e^0.5 · 0.5⁴/4! ≈ 1.6487 · 0.0625/24 ≈ 0.0043. ✓

  32. Estimate the error in approximating sin 0.5 by P₃(0.5) = 0.5 − 0.125/6.
      Solution: Lagrange remainder |R₃(0.5)| ≤ 0.5⁵/5! = 0.03125/120 ≈ 0.00026. ✓

  33. Estimate the error in approximating cos 0.5 by P₄(0.5) = 1 − 0.125 + 0.015625/24.
      Solution: Lagrange remainder |R₄(0.5)| ≤ 0.5⁶/6! = 0.015625/720 ≈ 2.2 × 10⁻⁵. ✓

  34. How many terms of the eˣ series are needed to approximate e^0.5 to
      within 10⁻⁶?
      Solution: |Rₙ(0.5)| ≤ e^0.5 · 0.5^(n+1)/(n+1)!. Need
      e^0.5 · 0.5^(n+1)/(n+1)! < 10⁻⁶. Check n = 7: 1.6487 · 0.5⁸/8! =
      1.6487 · 0.00390625/40320 ≈ 1.6 × 10⁻⁷ < 10⁻⁶. So n = 7 suffices. ✓

  35. Find the first four nonzero terms of eˣ cos x.
      Solution: (1 + x + x²/2 + x³/6)(1 − x²/2) = 1 + x + 0·x² + (−1/3)x³ + ….
      So eˣ cos x = 1 + x − x³/3 + …. ✓

  36. Find the first three nonzero terms of sin x / x.
      Solution: 1 − x²/6 + x⁴/120 − …. ✓

  37. Find the first three nonzero terms of tan x.
      Solution: x + x³/3 + 2x⁵/15 + …. ✓

  38. Find the first three nonzero terms of sec x = 1/cos x.
      Solution: 1 + x²/2 + 5x⁴/24 + …. ✓

  39. Find the first three nonzero terms of ln(cos x).
      Solution: −x²/2 − x⁴/12 − …. ✓

  40. Find the first three nonzero terms of e^(sin x).
      Solution: 1 + x + x²/2 − x⁴/8 + …. ✓

  41. Find the Maclaurin series of ∫₀^x sin(t²) dt.
      Solution: Σₙ₌₀^∞ (−1)ⁿ x^(4n+3)/[(2n+1)!(4n+3)]. ✓

  42. Find the Maclaurin series of ∫₀^x e^(−t) dt.
      Solution: Σₙ₌₀^∞ (−1)ⁿ x^(n+1)/(n+1)! = 1 − e^(−x) (the integral), so
      ∫₀^x e^(−t) dt = 1 − e^(−x) = Σₙ₌₁^∞ (−1)^(n+1) xⁿ/n!. ✓

  43. Find the Maclaurin series of ∫₀^x 1/(1 + t²) dt.
      Solution: arctan x = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/(2n+1). ✓

  44. Find the Maclaurin series of ∫₀^x 1/(1 − t) dt.
      Solution: −ln(1 − x) = Σₙ₌₁^∞ xⁿ/n. ✓

  45. Find the Maclaurin series of d/dx [sin x / x].
      Solution: Differentiate 1 − x²/6 + x⁴/120 − … term by term:
      −x/3 + x³/30 − …. ✓

  46. Find the Maclaurin series of d/dx [e^(−x²)].
      Solution: Differentiate 1 − x² + x⁴/2 − … term by term: −2x + 2x³ − …. ✓

  47. Find the interval of convergence of the Maclaurin series of 1/(1 + x).
      Solution: |x| < 1, i.e. −1 < x < 1. At x = ±1, the series diverges
      (terms do not tend to 0). So the interval is (−1, 1). ✓

  48. Find the interval of convergence of the Maclaurin series of ln(1 + x).
      Solution: −1 < x ≤ 1. (At x = 1: alternating harmonic, converges; at
      x = −1: negative harmonic, diverges.) ✓

  49. Find the interval of convergence of the Maclaurin series of arctan x.
      Solution: −1 ≤ x ≤ 1. (At x = ±1: alternating harmonic-like, both
      converge.) ✓

  50. Find the Taylor series of 1/(1 − x) centered at a = 2 and its interval.
      Solution: 1/(1 − x) = −1/(1 + (x − 2)) = −Σ (−1)ⁿ (x − 2)ⁿ = Σ (−1)^(n+1)(x − 2)ⁿ,
      valid for |x − 2| < 1, i.e. 1 < x < 3. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TAYLOR SERIES (general center a):

    f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ

  EXPANDED TAYLOR SERIES:

    f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + …

  MACLAURIN SERIES (center a = 0):

    f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(0)/n! · xⁿ

  TAYLOR POLYNOMIAL OF DEGREE n:

    Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

  LAGRANGE REMAINDER:

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹    for some c between a and x

  REMAINDER BOUND:

    |Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹,    M = max |f⁽ⁿ⁺¹⁾| on [a, x]

  ALTERNATING SERIES ERROR ESTIMATE:

    |R_N| ≤ |a_(N+1)|    (when the series alternates and terms decrease)

  TERM-BY-TERM DIFFERENTIATION:

    d/dx Σ cₙ(x − a)ⁿ = Σₙ₌₁^∞ n cₙ (x − a)^(n−1)    (|x − a| < R)

  TERM-BY-TERM INTEGRATION:

    ∫ₐ^x Σ cₙ(t − a)ⁿ dt = Σₙ₌₀^∞ cₙ/(n + 1) · (x − a)^(n+1)    (|x − a| < R)

  THE STANDARD MACLAURIN SERIES:

    eˣ         = Σₙ₌₀^∞ xⁿ/n!                          (all x)
    sin x      = Σₖ₌₀^∞ (−1)ᵏ x^(2k+1)/(2k+1)!          (all x)
    cos x      = Σₖ₌₀^∞ (−1)ᵏ x^(2k)/(2k)!              (all x)
    1/(1 − x)  = Σₙ₌₀^∞ xⁿ                             (|x| < 1)
    1/(1 + x)  = Σₙ₌₀^∞ (−1)ⁿ xⁿ                       (|x| < 1)
    ln(1 + x)  = Σₙ₌₁^∞ (−1)^(n+1) xⁿ/n                 (−1 < x ≤ 1)
    arctan x   = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/(2n+1)          (|x| ≤ 1)
    (1 + x)^p  = Σₙ₌₀^∞ C(p, n) xⁿ                     (|x| < 1)

  THE GENERALIZED BINOMIAL COEFFICIENT:

    C(p, n) = p(p − 1)(p − 2)⋯(p − n + 1)/n!

  THE COEFFICIENT-DERIVATIVE RELATIONSHIP:

    cₙ = f⁽ⁿ⁾(a)/n!,    f⁽ⁿ⁾(a) = n! cₙ

  THE UNIQUENESS PRINCIPLE:

    If two power series in (x − a) agree with f and its derivatives at a,
    they are identical.

  THE DERIVATION TECHNIQUES:

    1. Direct computation of derivatives.
    2. Substitution.
    3. Multiplication.
    4. Division (long division of power series).
    5. Differentiation.
    6. Integration.
    7. Partial fractions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor series of a function is an infinite polynomial constructed from
the function's derivatives at a chosen center a:

  f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³ + ….

THE KEY IDEA

  The value of the function and all of its derivatives at one point determine
  the coefficients of the Taylor series.

THE CENTRAL FORMULA

  f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

THE SPECIAL CASE: MACLAURIN SERIES

  When a = 0:

    f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

THE THREE PIECES OF EACH TERM

  f⁽ⁿ⁾(a)     derivative at the center,
  n!          factorial (normalizing constant),
  (x − a)ⁿ    power of the distance from the center.

THE TAYLOR POLYNOMIAL

  Truncating at degree n:

    Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.

THE REMAINDER

  The error Rₙ(x) = f(x) − Pₙ(x) is given by the Lagrange formula:

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

  for some c between a and x.

THE STANDARD EXPANSIONS TO MEMORIZE

  eˣ         = 1 + x + x²/2! + x³/3! + …
  sin x      = x − x³/3! + x⁵/5! − …
  cos x      = 1 − x²/2! + x⁴/4! − …
  1/(1 − x)  = 1 + x + x² + x³ + …    (|x| < 1)
  1/(1 + x)  = 1 − x + x² − x³ + …    (|x| < 1)
  ln(1 + x)  = x − x²/2 + x³/3 − …    (−1 < x ≤ 1)
  arctan x   = x − x³/3 + x⁵/5 − …    (|x| ≤ 1)
  (1 + x)^p  = 1 + px + p(p−1)x²/2! + …    (|x| < 1)

THE DERIVATION TECHNIQUES

  Most Taylor series are derived from the geometric series by:

    - substitution,
    - multiplication,
    - division,
    - differentiation,
    - integration,
    - partial fractions.

THE IMPORTANT SKILLS

  For Calculus 2, the most important skills are to:

    - derive Taylor series by direct computation and by the standard
      techniques,
    - recognize and use the common Maclaurin series,
    - construct Taylor polynomials of a given degree,
    - determine the interval of convergence,
    - approximate function values using truncated series,
    - estimate the error using the Lagrange remainder or the alternating
      series estimate.

EASY WAY TO REMEMBER

  A Taylor series represents a function as an infinite polynomial using
  derivatives at a point. Maclaurin is the special case centered at 0. The
  remainder tells us the error of the approximation.

THE BIG IDEA

  Taylor series are the bridge between differentiation and infinite series.
  They encode the local behavior of a function its value, slope, curvature,
  and all higher derivatives at a single point, and they reconstruct the
  function globally within the interval of convergence. The derivation
  relies on matching derivatives at the center, which produces the
  coefficients f⁽ⁿ⁾(a)/n!. The factorial appears because each differentiation
  multiplies the coefficient by n, and n! normalizes it. The remainder
  formula quantifies the approximation error, making Taylor series both a
  theoretical tool (solving differential equations, proving inequalities,
  analyzing functions) and a practical one (computing sin, cos, exp, log on
  calculators, approximating integrals, solving ODEs numerically). Mastering
  the standard expansions and the derivation techniques especially
  substitution, differentiation, and integration starting from the geometric
  series is the key to the entire topic.
`,
  examples: [
    "eˣ = 1 + x + x²/2! + x³/3! + ... (Maclaurin, all x)",
    "sin x = x − x³/3! + x⁵/5! − ... (Maclaurin, all x)",
    "cos x = 1 − x²/2! + x⁴/4! − ... (Maclaurin, all x)",
    "1/(1 − x) = 1 + x + x² + x³ + ... (|x| < 1)",
    "1/(1 + x) = 1 − x + x² − x³ + ... (|x| < 1)",
    "ln(1 + x) = x − x²/2 + x³/3 − ... (−1 < x ≤ 1)",
    "arctan x = x − x³/3 + x⁵/5 − ... (|x| ≤ 1)",
    "(1 + x)^p = 1 + px + p(p−1)x²/2! + ... (|x| < 1)",
    "ln x = (x − 1) − (x − 1)²/2 + (x − 1)³/3 − ... (around 1, 0 < x ≤ 2)",
    "eˣ = e[1 + (x − 1) + (x − 1)²/2! + ...] (around 1, all x)",
    "e^(−x²) = 1 − x² + x⁴/2 − x⁶/6 + ... (substitution into eᵘ)",
    "1/(1 − 2x) = Σ 2ⁿ xⁿ (|x| < 1/2)",
    "1/(1 + x²) = Σ (−1)ⁿ x^(2n) (|x| < 1)",
    "x/(1 + x²) = Σ (−1)ⁿ x^(2n+1) (|x| < 1)",
    "1/x = (1/2) Σ (−(x − 2)/2)ⁿ (around 2, 0 < x < 4)",
    "1/x = Σ (−1)ⁿ (x − 1)ⁿ (around 1, 0 < x < 2)",
    "√x = 1 + (x − 1)/2 − (x − 1)²/8 + ... (around 1, 0 < x < 2)",
    "sin(3x) = 3x − 27x³/3! + 243x⁵/5! − ...",
    "cos(2x) = 1 − 4x²/2! + 16x⁴/4! − ...",
    "sin²x = x² − x⁴/3 + 2x⁶/45 − ...",
    "tan x = x + x³/3 + 2x⁵/15 + ... (series division)",
    "sec x = 1 + x²/2 + 5x⁴/24 + ...",
    "1/(1 − x)² = 1 + 2x + 3x² + 4x³ + ... (differentiation)",
    "ln((1 + x)/(1 − x)) = 2x + 2x³/3 + 2x⁵/5 + ...",
    "arctan x via ∫₀^x dt/(1 + t²) = x − x³/3 + x⁵/5 − ...",
    "ln(1 + x) via ∫₀^x dt/(1 + t) = x − x²/2 + x³/3 − ...",
    "Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ",
    "Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹ (Lagrange remainder)",
    "|Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹ (remainder bound)",
    "Maclaurin = Taylor with a = 0",
    "Taylor coefficients: cₙ = f⁽ⁿ⁾(a)/n!",
    "Uniqueness: any valid series derivation gives the Taylor series",
    "e^0.1 ≈ 1 + 0.1 + 0.005 + 0.0001667 = 1.1051667",
    "sin 0.1 ≈ 0.1 − 0.001/6 ≈ 0.0998333",
    "cos 0.2 ≈ 1 − 0.02 + 0.0000667 ≈ 0.9800667",
    "ln 1.2 ≈ 0.2 − 0.02 + 0.0026667 ≈ 0.1826667",
    "arctan 0.5 ≈ 0.5 − 0.0416667 + 0.00625 ≈ 0.4645833",
    "Error in e^0.5 via P₃: at most ≈ 0.0043",
    "Error in sin 0.5 via P₃: at most ≈ 0.00026",
    "π/4 = 1 − 1/3 + 1/5 − 1/7 + ... (Leibniz formula from arctan 1)",
    "e = Σ 1/n! = 1 + 1 + 1/2! + 1/3! + ...",
    "1/(1 − x)² = Σ n x^(n−1) (derived by differentiation)",
    "Term-by-term differentiation valid inside |x − a| < R",
    "Term-by-term integration valid inside |x − a| < R",
    "Changing finitely many terms does not affect convergence",
    "Geometric series is the prototype for all power-series derivations",
    "Taylor series unique given f and center a",
    "Analytic functions are uniquely determined by their Taylor series",
    "e^(−1/x²) has zero Taylor series at 0 but is not the zero function",
    "Direct computation vs substitution vs differentiation vs integration",
    "Partial fractions reduce rational functions to geometric series",
    "Long division of power series gives quotients like tan x",
    "Multiplication of series gives products like eˣ sin x",
    "Substitution gives compositions like e^(x²) and sin(x²)",
    "Recenter by substituting u = x − a into a known Maclaurin series",
    "Interval of convergence is centered at the center a",
  ],
};

export default topic;