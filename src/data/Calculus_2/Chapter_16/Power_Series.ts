// filename: PowerSeries.ts

const topic = {
  id: "power-series",
  title: "Power Series",
  summary:
    "An expanded, self-contained guide to power series in calculus. It develops the definition and general form Σ cₙ(x − a)ⁿ, the center a and coefficients cₙ, the geometric-series prototype, the three-region convergence picture (inside/outside/endpoints), the Radius of Convergence R and the Interval of Convergence, the Ratio Test and Root Test for computing R, the explicit endpoint-testing procedure with the four possible interval shapes, term-by-term differentiation and integration, the shift and index-change techniques, the connection to Taylor and Maclaurin series, the standard series for eˣ, sin x, cos x, ln(1+x), arctan x, and (1+x)^α, the Cauchy–Hadamard formula, Abel's theorem, uniqueness of coefficients, the algebraic operations (addition, multiplication, substitution, division), the applications to approximation and numerical methods, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A power series is one of the most important topics in infinite series and is
the foundation for Taylor series, Maclaurin series, approximation, differential
equations, and numerical methods. The basic idea is that instead of a
polynomial with a finite number of terms, we allow the polynomial to have
INFINITELY many terms:

  c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + ⋯

written compactly as Σ cₙ(x − a)ⁿ. The center a and the coefficients cₙ
determine everything: the domain of convergence, the function it represents,
its derivatives and integrals.

This guide develops the definition, the convergence picture, the radius and
interval, the Ratio and Root Tests, endpoint testing, differentiation and
integration, the standard series, the algebraic operations, the applications,
the common mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

0. PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - infinite series and the notion of convergence/divergence;
  - the geometric series Σ rⁿ = 1/(1 − r) for |r| < 1, and its divergence for
    |r| ≥ 1;
  - the Ratio Test for series of positive terms: if lim |a_{n+1}/aₙ| = L < 1,
    the series converges absolutely; if L > 1, it diverges; if L = 1, the test
    is inconclusive;
  - the Root Test: if lim |aₙ|^{1/n} = L < 1, converges absolutely;
  - the Alternating Series Test (Leibniz test): if bₙ decreases to 0, then
    Σ (−1)ⁿ bₙ converges;
  - the p-series Σ 1/n^p: converges iff p > 1;
  - the harmonic series Σ 1/n: diverges;
  - the factorial n! and the notation for derivatives f⁽ⁿ⁾(a);
  - the basic differentiation and integration rules;
  - the notion of absolute value |x − a| as a distance from a;
  - the basic convergence facts for alternating harmonic Σ (−1)^{n+1}/n
    (converges by AST) and Σ 1/n² (converges by comparison with 1/n(n−1)).

The Ratio Test is the primary tool for finding the radius of convergence, and
the Alternating Series Test and p-series test are the primary tools for the
endpoint analysis. Mastering these four tests is essentially the whole
computational toolkit for this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A POWER SERIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A power series centered at a is an infinite series of the form

  Σ_{n=0}^∞ cₙ (x − a)ⁿ = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + ⋯,

where:

  - cₙ are real (or complex) constants, called the COEFFICIENTS;
  - x is the VARIABLE;
  - a is the CENTER of the power series;
  - n is the INDEX (running from 0 to ∞).

The series depends on x: for each value of x, the expression becomes a
numerical series (a sum of numbers) that either converges (has a finite sum)
or diverges.

EXAMPLES

  Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + x⁴ + ⋯
    Center a = 0, coefficients cₙ = 1 for all n. This is the GEOMETRIC SERIES.

  Σ_{n=0}^∞ xⁿ/n! = 1 + x + x²/2! + x³/3! + ⋯
    Center a = 0, coefficients cₙ = 1/n!. Represents eˣ.

  Σ_{n=0}^∞ (x − 2)ⁿ/3ⁿ = 1 + (x − 2)/3 + (x − 2)²/9 + ⋯
    Center a = 2, coefficients cₙ = 1/3ⁿ.

  Σ_{n=1}^∞ (−1)ⁿ xⁿ/n = −x + x²/2 − x³/3 + ⋯
    Center a = 0, coefficients cₙ = (−1)ⁿ/n for n ≥ 1. Represents ln(1 + x).

  Σ_{n=0}^∞ x^{2n+1}/(2n+1)! = x + x³/3! + x⁵/5! + ⋯
    Center a = 0, coefficients zero for even powers and 1/(2n+1)! for odd
    powers. Represents sinh x.

KEY OBSERVATIONS

  - The powers are (x − a)⁰, (x − a)¹, (x − a)², …: the exponent increases
    linearly with the index.
  - The "power" in "power series" refers to the powers of (x − a) this is
    what distinguishes a power series from a general series.
  - If a = 0, the series is a power series "centered at 0" (also called a
    Maclaurin-type series): Σ cₙ xⁿ.
  - The convention (x − a)⁰ = 1 applies even at x = a (so the n = 0 term is
    always c₀).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL FORM AND CENTERED FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form is

  Σ_{n=0}^∞ cₙ (x − a)ⁿ.

Two special cases dominate the theory:

  CENTERED AT 0 (Maclaurin form):
    Σ_{n=0}^∞ cₙ xⁿ = c₀ + c₁ x + c₂ x² + c₃ x³ + ⋯

  CENTERED AT a (general form):
    Σ_{n=0}^∞ cₙ (x − a)ⁿ = c₀ + c₁(x − a) + c₂(x − a)² + ⋯

WORKED EXAMPLE 2.1 center 2
  Σ_{n=0}^∞ (x − 2)ⁿ/3ⁿ
    = 1 + (x − 2)/3 + (x − 2)²/9 + (x − 2)³/27 + ⋯.
  Center a = 2, coefficients cₙ = 1/3ⁿ.

WORKED EXAMPLE 2.2 center 0 with factorial coefficients
  Σ_{n=0}^∞ xⁿ/n!
    = 1 + x + x²/2! + x³/3! + x⁴/4! + ⋯.
  Center a = 0, coefficients cₙ = 1/n!. Represents eˣ for all real x.

WORKED EXAMPLE 2.3 with a sign flip
  Σ_{n=0}^∞ (−1)ⁿ xⁿ/n!
    = 1 − x + x²/2! − x³/3! + x⁴/4! − ⋯.
  Center a = 0, coefficients cₙ = (−1)ⁿ/n!. Represents e^{−x}.

WORKED EXAMPLE 2.4 index shift
  Σ_{n=1}^∞ xⁿ/n = x + x²/2 + x³/3 + ⋯.
  Center a = 0. The n = 0 term is absent because the series begins at n = 1
  (would correspond to x⁰/0 which is undefined; we set c₀ = 0 by convention).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY POWER SERIES ARE IMPORTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Power series allow us to represent complicated functions as infinite
polynomials:

  eˣ = 1 + x + x²/2! + x³/3! + ⋯
  sin x = x − x³/3! + x⁵/5! − ⋯
  cos x = 1 − x²/2! + x⁴/4! − ⋯
  ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ⋯
  1/(1 − x) = 1 + x + x² + x³ + ⋯

WHY THIS MATTERS

  - APPROXIMATION. A complicated function like e^{0.1} can be approximated by
    a few terms: e^{0.1} ≈ 1 + 0.1 + 0.1²/2! + 0.1³/3! (error ~ 10⁻⁷).
  - COMPUTING CALCULATORS AND SOFTWARE use power series (or their rational
    approximations) to evaluate sin, cos, exp, log, etc.
  - DIFFERENTIAL EQUATIONS. Many ODEs have solutions in power series form
    (the Frobenius method, Legendre polynomials, Bessel functions).
  - COMPLEX ANALYSIS. Analytic functions are exactly those locally expressible
    as power series (Taylor's theorem).
  - LIMITS. Power series turns indeterminate forms into algebra.
  - INTEGRATING NON-ELEMENTARY FUNCTIONS. For example, ∫ e^{−x²} dx is
    non-elementary, but its power series can be integrated term-by-term.
  - PROBABILITY. The normal distribution's CDF is computed via power series
    (error function erf).
  - PHYSICS. Perturbation theory and series expansions for nonlinear systems.

THE CONNECTION TO APPROXIMATION

  Since a power series is an infinite polynomial, truncating it to N terms
  gives a POLYNOMIAL APPROXIMATION (the N-th partial sum):

    P_N(x) = c₀ + c₁(x − a) + ⋯ + c_N (x − a)^N.

  Inside the interval of convergence, P_N(x) → f(x) as N → ∞. The error
  |f(x) − P_N(x)| depends on N, |x − a|, and the coefficients.

  Example: e^{0.1} ≈ 1 + 0.1 + 0.005 + 0.00016667 + 0.000004167 ≈ 1.105171
  (the true value is e^{0.1} ≈ 1.1051709...). Error ~ 10⁻⁷ using just 5 terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CENTRAL QUESTION: CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series is an infinite series, so it may or may not converge at any
particular value of x.

EXAMPLE the geometric series Σ xⁿ:

  At x = 1/2: 1 + 1/2 + 1/4 + 1/8 + ⋯ CONVERGES to 2 (= 1/(1 − 1/2)).
  At x = 2:   1 + 2 + 4 + 8 + 16 + ⋯ DIVERGES (terms grow without bound).
  At x = 1:   1 + 1 + 1 + 1 + ⋯ DIVERGES (terms do not go to 0).
  At x = −1:  1 − 1 + 1 − 1 + ⋯ DIVERGES (oscillates between 0 and 1).

So the question is: FOR WHICH VALUES OF x DOES THE POWER SERIES CONVERGE?

THE ANSWER HAS A UNIVERSAL SHAPE (Section 5): there is a symmetric interval
(x − a) within which the series converges (perhaps including endpoints), and
outside which it diverges. The half-width of this interval is the RADIUS OF
CONVERGENCE R.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. RADIUS OF CONVERGENCE AND THE THREE-REGION PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE RADIUS OF CONVERGENCE THEOREM

  For ANY power series Σ cₙ(x − a)ⁿ, there exists a unique number
  R ∈ [0, ∞] (the RADIUS OF CONVERGENCE) such that:

    - |x − a| < R   ⇒   the series CONVERGES ABSOLUTELY;
    - |x − a| > R   ⇒   the series DIVERGES;
    - |x − a| = R   ⇒   the series may converge absolutely, converge
                        conditionally, or diverge (must be tested at each
                        endpoint separately).

  The cases R = 0 and R = ∞ are allowed:
    - R = 0: the series converges ONLY at x = a (the center).
    - R = ∞: the series converges for ALL real x (interval (−∞, ∞)).

THE THREE-REGION PICTURE

  On the real number line, centered at a:

      DIVERGES   |   CONVERGES   |   DIVERGES
      ←──────────  a − R   a   a + R  ──────────→

  More precisely:

      x < a − R:  diverges
      a − R < x < a + R:  converges absolutely
      x > a + R:  diverges
      x = a − R (left endpoint):  TEST
      x = a + R (right endpoint):  TEST

  So the INTERVAL OF CONVERGENCE is one of:

      (a − R, a + R)          [both endpoints excluded]
      [a − R, a + R)          [left included, right excluded]
      (a − R, a + R]          [left excluded, right included]
      [a − R, a + R]          [both included]

  plus the degenerate cases R = 0 (interval = {a}) and R = ∞ (interval = ℝ).

THE RADIUS VS. THE INTERVAL

  - RADIUS R: a nonnegative number (the distance from the center to the
    boundary of absolute convergence).
  - INTERVAL OF CONVERGENCE: the set of x-values where the series converges,
    INCLUDING or EXCLUDING the endpoints based on endpoint tests.

  The radius determines the "interior" of the interval; the endpoint tests
  determine whether the endpoints are included.

WORKED EXAMPLE 5.1 R = 1, open interval
  Σ_{n=0}^∞ xⁿ.
  Geometric series with ratio x: converges iff |x| < 1. So R = 1 and the
  interval (before testing endpoints) is (−1, 1).
  Endpoints: at x = 1, Σ 1 diverges; at x = −1, Σ (−1)ⁿ diverges (oscillates).
  Interval of convergence: (−1, 1), R = 1.

WORKED EXAMPLE 5.2 R = ∞
  Σ_{n=0}^∞ xⁿ/n!.
  For every x, the Ratio Test gives limit 0 < 1 (Section 8). So R = ∞,
  interval (−∞, ∞).

WORKED EXAMPLE 5.3 R = 0 (the extreme case)
  Σ_{n=0}^∞ n! xⁿ.
  Ratio test: |a_{n+1}/aₙ| = |(n+1)!/(n!) · x| = (n+1)|x| → ∞ for any x ≠ 0.
  So the series diverges for every x ≠ 0. It converges only at x = 0 (the
  center, where all terms with n ≥ 1 vanish). Interval of convergence = {0},
  R = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. FINDING THE RADIUS THE RATIO TEST METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE PROCEDURE

  Given Σ_{n=0}^∞ cₙ(x − a)ⁿ, set uₙ = cₙ(x − a)ⁿ and compute

    L(x) = lim_{n→∞} |u_{n+1}/uₙ| = lim_{n→∞} |c_{n+1}/cₙ| · |x − a|.

  Often the limit takes the form

    L(x) = K · |x − a|,

  where K = lim |c_{n+1}/cₙ| (assuming this limit exists).

  The Ratio Test says: the series converges absolutely when L(x) < 1, i.e.,
  K · |x − a| < 1, i.e., |x − a| < 1/K.

  Therefore:

    R = 1/K = 1 / lim_{n→∞} |c_{n+1}/cₙ|  (when the limit exists and is finite
                                              and nonzero).

  If K = 0 (coefficients decay faster than any geometric), R = ∞ (all x
  converge).
  If K = ∞ (coefficients grow faster than any geometric), R = 0 (only center
  converges).

WORKED EXAMPLE 6.1 geometric
  Σ_{n=0}^∞ xⁿ.
  cₙ = 1, so |c_{n+1}/cₙ| = 1. Limit = 1. So K = 1, R = 1/K = 1.
  L(x) = |x| < 1 → |x| < 1.

WORKED EXAMPLE 6.2 factorial coefficient
  Σ_{n=0}^∞ xⁿ/n!.
  cₙ = 1/n!, so |c_{n+1}/cₙ| = (1/(n+1)!)/(1/n!) = n!/(n+1)! = 1/(n+1).
  Limit = lim 1/(n+1) = 0. So K = 0, R = ∞. Convergence for all x.

WORKED EXAMPLE 6.3 n in the denominator
  Σ_{n=0}^∞ xⁿ/n.
  Careful: cₙ = 1/n for n ≥ 1, but the n = 0 term is 0 (written as
  0 · x⁰) or the series starts at n = 1. For the ratio, work with n ≥ 1:
  |c_{n+1}/cₙ| = [1/(n+1)]/[1/n] = n/(n+1) → 1 as n → ∞.
  So K = 1, R = 1.

WORKED EXAMPLE 6.4 centered at 2
  Σ_{n=0}^∞ (x − 2)ⁿ/3ⁿ.
  cₙ = 1/3ⁿ. |c_{n+1}/cₙ| = (1/3^{n+1})/(1/3ⁿ) = 1/3. So K = 1/3, R = 3.
  Convergence: |x − 2| < 3, i.e., −1 < x < 5 (before endpoint tests).

WORKED EXAMPLE 6.5 factorial in numerator
  Σ_{n=0}^∞ n! xⁿ.
  cₙ = n!. |c_{n+1}/cₙ| = (n+1)!/n! = n + 1 → ∞. So K = ∞, R = 0.
  Convergence only at x = 0 (center).

WORKED EXAMPLE 6.6 exponential in denominator
  Σ_{n=0}^∞ n² xⁿ/2ⁿ.
  cₙ = n²/2ⁿ. |c_{n+1}/cₙ| = [(n+1)²/2^{n+1}]/[n²/2ⁿ] = (n+1)²/(2n²) →
  1/2 as n → ∞. So K = 1/2, R = 2. Convergence: |x| < 2.

WORKED EXAMPLE 6.7 sequence with two-factor terms
  Σ_{n=0}^∞ (x − 1)^n/(n · 2ⁿ) (n ≥ 1).
  cₙ = 1/(n · 2ⁿ). |c_{n+1}/cₙ| = [1/((n+1)·2^{n+1})]/[1/(n·2ⁿ)] =
  n·2ⁿ/((n+1)·2^{n+1}) = n/(2(n+1)) → 1/2. So K = 1/2, R = 2.
  Convergence: |x − 1| < 2, i.e., −1 < x < 3.

THE GENERAL RATIO-TEST RECIPE

  Step 1: Write uₙ = cₙ(x − a)ⁿ.
  Step 2: Compute |u_{n+1}/uₙ| and simplify to the form (something) · |x − a|.
  Step 3: Take the limit as n → ∞ to get L(x) = K · |x − a|.
  Step 4: Set L(x) < 1 to obtain |x − a| < 1/K = R.
  Step 5: Test the endpoints x = a − R and x = a + R separately (Section 9).
  Step 6: Write the final interval of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. FINDING THE RADIUS THE ROOT TEST AND CAUCHY-HADAMARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE ROOT TEST METHOD

  For a power series Σ cₙ(x − a)ⁿ with all cₙ ≠ 0 (or sufficient number of
  nonzero terms), the Root Test gives

    lim_{n→∞} |cₙ(x − a)ⁿ|^{1/n} = lim_{n→∞} |cₙ|^{1/n} · |x − a|.

  Let K = lim |cₙ|^{1/n} (assuming this limit exists). Then:

    R = 1/K when K > 0 and finite,
    R = ∞ when K = 0,
    R = 0 when K = ∞.

CAUCHY–HADAMARD FORMULA (the universal statement)

  For ANY power series Σ cₙ(x − a)ⁿ:

    1/R = lim sup_{n→∞} |cₙ|^{1/n},

  i.e.,

    R = 1 / lim sup_{n→∞} |cₙ|^{1/n}.

  (The lim sup limit superior is used instead of a plain limit because
  the sequence |cₙ|^{1/n} may not converge; the lim sup always exists and
  gives the correct radius.)

  Equivalently, using the ratio of coefficients:

    R = lim_{n→∞} |cₙ/c_{n+1}|   when this limit exists and is finite or
                                   infinite.

  The Cauchy-Hadamard formula is the most general statement of how to compute
  the radius. In practice, the Ratio Test (lim |c_{n+1}/cₙ|) is usually
  easier to apply and gives the same answer when the limit exists.

WORKED EXAMPLE 7.1 root test on a simple series
  Σ_{n=0}^∞ xⁿ.
  |cₙ|^{1/n} = 1^{1/n} = 1 for every n. Limit = 1. R = 1/1 = 1. ✓

WORKED EXAMPLE 7.2 root test on a factorial series
  Σ_{n=0}^∞ xⁿ/n!.
  |cₙ|^{1/n} = (1/n!)^{1/n}. Using Stirling's approximation n! ~ (n/e)ⁿ:
  (1/n!)^{1/n} ~ e/n → 0. So R = 1/0 = ∞. ✓

WORKED EXAMPLE 7.3 root test on n² xⁿ/2ⁿ
  cₙ = n²/2ⁿ. |cₙ|^{1/n} = (n²)^{1/n}/2 = n^{2/n}/2. Since n^{2/n} → 1:
  Limit = 1/2. R = 1/(1/2) = 2. ✓ (Matches the Ratio Test calculation.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. FULL WORKED EXAMPLE RATIO TEST IN DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider Σ_{n=0}^∞ xⁿ/n!.

STEP 1 Identify the terms.
  uₙ = xⁿ/n!.

STEP 2 Compute |u_{n+1}/uₙ|.

  |u_{n+1}/uₙ| = |x^{n+1}/(n+1)!| / |xⁿ/n!|
              = |x|^{n+1}/|x|^n · n!/(n+1)!
              = |x| · n!/(n+1)!
              = |x|/(n+1).

STEP 3 Take the limit as n → ∞.

  L = lim_{n→∞} |x|/(n+1) = 0 for every finite real x.

STEP 4 Apply the Ratio Test criterion.
  Since 0 < 1 for every finite x, the series converges ABSOLUTELY for every
  real x. Therefore the radius of convergence is R = ∞ and the interval of
  convergence is (−∞, ∞). There are no endpoints to test.

WORKED EXAMPLE Σ (x − 2)ⁿ/5ⁿ (full pipeline):

STEP 1: uₙ = (x − 2)ⁿ/5ⁿ.

STEP 2: |u_{n+1}/uₙ| = [(x − 2)^{n+1}/5^{n+1}] / [(x − 2)ⁿ/5ⁿ]
       = |x − 2|/5.

STEP 3: L = |x − 2|/5 (independent of n).

STEP 4: Ratio Test: converge when |x − 2|/5 < 1, i.e., |x − 2| < 5.
  So the series converges for x ∈ (2 − 5, 2 + 5) = (−3, 7), and diverges
  for x < −3 or x > 7. Radius R = 5.

STEP 5 Endpoint tests:
  At x = 7: (x − 2)/5 = 1, so the series becomes Σ 1 = 1 + 1 + 1 + ⋯, which
  DIVERGES (terms do not go to 0).
  At x = −3: (x − 2)/5 = −1, so the series becomes Σ (−1)ⁿ = 1 − 1 + 1 − 1 +
  ⋯, which DIVERGES (oscillates; partial sums alternate between 0 and 1).

STEP 6 Interval of convergence: (−3, 7), R = 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ENDPOINT TESTING THE CRITICAL STEP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WHY ENDPOINT TESTING IS ESSENTIAL

  The Ratio Test / Root Test determines the "interior" of convergence
  (|x − a| < R) and the "exterior" of divergence (|x − a| > R). It gives NO
  information at the boundary points x = a ± R: there, the limit L equals 1,
  and the Ratio/Root Test is inconclusive.

  The behavior at the endpoints is determined by plugging x = a ± R directly
  into the series and using OTHER tests typically:

    - the Alternating Series Test (for alternating endpoints);
    - the p-series test (comparing to Σ 1/n^p);
    - the Comparison Test / Limit Comparison Test;
    - the Integral Test;
    - the Divergence Test (does the nth term go to 0?).

THE FOUR POSSIBLE INTERVALS

  After testing both endpoints, the interval of convergence is one of:

    (a − R, a + R)      both endpoints diverge
    [a − R, a + R)      left converges, right diverges
    (a − R, a + R]      left diverges, right converges
    [a − R, a + R]      both endpoints converge

  (Degenerate cases: R = 0 gives {a}; R = ∞ gives ℝ.)

WORKED EXAMPLE 9.1 left endpoint converges, right diverges
  Consider Σ_{n=1}^∞ xⁿ/n.

  Ratio test: |a_{n+1}/aₙ| = |xⁿ⁺¹/(n+1) · n/xⁿ| = |x| · n/(n+1) → |x|.
  Ratio Test: |x| < 1 → R = 1, interior (−1, 1).

  LEFT ENDPOINT (x = −1): Σ (−1)ⁿ/n = −1 + 1/2 − 1/3 + 1/4 − ⋯
    Alternating harmonic series. By the Alternating Series Test (bₙ = 1/n
    decreases to 0), this CONVERGES (conditionally, to −ln 2).

  RIGHT ENDPOINT (x = 1): Σ 1/n = 1 + 1/2 + 1/3 + ⋯
    Harmonic series. DIVERGES.

  Interval of convergence: [−1, 1), R = 1.

WORKED EXAMPLE 9.2 both endpoints diverge
  Σ_{n=0}^∞ xⁿ.
  Ratio test: R = 1, interior (−1, 1).
  At x = 1: Σ 1 diverges.
  At x = −1: Σ (−1)ⁿ diverges (oscillates).
  Interval: (−1, 1), R = 1.

WORKED EXAMPLE 9.3 both endpoints converge
  Σ_{n=1}^∞ xⁿ/n².
  Ratio test: |a_{n+1}/aₙ| = |x| · n²/(n+1)² → |x|. Interior (−1, 1), R = 1.
  At x = 1: Σ 1/n² = ζ(2) = π²/6. Converges (p-series, p = 2 > 1).
  At x = −1: Σ (−1)ⁿ/n². Converges absolutely (since Σ 1/n² converges).
  Interval: [−1, 1], R = 1.

WORKED EXAMPLE 9.4 right converges, left diverges
  Σ_{n=1}^∞ (x + 2)ⁿ/(n · 3ⁿ).
  Center a = −2, coefficients cₙ = 1/(n · 3ⁿ).
  Ratio: |c_{n+1}/cₙ| = [1/((n+1) · 3^{n+1})]/[1/(n · 3ⁿ)] = n/(3(n+1)) →
  1/3. So R = 3, interior (−5, 1).
  Left endpoint x = −5: (x+2)/3 = −1. Series: Σ (−1)ⁿ/n. CONVERGES by AST.
  Right endpoint x = 1: (x+2)/3 = 1. Series: Σ 1/n. DIVERGES.
  Interval: [−5, 1), R = 3.

WORKED EXAMPLE 9.5 endpoint with R = 2, both diverge
  Σ_{n=1}^∞ xⁿ/(n · 2ⁿ).
  Ratio: R = 2, interior (−2, 2).
  At x = 2: Σ 1/n diverges (harmonic).
  At x = −2: Σ (−1)ⁿ/n converges (alternating harmonic).
  Interval: [−2, 2), R = 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SPECIAL CASE LOGARITHMIC SERIES AND THE ALTERNATING HARMONIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A very important example: the series for ln(1 + x):

  ln(1 + x) = Σ_{n=1}^∞ (−1)^{n+1} xⁿ/n = x − x²/2 + x³/3 − x⁴/4 + ⋯.

Radius of convergence: |x| < 1, so R = 1.

Endpoints:
  - x = 1: Σ (−1)^{n+1}/n converges (alternating harmonic) to ln 2.
  - x = −1: Σ (−1)^{n+1}(−1)ⁿ/n = Σ (−1)^{2n+1}/n = Σ (−1)/n = −Σ 1/n,
    which diverges (harmonic).

Interval of convergence: (−1, 1].

So ln(1 + x) is represented by the power series on (−1, 1], with the endpoint
x = 1 included (converging conditionally to ln 2) and x = −1 excluded.

The symmetry difference (left excluded, right included) makes the interval
asymmetric showing why endpoint tests are essential and cannot be guessed
from the radius alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. POWER SERIES AS FUNCTIONS THE FUNCTION-SERIES CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inside its interval of convergence, a power series defines a FUNCTION:

  f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ,   for x in the interval of convergence.

The most famous example:

  f(x) = Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + ⋯ = 1/(1 − x),   |x| < 1.

Summation formula: the geometric series has sum 1/(1 − x) for |x| < 1.

WHAT THIS MEANS

  - The power series represents the function on the interval of convergence.
  - Outside the interval, the series diverges even though the function
    1/(1 − x) is well-defined (for x ≠ 1) the divergence is a limitation of
    the series representation, not of the function.
  - At x = 1, the function 1/(1 − x) blows up (vertical asymptote), and the
    geometric series diverges. The radius of convergence is the distance from
    the center 0 to the singularity at x = 1.
  - In complex analysis, the radius of convergence of a Taylor series equals
    the distance from the center to the nearest singularity in the complex
    plane. For 1/(1 − x) centered at 0, the nearest singularity is x = 1, at
    distance 1 hence R = 1.

THE UNIQUENESS OF COEFFICIENTS

  If Σ cₙ(x − a)ⁿ = Σ dₙ(x − a)ⁿ on some interval around a, then cₙ = dₙ for
  every n. (The coefficients are uniquely determined by the function, and
  conversely a power series determines the function.)

  The coefficients are given by the Taylor formula cₙ = f⁽ⁿ⁾(a)/n! (see
  Section 14).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. TERM-BY-TERM DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM. If f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ converges on (a − R, a + R)
(with R > 0), then f is differentiable on (a − R, a + R) and its derivative
is obtained by differentiating TERM-BY-TERM:

  f′(x) = Σ_{n=1}^∞ n cₙ (x − a)^{n−1} = c₁ + 2c₂(x − a) + 3c₃(x − a)² + ⋯.

The new series has the SAME radius of convergence R (differentiating does not
change R).

SIMPLIFYING THE INDEX (standard form)

  The derivative series written with index k = n − 1:

    f′(x) = Σ_{k=0}^∞ (k+1) c_{k+1} (x − a)^k.

Note: the n = 0 term of the original series is a constant c₀, and its
derivative is 0 which is why the differentiated series starts at n = 1.

EXAMPLE the geometric series
  f(x) = Σ xⁿ = 1/(1 − x),   |x| < 1.

  f′(x) = Σ_{n=1}^∞ n x^{n−1} = 1 + 2x + 3x² + 4x³ + ⋯.

  On the other hand, differentiating the closed-form 1/(1 − x) gives

    f′(x) = d/dx [1/(1 − x)] = 1/(1 − x)².

  Therefore:

    1/(1 − x)² = Σ_{n=1}^∞ n x^{n−1} = 1 + 2x + 3x² + 4x³ + ⋯,   |x| < 1.

  This is a new power series identity, derived by differentiating the
  geometric series.

EXAMPLE differentiating eˣ
  eˣ = Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + ⋯.
  Differentiate:
    Σ_{n=1}^∞ n x^{n−1}/n! = Σ_{n=1}^∞ x^{n−1}/(n−1)! = Σ_{k=0}^∞ x^k/k! = eˣ.
  So d/dx(eˣ) = eˣ, consistent with the known derivative. ✓

EXAMPLE differentiating sin x
  sin x = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1)! = x − x³/3! + x⁵/5! − ⋯.
  Differentiate: Σ_{n=0}^∞ (−1)ⁿ (2n+1) x^{2n}/(2n+1)! =
  Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)! = cos x. ✓

━──────────────────────────────────────────────────────────────────────────────

13. TERM-BY-TERM INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM. If f(x) = Σ_{n=0}^∞ cₙ(x − a)ⁿ converges on (a − R, a + R),
then for any x in that interval:

  ∫_a^x f(t) dt = Σ_{n=0}^∞ cₙ (x − a)^{n+1}/(n + 1) = c₀(x − a) + c₁(x − a)²/2
                                                       + c₂(x − a)³/3 + ⋯.

Equivalently, the indefinite integral (with the constant of integration at
a chosen so that the antiderivative vanishes at x = a):

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ (x − a)^{n+1}/(n + 1) .

Term-by-term integration of a power series gives a new power series with the
SAME radius of convergence R (integrating does not change R, though endpoint
behavior can change see below).

IMPORTANT ENDPOINT BEHAVIOR MAY IMPROVE

  The integrated series may converge at endpoints where the original series
  diverges. For example:

  Σ xⁿ diverges at both endpoints x = ±1 (interval (−1, 1)).

  Integrating term-by-term: Σ xⁿ⁺¹/(n+1) = Σ_{n=1}^∞ xⁿ/n. This is the series
  for −ln(1 − x), which converges at x = −1 (alternating harmonic) but
  diverges at x = 1 (harmonic). So the integrated series has interval
  [−1, 1), WIDER than the original (−1, 1).

  The radius R = 1 is unchanged; the endpoint behavior can become more
  favorable after integration.

EXAMPLE integrating the geometric series
  f(x) = Σ xⁿ = 1/(1 − x),   |x| < 1.

  Integrate term-by-term:
    ∫₀^x (Σ tⁿ) dt = Σ ∫₀^x tⁿ dt = Σ xⁿ⁺¹/(n+1) = x + x²/2 + x³/3 + ⋯.

  On the other hand:
    ∫₀^x 1/(1 − t) dt = [−ln(1 − t)]₀^x = −ln(1 − x).

  Therefore:

    −ln(1 − x) = x + x²/2 + x³/3 + ⋯ = Σ_{n=1}^∞ xⁿ/n,   |x| < 1.

  Replacing x by −x:

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ⋯,   |x| < 1.

  These are the standard power series for ln(1 − x) and ln(1 + x),
  derived by integrating the geometric series.

EXAMPLE integrating arctan
  Starting from 1/(1 + x²) = Σ_{n=0}^∞ (−x²)ⁿ = 1 − x² + x⁴ − x⁶ + ⋯ for
  |x| < 1, integrate term-by-term:

    ∫₀^x dt/(1 + t²) = ∫₀^x (1 − t² + t⁴ − ⋯) dt = x − x³/3 + x⁵/5 − x⁷/7
                                                      + ⋯.

  Since ∫₀^x dt/(1 + t²) = arctan(x):

    arctan(x) = x − x³/3 + x⁵/5 − x⁷/7 + ⋯ = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1),
    for |x| < 1.

  (The series converges to arctan(x) at x = ±1 as well, giving Leibniz's
  formula arctan(1) = 1 − 1/3 + 1/5 − 1/7 + ⋯ = π/4.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. POWER SERIES AND TAYLOR / MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Taylor series centered at a is

  f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ,

where f⁽ⁿ⁾(a) is the n-th derivative of f evaluated at a.

This is a power series with coefficients cₙ = f⁽ⁿ⁾(a)/n!.

Every Taylor series is a power series (with the special coefficients given
by the derivatives of f). Conversely, not every arbitrary power series comes
from a Taylor expansion of an elementary function in a recognizable closed
form but within its interval of convergence, ANY power series defines an
analytic function, and its Taylor series at the center recovers the same
coefficients (uniqueness, Section 11).

MACLAURIN SERIES (Taylor at a = 0)

  f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

The center is a = 0. The most famous Maclaurin series:

  eˣ = Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + ⋯ (all x).
  sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)! = x − x³/3! + x⁵/5! − ⋯ (all x).
  cos x = Σ (−1)ⁿ x^{2n}/(2n)! = 1 − x²/2! + x⁴/4! − ⋯ (all x).
  ln(1 + x) = Σ (−1)^{n+1} xⁿ/n = x − x²/2 + x³/3 − ⋯ (|x| ≤ 1, x ≠ −1).
  1/(1 − x) = Σ xⁿ = 1 + x + x² + x³ + ⋯ (|x| < 1).
  arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1) = x − x³/3 + x⁵/5 − ⋯ (|x| ≤ 1).
  sinh x = Σ x^{2n+1}/(2n+1)! = x + x³/3! + x⁵/5! + ⋯ (all x).
  cosh x = Σ x^{2n}/(2n)! = 1 + x²/2! + x⁴/4! + ⋯ (all x).
  (1 + x)^α = Σ_{n=0}^∞ C(α, n) xⁿ = 1 + αx + α(α−1)x²/2! + ⋯
              (|x| < 1; binomial series; radius R = 1 for non-integer α).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE STANDARD SERIES FULL TABLE WITH CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNCTION       POWER SERIES                                            RADIUS / INTERVAL
  ─────────────  ──────────────────────────────────────────────────────  ──────────────────────
  1/(1 − x)      Σ_{n=0}^∞ xⁿ = 1 + x + x² + ⋯                          R = 1; (−1, 1)
  1/(1 + x)      Σ_{n=0}^∞ (−1)ⁿ xⁿ = 1 − x + x² − ⋯                    R = 1; (−1, 1)
  ln(1 − x)      −Σ_{n=1}^∞ xⁿ/n = −x − x²/2 − x³/3 − ⋯                R = 1; [−1, 1) with
                                                                           divergence at x = 1
  ln(1 + x)      Σ_{n=1}^∞ (−1)^{n+1} xⁿ/n = x − x²/2 + x³/3 − ⋯        R = 1; (−1, 1]
  eˣ             Σ_{n=0}^∞ xⁿ/n! = 1 + x + x²/2! + ⋯                    R = ∞; ℝ
  e^{−x}         Σ_{n=0}^∞ (−1)ⁿ xⁿ/n! = 1 − x + x²/2! − ⋯              R = ∞; ℝ
  sin x          Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1)! = x − x³/3! + ⋯       R = ∞; ℝ
  cos x          Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)! = 1 − x²/2! + ⋯           R = ∞; ℝ
  sinh x         Σ_{n=0}^∞ x^{2n+1}/(2n+1)! = x + x³/3! + ⋯             R = ∞; ℝ
  cosh x         Σ_{n=0}^∞ x^{2n}/(2n)! = 1 + x²/2! + ⋯                R = ∞; ℝ
  arctan x       Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1) = x − x³/3 + x⁵/5      R = 1; [−1, 1]
                 − ⋯                                                       (conditionally at
                                                                           both endpoints)
  arcsin x       Σ_{n=0}^∞ C(2n, n)/(4ⁿ(2n+1)) x^{2n+1} = x + x³/6 +     R = 1; [−1, 1]
                 ⋯
  (1 + x)^α      Σ_{n=0}^∞ C(α, n) xⁿ = 1 + αx + α(α−1)x²/2! + ⋯        R = 1 (for α not a
                                                                           nonnegative integer);
                                                                           (−1, 1)
  tan x          (not in power form; has poles)

