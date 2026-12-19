// filename: ImproperIntegralsWithInfiniteLimits.ts

const topic = {
  id: "improper-integrals-with-infinite-limits",
  title: "Improper Integrals with Infinite Limits",
  summary:
    "An expanded, self-contained guide to improper integrals with infinite limits of integration. It develops the definition through limits, the three basic types, convergence and divergence, the geometry of finite area over an infinite interval, the p-integral test with proof and worked examples, the comparison and limit comparison tests, the treatment of integrals with a lower limit of -∞, the splitting rule for integrals with both limits infinite, the contrast with the Cauchy principal value, the distinction between Type I and Type II improper integrals, the integration techniques used in practice, asymptotic reasoning at infinity, a step-by-step procedure, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
An improper integral with an infinite limit of integration is a definite integral
whose interval of integration is UNBOUNDED. The integrand itself may be perfectly
well behaved; what makes the integral improper is that one or both of the limits
of integration extend to infinity:

  ∫ₐ^∞ f(x) dx

or:

  ∫₋∞^b f(x) dx

or:

  ∫₋∞^∞ f(x) dx.

Ordinary definite integration is defined initially only for FINITE intervals.
We therefore cannot simply substitute ∞ into an antiderivative and read off a
number. The symbol ∞ is not a real number; it is shorthand for a process of
taking a limit.

Instead, we define the improper integral as a LIMIT of ordinary definite
integrals:

  ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx.

The right-hand side is a genuine definite integral over the finite interval
[a, b], so it can be evaluated with the Fundamental Theorem of Calculus. Then
the limit as b → ∞ is taken. If that limit exists and is finite, the improper
integral CONVERGES to that value; otherwise it DIVERGES.

The central idea of the whole topic is this: an infinite interval does not
automatically produce an infinite area. If the function decreases fast enough,
the total area can be finite.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definite integral as a signed area and the Fundamental Theorem of
    Calculus: ∫ₐ^b f(x) dx = F(b) − F(a) where F' = f;
  - antiderivatives of the standard functions: powers xⁿ (n ≠ −1), 1/x,
    eˣ, sin x, cos x, and the basic trigonometric and inverse-trigonometric
    antiderivatives;
  - the power rule ∫ xⁿ dx = x^(n+1)/(n+1) for n ≠ −1, and the special case
    ∫ x⁻¹ dx = ln|x|;
  - limits at infinity of the standard functions:
      lim_{x→∞} 1/x = 0, lim_{x→∞} 1/x² = 0, lim_{x→∞} eˣ = ∞,
      lim_{x→∞} ln x = ∞, lim_{x→−∞} eˣ = 0;
  - the notion of a limit that does not exist or is infinite;
  - algebraic manipulation: rewriting radicals as fractional powers
    (1/√x = x⁻¹/²), splitting fractions, and simplifying rational expressions;
  - substitution (u-substitution) and integration by parts;
  - partial fractions for rational integrands;
  - the comparison of growth rates of functions as x → ∞.

The single most important prerequisite is fluency with LIMITS AT INFINITY and
with rewriting the integrand in power form. Almost every example in this topic
reduces to taking a limit of a power of b, and the answer usually turns on
whether that power of b goes to zero or to infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT MAKES AN INTEGRAL "IMPROPER"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A definite integral ∫ₐ^b f(x) dx is called PROPER when:

  - the interval [a, b] is finite, and
  - the integrand f is continuous (or at least bounded with finitely many
    discontinuities) on [a, b].

An integral is IMPROPER when at least one of these two conditions fails.

There are exactly two ways to fail, and they give the two types of improper
integral:

  TYPE I: an infinite interval of integration (one or both limits are ±∞);

  TYPE II: a finite interval on which the integrand becomes unbounded at one
          or more points (an infinite discontinuity, such as 1/√x at x = 0).

This guide treats TYPE I exclusively. The techniques for Type II are analogous
(the same limit idea) but the source of impropriety is different, and the two
types are easy to tell apart by asking: is the interval infinite, or is the
function unbounded?

THE KEY QUESTION

  For any improper integral, the first question is always: WHY is this integral
  improper? The answer determines which limit to write down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY A LIMIT IS REQUIRED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the simple example:

  ∫₁^∞ 1/x² dx.

It is tempting to write the antiderivative and "substitute ∞":

  [-1/x]₁^∞  ←  NOT VALID AS WRITTEN.

Why is this not valid? Because ∞ is not a number. The expression "-1/∞" has no
meaning inside the Fundamental Theorem of Calculus, which requires two finite
endpoints. Any procedure that treats ∞ as if it were a very large number is
conceptually wrong, even if it happens to give the right answer in simple
cases.

The correct procedure replaces the infinite endpoint with a FINITE variable b:

  ∫₁^∞ 1/x² dx = lim_{b→∞} ∫₁^b 1/x² dx.

Now [1, b] is an ordinary finite interval, the Fundamental Theorem applies, and
the result is an ordinary function of b. Then the limit b → ∞ is taken.

THE FUNDAMENTAL RULE

  Never substitute ∞ directly. Always introduce a finite variable, integrate
  over the finite interval, and take the limit afterward.

WHY THE ORDER MATTERS

  The steps are:
    (i)  replace ∞ by a finite variable;
    (ii) integrate over the finite interval to get a function of that variable;
    (iii) take the limit of that function.

  Steps (i) and (ii) are pure calculus; step (iii) is pure limit theory. Mixing
  them (taking a limit of an antiderivative before evaluating the finite bound)
  is the most common conceptual error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE THREE BASIC TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every improper integral with infinite limits falls into one of three patterns.

  TYPE A: UPPER LIMIT INFINITE

    ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx.

    Here only the upper endpoint is infinite, and the single limit variable b
    tends to +∞.

  TYPE B: LOWER LIMIT INFINITE

    ∫₋∞^b f(x) dx = lim_{a→−∞} ∫ₐ^b f(x) dx.

    Here only the lower endpoint is infinite, and the single limit variable a
    tends to −∞.

  TYPE C: BOTH LIMITS INFINITE

    ∫₋∞^∞ f(x) dx.

    Here both endpoints are infinite. This type requires a SPLIT at a finite
    point c (Section 15), because the two ends must be handled independently.

THE ORDER OF DEVELOPMENT

  Sections 4–14 develop Type A thoroughly, then Section 15 extends to Type B,
  and Sections 16–17 handle Type C. The reason for this order is that Type A
  is the basic building block: Type B is Type A reflected in x, and Type C is
  two copies of Type A glued together.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE FORMAL DEFINITION (TYPE I)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION (UPPER LIMIT INFINITE)

  Let f be a function that is integrable on every finite interval [a, b] with
  b ≥ a. Then:

    ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx

  provided this limit exists (as a finite number). If the limit exists and
  equals L, we say the improper integral CONVERGES and its value is L. If the
  limit does not exist, or is +∞, or is −∞, we say the integral DIVERGES.

DEFINITION (LOWER LIMIT INFINITE)

  Similarly:

    ∫₋∞^b f(x) dx = lim_{a→−∞} ∫ₐ^b f(x) dx

  provided this limit exists and is finite.

REMARKS ON THE DEFINITION

  - The integrand f may be of either sign. If f ≥ 0 the integral represents an
    area; if f changes sign the integral is a signed area and convergence means
    the signed areas approach a limit.
  - "Diverges" is a blanket term. It covers three distinct situations:
      (i)  the limit is +∞;
      (ii) the limit is −∞;
      (iii) the limit does not exist (for example, it oscillates without
           settling down).
  - When the limit is ±∞ we sometimes say the integral "diverges to infinity."
    When the limit fails to exist we say it "diverges by oscillation."
  - The definition does not require f to be nonnegative, nor does it require f
    to be monotone. It requires only integrability on each finite [a, b].

A SUBTLE POINT

  The definition does NOT require f(x) → 0 as x → ∞. It is perfectly possible
  for an integrand to have no limit at infinity and yet to have a convergent
  improper integral (for example, a rapidly oscillating function with shrinking
  envelope). However, in the standard examples, f → 0 is the typical situation
  and is necessary but not sufficient for convergence (Section 9).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONVERGENCE AND DIVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are exactly two possible outcomes for an improper integral.

  CONVERGENT

    If:

      lim_{b→∞} ∫ₐ^b f(x) dx = L

    where L is a FINITE real number, then:

      ∫ₐ^∞ f(x) dx converges to L.

  DIVERGENT

    If:

      lim_{b→∞} ∫ₐ^b f(x) dx

    is +∞, or −∞, or does not exist, then:

      ∫ₐ^∞ f(x) dx diverges.

THE LOGICAL STRUCTURE

  Convergence is an existence statement: the limit exists and is finite.
  Divergence is the negation: the limit either fails to exist or fails to be
  finite.

  Therefore:
    - to PROVE convergence you must evaluate the limit (or bound it) and show
      it is a finite number;
    - to PROVE divergence you must show that the limit is infinite or does not
      exist (or that the relevant bound blows up).

A CAUTION ABOUT NOTATION

  It is common to write:

    ∫₁^∞ 1/x² dx = 1

  and to say the integral "equals" 1. This is correct only in the sense that
  the improper integral CONVERGES TO 1. An improper integral does not have a
  value by the ordinary definition of the definite integral; it acquires a
  value by the limiting definition. Writing "= 1" is an abbreviation for
  "converges to 1."

  It is WRONG to write "∫₁^∞ 1/x dx = ∞" as if ∞ were a value. The correct
  statement is "∫₁^∞ 1/x dx diverges (to +∞)."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. GEOMETRIC INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a nonnegative integrand f ≥ 0, the improper integral:

  ∫ₐ^∞ f(x) dx

represents the AREA of the region bounded by:

  - the graph y = f(x);
  - the x-axis;
  - the vertical line x = a;
  - and extending indefinitely to the right.

The definition says: this infinite region has area L exactly when the finite
regions from a to b have areas that approach L as b → ∞.

THE COUNTERINTUITIVE FACT

  An infinitely long region can have FINITE area. The example:

    ∫₁^∞ 1/x² dx = 1

  is the standard illustration. The region under y = 1/x² for x ≥ 1 is
  infinitely long to the right, but its total area is exactly 1.

  The reason is that the height 1/x² falls off fast enough: doubling x divides
  the height by 4, so the tails contribute ever less.

WHEN THE AREA IS INFINITE

  For:

    ∫₁^∞ 1/x dx

  the region under y = 1/x for x ≥ 1 is also infinitely long, but this time its
  area is INFINITE. The height 1/x falls off only as fast as the width grows,
  so each doubling of the interval [1, 2], [2, 4], [4, 8], ... contributes the
  same amount ln 2, and infinitely many such contributions sum to infinity.

THE COMPARISON PICTURE

  If you shrink the region vertically (replace 1/x by 1/x²), the area can drop
  from infinite to finite. If you stretch it (replace 1/x² by 1/x), the area can
  jump from finite to infinite. The threshold behavior is the content of the
  p-integral test (Section 10).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE: A CONVERGENT IMPROPER INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₁^∞ 1/x² dx.

STEP 1: CONVERT TO A LIMIT

  ∫₁^∞ 1/x² dx = lim_{b→∞} ∫₁^b 1/x² dx.

STEP 2: REWRITE THE INTEGRAND IN POWER FORM

  1/x² = x⁻².

STEP 3: FIND THE ANTIDERIVATIVE

  ∫ x⁻² dx = x⁻¹/(−1) = −1/x.

STEP 4: EVALUATE OVER THE FINITE INTERVAL [1, b]

  ∫₁^b x⁻² dx = [−1/x]₁^b = −1/b − (−1/1) = 1 − 1/b.

STEP 5: TAKE THE LIMIT

  lim_{b→∞} (1 − 1/b) = 1 − 0 = 1.

CONCLUSION

  ∫₁^∞ 1/x² dx = 1, and the integral CONVERGES.

WHY IT CONVERGES

  The finite-interval integral 1 − 1/b approaches 1 because the term 1/b
  vanishes. Geometrically, the missing tail from b to ∞ has area exactly 1/b,
  which goes to zero as b → ∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE: A DIVERGENT IMPROPER INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate:

  ∫₁^∞ 1/x dx.

STEP 1: CONVERT TO A LIMIT

  ∫₁^∞ 1/x dx = lim_{b→∞} ∫₁^b 1/x dx.

STEP 2: FIND THE ANTIDERIVATIVE

  ∫ 1/x dx = ln|x|.

STEP 3: EVALUATE OVER [1, b]

  ∫₁^b 1/x dx = [ln x]₁^b = ln b − ln 1 = ln b.

STEP 4: TAKE THE LIMIT

  lim_{b→∞} ln b = +∞.

CONCLUSION

  ∫₁^∞ 1/x dx DIVERGES (to +∞).

THE LESSON

  Although 1/x → 0 as x → ∞, the area is still infinite. The function does not
  decrease fast enough. This example is the single most important warning in
  the topic: DECAY TO ZERO IS NOT ENOUGH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. A FUNCTION APPROACHING ZERO DOES NOT GUARANTEE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

It is tempting to reason:

  "If f(x) → 0 as x → ∞, then eventually the height is tiny, so the area must
   be finite."

That reasoning is FALSE. Here is the counterexample:

  lim_{x→∞} 1/x = 0,        but        ∫₁^∞ 1/x dx diverges.

The height does go to zero, but the width is infinite, and the two effects
balance exactly at the borderline case 1/x. Compare:

  lim_{x→∞} 1/x² = 0,       and        ∫₁^∞ 1/x² dx = 1 (converges).

Both integrands approach zero. The difference is the RATE of approach.

THE QUANTITATIVE STATEMENT

  What matters is not whether f(x) → 0, but how fast. For power functions
  1/xᵖ, the borderline is p = 1:

    - p > 1:  decay is fast enough  →  convergence;
    - p ≤ 1:  decay is too slow    →  divergence.

  The case p = 1 is the exact threshold, and it diverges (by the thinnest
  possible margin). This is why the p-test is stated with a strict inequality
  p > 1 for convergence.

THE GENERAL PRINCIPLE

  Convergence of ∫ₐ^∞ f(x) dx is a competition between the decay of f and the
  growth of the interval. The function must decay faster than 1/x, in a sense
  made precise by the comparison tests (Sections 18–19).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE p-INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most useful single result in this topic is the p-integral test.

THE STATEMENT

  For any real number p:

    ∫₁^∞ 1/xᵖ dx  CONVERGES  if  p > 1,

    ∫₁^∞ 1/xᵖ dx  DIVERGES   if  p ≤ 1.

THE THRESHOLD

  The threshold is p = 1. This is the harmonic integral ∫₁^∞ 1/x dx, which
  diverges. Every exponent strictly greater than 1 converges; every exponent
  less than or equal to 1 diverges.

WHY THE BASE POINT IS 1

  The lower limit 1 is chosen for convenience. For any fixed a > 0, the integral
  ∫ₐ^∞ 1/xᵖ dx has the same convergence behavior, because the difference
  ∫ₐ^1 1/xᵖ dx is a finite ordinary integral (a number) that cannot affect
  convergence. Only the tail matters.

VALUE WHEN IT CONVERGES

  For p > 1:

    ∫₁^∞ 1/xᵖ dx = 1/(p − 1).

  This formula is derived in Section 13.

HOW TO USE THE TEST

  1. Write the integrand in the form 1/xᵖ (or a constant multiple of it).
  2. Identify p.
  3. Compare p with 1:
       p > 1  →  converges;
       p ≤ 1  →  diverges.
  4. If a value is requested and p > 1, use the formula (with the constant
     multiple and the lower limit adjusted as needed).

CAUTION

  The p-test applies directly only to integrands that are constant multiples of
  1/xᵖ, or that can be compared to such a multiple. For more complicated
  integrands, use the comparison test (Section 18) or the limit comparison test
  (Section 19), reducing the integrand to its dominant power behavior at
  infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. PROOF OF THE p-TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The p-test is proved by evaluating the limit definition in two cases.

CASE 1: p = 1

  ∫₁^∞ 1/x dx = lim_{b→∞} ∫₁^b 1/x dx = lim_{b→∞} ln b = +∞.

  Diverges.

CASE 2: p ≠ 1

  The antiderivative of x⁻ᵖ is x^(1−p)/(1−p). Therefore:

    ∫₁^b x⁻ᵖ dx = [x^(1−p)/(1−p)]₁^b = (b^(1−p) − 1)/(1−p).

  Now take the limit as b → ∞. The behavior depends on the exponent 1 − p:

    - If p > 1, then 1 − p < 0, so b^(1−p) = 1/b^(p−1) → 0. Hence:

        lim_{b→∞} (b^(1−p) − 1)/(1−p) = (0 − 1)/(1−p) = 1/(p − 1),

      a finite number. CONVERGES.

    - If p < 1, then 1 − p > 0, so b^(1−p) → ∞. Hence the limit is ±∞.
      DIVERGES.

COMBINING THE CASES

  p > 1: converges (to 1/(p − 1)).
  p = 1: diverges (to +∞).
  p < 1: diverges (to +∞).

  This establishes the p-test in full. ∎

THE ONE-LINE SUMMARY OF THE PROOF

  The exponent 1 − p controls everything: negative exponent (p > 1) sends
  b^(1−p) to zero and produces a finite answer; nonnegative exponent (p ≤ 1)
  sends it to infinity and produces divergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES USING THE p-TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 12.1

  ∫₁^∞ 1/x² dx.

  Here p = 2. Since 2 > 1, the integral CONVERGES. Value: 1/(2 − 1) = 1. ✓

EXAMPLE 12.2

  ∫₁^∞ 1/x³ dx.

  Here p = 3. Since 3 > 1, CONVERGES. Value: 1/(3 − 1) = 1/2. ✓

EXAMPLE 12.3

  ∫₁^∞ 1/x^1.5 dx.

  Here p = 1.5. Since 1.5 > 1, CONVERGES. Value: 1/(1.5 − 1) = 2. ✓

EXAMPLE 12.4

  ∫₁^∞ 1/√x dx.

  Rewrite: 1/√x = 1/x^(1/2) = x⁻¹/². So p = 1/2. Since 1/2 ≤ 1, DIVERGES. ✓

EXAMPLE 12.5

  ∫₁^∞ 1/x dx.

  Here p = 1. Since p ≤ 1, DIVERGES. ✓

EXAMPLE 12.6 (FOURTH-ROOT CASE)

  ∫₁^∞ 1/x^(1/4) dx.

  Here p = 1/4. Since 1/4 ≤ 1, DIVERGES. ✓

EXAMPLE 12.7 (NEGATIVE EXPONENT IN THE INTEGRAND)

  ∫₁^∞ x dx.

  Rewrite as ∫₁^∞ 1/x^(−1) dx, so p = −1. Since −1 ≤ 1, DIVERGES. ✓
  (Of course, directly: the antiderivative is x²/2, which blows up.)

EXAMPLE 12.8 (CONSTANT MULTIPLE)

  ∫₁^∞ 5/x⁴ dx.

  The constant 5 does not affect convergence. Here p = 4 > 1, so CONVERGES.
  Value: 5 · 1/(4 − 1) = 5/3. ✓

EXAMPLE 12.9 (SHIFTED LOWER LIMIT)

  ∫₃^∞ 1/x² dx.

  Convergence depends only on the tail, so p = 2 > 1 gives CONVERGENCE. The
  value is different from the base case:

    ∫₃^∞ 1/x² dx = lim_{b→∞} [−1/x]₃^b = 0 + 1/3 = 1/3. ✓

THE HABIT TO BUILD

  Before doing any integration, rewrite the integrand as a pure power (times a
  constant if necessary), read off p, and decide convergence immediately. This
  saves enormous time and prevents wasted effort on divergent integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE GENERAL FORMULA FOR p > 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For:

  ∫₁^∞ 1/xᵖ dx    with p > 1,

the antiderivative is:

  ∫ x⁻ᵖ dx = x^(1−p)/(1−p).

Therefore:

  ∫₁^∞ 1/xᵖ dx = lim_{b→∞} (b^(1−p) − 1)/(1−p).

Because p > 1 we have 1 − p < 0, so:

  b^(1−p) → 0  as b → ∞.

Thus:

  ∫₁^∞ 1/xᵖ dx = (0 − 1)/(1−p) = 1/(p − 1).

THE FORMULA

  ∫₁^∞ 1/xᵖ dx = 1/(p − 1)    for p > 1.

WORKED CHECK WITH p = 3

  ∫₁^∞ 1/x³ dx = 1/(3 − 1) = 1/2. ✓

WORKED CHECK WITH p = 2

  ∫₁^∞ 1/x² dx = 1/(2 − 1) = 1. ✓

THE GENERAL LOWER LIMIT a > 0

  For a general lower limit a > 0 and p > 1:

    ∫ₐ^∞ 1/xᵖ dx = lim_{b→∞} (b^(1−p) − a^(1−p))/(1−p) = a^(1−p)/(p − 1).

  In particular for p = 2:

    ∫ₐ^∞ 1/x² dx = 1/a.

  This matches the direct calculation: [−1/x]ₐ^∞ = 0 + 1/a = 1/a. ✓

A USEFUL SPECIAL CASE

  ∫ₐ^∞ 1/x² dx = 1/a    (a > 0).

  This is worth remembering; it appears constantly in geometry and physics
  applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. INTEGRALS WITH LOWER LIMIT −∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The lower-infinite case is handled by the mirror-image definition:

  ∫₋∞^b f(x) dx = lim_{a→−∞} ∫ₐ^b f(x) dx.

Here the variable a runs off to −∞ (not +∞), and the finite interval is [a, b].

WORKED EXAMPLE 14.1

  Evaluate ∫₋∞^0 eˣ dx.

  STEP 1: limit form:

    lim_{a→−∞} ∫ₐ^0 eˣ dx.

  STEP 2: antiderivative:

    ∫ eˣ dx = eˣ.

  STEP 3: evaluate over [a, 0]:

    [eˣ]ₐ^0 = e⁰ − eᵃ = 1 − eᵃ.

  STEP 4: take the limit as a → −∞:

    As a → −∞, eᵃ → 0. Therefore the limit is 1 − 0 = 1.

  CONCLUSION:

    ∫₋∞^0 eˣ dx = 1, CONVERGES. ✓

WORKED EXAMPLE 14.2

  Evaluate ∫₋∞^0 1/x² dx.

  Caution: the integrand 1/x² is unbounded at x = 0, so this is actually a
  mixed Type I / Type II problem. As written with endpoint 0 it is improper
  for two reasons. If instead we take ∫₋∞^(−1) 1/x² dx:

    lim_{a→−∞} ∫ₐ^(−1) x⁻² dx = lim_{a→−∞} [−1/x]ₐ^(−1)
      = lim_{a→−∞} (1 + 1/a) = 1.

  CONVERGES to 1. ✓

WORKED EXAMPLE 14.3

  Evaluate ∫₋∞^0 1/x d again improper at 0, so adjust to ∫₋∞^(−1) 1/x dx:

    lim_{a→−∞} [ln|x|]ₐ^(−1) = lim_{a→−∞} (ln 1 − ln|a|) = −∞.

  DIVERGES. ✓

WORKED EXAMPLE 14.4 (SUBSTITUTION TO A TYPE A INTEGRAL)

  ∫₋∞^b f(x) dx. Substitute u = −x, dx = −du. As x runs from −∞ to b, u runs
  from +∞ to −b, so:

    ∫₋∞^b f(x) dx = ∫_(−b)^∞ f(−u) du,

  which is a Type A integral. This reflection trick reduces every lower-infinite
  problem to an upper-infinite one.

THE MIRROR RULE

  For a p-integral with lower limit −∞:

    ∫₋∞^(−1) 1/|x|ᵖ dx

  has exactly the same convergence behavior as ∫₁^∞ 1/xᵖ dx: it converges iff
  p > 1. The reason is that the substitution u = −x turns it into the
  upper-infinite case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. INTEGRALS WITH BOTH LIMITS INFINITE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Now consider:

  ∫₋∞^∞ f(x) dx.

This is more subtle than the one-sided cases. We CANNOT write a single limit in
which both endpoints move simultaneously, because the two ends are independent
and can behave differently.

THE DEFINITION (SPLIT AT A FINITE POINT)

  Choose any finite point c (conveniently, c = 0). Then:

    ∫₋∞^∞ f(x) dx = ∫₋∞^c f(x) dx + ∫_c^∞ f(x) dx,

  where each term on the right is an improper integral of one-sided type.

  The integral ∫₋∞^∞ f(x) dx CONVERGES if and only if BOTH one-sided integrals
  converge. In that case its value is the sum of the two values. If either
  one-sided integral diverges, the whole integral DIVERGES.

THE INDEPENDENCE OF THE SPLIT POINT

  The choice of c does not affect convergence or the value. If c and c' are two
  finite points, then:

    ∫₋∞^c f + ∫_c^∞ f = ∫₋∞^c' f + ∫_c'^∞ f,

  because the difference is the ordinary finite integral ∫_c^c' f, which is a
  fixed number. So any convenient finite c may be used.

WHY WE SPLIT

  Suppose the integral contains behavior at both ends. We must determine
  independently whether the area on the left converges and whether the area on
  the right converges. It is entirely possible for one side to converge while
  the other diverges.

  Therefore: BOTH sides must converge for the entire integral to converge.

THE FORBIDDEN SHORTCUT

  It is WRONG to write:

    ∫₋∞^∞ f(x) dx = lim_{b→∞} ∫_(−b)^b f(x) dx.

  This "symmetric limit" is a different object (the Cauchy principal value,
  Section 17). It can exist even when the proper improper integral diverges.

WORKED EXAMPLE 15.1

  ∫₋∞^∞ 1 dx.

  Split at 0:

    ∫₋∞^0 1 dx + ∫_0^∞ 1 dx.

  The first is lim_{a→−∞} [x]ₐ^0 = lim_{a→−∞} (0 − a) = +∞ → diverges.
  The second is lim_{b→∞} [x]_0^b = lim_{b→∞} b = +∞ → diverges.

  Both diverge, so ∫₋∞^∞ 1 dx DIVERGES. ✓ (Intuitively: infinite area under the
  constant line y = 1.)

WORKED EXAMPLE 15.2

  ∫₋∞^∞ 1/(1 + x²) dx.

  Split at 0:

    ∫₋∞^0 1/(1 + x²) dx + ∫_0^∞ 1/(1 + x²) dx.

  Antiderivative: arctan x.

  Right side: lim_{b→∞} [arctan x]_0^b = lim_{b→∞} (arctan b − 0) = π/2.

  Left side: lim_{a→−∞} [arctan x]ₐ^0 = 0 − (−π/2) = π/2.

  Both converge, so the whole integral CONVERGES to π/2 + π/2 = π. ✓

WORKED EXAMPLE 15.3 (ONE SIDE CONVERGES, THE OTHER DIVERGES)

  Consider a function equal to 1/x² for x ≥ 1 and equal to 1 for x ≤ −1, with
  a harmless bridge on [−1, 1]. Then the right tail converges (p = 2 > 1) but
  the left tail diverges (the integrand is constant 1 over an infinite
  interval). Hence the two-sided integral DIVERGES. This illustrates why both
  sides must be checked.

WORKED EXAMPLE 15.4 (SYMMETRIC INTEGRAND)

  If f is EVEN (f(−x) = f(x)), then:

    ∫₋∞^∞ f(x) dx = 2 ∫_0^∞ f(x) dx,

  provided the right-hand integral converges. Both sides are then equal and the
  convergence question reduces to the one-sided case.

  If f is ODD (f(−x) = −f(x)), then the two sides have opposite signs. The
  two-sided improper integral converges only if each side converges separately
  (which is rare for odd functions). When it does, the sum is 0. But do NOT
  conclude the integral is 0 merely by oddnes see Section 17.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHY WE SPLIT AT A FINITE POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reason for splitting is that the two ends of an infinite interval are
INDEPENDENT. There is no reason for the left end and the right end to "cancel"
or to "keep pace."

THE ANALOGY

  Think of the improper integral as the total area of a region with two infinite
  wings. The area of the whole region is the sum of the areas of the wings.
  The sum makes sense as a finite number only if each wing has finite area. If
  one wing has infinite area, the total is infinite regardless of what the other
  wing does.

THE FAILURE OF "BALANCING" DIVERGENCES

  Suppose the left wing has area +∞ and the right wing has area −∞. Formally
  "+∞ + (−∞)" is not defined. The improper integral is declared DIVERGENT, and
  we refuse to assign a value. There is no meaningful sense in which the two
  infinities "cancel" in the improper-integral framework.

  (Section 17 shows that a different conventio the principal valu can
  assign a number in some such cases, but that number is NOT the value of the
  improper integral.)

THE OPERATIONAL RULE

  To test ∫₋∞^∞ f(x) dx:

  1. Choose a finite c (usually 0).
  2. Test ∫₋∞^c f(x) dx. If it diverges, STOP: the whole integral diverges.
  3. Test ∫_c^∞ f(x) dx. If it diverges, STOP: the whole integral diverges.
  4. If both converge, add the two values.

  Never combine the two endpoints into a single limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE CAUCHY PRINCIPAL VALUE (CONTRAST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is a second, weaker way to assign a number to a two-sided improper
integral, called the CAUCHY PRINCIPAL VALUE:

  PV ∫₋∞^∞ f(x) dx = lim_{b→∞} ∫_(−b)^b f(x) dx.

This forces the two endpoints to move SYMMETRICALLY. It is NOT the definition
of the improper integral; it is a different object.

COMPARISON

  Improper integral:
    lim_{a→−∞} ∫ₐ^c f + lim_{b→∞} ∫_c^b f    (two independent limits).

  Cauchy principal value:
    lim_{b→∞} ∫_(−b)^b f                      (one symmetric limit).

THE KEY FACTS

  - If the improper integral converges, then the principal value exists and
    equals the improper integral. (One direction of implication.)
  - The converse FAILS: the principal value can exist while the improper
    integral diverges.

THE CLASSIC EXAMPLE

  f(x) = x. Then:

    ∫_(−b)^b x dx = 0 for every b,

  so the principal value is 0. But:

    ∫₋∞^0 x dx and ∫_0^∞ x dx

  both diverge, so the improper integral ∫₋∞^∞ x dx DIVERGES. The principal
  value 0 is not the value of the improper integral.

ANOTHER EXAMPLE

  f(x) = x/(1 + x²). This is odd, so the principal value is 0, but each
  one-sided integral diverges (the antiderivative is (1/2)ln(1 + x²), which
  grows without bound). Again: PV = 0, improper integral diverges.

WHAT THIS MEANS FOR PROBLEM SOLVING

  When a problem asks for ∫₋∞^∞ f(x) dx, the answer is governed by the improper
  integral definition (split at a finite point, both sides converge). Do NOT use
  a symmetric limit unless the problem explicitly says "principal value."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many integrands have no elementary antiderivative (for example, e^(−x²) or
1/(x² + 1) is fine but 1/(x³ + 1)^(1/2) is not elementary in a simple form).
For such integrands we decide convergence by COMPARISON with a known integral.

THE STATEMENT (DIRECT COMPARISON TEST)

  Suppose that for all x sufficiently large (say x ≥ M):

    0 ≤ f(x) ≤ g(x).

  Then:

    - If ∫ₐ^∞ g(x) dx converges, then ∫ₐ^∞ f(x) dx also converges.
    - If ∫ₐ^∞ f(x) dx diverges, then ∫ₐ^∞ g(x) dx also diverges.

  (Here a ≥ M. The values of the integrands on any finite initial interval do
  not affect convergence.)

WHY IT WORKS

  The convergence of ∫ₐ^∞ g says the area under g is finite. Since f sits
  below g and is nonnegative, the area under f is at most the area under g, so
  it is finite too. Conversely, if the area under f is infinite, then the area
  under the larger function g is also infinite.

THE DIRECTION OF THE INEQUALITY

  The test is about the SMALLER function inheriting convergence from the LARGER
  one, and the LARGER function inheriting divergence from the SMALLER one.

    smaller converges  ←  larger converges       (if g converges, f converges)
    smaller diverges   →  larger diverges         (if f diverges, g diverges)

  The two "useless" directions (larger diverges, smaller converges) do not
  settle anything.

THE NONNEGATIVITY REQUIREMENT

  The comparison must be with NONNEGATIVE functions on the tail. For integrands
  of mixed sign, first take absolute values and test absolute convergence
  (Section 20).

WORKED EXAMPLE 18.1

  Does ∫₁^∞ 1/(x² + 1) dx converge?

  For x ≥ 1:

    x² + 1 > x²,   so   1/(x² + 1) < 1/x².

  We know ∫₁^∞ 1/x² dx converges (p = 2 > 1). Since 0 < 1/(x² + 1) < 1/x²,
  the comparison test gives: ∫₁^∞ 1/(x² + 1) dx CONVERGES. ✓

WORKED EXAMPLE 18.2

  Does ∫₁^∞ 1/(x + 1) dx converge?

  For x ≥ 1:

    x + 1 > x,   so   1/(x + 1) < 1/x.

  That upper bound diverges (p = 1), so it gives no information. Try the other
  direction: for x ≥ 1:

    x + 1 ≤ 2x,   so   1/(x + 1) ≥ 1/(2x).

  And ∫₁^∞ 1/(2x) dx = (1/2) ∫₁^∞ 1/x dx diverges. Since the smaller function
  1/(x + 1) dominates a divergent function, ∫₁^∞ 1/(x + 1) dx DIVERGES. ✓

WORKED EXAMPLE 18.3

  Does ∫₁^∞ e^(−x) dx converge?

  For x ≥ 1:

    0 < e^(−x) ≤ e^(−1) · e^(−(x−1) but simpler: we can integrate directly.

  ∫₁^∞ e^(−x) dx = lim_{b→∞} [−e^(−x)]₁^b = 0 + e^(−1) = 1/e. CONVERGES. ✓

  (In fact e^(−x) decays faster than any 1/xᵖ, so comparison with 1/x² works:
  for large x, e^(−x) < 1/x².)

WORKED EXAMPLE 18.4 (COMPARISON WITH A GEOMETRIC BOUND)

  Does ∫₁^∞ 1/(x² + sin x) dx converge?

  Since sin x ≥ −1, we have x² + sin x ≥ x² − 1. For x ≥ 2:

    x² − 1 ≥ x²/2,   so   0 < 1/(x² + sin x) ≤ 2/x².

  Since ∫ 2/x² dx converges, the given integral CONVERGES. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE LIMIT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Direct comparison often requires delicate inequalities. The LIMIT COMPARISON
TEST replaces them with a single limit.

THE STATEMENT

  Let f, g be positive (eventually) on [a, ∞), and suppose that:

    lim_{x→∞} f(x)/g(x) = L,

  where L is a finite positive number (0 < L < ∞). Then:

    ∫ₐ^∞ f(x) dx and ∫ₐ^∞ g(x) dx

  either BOTH converge or BOTH diverge.

THE INTUITION

  If the ratio f/g tends to a positive finite constant L, then eventually f and
  g are "the same size" up to a constant factor: L/2 ≤ f/g ≤ 2L for large x.
  Multiplying by g gives (L/2)g ≤ f ≤ 2L g, and the comparison test then makes
  the two integrals have the same convergence behavior.

THE EXTENDED VERSIONS

  - If L = 0 and ∫ₐ^∞ g dx converges, then ∫ₐ^∞ f dx converges.
  - If L = ∞ and ∫ₐ^∞ g dx diverges, then ∫ₐ^∞ f dx diverges.

HOW TO CHOOSE g

  Look at the dominant behavior of f(x) as x → ∞. Keep the highest power of x
  in the numerator and the highest power in the denominator, and take their
  ratio. That is the candidate g(x) = 1/xᵖ for some p.

  Then the p-test decides convergence of g, and the limit comparison test
  transfers the answer to f.

WORKED EXAMPLE 19.1

  Does ∫₁^∞ (x + 1)/(x³ + 2) dx converge?

  Dominant behavior: numerator ~ x, denominator ~ x³, so f(x) ~ x/x³ = 1/x².

  Take g(x) = 1/x². Compute:

    lim_{x→∞} f(x)/g(x) = lim_{x→∞} (x + 1)x²/(x³ + 2)
      = lim_{x→∞} (x³ + x²)/(x³ + 2) = 1.

  L = 1 is finite and positive, so f and g have the same convergence behavior.
  Since g = 1/x² converges (p = 2 > 1), the given integral CONVERGES. ✓

WORKED EXAMPLE 19.2

  Does ∫₁^∞ 1/√(x³ + 1) dx converge?

  Dominant behavior: denominator ~ x^(3/2), so f(x) ~ 1/x^(3/2).

  Take g(x) = 1/x^(3/2). Compute:

    lim_{x→∞} f(x)/g(x) = lim_{x→∞} x^(3/2)/√(x³ + 1)
      = lim_{x→∞} x^(3/2)/x^(3/2) · 1/√(1 + 1/x³) = 1.

  L = 1, and g converges (p = 3/2 > 1), so the integral CONVERGES. ✓

WORKED EXAMPLE 19.3

  Does ∫₁^∞ 1/(x + √x) dx converge?

  Dominant behavior: for large x, x dominates √x, so denominator ~ x, hence
  f(x) ~ 1/x.

  Take g(x) = 1/x. Compute:

    lim_{x→∞} f(x)/g(x) = lim_{x→∞} x/(x + √x) = lim_{x→∞} 1/(1 + 1/√x) = 1.

  L = 1, and g = 1/x diverges (p = 1), so the integral DIVERGES. ✓

WORKED EXAMPLE 19.4

  Does ∫₁^∞ (2x² + 3)/(x⁴ + x + 1) dx converge?

  Dominant behavior: 2x²/x⁴ = 2/x².

  Take g(x) = 1/x². Compute:

    lim_{x→∞} f(x)/g(x) = lim_{x→∞} (2x² + 3)x²/(x⁴ + x + 1)
      = lim_{x→∞} (2x⁴ + 3x²)/(x⁴ + x + 1) = 2.

  L = 2 is finite and positive, and g converges, so the integral CONVERGES. ✓

THE DOMINANT-TERM RULE OF THUMB

  For a rational function P(x)/Q(x) with deg P = m and deg Q = n, the tail
  behaves like x^(m−n), so the integral converges iff n − m > 1. This is the
  p-test with p = n − m.

  - deg Q − deg P > 1  →  converges.
  - deg Q − deg P ≤ 1  →  diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. ABSOLUTE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The comparison tests require nonnegative integrands. Many integrands change
sign. The standard remedy is to test ABSOLUTE CONVERGENCE.

DEFINITION

  ∫ₐ^∞ f(x) dx converges ABSOLUTELY if ∫ₐ^∞ |f(x)| dx converges.

THE THEOREM

  If ∫ₐ^∞ |f(x)| dx converges, then ∫ₐ^∞ f(x) dx converges, and:

    |∫ₐ^∞ f(x) dx| ≤ ∫ₐ^∞ |f(x)| dx.

  (Absolute convergence implies ordinary convergence.)

THE CONVERSE FAILS

  ∫ₐ^∞ f(x) dx can converge while ∫ₐ^∞ |f(x)| dx diverges. This is called
  CONDITIONAL CONVERGENCE.

THE CLASSIC EXAMPLE (CONDITIONAL CONVERGENCE)

  ∫₁^∞ (sin x)/x dx converges (by Dirichlet's test / integration by parts),
  but ∫₁^∞ |sin x|/x dx diverges. So the convergence is conditional.

WORKED EXAMPLE 20.1

  Does ∫₁^∞ (cos x)/x² dx converge?

  Take absolute values:

    |(cos x)/x²| ≤ 1/x².

  Since ∫₁^∞ 1/x² dx converges, so does ∫₁^∞ |(cos x)/x²| dx. Hence the
  original integral converges (in fact, absolutely). ✓

WORKED EXAMPLE 20.2

  Does ∫₁^∞ (sin x)/x dx converge?

  Direct integration is impossible in elementary terms. However, integration by
  parts shows convergence, while the absolute-value integral diverges. The
  integral converges conditionally. ✓

PRACTICAL ADVICE

  When the integrand changes sign and the absolute-value integral converges,
  you are done (absolute convergence). When the absolute-value integral
  diverges, you must work harder: use integration by parts, Dirichlet's test,
  or the alternating-series analogy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. TYPE I VS TYPE II IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are two major types of improper integrals, and it is essential to tell
them apart.

TYPE I: INFINITE INTERVAL

  Example: ∫₁^∞ f(x) dx.

  The interval of integration is infinite. The impropriety comes from the
  LIMITS, not from the integrand. The limit definition introduces a variable
  tending to ±∞.

TYPE II: INFINITE DISCONTINUITY

  Example: ∫₀¹ 1/√x dx.

  The interval is finite, but the integrand becomes unbounded at x = 0. The
  impropriety comes from the INTEGRAND. The limit definition replaces the bad
  endpoint by a variable approaching it from inside the interval:

    ∫₀¹ 1/√x dx = lim_{c→0⁺} ∫_c^1 1/√x dx.

COMPARISON TABLE

  FEATURE              TYPE I                       TYPE II
  ───────────────────  ───────────────────────────  ─────────────────────────────
  Source of trouble    infinite interval            unbounded integrand
  Interval             unbounded                    bounded (finite)
  Integrand            usually bounded on [a, ∞)    blows up at an endpoint or
                                                    interior point
  Limit variable       b → ∞ or a → −∞              c → endpoint from inside
  Example              ∫₁^∞ 1/x² dx = 1             ∫₀¹ 1/√x dx = 2
  p-test analogue      ∫₁^∞ 1/xᵖ dx                ∫₀¹ 1/xᵖ dx
  Convergence rule     p > 1 converges              p < 1 converges

MIXED CASES

  An integral can be improper for BOTH reasons simultaneously. Example:

    ∫₀^∞ 1/x² dx

  is improper at ∞ (Type I) and at 0 (Type II). It must be split at a finite
  point c > 0:

    ∫₀^∞ 1/x² dx = ∫₀^c 1/x² dx + ∫_c^∞ 1/x² dx.

  Each piece is tested separately. In this example, the piece near 0 diverges
  (p = 2 ≥ 1 for Type II, which requires p < 1), and the piece near ∞ converges
  (p = 2 > 1). Since one piece diverges, the whole integral diverges.

THE FOCUS OF THIS GUIDE

  This guide treats Type I. The limit mechanics are the same in spirit, but the
  convergence criteria differ: for Type I the p-test threshold is p > 1; for
  Type II the threshold is p < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. INTEGRATION TECHNIQUES USED IN PRACTICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluating the finite-interval integral ∫ₐ^b f(x) dx before taking the limit
requires the standard integration techniques. Here are the ones that appear
most often.

POWER REWRITING

  Turn radicals and reciprocals into powers:

    1/√x = x^(−1/2),  1/x³ = x^(−3),  √(x) = x^(1/2),  1/(x√x) = x^(−3/2).

  This is the single most common first step.

SUBSTITUTION

  For integrands like x e^(−x²) or x/(1 + x²)², set u = the "inner" expression.
  Remember to change the limits, or to substitute back before evaluating.

  EXAMPLE: ∫₀^∞ x e^(−x²) dx. Let u = x², du = 2x dx. As x: 0 → ∞, u: 0 → ∞.
  The integral becomes (1/2) ∫₀^∞ e^(−u) du = (1/2)(1) = 1/2. ✓

INTEGRATION BY PARTS

  For products like x e^(−x), x sin x, ln x / x², integrate by parts:

    ∫ u dv = uv − ∫ v du.

  With improper limits, the boundary term uv is evaluated at ∞ via a limit.
  Often the boundary term vanishes because the exponential dominates the
  polynomial.

  EXAMPLE: ∫₁^∞ (ln x)/x² dx. Let u = ln x, dv = x^(−2) dx; then du = (1/x) dx,
  v = −1/x. The boundary term [−(ln x)/x]₁^∞ → 0 (since ln x grows slower than
  x), and the remaining integral is ∫₁^∞ 1/x² dx = 1. So the value is 1. ✓

PARTIAL FRACTIONS

  For rational integrands, decompose into partial fractions first, then integrate
  each term and take limits. Each partial-fraction term is either a power 1/xᵏ
  or a logarithmic/arctangent form, and the p-test plus the arctan limit handle
  the limit step.

TRIGONOMETRIC SUBSTITUTION

  For integrands with √(x² ± a²), substitute x = a tan θ or x = a sec θ. The
  limit at infinity corresponds to θ → π/2 (for tan) or θ → π/2 (for sec), and
  the trigonometric limit is usually finite.

THE PRINCIPLE

  No special "improper integration technique" exists. You always:

    1. evaluate the ordinary antiderivative,
    2. plug in the finite bound and the lower limit,
    3. take the limit of the resulting expression.

  The difficulty, when there is one, is entirely in steps 1 and 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. BEHAVIOUR AT INFINITY AND ASYMPTOTIC REASONING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before computing anything, it is often possible to predict convergence from the
asymptotic behavior of f(x) as x → ∞.

THE ASYMPTOTIC COMPARISON PRINCIPLE

  If f(x) ~ C/xᵖ as x → ∞ (meaning the ratio f(x)/(C/xᵖ) → 1), then:

    ∫ₐ^∞ f(x) dx converges iff p > 1.

  This is the limit comparison test in its most practical form.

HOW TO FIND THE DOMINANT POWER

  For a rational function, keep the highest power of x in the numerator and in
  the denominator and take their ratio. For expressions involving roots and
  logs, do the same after converting to powers.

  Examples:

    (3x² + 1)/(x⁵ − x)  ~  3x²/x⁵ = 3/x³          (p = 3 > 1: converges)
    1/(x ln x)          ~  1/(x ln x)             (slower than any 1/xᵖ, p > 1;
                                                   actually diverges)
    1/(x (ln x)²)       ~  1/(x (ln x)²)          (converge the log adds
                                                   enough decay)
    e^(−x)              ~  faster than any 1/xᵖ   (converges)

THE LOGARITHMIC BORDERLINE

  The family 1/(x (ln x)ᵖ) is a useful second borderline:

    ∫₂^∞ 1/(x (ln x)ᵖ) dx converges iff p > 1.

  This shows that "p > 1 in 1/xᵖ" is not the only criterion; the logs can shift
  the borderline. In practice, however, most textbook problems stay within the
  pure power family and the p-test.

GROWTH HIERARCHY

  As x → ∞, the following order holds (each dominates the one to its left):

    ln x  ≪  x^ε  ≪  x  ≪  x²  ≪  eˣ  ≪  x!

  for any ε > 0. Therefore:

    - e^(−x) beats every power: ∫ e^(−x) converges.
    - 1/(x ln x) is slightly worse than 1/x^(1+ε) for any ε > 0, and diverges.
    - 1/(x (ln x)²) is slightly better than 1/(x ln x), and converges.

THE QUICK DIAGNOSTIC

  Ask: "As x → ∞, how does f(x) compare with 1/x and with 1/x²?"

    - decays faster than 1/x² (or like it): likely converges;
    - decays like 1/x or slower: likely diverges;
    - between 1/x and 1/x²: apply the p-test to the dominant power.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1 IDENTIFY THE TYPE

  Decide whether the integral has:

    - an infinite upper limit (Type A),
    - an infinite lower limit (Type B),
    - both limits infinite (Type C).

  For Type C, immediately split at a finite point c (usually 0).

STEP 2 WRITE THE LIMIT DEFINITION

  - Type A: ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx.
  - Type B: ∫₋∞^b f(x) dx = lim_{a→−∞} ∫ₐ^b f(x) dx.
  - Type C: split into two one-sided integrals and treat each as Type A or B.

  Never write ∞ directly into an antiderivative.

STEP 3 TRY A CONVERGENCE TEST FIRST (IF ONLY CONVERGENCE IS ASKED)

  Rewrite the integrand in power form. Identify the dominant power p as x → ∞.
  Apply the p-test (p > 1 converges) or the limit comparison test.

  This step often answers the question without any integration.

STEP 4 FIND THE ORDINARY ANTIDERIVATIVE

  Use power rewriting, substitution, integration by parts, partial fractions,
  or trigonometric substitution as appropriate.

STEP 5 EVALUATE OVER THE FINITE INTERVAL

  Substitute the upper and lower bounds into the antiderivative to get an
  explicit function of the limit variable (b or a).

STEP 6 TAKE THE LIMIT

  Compute lim_{b→∞} (or lim_{a→−∞}) of the expression from Step 5.

  Typical limit facts used here:

    1/bᵏ → 0 for k > 0;
    ln b → ∞;
    b^k → ∞ for k > 0;
    e^(−b) → 0;
    arctan b → π/2;
    eᵃ → 0 as a → −∞.

STEP 7 CLASSIFY THE RESULT

  - Finite number L → CONVERGES to L.
  - ±∞ or does not exist → DIVERGES.

STEP 8 FOR TYPE C, COMBINE

  If both one-sided integrals converge, add their values. If either diverges,
  the whole integral diverges.

STEP 9 DOUBLE-CHECK

  - Does the answer respect the sign of the integrand? (If f ≥ 0, the value
    must be ≥ 0.)
  - Does the convergence verdict match the asymptotic prediction (Step 3)?
  - For a p-integral, does the value match the formula 1/(p − 1)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 25.1 (BASIC CONVERGENT)

  Evaluate ∫₂^∞ 1/x³ dx.

  Step 1: Type A.
  Step 2: lim_{b→∞} ∫₂^b x⁻³ dx.
  Step 3: p = 3 > 1, so convergence is predicted.
  Step 4: antiderivative: ∫ x⁻³ dx = −1/(2x²).
  Step 5: [−1/(2x²)]₂^b = −1/(2b²) + 1/8.
  Step 6: as b → ∞, 1/(2b²) → 0, so the limit is 1/8.
  Step 7: CONVERGES to 1/8. ✓

  Check with the formula: ∫₂^∞ 1/x³ dx = a^(1−p)/(p−1) = 2^(−2)/2 = 1/8. ✓

EXAMPLE 25.2 (BASIC DIVERGENT)

  Evaluate ∫₂^∞ 1/x dx.

  Step 2: lim_{b→∞} ∫₂^b 1/x dx.
  Step 4: antiderivative ln x.
  Step 5: ln b − ln 2.
  Step 6: ln b → ∞.
  Step 7: DIVERGES (to +∞). ✓

EXAMPLE 25.3 (EXPONENTIAL DECAY)

  Evaluate ∫₀^∞ e^(−2x) dx.

  Step 2: lim_{b→∞} ∫₀^b e^(−2x) dx.
  Step 4: antiderivative −(1/2)e^(−2x).
  Step 5: −(1/2)e^(−2b) + (1/2)e⁰ = (1/2)(1 − e^(−2b)).
  Step 6: e^(−2b) → 0, so the limit is 1/2.
  Step 7: CONVERGES to 1/2. ✓

EXAMPLE 25.4 (SUBSTITUTION)

  Evaluate ∫₀^∞ x e^(−x²) dx.

  Let u = x², du = 2x dx. As x: 0 → ∞, u: 0 → ∞.

    ∫₀^∞ x e^(−x²) dx = (1/2) ∫₀^∞ e^(−u) du = (1/2)(1) = 1/2. ✓
  CONVERGES.

EXAMPLE 25.5 (INTEGRATION BY PARTS)

  Evaluate ∫₁^∞ (ln x)/x² dx.

  Let u = ln x, dv = x^(−2) dx; then du = (1/x) dx, v = −1/x.

    ∫₁^∞ (ln x)/x² dx = [−(ln x)/x]₁^∞ + ∫₁^∞ (1/x²) dx
      = (0 − 0) + [−1/x]₁^∞ = 0 + 1 = 1.

  CONVERGES to 1. ✓

EXAMPLE 25.6 (LOWER LIMIT −∞)

  Evaluate ∫₋∞^0 e^(3x) dx.

  Step 2: lim_{a→−∞} ∫ₐ^0 e^(3x) dx.
  Step 4: antiderivative (1/3)e^(3x).
  Step 5: (1/3)(e⁰ − e^(3a)) = (1/3)(1 − e^(3a)).
  Step 6: as a → −∞, e^(3a) → 0, so the limit is 1/3.
  CONVERGES to 1/3. ✓

EXAMPLE 25.7 (BOTH LIMITS INFINITE)

  Evaluate ∫₋∞^∞ e^(−|x|) dx.

  Split at 0:

    ∫₋∞^0 eˣ dx + ∫₀^∞ e^(−x) dx.

  First: lim_{a→−∞} [eˣ]ₐ^0 = 1 − 0 = 1.
  Second: lim_{b→∞} [−e^(−x)]₀^b = 0 + 1 = 1.

  Both converge, so the total is 1 + 1 = 2. ✓

EXAMPLE 25.8 (BOTH LIMITS, COMPARISON)

  Evaluate ∫₋∞^∞ 1/(1 + x²) dx.

  Split at 0: each side gives π/2 (as in Section 15), total π. CONVERGES. ✓

EXAMPLE 25.9 (DIVERGENT TWO-SIDED)

  Evaluate ∫₋∞^∞ 1 dx.

  Split at 0: each side gives +∞, so DIVERGES. ✓

EXAMPLE 25.10 (DOMINANT TERM)

  Does ∫₁^∞ (x² + 1)/(x⁴ + 2x) dx converge?

  As x → ∞, f(x) ~ x²/x⁴ = 1/x², so p = 2 > 1: CONVERGES. ✓
  (Limit comparison with g = 1/x² gives ratio → 1.)

EXAMPLE 25.11 (LOGARITHMIC BORDERLINE)

  Does ∫₂^∞ 1/(x ln x) dx converge?

  Substitute u = ln x, du = dx/x. The integral becomes ∫_(ln 2)^∞ du/u, which
  diverges (like ln u → ∞). So DIVERGES. ✓

EXAMPLE 25.12 (CONDITIONAL CONVERGENCE)

  Does ∫₁^∞ (sin x)/x dx converge?

  The absolute-value integral ∫₁^∞ |sin x|/x dx diverges (comparison with the
  block averages). But integration by parts (with u = 1/x, dv = sin x dx) shows
  convergence conditionally. ✓

EXAMPLE 25.13 (PARAMETRIC INTEGRAL)

  For what p does ∫₁^∞ x^(−p) dx converge?

  Exactly for p > 1, by the p-test. This is the prototype that drives all the
  comparison tests. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMPARISON TABLE OF COMMON INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered improper integrals.

  INTEGRAL                          CONVERGENCE       VALUE (if convergent)
  ────────────────────────────────  ────────────────  ──────────────────────
  ∫₁^∞ 1/x² dx                      converges         1
  ∫₁^∞ 1/x³ dx                      converges         1/2
  ∫₁^∞ 1/xᵖ dx  (p > 1)             converges         1/(p − 1)
  ∫₁^∞ 1/x dx                       diverges        
  ∫₁^∞ 1/√x dx                      diverges        
  ∫₁^∞ 1/xᵖ dx  (p ≤ 1)             diverges        
  ∫ₐ^∞ 1/x² dx  (a > 0)             converges         1/a
  ∫₂^∞ 1/x³ dx                      converges         1/8
  ∫₀^∞ e^(−x) dx                    converges         1
  ∫₀^∞ e^(−2x) dx                   converges         1/2
  ∫₀^∞ x e^(−x²) dx                 converges         1/2
  ∫₋∞^0 eˣ dx                       converges         1
  ∫₋∞^∞ 1/(1 + x²) dx               converges         π
  ∫₋∞^∞ e^(−|x|) dx                 converges         2
  ∫₁^∞ (ln x)/x² dx                 converges         1
  ∫₂^∞ 1/(x ln x) dx                diverges        
  ∫₂^∞ 1/(x (ln x)²) dx             converges         1/ln 2
  ∫₁^∞ (sin x)/x dx                 converges         (conditional)
  ∫₁^∞ |sin x|/x dx                 diverges        
  ∫₋∞^∞ 1 dx                        diverges        
  ∫₋∞^∞ x dx                        diverges          (PV = 0)

THE PATTERN

  Almost every convergent value in the table is a finite number produced by:

    (i)  a power of b going to zero (p > 1 cases), or
    (ii) a limit at infinity of e^(−b) or arctan b.

  Almost every divergent case is produced by:

    (i)  a power of b growing without bound (p < 1 cases), or
    (ii) ln b → ∞ (the p = 1 case).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROBABILITY AND STATISTICS

  - Continuous probability distributions require ∫₋∞^∞ f(x) dx = 1 for the
    density f. Testing that a candidate density is valid is exactly a
    convergence-and-value computation for a two-sided improper integral.
  - The normal density exp(−x²/2)/√(2π) integrates to 1 over (−∞, ∞); the
    computation uses the classical Gaussian integral ∫₋∞^∞ e^(−x²) dx = √π.
  - The exponential distribution has tail integrals like ∫_t^∞ λ e^(−λx) dx =
    e^(−λt), which are Type A improper integrals.
  - Moments such as E[X] = ∫₋∞^∞ x f(x) dx are improper integrals; a distribution
    with a divergent first moment has no mean.

PHYSICS

  - Work done by a force over an infinite displacement: W = ∫ₐ^∞ F(x) dx.
    Gravitational escape energy is ∫_R^∞ GMm/r² dr = GMm/R, a p = 2 integral.
  - Electric potential of an infinite line or plane charge: integrals over
    unbounded regions, decided by the p-test.
  - Total charge on an infinite wire with density λ(x) = 1/x²: a finite total
    charge arises even though the wire is infinite.
  - Radiative decay and half-life: ∫₀^∞ e^(−λt) dt = 1/λ.

CALCULUS AND ANALYSIS

  - Convergence of improper integrals is the first step toward the Laplace
    transform ∫₀^∞ e^(−st) f(t) dt and the Fourier transform.
  - The Gamma function Γ(p) = ∫₀^∞ x^(p−1) e^(−x) dx is defined for p > 0; its
    convergence is decided by splitting at 1 and applying the Type I (tail) and
    Type II (near 0) tests.
  - Improper integrals give the arc length of unbounded curves, the surface area
    of revolution of unbounded profiles, and the volumes of solids extending
    indefinitely.

ENGINEERING AND GEOMETRY

  - Area under an infinite tail, such as the "Horn" or "Gabriel's Horn"
    surface of revolution of y = 1/x about the x-axis: finite volume, infinite
    surface area. (Both computations are improper integrals with different
    convergence verdicts.)
  - Center of mass of an infinite rod: the moment integrals ∫ x ρ(x) dx may
    converge or diverge depending on the decay of ρ.
  - Signal energy: ∫₋∞^∞ |s(t)|² dt is a two-sided improper integral; finite
    energy signals are exactly those for which it converges.

EVERYDAY ANALOGIES

  - A very long but thin strip of paint: infinite length, finite paint.
  - A road that narrows so fast that the total paving material is finite.
  - A slowing object that travels forever but covers finite distance.
  - A lamp whose brightness decays fast enough that the total light received
    over infinite time is finite.

THE UNIFYING IDEA

  Every application is a competition between the growth of the region and the
  decay of the integrand. The improper integral is the tool that resolves the
  competition into a yes/no (converge/diverge) and, when it converges, a number.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. SUBSTITUTING INFINITY DIRECTLY INTO AN ANTIDERIVATIVE.
     Writing [-1/x]₁^∞ as if ∞ were a number is conceptually wrong. Always
     introduce a finite variable b and take the limit.

  2. ASSUMING f(x) → 0 GUARANTEES CONVERGENCE.
     1/x → 0 but ∫₁^∞ 1/x dx diverges. The rate of decay matters, not merely
     the fact of decay.

  3. FORGETTING THE THRESHOLD IS p > 1, NOT p ≥ 1.
     The p = 1 case (harmonic integral) diverges. The inequality is strict.

  4. USING THE TYPE II RULE FOR A TYPE I INTEGRAL.
     For Type I, ∫₁^∞ 1/xᵖ dx converges iff p > 1. For Type II, ∫₀¹ 1/xᵖ dx
     converges iff p < 1. The thresholds are opposite; mixing them up produces
     systematically wrong verdicts.

  5. COMBINING BOTH INFINITE LIMITS INTO A SINGLE SYMMETRIC LIMIT.
     ∫₋∞^∞ f(x) dx must be split at a finite point; each side must converge
     separately. The symmetric limit lim_{b→∞} ∫_(−b)^b f is the Cauchy
     principal value, a different object.

  6. DECLARING CONVERGENCE BECAUSE THE INTEGRAND IS ODD.
     An odd integrand makes the principal value zero, but the improper integral
     still diverges unless each side converges separately. Example: ∫₋∞^∞ x dx.

  7. FORGETTING TO SPLIT WHEN BOTH ENDS ARE BAD.
     For ∫₀^∞ 1/x² dx, there is both a Type I problem at ∞ and a Type II
     problem at 0. Split at c > 0 and test both pieces.

  8. MISIDENTIFYING THE DOMINANT POWER.
     In (x + 1)/(x³ + 2), the tail is x/x³ = 1/x², not 1/x³. Keeping only the
     highest power in the denominator while ignoring the numerator gives the
     wrong p.

  9. USING COMPARISON WITH THE WRONG DIRECTION.
     To prove convergence, you need an upper bound that converges. To prove
     divergence, you need a lower bound that diverges. Comparing the other way
     proves nothing.

  10. IGNORING THE NONNEGATIVITY REQUIREMENT IN COMPARISON.
      The direct comparison test requires 0 ≤ f ≤ g on the tail. For sign-
      changing integrands, first pass to absolute values.

  11. CONFUSING ABSOLUTE AND ORDINARY CONVERGENCE.
      Absolute convergence implies convergence, but not conversely. The
      integral ∫₁^∞ (sin x)/x dx converges conditionally, not absolutely.

  12. FORGETTING THAT THE LOWER LIMIT a MUST BE POSITIVE FOR 1/xᵖ.
      The p-test for ∫ₐ^∞ 1/xᵖ dx assumes a > 0, so that 1/xᵖ is defined and
      bounded on [a, ∞). If a ≤ 0 the integral is Type II or undefined.

  13. SPLITTING THE INTEGRAL AT A POINT WHERE THE INTEGRAND IS UNBOUNDED.
      The split point c for ∫₋∞^∞ f must be a finite point where f is
      integrable; otherwise both pieces are improper at c. Choose c in the
      domain of f.

  14. DROPPING THE LIMIT SIGN TOO EARLY.
      Writing ∫₁^∞ 1/x² dx = [-1/x]₁^b = 1 − 1/b = 1 is sloppy: the limit
      sign is lost. The correct chain retains lim_{b→∞} until the last step.

  15. ASSUMING A DIVERGENT INTEGRAL "EQUALS ∞."
      Divergence also covers oscillation (limit does not exist). Writing "= ∞"
      is only correct when the limit is specifically +∞.

  16. FORGETTING THE CONSTANT FACTOR IN THE VALUE FORMULA.
      For ∫₁^∞ 5/x⁴ dx, the value is 5 · 1/(4 − 1) = 5/3, not 1/3. The
      constant multiplies the result.

  17. APPLYING THE 1/(p − 1) FORMULA WITHOUT ADJUSTING THE LOWER LIMIT.
      For a ≠ 1, ∫ₐ^∞ 1/xᵖ dx = a^(1−p)/(p − 1), not 1/(p − 1). The formula
      1/(p − 1) is specific to the lower limit 1.

  18. FORGETTING THE ABSOLUTE VALUE IN ln|x| WHEN EVALUATING 1/x ON A NEGATIVE
      INTERVAL.
      For ∫₋∞^(−1) 1/x dx, the antiderivative is ln|x|, and the limit step
      involves ln|a| → ∞. Forgetting the absolute value leads to nonsense.

  19. MIS-EVALUATING lim_{b→∞} b^(1−p).
      When 1 − p < 0 (i.e., p > 1), b^(1−p) → 0; when 1 − p > 0 (p < 1),
      b^(1−p) → ∞. Getting the sign of the exponent backward flips the
      convergence verdict.

  20. TREATING e^(−x) LIKE A POWER.
      The exponential decays faster than every power, so ∫ e^(−x) converges
      for any polynomial multiplier. Do not try to force it into the p-test.

  21. FORGETTING THAT arctan b → π/2, NOT ∞.
      For ∫ 1/(1 + x²) dx over an infinite interval, the limit involves
      arctan, which is bounded. A surprising but convergent case.

  22. USING THE WRONG SPLIT POINT FOR AN EVEN INTEGRAND.
      For an even f, split at 0 and double the right side. Using a different
      split point is fine mathematically but complicates the arithmetic.

  23. FORGETTING TO CHECK BOTH SIDES OF A TWO-SIDED INTEGRAL.
      Testing only one side and multiplying by 2 is valid only when the
      integrand is even. For general f, both sides must be tested.

  24. MIS-READING THE INTEGRAL WHEN THE INTEGRAND IS NOT DEFINED AT AN
      ENDPOINT.
      ∫₀^∞ 1/x dx is improper at BOTH ends; the integral is not a pure Type I
      problem. Recognize the mixed nature and split.

  25. ASSUMING THE VALUE OF A DIVERGENT INTEGRAL IS 0 OR DOES NOT MATTER.
      A divergent integral has NO value. Writing "= 0" after finding divergence
      is meaningless. State "diverges" and stop.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Evaluate ∫₁^∞ 1/x² dx.
     Solution: lim_{b→∞} [−1/x]₁^b = lim_{b→∞} (1 − 1/b) = 1. Converges. ✓

  2. Evaluate ∫₁^∞ 1/x³ dx.
     Solution: lim_{b→∞} [−1/(2x²)]₁^b = lim_{b→∞} (1/2 − 1/(2b²)) = 1/2.
     Converges. ✓

  3. Evaluate ∫₁^∞ 1/x dx.
     Solution: lim_{b→∞} [ln x]₁^b = lim_{b→∞} ln b = ∞. Diverges. ✓

  4. Evaluate ∫₁^∞ 1/√x dx.
     Solution: p = 1/2 ≤ 1, so it diverges. Directly:
     lim_{b→∞} [2√x]₁^b = lim_{b→∞} (2√b − 2) = ∞. ✓

  5. Evaluate ∫₁^∞ 1/x^1.5 dx.
     Solution: p = 3/2 > 1, so it converges. Value: 1/(3/2 − 1) = 2. ✓

  6. Evaluate ∫₃^∞ 1/x² dx.
     Solution: lim_{b→∞} [−1/x]₃^b = 0 + 1/3 = 1/3. Converges. ✓
     Check: 1/a = 1/3. ✓

  7. Evaluate ∫₂^∞ 1/x³ dx.
     Solution: a^(1−p)/(p−1) = 2^(−2)/2 = 1/8. Converges. ✓

  8. Evaluate ∫₀^∞ e^(−x) dx.
     Solution: lim_{b→∞} [−e^(−x)]₀^b = lim_{b→∞} (1 − e^(−b)) = 1.
     Converges. ✓

  9. Evaluate ∫₀^∞ e^(−3x) dx.
     Solution: lim_{b→∞} [−(1/3)e^(−3x)]₀^b = (1/3)(1 − 0) = 1/3.
     Converges. ✓

  10. Evaluate ∫₀^∞ x e^(−x²) dx.
      Solution: substitute u = x². The integral becomes (1/2) ∫₀^∞ e^(−u) du
      = 1/2. Converges. ✓

  11. Evaluate ∫₋∞^0 eˣ dx.
      Solution: lim_{a→−∞} [eˣ]ₐ^0 = 1 − 0 = 1. Converges. ✓

  12. Evaluate ∫₋∞^0 e^(2x) dx.
      Solution: lim_{a→−∞} [(1/2)e^(2x)]ₐ^0 = (1/2)(1 − 0) = 1/2.
      Converges. ✓

  13. Evaluate ∫₋∞^∞ 1/(1 + x²) dx.
      Solution: split at 0. Right: lim_{b→∞} (arctan b − 0) = π/2.
      Left: lim_{a→−∞} (0 − arctan a) = π/2. Total π. Converges. ✓

  14. Evaluate ∫₋∞^∞ e^(−|x|) dx.
      Solution: split at 0. Each side gives 1. Total 2. Converges. ✓

  15. Does ∫₋∞^∞ 1 dx converge?
      Solution: split at 0. Right diverges, left diverges. DIVERGES. ✓

  16. Does ∫₋∞^∞ x dx converge?
      Solution: split at 0. ∫₀^∞ x dx = lim_{b→∞} b²/2 = ∞; left also ∞.
      DIVERGES. (PV = 0, but that is not the improper integral.) ✓

  17. Does ∫₁^∞ 1/(x² + 1) dx converge?
      Solution: 1/(x² + 1) < 1/x² for x ≥ 1, and ∫ 1/x² converges, so by
      comparison it CONVERGES. ✓

  18. Does ∫₁^∞ 1/(x + 1) dx converge?
      Solution: 1/(x + 1) ≥ 1/(2x) for x ≥ 1, and ∫ 1/(2x) diverges, so by
      comparison it DIVERGES. ✓

  19. Does ∫₁^∞ (x + 1)/(x³ + 2) dx converge?
      Solution: dominant behavior 1/x². Limit comparison with 1/x² gives
      ratio → 1. Since p = 2 > 1, CONVERGES. ✓

  20. Does ∫₁^∞ 1/√(x³ + 1) dx converge?
      Solution: dominant behavior 1/x^(3/2). Limit comparison gives ratio → 1.
      Since p = 3/2 > 1, CONVERGES. ✓

  21. Does ∫₁^∞ 1/(x + √x) dx converge?
      Solution: dominant behavior 1/x. Limit comparison with 1/x gives ratio
      → 1. Since p = 1, DIVERGES. ✓

  22. Does ∫₁^∞ (2x² + 3)/(x⁴ + x + 1) dx converge?
      Solution: dominant behavior 2/x². Limit comparison gives ratio → 2, and
      ∫ 1/x² converges, so CONVERGES. ✓

  23. Does ∫₂^∞ 1/(x ln x) dx converge?
      Solution: substitute u = ln x. The integral becomes ∫_(ln 2)^∞ du/u,
      which diverges. DIVERGES. ✓

  24. Does ∫₂^∞ 1/(x (ln x)²) dx converge?
      Solution: substitute u = ln x. The integral becomes ∫_(ln 2)^∞ du/u²,
      which converges to 1/ln 2. CONVERGES. ✓

  25. Evaluate ∫₁^∞ (ln x)/x² dx.
      Solution: integration by parts gives [−(ln x)/x]₁^∞ + ∫₁^∞ 1/x² dx
      = 0 + 1 = 1. Converges. ✓

  26. Evaluate ∫₁^∞ (ln x)/x dx.
      Solution: substitute u = ln x, du = dx/x. The integral becomes
      ∫₀^∞ u du = ∞. DIVERGES. ✓

  27. Evaluate ∫₀^∞ x/(1 + x²) dx.
      Solution: substitute u = 1 + x². The integral becomes
      (1/2) ∫₁^∞ du/u = (1/2) ln ∞ = ∞. DIVERGES. ✓

  28. Evaluate ∫₀^∞ x/(1 + x²)² dx.
      Solution: substitute u = 1 + x². The integral becomes
      (1/2) ∫₁^∞ du/u² = (1/2)(1) = 1/2. Converges. ✓

  29. Does ∫₁^∞ (cos x)/x² dx converge?
      Solution: |(cos x)/x²| ≤ 1/x², and ∫ 1/x² converges, so it converges
      absolutely. ✓

  30. Does ∫₁^∞ (sin x)/x dx converge?
      Solution: yes, conditionally (integration by parts). The absolute-value
      integral diverges. ✓

  31. For what values of p does ∫₁^∞ 1/xᵖ dx converge?
      Solution: exactly p > 1. ✓

  32. For what values of p does ∫₂^∞ 1/(x (ln x)ᵖ) dx converge?
      Solution: substitute u = ln x; the integral becomes ∫_(ln 2)^∞ du/uᵖ,
      which converges iff p > 1. ✓

  33. Evaluate ∫₋∞^(−1) 1/x² dx.
      Solution: lim_{a→−∞} [−1/x]ₐ^(−1) = 1 − 0 = 1. Converges. ✓

  34. Evaluate ∫₋∞^(−1) 1/x dx.
      Solution: lim_{a→−∞} [ln|x|]ₐ^(−1) = ln 1 − ln ∞ = −∞. DIVERGES. ✓

  35. Does ∫₀^∞ 1/x² dx converge?
      Solution: this is improper at BOTH ends. Split at 1:
      ∫₀¹ 1/x² dx + ∫₁^∞ 1/x² dx. The first is Type II with p = 2 ≥ 1, so
      it diverges; the second converges. Since one piece diverges, the whole
      integral DIVERGES. ✓

  36. Does ∫₀^∞ 1/√x dx converge?
      Solution: split at 1: ∫₀¹ 1/√x dx converges (Type II, p = 1/2 < 1;
      value 2), but ∫₁^∞ 1/√x dx diverges (Type I, p = 1/2 ≤ 1). DIVERGES. ✓

  37. Does ∫₀^∞ e^(−x) dx converge? What is its value?
      Solution: converges to 1. ✓

  38. Does ∫₋∞^∞ e^(−x²) dx converge? What is its value?
      Solution: converges to √π. (Standard Gaussian integral.) ✓

  39. Show that ∫₁^∞ 1/x² dx + ∫₁^∞ 1/x³ dx = 1 + 1/2 = 3/2.
      Solution: both converge separately, so the sum of the integrals is the
      sum of the values: 3/2. ✓

  40. Show that ∫₁^∞ (1/x² + 1/x) dx diverges even though one term converges.
      Solution: the 1/x term diverges, and a finite value plus divergence is
      divergence. The integral DIVERGES. ✓

  41. A function equals 1/x² for x ≥ 1. Find the area under its graph for
      x ≥ 1.
      Solution: ∫₁^∞ 1/x² dx = 1. ✓

  42. A function equals 1/x for x ≥ 1. Find the area under its graph for
      x ≥ 1.
      Solution: ∫₁^∞ 1/x dx diverges, so the area is INFINITE. ✓

  43. Compare ∫₁^∞ 1/x² dx and ∫₁^∞ 1/x³ dx.
      Solution: both converge. The first equals 1, the second equals 1/2.
      The faster-decaying integrand gives the smaller area. ✓

  44. Verify that lim_{b→∞} ∫₁^b 1/x² dx = 1 by evaluating the limit
      explicitly.
      Solution: ∫₁^b x⁻² dx = 1 − 1/b; as b → ∞, 1/b → 0, so the limit is 1. ✓

  45. Verify that ∫₁^∞ 1/x dx diverges by evaluating the limit explicitly.
      Solution: ∫₁^b 1/x dx = ln b; as b → ∞, ln b → ∞. DIVERGES. ✓

  46. Does ∫₁^∞ 1/(x^0.9) dx converge?
      Solution: p = 0.9 ≤ 1, so DIVERGES. ✓

  47. Does ∫₁^∞ 1/(x^1.1) dx converge?
      Solution: p = 1.1 > 1, so CONVERGES. Value: 1/(1.1 − 1) = 10. ✓

  48. Does ∫₁^∞ e^(−x) sin x dx converge?
      Solution: |e^(−x) sin x| ≤ e^(−x), and ∫ e^(−x) converges, so it
      converges absolutely. ✓

  49. Does ∫₀^∞ 1/(1 + x³) dx converge?
      Solution: for large x, 1/(1 + x³) ~ 1/x³, so by limit comparison with
      1/x³ it CONVERGES. ✓

  50. Does ∫₁^∞ 1/√(x⁴ + 1) dx converge?
      Solution: for large x, 1/√(x⁴ + 1) ~ 1/x², so by limit comparison it
      CONVERGES. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS

    Upper limit infinite:
      ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx.

    Lower limit infinite:
      ∫₋∞^b f(x) dx = lim_{a→−∞} ∫ₐ^b f(x) dx.

    Both limits infinite (split at any finite c):
      ∫₋∞^∞ f(x) dx = ∫₋∞^c f(x) dx + ∫_c^∞ f(x) dx,

    with convergence iff BOTH one-sided integrals converge.

  CONVERGENCE VERDICT

    Finite limit L       → converges to L.
    Limit ±∞             → diverges.
    Limit does not exist → diverges.

  THE p-INTEGRAL TEST

    ∫₁^∞ 1/xᵖ dx converges iff p > 1.

    Value for p > 1:
      ∫₁^∞ 1/xᵖ dx = 1/(p − 1).

    General lower limit a > 0, p > 1:
      ∫ₐ^∞ 1/xᵖ dx = a^(1−p)/(p − 1).

    Special case p = 2:
      ∫ₐ^∞ 1/x² dx = 1/a.

  REFLECTION (LOWER LIMIT TO UPPER LIMIT)

    ∫₋∞^b f(x) dx = ∫_(−b)^∞ f(−u) du    (u = −x).

  DIRECT COMPARISON TEST

    If 0 ≤ f(x) ≤ g(x) for x ≥ M:
      ∫ g converges  →  ∫ f converges;
      ∫ f diverges   →  ∫ g diverges.

  LIMIT COMPARISON TEST

    If lim_{x→∞} f(x)/g(x) = L with 0 < L < ∞:
      ∫ f and ∫ g either both converge or both diverge.

    If L = 0 and ∫ g converges, then ∫ f converges.
    If L = ∞ and ∫ g diverges, then ∫ f diverges.

  ABSOLUTE CONVERGENCE

    If ∫ₐ^∞ |f(x)| dx converges, then ∫ₐ^∞ f(x) dx converges and
    |∫ₐ^∞ f(x) dx| ≤ ∫ₐ^∞ |f(x)| dx.

  CAUCHY PRINCIPAL VALUE (DIFFERENT OBJECT)

    PV ∫₋∞^∞ f(x) dx = lim_{b→∞} ∫_(−b)^b f(x) dx.

    The principal value may exist when the improper integral diverges.

  DOMINANT-TERM RULE FOR RATIONAL FUNCTIONS

    For P(x)/Q(x) with deg P = m, deg Q = n:
      converges iff n − m > 1.

  USEFUL LIMITS AT INFINITY

    1/bᵏ → 0 (k > 0);   ln b → ∞;   bᵏ → ∞ (k > 0);
    e^(−b) → 0;          arctan b → π/2;   eᵃ → 0 as a → −∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An improper integral such as:

  ∫ₐ^∞ f(x) dx

does not mean that we integrate "to infinity" directly.

Instead:

  Infinity is replaced by a finite variable, the integral is evaluated over a
  finite interval, and then a limit is taken.

Therefore:

  ∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx

is the central formula for this topic.

The central idea is that an infinite interval can still have a finite total
area if the function decreases sufficiently rapidly. The borderline case is
1/x: it decays too slowly, and its integral diverges; 1/x² and all faster-
decaying powers converge.

EASY WAY TO REMEMBER

  Replace infinity with a variable, integrate over a finite interval, then take
  the limit. If the limit exists and is finite, the integral converges.
  Otherwise, it diverges.

THREE CHECKS BEFORE YOU START

  1. Is the interval infinite, or is the integrand unbounded (Type I vs
     Type II)? The convergence rules differ.
  2. Is only one limit infinite, or both? If both, split at a finite point and
     test each side separately.
  3. What is the dominant power of the integrand at infinity? If it behaves
     like 1/xᵖ with p > 1, expect convergence; if p ≤ 1, expect divergence.
`,
  examples: [
    "∫₁^∞ 1/x² dx = 1 (converges)",
    "∫₁^∞ 1/x dx diverges",
    "∫₁^∞ 1/x³ dx = 1/2 (converges)",
    "∫₁^∞ 1/√x dx diverges (p = 1/2)",
    "∫₂^∞ 1/x³ dx = 1/8 (converges)",
    "∫₃^∞ 1/x² dx = 1/3 (converges)",
    "∫₋∞^0 eˣ dx = 1 (converges)",
    "∫₋∞^0 e^(2x) dx = 1/2 (converges)",
    "∫₀^∞ e^(−x) dx = 1 (converges)",
    "∫₀^∞ x e^(−x²) dx = 1/2 (converges, substitution)",
    "∫₋∞^∞ 1 dx diverges",
    "∫₋∞^∞ x dx diverges (PV = 0, but the improper integral diverges)",
    "∫₋∞^∞ 1/(1 + x²) dx = π (converges)",
    "∫₋∞^∞ e^(−|x|) dx = 2 (converges)",
    "∫₁^∞ 1/(x² + 1) dx converges (comparison with 1/x²)",
    "∫₁^∞ 1/(x + 1) dx diverges (comparison with 1/(2x))",
    "∫₁^∞ (x + 1)/(x³ + 2) dx converges (limit comparison with 1/x²)",
    "∫₁^∞ 1/(x + √x) dx diverges (limit comparison with 1/x)",
    "∫₂^∞ 1/(x ln x) dx diverges (substitution u = ln x)",
    "∫₂^∞ 1/(x (ln x)²) dx = 1/ln 2 (converges)",
    "∫₁^∞ (ln x)/x² dx = 1 (converges, integration by parts)",
    "∫₁^∞ (sin x)/x dx converges conditionally",
    "∫₁^∞ (cos x)/x² dx converges absolutely",
    "p > 1 → converges, p ≤ 1 → diverges",
    "∫ₐ^∞ f(x) dx = lim_{b→∞} ∫ₐ^b f(x) dx",
    "∫₋∞^∞ f(x) dx = ∫₋∞^c f + ∫_c^∞ f (both must converge)",
    "For p > 1: ∫₁^∞ 1/xᵖ dx = 1/(p − 1)",
    "For a > 0, p = 2: ∫ₐ^∞ 1/x² dx = 1/a",
    "Dominant-term rule: P(x)/Q(x) converges iff deg Q − deg P > 1",
  ],
};

export default topic;