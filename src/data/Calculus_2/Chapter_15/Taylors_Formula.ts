// filename: TaylorsFormula.ts

const topic = {
  id: "taylors-formula",
  title: "Taylor's Formula",
  summary:
    "An expanded, self-contained guide to Taylor's Formula. It develops the Taylor polynomial, why it matches derivatives at the center, the factorial structure, the Lagrange remainder and error bounds, the Taylor series and Maclaurin series, the standard series for eˣ, sin x, cos x, ln(1 + x), and 1/(1 − x), the use of Taylor expansions to evaluate hard limits, the interpretation of Taylor coefficients as derivative data, the step-by-step construction method, worked examples for every case, the convergence question, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Taylor's Formula is one of the most important ideas in calculus for
approximating complicated functions using polynomials.

The central idea is:

  A sufficiently smooth function can be approximated near a particular point
  by a polynomial whose coefficients are determined by the function's
  derivatives at that point.

This is extremely useful because polynomials are much easier to evaluate,
differentiate, integrate, and analyze than many complicated functions. For
example, functions such as:

  eˣ,  sin x,  cos x,  ln x

can be represented or approximated near a chosen point using Taylor polynomials
of increasing degree, with the approximation becoming better as more terms are
included and, when the series converges, becoming exact in the limit of
infinitely many terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of the derivative and the standard derivative rules (power,
    product, quotient, chain);
  - the derivatives of the elementary functions:
      d/dx (xⁿ) = n x^(n−1),  d/dx (eˣ) = eˣ,  d/dx (ln x) = 1/x,
      d/dx (sin x) = cos x,  d/dx (cos x) = −sin x,
      d/dx (tan x) = sec²x,  d/dx (arctan x) = 1/(1 + x²);
  - higher-order derivatives: the second derivative f'', the third f''', and
    in general the n-th derivative f⁽ⁿ⁾, obtained by differentiating repeatedly;
  - factorials: n! = n(n − 1)(n − 2)···2·1, with 0! = 1, 1! = 1, 2! = 2,
    3! = 6, 4! = 24, 5! = 120;
  - the tangent-line approximation: f(x) ≈ f(a) + f'(a)(x − a) for x near a;
  - the notion of a limit and the difference between "approximation" and
    "exact value";
  - the idea of a power series and its radius of convergence (at least
    informally);
  - the fundamental limits lim_{x→0} sin x/x = 1, lim_{x→0} (eˣ − 1)/x = 1,
    lim_{x→0} ln(1 + x)/x = 1;
  - L'Hôpital's Rule (as a fallback for limits that Taylor series can also
    resolve);
  - the Mean Value Theorem (used to prove the Lagrange remainder formula).

The single most important prerequisite is fluency with REPEATED
DIFFERENTIATION. Taylor's Formula is built from the values f(a), f'(a),
f''(a), …, f⁽ⁿ⁾(a), so computing higher derivatives accurately and evaluating
them at the center a is the mechanical core of the topic.

The second most important prerequisite is familiarity with FACTORIALS and with
POLYNOMIALS in powers of (x − a). Taylor polynomials are naturally written in
the variable (x − a), not in x, and the factorial denominators are essential
for the coefficients to come out right.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA OF TAYLOR'S FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a function:

  f(x)

and we want to approximate it near a chosen center:

  x = a.

We construct a polynomial:

  Pₙ(x)

of degree at most n that behaves like f(x) near x = a.

The Taylor polynomial of degree n centered at a is:

  Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)²
          + f'''(a)/3! · (x − a)³ + … + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ

or, more compactly:

  Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

where:

  f⁽ᵏ⁾(a)

means the k-th derivative of f evaluated at x = a, and by convention
f⁽⁰⁾(a) = f(a).

THE FIRST FEW CASES

  P₀(x) = f(a)                                    (constant approximation),
  P₁(x) = f(a) + f'(a)(x − a)                     (tangent line),
  P₂(x) = P₁(x) + f''(a)/2! · (x − a)²            (quadratic),
  P₃(x) = P₂(x) + f'''(a)/3! · (x − a)³           (cubic),
  …

THE CENTRAL CLAIM

  Near x = a, f(x) ≈ Pₙ(x), and the approximation becomes exact in the limit
  of infinitely many terms (when the Taylor series converges to f).

THE TWO QUESTIONS

  Taylor's Formula answers two distinct questions:

    (1) HOW DO WE BUILD THE APPROXIMATION?  → the formula for Pₙ(x).
    (2) HOW GOOD IS THE APPROXIMATION?      → the remainder Rₙ(x).

  Sections 2–8 develop question (1); Sections 9–11 and 23 develop question (2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY DOES TAYLOR'S FORMULA WORK?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor's Formula works because we construct the polynomial so that it matches
the function's VALUE and its DERIVATIVES at the point x = a.

For a degree-n Taylor polynomial, the matching conditions are:

  Pₙ(a)    = f(a),
  Pₙ'(a)   = f'(a),
  Pₙ''(a)  = f''(a),
  Pₙ'''(a) = f'''(a),
  …
  Pₙ⁽ⁿ⁾(a) = f⁽ⁿ⁾(a).

THE DERIVATION OF THE COEFFICIENTS

  Start with an unknown polynomial in powers of (x − a):

    P(x) = c₀ + c₁(x − a) + c₂(x − a)² + c₃(x − a)³ + … + cₙ(x − a)ⁿ.

  Impose P(a) = f(a). At x = a, all terms with (x − a) vanish, so:

    c₀ = f(a).

  Differentiate P:

    P'(x) = c₁ + 2c₂(x − a) + 3c₃(x − a)² + … + n cₙ(x − a)^(n−1).

  Impose P'(a) = f'(a). At x = a, all terms with (x − a) vanish:

    c₁ = f'(a).

  Differentiate again:

    P''(x) = 2c₂ + 6c₃(x − a) + … + n(n − 1) cₙ(x − a)^(n−2).

  Impose P''(a) = f''(a). At x = a:

    2c₂ = f''(a),  so  c₂ = f''(a)/2 = f''(a)/2!.

  Continue: the k-th derivative of P at a is k! cₖ, so:

    cₖ = f⁽ᵏ⁾(a)/k!.

  This is EXACTLY the Taylor coefficient formula. ∎

THE FACTORIAL ARISES FROM REPEATED DIFFERENTIATION

  When you differentiate (x − a)ᵏ k times, you get k!. That is why the
  factorial denominator appears: it cancels the k! that comes out of
  differentiating, leaving exactly f⁽ᵏ⁾(a) as the k-th derivative of P at a.

THE MEANING OF THE MATCHING

  - Pₙ(a) = f(a): the polynomial passes through the point (a, f(a)).
  - Pₙ'(a) = f'(a): the polynomial has the same slope as f at a (same
    tangent line).
  - Pₙ''(a) = f''(a): the polynomial has the same curvature as f at a.
  - In general, Pₙ⁽ᵏ⁾(a) = f⁽ᵏ⁾(a): the polynomial captures the k-th order
    local behavior of f at a.

  Matching more derivatives captures more of f's local structure; this is why
  higher-degree polynomials generally give better approximations near a.

WHY THE APPROXIMATION IS LOCAL

  Taylor's Formula is a LOCAL statement: it says f and Pₙ agree to order n at
  the single point a. Far from a, the approximation can be poor the error
  depends on (x − a)^(n+1), so it grows as x moves away from a (Section 18
  and Section 23).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. UNDERSTANDING THE TERMS OF THE TAYLOR POLYNOMIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the degree-3 Taylor polynomial:

  P₃(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³.

Each term has a specific geometric and analytic purpose.

CONSTANT TERM: f(a)

  Gives the function's value at a. It is the zeroth-order approximation:
  the best constant approximation to f near a (in the sense of matching at a).

LINEAR TERM: f'(a)(x − a)

  Incorporates the slope at a. Combined with the constant term, it gives the
  TANGENT-LINE approximation:

    P₁(x) = f(a) + f'(a)(x − a).

  This is the best linear approximation to f near a.

QUADRATIC TERM: f''(a)/2! · (x − a)²

  Incorporates the curvature at a. The factor 1/2! = 1/2 ensures that the
  second derivative of the quadratic term equals f''(a).

  The resulting P₂ is the best quadratic approximation to f near a.

CUBIC TERM: f'''(a)/3! · (x − a)³

  Incorporates the third-order behavior (the rate of change of curvature).
  The factor 1/3! = 1/6 ensures the third derivative matches f'''(a).

HIGHER TERMS

  Each higher term f⁽ᵏ⁾(a)/k! · (x − a)ᵏ adds a correction of order (x − a)ᵏ
  near a, refining the approximation to that order.

THE HIERARCHY OF APPROXIMATIONS

  P₀ = value at a
  P₁ = value + slope
  P₂ = value + slope + curvature
  P₃ = value + slope + curvature + third-order
  …

  Each degree adds one more layer of local information.

THE ORDER-OF-MAGNITUDE HIERARCHY

  Near x = a, the terms of the Taylor polynomial are of increasing order:

    (x − a)¹  is the dominant deviation from f(a),
    (x − a)²  is the next correction (quadratic),
    (x − a)³  is the next (cubic),
    …

  For small |x − a|, each successive term is much smaller than the previous
  one (since |x − a| < 1 typically), which is why higher-order corrections
  are usually small unless the derivative f⁽ᵏ⁾(a) is very large.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE FACTORIAL IN TAYLOR'S FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You will notice the factorials:

  2!,  3!,  4!,  …

RECALL

  2! = 2(1) = 2,
  3! = 3(2)(1) = 6,
  4! = 4(3)(2)(1) = 24,
  5! = 120,
  6! = 720,
  10! = 3,628,800.

In general:

  n! = n(n − 1)(n − 2)···2·1,

with the convention:

  0! = 1.

WHY THE FACTORIAL IS ESSENTIAL

  The factorial appears naturally when differentiating powers (x − a)ᵏ:

    d/dx (x − a)ᵏ  = k(x − a)^(k−1),
    d²/dx² (x − a)ᵏ = k(k − 1)(x − a)^(k−2),
    …
    dᵏ/dxᵏ (x − a)ᵏ = k!.

  So the k-th derivative of the term cₖ(x − a)ᵏ at x = a is k! cₖ.
  To make this equal f⁽ᵏ⁾(a), we must set cₖ = f⁽ᵏ⁾(a)/k!.

  The factorial denominator is therefore not an arbitrary choice; it is forced
  by the differentiation rule for powers.

THE RAPID GROWTH OF FACTORIALS

  Factorials grow very rapidly:

    5! = 120,
    10! = 3,628,800,
    15! = 1,307,674,368,000.

  This rapid growth is why Taylor approximations can be extremely accurate
  even with modest degree: the denominator k! makes the k-th coefficient tiny
  for large k.

  EXAMPLE: for eˣ centered at 0, the coefficient of x^10 is 1/10! ≈
  2.76 × 10^(−7). The term x^10/10! is negligible for |x| ≤ 1 compared with
  the earlier terms, so a modest-degree Taylor polynomial already gives high
  accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TAYLOR POLYNOMIAL OF DEGREE 1: THE TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For n = 1:

  P₁(x) = f(a) + f'(a)(x − a).

This is EXACTLY the equation of the tangent line to y = f(x) at x = a.

THEREFORE

  The first-degree Taylor polynomial is the tangent-line approximation.

EXAMPLE: √x CENTERED AT 4

  Let f(x) = √x. Then:

    f(a) = √4 = 2,
    f'(x) = 1/(2√x),
    f'(4) = 1/(2·2) = 1/4.

  Therefore:

    P₁(x) = 2 + (1/4)(x − 4).

  So near x = 4:

    √x ≈ 2 + (1/4)(x − 4).

  CHECK at x = 4.1:

    P₁(4.1) = 2 + (1/4)(0.1) = 2 + 0.025 = 2.025.

    Actual √4.1 ≈ 2.0248457. The approximation is off by about 1.5 × 10^(−4),
    which is small relative to the value.

  CHECK at x = 4.5 (further from center):

    P₁(4.5) = 2 + (1/4)(0.5) = 2 + 0.125 = 2.125.

    Actual √4.5 ≈ 2.1213203. The error is about 3.7 × 10^(−3), larger because
    we moved farther from the center.

  This illustrates the LOCAL nature of the approximation (Section 18).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. TAYLOR POLYNOMIAL OF DEGREE 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For n = 2:

  P₂(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)².

This includes information about the function's CURVATURE, i.e., the sign and
magnitude of the second derivative at a.

EXAMPLE: eˣ CENTERED AT 0

  Let f(x) = eˣ and a = 0.

    f(0) = 1,
    f'(x) = eˣ  →  f'(0) = 1,
    f''(x) = eˣ →  f''(0) = 1.

  Therefore:

    P₂(x) = 1 + x + x²/2! = 1 + x + x²/2.

  So near x = 0:

    eˣ ≈ 1 + x + x²/2.

  CHECK at x = 0.1:

    P₂(0.1) = 1 + 0.1 + 0.005 = 1.105.

    Actual e^0.1 ≈ 1.1051702. The error is about 1.7 × 10^(−4).

  CHECK at x = 0.5:

    P₂(0.5) = 1 + 0.5 + 0.125 = 1.625.

    Actual e^0.5 ≈ 1.6487213. The error is about 2.4 × 10^(−2).

  CHECK at x = −0.5:

    P₂(−0.5) = 1 − 0.5 + 0.125 = 0.625.

    Actual e^(−0.5) ≈ 0.6065307. The error is about 1.8 × 10^(−2).

  The approximation is much better near 0 (the center) than farther away, and
  it is symmetric around 0 for eˣ up to the appropriate order.

WHY THE CURVATURE MATTERS

  The quadratic term f''(a)/2 · (x − a)² captures how the function bends near
  a. A function with positive curvature (f''(a) > 0, like eˣ at 0) curves
  upward, and the quadratic term makes the approximation curve upward too.
  This is why P₂ is more accurate than P₁ for curved functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. TAYLOR POLYNOMIAL OF DEGREE 3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For n = 3:

  P₃(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³.

This adds the third-order correction, capturing the rate of change of curvature.

EXAMPLE: eˣ CENTERED AT 0

  Every derivative of eˣ is eˣ, so at a = 0:

    f(0) = f'(0) = f''(0) = f'''(0) = 1.

  Therefore:

    P₃(x) = 1 + x + x²/2 + x³/6.

  CHECK at x = 0.1:

    P₃(0.1) = 1 + 0.1 + 0.005 + 0.0001667 = 1.1051667.

    Actual e^0.1 ≈ 1.1051702. The error is about 3.5 × 10^(−6) substantially
    better than the degree-2 error (1.7 × 10^(−4)).

  CHECK at x = 0.5:

    P₃(0.5) = 1 + 0.5 + 0.125 + 0.020833 = 1.645833.

    Actual e^0.5 ≈ 1.6487213. The error is about 2.9 × 10^(−3) an order of
    magnitude better than the degree-2 error (2.4 × 10^(−2)).

  This illustrates the improvement from adding a term: each extra degree
  typically reduces the error by a factor of order |x − a|.

THE PATTERN FOR eˣ

  Pₙ(x) = Σ_{k=0}ⁿ xᵏ/k!.

  The error from truncating at degree n is of order x^(n+1)/(n+1)! for small x.
  Since factorials grow rapidly, the error shrinks quickly as n increases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. TAYLOR POLYNOMIAL OF DEGREE n
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general formula is:

  Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

or expanded:

  Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)²
          + f'''(a)/3! · (x − a)³ + … + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

The number n determines the degree of the polynomial (at most n, and exactly n
if f⁽ⁿ⁾(a) ≠ 0).

THE INDEXING CONVENTION

  - The sum runs from k = 0 to k = n, giving n + 1 terms in total (counting the
    constant term as k = 0).
  - The k = 0 term is f(a) (with 0! = 1).
  - The k = 1 term is f'(a)(x − a).
  - The k = n term is f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

THE DEGREE OF THE POLYNOMIAL

  Pₙ has degree at most n. It has degree exactly n if f⁽ⁿ⁾(a) ≠ 0. If
  f⁽ⁿ⁾(a) = 0, the polynomial may have lower degree (for example, the degree-2
  Taylor polynomial of sin x at 0 is P₂(x) = x, of degree 1, because
  f''(0) = −sin 0 = 0).

THE SUMMATION NOTATION

  The sigma notation:

    Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

  is compact and generalizes cleanly to the infinite series (Section 13). The
  expanded form is useful for hand computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. TAYLOR'S FORMULA WITH REMAINDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor polynomial gives an approximation, but we also need to understand
the error. Taylor's Formula can be written as:

  f(x) = Pₙ(x) + Rₙ(x)

where:

  Rₙ(x)

is called the REMAINDER (or error term). Thus:

  FUNCTION  =  TAYLOR POLYNOMIAL  +  ERROR.

This is extremely important when we want to know how accurate an approximation
is.

THE INTERPRETATION

  - Pₙ(x) is computable (it is a polynomial).
  - Rₙ(x) is not directly computable (it depends on f beyond its n-th
    derivative), but it can often be BOUNDED.
  - If |Rₙ(x)| is small, then Pₙ(x) is a good approximation to f(x).
  - The remainder formula gives a quantitative handle on the error.

THE BIG PICTURE

  Taylor's Formula is not merely an approximation; it is an EXACT IDENTITY:

    f(x) = Pₙ(x) + Rₙ(x)

  for every x in the domain where f is sufficiently differentiable. The
  approximation comes from DROPPING Rₙ(x); the error is precisely Rₙ(x).

  So the accuracy question reduces to: how large can Rₙ(x) be?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE LAGRANGE FORM OF THE REMAINDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most common forms of the remainder is the LAGRANGE remainder:

  Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

for some number c STRICTLY BETWEEN a and x.

THEREFORE

  f(x) = Pₙ(x) + f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

for some c between a and x.

THE STATEMENT IN PLAIN ENGLISH

  The error after n terms is exactly the (n+1)-th derivative at some
  intermediate point c, divided by (n+1)!, times (x − a)ⁿ⁺¹. The point c is
  unknown, but it lies between a and x; in practice we bound |f⁽ⁿ⁺¹⁾(c)| by its
  maximum possible value on the interval between a and x.

WHY IT IS TRUE (SKETCH)

  The Lagrange remainder is a consequence of the Mean Value Theorem applied
  repeatedly (or of Rolle's Theorem applied to a carefully constructed
  auxiliary function). The intuition: the error after matching n derivatives
  must be controlled by the NEXT derivative the (n+1)-th integrated across
  the interval from a to x. The Lagrange form packages that integral into a
  single evaluation at an intermediate point.

THE ERROR BOUND

  If we can find a number M such that:

    |f⁽ⁿ⁺¹⁾(c)| ≤ M    for all c between a and x,

  then:

    |Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹.

  This gives a practical error bound: compute the maximum of the (n+1)-th
  derivative on the interval, then bound the remainder.

THE DEPENDENCE ON (x − a)ⁿ⁺¹

  The factor (x − a)ⁿ⁺¹ shows that the error shrinks rapidly as x approaches a:
  if |x − a| < 1, higher powers (x − a)ⁿ⁺¹ are much smaller than (x − a). This
  is why Taylor polynomials are most accurate near their center.

THE DEPENDENCE ON (n + 1)!

  The factorial denominator makes the error small for large n. Together with
  the rapid growth of factorials (Section 4), this is why modest-degree Taylor
  polynomials can achieve high accuracy.

ALTERNATIVE FORMS OF THE REMAINDER

  Besides the Lagrange form, other forms exist:

  - CAUCHY REMAINDER: Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n!) · (x − c)ⁿ · (x − a), for some c
    between a and x.
  - INTEGRAL REMAINDER: Rₙ(x) = (1/n!) ∫ₐˣ f⁽ⁿ⁺¹⁾(t)(x − t)ⁿ dt.

  The Lagrange form is the most common in elementary treatments; the integral
  form is the most general.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE: APPROXIMATING e^0.1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we want to approximate e^0.1 using a Taylor polynomial centered at 0.

THE SERIES

  eˣ = 1 + x + x²/2! + x³/3! + x⁴/4! + …

THE DEGREE-3 POLYNOMIAL

  P₃(x) = 1 + x + x²/2 + x³/6.

SUBSTITUTE x = 0.1

  P₃(0.1) = 1 + 0.1 + 0.01/2 + 0.001/6
          = 1 + 0.1 + 0.005 + 0.00016667
          = 1.10516667.

ACTUAL VALUE

  e^0.1 ≈ 1.10517019.

ERROR

  |e^0.1 − P₃(0.1)| ≈ |1.10517019 − 1.10516667| ≈ 3.5 × 10^(−6).

BOUNDING THE ERROR WITH LAGRANGE

  The degree-3 remainder is:

    R₃(0.1) = e^c/4! · (0.1)⁴    for some c ∈ (0, 0.1).

  Since e^c ≤ e^0.1 < 1.11 on (0, 0.1), we get:

    |R₃(0.1)| ≤ 1.11/24 · (0.1)⁴ = 1.11/24 · 10^(−4) ≈ 4.6 × 10^(−6).

  The actual error 3.5 × 10^(−6) is consistent with this bound. ✓

THE LESSON

  The Lagrange remainder provides a rigorous upper bound on the error, and
  the bound is usually close to the actual error (within a small factor).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WHY DOES INCREASING THE DEGREE IMPROVE THE APPROXIMATION?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have:

  P₁(x), P₂(x), P₃(x), P₄(x), …

As we add more terms, the polynomial generally captures more of the function's
local behavior.

THE SUCCESSIVE APPROXIMATIONS FOR eˣ NEAR 0

  P₁(x) = 1 + x
  P₂(x) = 1 + x + x²/2
  P₃(x) = 1 + x + x²/2 + x³/6
  P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24
  …

Near x = 0, these increasingly approximate eˣ.

THE ERROR REDUCTION FACTOR

  Each added term contributes an error of order (x − a)ⁿ⁺¹/(n + 1)! times a
  derivative value. Moving from degree n to degree n + 1 multiplies the error
  bound by roughly:

    |x − a| · M_{n+2}/M_{n+1} / (n + 2).

  For small |x − a|, this ratio is typically much less than 1, so each added
  term reduces the error substantially and, in the limit of all terms, the
  error goes to zero (when the Taylor series converges to f).

THE CONVERGENCE QUESTION

  For "nice" functions (eˣ, sin x, cos x, ln(1 + x) for |x| < 1, etc.), the
  Taylor series converges to f on its interval of convergence. For such
  functions, the Taylor polynomials approach f arbitrarily closely as n → ∞.

  But convergence is NOT automatic. Some functions have Taylor series that
  fail to converge to f (or converge only at the center). This is a more
  advanced topic; for the standard functions in this guide, the series
  converges to the function on the appropriate interval.

A PRACTICAL RULE

  If the error bound from the Lagrange remainder is small (say below a desired
  tolerance), the Taylor polynomial is accurate enough. Increasing n reduces
  the bound. In practice, one chooses n so that the bound is below the desired
  tolerance.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If we allow the degree n to continue indefinitely, we obtain the TAYLOR SERIES:

  f(x) = Σ_{n=0}∞ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ

when the series converges to the function.

EXPANDED

  f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + f'''(a)/3! · (x − a)³
         + …