THE MEMORABLE CORE SERIES

  Three series cover most calculus applications:

    GEOMETRIC:  1/(1 − x) = Σ xⁿ,          |x| < 1.
    EXPONENTIAL: eˣ = Σ xⁿ/n!,             all x.
    TRIG:       sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!, all x.
                cos x = Σ (−1)ⁿ x^{2n}/(2n)!,     all x.

  With these three, and the operations (substitution, differentiation,
  integration, multiplication), you can derive all the others.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ALGEBRAIC OPERATIONS ON POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inside the intersection of the intervals of convergence, power series can be
added, subtracted, multiplied, composed, and divided term-by-term (or via
appropriate algebraic rules). The resulting series has a radius at least the
minimum of the original radii (often equal).

SUBSTITUTION (very powerful)

  If f(x) = Σ cₙ xⁿ (|x| < R) and g(x) is another function with g(0) = 0 and
  |g(x)| < R, then

    f(g(x)) = Σ cₙ [g(x)]ⁿ.

  Example e^{−x²}:
    e^u = Σ uⁿ/n!. Set u = −x²:
    e^{−x²} = Σ (−x²)ⁿ/n! = Σ (−1)ⁿ x^{2n}/n! = 1 − x² + x⁴/2 − x⁶/6 + ⋯.
    The radius of convergence is ∞ (since e^u converges for all u).

  Example 1/(1 + x²):
    1/(1 − u) = Σ uⁿ, |u| < 1. Set u = −x² (|x²| < 1 ⟺ |x| < 1):
    1/(1 + x²) = Σ (−x²)ⁿ = Σ (−1)ⁿ x^{2n} = 1 − x² + x⁴ − x⁶ + ⋯.
    Radius R = 1. (This is the basis for the arctan series via integration.)

  Example 1/(1 − 3x):
    Set u = 3x (|3x| < 1 ⟺ |x| < 1/3):
    1/(1 − 3x) = Σ (3x)ⁿ = Σ 3ⁿ xⁿ = 1 + 3x + 9x² + 27x³ + ⋯.
    Radius R = 1/3.

