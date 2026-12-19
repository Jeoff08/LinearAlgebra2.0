// filename: BinomialSeries.ts

const topic = {
  id: "binomial-series",
  title: "Binomial Series",
  summary:
    "An expanded, self-contained guide to the Binomial Series for expanding (1+x)^r where r is any real number. It develops the ordinary Binomial Theorem, the generalization to non-integer exponents, the generalized binomial coefficients, the full series formula, the derivation as a Maclaurin series, the radius of convergence via the Ratio Test, the endpoint behavior, the standard special cases, the substitution (1−x)^r and (1+u)^r forms, the techniques for factoring expressions into (1+u)^r, the use of binomial series to approximate roots and evaluate limits, term-by-term differentiation and integration, the binomial series in applications, comparison tables, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The Binomial Series is a power series used to expand expressions of the form:

  (1 + x)ʳ

where r can be ANY real number, not only a positive integer. It is an extension
of the familiar Binomial Theorem to non-integer exponents.

For example, when r = 2:

  (1 + x)² = 1 + 2x + x²

is a finite polynomial.

But when r = 1/2:

  (1 + x)^(1/2) = 1 + (1/2)x − (1/8)x² + (1/16)x³ − …

which is an infinite series.

This makes the Binomial Series extremely useful in calculus for:

  - approximating functions,
  - finding power series,
  - evaluating difficult limits,
  - integration and differentiation,
  - constructing Taylor/Maclaurin series.

The central idea is this: the finite Binomial Theorem (for positive integer
exponents) and the infinite Binomial Series (for general real exponents) are
two faces of the same formula. The generalized binomial coefficients
C(r, n) = r(r−1)(r−2)···(r−n+1)/n! make sense for any real r, and they
produce a convergent power series for |x| < 1 (and sometimes at the
endpoints). When r is a nonnegative integer, the series terminates and
recovers the ordinary Binomial Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the ordinary Binomial Theorem for positive integer n:
      (a + b)ⁿ = Σ_{k=0}ⁿ C(n, k) a^(n−k) b^k
    and the binomial coefficients C(n, k) = n!/(k!(n−k)!);
  - factorials: n! = n(n−1)···2·1, with 0! = 1, 1! = 1, 2! = 2, 3! = 6,
    4! = 24, 5! = 120;
  - the definition of a power series Σ aₙ xⁿ and the idea of its radius of
    convergence R;
  - the Ratio Test: for Σ aₙ xⁿ, if lim |aₙ₊₁/aₙ| = L, then R = 1/L (with
    the conventions L = 0 → R = ∞, L = ∞ → R = 0);
  - the geometric series Σ xⁿ = 1/(1 − x) for |x| < 1;
  - the Maclaurin series of the standard functions:
      eˣ = 1 + x + x²/2! + x³/3! + …,
      sin x = x − x³/3! + x⁵/5! − …,
      cos x = 1 − x²/2! + x⁴/4! − …,
      ln(1 + x) = x − x²/2 + x³/3 − …;
  - the definition of the Maclaurin series of f:
      f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ;
  - the derivatives of (1 + x)ʳ via the chain rule:
      d/dx (1 + x)ʳ = r(1 + x)^(r−1);
  - algebraic manipulation: factoring, expanding powers, working with
    fractional and negative exponents;
  - the notion of convergence at the endpoints of an interval (endpoint
    behavior of power series);
  - the term-by-term differentiation and integration of power series (within
    the radius of convergence);
  - the alternating series test and absolute/conditional convergence
    classification.

The single most important prerequisite is fluency with FACTORIALS and with
POWER SERIES. The Binomial Series is a power series whose coefficients are
factorial-based expressions; recognizing it as a Maclaurin series connects it
to the broader theory of power series and Taylor expansions.

The second most important prerequisite is the ALGEBRAIC TECHNIQUE OF FACTORING
an expression into the form (1 + u)ʳ. Many problems that look unrelated to
binomial series (e.g., √(4 + x), 1/(2 − x), (8 + x)^(1/3)) become binomial
series after factoring out the constant term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE ORDINARY BINOMIAL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before understanding the Binomial Series, we need to understand the ordinary
Binomial Theorem.

THE STATEMENT

  For a positive integer n and any real numbers a, b:

    (a + b)ⁿ = Σ_{k=0}ⁿ C(n, k) a^(n−k) b^k

  where:

    C(n, k) = n!/(k!(n − k)!).

THE SPECIAL CASE a = 1, b = x

  (1 + x)ⁿ = Σ_{k=0}ⁿ C(n, k) x^k
           = C(n,0) + C(n,1)x + C(n,2)x² + … + C(n,n)xⁿ.

  Since C(n, 0) = 1 and C(n, n) = 1:

    (1 + x)ⁿ = 1 + C(n,1)x + C(n,2)x² + … + xⁿ.

EXAMPLE: (1 + x)³

  Compute the binomial coefficients:
    C(3,0) = 1,  C(3,1) = 3,  C(3,2) = 3,  C(3,3) = 1.

  Therefore:

    (1 + x)³ = 1 + 3x + 3x² + x³.

WHY THE EXPANSION TERMINATES

  Because n is a positive integer, the binomial coefficients C(n, k) become
  zero for k > n (since n − k becomes negative in the factorial). Equivalently,
  in the multiplicative form:

    C(n, k) = n(n−1)(n−2)···(n−k+1)/k!,

  when k reaches n + 1, one of the factors (n − n = 0) makes the coefficient
  zero. All subsequent terms vanish.

  This is the FINITENESS that characterizes the ordinary Binomial Theorem.

THE KEY OBSERVATION

  The ordinary Binomial Theorem gives a FINITE polynomial expansion for
  (1 + x)ⁿ when n is a nonnegative integer. The Binomial Series extends this
  to non-integer exponents, at the cost of producing an INFINITE series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT CHANGES IN THE BINOMIAL SERIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Binomial Series allows the exponent to be a non-integer. Instead of only
considering:

  (1 + x)ⁿ

where n is a positive integer, we consider:

  (1 + x)ʳ

where r can be:

  1/2,  −1/2,  2/3,  −3,  √2,  π,  …

any real number whatsoever.

THE FUNDAMENTAL CHANGE

  When r is not a nonnegative integer, the expansion generally DOES NOT
  TERMINATE. The multiplicative factors r, r − 1, r − 2, … never hit zero
  exactly, so every coefficient is nonzero and the series continues forever.

  This is the source of the infinite series: non-integer exponents produce
  nonzero coefficients for all n, and hence infinitely many terms.

THE RESULTING SERIES

  (1 + x)ʳ = 1 + rx + r(r−1)/2! · x² + r(r−1)(r−2)/3! · x³ + …

with infinitely many terms for non-integer r.

WHAT STAYS THE SAME

  - The first two terms are always 1 + rx (matching the tangent line of
    (1 + x)ʳ at x = 0).
  - The pattern of coefficients follows the same factorial structure.
  - When r happens to be a nonnegative integer, the series terminates at
    degree r, recovering the ordinary Binomial Theorem.

WHAT CHANGES

  - For non-integer r, the series is INFINITE.
  - The convergence question becomes essential: for which x does the series
    converge? (Answer: |x| < 1, with endpoint behavior depending on r.)
  - The series becomes a tool for approximation, limit evaluation, and
    integration, rather than merely an algebraic identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BINOMIAL SERIES FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE GENERAL FORMULA

  For any real number r and |x| < 1:

    (1 + x)ʳ = 1 + rx + r(r − 1)/2! · x² + r(r − 1)(r − 2)/3! · x³ + …

IN SIGMA NOTATION

  (1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ

  where the GENERALIZED BINOMIAL COEFFICIENT is:

    C(r, n) = r(r − 1)(r − 2)···(r − n + 1)/n!

  with the convention:

    C(r, 0) = 1.

THE FIRST FEW COEFFICIENTS EXPLICITLY

  C(r, 0) = 1,
  C(r, 1) = r,
  C(r, 2) = r(r − 1)/2,
  C(r, 3) = r(r − 1)(r − 2)/6,
  C(r, 4) = r(r − 1)(r − 2)(r − 3)/24.

THE PATTERN

  - The n-th coefficient has n factors in the numerator: r, r − 1, …, r − n + 1.
  - The denominator is n!.
  - The power of x is n.
  - The first coefficient (n = 0) is 1 by convention.

THE IMPORTANT CONVENTION

  C(r, n) for a real number r is defined by the multiplicative formula, NOT by
  the factorial formula r!/(n!(r−n)!), because r! is not defined for non-integer
  r. The multiplicative definition reduces to the familiar binomial coefficient
  when r is a nonnegative integer.

  For example, for r = 5 (an integer):
    C(5, 2) = 5·4/2! = 20/2 = 10. ✓ (Matches C(5,2) = 5!/(2!3!) = 10.)

  For r = 1/2 (not an integer):
    C(1/2, 2) = (1/2)(−1/2)/2! = (−1/4)/2 = −1/8. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE EXPANDED GENERAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first several terms are:

  (1 + x)ʳ = 1
            + r x
            + r(r − 1)/2! · x²
            + r(r − 1)(r − 2)/3! · x³
            + r(r − 1)(r − 2)(r − 3)/4! · x⁴
            + …

THIS IS THE MAIN FORMULA TO MEMORIZE.

HOW TO USE IT

  1. Identify r (the exponent).
  2. Write the first few coefficients by substituting r into the pattern.
  3. Multiply by the corresponding powers of x.
  4. Sum the resulting terms.

  For approximations, three or four terms usually suffice (for |x| small).

THE FIRST FOUR TERMS IN PRACTICE

  (1 + x)ʳ ≈ 1 + rx + r(r−1)/2 · x² + r(r−1)(r−2)/6 · x³

  For small x, this gives very accurate approximations (with error controlled
  by the next term).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. UNDERSTANDING THE PATTERN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Look carefully at the coefficients:

  Term 0:  1                                     (constant)
  Term 1:  r                                     (coefficient of x)
  Term 2:  r(r − 1)/2!                           (coefficient of x²)
  Term 3:  r(r − 1)(r − 2)/3!                    (coefficient of x³)
  Term 4:  r(r − 1)(r − 2)(r − 3)/4!             (coefficient of x⁴)

EVERY NEW TERM

  - adds another factor to the numerator (the next descending value r − k),
  - increases the factorial in the denominator (from (k−1)! to k!),
  - increases the power of x (from x^(k−1) to x^k).

THE PATTERN IN ONE LINE

  The n-th coefficient is r(r − 1)(r − 2)···(r − n + 1)/n!.

HOW THE PATTERN IS GENERATED

  Start with 1 (the n = 0 coefficient). To get the (n+1)-th coefficient from
  the n-th, multiply by (r − n)/(n + 1). This recursive rule:

    C(r, n+1) = C(r, n) · (r − n)/(n + 1)

  generates all the coefficients efficiently and is the basis for the Ratio
  Test (Section 13).

THE SIGN PATTERN

  The sign of each coefficient depends on r and n:
    - If r > 0 and n > r (with r non-integer): the coefficient eventually
      alternates in sign.
    - If r < 0: the coefficients alternate in sign from the start.
    - If r is a positive integer: the coefficients are all positive (up to
      n = r), then zero.

  The sign pattern is essential for the convergence behavior and for
  evaluating alternating series (Section 17).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. GENERALIZED BINOMIAL COEFFICIENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For ordinary binomial coefficients, we have the factorial formula:

  C(n, k) = n!/(k!(n − k)!).

For a GENERAL REAL NUMBER r, this formula does not apply (since r! is not
defined for non-integer r). Instead, we use the MULTIPLICATIVE formula:

  C(r, n) = r(r − 1)(r − 2)···(r − n + 1)/n!

DEFINITION FOR n = 0

  By convention:

    C(r, 0) = 1

  for every real r. (This corresponds to the empty product in the numerator
  and 0! = 1 in the denominator.)

HOW TO COMPUTE C(r, n) IN PRACTICE

  For n ≥ 1:
    1. Write down n factors in the numerator: r, r − 1, r − 2, …, r − n + 1
       (counting down from r).
    2. Write n! in the denominator.
    3. Multiply and simplify.

WORKED EXAMPLE 6.1: C(1/2, 2)

  Numerator: (1/2)(1/2 − 1) = (1/2)(−1/2) = −1/4.
  Denominator: 2! = 2.
  Result: −1/4 ÷ 2 = −1/8.

  So C(1/2, 2) = −1/8. ✓

WORKED EXAMPLE 6.2: C(1/2, 3)

  Numerator: (1/2)(−1/2)(−3/2) = (1/2)(1/4)(3) = 3/8.
  Denominator: 3! = 6.
  Result: (3/8)/6 = 3/48 = 1/16.

  So C(1/2, 3) = 1/16. ✓

WORKED EXAMPLE 6.3: C(−1/2, 2)

  Numerator: (−1/2)(−1/2 − 1) = (−1/2)(−3/2) = 3/4.
  Denominator: 2! = 2.
  Result: (3/4)/2 = 3/8.

  So C(−1/2, 2) = 3/8. ✓

WORKED EXAMPLE 6.4: C(−1/2, 3)

  Numerator: (−1/2)(−3/2)(−5/2) = −15/8.
  Denominator: 3! = 6.
  Result: (−15/8)/6 = −15/48 = −5/16.

  So C(−1/2, 3) = −5/16. ✓

WORKED EXAMPLE 6.5: C(2, 3)

  Numerator: 2·1·0 = 0.
  Denominator: 6.
  Result: 0.

  So C(2, 3) = 0. ✓ (Confirms that integer exponents terminate.)

WORKED EXAMPLE 6.6: C(5, 2)

  Numerator: 5·4 = 20.
  Denominator: 2.
  Result: 10.

  So C(5, 2) = 10. ✓ (Matches the ordinary binomial coefficient.)

THE SIGNS PATTERN

  When r > 0 and non-integer: the coefficients have signs +, +, −, +, −, …
  starting at n = 0, + at n = 1, then alternating after n = 1 (or depending
  on the precise value of r).

  When r < 0: the coefficients alternate in sign: +, −, +, −, ….

  When r is a positive integer: all coefficients up to n = r are positive,
  and all after are zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: (1 + x)^(1/2) THE SQUARE ROOT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most important examples.

SETUP

  We want to expand:

    (1 + x)^(1/2).

  Here:

    r = 1/2.

USE THE FORMULA

  (1 + x)ʳ = 1 + rx + r(r − 1)/2! · x² + r(r − 1)(r − 2)/3! · x³ + …

COMPUTE THE COEFFICIENTS

  First term:
    1.

  Second term:
    (1/2)x.

  Third term:
    (1/2)(−1/2)/2! · x² = (−1/4)/2 · x² = −x²/8.

  Fourth term:
    (1/2)(−1/2)(−3/2)/3! · x³.

    Numerator: (1/2)(−1/2)(−3/2) = 3/8.
    Denominator: 6.
    Coefficient: (3/8)/6 = 3/48 = 1/16.

    So the fourth term is (1/16)x³.

  Fifth term:
    (1/2)(−1/2)(−3/2)(−5/2)/4! · x⁴.

    Numerator: (1/2)(−1/2)(−3/2)(−5/2) = −15/16.
    Denominator: 24.
    Coefficient: (−15/16)/24 = −15/384 = −5/128.

    So the fifth term is (−5/128)x⁴.

THE RESULT

  (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …

Since (1 + x)^(1/2) = √(1 + x):

  √(1 + x) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …

This is one of the most useful Binomial Series expansions in calculus.

RADIUS OF CONVERGENCE

  The series converges for |x| < 1 (Section 13). At the endpoints:
    - x = 1: converges (alternating series).
    - x = −1: converges to 0 (the series sums to √0 = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WHY DOES THE SERIES BECOME INFINITE FOR NON-INTEGER r?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Compare two examples to see why the expansion terminates for integers but not
for non-integers.

INTEGER EXPONENT: (1 + x)³

  The expansion is:

    1 + 3x + 3x² + x³.

  The coefficients come from C(3, k) = 3·2·1·0·… at k = 4, the numerator
  contains the factor (3 − 3) = 0, so C(3, 4) = 0. All later coefficients are
  also zero.

  The series STOPS because eventually a factor becomes zero.

NON-INTEGER EXPONENT: (1 + x)^(1/2)

  The coefficients come from C(1/2, k) = (1/2)(−1/2)(−3/2)··· the descending
  factors are 1/2, −1/2, −3/2, −5/2, …, none of which is ever zero. So all
  coefficients are nonzero, and the series CONTINUES FOREVER.

THE GENERAL RULE

  For a real number r:
    - If r is a nonnegative integer: the expansion terminates at degree r.
    - If r is NOT a nonnegative integer: the expansion is an infinite series.

  The reason: the factors r, r − 1, r − 2, … include zero iff r is a
  nonnegative integer (specifically, the factor (r − r) = 0 appears at step
  n = r + 1).

THE IMPLICATION FOR CONVERGENCE

  For non-integer r, the series is infinite, so convergence must be addressed.
  The Binomial Series converges for |x| < 1 (Section 13), and sometimes at the
  endpoints depending on r (Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE: (1 + x)^(−1/2) THE RECIPROCAL SQUARE ROOT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  (1 + x)^(−1/2).

SETUP

  Here:

    r = −1/2.

THE BINOMIAL SERIES GIVES

  (1 + x)^(−1/2) = 1 + (−1/2)x + (−1/2)(−3/2)/2! · x² + …

COMPUTE THE COEFFICIENTS

  Second coefficient: −1/2.

  Third coefficient: (−1/2)(−3/2)/2! = (3/4)/2 = 3/8.

  Fourth coefficient: (−1/2)(−3/2)(−5/2)/3! = (−15/8)/6 = −15/48 = −5/16.

  Fifth coefficient: (−1/2)(−3/2)(−5/2)(−7/2)/4! = (105/16)/24 = 105/384 = 35/128.

THE RESULT

  (1 + x)^(−1/2) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …

Since (1 + x)^(−1/2) = 1/√(1 + x):

  1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …

THE SIGN PATTERN

  The signs alternate from the start: +, −, +, −, +, …. This is characteristic
  of negative exponents (r < 0).

THE GENERAL PATTERN FOR (1 + x)^(−1/2)

  The n-th coefficient is:

    C(−1/2, n) = (−1)ⁿ · (2n)!/(4ⁿ (n!)²)

  (up to conventions). The first few are:

    n = 0: 1,
    n = 1: −1/2,
    n = 2: 3/8,
    n = 3: −5/16,
    n = 4: 35/128.

  This series is central in physics and statistics (e.g., in the Gaussian
  integral and in the beta distribution).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: (1 + x)^(−1) THE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SETUP

  Set:

    r = −1.

USE THE FORMULA

  (1 + x)^(−1) = 1 + (−1)x + (−1)(−2)/2! · x² + (−1)(−2)(−3)/3! · x³ + …

COMPUTE

  First term: 1.
  Second term: −x.
  Third term: (−1)(−2)/2 · x² = 1·x² = x².
  Fourth term: (−1)(−2)(−3)/6 · x³ = −6/6 · x³ = −x³.
  Fifth term: (−1)(−2)(−3)(−4)/24 · x⁴ = 24/24 · x⁴ = x⁴.

THE RESULT

  1/(1 + x) = 1 − x + x² − x³ + x⁴ − …

This is the FAMILIAR GEOMETRIC SERIES with ratio −x, valid for |x| < 1.

CONCLUSION

  The geometric series is a special case of the Binomial Series (with r = −1).

  This is not a coincidence: the geometric series is precisely the Maclaurin
  series of 1/(1 + x), and the Binomial Series is the Maclaurin series of
  (1 + x)ʳ. When r = −1, the two coincide.

REPLACING x BY −x

  Replacing x by −x in the above gives:

    1/(1 − x) = 1 + x + x² + x³ + x⁴ + …

  which is the standard geometric series, valid for |x| < 1.

  (This shows how the substitution x → −x transforms one form into the other.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: (1 + x)² RECOVERING THE ORDINARY BINOMIAL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SETUP

  Set:

    r = 2.

USE THE FORMULA

  (1 + x)² = 1 + 2x + 2(1)/2! · x² + 2(1)(0)/3! · x³ + …

COMPUTE

  First term: 1.
  Second term: 2x.
  Third term: 2·1/2 · x² = x².
  Fourth term: 2·1·0/6 · x³ = 0.

  The fourth term VANISHES because one factor (2 − 2) = 0.

THE RESULT

  (1 + x)² = 1 + 2x + x².

This is the familiar binomial expansion for (1 + x)².

THE GENERALITY

  For any nonnegative integer n, the Binomial Series terminates at degree n
  and recovers the ordinary Binomial Theorem. The Binomial Series is therefore
  a genuine generalization: it contains the classical theorem as the special
  case of nonnegative integer exponents.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. BINOMIAL SERIES AND TAYLOR/MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is a very important connection between the Binomial Series and the
Maclaurin series of (1 + x)ʳ.

THE CLAIM

  The Binomial Series:

    (1 + x)ʳ = 1 + rx + r(r − 1)/2! · x² + r(r − 1)(r − 2)/3! · x³ + …

is the MACLAURIN SERIES of:

  f(x) = (1 + x)ʳ.

THE VERIFICATION

  Start with:

    f(x) = (1 + x)ʳ.

  First derivative:

    f'(x) = r(1 + x)^(r−1).

    At x = 0: f'(0) = r·1^(r−1) = r.

  Second derivative:

    f''(x) = r(r − 1)(1 + x)^(r−2).

    At x = 0: f''(0) = r(r − 1).

  Third derivative:

    f'''(x) = r(r − 1)(r − 2)(1 + x)^(r−3).

    At x = 0: f'''(0) = r(r − 1)(r − 2).

  General n-th derivative:

    f⁽ⁿ⁾(x) = r(r − 1)(r − 2)···(r − n + 1)(1 + x)^(r−n).

    At x = 0: f⁽ⁿ⁾(0) = r(r − 1)(r − 2)···(r − n + 1).

SUBSTITUTE INTO THE MACLAURIN FORMULA

  The Maclaurin series is:

    f(x) = Σ_{n=0}^∞ f⁽ⁿ⁾(0)/n! · xⁿ.

  Substituting f⁽ⁿ⁾(0) = r(r − 1)···(r − n + 1):

    f(x) = Σ_{n=0}^∞ [r(r − 1)···(r − n + 1)/n!] xⁿ
         = Σ_{n=0}^∞ C(r, n) xⁿ.

  This is EXACTLY the Binomial Series. ∎

THE IMPLICATION

  The Binomial Series is not a new tool separate from Taylor/Maclaurin series;
  it is a SPECIAL CASE of the Maclaurin series, with the specific function
  f(x) = (1 + x)ʳ. The generalized binomial coefficients C(r, n) are precisely
  the normalized derivatives f⁽ⁿ⁾(0)/n!.

THE PRACTICAL VALUE

  Recognizing the Binomial Series as a Maclaurin series means:
    - The theory of Taylor/Maclaurin series (convergence, remainder, term-by-
      term operations) applies immediately.
    - The error analysis via the Lagrange remainder is available (Section 14).
    - Substitutions, differentiations, and integrations of the series are
      justified by power series theory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. RADIUS OF CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  For the Binomial Series:

    (1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ,

  the radius of convergence is:

    R = 1    (for non-integer r).

  Equivalently: the series converges at least for:

    |x| < 1,    i.e.,   −1 < x < 1.

THE ENDPOINTS

  The behavior at x = −1 and x = 1 depends on r and must be checked
  separately (Section 15). For |x| > 1, the series diverges (unless r is a
  nonnegative integer, in which case the series is a finite polynomial and
  converges trivially everywhere).

WHY R = 1? (RATIO TEST)

  Let:

    aₙ = C(r, n) xⁿ.

  Then:

    |aₙ₊₁/aₙ| = |C(r, n+1) x^(n+1)| / |C(r, n) xⁿ|
              = |C(r, n+1)/C(r, n)| · |x|.

  Now:

    C(r, n+1)/C(r, n) = (r − n)/(n + 1).

  So:

    |aₙ₊₁/aₙ| = |(r − n)/(n + 1)| · |x|.

  As n → ∞:

    |(r − n)/(n + 1)| = |(n − r)/(n + 1)| → 1.

  Therefore:

    lim_{n→∞} |aₙ₊₁/aₙ| = |x|.

  By the Ratio Test:
    - |x| < 1 → series converges (absolutely).
    - |x| > 1 → series diverges.
    - |x| = 1 → INCONCLUSIVE (endpoint behavior must be checked separately).

  This gives the radius of convergence R = 1.

THE INDEPENDENCE FROM r

  Remarkably, the radius of convergence is 1 for EVERY non-integer r. The
  precise value of r affects the COEFFICIENTS (and hence the endpoint behavior),
  but not the RADIUS.

  In contrast, for the geometric series (r = −1), the radius is also 1
  (consistent).

  For a finite polynomial (nonnegative integer r), the "radius of convergence"
  is ∞ (the polynomial converges everywhere), because the series terminates.

THE IMPORTANT CAVEAT

  R = 1 is the radius of convergence; it does NOT tell us what happens at
  x = ±1. For different r, the endpoints have different behavior (Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ENDPOINT BEHAVIOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The radius of convergence gives the open interval of convergence. To determine
the full interval of convergence, we must test the endpoints:

  x = 1    and    x = −1.

THE BEHAVIOR AT THE ENDPOINTS DEPENDS ON r

  The endpoint behavior is not uniform; it depends on whether r is positive,
  negative, or zero. The following summarizes the possibilities.

AT x = 1 (THE SERIES BECOMES Σ C(r, n))

  The terms are C(r, n). Since C(r, n) ~ (−1)ⁿ · const · n^(−r−1) for large n
  (for non-integer r), the series behaves like:

    Σ (−1)ⁿ / n^(r+1)    (asymptotically).

  Therefore:
    - If r > 0: the series is alternating with terms decreasing to 0, so it
      converges (by the Alternating Series Test).
    - If r < 0: the series has all positive terms (or, depending on sign of
      the coefficients, has a known behavior). More precisely, for r < 0 the
      endpoint x = 1 gives a series whose convergence depends on r. For
      −1 < r < 0, it converges; for r ≤ −1, it diverges.
    - If r = 0: the series is 1 (trivial, converges).

  The standard result:
    - The series converges at x = 1 iff r > −1.
    - The series diverges at x = 1 if r ≤ −1.

AT x = −1 (THE SERIES BECOMES Σ C(r, n)(−1)ⁿ)

  The terms are C(r, n)(−1)ⁿ. The behavior depends on r and the sign of the
  coefficients.

  The standard result:
    - For r > 0: the series converges at x = −1 (it represents (1 + (−1))ʳ =
      0ʳ = 0, which is finite).
    - For r < 0: the series diverges at x = −1 (it represents 0ʳ = ∞).

  More precisely:
    - The series converges at x = −1 iff r > 0.
    - The series diverges at x = −1 if r ≤ 0.

SUMMARY TABLE (FOR NON-INTEGER r)

  CONDITION ON r     CONVERGENCE INTERVAL
  ─────────────────  ─────────────────────────────────────
  r > 0              [−1, 1]       (converges at BOTH endpoints)
  −1 < r < 0         (−1, 1]       (converges at x = 1, diverges at x = −1)
  r = −1             (−1, 1)       (diverges at both endpoints; geometric)
  r < −1             (−1, 1)       (diverges at both endpoints)

  WAIT: let me re-check. For r = −1, the series at x = 1 is Σ (−1)ⁿ (since
  C(−1, n) = (−1)ⁿ). The series Σ (−1)ⁿ diverges (nth-term test). So at x = 1
  it diverges. At x = −1, the series is Σ (−1)ⁿ(−1)ⁿ = Σ 1 = ∞, diverges. So
  for r = −1, the interval is (−1, 1). Correct.

  For −1 < r < 0 (e.g., r = −1/2): the series at x = 1 converges (by
  Alternating Series Test, since the terms C(−1/2, n) alternate in sign and
  decrease). At x = −1, the series diverges (terms become all positive and
  grow without decay). So the interval is (−1, 1]. Correct.

  For r > 0: at x = 1, the series is alternating and converges (for 0 < r < 1,
  the terms alternate; for r > 1, the series is actually a finite polynomial
  of degree ⌈r⌉... wait, but r is non-integer. Hmm. For non-integer r > 0, the
  terms alternate eventually (since r, r−1, …, eventually hit negative
  values), so the series at x = 1 is alternating and converges. At x = −1, the
  series also converges. So the interval is [−1, 1]. Correct.

EXAMPLE: r = 1/2, √(1 + x)

  Series: 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …

  At x = 1: 1 + 1/2 − 1/8 + 1/16 − 5/128 + … alternating series with terms
  decreasing to 0 → converges to √2. ✓

  At x = −1: 1 − 1/2 − 1/8 − 1/16 − 5/128 − … the terms are all negative
  (after the first two) and sum to 0 (representing √0 = 0). Converges. ✓

  Interval: [−1, 1].

EXAMPLE: r = −1/2, 1/√(1 + x)

  Series: 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …

  At x = 1: 1 − 1/2 + 3/8 − 5/16 + … alternating series with terms decreasing
  → converges to 1/√2. ✓

  At x = −1: 1 + 1/2 + 3/8 + 5/16 + … terms all positive, don't decrease to
  0 → diverges. ✓

  Interval: (−1, 1].

EXAMPLE: r = −1, 1/(1 + x)

  Series: 1 − x + x² − x³ + …

  At x = 1: 1 − 1 + 1 − 1 + … diverges (nth-term test). ✓
  At x = −1: 1 + 1 + 1 + … diverges. ✓

  Interval: (−1, 1). ✓

THE PRACTICAL PROCEDURE

  To find the interval of convergence:
    1. Compute R = 1 (by the Ratio Test).
    2. Test x = 1 and x = −1 separately, using the alternating series test,
       p-series test, or other tools.
    3. Combine to form the interval of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. IMPORTANT SPECIAL CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Binomial Series contains many familiar series as special cases.

r = −1:

  1/(1 + x) = 1 − x + x² − x³ + …        (|x| < 1)

r = 1/2:

  √(1 + x) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …   (|x| < 1, with endpoints)

r = −1/2:

  1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …   (|x| < 1)

r = 1:

  (1 + x)¹ = 1 + x

r = 2:

  (1 + x)² = 1 + 2x + x²

r = 3:

  (1 + x)³ = 1 + 3x + 3x² + x³

r = 1/3:

  (1 + x)^(1/3) = 1 + x/3 − x²/9 + 5x³/81 − …

r = 2/3:

  (1 + x)^(2/3) = 1 + 2x/3 − x²/9 + 4x³/81 − …

r = −2:

  1/(1 + x)² = 1 − 2x + 3x² − 4x³ + 5x⁴ − …

  (This is the derivative of the geometric series, up to sign.)

r = √2:

  (1 + x)^√2 = 1 + √2 x + (2 − √2)/2 · x² + …

THE MEMORABLE FEW

  The most commonly used binomial series in calculus courses are:

    √(1 + x)     (r = 1/2)
    1/√(1 + x)   (r = −1/2)
    1/(1 + x)    (r = −1)
    1/(1 + x)²   (r = −2)

  These appear frequently in applications and should be remembered.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BINOMIAL SERIES FOR (1 − x)ʳ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We can replace x with −x in the Binomial Series.

THE DERIVATION

  Start from:

    (1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ.

  Replace x with −x:

    (1 − x)ʳ = Σ_{n=0}^∞ C(r, n)(−x)ⁿ
            = Σ_{n=0}^∞ C(r, n)(−1)ⁿ xⁿ
            = Σ_{n=0}^∞ (−1)ⁿ C(r, n) xⁿ.

THE EXPANDED FORM

  (1 − x)ʳ = 1 − rx + r(r − 1)/2! · x² − r(r − 1)(r − 2)/3! · x³ + …

CONVERGENCE

  Same radius R = 1 (for non-integer r), with the same endpoint conditions
  (applied to |x| < 1 and the endpoints).

EXAMPLE: √(1 − x)

  Set r = 1/2 and replace x with −x:

    √(1 − x) = 1 − x/2 − x²/8 − x³/16 − 5x⁴/128 − …

  (The signs are all negative after the first two terms, because the
  binomial coefficients C(1/2, n) alternate in sign for n ≥ 1, and the extra
  (−1)ⁿ factors compound with them.)

  Actually, let me verify: C(1/2, 1) = 1/2, C(1/2, 2) = −1/8, C(1/2, 3) = 1/16,
  C(1/2, 4) = −5/128.

  Then:
    Term 1: C(1/2, 1)(−1)¹ x = (1/2)(−1)x = −x/2.
    Term 2: C(1/2, 2)(−1)² x² = (−1/8)(1)x² = −x²/8.
    Term 3: C(1/2, 3)(−1)³ x³ = (1/16)(−1)x³ = −x³/16.
    Term 4: C(1/2, 4)(−1)⁴ x⁴ = (−5/128)(1)x⁴ = −5x⁴/128.

  So:

    √(1 − x) = 1 − x/2 − x²/8 − x³/16 − 5x⁴/128 − …

  All terms after the first are negative. ✓

EXAMPLE: 1/√(1 − x)

  Set r = −1/2 and replace x with −x:

    (1 − x)^(−1/2) = 1 + x/2 + 3x²/8 + 5x³/16 + 35x⁴/128 + …

  All terms are positive (since C(−1/2, n) alternates and the extra (−1)ⁿ
  cancels the sign). This series is often used in probability and statistics.

THE SUBSTITUTION RULE

  To get (1 − x)ʳ from (1 + x)ʳ, simply replace x by −x. The radius of
  convergence is unchanged (still R = 1), and the endpoint behavior is
  determined by the same analysis applied to |x| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. EXPANDING EXPRESSIONS NOT ALREADY IN THE FORM (1 + x)ʳ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many expressions that look unrelated to the Binomial Series can be transformed
into the form (1 + u)ʳ by algebraic manipulation, followed by substitution.

THE STRATEGY

  1. Factor out the dominant term to produce (1 + u)ʳ.
  2. Identify r and u.
  3. Apply the Binomial Series in u.
  4. Substitute back to get the series in the original variable.

EXAMPLE 17.1: √(4 + x)

  Factor out 4:

    √(4 + x) = √(4(1 + x/4)) = 2√(1 + x/4).

  Now use the binomial series for √(1 + u) with u = x/4:

    √(1 + u) = 1 + u/2 − u²/8 + u³/16 − …

  Substitute u = x/4:

    √(1 + x/4) = 1 + (x/4)/2 − (x/4)²/8 + (x/4)³/16 − …
              = 1 + x/8 − x²/128 + x³/1024 − …

  Multiply by 2:

    √(4 + x) = 2 + x/4 − x²/64 + x³/512 − …

  CONVERGENCE: |x/4| < 1, i.e., |x| < 4. ✓

EXAMPLE 17.2: 1/(2 − x)

  Factor out 2:

    1/(2 − x) = 1/[2(1 − x/2)] = (1/2) · 1/(1 − x/2).

  Use the geometric series (r = −1, x → x/2):

    1/(1 − x/2) = 1 + x/2 + (x/2)² + (x/2)³ + …
              = 1 + x/2 + x²/4 + x³/8 + …

  Multiply by 1/2:

    1/(2 − x) = 1/2 + x/4 + x²/8 + x³/16 + …

  CONVERGENCE: |x/2| < 1, i.e., |x| < 2. ✓

EXAMPLE 17.3: (1 + 2x)^(1/2)

  Here u = 2x, r = 1/2. Use the binomial series in u = 2x:

    (1 + 2x)^(1/2) = 1 + (2x)/2 − (2x)²/8 + (2x)³/16 − …
                  = 1 + x − 4x²/8 + 8x³/16 − …
                  = 1 + x − x²/2 + x³/2 − …

  CONVERGENCE: |2x| < 1, i.e., |x| < 1/2. ✓

EXAMPLE 17.4: (8 + x)^(1/3)

  Factor out 8 = 2³:

    (8 + x)^(1/3) = [8(1 + x/8)]^(1/3) = 2(1 + x/8)^(1/3).

  Use r = 1/3, u = x/8:

    (1 + u)^(1/3) = 1 + u/3 − u²/9 + 5u³/81 − …

  Substitute u = x/8:

    (1 + x/8)^(1/3) = 1 + (x/8)/3 − (x/8)²/9 + 5(x/8)³/81 − …
                    = 1 + x/24 − x²/576 + 5x³/41472 − …

  Multiply by 2:

    (8 + x)^(1/3) = 2 + x/12 − x²/288 + 5x³/20736 − …

  CONVERGENCE: |x/8| < 1, i.e., |x| < 8. ✓

EXAMPLE 17.5: 1/√(9 − x²)

  Factor out 9:

    1/√(9 − x²) = 1/√(9(1 − x²/9)) = (1/3) · 1/√(1 − x²/9).

  Use r = −1/2, u = −x²/9 (or equivalently (1 − u)^(−1/2) with u = x²/9):

    (1 − u)^(−1/2) = 1 + u/2 + 3u²/8 + 5u³/16 + …

  Substitute u = x²/9:

    (1 − x²/9)^(−1/2) = 1 + x²/18 + 3x⁴/648 + …
                     = 1 + x²/18 + x⁴/216 + …

  Multiply by 1/3:

    1/√(9 − x²) = 1/3 + x²/54 + x⁴/648 + …

  CONVERGENCE: |x²/9| < 1, i.e., |x| < 3. ✓

THE GENERAL RULE

  To expand f(x) using the Binomial Series:
    1. Write f(x) in the form C(1 + u)^r, where C is a constant, r is a real
       number, and u is a function of x with u(0) = 0 (typically u is a power
       of x or a linear function of x).
    2. Expand (1 + u)^r using the Binomial Series.
    3. Substitute u back in.
    4. Determine the interval of convergence from |u| < 1.

  The key step is often step 1 (factoring). Recognizing how to rewrite an
  expression as C(1 + u)^r is the main skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. USING BINOMIAL SERIES TO APPROXIMATE SQUARE ROOTS AND OTHER ROOTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most practical applications of the Binomial Series is numerical
approximation of roots.

EXAMPLE: APPROXIMATING √1.1

  Write:

    √1.1 = √(1 + 0.1).

  Use the series:

    √(1 + x) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …

  Set x = 0.1:

    √1.1 ≈ 1 + 0.1/2 − (0.1)²/8 + (0.1)³/16 − (5/128)(0.1)⁴

         = 1 + 0.05 − 0.00125 + 0.0000625 − 0.00000391

         ≈ 1.04880859.

  The actual value is √1.1 ≈ 1.04880885, so the approximation with 4 terms is
  accurate to about 3 × 10^(−7). ✓

THE ERROR ESTIMATE

  For the binomial series, the error after N terms is bounded by the next
  term (if the series is alternating for the relevant x). More precisely,
  using the Lagrange remainder:

    |Rₙ| ≤ |C(r, n+1)| · |x|^(n+1) · (1 + |x|)^(r − n − 1)  (approximate bound)

  For small |x|, the error is well-approximated by the magnitude of the first
  omitted term.

EXAMPLE: APPROXIMATING √0.99

  Write:

    √0.99 = √(1 − 0.01).

  Use the (1 − x) series with x = 0.01:

    √(1 − x) = 1 − x/2 − x²/8 − x³/16 − …

    √0.99 ≈ 1 − 0.005 − 0.0000125 − 0.0000000625

          ≈ 0.99498744.

  The actual value is √0.99 ≈ 0.99498744 (to 8 decimal places). ✓

EXAMPLE: APPROXIMATING (1.02)⁵

  Write:

    (1.02)⁵ = (1 + 0.02)⁵.

  Use the Binomial Series with r = 5 and x = 0.02:

    (1 + x)⁵ = 1 + 5x + 10x² + 10x³ + 5x⁴ + x⁵.

  Set x = 0.02:

    (1.02)⁵ = 1 + 5(0.02) + 10(0.0004) + 10(0.000008) + 5(0.00000016) + …
            = 1 + 0.1 + 0.004 + 0.00008 + 0.0000008 + …
            ≈ 1.1040808.

  The actual value is (1.02)⁵ ≈ 1.1040808032, so the approximation is
  essentially exact (all terms are included since r = 5 is a nonnegative
  integer and the polynomial is exact). ✓

THE PRACTICAL ADVANTAGE

  The Binomial Series lets you:
    - Approximate roots of numbers close to perfect powers (√1.1, √0.99,
      ∛8.1, etc.) with high accuracy using few terms.
    - Approximate powers of numbers close to 1 (1.02^5, 0.99^3, etc.).
    - Control the accuracy by choosing the number of terms (the error is
      bounded by the next term).

  This is why the Binomial Series is used in numerical analysis, physics, and
  engineering for quick approximations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. BINOMIAL SERIES AND LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Binomially expanded functions can be used to evaluate limits, especially limits
of the form 0/0 or ∞/∞ that involve roots or powers.

EXAMPLE 19.1: A 0/0 LIMIT

  Evaluate:

    lim_{x→0} [√(1 + x) − 1] / x.

  Expand:

    √(1 + x) = 1 + x/2 − x²/8 + x³/16 − …

  Numerator:

    √(1 + x) − 1 = x/2 − x²/8 + …

  Divide by x:

    [√(1 + x) − 1]/x = 1/2 − x/8 + …

  LIMIT: 1/2.

  ANSWER: lim_{x→0} [√(1 + x) − 1]/x = 1/2. ✓

  (This is the derivative of √(1 + x) at x = 0: d/dx √(1 + x) = 1/(2√(1 + x)),
   which equals 1/2 at x = 0.)

EXAMPLE 19.2: A MORE COMPLICATED LIMIT

  Evaluate:

    lim_{x→0} [√(1 + x) − 1 − x/2] / x².

  Expand:

    √(1 + x) = 1 + x/2 − x²/8 + x³/16 − …

  Numerator:

    √(1 + x) − 1 − x/2 = −x²/8 + x³/16 − …

  Divide by x²:

    [√(1 + x) − 1 − x/2]/x² = −1/8 + x/16 − …

  LIMIT: −1/8.

  ANSWER: lim_{x→0} [√(1 + x) − 1 − x/2]/x² = −1/8. ✓

EXAMPLE 19.3: CUBE ROOT LIMIT

  Evaluate:

    lim_{x→0} [∛(1 + x) − 1] / x.

  Expand using r = 1/3:

    (1 + x)^(1/3) = 1 + x/3 − x²/9 + …

  Numerator:

    (1 + x)^(1/3) − 1 = x/3 − x²/9 + …

  Divide by x:

    = 1/3 − x/9 + …

  LIMIT: 1/3.

  ANSWER: lim_{x→0} [∛(1 + x) − 1]/x = 1/3. ✓

EXAMPLE 19.4: RECIPROCAL ROOT LIMIT

  Evaluate:

    lim_{x→0} [1/√(1 + x) − 1] / x.

  Expand using r = −1/2:

    1/√(1 + x) = 1 − x/2 + 3x²/8 − …

  Numerator:

    1/√(1 + x) − 1 = −x/2 + 3x²/8 − …

  Divide by x:

    = −1/2 + 3x/8 − …

  LIMIT: −1/2.

  ANSWER: lim_{x→0} [1/√(1 + x) − 1]/x = −1/2. ✓

THE GENERAL PATTERN

  For a binomial-limit problem lim_{x→0} [(1 + x)ʳ − 1]/x:
    - The binomial expansion gives (1 + x)ʳ = 1 + rx + …,
    - So the limit is r.

  This is the derivative of (1 + x)ʳ at x = 0: r(1 + x)^(r−1) at x = 0 is r.

THE ADVANTAGE OVER L'HÔPITAL

  Binomial expansion resolves these limits in one step, whereas L'Hôpital's
  Rule would require one or more applications of differentiation. For limits
  involving roots, the binomial expansion is usually faster and more transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. TERM-BY-TERM DIFFERENTIATION AND INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Within the radius of convergence, a power series can be differentiated and
integrated term by term. This applies to the Binomial Series and gives
additional power series.

DIFFERENTIATION

  Given:

    (1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ,

  differentiate both sides:

    r(1 + x)^(r−1) = Σ_{n=1}^∞ n C(r, n) x^(n−1)
                   = Σ_{n=0}^∞ (n+1) C(r, n+1) xⁿ.

  So the derivative of the binomial series is the binomial series with
  exponent r − 1, multiplied by r. This is consistent with the formula.

EXAMPLE: DIFFERENTIATING √(1 + x)

  (1 + x)^(1/2) = 1 + x/2 − x²/8 + x³/16 − …

  Differentiate term by term:

    (1/2)(1 + x)^(−1/2) = 1/2 − x/4 + 3x²/16 − …

  Multiply by 2:

    (1 + x)^(−1/2) = 1 − x/2 + 3x²/8 − …

  This is the (1 + x)^(−1/2) series. ✓

INTEGRATION

  Integrate both sides:

    ∫₀ˣ (1 + t)ʳ dt = Σ_{n=0}^∞ C(r, n) x^(n+1)/(n+1).

  The left side is:

    [(1 + t)^(r+1)/(r+1)]₀ˣ = [(1 + x)^(r+1) − 1]/(r + 1).

  So:

    [(1 + x)^(r+1) − 1]/(r + 1) = Σ_{n=0}^∞ C(r, n) x^(n+1)/(n+1).

  This is the binomial series for (1 + x)^(r+1) (up to the constant term).
  ✓

EXAMPLE: INTEGRATING √(1 + x)

  ∫₀ˣ √(1 + t) dt = ∫₀ˣ [1 + t/2 − t²/8 + t³/16 − …] dt
                 = x + x²/4 − x³/24 + x⁴/64 − …

  On the other side:

    ∫₀ˣ (1 + t)^(1/2) dt = [(2/3)(1 + t)^(3/2)]₀ˣ
                         = (2/3)[(1 + x)^(3/2) − 1].

  Equating:

    (2/3)[(1 + x)^(3/2) − 1] = x + x²/4 − x³/24 + …

  Solving for (1 + x)^(3/2):

    (1 + x)^(3/2) = 1 + (3/2)x + (3/8)x² − (1/16)x³ + …

  which matches the Binomial Series for r = 3/2. ✓

THE JUSTIFICATION

  Term-by-term differentiation and integration of a power series are valid
  within the radius of convergence. Since the Binomial Series has R = 1, these
  operations are valid for |x| < 1. (The endpoints require care.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  BINOMIAL SERIES

    (1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ,    for |x| < 1.

  GENERALIZED BINOMIAL COEFFICIENT

    C(r, n) = r(r − 1)(r − 2)···(r − n + 1)/n!,    with C(r, 0) = 1.

  EXPANDED FORM (FIRST FEW TERMS)

    (1 + x)ʳ = 1 + rx + r(r − 1)/2! · x² + r(r − 1)(r − 2)/3! · x³ + …

  RADIUS OF CONVERGENCE

    R = 1    (for non-integer r).

  INTERVAL OF CONVERGENCE (non-integer r)

    r > 0:        [−1, 1]
    −1 < r < 0:   (−1, 1]
    r ≤ −1:       (−1, 1)

  THE (1 − x)ʳ FORM

    (1 − x)ʳ = Σ_{n=0}^∞ (−1)ⁿ C(r, n) xⁿ
            = 1 − rx + r(r − 1)/2! · x² − r(r − 1)(r − 2)/3! · x³ + …

  THE IMPORTANT SPECIAL CASES

    (1 + x)^(1/2)  = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …        (√(1 + x))
    (1 + x)^(−1/2) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …     (1/√(1 + x))
    (1 + x)^(−1)   = 1 − x + x² − x³ + x⁴ − …                    (1/(1 + x))
    (1 − x)^(−1)   = 1 + x + x² + x³ + x⁴ + …                    (1/(1 − x))

  THE FACTORING TRICK

    For an expression like √(a + x):
      √(a + x) = √a · √(1 + x/a)
               = √a · [1 + (x/a)/2 − (x/a)²/8 + …].

  THE DERIVATION AS A MACLAURIN SERIES

    f(x) = (1 + x)ʳ  →  f⁽ⁿ⁾(0) = r(r − 1)···(r − n + 1).

    So the Maclaurin series is Σ f⁽ⁿ⁾(0)/n! · xⁿ = Σ C(r, n) xⁿ.

  THE LIMIT FORMULA

    lim_{x→0} [(1 + x)ʳ − 1]/x = r.

  TERM-BY-TERM DIFFERENTIATION

    d/dx [(1 + x)ʳ] = r(1 + x)^(r−1) = Σ n C(r, n) x^(n−1).

  TERM-BY-TERM INTEGRATION

    ∫₀ˣ (1 + t)ʳ dt = [(1 + x)^(r+1) − 1]/(r + 1) = Σ C(r, n) x^(n+1)/(n+1).

  THE RECURSIVE COEFFICIENT FORMULA

    C(r, n+1) = C(r, n) · (r − n)/(n + 1).

  THE ORDINARY BINOMIAL THEOREM AS A SPECIAL CASE

    For nonnegative integer n: C(n, k) = 0 for k > n (series terminates).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MACLAURIN SERIES FROM THE BINOMIAL SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of the most important binomial expansions.

  FUNCTION                  SERIES                                       r
  ────────────────────────  ───────────────────────────────────────────  ──────
  √(1 + x)                  1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …       1/2
  1/√(1 + x)                1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …    −1/2
  1/(1 + x)                 1 − x + x² − x³ + x⁴ − …                   −1
  1/(1 + x)²                1 − 2x + 3x² − 4x³ + 5x⁴ − …               −2
  1/(1 − x)                 1 + x + x² + x³ + x⁴ + …                   −1 (with x→−x)
  1/(1 − x)²                1 + 2x + 3x² + 4x³ + 5x⁴ + …               −2 (with x→−x)
  √(1 − x)                  1 − x/2 − x²/8 − x³/16 − 5x⁴/128 − …       1/2 (with x→−x)
  1/√(1 − x)                1 + x/2 + 3x²/8 + 5x³/16 + 35x⁴/128 + …    −1/2 (with x→−x)
  (1 + x)^(1/3)             1 + x/3 − x²/9 + 5x³/81 − …                1/3
  (1 + x)^(2/3)             1 + 2x/3 − x²/9 + 4x³/81 − …               2/3
  (1 + x)^(−2/3)            1 − 2x/3 + 5x²/9 − 40x³/81 + …             −2/3

THE SIGN PATTERN

  - For r > 0 (non-integer): signs are +, +, −, +, −, … (after the first
    two terms, alternating).
  - For r < 0: signs alternate from the start: +, −, +, −, ….
  - Replacing x with −x flips the sign of each odd-power term (so (1 − x)ʳ
    has the signs of (1 + x)ʳ with each odd-n term negated).

THE MOST FREQUENTLY USED FOUR

  In most calculus courses and applications, only these four are needed
  constantly:
    √(1 + x),  1/√(1 + x),  1/(1 + x),  1/(1 + x)².

  Memorizing these (and how to get the (1 − x) versions by sign flip) covers
  the vast majority of binomial-series problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULUS AND ANALYSIS

  - Computing Maclaurin series of functions involving roots and reciprocals
    (√(1 + x), 1/√(1 + x), (1 + x)^(1/3), etc.).
  - Evaluating difficult limits (Section 19) especially 0/0 limits involving
    roots or powers.
  - Term-by-term integration and differentiation to generate new power series
    (Section 20).
  - Approximation of integrals that have no elementary antiderivative (e.g.,
    ∫√(1 + x³) dx, expanded term by term).
  - Understanding the radius of convergence and endpoint behavior of power
    series.
  - Constructing Taylor series around a nonzero center by substitution
    (Section 17).

NUMERICAL ANALYSIS

  - Fast numerical approximation of roots (√1.1, ∛8.1, etc.) with controllable
    accuracy.
  - Approximation of powers (1.02⁵, 0.99³, etc.) without a calculator.
  - Design of algorithms for evaluating elementary functions via series.
  - Error analysis: the remainder bound for the binomial series provides
    guaranteed accuracy.

PHYSICS

  - Small-angle approximations and binomial approximations in mechanics:
    √(1 + x) ≈ 1 + x/2 for small x (used in the expansion of √(1 + (v/c)²)
    in relativistic mechanics).
  - Expansion of (1 + x)ʳ in perturbation theory: many physical formulas involve
    powers of (1 + small quantity), expanded via the Binomial Series.
  - Approximations of (1 − x)^(−1/2) in electrostatics, thermodynamics, and
    statistical mechanics (e.g., in the partition function expansions).
  - Relativistic corrections to kinetic energy: E = mc²(1 − v²/c²)^(−1/2) − mc²
    is expanded via the Binomial Series to give mc² + (1/2)mv² + (3/8)mv⁴/c² + …
  - In special relativity, the binomial expansion of γ = (1 − v²/c²)^(−1/2)
    = 1 + (1/2)(v²/c²) + (3/8)(v²/c²)² + … gives the leading relativistic
    corrections to Newtonian mechanics.

PROBABILITY AND STATISTICS

  - Expansion of (1 + x)^(−1/2) in the normal-approximation and beta-distribution
    contexts.
  - Asymptotic expansions of binomial coefficients and Stirling-like formulas.
  - Expansion of probability generating functions.

ENGINEERING

  - Small-parameter approximations: (1 + ε)ʳ ≈ 1 + rε + r(r−1)ε²/2 + … for
    small ε.
  - Linearization of nonlinear equations: replacing (1 + x)ʳ by its linear
    term 1 + rx for small x (the "small-signal" approximation in electronics).
  - Signal processing: expansions of filter responses in powers of frequency.

EVERYDAY ANALOGIES

  - Compound interest with fractional exponents: (1 + r/n)^(nt) expanded via
    the Binomial Series for large n.
  - Growth with a small rate: population growth (1 + r)^t approximated by
    1 + rt + (t(t−1)/2)r² + … for small r.
  - Error propagation: a small perturbation ε into a formula with a power r
    produces the first-order correction rε, the second-order correction
    r(r−1)ε²/2, etc.

THE UNIFYING IDEA

  The Binomial Series is the universal tool for expanding any expression of
  the form (1 + u)ʳ. Its coefficients C(r, n) encode the derivatives of
  (1 + u)ʳ at u = 0; its radius of convergence R = 1 is universal for
  non-integer r; its applications range from numerical approximation to
  perturbation theory. Recognizing an expression as C(1 + u)ʳ and knowing
  how to expand it is one of the most powerful techniques in calculus and
  its applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. USING THE ORDINARY BINOMIAL COEFFICIENT FORMULA FOR NON-INTEGER r.
     C(r, n) = r!/(n!(r−n)!) does NOT apply for non-integer r because r! is
     undefined. Use the multiplicative formula C(r, n) = r(r−1)···(r−n+1)/n!.

  2. FORGETTING THE DECREASING FACTORS IN THE NUMERATOR.
     The numerator is r(r−1)(r−2)···(r−n+1), NOT r·r·r··· (repeated r). The
     factors descend by 1 at each step. Getting this wrong gives incorrect
     coefficients.

  3. FORGETTING THE FACTORIAL IN THE DENOMINATOR.
     The denominator is n!, NOT n or (n−1)!. Missing the factorial produces
     dramatically wrong coefficients.

  4. FORGETTING THE CONVENTION C(r, 0) = 1.
     The constant term is always 1 (regardless of r), because C(r, 0) = 1 by
     definition. Omitting it, or replacing it with r, gives the wrong constant
     term.

  5. MIXING UP THE SIGNS FOR (1 − x)ʳ.
     For (1 − x)ʳ, the coefficient of xⁿ is (−1)ⁿ C(r, n), NOT C(r, n) alone.
     The alternating signs from (−x)ⁿ must be included.

  6. ASSUMING THE SERIES ALWAYS TERMINATES FOR INTEGER r.
     For a POSITIVE INTEGER r, the series terminates at degree r. For a
     NEGATIVE INTEGER r (e.g., r = −1, −2), the series is INFINITE (e.g.,
     1/(1+x) = 1 − x + x² − …). The termination occurs only for NONNEGATIVE
     integer r.

  7. FORGETTING TO CHECK CONVERGENCE AT THE ENDPOINTS.
     The radius R = 1 gives convergence for |x| < 1. The endpoints x = ±1
     require separate testing, and the verdict depends on r (Section 14).
     Assuming convergence at the endpoints without checking is a common error.

  8. USING THE SERIES OUTSIDE ITS RADIUS OF CONVERGENCE.
     For |x| > 1, the Binomial Series diverges (for non-integer r). Writing
     the series for x = 2 (e.g., √(1 + 2) = 1 + 2/2 − 4/8 + 8/16 − …) is
     invalid: the terms grow, and the series diverges.

  9. MIS-IDENTIFYING r IN A DISGUISED EXPRESSION.
     For √(4 + x), the exponent is r = 1/2, but the argument is (1 + x/4),
     NOT (1 + x). Forgetting to factor out 4 and identify u = x/4 leads to
     an incorrect expansion.

  10. FORGETTING THE CONSTANT MULTIPLIER WHEN FACTORING.
      √(4 + x) = 2√(1 + x/4), NOT √(1 + x/4). The factor √4 = 2 multiplies
      the entire series. Forgetting it produces an answer off by a factor of 2.

  11. MIS-COMPUTING THE CONVERGENCE INTERVAL AFTER FACTORING.
      For √(4 + x) = 2√(1 + x/4), the series converges when |x/4| < 1, i.e.,
      |x| < 4. Reporting |x| < 1 instead of |x| < 4 is a common error.

  12. ASSUMING THE SERIES FOR (1 + x)ʳ TERMINATES WHEN r IS AN INTEGER.
      It terminates only when r is a NONNEGATIVE integer. For r = −1, −2,
      −3, …, the series is infinite (though the function is a rational
      function).

  13. FORGETTING THE (−1)ⁿ SIGN IN (1 − x)ʳ.
      Replacing x by −x introduces (−1)ⁿ into the coefficient of xⁿ. Missing
      this sign gives wrong alternation.

  14. CONFLATING THE BINOMIAL SERIES WITH THE ORDINARY BINOMIAL THEOREM.
      The ordinary Binomial Theorem gives a finite polynomial for integer
      exponents. The Binomial Series gives an infinite series for non-integer
      exponents. They agree for nonnegative integer r, but not for general r.

  15. USING L'HÔPITAL FOR LIMITS THAT ARE EASIER WITH BINOMIAL EXPANSION.
      For lim_{x→0} [√(1 + x) − 1]/x, L'Hôpital works (gives 1/2), but
      binomial expansion gives 1/2 in one step without differentiation.
      Choose the simpler method.

  16. MIS-APPLYING TERM-BY-TERM DIFFERENTIATION OUTSIDE THE RADIUS.
      Differentiating or integrating the binomial series term by term is
      valid only for |x| < 1. Outside this interval, the operations are not
      justified.

  17. FORGETTING THAT THE SERIES IS A MACLAURIN SERIES AROUND x = 0.
      The binomial series is an expansion around x = 0 (not around another
      point). If you need an expansion around a ≠ 0 (e.g., √(1 + x) around
      x = 3), you must translate first (or use Taylor's Formula directly).

  18. CONFUSING THE EXPONENT r WITH THE ARGUMENT u.
      In (1 + u)ʳ, the exponent is r and the argument is u. The exponent
      determines the coefficients C(r, n); the argument determines the powers
      uⁿ. Mixing these up (e.g., using C(u, n) or writing u as the exponent)
      is a category error.

  19. FORGETTING THAT BINOMIAL SERIES TERMINATES FOR NONNEGATIVE INTEGER r.
      For (1 + x)⁵, the series is 1 + 5x + 10x² + 10x³ + 5x⁴ + x⁵ (six terms,
      ending at x⁵). Continuing to x⁶ (with coefficient C(5, 6) = 0) and
      beyond is harmless but unnecessary; forgetting that the series
      terminates can lead to confusion about convergence.

  20. MIS-COMPUTING THE DERIVATIVE OF (1 + x)ʳ.
      d/dx (1 + x)ʳ = r(1 + x)^(r−1), NOT r(1 + x)ʳ. The power decreases by 1.
      Missing this error propagates into the Maclaurin verification.

  21. FORGETTING THE CONVERGENCE CONDITION |x| < 1.
      Writing (1 + x)ʳ = Σ C(r, n) xⁿ without noting |x| < 1 is incomplete.
      The equality holds only within the radius of convergence.

  22. USING THE WRONG SIGN FOR THE (1 − x) EXPANSION OF A POSITIVE r.
      For √(1 − x), the series is 1 − x/2 − x²/8 − x³/16 − … (all terms
      negative after the first). Getting the signs wrong by missing the
      combination of C(1/2, n) alternation and (−1)ⁿ is a common slip.

  23. MIS-APPLYING THE LIMIT FORMULA lim_{x→0} [(1 + x)ʳ − 1]/x = r.
      This formula assumes the expansion around x = 0 and the limit x → 0.
      For lim_{x→0} [(1 + ax)ʳ − 1]/x (with a ≠ 1), the limit is ra, NOT r.
      The constant a must be accounted for.

  24. FORGETTING TO FACTOR OUT THE DOMINANT TERM WHEN u → ∞.
      For expressions like √(x² + 1), factoring x² gives x√(1 + 1/x²), which
      is useful for x → ∞. But this is NOT a Maclaurin expansion in x; it is
      an expansion in 1/x. Differentiating the two contexts is essential.

  25. CONFUSING THE BINOMIAL SERIES WITH THE TAYLOR SERIES AT A NONZERO
      CENTER.
      The Binomial Series is the MACLAURIN series (center x = 0) of (1 + x)ʳ.
      For an expansion around x = a ≠ 0, use Taylor's Formula directly (with
      f⁽ⁿ⁾(a)/n! · (x−a)ⁿ), not the binomial series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Expand (1 + x)^(1/2) to four terms.
     Solution: 1 + x/2 − x²/8 + x³/16 − 5x⁴/128. ✓

  2. Expand (1 + x)^(−1/2) to four terms.
     Solution: 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128. ✓

  3. Expand (1 + x)^(−1) to four terms.
     Solution: 1 − x + x² − x³ + x⁴. ✓

  4. Expand (1 + x)^(1/3) to three terms.
     Solution: 1 + x/3 − x²/9 + 5x³/81. ✓

  5. Expand (1 + x)^(2/3) to three terms.
     Solution: 1 + 2x/3 − x²/9 + 4x³/81. ✓

  6. Expand (1 + x)^(−2) to four terms.
     Solution: 1 − 2x + 3x² − 4x³ + 5x⁴. ✓

  7. Expand (1 + x)^(3/2) to four terms.
     Solution: 1 + 3x/2 + 3x²/8 − x³/16 + … ✓

  8. Expand √(1 − x) to four terms.
     Solution: 1 − x/2 − x²/8 − x³/16 − 5x⁴/128. ✓

  9. Expand 1/√(1 − x) to four terms.
     Solution: 1 + x/2 + 3x²/8 + 5x³/16 + 35x⁴/128. ✓

  10. Expand 1/(1 − x)² to four terms.
      Solution: 1 + 2x + 3x² + 4x³ + 5x⁴. ✓

  11. Expand √(1 + 2x) to three terms.
      Solution: √(1 + u) with u = 2x: 1 + (2x)/2 − (2x)²/8 + … = 1 + x − x²/2
      + x³/2 − … ✓

  12. Expand 1/√(1 + 3x) to three terms.
      Solution: (1 + u)^(−1/2) with u = 3x: 1 − (3x)/2 + 3(3x)²/8 − … =
      1 − 3x/2 + 27x²/8 − … ✓

  13. Expand √(4 + x) to three terms.
      Solution: 2√(1 + x/4) = 2[1 + (x/4)/2 − (x/4)²/8 + …]
      = 2 + x/4 − x²/64 + … ✓

  14. Expand √(9 − x) to three terms.
      Solution: 3√(1 − x/9) = 3[1 − (x/9)/2 − (x/9)²/8 − …]
      = 3 − x/6 − x²/216 − … ✓

  15. Expand (8 + x)^(1/3) to three terms.
      Solution: 2(1 + x/8)^(1/3) = 2[1 + (x/8)/3 − (x/8)²/9 + …]
      = 2 + x/12 − x²/288 + … ✓

  16. Expand 1/(2 − x) to four terms.
      Solution: (1/2)/(1 − x/2) = (1/2)[1 + x/2 + x²/4 + x³/8 + …]
      = 1/2 + x/4 + x²/8 + x³/16 + … ✓

  17. Expand 1/(3 + x) to three terms.
      Solution: (1/3)/(1 + x/3) = (1/3)[1 − x/3 + x²/9 − …]
      = 1/3 − x/9 + x²/27 − … ✓

  18. Expand (1 + x)^(1/2) and evaluate at x = 0.1 to approximate √1.1.
      Solution: 1 + 0.05 − 0.00125 + 0.0000625 ≈ 1.0488086. Actual √1.1 ≈
      1.0488088. ✓

  19. Approximate √1.02 using the binomial series to three terms.
      Solution: 1 + 0.01 − 0.00005 + 0.000000625 ≈ 1.0099506. Actual √1.02 ≈
      1.0099505. ✓

  20. Approximate √0.98 using the binomial series to three terms.
      Solution: √(1 − 0.02) = 1 − 0.01 − 0.00005 − 0.0000005 ≈ 0.9899495.
      Actual √0.98 ≈ 0.98994949. ✓

  21. Approximate (1.01)¹⁰ using the binomial series.
      Solution: (1 + x)¹⁰ with x = 0.01:
      1 + 10(0.01) + 45(0.01)² + 120(0.01)³ + …
      = 1 + 0.1 + 0.0045 + 0.00012 + …
      ≈ 1.10462. Actual 1.01¹⁰ ≈ 1.1046221. ✓

  22. Evaluate lim_{x→0} [√(1 + x) − 1]/x.
      Solution: binomial expansion: (x/2 − x²/8 + …)/x → 1/2. ✓

  23. Evaluate lim_{x→0} [(1 + x)^(1/3) − 1]/x.
      Solution: (x/3 − x²/9 + …)/x → 1/3. ✓

  24. Evaluate lim_{x→0} [1/√(1 + x) − 1]/x.
      Solution: (−x/2 + 3x²/8 − …)/x → −1/2. ✓

  25. Evaluate lim_{x→0} [(1 + x)^(−1) − 1]/x.
      Solution: (−x + x² − …)/x → −1. ✓

  26. Evaluate lim_{x→0} [(1 + x)^(1/2) − 1 − x/2]/x².
      Solution: (−x²/8 + x³/16 − …)/x² → −1/8. ✓

  27. Evaluate lim_{x→0} [√(1 + x) − √(1 − x)]/x.
      Solution: √(1 + x) − √(1 − x) = (1 + x/2 − x²/8 + …) − (1 − x/2 − x²/8
      − …) = x + O(x³). Divide by x → 1. ✓

  28. Evaluate lim_{x→0} [(1 + x)^(1/2) − (1 − x)^(1/2)]/x.
      Solution: same as #27, gives 1. ✓

  29. Evaluate lim_{x→0} [1/√(1 + x) − 1/√(1 − x)]/x.
      Solution: (1 − x/2 + 3x²/8 − …) − (1 + x/2 + 3x²/8 + …) = −x + O(x³).
      Divide by x → −1. ✓

  30. Evaluate lim_{x→0} [(1 + x)^(1/2) − 1] / [(1 + x)^(1/3) − 1].
      Solution: numerator ~ x/2, denominator ~ x/3. Ratio → (1/2)/(1/3) = 3/2. ✓

  31. Find the radius of convergence of Σ C(1/2, n) xⁿ.
      Solution: R = 1. ✓

  32. Determine the interval of convergence of (1 + x)^(1/2) series.
      Solution: r = 1/2 > 0, so the interval is [−1, 1]. ✓

  33. Determine the interval of convergence of (1 + x)^(−1/2) series.
      Solution: r = −1/2, −1 < r < 0, so the interval is (−1, 1]. ✓

  34. Determine the interval of convergence of 1/(1 + x) series.
      Solution: r = −1 ≤ −1, so the interval is (−1, 1). ✓

  35. Determine the interval of convergence of (1 + x)^(−3/2) series.
      Solution: r = −3/2 < −1, so the interval is (−1, 1). ✓

  36. Differentiate the series for √(1 + x) to obtain the series for
      1/√(1 + x).
      Solution: d/dx [1 + x/2 − x²/8 + x³/16 − …] = 1/2 − x/4 + 3x²/16 − …
      Multiply by 2: 1 − x/2 + 3x²/8 − … = (1 + x)^(−1/2). ✓

  37. Integrate the series for √(1 + x) to obtain the series for (1 + x)^(3/2).
      Solution: ∫₀ˣ [1 + t/2 − t²/8 + …] dt = x + x²/4 − x³/24 + …
      On the other hand, ∫₀ˣ √(1 + t) dt = (2/3)[(1 + x)^(3/2) − 1].
      So (1 + x)^(3/2) = 1 + (3/2)x + (3/8)x² − (1/16)x³ + … ✓

  38. Expand (1 + x + x²)^(1/2) to three terms in x.
      Solution: Treat as (1 + u)^(1/2) with u = x + x². Then:
      √(1 + u) = 1 + u/2 − u²/8 + …
      With u = x + x²:
      1 + (x + x²)/2 − (x² + 2x³ + x⁴)/8 + …
      = 1 + x/2 + x²/2 − x²/8 − x³/4 − …
      = 1 + x/2 + 3x²/8 − x³/4 − … ✓

  39. Expand (1 + x²)^(−1/2) to three terms.
      Solution: Use r = −1/2 with u = x²:
      1 − u/2 + 3u²/8 − … = 1 − x²/2 + 3x⁴/8 − … ✓

  40. Expand (1 + x³)^(1/3) to three terms.
      Solution: r = 1/3 with u = x³:
      1 + u/3 − u²/9 + … = 1 + x³/3 − x⁶/9 + … ✓

  41. Compute C(1/2, 2).
      Solution: (1/2)(−1/2)/2! = (−1/4)/2 = −1/8. ✓

  42. Compute C(−1/2, 3).
      Solution: (−1/2)(−3/2)(−5/2)/3! = (−15/8)/6 = −5/16. ✓

  43. Compute C(2/3, 2).
      Solution: (2/3)(−1/3)/2! = (−2/9)/2 = −1/9. ✓

  44. Compute C(−2/3, 3).
      Solution: (−2/3)(−5/3)(−8/3)/3! = (−80/27)/6 = −80/162 = −40/81. ✓

  45. Compute C(3, 2) using the multiplicative formula.
      Solution: 3·2/2! = 6/2 = 3. ✓ (Matches C(3, 2) = 3.)

  46. Compute C(4, 3).
      Solution: 4·3·2/3! = 24/6 = 4. ✓

  47. Determine when (1 + x)^r terminates for integer r.
      Solution: Terminates iff r is a nonnegative integer (r = 0, 1, 2, …).
      For negative integers r = −1, −2, …, the series is infinite. ✓

  48. Verify that (1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴ using the binomial
      series.
      Solution: C(4, 0) = 1, C(4, 1) = 4, C(4, 2) = 6, C(4, 3) = 4,
      C(4, 4) = 1, C(4, 5) = 0. So (1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴. ✓

  49. Use the binomial series to compute (1.001)¹⁰⁰ to 5 decimal places.
      Solution: (1 + 0.001)¹⁰⁰ = 1 + 100(0.001) + C(100, 2)(0.001)² + …
      = 1 + 0.1 + 4950(10^(−6)) + 161700(10^(−9)) + …
      = 1 + 0.1 + 0.00495 + 0.0001617 + …
      ≈ 1.10516. Actual 1.001¹⁰⁰ ≈ 1.1051157. Error from truncating at 4
      terms ≈ 4 × 10^(−5). ✓

  50. Estimate the error in using the first three terms of √(1 + x) for
      x = 0.1.
      Solution: The fourth term is −5x⁴/128 = −5(10^(−4))/128 ≈ −3.91 × 10^(−6).
      Since the series is alternating for this x, the error is bounded by the
      first omitted term: |error| ≤ 3.91 × 10^(−6). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Binomial Series extends the ordinary Binomial Theorem to exponents that
are not necessarily positive integers.

THE CENTRAL FORMULA

  (1 + x)ʳ = Σ_{n=0}^∞ r(r − 1)(r − 2)···(r − n + 1)/n! · xⁿ

THE GENERALIZED BINOMIAL COEFFICIENT

  C(r, n) = r(r − 1)(r − 2)···(r − n + 1)/n!,    C(r, 0) = 1.

THE EXPANDED FORM (FIRST FEW TERMS)

  (1 + x)ʳ = 1 + rx + r(r−1)/2! · x² + r(r−1)(r−2)/3! · x³ + …

THE KEY THINGS TO UNDERSTAND

  1. The exponent r can be ANY real number.
  2. Nonnegative integer r: the series TERMINATES at degree r (ordinary
     Binomial Theorem).
  3. Other real r (including negative integers): the series is INFINITE.
  4. The coefficients use decreasing factors: r, r − 1, r − 2, …, divided
     by n!.
  5. The series is the MACLAURIN SERIES of (1 + x)ʳ.
  6. For non-integer r, the radius of convergence is R = 1 (|x| < 1).
  7. Endpoints x = ±1 must be tested separately (verdict depends on r).
  8. You can substitute, differentiate, and integrate the Binomial Series
     (within |x| < 1).
  9. Factoring expressions into (1 + u)ʳ is often the key step.

THE MOST USEFUL SPECIAL CASES

  √(1 + x) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …       (r = 1/2)
  1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − …  (r = −1/2)
  1/(1 + x) = 1 − x + x² − x³ + …                        (r = −1)
  1/(1 + x)² = 1 − 2x + 3x² − 4x³ + …                    (r = −2)

THE INTERVAL OF CONVERGENCE (NON-INTEGER r)

  r > 0:        [−1, 1]
  −1 < r < 0:   (−1, 1]
  r ≤ −1:       (−1, 1)

THE MAIN APPLICATIONS

  - Approximating roots and powers (√1.1, ∛8.1, (1.02)⁵, etc.).
  - Evaluating difficult limits involving roots or powers.
  - Term-by-term integration and differentiation.
  - Constructing Maclaurin series of functions involving powers.
  - Perturbation theory in physics (small-parameter expansions).

THE MENTAL CONNECTION

  Binomial Theorem → Binomial Series → Maclaurin Series → Power-Series Methods.

  Once you recognize an expression that can be rewritten as C(1 + u)ʳ, the
  Binomial Series gives you a powerful way to expand, approximate,
  differentiate, and integrate it.

EASY WAY TO REMEMBER

  The Binomial Series extends the Binomial Theorem to non-integer exponents.
  Use the formula (1 + x)ʳ = 1 + rx + r(r−1)/2! · x² + … with generalized
  binomial coefficients C(r, n) = r(r−1)···(r−n+1)/n!. The radius of
  convergence is 1 for non-integer r. Factor expressions into (1 + u)ʳ, expand
  in u, substitute back, and check the interval of convergence.

THE BIG IDEA

  The Binomial Series is the universal tool for expanding (1 + u)ʳ for any
  real r. It connects the finite Binomial Theorem (integer exponents) to the
  infinite Maclaurin series (general exponents). The generalized binomial
  coefficients C(r, n) = r(r−1)···(r−n+1)/n! are the normalized derivatives
  f⁽ⁿ⁾(0)/n! of f(x) = (1 + x)ʳ, so the Binomial Series is nothing more than
  the Maclaurin series of a power function. Recognizing this connection
  unifies the algebra (Binomial Theorem), the calculus (Maclaurin series),
  and the applications (approximation, perturbation theory, limit evaluation).
`,
  examples: [
    "√(1 + x) = 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + … (r = 1/2)",
    "1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + 35x⁴/128 − … (r = −1/2)",
    "1/(1 + x) = 1 − x + x² − x³ + … (r = −1, geometric series)",
    "1/(1 + x)² = 1 − 2x + 3x² − 4x³ + … (r = −2)",
    "(1 + x)^(1/3) = 1 + x/3 − x²/9 + 5x³/81 − … (r = 1/3)",
    "(1 + x)^(2/3) = 1 + 2x/3 − x²/9 + 4x³/81 − … (r = 2/3)",
    "(1 + x)^(3/2) = 1 + 3x/2 + 3x²/8 − x³/16 + … (r = 3/2)",
    "(1 + x)² = 1 + 2x + x² (r = 2, terminates)",
    "(1 + x)³ = 1 + 3x + 3x² + x³ (r = 3, terminates)",
    "(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴ (r = 4, terminates)",
    "√(1 − x) = 1 − x/2 − x²/8 − x³/16 − 5x⁴/128 − …",
    "1/√(1 − x) = 1 + x/2 + 3x²/8 + 5x³/16 + 35x⁴/128 + …",
    "1/(1 − x) = 1 + x + x² + x³ + x⁴ + … (geometric series)",
    "1/(1 − x)² = 1 + 2x + 3x² + 4x³ + 5x⁴ + …",
    "√(4 + x) = 2 + x/4 − x²/64 + x³/512 − … (factor first)",
    "√(9 − x) = 3 − x/6 − x²/216 − … (factor first)",
    "(8 + x)^(1/3) = 2 + x/12 − x²/288 + … (factor first)",
    "1/(2 − x) = 1/2 + x/4 + x²/8 + x³/16 + …",
    "1/(3 + x) = 1/3 − x/9 + x²/27 − …",
    "√1.1 ≈ 1.0488086 (using binomial series, 4 terms)",
    "√0.98 ≈ 0.9899495 (using binomial series, 3 terms)",
    "(1.01)¹⁰ ≈ 1.10462 (using binomial series)",
    "(1.001)¹⁰⁰ ≈ 1.10516 (using binomial series)",
    "C(r, n) = r(r−1)(r−2)···(r−n+1)/n!, C(r, 0) = 1",
    "C(1/2, 2) = −1/8, C(1/2, 3) = 1/16, C(1/2, 4) = −5/128",
    "C(−1/2, 2) = 3/8, C(−1/2, 3) = −5/16, C(−1/2, 4) = 35/128",
    "(1 + x)ʳ = Σ_{n=0}^∞ C(r, n) xⁿ, R = 1 for non-integer r",
    "Interval of convergence: r > 0 → [−1,1]; −1 < r < 0 → (−1,1]; r ≤ −1 → (−1,1)",
    "lim_{x→0} [(1 + x)ʳ − 1]/x = r",
    "lim_{x→0} [(1 + x)^(1/2) − 1 − x/2]/x² = −1/8",
    "lim_{x→0} [√(1 + x) − √(1 − x)]/x = 1",
    "lim_{x→0} [1/√(1 + x) − 1/√(1 − x)]/x = −1",
    "Binomial Series = Maclaurin series of (1 + x)ʳ",
    "f⁽ⁿ⁾(0) = r(r−1)(r−2)···(r−n+1)",
    "Term-by-term differentiation: d/dx (1+x)ʳ = r(1+x)^(r−1)",
    "Term-by-term integration: ∫₀ˣ(1+t)ʳ dt = [(1+x)^(r+1)−1]/(r+1)",
    "Nonnegative integer r: series terminates at degree r",
    "Negative integer r: series is infinite (e.g., 1/(1+x)²)",
    "Recursive coefficient rule: C(r, n+1) = C(r, n)(r−n)/(n+1)",
  ],
};

export default topic;