// filename: AlternatingSeries.ts

const topic = {
  id: "alternating-series",
  title: "Alternating Series",
  summary:
    "An expanded, self-contained guide to alternating series. It develops the definition and general form, why alternation can produce convergence where the positive-term series diverges, the Alternating Series Test (Leibniz Test) with its two conditions and their necessity, the proof and intuition behind the test, the alternating p-series classification, absolute vs. conditional convergence, the Alternating Series Remainder Estimate and error bounds, how many terms are needed for a given accuracy, the monotonicity check via calculus, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
An alternating series is an infinite series whose terms alternate between
positive and negative values.

Instead of having all positive terms like:

  1/2 + 1/4 + 1/8 + …,

an alternating series looks like:

  1 − 1/2 + 1/3 − 1/4 + 1/5 − …

The signs keep switching:

  +, −, +, −, +, −, …

Alternating series are important because a series whose terms decrease toward
zero can converge even when the corresponding positive-term series diverges.
The alternating signs create a partial cancellation that can turn a divergent
positive-term series into a convergent alternating series.

The central idea is this: the Alternating Series Test identifies a broad class
of series those whose magnitudes decrease monotonically to zero for which
convergence is guaranteed. The test is one of the simplest and most powerful
tools in the theory of infinite series, and it comes with a built-in error
estimate: the error after N terms is bounded by the first omitted term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and its partial sums
    Sₙ = a₁ + a₂ + … + aₙ;
  - the definition of convergence: Σ aₙ converges if the sequence (Sₙ) has a
    finite limit, and diverges otherwise;
  - the nth-term test for divergence: if aₙ does not converge to 0, then Σ aₙ
    diverges;
  - the harmonic series Σ 1/n, which diverges;
  - the p-series test: Σ 1/nᵖ converges iff p > 1, and diverges iff p ≤ 1;
  - the geometric series test: Σ rⁿ converges iff |r| < 1, with sum 1/(1 − r);
  - the Comparison Test and the Limit Comparison Test;
  - the Ratio Test and the Root Test;
  - the alternating signs: (−1)ⁿ is +1 for even n and −1 for odd n; (−1)ⁿ⁻¹
    is +1 for odd n and −1 for even n;
  - the absolute value and the triangle inequality;
  - the derivative rules (power, product, quotient, chain) needed to check
    monotonicity of bₙ via calculus;
  - the natural logarithm and its basic properties: ln 1 = 0, ln e = 1,
    ln(ab) = ln a + ln b;
  - the two fundamental limits: lim_{n→∞} 1/nᵖ = 0 (for p > 0),
    lim_{n→∞} ln n / n = 0, lim_{n→∞} rⁿ = 0 (for |r| < 1).

The single most important prerequisite is fluency with the CONVERGENCE AND
DIVERGENCE OF POSITIVE-TERM SERIES (p-series, comparison, ratio, root). The
Alternating Series Test determines convergence of alternating series, but the
classification as "absolute" vs. "conditional" requires testing the
absolute-value series, which is a positive-term series.

The second most important prerequisite is the ability to CHECK MONOTONICITY
of bₙ either by inspection (for simple rational or radical bₙ) or by calculus
(differentiating f(x) = bₓ and checking f'(x) < 0). The decreasing condition
in the Alternating Series Test is essential, and it is often the hardest part
of the verification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS AN ALTERNATING SERIES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form of an alternating series is:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹ · bₙ

or:

  Σₙ₌₁^∞ (−1)ⁿ · bₙ

where:

  bₙ > 0.

The factor:

  (−1)ⁿ   or   (−1)ⁿ⁻¹

is what causes the signs to alternate. The sequence (bₙ) is the sequence of
magnitudes; it must be positive for the "alternating" terminology to apply
cleanly.

THE TWO CONVENTIONS

  CONVENTION A: Σ (−1)ⁿ⁻¹ bₙ = b₁ − b₂ + b₃ − b₄ + …
    (starts with a positive term).

  CONVENTION B: Σ (−1)ⁿ bₙ = −b₁ + b₂ − b₃ + b₄ − …
    (starts with a negative term).

  The two conventions differ only by an overall sign. Convergence behavior is
  the same: the series converges iff the other does. In practice, both forms
  appear, and the choice is a matter of convenience.

EXAMPLE: THE ALTERNATING HARMONIC SERIES

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n

produces:

  1 − 1/2 + 1/3 − 1/4 + 1/5 − ….

Here bₙ = 1/n.

THE REQUIRED PROPERTIES OF bₙ

  For the Alternating Series Test to apply, the sequence (bₙ) must satisfy:

    (i)  bₙ > 0 for all n,
    (ii) bₙ is decreasing (eventually),
    (iii) bₙ → 0.

  The test does not apply if any of these fail; in that case, more delicate
  methods are needed (or the series diverges by the nth-term test).

WHY THE bₙ > 0 CONDITION

  If bₙ were allowed to be negative, the series might not genuinely alternate
  signs it could have consecutive positive or consecutive negative terms.
  The condition bₙ > 0 ensures that the signs strictly alternate, which is what
  the test addresses.

  (In practice, if the series is written as Σ (−1)ⁿ⁻¹ bₙ with bₙ possibly of
  mixed signs, factor the sign into the (−1)ⁿ⁻¹ and require the remaining
  factor to be positive.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY ARE ALTERNATING SERIES IMPORTANT?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the Harmonic Series:

  Σₙ₌₁^∞ 1/n.

This diverges:

  1 + 1/2 + 1/3 + 1/4 + …

grows without approaching a finite number (the partial sums grow like ln N).

Now alternate the signs:

  1 − 1/2 + 1/3 − 1/4 + 1/5 − …

This series converges. In fact:

  1 − 1/2 + 1/3 − 1/4 + … = ln 2.

THE CONCEPTUAL POINT

  The ALTERNATION of signs completely changes the convergence behavior. The
  positive-term series diverges (terms too large in total); the alternating
  series converges (positive and negative terms cancel).

  This demonstrates that sign alternation is a powerful mechanism for producing
  convergence. It is not merely a cosmetic modification; it changes the
  fundamental behavior of the series.

THE MECHANISM

  In the alternating harmonic series:
    - The partial sums with an ODD number of terms (S₁, S₃, S₅, …) are
      ABOVE the final limit (overshoot).
    - The partial sums with an EVEN number of terms (S₂, S₄, S₆, …) are
      BELOW the final limit (undershoot).
    - The odd partial sums decrease toward the limit; the even partial sums
      increase toward the limit.
    - The two sequences "squeeze" together because the magnitudes bₙ → 0.

  This interleaving of partial sums is the geometric mechanism that forces
  convergence (Section 12).

THE CONTRAST WITH POSITIVE-TERM SERIES

  For a positive-term series Σ bₙ, the partial sums are increasing (each new
  term is positive). Convergence requires the partial sums to be bounded above.
  If not, they diverge to +∞.

  For an alternating series, the partial sums are neither increasing nor
  decreasing; they oscillate. Convergence does not require bounded partial
  sums in the same way; it requires the oscillations to shrink to zero. This
  is why alternating series can converge even when the corresponding
  positive-term series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ALTERNATING SERIES TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The primary test for alternating series is the ALTERNATING SERIES TEST, also
called the LEIBNIZ TEST.

THE STATEMENT

  Consider:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹ · bₙ

  where bₙ > 0 for all n. The series converges if:

    CONDITION 1 (MONOTONICITY): bₙ₊₁ ≤ bₙ for all sufficiently large n, i.e.,
    the sequence (bₙ) is decreasing (eventually).

    CONDITION 2 (ZERO LIMIT): lim_{n→∞} bₙ = 0.

  If both conditions hold, the series converges.

THE COMPACT STATEMENT

  bₙ ↓ 0   ⇒   Σ (−1)ⁿ⁻¹ bₙ converges.

  (Here "bₙ ↓ 0" means bₙ is decreasing and tends to 0.)

THE TWO CONDITIONS TO MEMORIZE

  For Σ (−1)ⁿ⁻¹ bₙ, check:

    (1) bₙ → 0, and
    (2) bₙ is decreasing.

  Mnemonic: "DECREASING + ZERO = ALTERNATING SERIES CONVERGES."

WHAT THE TEST DOES NOT SAY

  - The test does NOT give the sum. It only tells us that the series converges.
  - The test does NOT determine whether the convergence is absolute or
    conditional. For that, we must separately test Σ bₙ (the absolute series).
  - The test does NOT apply if either condition fails. In particular, if bₙ
    is not decreasing (even if bₙ → 0), the test gives no conclusion the
    series might converge or diverge, and other methods are needed.

THE IMPORTANCE OF BOTH CONDITIONS

  NEITHER condition alone is sufficient:

  - bₙ → 0 alone does not guarantee convergence. Counterexample:
    Σ (−1)ⁿ⁻¹ · (1/n) does converge, but Σ (−1)ⁿ⁻¹ · bₙ with bₙ = 1/n for odd
    n and bₙ = 1/n² for even n: here bₙ → 0 but bₙ is not decreasing, and the
    series... let us check: the positive terms contribute Σ 1/n (over odd n,
    ~ (1/2) ln N, diverging), while the negative terms contribute Σ 1/n²
    (converging). So the series DIVERGES (positive partial sums grow without
    bound). So bₙ → 0 alone is insufficient.

  - bₙ decreasing alone does not guarantee convergence. Counterexample:
    bₙ = 1 + 1/n is decreasing (from 2 toward 1) but bₙ → 1 ≠ 0. The series
    Σ (−1)ⁿ⁻¹ (1 + 1/n) diverges by the nth-term test. So decreasing alone is
    insufficient.

  BOTH conditions are needed: decrease AND limit 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXAMPLE: ALTERNATING HARMONIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n.

This gives:

  1 − 1/2 + 1/3 − 1/4 + ….

Here:

  bₙ = 1/n.

CHECK CONDITION 1: DOES bₙ → 0?

  lim_{n→∞} 1/n = 0. ✓

CHECK CONDITION 2: IS bₙ DECREASING?

  We have:

    1 > 1/2 > 1/3 > 1/4 > ….

  Indeed, 1/(n+1) < 1/n for all n ≥ 1. So bₙ is strictly decreasing. ✓

CONCLUSION

  Both conditions hold. By the Alternating Series Test:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/n converges.

EXACT SUM (KNOWN RESULT)

  In fact, the exact sum is:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/n = ln 2.

  This is a classical result (attributed to Mercator, 1668), proven by
  integrating the geometric series 1/(1 + x) = 1 − x + x² − x³ + … term by
  term and evaluating at x = 1 (with care about convergence at the boundary).

THE IMPORTANCE OF THIS EXAMPLE

  The alternating harmonic series is the canonical example of an alternating
  series that converges even though its absolute-value series (the harmonic
  series) diverges. It is the standard illustration of CONDITIONAL
  CONVERGENCE (Section 6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. EXAMPLE: A MORE COMPLICATED ALTERNATING SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹ · 1/(n² + 3).

Here:

  bₙ = 1/(n² + 3).

CHECK THE LIMIT

  lim_{n→∞} 1/(n² + 3) = 0. ✓

CHECK DECREASING BEHAVIOR

  As n increases, n² + 3 increases, so 1/(n² + 3) decreases. Indeed:

    1/(n+1)² + 3 > n² + 3, so 1/((n+1)² + 3) < 1/(n² + 3).

  So bₙ is strictly decreasing. ✓

CONCLUSION (BY ALTERNATING SERIES TEST)

  Σₙ₌₁^∞ (−1)ⁿ⁻¹ · 1/(n² + 3) converges.

FURTHERMORE (ABSOLUTE CONVERGENCE)

  The absolute-value series is:

    Σₙ₌₁^∞ 1/(n² + 3).

  Since:

    1/(n² + 3) < 1/n²    for all n ≥ 1,

  and Σ 1/n² converges (p = 2 > 1), the Comparison Test gives:

    Σ 1/(n² + 3) converges.

  Therefore:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹ · 1/(n² + 3) converges ABSOLUTELY.

THE LESSON

  When the Alternating Series Test applies, it gives convergence (not
  absolute convergence). To get the stronger conclusion of absolute
  convergence, you must separately test the absolute series. In this example,
  the absolute series converges by comparison with 1/n², so the convergence
  is absolute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. A SERIES THAT FAILS THE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹ · n/(n + 1).

Here:

  bₙ = n/(n + 1).

CHECK THE LIMIT

  lim_{n→∞} n/(n + 1) = 1.

But the Alternating Series Test requires:

  lim_{n→∞} bₙ = 0.

It does not. Therefore, the Alternating Series Test does NOT apply.

APPLY THE nth-TERM TEST DIRECTLY

  The general term is aₙ = (−1)ⁿ⁻¹ · n/(n + 1). Its limit is:

    lim_{n→∞} aₙ = lim_{n→∞} (−1)ⁿ⁻¹ · n/(n + 1).

  Since the magnitude |aₙ| = n/(n + 1) → 1 ≠ 0, the terms do NOT approach 0.

  By the nth-term test:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹ · n/(n + 1) DIVERGES.

THE LESSON

  Always check the nth-term test FIRST. If the terms do not approach 0, the
  series diverges immediately no need to check the Alternating Series Test
  at all. In this example, the magnitude approaches 1 (not 0), so the terms
  of the alternating series do not approach 0, and divergence is immediate.

THE ORDER OF CHECKS

  1. First, check aₙ → 0 (nth-term test). If not, DIVERGENT.
  2. If aₙ → 0, check whether the Alternating Series Test applies (bₙ
     decreasing?).
  3. If the test applies, the series CONVERGES (then classify as absolute or
     conditional by testing Σ|aₙ|).
  4. If the test does not apply, use other tests (Dirichlet's test, or
     specialized methods).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE nth-TERM TEST STILL APPLIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Remember an extremely important rule:

  If the terms of a series do not approach zero, the series must diverge.

For ANY series (positive, alternating, or mixed):

  Σ aₙ,

if:

  lim_{n→∞} aₙ ≠ 0    or    the limit does not exist,

then:

  Σ aₙ DIVERGES.

APPLICATION TO ALTERNATING SERIES

  For Σ (−1)ⁿ⁻¹ bₙ, the condition aₙ → 0 means:

    lim_{n→∞} (−1)ⁿ⁻¹ bₙ = 0.

  Since |(−1)ⁿ⁻¹ bₙ| = bₙ, this is equivalent to:

    bₙ → 0.

  So for an alternating series, the nth-term test reduces to checking whether
  bₙ → 0.

  - If bₙ ↛ 0: the series DIVERGES by the nth-term test.
  - If bₙ → 0: the nth-term test is inconclusive, and further work is needed
    (specifically, the Alternating Series Test or other methods).

THE LESSON

  The nth-term test is a NECESSARY condition for convergence: if it fails, the
  series diverges. But it is NOT sufficient: bₙ → 0 does not guarantee
  convergence of Σ (−1)ⁿ⁻¹ bₙ (the Alternating Series Test's decreasing
  condition must ALSO be checked).

THE TWO-STAGE TEST

  Stage 1: bₙ → 0? If NO, DIVERGENT (nth-term test).
  Stage 2: bₙ decreasing? If YES, CONVERGENT (Alternating Series Test).
           If NO, INCONCLUSIVE (need other methods).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WHY DOES THE ALTERNATING SERIES TEST WORK?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The proof of the Alternating Series Test relies on the interleaving of odd
and even partial sums.

CONSIDER THE ALTERNATING HARMONIC SERIES

  1 − 1/2 + 1/3 − 1/4 + 1/5 − ….

THE PARTIAL SUMS

  S₁ = 1
  S₂ = 1 − 1/2 = 1/2 = 0.5
  S₃ = 1 − 1/2 + 1/3 = 5/6 ≈ 0.8333
  S₄ = 1 − 1/2 + 1/3 − 1/4 = 7/12 ≈ 0.5833
  S₅ = 7/12 + 1/5 = 47/60 ≈ 0.7833
  S₆ = 47/60 − 1/6 = 37/60 ≈ 0.6167
  …

THE INTERLEAVING STRUCTURE

  The ODD partial sums are:

    S₁ = 1 > S₃ ≈ 0.8333 > S₅ ≈ 0.7833 > …

  The odd partial sums form a DECREASING sequence.

  The EVEN partial sums are:

    S₂ = 0.5 < S₄ ≈ 0.5833 < S₆ ≈ 0.6167 < …

  The even partial sums form an INCREASING sequence.

  Moreover, every even partial sum is LESS than every odd partial sum:

    S₂ < S₄ < S₆ < … < S₅ < S₃ < S₁.

THE SQUEEZE PHENOMENON

  The two sequences (odd partial sums, even partial sums) "squeeze" toward
  each other:

    - Odd partial sums decrease (bounded below by S₂).
    - Even partial sums increase (bounded above by S₁).
    - The gap between consecutive partial sums Sₙ₊₁ − Sₙ = ±bₙ₊₁ → 0 (since
      bₙ → 0).

  By the Monotone Convergence Theorem:
    - The odd partial sums, being decreasing and bounded below, converge to
      some L_odd.
    - The even partial sums, being increasing and bounded above, converge to
      some L_even.
    - Since the gap Sₙ₊₁ − Sₙ → 0, we have L_odd = L_even.

  Therefore, the full sequence of partial sums converges to this common limit
  L. ∎

THE GEOMETRIC INTUITION

  The partial sums move back and forth:
    - Positive terms push the sum upward (S₁, S₃, S₅, …).
    - Negative terms pull it downward (S₂, S₄, S₆, …).

  Because the magnitudes bₙ shrink and approach zero, the oscillations
  shrink. The partial sums are trapped in a shrinking interval around the
  eventual limit L. This is why the series converges.

THE ROLE OF MONOTONICITY

  The decreasing condition bₙ₊₁ ≤ bₙ ensures that the odd partial sums are
  decreasing and the even partial sums are increasing (the "overshoot" and
  "undershoot" shrink). Without monotonicity, the partial sums could
  oscillate wildly and fail to converge.

  (More precisely, the proof uses the nested structure: the intervals
  [S_{2k}, S_{2k−1}] form a nested sequence of closed intervals whose lengths
  b_{2k+1} → 0. The intersection of nested intervals with lengths → 0 is a
  single point, which is the sum.)

THE PROOF IN THREE STEPS

  1. The even partial sums S₂, S₄, S₆, … are increasing and bounded above
     (by S₁), so they converge to some L_even.
  2. The odd partial sums S₁, S₃, S₅, … are decreasing and bounded below
     (by S₂), so they converge to some L_odd.
  3. The gap between S_{2k} and S_{2k+1} is b_{2k+1} → 0, so L_even = L_odd.

  Hence the full sequence (Sₙ) converges to this common limit. ∎

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ABSOLUTE VS. CONDITIONAL CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are two important types of convergence for series with positive and
negative terms.

ABSOLUTE CONVERGENCE

  A series:

    Σ aₙ

  is ABSOLUTELY CONVERGENT if:

    Σ |aₙ| converges.

  Key fact: if a series is absolutely convergent, then the original series
  Σ aₙ definitely converges (the Absolute Convergence Theorem).

CONDITIONAL CONVERGENCE

  A series Σ aₙ is CONDITIONALLY CONVERGENT if:

    Σ aₙ converges

  but:

    Σ |aₙ| diverges.

  In other words, the series converges only because of sign cancellation; it
  would fail without the cancellation.

THE ALTERNATING HARMONIC SERIES AS THE CANONICAL EXAMPLE

  Σ (−1)ⁿ⁻¹/n:

  - It converges (Alternating Series Test).
  - Its absolute series Σ 1/n diverges (harmonic series).

  Therefore it is CONDITIONALLY convergent.

THE THREE-WAY CLASSIFICATION

  For any series Σ aₙ:

    ABSOLUTELY CONVERGENT:  Σ aₙ converges AND Σ |aₙ| converges.
    CONDITIONALLY CONVERGENT: Σ aₙ converges BUT Σ |aₙ| diverges.
    DIVERGENT: Σ aₙ does not converge.

THE IMPLICATION

  Absolute convergence  ⇒  Convergence.

  But convergence  ⇏  absolute convergence.

  So absolute convergence is the STRONGER condition.

THE PRACTICAL TESTING PROCEDURE

  Given an alternating series Σ (−1)ⁿ⁻¹ bₙ:

  STEP 1: Check bₙ → 0 (nth-term test). If NO, DIVERGENT.

  STEP 2: Check bₙ decreasing. If YES, the series CONVERGES (by the
  Alternating Series Test). If NO, INCONCLUSIVE (need other methods).

  STEP 3: To classify the convergence (absolute vs. conditional), test the
  absolute series Σ bₙ (a positive-term series):
    - If Σ bₙ converges → ABSOLUTELY CONVERGENT.
    - If Σ bₙ diverges → CONDITIONALLY CONVERGENT.

THE CLASSIFICATION TABLE

  ORIGINAL SERIES      ABSOLUTE SERIES      CLASSIFICATION
  ───────────────────────────────────────────────────────────────
  converges            converges            absolutely convergent
  converges            diverges             conditionally convergent
  diverges             (irrelevant)         divergent

  Note: "diverges AND absolute series converges" is IMPOSSIBLE by the Absolute
  Convergence Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: ABSOLUTE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/n².

Take the absolute value:

  |(−1)ⁿ/n²| = 1/n².

Therefore:

  Σ |(−1)ⁿ/n²| = Σ 1/n².

This is a p-series with:

  p = 2 > 1.

Therefore, it converges.

So:

  Σₙ₌₁^∞ (−1)ⁿ/n² converges ABSOLUTELY.

THE ALTERNATING SERIES TEST ALSO APPLIES

  The Alternating Series Test also works here: bₙ = 1/n² → 0 and is
  decreasing. So the series also converges by that test. But the test only
  gives ORDINARY convergence; the absolute convergence test gives the
  STRONGER conclusion.

THE LESSON

  For alternating p-series Σ (−1)ⁿ/nᵖ:
    - If p > 1: the absolute series is a convergent p-series, so the series
      is ABSOLUTELY CONVERGENT. (No need to invoke the Alternating Series
      Test at all; the Absolute Convergence Theorem gives convergence
      automatically.)
    - If 0 < p ≤ 1: the absolute series diverges, but the Alternating Series
      Test gives ordinary convergence, so the series is CONDITIONALLY
      CONVERGENT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE ALTERNATING p-SERIES CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/nᵖ.

Here:

  bₙ = 1/nᵖ.

CHECK THE CONDITION bₙ → 0

  If p > 0:

    lim_{n→∞} 1/nᵖ = 0. ✓

  If p ≤ 0:

    1/nᵖ = n^(−p) → ∞ or → 1 (if p = 0), so bₙ does NOT approach 0. The
    nth-term test gives DIVERGENCE.

CHECK DECREASING

  For p > 0, 1/nᵖ is decreasing (since nᵖ is increasing, and 1/(n+1)ᵖ < 1/nᵖ
  for all n ≥ 1). ✓

SO THE ALTERNATING SERIES TEST GIVES:

  For p > 0: Σ (−1)ⁿ⁻¹/nᵖ converges.

NOW TEST ABSOLUTE CONVERGENCE

  The absolute series is:

    Σ 1/nᵖ.

  This is a p-series, which converges iff p > 1.

COMBINE THE RESULTS

  p > 1: absolute series converges → ABSOLUTELY CONVERGENT.
  0 < p ≤ 1: absolute series diverges, but alternating series converges →
             CONDITIONALLY CONVERGENT.
  p ≤ 0: bₙ ↛ 0 → DIVERGENT (nth-term test).

THE COMPLETE CLASSIFICATION

  p > 1      →  ABSOLUTELY CONVERGENT.
  0 < p ≤ 1  →  CONDITIONALLY CONVERGENT.
  p ≤ 0      →  DIVERGENT.

This is one of the most useful and frequently tested classifications in the
theory of series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE: p = 1/2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/√n.

This is:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n^(1/2).

Here p = 1/2.

Since p = 1/2 > 0, the Alternating Series Test (bₙ → 0, bₙ decreasing) gives
convergence.

But the absolute-value series is:

  Σ 1/√n = Σ 1/n^(1/2).

Because p = 1/2 ≤ 1, this diverges.

Therefore:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/√n converges CONDITIONALLY.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXAMPLE: p = 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n².

The Alternating Series Test says it converges.

But more strongly:

  Σ |(−1)ⁿ⁻¹/n²| = Σ 1/n².

Since p = 2 > 1, the absolute series converges (p-series test).

Therefore:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n² converges ABSOLUTELY.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. HOW TO CHECK IF bₙ IS DECREASING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes it is obvious.

For example:

  bₙ = 1/n

clearly decreases:

  1 > 1/2 > 1/3 > 1/4 > ….

But sometimes it is not obvious. In that case, we can use CALCULUS.

THE CALCULUS METHOD

  Define a continuous function f(x) = bₓ (replacing the discrete index n by a
  continuous variable x). Compute the derivative f'(x).

  If f'(x) < 0 for all x ≥ N (for some threshold N), then bₙ is decreasing
  for all n ≥ N.

  (The monotonicity only needs to hold eventually, for sufficiently large n,
  not from n = 1. So a calculus check that shows f'(x) < 0 for x ≥ N is
  sufficient.)

EXAMPLE: bₙ = ln n / n

  Let:

    f(x) = ln x / x.

  Differentiate using the quotient rule:

    f'(x) = [(1/x)·x − ln x · 1]/x² = (1 − ln x)/x².

  For x > e:

    ln x > 1, so 1 − ln x < 0.

  Therefore:

    f'(x) < 0 for x > e ≈ 2.718.

  So bₙ = ln n / n is decreasing for n ≥ 3 (the integer threshold is
  ⌈e⌉ = 3). ✓

THE SIGN OF THE DERIVATIVE

  - If f'(x) < 0: bₙ is decreasing.
  - If f'(x) > 0: bₙ is increasing (the Alternating Series Test does not
    apply).
  - If f'(x) = 0 at isolated points: bₙ may be non-strictly decreasing, which
    still satisfies the test (bₙ₊₁ ≤ bₙ).

THE EVENTUAL CONDITION

  The Alternating Series Test requires bₙ to be decreasing EVENTUALLY (for
  all sufficiently large n), not necessarily from n = 1. So a calculus check
  that shows f'(x) < 0 for x ≥ N is sufficient: the first N − 1 terms do not
  affect convergence.

EXAMPLE: bₙ = n/(n² + 1)

  Let:

    f(x) = x/(x² + 1).

  Differentiate:

    f'(x) = [(1)(x² + 1) − x(2x)]/(x² + 1)² = (1 − x²)/(x² + 1)².

  For x > 1: 1 − x² < 0, so f'(x) < 0. So bₙ is decreasing for n ≥ 2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. EXAMPLE: ALTERNATING ln n / n
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₂^∞ (−1)ⁿ⁻¹ · ln n / n.

Here:

  bₙ = ln n / n.

CHECK THE LIMIT

  lim_{n→∞} ln n / n = 0.

  (This is a standard limit: ln n grows slower than n, so ln n / n → 0. It can
  be proved by L'Hôpital's Rule on ln x / x: derivative of numerator is 1/x,
  derivative of denominator is 1, ratio is 1/x → 0.)

CHECK DECREASING

  We found in Section 14 that:

    ln n / n

  is decreasing for n ≥ 3 (since the derivative of ln x / x is negative for
  x > e).

CONCLUSION (ALTERNATING SERIES TEST)

  Since bₙ → 0 and bₙ is eventually decreasing:

    Σₙ₌₂^∞ (−1)ⁿ⁻¹ · ln n / n converges.

CHECK ABSOLUTE CONVERGENCE

  The absolute series is:

    Σₙ₌₂^∞ ln n / n.

  Since ln n ≥ 1 for n ≥ 3, we have:

    ln n / n ≥ 1/n    for n ≥ 3.

  And Σ 1/n diverges (harmonic series). Therefore, by the Comparison Test:

    Σ ln n / n diverges.

CONCLUSION

  The original series converges (by the Alternating Series Test), but its
  absolute series diverges. Therefore:

    Σₙ₌₂^∞ (−1)ⁿ⁻¹ · ln n / n converges CONDITIONALLY.

THE LESSON

  The Alternating Series Test and the absolute convergence test play
  complementary roles:
    - Alternating Series Test → ordinary convergence.
    - Absolute series test → absolute vs. conditional classification.

  Both are needed for a complete analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ALTERNATING SERIES REMAINDER ESTIMATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most useful properties of an alternating series is that we can
estimate the error when we stop after a finite number of terms.

THE STATEMENT

  Suppose:

    S = Σₙ₌₁^∞ (−1)ⁿ⁻¹ · bₙ

  satisfies the Alternating Series Test (bₙ ↓ 0).

  If:

    S_N = Σₙ₌₁^N (−1)ⁿ⁻¹ · bₙ

  is the partial sum after N terms, then the remainder:

    R_N = S − S_N

  satisfies:

    |R_N| ≤ b_{N+1}.

  This is the ALTERNATING SERIES REMAINDER ESTIMATE.

IN WORDS

  The error is no larger than the first term you did not include.

MOREOVER

  The sign of the remainder is the same as the sign of the first omitted term:

    R_N has the same sign as (−1)^N · b_{N+1}.

  (Equivalently, S_N is an overestimate or underestimate of S depending on N:
  odd N overestimates, even N underestimates, when b₁ is the leading positive
  term.)

WHY IT IS TRUE

  The partial sums alternate around the true sum S:
    - S₁ > S₃ > S₅ > … > S,
    - S₂ < S₄ < S₆ < … < S.

  In particular, S lies between any two consecutive partial sums S_N and
  S_{N+1}. The distance between them is:

    |S_{N+1} − S_N| = b_{N+1}.

  Since S is between them, the distance from S to S_N is at most b_{N+1}:

    |S − S_N| ≤ |S_{N+1} − S_N| = b_{N+1}.

  This is the estimate. ∎

THE GEOMETRIC MEANING

  The partial sums approach S by overshooting and undershooting by amounts
  that shrink to zero. The overshoot/undershoot after N terms is at most the
  next term b_{N+1}. This is what makes the remainder estimate so simple and
  so useful.

THE COMPARISON WITH OTHER SERIES

  For most other series (positive-term series, arbitrary series), the
  remainder estimate is complicated (requiring the Lagrange remainder for
  Taylor series, or integral comparison for p-series, or ratio-test estimates).
  For alternating series, the remainder estimate is elementary: just look at
  the next term.

  This is one of the great advantages of alternating series in numerical work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. EXAMPLE OF THE REMAINDER ESTIMATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n.

Suppose we stop after 10 terms.

Then:

  S₁₀ = 1 − 1/2 + 1/3 − 1/4 + … − 1/10.

The next term is:

  b₁₁ = 1/11.

Therefore:

  |R₁₀| ≤ 1/11 ≈ 0.0909.

So the error in using the first 10 terms is at most about 0.0909.

FURTHERMORE

  Since N = 10 is even, the partial sum S₁₀ UNDERESTIMATES the true sum
  (ln 2 ≈ 0.6931). Indeed:

    S₁₀ = 1 − 1/2 + 1/3 − 1/4 + 1/5 − 1/6 + 1/7 − 1/8 + 1/9 − 1/10.

  Computing: 1 − 0.5 + 0.3333 − 0.25 + 0.2 − 0.1667 + 0.1429 − 0.125 + 0.1111
  − 0.1 = 0.6456.

  Actual ln 2 ≈ 0.6931. Error = 0.6931 − 0.6456 = 0.0475.

  This is consistent with |R₁₀| ≤ 0.0909 (and in fact is smaller).

THE PRACTICAL VALUE

  The remainder estimate tells us how many terms are needed for a given
  accuracy, without having to compute the exact sum. This is essential for
  numerical approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. HOW MANY TERMS DO WE NEED?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we want the error to be less than:

  0.001.

For the alternating harmonic series:

  |R_N| ≤ 1/(N + 1).

We want:

  1/(N + 1) < 0.001.

Since 0.001 = 1/1000, we need:

  N + 1 > 1000,

so:

  N ≥ 1000.

Therefore, at least 1000 terms are needed to guarantee an error smaller than
0.001.

THE GENERAL FORMULA

  For the alternating harmonic series with tolerance ε > 0:

    N ≥ 1/ε − 1.

  For ε = 0.001: N ≥ 999 (so N = 1000 suffices).

  For ε = 0.0001: N ≥ 9999 (so N = 10000 suffices).

  For ε = 10^(−6): N ≥ 10⁶ − 1.

THE CONVERGENCE RATE

  The alternating harmonic series converges SLOWLY: the error after N terms
  is about 1/N. To get 6 decimal places of accuracy, you need about 10⁶ terms.

  Compare with a p-series with p = 2 (e.g., the alternating series Σ (−1)ⁿ⁻¹
  /n²): the remainder is bounded by 1/(N + 1)². For 10^(−6) accuracy, you
  need (N + 1)² > 10⁶, so N ≥ 1000. Much faster convergence.

THE LESSON

  Alternating series convergence can be slow (O(1/N) for the alternating
  harmonic series) or fast (O(1/Nᵖ) for alternating p-series with p > 1).
  The rate is determined by the rate at which bₙ → 0.

  In practice, more rapidly decaying bₙ gives faster convergence and easier
  numerical work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. EXAMPLE: REMAINDER FOR ALTERNATING p-SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n².

The remainder after N terms is bounded by:

  |R_N| ≤ 1/(N + 1)².

For tolerance ε:

  (N + 1)² > 1/ε   →   N > 1/√ε − 1.

For ε = 10^(−6): N > 1000 − 1, so N ≥ 1000 suffices (much better than
N ≥ 10⁶ for the alternating harmonic series).

FOR p = 3/2:

  |R_N| ≤ 1/(N + 1)^(3/2).

For ε = 10^(−6): (N + 1)^(3/2) > 10⁶, so (N + 1)³ > 10^12, N > 10⁴ − 1.
So N ≥ 10⁴.

FOR p = 3:

  |R_N| ≤ 1/(N + 1)³.

For ε = 10^(−6): (N + 1)³ > 10⁶, N > 10² − 1. So N ≥ 100.

THE PATTERN

  The larger p, the faster the convergence. For p = 3, only ~100 terms give
  6-digit accuracy; for p = 2, ~1000 terms; for p = 1, ~10⁶ terms.

  This is why alternating p-series with p > 1 are so pleasant for numerical
  work: they converge rapidly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON MISTAKE: "IT ALTERNATES, SO IT CONVERGES"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is FALSE.

Just because signs alternate does not guarantee convergence.

COUNTEREXAMPLE 1: 1 − 1 + 1 − 1 + 1 − 1 + …

This alternates, but its terms do not approach zero:

  |aₙ| = 1 ↛ 0.

Therefore, the series DIVERGES (by the nth-term test).

COUNTEREXAMPLE 2: 1 − 2 + 3 − 4 + 5 − 6 + …

This alternates, but the magnitude of the terms actually INCREASES:

  |aₙ| = n → ∞.

Therefore, the series DIVERGES (by the nth-term test).

COUNTEREXAMPLE 3: Σ (−1)ⁿ⁻¹ · n/(n + 1).

This alternates (for the sign factor), but |aₙ| = n/(n + 1) → 1 ≠ 0.

Therefore, the series DIVERGES (by the nth-term test).

THE LESSON

  ALTERNATING SIGNS ALONE ARE NOT ENOUGH. You need the terms to decrease
  toward zero. The Alternating Series Test requires BOTH conditions:
  decreasing AND limit 0.

  If either fails:
    - bₙ ↛ 0: diverges by nth-term test.
    - bₙ not decreasing: the Alternating Series Test is inconclusive (the
      series might converge or diverge you need other tools).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKE: CHECKING ONLY bₙ → 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  bₙ → 0.

That alone does not prove that an alternating series converges.

The Alternating Series Test requires:

  bₙ → 0

AND:

  bₙ is decreasing eventually.

BOTH CONDITIONS MATTER.

COUNTEREXAMPLE (bₙ → 0 but not decreasing)

  Consider a sequence bₙ defined by:
    bₙ = 1/n   for odd n,
    bₙ = 1/n²  for even n.

  Then bₙ → 0 (both subsequences tend to 0). But bₙ is NOT decreasing: for
  odd n, bₙ = 1/n, and for the next even term, bₙ₊₁ = 1/(n+1)² < 1/n, so that
  step is decreasing; but for even n, bₙ = 1/n², and for the next odd term,
  bₙ₊₁ = 1/(n+1) > 1/n² for large n (since 1/n > 1/n² for n > 1), so that
  step is INCREASING.

  So bₙ is not decreasing. The Alternating Series Test does NOT apply.

  DOES THE SERIES CONVERGE?

    Σ (−1)ⁿ⁻¹ bₙ = Σ_{odd n} 1/n − Σ_{even n} 1/n².

  The positive contribution is Σ_{odd} 1/n ~ (1/2) ln N → ∞. The negative
  contribution is Σ_{even} 1/n² (convergent). So the series DIVERGES (the
  partial sums grow without bound).

  The alternating series converges? NO. It diverges even though bₙ → 0. This
  shows that bₙ → 0 alone does not guarantee convergence.

THE LESSON

  Both conditions (bₙ → 0 AND bₙ decreasing) are necessary for the
  Alternating Series Test. The first is a necessary condition for convergence
  of any series (nth-term test); the second is the specific condition that
  makes the alternating signs work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. A GENERAL STRATEGY FOR ALTERNATING SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you encounter:

  Σ (−1)ⁿ · bₙ   or   Σ (−1)ⁿ⁻¹ · bₙ,

follow these steps.

STEP 1: CHECK bₙ → 0

  Compute lim_{n→∞} bₙ.

  - If bₙ ↛ 0: the series DIVERGES (by the nth-term test). STOP.

  - If bₙ → 0: continue to Step 2.

STEP 2: CHECK bₙ DECREASING

  Determine whether bₙ is decreasing (eventually). You can check by:
    - Inspection (for simple rational or radical bₙ).
    - Calculus (define f(x) = bₓ, compute f'(x), check f'(x) < 0 for large x).
    - Comparing bₙ₊₁ with bₙ algebraically.

  - If bₙ decreasing: the series CONVERGES (by the Alternating Series Test).
    Continue to Step 3.

  - If bₙ not decreasing: the Alternating Series Test does NOT apply. You need
    other methods (Dirichlet's test, specialized techniques). STOP (for the
    purposes of this test).

STEP 3: CLASSIFY (ABSOLUTE OR CONDITIONAL)

  Test the absolute series Σ bₙ (which is a positive-term series).

  - If Σ bₙ converges: the series is ABSOLUTELY CONVERGENT.
  - If Σ bₙ diverges: the series is CONDITIONALLY CONVERGENT.

THE COMPLETE DECISION TREE

  bₙ ↛ 0?  →  DIVERGENT.
  bₙ → 0 and bₙ decreasing?
    →  CONVERGES.
      →  Test Σ bₙ:
        - Σ bₙ converges  →  ABSOLUTELY CONVERGENT.
        - Σ bₙ diverges   →  CONDITIONALLY CONVERGENT.
  bₙ → 0 but bₙ not decreasing?
    →  Alternating Series Test INCONCLUSIVE.
      →  Use other methods (Dirichlet, etc.).

THE IMPORTANCE OF ORDER

  The order matters:
    - Step 1 (nth-term test) is necessary and easy. If it fails, stop.
    - Step 2 (Alternating Series Test) gives convergence if it succeeds.
    - Step 3 (absolute convergence) gives the classification.

  Doing Step 3 first is a waste of effort: you might find that the absolute
  series diverges, but that alone doesn't tell you whether the original series
  converges. You still need Step 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 23.1 (ALTERNATING HARMONIC)

  Classify Σ (−1)ⁿ⁻¹/n.

  Step 1: bₙ = 1/n → 0. ✓
  Step 2: 1/n decreasing. ✓ Alternating Series Test: CONVERGES.
  Step 3: Σ 1/n diverges (harmonic). CONDITIONALLY CONVERGENT. ✓

EXAMPLE 23.2 (p = 2)

  Classify Σ (−1)ⁿ⁻¹/n².

  Step 1: 1/n² → 0. ✓
  Step 2: 1/n² decreasing. ✓ CONVERGES.
  Step 3: Σ 1/n² converges (p = 2 > 1). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.3 (p = 1/2)

  Classify Σ (−1)ⁿ⁻¹/√n.

  Step 1: 1/√n → 0. ✓
  Step 2: 1/√n decreasing. ✓ CONVERGES.
  Step 3: Σ 1/√n diverges (p = 1/2 ≤ 1). CONDITIONALLY CONVERGENT. ✓

EXAMPLE 23.4 (p = 3/2)

  Classify Σ (−1)ⁿ⁻¹/n^(3/2).

  Step 1: 1/n^(3/2) → 0. ✓
  Step 2: 1/n^(3/2) decreasing. ✓ CONVERGES.
  Step 3: Σ 1/n^(3/2) converges (p = 3/2 > 1). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.5 (Nth-TERM FAILS)

  Classify Σ (−1)ⁿ⁻¹ · n/(n + 1).

  Step 1: bₙ = n/(n + 1) → 1 ≠ 0. DIVERGENT by nth-term test. ✓

EXAMPLE 23.6 (Nth-TERM FAILS, GROWING)

  Classify Σ (−1)ⁿ⁻¹ · n.

  Step 1: bₙ = n → ∞. DIVERGENT. ✓

EXAMPLE 23.7 (ln n / n)

  Classify Σ (−1)ⁿ⁻¹ · ln n / n for n ≥ 2.

  Step 1: ln n/n → 0 (ln grows slower than n). ✓
  Step 2: (ln x/x)' = (1 − ln x)/x² < 0 for x > e. Decreasing for n ≥ 3. ✓
         CONVERGES by Alternating Series Test.
  Step 3: Σ ln n/n diverges (compare with 1/n: ln n/n ≥ 1/n for n ≥ 3).
         CONDITIONALLY CONVERGENT. ✓

EXAMPLE 23.8 (ln n / n²)

  Classify Σ (−1)ⁿ⁻¹ · ln n / n² for n ≥ 2.

  Step 1: ln n/n² → 0. ✓
  Step 2: f(x) = ln x/x². f'(x) = (1 − 2 ln x)/x³ < 0 for x > √e ≈ 1.65.
         So decreasing for n ≥ 2. ✓ CONVERGES.
  Step 3: Σ ln n/n²: ln n ≤ √n for large n, so ln n/n² ≤ n^(1/2)/n² = 1/n^(3/2),
         which converges. So Σ ln n/n² converges. ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.9 (1/(n ln n))

  Classify Σ (−1)ⁿ⁻¹ · 1/(n ln n) for n ≥ 2.

  Step 1: 1/(n ln n) → 0. ✓
  Step 2: 1/(n ln n) decreasing (n ln n increasing). ✓ CONVERGES.
  Step 3: Σ 1/(n ln n): integral test: ∫₂^∞ dx/(x ln x) = [ln(ln x)]₂^∞ = ∞.
         Diverges. CONDITIONALLY CONVERGENT. ✓

EXAMPLE 23.10 (1/(n (ln n)²))

  Classify Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) for n ≥ 2.

  Step 1: → 0. ✓
  Step 2: decreasing. ✓ CONVERGES.
  Step 3: Σ 1/(n (ln n)²): integral test: ∫₂^∞ dx/(x (ln x)²) = [−1/ln x]₂^∞
         = 0 + 1/ln 2 = 1/ln 2 (converges). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.11 (RATIONAL FUNCTION, DEGREE GAP 2)

  Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n³ + 5).

  Step 1: → 0. ✓
  Step 2: eventually decreasing. ✓ CONVERGES.
  Step 3: |aₙ| ~ 3/n², Σ 3/n² converges (p = 2 > 1). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.12 (RATIONAL FUNCTION, DEGREE GAP 1)

  Classify Σ (−1)ⁿ⁻¹ · (n² + 1)/(n³ + 2).

  Step 1: → 0. ✓
  Step 2: eventually decreasing (verify: leading behavior 1/n, decreasing). ✓
         CONVERGES.
  Step 3: |aₙ| ~ 1/n, Σ 1/n diverges. CONDITIONALLY CONVERGENT. ✓

EXAMPLE 23.13 (RATIONAL FUNCTION, DEGREE GAP 0)

  Classify Σ (−1)ⁿ⁻¹ · (n + 1)/(n + 2).

  Step 1: bₙ = (n + 1)/(n + 2) → 1 ≠ 0. DIVERGENT by nth-term test. ✓

EXAMPLE 23.14 (TRIGONOMETRIC, CONDITIONAL)

  Classify Σ (−1)ⁿ⁻¹ · sin²(n)/n.

  Step 1: sin²(n)/n → 0. ✓
  Step 2: sin²(n)/n is NOT decreasing (sin²(n) oscillates). Alternating
         Series Test does NOT apply. INCONCLUSIVE via this test.
  (Convergence can be shown by other means, but this is an advanced case;
  for typical problems, the Alternating Series Test applies.)

EXAMPLE 23.15 (EXPONENTIAL DECAY)

  Classify Σ (−1)ⁿ⁻¹ · e^(−n).

  Step 1: e^(−n) → 0. ✓
  Step 2: e^(−n) decreasing. ✓ CONVERGES.
  Step 3: Σ e^(−n) = Σ (1/e)ⁿ: geometric series with ratio 1/e < 1, converges.
         ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.16 (FACTORIAL)

  Classify Σ (−1)ⁿ⁻¹ / n!.

  Step 1: 1/n! → 0. ✓
  Step 2: 1/n! decreasing. ✓ CONVERGES.
  Step 3: Σ 1/n! converges (ratio test: L = 1/(n+1) → 0 < 1).
         ABSOLUTELY CONVERGENT. ✓

EXAMPLE 23.17 (REMAINDER ESTIMATE)

  Estimate the error of Σ (−1)ⁿ⁻¹/n² after 5 terms.

  b₆ = 1/6² = 1/36 ≈ 0.0278.

  So |R₅| ≤ 1/36 ≈ 0.0278. ✓

EXAMPLE 23.18 (NUMBER OF TERMS FOR ACCURACY)

  How many terms of Σ (−1)ⁿ⁻¹/n³ are needed for |R_N| ≤ 10^(−4)?

  b_{N+1} = 1/(N + 1)³ ≤ 10^(−4) → (N + 1)³ ≥ 10⁴ → N + 1 ≥ 10^(4/3) ≈ 21.5
  → N ≥ 21 (so N = 21 suffices). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMPARISON TABLE OF COMMON ALTERNATING SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered alternating series.

  SERIES                              CONVERGENCE       CLASSIFICATION
  ──────────────────────────────────  ────────────────  ──────────────────────
  Σ (−1)ⁿ⁻¹/n                         converges         conditionally
  Σ (−1)ⁿ⁻¹/n²                        converges         absolutely
  Σ (−1)ⁿ⁻¹/n³                        converges         absolutely
  Σ (−1)ⁿ⁻¹/√n                        converges         conditionally
  Σ (−1)ⁿ⁻¹/n^(2/3)                   converges         conditionally
  Σ (−1)ⁿ⁻¹/n^(3/2)                   converges         absolutely
  Σ (−1)ⁿ⁻¹/n^(1.1)                   converges         absolutely
  Σ (−1)ⁿ⁻¹/n^(0.9)                   converges         conditionally
  Σ (−1)ⁿ⁻¹                            diverges          (nth-term test)
  Σ (−1)ⁿ⁻¹ · n/(n+1)                 diverges          (nth-term test)
  Σ (−1)ⁿ⁻¹ · n                       diverges          (nth-term test)
  Σ (−1)ⁿ⁻¹ · 1/√n                    converges         conditionally
  Σ (−1)ⁿ⁻¹ · 1/(n² + 3)              converges         absolutely
  Σ (−1)ⁿ⁻¹ · 1/(n + 1)               converges         conditionally
  Σ (−1)ⁿ⁻¹ · ln n/n                  converges         conditionally
  Σ (−1)ⁿ⁻¹ · ln n/n²                 converges         absolutely
  Σ (−1)ⁿ⁻¹ · 1/(n ln n)              converges         conditionally
  Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²)           converges         absolutely
  Σ (−1)ⁿ⁻¹ · (3n+1)/(n³+5)           converges         absolutely
  Σ (−1)ⁿ⁻¹ · (n²+1)/(n³+2)           converges         conditionally
  Σ (−1)ⁿ⁻¹ · e^(−n)                  converges         absolutely
  Σ (−1)ⁿ⁻¹ · n/eⁿ                    converges         absolutely
  Σ (−1)ⁿ⁻¹ · n!/2ⁿ                   diverges          (nth-term test)
  Σ (−1)ⁿ⁻¹ / n!                      converges         absolutely
  Σ (−1)ⁿ⁻¹ · 2ⁿ/n!                   converges         absolutely
  Σ (−1)ⁿ⁻¹ · n²/2ⁿ                   converges         absolutely
  Σ (−1)ⁿ⁻¹ · n²/3ⁿ                   converges         absolutely
  Σ (−1)ⁿ⁻¹ · (2n)!/(n!)²             diverges          (nth-term test)
  Σ (−1)ⁿ⁻¹ · n/(2n + 1)              diverges          (nth-term test)