MULTIPLICATION (convolution)

  The product of two power series is a power series whose coefficients are
  the "convolution":

    (Σ aₙ xⁿ)(Σ bₙ xⁿ) = Σ_{n=0}^∞ (Σ_{k=0}^n a_k b_{n−k}) xⁿ.

  Example eˣ · eˣ = e^{2x}:
    (Σ xⁿ/n!)² = Σ (Σ_{k=0}^n 1/(k!(n−k)!)) xⁿ = Σ (1/n!) xⁿ · 2ⁿ = Σ (2ⁿ/n!)
    xⁿ = e^{2x}. ✓

  Example multiplying two geometric series:
    (1/(1 − x))(1/(1 − x)) = 1/(1 − x)² = Σ (n+1) xⁿ
    (using the convolution Σ_{k=0}^n 1·1 = n+1).

DIVISION

  Series can be divided (as formal power series) when the denominator's
  constant term is nonzero. The quotient's coefficients are determined
  recursively.

  Example tan x = sin x/cos x:
    sin x = x − x³/6 + ⋯, cos x = 1 − x²/2 + ⋯.
    Long division (or the relation sin x = (tan x) cos x) gives:
    tan x = x + x³/3 + 2x⁵/15 + 17x⁷/315 + ⋯ (Bernoulli-number series).

  The pattern is to expand the quotient q(x) = a(x)/b(x) as Σ qₙ xⁿ and solve
  for each qₙ in turn using the identity a(x) = b(x) · q(x).

