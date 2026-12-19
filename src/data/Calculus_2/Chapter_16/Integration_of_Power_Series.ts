// filename: IntegrationOfPowerSeries.ts

const topic = {
  id: "integration-of-power-series",
  title: "Integration of Power Series",
  summary:
    "An expanded, self-contained guide to integrating power series term by term. It develops the definition of a power series and its interval of convergence, the term-by-term integration formula, the preservation of the radius of convergence with the separate endpoint analysis, the derivation of the logarithmic series ln(1+x) and ln(1−x), the trigonometric series for sin x and cos x, the series for arctan x and other inverse-trigonometric functions, definite-integral evaluation via term-by-term integration, the use of power series to represent non-elementary integrals (erf, Si, Fresnel), the interplay with differentiation, the Abel and Tauberian endpoint theorems, the complex-analytic viewpoint, the applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Integration of a power series is the process of integrating the series term by
term. It is one of the two fundamental operations on power series (the other
being differentiation), and it allows us to find new functions whose
derivatives or antiderivatives are represented by infinite series. It is the
standard technique for generating series for ln(1 + x), ln(1 − x), arctan x,
arcsin x, and many other functions, and for evaluating definite integrals that
have no elementary antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a power series Σ_{n=0}^∞ cₙ(x − a)ⁿ, its center a, its
    coefficients cₙ, and its interval of convergence;
  - the radius of convergence R and the ratio test and root test used to find
    it (R = 1/limsup |cₙ|^{1/n});
  - the geometric series Σ_{n=0}^∞ rⁿ = 1/(1 − r) for |r| < 1, and the
    alternating geometric series Σ_{n=0}^∞ (−r)ⁿ = 1/(1 + r);
  - the Maclaurin series of the elementary functions: eˣ, sin x, cos x,
    1/(1 − x), 1/(1 + x), ln(1 + x), arctan x;
  - the basic integration rules: the power rule ∫ xⁿ dx = xⁿ⁺¹/(n + 1),
    substitution, integration by parts;
  - the Fundamental Theorem of Calculus and the interpretation of a definite
    integral as a limit of Riemann sums;
  - the distinction between an indefinite integral (a family of
    antiderivatives, +C) and a definite integral (a number);
  - the concept of uniform convergence on compact subintervals of the interval
    of convergence (for the justification of term-by-term integration);
  - Taylor's theorem and the Lagrange remainder (as background for the
    convergence discussion).

The single most important prerequisite is fluency with the geometric series
1/(1 − x) = Σ xⁿ, because almost every integration-of-power-series result is
obtained by integrating this one series or a simple transform of it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series centered at a has the general form

  Σ_{n=0}^∞ cₙ(x − a)ⁿ

or, written out,

  c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + ...

where:

  - cₙ are the COEFFICIENTS (real numbers, in this guide),
  - a is the CENTER of the power series,
  - x is the VARIABLE,
  - n is the index of the terms.

The special case a = 0 gives a Maclaurin-type power series

  Σ_{n=0}^∞ cₙ xⁿ = c₀ + c₁ x + c₂ x² + c₃ x³ + ....

THE GEOMETRIC SERIES AS THE MODEL

  The single most important example is

    1/(1 − x) = Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + ...   for |x| < 1.

  Every other integration-of-power-series result in this guide is obtained by
  integrating this series, or a shifted/signed variant of it (1/(1 + x),
  1/(1 − x²), 1/(1 + x²)), after an algebraic transformation.

TERMINOLOGY

  - The power series centered at a is sometimes written Σ cₙ(x − a)ⁿ to
    emphasize the center.
  - Its "value" as a function is defined only on its interval of convergence;
    outside that interval the series diverges and the expression is not a
    finite number.
  - At the center x = a, the series converges trivially (all terms with n ≥ 1
    vanish).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT DOES IT MEAN TO INTEGRATE A POWER SERIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have

  f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ

on its interval of convergence. We integrate the series TERM BY TERM:

  ∫ f(x) dx = ∫ Σ_{n=0}^∞ cₙ(x − a)ⁿ dx.

Under the power-series conditions (Section 5), this becomes

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹.

This is the FUNDAMENTAL RULE for integrating a power series.

THE RULE, TERM BY TERM

  For each term cₙ(x − a)ⁿ, apply the ordinary power rule:

    ∫ cₙ(x − a)ⁿ dx = cₙ/(n + 1) · (x − a)ⁿ⁺¹.

So we simply:

  - keep the coefficient cₙ,
  - increase the exponent n to n + 1,
  - divide the coefficient by n + 1,
  - add the constant of integration C.

THE INDEX SHIFT

  An equivalent way to state the integrated series, with the index shifted so
  that the leading power is (x − a)¹, is

    ∫ f(x) dx = C + Σ_{n=1}^∞ c_{n−1}/n · (x − a)ⁿ.

  Both forms are the same series; the shift just changes where the index
  starts. Be careful to adjust the coefficient formula accordingly.

WHAT "TERM BY TERM" MEANS

  Term-by-term integration means replacing the infinite sum by the sum of the
  integrals of the individual terms:

    ∫ Σ fₙ(x) dx = Σ ∫ fₙ(x) dx.

  For FINITE sums this is always valid (linearity of the integral). For
  INFINITE sums, validity requires convergence conditions (Section 5). For
  power series, those conditions are automatically satisfied inside the
  interval of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BASIC FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If

  f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ,

then

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹.

Equivalently, with the index shifted,

  ∫ f(x) dx = C + Σ_{n=1}^∞ c_{n−1}/n · (x − a)ⁿ.

The constant C is the usual arbitrary constant of the indefinite integral;
its value is fixed by an initial condition (a specific point through which
the antiderivative passes) or by evaluating a definite integral.

THE CENTER IS PRESERVED

  The center of the integrated series is still a. Integration does not shift
  the center. If the original series is centered at a = 2, the integrated
  series is centered at a = 2. If the original is centered at a = 0 (a
  Maclaurin series), the integrated series is also centered at a = 0.

THE COEFFICIENTS ARE DIVIDED

  Each coefficient cₙ is divided by n + 1. As n grows, 1/(n + 1) → 0, so the
  coefficients "shrink" this is why integration typically does not change
  the radius of convergence (the coefficients do not grow faster than the
  (x − a)ⁿ factor shrinks).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SIMPLE WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  f(x) = 1 + x + x² + x³ + ...  = Σ_{n=0}^∞ xⁿ   (|x| < 1).

Integrate both sides term by term:

  ∫ f(x) dx = ∫ (1 + x + x² + x³ + ...) dx.

Integrate each term:

  ∫ 1 dx = x,
  ∫ x dx = x²/2,
  ∫ x² dx = x³/3,
  ∫ x³ dx = x⁴/4,
  ...

Therefore

  ∫ f(x) dx = C + x + x²/2 + x³/3 + x⁴/4 + ...

In sigma notation:

  ∫ f(x) dx = C + Σ_{n=0}^∞ xⁿ⁺¹/(n + 1) = C + Σ_{n=1}^∞ xⁿ/n.

THE INTERVAL OF CONVERGENCE

  The geometric series Σ xⁿ converges for |x| < 1. The integrated series
  Σ xⁿ⁺¹/(n + 1) = Σ_{n=1}^∞ xⁿ/n has the SAME radius R = 1 (Section 7), but
  its endpoint behavior differs (Section 20).

THE IDENTIFICATION

  Since Σ xⁿ = 1/(1 − x), integrating gives

    ∫ dx/(1 − x) = −ln|1 − x| + C.

  Matching constants (at x = 0 both sides equal 0) gives

    −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n   for −1 ≤ x < 1,

  which is the famous logarithmic power series (with the sign convention
  written on the left).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY IS TERM-BY-TERM INTEGRATION ALLOWED?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series behaves particularly well inside its interval of convergence.

THE THEOREM (Term-by-Term Integration)

  Suppose

    f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ

  has radius of convergence R > 0. Then:

  1. The integrated series

       F(x) = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹

     has the SAME radius of convergence R.

  2. For every x with |x − a| < R, F is differentiable and F′(x) = f(x). In
     other words, F is an antiderivative of f on the open interval of
     convergence.

  3. For every closed subinterval [α, β] ⊂ (a − R, a + R),

       ∫_α^β f(x) dx = Σ_{n=0}^∞ cₙ/(n + 1) · ((β − a)ⁿ⁺¹ − (α − a)ⁿ⁺¹),

     with the series converging (in fact absolutely).

THE IDEA OF THE PROOF

  On every closed subinterval of (a − R, a + R), the power series converges
  UNIFORMLY (a classical theorem of Abel, based on the Weierstrass M-test
  applied to a slightly larger compact subinterval). Uniform convergence
  justifies interchanging the integral and the infinite sum:

    ∫ Σ fₙ = Σ ∫ fₙ   (uniform convergence theorem for integrals).

  The resulting series is a power series whose radius is still R (by the
  ratio/root test on the new coefficients cₙ/(n + 1), using
  limsup |cₙ/(n + 1)|^{1/n} = limsup |cₙ|^{1/n}, since (n+1)^{1/n} → 1).

THE PRACTICAL UPSHOT

  Inside the interval of convergence, you may ALWAYS integrate a power series
  term by term, and the radius of convergence is preserved. The only subtlety
  is the behavior AT THE ENDPOINTS of the interval, which must be analyzed
  separately (Section 19 and Section 20).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE RADIUS OF CONVERGENCE IS PRESERVED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose

  f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ

has radius of convergence R. After integration,

  F(x) = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹,

the radius is still R.

THE SAME HOLDS FOR DIFFERENTIATION

  Both differentiation and integration preserve the radius of convergence.
  If f has radius R, then f′ and ∫f both have radius R. Neither operation
  changes the "size" of the interval of convergence.

WHY THE RADIUS IS PRESERVED

  For the integrated series, the new coefficients are dₙ = c_{n−1}/n (for
  n ≥ 1), with d₀ = 0. The Cauchy–Hadamard formula gives the new radius as

    1/R_new = limsup |dₙ|^{1/n} = limsup |c_{n−1}/n|^{1/n}
            = limsup |c_{n−1}|^{1/n} · (1/n)^{1/n}
            = limsup |c_{n−1}|^{1/n} · 1
            = 1/R_old,

  because (1/n)^{1/n} → 1. Hence R_new = R_old. The division by n does not
  change the exponential growth rate of the coefficients, so the radius is
  unchanged.

A SIMPLE CONSEQUENCE

  For example, if the original power series converges for |x| < 3, then the
  integrated power series also converges for |x| < 3. The endpoints x = −3
  and x = 3 must be tested individually (Section 20).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. RADIUS OF CONVERGENCE AND ENDPOINT BEHAVIOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose

  f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ

has radius R. Then the interval of convergence of the integrated series

  F(x) = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹

is still centered at a with half-width R, i.e., the interior is (a − R, a + R).
BUT the behavior at the endpoints a − R and a + R may be DIFFERENT from the
original series.

THE REASON

  At an endpoint x = a ± R, the terms of the integrated series are
  cₙ/(n + 1) · (±R)ⁿ⁺¹, which differ from the original terms cₙ(±R)ⁿ by the
  factor (±R)/(n + 1). The factor 1/(n + 1) makes the terms SMALLER (in
  magnitude) than the original terms. Thus integration can CONVERT a diverging
  endpoint into a converging one (but not vice versa).

THE THREE ENDPOINT SCENARIOS

  - If the original series converged absolutely at an endpoint, the integrated
    series also converges absolutely there (the terms are even smaller).
  - If the original series diverged at an endpoint, the integrated series may
    either still diverge (if the original terms were not too large) or now
    converge (if the extra 1/(n + 1) decay suffices).
  - If the original series converged conditionally at an endpoint, the
    integrated series converges (in fact, absolutely: |cₙ|/[(n+1)R] ≤ |cₙ|/R
    combined with alternating behavior gives even better convergence), via
    the alternating series test or Dirichlet's test.

THE CLASSIC ILLUSTRATION

  Σ xⁿ has interval (−1, 1): it diverges at both endpoints x = ±1. The
  integrated series Σ xⁿ⁺¹/(n + 1) = Σ xⁿ/n has interval [−1, 1): it now
  converges at x = −1 (alternating harmonic) but still diverges at x = 1
  (harmonic). See Section 20 for the details.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: INTEGRATING THE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  f(x) = Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + ...,   |x| < 1.

We know this is the geometric series equal to 1/(1 − x) on (−1, 1).

INTEGRATE TERM BY TERM

  ∫ f(x) dx = C + Σ_{n=0}^∞ xⁿ⁺¹/(n + 1) = C + x + x²/2 + x³/3 + x⁴/4 + ...

Thus

  x + x²/2 + x³/3 + x⁴/4 + ... = −ln(1 − x)   (for −1 ≤ x < 1).

INTEGRATE THE CLOSED FORM

  ∫ dx/(1 − x) = −ln|1 − x| + C.

MATCHING THE CONSTANTS

  At x = 0, both sides vanish:

    (0 + 0 + 0 + ...) = 0,
    −ln(1 − 0) = 0.

  So C = 0 in the matching, and

    Σ_{n=1}^∞ xⁿ/n = −ln(1 − x)   for −1 ≤ x < 1.

THE RESULT

  The logarithm series:

    ln(1 − x) = −Σ_{n=1}^∞ xⁿ/n   for −1 ≤ x < 1.

  With the sign flipped (replace x by −x):

    ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n   for −1 < x ≤ 1,

  i.e., ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... (Section 17).

THE INTERVAL OF CONVERGENCE

  The geometric series has interval (−1, 1). The integrated series has the
  same radius R = 1, but the interval is now [−1, 1): the left endpoint
  converges (alternating harmonic) and the right endpoint diverges (harmonic).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTEGRATION OF A MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Maclaurin series is a power series centered at 0:

  f(x) = Σ_{n=0}^∞ cₙ xⁿ.

Integrating gives

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · xⁿ⁺¹.

EXAMPLE 9.1

  Suppose

    f(x) = 1 + 2x + 3x² + 4x³ + ...

  Then

    ∫ f(x) dx = C + x + x² + x³ + x⁴ + ...

  because

    ∫ 1 dx = x,
    ∫ 2x dx = x²,
    ∫ 3x² dx = x³,
    ∫ 4x³ dx = x⁴,
    ...

  So the integrated series is C + Σ_{n=1}^∞ xⁿ = C + x/(1 − x), consistent
  with the fact that f(x) = 1 + 2x + 3x² + ... = 1/(1 − x)² and
  ∫ dx/(1 − x)² = 1/(1 − x) + C. ✓

EXAMPLE 9.2

  Suppose

    f(x) = Σ_{n=0}^∞ xⁿ/n! = eˣ.

  Then

    ∫ f(x) dx = C + Σ_{n=0}^∞ xⁿ⁺¹/((n + 1) · n!) = C + Σ_{n=0}^∞ xⁿ⁺¹/(n + 1)!

    = C + eˣ − 1.

  That is, ∫ eˣ dx = eˣ + C (with the constant shifted by 1 to match the
  series form). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INTEGRATION OF A TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a Taylor series centered at a,

  f(x) = Σ_{n=0}^∞ f^{(n)}(a)/n! · (x − a)ⁿ,

integrating term by term gives

  ∫ f(x) dx = C + Σ_{n=0}^∞ f^{(n)}(a)/((n + 1) · n!) · (x − a)ⁿ⁺¹
            = C + Σ_{n=0}^∞ f^{(n)}(a)/(n + 1)! · (x − a)ⁿ⁺¹,

because (n + 1) · n! = (n + 1)!.

THIS IS THE TAYLOR SERIES OF AN ANTIDERIVATIVE

  The integrated Taylor series is the Taylor series (centered at the same a)
  of ANY antiderivative F of f. The coefficients are
  f^{(n)}(a)/(n + 1)! = f^{(n)}(a)/n! · 1/(n + 1), consistent with the
  general integration rule.

WHY THIS IS REMARKABLE

  It lets us produce the Taylor series of an antiderivative WITHOUT finding
  the antiderivative explicitly first. For example, the antiderivative of
  e^{−x²} (the error function, erf) has no elementary closed form, but its
  power series is obtained in one line by integrating the series of e^{−x²}
  term by term (Section 16).

THE CONSTANT OF INTEGRATION IN TAYLOR TERMS

  The "C" is F(a) (the constant of the antiderivative at the center), which
  is arbitrary for the indefinite integral but fixed by a boundary condition
  when a definite integral is computed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: INTEGRATING THE SINE SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recall the Maclaurin series for sine:

  sin x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1)!
        = x − x³/3! + x⁵/5! − x⁷/7! + ...   (all x).

Integrate term by term:

  ∫ sin x dx = C + Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/[(2n + 2)(2n + 1)!]
             = C + Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n + 2)!

THE IDENTITY

  Since ∫ sin x dx = −cos x + C, we have

    −cos x + C = C' + Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n + 2)!

  Rearranging (and using cos x = Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)!):

    cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...,

  which indeed matches the series obtained by integrating sin x and adjusting
  the constant: the integrated series starts at x² (the term for n = 0 gives
  x²/2) and yields exactly −(cos x − 1) = 1 − cos x. So

    ∫₀ˣ sin t dt = 1 − cos x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n + 2)!. ✓

THE GENERAL METHOD

  Every integration of a trigonometric Maclaurin series yields the series for
  the corresponding antiderivative, up to an additive constant fixed by an
  initial value. This is the standard way to generate the power series for
  cos from sin, or sin from cos, without invoking Taylor's formula directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE: INTEGRATING THE COSINE SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series for cosine is

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...  = Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)!.

Integrate term by term:

  ∫ cos x dx = C + x − x³/(3 · 2!) + x⁵/(5 · 4!) − x⁷/(7 · 6!) + ...

             = C + x − x³/3! + x⁵/5! − x⁷/7! + ...

WHICH IS THE SINE SERIES

  Indeed, the integrated series is exactly the Maclaurin series of sin x (up
  to the constant C, fixed by the initial value sin 0 = 0, hence C = 0):

    ∫₀ˣ cos t dt = sin x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1)!.

  ✓