THE PATTERNS

  - Alternating p-series: p > 1 → absolute; 0 < p ≤ 1 → conditional; p ≤ 0 →
    divergent.
  - Alternating rational functions: degree gap (deg denominator − deg
    numerator) > 1 → absolute; = 1 → conditional; ≤ 0 → divergent.
  - Alternating exponential/factorial: ratio test usually settles it;
    L < 1 → absolute; L > 1 → divergent; L = 1 → inconclusive.
  - Alternating log-over-power: the log modifies the effective exponent;
    log n/nᵖ behaves like 1/n^(p − ε) for any ε > 0. So log n/nᵖ converges
    absolutely iff p > 1, conditionally iff 0 < p ≤ 1 (with slight care at
    p = 1: log n/n diverges absolutely).
  - Alternating functions with oscillating factors (sin² n): the Alternating
    Series Test may not apply; more delicate methods (Dirichlet) are needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (ANALYSIS)

  - Convergence of power series: at the boundary of the radius of convergence,
    the series may converge conditionally (e.g., the Maclaurin series of
    ln(1 + x) at x = 1 gives the alternating harmonic series, which converges
    to ln 2).
  - Alternating series in Fourier analysis: Fourier series of functions with
    jump discontinuities often converge conditionally at the discontinuity
    points.
  - The alternating harmonic series as the prototypical conditional
    convergence example, used throughout analysis to illustrate the
    distinction between absolute and conditional convergence.
  - The Riemann Rearrangement Theorem (a conditionally convergent series can
    be rearranged to any sum) uses the alternating harmonic series as its
    standard illustration.