THE UNIQUENESS PRINCIPLE

  If two power series agree on an interval around the center, they agree
  coefficient-by-coefficient. This is used to prove identities like
  cos² x + sin² x = 1 (multiply the series, check the coefficients) and
  to justify the "shift the index" manipulations in differentiation and
  integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. SHIFTING AND INDEX CHANGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Power-series manipulations often require shifting the index to match
coefficients. The basic rules:

  Σ_{n=0}^∞ aₙ xⁿ = Σ_{n=1}^∞ a_{n−1} x^{n−1}     (shift down by 1)
  Σ_{n=1}^∞ aₙ xⁿ = Σ_{n=0}^∞ a_{n+1} x^{n+1}     (shift up by 1)

The key: when you change the summation index, adjust the starting point and
the coefficient label so that the actual terms remain the same.

EXAMPLE differentiating a power series

  f(x) = Σ_{n=0}^∞ cₙ xⁿ = c₀ + c₁x + c₂x² + c₃x³ + ⋯.

  f′(x) = 0 + c₁ + 2c₂x + 3c₃x² + ⋯ = Σ_{n=1}^∞ n cₙ x^{n−1}.

  To write this in the standard form Σ_{k=0}^∞ (something) x^k, set k = n − 1,
  so n = k + 1 and the sum runs over k ≥ 0:

    f′(x) = Σ_{k=0}^∞ (k+1) c_{k+1} x^k.

  The coefficient of x^k in f′ is (k+1) c_{k+1} (the "differentiated coefficient").

EXAMPLE integrating a power series

  f(x) = Σ_{n=0}^∞ cₙ xⁿ.

  ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ x^{n+1}/(n+1) = C + Σ_{k=1}^∞ c_{k−1} x^k/k.

  The coefficient of x^k is c_{k−1}/k for k ≥ 1, and the constant is C.

APPLICATION differential equations

  Power-series methods for ODEs (e.g., solving y′ = y with y(0) = 1)
  substitute y = Σ cₙ xⁿ into the equation and match coefficients of each
  power of x:

    y = Σ cₙ xⁿ,  y′ = Σ_{n=1}^∞ n cₙ x^{n−1} = Σ_{k=0}^∞ (k+1) c_{k+1} x^k.

    y′ = y ⟹ (k+1) c_{k+1} = c_k for all k ≥ 0 ⟹ c_{k+1} = c_k/(k+1) ⟹
    cₙ = c₀/n!.

    With y(0) = c₀ = 1: cₙ = 1/n!, so y = Σ xⁿ/n! = eˣ. ✓

  This is the standard power-series method for ODEs: substitute the series,
  match coefficients, recurse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. ABEL'S THEOREM THE BOUNDARY BEHAVIOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ABEL'S THEOREM. If the power series Σ cₙ(x − a)ⁿ converges at the endpoint
x = a + R (or x = a − R), then it converges uniformly on the closed interval
[a, a + R] (or [a − R, a]), and its sum is a continuous function on that
closed interval up to that endpoint:

  lim_{x → (a+R)⁻} f(x) = Σ cₙ Rⁿ   (when the RHS series converges).

CONSEQUENCE

  When a power series converges at an endpoint, its sum agrees with the
  limiting value of the function. For example:

    arctan(1) = 1 − 1/3 + 1/5 − 1/7 + ⋯ = π/4.

  The series for arctan x converges at x = 1 (alternating, terms → 0), and
  Abel's theorem says the sum of the series at x = 1 equals the limit of
  arctan x as x → 1⁻, which is arctan(1) = π/4. This gives the celebrated
  Leibniz formula.

  Similarly, ln(2) = 1 − 1/2 + 1/3 − 1/4 + ⋯ (the series for ln(1 + x) at
  x = 1), by Abel's theorem applied to ln(1 + x).

ABEL'S THEOREM IS THE JUSTIFICATION

  for evaluating at endpoints (when the endpoint series converges) using
  the function's limiting value. Without it, knowing that the series converges
  at the endpoint does not immediately say its sum equals the function's
  value Abel's theorem bridges that gap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. APPLICATIONS APPROXIMATION AND NUMERICAL METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

COMPUTING FUNCTION VALUES

  Inside the interval of convergence, a power series can be evaluated by
  summing enough terms to reach a desired accuracy (often using the
  alternating-series error bound: the error after N terms is at most the
  magnitude of the (N+1)-st term for an alternating series).

  Example: e^{0.1} ≈ 1 + 0.1 + 0.1²/2 + 0.1³/6 + 0.1⁴/24
       = 1 + 0.1 + 0.005 + 0.00016667 + 0.00000417
       ≈ 1.1051708 (error ~ 10⁻⁷ vs. true e^{0.1} = 1.1051709...).

  Example: sin(0.2) ≈ 0.2 − 0.2³/6 + 0.2⁵/120 = 0.2 − 0.001333 + 0.0000027
       ≈ 0.1986693 (true value ≈ 0.1986693...). Four terms give ~ 10⁻⁷
  accuracy.

ESTIMATING INTEGRALS

  Non-elementary integrals like ∫₀¹ e^{−x²} dx are evaluated by integrating
  the power series term-by-term:

    ∫₀¹ e^{−x²} dx = ∫₀¹ Σ (−1)ⁿ x^{2n}/n! dx = Σ (−1)ⁿ /(n! · (2n+1)).

  This gives a rapidly convergent alternating series for the integral.

COMPUTING LIMITS

  Power series turns indeterminate forms like 0/0 into coefficient ratios.

  Example lim_{x→0} sin(x)/x:
    sin(x)/x = (x − x³/6 + ⋯)/x = 1 − x²/6 + ⋯ → 1 as x → 0.

  Example lim_{x→0} (eˣ − 1 − x)/x²:
    eˣ − 1 − x = x²/2 + x³/6 + ⋯. Divide by x²: 1/2 + x/6 + ⋯ → 1/2.