THE SYMMETRY BETWEEN THE TWO

  Integrating sin gives 1 − cos x, and integrating cos gives sin x. The
  series reflect this exactly, with the term-by-term integration producing
  the right factorials: (2n)! becomes (2n+1)! after multiplying by 1/(2n+1),
  and (2n+1)! becomes (2n+2)! after multiplying by 1/(2n+2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXAMPLE: INTEGRATING eˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Maclaurin series of eˣ is

  eˣ = Σ_{n=0}^∞ xⁿ/n! = 1 + x + x²/2! + x³/3! + x⁴/4! + ...   (all x).

Integrate term by term:

  ∫ eˣ dx = C + Σ_{n=0}^∞ xⁿ⁺¹/[(n + 1) · n!]
          = C + Σ_{n=0}^∞ xⁿ⁺¹/(n + 1)!
          = C + (eˣ − 1).

SO

  ∫ eˣ dx = eˣ + C',

  with C' = C − 1. This is the expected identity ∫ eˣ dx = eˣ + constant, and
  the series confirms it: the integrated series equals the series of eˣ minus
  the n = 0 term (which is 1).

THE GENERAL PATTERN

  For any power series whose coefficients are cₙ, the integrated coefficients
  are cₙ/(n + 1). For eˣ (cₙ = 1/n!), the integrated coefficients are
  1/[(n + 1) · n!] = 1/(n + 1)!, which are the coefficients of eˣ itself
  (indexed one higher). This "self-similarity" is why eˣ is its own
  antiderivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. INTEGRATION WITH A CENTER a ≠ 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every power series is centered at zero. Suppose

  f(x) = Σ_{n=0}^∞ cₙ(x − 2)ⁿ.

Then

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − 2)ⁿ⁺¹.

The center remains 2.

WORKED EXAMPLE 14.1

  Suppose

    f(x) = 1 + (x − 2) + (x − 2)² + (x − 2)³ + ...

  (the geometric series in the variable u = x − 2, with |x − 2| < 1).
  Integrating:

    ∫ f(x) dx = C + (x − 2) + (x − 2)²/2 + (x − 2)³/3 + (x − 2)⁴/4 + ...

  The center is still 2, and the interval of convergence is the same
  |x − 2| < 1, i.e., 1 < x < 3 (up to endpoint analysis).

THE INTERPRETATION

  Substituting u = x − 2 turns the series into Σ uⁿ with center 0; the
  integrated series is Σ uⁿ⁺¹/(n + 1), which is the standard logarithmic
  series in u. Translating back to x replaces u by x − 2 throughout. This
  is the "shift the center" technique in practice.

WORKED EXAMPLE 14.2

  Suppose

    f(x) = Σ_{n=0}^∞ (x − 1)ⁿ/n!

  (which is e^{x−1}). Then

    ∫ f(x) dx = C + Σ_{n=0}^∞ (x − 1)ⁿ⁺¹/(n + 1)! = C + e^{x−1} − 1.

  ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. DEFINITE INTEGRALS OF POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Power series can be used to evaluate definite integrals. Suppose

  f(x) = Σ_{n=0}^∞ cₙ xⁿ

on an interval containing [a, b]. Then

  ∫_a^b f(x) dx = ∫_a^b Σ_{n=0}^∞ cₙ xⁿ dx.

Integrating term by term:

  ∫_a^b f(x) dx = Σ_{n=0}^∞ cₙ/(n + 1) · (bⁿ⁺¹ − aⁿ⁺¹),

provided [a, b] lies inside the interval of convergence (or at convergent
endpoints).

THE CANCELLATION OF THE CONSTANT

  The arbitrary constant C cancels in the definite integral: both the upper
  and lower evaluations contribute the same C, so the difference is the
  series of differences. This is why definite integrals can be evaluated
  using the integrated series directly.

CONVERGENCE OF THE INTEGRAL SERIES

  If [a, b] is strictly inside the interval of convergence, the series of
  (bⁿ⁺¹ − aⁿ⁺¹) terms converges absolutely (by the uniform convergence of
  the integrated series on compact subintervals). If an endpoint is at the
  boundary, extra care is needed (the integrated series may converge
  conditionally there).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. EXAMPLE OF A DEFINITE INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  ∫_0^{1/2} dx/(1 − x).

THE SERIES REPRESENTATION

  On |x| < 1, 1/(1 − x) = Σ_{n=0}^∞ xⁿ. The interval [0, 1/2] lies strictly
  inside (−1, 1), so term-by-term integration is valid.

TERM-BY-TERM INTEGRATION

  ∫_0^{1/2} Σ_{n=0}^∞ xⁿ dx = Σ_{n=0}^∞ ∫_0^{1/2} xⁿ dx
                             = Σ_{n=0}^∞ (1/2)ⁿ⁺¹/(n + 1)
                             = Σ_{n=0}^∞ 1/[(n + 1) · 2ⁿ⁺¹].

THE CLOSED-FORM VALUE

  ∫_0^{1/2} dx/(1 − x) = [−ln(1 − x)]_0^{1/2} = −ln(1/2) + ln 1 = ln 2.