NUMERICAL ANALYSIS

  - Alternating series provide straightforward error estimates (|R_N| ≤ b_{N+1})
    and are easy to implement numerically.
  - The error estimate is the key reason alternating series are preferred in
    numerical computations when applicable: the number of terms needed for a
    given accuracy is predictable.
  - Function evaluation via alternating Taylor series (e.g., sin x = x −
    x³/3! + x⁵/5! − …) uses the alternating series remainder estimate to
    determine how many terms are needed for a given accuracy.

PHYSICS

  - Alternating series arise in perturbation theory (quantum mechanics,
    celestial mechanics) where the perturbation expansion is an alternating
    series in a small parameter.
  - The alternating harmonic series appears in the calculation of ln 2 and in
    various partition-function expansions.
  - In statistical mechanics, the alternating series Σ (−1)ⁿ/nᵖ appears in the
    Fermi-Dirac and Bose-Einstein integrals.

ENGINEERING

  - Digital filter design: alternating series appear in the analysis of
    recursive filter stability and convergence.
  - Signal processing: alternating Fourier components determine reconstruction
    accuracy near discontinuities (Gibbs phenomenon).
  - Numerical integration: alternating series arise in the Euler-Maclaurin
    formula and in asymptotic expansions.

EVERYDAY ANALOGIES

  - Alternating debts and credits: if you alternately receive and pay amounts
    that decrease toward zero, your running balance converges to a stable
    value, even if the total amount received and paid is infinite.
  - Alternating oversteer and understeer in driving: if the driver alternately
    turns slightly too much and slightly too little, and the corrections
    shrink, the car converges to a straight path.
  - Alternating colors in a fading LED: if the brightness alternates between
    two colors and the difference shrinks to zero, the perceived color
    converges to a stable hue.
  - Alternating high and low tides: the tidal range oscillates between high
    and low values, and the water level converges to a mean level even though
    the individual fluctuations are infinite over infinite time.