SOLVING DIFFERENTIAL EQUATIONS

  The power-series method for ODEs (Section 17) yields solutions as power
  series, often in cases where no closed-form solution is available
  (Bessel's equation, Legendre's equation, Airy's equation).

APPROXIMATION AND ERROR BOUNDS

  For alternating series (like sin x, cos x, arctan x at positive x < R),
  the error after N terms is bounded by the next term:

    |f(x) − P_N(x)| ≤ |c_{N+1} (x − a)^{N+1}|.

  This gives a computable error bound for numerical approximation.

  For non-alternating series, other error estimates (geometric bound,
  comparison, or remainder formulas for Taylor series) apply.

NUMERICAL ALGORITHMS

  Calculators and software use polynomial/rational approximations derived
  from power series (Chebyshev minimax, Padé approximants) to compute
  sin, cos, exp, log, etc., to within machine precision.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG PICTURE CONVERGENCE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series Σ cₙ(x − a)ⁿ has a three-part convergence structure determined
by the radius of convergence R:

  (a − R, a + R)   →  converges absolutely (interior of the interval)
  x = a ± R        →  may converge absolutely, conditionally, or diverge
                      (endpoint tests needed)
  |x − a| > R      →  diverges (exterior of the interval)

The four possible interval shapes after endpoint tests:

  (a − R, a + R)   both endpoints diverge
  [a − R, a + R)   left converges, right diverges
  (a − R, a + R]   left diverges, right converges
  [a − R, a + R]   both endpoints converge

Special cases: R = 0 (interval = {a}); R = ∞ (interval = ℝ).

THE TWO-STEP PROCEDURE

  STEP 1 Find the radius R using the Ratio Test (lim |c_{n+1}/cₙ|) or the
  Root Test (lim |cₙ|^{1/n}) or Cauchy–Hadamard (lim sup |cₙ|^{1/n}).
  This gives the interior interval (a − R, a + R).

  STEP 2 Test each endpoint x = a − R and x = a + R separately, using
  other convergence tests. This decides whether each endpoint is included.

THE RELATION TO TAYLOR SERIES

  Every power series with a positive radius of convergence defines an
  analytic function on its interval, and its coefficients are precisely
  cₙ = f⁽ⁿ⁾(a)/n! (the Taylor coefficients). Conversely, the Taylor series
  of any analytic function is a power series that converges to the function
  on an interval determined by the distance to the nearest singularity.

THE UNIFICATION

  Power series are the bridge between:
  - INFINITE SERIES (a series of numbers, with convergence tests);
  - FUNCTIONS (a function represented by the series);
  - POLYNOMIALS (truncating the series gives polynomial approximations);
  - DIFFERENTIAL EQUATIONS (solutions in series form);
  - COMPLEX ANALYSIS (analytic functions = convergent power series locally).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER SERIES DEFINITION
    Σ_{n=0}^∞ cₙ (x − a)ⁿ = c₀ + c₁(x − a) + c₂(x − a)² + ⋯

  RADIUS OF CONVERGENCE (Ratio Test)
    R = lim_{n→∞} |cₙ/c_{n+1}|   (when the limit exists).

  RADIUS OF CONVERGENCE (Root Test / Cauchy-Hadamard)
    1/R = lim sup_{n→∞} |cₙ|^{1/n}.

  CONVERGENCE PICTURE
    |x − a| < R   →  converges absolutely
    |x − a| > R   →  diverges
    |x − a| = R   →  test each endpoint separately

  GEOMETRIC SERIES
    1/(1 − x) = Σ_{n=0}^∞ xⁿ = 1 + x + x² + x³ + ⋯,   |x| < 1.

  DIFFERENTIATING TERM-BY-TERM
    If f(x) = Σ cₙ(x − a)ⁿ, then
    f′(x) = Σ_{n=1}^∞ n cₙ(x − a)^{n−1},   same radius R.

  INTEGRATING TERM-BY-TERM
    ∫ f(x) dx = C + Σ_{n=0}^∞ cₙ (x − a)^{n+1}/(n + 1),   same radius R.

  STANDARD SERIES
    eˣ        = Σ xⁿ/n!,               ℝ
    e^{−x}    = Σ (−1)ⁿ xⁿ/n!,          ℝ
    sin x     = Σ (−1)ⁿ x^{2n+1}/(2n+1)!, ℝ
    cos x     = Σ (−1)ⁿ x^{2n}/(2n)!,   ℝ
    sinh x    = Σ x^{2n+1}/(2n+1)!,     ℝ
    cosh x    = Σ x^{2n}/(2n)!,         ℝ
    ln(1+x)   = Σ (−1)^{n+1} xⁿ/n,      (−1, 1]
    ln(1−x)   = −Σ xⁿ/n,                [−1, 1)
    arctan x  = Σ (−1)ⁿ x^{2n+1}/(2n+1), [−1, 1]
    1/(1−x)   = Σ xⁿ,                   (−1, 1)
    1/(1+x)   = Σ (−1)ⁿ xⁿ,             (−1, 1)
    (1+x)^α   = Σ C(α, n) xⁿ,           (−1, 1) for α not a nonneg. int.
    arcsin x  = Σ C(2n,n)/(4ⁿ(2n+1)) x^{2n+1}, [−1, 1]

  SUBSTITUTION
    If f(x) = Σ cₙ xⁿ, then f(g(x)) = Σ cₙ [g(x)]ⁿ when |g(x)| < R.

  ABEL'S THEOREM
    If Σ cₙ Rⁿ converges, then lim_{x→R⁻} Σ cₙ xⁿ = Σ cₙ Rⁿ.

  UNIQUENESS
    Two power series agreeing on an interval around the center have
    identical coefficients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING TO TEST THE ENDPOINTS.
     The Ratio/Root Test determines only the INTERIOR (a − R, a + R). The
     endpoints x = a ± R require separate tests (Alternating Series Test,
     p-series, etc.). Failing to test gives an incomplete or wrong interval.

  2. ASSUMING BOTH ENDPOINTS BEHAVE THE SAME WAY.
     Endpoints can differ: one may converge and the other diverge (e.g.,
     Σ xⁿ/n gives [−1, 1)). Each endpoint must be tested individually.

  3. CONFUSING RADIUS WITH INTERVAL.
     The radius R is a single nonnegative number. The interval is a set of
     x-values (possibly with endpoints included or excluded). The radius
     alone does not tell you the endpoint behavior.

  4. SETTING L(x) = 1 AND STOPPING.
     The Ratio Test gives L(x) = 1 at x = a ± R, which is INCONCLUSIVE. You
     must plug in x = a ± R and use a different test.

  5. USING THE RATIO TEST WHEN THE LIMIT DOESN'T EXIST OR IS ZERO/INFINITE
     WITHOUT INTERPRETATION.
     When the limit is 0, R = ∞ (converges for all x); when the limit is ∞,
     R = 0 (converges only at the center). These cases need to be recognized
     and interpreted, not treated as errors.

  6. FORGETTING THE (x − a)ⁿ FACTOR WHEN FORMING uₙ.
     uₙ is the full n-th term of the series: cₙ(x − a)ⁿ. Leaving out the
     (x − a)ⁿ part makes |u_{n+1}/uₙ| = |c_{n+1}/cₙ| without the factor
     |x − a|, so the "radius" cannot be extracted.

  7. FORGETTING TO TAKE THE ABSOLUTE VALUE.
     The Ratio Test uses |u_{n+1}/uₙ| (absolute value). Without the absolute
     value, negative terms make the ratio sign-dependent, and the test breaks.

  8. CONFUSING THE CENTER a WITH THE ORIGIN 0.
     In Σ cₙ(x − a)ⁿ, the center is a, and the convergence condition is
     |x − a| < R (distance from x to a), NOT |x| < R. The interval is
     centered at a, not at 0.

  9. MISCOMPUTING THE ENDPOINT VALUES.
     At x = a + R, the term (x − a)ⁿ = Rⁿ. At x = a − R, it is (−R)ⁿ. Substitute
     these correctly to get the endpoint series (which will be numeric
     series with specific terms).

  10. NOT RECOGNIZING WHEN A POWER SERIES IS A GEOMETRIC SERIES.
      Σ xⁿ/2ⁿ = Σ (x/2)ⁿ is geometric with ratio x/2; convergence when
      |x/2| < 1, i.e., |x| < 2. Recognizing this saves the Ratio Test.

  11. MISUSING THE FORMULA R = 1/lim|c_{n+1}/cₙ| BY FLIPPING NUMERATOR AND
      DENOMINATOR.
      R = lim |cₙ/c_{n+1}| (NOT lim |c_{n+1}/cₙ|). Confusing these gives R =
      1/R_actual (wrong).

  12. FORGETTING THAT DIFFERENTIATION / INTEGRATION PRESERVES R.
      Term-by-term differentiation and integration give new power series with
      the SAME radius R. The endpoint behavior can change, but the radius
      does not.

  13. ASSUMING INTEGRATION ALWAYS PRESERVES THE INTERVAL (INCLUDING ENDPOINTS).
      Integration can IMPROVE endpoint behavior (e.g., Σ xⁿ has interval
      (−1, 1); integrating gives Σ xⁿ⁺¹/(n+1) = −ln(1 − x) series, which has
      interval [−1, 1)). The radius is preserved, but endpoints may improve.

  14. MISUSING SUBSTITUTION: forgetting that the substituted argument must
      stay inside the original radius.
      For f(x) = Σ xⁿ (|x| < 1), substituting x → 3x requires |3x| < 1, i.e.,
      |x| < 1/3. The new series Σ (3x)ⁿ has radius R = 1/3, not R = 1.

  15. FORGETTING THE CONSTANT OF INTEGRATION (C) IN INDEFINITE INTEGRATION.
      ∫ f(x) dx = C + Σ cₙ (x − a)^{n+1}/(n + 1). The C is essential in
      indefinite integrals; for definite integrals ∫_a^x, C = 0.

  16. NOT SHIFTING THE INDEX CORRECTLY IN DIFFERENTIATION.
      Differentiating Σ_{n=0}^∞ cₙ xⁿ gives Σ_{n=1}^∞ n cₙ x^{n−1} (n starts
      at 1, because the derivative of the constant c₀ is 0). Then shifting
      to the form Σ_{k=0}^∞ (k+1) c_{k+1} x^k requires the index substitution
      k = n − 1. Confusing these gives wrong coefficients.

  17. CONFUSING MACLAURIN (a = 0) WITH TAYLOR (general a).
      Maclaurin = Taylor at a = 0. The formulas are the same with a = 0;
      but for a general center, keep (x − a)ⁿ, not xⁿ.

  18. USING THE RATIO TEST ON THE COEFFICIENT SERIES ONLY, IGNORING x.
      The test is applied to the FULL TERM uₙ = cₙ(x − a)ⁿ; the x-dependence
      is what gives the interval of convergence. If you compute
      lim |c_{n+1}/cₙ| without the |x − a| factor, you get 1/R, not the
      condition on x.

  19. FORGETTING TO CHECK WHETHER THE SERIES IS ACTUALLY A POWER SERIES.
      Some series resemble power series but aren't (e.g., Σ x²ⁿ/n is a
      power series with coefficients zero for odd n; Σ x^{n²} is NOT a power
      series in the standard sense). The standard tests apply to
      Σ cₙ(x − a)ⁿ form.

  20. MISUSING ABEL'S THEOREM: forgetting its conditions.
      Abel's theorem requires the endpoint series to CONVERGE. If the
      endpoint series diverges, Abel's theorem does not apply (the function
      and the series may behave differently at the boundary).

  21. ASSUMING A POWER SERIES CONVERGES FOR ALL x IN ITS INTERVAL
      (INCLUDING ENDPOINTS).
      The interior (a − R, a + R) always converges. The endpoints require
      testing; they may or may not be included.

  22. CONFUSING THE RADIUS OF CONVERGENCE OF A TAYLOR SERIES WITH THE
      FUNCTION'S DOMAIN.
      The Taylor series of 1/(1 − x) at 0 has R = 1 because x = 1 is a pole.
      But 1/(1 − x) is defined for all x ≠ 1; the radius is limited by the
      nearest singularity, not the domain of the function.

  23. FORGETTING THAT R = ∞ MEANS CONVERGENCE FOR ALL REAL x.
      If R = ∞, the interval is (−∞, ∞), and there are NO endpoints to test.
      The series converges for every real x (e.g., eˣ, sin x, cos x).

  24. MISUSING CAUCHY-HADAMARD WITH LIMIT INSTEAD OF LIM SUP.
      When lim |cₙ|^{1/n} does not exist, the Cauchy-Hadamard formula uses
      lim sup (limit superior). Using a plain limit is only valid when the
      limit exists.

  25. NOT RECOGNIZING SPECIAL CASES (R = 0, R = ∞).
      R = 0: convergence only at the center (e.g., Σ n! xⁿ). R = ∞: all
      real x (e.g., Σ xⁿ/n!). These are genuine cases that need recognition,
      not errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the radius and interval of convergence of Σ_{n=0}^∞ xⁿ.
     Solution: Geometric series with ratio x. Converges iff |x| < 1. Endpoints
     x = 1 (diverges), x = −1 (diverges). Interval (−1, 1), R = 1.

  2. Find the radius and interval of convergence of Σ_{n=0}^∞ xⁿ/2ⁿ.
     Solution: Σ (x/2)ⁿ geometric with ratio x/2. Converges iff |x/2| < 1,
     i.e., |x| < 2. Endpoints x = 2, x = −2: both diverge (Σ 1 and Σ (−1)ⁿ).
     Interval (−2, 2), R = 2.

  3. Find the radius and interval of convergence of Σ_{n=0}^∞ (−1)ⁿ xⁿ/3ⁿ.
     Solution: Σ (−x/3)ⁿ geometric with ratio −x/3. Converges iff |x/3| < 1,
     i.e., |x| < 3. Endpoints x = 3, x = −3: both diverge. Interval (−3, 3),
     R = 3.

  4. Find the radius and interval of convergence of Σ_{n=0}^∞ xⁿ/n!.
     Solution: Ratio test: |u_{n+1}/uₙ| = |x|/(n+1) → 0 for all x. R = ∞.
     Interval (−∞, ∞).

  5. Find the radius and interval of convergence of Σ_{n=0}^∞ n! xⁿ.
     Solution: Ratio test: |(n+1)! x^{n+1}/(n! xⁿ)| = (n+1)|x| → ∞ for
     x ≠ 0. Diverges for all x ≠ 0. Converges only at x = 0. Interval {0},
     R = 0.

  6. Find the radius and interval of convergence of Σ_{n=0}^∞ xⁿ/n.
     Solution: Ratio: |c_{n+1}/cₙ| = n/(n+1) → 1. R = 1. Interior (−1, 1).
     Endpoints: x = 1 → Σ 1/n diverges; x = −1 → Σ (−1)ⁿ/n converges (AST).
     Interval [−1, 1), R = 1.

  7. Find the radius and interval of convergence of Σ_{n=0}^∞ xⁿ/n².
     Solution: Ratio: |c_{n+1}/cₙ| = n²/(n+1)² → 1. R = 1. Endpoints:
     x = 1 → Σ 1/n² converges (p-series, p = 2 > 1); x = −1 → Σ (−1)ⁿ/n²
     converges (absolute). Interval [−1, 1], R = 1.

  8. Find the radius and interval of convergence of Σ_{n=0}^∞ (x − 2)ⁿ/5ⁿ.
     Solution: Σ ((x − 2)/5)ⁿ geometric. Converges iff |x − 2|/5 < 1, i.e.,
     |x − 2| < 5. Endpoints x = 7 (Σ 1, diverges) and x = −3 (Σ (−1)ⁿ,
     diverges). Interval (−3, 7), R = 5.

  9. Find the radius and interval of convergence of Σ_{n=0}^∞ (x − 1)ⁿ/√n.
     Solution: Ratio: |c_{n+1}/cₙ| = √n/√(n+1) → 1. R = 1. Endpoints:
     x = 2 → Σ 1/√n = Σ n^{−1/2} diverges (p = 1/2 ≤ 1). x = 0 → Σ (−1)ⁿ/√n
     converges (AST: 1/√n decreasing to 0). Interval [0, 2), R = 1.

  10. Find the radius and interval of convergence of Σ_{n=1}^∞ xⁿ/ln(n+1).
      Solution: ln(n+1) > 1 for n ≥ 1. |c_{n+1}/cₙ| = ln(n+1)/ln(n+2) → 1.
      R = 1. Endpoints: x = 1 → Σ 1/ln(n+1), compare to Σ 1/(n+1): by Limit
      Comparison, Σ 1/ln(n+1) diverges (since 1/ln(n+1) > 1/n for large n).
      x = −1 → Σ (−1)ⁿ/ln(n+1) converges (AST: 1/ln(n+1) decreasing to 0).
      Interval [−1, 1), R = 1.

  11. Find the radius and interval of convergence of Σ_{n=1}^∞ (x+3)ⁿ/(n² · 4ⁿ).
      Solution: |c_{n+1}/cₙ| = [1/((n+1)²·4^{n+1})]/[1/(n²·4ⁿ)] = n²/(4(n+1)²)
      → 1/4. R = 4. Interior: |x + 3| < 4 → (−7, 1).
      Endpoints: x = 1 → (x+3)/4 = 1, series Σ 1/n² (converges).
      x = −7 → (x+3)/4 = −1, series Σ (−1)ⁿ/n² (converges absolutely).
      Interval [−7, 1], R = 4.

  12. Find the interval of convergence of Σ_{n=0}^∞ (x − 4)ⁿ/(n · 3ⁿ) (n ≥ 1).
      Solution: |c_{n+1}/cₙ| = [1/((n+1)·3^{n+1})]/[1/(n·3ⁿ)] = n/(3(n+1))
      → 1/3. R = 3. Interior: |x − 4| < 3 → (1, 7).
      Endpoints: x = 7 → (x−4)/3 = 1, Σ 1/n (diverges).
      x = 1 → (x−4)/3 = −1, Σ (−1)ⁿ/n (converges by AST).
      Interval [1, 7), R = 3.

  13. Find the interval of convergence of Σ_{n=0}^∞ n(x − 1)ⁿ.
      Solution: |c_{n+1}/cₙ| = (n+1)/n → 1. R = 1. Interior: (0, 2).
      Endpoints: x = 2 → Σ n (diverges, terms don't go to 0). x = 0 → Σ n(−1)ⁿ
      (diverges, terms don't go to 0). Interval (0, 2), R = 1.

  14. Find the interval of convergence of Σ_{n=0}^∞ xⁿ/(3ⁿ · n!).
      Solution: |c_{n+1}/cₙ| = [1/(3^{n+1}·(n+1)!)]/[1/(3ⁿ·n!)] =
      1/(3(n+1)) → 0. R = ∞. Interval (−∞, ∞).

  15. Find the interval of convergence of Σ_{n=1}^∞ xⁿ/√(n · 2ⁿ).
      Solution: |c_{n+1}/cₙ| = √(n · 2ⁿ)/√((n+1) · 2^{n+1}) =
      √(n/(2(n+1))) → 1/√2. R = √2. Interior: |x| < √2 → (−√2, √2).
      Endpoints: x = √2 → Σ (√2)ⁿ/√(n·2ⁿ) = Σ 2^{n/2}/√(n·2ⁿ) = Σ 1/√n
      (diverges, p = 1/2 ≤ 1). x = −√2 → Σ (−1)ⁿ/√n (converges by AST).
      Interval [−√2, √2), R = √2.

  16. Find the interval of convergence of Σ_{n=0}^∞ 2ⁿ xⁿ/n!.
      Solution: |c_{n+1}/cₙ| = [2^{n+1}/(n+1)!]/[2ⁿ/n!] = 2/(n+1) → 0.
      R = ∞. Interval (−∞, ∞).

  17. Find the interval of convergence of Σ_{n=1}^∞ (−1)ⁿ x²ⁿ/(2n)!.
      Solution: This is the cos x series with x² substituted for x. |c_{n+1}/cₙ|
      in the series Σ a_m x^m (with m = 2n for even m): for the coefficient of
      x^{2n}, c_{2n} = (−1)ⁿ/(2n)! and c_{2n+1} = 0. Using the general ratio:
      |a_{m+1}/a_m| involves zeros, so use the root test:
      lim |c_m|^{1/m} = lim |1/(2n)!|^{1/(2n)} → 0 (for m = 2n even terms).
      Actually, the radius of Σ (−1)ⁿ x^{2n}/(2n)! = cos x is R = ∞.
      Interval (−∞, ∞).

  18. Find the interval of convergence of Σ_{n=1}^∞ (x − 1)ⁿ/(n · 2ⁿ).
      Solution: |c_{n+1}/cₙ| = [1/((n+1)·2^{n+1})]/[1/(n·2ⁿ)] = n/(2(n+1))
      → 1/2. R = 2. Interior: |x − 1| < 2 → (−1, 3).
      Endpoints: x = 3 → (x−1)/2 = 1, Σ 1/n (diverges).
      x = −1 → (x−1)/2 = −1, Σ (−1)ⁿ/n (converges by AST).
      Interval [−1, 3), R = 2.

  19. Find the interval of convergence of Σ_{n=1}^∞ (2x)ⁿ/n.
      Solution: Rewrite as Σ 2ⁿ xⁿ/n. |c_{n+1}/cₙ| = [2^{n+1}/(n+1)]/[2ⁿ/n]
      = 2n/(n+1) → 2. R = 1/2. Interior: |x| < 1/2 → (−1/2, 1/2).
      Endpoints: x = 1/2 → Σ (2·1/2)ⁿ/n = Σ 1/n (diverges).
      x = −1/2 → Σ (−1)ⁿ/n (converges by AST).
      Interval [−1/2, 1/2), R = 1/2.

  20. Find the interval of convergence of Σ_{n=0}^∞ x^{2n}/(2n+1)!.
      Solution: This is sinh x/x (if x ≠ 0). |a_{2n+1}/a_{2n-1}| → 0 (the
      terms are (2n+1)! which grow fast). R = ∞. Interval (−∞, ∞).

  21. Find the interval of convergence of Σ_{n=1}^∞ (−1)ⁿ n xⁿ.
      Solution: |c_{n+1}/cₙ| = (n+1)/n → 1. R = 1. Interior: (−1, 1).
      Endpoints: x = 1 → Σ (−1)ⁿ n, terms don't go to 0, diverges (nth term
      test). x = −1 → Σ n, diverges (nth term test). Interval (−1, 1), R = 1.

  22. Find the interval of convergence of Σ_{n=0}^∞ n² xⁿ/2ⁿ.
      Solution: |c_{n+1}/cₙ| = [(n+1)²/2^{n+1}]/[n²/2ⁿ] = (n+1)²/(2n²) →
      1/2. R = 2. Interior: |x| < 2 → (−2, 2). Endpoints: x = 2 → Σ n²
      (diverges, terms don't go to 0). x = −2 → Σ n²(−1)ⁿ (diverges, terms
      don't go to 0). Interval (−2, 2), R = 2.

  23. Find the interval of convergence of Σ_{n=1}^∞ (x − 3)ⁿ/n².
      Solution: R = 1 (coefficients 1/n² → ratio 1). Interior (2, 4).
      Endpoints: x = 4 → Σ 1/n² converges (p = 2 > 1). x = 2 → Σ (−1)ⁿ/n²
      converges (absolute). Interval [2, 4], R = 1.

  24. Find the interval of convergence of Σ_{n=1}^∞ (−1)ⁿ xⁿ/(n+1).
      Solution: |c_{n+1}/cₙ| = (n+1)/(n+2) → 1. R = 1. Interior: (−1, 1).
      Endpoints: x = 1 → Σ (−1)ⁿ/(n+1), AST converges. x = −1 →
      Σ (−1)ⁿ(−1)ⁿ/(n+1) = Σ 1/(n+1), harmonic, diverges.
      Interval (−1, 1], R = 1.

  25. Show that Σ_{n=0}^∞ xⁿ/n! converges for all real x by the Ratio Test.
      Solution: |u_{n+1}/uₙ| = |x|^{n+1}/(n+1)! · n!/|x|^n = |x|/(n+1) →
      0 for every real x. Since 0 < 1, the Ratio Test gives absolute
      convergence for all x ∈ ℝ. R = ∞.

  26. Find the power series for f(x) = 1/(1 + x) centered at 0 and give
      its interval of convergence.
      Solution: 1/(1 + x) = 1/(1 − (−x)) = Σ_{n=0}^∞ (−x)ⁿ = Σ (−1)ⁿ xⁿ
      = 1 − x + x² − x³ + ⋯. Convergence: |−x| < 1, i.e., |x| < 1.
      Interval (−1, 1), R = 1.

  27. Find the power series for f(x) = 1/(1 − 3x) centered at 0 and its
      interval of convergence.
      Solution: Set u = 3x. 1/(1 − u) = Σ uⁿ = Σ (3x)ⁿ = Σ 3ⁿ xⁿ.
      Convergence: |3x| < 1, i.e., |x| < 1/3. Interval (−1/3, 1/3), R = 1/3.

  28. Find the power series for f(x) = x/(1 − x²) centered at 0.
      Solution: 1/(1 − x²) = Σ x^{2n} (geometric with ratio x²). Multiply by
      x: x/(1 − x²) = Σ x^{2n+1} = x + x³ + x⁵ + ⋯. Convergence:
      |x²| < 1, i.e., |x| < 1. Interval (−1, 1), R = 1.

  29. Find the power series for f(x) = e^{3x} centered at 0.
      Solution: e^u = Σ uⁿ/n!. Set u = 3x: e^{3x} = Σ (3x)ⁿ/n! = Σ 3ⁿ xⁿ/n!.
      Convergence: e^u converges for all u, so e^{3x} converges for all x.
      Interval (−∞, ∞), R = ∞.

  30. Find the power series for f(x) = sin(x²) centered at 0.
      Solution: sin u = Σ (−1)ⁿ u^{2n+1}/(2n+1)!. Set u = x²:
      sin(x²) = Σ (−1)ⁿ x^{4n+2}/(2n+1)! = x² − x⁶/3! + x^{10}/5! − ⋯.
      Convergence: sin u converges for all u, so sin(x²) converges for all x.
      Interval (−∞, ∞), R = ∞.

  31. Find the power series for f(x) = ln(1 + x) centered at 0 and its
      interval of convergence.
      Solution: Known series: ln(1 + x) = Σ_{n=1}^∞ (−1)^{n+1} xⁿ/n
      = x − x²/2 + x³/3 − x⁴/4 + ⋯.
      Convergence: R = 1. Endpoints: x = 1 → Σ (−1)^{n+1}/n converges (AST).
      x = −1 → Σ (−1)^{n+1}(−1)ⁿ/n = −Σ 1/n diverges.
      Interval (−1, 1], R = 1.

  32. Differentiate the geometric series 1/(1 − x) = Σ xⁿ term-by-term and
      find the resulting series.
      Solution: d/dx [1/(1 − x)] = 1/(1 − x)². Differentiating Σ xⁿ gives
      Σ_{n=1}^∞ n x^{n−1} = 1 + 2x + 3x² + 4x³ + ⋯. So
      1/(1 − x)² = Σ_{n=1}^∞ n x^{n−1}, |x| < 1.

  33. Integrate the geometric series term-by-term to find the power series
      for −ln(1 − x).
      Solution: ∫₀^x (Σ tⁿ) dt = Σ_{n=0}^∞ x^{n+1}/(n+1) = x + x²/2 + x³/3
      + ⋯. On the other hand, ∫₀^x 1/(1 − t) dt = −ln(1 − x). So
      −ln(1 − x) = Σ_{n=1}^∞ xⁿ/n, |x| < 1. (Interval can be improved to
      [−1, 1) after endpoint tests.)

  34. Find the power series for arctan(x) using integration.
      Solution: 1/(1 + x²) = Σ_{n=0}^∞ (−x²)ⁿ = 1 − x² + x⁴ − x⁶ + ⋯ for
      |x| < 1. Integrate term-by-term from 0 to x:
      arctan(x) = ∫₀^x dt/(1 + t²) = x − x³/3 + x⁵/5 − x⁷/7 + ⋯
      = Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n+1). Interval [−1, 1] (conditionally
      convergent at both endpoints).

  35. Find the power series for 1/(1 − x)² centered at 0 by differentiating.
      Solution: 1/(1 − x) = Σ xⁿ. Differentiate: 1/(1 − x)² = Σ n x^{n−1}
      = 1 + 2x + 3x² + ⋯ (for |x| < 1). Or shift index: Σ_{n=0}^∞ (n+1) xⁿ.
      Interval (−1, 1), R = 1.

  36. Find the power series for x²/(1 − x) centered at 0.
      Solution: Multiply the geometric series by x²: x²/(1 − x) = x² Σ xⁿ
      = Σ_{n=0}^∞ x^{n+2} = x² + x³ + x⁴ + ⋯. Interval (−1, 1).

  37. Find the power series for 1/(1 + x²) centered at 0.
      Solution: Set u = −x². 1/(1 − u) = Σ uⁿ = Σ (−x²)ⁿ = Σ (−1)ⁿ x^{2n}
      = 1 − x² + x⁴ − x⁶ + ⋯. Convergence: |x²| < 1, i.e., |x| < 1. Interval
      (−1, 1), R = 1.

  38. Use the series for eˣ to compute e^{0.5} to four decimal places.
      Solution: e^{0.5} = Σ 0.5ⁿ/n! ≈ 1 + 0.5 + 0.125 + 0.020833 + 0.002604
      + 0.000260 + 0.000022 + ⋯ ≈ 1.6487 (true value 1.6487...). Five terms
      give 1.648698 ≈ 1.6487. ✓

  39. Use the series for sin x to compute sin(0.3) to five decimal places.
      Solution: sin(0.3) ≈ 0.3 − 0.3³/6 + 0.3⁵/120 − 0.3⁷/5040
      = 0.3 − 0.0045 + 0.00002025 − 0.000000043 ≈ 0.2955202.
      True value: 0.2955202... ✓ (Error < 10⁻⁷.)

  40. Use the series for ln(1 + x) to estimate ln(1.1) to four decimal places.
      Solution: ln(1.1) = 0.1 − 0.01/2 + 0.001/3 − 0.0001/4 + 0.00001/5 − ⋯
      = 0.1 − 0.005 + 0.0003333 − 0.000025 + 0.000002 = 0.0953103...
      True: ln(1.1) = 0.0953102... ✓ (Five terms give 0.09531.)

  41. Compute the power series for 1/(2 − x) centered at 0.
      Solution: 1/(2 − x) = (1/2)/(1 − x/2) = (1/2) Σ (x/2)ⁿ
      = Σ xⁿ/2^{n+1} = 1/2 + x/4 + x²/8 + ⋯. Convergence: |x/2| < 1,
      i.e., |x| < 2. Interval (−2, 2), R = 2.

  42. Find the power series for ln(2 + x) centered at 0 using ln(2 + x) =
      ln 2 + ln(1 + x/2).
      Solution: ln(2 + x) = ln 2 + ln(1 + x/2) = ln 2 + Σ_{n=1}^∞ (−1)^{n+1}
      (x/2)ⁿ/n = ln 2 + x/2 − x²/8 + x³/24 − ⋯. Convergence: |x/2| < 1,
      i.e., |x| < 2 (from the ln(1 + u) series with u = x/2). Interval
      (−2, 2] (with endpoint x = 2 giving ln 2 + ln 2 = ln 4 = 2 ln 2,
      and x = −2 giving ln 2 − ∞, divergent). Wait: at x = 2, u = 1, ln(1 + 1)
      = ln 2, and the series for ln(1 + u) at u = 1 converges to ln 2 by AST
      (conditionally). At x = −2, u = −1, the series ln(1 + u) at u = −1 is
      −∞ (divergent). So interval is (−2, 2]. Radius R = 2.

  43. Compute the sum of Σ_{n=0}^∞ 1/n!.
      Solution: This is eˣ at x = 1: e¹ = e ≈ 2.71828. So Σ 1/n! = e.

  44. Compute the sum of Σ_{n=0}^∞ (−1)ⁿ/n!.
      Solution: This is e^{−1} = 1/e ≈ 0.3679. So Σ (−1)ⁿ/n! = 1/e.

  45. Compute the sum of Σ_{n=0}^∞ (−1)ⁿ/(2n+1).
      Solution: This is arctan(1) = π/4. So Σ (−1)ⁿ/(2n+1) = π/4.

  46. Compute the sum of Σ_{n=1}^∞ (−1)^{n+1}/n.
      Solution: This is ln(1 + 1) = ln 2. So Σ (−1)^{n+1}/n = ln 2.

  47. Compute the sum of Σ_{n=0}^∞ 1/2ⁿ.
      Solution: Geometric series with ratio 1/2: 1/(1 − 1/2) = 2. So
      Σ 1/2ⁿ = 2.

  48. Compute the sum of Σ_{n=1}^∞ 1/n².
      Solution: This is ζ(2) = π²/6 ≈ 1.6449. (Basel problem.)

  49. Use the series for arctan x to approximate π using x = 1:
      π = 4 arctan(1) = 4(1 − 1/3 + 1/5 − 1/7 + ⋯).
      Solution: Summing the first 5 terms: 4(1 − 1/3 + 1/5 − 1/7 + 1/9)
      = 4(1 − 0.3333 + 0.2 − 0.1429 + 0.1111) = 4(0.8349) ≈ 3.3396.
      Slowly convergent (need ~10⁶ terms for 6 digits). Better: use x = 1/2
      or Machin's formula π/4 = 4 arctan(1/5) − arctan(1/239).

  50. Use the series for ln(1 + x) with x = 1 to compute ln 2:
      ln 2 = ln(1 + 1) = 1 − 1/2 + 1/3 − 1/4 + 1/5 − ⋯
      Solution: Alternating harmonic series, converges (conditionally) to
      ln 2 ≈ 0.693147. Summing 10 terms gives ≈ 0.6456 (error ~ 0.05,
      convergence is slow: partial sums oscillate around ln 2 with error
      ~ 1/(2N)). Better convergence: ln 2 = 2(1/3 + 1/(3·3³) + 1/(5·3⁵) +
      ⋯) via a rearranged series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER SERIES
    Σ_{n=0}^∞ cₙ(x − a)ⁿ = c₀ + c₁(x − a) + c₂(x − a)² + ⋯

  CENTER AND COEFFICIENTS
    a = center;  cₙ = coefficients;  x = variable;  n = index.

  RADIUS OF CONVERGENCE R RATIO TEST
    R = lim |cₙ/c_{n+1}|   (when this limit exists).
    For the full term uₙ = cₙ(x − a)ⁿ: lim |u_{n+1}/uₙ| = K|x − a|
    with R = 1/K.

  RADIUS OF CONVERGENCE ROOT TEST / CAUCHY-HADAMARD
    1/R = lim sup |cₙ|^{1/n}.

  THREE-REGION PICTURE
    |x − a| < R  →  converges absolutely
    |x − a| > R  →  diverges
    |x − a| = R  →  test each endpoint separately

  FOUR POSSIBLE INTERVALS
    (a − R, a + R)   both endpoints diverge
    [a − R, a + R)   left converges, right diverges
    (a − R, a + R]   left diverges, right converges
    [a − R, a + R]   both endpoints converge
    {a} if R = 0;  ℝ if R = ∞.

  ENDPOINT TESTS
    Substitute x = a ± R; use AST, p-series, comparison, integral test,
    nth-term test. Do NOT use Ratio Test (gives L = 1, inconclusive).

  TERM-BY-TERM OPERATIONS
    Differentiation:  f′(x) = Σ n cₙ(x − a)^{n−1}, same R.
    Integration:      ∫ f(x) dx = C + Σ cₙ(x − a)^{n+1}/(n + 1), same R.
    (Endpoint behavior may change after integration.)

  SUBSTITUTION
    f(g(x)) = Σ cₙ [g(x)]ⁿ, convergence when |g(x)| < R.

  STANDARD SERIES
    1/(1 − x) = Σ xⁿ,                    |x| < 1.
    1/(1 + x) = Σ (−1)ⁿ xⁿ,              |x| < 1.
    eˣ = Σ xⁿ/n!,                        all x.
    e^{−x} = Σ (−1)ⁿ xⁿ/n!,              all x.
    sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!,     all x.
    cos x = Σ (−1)ⁿ x^{2n}/(2n)!,         all x.
    sinh x = Σ x^{2n+1}/(2n+1)!,          all x.
    cosh x = Σ x^{2n}/(2n)!,              all x.
    ln(1 + x) = Σ (−1)^{n+1} xⁿ/n,        (−1, 1].
    ln(1 − x) = −Σ xⁿ/n,                  [−1, 1).
    arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1),   [−1, 1].
    arcsin x = Σ C(2n,n) x^{2n+1}/(4ⁿ(2n+1)),  [−1, 1].
    (1 + x)^α = Σ C(α, n) xⁿ,            (−1, 1) for non-integer α.

  UNIQUENESS
    If Σ cₙ(x − a)ⁿ = Σ dₙ(x − a)ⁿ on an interval around a, then cₙ = dₙ.

  ABEL'S THEOREM
    If Σ cₙ Rⁿ converges, then lim_{x → R⁻} f(x) = Σ cₙ Rⁿ.

  TAYLOR / MACLAURIN CONNECTION
    Taylor:    f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.
    Maclaurin: f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ.

  APPLICATIONS
    Function approximation, integral evaluation, limit computation,
    ODE solutions (power-series method), numerical algorithms.

  COMMON MISTAKES
    - Forgetting to test endpoints
    - Assuming both endpoints behave the same
    - Confusing R with interval
    - Using Ratio Test at endpoints (L = 1, inconclusive)
    - Forgetting (x − a)ⁿ in uₙ
    - Forgetting absolute value in |u_{n+1}/uₙ|
    - Confusing center a with origin 0
    - Not recognizing geometric series when applicable
    - Reversing R = lim|cₙ/c_{n+1}| vs. lim|c_{n+1}/cₙ|
    - Assuming differentiation/integration always preserves the interval
      (endpoints may change; radius is preserved)
    - Misusing substitution: forgetting |g(x)| < R
    - Forgetting C in indefinite integration
    - Wrong index shift in differentiation (starts at n = 1, not 0)
    - Confusing Maclaurin (a = 0) with general Taylor
    - Not recognizing R = 0 or R = ∞ cases
    - Misusing Abel's theorem (requires endpoint convergence)
    - Assuming Taylor series converges everywhere (limited by nearest
      singularity)
    - Not using Cauchy-Hadamard with lim sup when limit doesn't exist
    - Misusing the nth-term test at endpoints (need terms → 0 for convergence)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A power series is an infinite polynomial centered at a:

  Σ_{n=0}^∞ cₙ(x − a)ⁿ.