SO

  ln 2 = Σ_{n=0}^∞ 1/[(n + 1) · 2ⁿ⁺¹] = 1/2 + 1/8 + 1/24 + 1/64 + ...

  (matching Section 17: ln 2 = Σ_{n=1}^∞ (−1)^{n−1}/n evaluated at x = 1 is
  a DIFFERENT series; the one here is the "ln 2 from the geometric series at
  x = 1/2," namely Σ 1/((n+1)2ⁿ⁺¹).)

A NUMERICAL ESTIMATE

  The first four terms give 1/2 + 1/8 + 1/24 + 1/64 = 0.5 + 0.125 + 0.0417 +
  0.0156 = 0.6823, close to ln 2 ≈ 0.6931. The tail is small (the series
  converges geometrically, since 1/2ⁿ⁺¹ decays exponentially).

THE LESSON

  Power series turn "hard" definite integrals into rapidly convergent
  numerical series. This is the practical origin of series methods in
  numerical analysis: when the antiderivative is not elementary, the
  power-series method often succeeds anyway.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. INTEGRATION CREATES NEW SERIES REPRESENTATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most useful purposes of integrating power series is that we can
start with a known series and generate a new function's series.

THE LOGARITHM SERIES FROM 1/(1 + x)

  Start with

    1/(1 + x) = Σ_{n=0}^∞ (−x)ⁿ = 1 − x + x² − x³ + x⁴ − ...   (|x| < 1).

  Integrate term by term:

    ∫ dx/(1 + x) = C + x − x²/2 + x³/3 − x⁴/4 + ... .

  Since ∫ dx/(1 + x) = ln(1 + x) + C' and at x = 0 the series vanishes, the
  constant matches to give

    ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n = x − x²/2 + x³/3 − x⁴/4 + ...

  with interval −1 < x ≤ 1 (the right endpoint x = 1 converges
  conditionally to ln 2; the left endpoint x = −1 diverges as the harmonic
  series).

THE LOGARITHM SERIES FROM 1/(1 − x)

  Similarly,

    1/(1 − x) = Σ_{n=0}^∞ xⁿ   (|x| < 1)

  integrates to

    −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n = x + x²/2 + x³/3 + ...

  with interval −1 ≤ x < 1 (the left endpoint x = −1 converges to −ln 2 in
  the alternating series; the right endpoint x = 1 diverges).

THE ARCTANGENT SERIES FROM 1/(1 + x²)

  Start with the geometric series in x²:

    1/(1 + x²) = Σ_{n=0}^∞ (−1)ⁿ x^{2n} = 1 − x² + x⁴ − x⁶ + ...   (|x| < 1).

  Integrate term by term:

    arctan x = C + x − x³/3 + x⁵/5 − x⁷/7 + ...

  with C = 0 (arctan 0 = 0). The interval of convergence is −1 ≤ x ≤ 1
  (both endpoints converge conditionally, by the alternating series test:
  arctan 1 = π/4, arctan(−1) = −π/4).

THE ARCSINE SERIES FROM 1/√(1 − x²)

  Start with the binomial series (1 − x²)^{−1/2} = Σ_{n=0}^∞ C(2n, n)/4ⁿ · x^{2n}
  (the central binomial coefficients). Integrating gives

    arcsin x = Σ_{n=0}^∞ C(2n, n)/4ⁿ · x^{2n+1}/(2n + 1),

  valid for −1 ≤ x ≤ 1 (endpoint behavior via the alternating series test).

THE GENERAL PRINCIPLE

  Integration is a "free" way to generate new power-series representations:
  start from a series you know (usually 1/(1 ∓ x), 1/(1 + x²), or a binomial
  series), integrate term by term, and identify the resulting series with a
  known function (when possible) or name it as a new special function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. DIFFERENTIATION VS. INTEGRATION OF POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two operations are inverses of one another on power series, and it is
instructive to compare their coefficient manipulations.

DIFFERENTIATION

  If

    f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ,

  then

    f′(x) = Σ_{n=1}^∞ n cₙ(x − a)ⁿ⁻¹.

  In the index-shifted form with the same leading power,

    f′(x) = Σ_{n=0}^∞ (n + 1) c_{n+1}(x − a)ⁿ.

INTEGRATION

  If

    f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ,

  then

    ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹

              = C + Σ_{n=1}^∞ c_{n−1}/n · (x − a)ⁿ.

THE COEFFICIENT SHIFT RULES

  - DIFFERENTIATION: index drops by 1 (n → n − 1) and the coefficient is
    multiplied by n.
  - INTEGRATION: index rises by 1 (n → n + 1) and the coefficient is
    divided by n + 1.

THE PERFECT INVERSE

  Differentiating the integrated series recovers the original:
  d/dx [Σ cₙ/(n+1) · (x−a)ⁿ⁺¹] = Σ cₙ(x − a)ⁿ (the C drops out).
  Integrating the differentiated series recovers the original up to a
  constant: ∫ [Σ n cₙ (x−a)ⁿ⁻¹] dx = Σ cₙ(x − a)ⁿ − c₀ (the c₀ term is lost
  in differentiation and restored as the constant of integration).

BOTH PRESERVE THE RADIUS

  Neither operation changes the radius of convergence R. Both may change the
  endpoint behavior (Section 7 and Section 20).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WHAT HAPPENS TO THE RADIUS OF CONVERGENCE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an important exam concept.

If

  Σ_{n=0}^∞ cₙ(x − a)ⁿ

has radius of convergence R, then:

  After differentiation:

    Σ_{n=1}^∞ n cₙ(x − a)ⁿ⁻¹   has radius R.

  After integration:

    Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹   has radius R.

HOWEVER:

  The endpoints must be tested separately. The radius staying the same does
  not automatically mean the interval of convergence has exactly the same
  endpoints.

THE REASON THE RADIUS IS PRESERVED

  The radius depends only on the exponential growth rate of the coefficients
  (Cauchy–Hadamard): R = 1/limsup |cₙ|^{1/n}. Multiplying by n (differentiation)
  or dividing by n + 1 (integration) does not change the n-th root of the
  coefficients in the limit, because n^{1/n} → 1 and (n + 1)^{1/n} → 1. Hence
  the limsup is unchanged and R is preserved.

WHAT CAN CHANGE

  - At the endpoints, the extra factor n (differentiation) makes terms
    LARGER, so a convergent endpoint can become divergent. Integration makes
    terms SMALLER, so a divergent endpoint can become convergent.
  - The convergence at an endpoint must therefore be re-analyzed for the
    new series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. IMPORTANT EXAMPLE ABOUT ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + ...

Its radius is R = 1 and its interval of convergence is (−1, 1). Both
endpoints x = ±1 diverge (the terms are ±1, not tending to 0).

AFTER INTEGRATION

  Σ_{n=0}^∞ xⁿ⁺¹/(n + 1) = Σ_{n=1}^∞ xⁿ/n.

The radius is still R = 1. But now consider the endpoints.

  At x = 1:
    Σ_{n=1}^∞ 1/n is the HARMONIC SERIES → DIVERGES.

  At x = −1:
    Σ_{n=1}^∞ (−1)ⁿ/n = −1 + 1/2 − 1/3 + 1/4 − ... (alternating harmonic
    series, up to sign), which CONVERGES by the alternating series test.

THEREFORE, the integrated series has interval

  [−1, 1)

while the original geometric series had

  (−1, 1).

THE MORAL

  Integration can "rescue" one endpoint (turning a divergent endpoint into a
  convergent one, via the extra 1/n decay), but not necessarily both. The
  endpoints must ALWAYS be checked separately for the integrated series.

A CONTRASTING CASE (DIFFERENTIATION MAKES ENDPOINTS WORSE)

  Differentiating Σ xⁿ gives Σ n xⁿ⁻¹. At x = ±1, the terms are ±n, which
  grow without bound; both endpoints diverge even more strongly than before.
  Differentiation tends to worsen endpoint behavior, while integration tends
  to improve it. But the radius is unchanged in both cases.

THE ABEL THEOREM (endpoint continuity)

  If the integrated series converges at an endpoint, then the function it
  represents is continuous there, and the value equals the sum of the series.
  For example, −ln(1 − x) at x = −1 equals Σ (−1)ⁿ/n = −ln 2 (consistent
  with the function −ln(1 − (−1)) = −ln 2). This is the content of Abel's
  theorem and its Tauberian converse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. POWER SERIES FOR NON-ELEMENTARY INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A major use of term-by-term integration is to express definite integrals
whose antiderivatives are not elementary as convergent power series.

THE ERROR FUNCTION

  The error function erf(x) = (2/√π) ∫_0^x e^{−t²} dt has no elementary
  antiderivative. Expand the integrand:

    e^{−t²} = Σ_{n=0}^∞ (−1)ⁿ t^{2n}/n!   (all t).

  Integrate term by term:

    ∫_0^x e^{−t²} dt = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n + 1) · n!] = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n + 1)!! ],

  where (2n + 1)!! = (2n + 1) · (2n − 1) ··· 3 · 1 is the double factorial.
  So

    erf(x) = (2/√π) Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(n! (2n + 1)).

  This series converges for all x and provides the standard numerical
  evaluation of erf.

THE SINE INTEGRAL

  Si(x) = ∫_0^x sin(t)/t dt has no elementary antiderivative. Expand
  sin(t)/t = Σ_{n=0}^∞ (−1)ⁿ t^{2n}/(2n + 1)! and integrate:

    Si(x) = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n + 1)(2n + 1)!].

  This is the series of the sine integral, convergent for all x.

THE FRESNEL INTEGRALS

  C(x) = ∫_0^x cos(t²) dt and S(x) = ∫_0^x sin(t²) dt have no elementary
  antiderivatives. Expand cos(t²) = Σ (−1)ⁿ t^{4n}/(2n)! and integrate:

    C(x) = Σ_{n=0}^∞ (−1)ⁿ x^{4n+1}/[(2n)! (4n + 1)],

  and similarly S(x) = Σ (−1)ⁿ x^{4n+3}/[(2n + 1)! (4n + 3)].

THE GENERAL PRINCIPLE

  If f has a power series Σ cₙ(x − a)ⁿ with interval of convergence I, then
  any antiderivative F of f has the power series C + Σ cₙ/(n + 1) ·
  (x − a)ⁿ⁺¹ on I. This is the "integration method" of generating series
  for special functions, and it is how the error function, sine integral,
  Fresnel integrals, and many other non-elementary integrals are evaluated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE ABEL AND TAUBERIAN ENDPOINT THEOREMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a power series converges at an endpoint of its interval, the value of
the series equals the limit of the function as x approaches the endpoint,
under appropriate conditions.

ABEL'S THEOREM

  Suppose Σ_{n=0}^∞ cₙ xⁿ has radius R and converges at x = R (i.e.,
  Σ cₙ Rⁿ = S exists as a finite sum). Then

    lim_{x→R⁻} Σ cₙ xⁿ = S.

  In other words: the sum of the series at the endpoint equals the limit of
  the function represented by the series as x approaches the endpoint from
  inside the interval.

APPLICATION TO THE LOGARITHM SERIES

  Consider ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n, which converges at x = 1
  to the alternating harmonic series Σ (−1)^{n−1}/n. Abel's theorem gives

    ln(1 + 1) = lim_{x→1⁻} ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1}/n = ln 2.

  So the alternating harmonic series indeed sums to ln 2 a fact that is not
  obvious from the series alone but follows from Abel's theorem applied to
  ln(1 + x).

TAUBER'S THEOREM (the converse)

  If the limit lim_{x→R⁻} f(x) exists and equals S, AND if a Tauberian
  hypothesis on the coefficients holds (e.g., cₙ = O(1/n), or more generally
  a suitable growth condition), then the series Σ cₙ Rⁿ converges to S. The
  Tauberian hypothesis is needed because there are examples where the limit
  exists but the series diverges at the endpoint.

THE SIGNIFICANCE

  Abel's theorem is the bridge between the FUNCTIONAL value at the endpoint
  (obtained by evaluating the closed form) and the SERIES value at the
  endpoint (obtained by summing the series). It allows the series to "inherit"
  the continuity of the closed form at convergent endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE COMPLEX-ANALYTIC VIEWPOINT (BRIEF)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Power series are naturally complex-analytic objects. If z is a complex
variable and the coefficients cₙ are complex numbers, then a power series
Σ cₙ(z − a)ⁿ defines a holomorphic function on the open disk |z − a| < R,
where R is the radius of convergence (now a radius in the complex plane).

TERM-BY-TERM INTEGRATION IN THE COMPLEX DOMAIN

  The term-by-term integration formula holds in the complex domain with the
  same coefficient rule cₙ/(n + 1), and the complex antiderivative is
  holomorphic on the same disk. Complex contour integrals can be evaluated
  term by term with the same method, and the concept of antiderivative is
  globalized via the complex exponential, logarithm, and related functions.

THE CONNECTION TO ANALYTIC NUMBER THEORY AND SPECIAL FUNCTIONS

  Complex power series are the natural setting for generating functions,
  Dirichlet series, and the special functions (zeta, gamma, hypergeometric).
  The term-by-term integration operation is the discrete analogue of the
  "integral transform" (Laplace, Mellin, etc.) that relates series to
  integrals in analytic number theory.

