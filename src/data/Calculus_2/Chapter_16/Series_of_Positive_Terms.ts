// filename: SeriesOfPositiveTerms.ts

const topic = {
  id: "series-of-positive-terms",
  title: "Series of Positive Terms",
  summary:
    "An expanded, self-contained guide to series of positive terms. It develops the definition and general form, the role of partial sums, the monotonicity of the partial-sum sequence, the connection to bounded sequences and the Monotone Convergence Theorem, the central convergence theorem (converges iff partial sums are bounded above), the nth-term test (necessary but not sufficient), the harmonic series as the canonical divergent example, the geometric positive-term series, the p-series and its three cases, the Direct Comparison Test, the Limit Comparison Test, the Integral Test and its remainder estimate, the Ratio Test, the Root Test, the role of absolute convergence, a systematic convergence-decision flowchart, worked examples for every test, comparison tables, the standard mistakes, a practice set with full solutions, a quick-reference sheet, and the big idea.",
  details: `
A series of positive terms is an infinite series whose terms are all positive
(or, more generally, nonnegative). It has the form:

  Σₙ₌₁^∞ aₙ,    aₙ > 0 for every n.

For example:

  1 + 1/2 + 1/3 + 1/4 + …

and:

  1 + 1/4 + 1/9 + 1/16 + ….

Positive-term series are the foundation of the entire theory of convergence
tests in Calculus 2. The reason is structural: because every term is positive,
the partial sums can only increase. There is no cancellation. This turns the
question of convergence into a single, sharp question about boundedness: does
the increasing sequence of partial sums stay bounded above, or does it escape
to infinity?

Every major test in the course the Comparison Test, the Limit Comparison
Test, the Integral Test, the Ratio Test, the Root Test, and the p-series
criterion is designed to answer this boundedness question without computing
the partial sums directly. The geometric series and the p-series are the two
benchmark families against which every other positive-term series is measured.

The central idea is this: for a series of positive terms, the partial sums
S_N = a₁ + a₂ + … + a_N form an increasing sequence. An increasing sequence
converges if and only if it is bounded above. Therefore:

  Σ aₙ converges  ⇔  the partial sums are bounded above.

Everything else in the topic is a practical method for deciding whether that
boundedness holds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and of its partial sums
    S_N = a₁ + a₂ + … + a_N;
  - the definition of convergence: Σ aₙ converges if the sequence (S_N) has a
    finite limit, and diverges otherwise;
  - sequences and their limits, including lim_{n→∞} aₙ and the algebra of
    limits (sum, constant multiple, quotient when the denominator limit is
    nonzero);
  - the Monotone Convergence Theorem: an increasing sequence that is bounded
    above converges, and an increasing sequence that is not bounded above
    diverges to +∞;
  - bounded sequences, in particular the notions of an upper bound and of the
    least upper bound;
  - the nth-term test for divergence: if aₙ does not tend to 0, then Σ aₙ
    diverges;
  - basic inequalities and algebraic manipulation (factoring, dividing by the
    dominant power, comparing denominators);
  - the p-series Σ 1/nᵖ and the geometric series Σ rⁿ, at least at the level
    of knowing when each converges;
  - factorials and powers (n!, 2ⁿ, nⁿ), and the basic limits such as
    lim n^(1/n) = 1 and lim (1 + 1/n)ⁿ = e;
  - improper integrals ∫₁^∞ f(x) dx and the fundamental theorem of calculus,
    for the Integral Test;
  - L'Hôpital's Rule, for computing limits in the Limit Comparison Test and
    the Ratio Test;
  - absolute value |aₙ|, and the fact that for positive terms |aₙ| = aₙ.

The single most important prerequisite is the MONOTONE CONVERGENCE THEOREM.
The entire topic is organized around it: positive terms force the partial sums
to be increasing, so convergence reduces to checking whether the increasing
sequence is bounded above. If that theorem is not secure, the theorem in
Section 6 will feel unmotivated; once it is secure, the theorem is almost
obvious.

The second most important prerequisite is the NTH-TERM TEST. It is the first
thing one checks for any series, it immediately disposes of many divergent
series, and it explains why the harmonic series is subtle: its terms do tend
to 0, yet the series still diverges.

The third most important prerequisite is the P-SERIES CRITERION. The p-series
Σ 1/nᵖ is the reference series for the Comparison Test and the Limit
Comparison Test. Almost every comparison you will perform is against a
p-series or a geometric series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A SERIES OF POSITIVE TERMS?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a sequence:

  a₁, a₂, a₃, a₄, …

If every term satisfies:

  aₙ > 0,

then the corresponding series:

  a₁ + a₂ + a₃ + a₄ + …

is called a SERIES OF POSITIVE TERMS.

IN SIGMA NOTATION

  Σₙ₌₁^∞ aₙ,    with aₙ > 0 for all n.

MORE GENERALLY: NONNEGATIVE TERMS

  Some textbooks allow aₙ ≥ 0 (nonnegative) rather than aₙ > 0 (strictly
  positive). The theory is essentially identical. The only difference is that
  a series with some zero terms can have partial sums that stay flat at some
  steps (S_N₊₁ = S_N when a_N₊₁ = 0), so the partial sums are nondecreasing
  rather than strictly increasing. The Monotone Convergence Theorem applies to
  nondecreasing sequences as well, so the central theorem remains true.

  In practice, most series studied in Calculus 2 have strictly positive terms
  from some index onward, and we often ignore finitely many initial terms (see
  Section 10).

THE DEFINITION IN WORDS

  A series of positive terms is an infinite sum in which every summand adds a
  positive quantity. There is no subtraction, no sign alternation, and no
  cancellation.

THE IMPORTANT CONTRAST

  A GENERAL series can have mixed signs, e.g.:

    1 − 1/2 + 1/3 − 1/4 + …

  In such a series, terms can cancel each other, and the partial sums need not
  be monotone. Analyzing a general series requires additional tools (absolute
  convergence, the Alternating Series Test, conditional convergence).

  A POSITIVE-TERM series has no cancellation, so the partial sums are
  monotone, and the analysis simplifies dramatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 1: HARMONIC SERIES

  Σₙ₌₁^∞ 1/n

  The terms are:

    1, 1/2, 1/3, 1/4, ….

  Every term is positive. Therefore it is a positive-term series. (It is also
  the standard example of a DIVERGENT positive-term series; see Section 8.)

EXAMPLE 2: p-SERIES WITH p = 2

  Σₙ₌₁^∞ 1/n²

  The terms are:

    1, 1/4, 1/9, 1/16, ….

  Again aₙ > 0. Therefore it is a positive-term series. (It converges; see
  Section 7.)

EXAMPLE 3: POSITIVE-TERM GEOMETRIC SERIES

  Σₙ₌₁^∞ 2ⁿ/3ⁿ

  Rewrite:

    Σₙ₌₁^∞ (2/3)ⁿ.

  Every term is positive, so it is a positive-term geometric series with
  ratio r = 2/3. Since |r| < 1, it converges.

EXAMPLE 4: RATIONAL FUNCTION OF n

  Σₙ₌₁^∞ (3n + 2)/(n³ + 1)

  For every n ≥ 1, the numerator and denominator are positive, so aₙ > 0.
  Therefore it is a positive-term series. (It converges; see Section 16.)

EXAMPLE 5: SERIES WITH EXPONENTIAL AND POLYNOMIAL TERMS

  Σₙ₌₁^∞ n/2ⁿ

  For every n ≥ 1, n/2ⁿ > 0. Therefore it is a positive-term series. (It
  converges; the Ratio Test gives L = 1/2 < 1.)

EXAMPLE 6: A SERIES WHOSE TERMS INVOLVE A SQUARE ROOT

  Σₙ₌₁^∞ 1/(√n + 1)

  Every term is positive. Therefore it is a positive-term series. (It
  diverges by comparison with 1/(2√n); see Section 14.)

EXAMPLE 7: A SERIES WITH FACTORIALS

  Σₙ₌₁^∞ n!/nⁿ

  Every term is positive (n! > 0 and nⁿ > 0). Therefore it is a positive-term
  series. (It converges by the Ratio Test; L = 1/e < 1.)

THE IMPORTANT OBSERVATION

  In all of these examples, the positivity of the terms is immediate from the
  formula. When verifying that a series has positive terms, check that the
  numerator and denominator have consistent signs, or that the expression is
  visibly positive (a square, an absolute value, an exponential, a factorial).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PARTIAL SUMS OF POSITIVE-TERM SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a series:

  Σₙ₌₁^∞ aₙ,

the N-th partial sum is:

  S_N = a₁ + a₂ + … + a_N

or, in sigma notation:

  S_N = Σₙ₌₁^N aₙ.

THE DEFINITION OF THE INFINITE SUM

  The value of the infinite series is defined as the limit of the partial
  sums:

    Σₙ₌₁^∞ aₙ = lim_{N→∞} S_N,

  provided this limit exists and is finite. If the limit does not exist or is
  infinite, the series DIVERGES.

THE KEY PROPERTY FOR POSITIVE TERMS

  Because every term is positive:

    aₙ > 0,

  adding another term can never make the sum smaller. Therefore:

    S₁ < S₂ < S₃ < S₄ < ….

  The sequence of partial sums is automatically strictly increasing.

THE IMPORTANT CONSEQUENCE

  Since (S_N) is increasing, it either:

    - converges to a finite number (if it is bounded above), or
    - diverges to +∞ (if it is not bounded above).

  There is no third possibility. An increasing sequence cannot oscillate, and
  it cannot diverge in any bounded way. This is exactly the dichotomy supplied
  by the Monotone Convergence Theorem.

THE EXAMPLE: HARMONIC PARTIAL SUMS

  For Σ 1/n:

    S₁ = 1,
    S₂ = 1.5,
    S₃ ≈ 1.8333,
    S₄ ≈ 2.0833,
    S₅ ≈ 2.2833,
    ….

  The partial sums increase without bound, so the series diverges. The
  increase is slow (logarithmic), but it is unbounded.

THE EXAMPLE: p = 2 PARTIAL SUMS

  For Σ 1/n²:

    S₁ = 1,
    S₂ = 1.25,
    S₃ ≈ 1.3611,
    S₄ ≈ 1.4236,
    S₅ ≈ 1.4636,
    ….

  The partial sums increase, but they approach a finite limit (π²/6 ≈
  1.644934). The series converges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY ARE PARTIAL SUMS INCREASING?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  S_N = a₁ + a₂ + … + a_N.

The next partial sum is:

  S_N₊₁ = a₁ + a₂ + … + a_N + a_N₊₁.

Therefore:

  S_N₊₁ = S_N + a_N₊₁.

Since:

  a_N₊₁ > 0,

we have:

  S_N₊₁ > S_N.

Thus:

  S₁ < S₂ < S₃ < ….

The partial sums form a strictly increasing sequence.

THE GENERAL PRINCIPLE

  This argument works for every N. The positivity of the terms is the only
  ingredient. If some terms were negative, S_N₊₁ could be smaller than S_N,
  and the monotonicity would be lost.

THE CONTRAST WITH GENERAL SERIES

  For the alternating harmonic series:

    1 − 1/2 + 1/3 − 1/4 + …,

  the partial sums are:

    S₁ = 1,
    S₂ = 0.5,
    S₃ ≈ 0.8333,
    S₄ ≈ 0.5833,
    S₅ ≈ 0.7833,
    ….

  They oscillate around ln 2 and are NOT monotone. This is precisely what
  makes the analysis of alternating series harder (and requires the
  Alternating Series Test). For positive-term series, that difficulty
  disappears.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONNECTION TO BOUNDED SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This connects directly to the previous topic, Bounded Sequences.

WHAT WE LEARNED THERE

  Increasing + Bounded Above → Convergent.

  This is the Monotone Convergence Theorem: a sequence that is increasing and
  bounded above has a finite limit. (Similarly, a sequence that is decreasing
  and bounded below has a finite limit.)

APPLYING IT TO POSITIVE-TERM SERIES

  For a positive-term series, the partial sums are already increasing.

  Therefore, the main question becomes:

    Are the partial sums bounded above?

  If yes, the series converges.

  If the partial sums are not bounded above, the series diverges (to +∞).

WHY BOUNDEDNESS IS THE ENTIRE QUESTION

  Because of monotonicity, there is no possibility of the partial sums
  oscillating or approaching a limit from both sides. An increasing sequence
  either has a finite limit (bounded above) or escapes to infinity (unbounded).
  So boundedness above is both necessary and sufficient for convergence.

THE VISUAL PICTURE

  Imagine plotting S_N against N. For a positive-term series, the points form
  a staircase that only goes up. Either:

    - the staircase levels off below some ceiling M (converges), or
    - the staircase climbs past every ceiling (diverges to +∞).

  There is no third option. This is the geometric content of the theorem in
  Section 6.

THE LINK TO THE SUPREMUM

  If the partial sums are bounded above, the least upper bound (supremum) of
  the set {S_N : N ≥ 1} is exactly the sum of the series. That is:

    Σₙ₌₁^∞ aₙ = sup {S_N : N ≥ 1}.

  For positive-term series, the sum is literally the supremum of the partial
  sums. This gives a concrete interpretation of the infinite sum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THEOREM FOR POSITIVE-TERM SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM

  For a series of positive terms:

    Σₙ₌₁^∞ aₙ,    aₙ > 0,

  the series converges if and only if its partial sums are bounded above.

  In symbols:

    Σ aₙ converges  ⇔  {S_N} is bounded above.

THE PROOF

  (⇒) Suppose Σ aₙ converges. Then, by definition, the sequence (S_N)
  converges to a finite limit L. Every convergent sequence is bounded (in
  particular bounded above). Therefore {S_N} is bounded above.

  (⇐) Suppose {S_N} is bounded above. Since aₙ > 0, the sequence (S_N) is
  increasing (Section 4). By the Monotone Convergence Theorem, an increasing
  sequence that is bounded above converges to a finite limit. Therefore
  Σ aₙ converges.

THE STRUCTURE OF THE PROOF

  The forward direction is general: convergence always implies boundedness of
  the partial sums.

  The backward direction is where positivity is used: it guarantees that the
  partial sums are increasing, which is what allows the Monotone Convergence
  Theorem to be applied.

THE EQUIVALENT FORM

  It is sometimes convenient to state the theorem in contrapositive form:

    If the partial sums are not bounded above, the series diverges (to +∞).

  There is no other way for a positive-term series to diverge. It cannot
  oscillate or diverge to −∞; it can only diverge to +∞.

THE IMPORTANT COROLLARY (TERM TEST)

  If Σ aₙ converges (with aₙ > 0), then aₙ → 0. (This follows from the theorem
  combined with the general nth-term test; see Section 9.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: A CONVERGENT POSITIVE-TERM SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/2ⁿ.

This is:

  1/2 + 1/4 + 1/8 + 1/16 + ….

IDENTIFY THE TYPE

  It is a geometric series with first term a = 1/2 and common ratio r = 1/2.
  Since |r| = 1/2 < 1, it converges.

THE PARTIAL SUMS

  S₁ = 1/2,
  S₂ = 1/2 + 1/4 = 3/4,
  S₃ = 1/2 + 1/4 + 1/8 = 7/8,
  S₄ = 1/2 + 1/4 + 1/8 + 1/16 = 15/16.

THE PATTERN

  S_N = 1 − 1/2^N.

CHECK THE PROPERTIES

  - Increasing: 1/2 < 3/4 < 7/8 < 15/16 < …. ✓
  - Bounded above: S_N < 1 for every N. ✓

CONCLUSION

  By the theorem in Section 6, the series converges. Indeed:

    Σₙ₌₁^∞ 1/2ⁿ = (1/2)/(1 − 1/2) = 1.

THE GEOMETRIC PICTURE

  The partial sums approach 1 from below, with gap 1/2^N shrinking to 0. They
  never reach 1, but they approach it as closely as desired.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: A DIVERGENT POSITIVE-TERM SERIES (HARMONIC SERIES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/n.

This is:

  1 + 1/2 + 1/3 + 1/4 + ….

THE PARTIAL SUMS

  1,
  1.5,
  1.8333…,
  2.0833…,
  2.2833…,
  ….

They increase slowly but without bound.

THE TERMS

  1/n → 0 as n → ∞.

THE CRUCIAL OBSERVATION

  Although the terms become smaller and approach 0, the partial sums are NOT
  bounded above. Therefore, by the theorem in Section 6:

    Σₙ₌₁^∞ 1/n diverges.

THIS IS THE HARMONIC SERIES

  It is the most famous divergent positive-term series, and the standard
  example of the fact that aₙ → 0 is not sufficient for convergence.

THE CLASSIC PROOF OF DIVERGENCE (Oresme)

  Group the terms as follows:

    1 + 1/2 + (1/3 + 1/4) + (1/5 + 1/6 + 1/7 + 1/8) + …

  Each parenthesized group has sum at least 1/2:

    1/3 + 1/4 > 1/4 + 1/4 = 1/2,
    1/5 + 1/6 + 1/7 + 1/8 > 4·(1/8) = 1/2,
    ….

  Therefore:

    S_{2^k} ≥ 1 + k/2 → ∞ as k → ∞.

  So the partial sums are unbounded, and the series diverges. ✓

THE LESSON

  The terms approaching 0 does not force the partial sums to stay bounded.
  What matters is how FAST the terms approach 0. For 1/n, the decay is too
  slow (harmonic decay); for 1/n², the decay is fast enough (quadratic decay).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. VERY IMPORTANT: TERMS MUST APPROACH ZERO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A necessary condition for ANY infinite series to converge is:

  lim_{n→∞} aₙ = 0.

This is the NTH-TERM TEST (also called the Term Test or the Divergence Test).

THE STATEMENT

  If lim_{n→∞} aₙ ≠ 0 (or if the limit does not exist), then Σ aₙ diverges.

THE CONTRAPOSITIVE FORM

  If Σ aₙ converges, then lim_{n→∞} aₙ = 0.

APPLYING IT TO POSITIVE-TERM SERIES

  For a positive-term series:

    lim_{n→∞} aₙ ≠ 0  →  diverges.

THE EXAMPLE

  Consider:

    Σₙ₌₁^∞ n/(n + 1).

  The terms approach:

    lim_{n→∞} n/(n + 1) = 1.

  Since 1 ≠ 0, the nth-term test fails, so the series diverges. ✓

THE ANOTHER EXAMPLE

  Σₙ₌₁^∞ (2n² + 1)/(n² + 3).

  The terms approach 2 ≠ 0, so the series diverges. ✓

THE ANOTHER EXAMPLE

  Σₙ₌₁^∞ (1 + 1/n)ⁿ.

  The terms approach e ≈ 2.718 ≠ 0, so the series diverges. ✓

THE IMPORTANT NOTE ABOUT FINITELY MANY TERMS

  The nth-term test concerns the limit of the terms, so any finite number of
  initial terms is irrelevant. If aₙ → 0, the test is inconclusive (it does
  not prove convergence); if aₙ ↛ 0, divergence is certain.

THE WARNING

  The nth-term test can NEVER prove convergence. It can only prove divergence.
  Passing the test (aₙ → 0) is a necessary but not sufficient condition for
  convergence. The harmonic series (Section 8) is the standard demonstration
  that passing the test does not imply convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. BUT aₙ → 0 IS NOT ENOUGH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most important points in the entire topic.

THE STATEMENT

  Suppose:

    lim_{n→∞} aₙ = 0.

  That does NOT guarantee that:

    Σ aₙ

  converges.

THE COUNTEREXAMPLE: HARMONIC SERIES

  For Σ 1/n:

    1/n → 0,

  but:

    Σₙ₌₁^∞ 1/n

  diverges. (See Section 8.)

THEREFORE

  aₙ → 0 is NECESSARY but NOT SUFFICIENT for convergence.

THE INTUITION

  The terms approaching 0 says only that the individual pieces become small.
  But if there are infinitely many pieces, and they do not become small FAST
  enough, the accumulated total can still grow without bound.

  The key question is the RATE of decay, not merely whether the terms tend to
  0.

THE COMPARISON OF DECAY RATES

  - 1/n → 0, but Σ 1/n diverges (harmonic decay, too slow).
  - 1/n² → 0, and Σ 1/n² converges (quadratic decay, fast enough).
  - 1/2ⁿ → 0, and Σ 1/2ⁿ converges (exponential decay, very fast).

  The threshold for p-series is p = 1: decay like 1/nᵖ converges iff p > 1.

THE IMPORTANT PHRASE

  The terms must not only approach zero; they must approach zero SUFFICIENTLY
  FAST. The convergence tests of Sections 12–21 are precisely tools for
  deciding whether the decay is fast enough.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WHY POSITIVE-TERM SERIES ARE SPECIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a general series, positive and negative terms can cancel each other.

For example:

  1 − 1 + 1/2 − 1/2 + 1/3 − 1/3 + …

The partial sums are:

  S₁ = 1,
  S₂ = 0,
  S₃ = 1/2,
  S₄ = 0,
  S₅ = 1/3,
  S₆ = 0,
  ….

They oscillate and do not converge, even though the terms tend to 0.

IN A POSITIVE-TERM SERIES

  aₙ > 0,

there is no cancellation. Every new term adds something to the total.

Therefore:

  S_N₊₁ > S_N.

THE CONSEQUENCES

  1. Monotonicity: the partial sums are increasing, so the Monotone
     Convergence Theorem applies directly.

  2. Boundedness criterion: convergence is equivalent to boundedness above
     of the partial sums (Section 6).

  3. Comparison methods work: because there are no sign complications,
     inequalities between terms (like aₙ ≤ bₙ) translate directly into
     inequalities between partial sums (S_N ≤ T_N), so comparison tests are
     straightforward.

  4. Absolute convergence is automatic: for positive terms, |aₙ| = aₙ, so
     convergence and absolute convergence coincide. There is no need to
     distinguish conditional from absolute convergence.

  5. Order of summation is irrelevant: for a convergent positive-term series,
     rearranging the terms does not change the sum (because the series is
     absolutely convergent). This is not true for general series.

THE BOTTOM LINE

  Positivity is what makes the theory tractable. It replaces the complicated
  question of cancellation with the simple question of boundedness, and it
  makes all the comparison tests valid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPARISON TEST (DIRECT COMPARISON TEST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One of the most important tools for positive-term series is the Direct
Comparison Test.

THE STATEMENT

  Suppose:

    0 ≤ aₙ ≤ bₙ

  for all n (or for all n ≥ N for some fixed N).

  Then:

  1. If the larger series Σ bₙ converges, then the smaller series Σ aₙ
     converges.

  2. If the smaller series Σ aₙ diverges, then the larger series Σ bₙ
     diverges.

THE INTUITION

  - A smaller positive series cannot have a larger total than a convergent
    larger series. If the bigger total is finite, the smaller total is also
    finite.
  - A larger positive series cannot converge if it is at least as large as a
    divergent positive series. If the smaller total is infinite, the bigger
    total is also infinite.

THE PROOF (SKETCH)

  Let S_N = a₁ + … + a_N and T_N = b₁ + … + b_N be the partial sums of the two
  series. Since 0 ≤ aₙ ≤ bₙ termwise, we have S_N ≤ T_N for every N.

  - If Σ bₙ converges, then (T_N) is bounded above (Section 6), say T_N ≤ M.
    Then S_N ≤ T_N ≤ M, so (S_N) is bounded above. Since (S_N) is increasing
    (positive terms), the Monotone Convergence Theorem gives that (S_N)
    converges, i.e., Σ aₙ converges.

  - If Σ aₙ diverges, then (S_N) is not bounded above. Since S_N ≤ T_N, the
    sequence (T_N) is also not bounded above, so Σ bₙ diverges. ✓

THE PRACTICAL FORM

  To prove CONVERGENCE of Σ aₙ: find a larger convergent series Σ bₙ with
  aₙ ≤ bₙ.

  To prove DIVERGENCE of Σ aₙ: find a smaller divergent series Σ bₙ with
  aₙ ≥ bₙ.

THE COMMON REFERENCE SERIES

  - p-series Σ 1/nᵖ: converges for p > 1, diverges for p ≤ 1.
  - Geometric series Σ rⁿ: converges for |r| < 1, diverges for |r| ≥ 1.
  - Harmonic series Σ 1/n: diverges.

THE IMPORTANT NOTE ABOUT THE INEQUALITY HOLDING EVENTUALLY

  The inequality aₙ ≤ bₙ need only hold for all sufficiently large n (n ≥ N).
  Changing finitely many terms does not affect convergence (see Section 10's
  counterpart: the tail determines convergence). In practice, we often say
  "for large n" and verify the inequality there.

THE WARNING

  The Direct Comparison Test requires the inequality to go in the RIGHT
  direction:

  - To prove convergence, you need a CONVERGENT UPPER bound: aₙ ≤ bₙ with
    Σ bₙ convergent.
  - To prove divergence, you need a DIVERGENT LOWER bound: aₙ ≥ bₙ with
    Σ bₙ divergent.

  If you find a convergent LOWER bound or a divergent UPPER bound, the test
  tells you nothing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXAMPLE USING THE COMPARISON TEST (CONVERGENCE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Determine whether:

  Σₙ₌₁^∞ 1/(n² + 1)

converges.

STEP 1: FIND A COMPARISON

  Since:

    n² + 1 > n²,

  we have:

    1/(n² + 1) < 1/n².

  Therefore:

    0 < 1/(n² + 1) < 1/n²    for all n ≥ 1.

STEP 2: CHECK THE LARGER SERIES

  We know:

    Σₙ₌₁^∞ 1/n²

  converges because it is a p-series with:

    p = 2 > 1.

STEP 3: APPLY THE COMPARISON TEST

  Since 0 < 1/(n² + 1) < 1/n² and Σ 1/n² converges, by comparison:

    Σₙ₌₁^∞ 1/(n² + 1) converges. ✓

THE SUMMARY

  The series is smaller than a convergent series, so it converges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EXAMPLE OF DIVERGENCE BY COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/(√n + 1).

STEP 1: FIND A COMPARISON

  For n ≥ 1:

    √n + 1 ≤ 2√n,

  therefore:

    1/(√n + 1) ≥ 1/(2√n).

STEP 2: CHECK THE SMALLER SERIES

  Now:

    Σₙ₌₁^∞ 1/(2√n) = (1/2) Σₙ₌₁^∞ 1/n^(1/2).

  Since:

    p = 1/2 < 1,

  the p-series Σ 1/n^(1/2) diverges. Multiplying by 1/2 does not change
  divergence, so Σ 1/(2√n) diverges.

STEP 3: APPLY THE COMPARISON TEST

  Our original series is larger than a divergent positive series:

    1/(√n + 1) ≥ 1/(2√n)    and    Σ 1/(2√n) diverges.

  Therefore:

    Σₙ₌₁^∞ 1/(√n + 1) diverges. ✓

THE SUMMARY

  The series is larger than a divergent series, so it diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LIMIT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes direct inequalities are difficult to establish. For positive terms,
we can use the Limit Comparison Test (LCT).

THE STATEMENT

  Suppose:

    aₙ > 0,    bₙ > 0.

  Calculate:

    L = lim_{n→∞} aₙ/bₙ.

  If:

    0 < L < ∞,

  then:

    Σ aₙ and Σ bₙ have the SAME behavior.

  That means they either:

    - both converge, or
    - both diverge.

THE INTUITION

  If the ratio aₙ/bₙ tends to a positive finite number L, then for large n:

    aₙ ≈ L · bₙ,

  so the two series have terms that are constant multiples of each other (up
  to a factor that approaches L). Multiplying a series by a positive constant
  does not affect convergence, so the two series converge or diverge together.

THE EXTENDED VERSION

  If L = 0 and Σ bₙ converges, then Σ aₙ converges.

  If L = ∞ and Σ bₙ diverges, then Σ aₙ diverges.

  These extensions are useful when the ratio degenerates, but for the standard
  Calculus 2 problems, the case 0 < L < ∞ is the one normally used.

THE CHOICE OF bₙ

  The standard method: look at the dominant terms in the numerator and
  denominator of aₙ, and set bₙ equal to the ratio of those dominant terms.

  For example, if aₙ = (3n + 2)/(n³ + 1), then for large n:

    aₙ ≈ 3n/n³ = 3/n²,

  so take bₙ = 1/n² (or 3/n²; the constant does not matter).

THE WARNING

  The Limit Comparison Test requires both series to have POSITIVE terms. It
  is not valid for series with mixed signs. (For mixed signs, one must use
  absolute convergence or the Alternating Series Test, which is beyond the
  scope of this topic.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. EXAMPLE: LIMIT COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (3n + 2)/(n³ + 1).

STEP 1: IDENTIFY DOMINANT TERMS

  For large n:

    numerator ≈ 3n,
    denominator ≈ n³.

  So the terms behave like:

    3n/n³ = 3/n².

STEP 2: CHOOSE bₙ

  Take:

    bₙ = 1/n².

STEP 3: COMPUTE THE LIMIT

  L = lim_{n→∞} [ (3n + 2)/(n³ + 1) ] / (1/n²).

  Simplify:

    L = lim_{n→∞} n²(3n + 2)/(n³ + 1).

  Divide numerator and denominator by n³:

    L = lim_{n→∞} (3 + 2/n)/(1 + 1/n³).

  As n → ∞:

    2/n → 0,    1/n³ → 0,

  so:

    L = (3 + 0)/(1 + 0) = 3.

STEP 4: APPLY THE LCT

  Since:

    0 < 3 < ∞,

  the two series have the same behavior.

STEP 5: CONCLUDE

  Since:

    Σ 1/n²

  converges (p-series, p = 2 > 1):

    Σₙ₌₁^∞ (3n + 2)/(n³ + 1) converges. ✓

THE SUMMARY

  The dominant-term analysis predicts convergence (like 1/n²), and the LCT
  confirms it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. p-SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The p-series is one of the main comparison series for positive-term series:

  Σₙ₌₁^∞ 1/nᵖ.

THE RULE

  p > 1   →  converges,
  p ≤ 1   →  diverges.

THE CASES

  - p = 2: Σ 1/n² converges (sum = π²/6 ≈ 1.6449).
  - p = 3: Σ 1/n³ converges (sum = ζ(3) ≈ 1.2021).
  - p = 1: Σ 1/n is the harmonic series, diverges.
  - p = 1/2: Σ 1/√n diverges.
  - p = 0: Σ 1 diverges (terms are all 1, do not tend to 0).
  - p < 0: Σ n^|p| diverges (terms grow, do not tend to 0).

THE EXAMPLES

  Σ 1/n²   → converges   (p = 2 > 1)
  Σ 1/n³   → converges   (p = 3 > 1)
  Σ 1/n^1.5 → converges  (p = 1.5 > 1)
  Σ 1/n    → diverges    (p = 1 ≤ 1)
  Σ 1/√n   → diverges    (p = 1/2 ≤ 1)
  Σ 1/n^(2/3) → diverges (p = 2/3 ≤ 1)

THE PROOF IDEA

  - For p = 1: the harmonic series diverges (Oresme's proof, Section 8).
  - For p < 1: compare with 1/n (since 1/nᵖ ≥ 1/n for p ≤ 1 and n ≥ 1). Since
    Σ 1/n diverges, the comparison test gives divergence.
  - For p > 1: the Integral Test (Section 19) gives convergence, because
    ∫₁^∞ x^(-p) dx converges iff p > 1. Alternatively, a direct telescoping
    comparison: 1/nᵖ ≤ 1/(n(n−1)) for p ≥ 2, and Σ 1/(n(n−1)) telescopes to a
    finite value.

THE IMPORTANT THRESHOLD

  p = 1 is the boundary. The harmonic series (p = 1) diverges, while every
  p-series with p > 1 converges. The divergence at p = 1 is very slow
  (logarithmic), which is why the harmonic series is such a subtle example.

THE COMPARISON WITH GEOMETRIC SERIES

  Geometric series converge when |r| < 1 (exponential decay). p-series
  converge when p > 1 (polynomial decay). Exponential decay is much faster
  than any polynomial decay, so geometric series converge for a much wider
  range of parameters. This is why, when both are available, geometric
  comparison is usually preferable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Another important test for positive-term series is the Integral Test.

THE STATEMENT

  Suppose:

    aₙ = f(n),

  where f(x) is a function defined for x ≥ 1 that is:

    - positive (f(x) > 0),
    - continuous,
    - decreasing.

  Then:

    Σₙ₌₁^∞ aₙ

  and:

    ∫₁^∞ f(x) dx

  either both converge or both diverge.

THE INTUITION

  The sum Σ f(n) is the area of a sequence of rectangles of width 1 and height
  f(n). Because f is decreasing, these rectangles fit above or below the
  curve y = f(x). Therefore the total area of the rectangles (the series) is
  finite if and only if the area under the curve (the integral) is finite.

THE GEOMETRIC PICTURE

  Draw the curve y = f(x) for x ≥ 1. Draw rectangles of width 1 with height
  f(n) on the interval [n, n+1] (right-endpoint rectangles) and on [n−1, n]
  (left-endpoint rectangles).

  Because f is decreasing:

    f(n+1) ≤ ∫ₙ^(n+1) f(x) dx ≤ f(n).

  Summing from n = 1 to N gives:

    Σₙ₌₂^(N+1) f(n) ≤ ∫₁^(N+1) f(x) dx ≤ Σₙ₌₁^N f(n).

  This sandwich shows that the partial sums of the series are bounded above
  if and only if the improper integral is finite. ✓

THE PRACTICAL FORM

  To use the Integral Test:

  1. Identify f(x) such that aₙ = f(n).
  2. Verify f is positive, continuous, and decreasing on [1, ∞).
  3. Evaluate ∫₁^∞ f(x) dx.
  4. If the integral converges, the series converges; if it diverges, the
     series diverges.

THE IMPORTANT NOTE

  The Integral Test gives a CONVERGENCE VERDICT, not the value of the sum.
  Even when the series converges, the integral is generally not equal to the
  sum (though it is close). The sum and the integral differ by a bounded
  error (see Section 20).

THE WARNING

  The hypotheses (positive, continuous, decreasing) must hold, at least for
  all sufficiently large x. If f is not decreasing, the test does not apply
  (though often one can restrict to a tail where it is decreasing).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. EXAMPLE USING THE INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/n².

STEP 1: IDENTIFY f(x)

  Use:

    f(x) = 1/x².

STEP 2: VERIFY HYPOTHESES

  - Positive: 1/x² > 0 for x ≥ 1. ✓
  - Continuous: 1/x² is continuous for x ≥ 1. ✓
  - Decreasing: the derivative is −2/x³ < 0, so f is decreasing for x ≥ 1. ✓

STEP 3: EVALUATE THE INTEGRAL

  ∫₁^∞ 1/x² dx = ∫₁^∞ x⁻² dx.

  The antiderivative is:

    −x⁻¹.

  Therefore:

    lim_{b→∞} [−1/x]₁^b = lim_{b→∞} (−1/b + 1) = 0 + 1 = 1.

STEP 4: CONCLUDE

  The integral converges (to 1). Therefore, by the Integral Test:

    Σₙ₌₁^∞ 1/n² converges. ✓

THE VALUE OF THE SUM

  The Integral Test does not give the sum directly. The actual sum is π²/6 ≈
  1.6449, which is larger than the integral (1) because the rectangles sit
  above the curve. The integral is a lower bound for the sum.

THE SECOND EXAMPLE: DIVERGENCE

  Consider:

    Σₙ₌₁^∞ 1/n.

  Use f(x) = 1/x. Then:

    ∫₁^∞ 1/x dx = lim_{b→∞} [ln x]₁^b = lim_{b→∞} ln b = ∞.

  The integral diverges, so the series diverges. ✓ (This recovers the
  harmonic series result.)

THE THIRD EXAMPLE: BEYOND p-SERIES

  Consider:

    Σₙ₌₂^∞ 1/(n ln n).

  Use f(x) = 1/(x ln x). It is positive, continuous, and decreasing for
  x ≥ 2. The integral is:

    ∫₂^∞ dx/(x ln x) = lim_{b→∞} [ln(ln x)]₂^b = lim_{b→∞} ln(ln b) = ∞.

  So the integral diverges, and therefore:

    Σₙ₌₂^∞ 1/(n ln n) diverges. ✓

  This is an important example: the series diverges even though 1/(n ln n)
  → 0 faster than 1/n but slower than any 1/n^(1+ε). The p-series test alone
  cannot decide it; the Integral Test can.

THE FOURTH EXAMPLE: CONVERGENCE BEYOND p-SERIES

  Consider:

    Σₙ₌₂^∞ 1/(n (ln n)²).

  Use f(x) = 1/(x (ln x)²). The integral is:

    ∫₂^∞ dx/(x (ln x)²) = lim_{b→∞} [−1/ln x]₂^b = 0 + 1/ln 2 = 1/ln 2.

  The integral converges, so:

    Σₙ₌₂^∞ 1/(n (ln n)²) converges. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. INTEGRAL TEST AND REMAINDER ESTIMATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Integral Test also gives a useful estimate of the error when truncating a
convergent positive-term series.

THE SETUP

  Suppose aₙ = f(n) with f positive, continuous, and decreasing, and suppose
  Σ aₙ converges. Let:

    S = Σₙ₌₁^∞ aₙ    (the exact sum),
    S_N = Σₙ₌₁^N aₙ  (the N-th partial sum).

THE REMAINDER

  The remainder (tail) is:

    R_N = S − S_N = Σₙ₌_(N+1)^∞ aₙ.

THE ESTIMATE

  Because f is decreasing:

    ∫_(N+1)^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx.

THE INTERPRETATION

  The tail of the series is sandwiched between two integrals. This gives a
  practical way to estimate how many terms are needed to approximate the sum
  to a desired accuracy.

THE EXAMPLE

  For Σ 1/n²:

    R_N ≤ ∫_N^∞ dx/x² = 1/N.

  So the error after N terms is at most 1/N. To get an error below 0.001, take
  N = 1000. ✓

THE IMPORTANT NOTE

  This estimate is the basis for numerical summation techniques. It is a
  direct consequence of the geometric picture used to prove the Integral Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. RATIO TEST FOR POSITIVE TERMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Ratio Test is especially useful when a series contains:

  - factorials,
  - powers,
  - exponential terms.

THE STATEMENT

  For:

    Σ aₙ,    aₙ > 0,

  calculate:

    L = lim_{n→∞} aₙ₊₁/aₙ.

  Then:

    L < 1   →  converges,
    L > 1   →  diverges,
    L = 1   →  inconclusive.

THE INTUITION

  The ratio aₙ₊₁/aₙ measures the factor by which consecutive terms change.
  If this factor eventually settles below 1, the terms shrink geometrically,
  and the series converges (like a geometric series with ratio L < 1). If it
  settles above 1, the terms grow, and the series diverges.

THE PROOF IDEA

  - If L < 1, choose r with L < r < 1. For large n, aₙ₊₁/aₙ < r, so
    aₙ₊₁ < r aₙ. By induction, aₙ ≤ C rⁿ for large n, so Σ aₙ is bounded by
    a convergent geometric series. Therefore Σ aₙ converges.

  - If L > 1, choose r with 1 < r < L. For large n, aₙ₊₁/aₙ > r > 1, so
    aₙ₊₁ > r aₙ > aₙ. The terms grow, so aₙ ↛ 0, and the nth-term test gives
    divergence.

THE NOTE ON ABSOLUTE VALUE

  For general series, the Ratio Test uses |aₙ₊₁/aₙ|. For positive terms,
  |aₙ₊₁/aₙ| = aₙ₊₁/aₙ, so the absolute value is unnecessary.

THE INCONCLUSIVE CASE

  When L = 1, the test gives no information. Examples:

  - Σ 1/n has L = 1 but diverges.
  - Σ 1/n² has L = 1 but converges.

  So L = 1 requires a different test (p-series, Comparison, or Integral Test).

THE EXAMPLE: CONVERGENCE

  Consider:

    Σₙ₌₁^∞ n/2ⁿ.

  Then:

    aₙ = n/2ⁿ,
    aₙ₊₁ = (n+1)/2^(n+1).

  Compute:

    aₙ₊₁/aₙ = [(n+1)/2^(n+1)] / [n/2ⁿ]
             = (n+1)/n · 2ⁿ/2^(n+1)
             = (n+1)/n · 1/2
             = (1 + 1/n)/2.

  As n → ∞:

    L = 1/2 < 1.

  Therefore:

    Σₙ₌₁^∞ n/2ⁿ converges. ✓

THE EXAMPLE: DIVERGENCE

  Consider:

    Σₙ₌₁^∞ n!/3ⁿ.

  Then:

    aₙ = n!/3ⁿ,
    aₙ₊₁ = (n+1)!/3^(n+1).

  Compute:

    aₙ₊₁/aₙ = (n+1)!/n! · 3ⁿ/3^(n+1)
             = (n+1)/3.

  As n → ∞:

    L = ∞ > 1.

  Therefore:

    Σₙ₌₁^∞ n!/3ⁿ diverges. ✓

THE EXAMPLE: CONVERGENCE WITH FACTORIALS

  Consider:

    Σₙ₌₁^∞ 2ⁿ/n!.

  Then:

    aₙ₊₁/aₙ = [2^(n+1)/(n+1)!] / [2ⁿ/n!]
             = 2/(n+1).

  As n → ∞:

    L = 0 < 1.

  Therefore:

    Σₙ₌₁^∞ 2ⁿ/n! converges. ✓

THE EXAMPLE: n! VERSUS nⁿ

  Consider:

    Σₙ₌₁^∞ n!/nⁿ.

  Then:

    aₙ₊₁/aₙ = [(n+1)!/(n+1)^(n+1)] / [n!/nⁿ]
             = (n+1) · nⁿ / (n+1)^(n+1)
             = nⁿ / (n+1)ⁿ
             = 1/(1 + 1/n)ⁿ.

  As n → ∞:

    (1 + 1/n)ⁿ → e,

  so:

    L = 1/e < 1.

  Therefore:

    Σₙ₌₁^∞ n!/nⁿ converges. ✓

THE EXAMPLE: INCONCLUSIVE

  Consider:

    Σₙ₌₁^∞ 1/n².

  Then:

    aₙ₊₁/aₙ = [1/(n+1)²] / [1/n²] = n²/(n+1)² = (n/(n+1))² → 1.

  So L = 1, and the Ratio Test is inconclusive. ✓ (We already know the series
  converges by the p-series test; the Ratio Test simply cannot detect it.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. ROOT TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Another useful test is the Root Test (Cauchy's Root Test).

THE STATEMENT

  For:

    Σ aₙ,    aₙ > 0,

  calculate:

    L = lim_{n→∞} (aₙ)^(1/n).

  (For general series, use |aₙ|^(1/n).)

  Then:

    L < 1   →  converges,
    L > 1   →  diverges,
    L = 1   →  inconclusive.

THE INTUITION

  The nth root (aₙ)^(1/n) measures the "average multiplicative factor" per
  term. If this factor tends to L < 1, then for large n, aₙ ≈ Lⁿ, so the
  series behaves like a geometric series with ratio L < 1 and converges. If
  L > 1, then aₙ grows roughly like Lⁿ and the series diverges.

THE PROOF IDEA

  - If L < 1, choose r with L < r < 1. For large n, aₙ^(1/n) < r, so aₙ < rⁿ.
    Since Σ rⁿ converges, comparison gives that Σ aₙ converges.

  - If L > 1, then for large n, aₙ^(1/n) > 1, so aₙ > 1. The terms do not
    tend to 0, and the nth-term test gives divergence.

THE NOTE ON THE ROOT TEST VERSUS THE RATIO TEST

  The Root Test is often easier when aₙ involves n-th powers (like
  (something)ⁿ). The Ratio Test is often easier when aₙ involves factorials
  (because factorial ratios simplify). Both are inconclusive when L = 1.

THE EXAMPLE: CONVERGENCE

  Consider:

    Σₙ₌₁^∞ (n/(2n + 1))ⁿ.

  Then:

    aₙ = (n/(2n + 1))ⁿ,
    (aₙ)^(1/n) = n/(2n + 1).

  As n → ∞:

    n/(2n + 1) → 1/2.

  So:

    L = 1/2 < 1.

  Therefore:

    Σₙ₌₁^∞ (n/(2n + 1))ⁿ converges. ✓

THE EXAMPLE: DIVERGENCE

  Consider:

    Σₙ₌₁^∞ (1 + 1/n)^(n²).

  Then:

    aₙ = (1 + 1/n)^(n²),
    (aₙ)^(1/n) = (1 + 1/n)ⁿ.

  As n → ∞:

    (1 + 1/n)ⁿ → e ≈ 2.718.

  So:

    L = e > 1.

  Therefore:

    Σₙ₌₁^∞ (1 + 1/n)^(n²) diverges. ✓

THE EXAMPLE: ANOTHER CONVERGENCE

  Consider:

    Σₙ₌₁^∞ (n/(n + 1))^(n²).

  Then:

    (aₙ)^(1/n) = (n/(n + 1))ⁿ = 1/(1 + 1/n)ⁿ → 1/e.

  So:

    L = 1/e < 1.

  Therefore:

    Σₙ₌₁^∞ (n/(n + 1))^(n²) converges. ✓

THE EXAMPLE: INCONCLUSIVE

  Consider:

    Σₙ₌₁^∞ 1/n².

  Then:

    (aₙ)^(1/n) = (1/n²)^(1/n) = 1/n^(2/n) → 1.

  So L = 1, and the Root Test is inconclusive. ✓ (Again, the p-series test
  is needed.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. POSITIVE-TERM GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A geometric series is a special type of positive-term series when:

  a > 0    and    r > 0.

THE FORM

  a + ar + ar² + ar³ + …,    with a > 0 and r > 0.

THE CONVERGENCE CONDITION

  For a geometric series with r > 0:

    r < 1   →  converges, sum = a/(1 − r),
    r ≥ 1   →  diverges.

THE EXAMPLES

  1 + 1/2 + 1/4 + 1/8 + … = 2       (a = 1, r = 1/2 < 1).
  1 + 2 + 4 + 8 + … diverges         (r = 2 > 1).
  1 + 1 + 1 + … diverges             (r = 1).

THE RELEVANCE TO POSITIVE-TERM SERIES

  The geometric series is the benchmark for the Ratio Test and the Root Test:
  when L < 1, the series behaves like a geometric series with ratio L < 1
  (convergent); when L > 1, like a geometric series with ratio L > 1
  (divergent). This is why the geometric series is the model case for these
  tests.

THE COMPARISON WITH p-SERIES

  Geometric series (exponential decay) converge for r < 1.
  p-series (polynomial decay) converge for p > 1.

  Exponential decay is much faster than any polynomial decay, so geometric
  series are the most convergent of the standard families. When a series is
  bounded by a geometric series, convergence is usually easy to establish.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. POSITIVE-TERM SERIES AND MONOTONICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an important connection to the previous topic, Bounded Sequences.

THE SETUP

  For:

    S_N = Σₙ₌₁^N aₙ

  with:

    aₙ > 0,

  we have:

    S_N₊₁ = S_N + a_N₊₁.

THEREFORE

  S_N₊₁ > S_N.

SO

  (S_N) is increasing.

THE CONVERGENCE QUESTION

  The question of convergence becomes:

    Is (S_N) bounded above?

  If yes: the series converges.

  If no: the series diverges.

THE DEEPER REASON

  This is the deeper reason positive-term series are so important: they reduce
  the convergence question to the Monotone Convergence Theorem. Every test in
  the topic is ultimately a method for deciding whether the increasing partial
  sums stay bounded.

THE VISUAL SUMMARY

  aₙ > 0
    ↓
  S_N is increasing
    ↓
  If S_N is bounded above
    ↓
  S_N converges
    ↓
  Σ aₙ converges

  If S_N is not bounded above
    ↓
  Σ aₙ diverges (to +∞)

THE CONTRAST WITH GENERAL SERIES

  For general series, the partial sums need not be monotone, so boundedness
  is not sufficient for convergence (e.g., 1 − 1 + 1 − 1 + … has bounded
  partial sums 1, 0, 1, 0, … but diverges). Positivity eliminates this
  difficulty entirely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 25.1 (NTH-TERM TEST, DIVERGENCE)

  Determine whether Σ (2n + 1)/(3n − 1) converges.

  lim_{n→∞} (2n + 1)/(3n − 1) = 2/3 ≠ 0.

  By the nth-term test, the series diverges. ✓

EXAMPLE 25.2 (GEOMETRIC, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ (3/5)ⁿ converges, and find its sum.

  This is geometric with first term 3/5 and ratio 3/5. Since 3/5 < 1, it
  converges. Sum = (3/5)/(1 − 3/5) = (3/5)/(2/5) = 3/2. ✓

EXAMPLE 25.3 (p-SERIES, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/n^(3/2) converges.

  This is a p-series with p = 3/2 > 1, so it converges. ✓

EXAMPLE 25.4 (p-SERIES, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/n^(2/3) converges.

  This is a p-series with p = 2/3 ≤ 1, so it diverges. ✓

EXAMPLE 25.5 (DIRECT COMPARISON, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/(n² + 3) converges.

  Since n² + 3 > n², we have 1/(n² + 3) < 1/n². Since Σ 1/n² converges
  (p = 2 > 1), comparison gives convergence. ✓

EXAMPLE 25.6 (DIRECT COMPARISON, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/(n + 5) converges.

  Since n + 5 > n, we have 1/(n + 5) < 1/n. That is the wrong direction for
  divergence. Instead, since n + 5 ≤ 6n for n ≥ 1, we have
  1/(n + 5) ≥ 1/(6n). Since Σ 1/(6n) = (1/6)Σ 1/n diverges, comparison
  gives divergence. ✓

EXAMPLE 25.7 (LIMIT COMPARISON, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ (2n + 1)/(n³ + 3n + 5) converges.

  Dominant terms: 2n/n³ = 2/n². Take bₙ = 1/n².

  L = lim [(2n + 1)/(n³ + 3n + 5)] / (1/n²)
    = lim n²(2n + 1)/(n³ + 3n + 5)
    = lim (2 + 1/n)/(1 + 3/n² + 5/n³)
    = 2.

  Since 0 < 2 < ∞ and Σ 1/n² converges, the series converges. ✓

EXAMPLE 25.8 (LIMIT COMPARISON, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ n/(n² + 1) converges.

  Dominant terms: n/n² = 1/n. Take bₙ = 1/n.

  L = lim [n/(n² + 1)] / (1/n)
    = lim n²/(n² + 1)
    = 1.

  Since 0 < 1 < ∞ and Σ 1/n diverges, the series diverges. ✓

EXAMPLE 25.9 (LIMIT COMPARISON, DIVERGENCE WITH ANOTHER REFERENCE)

  Determine whether Σₙ₌₁^∞ (2n² + 3)/(n³ + 1) converges.

  Dominant terms: 2n²/n³ = 2/n. Take bₙ = 1/n.

  L = lim [(2n² + 3)/(n³ + 1)] / (1/n)
    = lim n(2n² + 3)/(n³ + 1)
    = lim (2 + 3/n²)/(1 + 1/n³)
    = 2.

  Since 0 < 2 < ∞ and Σ 1/n diverges, the series diverges. ✓

EXAMPLE 25.10 (COMPARISON WITH A GEOMETRIC SERIES)

  Determine whether Σₙ₌₁^∞ 1/(2ⁿ + n) converges.

  Since 2ⁿ + n > 2ⁿ, we have 1/(2ⁿ + n) < 1/2ⁿ. Since Σ 1/2ⁿ converges
  (geometric, r = 1/2), comparison gives convergence. ✓

EXAMPLE 25.11 (COMPARISON WITH A GEOMETRIC SERIES, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ n/2ⁿ converges.

  We already know this converges by the Ratio Test (Example in Section 21).
  As a comparison check: for n ≥ 4, n < 2^(n/2), so n/2ⁿ < 2^(n/2)/2ⁿ =
  1/2^(n/2). Since Σ 1/2^(n/2) is geometric with ratio 1/√2 < 1, it
  converges, so Σ n/2ⁿ converges. ✓

EXAMPLE 25.12 (INTEGRAL TEST, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/(n² + 1) converges.

  Use f(x) = 1/(x² + 1). It is positive, continuous, decreasing on [1, ∞).
  The integral ∫₁^∞ dx/(x² + 1) = lim [arctan x]₁^b = π/2 − π/4 = π/4,
  which is finite. So the series converges. ✓

EXAMPLE 25.13 (INTEGRAL TEST, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ 1/(n + 2) converges.

  Use f(x) = 1/(x + 2). Positive, continuous, decreasing on [1, ∞).
  ∫₁^∞ dx/(x + 2) = lim [ln(x + 2)]₁^b = ln(b + 2) − ln 3 → ∞.

  The integral diverges, so the series diverges. ✓

EXAMPLE 25.14 (INTEGRAL TEST, BEYOND p-SERIES)

  Determine whether Σₙ₌₂^∞ 1/(n ln n) converges.

  Use f(x) = 1/(x ln x). Positive, continuous, decreasing on [2, ∞).
  ∫₂^∞ dx/(x ln x) = lim [ln(ln x)]₂^b = ln(ln b) − ln(ln 2) → ∞.

  The integral diverges, so the series diverges. ✓

EXAMPLE 25.15 (INTEGRAL TEST, CONVERGENCE BEYOND p-SERIES)

  Determine whether Σₙ₌₂^∞ 1/(n (ln n)²) converges.

  Use f(x) = 1/(x (ln x)²). Positive, continuous, decreasing on [2, ∞).
  ∫₂^∞ dx/(x (ln x)²) = lim [−1/ln x]₂^b = 0 + 1/ln 2 = 1/ln 2.

  The integral converges, so the series converges. ✓

EXAMPLE 25.16 (RATIO TEST, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ n²/2ⁿ converges.

  aₙ = n²/2ⁿ, aₙ₊₁ = (n+1)²/2^(n+1).

  aₙ₊₁/aₙ = [(n+1)²/n²] · (1/2) → 1 · 1/2 = 1/2.

  L = 1/2 < 1, so the series converges. ✓

EXAMPLE 25.17 (RATIO TEST, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ 3ⁿ/n² converges.

  aₙ = 3ⁿ/n², aₙ₊₁ = 3^(n+1)/(n+1)².

  aₙ₊₁/aₙ = 3 · [n²/(n+1)²] → 3 · 1 = 3.

  L = 3 > 1, so the series diverges. ✓

EXAMPLE 25.18 (RATIO TEST, INCONCLUSIVE)

  Determine whether Σₙ₌₁^∞ 1/n³ converges.

  aₙ₊₁/aₙ = [n³/(n+1)³] → 1. L = 1, inconclusive. The p-series test gives
  convergence (p = 3 > 1). ✓

EXAMPLE 25.19 (ROOT TEST, CONVERGENCE)

  Determine whether Σₙ₌₁^∞ (1/(2n))ⁿ converges.

  (aₙ)^(1/n) = 1/(2n) → 0 < 1. Converges. ✓

EXAMPLE 25.20 (ROOT TEST, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ (3/2)ⁿ converges.

  (aₙ)^(1/n) = 3/2 > 1. Diverges. ✓ (Also geometric with r = 3/2 > 1.)

EXAMPLE 25.21 (ROOT TEST, INCONCLUSIVE)

  Determine whether Σₙ₌₁^∞ 1/n converges.

  (aₙ)^(1/n) = 1/n^(1/n) → 1. L = 1, inconclusive. The p-series test gives
  divergence (p = 1). ✓

EXAMPLE 25.22 (COMBINING TESTS)

  Determine whether Σₙ₌₁^∞ (n!)/(2ⁿ) converges.

  Ratio Test: aₙ₊₁/aₙ = (n+1)/2 → ∞ > 1. Diverges. ✓

EXAMPLE 25.23 (FACTORIALS IN DENOMINATOR)

  Determine whether Σₙ₌₁^∞ n!/nⁿ converges.

  Ratio Test: aₙ₊₁/aₙ = 1/(1 + 1/n)ⁿ → 1/e < 1. Converges. ✓

EXAMPLE 25.24 (SIN² TERMS)

  Determine whether Σₙ₌₁^∞ sin²(n)/n² converges.

  Since 0 ≤ sin²(n) ≤ 1, we have 0 ≤ sin²(n)/n² ≤ 1/n². Since Σ 1/n²
  converges, comparison gives convergence. ✓

EXAMPLE 25.25 (LOGARITHMIC TERMS)

  Determine whether Σₙ₌₁^∞ ln n/n² converges.

  For large n, ln n < n^(1/2) (for n ≥ 1, ln n grows slower than any
  power). So ln n/n² < n^(1/2)/n² = 1/n^(3/2). Since p = 3/2 > 1,
  Σ 1/n^(3/2) converges, so Σ ln n/n² converges. ✓

EXAMPLE 25.26 (LOGARITHMIC TERMS, DIVERGENCE)

  Determine whether Σₙ₌₁^∞ ln n/n converges.

  For n ≥ 3, ln n > 1, so ln n/n > 1/n. Since Σ 1/n diverges, comparison
  gives divergence. ✓

EXAMPLE 25.27 (SQUARE ROOTS IN DENOMINATOR)

  Determine whether Σₙ₌₁^∞ 1/(n√n) converges.

  This is 1/n^(3/2), a p-series with p = 3/2 > 1, so it converges. ✓

EXAMPLE 25.28 (EXPONENTIAL VERSUS POLYNOMIAL)

  Determine whether Σₙ₌₁^∞ n²/eⁿ converges.

  Ratio Test: aₙ₊₁/aₙ = [(n+1)²/e^(n+1)] / [n²/eⁿ] = ((n+1)/n)² · 1/e →
  1/e < 1. Converges. ✓

EXAMPLE 25.29 (MIXED TERMS)

  Determine whether Σₙ₌₁^∞ 1/(n + n²) converges.

  For n ≥ 1, n + n² ≤ 2n², so 1/(n + n²) ≥ 1/(2n²). Wait: that gives a
  lower bound by a convergent series, which is inconclusive. Instead, since
  n + n² > n², we have 1/(n + n²) < 1/n². Since Σ 1/n² converges,
  comparison gives convergence. ✓

EXAMPLE 25.30 (FINDING THE RANGE OF CONVERGENCE)

  For what values of p does Σₙ₌₁^∞ 1/nᵖ converge?

  By the p-series criterion, the series converges exactly when p > 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (CALCULUS AND ANALYSIS)

  - The convergence theory of infinite series is built on positive-term
    series and the Monotone Convergence Theorem.
  - The p-series and geometric series are the reference families for all
    comparison tests.
  - The Integral Test connects series convergence with improper integrals,
    and the remainder estimate is the basis for numerical summation.
  - The Ratio and Root Tests extend to power series, where they determine the
    radius of convergence.
  - Absolute convergence: for positive-term series, convergence and absolute
    convergence coincide, and rearrangements preserve the sum.

PROBABILITY AND STATISTICS

  - Probability distributions with positive support: the total probability
    Σ P(X = k) = 1 is a convergent positive-term series.
  - The geometric distribution: Σ (1 − p)^(k−1) p = 1 (geometric series).
  - The Poisson distribution: Σ e^(−λ) λᵏ/k! = 1 (ratio test shows
    convergence).
  - Expected values: E[X] = Σ k P(X = k), a positive-term series for
    nonnegative random variables.
  - Tail sums: P(X > n) = Σ_{k>n} P(X = k), with the Integral Test providing
    bounds.

FINANCE AND ECONOMICS

  - Perpetuities: the present value is a convergent positive-term series.
  - Annuity valuations: finite or infinite sums of positive discounted cash
    flows.
  - Growth models: series of positive cash flows with polynomial or
    exponential decay.

PHYSICS AND ENGINEERING

  - Lattice sums and partition functions: positive-term series whose
    convergence determines whether the physical model is well-defined.
  - Error analysis: remainder estimates for truncated series (Section 20).
  - Signal processing: energy of a signal is Σ |xₙ|², a positive-term series;
    convergence corresponds to finite energy.

COMPUTER SCIENCE

  - Algorithm complexity: the total work in a recursive algorithm is often a
    positive-term series (e.g., the geometric series for divide-and-conquer
    recurrences).
  - Numerical methods: truncation error of series approximations is governed
    by the remainder estimates of Section 20.
  - Information theory: entropy sums are positive-term series, and
    convergence is required for well-defined entropy.

THE UNIFYING IDEA

  The series of positive terms is the setting in which convergence reduces to
  boundedness of the partial sums. This makes the theory both simpler and
  more powerful: every comparison test, the Integral Test, and the Ratio and
  Root Tests are ways of deciding boundedness without computing the partial
  sums explicitly. The p-series and geometric series provide the benchmark
  families; the harmonic series shows that aₙ → 0 alone is not enough; and
  the integral remainder estimate turns the theory into a practical numerical
  tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ASSUMING aₙ → 0 IMPLIES CONVERGENCE.
     The harmonic series Σ 1/n has 1/n → 0 but diverges. The nth-term test
     is necessary but not sufficient. Always follow up with a real
     convergence test.

  2. FORGETTING TO CHECK THE NTH-TERM TEST FIRST.
     Many divergent series fail because aₙ ↛ 0. Checking this first often
     saves work. If the terms do not tend to 0, the series diverges
     immediately.

  3. APPLYING THE COMPARISON TEST IN THE WRONG DIRECTION.
     To prove convergence, you need a CONVERGENT UPPER bound (aₙ ≤ bₙ with
     Σ bₙ convergent). To prove divergence, you need a DIVERGENT LOWER bound
     (aₙ ≥ bₙ with Σ bₙ divergent). A convergent lower bound or a divergent
     upper bound tells you nothing.

  4. USING A COMPARISON THAT IS TOO LOOSE.
     For example, 1/(n² + n) < 1/n is true, but 1/n is divergent, so this
     comparison is inconclusive for convergence. A tighter comparison
     (1/(n² + n) < 1/n²) succeeds. Choose comparisons that match the true
     decay rate.

  5. FORGETTING TO VERIFY THE INEQUALITY FOR ALL LARGE n.
     The comparison aₙ ≤ bₙ must hold for all n ≥ N (for some fixed N). A
     comparison that holds only for a few small n is not valid. In practice,
     verify the inequality for n ≥ 1 or for n ≥ some explicit threshold.

  6. MISUSING THE LIMIT COMPARISON TEST WITH NONPOSITIVE TERMS.
     The LCT requires aₙ > 0 and bₙ > 0. It does not apply to alternating
     series or series with mixed signs.

  7. GETTING L = 0 OR L = ∞ IN THE LCT AND STOPPING.
     The standard LCT requires 0 < L < ∞. If L = 0 or L = ∞, the standard
     version is inconclusive (though extended versions exist: L = 0 with
     Σ bₙ convergent implies Σ aₙ convergent; L = ∞ with Σ bₙ divergent
     implies Σ aₙ divergent).

  8. MISIDENTIFYING THE p-SERIES THRESHOLD.
     The p-series converges iff p > 1. The boundary case p = 1 (harmonic
     series) diverges. Confusing p ≥ 1 with p > 1 is a common error.

  9. APPLYING THE INTEGRAL TEST WITHOUT CHECKING HYPOTHESES.
     The Integral Test requires f(x) to be positive, continuous, and
     decreasing on [1, ∞). If f is not decreasing (or not continuous, or not
     positive), the test does not apply. In particular, do not apply it to
     oscillating or sign-changing terms.

  10. ASSUMING THE INTEGRAL EQUALS THE SUM.
      The Integral Test gives a convergence verdict, not the value of the
      sum. For Σ 1/n², the sum is π²/6 ≈ 1.6449, while ∫₁^∞ dx/x² = 1.
      They differ by a bounded error (Section 20).

  11. APPLYING THE RATIO TEST TO SERIES WITH FACTORIALS WITHOUT SIMPLIFYING.
      The Ratio Test is designed for factorials, but the ratio must be
      simplified correctly: (n+1)!/n! = n+1, not (n+1)! without cancellation.
      Careless factorial algebra is a common source of errors.

  12. FORGETTING THE ABSOLUTE VALUE IN THE RATIO AND ROOT TESTS.
      For general series, the tests use |aₙ₊₁/aₙ| and |aₙ|^(1/n). For
      positive-term series, the absolute value is automatic, but for mixed
      series it is essential. Forgetting it can produce wrong verdicts.

  13. TREATING L = 1 AS CONVERGENCE OR DIVERGENCE.
      L = 1 is INCONCLUSIVE for both the Ratio Test and the Root Test. It
      does not imply either convergence or divergence. Use a different test
      (p-series, comparison, integral) in that case.

  14. CONFUSING THE RATIO TEST AND THE ROOT TEST.
      They are different tests with different domains of convenience. The
      Ratio Test is usually easier for factorials; the Root Test is usually
      easier for nth powers. They can give different L values on the same
      series (though both are valid), and both are inconclusive at L = 1.

  15. APPLYING TESTS TO SERIES WITH NEGATIVE TERMS.
      The Comparison, Limit Comparison, Integral, Ratio, and Root Tests are
      stated for positive terms (or with absolute values for the last two).
      Applying the Comparison Test to an alternating series is invalid.

  16. FORGETTING THAT CHANGING FINITELY MANY TERMS DOES NOT AFFECT
      CONVERGENCE.
      The convergence of Σ aₙ depends only on the tail (n ≥ N). Adding,
      removing, or modifying finitely many terms changes the sum (if the
      series converges) but never changes convergence itself. This is why
      tests can be applied "for large n."

  17. MISUSING THE DIRECT COMPARISON TEST WITH A DIVERGENT MAJORANT.
      If aₙ ≤ bₙ and Σ bₙ diverges, the comparison tells you nothing about
      Σ aₙ. It does not prove convergence or divergence. Only a CONVERGENT
      majorant proves convergence.

  18. MISUSING THE DIRECT COMPARISON TEST WITH A CONVERGENT MINORANT.
      If aₙ ≥ bₙ and Σ bₙ converges, the comparison tells you nothing about
      Σ aₙ. It does not prove convergence or divergence. Only a DIVERGENT
      minorant proves divergence.

  19. FORGETTING THAT THE SERIES OF POSITIVE TERMS IS AUTOMATICALLY
      ABSOLUTELY CONVERGENT.
      For positive terms, |aₙ| = aₙ, so convergence and absolute convergence
      coincide. There is no distinction between conditional and absolute
      convergence in this topic. (This is not true for mixed-sign series.)

  20. ASSUMING THAT A CONVERGENT SERIES MUST HAVE TERMS DECREASING TO 0
      MONOTONICALLY.
      The terms of a convergent positive-term series must tend to 0, but they
      need not decrease monotonically. For example, Σ (sin² n)/n² converges
      even though sin² n oscillates. The terms must tend to 0 sufficiently
      fast, but monotone decrease is not required.

  21. MISCOMPUTING THE LIMIT IN THE LCT BY IGNORING LOWER-ORDER TERMS.
      When computing lim aₙ/bₙ, divide numerator and denominator by the
      highest power of n appearing. Forgetting to divide both numerator and
      denominator consistently produces wrong limits.

  22. FORGETTING THE FINITELY MANY TERMS IN THE p-SERIES TEST.
      The p-series Σ 1/nᵖ is defined for n ≥ 1. If a series starts at n = 2
      or n = 0, the first term may differ (e.g., n = 0 gives 1/0, which is
      undefined), and the index must be adjusted. The convergence verdict is
      unaffected by finitely many terms, but the formula for the sum (if
      known) is affected.

  23. APPLYING THE INTEGRAL TEST TO A SERIES WITH A NON-INTEGER INDEX.
      The Integral Test requires aₙ = f(n) for integer n. If the series has
      terms like a_{2n} or a_{n²}, the index substitution must be handled
      carefully, and the test may not apply directly.

  24. ASSUMING THAT THE RATIO TEST ALWAYS WORKS.
      The Ratio Test is inconclusive when L = 1. Many important series
      (all p-series, including the harmonic series) have L = 1 and require a
      different test. Do not rely on the Ratio Test alone.

  25. FORGETTING THAT THE SERIES OF POSITIVE TERMS HAS NO CANCELLATION.
      When comparing partial sums or estimating remainders, do not subtract
      terms as if they might cancel. For positive-term series, all partial
      sums are increasing, and the tail R_N is positive and bounded by the
      integral estimate (Section 20).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Does Σₙ₌₁^∞ 1/n² converge?
     Solution: p-series with p = 2 > 1, so it converges. ✓

  2. Does Σₙ₌₁^∞ 1/n converge?
     Solution: p-series with p = 1, so it diverges (harmonic). ✓

  3. Does Σₙ₌₁^∞ 1/n^(1/2) converge?
     Solution: p-series with p = 1/2 < 1, so it diverges. ✓

  4. Does Σₙ₌₁^∞ 1/n³ converge?
     Solution: p = 3 > 1, converges. ✓

  5. Does Σₙ₌₁^∞ 1/2ⁿ converge?
     Solution: geometric with r = 1/2 < 1, converges, sum = 1. ✓

  6. Does Σₙ₌₁^∞ (3/2)ⁿ converge?
     Solution: geometric with r = 3/2 > 1, diverges. ✓

  7. Does Σₙ₌₁^∞ 1/(n² + 1) converge?
     Solution: 1/(n² + 1) < 1/n², and Σ 1/n² converges, so it converges by
     comparison. ✓

  8. Does Σₙ₌₁^∞ 1/(n + 1) converge?
     Solution: 1/(n + 1) ≥ 1/(2n) for n ≥ 1, and Σ 1/(2n) diverges, so it
     diverges by comparison. ✓

  9. Does Σₙ₌₁^∞ 1/(√n + 1) converge?
     Solution: 1/(√n + 1) ≥ 1/(2√n), and Σ 1/(2√n) diverges, so it
     diverges. ✓

  10. Does Σₙ₌₁^∞ (3n + 2)/(n³ + 1) converge?
      Solution: LCT with bₙ = 1/n² gives L = 3, so same behavior; Σ 1/n²
      converges, so the series converges. ✓

  11. Does Σₙ₌₁^∞ (2n + 1)/(n² + 3) converge?
      Solution: LCT with bₙ = 1/n gives L = 2, so same behavior; Σ 1/n
      diverges, so the series diverges. ✓

  12. Does Σₙ₌₁^∞ n/(n² + 1) converge?
      Solution: LCT with bₙ = 1/n gives L = 1, so same behavior; Σ 1/n
      diverges, so the series diverges. ✓

  13. Does Σₙ₌₁^∞ n/(n³ + 1) converge?
      Solution: LCT with bₙ = 1/n² gives L = 1, so same behavior; Σ 1/n²
      converges, so the series converges. ✓

  14. Does Σₙ₌₁^∞ 1/(2ⁿ + n) converge?
      Solution: 1/(2ⁿ + n) < 1/2ⁿ, and Σ 1/2ⁿ converges, so it converges. ✓

  15. Does Σₙ₌₁^∞ n²/2ⁿ converge?
      Solution: Ratio Test gives L = 1/2 < 1, so it converges. ✓

  16. Does Σₙ₌₁^∞ 2ⁿ/n! converge?
      Solution: Ratio Test gives L = 0 < 1, so it converges. ✓

  17. Does Σₙ₌₁^∞ n!/nⁿ converge?
      Solution: Ratio Test gives L = 1/e < 1, so it converges. ✓

  18. Does Σₙ₌₁^∞ n!/2ⁿ converge?
      Solution: Ratio Test gives L = ∞ > 1, so it diverges. ✓

  19. Does Σₙ₌₁^∞ (1/(2n))ⁿ converge?
      Solution: Root Test gives L = 0 < 1, so it converges. ✓

  20. Does Σₙ₌₁^∞ (3/2)ⁿ converge?
      Solution: Root Test gives L = 3/2 > 1, so it diverges. ✓

  21. Does Σₙ₌₁^∞ (n/(2n + 1))ⁿ converge?
      Solution: Root Test gives L = 1/2 < 1, so it converges. ✓

  22. Does Σₙ₌₁^∞ (1 + 1/n)^(n²) converge?
      Solution: Root Test gives L = e > 1, so it diverges. ✓

  23. Does Σₙ₌₁^∞ 1/n² converge by the Integral Test?
      Solution: ∫₁^∞ dx/x² = 1, finite, so it converges. ✓

  24. Does Σₙ₌₁^∞ 1/n converge by the Integral Test?
      Solution: ∫₁^∞ dx/x = ∞, so it diverges. ✓

  25. Does Σₙ₌₂^∞ 1/(n ln n) converge?
      Solution: ∫₂^∞ dx/(x ln x) = ∞, so it diverges. ✓

  26. Does Σₙ₌₂^∞ 1/(n (ln n)²) converge?
      Solution: ∫₂^∞ dx/(x (ln x)²) = 1/ln 2, finite, so it converges. ✓

  27. Does Σₙ₌₁^∞ (2n + 1)/(3n − 1) converge?
      Solution: nth-term test: (2n + 1)/(3n − 1) → 2/3 ≠ 0, so it diverges. ✓

  28. Does Σₙ₌₁^∞ (1 + 1/n)ⁿ converge?
      Solution: nth-term test: (1 + 1/n)ⁿ → e ≠ 0, so it diverges. ✓

  29. Does Σₙ₌₁^∞ sin²(n)/n² converge?
      Solution: 0 ≤ sin²(n)/n² ≤ 1/n², and Σ 1/n² converges, so it
      converges. ✓

  30. Does Σₙ₌₁^∞ ln n/n² converge?
      Solution: ln n < n^(1/2) for large n, so ln n/n² < 1/n^(3/2), and
      Σ 1/n^(3/2) converges, so it converges. ✓

  31. Does Σₙ₌₁^∞ ln n/n converge?
      Solution: ln n > 1 for n ≥ 3, so ln n/n > 1/n, and Σ 1/n diverges, so
      it diverges. ✓

  32. Does Σₙ₌₁^∞ 1/(n√n) converge?
      Solution: 1/(n√n) = 1/n^(3/2), p = 3/2 > 1, converges. ✓

  33. Does Σₙ₌₁^∞ n²/eⁿ converge?
      Solution: Ratio Test gives L = 1/e < 1, converges. ✓

  34. Does Σₙ₌₁^∞ 1/(n + n²) converge?
      Solution: 1/(n + n²) < 1/n², and Σ 1/n² converges, so it converges. ✓

  35. Does Σₙ₌₁^∞ 1/(n² − 1) (for n ≥ 2) converge?
      Solution: For n ≥ 2, n² − 1 ≥ n²/2, so 1/(n² − 1) ≤ 2/n², and
      Σ 2/n² converges, so it converges. ✓

  36. Does Σₙ₌₁^∞ 1/(n² + n) converge?
      Solution: 1/(n² + n) < 1/n², and Σ 1/n² converges, so it converges. ✓

  37. Does Σₙ₌₁^∞ 1/(n² + n) have a telescoping sum?
      Solution: 1/(n(n+1)) = 1/n − 1/(n+1), so the partial sums telescope
      to 1 − 1/(N+1) → 1. So the sum is 1, consistent with convergence. ✓

  38. Does Σₙ₌₁^∞ n/(n² + 1) converge?
      Solution: LCT with bₙ = 1/n gives L = 1, and Σ 1/n diverges, so it
      diverges. ✓

  39. Does Σₙ₌₁^∞ (3n² + 2)/(n⁴ + 1) converge?
      Solution: Dominant terms give 3/n², so LCT with bₙ = 1/n² gives L = 3,
      and Σ 1/n² converges, so it converges. ✓

  40. Does Σₙ₌₁^∞ (n + 1)/(n³ + 2) converge?
      Solution: Dominant terms give 1/n², so LCT with bₙ = 1/n² gives L = 1,
      and Σ 1/n² converges, so it converges. ✓

  41. Does Σₙ₌₁^∞ 1/(n^(1/2) + n) converge?
      Solution: For large n, n^(1/2) dominates n? No: n dominates n^(1/2).
      So denominator ≈ n, and terms ≈ 1/n. LCT with bₙ = 1/n gives L = 1,
      so it diverges. ✓

  42. Does Σₙ₌₁^∞ 1/(n + 1/n) converge?
      Solution: For large n, n + 1/n ≈ n, so terms ≈ 1/n. LCT with bₙ = 1/n
      gives L = 1, so it diverges. ✓

  43. Does Σₙ₌₁^∞ 1/(n² − n + 1) converge?
      Solution: For large n, denominator ≈ n², so terms ≈ 1/n². LCT with
      bₙ = 1/n² gives L = 1, and Σ 1/n² converges, so it converges. ✓

  44. Does Σₙ₌₁^∞ (2ⁿ + 1)/(3ⁿ + 1) converge?
      Solution: Dominant terms give 2ⁿ/3ⁿ = (2/3)ⁿ, so LCT with
      bₙ = (2/3)ⁿ gives L = 1, and Σ (2/3)ⁿ converges (geometric, r = 2/3),
      so it converges. ✓

  45. Does Σₙ₌₁^∞ (n² + 1)/(2ⁿ) converge?
      Solution: Ratio Test: aₙ₊₁/aₙ → 1/2 < 1, converges. ✓

  46. Does Σₙ₌₁^∞ n/(n + 1) converge?
      Solution: nth-term test: n/(n + 1) → 1 ≠ 0, diverges. ✓

  47. Does Σₙ₌₁^∞ (n/(n + 1))ⁿ converge?
      Solution: Root Test: (aₙ)^(1/n) = n/(n + 1) → 1, so L = 1,
      inconclusive. But aₙ = (n/(n+1))ⁿ → 1/e ≠ 0 (by the limit definition
      of e), so the nth-term test gives divergence. ✓

  48. Does Σₙ₌₁^∞ 1/(n ln n ln ln n) converge?
      Solution: Integral Test: ∫ dx/(x ln x ln ln x) = ln(ln(ln x)) → ∞,
      so it diverges. ✓

  49. Does Σₙ₌₁^∞ 1/(n (ln n) (ln ln n)²) converge?
      Solution: Integral Test: ∫ dx/(x ln x (ln ln x)²) = −1/ln ln x, which
      tends to 0, so the integral converges; the series converges. ✓

  50. Does Σₙ₌₁^∞ 1/(n² + 1) have a sum that equals the integral?
      Solution: No. The integral ∫₁^∞ dx/(x² + 1) = π/4 ≈ 0.785, while the
      sum is approximately 1.0767. They differ by a bounded error (Section
      20). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POSITIVE-TERM SERIES

    Σₙ₌₁^∞ aₙ,    aₙ > 0

  PARTIAL SUM

    S_N = Σₙ₌₁^N aₙ

  INCREASING PARTIAL SUMS

    S_N₊₁ = S_N + a_N₊₁ > S_N

  CENTRAL THEOREM

    Σ aₙ converges  ⇔  {S_N} is bounded above

  EQUIVALENT FORM

    Σₙ₌₁^∞ aₙ = sup {S_N : N ≥ 1}    (when it converges)

  NECESSARY CONDITION (NTH-TERM TEST)

    Σ aₙ converges  ⇒  lim_{n→∞} aₙ = 0

  CONTRAPOSITIVE

    lim_{n→∞} aₙ ≠ 0  ⇒  Σ aₙ diverges

  HARMONIC SERIES

    Σₙ₌₁^∞ 1/n diverges    (even though 1/n → 0)

  p-SERIES

    Σₙ₌₁^∞ 1/nᵖ converges iff p > 1
    Σₙ₌₁^∞ 1/nᵖ diverges  iff p ≤ 1

  GEOMETRIC SERIES (POSITIVE TERMS)

    Σₙ₌₀^∞ a rⁿ converges iff 0 < r < 1, sum = a/(1 − r)
    Σₙ₌₀^∞ a rⁿ diverges  iff r ≥ 1

  DIRECT COMPARISON TEST

    0 ≤ aₙ ≤ bₙ and Σ bₙ converges  ⇒  Σ aₙ converges
    0 ≤ aₙ ≤ bₙ and Σ aₙ diverges   ⇒  Σ bₙ diverges

  LIMIT COMPARISON TEST

    aₙ > 0, bₙ > 0, L = lim_{n→∞} aₙ/bₙ, 0 < L < ∞
    ⇒  Σ aₙ and Σ bₙ have the same behavior

  INTEGRAL TEST

    aₙ = f(n), f positive, continuous, decreasing on [1, ∞)
    Σ aₙ converges  ⇔  ∫₁^∞ f(x) dx converges

  INTEGRAL REMAINDER ESTIMATE

    ∫_(N+1)^∞ f(x) dx ≤ R_N ≤ ∫_N^∞ f(x) dx

  RATIO TEST

    L = lim_{n→∞} aₙ₊₁/aₙ
    L < 1 → converges;  L > 1 → diverges;  L = 1 → inconclusive

  ROOT TEST

    L = lim_{n→∞} (aₙ)^(1/n)
    L < 1 → converges;  L > 1 → diverges;  L = 1 → inconclusive

  ABSOLUTE CONVERGENCE

    For aₙ > 0, convergence and absolute convergence coincide

  THE CONVERGENCE FLOWCHART

    1. Does aₙ → 0?  If not, DIVERGES.
    2. Is it a geometric series?  Check r.
    3. Is it a p-series?  Check p.
    4. Can you compare to a geometric or p-series?
    5. Does the LCT give 0 < L < ∞ against a reference series?
    6. Does the Integral Test apply?
    7. Do the Ratio or Root Test give L < 1 or L > 1?
    8. If all else fails, use more advanced tests (beyond this topic).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central idea of a series of positive terms is that every term adds
something positive to the partial sum:

  S_N = a₁ + a₂ + … + a_N.

Therefore:

  S₁ < S₂ < S₃ < S₄ < ….

The partial sums form an increasing sequence.

So the entire question of convergence becomes a question of boundedness:

  aₙ > 0
    ↓
  S_N is increasing
    ↓
  If S_N is bounded above
    ↓
  S_N converges
    ↓
  Σ aₙ converges

But if the partial sums are not bounded above:

  Σ aₙ diverges (to +∞).

THE MOST IMPORTANT LESSON

  For positive-term series, convergence is determined by whether the
  increasing partial sums remain bounded.

WHY THIS MATTERS

  This is exactly why the convergence tests are so important: they give us
  practical ways to determine whether those partial sums stay bounded without
  having to calculate them directly.

THE TOOLKIT

  1. Nth-term test: if aₙ ↛ 0, the series diverges (necessary condition only).
  2. p-series: Σ 1/nᵖ converges iff p > 1.
  3. Geometric series: Σ rⁿ converges iff |r| < 1.
  4. Direct Comparison Test: compare termwise with a known series.
  5. Limit Comparison Test: compare the ratio of terms with a known series.
  6. Integral Test: compare with an improper integral.
  7. Ratio Test: useful for factorials, powers, and exponentials.
  8. Root Test: useful for nth powers.

THE CANONICAL EXAMPLES

  Σ 1/n diverges (harmonic, p = 1).
  Σ 1/n² converges (p = 2 > 1).
  Σ 1/√n diverges (p = 1/2 < 1).
  Σ 1/2ⁿ = 1 (geometric, r = 1/2 < 1).
  Σ 1/(n² + 1) converges (comparison with 1/n²).
  Σ 1/(√n + 1) diverges (comparison with 1/√n).
  Σ (3n + 2)/(n³ + 1) converges (LCT with 1/n²).

EASY WAY TO REMEMBER

  Positive-term series have increasing partial sums. They converge if and
  only if the partial sums are bounded above. Use the nth-term test first to
  rule out obvious divergence, then use comparison tests, p-series, the
  integral test, or the ratio and root tests to determine boundedness. The
  terms must approach zero, but that alone is not enough they must approach
  zero sufficiently fast.

THE BIG IDEA

  The series of positive terms is the conceptual backbone of the entire
  theory of infinite series. Because every term is positive, the partial
  sums are increasing, and the Monotone Convergence Theorem reduces the
  convergence question to a simple boundedness question. Every major test
  in Calculus 2 Comparison, Limit Comparison, Integral, Ratio, Root, and the
  p-series criterion is a practical method for deciding that boundedness
  without computing the partial sums directly. The harmonic series and the
  p-series show that the rate of decay of the terms is what ultimately
  matters: aₙ → 0 is necessary, but the series converges only when the terms
  decay fast enough. Mastering positive-term series is the gateway to the
  general theory of infinite series, to power series, and to the many
  applications of series in probability, finance, physics, and computer
  science.
`,
  examples: [
    "Σ 1/n diverges (harmonic series, p = 1)",
    "Σ 1/n² converges (p-series, p = 2 > 1)",
    "Σ 1/n³ converges (p-series, p = 3 > 1)",
    "Σ 1/√n diverges (p = 1/2 < 1)",
    "Σ 1/n^(2/3) diverges (p = 2/3 < 1)",
    "Σ 1/n^(3/2) converges (p = 3/2 > 1)",
    "Σ 1/2ⁿ = 1 (geometric, converges, r = 1/2)",
    "Σ (3/2)ⁿ diverges (geometric, r = 3/2 > 1)",
    "Σ 1/(n² + 1) converges (comparison with 1/n²)",
    "Σ 1/(n² + 3) converges (comparison with 1/n²)",
    "Σ 1/(n + 5) diverges (comparison with 1/(6n))",
    "Σ 1/(√n + 1) diverges (comparison with 1/(2√n))",
    "Σ 1/(n² + n) converges and equals 1 (telescoping)",
    "Σ 1/(2ⁿ + n) converges (comparison with 1/2ⁿ)",
    "Σ sin²(n)/n² converges (comparison with 1/n²)",
    "Σ ln n/n² converges (comparison with 1/n^(3/2))",
    "Σ ln n/n diverges (comparison with 1/n)",
    "Σ (3n + 2)/(n³ + 1) converges (LCT with 1/n², L = 3)",
    "Σ (2n + 1)/(n² + 3) diverges (LCT with 1/n, L = 2)",
    "Σ n/(n² + 1) diverges (LCT with 1/n, L = 1)",
    "Σ n/(n³ + 1) converges (LCT with 1/n², L = 1)",
    "Σ (3n² + 2)/(n⁴ + 1) converges (LCT with 1/n², L = 3)",
    "Σ (n + 1)/(n³ + 2) converges (LCT with 1/n², L = 1)",
    "Σ 1/(n + 1/n) diverges (LCT with 1/n, L = 1)",
    "Σ (2ⁿ + 1)/(3ⁿ + 1) converges (LCT with (2/3)ⁿ, L = 1)",
    "Σ 1/(n² + 1) converges by Integral Test (integral = π/4)",
    "Σ 1/n diverges by Integral Test (integral = ∞)",
    "Σ 1/(n + 2) diverges by Integral Test",
    "Σ 1/(n ln n) diverges by Integral Test (integral = ∞)",
    "Σ 1/(n (ln n)²) converges by Integral Test (integral = 1/ln 2)",
    "Σ n²/2ⁿ converges by Ratio Test (L = 1/2)",
    "Σ 2ⁿ/n! converges by Ratio Test (L = 0)",
    "Σ n!/nⁿ converges by Ratio Test (L = 1/e)",
    "Σ n!/2ⁿ diverges by Ratio Test (L = ∞)",
    "Σ 3ⁿ/n² diverges by Ratio Test (L = 3)",
    "Σ n²/eⁿ converges by Ratio Test (L = 1/e)",
    "Σ (n/(2n + 1))ⁿ converges by Root Test (L = 1/2)",
    "Σ (1/(2n))ⁿ converges by Root Test (L = 0)",
    "Σ (1 + 1/n)^(n²) diverges by Root Test (L = e)",
    "Σ (n/(n + 1))^(n²) converges by Root Test (L = 1/e)",
    "Σ 1/n² is inconclusive by Ratio Test (L = 1) but converges",
    "Σ 1/n is inconclusive by Root Test (L = 1) but diverges",
    "Σ (2n + 1)/(3n − 1) diverges by nth-term test (limit = 2/3)",
    "Σ (1 + 1/n)ⁿ diverges by nth-term test (limit = e)",
    "Σ n/(n + 1) diverges by nth-term test (limit = 1)",
    "Positive terms → partial sums increasing",
    "Increasing + bounded above → convergent",
    "Σ aₙ converges ⇔ {S_N} is bounded above",
    "Σ aₙ = sup {S_N : N ≥ 1} when it converges",
    "aₙ → 0 is necessary but not sufficient for convergence",
    "For positive terms, convergence and absolute convergence coincide",
    "Integral remainder: ∫_(N+1)^∞ f ≤ R_N ≤ ∫_N^∞ f",
    "Changing finitely many terms does not affect convergence",
    "The tail (n ≥ N) determines convergence",
    "Comparison Test: convergent majorant proves convergence",
    "Comparison Test: divergent minorant proves divergence",
    "Limit Comparison Test: 0 < L < ∞ ⇒ same behavior",
    "Ratio Test and Root Test are both inconclusive at L = 1",
    "nth-term test can only prove divergence, never convergence",
  ],
};

export default topic;