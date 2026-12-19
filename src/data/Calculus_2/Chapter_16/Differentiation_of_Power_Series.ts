// filename: DifferentiationOfPowerSeries.ts

const topic = {
  id: "differentiation-of-power-series",
  title: "Differentiation of Power Series",
  summary:
    "An expanded, self-contained guide to differentiating power series. It develops the term-by-term differentiation formula, the theorem guaranteeing that the radius of convergence is preserved, why term-by-term differentiation is justified inside the radius, the standard applications (geometric series, eˣ, sin x, cos x, ln(1 + x), arctan x), the derivation of the Taylor-coefficient formula from repeated differentiation, the endpoint subtlety (radius preserved but endpoint behavior may change), higher derivatives and the k-th derivative formula, the connection to differential equations, the integration counterpart, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Differentiation of power series is the process of finding the derivative of a
function represented by an infinite power series.

This is extremely useful because instead of differentiating a complicated
function directly, we can often differentiate its power series term-by-term.
The result is a new power series whose sum is the derivative of the original
function.

The central idea is:

  Differentiate each term of the power series separately, using the ordinary
  Power Rule, and sum the results.

This operation is valid INSIDE the radius of convergence of the power series,
and it produces a new power series with the SAME radius of convergence (though
the endpoint behavior may change).

The topic is central to power-series methods in calculus:
  - deriving new series from known ones (e.g., differentiating the geometric
    series to get 1/(1 − x)²);
  - proving familiar derivative formulas (d/dx sin x = cos x, d/dx eˣ = eˣ)
    directly from the power-series representations;
  - deriving the Taylor-coefficient formula cₙ = f⁽ⁿ⁾(a)/n!;
  - solving differential equations via power series;
  - justifying term-by-term operations in analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a power series Σ cₙ(x − a)ⁿ and of its radius of
    convergence R;
  - the interval of convergence of a power series: |x − a| < R, plus possibly
    one or both endpoints;
  - the Ratio Test applied to power series: L = lim |cₙ₊₁/cₙ|, R = 1/L (with
    the usual conventions);
  - the Root Test applied to power series: L = lim |cₙ|^(1/n), R = 1/L;
  - the derivative rules: Power Rule d/dx xⁿ = n xⁿ⁻¹, constant rule
    d/dx c = 0, linearity d/dx [f + g] = f' + g';
  - the chain rule for the (x − a) shift: d/dx (x − a)ⁿ = n(x − a)ⁿ⁻¹;
  - the standard Maclaurin series:
      eˣ = Σ xⁿ/n!,
      sin x = Σ (−1)ⁿ x^(2n+1)/(2n+1)!,
      cos x = Σ (−1)ⁿ x^(2n)/(2n)!,
      1/(1 − x) = Σ xⁿ (|x| < 1),
      ln(1 + x) = Σ (−1)ⁿ⁻¹ xⁿ/n (−1 < x ≤ 1),
      arctan x = Σ (−1)ⁿ x^(2n+1)/(2n+1) (−1 ≤ x ≤ 1);
  - the notion of the Taylor series of f at a:
      f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ;
  - the factorial manipulations n/n! = 1/(n − 1)!, n(n − 1)/n! = 1/(n − 2)!,
    etc.;
  - the basic limits lim_{n→∞} n^(1/n) = 1, lim_{n→∞} (1 + 1/n)ⁿ = e;
  - the geometric series formula and its radius of convergence R = 1;
  - the fundamental theorems of power series: term-by-term differentiation
    and integration are valid inside the radius of convergence.

The single most important prerequisite is fluency with POWER SERIES and their
RADIUS OF CONVERGENCE. Term-by-term differentiation is a theorem about power
series, and its statements (preservation of radius, validity inside the
radius) require understanding how power series converge.

The second most important prerequisite is the POWER RULE and the LINEARITY of
differentiation. Term-by-term differentiation is simply the application of
these elementary rules to every term of the series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. START WITH A POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recall that a general power series centered at a is:

  f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ.

WRITTEN OUT

  f(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + …

We want to find:

  f'(x).

DIFFERENTIATE EACH TERM

  d/dx [c₀]           = 0,
  d/dx [c₁(x − a)]    = c₁,
  d/dx [c₂(x − a)²]   = 2 c₂ (x − a),
  d/dx [c₃(x − a)³]   = 3 c₃ (x − a)²,
  d/dx [cₙ(x − a)ⁿ]   = n cₙ (x − a)ⁿ⁻¹.

THEREFORE

  f'(x) = c₁ + 2 c₂ (x − a) + 3 c₃ (x − a)² + …

IN SUMMATION NOTATION

  f'(x) = Σₙ₌₁^∞ n cₙ (x − a)ⁿ⁻¹.

THIS IS THE MAIN FORMULA YOU NEED TO REMEMBER.

THE INDEX SHIFT

  Notice the summation index starts at n = 1 (not n = 0) because the constant
  term c₀ differentiates to 0. The formula can equivalently be written:

    f'(x) = Σₙ₌₀^∞ (n + 1) cₙ₊₁ (x − a)ⁿ,

  by re-indexing (letting m = n − 1). Both forms are useful; the first is
  the standard one.

THE PATTERN

  - The exponent n in (x − a)ⁿ comes down as a multiplier n.
  - The exponent decreases by 1: (x − a)ⁿ⁻¹.
  - The coefficient cₙ is unchanged (except for being multiplied by n).
  - The constant term c₀ (n = 0) drops out (its derivative is 0).

  This is the ordinary Power Rule d/dx (x − a)ⁿ = n(x − a)ⁿ⁻¹ applied to
  every term, combined with linearity of differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DIFFERENTIATION THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FORMAL STATEMENT

  If:

    f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ

  has radius of convergence R > 0, then within the interval:

    |x − a| < R

  the function f is differentiable, and its derivative is given by
  term-by-term differentiation:

    f'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

  Moreover, the differentiated power series ALSO has radius of convergence R.

THE TWO KEY CLAIMS

  CLAIM 1 (VALIDITY INSIDE THE RADIUS): Inside the interval |x − a| < R,
  term-by-term differentiation produces the correct derivative of f.

  CLAIM 2 (PRESERVATION OF RADIUS): The differentiated series
  Σ n cₙ(x − a)ⁿ⁻¹ has the SAME radius of convergence R as the original
  series Σ cₙ(x − a)ⁿ.

  (The endpoint behavior may change Section 16 but the radius is
  unchanged.)

WHY TERM-BY-TERM DIFFERENTIATION IS NONTRIVIAL

  Differentiating a FINITE sum term-by-term is always valid:

    d/dx [f₁ + f₂ + … + f_N] = f₁' + f₂' + … + f_N'.

  But for an INFINITE series, the question is whether the derivative of the
  infinite sum equals the sum of the derivatives:

    d/dx [Σ fₙ] = Σ fₙ'.

  In general, this is FALSE: an infinite series of differentiable functions
  can converge to a function that is not differentiable, or whose derivative
  differs from the sum of derivatives (the classic counterexample is Σ sin(n³x)/n²,
  whose sum is continuous but not differentiable at 0).

  THE POWER-SERIES MIRACLE: For power series, the interchange of
  differentiation and infinite summation IS valid inside the radius of
  convergence. This is a nontrivial theorem of analysis (usually proved via
  uniform convergence on compact subintervals of |x − a| < R).

THE PROOF IDEA (FOR THE INTERESTED READER)

  The proof uses UNIFORM CONVERGENCE: the power series Σ cₙ(x − a)ⁿ converges
  uniformly on any closed subinterval [a − r, a + r] with r < R. Term-by-term
  differentiation of uniformly convergent series (with uniformly convergent
  derivative series) is a standard theorem in real analysis. The derivative
  series Σ n cₙ(x − a)ⁿ⁻¹ also converges uniformly on compact subintervals,
  and the theorem applies.

  A key ingredient: the radius of convergence of Σ n cₙ(x − a)ⁿ⁻¹ is the
  same as that of Σ cₙ(x − a)ⁿ, because the factor n does not affect the
  root-test or ratio-test limit (since n^(1/n) → 1 and (n+1)/n → 1). This is
  Section 17.

THE PRACTICAL UPSHOT

  For computational purposes, the theorem says: differentiate the series
  term-by-term inside |x − a| < R, and do not worry about convergence
  subtleties. The radius is preserved, so the differentiated series is valid
  on the same interval (minus possibly endpoints).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY DOES TERM-BY-TERM DIFFERENTIATION WORK?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You may wonder:

  How can we differentiate infinitely many terms?

For a power series, convergence gives us enough structure to do this inside
its radius of convergence.

THE EXAMPLE

  Suppose:

    f(x) = 1 + x + x² + x³ + x⁴ + ….

  Within its interval of convergence (|x| < 1), this infinite series
  represents the function 1/(1 − x).

  We can differentiate term-by-term:

    f'(x) = 0 + 1 + 2x + 3x² + 4x³ + ….

  The result is a new infinite series, 1 + 2x + 3x² + 4x³ + …, which (we will
  see) represents 1/(1 − x)².

THE GENERAL RULE

  d/dx [Σₙ₌₀^∞ cₙ(x − a)ⁿ] = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

THE GEOMETRIC REASON

  Power series have a "nice" structure: their terms are powers of (x − a),
  and the derivatives of these powers are again powers of (x − a). The
  coefficients cₙ are constants (independent of x). So term-by-term
  differentiation produces a new power series of the same structural form.
  The miracle is that this operation is valid inside the radius of
  convergence that is, the derivative of the sum equals the sum of the
  derivatives, even though infinitely many terms are involved.

THE CONTRAST WITH NON-POWER SERIES

  General series of functions Σ fₙ(x) do NOT allow term-by-term
  differentiation in general. A classic example: Σ sin(n³x)/n² converges
  uniformly to a continuous function that is nowhere differentiable. Term-by-
  term differentiation would give Σ n cos(n³x), which diverges wildly and
  certainly does not equal the derivative (which does not exist).

  Power series are special: their terms are polynomials, whose derivatives
  are well-behaved, and the uniform convergence of the series (on compact
  subintervals of the radius of convergence) makes the interchange valid.

THE TAKEAWAY

  For power series, you can forget the subtleties: differentiate term-by-term
  inside the radius of convergence, and trust the result. The theorem
  guarantees the validity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BASIC EXAMPLE: THE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  f(x) = 1 + x + x² + x³ + x⁴ + ….

STEP 1: DIFFERENTIATE EACH TERM

  f'(x) = 0 + 1 + 2x + 3x² + 4x³ + ….

THEREFORE

  f'(x) = 1 + 2x + 3x² + 4x³ + …

OR, IN SIGMA NOTATION

  f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹.

(Equivalently, re-indexing: f'(x) = Σₙ₌₀^∞ (n + 1) xⁿ.)

CONVERGENCE

  The original series Σ xⁿ has radius R = 1 (geometric series, |x| < 1).

  By the theorem, the differentiated series Σ n xⁿ⁻¹ also has radius R = 1.

  So the identity holds for |x| < 1.

VERIFICATION VIA THE GEOMETRIC SERIES FORMULA

  We know:

    Σₙ₌₀^∞ xⁿ = 1/(1 − x)   for |x| < 1.

  Differentiate the right side:

    d/dx [1/(1 − x)] = 1/(1 − x)².

  So:

    1 + 2x + 3x² + 4x³ + … = 1/(1 − x)²   for |x| < 1.

  This is an important power-series identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONNECTION WITH THE GEOMETRIC SERIES FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We know:

  1 + x + x² + x³ + … = 1/(1 − x)   for |x| < 1.

DIFFERENTIATE BOTH SIDES

  Left side (term-by-term):

    1 + 2x + 3x² + 4x³ + ….

  Right side (chain rule / quotient rule):

    d/dx (1/(1 − x)) = d/dx (1 − x)^(−1)
                     = (1 − x)^(−2) · (1)
                     = 1/(1 − x)².

THEREFORE

  1 + 2x + 3x² + 4x³ + … = 1/(1 − x)²   for |x| < 1.

This is a very important power-series identity. It is used throughout calculus
and analysis: in probability (geometric distribution moments), in combinatorics
(counting problems), and in differential equations.

THE GENERALIZATION

  Differentiating repeatedly gives:

    dᵏ/dxᵏ [1/(1 − x)] = k!/(1 − x)ᵏ⁺¹   for |x| < 1.

  The corresponding power series is:

    Σₙ₌ₖ^∞ n(n − 1)···(n − k + 1) xⁿ⁻ᵏ = k!/(1 − x)ᵏ⁺¹.

  (Section 11 develops this fully.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DIFFERENTIATING A POWER SERIES CENTERED AT a
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ.

Differentiate:

  f'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

THE EXPONENT MECHANISM

  The term (x − a)ⁿ differentiates to n(x − a)ⁿ⁻¹, by the chain rule:

    d/dx (x − a)ⁿ = n(x − a)ⁿ⁻¹ · d/dx(x − a) = n(x − a)ⁿ⁻¹ · 1 = n(x − a)ⁿ⁻¹.

  The factor d/dx(x − a) = 1 because a is a constant. So differentiating
  (x − a)ⁿ is the same as differentiating xⁿ.

THE EXAMPLE

  Suppose:

    f(x) = 3 + 4(x − 2) + 5(x − 2)² + 6(x − 2)³ + ….

  DIFFERENTIATE EACH TERM:

    d/dx [3]           = 0,
    d/dx [4(x − 2)]    = 4,
    d/dx [5(x − 2)²]   = 10(x − 2),
    d/dx [6(x − 2)³]   = 18(x − 2)².

  THEREFORE:

    f'(x) = 4 + 10(x − 2) + 18(x − 2)² + ….

  THE PATTERN: Each coefficient is multiplied by its original exponent, and
  the exponent decreases by 1. The center a = 2 is unchanged.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: DIFFERENTIATING THE EXPONENTIAL SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  f(x) = Σₙ₌₀^∞ xⁿ/n!.

This is the Maclaurin series of eˣ.

STEP 1: DIFFERENTIATE TERM-BY-TERM

  f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/n!.

STEP 2: SIMPLIFY THE COEFFICIENTS

  Since n! = n · (n − 1)!, we have:

    n/n! = 1/(n − 1)!.

  THEREFORE:

    f'(x) = Σₙ₌₁^∞ xⁿ⁻¹/(n − 1)!.

STEP 3: RE-INDEX

  Let k = n − 1. Then as n runs from 1 to ∞, k runs from 0 to ∞, and
  xⁿ⁻¹ = xᵏ, (n − 1)! = k!.

  THEREFORE:

    f'(x) = Σₖ₌₀^∞ xᵏ/k!.

STEP 4: RECOGNIZE THE ORIGINAL SERIES

  Σₖ₌₀^∞ xᵏ/k! = Σₙ₌₀^∞ xⁿ/n! = eˣ.

  So:

    f'(x) = eˣ = f(x).

CONCLUSION

  d/dx eˣ = eˣ.

This is a beautiful example of how power series can demonstrate familiar
calculus results. The derivative of the exponential series equals the
exponential series itself.

THE GENERAL LESSON

  Power-series differentiation reproduces the familiar derivative formulas
  when applied to the power-series representations of elementary functions.
  This is not circular (the power series themselves are usually derived by
  Taylor's Formula, which uses derivatives), but it is a useful consistency
  check and a source of new series identities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: DIFFERENTIATING THE SINE SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recall:

  sin x = x − x³/3! + x⁵/5! − x⁷/7! + ….

STEP 1: DIFFERENTIATE TERM-BY-TERM

  d/dx (sin x) = 1 − 3x²/3! + 5x⁴/5! − 7x⁶/7! + ….

STEP 2: SIMPLIFY THE COEFFICIENTS

  We have:

    3/3! = 3/(3 · 2 · 1) = 1/2!,
    5/5! = 5/(5 · 4 · 3 · 2 · 1) = 1/4!,
    7/7! = 1/6!.

  In general, (2n + 1)/(2n + 1)! = 1/(2n)!.

  THEREFORE:

    f'(x) = 1 − x²/2! + x⁴/4! − x⁶/6! + ….

STEP 3: RECOGNIZE THE COSINE SERIES

  The result is exactly the Maclaurin series for cos x:

    cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ….

CONCLUSION

  d/dx sin x = cos x.

THE PATTERN

  The alternating signs and the even powers of the result match the cosine
  series. The coefficients (2n+1)/(2n+1)! reduce to 1/(2n)!.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE: DIFFERENTIATING THE COSINE SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recall:

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ….

STEP 1: DIFFERENTIATE TERM-BY-TERM

  d/dx (cos x) = 0 − 2x/2! + 4x³/4! − 6x⁵/6! + ….

STEP 2: SIMPLIFY THE COEFFICIENTS

  2/2! = 1/1! = 1,
  4/4! = 1/3!,
  6/6! = 1/5!.

  THEREFORE:

    f'(x) = −x + x³/3! − x⁵/5! + ….

STEP 3: RECOGNIZE THE NEGATIVE SINE SERIES

  We have:

    −x + x³/3! − x⁵/5! + … = −(x − x³/3! + x⁵/5! − …) = −sin x.

CONCLUSION

  d/dx cos x = −sin x.

THE SYMMETRY

  Differentiating sin gives cos; differentiating cos gives −sin. This is the
  expected cyclic pattern, now derived from power series instead of from the
  limit definition of the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: DIFFERENTIATING TO FIND NEW SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Power-series differentiation is often used to derive NEW series from known
ones.

EXAMPLE 10.1: SERIES FOR x/(1 − x)²

  We know:

    1/(1 − x) = Σₙ₌₀^∞ xⁿ,   |x| < 1.

  Differentiate:

    1/(1 − x)² = Σₙ₌₁^∞ n xⁿ⁻¹ = 1 + 2x + 3x² + 4x³ + ….

  Multiply by x:

    x/(1 − x)² = Σₙ₌₁^∞ n xⁿ = x + 2x² + 3x³ + 4x⁴ + ….

  This new series is used in probability (moments of the geometric
  distribution) and combinatorics.

EXAMPLE 10.2: SERIES FOR 1/(1 − x)² DIRECTLY

  From the above:

    1/(1 − x)² = 1 + 2x + 3x² + 4x³ + … = Σₙ₌₀^∞ (n + 1) xⁿ.

  (Re-indexing Σₙ₌₁^∞ n xⁿ⁻¹ gives Σₙ₌₀^∞ (n + 1) xⁿ.)

EXAMPLE 10.3: SERIES FOR 2/(1 − x)³

  Differentiate 1/(1 − x)² = Σ (n + 1) xⁿ:

    2/(1 − x)³ = Σₙ₌₁^∞ n(n + 1) xⁿ⁻¹ = 1 + 3x + 6x² + 10x³ + ….

  The coefficients 1, 3, 6, 10, … are the triangular numbers:

    n(n+1)/2.

  So 2/(1 − x)³ = Σₙ₌₀^∞ (n+1)(n+2)/2 · xⁿ = Σₙ₌₀^∞ C(n+2, 2) xⁿ.

EXAMPLE 10.4: SERIES FOR ln(1 + x) VIA DIFFERENTIATION

  We know:

    ln(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ/n,   −1 < x ≤ 1.

  Differentiate term-by-term:

    d/dx ln(1 + x) = 1/(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ⁻¹ = 1 − x + x² − x³ + ….

  This recovers the geometric series (with x replaced by −x). Consistent. ✓

EXAMPLE 10.5: SERIES FOR arctan x VIA DIFFERENTIATION

  We know arctan x = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/(2n+1).

  Differentiate:

    d/dx arctan x = 1/(1 + x²) = Σₙ₌₀^∞ (−1)ⁿ x^(2n) = 1 − x² + x⁴ − x⁶ + ….

  This recovers the geometric series (with x replaced by −x²). ✓

THE PRACTICAL VALUE

  Given a known series, differentiation gives a new series for the derivative
  of the function. This is often the fastest way to find the series for a
  function whose series is not immediately recognizable (e.g., x/(1 − x)²,
  arctan x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. REPEATED DIFFERENTIATION OF THE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Start with the geometric series:

  1/(1 − x) = Σₙ₌₀^∞ xⁿ   for |x| < 1.

DIFFERENTIATE ONCE

  1/(1 − x)² = Σₙ₌₁^∞ n xⁿ⁻¹   for |x| < 1.

DIFFERENTIATE AGAIN

  2/(1 − x)³ = Σₙ₌₂^∞ n(n − 1) xⁿ⁻²   for |x| < 1.

DIFFERENTIATE AGAIN

  6/(1 − x)⁴ = Σₙ₌₃^∞ n(n − 1)(n − 2) xⁿ⁻³   for |x| < 1.

THE GENERAL PATTERN

  After k differentiations:

    dᵏ/dxᵏ [1/(1 − x)] = k!/(1 − x)ᵏ⁺¹.

  And the corresponding power series is:

    Σₙ₌ₖ^∞ n(n − 1)···(n − k + 1) xⁿ⁻ᵏ.

THE INTERPRETATION

  The coefficient n(n − 1)···(n − k + 1) is the falling factorial, the
  number of ways to choose and arrange k distinct items from n. Multiplying
  by 1/(n − k)! gives the binomial coefficient C(n, k). So the k-th
  derivative of the geometric series encodes binomial coefficients.

  Specifically:

    k!/(1 − x)ᵏ⁺¹ = Σₙ₌ₖ^∞ n!/(n − k)! · xⁿ⁻ᵏ.

  Re-indexing (m = n − k) gives:

    k!/(1 − x)ᵏ⁺¹ = Σₘ₌₀^∞ (m + k)!/m! · xᵐ.

  Dividing by k!:

    1/(1 − x)ᵏ⁺¹ = Σₘ₌₀^∞ C(m + k, k) xᵐ.

  This is the generalized binomial series for (1 − x)^(−(k+1)), consistent
  with the Binomial Series (with exponent r = −(k + 1)).

THE IMPORTANT SPECIAL CASES

  k = 1:  1/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ.
  k = 2:  2/(1 − x)³ = Σₙ₌₀^∞ (n + 1)(n + 2) xⁿ.
  k = 3:  6/(1 − x)⁴ = Σₙ₌₀^∞ (n + 1)(n + 2)(n + 3) xⁿ.

  These series appear constantly in combinatorics and probability.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. HIGHER DERIVATIVES OF POWER SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differentiation process can be repeated. Each differentiation produces a
new power series with the same radius of convergence.

IF

  f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ,

THEN

  f'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

DIFFERENTIATE AGAIN

  f''(x) = Σₙ₌₂^∞ n(n − 1) cₙ(x − a)ⁿ⁻².

THIRD DERIVATIVE

  f'''(x) = Σₙ₌₃^∞ n(n − 1)(n − 2) cₙ(x − a)ⁿ⁻³.

IN GENERAL

  f⁽ᵏ⁾(x) = Σₙ₌ₖ^∞ n(n − 1)(n − 2)···(n − k + 1) cₙ(x − a)ⁿ⁻ᵏ.

IN FACTORIAL NOTATION

  n(n − 1)···(n − k + 1) = n!/(n − k)!.

  SO:

    f⁽ᵏ⁾(x) = Σₙ₌ₖ^∞ n!/(n − k)! · cₙ(x − a)ⁿ⁻ᵏ.

THE LOWER LIMIT OF THE SUM

  The sum starts at n = k (not n = 0), because for n < k, one of the factors
  n, n − 1, …, n − k + 1 is zero, making the coefficient zero. (Equivalently,
  the k-th derivative of (x − a)ⁿ for n < k is 0.)

THE RADIUS OF CONVERGENCE

  By repeated application of the differentiation theorem, each derivative
  series has the same radius of convergence R as the original.

THE EVALUATION AT x = a

  Setting x = a in the k-th derivative formula kills all terms except n = k
  (the others vanish because (a − a)ⁿ⁻ᵏ = 0 for n > k):

    f⁽ᵏ⁾(a) = k! · cₖ.

  Therefore:

    cₖ = f⁽ᵏ⁾(a)/k!.

  This is the Taylor-coefficient formula (Section 13).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE TAYLOR-COEFFICIENT FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is where differentiation of power series becomes especially important.
The Taylor-coefficient formula is DERIVED by differentiating the power series
repeatedly and evaluating at the center.

THE DERIVATION

  Suppose:

    f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ.

  STEP 1: Evaluate at x = a.

    f(a) = c₀.

  STEP 2: Differentiate once and evaluate at x = a.

    f'(x) = c₁ + 2 c₂(x − a) + 3 c₃(x − a)² + ….
    f'(a) = c₁.

  STEP 3: Differentiate twice and evaluate at x = a.

    f''(x) = 2 c₂ + 6 c₃(x − a) + 12 c₄(x − a)² + ….
    f''(a) = 2 c₂.

    Therefore c₂ = f''(a)/2!.

  STEP 4: Differentiate three times and evaluate at x = a.

    f'''(x) = 6 c₃ + 24 c₄(x − a) + ….
    f'''(a) = 6 c₃ = 3! c₃.

    Therefore c₃ = f'''(a)/3!.

  IN GENERAL: Differentiate k times and evaluate at x = a.

    From Section 12:
      f⁽ᵏ⁾(x) = Σₙ₌ₖ^∞ n!/(n − k)! · cₙ(x − a)ⁿ⁻ᵏ.

    Setting x = a kills all terms except n = k:
      f⁽ᵏ⁾(a) = k! cₖ.

    Therefore:
      cₖ = f⁽ᵏ⁾(a)/k!.

THE TAYLOR-COEFFICIENT FORMULA

  cₙ = f⁽ⁿ⁾(a)/n!.

SUBSTITUTING INTO THE POWER SERIES

  f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

  This is the TAYLOR SERIES of f at a (the Maclaurin series when a = 0).

THE SIGNIFICANCE

  This derivation shows that the Taylor series is not an arbitrary invention:
  it is the UNIQUE power series of the form Σ cₙ(x − a)ⁿ that equals f(x)
  near a. The coefficients are FORCED by the requirement that the power
  series match f's derivatives at a. Differentiation is the tool that
  extracts the coefficients.

THE UNIQUENESS

  If f(x) = Σ cₙ(x − a)ⁿ for all x in some interval around a, then the
  coefficients must be cₙ = f⁽ⁿ⁾(a)/n!. The derivation above proves this:
  each coefficient is obtained by differentiating enough times and evaluating
  at a. There is no freedom in the choice of coefficients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EXAMPLE: FINDING TAYLOR COEFFICIENTS FOR eˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  f(x) = eˣ.

We know (or can prove by power-series methods):

  f'(x) = eˣ,
  f''(x) = eˣ,
  …

and in fact, for every n:

  f⁽ⁿ⁾(x) = eˣ.

AT x = 0:

  f⁽ⁿ⁾(0) = e⁰ = 1.

THEREFORE, BY THE TAYLOR-COEFFICIENT FORMULA:

  cₙ = f⁽ⁿ⁾(0)/n! = 1/n!.

THUS:

  eˣ = Σₙ₌₀^∞ xⁿ/n! = 1 + x + x²/2! + x³/3! + ….

THE CONVERGENCE

  The radius of convergence of Σ xⁿ/n! is R = ∞ (by the Ratio Test:
  |aₙ₊₁/aₙ| = |x/(n+1)| → 0 for every x). So the series converges for all
  real x, and equals eˣ everywhere.

THE GENERAL LESSON

  For any function whose derivatives at the center are known (or computable),
  the Taylor-coefficient formula gives the coefficients directly. The
  differentiation step is how the formula is derived and how the uniqueness
  is proved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RADIUS OF CONVERGENCE AFTER DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM

  If:

    Σₙ₌₀^∞ cₙ(x − a)ⁿ

  has radius of convergence R, then:

    Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹

  has the SAME radius of convergence R.

IN SYMBOLS

  R_original = R_derivative.

THE GENERALIZATION

  By repeated application, the k-th derivative series:

    Σₙ₌ₖ^∞ n!/(n − k)! · cₙ(x − a)ⁿ⁻ᵏ

  also has radius of convergence R.

THE EXAMPLE

  Σₙ₌₀^∞ xⁿ has R = 1 (geometric series).

  Its derivative Σₙ₌₁^∞ n xⁿ⁻¹ also has R = 1.

  Its second derivative Σₙ₌₂^∞ n(n − 1) xⁿ⁻² also has R = 1.

  And so on.

THE CONTRAST WITH THE RATIO TEST

  When you apply the Ratio Test directly to the original series:

    L = lim |cₙ₊₁/cₙ|,    R = 1/L.

  When you apply it to the differentiated series Σ n cₙ xⁿ⁻¹:

    L' = lim |(n+1) cₙ₊₁ / (n cₙ)| = lim [(n+1)/n] · |cₙ₊₁/cₙ| = 1 · L = L.

  Since (n+1)/n → 1, the limit L' equals L, so the radius R' = 1/L' = 1/L = R.
  This is why the radius is preserved: the factor n from differentiation does
  not change the Ratio Test limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE ENDPOINT SUBTLETY: RADIUS PRESERVED, ENDPOINTS MAY CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Here is an important subtlety: the radius stays the same, but the endpoint
behavior can change.

THE EXAMPLE

  Consider the power series:

    Σₙ₌₁^∞ xⁿ/n.

  Its interval of convergence is:

    [−1, 1).

  (At x = 1, it is the harmonic series, divergent; at x = −1, it is the
  alternating harmonic series, convergent.)

  Now DIFFERENTIATE term-by-term:

    Σₙ₌₁^∞ xⁿ⁻¹.

  Rewrite (re-indexing):

    Σₙ₌₀^∞ xⁿ.

  This is the geometric series, whose interval of convergence is:

    (−1, 1).

  (At both endpoints x = ±1, the terms do not approach 0, so the series
  diverges.)

COMPARE THE TWO INTERVALS

  Original series:   [−1, 1)   (converges at x = −1, diverges at x = 1).
  Differentiated:    (−1, 1)   (diverges at BOTH endpoints).

  Same radius (R = 1), DIFFERENT endpoint behavior.

THE LESSON

  The theorem guarantees preservation of the RADIUS R, not preservation of
  the interval of convergence. The endpoint behavior must be analyzed
  separately for each series. Differentiation can (as in this example) lose
  convergence at an endpoint, and in general endpoint behavior can change in
  either direction.

THE PRACTICAL ADVICE

  When you differentiate a power series, you can immediately infer the new
  radius (same as the original), but you must re-check the endpoints
  separately (using the Alternating Series Test, p-series test, or other
  tools) to determine the full interval of convergence of the new series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WHY DOES THE RADIUS STAY THE SAME?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiation introduces factors such as:

  n,  n(n − 1),  n(n − 1)(n − 2),  …

These factors grow with n, so it is not immediately obvious that the radius
should be unchanged. But the growth is POLYNOMIAL in n, and polynomial
factors do not affect the exponential rate that determines the radius.

THE RATIO TEST ANALYSIS

  Original series: Σ cₙ xⁿ. The Ratio Test limit is:

    L = lim |cₙ₊₁/cₙ|,    R = 1/L.

  Differentiated series: Σ n cₙ xⁿ⁻¹. Re-indexing as Σ (n+1) cₙ₊₁ xⁿ, the
  Ratio Test limit is:

    L' = lim |(n+2) cₙ₊₂ / ((n+1) cₙ₊₁)| = lim [(n+2)/(n+1)] · |cₙ₊₂/cₙ₊₁|
       = 1 · L = L.

  Therefore R' = 1/L' = 1/L = R.

THE ROOT TEST ANALYSIS

  Original series: L = lim |cₙ|^(1/n), R = 1/L.

  Differentiated series: L' = lim |n cₙ|^(1/n) = lim n^(1/n) · |cₙ|^(1/n) =
  1 · L = L.

  (Using the standard limit n^(1/n) → 1.)

  Therefore R' = 1/L' = 1/L = R.

THE KEY FACT

  n^(1/n) → 1 as n → ∞.

  So multiplying the coefficients by n (or any polynomial in n) does not
  change the root-test limit or the ratio-test limit, and hence does not
  change the radius of convergence.

THE GENERAL PRINCIPLE

  The radius of convergence is determined by the EXPONENTIAL rate of growth
  (or decay) of the coefficients: |cₙ|^(1/n) → 1/R. Multiplying the
  coefficients by any polynomial in n leaves the exponential rate unchanged
  (since n^(1/n) → 1). This is why differentiation (which multiplies by n)
  preserves the radius.

  In contrast, multiplying the coefficients by an EXPONENTIAL factor aⁿ would
  change the radius (R → R/|a|). Differentiation never does this.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. CONNECTION TO DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Term-by-term differentiation of power series is the central tool in the
power-series method for solving differential equations.

THE IDEA

  Suppose we seek a solution of a differential equation of the form:

    y' = f(x, y)

  with an initial condition y(a) = y₀.

  Assume the solution has a power series:

    y(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ.

  DIFFERENTIATE:

    y'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

  SUBSTITUTE INTO THE DIFFERENTIAL EQUATION:

  The left side y' is a power series. The right side f(x, y) can often be
  expanded as a power series in (x − a) (using Taylor series for f). Equating
  coefficients of like powers of (x − a) gives recurrence relations for the
  cₙ.

  SOLVE THE RECURRENCE:

  The recurrence relations determine the coefficients cₙ from the initial
  condition c₀ = y₀. The resulting power series is the solution.

THE EXAMPLE (SIMPLEST CASE)

  Solve y' = y with y(0) = 1.

  Assume y = Σ cₙ xⁿ. Then y' = Σₙ₌₁^∞ n cₙ xⁿ⁻¹ = Σₙ₌₀^∞ (n+1) cₙ₊₁ xⁿ.

  Equating coefficients in y' = y:

    (n+1) cₙ₊₁ = cₙ   for all n ≥ 0.

  This recurrence gives cₙ₊₁ = cₙ/(n+1). With c₀ = 1:

    c₁ = 1,
    c₂ = 1/2,
    c₃ = 1/6,
    cₙ = 1/n!.

  So y = Σ xⁿ/n! = eˣ. The solution is eˣ, as expected. ✓

THE POWER OF THE METHOD

  Power-series methods solve differential equations that cannot be solved in
  closed form (e.g., Bessel's equation, Legendre's equation, Airy's equation).
  The term-by-term differentiation is the key operation that converts the
  differential equation into algebraic recurrence relations for the
  coefficients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. INTEGRATION OF POWER SERIES (THE COMPANION OPERATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The companion operation to differentiation is INTEGRATION of power series,
which is also valid term-by-term inside the radius of convergence.

THE FORMULA

  If:

    f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ,

  then an antiderivative is:

    ∫ f(x) dx = Σₙ₌₀^∞ cₙ(x − a)ⁿ⁺¹/(n + 1) + C.

  For the definite integral from a to x:

    ∫_aˣ f(t) dt = Σₙ₌₀^∞ cₙ(x − a)ⁿ⁺¹/(n + 1).

THE RADIUS

  Integration also preserves the radius of convergence: R_integral = R_original.

THE IMPORTANT EXAMPLE: ln(1 + x)

  Start with:

    1/(1 + t) = Σₙ₌₀^∞ (−1)ⁿ tⁿ   for |t| < 1.

  Integrate from 0 to x:

    ln(1 + x) = ∫₀ˣ 1/(1 + t) dt = Σₙ₌₀^∞ (−1)ⁿ xⁿ⁺¹/(n + 1)
              = Σₘ₌₁^∞ (−1)ᵐ⁻¹ xᵐ/m.

  This gives the Maclaurin series of ln(1 + x), valid for −1 < x ≤ 1
  (the endpoints require separate analysis). ✓

THE IMPORTANT EXAMPLE: arctan x

  Start with:

    1/(1 + t²) = Σₙ₌₀^∞ (−1)ⁿ t^(2n)   for |t| < 1.

  Integrate from 0 to x:

    arctan x = ∫₀ˣ 1/(1 + t²) dt = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/(2n + 1).

  Valid for −1 ≤ x ≤ 1 (endpoints checked separately). ✓

THE SYMMETRY

  Differentiation and integration are inverse operations on power series
  (within the radius of convergence). Together they generate many new series
  from a few fundamental ones (geometric series, exponential series, sine
  and cosine series).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 20.1 (GEOMETRIC SERIES DIFFERENTIATED)

  Differentiate f(x) = 1 + x + x² + x³ + ….

  f'(x) = 1 + 2x + 3x² + 4x³ + ….

  This equals 1/(1 − x)² for |x| < 1. ✓

EXAMPLE 20.2 (EXPONENTIAL SERIES DIFFERENTIATED)

  Differentiate f(x) = Σ xⁿ/n!.

  f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/n! = Σₙ₌₁^∞ xⁿ⁻¹/(n − 1)! = Σₖ₌₀^∞ xᵏ/k! = f(x). ✓

EXAMPLE 20.3 (SINE SERIES DIFFERENTIATED)

  Differentiate sin x = x − x³/3! + x⁵/5! − ….

  = 1 − x²/2! + x⁴/4! − … = cos x. ✓

EXAMPLE 20.4 (COSINE SERIES DIFFERENTIATED)

  Differentiate cos x = 1 − x²/2! + x⁴/4! − ….

  = −x + x³/3! − x⁵/5! + … = −sin x. ✓

EXAMPLE 20.5 (CENTERED AT a = 2)

  Differentiate f(x) = 3 + 4(x − 2) + 5(x − 2)² + 6(x − 2)³ + ….

  f'(x) = 4 + 10(x − 2) + 18(x − 2)² + …. ✓

EXAMPLE 20.6 (SERIES FOR 1/(1 − x)²)

  Start with 1/(1 − x) = Σ xⁿ.

  Differentiate: 1/(1 − x)² = Σₙ₌₁^∞ n xⁿ⁻¹ = Σₙ₌₀^∞ (n + 1) xⁿ. ✓

EXAMPLE 20.7 (SERIES FOR 2/(1 − x)³)

  Differentiate 1/(1 − x)² = Σ (n + 1) xⁿ:

  2/(1 − x)³ = Σₙ₌₁^∞ n(n + 1) xⁿ⁻¹ = Σₙ₌₀^∞ (n + 1)(n + 2) xⁿ. ✓

EXAMPLE 20.8 (FINDING A SERIES VIA DIFFERENTIATION)

  Find the power series for f(x) = x/(1 − x)².

  From 1/(1 − x)² = Σ (n + 1) xⁿ, multiply by x:

  x/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ⁺¹ = Σₘ₌₁^∞ m xᵐ. ✓

EXAMPLE 20.9 (LOGARITHMIC SERIES VIA DIFFERENTIATION)

  Verify that ln(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ/n.

  Differentiate: d/dx ln(1 + x) = 1/(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ⁻¹ = 1 − x +
  x² − … ✓

  (Consistent with the geometric series for 1/(1 + x).)

EXAMPLE 20.10 (HIGHER DERIVATIVES)

  Find the k-th derivative of f(x) = 1/(1 − x)².

  From 1/(1 − x) = Σ xⁿ, we have 1/(1 − x)² = Σ (n + 1) xⁿ.

  The k-th derivative is:

    dᵏ/dxᵏ [1/(1 − x)²] = Σₙ₌ₖ^∞ (n + 1) · n!/(n − k)! · xⁿ⁻ᵏ.

  This can also be computed directly from the closed form 1/(1 − x)² = (1 − x)^(−2):

    dᵏ/dxᵏ [(1 − x)^(−2)] = 2 · 3 · 4 ··· (k + 1) · (1 − x)^(−k − 2)
                           = (k + 1)!/(1 − x)ᵏ⁺².

  Both forms are consistent. ✓

EXAMPLE 20.11 (ENDPOINT BEHAVIOR CHANGE)

  Consider Σₙ₌₁^∞ xⁿ/n. Its interval of convergence is [−1, 1).

  Differentiate: Σₙ₌₁^∞ xⁿ⁻¹ = Σₙ₌₀^∞ xⁿ. Interval: (−1, 1).

  Radius preserved (R = 1), but endpoint x = 1 loses convergence. ✓

EXAMPLE 20.12 (TAYLOR COEFFICIENTS VIA DIFFERENTIATION)

  Find the Taylor coefficients of f(x) = cos x at a = 0.

  f(0) = 1, f'(0) = 0, f''(0) = −1, f'''(0) = 0, f⁽⁴⁾(0) = 1, …

  c₀ = 1, c₁ = 0, c₂ = −1/2!, c₃ = 0, c₄ = 1/4!, …

  cos x = 1 − x²/2! + x⁴/4! − …. ✓

EXAMPLE 20.13 (SOLVING A DIFFERENTIAL EQUATION)

  Solve y' = 2x · y with y(0) = 1 using power series.

  Let y = Σ cₙ xⁿ. Then y' = Σ (n + 1) cₙ₊₁ xⁿ.

  RHS: 2x · y = 2x Σ cₙ xⁿ = Σ 2 cₙ xⁿ⁺¹ = Σₙ₌₁^∞ 2 cₙ₋₁ xⁿ.

  Equating coefficients (careful with the index shift):

    n = 0:  c₁ = 0.
    n ≥ 1:  (n + 1) cₙ₊₁ = 2 cₙ₋₁.

  From the recurrence: c₁ = 0; c₂ = 2c₀/2 = 1 (with c₀ = 1); c₃ = 2c₁/3 = 0;
  c₄ = 2c₂/4 = 2/4 = 1/2; c₅ = 2c₃/5 = 0; c₆ = 2c₄/6 = 2/(6·2) = 1/6; …

  So c₂ₖ = 1/k!, c_{odd} = 0. Thus:

    y = Σₖ₌₀^∞ x^(2k)/k! = e^(x²).

  Check: d/dx e^(x²) = 2x e^(x²), and y(0) = e⁰ = 1. ✓

EXAMPLE 20.14 (POWER SERIES WITH POLYNOMIAL COEFFICIENTS)

  Differentiate f(x) = Σₙ₌₀^∞ n xⁿ.

  f'(x) = Σₙ₌₁^∞ n² xⁿ⁻¹.

  Note: the coefficient n becomes n², because differentiating n xⁿ gives
  n · n xⁿ⁻¹ = n² xⁿ⁻¹. ✓

EXAMPLE 20.15 (TERM-BY-TERM FOR A MORE COMPLICATED SERIES)

  Differentiate f(x) = Σₙ₌₀^∞ xⁿ/(2n + 1).

  f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/(2n + 1).

  (The constant term n = 0 gives derivative 0.) ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMPARISON TABLE OF COMMON DIFFERENTIATED SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of differentiating standard series.

  ORIGINAL SERIES                    DERIVATIVE SERIES
  ─────────────────────────────────  ────────────────────────────────────────
  1/(1 − x) = Σ xⁿ (|x|<1)           1/(1 − x)² = Σ (n+1) xⁿ (|x|<1)
  1/(1 − x)² = Σ (n+1) xⁿ            2/(1 − x)³ = Σ (n+1)(n+2) xⁿ
  1/(1 − x)ᵏ = Σ C(n+k−1,k−1) xⁿ     k/(1 − x)ᵏ⁺¹ = Σ ... (differentiated)
  1/(1 + x) = Σ (−1)ⁿ xⁿ             1/(1 + x)² = Σ (−1)ⁿ (n+1) xⁿ
  eˣ = Σ xⁿ/n!                       eˣ = Σ xⁿ/n! (same)
  sin x = Σ (−1)ⁿ x^(2n+1)/(2n+1)!   cos x = Σ (−1)ⁿ x^(2n)/(2n)!
  cos x = Σ (−1)ⁿ x^(2n)/(2n)!       −sin x = Σ (−1)ⁿ⁺¹ x^(2n+1)/(2n+1)!
  sinh x = Σ x^(2n+1)/(2n+1)!        cosh x = Σ x^(2n)/(2n)!
  cosh x = Σ x^(2n)/(2n)!            sinh x = Σ x^(2n+1)/(2n+1)!
  arctan x = Σ (−1)ⁿ x^(2n+1)/(2n+1) 1/(1 + x²) = Σ (−1)ⁿ x^(2n)
  ln(1 + x) = Σ (−1)ⁿ⁻¹ xⁿ/n         1/(1 + x) = Σ (−1)ⁿ xⁿ
  arcsin x = Σ C(2n,n) x^(2n+1)/...  1/√(1 − x²) = Σ C(2n,n) x^(2n)/4ⁿ

THE PATTERNS

  - Differentiating an even function (cos, cosh) gives an odd function (−sin,
    sinh); differentiating an odd function (sin, sinh) gives an even function
    (cos, cosh). This reflects the parity of derivatives.
  - Differentiating eˣ returns eˣ (its own derivative).
  - Differentiating the geometric series gives the "arithmetic" series
    Σ (n+1) xⁿ.
  - Differentiating 1/(1 + x) gives −1/(1 + x)², which corresponds to
    Σ (−1)ⁿ (n+1) xⁿ after accounting for the sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULUS AND ANALYSIS

  - Deriving the Taylor-coefficient formula cₙ = f⁽ⁿ⁾(a)/n! (Section 13).
  - Proving that the derivative of a power series is another power series
    with the same radius (Section 15).
  - Establishing the derivative formulas for elementary functions via their
    series (d/dx sin x = cos x, d/dx eˣ = eˣ, etc.).
  - Generating new series from known ones (Section 10).
  - Solving ordinary differential equations via power series (Section 18).
  - Uniform convergence and term-by-term operations in real analysis.

PROBABILITY AND STATISTICS

  - Generating functions: differentiating the probability-generating function
    of a distribution gives the moments E[X], E[X²], etc., as series.
  - Moment computations for the geometric, negative binomial, and other
    discrete distributions: the series Σ (n+1) xⁿ and Σ n(n+1) xⁿ⁻¹ appear
    directly.
  - Characteristic functions: differentiating the characteristic function
    gives moments of the distribution.
  - Tail sums: differentiating generating functions gives closed forms for
    sums of the form Σ n^k xⁿ.

PHYSICS

  - Perturbation theory and Feynman-diagram expansions: differentiating
    generating functions with respect to coupling constants gives higher-order
    terms.
  - Thermodynamics: the partition function Z(β) = Σ e^(−β Eₙ) has derivatives
    with respect to β giving the energy moments (∂Z/∂β = −Σ Eₙ e^(−βEₙ),
    etc.).
  - Quantum mechanics: the resolvent (E − H)^(−1) as a power series in E^(−1)
    is differentiated to give spectral sums.
  - Electromagnetism: differentiating the geometric-series expansions of
    potentials to get field components.

ENGINEERING

  - Signal processing: differentiating transfer functions and Fourier series.
  - Numerical methods: differentiating series expansions for error analysis.
  - Circuit analysis: differentiating power-series solutions of circuit
    differential equations.
  - Control theory: differentiating generating functions in stability
    analysis.

EVERYDAY ANALOGIES

  - Calculating the rate of change of a series-valued process: if a quantity
    is given by an infinite sum (e.g., a sum over states or events),
    differentiating the sum term-by-term gives the rate of change.
  - Differentiating a polynomial-like approximation: power-series
    differentiation is the infinite-dimensional analogue of differentiating
    a polynomial.
  - Marginal changes: in economics, differentiating total cost or revenue
    series gives marginal cost or revenue.

THE UNIFYING IDEA

  Power-series differentiation is the natural generalization of polynomial
  differentiation. Because power series have the same structural form as
  polynomials (powers of x − a with constant coefficients), the Power Rule
  applies term-by-term. The nontrivial theorem is that this operation is
  valid inside the radius of convergence a consequence of uniform
  convergence on compact subintervals. The theorem makes power series a
  complete computational toolkit: differentiate to derive new series, derive
  the Taylor-coefficient formula, prove derivative identities, and solve
  differential equations. The only caveat is that the radius is preserved
  but endpoint behavior can change, so endpoint convergence must be checked
  separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. DIFFERENTIATING WITHOUT SHIFTING THE INDEX.
     The constant term c₀ differentiates to 0, so the derivative series
     starts at n = 1 (not n = 0). Writing Σₙ₌₀^∞ n cₙ(x − a)ⁿ⁻¹ is technically
     wrong at n = 0 (the term is 0 · c₀ · (x − a)^(−1), which is undefined);
     the summation should start at n = 1.

  2. FORGETTING THE FACTOR n IN THE COEFFICIENT.
     Differentiating (x − a)ⁿ gives n(x − a)ⁿ⁻¹, NOT (x − a)ⁿ⁻¹. Missing the
     factor n produces the wrong series entirely.

  3. MIS-COMPUTING THE EXPONENT DECREASE.
     The exponent decreases by 1: (x − a)ⁿ becomes (x − a)ⁿ⁻¹. Writing
     (x − a)ⁿ (no change) or (x − a)ⁿ⁺¹ (increase) is wrong.

  4. CONFUSING THE RADIUS AND THE INTERVAL.
     The theorem guarantees the radius is preserved (R_derivative = R).
     It does NOT guarantee the interval of convergence is preserved; the
     endpoints may change. Always re-check endpoints separately.

  5. FORGETTING TO RE-INDEX WHEN SIMPLIFYING.
     When simplifying n/n! to 1/(n − 1)!, the index must shift: n from 1 to ∞
     corresponds to (n − 1) from 0 to ∞. Forgetting the re-indexing can lead
     to a series starting at the wrong index.

  6. ASSUMING TERM-BY-TERM DIFFERENTIATION IS ALWAYS VALID.
     It is valid for power series INSIDE the radius of convergence (and by
     the theorem, everywhere the series converges absolutely). It is NOT
     valid for general series of functions (counterexamples exist). For power
     series specifically, the theorem justifies the operation.

  7. DIFFERENTIATING OUTSIDE THE RADIUS OF CONVERGENCE.
     The differentiated series has the same radius, so differentiating at
     |x − a| > R is invalid (the series diverges there). The theorem is
     strictly inside |x − a| < R (and sometimes at endpoints).

  8. CONFUSING THE DERIVATIVE OF THE SERIES WITH THE SERIES OF THE DERIVATIVE.
     For power series, they are the same (inside the radius). But for general
     series of functions, d/dx Σ fₙ ≠ Σ fₙ' in general. The theorem is
     specific to power series.

  9. FORGETTING THE LINEARITY OF DIFFERENTIATION.
     Differentiation is linear: d/dx [Σ cₙ fₙ] = Σ cₙ fₙ' (for power series
     inside the radius). The constant coefficients cₙ pass through the
     differentiation unchanged.

  10. MIS-COMPUTING HIGHER DERIVATIVES.
      The k-th derivative involves the falling factorial n(n − 1)···(n − k + 1)
      = n!/(n − k)!, not n^k or n!. The falling factorial is required.

  11. FORGETTING THAT THE SUMMATION FOR THE k-TH DERIVATIVE STARTS AT n = k.
      For n < k, the k-th derivative of (x − a)ⁿ is 0, so those terms are
      absent. Writing the sum from n = 0 includes spurious zero terms (which
      are harmless but confusing); the natural starting point is n = k.

  12. MIS-EVALUATING THE k-TH DERIVATIVE AT x = a.
      At x = a, all terms with n > k vanish (because (a − a)ⁿ⁻ᵏ = 0 for
      n > k), and the n = k term gives k! cₖ. Forgetting this and trying to
      evaluate all terms gives nonsense.

  13. CONFUSING THE TAYLOR-COEFFICIENT FORMULA WITH THE TAYLOR SERIES.
      The Taylor-coefficient formula gives the coefficients cₙ = f⁽ⁿ⁾(a)/n!;
      the Taylor series is the resulting series Σ cₙ(x − a)ⁿ. They are two
      different statements.

  14. ASSUMING THAT ALL POWER SERIES ARE DIFFERENTIABLE EVERYWHERE.
      Power series are differentiable inside their radius of convergence, but
      not necessarily at the endpoints, and certainly not outside. The
      differentiability interval may be smaller than the convergence interval
      (e.g., at an endpoint where the series converges conditionally, the
      derivative may not exist as a convergent series).

  15. MIS-USING THE DIFFERENTIATED SERIES AT THE ENDPOINTS.
      If the original series converges at an endpoint but the differentiated
      series diverges there, you cannot use the differentiated series at that
      endpoint to compute the derivative. The derivative at the endpoint may
      exist (Abel's theorem can help) but the differentiated series may not
      converge.

  16. FORGETTING TO CHECK THE CONVERGENCE OF THE DIFFERENTIATED SERIES.
      The theorem guarantees the same radius, but not the same endpoint
      behavior. If you want the value of the derivative at an endpoint (e.g.,
      f'(1) for a series with R = 1), you must check that the differentiated
      series converges there.

  17. MIXING UP THE SERIES FOR f AND FOR f'.
      The series for f has coefficients cₙ; the series for f' has coefficients
      (n + 1) cₙ₊₁ (after re-indexing). Mixing them up produces wrong
      coefficients and wrong formulas.

  18. MIS-APPLYING THE CHAIN RULE FOR CENTERED SERIES.
      For (x − a)ⁿ, the derivative is n(x − a)ⁿ⁻¹ (the chain-rule factor
      d/dx(x − a) = 1). If the series were centered at 0, the derivative is
      n xⁿ⁻¹. Both are fine; just don't forget the factor 1 from the chain
      rule (which is trivial here).

  19. FORGETTING THAT THE DERIVATIVE OF A SERIES IS A SERIES WITH THE SAME
      RADIUS.
      The differentiated series is a legitimate power series with radius R;
      you can apply all the usual power-series tools (convergence, integration,
      evaluation) to it, just as to the original.

  20. CONFUSING THE DERIVATIVE OF A FUNCTION WITH THE DERIVATIVE OF ITS
      SERIES.
      For a power series f(x) = Σ cₙ(x − a)ⁿ inside the radius of convergence,
      the derivative of the function equals the derivative of the series
      (term-by-term). This is the content of the theorem. For general series
      of functions, they can differ; power series is the special case where
      they agree.

  21. MIS-COMPUTING THE DERIVATIVE OF THE GEOMETRIC SERIES.
      d/dx [1/(1 − x)] = 1/(1 − x)², NOT 1/(1 − x) or −1/(1 − x)². The
      derivative of the closed form must match the differentiated series:
      1/(1 − x)² = Σ (n+1) xⁿ, not Σ n xⁿ⁻¹ directly (they are equal after
      re-indexing).

  22. FORGETTING THAT THE DIFFERENTIATED SERIES STARTS AT n = 1.
      The differentiated series of Σₙ₌₀^∞ cₙ xⁿ is Σₙ₌₁^∞ n cₙ xⁿ⁻¹, NOT
      Σₙ₌₀^∞ n cₙ xⁿ⁻¹ (the n = 0 term is 0 · c₀ · x^(−1), which is undefined).

  23. MIS-USING THE DIFFERENTIATION THEOREM FOR SERIES WITH RADIUS R = 0.
      If the radius of convergence is R = 0 (the series converges only at the
      center), term-by-term differentiation is meaningless: the series defines
      a function only at a single point, and no derivative exists. The theorem
      requires R > 0.

  24. CONFUSING THE POWER SERIES OF eˣ WITH THE DIFFERENTIATED SERIES.
      The differentiated series of Σ xⁿ/n! is Σ xⁿ/n! (same series). This is
      not a coincidence: eˣ is its own derivative. For other functions (sin,
      cos, geometric), the differentiated series is DIFFERENT from the
      original.

  25. FORGETTING THAT THE TAYLOR-COEFFICIENT FORMULA REQUIRES THE SERIES TO
      CONVERGE TO f.
      The formula cₙ = f⁽ⁿ⁾(a)/n! is derived by assuming f(x) = Σ cₙ(x − a)ⁿ
      on an interval around a. For functions that are not analytic (whose
      Taylor series does not converge to f), the formula gives the
      coefficients of the Taylor series, which may not equal f. The
      differentiation-based derivation is valid for analytic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Differentiate f(x) = Σₙ₌₀^∞ xⁿ.
     Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹ = 1 + 2x + 3x² + …. ✓

  2. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/n!.
     Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/n! = Σₙ₌₁^∞ xⁿ⁻¹/(n−1)! = Σₖ₌₀^∞ xᵏ/k!
     = f(x). ✓

  3. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/(n + 1).
     Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/(n + 1). ✓

  4. Differentiate f(x) = 3 + 4(x − 2) + 5(x − 2)² + 6(x − 2)³.
     Solution: f'(x) = 4 + 10(x − 2) + 18(x − 2)². ✓

  5. Differentiate sin x = x − x³/3! + x⁵/5! − ….
     Solution: 1 − x²/2! + x⁴/4! − … = cos x. ✓

  6. Differentiate cos x = 1 − x²/2! + x⁴/4! − ….
     Solution: −x + x³/3! − x⁵/5! + … = −sin x. ✓

  7. Differentiate eˣ = 1 + x + x²/2! + x³/3! + ….
     Solution: 1 + x + x²/2! + … = eˣ. ✓

  8. Differentiate 1/(1 − x) = Σ xⁿ.
     Solution: 1/(1 − x)² = Σₙ₌₁^∞ n xⁿ⁻¹ = 1 + 2x + 3x² + …. ✓

  9. Differentiate 1/(1 + x) = Σ (−1)ⁿ xⁿ.
     Solution: −1/(1 + x)² = Σₙ₌₁^∞ (−1)ⁿ n xⁿ⁻¹ = −1 + 2x − 3x² + ….
     Equivalently, 1/(1 + x)² = Σₙ₌₀^∞ (−1)ⁿ (n + 1) xⁿ. ✓

  10. Differentiate 1/(1 − x)² = Σ (n + 1) xⁿ.
      Solution: 2/(1 − x)³ = Σₙ₌₁^∞ n(n + 1) xⁿ⁻¹ = 1 + 3x + 6x² + 10x³ + …. ✓

  11. Differentiate ln(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ/n.
      Solution: 1/(1 + x) = Σₙ₌₁^∞ (−1)ⁿ⁻¹ xⁿ⁻¹ = 1 − x + x² − x³ + …. ✓

  12. Differentiate arctan x = Σₙ₌₀^∞ (−1)ⁿ x^(2n+1)/(2n + 1).
      Solution: 1/(1 + x²) = Σₙ₌₀^∞ (−1)ⁿ x^(2n) = 1 − x² + x⁴ − x⁶ + …. ✓

  13. Differentiate sinh x = Σₙ₌₀^∞ x^(2n+1)/(2n + 1)!.
      Solution: cosh x = Σₙ₌₀^∞ x^(2n)/(2n)!. ✓

  14. Differentiate cosh x = Σₙ₌₀^∞ x^(2n)/(2n)!.
      Solution: sinh x = Σₙ₌₀^∞ x^(2n+1)/(2n + 1)!. ✓

  15. Differentiate f(x) = Σₙ₌₀^∞ n xⁿ.
      Solution: f'(x) = Σₙ₌₁^∞ n² xⁿ⁻¹. ✓

  16. Differentiate f(x) = Σₙ₌₁^∞ xⁿ/(n · 2ⁿ).
      Solution: f'(x) = Σₙ₌₁^∞ xⁿ⁻¹/2ⁿ. ✓

  17. Find the power series for 1/(1 − x)² by differentiating the geometric
      series.
      Solution: 1/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ. ✓

  18. Find the power series for x/(1 − x)².
      Solution: x/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ⁺¹ = Σₘ₌₁^∞ m xᵐ. ✓

  19. Find the power series for 2/(1 − x)³.
      Solution: 2/(1 − x)³ = Σₙ₌₀^∞ (n + 1)(n + 2) xⁿ. ✓

  20. Find the power series for 3x²/(1 − x)⁴ using differentiation.
      From 2/(1 − x)³ = Σ (n+1)(n+2) xⁿ, differentiate:
      6/(1 − x)⁴ = Σₙ₌₁^∞ n(n+1)(n+2) xⁿ⁻¹.
      Multiply by x²:
      6x²/(1 − x)⁴ = Σₙ₌₁^∞ n(n+1)(n+2) xⁿ⁺¹ = Σₘ₌₂^∞ (m−1)m(m+1) xᵐ.
      Therefore 3x²/(1 − x)⁴ = (1/2) Σ (m−1)m(m+1) xᵐ. ✓

  21. Differentiate f(x) = Σₙ₌₀^∞ cₙ xⁿ where cₙ = 2ⁿ.
      Solution: f'(x) = Σₙ₌₁^∞ n · 2ⁿ xⁿ⁻¹. ✓

  22. Differentiate Σₙ₌₀^∞ xⁿ/n! and show the result equals the original.
      Solution: Σₙ₌₁^∞ n xⁿ⁻¹/n! = Σₙ₌₁^∞ xⁿ⁻¹/(n−1)! = Σₖ₌₀^∞ xᵏ/k! = original. ✓

  23. Find the Taylor coefficients of f(x) = e^(2x) at 0.
      f⁽ⁿ⁾(x) = 2ⁿ e^(2x); f⁽ⁿ⁾(0) = 2ⁿ. cₙ = 2ⁿ/n!.
      So e^(2x) = Σ (2x)ⁿ/n! = Σ 2ⁿ xⁿ/n!. ✓

  24. Find the Taylor coefficients of f(x) = ln x at a = 1.
      f(1) = 0; f'(x) = 1/x → f'(1) = 1; f''(x) = −1/x² → f''(1) = −1;
      f'''(x) = 2/x³ → f'''(1) = 2. In general, f⁽ⁿ⁾(1) = (−1)ⁿ⁻¹ (n−1)! for
      n ≥ 1. cₙ = f⁽ⁿ⁾(1)/n! = (−1)ⁿ⁻¹ (n−1)!/n! = (−1)ⁿ⁻¹/n.
      So ln x = Σₙ₌₁^∞ (−1)ⁿ⁻¹ (x − 1)ⁿ/n, valid for 0 < x ≤ 2. ✓

  25. Differentiate Σₙ₌₀^∞ x^(2n) = 1/(1 − x²) (for |x| < 1).
      Solution: Σₙ₌₁^∞ 2n x^(2n−1) = 2x/(1 − x²)². ✓

  26. Differentiate 1/(1 − x²) = Σₙ₌₀^∞ x^(2n).
      Solution: 2x/(1 − x²)² = Σₙ₌₁^∞ 2n x^(2n−1) = Σₙ₌₀^∞ (2n + 2) x^(2n+1).
      ✓

  27. Find the k-th derivative of 1/(1 − x).
      Solution: k!/(1 − x)ᵏ⁺¹ = Σₙ₌ₖ^∞ n!/(n − k)! · xⁿ⁻ᵏ. ✓

  28. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/(n + 2).
      Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/(n + 2). ✓

  29. Find the power series for ln(1 + x²) using differentiation or integration.
      Differentiate ln(1 + x²): 2x/(1 + x²) = 2x Σ (−1)ⁿ x^(2n) = Σ 2(−1)ⁿ
      x^(2n+1). Integrate: ln(1 + x²) = Σ 2(−1)ⁿ x^(2n+2)/(2n + 2) = Σ
      (−1)ⁿ x^(2n+2)/(n + 1), valid for |x| < 1. ✓

  30. Find the power series for 1/√(1 − x²) via differentiation.
      We know arcsin x = Σₙ₌₀^∞ C(2n,n) x^(2n+1)/(4ⁿ (2n+1)).
      Differentiate: 1/√(1 − x²) = Σₙ₌₀^∞ C(2n,n) x^(2n)/4ⁿ.
      This matches the binomial series for (1 − x²)^(−1/2). ✓

  31. Differentiate f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ with cₙ = 1/(n + 1).
      Solution: f'(x) = Σₙ₌₁^∞ n(x − a)ⁿ⁻¹/(n + 1). ✓

  32. Differentiate Σₙ₌₀^∞ xⁿ/(n!)² (Bessel-related).
      Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/(n!)² = Σₙ₌₁^∞ xⁿ⁻¹/[n (n−1)!(n!)]
      = Σₙ₌₁^∞ xⁿ⁻¹/(n!(n−1)!) = Σₖ₌₀^∞ xᵏ/[(k+1)!(k!)]. ✓

  33. Differentiate 1/(1 − x³) = Σₙ₌₀^∞ x^(3n).
      Solution: 3x²/(1 − x³)² = Σₙ₌₁^∞ 3n x^(3n−1). ✓

  34. Differentiate Σₙ₌₀^∞ (x/2)ⁿ/n! = e^(x/2).
      Solution: Σₙ₌₁^∞ n (x/2)ⁿ⁻¹ · (1/2)/n! = (1/2) Σₙ₌₁^∞ (x/2)ⁿ⁻¹/(n−1)!
      = (1/2) e^(x/2) = (1/2) f(x). ✓

  35. Differentiate Σₙ₌₀^∞ (−1)ⁿ x^(2n)/(2n)! = cos x.
      Solution: Σₙ₌₁^∞ (−1)ⁿ 2n x^(2n−1)/(2n)! = −Σₙ₌₁^∞ (−1)ⁿ⁻¹ x^(2n−1)/(2n−1)!
      = −sin x. ✓

  36. Find the k-th derivative of eˣ = Σ xⁿ/n!.
      Solution: eˣ = Σₙ₌₀^∞ xⁿ/n! (all derivatives equal eˣ). ✓

  37. Differentiate f(x) = Σₙ₌₀^∞ x^(2n+1)/(2n + 1) (for |x| < 1).
      Solution: f'(x) = Σₙ₌₀^∞ x^(2n) = 1/(1 − x²). ✓

  38. Find the power series for arctan x using differentiation of an integral
      representation.
      arctan x = ∫₀ˣ dt/(1 + t²) = ∫₀ˣ Σ (−1)ⁿ t^(2n) dt = Σ (−1)ⁿ x^(2n+1)/(2n+1).
      ✓ (Alternatively, differentiate arctan x to get 1/(1 + x²), verify
      consistency.)

  39. Differentiate f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ with cₙ = 3ⁿ.
      Solution: f'(x) = Σₙ₌₁^∞ n · 3ⁿ (x − a)ⁿ⁻¹. ✓

  40. Find the Taylor series of f(x) = √(1 + x) at a = 0 using the
      Taylor-coefficient formula.
      f⁽ⁿ⁾(0) = (1/2)(1/2 − 1)···(1/2 − n + 1) for n ≥ 1; f(0) = 1.
      cₙ = C(1/2, n). Series: 1 + x/2 − x²/8 + x³/16 − 5x⁴/128 + …. ✓

  41. Differentiate the binomial series (1 + x)ᵣ = Σ C(r, n) xⁿ.
      Solution: r(1 + x)^(r−1) = Σₙ₌₁^∞ n C(r, n) xⁿ⁻¹. ✓

  42. Find the k-th derivative of f(x) = xⁿ at x = a.
      Solution: f⁽ᵏ⁾(a) = n!/(n − k)! · aⁿ⁻ᵏ for k ≤ n, and 0 for k > n. ✓

  43. Verify that differentiating 1/(1 + x²) gives the series for 1/(1 + x²)².
      d/dx 1/(1 + x²) = −2x/(1 + x²)². Not the same function.
      Wait, the differentiation is of the SERIES:
      d/dx Σ (−1)ⁿ x^(2n) = Σₙ₌₁^∞ 2n (−1)ⁿ x^(2n−1) = −2x + 4x³ − 6x⁵ + ….
      Is this −2x/(1 + x²)²? Check: −2x/(1 + x²)² = −2x · Σₙ₌₀^∞ (−1)ⁿ (n+1)
      x^(2n) = −2x Σ (n+1)(−1)ⁿ x^(2n) = −2x(1 − 2x² + 3x⁴ − …) = −2x + 4x³
      − 6x⁵ + …. ✓ Same. ✓

  44. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/n! at x = 0.
      Solution: f'(0) = 1 (since f'(x) = f(x) = eˣ, so f'(0) = e⁰ = 1). ✓

  45. Differentiate f(x) = Σₙ₌₀^∞ xⁿ at x = 1/2.
      Solution: f'(1/2) = Σₙ₌₁^∞ n (1/2)ⁿ⁻¹ = 1/(1 − 1/2)² = 1/(1/4) = 4. ✓

  46. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/n² at x = 1/2.
      Solution: f'(x) = Σₙ₌₁^∞ xⁿ⁻¹/n = −ln(1 − x)/x for |x| < 1 (this is
      the dilogarithm derivative). At x = 1/2: f'(1/2) = −ln(1/2)/(1/2) =
      2 ln 2. ✓

  47. Find the radius of convergence of the differentiated series of
      Σₙ₌₀^∞ xⁿ/n!.
      Solution: the original has R = ∞; the derivative also has R = ∞. ✓

  48. Find the interval of convergence of the differentiated series of
      Σₙ₌₁^∞ xⁿ/n.
      Solution: original has interval [−1, 1); the derivative is Σₙ₌₁^∞ xⁿ⁻¹
      = Σₙ₌₀^∞ xⁿ with interval (−1, 1). ✓

  49. Differentiate f(x) = Σₙ₌₀^∞ x^(2n+1)/(2n+1)² (series for a special
      function).
      Solution: f'(x) = Σₙ₌₀^∞ x^(2n)/(2n+1). ✓

  50. Differentiate f(x) = Σₙ₌₀^∞ xⁿ/(n!)³ (hypergeometric-type series).
      Solution: f'(x) = Σₙ₌₁^∞ n xⁿ⁻¹/(n!)³ = Σₙ₌₁^∞ xⁿ⁻¹/[n · (n−1)!(n!)²].
      ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POWER SERIES

    f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ.

  FIRST DERIVATIVE (TERM-BY-TERM)

    f'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

  SECOND DERIVATIVE

    f''(x) = Σₙ₌₂^∞ n(n − 1) cₙ(x − a)ⁿ⁻².

  k-TH DERIVATIVE

    f⁽ᵏ⁾(x) = Σₙ₌ₖ^∞ n!/(n − k)! · cₙ(x − a)ⁿ⁻ᵏ.

  RADIUS OF CONVERGENCE

    R_derivative = R_original.

    (The differentiated series has the same radius; endpoints may change.)

  EVALUATION AT THE CENTER

    f⁽ᵏ⁾(a) = k! cₖ.

  TAYLOR-COEFFICIENT FORMULA

    cₖ = f⁽ᵏ⁾(a)/k!.

  TAYLOR SERIES

    f(x) = Σₙ₌₀^∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

  INTEGRATION OF POWER SERIES

    ∫ f(x) dx = Σₙ₌₀^∞ cₙ(x − a)ⁿ⁺¹/(n + 1) + C.
    (R_integral = R_original.)

  STANDARD DIFFERENTIATED IDENTITIES

    1/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ              (|x| < 1)
    2/(1 − x)³ = Σₙ₌₀^∞ (n + 1)(n + 2) xⁿ       (|x| < 1)
    k!/(1 − x)ᵏ⁺¹ = Σₙ₌₀^∞ C(n + k, k) · k! · xⁿ (|x| < 1)
    d/dx eˣ = eˣ
    d/dx sin x = cos x
    d/dx cos x = −sin x
    d/dx sinh x = cosh x
    d/dx cosh x = sinh x
    d/dx ln(1 + x) = 1/(1 + x)  (|x| < 1)
    d/dx arctan x = 1/(1 + x²)  (|x| < 1)

  THE ENDPOINT WARNING

    R preserved, but endpoint convergence must be re-checked separately.

  THE JUSTIFICATION PRINCIPLE

    Term-by-term differentiation of power series is valid inside the radius
    of convergence (by uniform convergence on compact subintervals).

  THE KEY LIMIT

    n^(1/n) → 1,  (n + 1)/n → 1  (so polynomial factors do not change R).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If you have:

  f(x) = Σₙ₌₀^∞ cₙ(x − a)ⁿ,

then inside its radius of convergence:

  f'(x) = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

THE MOST IMPORTANT FACTS

  1. Differentiate term-by-term.
  2. Apply the ordinary Power Rule to each term: bring the exponent down,
     multiply the coefficient, decrease the exponent by 1.
  3. The constant term c₀ disappears (its derivative is 0), so the sum starts
     at n = 1.
  4. The differentiated series has the SAME RADIUS of convergence as the
     original.
  5. The ENDPOINTS may behave differently (convergence can be lost or gained
     at endpoints); check separately.
  6. Repeated differentiation gives higher derivatives, with the k-th
     derivative series starting at n = k.
  7. The derivatives of power series lead directly to the Taylor-coefficient
     formula cₙ = f⁽ⁿ⁾(a)/n!.
  8. Integration of power series is the companion operation (also preserves
     the radius, valid term-by-term).

THE KEY FORMULA TO REMEMBER

  d/dx [Σₙ₌₀^∞ cₙ(x − a)ⁿ] = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹.

THE STANDARD DIFFERENTIATED IDENTITIES

  1/(1 − x)² = Σₙ₌₀^∞ (n + 1) xⁿ          (differentiate 1/(1 − x))
  2/(1 − x)³ = Σₙ₌₀^∞ (n + 1)(n + 2) xⁿ   (differentiate again)
  eˣ = Σ xⁿ/n!                            (derivative of eˣ is eˣ)
  cos x = d/dx (sin x)                    (from the sine series)
  −sin x = d/dx (cos x)                   (from the cosine series)

EASY WAY TO REMEMBER

  Bring the exponent down, multiply the coefficient, then reduce the exponent
  by 1 just like the ordinary Power Rule, but do it for every term of the
  infinite series. The radius of convergence stays the same, but the endpoints
  may change. This connects directly to the Taylor-series coefficients.

THE BIG IDEA

  Power-series differentiation is the natural generalization of polynomial
  differentiation. Because power series have the same structural form as
  polynomials (powers of x − a with constant coefficients), the Power Rule
  applies term-by-term. The nontrivial theorem is that this operation is
  valid inside the radius of convergence a consequence of uniform
  convergence on compact subintervals. The theorem makes power series a
  complete computational toolkit: differentiate to derive new series, derive
  the Taylor-coefficient formula, prove derivative identities, and solve
  differential equations. The only caveat is that the radius is preserved but
  endpoint behavior can change, so endpoint convergence must be checked
  separately. Together with integration (the companion operation),
  differentiation of power series is one of the two fundamental operations
  of power-series methods in calculus and analysis.
`,
  examples: [
    "f(x) = Σ xⁿ → f'(x) = Σ n xⁿ⁻¹ = 1 + 2x + 3x² + ...",
    "f(x) = 1/(1 − x) = Σ xⁿ → f'(x) = 1/(1 − x)² = Σ (n+1) xⁿ",
    "f(x) = Σ xⁿ/n! → f'(x) = Σ xⁿ/n! = f(x)",
    "d/dx (sin x) = cos x via power series",
    "d/dx (cos x) = −sin x via power series",
    "d/dx [Σₙ₌₀^∞ cₙ(x − a)ⁿ] = Σₙ₌₁^∞ n cₙ(x − a)ⁿ⁻¹",
    "R_original = R_derivative",
    "cₙ = f⁽ⁿ⁾(a)/n! (Taylor-coefficient formula)",
    "2/(1 − x)³ = Σ (n+1)(n+2) xⁿ",
    "x/(1 − x)² = Σₘ₌₁^∞ m xᵐ",
    "d/dx ln(1 + x) = 1/(1 + x) = Σ (−1)ⁿ xⁿ",
    "d/dx arctan x = 1/(1 + x²) = Σ (−1)ⁿ x^(2n)",
    "f⁽ᵏ⁾(x) = Σₙ₌ₖ^∞ n!/(n − k)! cₙ (x − a)ⁿ⁻ᵏ",
    "f⁽ᵏ⁾(a) = k! cₖ",
    "Endpoint example: Σ xⁿ/n has interval [−1, 1); derivative Σ xⁿ⁻¹ has interval (−1, 1)",
    "Term-by-term differentiation valid inside |x − a| < R",
    "n^(1/n) → 1, so multiplying coefficients by n preserves radius",
    "Differentiation multiplies coefficient by n and decreases exponent by 1",
    "Constant term c₀ differentiates to 0, sum starts at n = 1",
    "k-th derivative sum starts at n = k",
    "The differentiated series of eˣ is eˣ itself",
    "d/dx sinh x = cosh x, d/dx cosh x = sinh x",
    "1/(1 − x)² = Σ (n+1) xⁿ (re-indexing Σ n xⁿ⁻¹)",
    "k!/(1 − x)ᵏ⁺¹ = Σₙ₌ₖ^∞ n!/(n − k)! xⁿ⁻ᵏ",
    "Term-by-term integration preserves radius",
    "∫₀ˣ 1/(1 + t) dt = ln(1 + x) = Σ (−1)ⁿ⁻¹ xⁿ/n",
    "∫₀ˣ 1/(1 + t²) dt = arctan x = Σ (−1)ⁿ x^(2n+1)/(2n+1)",
    "Power-series method: solve y' = y via y = Σ cₙ xⁿ → cₙ = 1/n! → y = eˣ",
    "Uniform convergence justifies term-by-term differentiation",
    "The Taylor-coefficient formula is derived by differentiating and evaluating at a",
    "For x^(2n+1)/(2n+1), derivative is x^(2n) (all terms)",
    "Differentiating 1/(1 − x²) = Σ x^(2n) gives 2x/(1 − x²)² = Σ 2n x^(2n−1)",
  ],
};

export default topic;