FOR THE PRESENT GUIDE

  The real-variable results are the focus; the complex viewpoint clarifies
  why radius-preservation holds (holomorphicity and non-vanishing of the
  derivative of a nonconstant holomorphic function on the disk, etc.) but is
  not required for the calculus applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER SERIES

    f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ.

  INTEGRATED SERIES

    ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹.

  EQUIVALENT INDEX-SHIFTED FORM

    ∫ f(x) dx = C + Σ_{n=1}^∞ c_{n−1}/n · (x − a)ⁿ.

  RADIUS OF CONVERGENCE

    R_new = R_old   (preserved by both integration and differentiation).

  ENDPOINT BEHAVIOR

    Must be checked separately; integration can make an endpoint converge
    (extra 1/(n + 1) decay) but never makes it diverge if the original
    converged absolutely.

  DEFINITE INTEGRAL

    ∫_a^b f(x) dx = Σ_{n=0}^∞ cₙ/(n + 1) · (bⁿ⁺¹ − aⁿ⁺¹)
    (for [a, b] inside the interval of convergence, or with care at
    endpoints).

  DIFFERENTIATION (for contrast)

    f′(x) = Σ_{n=1}^∞ n cₙ(x − a)ⁿ⁻¹ = Σ_{n=0}^∞ (n + 1) c_{n+1}(x − a)ⁿ.

  TAYLOR COEFFICIENTS OF AN ANTIDERIVATIVE

    If f(x) = Σ f^{(n)}(a)/n! · (x − a)ⁿ, then
    ∫ f(x) dx = C + Σ f^{(n)}(a)/(n + 1)! · (x − a)ⁿ⁺¹.

  CLASSIC GENERATED SERIES

    −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n               (|x| < 1; interval [−1, 1))
    ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n     (−1 < x ≤ 1; interval (−1, 1])
    arctan x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1) (−1 ≤ x ≤ 1)
    arcsin x = Σ_{n=0}^∞ C(2n, n)/4ⁿ · x^{2n+1}/(2n+1)  (−1 ≤ x ≤ 1)
    ∫₀ˣ e^{−t²} dt = Σ (−1)ⁿ x^{2n+1}/[(2n+1) n!]  (all x)
    Si(x) = Σ (−1)ⁿ x^{2n+1}/[(2n+1)(2n+1)!]  (all x)
    C(x) = Σ (−1)ⁿ x^{4n+1}/[(2n)!(4n+1)]     (all x)
    S(x) = Σ (−1)ⁿ x^{4n+3}/[(2n+1)!(4n+3)]   (all x)

  ABEL'S THEOREM

    If Σ cₙ Rⁿ converges to S, then lim_{x→R⁻} Σ cₙ xⁿ = S.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING THE CONSTANT OF INTEGRATION.
     The indefinite integral always has +C. Omitting it gives a family
     member that may be wrong at a specific initial condition. Always write
     "+ C" for indefinite integrals and fix C by the initial value.

  2. FORGETTING TO DIVIDE BY (n + 1).
     The integrated coefficient is cₙ/(n + 1), NOT cₙ. Omitting the division
     is the most common computational error.

  3. MIS-SHIFTING THE INDEX.
     Σ cₙ xⁿ⁺¹/(n + 1) has leading power x¹ (from n = 0). If you shift the
     index so the series is Σ_{n=1}^∞ dₙ xⁿ, the coefficient is
     dₙ = c_{n−1}/n, NOT cₙ/n. Be careful with the index.

  4. FORGETTING THAT THE CENTER IS PRESERVED.
     Integration preserves the center a. If the original is centered at
     a = 2, the integrated series is centered at a = 2, not 0. Rewriting in
     a different center requires re-expansion.

  5. ASSUMING THE RADIUS CHANGES.
     Integration and differentiation both PRESERVE the radius of convergence.
     Attempting to recompute R and getting a different value indicates an
     arithmetic error or a misidentification of the coefficients.

  6. ASSUMING THE INTERVAL OF CONVERGENCE IS UNCHANGED.
     The RADIUS is preserved, but the INTERVAL OF CONVERGENCE may change at
     the endpoints: one or both endpoints may switch convergence behavior.
     Always check the endpoints separately for the integrated series.

  7. INTEGRATING OUTSIDE THE INTERVAL OF CONVERGENCE.
     Term-by-term integration is justified only INSIDE the interval of
     convergence (or at convergent endpoints, via Abel's theorem). Using the
     integrated series to "compute" the integral at a divergent endpoint is
     invalid without a careful argument.

  8. CONFUSING INDEFINITE AND DEFINITE INTEGRALS.
     The indefinite integral has +C. The definite integral is a number (the
     C cancels). Do not leave "+C" in a definite integral, and do not omit
     the subtraction of the lower-limit term.

  9. FORGETTING THE LOWER-LIMIT TERM IN DEFINITE INTEGRALS.
     ∫_a^b f = [F(x)]_a^b = F(b) − F(a). The subtraction of F(a) is
     essential; forgetting it gives the wrong sign or a spurious constant.

  10. FORGETTING THE CONSTANT WHEN MATCHING SERIES TO KNOWN FUNCTIONS.
      When you integrate Σ xⁿ to get Σ xⁿ⁺¹/(n+1), matching it to
      −ln(1 − x) requires the constants to match at x = 0 (both are 0).
      Omitting the matching step can leave a spurious constant.

  11. MISCOMPUTING THE TAYLOR COEFFICIENTS OF THE ANTIDERIVATIVE.
      The Taylor coefficients of the antiderivative are f^{(n)}(a)/(n + 1)!,
      not f^{(n)}(a)/n! · (n + 1). The factorial in the denominator must be
      increased to (n + 1)!.

  12. CONFUSING THE TWO TERMS "cₙ xⁿ⁺¹/(n + 1)" AND "cₙ xⁿ⁺¹".
      The division by (n + 1) is part of the power rule; omitting it changes
      the entire series.

  13. INTEGRATING A POWER SERIES CENTERED AT a AS IF IT WERE CENTERED AT 0.
      The formulas use (x − a)ⁿ, not xⁿ. Replacing (x − a)ⁿ by xⁿ (dropping
      the shift) gives the wrong series.

  14. FORGETTING THAT ABEL'S THEOREM GOES ONE WAY.
      Abel's theorem says "if the endpoint series converges, the functional
      limit equals it." The converse (Tauber) requires extra hypotheses. Do
      not assume the functional limit existing implies the series converges
      at the endpoint.

  15. IGNORING ENDPOINT ANALYSIS FOR THE INTEGRATED SERIES.
      The interval of convergence of the integrated series can differ from
      that of the original series. Always test endpoints.

  16. MISUSING THE RATIO TEST ON THE INTEGRATED COEFFICIENTS.
      The ratio test on cₙ/(n + 1) requires the (n + 1) factor to be properly
      incorporated. Do not drop it when computing the limit.

  17. THINKING INTEGRATION "FIXES" DIVERGENCE.
      Integration makes the terms smaller, which can convert a divergent
      endpoint into a convergent one, but it cannot convert a divergent
      INTERIOR point into a convergent one (the radius is unchanged).
      Divergence for |x − a| > R is not cured by integration.

  18. CONFUSING POWER SERIES INTEGRATION WITH NUMERICAL INTEGRATION.
      Power-series integration is exact in closed form; numerical methods
      (Simpson, trapezoid) approximate the integral. Both can approximate the
      same definite integral, but they are different tools.

  19. FORGETTING THAT TERM-BY-TERM INTEGRATION REQUIRES UNIFORM CONVERGENCE.
      For power series, uniform convergence on compact subintervals of the
      interval of convergence is automatic, but this is a THEOREM, not an
      axiom. Other infinite sums (e.g., non-power-series) require verification
      of uniform convergence before term-by-term integration.

  20. USING THE INTEGRATED SERIES AT x = a AS IF IT WERE "F(a)" WITHOUT
      MATCHING C.
      The integrated series at the center x = a vanishes (all terms with
      n ≥ 1 vanish at x = a). The closed-form antiderivative at x = a equals
      C, which is the matching constant. Setting them equal fixes C.

  21. FORGETTING THE SIGN WHEN INTEGRATING 1/(1 + x).
      ∫ dx/(1 + x) = ln|1 + x| + C (positive), but ∫ dx/(1 − x) = −ln|1 − x|
      + C (negative). The minus sign is essential for the sign of the
      logarithm series: ln(1 + x) = x − x²/2 + ... (alternating),
      ln(1 − x) = −(x + x²/2 + ...) (all negative).

  22. WRONG SIGN IN THE ARCTANGENT SERIES.
      arctan x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1), with alternating signs.
      Omitting the (−1)ⁿ gives a divergent-looking series at x = 1 (the
      series would be Σ 1/(2n+1), which diverges), contradicting the finite
      value π/4.

  23. CONFUSING ln(1 + x) WITH −ln(1 − x).
      ln(1 + x) = x − x²/2 + x³/3 − ... (alternating; converges on
      (−1, 1]).
      −ln(1 − x) = x + x²/2 + x³/3 + ... (all positive; converges on [−1, 1)).
      They are related by replacing x with −x, but they have DIFFERENT
      intervals of convergence and DIFFERENT signs.

  24. TREATING THE CONSTANT IN THE INTEGRATED SERIES AS ZERO IN DEFINITE
      INTEGRALS WITHOUT SUBTRACTING THE LOWER TERM.
      Even if the constant is zero at the lower limit, the upper and lower
      evaluations must still be subtracted. The formula is
      Σ cₙ/(n + 1) · (bⁿ⁺¹ − aⁿ⁺¹), not just Σ cₙ/(n + 1) · bⁿ⁺¹.

  25. FORGETTING TO SHIFT THE INDEX WHEN MATCHING TO A KNOWN SERIES.
      When you integrate Σ xⁿ and get Σ xⁿ⁺¹/(n + 1), writing it as Σ_{n=1}^∞
      xⁿ/n requires the index shift n → n + 1. Forgetting the shift leaves
      the wrong coefficient formula (cₙ instead of c_{n−1}).

  26. THINKING THE INTEGRATED SERIES'S VALUE EQUALS THE INTEGRAL OF THE
      ORIGINAL SERIES'S VALUE.
      This IS true on the interval of convergence (that's the theorem). The
      subtlety is that the "value" of a power series is only defined where
      it converges, and the interval may differ at endpoints. On the open
      interior, the identities are exact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Integrate Σ_{n=0}^∞ xⁿ term by term (write the result).
     Solution: C + Σ_{n=0}^∞ xⁿ⁺¹/(n + 1) = C + x + x²/2 + x³/3 + ...

  2. Integrate Σ_{n=0}^∞ xⁿ/2ⁿ term by term.
     Solution: C + Σ_{n=0}^∞ xⁿ⁺¹/((n + 1) 2ⁿ) = C + x + x²/4 + x³/12 + ...

  3. Integrate Σ_{n=0}^∞ x²ⁿ (the series for 1/(1 − x²)) term by term.
     Solution: C + Σ_{n=0}^∞ x^{2n+1}/(2n + 1) = C + x + x³/3 + x⁵/5 + ...

     (This is the series for artanh x on |x| < 1.)

  4. Integrate Σ_{n=0}^∞ (−1)ⁿ x²ⁿ (the series for 1/(1 + x²)).
     Solution: C + Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1) = C + x − x³/3 + x⁵/5 − ...

     (This is the arctan series.)

  5. Integrate Σ_{n=0}^∞ xⁿ = 1/(1 − x). What function does the result
     represent?
     Solution: −ln(1 − x) + C (on the interval [−1, 1) after endpoint
     analysis).

  6. Integrate Σ_{n=0}^∞ (−1)ⁿ xⁿ = 1/(1 + x). What function results?
     Solution: ln(1 + x) + C (on the interval (−1, 1]).

  7. Integrate the Maclaurin series of sin x term by term. What function
     results?
     Solution: ∫ sin x dx = −cos x + C = C' + Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n+2)!.
     The series at x = 0 vanishes, so matching gives C' = 1 (the antiderivative
     1 − cos x vanishes at 0).

  8. Integrate the Maclaurin series of cos x term by term. What function
     results?
     Solution: ∫ cos x dx = sin x + C = C' + Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1)!.
     At x = 0 the series vanishes and sin(0) = 0, so C' = 0.

  9. Integrate Σ_{n=0}^∞ xⁿ/n! (the series for eˣ). What function results?
     Solution: ∫ eˣ dx = eˣ + C. The series is
     C + Σ_{n=0}^∞ xⁿ⁺¹/((n+1) n!) = C + Σ_{n=0}^∞ xⁿ⁺¹/(n+1)! = C + (eˣ − 1),
     which equals eˣ + C' with C' = C − 1.

  10. Integrate Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)! (cosine series) from 0 to x.
      Solution: Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/((2n+1)(2n)!) = Σ_{n=0}^∞ (−1)ⁿ
      x^{2n+1}/(2n+1)! = sin x.

  11. Integrate Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1)! (sine series) from 0 to x.
      Solution: Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/((2n+2)(2n+1)!) = Σ_{n=0}^∞ (−1)ⁿ
      x^{2n+2}/(2n+2)! = 1 − cos x.

  12. Find the power series for arctan x by integrating 1/(1 + x²).
      Solution: 1/(1 + x²) = Σ (−1)ⁿ x^{2n}; integrating:
      arctan x = Σ (−1)ⁿ x^{2n+1}/(2n + 1), valid for |x| ≤ 1.

  13. Find the power series for ln(1 + x) by integrating 1/(1 + x).
      Solution: ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n, valid for −1 < x ≤ 1.

  14. Find the power series for −ln(1 − x) by integrating 1/(1 − x).
      Solution: −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n, valid for −1 ≤ x < 1.

  15. Integrate Σ xⁿ from 0 to 1/2 to obtain a series for ln 2.
      Solution: ∫_0^{1/2} 1/(1 − x) dx = [−ln(1 − x)]_0^{1/2} = ln 2.
      Term by term: Σ_{n=0}^∞ (1/2)ⁿ⁺¹/(n+1) = Σ_{n=0}^∞ 1/((n+1) 2ⁿ⁺¹).
      Hence ln 2 = 1/2 + 1/8 + 1/24 + 1/64 + ...

  16. Integrate Σ xⁿ from 0 to 1/3 to obtain a series for ln(3/2).
      Solution: ∫_0^{1/3} 1/(1 − x) dx = [−ln(1 − x)]_0^{1/3} = −ln(2/3) =
      ln(3/2). Series: Σ_{n=0}^∞ (1/3)ⁿ⁺¹/(n+1) = Σ 1/[(n+1)3ⁿ⁺¹]. Hence
      ln(3/2) = 1/3 + 1/18 + 1/81 + ...

  17. Find the series for ∫_0^x e^{−t²} dt.
      Solution: e^{−t²} = Σ (−1)ⁿ t^{2n}/n!; integrate term by term:
      ∫_0^x e^{−t²} dt = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n+1) n!].

  18. Find the series for Si(x) = ∫_0^x sin(t)/t dt.
      Solution: sin(t)/t = Σ (−1)ⁿ t^{2n}/(2n+1)!; integrate:
      Si(x) = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n+1)(2n+1)!].

  19. Find the series for ∫_0^x cos(t²) dt.
      Solution: cos(t²) = Σ (−1)ⁿ t^{4n}/(2n)!; integrate:
      ∫_0^x cos(t²) dt = Σ_{n=0}^∞ (−1)ⁿ x^{4n+1}/[(2n)!(4n+1)].

  20. Find the series for ∫_0^x sin(t²) dt.
      Solution: sin(t²) = Σ (−1)ⁿ t^{4n+2}/(2n+1)!; integrate:
      ∫_0^x sin(t²) dt = Σ_{n=0}^∞ (−1)ⁿ x^{4n+3}/[(2n+1)!(4n+3)].

  21. Integrate Σ_{n=0}^∞ xⁿ from 0 to 1/4. What series results?
      Solution: ∫_0^{1/4} dx/(1 − x) = −ln(3/4) = ln(4/3). Series:
      Σ_{n=0}^∞ (1/4)ⁿ⁺¹/(n+1) = Σ 1/[(n+1) 4ⁿ⁺¹].

  22. Find the series for ln(1 − x) from the geometric series (state the sign).
      Solution: ln(1 − x) = −Σ_{n=1}^∞ xⁿ/n. (Note: this is −x − x²/2 −
      x³/3 − ..., all negative.)

  23. Find the radius of convergence of the integrated series of Σ xⁿ/2ⁿ.
      Solution: Original radius R = 2 (geometric with r = x/2). Integrated:
      Σ xⁿ⁺¹/((n+1) 2ⁿ), radius still R = 2.

  24. Find the interval of convergence of the integrated series of Σ xⁿ.
      Solution: Original interval (−1, 1). Integrated: Σ xⁿ/n, radius R = 1.
      Endpoint check: x = 1 (harmonic) diverges; x = −1 (alternating harmonic)
      converges. Interval [−1, 1).

  25. Find the interval of convergence of the integrated series of Σ (−1)ⁿ xⁿ.
      Solution: Original series Σ (−x)ⁿ, radius 1, interval (−1, 1). Integrated:
      Σ (−1)ⁿ xⁿ⁺¹/(n+1) = ln(1 + x) series. Endpoint check: x = 1 (alternating
      harmonic) converges to ln 2; x = −1 (harmonic) diverges. Interval (−1, 1].

  26. Verify that the derivative of the integrated series of Σ xⁿ equals Σ xⁿ.
      Solution: d/dx [Σ xⁿ⁺¹/(n+1)] = Σ (n+1) xⁿ/(n+1) = Σ xⁿ. ✓

  27. Verify that the integrated series of the derivative of Σ xⁿ equals Σ xⁿ
      minus its constant term.
      Solution: derivative: Σ n xⁿ⁻¹ (n ≥ 1); integrate: Σ n xⁿ/n = Σ xⁿ
      (for n ≥ 1), i.e., Σ_{n=1}^∞ xⁿ = Σ_{n=0}^∞ xⁿ − 1. The constant term
      (n = 0 term) is the one lost. ✓

  28. Find the radius of convergence of Σ xⁿ/(n + 1) directly.
      Solution: ratio test: |a_{n+1}/aₙ| = |x|^{n+1}/(n+2) · (n+1)/|x|ⁿ =
      |x| · (n+1)/(n+2) → |x|. Converges for |x| < 1: R = 1.

  29. Find the radius of convergence of Σ xⁿ/(n² + 1) directly.
      Solution: ratio test: |a_{n+1}/aₙ| = |x| (n²+1)/((n+1)²+1) → |x|.
      R = 1. (Coefficients 1/(n²+1) decay polynomially, so radius 1.)

  30. Evaluate ∫_0^{1/2} 1/(1 + x) dx as a series.
      Solution: ∫_0^{1/2} Σ (−1)ⁿ xⁿ dx = Σ (−1)ⁿ (1/2)ⁿ⁺¹/(n+1) =
      ln(3/2). Exact value: ln(1 + 1/2) = ln(3/2). ✓

  31. Evaluate ∫_0^{1/2} 1/(1 + x²) dx as a series.
      Solution: ∫_0^{1/2} Σ (−1)ⁿ x^{2n} dx = Σ (−1)ⁿ (1/2)^{2n+1}/(2n+1) =
      arctan(1/2). Exact value: arctan(1/2). ✓

  32. Find the power series of ∫_0^x dt/(1 + t⁴) (first few terms).
      Solution: 1/(1 + t⁴) = 1 − t⁴ + t⁸ − t¹² + ...; integrate:
      ∫_0^x dt/(1 + t⁴) = x − x⁵/5 + x⁹/9 − x¹³/13 + ...

  33. Find the power series of ∫_0^x √(1 + t²) dt (binomial expansion).
      Solution: √(1 + t²) = Σ C(1/2, n) t^{2n} (binomial series with α = 1/2);
      integrate: ∫_0^x √(1 + t²) dt = Σ C(1/2, n) x^{2n+1}/(2n+1), valid
      for |x| < 1 (up to endpoint care).

  34. Find the series for ∫_0^x dt/√(1 − t²) (arcsin).
      Solution: 1/√(1 − t²) = Σ C(2n, n)/4ⁿ t^{2n}; integrate:
      arcsin x = Σ C(2n, n)/4ⁿ · x^{2n+1}/(2n+1), valid for |x| ≤ 1.

  35. Compute the first four terms of the series for erf(1) = (2/√π) ∫_0^1 e^{−t²} dt.
      Solution: ∫_0^1 e^{−t²} dt = Σ_{n=0}^∞ (−1)ⁿ /[(2n+1) n!] =
      1 − 1/3 + 1/10 − 1/42 + ... ≈ 0.7468. Then erf(1) ≈ (2/√π) · 0.7468
      ≈ 0.8427. ✓

  36. Use the integrated series to bound the truncation error of Σ 1/((n+1)
      2ⁿ⁺¹) after 5 terms.
      Solution: The series is geometric-like; after 5 terms (n = 0..4), the
      tail is roughly 1/((6) 2⁶) / (1 − 1/2) ≈ 1/192 · 2 = 1/96 ≈ 0.0104.
      (More carefully, the tail ≈ 1/[(5)2⁶] if starting at n = 5.)

  37. Integrate the series for 1/(1 − x²) and identify the function.
      Solution: ∫ dx/(1 − x²) = artanh x + C (hyperbolic arctangent).
      Series: Σ x^{2n+1}/(2n + 1) = x + x³/3 + x⁵/5 + ... (all positive; valid
      |x| < 1).

  38. Integrate the series for 1/(x² − 1) and identify the function.
      Solution: ∫ dx/(x² − 1) = (1/2) ln|(x − 1)/(x + 1)| + C = −arcoth x + C
      (hyperbolic arccotangent). Series on |x| < 1: −Σ x^{2n+1}/(2n+1)
      (equivalently −artanh x).

  39. Show that ∫_0^x e^{−t} dt equals 1 − e^{−x} using term-by-term
      integration.
      Solution: e^{−t} = Σ (−1)ⁿ tⁿ/n!; integrate: Σ (−1)ⁿ xⁿ⁺¹/((n+1) n!)
      = Σ (−1)ⁿ xⁿ⁺¹/(n+1)! = 1 − e^{−x} (check at x = 0: both vanish ✓).

  40. Compute ∫_0^{1} Σ xⁿ dx term by term. What is the value?
      Solution: Σ_{n=0}^∞ 1/(n+1) = harmonic series → diverges. The
      integral ∫_0^1 dx/(1 − x) = ∞ (improper). The series and the integral
      are both divergent at the endpoint x = 1 (consistent).

  41. Show the identity ln(1 + x) + ln(1 − x) = ln(1 − x²) via power series.
      Solution: ln(1 + x) = Σ (−1)^{n−1} xⁿ/n; ln(1 − x) = −Σ xⁿ/n. Sum:
      Σ [((−1)^{n−1} − 1) xⁿ/n]. For even n: (−1)^{n−1} = −1, so the term
      is −2 xⁿ/n. For odd n: (−1)^{n−1} = +1, term is 0. Sum = −Σ_{m=1}^∞
      (2) x^{2m}/(2m) = −Σ x^{2m}/m = ln(1 − x²). ✓

  42. Show that ln((1 + x)/(1 − x)) = 2(x + x³/3 + x⁵/5 + ...) via series.
      Solution: ln(1 + x) − ln(1 − x) = [x − x²/2 + x³/3 − ...] −
      [−x − x²/2 − x³/3 − ...] = 2x + 2x³/3 + 2x⁵/5 + ... = 2 artanh x. ✓

  43. Find the first three nonzero terms of ∫_0^x sin(t²) dt.
      Solution: sin(t²) = t² − t⁶/3! + t¹⁰/5! − ...; integrate:
      x³/3 − x⁷/42 + x¹¹/1320 − ...

  44. Find the first three nonzero terms of ∫_0^x e^{−t²/2} dt (related to
      the error function).
      Solution: e^{−t²/2} = Σ (−1)ⁿ t^{2n}/(2ⁿ n!); integrate:
      Σ (−1)ⁿ x^{2n+1}/((2n+1) 2ⁿ n!) = x − x³/6 + x⁵/40 − ...

  45. What is the radius of convergence of the integrated series of Σ xⁿ/n!?
      Solution: Original series eˣ has infinite radius; integrating preserves
      infinite radius. R = ∞.

  46. What is the interval of convergence of the integrated series of Σ xⁿ/n!?
      Solution: All real x (interval (−∞, ∞)). ✓

  47. Show that ∫_0^x dt/(1 + t) = ln(1 + x) by term-by-term integration.
      Solution: 1/(1 + t) = Σ (−1)ⁿ tⁿ; integrate: Σ (−1)ⁿ xⁿ⁺¹/(n+1) =
      ln(1 + x). ✓

  48. Find the first four terms of the series for ∫_0^x dt/(1 + t³).
      Solution: 1/(1 + t³) = 1 − t³ + t⁶ − t⁹ + ...; integrate: x − x⁴/4 +
      x⁷/7 − x¹⁰/10 + ...

  49. Evaluate the definite integral ∫_0^{1/2} dt/(1 + t²) using a power
      series and estimate the error after 4 terms.
      Solution: Series Σ_{n=0}^∞ (−1)ⁿ (1/2)^{2n+1}/(2n+1) =
      1/2 − 1/24 + 1/160 − 1/896 + ... The alternating series remainder
      after 4 terms is at most the 5th term, |(1/2)^9/9| = 1/4608 ≈ 0.000217.
      Exact value arctan(1/2) ≈ 0.4636; the 4-term partial sum is
      0.5 − 0.04167 + 0.00625 − 0.001116 = 0.4635 (already accurate to
      0.0002). ✓

  50. Show that the arc length of the sine series (integrating sin x from 0
      to x) gives the series for 1 − cos x, and confirm the values at x = 1.
      Solution: 1 − cos(1) ≈ 0.4597. From the series:
      Σ_{n=0}^∞ (−1)ⁿ/(2n+2)! = 1/2 − 1/24 + 1/720 − 1/40320 + ... =
      0.5 − 0.04167 + 0.00139 − 0.0000248 ≈ 0.4597. ✓ (Matches.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER SERIES
    f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ.

  INTEGRATED SERIES (indefinite)
    ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ/(n + 1) · (x − a)ⁿ⁺¹.

  INDEX-SHIFTED FORM
    ∫ f(x) dx = C + Σ_{n=1}^∞ c_{n−1}/n · (x − a)ⁿ.

  RADIUS OF CONVERGENCE
    R_new = R_old (preserved by integration; also by differentiation).

  ENDPOINT BEHAVIOR
    Must be checked separately; integration can convert a divergent endpoint
    into a convergent one (extra 1/(n + 1) decay), but the radius is
    unchanged.

  DEFINITE INTEGRAL
    ∫_a^b f(x) dx = Σ_{n=0}^∞ cₙ/(n + 1) · (bⁿ⁺¹ − aⁿ⁺¹),
    valid for [a, b] inside the interval of convergence (with care at
    endpoints).

  DIFFERENTIATION (contrast)
    f′(x) = Σ_{n=1}^∞ n cₙ(x − a)ⁿ⁻¹ = Σ_{n=0}^∞ (n + 1) c_{n+1}(x − a)ⁿ.

  TAYLOR COEFFICIENTS OF AN ANTIDERIVATIVE
    f(x) = Σ f^{(n)}(a)/n! · (x − a)ⁿ ⟹
    ∫ f(x) dx = C + Σ f^{(n)}(a)/(n + 1)! · (x − a)ⁿ⁺¹.

  STANDARD GENERATED SERIES

    −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n                    (interval [−1, 1))
    ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n          (interval (−1, 1])
    arctan x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1)  (interval [−1, 1])
    artanh x = Σ_{n=0}^∞ x^{2n+1}/(2n + 1)        (interval (−1, 1))
    arcsin x = Σ_{n=0}^∞ C(2n, n)/4ⁿ · x^{2n+1}/(2n + 1)  (interval [−1, 1])
    ∫₀ˣ e^{−t²} dt = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n+1) n!]  (all x)
    Si(x) = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/[(2n+1)(2n+1)!]       (all x)
    C(x) = Σ_{n=0}^∞ (−1)ⁿ x^{4n+1}/[(2n)!(4n+1)]          (all x)
    S(x) = Σ_{n=0}^∞ (−1)ⁿ x^{4n+3}/[(2n+1)!(4n+3)]        (all x)

  ABEL'S THEOREM
    If Σ cₙ Rⁿ converges to S, then lim_{x→R⁻} Σ cₙ xⁿ = S.

  THE KEY DISTINCTION: RADIUS VS. INTERVAL
    The radius R is preserved by integration. The interval of convergence
    may change at the endpoints. Always re-check endpoints.

  COMPARISON TABLE

    OPERATION         INDEX SHIFT     COEFFICIENT      RADIUS
    ────────────────  ──────────────  ───────────────  ──────────
    Differentiate     n → n − 1       × n              preserved
    Integrate         n → n + 1       ÷ (n + 1)        preserved
    Endpoint effect                 terms scale by   can change
                                      n or 1/(n+1)     endpoint behavior

  COMMON MISTAKES

    - Forgetting the +C in indefinite integrals
    - Forgetting to divide by (n + 1) in the integration rule
    - Forgetting the index shift when matching to known series
    - Assuming the interval of convergence is unchanged (only the radius is)
    - Confusing indefinite (has C) and definite (numeric)
    - Forgetting the lower-limit subtraction in definite integrals
    - Miscomputing the Taylor coefficients of the antiderivative
      (should be f^{(n)}(a)/(n + 1)!)
    - Integrating outside the interval of convergence
    - Forgetting the sign in ∫ dx/(1 − x) = −ln|1 − x| + C
    - Confusing ln(1 + x) (alternating, interval (−1, 1]) with −ln(1 − x)
      (all negative, interval [−1, 1))
    - Treating the radius as changing when it does not
    - Using Abel's theorem in the wrong direction (Tauber requires extra
      hypotheses)
    - Applying term-by-term integration to non-power series without
      checking uniform convergence
    - Dropping the (x − a) shift when integrating a series centered at
      a ≠ 0
    - Misidentifying which endpoint of the integrated series converges
      (must check each separately)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integration of a power series is the operation of integrating the series