Unlike an ordinary polynomial (which converges for every x it's a finite
sum), a power series may converge for some x and diverge for others. The
set of x for which it converges is governed by the RADIUS OF CONVERGENCE R,
giving the three-region structure: convergence inside (a − R, a + R),
divergence outside, and endpoint behavior requiring separate tests.

The five operational truths:

  1. THE RADIUS OF CONVERGENCE IS THE KEY QUANTITY.
     For any power series, there is a unique R ∈ [0, ∞] such that:
       |x − a| < R  →  absolute convergence;
       |x − a| > R  →  divergence;
       |x − a| = R  →  test each endpoint.
     The radius can be computed by:
       - Ratio Test: R = lim |cₙ/c_{n+1}|;
       - Root Test: R = 1/lim |cₙ|^{1/n};
       - Cauchy–Hadamard: R = 1/lim sup |cₙ|^{1/n}.
     The formula R = lim |cₙ/c_{n+1}| is the most commonly used when the
     coefficients involve factorials, exponentials, or rational functions.

  2. THE INTERVAL OF CONVERGENCE IS NOT THE SAME AS THE RADIUS.
     The radius is a number; the interval is a set. After computing R
     (giving the interior (a − R, a + R)), one must test BOTH endpoints
     x = a − R and x = a + R separately, using the Alternating Series Test,
     p-series, comparison tests, integral test, or nth-term test. The
     endpoints can behave differently (one included, one excluded, or both,
     or neither), giving one of four interval shapes.

  3. ENDPOINT TESTING IS THE MOST COMMON PITFALL.
     The Ratio Test / Root Test is inconclusive at |x − a| = R (giving L = 1).
     The endpoint behavior must be determined by substituting x = a ± R into
     the series and using OTHER tests. This step is where most errors occur:
     it is mandatory, not optional, and cannot be skipped or guessed.

  4. POWER SERIES DEFINE FUNCTIONS AND SUPPORT TERM-BY-TERM CALCULUS.
     Inside the interval of convergence, a power series defines a function
     f(x), and f can be differentiated and integrated term-by-term (with the
     same radius R). This gives new power-series identities (e.g.,
     d/dx [1/(1 − x)] = 1/(1 − x)² = Σ n x^{n−1}; ∫ 1/(1 − x) dx =
     −ln(1 − x) = Σ xⁿ/n) and enables the power-series method for ODEs.

  5. THE STANDARD SERIES ARE THE BUILDING BLOCKS.
     Three series geometric Σ xⁿ, exponential Σ xⁿ/n!, and trigonometric
     Σ (−1)ⁿ x^{2n+1}/(2n+1)! and Σ (−1)ⁿ x^{2n}/(2n)! cover most calculus
     applications. With substitution, differentiation, integration,
     multiplication, and division, all other standard series (ln(1+x),
     arctan x, (1+x)^α, sin(x²), e^{−x²}, etc.) can be derived.