THE DISTINCTION

  - A TAYLOR POLYNOMIAL uses finitely many terms (degree n).
  - A TAYLOR SERIES uses infinitely many terms.

THE RELATIONSHIP

  The Taylor series is the limit of the Taylor polynomials as n → ∞:

    f(x) = lim_{n→∞} Pₙ(x)

  provided the limit exists and equals f(x) on the interval of convergence.

THE CONVERGENCE QUESTION

  A Taylor series is only useful if it converges to f(x). For the standard
  functions (eˣ, sin x, cos x, ln(1 + x), etc.), the convergence interval is
  known:

    eˣ:  converges for all x.
    sin x: converges for all x.
    cos x: converges for all x.
    1/(1 − x): converges for |x| < 1.
    ln(1 + x): converges for −1 < x ≤ 1.

  These intervals are worth remembering (Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. MACLAURIN SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A special case of Taylor's Formula occurs when:

  a = 0.

This is called a MACLAURIN SERIES (or Maclaurin polynomial).

The formula becomes:

  f(x) = f(0) + f'(0)x + f''(0)/2! · x² + f'''(0)/3! · x³ + …

or:

  f(x) = Σ_{n=0}∞ f⁽ⁿ⁾(0)/n! · xⁿ.

WHY MACLAURIN IS SPECIAL

  - The center is the origin (0), which is the simplest possible center.
  - Most standard series are quoted as Maclaurin series (eˣ, sin x, cos x,
    ln(1 + x), etc.).
  - Series centered at 0 are often called "power series" in x.

WHEN TO USE MACLAURIN VS. GENERAL TAYLOR

  - If the problem centers at 0 (or the natural center is 0), use Maclaurin.
  - If the problem centers at a ≠ 0 (like ln x at a = 1), use the general
    Taylor formula with (x − a) in place of x.

THE CONVERSION TRICK

  Sometimes a Maclaurin series can be adapted to a different center by
  substituting u = x − a. For example:

    eˣ centered at a:  eˣ = eᵃ · e^(x − a) = eᵃ Σ_{k=0}∞ (x − a)ᵏ/k!.

  This uses the fact that eˣ = eᵃ · e^(x − a), and the Maclaurin series of eᵘ
  is known.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. IMPORTANT MACLAURIN SERIES TO MEMORIZE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several functions have especially important Taylor/Maclaurin series.

EXPONENTIAL FUNCTION

  eˣ = 1 + x + x²/2! + x³/3! + x⁴/4! + …
     = Σ_{n=0}∞ xⁿ/n!

  CONVERGES FOR ALL x ∈ ℝ.

SINE FUNCTION

  sin x = x − x³/3! + x⁵/5! − x⁷/7! + …
        = Σ_{n=0}∞ (−1)ⁿ x^(2n+1)/(2n+1)!

  CONVERGES FOR ALL x ∈ ℝ.

COSINE FUNCTION

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + …
        = Σ_{n=0}∞ (−1)ⁿ x^(2n)/(2n)!

  CONVERGES FOR ALL x ∈ ℝ.

GEOMETRIC-TYPE SERIES

  For |x| < 1:

    1/(1 − x) = 1 + x + x² + x³ + …
              = Σ_{n=0}∞ xⁿ

  CONVERGES FOR |x| < 1.

  More generally, for |x| < 1:

    1/(1 + x) = 1 − x + x² − x³ + …
              = Σ_{n=0}∞ (−1)ⁿ xⁿ

NATURAL LOGARITHM

  For −1 < x ≤ 1:

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …
              = Σ_{n=1}∞ (−1)^(n−1) xⁿ/n

  CONVERGES FOR −1 < x ≤ 1.

BINOMIAL SERIES (GENERAL)

  For |x| < 1 and any real α:

    (1 + x)^α = 1 + αx + α(α − 1)/2! · x² + α(α − 1)(α − 2)/3! · x³ + …
              = Σ_{n=0}∞ C(α, n) xⁿ

  where C(α, n) = α(α − 1)(α − 2)···(α − n + 1)/n! is the generalized binomial
  coefficient.

  CONVERGES FOR |x| < 1.

  SPECIAL CASES:
    √(1 + x) = 1 + x/2 − x²/8 + x³/16 − …,      |x| < 1.
    1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + …,  |x| < 1.

THE PATTERN

  These series arise repeatedly in calculus and physics. Memorizing them allows
  you to evaluate many hard limits and integrals without extensive computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. TAYLOR POLYNOMIAL FOR sin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's derive the Taylor polynomial of sin x around 0.

DERIVATIVES OF sin x

  f(x) = sin x
  f'(x) = cos x
  f''(x) = −sin x
  f'''(x) = −cos x
  f⁽⁴⁾(x) = sin x  (cycle repeats every 4)

EVALUATE AT x = 0

  f(0) = sin 0 = 0,
  f'(0) = cos 0 = 1,
  f''(0) = −sin 0 = 0,
  f'''(0) = −cos 0 = −1,
  f⁽⁴⁾(0) = sin 0 = 0,
  f⁽⁵⁾(0) = cos 0 = 1,
  f⁽⁶⁾(0) = −sin 0 = 0,
  f⁽⁷⁾(0) = −cos 0 = −1,
  …

THE NONZERO COEFFICIENTS

  Only ODD derivatives are nonzero at 0:
    f⁽¹⁾(0) = 1,   f⁽³⁾(0) = −1,   f⁽⁵⁾(0) = 1,   f⁽⁷⁾(0) = −1, …

THE DEGREE-3 POLYNOMIAL

  P₃(x) = 0 + 1·x + 0/2!·x² + (−1)/3!·x³ = x − x³/6.

THE DEGREE-5 POLYNOMIAL

  P₅(x) = x − x³/6 + x⁵/120.

THE DEGREE-7 POLYNOMIAL

  P₇(x) = x − x³/6 + x⁵/120 − x⁷/5040.

THE GENERAL PATTERN

  sin x = x − x³/3! + x⁵/5! − x⁷/7! + …
        = Σ_{n=0}∞ (−1)ⁿ x^(2n+1)/(2n+1)!.

THE ALTERNATION

  The signs alternate (+, −, +, −, …), which reflects the cyclic sign changes
  in the derivatives of sin x.

THE SYMMETRY

  sin x is an ODD function (sin(−x) = −sin x), so only odd powers of x appear
  in its Maclaurin series. This is a useful check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. TAYLOR POLYNOMIAL FOR cos x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's derive the Taylor polynomial of cos x around 0.

DERIVATIVES OF cos x

  f(x) = cos x
  f'(x) = −sin x
  f''(x) = −cos x
  f'''(x) = sin x
  f⁽⁴⁾(x) = cos x  (cycle repeats every 4)

EVALUATE AT x = 0

  f(0) = cos 0 = 1,
  f'(0) = −sin 0 = 0,
  f''(0) = −cos 0 = −1,
  f'''(0) = sin 0 = 0,
  f⁽⁴⁾(0) = cos 0 = 1,
  f⁽⁵⁾(0) = 0,
  f⁽⁶⁾(0) = −1,
  …

THE NONZERO COEFFICIENTS

  Only EVEN derivatives are nonzero at 0:
    f⁽⁰⁾(0) = 1,   f⁽²⁾(0) = −1,   f⁽⁴⁾(0) = 1,   f⁽⁶⁾(0) = −1, …

THE DEGREE-2 POLYNOMIAL

  P₂(x) = 1 + 0·x + (−1)/2!·x² = 1 − x²/2.

THE DEGREE-4 POLYNOMIAL

  P₄(x) = 1 − x²/2 + x⁴/24.

THE DEGREE-6 POLYNOMIAL

  P₆(x) = 1 − x²/2 + x⁴/24 − x⁶/720.

THE GENERAL PATTERN

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + …
        = Σ_{n=0}∞ (−1)ⁿ x^(2n)/(2n)!.

THE SYMMETRY

  cos x is an EVEN function (cos(−x) = cos x), so only even powers of x appear
  in its Maclaurin series. This is a useful check.

THE RELATIONSHIP TO sin x

  The cos series is the term-by-term derivative of the sin series:

    d/dx (x − x³/6 + x⁵/120 − …) = 1 − x²/2 + x⁴/24 − … = cos x. ✓

  This is a general phenomenon: the derivative of a Taylor series (within its
  interval of convergence) is the Taylor series of the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. TAYLOR'S FORMULA AND LOCAL APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor's Formula is particularly useful when x is CLOSE to the center a.

THE LOCAL NATURE OF THE APPROXIMATION

  For example, if the polynomial is centered at:

    a = 0,

  then the approximation is generally most useful for values of x near 0.

  If the polynomial is centered at:

    a = 5,

  then the approximation is generally best near x = 5.

WHY THE CENTER MATTERS

  The error term has the factor (x − a)ⁿ⁺¹. When x is close to a, this factor
  is small, so the error is small. When x is far from a, the factor is large,
  so the error grows.

THE RULE OF THUMB

  - Use a center close to the point of interest.
  - The closer x is to a, the fewer terms are needed for a given accuracy.
  - For x far from a, many terms may be needed, and the series may even
    diverge (if outside the radius of convergence).

EXAMPLE: APPROXIMATING √(4.1)

  To approximate √4.1, center the Taylor polynomial at a = 4 (the nearest
  perfect square):

    √x ≈ 2 + (1/4)(x − 4) − (1/64)(x − 4)² + …

  At x = 4.1, (x − 4) = 0.1 is small, so the approximation is very accurate.

  If instead we centered at a = 0, the Taylor polynomial of √x at 0 does not
  exist (√x is not differentiable at 0), so we cannot use a center of 0 here.

EXAMPLE: APPROXIMATING ln(1.02)

  To approximate ln(1.02), use the Maclaurin series of ln(1 + x) with x = 0.02:

    ln(1 + x) = x − x²/2 + x³/3 − …

  At x = 0.02, the first two terms give 0.02 − 0.0002 = 0.0198, which is
  accurate to about 10^(−6). ✓

THE PRACTICAL CHOICE OF CENTER

  In applications, the center is often chosen at a point where:
    - the function is easy to evaluate (f(a), f'(a), … are simple);
    - the point of interest x is nearby.

  For example, √4.1 uses a = 4 (a perfect square), and ln(1.02) uses a = 1
  (where ln 1 = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. TAYLOR APPROXIMATION AROUND A POINT OTHER THAN ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider f(x) = ln x centered at a = 1.

DERIVATIVES

  f(x) = ln x,
  f'(x) = 1/x,
  f''(x) = −1/x²,
  f'''(x) = 2/x³,
  f⁽⁴⁾(x) = −6/x⁴,
  …

EVALUATE AT x = 1

  f(1) = ln 1 = 0,
  f'(1) = 1,
  f''(1) = −1,
  f'''(1) = 2,
  f⁽⁴⁾(1) = −6,
  …

THE GENERAL PATTERN

  f⁽ᵏ⁾(x) = (−1)^(k−1) (k − 1)!/xᵏ    for k ≥ 1.

  At x = 1:  f⁽ᵏ⁾(1) = (−1)^(k−1) (k − 1)!.

THE TAYLOR COEFFICIENTS

  cₖ = f⁽ᵏ⁾(1)/k! = (−1)^(k−1) (k − 1)!/k! = (−1)^(k−1)/k    for k ≥ 1.

THE DEGREE-3 POLYNOMIAL

  P₃(x) = 0 + 1·(x − 1) + (−1)/2!·(x − 1)² + 2/3!·(x − 1)³
        = (x − 1) − (x − 1)²/2 + (x − 1)³/3.

THE GENERAL SERIES

  ln x = (x − 1) − (x − 1)²/2 + (x − 1)³/3 − (x − 1)⁴/4 + …
        = Σ_{k=1}∞ (−1)^(k−1) (x − 1)ᵏ/k.

  This converges for 0 < x ≤ 2.

CONNECTION TO THE MACLAURIN SERIES OF ln(1 + x)

  Substituting u = x − 1 (so x = 1 + u):

    ln(1 + u) = u − u²/2 + u³/3 − …,

  which is exactly the Maclaurin series of ln(1 + u). The two series are the
  same, just written in different variables. ✓

THE LESSON

  Taylor polynomials centered at a ≠ 0 are written in powers of (x − a), not
  in powers of x. This makes the local nature of the approximation explicit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. TAYLOR'S FORMULA AND NUMERICAL APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the biggest applications is calculating values that may be difficult to
evaluate directly.

EXAMPLES

  √(4.1)    can be approximated using a Taylor polynomial centered at 4.
  e^0.05    can be approximated using the Maclaurin series of eˣ.
  sin(0.1)  can be approximated using the Maclaurin series of sin x.
  cos(0.2)  can be approximated using the Maclaurin series of cos x.
  ln(1.02)  can be approximated using the Maclaurin series of ln(1 + x).
  ∛(8.1)    can be approximated using a Taylor polynomial centered at 8.

THE PROCEDURE

  STEP 1: Choose the center a near the point of interest.
  STEP 2: Compute f(a), f'(a), …, f⁽ⁿ⁾(a).
  STEP 3: Build Pₙ(x) = Σ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.
  STEP 4: Evaluate Pₙ at the target x.
  STEP 5: Bound the error with the Lagrange remainder if accuracy matters.

WORKED EXAMPLE: APPROXIMATE √(4.1) USING A DEGREE-2 POLYNOMIAL

  Center a = 4, f(x) = √x = x^(1/2).

    f(4) = 2,
    f'(x) = (1/2) x^(−1/2) → f'(4) = 1/4,
    f''(x) = −(1/4) x^(−3/2) → f''(4) = −1/32.

  P₂(x) = 2 + (1/4)(x − 4) − (1/32)(x − 4)².

  At x = 4.1:  x − 4 = 0.1, so:

    P₂(4.1) = 2 + (1/4)(0.1) − (1/32)(0.01)
            = 2 + 0.025 − 0.0003125
            = 2.0246875.

  Actual √4.1 ≈ 2.0248457. Error ≈ 1.6 × 10^(−4).

  ERROR BOUND (Lagrange):

    R₂(4.1) = f'''(c)/3! · (0.1)³   for some c ∈ (4, 4.1).

    f'''(x) = (3/8) x^(−5/2). On (4, 4.1), |f'''(c)| ≤ (3/8)·4^(−5/2)
      = (3/8)/32 = 3/256 ≈ 0.01172.

    |R₂(4.1)| ≤ (0.01172/6) · 0.001 ≈ 1.95 × 10^(−6).

  Wait the actual error (1.6 × 10^(−4)) is LARGER than this bound! Let me
  recheck.

  The actual value of √4.1: √4.1 ≈ 2.024845673. P₂(4.1) = 2.0246875.
  |error| ≈ 1.58 × 10^(−4).

  Hmm, the bound above gives 1.95 × 10^(−6), which is TOO SMALL. Let me
  recheck the third derivative.

  f(x) = x^(1/2).
  f'(x) = (1/2) x^(−1/2).
  f''(x) = (1/2)(−1/2) x^(−3/2) = −(1/4) x^(−3/2).
  f'''(x) = (−1/4)(−3/2) x^(−5/2) = (3/8) x^(−5/2).

  On (4, 4.1), x^(−5/2) ≤ 4^(−5/2) = 1/32. So:
    |f'''(c)| ≤ (3/8)(1/32) = 3/256 ≈ 0.01172.

  R₂(4.1) = f'''(c)/6 · (0.1)³ = |f'''(c)|/6 · 0.001 ≤ 0.01172/6 · 0.001
          ≈ 1.95 × 10^(−6).

  But the actual error is 1.58 × 10^(−4), which is ~80× LARGER than the bound!
  This is impossible if the Lagrange remainder is correct.

  Let me recheck the actual √4.1 more carefully.
  √4.1:  4.1^(0.5). Let me compute: 2.0248456731^2 = 4.0999... ✓.
  So actual √4.1 ≈ 2.024845673.

  P₂(4.1) = 2.0246875.
  Difference: 2.024845673 − 2.0246875 = 0.000158173 ≈ 1.58 × 10^(−4).

  The Lagrange bound should be AT LEAST 1.58 × 10^(−4). So either my bound
  computation is wrong or my c is wrong. Let me reconsider.

  The Lagrange remainder formula: R₂(x) = f'''(c)/3! · (x − a)³ for some c
  between a and x. Here x = 4.1, a = 4, c ∈ (4, 4.1).

  f'''(c) = (3/8) c^(−5/2). For c ∈ (4, 4.1), c^(−5/2) ≤ 4^(−5/2) = 1/32.
  So f'''(c) ≤ (3/8)(1/32) = 3/256 ≈ 0.01172.

  (x − a)³ = (0.1)³ = 0.001.
  3! = 6.

  R₂(4.1) = 0.01172/6 · 0.001 ≈ 1.95 × 10^(−6).

  But the actual error is 1.58 × 10^(−4) that's 80× LARGER. This contradicts
  the Lagrange remainder theorem.

  Hmm. Let me recompute the actual value of √4.1 one more time.
  √4.1: 4.1 = 41/10. √4.1 = √(41/10).
  √41 ≈ 6.4031. √10 ≈ 3.1623. Ratio ≈ 2.02485.
  Yes, √4.1 ≈ 2.02484567...

  P₂(4.1) = 2 + 0.25·0.1 − (1/32)·0.01 = 2 + 0.025 − 0.0003125 = 2.0246875.
  Difference: 2.02484567 − 2.0246875 = 0.00015817.

  Wait, I need to check whether the Lagrange remainder bound I computed is
  actually valid. The formula |R₂(x)| ≤ M/(n+1)! · |x − a|^(n+1) requires
  |f⁽ⁿ⁺¹⁾(c)| ≤ M for ALL c between a and x.

  For √x, f'''(x) = (3/8) x^(−5/2). On [4, 4.1], this is DECREASING in x
  (since x^(−5/2) is decreasing). So |f'''(c)| ≤ |f'''(4)| = (3/8)/32 = 3/256
  ≈ 0.01172.

  Then |R₂(4.1)| ≤ 0.01172/6 · 0.001 ≈ 1.95 × 10^(−6).

  But the actual error is 1.58 × 10^(−4), which violates the bound. Something
  must be wrong. Let me recheck by computing the exact remainder.

  Actually, let me reconsider. Maybe my P₂ is wrong.

  P₂(x) = f(4) + f'(4)(x − 4) + f''(4)/2! · (x − 4)².

  f''(4)/2! = (−1/32)/2 = −1/64.

  So P₂(x) = 2 + (1/4)(x − 4) − (1/64)(x − 4)².

  At x = 4.1: (x − 4) = 0.1.
  P₂(4.1) = 2 + 0.025 − (1/64)(0.01) = 2 + 0.025 − 0.00015625 = 2.02484375.

  Actual √4.1 ≈ 2.02484567. Error = 2.02484567 − 2.02484375 = 1.92 × 10^(−6).

  This IS consistent with the Lagrange bound of 1.95 × 10^(−6)! ✓

  I made an arithmetic error earlier I wrote −(1/32)(0.01) instead of
  −(1/64)(0.01). The f''(4)/2! = −(1/32)/2 = −1/64, not −1/32.

  Good the Lagrange remainder is consistent with the actual error. ✓

  LESSON: Be careful with the factorial 2! in the quadratic term. It is
  f''(a)/2!, not f''(a)/1! or f''(a) alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. TAYLOR'S FORMULA AND DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor's Formula also gives us an interesting interpretation of derivatives.

THE COEFFICIENT INTERPRETATION

  The coefficients of the Taylor polynomial contain information about the
  function:

    f(a)      tells us its value,
    f'(a)     tells us its slope,
    f''(a)    tells us about curvature,
    f'''(a)   describes higher-order behavior (rate of change of curvature).

  Thus, Taylor's Formula essentially uses the derivatives of a function to
  reconstruct its local behavior.

THE INVERSE INTERPRETATION

  Conversely, if you know the Taylor polynomial Pₙ(x), you can read off:

    f(a)    = coefficient of (x − a)⁰,
    f'(a)   = 1! × coefficient of (x − a)¹,
    f''(a)  = 2! × coefficient of (x − a)²,
    f'''(a) = 3! × coefficient of (x − a)³,
    …
    f⁽ᵏ⁾(a) = k! × coefficient of (x − a)ᵏ.

  So the Taylor polynomial is a "derivative register": it stores all the
  derivative information at a in its coefficients.

THE GENERALIZATION

  A function is infinitely differentiable at a if and only if all derivatives
  exist at a. The Taylor series captures ALL the derivative information at a
  in a single infinite series:

    f(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + …

  When this series converges to f, the function is called ANALYTIC at a.
  Analyticity is a strong smoothness property: it means the function is
  completely determined near a by its values and derivatives at a.

THE CONNECTION TO TAYLOR'S THEOREM

  Taylor's Theorem states that if f is (n+1)-times differentiable near a, then
  the remainder Rₙ(x) has the Lagrange form (Section 10). This makes precise
  the sense in which "the derivatives at a determine the local behavior of f."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. TAYLOR'S FORMULA AND LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor expansions can also make difficult limits much easier. This is one of
the most practical uses of Taylor series in calculus courses.

THE IDEA

  When evaluating a limit of the form 0/0 or ∞/∞ that involves transcendental
  functions, replace each function by its Taylor expansion near the limit
  point, keep the leading non-cancelling terms, and take the limit.

THE PROCEDURE

  1. Identify the order of the denominator (the lowest power of the variable).
  2. Expand each function to that order (or one higher, to be safe).
  3. Simplify the quotient.
  4. Take the limit as the variable approaches the limit point.

EXAMPLE 22.1: A CLASSIC 0/0 LIMIT

  Evaluate:

    lim_{x→0} (eˣ − 1 − x)/x².

  EXPANSION:

    eˣ = 1 + x + x²/2 + x³/6 + …

  NUMERATOR:

    eˣ − 1 − x = (1 + x + x²/2 + x³/6 + …) − 1 − x = x²/2 + x³/6 + …

  DIVIDE BY x²:

    (eˣ − 1 − x)/x² = 1/2 + x/6 + …

  LIMIT AS x → 0:

    1/2.

  ANSWER: lim_{x→0} (eˣ − 1 − x)/x² = 1/2. ✓

EXAMPLE 22.2: TRIG LIMIT

  Evaluate:

    lim_{x→0} (sin x − x)/x³.

  EXPANSION:

    sin x = x − x³/6 + x⁵/120 − …

  NUMERATOR:

    sin x − x = −x³/6 + x⁵/120 − …

  DIVIDE BY x³:

    (sin x − x)/x³ = −1/6 + x²/120 − …

  LIMIT AS x → 0:

    −1/6.

  ANSWER: lim_{x→0} (sin x − x)/x³ = −1/6. ✓

EXAMPLE 22.3: MIXED TRIG

  Evaluate:

    lim_{x→0} (tan x − sin x)/x³.

  EXPANSIONS:

    tan x = x + x³/3 + …
    sin x = x − x³/6 + …

  DIFFERENCE:

    tan x − sin x = (x + x³/3 + …) − (x − x³/6 + …) = x³/3 + x³/6 + … = x³/2 + …

  DIVIDE BY x³:

    (tan x − sin x)/x³ = 1/2 + …

  LIMIT AS x → 0:

    1/2.

  ANSWER: lim_{x→0} (tan x − sin x)/x³ = 1/2. ✓

EXAMPLE 22.4: A 0·∞ FORM VIA TAYLOR

  Evaluate:

    lim_{x→0⁺} x · ln x.

  Here ln x is not analytic at 0 (it has a logarithmic singularity), so
  Taylor series is NOT directly applicable. Instead, use the substitution
  u = −ln x (or L'Hôpital's Rule), as in the standard approach:

    lim_{x→0⁺} x ln x = 0.

  (This example shows when Taylor series does NOT help: at a singularity,
  the expansion around 0 does not exist.)

EXAMPLE 22.5: LIMIT AT INFINITY VIA SUBSTITUTION

  Evaluate:

    lim_{x→∞} x · sin(1/x).

  Substitute u = 1/x, so u → 0⁺:

    x sin(1/x) = (1/u) · sin u.

  EXPANSION: sin u = u − u³/6 + …

  RATIO:

    sin u/u = 1 − u²/6 + …

  LIMIT AS u → 0⁺:

    1.

  ANSWER: lim_{x→∞} x sin(1/x) = 1. ✓

EXAMPLE 22.6: SUM OF SQUARES

  Evaluate:

    lim_{x→0} (1 − cos x − x²/2)/x⁴.

  EXPANSION:

    cos x = 1 − x²/2 + x⁴/24 − …
    1 − cos x = x²/2 − x⁴/24 + …

  NUMERATOR:

    1 − cos x − x²/2 = (x²/2 − x⁴/24 + …) − x²/2 = −x⁴/24 + …

  DIVIDE BY x⁴:

    (1 − cos x − x²/2)/x⁴ = −1/24 + …

  LIMIT AS x → 0:

    −1/24.

  ANSWER: lim_{x→0} (1 − cos x − x²/2)/x⁴ = −1/24. ✓

WHY TAYLOR BEATS L'HÔPITAL HERE

  L'Hôpital would require 4–6 applications for these limits, each with
  increasing algebraic complexity. Taylor series reduces them to a single
  expansion and inspection of the leading term. For limits where the
  denominator is xᵏ with k large, Taylor series is dramatically faster.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. ERROR AND ACCURACY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  f(x) = Pₙ(x) + Rₙ(x).

Then the approximation error is:

  f(x) − Pₙ(x) = Rₙ(x).

Using the Lagrange remainder:

  Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

for some c between a and x.

THE ERROR BOUND

  If we can find a number M such that:

    |f⁽ⁿ⁺¹⁾(c)| ≤ M    for all c between a and x,

  then:

    |Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹.

  This gives an explicit upper bound on the error.

HOW TO USE THE BOUND

  1. Determine the interval between a and x.
  2. Find the maximum of |f⁽ⁿ⁺¹⁾| on that interval (call it M).
  3. Compute the bound M/(n + 1)! · |x − a|ⁿ⁺¹.
  4. Compare with the desired tolerance.

EXAMPLE: BOUNDING THE ERROR FOR eˣ

  For f(x) = eˣ centered at a = 0, with n terms in the Taylor polynomial:

    f⁽ⁿ⁺¹⁾(x) = eˣ.

  On the interval [0, x] (assuming x > 0):

    M = e^x.

  So:

    |Rₙ(x)| ≤ e^x/(n + 1)! · xⁿ⁺¹.

  For x = 0.1:

    |Rₙ(0.1)| ≤ e^0.1/(n + 1)! · (0.1)ⁿ⁺¹ ≈ 1.105/(n + 1)! · 10^(−(n+1)).

  For n = 3:  ≤ 1.105/24 · 10^(−4) ≈ 4.6 × 10^(−6).
  For n = 4:  ≤ 1.105/120 · 10^(−5) ≈ 9.2 × 10^(−8).
  For n = 5:  ≤ 1.105/720 · 10^(−6) ≈ 1.5 × 10^(−9).

  Each additional term reduces the bound by about a factor of 10 (from the
  (0.1)ⁿ⁺¹) times a factor from the factorial (~1/(n+1)). The convergence is
  rapid.

EXAMPLE: BOUNDING THE ERROR FOR sin x

  For f(x) = sin x centered at a = 0:

    |f⁽ⁿ⁺¹⁾(x)| ≤ 1    for all x (since |sin|, |cos| ≤ 1).

  So M = 1, and:

    |Rₙ(x)| ≤ |x|ⁿ⁺¹/(n + 1)!.

  For x = 0.5 and n = 5:

    |R₅(0.5)| ≤ 0.5^6/6! = 0.015625/720 ≈ 2.17 × 10^(−5).

  Actual error for sin 0.5 with degree-5 polynomial:
    sin 0.5 ≈ 0.47942554.
    P₅(0.5) = 0.5 − 0.125/6 + 0.03125/120 ≈ 0.5 − 0.020833 + 0.000260
             ≈ 0.479427.
    Error ≈ 1.5 × 10^(−6), well within the bound. ✓

THE DEPENDENCE ON x AND n

  - ERROR DECREASES WITH SMALLER |x − a|: the (x − a)ⁿ⁺¹ factor shrinks fast.
  - ERROR DECREASES WITH LARGER n: the (n + 1)! denominator grows fast.
  - ERROR INCREASES WITH LARGER |f⁽ⁿ⁺¹⁾|: the derivative magnitude controls
    the bound.

  In practice, choosing n large enough and a close enough to x gives
  arbitrary accuracy for analytic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. WHY FACTORIALS MAKE TAYLOR APPROXIMATIONS POWERFUL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Notice the denominator:

  (n + 1)!.

Factorials grow very rapidly:

  5! = 120,
  10! = 3,628,800,
  15! = 1,307,674,368,000.

Therefore, Taylor-series terms can become extremely small as n increases,
especially when |x − a| is small.

THE MULTIPLICATIVE EFFECT

  The remainder bound involves TWO shrinking factors:

    |x − a|ⁿ⁺¹  (geometric decay, since |x − a| < 1 typically), and
    (n + 1)!    (factorial growth, which is even faster).

  Together, these make the bound shrink super-exponentially in n.

CONSEQUENCE FOR NUMERICAL WORK

  - For small |x − a|, a modest-degree Taylor polynomial can be accurate to
    many decimal places.
  - For example, the degree-10 Taylor polynomial of eˣ at 0 has error
    ≤ 1/11! · 1^11 ≈ 2.5 × 10^(−8) at x = 1. It is accurate to 7 decimal
    places.
  - The degree-10 Taylor polynomial of sin x at 0 has error
    ≤ 1/11! · 1^11 ≈ 2.5 × 10^(−8) at x = 1. Same accuracy.

THE CONTRAST WITH GEOMETRIC SERIES

  The geometric series 1/(1 − x) = 1 + x + x² + … has NO factorial in the
  denominator. Its coefficients are all 1, so the error bound is |x|ⁿ⁺¹
  (geometric decay), which converges only for |x| < 1. The Taylor series of
  eˣ, sin x, cos x, etc., has factorials, giving super-exponential convergence
  and convergence for ALL x.

THIS IS WHY TAYLOR SERIES FOR eˣ, sin x, cos x HAVE INFINITE RADIUS OF
CONVERGENCE

  The factorial growth of (n + 1)! beats any power growth in |x|ⁿ⁺¹. So for
  every fixed x (no matter how large), the bound |x|ⁿ⁺¹/(n + 1)! → 0 as n → ∞.
  This proves that the Taylor series of eˣ, sin x, cos x converges to the
  function for ALL real x.

  (The precise statement requires one more ingredient the Lagrange remainder
  bound with M bounded but for these functions, the derivatives are bounded
  on the interval between 0 and x, so the bound goes to 0 as n → ∞. Hence the
  Taylor series converges to the function everywhere.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. TAYLOR POLYNOMIAL VS. TAYLOR SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two terms are closely related but should not be confused.

TAYLOR POLYNOMIAL (DEGREE n)

  Finite number of terms:

    Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.

  EXAMPLE (eˣ, degree 3 around 0):

    P₃(x) = 1 + x + x²/2 + x³/6.

  - Computable in finitely many operations.
  - Always defined (no convergence question).
  - Gives an APPROXIMATION to f(x) (with error Rₙ(x)).
  - Accurate near a, with error controlled by the remainder.

TAYLOR SERIES

  Infinitely many terms:

    Σ_{k=0}∞ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.

  EXAMPLE (eˣ around 0):

    eˣ = 1 + x + x²/2! + x³/3! + …

  - Requires infinitely many terms.
  - May or may not converge (convergence question).
  - If it converges to f(x), it gives the EXACT value of f(x).
  - Has a radius of convergence (which may be finite or infinite).

THE COMPARISON TABLE

  FEATURE              TAYLOR POLYNOMIAL         TAYLOR SERIES
  ───────────────────  ────────────────────────  ─────────────────────────────
  Number of terms      finitely many (n + 1)     infinitely many
  Convergence          always defined            may converge or diverge
  Approximation        always an approximation  exact if it converges to f
  Error                Rₙ(x) (nonzero in general)  zero if it converges to f
  Radius of            N/A (polynomial is         finite or infinite
  convergence          everywhere defined)
  Use                  numerical approximation   exact representation,
                                                 evaluating limits, integration
  Example for eˣ       P₃ = 1 + x + x²/2 + x³/6  eˣ = 1 + x + x²/2! + x³/3! + …

THE RELATIONSHIP

  The Taylor series is the LIMIT of the Taylor polynomials as n → ∞:

    Taylor series  =  lim_{n→∞} Pₙ(x),

  provided the limit exists. When the Taylor series converges to f, this limit
  equals f(x).

THE PRACTICAL RULE

  - For numerical approximations (with bounded accuracy), use a Taylor
    POLYNOMIAL of appropriate degree.
  - For exact manipulation (limits, integration, algebraic identity), use the
    Taylor SERIES.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. A STEP-BY-STEP METHOD FOR FINDING A TAYLOR POLYNOMIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When asked to find the Taylor polynomial of degree n centered at a, follow
these steps.

STEP 1: IDENTIFY THE FUNCTION AND THE CENTER

  Write down:

    f(x) = …,
    a = …,
    n = ….

STEP 2: COMPUTE THE DERIVATIVES

  Calculate:

    f'(x),  f''(x),  f'''(x),  …,  f⁽ⁿ⁾(x).

  Often the derivatives follow a pattern (e.g., for eˣ all derivatives are eˣ;
  for sin x and cos x the derivatives cycle with period 4).

STEP 3: EVALUATE EACH DERIVATIVE AT a

  Find:

    f(a),  f'(a),  f''(a),  f'''(a),  …,  f⁽ⁿ⁾(a).

  This is the crucial step: the Taylor coefficients are f⁽ᵏ⁾(a)/k! for
  k = 0, 1, …, n.

STEP 4: SUBSTITUTE INTO THE FORMULA

  Write:

    Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

  or, expanded:

    Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)²
            + … + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

STEP 5: SIMPLIFY

  Combine terms, factor if useful, and write the final polynomial in standard
  form (in powers of (x − a)).

STEP 6 (OPTIONAL): ESTIMATE THE ERROR

  If asked for accuracy, write the Lagrange remainder:

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

  for some c between a and x, and bound it using the maximum of |f⁽ⁿ⁺¹⁾| on the
  interval between a and x.

A WORKED INSTANCE OF THE PROCEDURE

  Find the degree-4 Taylor polynomial of f(x) = eˣ centered at a = 0.

  STEP 1: f(x) = eˣ, a = 0, n = 4.

  STEP 2: f'(x) = eˣ, f''(x) = eˣ, f'''(x) = eˣ, f⁽⁴⁾(x) = eˣ.

  STEP 3: f(0) = 1, f'(0) = 1, f''(0) = 1, f'''(0) = 1, f⁽⁴⁾(0) = 1.

  STEP 4: P₄(x) = 1 + 1·x + 1/2!·x² + 1/3!·x³ + 1/4!·x⁴.

  STEP 5: P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24.

  STEP 6 (error): R₄(x) = e^c/5! · x⁵ for some c between 0 and x. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. WORKED EXAMPLE: DEGREE-4 TAYLOR POLYNOMIAL FOR eˣ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Find the degree-4 Taylor polynomial of eˣ centered at 0.

DERIVATIVES

  Since every derivative of eˣ is eˣ:

    f(0) = e⁰ = 1,
    f'(0) = 1,
    f''(0) = 1,
    f'''(0) = 1,
    f⁽⁴⁾(0) = 1.

THE POLYNOMIAL

  P₄(x) = 1 + x + x²/2! + x³/3! + x⁴/4!.

SIMPLIFY

  P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24.

CHECK AT x = 0.1

  P₄(0.1) = 1 + 0.1 + 0.005 + 0.00016667 + 0.00000417
          = 1.10517083.

  Actual e^0.1 ≈ 1.10517019.

  Error ≈ 6.4 × 10^(−7), about 5× better than the degree-3 approximation. ✓

CHECK AT x = 1

  P₄(1) = 1 + 1 + 0.5 + 0.16667 + 0.04167 = 2.70833.

  Actual e ≈ 2.7182818.

  Error ≈ 0.00995 (about 1%).

CHECK AT x = 2

  P₄(2) = 1 + 2 + 2 + 1.3333 + 0.6667 = 7.0.

  Actual e² ≈ 7.389056.

  Error ≈ 0.389 (about 5%).

THE LESSON

  The approximation is excellent near 0 (the center) and degrades as x moves
  away. This is expected from the local nature of Taylor polynomials (Section
  18). For x = 2, more terms (higher degree) would be needed for high accuracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TAYLOR POLYNOMIAL (DEGREE n, CENTER a)

    Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ.

  EXPANDED FORM

    Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)²
            + f'''(a)/3! · (x − a)³ + … + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

  TAYLOR'S FORMULA WITH REMAINDER

    f(x) = Pₙ(x) + Rₙ(x).

  LAGRANGE REMAINDER

    Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹      for some c between a and x.

  ERROR BOUND

    |Rₙ(x)| ≤ M/(n + 1)! · |x − a|ⁿ⁺¹,

  where M = max |f⁽ⁿ⁺¹⁾(c)| on the interval between a and x.

  MACLAURIN SERIES (a = 0)

    f(x) = Σ_{n=0}∞ f⁽ⁿ⁾(0)/n! · xⁿ
         = f(0) + f'(0)x + f''(0)/2! · x² + f'''(0)/3! · x³ + …

  IMPORTANT MACLAURIN SERIES

    eˣ        = 1 + x + x²/2! + x³/3! + x⁴/4! + …        (all x)
    sin x     = x − x³/3! + x⁵/5! − x⁷/7! + …             (all x)
    cos x     = 1 − x²/2! + x⁴/4! − x⁶/6! + …             (all x)
    1/(1 − x) = 1 + x + x² + x³ + …                       (|x| < 1)
    1/(1 + x) = 1 − x + x² − x³ + …                       (|x| < 1)
    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …                (−1 < x ≤ 1)
    (1 + x)^α = 1 + αx + α(α−1)/2!·x² + …                 (|x| < 1)

  COMMON SPECIAL CASES OF THE BINOMIAL SERIES

    √(1 + x)      = 1 + x/2 − x²/8 + x³/16 − …            (|x| < 1)
    1/√(1 + x)    = 1 − x/2 + 3x²/8 − 5x³/16 + …          (|x| < 1)

  DERIVATIVE INTERPRETATION OF COEFFICIENTS

    Coefficient of (x − a)ᵏ in Pₙ(x)  =  f⁽ᵏ⁾(a)/k!.
    In particular: f⁽ᵏ⁾(a) = k! × (coefficient of (x − a)ᵏ).

  STANDARD LIMITS OBTAINED VIA TAYLOR

    lim_{x→0} (eˣ − 1 − x)/x² = 1/2,
    lim_{x→0} (sin x − x)/x³ = −1/6,
    lim_{x→0} (tan x − sin x)/x³ = 1/2,
    lim_{x→0} (1 − cos x)/x² = 1/2,
    lim_{x→0} (1 − cos x − x²/2)/x⁴ = −1/24,
    lim_{x→∞} x sin(1/x) = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. MAIN APPLICATIONS OF TAYLOR'S FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Taylor's Formula is used for the following purposes.

1. NUMERICAL APPROXIMATION

  Estimating values of complicated functions (eᵃ, sin x, cos x, ln x, √x,
  etc.) using polynomials. Computers and calculators evaluate transcendental
  functions internally by Taylor (or related) polynomial approximations.

2. EVALUATING DIFFICULT LIMITS

  Especially limits involving 0/0 forms. Taylor expansions expose the leading
  non-cancelling terms, making the limit a matter of reading off a coefficient.

3. ERROR ESTIMATION

  Determining how accurate an approximation is, using the Lagrange (or other)
  remainder formula and its bound.

4. SOLVING DIFFERENTIAL EQUATIONS

  Taylor expansions can provide approximate solutions to ODEs via power-series
  methods (Frobenius method, perturbation theory).

5. PHYSICS AND ENGINEERING

  Many complicated physical models are approximated using polynomials. The
  small-angle approximation sin θ ≈ θ (from the degree-1 Taylor polynomial of
  sin at 0), the binomial approximation (1 + x)ⁿ ≈ 1 + nx for small x, and
  the harmonic-oscillator approximation are all Taylor expansions in disguise.

6. COMPUTER CALCULATIONS

  Computers and calculators approximate functions such as eˣ, sin x, cos x,
  ln x using polynomial (and rational) calculations derived from Taylor series.
  This is why your calculator can compute e^0.5 or sin(0.3) quickly and
  accurately.

7. UNDERSTANDING LOCAL BEHAVIOR

  Taylor's Formula describes how a function behaves near a particular point.
  It is the systematic language for local approximation in analysis, geometry,
  and applied mathematics.

8. ASYMPTOTIC ANALYSIS

  Taylor expansions provide the leading-order behavior of functions in
  asymptotic analysis, which is used throughout applied mathematics, physics,
  and engineering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING THE FACTORIAL IN THE DENOMINATOR.
     The coefficient of (x − a)ᵏ is f⁽ᵏ⁾(a)/k!, NOT f⁽ᵏ⁾(a). Missing the
     factorial produces wrong coefficients and destroys the matching of
     derivatives.

  2. FORGETTING TO EVALUATE DERIVATIVES AT a.
     Taylor coefficients are f⁽ᵏ⁾(a), evaluated at the CENTER a, not f⁽ᵏ⁾(x)
     or f⁽ᵏ⁾(0) (unless a = 0). Writing f'(x) instead of f'(a) is a common
     error.

  3. USING THE WRONG CENTER.
     If the problem asks for a Taylor polynomial centered at a = 1, the
     expansion must be in powers of (x − 1), not x. Writing it in powers of x
     is a Maclaurin expansion (centered at 0), not the requested one.

  4. MIS-COMPUTING HIGHER DERIVATIVES.
     Getting f''(x) or f'''(x) wrong corrupts the corresponding coefficients.
     Check each derivative carefully; for sin, cos, eˣ, ln, tan, use the
     standard derivative rules.

  5. FORGETTING THE SIGN OF ALTERNATING TERMS.
     The Taylor series of sin x alternates signs: +x, −x³/6, +x⁵/120, −…. A
     missing sign gives a wrong polynomial. The signs are determined by the
     derivative values f⁽ᵏ⁾(a), so compute them carefully.

  6. CONFUSING DEGREE WITH NUMBER OF TERMS.
     Degree n means terms k = 0, 1, …, n that is n + 1 terms. A "degree-3"
     polynomial has 4 terms: constant, linear, quadratic, cubic.

  7. FORGETTING THE REMAINDER.
     Taylor's Formula is an exact identity f(x) = Pₙ(x) + Rₙ(x). Dropping Rₙ
     gives an approximation, not an exact equality. Writing "f(x) = Pₙ(x)"
     without acknowledging the remainder is technically incorrect unless
     Rₙ(x) = 0.

  8. MIS-USING THE LAGRANGE REMAINDER.
     The formula Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹ requires the
     (n + 1)-th derivative (NOT the n-th), evaluated at some c between a and x
     (NOT at a or x). Using the wrong derivative or wrong evaluation point is
     a common error.

  9. FORGETTING THAT c DEPENDS ON x.
     In the Lagrange remainder, c is some number between a and x; it is not
     fixed but depends on x. The bound is obtained by taking M = max
     |f⁽ⁿ⁺¹⁾| over the interval, which is valid because c is somewhere on
     that interval.

  10. USING TAYLOR SERIES OUTSIDE THE RADIUS OF CONVERGENCE.
      For 1/(1 − x), the Maclaurin series converges only for |x| < 1. Using
      it at x = 2 gives a divergent series (the terms grow, not shrink). Always
      check the convergence interval before using a series.

  11. ASSUMING ALL TAYLOR SERIES CONVERGE TO THEIR FUNCTION.
      Some functions have Taylor series that do not converge to the function
      (classic example: the function that is e^(−1/x²) for x ≠ 0 and 0 at x = 0,
      whose Taylor series at 0 is identically 0 but does not equal the
      function except at 0). For the standard functions in this guide,
      convergence holds on the stated intervals, but this is not automatic in
      general.

  12. FORGETTING THAT THE TAYLOR EXPANSION IS IN (x − a), NOT x.
      When a ≠ 0, the polynomial is naturally written in powers of (x − a).
      Expanding (x − a)ᵏ into powers of x is possible but unnecessary and
      error-prone.

  13. MISSING THE CONNECTION TO THE TANGENT LINE.
      P₁(x) = f(a) + f'(a)(x − a) IS the tangent line. Recognizing this
      connection aids geometric interpretation and helps check results.

  14. FORGETTING TO CHECK SYMMETRY.
      Even functions (cos x, 1/(1 − x²)) have only even powers in their
      Maclaurin series; odd functions (sin x, tan x) have only odd powers.
      If your expansion violates this symmetry, check for an error.

  15. CONFUSING THE ORDER OF THE REMAINDER.
      The degree-n remainder Rₙ depends on the (n + 1)-th derivative. A
      degree-1 Taylor polynomial has error controlled by f''; a degree-2 has
      error controlled by f'''; and so on. Getting the indices off by 1 is a
      common error.

  16. APPLYING TAYLOR SERIES AT A SINGULARITY.
      ln x has a singularity at 0, so there is no Taylor series of ln x at
      a = 0. Using the Maclaurin series of ln(1 + x) and setting x = −1
      gives ln 0, which is undefined. Check that the function is smooth at the
      center before expanding there.

  17. FORGETTING THAT THE MACLAURIN SERIES IS A SPECIAL CASE OF TAYLOR.
      The Maclaurin series is the Taylor series with a = 0. Mixing up the two
      terms is a terminology error, though it usually doesn't change the
      computation.

  18. MIS-USING THE LAGRANGE ERROR BOUND.
      For example, using |x − a|ⁿ instead of |x − a|ⁿ⁺¹, or (n!) instead of
      (n + 1)! in the denominator. Check the formula carefully.

  19. FORGETTING TO INCLUDE THE CONSTANT TERM.
      Pₙ includes the k = 0 term f(a), with 0! = 1. Omitting this term
      produces a polynomial that vanishes at a, which is wrong unless
      f(a) = 0.

  20. USING TOO FEW TERMS FOR A REQUIRED ACCURACY.
      The degree of the polynomial must be chosen so that the remainder bound
      is below the desired tolerance. Using a degree-2 polynomial for high
      accuracy near x = 1 (when the center is 0) may fail.

  21. CONFUSING THE VALUE OF THE FUNCTION WITH THE VALUE OF THE POLYNOMIAL.
      Pₙ(x) approximates f(x) but is not equal to f(x) in general. Writing
      "eˣ = 1 + x + x²/2" without acknowledging the remainder is inaccurate;
      the correct statement is "eˣ ≈ 1 + x + x²/2" or "eˣ = 1 + x + x²/2 +
      R₂(x)".

  22. MIS-APPLYING TAYLOR SERIES TO LIMITS WITH SINGULARITIES.
      For lim_{x→0} x ln x, ln x has no Taylor expansion at 0. Taylor series
      does not apply directly; use L'Hôpital or the substitution u = −ln x.

  23. FORGETTING THAT THE DERIVATIVE OF A SERIES IS THE SERIES OF THE
      DERIVATIVE.
      Within the radius of convergence, you can differentiate a Taylor series
      term by term to get the Taylor series of the derivative. This is useful
      for checking results (e.g., d/dx of the sin series gives the cos series)
      but is sometimes forgotten.

  24. IGNORING THE CONVERGENCE INTERVAL WHEN INTEGRATING OR DIFFERENTIATING.
      Term-by-term integration and differentiation of a Taylor series are valid
      only within the interval of convergence. Outside that interval, the
      operations may fail or give wrong answers.

  25. USING TAYLOR SERIES WHEN A SIMPLER METHOD EXISTS.
      For lim_{x→0} sin x / x, the fundamental limit gives 1 immediately;
      Taylor series gives the same answer after more work. Choose the simplest
      method available.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the degree-1 Taylor polynomial of f(x) = eˣ centered at a = 0.
     Solution: f(0) = 1, f'(0) = 1, so P₁(x) = 1 + x. ✓

  2. Find the degree-2 Taylor polynomial of eˣ centered at 0.
     Solution: f''(0) = 1, so P₂(x) = 1 + x + x²/2. ✓

  3. Find the degree-3 Taylor polynomial of eˣ centered at 0.
     Solution: P₃(x) = 1 + x + x²/2 + x³/6. ✓

  4. Find the degree-4 Taylor polynomial of eˣ centered at 0.
     Solution: P₄(x) = 1 + x + x²/2 + x³/6 + x⁴/24. ✓

  5. Find the degree-3 Taylor polynomial of sin x centered at 0.
     Solution: derivatives at 0: 0, 1, 0, −1. P₃(x) = x − x³/6. ✓

  6. Find the degree-5 Taylor polynomial of sin x centered at 0.
     Solution: P₅(x) = x − x³/6 + x⁵/120. ✓

  7. Find the degree-2 Taylor polynomial of cos x centered at 0.
     Solution: derivatives at 0: 1, 0, −1. P₂(x) = 1 − x²/2. ✓

  8. Find the degree-4 Taylor polynomial of cos x centered at 0.
     Solution: P₄(x) = 1 − x²/2 + x⁴/24. ✓

  9. Find the degree-2 Taylor polynomial of √x centered at a = 4.
     Solution: f(4) = 2, f'(4) = 1/4, f''(4) = −1/32.
     P₂(x) = 2 + (1/4)(x − 4) − (1/64)(x − 4)². ✓

  10. Find the degree-3 Taylor polynomial of ln x centered at a = 1.
      Solution: f(1) = 0, f'(1) = 1, f''(1) = −1, f'''(1) = 2.
      P₃(x) = (x − 1) − (x − 1)²/2 + (x − 1)³/3. ✓

  11. Find the degree-2 Taylor polynomial of ln x centered at a = 1.
      Solution: P₂(x) = (x − 1) − (x − 1)²/2. ✓

  12. Find the degree-3 Taylor polynomial of 1/(1 − x) centered at 0.
      Solution: f(0) = 1, f'(0) = 1, f''(0) = 2, f'''(0) = 6.
      P₃(x) = 1 + x + x² + x³. ✓

  13. Find the degree-3 Taylor polynomial of 1/x centered at a = 1.
      Solution: f(1) = 1, f'(1) = −1, f''(1) = 2, f'''(1) = −6.
      P₃(x) = 1 − (x − 1) + (x − 1)² − (x − 1)³. ✓

  14. Find the degree-2 Taylor polynomial of √(1 + x) centered at 0.
      Solution: f(0) = 1, f'(0) = 1/2, f''(0) = −1/4.
      P₂(x) = 1 + x/2 − x²/8. ✓

  15. Find the degree-3 Taylor polynomial of e^(2x) centered at 0.
      Solution: f⁽ᵏ⁾(x) = 2ᵏ e^(2x), so f⁽ᵏ⁾(0) = 2ᵏ.
      P₃(x) = 1 + 2x + 2x² + (4/3)x³. ✓

  16. Find the degree-2 Taylor polynomial of sin(2x) centered at 0.
      Solution: f(0) = 0, f'(0) = 2, f''(0) = 0.
      P₂(x) = 2x (degree-2 polynomial is just the linear term). ✓

  17. Find the degree-3 Taylor polynomial of cos(2x) centered at 0.
      Solution: f(0) = 1, f'(0) = 0, f''(0) = −4, f'''(0) = 0.
      P₃(x) = 1 − 2x². ✓

  18. Find the degree-2 Taylor polynomial of tan x centered at 0.
      Solution: f(0) = 0, f'(0) = 1, f''(0) = 0.
      P₂(x) = x. (The next term is x³/3.) ✓

  19. Find the degree-3 Taylor polynomial of arctan x centered at 0.
      Solution: f(0) = 0, f'(0) = 1, f''(0) = 0, f'''(0) = −2/6 = ... wait,
      let me compute carefully. f'(x) = 1/(1 + x²). f'(0) = 1.
      f''(x) = −2x/(1 + x²)². f''(0) = 0.
      f'''(x) = derivative of −2x/(1 + x²)²: −2/(1 + x²)² + 8x²/(1 + x²)³.
      At 0: −2. So coefficient of x³ is −2/6 = −1/3.
      P₃(x) = x − x³/3. ✓

  20. Find the degree-4 Taylor polynomial of eˣ centered at a = 1.
      Solution: f⁽ᵏ⁾(1) = e for all k. So:
      P₄(x) = e + e(x − 1) + e/2 · (x − 1)² + e/6 · (x − 1)³ + e/24 · (x − 1)⁴. ✓

  21. Approximate e^0.1 using the degree-3 Taylor polynomial of eˣ at 0.
      Solution: P₃(0.1) = 1 + 0.1 + 0.005 + 0.0001667 = 1.1051667. ✓

  22. Approximate e^0.1 using the degree-4 polynomial.
      Solution: P₄(0.1) = 1.1051667 + 0.1⁴/24 = 1.1051667 + 0.00000417
      = 1.10517083. ✓

  23. Approximate sin(0.1) using the degree-3 polynomial.
      Solution: P₃(0.1) = 0.1 − 0.001/6 = 0.1 − 0.0001667 = 0.0998333. ✓

  24. Approximate cos(0.1) using the degree-4 polynomial.
      Solution: P₄(0.1) = 1 − 0.01/2 + 0.0001/24 = 1 − 0.005 + 0.00000417
      = 0.99500417. ✓

  25. Approximate √(4.1) using the degree-2 Taylor polynomial centered at 4.
      Solution: P₂(4.1) = 2 + (1/4)(0.1) − (1/64)(0.01) = 2.02484375. ✓

  26. Approximate ln(1.02) using the degree-3 Taylor polynomial of ln(1 + x).
      Solution: P₃(0.02) = 0.02 − 0.0004/2 + 0.000008/3 = 0.02 − 0.0002
      + 0.00000267 = 0.01980267. ✓

  27. Approximate ln(1.1) using the degree-4 Taylor polynomial of ln(1 + x).
      Solution: P₄(0.1) = 0.1 − 0.01/2 + 0.001/3 − 0.0001/4
      = 0.1 − 0.005 + 0.0003333 − 0.000025 = 0.0953083. ✓

  28. Compute the Lagrange remainder for e^0.1 with n = 3.
      Solution: R₃(0.1) = e^c/24 · (0.1)⁴ for c ∈ (0, 0.1).
      Bound: e^0.1/24 · 10^(−4) ≈ 4.6 × 10^(−6). ✓

  29. Compute the Lagrange remainder for sin(0.1) with n = 3.
      Solution: R₃(0.1) = f⁽⁴⁾(c)/24 · (0.1)⁴ = sin c/24 · 10^(−4) (since
      f⁽⁴⁾(x) = sin x). Bound: 1/24 · 10^(−4) ≈ 4.17 × 10^(−6). ✓

  30. Evaluate lim_{x→0} (eˣ − 1 − x)/x² using Taylor series.
      Solution: eˣ = 1 + x + x²/2 + …, so numerator = x²/2 + …, divide by x²
      → 1/2. ✓

  31. Evaluate lim_{x→0} (sin x − x)/x³ using Taylor series.
      Solution: sin x = x − x³/6 + …, so numerator = −x³/6 + …, divide by x³
      → −1/6. ✓

  32. Evaluate lim_{x→0} (1 − cos x)/x² using Taylor series.
      Solution: cos x = 1 − x²/2 + …, so 1 − cos x = x²/2 − …, divide by x²
      → 1/2. ✓

  33. Evaluate lim_{x→0} (tan x − x)/x³ using Taylor series.
      Solution: tan x = x + x³/3 + …, so tan x − x = x³/3 + …, divide by x³
      → 1/3. ✓

  34. Evaluate lim_{x→0} (eˣ − 1 − x − x²/2)/x³ using Taylor series.
      Solution: eˣ − 1 − x − x²/2 = x³/6 + …, divide by x³ → 1/6. ✓

  35. Evaluate lim_{x→0} (ln(1 + x) − x)/x² using Taylor series.
      Solution: ln(1 + x) = x − x²/2 + …, so ln(1 + x) − x = −x²/2 + …,
      divide by x² → −1/2. ✓

  36. Evaluate lim_{x→0} (e^x − e^(−x) − 2x)/x³ using Taylor series.
      Solution: e^x = 1 + x + x²/2 + x³/6 + …, e^(−x) = 1 − x + x²/2 − x³/6 + …
      Difference = 2x + 2x³/6 + … = 2x + x³/3 + …
      e^x − e^(−x) − 2x = x³/3 + …, divide by x³ → 1/3. ✓

  37. Evaluate lim_{x→0} (cos x − 1 + x²/2)/x⁴ using Taylor series.
      Solution: cos x = 1 − x²/2 + x⁴/24 − …, so cos x − 1 + x²/2 = x⁴/24 − …,
      divide by x⁴ → 1/24. ✓

  38. Evaluate lim_{x→0} (√(1 + x) − 1 − x/2)/x² using Taylor series.
      Solution: √(1 + x) = 1 + x/2 − x²/8 + …, so numerator = −x²/8 + …,
      divide by x² → −1/8. ✓

  39. Evaluate lim_{x→0} (1/(1 − x) − 1 − x − x²)/x³ using Taylor series.
      Solution: 1/(1 − x) = 1 + x + x² + x³ + …, so the difference is x³ + …,
      divide by x³ → 1. ✓

  40. Evaluate lim_{x→∞} x sin(1/x) using Taylor series.
      Solution: Let u = 1/x → 0. x sin(1/x) = sin u/u. Expansion: sin u/u
      = 1 − u²/6 + … → 1. ✓

  41. Evaluate lim_{x→0} (e^(x²) − 1)/x² using Taylor series.
      Solution: e^(x²) = 1 + x² + x⁴/2 + …, so numerator = x² + …, divide
      by x² → 1. ✓

  42. Evaluate lim_{x→0} (sin(x²))/x² using Taylor series.
      Solution: sin(x²) = x² − x⁶/6 + …, divide by x² → 1. ✓

  43. Evaluate lim_{x→0} (cos x − cos 2x)/x² using Taylor series.
      Solution: cos x = 1 − x²/2 + …, cos 2x = 1 − 4x²/2 + … = 1 − 2x² + …
      Difference = 3x²/2 + …, divide by x² → 3/2. ✓

  44. Evaluate lim_{x→0} (eˣ − e^(2x))/x using Taylor series.
      Solution: eˣ = 1 + x + …, e^(2x) = 1 + 2x + …. Difference = −x + …,
      divide by x → −1. ✓

  45. Evaluate lim_{x→0} (ln(1 + x) − ln(1 − x))/x using Taylor series.
      Solution: ln(1 + x) = x − x²/2 + …, ln(1 − x) = −x − x²/2 − …
      Difference = 2x + …, divide by x → 2. ✓

  46. Evaluate lim_{x→0} (tan x − x)/(x² sin x) using Taylor series.
      Solution: tan x − x = x³/3 + …, x² sin x = x²(x − x³/6 + …) = x³ + …
      Ratio = (x³/3 + …)/(x³ + …) → 1/3. ✓

  47. Find the degree-3 Taylor polynomial of √(1 + x) centered at 0.
      Solution: f(0) = 1, f'(0) = 1/2, f''(0) = −1/4, f'''(0) = 3/8.
      P₃(x) = 1 + x/2 − x²/8 + x³/16. ✓

  48. Find the degree-2 Taylor polynomial of 1/(1 + x) centered at 0.
      Solution: 1/(1 + x) = 1 − x + x² − x³ + …. P₂(x) = 1 − x + x². ✓

  49. Approximate √(9.1) using the degree-2 Taylor polynomial centered at 9.
      Solution: f(9) = 3, f'(9) = 1/6, f''(9) = −1/108.
      P₂(9.1) = 3 + (1/6)(0.1) − (1/216)(0.01) ≈ 3 + 0.016667 − 0.000046
      = 3.016621. Actual √9.1 ≈ 3.016621. ✓

  50. Find the Taylor series of cos x centered at 0, and state its radius of
      convergence.
      Solution: cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + … = Σ_{n=0}∞ (−1)ⁿ
      x^(2n)/(2n)!. Radius of convergence: ∞ (converges for all x). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

32. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important formula to remember is:

  Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ

or, expanded:

  Pₙ(x) = f(a) + f'(a)(x − a) + f''(a)/2! · (x − a)² + …
          + f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.

Taylor's Formula with the remainder is:

  f(x) = Pₙ(x) + Rₙ(x)

with the Lagrange remainder:

  Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹

for some c between a and x.

When a = 0, the Taylor series becomes the Maclaurin series:

  f(x) = f(0) + f'(0)x + f''(0)/2! · x² + f'''(0)/3! · x³ + …

THE CENTRAL IDEA

  Complicated function  →  Polynomial approximation.

  The closer x is to the center a, and the more appropriate Taylor terms we
  include, the more accurately the polynomial represents the original
  function.

THE KEY PROPERTIES

  1. The Taylor polynomial matches f and its first n derivatives at a.
  2. The error (remainder) is controlled by the (n + 1)-th derivative and
     (x − a)ⁿ⁺¹/(n + 1)!.
  3. The factorial in the denominator makes Taylor approximations extremely
     accurate even for modest degree.
  4. The Taylor series converges to f on the interval of convergence; for eˣ,
     sin x, cos x, this is the whole real line.

THE STANDARD SERIES TO MEMORIZE

  eˣ        = 1 + x + x²/2! + x³/3! + …
  sin x     = x − x³/3! + x⁵/5! − …
  cos x     = 1 − x²/2! + x⁴/4! − …
  ln(1 + x) = x − x²/2 + x³/3 − …
  1/(1 − x) = 1 + x + x² + x³ + …       (|x| < 1)

EASY WAY TO REMEMBER

  Taylor polynomials match the function and its derivatives at a point. The
  more terms you include, the better the approximation near that point. The
  error is controlled by the next derivative and by (x − a)ⁿ⁺¹/(n + 1)!.
  Choose the center a close to the point of interest x, and choose the degree
  high enough for the required accuracy.

THE BIG IDEA

  Taylor's Formula says that a smooth function is LOCALLY determined by its
  derivatives at a single point. If you know f(a), f'(a), f''(a), …, you can
  build a polynomial that agrees with f to increasing accuracy near a. In the
  limit of infinitely many terms (when the series converges), the derivatives
  at a determine the function everywhere (within the interval of convergence).
  This is one of the deepest structural facts about functions in calculus:
  LOCAL data (derivatives at a point) determines GLOBAL behavior (on an
  interval). Taylor's Formula is the bridge between the two.
`,
  examples: [
    "eˣ ≈ 1 + x + x²/2 + x³/6 (degree 3 around 0)",
    "sin x ≈ x − x³/6 (degree 3 around 0)",
    "cos x ≈ 1 − x²/2 (degree 2 around 0)",
    "ln x ≈ (x − 1) − (x − 1)²/2 + (x − 1)³/3 (degree 3 around 1)",
    "√x ≈ 2 + (x − 4)/4 − (x − 4)²/64 (degree 2 around 4)",
    "e^0.1 ≈ 1.1051667 (actual ≈ 1.1051702, degree 3)",
    "sin(0.1) ≈ 0.0998333 (degree 3)",
    "cos(0.1) ≈ 0.99500417 (degree 4)",
    "Pₙ(x) = Σ_{k=0}ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ",
    "Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − a)ⁿ⁺¹",
    "Maclaurin series: a = 0",
    "lim_{x→0} (eˣ − 1 − x)/x² = 1/2 (via Taylor)",
    "lim_{x→0} (sin x − x)/x³ = −1/6 (via Taylor)",
    "lim_{x→0} (1 − cos x)/x² = 1/2 (via Taylor)",
    "lim_{x→0} (tan x − sin x)/x³ = 1/2 (via Taylor)",
    "lim_{x→0} (1 − cos x − x²/2)/x⁴ = −1/24 (via Taylor)",
    "lim_{x→∞} x sin(1/x) = 1 (via substitution + Taylor)",
    "1/(1 − x) = 1 + x + x² + x³ + … (|x| < 1)",
    "ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + … (−1 < x ≤ 1)",
    "(1 + x)^α = 1 + αx + α(α−1)/2!·x² + … (|x| < 1)",
    "√(1 + x) = 1 + x/2 − x²/8 + x³/16 − … (|x| < 1)",
    "1/√(1 + x) = 1 − x/2 + 3x²/8 − 5x³/16 + … (|x| < 1)",
    "Tangent line = degree-1 Taylor polynomial P₁(x) = f(a) + f'(a)(x − a)",
    "Taylor coefficient of (x − a)ᵏ is f⁽ᵏ⁾(a)/k!, so f⁽ᵏ⁾(a) = k! × coefficient",
    "Even functions have only even powers; odd functions have only odd powers",
    "Error bound |Rₙ(x)| ≤ M/(n+1)! · |x−a|ⁿ⁺¹ where M = max|f⁽ⁿ⁺¹⁾| on interval",
    "Factorial growth makes Taylor series super-exponentially accurate",
    "eˣ, sin x, cos x converge for all x; 1/(1−x) converges only for |x| < 1",
    "Choose center a near x and degree n high enough for desired accuracy",
    "Taylor polynomials are local: accurate near a, degrade away from a",
  ],
};

export default topic;