term by term:

  ∫ Σ cₙ(x − a)ⁿ dx = C + Σ cₙ/(n + 1) · (x − a)ⁿ⁺¹.

Inside the interval of convergence (a − R, a + R), the integrated series is
an antiderivative of the original function, it has the same radius of
convergence R, and it can be used to evaluate both indefinite and definite
integrals. The endpoint behavior can change (integration adds an extra
1/(n + 1) decay that can "rescue" a divergent endpoint), so endpoints must be
checked separately. Term-by-term integration is the standard method for
generating the power series of ln(1 + x), ln(1 − x), arctan x, arcsin x,
artanh x, and the non-elementary integrals erf, Si, and the Fresnel integrals.

The five operational truths:

  1. THE FORMULA IS THE POWER RULE APPLIED TERM BY TERM.
     Each term cₙ(x − a)ⁿ becomes cₙ/(n + 1) · (x − a)ⁿ⁺¹. The center a is
     preserved. The constant of integration C is added for indefinite
     integrals and cancels in definite integrals. There is no other
     coefficient manipulation.

  2. THE RADIUS OF CONVERGENCE IS PRESERVED.
     Integration (like differentiation) leaves the radius R unchanged. This
     is because the extra factor 1/(n + 1) does not change the exponential
     growth rate of the coefficients. The interval of convergence may change
     at the endpoints: integration adds extra decay and can make a previously
     divergent endpoint converge (e.g., Σ xⁿ has interval (−1, 1) while its
     integral Σ xⁿ/n has interval [−1, 1)). Always re-check endpoints for the
     integrated series.

  3. TERM-BY-TERM INTEGRATION IS JUSTIFIED BY UNIFORM CONVERGENCE.
     On every closed subinterval of the interior of the interval of
     convergence, the power series converges uniformly (Weierstrass M-test on
     a compact subinterval), so the integral of the sum equals the sum of the
     integrals. This is a theorem, not an axiom; for non-power series, uniform
     convergence must be verified separately.

  4. INTEGRATION GENERATES THE STANDARD SERIES REPRESENTATIONS.
     Starting from 1/(1 − x) = Σ xⁿ and 1/(1 + x) = Σ (−1)ⁿ xⁿ (and
     1/(1 + x²) = Σ (−1)ⁿ x^{2n}), term-by-term integration yields the series
     for ln(1 − x), ln(1 + x), arctan x, artanh x, and via the binomial
     series arcsin x. Further integrating the series of e^{−x²},
     sin(x)/x, cos(x²), sin(x²) yields the series for erf, Si, and the
     Fresnel integrals. This is how "non-elementary integrals" are evaluated
     in practice.

  5. ABEL'S THEOREM CONNECTS SERIES TO FUNCTION VALUES AT ENDPOINTS.
     If the power series converges at an endpoint (e.g., the alternating
     harmonic series at x = 1 for ln(1 + x)), then the sum of the series
     equals the limit of the function as x approaches the endpoint from
     inside the interval. This is the bridge between the series value at the
     endpoint and the closed-form value of the function, and it explains why
     the alternating harmonic series sums to ln 2.