THE UNIFYING IDEA

  Alternating series show how sign cancellation can produce convergence when
  the magnitudes decrease to zero. The Alternating Series Test identifies the
  precise conditions under which this happens (decreasing magnitudes plus
  limit zero), and the remainder estimate quantifies the accuracy of any
  partial-sum approximation. In applications, alternating series appear
  whenever oscillatory behavior combines with decay which is very common in
  physics, engineering, and numerical methods.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ASSUMING "ALTERNATING ⇒ CONVERGENT."
     False. The series 1 − 1 + 1 − 1 + … alternates but diverges (terms do
     not → 0). The Alternating Series Test requires decreasing magnitudes AND
     limit zero.

  2. FORGETTING THE nth-TERM TEST.
     Always check bₙ → 0 first. If it fails, the series diverges immediately,
     regardless of the alternating signs.

  3. ASSUMING bₙ → 0 IS SUFFICIENT.
     bₙ → 0 alone does not guarantee convergence of an alternating series.
     The decreasing condition is also needed. Without it, the series can
     diverge (counterexample in Section 21).

  4. FORGETTING TO CHECK MONOTONICITY (DECREASING).
     The Alternating Series Test requires bₙ to be decreasing. Checking only
     bₙ → 0 is insufficient. Use calculus (differentiate f(x) = bₓ) or
     algebraic verification (compare bₙ₊₁ with bₙ).

  5. ASSUMING MONOTONICITY FROM n = 1 IS REQUIRED.
     The test only requires eventual monotonicity (for sufficiently large n).
     If bₙ is not decreasing for the first few terms but is decreasing
     afterward, the test still applies. (Finite initial terms do not affect
     convergence.)

  6. CONFUSING CONVERGENCE WITH ABSOLUTE CONVERGENCE.
     The Alternating Series Test gives CONVERGENCE, not ABSOLUTE CONVERGENCE.
     To classify as absolute or conditional, you must separately test the
     absolute series Σ bₙ.

  7. FORGETTING TO TEST ABSOLUTE CONVERGENCE.
     After showing the series converges by the Alternating Series Test, you
     must still test Σ bₙ to classify as absolute or conditional. Simply
     saying "converges" is incomplete; the standard classification is
     "absolutely convergent" or "conditionally convergent."

  8. MIS-USING THE REMAINDER ESTIMATE.
     The estimate |R_N| ≤ b_{N+1} requires the Alternating Series Test to
     apply. If the series is not truly alternating (or if the conditions fail),
     the estimate is not valid. Also, b_{N+1} is the (N + 1)-th term, not the
     N-th term.

  9. OFF-BY-ONE IN THE REMAINDER ESTIMATE.
     |R_N| ≤ b_{N+1}, NOT b_N. The first omitted term is b_{N+1} (since the
     partial sum S_N includes terms up to b_N, so the next term is b_{N+1}).
     Getting the index off by 1 gives the wrong error bound.

  10. ASSUMING THE REMAINDER HAS THE SAME SIGN AS THE LAST INCLUDED TERM.
      In fact, the remainder has the same sign as the FIRST OMITTED term
      (opposite sign to the last included term). For example, for the
      alternating harmonic series, S₁₀ (even N) overestimates... no wait,
      S₁₀ underestimates the true sum. The remainder R₁₀ = S − S₁₀ is
      positive (true sum is larger than S₁₀). The first omitted term is
      b₁₁ = 1/11 > 0 (with the (−1)¹¹⁻¹ sign... hmm, let me recheck).

      For Σ (−1)ⁿ⁻¹/n with terms +1, −1/2, +1/3, −1/4, ..., the Nth partial
      sum S_N ends with term (−1)^(N−1)/N. The (N+1)-th term is
      (−1)^N/(N+1). So:

      N = 10 (even): S₁₀ ends with (−1)⁹/10 = −1/10, so S₁₀ is the sum
      through the 10th term (which is negative). The (10+1)th term is
      (−1)¹⁰/11 = +1/11 > 0. So R₁₀ = S − S₁₀ has the same sign as +1/11,
      which is positive. So S₁₀ UNDERESTIMATES S. ✓

      N = 11 (odd): S₁₁ ends with (−1)¹⁰/11 = +1/11, so S₁₁ is the sum through
      the 11th term (which is positive). The (11+1)th term is (−1)¹¹/12 =
      −1/12 < 0. So R₁₁ = S − S₁₁ has the same sign as −1/12, which is
      negative. So S₁₁ OVERESTIMATES S. ✓

      So for even N: S_N underestimates S (R_N > 0).
      For odd N: S_N overestimates S (R_N < 0).

      This is the "overestimate/underestimate" pattern. It is useful for
      bracketing the true sum.

  11. FORGETTING TO CHECK THE DOMAIN OF THE SERIES.
      Some series are defined starting at n = 1, others at n = 2 (e.g.,
      Σ (−1)ⁿ⁻¹ · 1/(n ln n) starts at n = 2 because ln 1 = 0 makes the
      first term undefined). Check the domain before applying the test.

  12. IGNORING THE DIRECTED CONVERGENCE OF THE ALTERNATING SERIES.
      Even when the Alternating Series Test applies, the convergence can be
      SLOW (e.g., O(1/N) for the alternating harmonic series). For numerical
      work, this can require many terms (e.g., 1000 terms for 3-digit accuracy
      in the alternating harmonic series). Do not assume alternating series
      converge rapidly.

  13. MIS-IDENTIFYING THE SERIES AS ALTERNATING WHEN IT IS NOT.
      A series Σ aₙ is alternating if aₙ alternates in sign for every n. If
      there are consecutive same-sign terms (e.g., sin²(n)/n · (−1)ⁿ⁻¹),
      the series may not genuinely alternate in the testable sense (the
      "magnitude" bₙ depends on n in a way that may not decrease).

  14. USING THE ALTERNATING SERIES TEST WHEN THE TERMS ARE NOT POSITIVE
      MAGNITUDES.
      The test is stated for Σ (−1)ⁿ⁻¹ bₙ with bₙ > 0. If the series is written
      Σ (−1)ⁿ⁻¹ · cₙ where cₙ can change sign, the test does not apply
      directly. Factor the alternating sign out and verify the remaining
      factor is positive.

  15. FORGETTING THAT CONVERGENCE OF THE ABSOLUTE SERIES IS STRONGER THAN
      CONVERGENCE OF THE ALTERNATING SERIES.
      If Σ bₙ converges, then Σ (−1)ⁿ⁻¹ bₙ converges (absolute convergence
      theorem), and it is absolutely convergent. You do not need the
      Alternating Series Test in this case; the absolute convergence theorem
      suffices.

  16. MIS-COMPUTING THE DERIVATIVE IN THE MONOTONICITY CHECK.
      For bₙ = ln n/n, the derivative is f'(x) = (1 − ln x)/x². It is
      negative for x > e. Missing the chain rule or quotient rule errors can
      give a wrong sign and wrong conclusion about monotonicity.

  17. ASSUMING THAT IF THE ALTERNATING SERIES TEST FAILS, THE SERIES DIVERGES.
      False. If the Alternating Series Test does not apply (e.g., bₙ not
      decreasing), the series might still converge (by Dirichlet's test or
      other methods). The test is a sufficient condition, not necessary.

  18. CONFUSING THE CONDITION bₙ → 0 WITH THE CONDITION bₙ ↓ 0.
      bₙ → 0 is the limit condition. bₙ ↓ 0 is the combined condition (bₙ → 0
      AND bₙ decreasing). The Alternating Series Test requires the combined
      condition.

  19. MIS-APPLYING THE REMAINDER ESTIMATE TO NON-ALTERNATING SERIES.
      The estimate |R_N| ≤ b_{N+1} is specific to alternating series
      satisfying the Alternating Series Test. For positive-term series, other
      remainder estimates apply (integral test, ratio test).

  20. FORGETTING THAT ABSOLUTE CONVERGENCE IMPLIES CONVERGENCE.
      When the absolute series converges, you don't need to run the Alternating
      Series Test at all. Absolute convergence ⇒ convergence automatically.
      Run the absolute test first (or recognize the pattern) to save effort.

  21. IGNORING THE SIGN CONVENTION FOR THE FIRST TERM.
      Conventions differ: Σ (−1)ⁿ⁻¹ bₙ starts with +b₁, while Σ (−1)ⁿ bₙ starts
      with −b₁. Both have the same convergence behavior (differ only by an
      overall sign), but the partial sums and remainder signs differ. Be
      consistent.

  22. ASSUMING THE SUM IS INDEPENDENT OF THE ORDER OF TERMS.
      For conditionally convergent alternating series, the sum DEPENDS on the
      order of terms (Riemann Rearrangement Theorem). The alternating harmonic
      series can be rearranged to any sum, not just ln 2. So "the sum" of
      such a series is order-dependent. For absolutely convergent series, the
      sum is order-invariant.

  23. MIS-COMPUTING THE REMAINDER INDEX.
      When N terms have been included, the remainder estimate is b_{N+1}
      (the first omitted term), not b_N. Off-by-one errors are common.

  24. FORGETTING TO COMPARE bₙ TO A KNOWN SERIES FOR ABSOLUTE CONVERGENCE.
      To test absolute convergence of Σ (−1)ⁿ⁻¹ bₙ, you test Σ bₙ using
      comparison, limit comparison, p-series, ratio, or root tests. These
      positive-term tests are the tools. Do not rely on the Alternating
      Series Test for absolute convergence it gives only ordinary
      convergence.

  25. CONFUSING ALTERNATING SERIES WITH GENERAL SERIES WITH ALTERNATING TERMS.
      Some series have signs that alternate irregularly (e.g., sin n · 1/n,
      where signs depend on sin n, which oscillates but not strictly
      alternating). These are not "alternating series" in the technical sense
      used in this topic; they require more advanced tools (Dirichlet's test).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Classify Σ (−1)ⁿ⁻¹/n.
     Solution: bₙ = 1/n → 0, decreasing. Alternating Series Test → converges.
     Absolute: Σ 1/n diverges. CONDITIONALLY CONVERGENT. ✓

  2. Classify Σ (−1)ⁿ⁻¹/n².
     Solution: converges (alternating test). Absolute: Σ 1/n² converges
     (p = 2 > 1). ABSOLUTELY CONVERGENT. ✓

  3. Classify Σ (−1)ⁿ⁻¹/n³.
     Solution: ABSOLUTELY CONVERGENT. ✓

  4. Classify Σ (−1)ⁿ⁻¹/√n.
     Solution: converges (alternating). Absolute: Σ 1/√n diverges (p = 1/2).
     CONDITIONALLY CONVERGENT. ✓

  5. Classify Σ (−1)ⁿ⁻¹/n^(3/2).
     Solution: ABSOLUTELY CONVERGENT. ✓

  6. Classify Σ (−1)ⁿ⁻¹/n^(2/3).
     Solution: CONDITIONALLY CONVERGENT. ✓

  7. Classify Σ (−1)ⁿ⁻¹/n^(1/4).
     Solution: CONDITIONALLY CONVERGENT. ✓

  8. Classify Σ (−1)ⁿ⁻¹/n^(0.9).
     Solution: CONDITIONALLY CONVERGENT. ✓

  9. Classify Σ (−1)ⁿ⁻¹/n^(1.1).
     Solution: ABSOLUTELY CONVERGENT. ✓

  10. Classify Σ (−1)ⁿ⁻¹.
      Solution: bₙ = 1 ↛ 0. DIVERGENT (nth-term test). ✓

  11. Classify Σ (−1)ⁿ⁻¹ · n/(n+1).
      Solution: bₙ = n/(n+1) → 1 ≠ 0. DIVERGENT. ✓

  12. Classify Σ (−1)ⁿ⁻¹ · n²/(n² + 1).
      Solution: bₙ → 1 ≠ 0. DIVERGENT. ✓

  13. Classify Σ (−1)ⁿ⁻¹ · 1/√n.
      Solution: CONDITIONALLY CONVERGENT. ✓

  14. Classify Σ (−1)ⁿ⁻¹ · 1/(n² + 3).
      Solution: bₙ → 0, decreasing. Converges by Alternating Test. Absolute:
      Σ 1/(n² + 3) < Σ 1/n², converges. ABSOLUTELY CONVERGENT. ✓

  15. Classify Σ (−1)ⁿ⁻¹ · 1/(n + 1).
      Solution: bₙ = 1/(n+1) → 0, decreasing. Alternating test: converges.
      Absolute: Σ 1/(n+1) diverges (compare to 1/n). CONDITIONALLY
      CONVERGENT. ✓

  16. Classify Σ (−1)ⁿ⁻¹ · ln n / n (n ≥ 2).
      Solution: bₙ = ln n / n → 0. Decreasing (check derivative): f'(x) =
      (1 − ln x)/x² < 0 for x > e. Alternating test: converges. Absolute:
      Σ ln n/n diverges (≥ Σ 1/n for n ≥ 3). CONDITIONALLY CONVERGENT. ✓

  17. Classify Σ (−1)ⁿ⁻¹ · ln n / n² (n ≥ 2).
      Solution: converges (alternating test). Absolute: Σ ln n/n²: ln n ≤ √n
      for large n, so ln n/n² ≤ 1/n^(3/2), converges. ABSOLUTELY CONVERGENT. ✓

  18. Classify Σ (−1)ⁿ⁻¹ · 1/(n ln n) (n ≥ 2).
      Solution: bₙ → 0, decreasing. Converges (alternating). Absolute: Σ
      1/(n ln n) diverges (integral test). CONDITIONALLY CONVERGENT. ✓

  19. Classify Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) (n ≥ 2).
      Solution: bₙ → 0, decreasing. Converges. Absolute: Σ 1/(n (ln n)²)
      converges (integral test: 1/ln 2). ABSOLUTELY CONVERGENT. ✓

  20. Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n³ + 5).
      Solution: bₙ ~ 3/n², decreasing (eventually), → 0. Converges.
      Absolute: Σ ~3/n² converges. ABSOLUTELY CONVERGENT. ✓

  21. Classify Σ (−1)ⁿ⁻¹ · (n² + 1)/(n³ + 2).
      Solution: bₙ ~ 1/n, decreasing (eventually), → 0. Converges. Absolute:
      Σ ~1/n diverges. CONDITIONALLY CONVERGENT. ✓

  22. Classify Σ (−1)ⁿ⁻¹ · (n + 1)/(n + 2).
      Solution: bₙ → 1 ≠ 0. DIVERGENT. ✓

  23. Classify Σ (−1)ⁿ⁻¹ · e^(−n).
      Solution: bₙ = e^(−n) decreasing, → 0. Converges. Absolute: Σ e^(−n)
      geometric ratio 1/e < 1, converges. ABSOLUTELY CONVERGENT. ✓

  24. Classify Σ (−1)ⁿ⁻¹ · n/eⁿ.
      Solution: bₙ = n/eⁿ → 0 (exponential beats polynomial). Eventually
      decreasing (verify: derivative of x/eˣ is (1 − x)/eˣ < 0 for x > 1).
      Converges. Absolute: Σ n/eⁿ converges (ratio test: L = 1/e < 1).
      ABSOLUTELY CONVERGENT. ✓

  25. Classify Σ (−1)ⁿ⁻¹ · 2ⁿ/n!.
      Solution: bₙ = 2ⁿ/n! → 0. Decreasing (eventually; check ratio:
      bₙ₊₁/bₙ = 2/(n+1) < 1 for n ≥ 2). Converges. Absolute: Σ 2ⁿ/n!
      converges (ratio test: L = 2/(n+1) → 0 < 1). ABSOLUTELY CONVERGENT. ✓

  26. Classify Σ (−1)ⁿ⁻¹ · n²/2ⁿ.
      Solution: bₙ = n²/2ⁿ → 0 (exponential beats polynomial). Eventually
      decreasing. Converges. Absolute: Σ n²/2ⁿ converges (ratio test: L = 1/2
      < 1). ABSOLUTELY CONVERGENT. ✓

  27. Classify Σ (−1)ⁿ⁻¹ · n²/3ⁿ.
      Solution: ABSOLUTELY CONVERGENT (ratio test: L = 1/3 < 1). ✓

  28. Classify Σ (−1)ⁿ⁻¹ · n!/2ⁿ.
      Solution: bₙ = n!/2ⁿ → ∞ (factorial beats exponential). DIVERGENT
      (nth-term test). ✓

  29. Classify Σ (−1)ⁿ⁻¹ · (2n)!/(n!)².
      Solution: central binomial coefficient ~ 4ⁿ/√(πn) → ∞. DIVERGENT
      (nth-term test). ✓

  30. Classify Σ (−1)ⁿ⁻¹ · 1/n!.
      Solution: ABSOLUTELY CONVERGENT (ratio test: L = 1/(n+1) → 0 < 1). ✓

  31. Classify Σ (−1)ⁿ⁻¹ · (1/n^p) for general p > 0.
      Solution: p > 1: absolute. 0 < p ≤ 1: conditional. p ≤ 0: divergent. ✓

  32. Classify Σ (−1)ⁿ⁻¹ / (n + √n).
      Solution: bₙ = 1/(n + √n) ~ 1/n → 0. Decreasing (check: n + √n
      increasing, so 1/(n + √n) decreasing). Converges (alternating).
      Absolute: Σ 1/(n + √n) ~ Σ 1/n, diverges. CONDITIONALLY CONVERGENT. ✓

  33. Classify Σ (−1)ⁿ⁻¹ / (n² + √n).
      Solution: bₙ ~ 1/n² → 0, decreasing. Converges. Absolute: Σ ~1/n²
      converges. ABSOLUTELY CONVERGENT. ✓

  34. Classify Σ (−1)ⁿ⁻¹ / (n + √n) · 1/n wait, let me redo: this is
      Σ (−1)ⁿ⁻¹ / (n(n + √n)) = Σ (−1)ⁿ⁻¹ / (n² + n√n).
      Solution: bₙ ~ 1/n², decreasing, → 0. Absolute: Σ ~1/n² converges.
      ABSOLUTELY CONVERGENT. ✓

  35. Classify Σ (−1)ⁿ⁻¹ · (n + 1) / (n² + n).
      Solution: (n + 1)/(n² + n) = (n + 1)/(n(n + 1)) = 1/n. So the series
      is Σ (−1)ⁿ⁻¹/n, which is CONDITIONALLY CONVERGENT. ✓

  36. Classify Σ (−1)ⁿ⁻¹ · (n² + 1) / (n³ + n).
      Solution: (n² + 1)/(n³ + n) ~ 1/n. Decreasing (verify). → 0.
      Converges. Absolute: Σ ~1/n diverges. CONDITIONALLY CONVERGENT. ✓

  37. Classify Σ (−1)ⁿ⁻¹ · n / (n² + 1).
      Solution: bₙ = n/(n² + 1) → 0 (ratio ~ 1/n). Decreasing for n ≥ 2
      (verify: f(x) = x/(x² + 1), f'(x) = (1 − x²)/(x² + 1)² < 0 for x > 1).
      Converges. Absolute: Σ n/(n² + 1) ~ Σ 1/n diverges. CONDITIONALLY
      CONVERGENT. ✓

  38. Classify Σ (−1)ⁿ⁻¹ · n² / (n⁴ + 1).
      Solution: bₙ ~ 1/n², decreasing, → 0. Absolute: Σ ~1/n² converges.
      ABSOLUTELY CONVERGENT. ✓

  39. Find the remainder bound for Σ (−1)ⁿ⁻¹/n after 10 terms.
      Solution: |R₁₀| ≤ b₁₁ = 1/11 ≈ 0.0909. ✓

  40. Find the remainder bound for Σ (−1)ⁿ⁻¹/n² after 5 terms.
      Solution: |R₅| ≤ b₆ = 1/36 ≈ 0.0278. ✓

  41. How many terms of Σ (−1)ⁿ⁻¹/n³ are needed for |R_N| ≤ 10^(−4)?
      Solution: (N+1)³ ≥ 10⁴ → N ≥ 20 (N+1 ≥ 22). So N = 21 suffices. ✓

  42. How many terms of Σ (−1)ⁿ⁻¹/n² are needed for |R_N| ≤ 10^(−6)?
      Solution: (N+1)² ≥ 10⁶ → N ≥ 999. So N = 1000 suffices. ✓

  43. How many terms of Σ (−1)ⁿ⁻¹/n are needed for |R_N| ≤ 0.001?
      Solution: 1/(N+1) ≤ 0.001 → N ≥ 999. So N = 1000. ✓

  44. Determine the sum of Σ (−1)ⁿ⁻¹/n with error ≤ 0.01.
      Solution: Need 1/(N+1) ≤ 0.01 → N ≥ 99. Sum with 100 terms gives
      accuracy ≤ 0.01. ✓

  45. Determine the sum of Σ (−1)ⁿ⁻¹/n² with error ≤ 10^(−4).
      Solution: Need 1/(N+1)² ≤ 10^(−4) → N+1 ≥ 100 → N ≥ 99. Use 100 terms.
      ✓

  46. Determine the sign of R₁₀ for the alternating harmonic series.
      Solution: For Σ (−1)ⁿ⁻¹/n, N = 10 (even), the remainder R₁₀ = S − S₁₀
      has the same sign as the (10+1)-th term (−1)^10/11 = +1/11 > 0. So
      R₁₀ > 0, meaning S₁₀ underestimates S. ✓

  47. Determine the sign of R₁₁ for the alternating harmonic series.
      Solution: The (11+1)-th term is (−1)^11/12 = −1/12 < 0. So R₁₁ < 0,
      meaning S₁₁ overestimates S. ✓

  48. Compute the sum of Σ (−1)ⁿ⁻¹/n to within 0.001.
      Solution: Need N ≥ 999 terms. Sum S₁₀₀₀ ≈ 0.6936. Actual ln 2 ≈ 0.6931.
      Error ≈ 0.0005 < 0.001. ✓

  49. Approximate Σ (−1)ⁿ⁻¹/n² using 10 terms.
      Solution: S₁₀ = 1 − 1/4 + 1/9 − 1/16 + 1/25 − 1/36 + 1/49 − 1/64 + 1/81
      − 1/100 ≈ 1 − 0.25 + 0.111 − 0.0625 + 0.04 − 0.0278 + 0.0204 − 0.0156
      + 0.0123 − 0.01 ≈ 0.8179. Actual π²/6 ≈ 1.6449... wait, the actual sum
      of Σ (−1)ⁿ⁻¹/n² is π²/12 ≈ 0.8225. So S₁₀ ≈ 0.818 is an underestimate;
      error ≤ 1/121 ≈ 0.0083. ✓ (Actual error ≈ 0.8225 − 0.818 = 0.0045.)

  50. Prove that Σ (−1)ⁿ⁻¹/√n converges by the Alternating Series Test.
      Solution: bₙ = 1/√n. bₙ → 0 (since n^(−1/2) → 0). bₙ decreasing (since
      n^(1/2) increasing, so 1/n^(1/2) decreasing). Both conditions hold, so
      the series converges. The absolute series Σ 1/√n diverges (p = 1/2 ≤ 1),
      so the convergence is conditional. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ALTERNATING SERIES FORM

    Σₙ₌₁^∞ (−1)ⁿ⁻¹ bₙ   or   Σₙ₌₁^∞ (−1)ⁿ bₙ,    with bₙ > 0.

  THE ALTERNATING SERIES TEST (LEIBNIZ TEST)

    If bₙ ↓ 0 (i.e., bₙ is decreasing AND bₙ → 0), then Σ (−1)ⁿ⁻¹ bₙ
    converges.

  THE TWO CONDITIONS

    (1) bₙ → 0 (nth-term condition, necessary for any convergence).
    (2) bₙ decreasing (eventually) (specific to alternating series).

  THE nth-TERM TEST (FOR ALL SERIES)

    If aₙ ↛ 0, then Σ aₙ diverges.

  THE REMAINDER ESTIMATE

    |R_N| = |S − S_N| ≤ b_{N+1}.

  THE SIGN OF THE REMAINDER

    R_N has the same sign as the first omitted term (−1)^N b_{N+1}
    (for Σ (−1)ⁿ⁻¹ bₙ).

  ABSOLUTE VS CONDITIONAL CONVERGENCE

    Σ aₙ is absolutely convergent if Σ|aₙ| converges.
    Σ aₙ is conditionally convergent if Σ aₙ converges but Σ|aₙ| diverges.

  ABSOLUTE CONVERGENCE THEOREM

    Σ|aₙ| converges ⇒ Σ aₙ converges.

  THE ALTERNATING p-SERIES CLASSIFICATION

    Σ (−1)ⁿ⁻¹/nᵖ:
      p > 1      →  ABSOLUTELY CONVERGENT.
      0 < p ≤ 1  →  CONDITIONALLY CONVERGENT.
      p ≤ 0      →  DIVERGENT (nth-term test).

  THE RATIONAL FUNCTION CLASSIFICATION

    For Σ (−1)ⁿ⁻¹ P(n)/Q(n), let d = deg Q, m = deg P:
      d − m > 1  →  ABSOLUTELY CONVERGENT.
      d − m = 1  →  CONDITIONALLY CONVERGENT (if P/Q decreasing to 0).
      d − m ≤ 0  →  DIVERGENT.

  THE MONOTONICITY CHECK (CALCULUS)

    Define f(x) = bₓ. If f'(x) < 0 for x ≥ N, then bₙ is decreasing for n ≥ N.

  STANDARD LIMITS

    lim_{n→∞} 1/nᵖ = 0 (p > 0),
    lim_{n→∞} ln n / n = 0,
    lim_{n→∞} rⁿ = 0 (|r| < 1).

  CLASSIC EXAMPLE SUMS

    Σ (−1)ⁿ⁻¹/n = ln 2 (alternating harmonic, conditional).
    Σ (−1)ⁿ⁻¹/n² = π²/12 (alternating p = 2, absolute).
    Σ (−1)ⁿ⁻¹/(2n − 1) = π/4 (Leibniz formula for π, conditional).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An alternating series is a series whose terms switch signs:

  Σ (−1)ⁿ⁻¹ · bₙ,    bₙ > 0.

THE ALTERNATING SERIES TEST

  If:

    bₙ → 0

  and:

    bₙ is decreasing (eventually),

  then:

    Σ (−1)ⁿ⁻¹ bₙ converges.

THE TWO CONDITIONS TO MEMORIZE

  DECREASING + ZERO = ALTERNATING SERIES CONVERGES.

  - Decreasing: bₙ₊₁ ≤ bₙ (eventually).
  - Zero: bₙ → 0.

  BOTH conditions are needed. Neither alone suffices.

THE CLASSIFICATION

  After showing convergence via the Alternating Series Test, classify by
  testing Σ bₙ:

    Σ bₙ converges  →  ABSOLUTELY CONVERGENT.
    Σ bₙ diverges   →  CONDITIONALLY CONVERGENT.

THE MOST IMPORTANT DISTINCTION

  ABSOLUTE CONVERGENCE: Σ|aₙ| converges (the series converges even without
  sign cancellation).

  CONDITIONAL CONVERGENCE: Σ aₙ converges but Σ|aₙ| diverges (the series
  converges only because of sign cancellation).

THE MOST USEFUL ERROR FORMULA

  |R_N| ≤ b_{N+1}.

  The error after N terms is bounded by the first omitted term. This is the
  reason alternating series are so useful in numerical work.

THE ALTERNATING p-SERIES CLASSIFICATION

  Σ (−1)ⁿ⁻¹/nᵖ:
    p > 1: absolute convergence.
    0 < p ≤ 1: conditional convergence.
    p ≤ 0: divergence.

EASY MEMORY TRICK

  For alternating series: check that the magnitudes decrease to zero. If they
  do, the series converges. The error is bounded by the first omitted term.

  For absolute vs. conditional: also test the absolute-value series. If it
  converges, absolute; if it diverges, conditional.

BUT REMEMBER

  Alternating signs alone do NOT guarantee convergence. The terms must also
  decrease to zero. If bₙ ↛ 0, the series diverges by the nth-term test.

THE BIG IDEA

  Alternating series show that sign cancellation can produce convergence even
  when the corresponding positive-term series diverges. The Alternating Series
  Test identifies the precise conditions (decreasing magnitudes and limit
  zero), the remainder estimate quantifies the accuracy of any partial-sum
  approximation, and the classification into absolute vs. conditional
  convergence distinguishes robust convergence (which survives rearrangements)
  from fragile convergence (which depends on the specific sign pattern). The
  alternating harmonic series convergent with sum ln 2, but absolutely
  divergent is the canonical illustration of all these phenomena, and it is
  why the distinction between absolute and conditional convergence matters.
`,
  examples: [
    "Σ (−1)ⁿ⁻¹/n = ln 2 (conditionally convergent)",
    "Σ (−1)ⁿ/n² = π²/12 (absolutely convergent, p = 2 > 1)",
    "Σ (−1)ⁿ⁻¹/√n converges conditionally (p = 1/2)",
    "Σ (−1)ⁿ⁻¹/n^(3/2) converges absolutely (p = 3/2 > 1)",
    "Σ (−1)ⁿ⁻¹/n^(2/3) converges conditionally",
    "Σ (−1)ⁿ⁻¹ · n/(n+1) diverges (limit = 1 ≠ 0)",
    "1 − 1 + 1 − 1 + ... diverges (terms don't → 0)",
    "|R_N| ≤ b_{N+1} for alternating series",
    "bₙ → 0 and decreasing ⇒ converges",
    "Absolute convergence ⇒ convergence, but not conversely",
    "Σ (−1)ⁿ⁻¹/(n² + 3) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · ln n/n conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · ln n/n² absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n ln n) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · (3n+1)/(n³+5) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · (n²+1)/(n³+2) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · e^(−n) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n/eⁿ absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 2ⁿ/n! absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n²/2ⁿ absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n²/3ⁿ absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n!/2ⁿ diverges (factorial beats exponential)",
    "Σ (−1)ⁿ⁻¹ / n! absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n + 1) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ / (n + √n) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ / (n² + √n) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n/(n² + 1) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · n²/(n⁴ + 1) absolutely convergent",
    "Σ (−1)ⁿ⁻¹ / (n + 1) · 1/n conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^(1/4) conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^1.1 absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^0.9 conditionally convergent",
    "Remainder bound |R₁₀| ≤ 1/11 for alternating harmonic series",
    "Remainder bound |R₅| ≤ 1/36 for alternating p = 2 series",
    "For |R_N| ≤ 10⁻⁶ in alternating harmonic series: N ≥ 10⁶",
    "For |R_N| ≤ 10⁻⁶ in alternating p = 2 series: N ≥ 1000",
    "For |R_N| ≤ 10⁻⁶ in alternating p = 3 series: N ≥ 100",
    "Alternating Series Test: bₙ ↓ 0 ⇒ Σ (−1)ⁿ⁻¹ bₙ converges",
    "Both conditions needed: decreasing AND bₙ → 0",
    "bₙ → 0 alone insufficient (counterexample exists)",
    "Alternating p-series: p > 1 absolute; 0 < p ≤ 1 conditional; p ≤ 0 divergent",
    "Rational function: d − m > 1 absolute; d − m = 1 conditional; d − m ≤ 0 divergent",
    "R_N sign = sign of first omitted term (−1)^N b_{N+1}",
    "Even N: S_N underestimates S; odd N: S_N overestimates S",
  ],
};

export default topic;