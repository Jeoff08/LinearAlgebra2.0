// filename: IntegralTest.ts

const topic = {
  id: "integral-test",
  title: "Integral Test",
  summary:
    "An expanded, self-contained guide to the Integral Test for determining convergence of infinite series. It develops the geometric comparison between series and improper integrals, the precise hypotheses (positivity, continuity, monotonicity), the proof of the test, the procedure with worked examples, the p-series connection and the harmonic series, the remainder estimate, the comparison with other tests, the Cauchy condensation test, the error bounds, the applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The Integral Test is a method for deciding whether an infinite series converges
or diverges by comparing it with an improper integral. It is the bridge between
discrete summation and continuous accumulation: under the right hypotheses, a
series and its associated improper integral share the same convergence
behavior.

It is especially useful when the terms of the series come from a function that
is positive, continuous, and decreasing, and when that function has an
elementary antiderivative. The Integral Test settles the convergence of the
p-series, the harmonic series, and a large family of logarithmically modified
series, and it supplies the standard remainder estimate used to bound the
error of a truncated series.

This guide develops the definition of a series and its partial sums, the
geometric picture behind the test, the precise hypotheses, the proof, the
procedure, the p-series and harmonic series, the remainder estimate, the
comparison with other tests, the Cauchy condensation test, the applications,
the standard mistakes, a practice set, a quick-reference sheet, and the big
idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - infinite series: the notation Σ_{n=1}^∞ aₙ, the partial sums
    S_N = a₁ + a₂ + ... + a_N, and the definition of convergence as
    lim_{N→∞} S_N = S (finite);
  - the basic convergence facts: geometric series Σ a rⁿ converges iff
    |r| < 1, the nth-term (divergence) test, and the harmonic series
    Σ 1/n diverges;
  - improper integrals with infinite limits: ∫₁^∞ f(x) dx =
    lim_{b→∞} ∫₁^b f(x) dx, and the meaning of convergence/divergence;
  - antiderivatives of powers, exponentials, logarithms, and the basic
    integration rules (substitution, integration by parts);
  - limits at infinity of the standard functions: 1/xᵖ → 0 for p > 0,
    e^{−x} → 0, ln x → ∞, and the growth-rate comparisons (polynomial vs
    exponential vs logarithmic);
  - the derivative and its sign: f'(x) < 0 on an interval implies f is
    decreasing there;
  - L'Hôpital's rule for limits of the form ∞/∞ or 0/0;
  - the idea of an improper integral of a function with a discontinuity
    (Type II), since some series integrals require splitting.

The single most important prerequisite is the connection between a series and
its partial sums, together with fluency with improper integrals, because the
Integral Test is precisely the statement that these two limiting processes
converge or diverge together.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS AN INFINITE SERIES? (REVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An infinite series is the sum of the terms of an infinite sequence:

  Σ_{n=1}^∞ aₙ = a₁ + a₂ + a₃ + a₄ + ....

The series is DEFINED as the limit of its partial sums:

  Σ_{n=1}^∞ aₙ = lim_{N→∞} S_N,   where   S_N = a₁ + a₂ + ... + a_N.

  - If the limit exists and is finite, the series CONVERGES (to that limit).
  - If the limit is infinite or does not exist, the series DIVERGES.

THE MAIN QUESTION

  Does the series approach a finite value, or does it grow without bound?

For example:

  Σ_{n=1}^∞ 1/n²   CONVERGES (to π²/6),
  Σ_{n=1}^∞ 1/n    DIVERGES (the harmonic series).

THE KEY DISTINCTION

  "The terms go to 0" is NECESSARY for convergence but NOT SUFFICIENT. The
  harmonic series Σ 1/n has 1/n → 0 yet diverges. The Integral Test is one of
  the tools that detects this difference: it measures whether the terms decay
  fast enough.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE IDEA BEHIND THE INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a series

  Σ_{n=1}^∞ aₙ

and we can find a function f(x) such that

  f(n) = aₙ   for every positive integer n.

If f(x) is positive, continuous, and decreasing on [1, ∞), then the series
and the improper integral ∫₁^∞ f(x) dx have the SAME convergence behavior:

  Σ_{n=1}^∞ aₙ CONVERGES   ⟺   ∫₁^∞ f(x) dx CONVERGES.

  Σ_{n=1}^∞ aₙ DIVERGES    ⟺   ∫₁^∞ f(x) dx DIVERGES.

THE IMPORTANT IDEA

  The series and the integral have the same convergence behavior. The integral
  is not used to compute the SUM of the series; it is used to decide whether
  the series converges. (Section 12 makes this distinction precise.)

THE INTUITION IN ONE SENTENCE

  If the curve y = f(x) has finite area above the x-axis from x = 1 to
  infinity, then the staircase of rectangles of height f(n) has finite total
  area, and the series converges; if the curve's area is infinite, the
  staircase's area is infinite, and the series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONDITIONS FOR THE INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test cannot be applied to every series. For Σ_{n=1}^∞ aₙ with
f(n) = aₙ, the function f must eventually satisfy three conditions:

  1. POSITIVE:      f(x) > 0  for all x ≥ N (for some starting point N).

  2. CONTINUOUS:    f has no discontinuities on [N, ∞).

  3. DECREASING:    f(x₁) ≥ f(x₂) whenever x₁ < x₂, i.e., f is
                    nonincreasing on [N, ∞). Usually verified by
                    f'(x) ≤ 0 on [N, ∞).

THE STARTING POINT N

  The test is usually stated with the integral starting at the same point N
  as the series (often N = 1). If the hypotheses only hold for x ≥ N₀ > 1,
  start the integral and the series tail at N₀: the finite number of initial
  terms does not affect convergence.

WHY EACH CONDITION IS NEEDED

  - POSITIVE: If f changes sign, the series may converge conditionally while
    the integral diverges (or vice versa); the test's comparison fails
    without positivity. (Use absolute convergence or the alternating series
    test for sign-changing terms.)

  - CONTINUOUS: The comparison with the integral requires the function to be
    integrable on every finite subinterval. A discontinuity inside the range
    would break the integral's definition (or require a Type II improper
    integral).

  - DECREASING: This is what makes the rectangles of the series either
    all-above or all-below the curve. If f oscillates, the rectangle
    comparison fails.

THE "EVENTUALLY" QUALIFIER

  All three conditions are needed only "eventually": for x large enough. A
  finite number of initial terms never affects convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE BASIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When using the Integral Test, follow these steps.

STEP 1 IDENTIFY aₙ.

  For example, aₙ = 1/n².

STEP 2 REPLACE n WITH x.

  Construct f(x) = 1/x².

STEP 3 CHECK THE CONDITIONS.

  - Positivity: 1/x² > 0 for x > 0. ✓
  - Continuity: 1/x² is continuous for x > 0. ✓
  - Decreasing: f'(x) = −2/x³ < 0 for x > 0. ✓

  Therefore the Integral Test applies.

STEP 4 EVALUATE THE IMPROPER INTEGRAL.

    ∫₁^∞ 1/x² dx = lim_{b→∞} ∫₁^b x^{−2} dx.

  Antiderivative: ∫ x^{−2} dx = −1/x. So

    lim_{b→∞} [−1/x]₁^b = lim_{b→∞} (−1/b + 1) = 1.

  The integral CONVERGES.

STEP 5 CONCLUDE.

  Since the integral converges, the series Σ_{n=1}^∞ 1/n² CONVERGES. ✓

THE PATTERN

  Identify → Build f → Check positive/continuous/decreasing → Evaluate the
  improper integral → Conclude the same convergence behavior for the series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE: THE HARMONIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider Σ_{n=1}^∞ 1/n. Define f(x) = 1/x.

CONDITIONS

  - Positive for x > 0. ✓
  - Continuous for x > 0. ✓
  - Decreasing because f'(x) = −1/x² < 0 for x > 0. ✓

  Therefore the Integral Test applies.

EVALUATE THE INTEGRAL

    ∫₁^∞ 1/x dx = lim_{b→∞} ∫₁^b (1/x) dx = lim_{b→∞} [ln x]₁^b
               = lim_{b→∞} (ln b − ln 1) = lim_{b→∞} ln b = +∞.

  The integral DIVERGES (to +∞).

CONCLUDE

  Since the integral diverges, the harmonic series Σ_{n=1}^∞ 1/n DIVERGES. ✓

THE LESSON

  This is the canonical example of the Integral Test's power: the terms
  1/n → 0 yet the series diverges. The integral test explains WHY: the
  antiderivative ln x grows without bound (very slowly), so the accumulated
  "area" is infinite. The decay rate 1/n is too slow for convergence.

THE OTHER PROOF (ORESME'S GROUPING)

  For variety, here is the classical grouping proof of the harmonic series'
  divergence:

    1 + 1/2 + (1/3 + 1/4) + (1/5 + 1/6 + 1/7 + 1/8) + ...
    ≥ 1 + 1/2 + 1/2 + 1/2 + ... = ∞.

  Each block of 2^k terms contributes at least 1/2, so the partial sums grow
  without bound. This proof does not use the integral test; both proofs are
  standard and reinforce the result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE p-SERIES CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test is particularly useful for the p-series

  Σ_{n=1}^∞ 1/nᵖ   (p a real constant).

THE CORRESPONDING FUNCTION

  f(x) = 1/xᵖ = x^{−p}.

For p > 0, f(x) is positive, continuous on [1, ∞), and decreasing
(f'(x) = −p x^{−p−1} < 0). So the Integral Test applies.

EVALUATING THE INTEGRAL

  For p ≠ 1:

    ∫₁^∞ x^{−p} dx = lim_{b→∞} [x^{1−p}/(1−p)]₁^b
                   = lim_{b→∞} (b^{1−p} − 1)/(1 − p).

  The behavior depends on the sign of 1 − p:

  CASE p > 1: Then 1 − p < 0, so b^{1−p} = 1/b^{p−1} → 0 as b → ∞.

    lim_{b→∞} (b^{1−p} − 1)/(1 − p) = (0 − 1)/(1 − p) = 1/(p − 1).

    The integral CONVERGES to 1/(p − 1). Hence the p-series converges.

  CASE p = 1:

    ∫₁^∞ 1/x dx = lim_{b→∞} ln b = +∞.

    The integral DIVERGES. This is the harmonic series.

  CASE p < 1: Then 1 − p > 0, so b^{1−p} → +∞ as b → ∞.

    lim_{b→∞} (b^{1−p} − 1)/(1 − p) = +∞/(positive) = +∞.

    The integral DIVERGES. Hence the p-series diverges.

THE RESULT

  Σ_{n=1}^∞ 1/nᵖ CONVERGES if p > 1.

  Σ_{n=1}^∞ 1/nᵖ DIVERGES if p ≤ 1.

Moreover, for p > 1, the integral value is 1/(p − 1), though this is NOT the
sum of the series (Section 12).

THE SHARP THRESHOLD

  The threshold p = 1 is sharp: p = 1.01 converges, p = 1 diverges, p = 0.99
  diverges. This is the most important convergence classification in the
  whole subject, and the Integral Test is its cleanest proof.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHY THE INTEGRAL TEST WORKS (GEOMETRIC PROOF)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose f is positive, continuous, and decreasing on [1, ∞), and aₙ = f(n).

PART 1: THE RIGHT-ENDPOINT RECTANGLES LIE UNDER THE CURVE.

  On each interval [n, n+1], draw the rectangle of width 1 and height f(n+1)
  (the right-endpoint height). Because f is decreasing, f(n+1) ≤ f(x) for
  all x in [n, n+1]. So the rectangle lies UNDER the curve on [n, n+1].
  Therefore its area, f(n+1), is at most ∫_n^{n+1} f(x) dx.

  Summing over n = 1, 2, ..., N − 1:

    Σ_{n=1}^{N−1} f(n+1) = Σ_{n=2}^N aₙ ≤ ∫₁^N f(x) dx.

  So the "tail" partial sum from a₂ to a_N is at most the integral.

PART 2: THE LEFT-ENDPOINT RECTANGLES LIE ABOVE THE CURVE.

  On each interval [n, n+1], draw the rectangle of width 1 and height f(n)
  (the left-endpoint height). Because f is decreasing, f(n) ≥ f(x) for all
  x in [n, n+1]. So the rectangle lies ABOVE the curve. Therefore
  f(n) ≥ ∫_n^{n+1} f(x) dx.

  Summing over n = 1, 2, ..., N:

    Σ_{n=1}^N aₙ ≥ ∫₁^{N+1} f(x) dx ≥ ∫₁^N f(x) dx.

  So the partial sum is at least the integral from 1 to N.

COMBINING THE TWO

  From Part 1:
    Σ_{n=2}^N aₙ ≤ ∫₁^N f(x) dx,  hence  S_N ≤ a₁ + ∫₁^N f(x) dx.

  From Part 2:
    S_N ≥ ∫₁^N f(x) dx (actually S_N ≥ ∫₁^{N+1} f(x) dx).

  Combining:
    ∫₁^N f(x) dx ≤ S_N ≤ a₁ + ∫₁^N f(x) dx.

THE CONCLUSION

  The partial sums S_N are "sandwiched" between the integral ∫₁^N f and the
  integral plus the first term a₁. Therefore:

  - If ∫₁^∞ f(x) dx CONVERGES (to a finite L), then S_N ≤ a₁ + L for all N.
    Since the terms aₙ > 0, the partial sums S_N are increasing and bounded
    above, so they converge (monotone convergence theorem). The series
    converges.

  - If ∫₁^∞ f(x) dx DIVERGES (to +∞), then S_N ≥ ∫₁^N f → +∞, so the partial
    sums grow without bound. The series diverges.

  This is the Integral Test. ∎

THE ERROR BOUND (BONUS)

  The same inequalities give the remainder estimate:

    ∫_{N+1}^∞ f(x) dx ≤ R_N = Σ_{n=N+1}^∞ aₙ ≤ ∫_N^∞ f(x) dx

  (Section 11).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: A MORE COMPLICATED SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider Σ_{n=1}^∞ 1/(n² + 1).

STEP 1 IDENTIFY aₙ.

  aₙ = 1/(n² + 1).

STEP 2 BUILD f(x).

  f(x) = 1/(x² + 1).

STEP 3 CHECK THE CONDITIONS.

  - Positive: x² + 1 > 0, so f(x) > 0 for all x. ✓
  - Continuous: the denominator x² + 1 is never zero, so f is continuous
    on ℝ. ✓
  - Decreasing: differentiate,

      f'(x) = −2x/(x² + 1)².

    For x > 0: the numerator −2x < 0 and the denominator (x² + 1)² > 0, so
    f'(x) < 0. Hence f is decreasing on (0, ∞). ✓

  Therefore the Integral Test applies.

STEP 4 EVALUATE THE INTEGRAL.

    ∫₁^∞ dx/(x² + 1) = lim_{b→∞} [tan⁻¹ x]₁^b
                      = lim_{b→∞} (tan⁻¹ b − tan⁻¹ 1)
                      = π/2 − π/4 = π/4.

  The integral CONVERGES (to π/4).

STEP 5 CONCLUDE.

  Σ_{n=1}^∞ 1/(n² + 1) CONVERGES. ✓

COMPARISON ALTERNATIVE

  Direct comparison with 1/n²: 1/(n² + 1) < 1/n², and Σ 1/n² converges, so
  Σ 1/(n² + 1) converges. This avoids the Integral Test entirely. Both routes
  work; the comparison test is slightly shorter here.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE OF A DIVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider Σ_{n=1}^∞ 1/√n = Σ_{n=1}^∞ 1/n^{1/2}.

STEP 1 IDENTIFY aₙ.

  aₙ = 1/√n = n^{−1/2}.

STEP 2 BUILD f(x).

  f(x) = 1/√x = x^{−1/2}.

STEP 3 CHECK THE CONDITIONS.

  - Positive for x > 0. ✓
  - Continuous for x > 0. ✓
  - Decreasing: f'(x) = −(1/2) x^{−3/2} < 0 for x > 0. ✓

  The Integral Test applies.

STEP 4 EVALUATE THE INTEGRAL.

    ∫₁^∞ x^{−1/2} dx = lim_{b→∞} [2√x]₁^b = lim_{b→∞} (2√b − 2) = +∞.

  The integral DIVERGES (to +∞).

STEP 5 CONCLUDE.

  Σ_{n=1}^∞ 1/√n DIVERGES. ✓

THE p-SERIES CONNECTION

  Here p = 1/2 ≤ 1, so the p-series rule (Section 6) gives the same
  conclusion directly. The integral evaluation confirms it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE INTEGRAL TEST DOES NOT FIND THE EXACT SUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is a crucial distinction.

Consider Σ_{n=1}^∞ 1/n².

  The Integral Test tells us:
    ∫₁^∞ 1/x² dx = 1 converges, so Σ 1/n² converges.

  But this does NOT mean:
    Σ_{n=1}^∞ 1/n² = 1.   (WRONG.)

  In fact:
    Σ_{n=1}^∞ 1/n² = π²/6 ≈ 1.6449.   (Euler's Basel problem result.)

THE INTEGRAL IS ONLY A CONVERGENCE DETECTOR

  The integral test is a qualitative tool: it says "converges" or "diverges"
  but does not provide the numerical sum. The integral's value 1 is a
  comparison quantity, not the series sum.

WHY THE VALUES DIFFER

  The partial sums are sandwiched between the integral and integral-plus-a₁:

    ∫₁^N f ≤ S_N ≤ a₁ + ∫₁^N f.

  As N → ∞: L ≤ S ≤ a₁ + L, where L = ∫₁^∞ f. For f(x) = 1/x², L = 1, so
  1 ≤ S ≤ 1 + 1 = 2; the actual sum π²/6 ≈ 1.6449 lies inside this range,
  but the precise value requires a different method (Fourier series, the
  Basel problem, or known zeta values).

HOW TO COMPUTE SUMS EXACTLY

  Exact sums usually require special techniques:

  - GEOMETRIC SERIES: Σ a rⁿ = a/(1 − r).
  - TELESCOPING: Σ (bₙ − b_{n+1}) = b₁ − lim b_{N+1}.
  - KNOWN ZETA VALUES: Σ 1/n² = π²/6, Σ 1/n⁴ = π⁴/90, etc.
  - FOURIER SERIES: derive zeta values from Parseval's identity.
  - SPECIAL FUNCTIONS: ζ(s) for general s, polylogarithms, etc.

  The Integral Test is not a sum-finding method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ESTIMATING THE REMAINDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most useful features of the Integral Test is that it gives an
explicit bound on the truncation error: how much of the series remains after
N terms.

DEFINITION OF REMAINDER

  For Σ_{n=1}^∞ aₙ converging to S, the remainder after the N-th partial sum
  is

    R_N = S − S_N = Σ_{n=N+1}^∞ aₙ.

THE REMAINDER ESTIMATE (Integral Test form)

  If f is positive, continuous, decreasing on [N, ∞), and aₙ = f(n), then

    ∫_{N+1}^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx.

DERIVATION

  On each interval [n, n+1] for n ≥ N, f(n+1) ≤ f(x) ≤ f(n). Integrate:
  f(n+1) ≤ ∫_n^{n+1} f ≤ f(n). Sum over n = N+1, N+2, ...:

    Σ_{n=N+1}^∞ f(n+1) ≤ ∫_N^∞ f ≤ Σ_{n=N+1}^∞ f(n).

  The left sum is R_{N+1} + a_{N+1}? No careful. Let's re-index. The left
  sum Σ_{n=N+1}^∞ f(n+1) = Σ_{m=N+2}^∞ f(m) = R_{N+1}, where R_{N+1} =
  Σ_{m=N+2}^∞ a_m. And the right sum is R_N = Σ_{n=N+1}^∞ aₙ. So

    R_{N+1} ≤ ∫_N^∞ f ≤ R_N.

  Replacing N by N+1 gives the bound in the stated form:

    ∫_{N+1}^∞ f ≤ R_N ≤ ∫_N^∞ f.

  (Minor indexing differences; the essential content is the two-sided bound
  by adjacent integrals.) ∎

THE PRACTICAL USE

  - The UPPER bound R_N ≤ ∫_N^∞ f(x) dx gives an explicit error bound.
  - The LOWER bound R_N ≥ ∫_{N+1}^∞ f(x) dx gives a floor on the error.

  The bound is often good enough: to get the error below ε, choose N with
  ∫_N^∞ f(x) dx ≤ ε.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE OF REMAINDER ESTIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider Σ_{n=1}^∞ 1/n², with f(x) = 1/x².

THE INTEGRAL TAIL

    ∫_N^∞ 1/x² dx = lim_{b→∞} [−1/x]_N^b = 1/N.

THEREFORE

    R_N ≤ ∫_N^∞ 1/x² dx = 1/N.

  Similarly, ∫_{N+1}^∞ 1/x² dx = 1/(N+1), so R_N ≥ 1/(N+1).

  Thus:

    1/(N+1) ≤ R_N ≤ 1/N.

SPECIFIC NUMBER

  After 100 terms (N = 100):

    R₁₀₀ ≤ 1/100 = 0.01.

  So the error from truncating after 100 terms is at most 0.01. The actual
  error is R₁₀₀ = π²/6 − Σ_{n=1}^{100} 1/n², which is approximately 1/100
  minus a small correction (the lower bound is 1/101 ≈ 0.0099).

HOW MANY TERMS FOR A GIVEN ACCURACY?

  To make R_N ≤ ε, choose N ≥ 1/ε. For ε = 0.001, need N ≥ 1000. For
  ε = 10^{−6}, need N ≥ 10⁶. The convergence is slow (polynomial).

  For faster-converging series, the remainder bound is correspondingly
  tighter: for Σ 1/n³, ∫_N^∞ 1/x³ dx = 1/(2N²), so 10^{−6} accuracy needs
  only N ≈ 707 terms (much faster than the p = 2 case).

THE GENERAL REMAINDER SCALING

  For the p-series with p > 1:

    ∫_N^∞ 1/xᵖ dx = 1/[(p − 1) N^{p−1}].

  So the remainder scales like N^{−(p−1)}: larger p (faster convergence) gives
  much faster decrease of the error. This is why p-series with large p are
  easy to sum numerically, while the harmonic-like p = 1.01 is hopeless
  numerically (you would need astronomically many terms to reach modest
  accuracy).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE INTEGRAL TEST VS. OTHER TESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test is one of several convergence tests. Each has its niche.

  TEST                     MAIN IDEA                         BEST FOR
  ─────────────────────────────────────────────────────────────────────────
  Integral Test            Compare series with an            p-series, 1/(n ln n),
                           improper integral                 and integrable f(n)
  Comparison Test          Compare with another known        Series dominated by
                           series (termwise)                 a p-series
  Limit Comparison Test    Compare the limiting ratio of     Series with asymptotically
                           terms with a known series         similar terms
  Ratio Test               Examine lim |a_{n+1}/aₙ|          Factorials, exponentials
  Root Test                Examine lim |aₙ|^{1/n}            n-th powers
  Alternating Series Test  bₙ decreasing to 0 for            Alternating series
                           Σ (−1)^{n−1} bₙ
  p-Series Test            The value of p > 1 or ≤ 1         Direct 1/nᵖ series
  Geometric Series Test    The common ratio |r| < 1          arⁿ series
  nth-Term Test            If aₙ ↛ 0, diverges               Quick divergence check

THE INTEGRAL TEST'S NICHE

  The Integral Test is the tool of choice when:

  - The series is Σ f(n) for a function f with an ELEMENTARY antiderivative;
  - The integrand is positive, continuous, decreasing (easy to verify);
  - The integral can be evaluated exactly (or its divergence recognized).

  It is NOT the tool of choice when:

  - The series contains factorials or exponentials (use ratio test);
  - The series has n-th powers (use root test);
  - The series alternates (use alternating series test);
  - The series is a direct p-series (use p-series rule).

THE DECISION TREE

  1. Check aₙ → 0. If not, DIVERGES (nth-term test). Done.
  2. Is it a geometric series? Use |r| < 1 test.
  3. Is it a p-series? Use p > 1 test.
  4. Is it alternating? Try the alternating series test (after checking
     absolute convergence).
  5. Does it telescope? Compute b₁ − lim b_{N+1}.
  6. Is the associated function easy to integrate and decreasing? Use the
     Integral Test.
  7. Compare with a known series (direct or limit comparison).
  8. Factorіals/exponentials? Ratio test.
  9. n-th powers? Root test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WHEN SHOULD YOU USE THE INTEGRAL TEST?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GOOD CANDIDATES

  The Integral Test is especially convenient when the terms of the series
  contain expressions that are easy to integrate and decrease monotonically:

  - Σ 1/nᵖ (p-series, the benchmark);
  - Σ 1/(n² + 1), Σ 1/(n² + n), Σ 1/√(n² + n) (rational or radical integrands);
  - Σ 1/(n ln n), Σ 1/(n (ln n)²), Σ 1/(n (ln n)ᵖ) (logarithmic integrals);
  - Σ e^{−n}, Σ n e^{−n}, Σ n² e^{−n} (exponential times polynomial);
  - Σ ln(n)/nᵖ, Σ (ln n)²/nᵖ (logarithmic times power);
  - Σ arctan(n)/n² (inverse trig with power);
  - Σ 1/(n arctan(n)) check decreasing carefully.

EXAMPLE: Σ_{n=2}^∞ 1/(n ln n)

  This is a good Integral Test candidate because ∫ dx/(x ln x) = ln(ln x)
  is elementary. Let's verify the conditions:

  - Positive: for n ≥ 2, n ln n > 0, so 1/(n ln n) > 0. ✓
  - Continuous: the denominator n ln n is zero at n = 1 and positive for
    n ≥ 2. So on [2, ∞), f(x) = 1/(x ln x) is continuous. ✓
  - Decreasing: f'(x) = −(ln x + 1)/(x ln x)². For x ≥ 2: ln x + 1 > 0 and
    (x ln x)² > 0, so f'(x) < 0. Hence f is decreasing on [2, ∞). ✓

  Evaluate:

    ∫₂^∞ dx/(x ln x) = lim_{b→∞} ∫₂^b dx/(x ln x).

  Substitute u = ln x, du = dx/x:

    ∫₂^b dx/(x ln x) = ∫_{ln 2}^{ln b} du/u = ln(ln b) − ln(ln 2).

  As b → ∞, ln b → ∞ and ln(ln b) → ∞. So the integral DIVERGES.

  Therefore Σ_{n=2}^∞ 1/(n ln n) DIVERGES. ✓

  This is a borderline-divergent series: the terms 1/(n ln n) → 0 faster
  than 1/n but still not fast enough for convergence. It sits "between" the
  harmonic series and the convergent 1/n^{1+ε} series in the sense that
  1/(n ln n) < 1/n but still diverges (its convergence threshold is
  n·(ln n)^{1+ε}).

EXAMPLE: Σ_{n=2}^∞ 1/(n (ln n)²)

  The integral is ∫₂^∞ dx/(x (ln x)²) = ∫_{ln 2}^∞ du/u² = 1/ln 2, finite.
  So Σ 1/(n (ln n)²) CONVERGES. ✓

  Together with the previous example, this shows the sharp threshold in the
  iterated-logarithm family: p = 1 diverges, p = 2 converges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE CAUCHY CONDENSATION TEST (A CLOSE COUSIN)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Cauchy condensation test is a discrete analogue of the integral test. It
replaces the integral with a condensed series.

THE STATEMENT

  If a₁ ≥ a₂ ≥ a₃ ≥ ... ≥ 0 (nonnegative, nonincreasing), then

    Σ_{n=1}^∞ aₙ CONVERGES   ⟺   Σ_{k=0}^∞ 2^k a_{2^k} CONVERGES.

THE INTUITION

  Group the terms of Σ aₙ in blocks of lengths 1, 2, 4, 8, ..., i.e.,
  block k has 2^k terms. Because the terms are nonincreasing, each block's
  sum is between 2^k a_{2^{k+1}} (using the smallest term in the block) and
  2^k a_{2^k+1} (roughly). The condensed series Σ 2^k a_{2^k} is a
  "sandwich" proxy for the original.

THE p-SERIES VIA CONDENSATION

  For aₙ = 1/nᵖ (p > 0), the condensed series is

    Σ_{k=0}^∞ 2^k · 1/(2^k)ᵖ = Σ_{k=0}^∞ 2^{k(1−p)} = Σ_{k=0}^∞ (2^{1−p})^k.

  This is a geometric series with ratio r = 2^{1−p}. It converges iff
  r < 1, i.e., 1 − p < 0, i.e., p > 1. Hence Σ 1/nᵖ converges iff p > 1,
  agreeing with the Integral Test. ✓

THE ITERATED-LOGARITHM SERIES VIA CONDENSATION

  For aₙ = 1/(n ln n) (nonincreasing for n ≥ 2):

    Σ 2^k · 1/(2^k ln(2^k)) = Σ 1/(k ln 2) = (1/ln 2) Σ 1/k = ∞.

  DIVERGES. ✓

  For aₙ = 1/(n (ln n)²):

    Σ 2^k · 1/(2^k (ln 2^k)²) = Σ 1/(k² (ln 2)²) = (1/(ln 2)²) Σ 1/k² = finite.

  CONVERGES. ✓

RELATION TO THE INTEGRAL TEST

  The condensation test is not a special case of the Integral Test but a
  discrete analogue. For functions f(x) = 1/xᵖ, the integral and the
  condensation both give the threshold p > 1. The condensation test is
  sometimes easier to apply when the series has a combinatorial structure
  (e.g., blocks of powers of 2) that the integral test cannot easily capture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE INTEGRAL TEST AND THE HARMONIC-LIKE FAMILIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test cleanly organizes the "borderline" families of series that
sit near the harmonic threshold.

THE p-SERIES

  Σ 1/nᵖ converges iff p > 1.

THE LOGARITHMIC FAMILY

  Σ 1/(n (ln n)ᵖ) converges iff p > 1 (for n ≥ 2, with ln n > 0).

  Proof: ∫ dx/(x (ln x)ᵖ) = ∫ du/uᵖ (u = ln x) converges iff p > 1.

THE ITERATED-LOGARITHMIC FAMILY

  Σ 1/(n ln(n) (ln ln n)ᵖ) converges iff p > 1 (for n ≥ e^e).

  Proof: substitute v = ln ln x.

THE GENERAL PATTERN

  Each "level" of the hierarchy has its own threshold at p = 1:

    Level 0: Σ 1/nᵖ                    threshold p > 1
    Level 1: Σ 1/(n (ln n)ᵖ)           threshold p > 1
    Level 2: Σ 1/(n ln(n) (ln ln n)ᵖ)  threshold p > 1
    ...

  These thresholds are all sharp and independent: convergence at one level
  says nothing about the next.

THE "SMALLEST DIVERGENT" SERIES

  The series Σ 1/(n ln n) is sometimes called "the smallest divergent series
  in the logarithmic hierarchy" in the sense that no "obvious" positive
  series that is ≤ 1/(n ln n) termwise can be guaranteed to diverge; you have
  to go one level deeper to find a smaller divergent series, and so on
  indefinitely. (This is informal; a rigorous statement involves refined
  comparisons.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE INTEGRAL TEST FOR ALTERNATING AND SIGN-CHANGING SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test is a statement about POSITIVE, DECREASING functions. It
does NOT apply directly to sign-changing series. However, it plays a role
in the following ways.

ABSOLUTE CONVERGENCE

  If Σ |aₙ| is a positive-term series for which the Integral Test applies
  (with f(x) = |aₙ| extended to |f(n)|), then convergence of Σ |aₙ| implies
  absolute convergence of Σ aₙ, which implies convergence. So the Integral
  Test is used indirectly to prove absolute convergence of sign-changing
  series.

THE ALTERNATING SERIES TEST

  For alternating series Σ (−1)^{n−1} bₙ, the Alternating Series Test (bₙ
  decreasing to 0) is the primary tool. The Integral Test does not apply
  to alternating series directly (f changes sign). However, the Leibniz
  estimate |R_N| ≤ b_{N+1} plays the role of the remainder bound, analogous
  to the Integral Test's remainder estimate.

THE DIRICHLET TEST

  For oscillatory series like Σ sin(n)/nᵖ, the Integral Test does not apply
  (the function sin(x)/xᵖ is not eventually monotonic). Instead, Dirichlet's
  test (or Abel's test) handles the oscillation. The Integral Test is
  therefore complementary to the oscillatory tests.

SUMMARY

  - POSITIVE series: Integral Test applies directly.
  - ALTERNATING series: Alternating Series Test (with Leibniz remainder
    bound).
  - OSCILLATORY series: Dirichlet/Abel tests.
  - SIGN-CHANGING: First test absolute convergence (Integral Test on |aₙ|);
    if that fails, use the alternating or oscillatory test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  INTEGRAL TEST

    If f(x) is positive, continuous, and decreasing on [N, ∞), and
    aₙ = f(n), then

      Σ_{n=N}^∞ aₙ CONVERGES   ⟺   ∫_N^∞ f(x) dx CONVERGES.

  p-SERIES

    Σ_{n=1}^∞ 1/nᵖ converges if p > 1, diverges if p ≤ 1.

  p-INTEGRAL VALUE (for p > 1)

    ∫₁^∞ 1/xᵖ dx = 1/(p − 1).

  HARMONIC SERIES

    Σ_{n=1}^∞ 1/n DIVERGES (and ∫₁^∞ 1/x dx = +∞).

  REMAINDER ESTIMATE (Integral Test form)

    For f positive, continuous, decreasing and aₙ = f(n):

      ∫_{N+1}^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx,

    where R_N = Σ_{n=N+1}^∞ aₙ.

  REMAINDER FOR p-SERIES (p > 1)

    R_N ≤ ∫_N^∞ 1/xᵖ dx = 1/[(p − 1) N^{p−1}].

  CAUCHY CONDENSATION TEST

    For a₁ ≥ a₂ ≥ ... ≥ 0:

      Σ aₙ CONVERGES   ⟺   Σ 2^k a_{2^k} CONVERGES.

  LOGARITHMIC FAMILY

    Σ 1/(n (ln n)ᵖ) converges iff p > 1 (n ≥ 2).

  ITERATED-LOGARITHMIC FAMILY

    Σ 1/(n ln(n) (ln ln n)ᵖ) converges iff p > 1 (n ≥ e^e).

  THE THREE HYPOTHESES

    Positive, continuous, decreasing. Verify each; the Integral Test
    requires all three.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ASSUMING THE SERIES SUM EQUALS THE INTEGRAL VALUE.
     ∫₁^∞ 1/x² dx = 1, but Σ 1/n² = π²/6 ≈ 1.6449. The integral test decides
     convergence, not the sum.

  2. NOT VERIFYING THE THREE HYPOTHESES.
     The Integral Test requires f positive, continuous, and decreasing. If
     any of these fails (e.g., f is increasing or has a discontinuity on
     [1, ∞)), the test does not apply in its stated form.

  3. MISIDENTIFYING THE STARTING POINT.
     If the hypotheses only hold for x ≥ N₀ > 1, start the integral and the
     series at N₀. Starting at 1 when f(1) is a discontinuity is a common
     error.

  4. APPLYING THE INTEGRAL TEST TO AN ALTERNATING SERIES.
     The Integral Test does not apply to sign-changing series. Use the
     alternating series test (after checking absolute convergence).

  5. FORGETTING THE ABSOLUTE VALUE WHEN TESTING ABSOLUTE CONVERGENCE.
     If checking absolute convergence of Σ aₙ, apply the Integral Test to
     Σ |aₙ|, with f(x) = |aₙ|-extended. Don't apply it to the signed aₙ.

  6. MISCOMPUTING THE ANTIDERIVATIVE OF THE INTEGRAND.
     For ∫ x^{−p} dx, the antiderivative is x^{1−p}/(1 − p) (for p ≠ 1).
     Missing the 1/(1 − p) factor or mishandling p = 1 gives the wrong
     conclusion.

  7. WRONG SIGN IN THE DERIVATIVE CHECK.
     To verify f is decreasing, need f'(x) ≤ 0. For f(x) = 1/x, f'(x) =
     −1/x² < 0. Forgetting the negative sign or mishandling the chain rule
     can cause a wrong conclusion.

  8. CONFUSING f(x) WITH f(n).
     The function f(x) must satisfy f(n) = aₙ for all integers n in the
     range. If f(n) ≠ aₙ for some n, the test does not apply. Choose f to
     match the series terms exactly at integers.

  9. USING THE INTEGRAL TEST WHEN THE INTEGRAL IS NOT EVALUABLE.
     The test requires the integral to be evaluated (at least its
     convergence/divergence). If the antiderivative is not elementary (e.g.,
     e^{−x²}, sin(x)/x), the test cannot be applied directly.

  10. ASSUMING ∫₁^∞ f = Σ aₙ WITHOUT CHECKING THE SANDWICH.
      The partial sums are sandwiched between ∫₁^N f and a₁ + ∫₁^N f. The
      gap is a₁, so the series sum can be anywhere in [∫₁^∞ f, a₁ + ∫₁^∞ f].
      Don't assume equality.

  11. CONFUSING THE p-SERIES THRESHOLD.
      The threshold is p > 1 (convergent) vs p ≤ 1 (divergent). Confusing
      "p > 1" with "p < 1" reverses the classification.

  12. MISCOMPUTING p FROM THE SERIES.
      For Σ 1/√n, p = 1/2 (not 2). For Σ 1/n^{3/2}, p = 3/2 (not 2/3).
      Rewrite 1/n^{1/2} as 1/√n; identify the exponent as p.

  13. FORGETTING TO CHECK DECREASING FOR THE INTEGRAL TEST.
      f(n) = aₙ is not enough; f(x) must be decreasing on [N, ∞), not just
      at the integers. For example, aₙ = 1/(1 + sin²n) oscillates, and no
      decreasing f(x) with f(n) = aₙ exists.

  14. MISIDENTIFYING THE REMAINDER ESTIMATE BOUNDS.
      The estimate is ∫_{N+1}^∞ f ≤ R_N ≤ ∫_N^∞ f, not "R_N ≤ a_{N+1}" (that
      is the alternating series estimate) and not "R_N ≤ ∫_{N−1}^∞ f" (too
      loose).

  15. USING THE INTEGRAL TEST FOR THE WRONG DIRECTION.
      The test gives "converges iff integral converges" AND "diverges iff
      integral diverges." Both directions are correct (under the hypotheses),
      so the test is an iff. But if the hypotheses fail, the test cannot be
      used at all.

  16. APPLYING THE INTEGRAL TEST TO A SERIES WITH NON-MONOTONIC TERMS.
      If the terms oscillate or increase at some indices (e.g., sin(n)/n²),
      the integral test does not apply; the function f(x) = sin(x)/x² is not
      decreasing. Use absolute convergence (Integral Test on |sin(n)|/n²) or
      Dirichlet's test.

  17. MISCOMPUTING THE LIMIT OF tan⁻¹(b) OR OTHER ANTIDERIVATIVE LIMITS.
      For ∫₁^∞ dx/(x² + 1) = π/2 − π/4 = π/4, the limit is tan⁻¹(∞) = π/2
      (not ∞). Forgetting the arctangent's limit is a common computational
      error.

  18. FORGETTING THE a₁ CORRECTION IN THE SANDWICH.
      The upper bound on the partial sums is a₁ + ∫₁^N f, not just ∫₁^N f.
      The a₁ term accounts for the "extra" of the leftmost rectangle.

  19. CONFUSING INTEGRAL TEST WITH INTEGRAL EVALUATION.
      The Integral Test is a CONVERGENCE TEST that uses an improper integral
      as a tool. It is not "compute the integral instead of the series." The
      integral's role is to detect convergence, not to compute the sum.

  20. THINKING ∫₁^∞ 1/xᵖ dx = 1/(p − 1) MEANS Σ 1/nᵖ = 1/(p − 1).
      For p = 2: integral = 1, but Σ 1/n² = π²/6. For p = 3: integral = 1/2,
      but Σ 1/n³ = ζ(3) ≈ 1.2021. The integral value is not the series sum.

  21. MISAPPLYING THE REMAINDER ESTIMATE TO NON-DECREASING FUNCTIONS.
      The remainder estimate requires f positive, continuous, decreasing.
      Applying it to a non-decreasing f (e.g., an alternating series) gives
      a wrong bound.

  22. CONFUSING CAUCHY CONDENSATION WITH INTEGRAL TEST.
      They are different tests: condensation is a discrete sum identity, the
      integral test uses an improper integral. Both give the p-series
      threshold, but they apply to different types of series.

  23. FORGETTING THAT THE HYPOTHESES ARE EVENTUAL.
      The conditions only need to hold "eventually" (for x ≥ N₀). If the
      first few terms violate them (e.g., f(1) = 0), start the test at N₀
      and note that a finite number of initial terms does not affect
      convergence.

  24. WRONGLY CONCLUDING DIVERGENCE FROM A NON-EVALUABLE INTEGRAL.
      If the integral is not evaluable by elementary means, the Integral Test
      cannot be applied; this does not mean the series diverges. Use another
      test (comparison, ratio, root, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Determine the convergence of Σ_{n=1}^∞ 1/n².
     Solution: f(x) = 1/x² is positive, continuous, decreasing on [1, ∞).
     ∫₁^∞ 1/x² dx = 1 (converges). Therefore Σ 1/n² CONVERGES. ✓

  2. Determine the convergence of Σ_{n=1}^∞ 1/n.
     Solution: f(x) = 1/x is positive, continuous, decreasing on [1, ∞).
     ∫₁^∞ 1/x dx = ln(∞) = ∞ (diverges). Therefore Σ 1/n DIVERGES. ✓

  3. Determine the convergence of Σ_{n=1}^∞ 1/√n.
     Solution: f(x) = x^{−1/2} is positive, continuous, decreasing.
     ∫₁^∞ x^{−1/2} dx = lim [2√x]₁^b = ∞. Therefore Σ 1/√n DIVERGES. ✓

  4. Determine the convergence of Σ_{n=1}^∞ 1/n³.
     Solution: p = 3 > 1, converges. Integral: ∫₁^∞ 1/x³ dx = 1/2. CONVERGES.
     ✓

  5. Determine the convergence of Σ_{n=1}^∞ 1/n^{3/2}.
     Solution: p = 3/2 > 1, converges. Integral: ∫₁^∞ x^{−3/2} dx = 2.
     CONVERGES. ✓

  6. Determine the convergence of Σ_{n=1}^∞ 1/n^{2/3}.
     Solution: p = 2/3 ≤ 1, diverges. Integral: ∫₁^∞ x^{−2/3} dx =
     lim [3x^{1/3}]₁^b = ∞. DIVERGES. ✓

  7. Determine the convergence of Σ_{n=1}^∞ 1/n^{1.001}.
     Solution: p = 1.001 > 1, converges. Integral converges to 1/(0.001) =
     1000. CONVERGES (slowly). ✓

  8. Determine the convergence of Σ_{n=1}^∞ 1/n^{0.999}.
     Solution: p = 0.999 ≤ 1, diverges. Integral diverges. DIVERGES. ✓

  9. Determine the convergence of Σ_{n=1}^∞ 1/(n² + 1).
     Solution: f(x) = 1/(x² + 1), positive, continuous, decreasing on
     [1, ∞). ∫₁^∞ dx/(x² + 1) = π/2 − π/4 = π/4 (converges). CONVERGES. ✓

  10. Determine the convergence of Σ_{n=1}^∞ 1/(n² + n).
      Solution: partial fractions: 1/(n² + n) = 1/n − 1/(n+1), telescoping
      to 1. So the series converges (and its sum is 1). Alternatively, use
      integral test with f(x) = 1/(x(x+1)) it's decreasing and the integral
      ∫₁^∞ dx/(x(x+1)) = ln 2 (converges). CONVERGES. ✓

  11. Determine the convergence of Σ_{n=2}^∞ 1/(n ln n).
      Solution: f(x) = 1/(x ln x) is positive, continuous, decreasing for
      x ≥ 2. ∫₂^∞ dx/(x ln x) = lim [ln(ln x)]₂^b = ∞. DIVERGES. ✓

  12. Determine the convergence of Σ_{n=2}^∞ 1/(n (ln n)²).
      Solution: ∫₂^∞ dx/(x (ln x)²) = lim [−1/ln x]₂^b = 1/ln 2 (finite).
      CONVERGES. ✓

  13. Determine the convergence of Σ_{n=2}^∞ 1/(n (ln n)³).
      Solution: ∫₂^∞ dx/(x (ln x)³) = lim [−1/(2 (ln x)²)]₂^b =
      1/(2 (ln 2)²) (finite). CONVERGES. ✓

  14. Determine the convergence of Σ_{n=1}^∞ e^{−n}.
      Solution: f(x) = e^{−x} is positive, continuous, decreasing. ∫₁^∞ e^{−x}
      dx = e^{−1} (converges). CONVERGES (geometric series with r = 1/e). ✓

  15. Determine the convergence of Σ_{n=1}^∞ n e^{−n}.
      Solution: f(x) = x e^{−x} is positive and continuous; decreasing for
      x ≥ 1 (f'(x) = (1−x)e^{−x} < 0 for x > 1). ∫₁^∞ x e^{−x} dx =
      lim [(−x − 1) e^{−x}]₁^b = 2/e (using integration by parts). CONVERGES.
      ✓

  16. Determine the convergence of Σ_{n=1}^∞ n² e^{−n}.
      Solution: ∫₁^∞ x² e^{−x} dx = lim [(−x² − 2x − 2) e^{−x}]₁^b = 5/e.
      CONVERGES. ✓

  17. Determine the convergence of Σ_{n=1}^∞ ln(n)/n².
      Solution: f(x) = ln(x)/x². For x ≥ 1, continuous, positive for x > 1.
      Decreasing? f'(x) = (1 − 2 ln x)/x³; for x > e^{1/2} ≈ 1.648, f'(x) < 0.
      So decreasing on [2, ∞). ∫₂^∞ ln(x)/x² dx = [−(ln x + 1)/x]₂^b =
      (ln 2 + 1)/2 (finite). CONVERGES. ✓

  18. Determine the convergence of Σ_{n=1}^∞ (ln n)²/n².
      Solution: For large n, (ln n)² grows slower than n^{1/2}, so
      (ln n)²/n² < 1/n^{3/2}. Since Σ 1/n^{3/2} converges, by comparison
      CONVERGES. (Or via integral test: ∫₁^∞ (ln x)²/x² dx converges.) ✓

  19. Determine the convergence of Σ_{n=1}^∞ 1/(n ln(n) ln(ln n)) (n ≥ 3).
      Solution: ∫₃^∞ dx/(x ln x ln ln x). Sub u = ln x, v = ln u: du = dx/x,
      dv = du/u = dx/(x ln x). Integral = ∫_{ln 3}^∞ dv/v = lim ln v =
      lim ln(ln(ln x)) → ∞. DIVERGES. ✓

  20. Determine the convergence of Σ_{n=3}^∞ 1/(n ln(n) (ln ln n)²).
      Solution: ∫ dx/(x ln x (ln ln x)²) = ∫ dv/v² (with v = ln ln x) =
      lim [−1/v] = 1/ln(ln 3) (finite). CONVERGES. ✓

  21. Find the remainder bound R_100 for Σ_{n=1}^∞ 1/n³.
      Solution: ∫₁₀₀^∞ 1/x³ dx = 1/(2 · 100²) = 1/20000 = 0.00005. So
      R₁₀₀ ≤ 0.00005. ✓

  22. Find the remainder bound R_50 for Σ_{n=1}^∞ 1/n².
      Solution: ∫₅₀^∞ 1/x² dx = 1/50 = 0.02. So R₅₀ ≤ 0.02. ✓

  23. Find the remainder bound R_10 for Σ_{n=1}^∞ e^{−n}.
      Solution: ∫₁₀^∞ e^{−x} dx = e^{−10} ≈ 4.54 × 10^{−5}. So
      R₁₀ ≤ 4.54 × 10^{−5}. ✓

  24. Find how many terms are needed to approximate Σ_{n=1}^∞ 1/n² to within
      0.001.
      Solution: R_N ≤ 1/N. Need 1/N ≤ 0.001, so N ≥ 1000. Need about 1000
      terms. ✓

  25. Find how many terms are needed to approximate Σ_{n=1}^∞ 1/n³ to within
      10^{−6}.
      Solution: R_N ≤ 1/(2N²). Need 1/(2N²) ≤ 10^{−6}, so 2N² ≥ 10⁶, N² ≥
      5 × 10⁵, N ≥ √(5 × 10⁵) ≈ 707. Need about 707 terms. ✓

  26. Use Cauchy condensation on Σ 1/n².
      Solution: condensed is Σ 2^k/(2^k)² = Σ 1/2^k = 2. Converges. ✓

  27. Use Cauchy condensation on Σ 1/n.
      Solution: condensed is Σ 2^k/2^k = Σ 1 = ∞. Diverges. ✓

  28. Use Cauchy condensation on Σ 1/(n ln n).
      Solution: condensed is Σ 2^k/(2^k ln 2^k) = Σ 1/(k ln 2) =
      (1/ln 2) Σ 1/k = ∞. Diverges. ✓

  29. Use Cauchy condensation on Σ 1/(n (ln n)²).
      Solution: condensed is Σ 2^k/(2^k (ln 2^k)²) = Σ 1/(k² (ln 2)²) =
      (1/(ln 2)²) Σ 1/k² = π²/(6 (ln 2)²). Converges. ✓

  30. Determine whether Σ_{n=1}^∞ 1/(n·arctan(n)) converges.
      Solution: For n ≥ 1, arctan(n) < π/2, so 1/(n·arctan(n)) >
      1/(n·π/2) = 2/(π n). Compare with Σ 2/(π n), which diverges. So
      Σ 1/(n·arctan(n)) DIVERGES by direct comparison. ✓ (Check: is the
      integrand eventually decreasing? f(x) = 1/(x arctan x); for x large,
      arctan x ≈ π/2, so f ≈ 2/(π x) which is decreasing. The function
      is eventually decreasing.)

  31. Determine whether Σ_{n=1}^∞ (1 − cos(1/n)) converges.
      Solution: 1 − cos(1/n) ~ 1/(2n²) for large n. Limit comparison with
      1/n²: ratio → 1/2. Since Σ 1/n² converges, Σ (1 − cos(1/n)) CONVERGES.
      Alternatively, the integral test: ∫₁^∞ (1 − cos(1/x)) dx this is
      awkward to integrate directly but the limit comparison is clean. ✓

  32. Use the integral test to determine the convergence of Σ_{n=2}^∞ 1/(n
      (ln n)^{1/2}).
      Solution: f(x) = 1/(x (ln x)^{1/2}) positive, continuous, decreasing
      for x ≥ 2. ∫₂^∞ dx/(x (ln x)^{1/2}) = ∫_{ln 2}^∞ du/u^{1/2} =
      lim [2√u]_{ln 2}^b = ∞. DIVERGES. ✓

  33. Use the integral test to determine the convergence of Σ_{n=2}^∞ 1/(n
      (ln n)^{3/2}).
      Solution: ∫₂^∞ dx/(x (ln x)^{3/2}) = ∫_{ln 2}^∞ du/u^{3/2} =
      lim [−2 u^{−1/2}]_{ln 2}^b = 2/√(ln 2) (finite). CONVERGES. ✓

  34. Determine the convergence of Σ_{n=1}^∞ 1/(1 + n²).
      Solution: 0 < 1/(1 + n²) < 1/n², and Σ 1/n² converges. CONVERGES. ✓

  35. Determine the convergence of Σ_{n=2}^∞ 1/(n ln n) using the p-series
      comparison.
      Solution: For n ≥ 2, ln n > 1, so 1/(n ln n) < 1/n, which is
      inconclusive (1/n diverges). For a tighter comparison, 1/(n ln n) >
      1/(n ln n · something)? Careful: 1/(n ln n) > 1/(n^1 · n^0) = 1/n is
      FALSE for ln n > 1. Actually 1/(n ln n) < 1/n for n > e. So comparison
      with 1/n doesn't apply (would give divergence only if 1/(n ln n) >
      1/n, which is false). For a lower comparison: 1/(n ln n) > 1/(n · n^{ε})
      = 1/n^{1+ε}? Only if ln n < n^{ε}, which holds for ε > 0 for large n.
      So 1/(n ln n) > 1/n^{1+ε} for some ε > 0, and Σ 1/n^{1+ε} converges
      but that's the wrong direction (larger series converges ⟹ smaller
      converges, but here the LARGER series is 1/n^{1+ε} which converges; this
      doesn't help). Use limit comparison with 1/n: ratio is n·ln n → ∞;
      inconclusive (the divergence of 1/(n ln n) is slower than 1/n). Best
      approach: integral test. DIVERGES. ✓

  36. Show that the p-series threshold is sharp: compare Σ 1/n^{1.01} and
      Σ 1/n^{0.99}.
      Solution: Σ 1/n^{1.01} converges (p = 1.01 > 1); its value is
      1/(1.01 − 1) via the integral test bound = 100 (actually the series
      sum is somewhat different from 100, but converges). Σ 1/n^{0.99}
      diverges (p = 0.99 < 1); its partial sums grow as N^{0.01}. The
      threshold at p = 1 is sharp. ✓

  37. Find the exact convergence behavior of Σ_{n=1}^∞ 1/(n² + 2n).
      Solution: 1/(n² + 2n) = 1/n − 1/(n + 2), telescoping. Sum = 1 + 1/2
      = 3/2. CONVERGES. (Alternatively, f(x) = 1/(x² + 2x) is decreasing
      and ∫₁^∞ dx/(x² + 2x) = ∫₁^∞ (1/2)[1/x − 1/(x+2)] dx = (1/2) ln 3,
      finite.) ✓

  38. Determine the convergence of Σ_{n=1}^∞ ln(n)/n³.
      Solution: For large n, ln n < n^{1/2}, so ln(n)/n³ < 1/n^{5/2}. Since
      Σ 1/n^{5/2} converges (p = 5/2 > 1), the series CONVERGES by
      comparison. ✓

  39. Determine the convergence of Σ_{n=1}^∞ n/(n² + 1).
      Solution: For large n, n/(n² + 1) ~ 1/n. Since Σ 1/n diverges,
      limit comparison gives DIVERGES. ✓

  40. Determine the convergence of Σ_{n=1}^∞ 1/(n · n^{1/n}).
      Solution: n^{1/n} → 1, so 1/(n · n^{1/n}) ~ 1/n. Limit comparison
      with 1/n: ratio = 1/n^{1/n} → 1. Since Σ 1/n diverges, DIVERGES. ✓

  41. Determine the convergence of Σ_{n=1}^∞ n/(n² + ln n).
      Solution: n/(n² + ln n) ~ n/n² = 1/n. Limit comparison with 1/n:
      ratio = n²/(n² + ln n) → 1. DIVERGES. ✓

  42. Use the integral test on Σ_{n=1}^∞ 1/(n² + n + 1).
      Solution: f(x) = 1/(x² + x + 1). Positive, continuous, decreasing on
      [1, ∞)? f'(x) = −(2x + 1)/(x² + x + 1)² < 0 for x > 0. Yes.
      ∫₁^∞ dx/(x² + x + 1) = (2/√3) [arctan((2x+1)/√3)]₁^b. As b → ∞,
      arctan → π/2. At x = 1, arctan(3/√3) = arctan(√3) = π/3. So the
      integral = (2/√3)(π/2 − π/3) = (2/√3)(π/6) = π/(3√3), finite.
      CONVERGES. ✓

  43. Determine the convergence of Σ_{n=1}^∞ 1/(1 + n³).
      Solution: 1/(1 + n³) < 1/n³, and Σ 1/n³ converges. CONVERGES. ✓

  44. Determine the convergence of Σ_{n=2}^∞ 1/(n·ln²n).
      Solution: f(x) = 1/(x (ln x)²) is positive, continuous, decreasing on
      [2, ∞). ∫₂^∞ dx/(x (ln x)²) = ∫_{ln 2}^∞ du/u² = 1/ln 2 (finite).
      CONVERGES. ✓

  45. Determine the convergence of Σ_{n=1}^∞ 1/(n·e^{1/n}).
      Solution: e^{1/n} → 1, so 1/(n·e^{1/n}) ~ 1/n. Limit comparison with
      1/n: ratio = 1/e^{1/n} → 1. DIVERGES. ✓

  46. Determine the convergence of Σ_{n=1}^∞ 1/(n!).
      Solution: Ratio test: a_{n+1}/aₙ = 1/(n+1) → 0 < 1. CONVERGES. (The
      integral test is not applicable here no natural elementary
      antiderivative for 1/x! continuous version use ratio test.) ✓

  47. Determine the convergence of Σ_{n=1}^∞ 1/nⁿ.
      Solution: Root test: aₙ^{1/n} = 1/n → 0 < 1. CONVERGES. ✓

  48. Determine the convergence of Σ_{n=1}^∞ 1/(n² · ln n) (n ≥ 2).
      Solution: For large n, 1/(n² ln n) < 1/n², so Σ converges by direct
      comparison with 1/n². CONVERGES. (Also: integral test with f(x) =
      1/(x² ln x) works; the integral is not elementary but converges by
      comparison with 1/x².) ✓

  49. Determine the convergence of Σ_{n=1}^∞ (−1)^{n−1}/n.
      Solution: The alternating series test applies (bₙ = 1/n is decreasing
      to 0): CONVERGES. The integral test cannot be applied directly
      (sign-changing integrand). Check absolute convergence: Σ 1/n
      DIVERGES. So the series CONVERGES CONDITIONALLY. ✓

  50. Determine the convergence of Σ_{n=1}^∞ (−1)^{n−1}/n².
      Solution: Absolute convergence: Σ 1/n² converges (p = 2). So the series
      CONVERGES ABSOLUTELY (hence converges). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION OF THE INTEGRAL TEST

    If f(x) is positive, continuous, and decreasing on [N, ∞) and
    aₙ = f(n), then

      Σ_{n=N}^∞ aₙ converges   ⟺   ∫_N^∞ f(x) dx converges.

  THE THREE HYPOTHESES (verify all three!)

    1. Positive:    f(x) > 0 on [N, ∞).
    2. Continuous:  f has no discontinuities on [N, ∞).
    3. Decreasing:  f(x₁) ≥ f(x₂) for x₁ < x₂; usually f'(x) ≤ 0.

  THE PROCEDURE

    1. Identify aₙ.
    2. Build f(x) with f(n) = aₙ.
    3. Verify positive, continuous, decreasing.
    4. Evaluate the improper integral ∫_N^∞ f(x) dx.
    5. Conclude the same convergence behavior for the series.

  p-SERIES (via integral test)

    Σ 1/nᵖ converges iff p > 1.
    For p > 1, ∫₁^∞ 1/xᵖ dx = 1/(p − 1).

  HARMONIC SERIES

    Σ 1/n diverges (integral ∫₁^∞ 1/x dx = ∞).

  REMAINDER ESTIMATE

    For f positive, continuous, decreasing and aₙ = f(n):

      ∫_{N+1}^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx,

    where R_N = Σ_{n=N+1}^∞ aₙ.

  p-SERIES REMAINDER (p > 1)

    R_N ≤ 1/[(p − 1) N^{p−1}].

  LOGARITHMIC FAMILY

    Σ 1/(n (ln n)ᵖ) converges iff p > 1 (n ≥ 2).

  ITERATED-LOGARITHMIC FAMILY

    Σ 1/(n ln(n) (ln ln n)ᵖ) converges iff p > 1.

  CAUCHY CONDENSATION TEST

    For a₁ ≥ a₂ ≥ ... ≥ 0: Σ aₙ converges ⟺ Σ 2^k a_{2^k} converges.

  THE KEY DISTINCTION

    The integral's VALUE is NOT the series's SUM. The integral test decides
    convergence, not the numerical value. ∫₁^∞ 1/x² dx = 1, but
    Σ 1/n² = π²/6 ≈ 1.6449.

  COMPARISON WITH OTHER TESTS

    - Ratio and root tests: factorials, exponentials, n-th powers.
    - Alternating series test: sign-changing series.
    - Comparison tests: when integral is non-elementary.
    - Integral test: when f is integrable and decreasing (p-series,
      logarithmic series).

  DECISION TREE

    1. nth-term test: aₙ → 0? If not, DIVERGES.
    2. Geometric? |r| < 1?
    3. p-series? p > 1?
    4. Alternating with decreasing bₙ → 0? AST.
    5. Telescoping? b₁ − lim b_{N+1}.
    6. Integral test (easy, decreasing f).
    7. Comparison (direct or limit).
    8. Ratio test (factorials/exponentials).
    9. Root test (n-th powers).

  COMMON MISTAKES

    - Confusing integral value with series sum.
    - Not verifying positivity, continuity, decreasing.
    - Applying test to alternating series (sign-changing f).
    - Wrong starting point N (hypotheses fail at N = 1).
    - Miscomputing antiderivative of x^{−p} (forget 1/(1−p)).
    - Wrong sign in f'(x) derivative check.
    - Misidentifying p in p-series (e.g., 1/√n has p = 1/2).
    - Using the test when the integral is not evaluable.
    - Misapplying remainder estimate (bounds or hypotheses).
    - Confusing the sharp p = 1 threshold.
    - Wrong "eventual" qualifier (check hypotheses only on [N₀, ∞)).
    - Applying integral test to non-monotonic functions.
    - Miscalculating limit of arctan or other antiderivative at ∞.
    - Forgetting a₁ in the sandwich bound (upper bound is a₁ + ∫₁^N f).
    - Thinking condensation = integral test (they are distinct).

  THE HIERARCHY OF LOGARITHMIC THRESHOLDS

    Level 0: Σ 1/nᵖ                    threshold p > 1
    Level 1: Σ 1/(n (ln n)ᵖ)           threshold p > 1
    Level 2: Σ 1/(n ln(n) (ln ln n)ᵖ)  threshold p > 1
    Each level has its own independent sharp threshold at p = 1.

  CLASSIC VALUES (for comparison)

    ∫₁^∞ 1/x² dx = 1;      Σ 1/n² = π²/6 ≈ 1.6449
    ∫₁^∞ 1/x³ dx = 1/2;    Σ 1/n³ = ζ(3) ≈ 1.2021
    ∫₁^∞ 1/x⁴ dx = 1/3;    Σ 1/n⁴ = π⁴/90 ≈ 1.0823
    ∫₁^∞ dx/(x² + 1) = π/4

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test connects an infinite series Σ aₙ to the improper integral
∫ f(x) dx of a function f with f(n) = aₙ. Under the three hypotheses
(positivity, continuity, decreasing), the series and the integral have
identical convergence behavior: both converge or both diverge. The proof is
a geometric comparison: the rectangles of the series lie between the curve
and the curve plus one rectangle, so the partial sums are sandwiched between
the integral and the integral plus a₁. The test is the canonical proof of the
p-series rule (Σ 1/nᵖ converges iff p > 1) and of the divergence of the
harmonic series, and it supplies the standard remainder estimate
∫_{N+1}^∞ f ≤ R_N ≤ ∫_N^∞ f used to bound the truncation error.

The five operational truths:

  1. THE THREE HYPOTHESES MUST BE VERIFIED.
     f must be positive, continuous, and DECREASING on [N, ∞) (for some N).
     Verify each: positivity (f(x) > 0), continuity (no discontinuities), and
     monotonicity (f'(x) ≤ 0, or a direct argument). If any fails, the test
     cannot be applied in its stated form.

  2. THE SERIES AND THE INTEGRAL SHARE CONVERGENCE NOT VALUE.
     Convergence of ∫_N^∞ f(x) dx implies convergence of Σ aₙ; divergence of
     the integral implies divergence of the series. But the sum of the series
     is NOT the value of the integral. The integral is a convergence detector,
     not a sum-finding tool. For Σ 1/n², the integral is 1 but the sum is
     π²/6.

  3. THE p-SERIES IS THE BENCHMARK.
     The p-series rule Σ 1/nᵖ converges iff p > 1 is the Integral Test's
     cleanest consequence and the benchmark against which all other series
     are compared (via comparison and limit comparison tests). The threshold
     p = 1 (the harmonic series) is sharp: p = 1.01 converges, p = 1
     diverges, p = 0.99 diverges.

  4. THE REMAINDER ESTIMATE QUANTIFIES THE TRUNCATION ERROR.
     For f positive, continuous, decreasing and aₙ = f(n):
       ∫_{N+1}^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx.
     This gives explicit bounds on how much of the series remains after N
     terms, and determines how many terms are needed for a target accuracy.
     For p-series, R_N ≤ 1/[(p − 1) N^{p−1}], so larger p (faster
     convergence) gives much faster decrease of the error.

  5. THE INTEGRAL TEST IS ONE TOOL IN A LARGER TOOLKIT.
     For series with factorials or exponentials, use the ratio test. For
     n-th powers, use the root test. For alternating series, use the
     alternating series test. For oscillatory series, use Dirichlet's test.
     For series with easy-to-integrate f(n) (p-series, logarithmic families,
     exponentials times polynomials), the Integral Test is the tool of
     choice. The decision tree (Section 13) organizes the choice.

The connection to improper integrals. The Integral Test is precisely the
bridge between discrete and continuous accumulation. The improper integral
∫₁^∞ f(x) dx is the continuous analog of the series Σ f(n); under positivity
and monotonicity, the two are interchangeable for convergence. The p-integral
∫₁^∞ 1/xᵖ dx converges iff p > 1, giving the p-series rule. The harmonic
integral ∫₁^∞ 1/x dx = ∞ corresponds to the harmonic series' divergence. The
logarithmic integrals ∫₂^∞ 1/(x (ln x)ᵖ) dx converge iff p > 1, giving the
logarithmic family rule. The correspondence extends to the remainder estimate:
the tail of the series is bounded by the tail of the integral.

The connection to the Cauchy condensation test. Condensation is the discrete
analog of the Integral Test: Σ aₙ converges iff Σ 2^k a_{2^k} converges (for
nonincreasing nonnegative aₙ). Both tests give the same p-series threshold
p > 1, but condensation is a discrete sum identity that does not require
the calculus of antiderivatives. Condensation is sometimes easier for series
with combinatorial structure; the Integral Test is easier for series defined
by an elementary function.

The connection to the hierarchy of logarithmic thresholds. The Integral Test
exposes the hierarchy of "borderline" series: Σ 1/nᵖ at level 0, Σ 1/(n (ln
n)ᵖ) at level 1, Σ 1/(n ln n (ln ln n)ᵖ) at level 2, and so on. Each level
has its own sharp threshold at p = 1. The series Σ 1/(n ln n) diverges
(logarithmic decay is too slow), while Σ 1/(n (ln n)²) converges. This
hierarchy illustrates that "terms go to 0" is not sufficient: the rate of
decay must be fast enough, and the Integral Test measures exactly how fast.

The connection to the wider world. The Integral Test is the foundation for
numerical summation error bounds, for the classification of series in
analysis, and for the p-series / zeta function connection (Σ 1/n² = π²/6,
Σ 1/n⁴ = π⁴/90, etc.). It appears in probability (the tail of the geometric
distribution, the divergence of the harmonic series as a growth-rate
benchmark), in physics (the divergence of certain perturbation series), and in
computer science (the analysis of algorithms, where sums of the form
Σ 1/nᵖ control polynomial and logarithmic complexity). Its simplicity three
hypotheses, one integral, one comparison makes it one of the most used
tools in the calculus of infinite series.
`,
  examples: [
    "Σ 1/n² converges (p = 2 > 1, integral = 1)",
    "Σ 1/n diverges (harmonic series, integral ∫₁^∞ 1/x dx = ∞)",
    "Σ 1/√n diverges (p = 1/2 < 1, integral diverges)",
    "Σ 1/n³ converges (p = 3 > 1, integral = 1/2)",
    "Σ 1/(n² + 1) converges (integral = π/4)",
    "Σ 1/(n ln n) diverges (integral diverges to ∞)",
    "Σ 1/(n (ln n)²) converges (integral = 1/ln 2)",
    "Σ e^{−n} converges (integral = 1/e, also geometric with r = 1/e)",
    "p > 1 → converges, p ≤ 1 → diverges (p-series threshold)",
    "R_N ≤ ∫_N^∞ f(x) dx for remainder estimation",
    "For Σ 1/n²: R₁₀₀ ≤ 1/100 = 0.01",
    "Integral Test does not give exact sum, only convergence behavior",
    "Three hypotheses: positive, continuous, decreasing",
    "Cauchy condensation: Σ aₙ ⟺ Σ 2^k a_{2^k} (nonincreasing aₙ)",
  ],
};

export default topic;