The connection to Taylor and Maclaurin series. Every power series defines an
analytic function on its interval of convergence, and its coefficients are
given by the Taylor formula cₙ = f⁽ⁿ⁾(a)/n!. Conversely, the Taylor series of
an analytic function is a power series that converges to the function on an
interval whose radius is the distance from the center to the nearest
singularity (in the complex plane). Maclaurin series are the special case
a = 0.

The connection to infinite series. Power series are a family of infinite
series parametrized by x: each value of x gives a numerical series. The
convergence tests (Ratio, Root, AST, p-series, comparison, integral) apply
to each numerical series obtained by substituting x. The power-series
framework organizes these numerical series into a single object (the
function f(x)) with a unified convergence structure (the interval).

The connection to approximation and computation. Truncating a power series
gives polynomial approximations to the function; the error depends on the
number of terms, the distance from the center, and the coefficient decay.
This is how calculators and software compute sin, cos, exp, log, and other
transcendental functions, how non-elementary integrals are evaluated, how
indeterminate limits are resolved, and how ODEs are solved numerically and
symbolically (Bessel, Legendre, Airy functions).

The practical takeaway: when you encounter a power series Σ cₙ(x − a)ⁿ,
the standard procedure is:
  (1) Identify the center a and coefficients cₙ.
  (2) Compute the radius R via Ratio Test (lim |cₙ/c_{n+1}|) or Root Test
      or Cauchy–Hadamard.
  (3) Write the interior interval (a − R, a + R).
  (4) Test BOTH endpoints x = a − R and x = a + R using appropriate tests
      (AST, p-series, comparison, integral, nth-term).
  (5) Write the final interval of convergence.
  (6) (Optional) State the function represented, or apply term-by-term
      differentiation/integration.