The connection to differentiation. Integration and differentiation are
inverse operations on power series: integration shifts the index up and
divides by the new index (cₙ → cₙ/(n + 1) at power n + 1); differentiation
shifts the index down and multiplies by the old index (cₙ → n cₙ at power
n − 1). Both preserve the radius of convergence, and both can change endpoint
behavior (integration improves endpoint convergence; differentiation worsens
it). Composing the two operations returns the original series up to a
constant.

The connection to the elementary functions. Almost every elementary function's
power series can be derived by integration from the geometric series (or
from the exponential series): ln(1 + x), ln(1 − x), arctan x, arcsin x,
artanh x are all integrations of rational or algebraic functions whose series
are known (or obtained from the binomial theorem). This makes integration the
"generator" of the standard series, complementary to Taylor's formula, which
is the direct definition of the coefficients.

The connection to special functions. When the integrand has no elementary
antiderivative (e^{−x²}, sin x/x, cos x², sin x²), the power series of the
antiderivative gives a computable representation that defines the special
function (erf, Si, Ci, Fresnel C and S). This is the origin of many special
functions in mathematical physics and probability, and it is why power-series
integration is a standard tool in numerical analysis and in the theory of
special functions.

The connection to the wider world. Power-series integration is the basis of
numerical evaluation of logarithms, inverse trigonometric functions, and
special functions in calculators and libraries; it is the mechanism behind
the alternating-harmonic identity ln 2 = 1 − 1/2 + 1/3 − ...; it connects
the geometric series to the logarithm and the arctangent; and it underlies
Abel's theorem, which bridges the convergence of a series at an endpoint to
the continuity of the function it represents. Together with differentiation
and the convergence theorems (radius preservation, Abel's theorem, uniform
convergence on compact subintervals), it forms the complete toolkit for
working with power series.
`,
  examples: [
    "∫ (1 + x + x² + ...) dx = x + x²/2 + x³/3 + ... + C",
    "∫ Σ xⁿ dx = Σ xⁿ⁺¹/(n + 1) + C = C + Σ_{n=1}^∞ xⁿ/n",
    "∫ dx/(1 − x) = −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n, valid for [−1, 1)",
    "∫ dx/(1 + x) = ln(1 + x) = Σ_{n=1}^∞ (−1)^{n−1} xⁿ/n, valid for (−1, 1]",
    "∫ dx/(1 + x²) = arctan x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1), valid [−1, 1]",
    "∫ sin x dx = 1 − cos x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+2}/(2n + 2)!",
    "∫ cos x dx = sin x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1)!",
    "∫ eˣ dx = eˣ + C, with series Σ xⁿ⁺¹/(n + 1)! = eˣ − 1",
    "∫₀^{1/2} 1/(1 − x) dx = ln 2 = Σ 1/[(n + 1) 2ⁿ⁺¹]",
    "∫₀ˣ e^{−t²} dt = Σ (−1)ⁿ x^{2n+1}/[(2n + 1) n!] (all x, error function)",
    "Si(x) = ∫₀ˣ sin(t)/t dt = Σ (−1)ⁿ x^{2n+1}/[(2n + 1)(2n + 1)!]",
    "C(x) = ∫₀ˣ cos(t²) dt = Σ (−1)ⁿ x^{4n+1}/[(2n)!(4n + 1)]",
    "S(x) = ∫₀ˣ sin(t²) dt = Σ (−1)ⁿ x^{4n+3}/[(2n+1)!(4n + 3)]",
    "R_integrated = R_original (radius preserved); endpoint behavior may change",
    "Σ xⁿ has interval (−1, 1); its integral Σ xⁿ/n has interval [−1, 1)",
    "Abel: if Σ cₙ Rⁿ = S then lim_{x→R⁻} Σ cₙ xⁿ = S",
    "Differentiation: n → n − 1, × n; Integration: n → n + 1, ÷ (n + 1)",
  ],
};

export default topic;