And remember: R is a number, the interval is a set, the interior always
converges, the endpoints need tests, and the endpoints can behave
differently. This distinction between the radius (giving the interior) and
the interval (including/excluding endpoints after testing) is the central
skill of the topic, and getting it right is the difference between a correct
and an incorrect convergence analysis.

Master the definition, the radius computation, the interval determination,
the endpoint tests, the term-by-term calculus, and the standard series, and
power series become the unified framework linking infinite series, functions,
approximation, and differential equations one of the most powerful tools in
all of calculus.
  `,
  examples: [
    "Σ xⁿ → R = 1, interval (−1, 1) (geometric series, both endpoints diverge)",
    "Σ xⁿ/n! → R = ∞, interval (−∞, ∞) (represents eˣ)",
    "Σ (x − 2)ⁿ/5ⁿ → R = 5, interval (−3, 7) (both endpoints diverge)",
    "Σ xⁿ/n → R = 1, interval [−1, 1) (left converges by AST, right diverges)",
    "Σ xⁿ/n² → R = 1, interval [−1, 1] (both endpoints converge)",
    "Σ n! xⁿ → R = 0, interval {0} (converges only at center)",
    "1/(1 − x) = Σ xⁿ, |x| < 1",
    "eˣ = Σ xⁿ/n!, all x",
    "sin x = Σ (−1)ⁿ x^{2n+1}/(2n+1)!, all x",
    "cos x = Σ (−1)ⁿ x^{2n}/(2n)!, all x",
    "ln(1 + x) = Σ (−1)^{n+1} xⁿ/n, interval (−1, 1]",
    "arctan x = Σ (−1)ⁿ x^{2n+1}/(2n+1), interval [−1, 1]",
    "1/(1 − x)² = Σ n x^{n−1} = Σ (n+1) xⁿ, |x| < 1 (differentiate geometric series)",
    "−ln(1 − x) = Σ xⁿ/n, |x| < 1 (integrate geometric series; interval can improve to [−1, 1))",
    "Difference and ratio: R = lim |cₙ/c_{n+1}| (when limit exists)",
    "Cauchy-Hadamard: 1/R = lim sup |cₙ|^{1/n}",
    "Convergence picture: |x − a| < R converges; |x − a| > R diverges; |x − a| = R tests endpoints",
    "Endpoint tests use AST, p-series, comparison, integral, nth-term (not Ratio Test)",
    "Term-by-term differentiation: f′(x) = Σ n cₙ (x − a)^{n−1}, same R",
    "Term-by-term integration: ∫ f(x) dx = C + Σ cₙ (x − a)^{n+1}/(n+1), same R",
    "Substitution: e^{−x²} = Σ (−1)ⁿ x^{2n}/n!, all x (set u = −x² in e^u)",
    "Substitution: 1/(1 + x²) = Σ (−1)ⁿ x^{2n}, |x| < 1 (set u = −x²)",
    "Substitution: e^{3x} = Σ 3ⁿ xⁿ/n!, all x (set u = 3x in e^u)",
    "Abel's theorem: if Σ cₙ Rⁿ converges, then lim_{x → R⁻} f(x) = Σ cₙ Rⁿ",
    "π/4 = arctan(1) = 1 − 1/3 + 1/5 − 1/7 + ⋯ (Leibniz formula via Abel)",
    "ln 2 = 1 − 1/2 + 1/3 − 1/4 + ⋯ (alternating harmonic series)",
    "e = Σ 1/n! ≈ 2.71828…",
    "e^{−1} = Σ (−1)ⁿ/n! ≈ 0.3679",
    "Uniqueness: if two power series agree on an interval around a, coefficients match",
    "Taylor series cₙ = f⁽ⁿ⁾(a)/n!; Maclaurin is Taylor at a = 0",
    "Power series ODE method: substitute y = Σ cₙ xⁿ, match coefficients, recurse",
    "e^{0.1} ≈ 1 + 0.1 + 0.005 + 0.00016667 + 0.00000417 ≈ 1.1051708 (error ~ 10⁻⁷)",
    "sin(0.2) ≈ 0.2 − 0.001333 + 0.0000027 ≈ 0.1986693",
    "∫₀¹ e^{−x²} dx = Σ (−1)ⁿ/(n! (2n+1)) (term-by-term integration)",
    "lim_{x→0} sin(x)/x = 1 (via series: (x − x³/6 + ⋯)/x → 1)",
    "lim_{x→0} (eˣ − 1 − x)/x² = 1/2 (via series)",
    "Warning: forgetting to test endpoints gives incomplete interval",
    "Warning: endpoints can behave differently (one included, one excluded)",
    "Warning: radius R is a number; interval is a set (with endpoint inclusions)",
    "Warning: Ratio Test at endpoints gives L = 1 (inconclusive) use other tests",
    "Warning: R = lim |cₙ/c_{n+1}|, not lim |c_{n+1}/cₙ| (don't flip)",
    "Warning: use full term uₙ = cₙ(x − a)ⁿ when computing |u_{n+1}/uₙ|",
    "Warning: absolute value is required in |u_{n+1}/uₙ|",
    "Warning: center is a, so convergence condition is |x − a| < R, not |x| < R",
    "Warning: recognize geometric series (saves Ratio Test work)",
    "Warning: R = 0 means convergence only at center; R = ∞ means all real x",
    "Warning: differentiation/integration preserves R but not necessarily endpoints",
    "Warning: substitution requires |g(x)| < R for the substituted argument",
    "Warning: include C in indefinite integration; for definite ∫_a^x, C = 0",
    "Warning: differentiation starts at n = 1 (constant c₀ differentiates to 0)",
    "Warning: index shift k = n − 1 for writing derivative in standard form",
    "Warning: Maclaurin (a = 0) ≠ general Taylor (a arbitrary)",
    "Warning: Abel's theorem requires endpoint convergence",
    "Warning: Taylor series converges only within radius to nearest singularity",
    "Warning: Cauchy-Hadamard requires lim sup (not plain limit) when limit doesn't exist",
    "Warning: nth-term test at endpoints (terms must go to 0 for convergence)",
    "Warning: don't confuse the function's domain with the power series' interval (1/(1 − x) defined for x ≠ 1, series only for |x| < 1)",
    "Warning: for Σ (x − a)^{2n} type series (even powers only), use Root Test or recognize the substitution",
    "Warning: for Σ (x − a)ⁿ/(n · 2ⁿ) the ratio gives R = 2 (not R = 1/2)",
    "Warning: endpoints where terms don't go to 0 diverge immediately (nth-term test)",
    "Warning: alternating series at endpoints often converge (AST), but not always",
    "Warning: absolute convergence at endpoints implies convergence",
    "Warning: conditional convergence at endpoints is possible (e.g., ln(1+x) at x = 1)",
  ],
};

export default topic;