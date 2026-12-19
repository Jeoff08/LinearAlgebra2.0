// filename: InfiniteSeries.ts

const topic = {
  id: "infinite-series",
  title: "Infinite Series",
  summary:
    "An expanded, self-contained guide to infinite series in calculus. It develops the definition via partial sums, convergence and divergence, the Cauchy criterion, the linearity properties of convergent series, the geometric series with its radius of convergence, the telescoping series, the nth-term (divergence) test with the crucial warning that aₙ → 0 is necessary but not sufficient, the harmonic series and its divergence, the p-series and its threshold at p = 1, the integral test, the direct and limit comparison tests, the ratio and root tests, the alternating series test with the alternating harmonic series, absolute versus conditional convergence, the rearrangement theorem of Riemann, the Cauchy condensation test, the connection to improper integrals and to power series, the classical exact sums, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
An infinite series is the sum of the terms of an infinite sequence. It is one
of the central topics of Calculus 2 because it makes precise the idea of
adding infinitely many numbers together and asks whether that infinite sum
approaches a finite value.

The key distinction:

  SEQUENCE = an ordered list of numbers,
             written  a₁, a₂, a₃, ...  and studied via  lim_{n→∞} aₙ.

  SERIES   = the SUM of the terms of a sequence,
             written  Σ aₙ = a₁ + a₂ + a₃ + ...  and studied via its
             PARTIAL SUMS  S_N = a₁ + a₂ + ... + a_N.

For example, the sequence

  1, 1/2, 1/4, 1/8, ...

is a list whose limit is 0; the corresponding series

  1 + 1/2 + 1/4 + 1/8 + ...

is a sum whose value is 2. The two questions "does the sequence tend to 0?"
and "does the series converge?" are DIFFERENT questions, and confusing them
is the single most common error in the subject (Section 8 and Section 24).

This guide develops the definition through partial sums, the convergence and
divergence criteria, the basic families (geometric, telescoping, harmonic,
p-series), the convergence tests (nth-term, comparison, limit comparison,
integral, ratio, root, alternating, Cauchy condensation), absolute and
conditional convergence, rearrangement, the classical exact sums, the
applications, the standard mistakes, a practice set, a quick-reference sheet,
and the big idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - sequences: the notation a₁, a₂, a₃, ..., the nth term aₙ, and the idea of
    the limit lim_{n→∞} aₙ;
  - the limits of the standard sequences: 1/n → 0, rⁿ → 0 iff |r| < 1,
    n!/nⁿ → 0, (1 + 1/n)ⁿ → e, ln(n)/n → 0, n^{1/n} → 1;
  - L'Hôpital's rule for limits of the form 0/0 or ∞/∞ (after passing from n to
    a continuous variable x);
  - the definite integral, the Fundamental Theorem of Calculus, and the
    improper integral ∫₁^∞ f(x) dx as the limit lim_{b→∞} ∫₁^b f(x) dx;
  - the algebra of finite sums: Σ_{n=1}^N (aₙ ± bₙ) = Σ aₙ ± Σ bₙ and
    Σ_{n=1}^N c aₙ = c Σ aₙ;
  - factorials and their basic growth properties: n! = n(n−1)(n−2)···1,
    with n! growing faster than any exponential aⁿ (a > 0);
  - the basic trigonometric and exponential functions and their Taylor
    expansions (as a motivating preview, not as a prerequisite);
  - the idea of a limit of a sequence of partial sums (the definition of
    series convergence).

The single most important prerequisite is a solid understanding of LIMITS OF
SEQUENCES, because the convergence of a series is defined as the convergence
of a particular sequence (its partial sums).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF AN INFINITE SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a sequence a₁, a₂, a₃, .... The infinite series associated
with it is the formal expression

  a₁ + a₂ + a₃ + a₄ + ...

written in sigma notation as

  Σ_{n=1}^∞ aₙ.

The symbol Σ means "sum"; the expression Σ_{n=1}^∞ aₙ means "add the terms aₙ
starting at n = 1 and continue indefinitely." The index variable n is a
DUMMY variable: Σ_{n=1}^∞ aₙ and Σ_{k=1}^∞ a_k are the same series.

TERMINOLOGY

  - The numbers a₁, a₂, a₃, ... are the TERMS of the series.
  - aₙ is the n-th TERM (or general term).
  - The series is often written with the index starting at 0, 1, 2, or any
    integer; the starting index does not change convergence, only the
    "missing" or "extra" finite number of terms (Section 12).

THE FORMAL DEFINITION (PARTIAL SUMS)

  The infinite series Σ_{n=1}^∞ aₙ is DEFINED to be the LIMIT of its sequence
  of partial sums, provided that limit exists:

    Σ_{n=1}^∞ aₙ  :=  lim_{N→∞} S_N,   where S_N = Σ_{n=1}^N aₙ.

  If the limit exists (as a finite number S), the series CONVERGES to S and
  we write Σ aₙ = S. If the limit does not exist (is ±∞ or oscillates), the
  series DIVERGES.

THE KEY POINT

  "Adding infinitely many terms" is NOT an operation that produces a number
  directly. It is a LIMIT of finite sums, and the limit is what decides
  convergence or divergence. The symbol ∞ in Σ_{n=1}^∞ is shorthand for this
  limiting process, not a number to be substituted.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY PARTIAL SUMS ARE THE HEART OF THE TOPIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We cannot literally add infinitely many terms one at a time. The resolution
of this difficulty is the PARTIAL SUM.

For the series Σ_{n=1}^∞ aₙ:

  - the first partial sum is  S₁ = a₁;
  - the second partial sum is  S₂ = a₁ + a₂;
  - the third partial sum is  S₃ = a₁ + a₂ + a₃;
  - in general,  S_N = a₁ + a₂ + ... + a_N = Σ_{n=1}^N aₙ.

The sequence {S_N} is an ordinary infinite sequence. The series Σ aₙ is then
studied by examining lim_{N→∞} S_N.

  - If lim_{N→∞} S_N = S (finite), the series CONVERGES to S and we write
    Σ_{n=1}^∞ aₙ = S.
  - If lim_{N→∞} S_N does not exist (infinite or oscillatory), the series
    DIVERGES.

THE RELATION BETWEEN TERMS AND PARTIAL SUMS

  The nth term is recovered from consecutive partial sums by

    aₙ = Sₙ − S_{n−1}   for  n ≥ 2,   and   a₁ = S₁.

  Conversely, the partial sums are the cumulative totals of the terms. This
  two-way relationship is used constantly in telescoping (Section 7) and in
  the Cauchy criterion (Section 9).

THE GEOMETRIC PICTURE

  Plot S₁, S₂, S₃, ... on a number line. If the points "pile up" at a finite
  value S, the series converges to S. If they run off to +∞, −∞, or oscillate
  between two values, the series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERGENCE AND DIVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION

  The series Σ_{n=1}^∞ aₙ CONVERGES if and only if there exists a finite real
  number S such that

    lim_{N→∞} S_N = S,   where S_N = Σ_{n=1}^N aₙ.

  In that case, the SUM of the series is S, and we write Σ_{n=1}^∞ aₙ = S.

  The series DIVERGES if the sequence of partial sums does not converge to a
  finite limit.

THREE POSSIBILITIES FOR A SERIES

  - CONVERGENT: the partial sums approach a finite limit S.
  - DIVERGENT TO ±∞: the partial sums grow without bound (to +∞ or −∞).
  - DIVERGENT BY OSCILLATION: the partial sums neither converge nor diverge
    to a single infinity; for example, the partial sums of
    1 − 1 + 1 − 1 + ... alternate between 0 and 1.

The first case is "convergent"; the latter two are both "divergent."

THE UNIQUENESS OF THE SUM

  If a series converges, its sum S is UNIQUE. (A sequence of partial sums has
  at most one limit.) This justifies the notation Σ aₙ = S as an equality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXAMPLES OF CONVERGENCE AND DIVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 4.1 (CONVERGENT GEOMETRIC SERIES)

  Consider 1 + 1/2 + 1/4 + 1/8 + ... = Σ_{n=0}^∞ (1/2)ⁿ.

  Partial sums:
    S₁ = 1
    S₂ = 1 + 1/2 = 3/2 = 1.5
    S₃ = 1 + 1/2 + 1/4 = 7/4 = 1.75
    S₄ = 1 + 1/2 + 1/4 + 1/8 = 15/8 = 1.875
    ...

  The partial sums are 1, 1.5, 1.75, 1.875, ... and converge to 2. Therefore
  Σ_{n=0}^∞ (1/2)ⁿ = 2 and the series converges. ✓

EXAMPLE 4.2 (DIVERGENT TO +∞)

  Consider 1 + 1 + 1 + 1 + ... = Σ_{n=1}^∞ 1.

  Partial sums: S_N = N.

  Since lim_{N→∞} N = +∞, the series DIVERGES (to +∞). ✓

EXAMPLE 4.3 (DIVERGENT BY OSCILLATION)

  Consider 1 − 1 + 1 − 1 + ... = Σ_{n=1}^∞ (−1)^{n−1}.

  Partial sums: S₁ = 1, S₂ = 0, S₃ = 1, S₄ = 0, ... oscillate between 1 and 0.

  lim_{N→∞} S_N does not exist. The series DIVERGES (by oscillation). ✓

EXAMPLE 4.4 (DIVERGENT HARMONIC SERIES)

  Consider 1 + 1/2 + 1/3 + 1/4 + ... = Σ_{n=1}^∞ 1/n.

  Partial sums grow without bound (Section 10), so the series DIVERGES,
  even though the terms tend to 0. ✓

EXAMPLE 4.5 (CONVERGENT p-SERIES)

  Consider 1 + 1/4 + 1/9 + 1/16 + ... = Σ_{n=1}^∞ 1/n².

  Partial sums converge (Section 11) to π²/6 ≈ 1.64493. The series CONVERGES. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The geometric series is the single most important special series. It has the
form

  Σ_{n=0}^∞ a rⁿ = a + a r + a r² + a r³ + ...

where a is the first term (a ≠ 0) and r is the common ratio (each term is r
times the previous one).

THE SUM FORMULA

  If |r| < 1, the geometric series converges and

    Σ_{n=0}^∞ a rⁿ = a / (1 − r).

  If |r| ≥ 1, the geometric series diverges.

PROOF OF THE SUM FORMULA (|r| < 1)

  Compute the partial sum directly:

    S_N = a + ar + ar² + ... + ar^{N−1}   (N terms, from n = 0 to N−1).

  Multiply by r:

    r S_N = ar + ar² + ... + ar^{N−1} + ar^N.

  Subtract:

    S_N − r S_N = a − ar^N
    S_N(1 − r) = a(1 − r^N)
    S_N = a(1 − r^N) / (1 − r)   (for r ≠ 1).

  Now take the limit N → ∞. If |r| < 1, then r^N → 0, so

    lim_{N→∞} S_N = a(1 − 0)/(1 − r) = a/(1 − r). ∎

  If |r| > 1, r^N → ±∞ and the partial sums diverge. If r = 1, S_N = N a
  diverges. If r = −1, S_N = a(1 − (−1)^N)/2 alternates between 0 and a,
  so the series diverges by oscillation. In every case |r| ≥ 1, the series
  diverges. ∎

WORKED EXAMPLE 5.1

  Evaluate Σ_{n=0}^∞ (1/2)ⁿ.

  a = 1, r = 1/2, |r| < 1. Sum = 1/(1 − 1/2) = 2. ✓

WORKED EXAMPLE 5.2

  Evaluate Σ_{n=0}^∞ 3·(2/3)ⁿ.

  a = 3, r = 2/3, |r| < 1. Sum = 3/(1 − 2/3) = 3/(1/3) = 9. ✓

WORKED EXAMPLE 5.3

  Evaluate Σ_{n=1}^∞ (1/3)ⁿ.

  First term (n = 1) is 1/3; ratio r = 1/3. Sum = (1/3)/(1 − 1/3) =
  (1/3)/(2/3) = 1/2. ✓

WORKED EXAMPLE 5.4 (REPEATING DECIMAL)

  Express the repeating decimal 0.7777... as a fraction using a geometric
  series.

    0.7777... = 7/10 + 7/100 + 7/1000 + ... = Σ_{n=1}^∞ 7·(1/10)ⁿ.

  a = 7/10, r = 1/10. Sum = (7/10)/(1 − 1/10) = (7/10)/(9/10) = 7/9. ✓

WORKED EXAMPLE 5.5 (DIVERGENT)

  Σ_{n=0}^∞ 2ⁿ = 1 + 2 + 4 + 8 + ... with r = 2, |r| > 1: DIVERGES. ✓

WORKED EXAMPLE 5.6 (DIVERGENT BY OSCILLATION)

  Σ_{n=0}^∞ (−1)ⁿ = 1 − 1 + 1 − 1 + ... with r = −1, |r| = 1: DIVERGES. ✓

WORKED EXAMPLE 5.7 (CONVERGENT, NEGATIVE RATIO)

  Σ_{n=0}^∞ (1/3)(−1/2)ⁿ = 1/3 − 1/6 + 1/12 − 1/24 + ...

  a = 1/3, r = −1/2, |r| = 1/2 < 1. Sum = (1/3)/(1 + 1/2) = (1/3)/(3/2)
  = 2/9. ✓

THE RULE OF THUMB

  For a geometric series: "|r| < 1 converges to a/(1 − r); |r| ≥ 1 diverges."
  This is the single most useful test in the topic, because every series whose
  terms are in geometric progression is decided immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SHIFTING THE INDEX AND LINEARITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SHIFTING THE INDEX

  Changing the starting index does not change convergence; it only removes or
  adds a finite number of terms, which changes the sum by a finite amount.

  For example, Σ_{n=1}^∞ (1/2)ⁿ and Σ_{n=0}^∞ (1/2)ⁿ differ only by the term
  n = 0 (which is 1):

    Σ_{n=0}^∞ (1/2)ⁿ = 1 + Σ_{n=1}^∞ (1/2)ⁿ = 1 + 1 = 2.

  In general, if you re-index by m = n + k, the series is the same sum
  (just with a different starting value); convergence is unchanged.

  CAUTION: shifting the index changes the FORMULA for the first term a and
  the ratio r in the geometric series. Always identify a as the ACTUAL first
  term of the sum as written.

LINEARITY

  If Σ aₙ converges to A and Σ bₙ converges to B, and c is a constant, then

    Σ (aₙ + bₙ) = A + B     (the sum of two convergent series converges),
    Σ (aₙ − bₙ) = A − B,
    Σ c aₙ = c A           (a constant multiple of a convergent series
                            converges).

  IMPORTANT: If one of the series diverges, linearity does NOT apply. In
  particular, "convergent + divergent = divergent" is usually true (if the
  convergent part is added termwise to the divergent part, the sum must still
  diverge, because otherwise subtracting the convergent part would make the
  divergent part converge, a contradiction).

  Also: you can split a convergent series into two convergent series, but you
  CANNOT split a divergent series into two divergent series with confidence
  (the sums might cancel see Section 18 on rearrangement, and the warning
  about ∞ − ∞).

THE SUBTRACTION TRAP (divergent minus divergent)

  Writing Σ (aₙ − bₙ) = Σ aₙ − Σ bₙ is only valid when BOTH Σ aₙ and Σ bₙ
  converge. For example, Σ (1 − 1) = Σ 0 = 0 converges, but if you "split"
  Σ 1 − Σ 1 you get ∞ − ∞, which is meaningless. Linearity is a statement
  about CONVERGENT series only.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. TELESCOPING SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A telescoping series is one in which consecutive terms cancel in the partial
sums, leaving only the first and last terms of the partial sum. It is one of
the few families whose sum can be computed EXACTLY by hand.

THE CLASSIC EXAMPLE

  Consider Σ_{n=1}^∞ (1/n − 1/(n + 1)).

  The partial sum is

    S_N = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ... + (1/N − 1/(N + 1)).

  Every interior term cancels with its neighbor:

    S_N = 1 − 1/(N + 1).

  Therefore

    lim_{N→∞} S_N = lim_{N→∞} (1 − 1/(N + 1)) = 1.

  So Σ_{n=1}^∞ (1/n − 1/(n + 1)) = 1. ✓

THE GENERAL TELESCOPING PATTERN

  If the n-th term is written as a difference  aₙ = bₙ − b_{n+1}, then the
  partial sum collapses:

    S_N = (b₁ − b₂) + (b₂ − b₃) + ... + (b_N − b_{N+1}) = b₁ − b_{N+1}.

  Therefore Σ_{n=1}^∞ aₙ converges if and only if lim_{N→∞} b_{N+1} exists,
  and then

    Σ_{n=1}^∞ aₙ = b₁ − lim_{N→∞} b_{N+1}.

  (When b_{N+1} → 0, the sum equals b₁; when b_{N+1} → L, the sum equals
  b₁ − L; when b_{N+1} diverges, the series diverges.)

WORKED EXAMPLE 7.1

  Σ_{n=1}^∞ (1/(n(n + 1))) use partial fractions:

    1/(n(n + 1)) = 1/n − 1/(n + 1).

  This is the telescoping example above; sum = 1. ✓

WORKED EXAMPLE 7.2

  Σ_{n=1}^∞ (1/(n(n + 1)(n + 2))) write as a telescoping difference.

    1/(n(n + 1)(n + 2)) = (1/2)[1/(n(n + 1)) − 1/((n + 1)(n + 2))].

  Let bₙ = (1/2)/(n(n + 1)). Then aₙ = bₙ − b_{n+1}. So

    S_N = b₁ − b_{N+1} = (1/2)(1/2) − (1/2)/((N + 1)(N + 2))
        = 1/4 − 1/(2(N + 1)(N + 2)).

  As N → ∞, the second term → 0, so the sum is 1/4. ✓

WORKED EXAMPLE 7.3 (DIVERGENT TELESCOPING)

  Σ_{n=1}^∞ ln((n + 1)/n) = Σ (ln(n + 1) − ln n).

  Partial sum: S_N = ln(N + 1) − ln 1 = ln(N + 1) → +∞.

  So the series DIVERGES (to +∞), even though it "looks telescoping." The
  telescoping form alone does not guarantee convergence; you must check the
  limit of b_{N+1}. ✓

WORKED EXAMPLE 7.4

  Σ_{n=2}^∞ 1/(n² − 1).

  Partial fractions: 1/(n² − 1) = 1/[(n − 1)(n + 1)] = (1/2)[1/(n − 1) −
  1/(n + 1)].

  Partial sum: S_N = (1/2)[(1 − 1/3) + (1/2 − 1/4) + (1/3 − 1/5) + ... + (1/
  (N − 1) − 1/(N + 1))]

  Most terms cancel; what remains is (1/2)[1 + 1/2 − 1/N − 1/(N + 1)].

  As N → ∞, this becomes (1/2)(1 + 1/2) = 3/4. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE nth-TERM TEST (DIVERGENCE TEST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  If Σ_{n=1}^∞ aₙ converges, then necessarily

    lim_{n→∞} aₙ = 0.

  Equivalently (contrapositive): if lim_{n→∞} aₙ ≠ 0, or the limit does not
  exist, then Σ aₙ DIVERGES.

  This is the nth-term test, or divergence test. It is a NECESSARY condition
  for convergence, not a sufficient one.

PROOF

  Suppose Σ aₙ converges to S. Then S_N → S and S_{N−1} → S as N → ∞. Since
  a_N = S_N − S_{N−1},

    lim_{N→∞} a_N = lim_{N→∞} (S_N − S_{N−1}) = S − S = 0. ∎

THE PRACTICAL USE

  Before applying any other test, check whether the terms go to zero. If not,
  the series diverges IMMEDIATELY. This saves enormous effort.

  Examples of immediate divergence by the nth-term test:

  - Σ n/(n + 1): limit of terms is 1 ≠ 0 → DIVERGES.
  - Σ n²/(n² + 1): limit of terms is 1 ≠ 0 → DIVERGES.
  - Σ (−1)ⁿ: limit of terms does not exist → DIVERGES.
  - Σ cos(nπ): terms are ±1, limit does not exist → DIVERGES.
  - Σ sin(nπ/2): terms cycle 1, 0, −1, 0, ... limit does not exist →
    DIVERGES.
  - Σ n: terms → ∞ → DIVERGES.
  - Σ (1 + 1/n)ⁿ: terms → e ≠ 0 → DIVERGES.

THE CRUCIAL WARNING

  The CONVERSE is FALSE: aₙ → 0 does NOT imply Σ aₙ converges.

  COUNTEREXAMPLE: the harmonic series Σ 1/n has 1/n → 0 but DIVERGES
  (Section 10).

  Other counterexamples: Σ 1/√n, Σ 1/(n ln n), Σ 1/n all have terms tending
  to 0 but all diverge.

  So "terms go to zero" is only the first check; if it passes, you need a
  genuine convergence test (Sections 11–17). If it fails, you are done: the
  series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE CAUCHY CRITERION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Cauchy criterion is the rigorous necessary-and-sufficient condition for
convergence. It is the theoretical backbone behind every test.

THE STATEMENT

  The series Σ_{n=1}^∞ aₙ converges if and only if, for every ε > 0, there
  exists an integer N such that for all m > n ≥ N,

    |a_{n+1} + a_{n+2} + ... + a_m| < ε.

  Equivalently: the sequence of partial sums {S_N} is a CAUCHY sequence:
  for every ε > 0 there is N with |S_m − S_n| < ε whenever m, n ≥ N.

THE MEANING

  Convergence means that the "tail" of the series can be made arbitrarily
  small by starting far enough out. In Cauchy's form, "starting far out"
  means m, n ≥ N; the difference S_m − S_n is the sum of the block
  a_{n+1} + ... + a_m, which must be small for all such blocks.

THE USES

  - The Cauchy criterion is used to PROVE the convergence tests (comparison,
    ratio, root, alternating, integral).
  - It is the basis for the definition of a complete metric space: ℝ is
    complete precisely because every Cauchy sequence of real numbers
    converges.
  - It gives the rigorous statement of the "tail-small" intuition without
    needing to know the sum in advance.

A QUICK CONSEQUENCE (the nth-term test again)

  Apply the Cauchy criterion with m = n + 1: |a_{n+1}| < ε for n ≥ N. That is,
  aₙ → 0. This recovers the nth-term test as a special case. ✓

THE ORDER OF QUANTIFIERS

  "For every ε > 0, there EXISTS N such that for ALL m > n ≥ N, |S_m − S_n| < ε."

  The order is crucial: N depends on ε, but the inequality must hold for ALL
  pairs m, n beyond N simultaneously. This uniform-in-m-and-n requirement is
  what distinguishes Cauchy convergence from a mere limit of the terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE HARMONIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The harmonic series is

  Σ_{n=1}^∞ 1/n = 1 + 1/2 + 1/3 + 1/4 + 1/5 + ...

THE RESULT

  The harmonic series DIVERGES, even though its terms 1/n → 0.

PROOF (Oresme's grouping argument, 14th century)

  Group the terms in blocks of length 2^k, after the first term:

    S = 1 + 1/2 + (1/3 + 1/4) + (1/5 + 1/6 + 1/7 + 1/8) + ...

  Each block has 2^k terms, and each term in the block is at least the last
  term of the block, which is 1/2^{k+1}. So each block sums to at least

    2^k · 1/2^{k+1} = 1/2.

  There are infinitely many blocks, each contributing at least 1/2, so the
  partial sums grow without bound. More precisely,

    S_{2^m} ≥ 1 + m/2 → ∞   as m → ∞.

  Therefore the harmonic series DIVERGES (to +∞). ∎

PROOF (via the integral test)

  The function f(x) = 1/x is positive, continuous, and decreasing on [1, ∞).
  The improper integral ∫₁^∞ (1/x) dx = lim_{b→∞} ln b = +∞ diverges. By the
  integral test (Section 13), the harmonic series diverges. ∎

THE LESSON

  Terms going to zero is NECESSARY but NOT SUFFICIENT for convergence. The
  harmonic series is the canonical counterexample to the false converse of the
  nth-term test, and it is the most important single example in the topic.

THE GROWTH OF THE PARTIAL SUMS

  The partial sums of the harmonic series grow like ln N: S_N ≈ ln N + γ,
  where γ ≈ 0.5772156649... is the Euler–Mascheroni constant. To reach a
  partial sum of 10 you need about 12,367 terms; to reach 100 you need about
  e^{100} terms. The divergence is REAL but unbelievably slow.

THE ALTERNATING HARMONIC SERIES

  Σ_{n=1}^∞ (−1)^{n−1}/n = 1 − 1/2 + 1/3 − 1/4 + ... CONVERGES (to ln 2).
  The sign alternation is what "rescues" convergence see the alternating
  series test (Section 15). This is a striking contrast: the positive harmonic
  series diverges, the alternating one converges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE p-SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The p-series is

  Σ_{n=1}^∞ 1/nᵖ   (p a real constant).

THE RULE

  The p-series converges if p > 1.
  The p-series diverges if p ≤ 1.

THE THRESHOLD

  The critical exponent is p = 1 (the harmonic series). Just above 1 the
  series converges; at or below 1 it diverges. The behavior is SHARP:

    p = 1.01   converges (slowly),
    p = 1      diverges (harmonic),
    p = 0.99   diverges,
    p = 1/2    diverges,
    p = −1     diverges (terms grow).

EXAMPLES

  Σ 1/n²:   p = 2 > 1   → CONVERGES (to π²/6).
  Σ 1/n³:   p = 3 > 1   → CONVERGES (to ζ(3) ≈ 1.2020569, Apéry's constant).
  Σ 1/n⁴:   p = 4 > 1   → CONVERGES (to π⁴/90).
  Σ 1/√n:   p = 1/2 ≤ 1 → DIVERGES.
  Σ 1/n:    p = 1 ≤ 1   → DIVERGES (harmonic).
  Σ 1/n^{1.5}: p = 3/2 > 1 → CONVERGES.
  Σ 1/n^{2/3}: p = 2/3 ≤ 1 → DIVERGES.
  Σ 1:      p = 0 ≤ 1   → DIVERGES.
  Σ n:      p = −1 ≤ 1  → DIVERGES.

PROOF (via the integral test)

  The function f(x) = 1/xᵖ is positive, continuous, and decreasing on [1, ∞).
  The improper integral test (Section 13) gives

    ∫₁^∞ x^{−p} dx converges iff p > 1.

  Therefore the p-series converges iff p > 1. ∎

THE IMPORTANCE

  The p-series is the benchmark against which other series are compared via
  the comparison and limit comparison tests (Sections 12 and 13). Whenever you
  need to decide the convergence of a series whose terms look like 1/nᵖ at
  infinity, the p-series test settles it immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE INTEGRAL TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  Let f be continuous, POSITIVE, and DECREASING on [1, ∞). Let aₙ = f(n) for
  n = 1, 2, 3, .... Then the series and the improper integral have the SAME
  convergence behavior:

    Σ_{n=1}^∞ aₙ CONVERGES   ⟺   ∫₁^∞ f(x) dx CONVERGES.

THE IDEA

  Because f is decreasing, the rectangles of width 1 and height f(n) sit
  ABOVE or BELOW the graph of f:

  - the right-endpoint rectangles (height f(n+1)) are UNDER the curve on
    [n, n+1];
  - the left-endpoint rectangles (height f(n)) are OVER the curve on [n, n+1].

  Hence

    ∫₁^∞ f(x) dx  ≤  Σ_{n=1}^∞ f(n)  ≤  f(1) + ∫₁^∞ f(x) dx

  (the left bound uses right-endpoint rectangles; the right bound uses
  left-endpoint rectangles). If the integral is finite, the series is
  bounded above and (since terms are positive and partial sums increasing)
  converges. If the integral is infinite, the series is unbounded above and
  diverges.

THE PRACTICAL PROCEDURE

  1. Identify a continuous, positive, decreasing f(x) with f(n) = aₙ.
  2. Compute ∫₁^∞ f(x) dx (as a limit).
  3. If the integral converges, the series converges; if it diverges, the
     series diverges.

THE VALUE IS NOT THE SUM

  The integral test tells only CONVERGENCE or DIVERGENCE; the value of the
  integral is NOT the sum of the series. For example:

    ∫₁^∞ 1/x² dx = 1,   but   Σ 1/n² = π²/6 ≈ 1.6449.

WORKED EXAMPLE 12.1

  Decide Σ_{n=1}^∞ 1/n².

  f(x) = 1/x² is positive, continuous, decreasing on [1, ∞). ∫₁^∞ 1/x² dx = 1
  converges. Hence the series CONVERGES. ✓

WORKED EXAMPLE 12.2

  Decide Σ_{n=1}^∞ 1/n (harmonic).

  f(x) = 1/x. ∫₁^∞ 1/x dx = ln(∞) diverges. Hence the series DIVERGES. ✓

WORKED EXAMPLE 12.3

  Decide Σ_{n=1}^∞ 1/n³.

  f(x) = 1/x³. ∫₁^∞ 1/x³ dx = 1/2 converges. Hence the series CONVERGES. ✓

WORKED EXAMPLE 12.4

  Decide Σ_{n=2}^∞ 1/(n ln n).

  f(x) = 1/(x ln x), positive, continuous, decreasing for x ≥ 2. Substitute
  u = ln x, du = dx/x: ∫₂^∞ dx/(x ln x) = ∫_{ln 2}^∞ du/u = lim (ln u)
  = +∞. DIVERGES. Hence the series DIVERGES. ✓

WORKED EXAMPLE 12.5

  Decide Σ_{n=2}^∞ 1/(n (ln n)²).

  ∫₂^∞ dx/(x (ln x)²) = ∫_{ln 2}^∞ du/u² = 1/ln 2 converges. Hence the series
  CONVERGES. ✓

WORKED EXAMPLE 12.6

  Decide Σ_{n=1}^∞ e^{−n}.

  f(x) = e^{−x}. ∫₁^∞ e^{−x} dx = e^{−1} converges. Hence the series
  CONVERGES. (The exact sum is a geometric series: e^{−1}/(1 − e^{−1}) =
  1/(e − 1).) ✓

THE SCOPE AND LIMITATIONS

  - The integral test applies only to POSITIVE, CONTINUOUS, DECREASING
    functions. If the terms change sign (alternating), the integral test does
    not apply directly (use the alternating series test instead).
  - The integral test is an IF AND ONLY IF test (for functions satisfying the
    hypotheses): it gives both convergence and divergence.
  - The hypotheses must be checked: continuity, positivity, and monotonicity
    on [1, ∞).

THE ERROR BOUND

  Under the same hypotheses, the truncation error satisfies

    ∫_{N+1}^∞ f(x) dx ≤ R_N := Σ_{n=N+1}^∞ aₙ ≤ ∫_N^∞ f(x) dx,

  where R_N is the tail after the N-th partial sum. This gives a rigorous
  bound on the error from truncating the series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE DIRECT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  Let Σ aₙ and Σ bₙ be series with NONNEGATIVE terms, and suppose

    0 ≤ aₙ ≤ bₙ   for all n ≥ N.

  Then:

    If Σ bₙ CONVERGES, then Σ aₙ CONVERGES (and Σ aₙ ≤ Σ bₙ).

    If Σ aₙ DIVERGES, then Σ bₙ DIVERGES.

THE INTUITION

  - The "smaller" series (aₙ) is bounded term-by-term by the "larger" one (bₙ).
    If the larger one has a finite sum, the smaller one is squeezed below it
    and must also converge.
  - If the smaller one is infinite, the larger one is even more infinite.

THE "FAVORABLE DIRECTIONS"

  - To PROVE CONVERGENCE of Σ aₙ: find a LARGER bₙ ≥ aₙ with Σ bₙ convergent.
  - To PROVE DIVERGENCE of Σ aₙ: find a SMALLER bₙ ≤ aₙ with Σ bₙ divergent.

  These are the two directions the comparison test allows. The other two do
  not work ("aₙ ≤ bₙ and Σ aₙ converges" says nothing about Σ bₙ; "aₙ ≤ bₙ and
  Σ bₙ diverges" says nothing about Σ aₙ).

THE POSITIVITY REQUIREMENT

  The comparison test requires 0 ≤ aₙ and 0 ≤ bₙ for all large n. If the
  series has negative terms, the comparison test does not apply directly; use
  absolute convergence (Section 17) or the alternating series test (Section
  15).

WORKED EXAMPLE 13.1

  Decide Σ_{n=1}^∞ 1/(n² + 1).

  For n ≥ 1: 0 < 1/(n² + 1) < 1/n². Since Σ 1/n² converges (p = 2 > 1),
  Σ 1/(n² + 1) CONVERGES by comparison. ✓

WORKED EXAMPLE 13.2

  Decide Σ_{n=1}^∞ 1/√(n³ + 1).

  For n ≥ 1: n³ + 1 > n³, so √(n³ + 1) > n^{3/2}, hence
  0 < 1/√(n³ + 1) < 1/n^{3/2}. Since Σ 1/n^{3/2} converges (p = 3/2 > 1),
  the series CONVERGES. ✓

WORKED EXAMPLE 13.3

  Decide Σ_{n=1}^∞ 1/(n − 1/2) (for n ≥ 1).

  For n ≥ 1: n − 1/2 < n, so 1/(n − 1/2) > 1/n > 0. Since Σ 1/n diverges,
  the larger series Σ 1/(n − 1/2) also DIVERGES. ✓

WORKED EXAMPLE 13.4

  Decide Σ_{n=1}^∞ sin²(n)/n².

  For all n: 0 ≤ sin²(n) ≤ 1, so 0 ≤ sin²(n)/n² ≤ 1/n². Since Σ 1/n²
  converges, the series CONVERGES. ✓

WORKED EXAMPLE 13.5

  Decide Σ_{n=1}^∞ 1/(n + √n).

  For n ≥ 1: n + √n ≤ n + n = 2n (for n ≥ 1, √n ≤ n), so
  1/(n + √n) ≥ 1/(2n) = (1/2)(1/n). Since Σ (1/2)(1/n) diverges (harmonic
  multiple), the series DIVERGES. ✓

WORKED EXAMPLE 13.6

  Decide Σ_{n=1}^∞ ln(n)/n².

  For n ≥ 2: ln n ≤ n^{1/2} (since ln n grows slower than any power), so
  0 ≤ ln(n)/n² ≤ n^{1/2}/n² = 1/n^{3/2}. Since Σ 1/n^{3/2} converges, the
  series CONVERGES. ✓ (In fact, the exact sum is ζ'(−1) related; the point
  is just convergence.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE LIMIT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  Let Σ aₙ and Σ bₙ be series with POSITIVE terms (aₙ > 0, bₙ > 0 for all
  large n). Suppose

    L := lim_{n→∞} (aₙ / bₙ)

  exists (as a finite number or as +∞).

  Then:

    If 0 < L < ∞:  Σ aₙ and Σ bₙ have the SAME convergence behavior
                   (both converge or both diverge).

    If L = 0:      if Σ bₙ converges, then Σ aₙ converges.

    If L = ∞:      if Σ bₙ diverges, then Σ aₙ diverges.

THE PRACTICAL VERSION (0 < L < ∞)

  Choose a comparison series Σ bₙ whose convergence is already known (usually
  a p-series Σ 1/nᵖ or a geometric series). If aₙ/bₙ tends to a POSITIVE
  FINITE limit, the two series behave identically.

THE PROCEDURE

  1. Identify the dominant behavior of aₙ as n → ∞ (the "shape" of the term
     for large n).
  2. Choose bₙ = 1/nᵖ with p matching the dominant power of n, or a geometric
     series if aₙ has exponential behavior.
  3. Compute L = lim (aₙ/bₙ).
  4. If 0 < L < ∞, apply the known test to Σ bₙ.

WORKED EXAMPLE 14.1

  Decide Σ_{n=1}^∞ 1/(n² + 1).

  Dominant behavior: 1/(n² + 1) ~ 1/n². Choose bₙ = 1/n².

    L = lim_{n→∞} [1/(n² + 1)]/[1/n²] = lim n²/(n² + 1) = 1.

  0 < 1 < ∞, so the series behaves like Σ 1/n², which CONVERGES. ✓

WORKED EXAMPLE 14.2

  Decide Σ_{n=1}^∞ (n + 1)/(n³ + 1).

  At infinity, (n + 1)/(n³ + 1) ~ n/n³ = 1/n². Choose bₙ = 1/n².

    L = lim [(n + 1)/(n³ + 1)] · n² = lim (n³ + n²)/(n³ + 1) = 1.

  0 < 1 < ∞, so the series behaves like Σ 1/n², which CONVERGES. ✓

WORKED EXAMPLE 14.3

  Decide Σ_{n=1}^∞ 1/(n + √n).

  At infinity, √n << n, so 1/(n + √n) ~ 1/n. Choose bₙ = 1/n.

    L = lim n/(n + √n) = lim 1/(1 + 1/√n) = 1.

  0 < 1 < ∞, so the series behaves like the harmonic series, which DIVERGES. ✓

WORKED EXAMPLE 14.4

  Decide Σ_{n=1}^∞ sin(1/n).

  For small u, sin u ≈ u, so sin(1/n) ≈ 1/n. Choose bₙ = 1/n.

    L = lim_{n→∞} sin(1/n)/(1/n) = 1.

  0 < 1 < ∞, so the series behaves like Σ 1/n, which DIVERGES. ✓

WORKED EXAMPLE 14.5

  Decide Σ_{n=1}^∞ (1 − cos(1/n)).

  For small u, 1 − cos u ≈ u²/2, so 1 − cos(1/n) ≈ 1/(2n²). Choose
  bₙ = 1/n².

    L = lim [1 − cos(1/n)]/[1/n²] = 1/2.

  0 < 1/2 < ∞, so the series behaves like Σ 1/n², which CONVERGES. ✓

WORKED EXAMPLE 14.6

  Decide Σ_{n=1}^∞ ln(1 + 1/n).

  For small u, ln(1 + u) ≈ u, so ln(1 + 1/n) ≈ 1/n. Choose bₙ = 1/n.

    L = lim ln(1 + 1/n)/(1/n) = 1.

  0 < 1 < ∞, so the series behaves like Σ 1/n, which DIVERGES. ✓

  (In fact, Σ ln(1 + 1/n) telescopes to +∞: ln(N + 1) → ∞.)

WORKED EXAMPLE 14.7

  Decide Σ_{n=1}^∞ 1/(n·2ⁿ).

  At infinity, 1/(n·2ⁿ) is much smaller than 1/n² or 1/nᵖ for any p; it
  decays exponentially. Choose bₙ = 1/2ⁿ.

    L = lim [1/(n·2ⁿ)]/(1/2ⁿ) = lim 1/n = 0.

  L = 0 and Σ 1/2ⁿ converges (geometric), so Σ 1/(n·2ⁿ) CONVERGES. ✓

WORKED EXAMPLE 14.8

  Decide Σ_{n=1}^∞ 1/√(n² + n).

  At infinity, √(n² + n) ~ n, so 1/√(n² + n) ~ 1/n. Choose bₙ = 1/n.

    L = lim n/√(n² + n) = lim 1/√(1 + 1/n) = 1.

  0 < 1 < ∞, so the series behaves like the harmonic series and DIVERGES. ✓

THE HEURISTIC

  The limit comparison test with bₙ = 1/nᵖ is used with the p matching the
  dominant power of n in aₙ. If aₙ ~ C/nᵖ with C > 0, then L = C ∈ (0, ∞),
  and the series converges iff p > 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE RATIO TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  For a series Σ aₙ, compute

    L := lim_{n→∞} |a_{n+1} / aₙ|.

  Then:

    If L < 1, the series CONVERGES ABSOLUTELY.
    If L > 1, the series DIVERGES.
    If L = 1, the test is INCONCLUSIVE (no conclusion).

THE USES

  The ratio test is especially effective when the terms contain factorials
  or exponentials, because factorials and exponentials simplify dramatically
  in the ratio a_{n+1}/aₙ.

WORKED EXAMPLE 15.1

  Decide Σ_{n=1}^∞ 1/n!.

    a_{n+1}/aₙ = [1/(n+1)!]/[1/n!] = n!/(n+1)! = 1/(n+1).

    L = lim 1/(n+1) = 0 < 1.

  The series CONVERGES (absolutely). ✓ (Its sum is e − 1.)

WORKED EXAMPLE 15.2

  Decide Σ_{n=0}^∞ xⁿ/n!.

    a_{n+1}/aₙ = [x^{n+1}/(n+1)!]/[xⁿ/n!] = x/(n+1).

    L = lim |x|/(n+1) = 0 < 1   for every x.

  The series CONVERGES for every real x. ✓ (This is the Taylor series for eˣ.)

WORKED EXAMPLE 15.3

  Decide Σ_{n=1}^∞ 1/n.

    a_{n+1}/aₙ = n/(n+1) → 1.

  L = 1, test INCONCLUSIVE. (The series diverges, but the ratio test cannot
  tell us; use the integral test or p-test.) ✓

WORKED EXAMPLE 15.4

  Decide Σ_{n=1}^∞ 1/n².

    a_{n+1}/aₙ = n²/(n+1)² → 1.

  L = 1, test INCONCLUSIVE. (The series converges, but the ratio test cannot
  tell us.) ✓

WORKED EXAMPLE 15.5

  Decide Σ_{n=1}^∞ 2ⁿ/n!.

    a_{n+1}/aₙ = [2^{n+1}/(n+1)!]/[2ⁿ/n!] = 2/(n+1) → 0.

  CONVERGES. ✓

WORKED EXAMPLE 15.6

  Decide Σ_{n=1}^∞ n!/nⁿ.

    a_{n+1}/aₙ = [(n+1)!/(n+1)^{n+1}]/[n!/nⁿ]
              = (n+1) · nⁿ/(n+1)^{n+1}
              = (n+1) · nⁿ/[(n+1) · (n+1)ⁿ]
              = nⁿ/(n+1)ⁿ
              = [n/(n+1)]ⁿ
              = 1/(1 + 1/n)ⁿ → 1/e.

  L = 1/e < 1, CONVERGES. ✓

WORKED EXAMPLE 15.7

  Decide Σ_{n=1}^∞ nⁿ/n!.

    a_{n+1}/aₙ = [(n+1)^{n+1}/(n+1)!]·[n!/nⁿ]
              = (n+1)^{n+1}/((n+1) · nⁿ)
              = (n+1)ⁿ/nⁿ
              = (1 + 1/n)ⁿ → e > 1.

  L = e > 1, DIVERGES. ✓

THE WARNING

  The ratio test is INCONCLUSIVE when L = 1, and this happens whenever the
  terms decay like a power of n (p-series, harmonic series, etc.). In that
  case, switch to the p-test, comparison test, or integral test. The ratio
  test is not a universal tool; its strength is factorials and exponentials.

THE PROOF SKETCH

  If L < 1, choose r with L < r < 1. For large n, |a_{n+1}/aₙ| ≤ r, so
  |a_{n+k}| ≤ r^k |aₙ|. The tail is dominated by a geometric series Σ r^k,
  which converges. If L > 1, choose r with 1 < r < L. For large n,
  |a_{n+1}/aₙ| ≥ r, so |aₙ| grows exponentially, hence does not tend to 0;
  by the nth-term test the series diverges. If L = 1, the test is
  inconclusive because both convergent and divergent examples exist with
  L = 1 (e.g., Σ 1/n² and Σ 1/n).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE ROOT TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  For a series Σ aₙ, compute

    L := lim_{n→∞} |aₙ|^{1/n} = lim_{n→∞} √[n]{|aₙ|}.

  Then:

    If L < 1, the series CONVERGES ABSOLUTELY.
    If L > 1, the series DIVERGES.
    If L = 1, the test is INCONCLUSIVE.

THE USES

  The root test is especially effective when the terms contain n-th powers
  of n or of expressions that can be simplified by taking n-th roots.

WORKED EXAMPLE 16.1

  Decide Σ_{n=1}^∞ (1/n)ⁿ.

    |aₙ|^{1/n} = (1/n) → 0 < 1.

  CONVERGES. ✓

WORKED EXAMPLE 16.2

  Decide Σ_{n=1}^∞ (2/n)ⁿ.

    |aₙ|^{1/n} = 2/n → 0 < 1.

  CONVERGES. ✓

WORKED EXAMPLE 16.3

  Decide Σ_{n=1}^∞ (n/2)ⁿ.

    |aₙ|^{1/n} = n/2 → ∞ > 1.

  DIVERGES. ✓

WORKED EXAMPLE 16.4

  Decide Σ_{n=1}^∞ (1 + 1/n)^{n²}.

    |aₙ|^{1/n} = (1 + 1/n)ⁿ → e > 1.

  DIVERGES. ✓

WORKED EXAMPLE 16.5

  Decide Σ_{n=1}^∞ (1 + 1/n)^{n} / n.

    |aₙ|^{1/n} = (1 + 1/n)/n^{1/n} → 1/1 = 1 (using n^{1/n} → 1).

  L = 1, INCONCLUSIVE. (Compare with the divergent harmonic series via limit
  comparison: terms ≈ e/n, so the series DIVERGES, but the root test does
  not tell us.) ✓

WORKED EXAMPLE 16.6

  Decide Σ_{n=1}^∞ xⁿ/n.

    |aₙ|^{1/n} = |x|/n^{1/n} → |x| (since n^{1/n} → 1).

  If |x| < 1: L < 1, CONVERGES.
  If |x| > 1: L > 1, DIVERGES.
  If |x| = 1: L = 1, INCONCLUSIVE (needs separate analysis).

  (This gives the radius of convergence of the power series Σ xⁿ/n: R = 1.)
  ✓

THE RATIO-ROOT COMPARISON

  Both tests give the same L in the cases where both are conclusive, but the
  root test is often stronger when the terms involve powers that depend on n
  in a nontrivial way. For example, for aₙ = (n/(n+1))^{n²}, the root test is
  straightforward ((n/(n+1))ⁿ → e^{−1} < 1, converges), while the ratio test
  is messier.

  In practice, for series with factorials use the ratio test; for series
  with n-th powers use the root test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. ALTERNATING SERIES AND THE ALTERNATING SERIES TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An alternating series has terms that change sign, typically in the form

  Σ_{n=1}^∞ (−1)^{n−1} bₙ = b₁ − b₂ + b₃ − b₄ + ...

  or

  Σ_{n=1}^∞ (−1)^{n} bₙ = −b₁ + b₂ − b₃ + b₄ + ...

where bₙ > 0 for all n.

THE ALTERNATING SERIES TEST (Leibniz Test)

  The alternating series Σ_{n=1}^∞ (−1)^{n−1} bₙ converges if:

    (1) bₙ > 0 for all n,
    (2) bₙ is DECREASING (b₁ ≥ b₂ ≥ b₃ ≥ ...), and
    (3) lim_{n→∞} bₙ = 0.

  Then the series converges.

THE PROOF SKETCH

  The partial sums split into two interleaved subsequences: the even partial
  sums S₂, S₄, S₆, ... increase (because each pair adds a positive
  difference b_{2k−1} − b_{2k} ≥ 0), while the odd partial sums S₁, S₃,
  S₅, ... decrease (because each pair adds a negative difference
  −(b_{2k} − b_{2k+1}) ≤ 0). Both subsequences are bounded (the even ones
  by S₁, the odd ones by S₂). By the monotone convergence theorem, both
  subsequences converge to the same limit. Hence the series converges. ∎

THE ERROR BOUND

  If the series converges to S and S_N is the N-th partial sum, then

    |S − S_N| ≤ b_{N+1}.

  The error is bounded by the first omitted term.

WORKED EXAMPLE 17.1

  Decide Σ_{n=1}^∞ (−1)^{n−1}/n = 1 − 1/2 + 1/3 − 1/4 + ...

  bₙ = 1/n: positive, decreasing, → 0. The alternating series test applies:
  CONVERGES. ✓ (Its sum is ln 2.)

WORKED EXAMPLE 17.2

  Decide Σ_{n=1}^∞ (−1)^{n−1}/n² = 1 − 1/4 + 1/9 − 1/16 + ...

  bₙ = 1/n²: positive, decreasing, → 0. CONVERGES. ✓ (In fact, this series
  converges absolutely, because Σ 1/n² converges see Section 18.)

WORKED EXAMPLE 17.3

  Decide Σ_{n=1}^∞ (−1)^{n−1} · n/(n + 1).

  bₙ = n/(n + 1) → 1 ≠ 0.

  The alternating series test does not apply (limit of bₙ is not 0). In fact,
  the terms do not go to 0 (they oscillate around ±1), so the series DIVERGES
  by the nth-term test. ✓

WORKED EXAMPLE 17.4

  Decide Σ_{n=1}^∞ (−1)^{n−1} / √n.

  bₙ = 1/√n: positive, decreasing, → 0. CONVERGES (conditionally). ✓

WORKED EXAMPLE 17.5

  Decide Σ_{n=1}^∞ (−1)^{n−1} · (n/(n + 1)).

  As in 17.3, terms do not go to 0; DIVERGES. ✓

THE HYPOTHESES MATTER

  The alternating series test requires ALL THREE conditions. In particular,
  it is NOT enough that the terms alternate and go to zero; the DECREASING
  hypothesis is essential.

  COUNTEREXAMPLE: consider an alternating series whose terms go to zero but
  are not monotonic. For example, arrange the alternating harmonic series in
  a non-monotonic order (taking more positive terms than negative ones in
  each block). The resulting series may diverge (Riemann's rearrangement
  theorem, Section 21). The point is that the Leibniz test's monotonicity
  hypothesis cannot be dropped.

THE LEIBNIZ ESTIMATE

  If the alternating series satisfies the Leibniz hypotheses and sums to S,
  then the N-th partial sum S_N approximates S with error at most b_{N+1}.
  This makes alternating series valuable for numerical computation: you can
  compute partial sums until b_{N+1} is below your tolerance, knowing the
  error is bounded by that term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. ABSOLUTE AND CONDITIONAL CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITIONS

  Σ aₙ converges ABSOLUTELY if Σ |aₙ| converges.

  Σ aₙ converges CONDITIONALLY if Σ aₙ converges but Σ |aₙ| diverges.

THE FUNDAMENTAL THEOREM

  If Σ |aₙ| converges, then Σ aₙ converges.

  ABSOLUTE CONVERGENCE ⟹ CONVERGENCE.

  The converse is FALSE: there are series that converge but whose absolute
  values diverge (conditional convergence).

PROOF SKETCH (absolute ⟹ convergent)

  Let f_n = max(aₙ, 0) ≥ 0 and g_n = max(−aₙ, 0) ≥ 0. Then 0 ≤ f_n ≤ |aₙ|
  and 0 ≤ g_n ≤ |aₙ|, and aₙ = f_n − g_n. If Σ |aₙ| converges, then by
  comparison both Σ f_n and Σ g_n converge, so Σ aₙ = Σ f_n − Σ g_n
  converges. ∎

THE PRACTICAL USE

  To show a series with mixed-sign terms converges:

  1. Consider Σ |aₙ| (a nonnegative series).
  2. If Σ |aₙ| converges (by comparison, ratio, root, p-test, integral
     test), then Σ aₙ converges absolutely, hence converges.
  3. If Σ |aₙ| diverges, you must handle Σ aₙ separately (alternating
     series test, Dirichlet's test, etc.).

WORKED EXAMPLE 18.1 (ABSOLUTE CONVERGENCE)

  Σ_{n=1}^∞ (−1)^{n−1}/n².

  |aₙ| = 1/n², and Σ 1/n² converges (p = 2). So the series converges
  ABSOLUTELY (hence converges). ✓

WORKED EXAMPLE 18.2 (CONDITIONAL CONVERGENCE)

  Σ_{n=1}^∞ (−1)^{n−1}/n.

  The series converges by the alternating series test (Section 17). But
  Σ |aₙ| = Σ 1/n diverges (harmonic series). So the series converges
  CONDITIONALLY. ✓

WORKED EXAMPLE 18.3

  Σ_{n=1}^∞ sin(n)/n².

  |aₙ| = |sin n|/n² ≤ 1/n². Since Σ 1/n² converges, Σ |aₙ| converges, so
  the series converges ABSOLUTELY. ✓

WORKED EXAMPLE 18.4

  Σ_{n=1}^∞ (−1)^n · (n/(n² + 1)).

  |aₙ| = n/(n² + 1) ~ 1/n, so Σ |aₙ| diverges (limit comparison with 1/n).
  But the series alternates; bₙ = n/(n² + 1) is eventually decreasing and
  → 0. By the alternating series test, the series CONVERGES. Hence it
  converges CONDITIONALLY. ✓

THE ROLE OF THE RATIO AND ROOT TESTS

  The ratio and root tests, when conclusive (L < 1), actually give ABSOLUTE
  convergence (the proofs use |aₙ|). When L > 1, they give divergence. When
  L = 1, they are inconclusive for both absolute and conditional convergence.

THE SIGNIFICANCE OF CONDITIONAL CONVERGENCE

  Conditionally convergent series are "fragile": their sum depends on the
  order of the terms (Riemann's rearrangement theorem, Section 21). Absolutely
  convergent series are "robust": any rearrangement gives the same sum
  (Dirichlet's theorem, Section 21).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE CAUCHY CONDENSATION TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  Let {aₙ} be a NONINCREASING sequence of POSITIVE terms (a₁ ≥ a₂ ≥ a₃ ≥ ...
  ≥ 0). Then the series Σ aₙ converges if and only if the condensed series

    Σ_{k=0}^∞ 2^k a_{2^k}

  converges.

THE INTUITION

  The condensed series replaces the block a_{2^k+1} + ... + a_{2^{k+1}} (of
  2^k terms) by the single term 2^k a_{2^k}. Because the terms are
  nonincreasing, this single term is a good proxy for the block's sum: it is
  at least as large as the block sum (since all terms in the block are
  ≤ a_{2^k}) and at most twice as large (since a_{2^k} is at most the
  average-ish term). So the convergence of the condensed series is equivalent
  to that of the original.

THE MAIN APPLICATION: THE p-SERIES

  Apply the condensation test to aₙ = 1/nᵖ (p > 0). The condensed series is

    Σ_{k=0}^∞ 2^k · 1/(2^k)ᵖ = Σ_{k=0}^∞ 2^{k(1−p)} = Σ_{k=0}^∞ (2^{1−p})^k.

  This is a geometric series with ratio r = 2^{1−p}. It converges iff
  r < 1, i.e., 2^{1−p} < 1, i.e., 1 − p < 0, i.e., p > 1.

  Therefore Σ 1/nᵖ converges iff p > 1 recovering the p-test (Section 11)
  by a completely different route. ✓

THE SECOND APPLICATION: THE ITERATED-LOGARITHM SERIES

  Apply condensation to aₙ = 1/(n ln n) (nonincreasing for n ≥ 2):

    Σ 2^k · 1/(2^k ln(2^k)) = Σ 1/(k ln 2) = (1/ln 2) Σ 1/k,

  which diverges (harmonic). So Σ 1/(n ln n) DIVERGES. ✓

  Apply to aₙ = 1/(n (ln n)²):

    Σ 2^k · 1/(2^k (ln 2^k)²) = Σ 1/(k² (ln 2)²) = (1/(ln 2)²) Σ 1/k²,

  which converges (p = 2). So Σ 1/(n (ln n)²) CONVERGES. ✓

THE HYPOTHESES

  The condensation test requires the sequence aₙ to be NONINCREASING and
  POSITIVE. If aₙ oscillates (e.g., sin n), the test does not apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE CONNECTION TO IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral test (Section 12) is the bridge between series and improper
integrals. The correspondence is:

  series:            Σ_{n=1}^∞ f(n)       (discrete sum over integers)
  improper integral: ∫₁^∞ f(x) dx          (continuous sum over the line)

Under the hypotheses of the integral test (f positive, continuous, decreasing
on [1, ∞)), the two have the same convergence behavior.

CONSEQUENCES OF THE CORRESPONDENCE

  - Every p-integral test (∫₁^∞ 1/xᵖ dx converges iff p > 1) gives a p-series
    test (Σ 1/nᵖ converges iff p > 1).
  - The divergence of ∫₁^∞ 1/x dx corresponds to the divergence of Σ 1/n.
  - The convergence of ∫₁^∞ e^{−x} dx corresponds to the convergence of
    Σ e^{−n}.
  - The techniques for evaluating improper integrals (substitution, integration
    by parts) sometimes suggest analogous series manipulations, though the
    correspondence is only at the level of convergence, not of value.

THE LIMITS OF THE CORRESPONDENCE

  - The integral test requires f decreasing. Series with oscillating terms
    (alternating series, series with sin/cos) are NOT handled by the
    integral test.
  - The VALUE of the integral is NOT the sum of the series; they are different
    quantities.
  - For series where the terms don't come from a nice function (e.g., factorials
    or n-th powers), the integral test is not applicable; use ratio, root, or
    comparison tests.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. REARRANGEMENT AND RIEMANN'S THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE PROBLEM

  In a FINITE sum, the order of the terms does not matter:

    a + b + c = c + b + a.

  For an INFINITE series, the order CAN matter depending on convergence
  type.

DIRICHLET'S THEOREM (absolute convergence)

  If Σ aₙ converges ABSOLUTELY, then EVERY rearrangement Σ a_{σ(n)} (any
  permutation σ of the positive integers) also converges, and to the SAME sum.

  So absolutely convergent series are rearrangement-invariant.

RIEMANN'S REARRANGEMENT THEOREM (conditional convergence)

  If Σ aₙ converges CONDITIONALLY, then for ANY real number L (and also for
  L = +∞ and L = −∞), there exists a rearrangement of the terms that
  converges to L (or diverges to L).

  So conditionally convergent series are rearrangements-sensitive: by
  reordering the terms, you can obtain ANY desired sum.

THE EXAMPLE: ALTERNATING HARMONIC SERIES

  Σ (−1)^{n−1}/n = 1 − 1/2 + 1/3 − 1/4 + ... = ln 2 ≈ 0.6931.

  Rearrange: take two positive terms for each negative one:

    1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + ...

  This rearrangement converges to (3/2) ln 2, a different sum. By choosing
  the rearrangement more cleverly, you can make the series converge to any
  target L (for example, 0, or 1, or 100).

THE LESSON

  - Absolute convergence: the sum is robust under rearrangement; any
    reordering gives the same sum.
  - Conditional convergence: the sum is NOT determined by the terms alone; the
    ordering matters. The "sum" of a conditionally convergent series depends
    on how the terms are added.

  This is why the definition of an infinite series (via partial sums in the
  GIVEN order) is the natural one: it is the ordered sum, not an unordered
  one.

THE IMPLICATIONS FOR COMPUTATION

  - If a numerical computation sums a conditionally convergent series in an
    arbitrary order (e.g., via floating-point pairwise summation), the
    result may not match the theoretical sum.
  - Absolute convergence is a stronger, safer property: any summation order
    gives the same result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. CLASSICAL EXACT SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A handful of series have famous exact sums. These are useful as benchmarks and
in applications.

  Σ_{n=1}^∞ 1/n² = π²/6 ≈ 1.64493   (Basel problem, Euler)
  Σ_{n=1}^∞ 1/n⁴ = π⁴/90 ≈ 1.08232
  Σ_{n=1}^∞ 1/n⁶ = π⁶/945 ≈ 1.01734
  Σ_{n=1}^∞ (−1)^{n−1}/n = ln 2 ≈ 0.69315
  Σ_{n=1}^∞ (−1)^{n−1}/(2n − 1) = π/4 ≈ 0.78540   (Leibniz formula for π)
  Σ_{n=0}^∞ 1/n! = e ≈ 2.71828
  Σ_{n=0}^∞ xⁿ/n! = eˣ   for all x
  Σ_{n=0}^∞ (−1)ⁿ x^{2n+1}/(2n + 1)! = sin x
  Σ_{n=0}^∞ (−1)ⁿ x^{2n}/(2n)! = cos x
  Σ_{n=1}^∞ 1/(n(n + 1)) = 1  (telescoping)
  Σ_{n=1}^∞ (−1)^{n−1}/n^{2k−1} = (π^{2k−1} · E_{2k−1} / (2^{2k} (2k−1)!))  (Euler numbers)
  Σ_{n=1}^∞ 1/(n²) = π²/6  (recalled)
  Σ_{n=1}^∞ 1/(2n − 1)² = π²/8
  Σ_{n=1}^∞ 1/n³ = ζ(3) ≈ 1.20206  (Apéry's constant, irrational)

THE RIEMANN ZETA FUNCTION

  The p-series sum is the Riemann zeta function:

    ζ(s) = Σ_{n=1}^∞ 1/nˢ     for Re(s) > 1.

  So ζ(2) = π²/6, ζ(3) ≈ 1.20206, ζ(4) = π⁴/90, and so on. The zeta function
  extends analytically to all complex s ≠ 1 via continuation, but the series
  itself converges only for Re(s) > 1.

THE LEIBNIZ FORMULA FOR π

  Σ_{n=0}^∞ (−1)ⁿ/(2n + 1) = 1 − 1/3 + 1/5 − 1/7 + ... = π/4.

  This is the alternating series test in action: terms go to 0 and are
  decreasing, so the series converges (conditionally). It converges VERY
  slowly (to get π/4 to 10 decimal places you need about 5 × 10⁹ terms).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. POWER SERIES AND TAYLOR EXPANSIONS (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A POWER SERIES is a series of the form

  Σ_{n=0}^∞ cₙ xⁿ = c₀ + c₁ x + c₂ x² + c₃ x³ + ...

where cₙ are constants (the "coefficients") and x is a variable.

THE RADIUS OF CONVERGENCE

  Every power series has a RADIUS OF CONVERGENCE R ∈ [0, ∞] such that:

    - the series converges absolutely for |x| < R;
    - the series diverges for |x| > R;
    - at |x| = R, the behavior depends on the series (endpoint analysis).

  The radius R is found by the ratio test or root test applied to the
  coefficients: R = 1/limsup |cₙ|^{1/n} (Cauchy–Hadamard formula).

TAYLOR AND MACLAURIN SERIES

  If a function f is infinitely differentiable near a point a, its Taylor
  series around a is

    Σ_{n=0}^∞ f^{(n)}(a)/n! · (x − a)ⁿ.

  The Maclaurin series is the special case a = 0:

    Σ_{n=0}^∞ f^{(n)}(0)/n! · xⁿ.

  Standard examples:

    eˣ = 1 + x + x²/2! + x³/3! + ...     (all x)
    sin x = x − x³/3! + x⁵/5! − ...       (all x)
    cos x = 1 − x²/2! + x⁴/4! − ...       (all x)
    ln(1 + x) = x − x²/2 + x³/3 − ...     (|x| < 1)
    1/(1 − x) = 1 + x + x² + ...          (|x| < 1)
    arctan x = x − x³/3 + x⁵/5 − ...      (|x| ≤ 1, conditionally at ±1)

  These are the "infinite series representation of functions" that make the
  topic indispensable in calculus and beyond.

THE CONNECTION TO INFINITE SERIES

  Power series are infinite series whose terms depend on a parameter x. The
  convergence of the series is studied for each x, and the set of x for which
  it converges is an interval (the interval of convergence) centered at the
  expansion point. The convergence tests of Sections 10–17 apply directly to
  power series, with the difference that the "terms" now contain x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FUNCTIONS AS SERIES

  - eˣ = Σ xⁿ/n! allows computing exponentials to arbitrary precision.
  - sin x, cos x as alternating power series allow computing trigonometric
    values.
  - ln(1 + x), arctan x as power series allow computing logarithms and
    inverse tangents.
  - The binomial series (1 + x)^α = Σ C(α, n) xⁿ generalizes the binomial
    theorem to non-integer α.

NUMERICAL ANALYSIS

  - Truncated series give approximations with error bounds (the alternating
    series estimate |S − S_N| ≤ b_{N+1}, the integral test error bound
    ∫_{N+1}^∞ f ≤ R_N ≤ ∫_N^∞ f).
  - Power series are the basis of numerical algorithms (e.g., series for
    exp, sin, cos in programming languages and calculators).
  - Padé approximants and continued fractions are used to accelerate the
    convergence of slowly convergent series.

PROBABILITY AND STATISTICS

  - The normal distribution's normalization uses the Gaussian integral,
    which is related to Σ 1/n² = π²/6 (via the gamma function).
  - Geometric distribution: E[X] = Σ n p(1 − p)^{n−1} = 1/p (computed via
    geometric series).
  - Moment generating functions: E[e^{tX}] = Σ (tⁿ/n!) E[Xⁿ] (Taylor series
    of the MGF).

PHYSICS AND ENGINEERING

  - Fourier series: representing periodic functions as sums of sines and
    cosines.
  - Taylor series for perturbation theory and approximations.
  - Series solutions of differential equations.
  - Quantum mechanics: Feynman diagrams and perturbation expansions.

ANALYSIS AND BEYOND

  - The Riemann zeta function ζ(s) = Σ 1/nˢ and its analytic continuation.
  - Dirichlet series, L-functions, and the Riemann hypothesis.
  - The divergence of the harmonic series and its role in understanding
    "logarithmic" growth.
  - Cesàro summation and other summability methods for divergent series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION

    Σ_{n=1}^∞ aₙ = lim_{N→∞} S_N,  where  S_N = Σ_{n=1}^N aₙ.

  CONVERGENCE / DIVERGENCE

    CONVERGES if the limit exists and is finite; DIVERGES otherwise.

  GEOMETRIC SERIES

    Σ_{n=0}^∞ a rⁿ = a/(1 − r)   if |r| < 1;
    diverges if |r| ≥ 1.

  nth-TERM (DIVERGENCE) TEST

    If Σ aₙ converges, then aₙ → 0.
    Contrapositive: if aₙ ↛ 0, then Σ aₙ diverges.
    (CONVERSE FALSE: aₙ → 0 does not imply convergence.)

  HARMONIC SERIES

    Σ_{n=1}^∞ 1/n DIVERGES (to +∞).

  p-SERIES

    Σ_{n=1}^∞ 1/nᵖ converges iff p > 1.

  INTEGRAL TEST

    For f positive, continuous, decreasing on [1, ∞) with f(n) = aₙ:
    Σ aₙ converges ⟺ ∫₁^∞ f(x) dx converges.

  DIRECT COMPARISON

    0 ≤ aₙ ≤ bₙ and Σ bₙ converges ⟹ Σ aₙ converges.
    0 ≤ bₙ ≤ aₙ and Σ bₙ diverges ⟹ Σ aₙ diverges.

  LIMIT COMPARISON

    For aₙ, bₙ > 0 with L = lim (aₙ/bₙ):
      0 < L < ∞ ⟹ same behavior as Σ bₙ.
      L = 0 and Σ bₙ converges ⟹ Σ aₙ converges.
      L = ∞ and Σ bₙ diverges ⟹ Σ aₙ diverges.

  RATIO TEST

    L = lim |a_{n+1}/aₙ|:
      L < 1 ⟹ converges absolutely;
      L > 1 ⟹ diverges;
      L = 1 ⟹ inconclusive.

  ROOT TEST

    L = lim |aₙ|^{1/n}:
      L < 1 ⟹ converges absolutely;
      L > 1 ⟹ diverges;
      L = 1 ⟹ inconclusive.

  ALTERNATING SERIES TEST

    If bₙ > 0, decreasing, bₙ → 0, then Σ (−1)^{n−1} bₙ converges.
    Error bound: |S − S_N| ≤ b_{N+1}.

  ABSOLUTE / CONDITIONAL CONVERGENCE

    Σ aₙ converges absolutely iff Σ |aₙ| converges.
    Absolute convergence ⟹ convergence.
    Convergent but not absolutely convergent ⟹ conditional convergence.

  CAUCHY CONDENSATION

    For aₙ ≥ 0 nonincreasing: Σ aₙ and Σ 2^k a_{2^k} have the same behavior.

  LINEARITY (for convergent series)

    Σ (aₙ ± bₙ) = Σ aₙ ± Σ bₙ;   Σ c aₙ = c Σ aₙ.

  TELESCOPING

    If aₙ = bₙ − b_{n+1}, then S_N = b₁ − b_{N+1}.

  REARRANGEMENT

    Absolute convergence ⟹ all rearrangements have the same sum.
    Conditional convergence ⟹ some rearrangement gives any target sum
    (Riemann).

  CLASSICAL SUMS

    Σ 1/n² = π²/6;
    Σ 1/n⁴ = π⁴/90;
    Σ (−1)^{n−1}/n = ln 2;
    Σ (−1)ⁿ/(2n+1) = π/4;
    Σ 1/n! = e.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING A SEQUENCE WITH A SERIES.
     A sequence is a list; a series is a sum. The sequence {1/n} converges to
     0, but the series Σ 1/n diverges. Always ask: "Am I looking at the
     terms or at their sum?"

  2. ASSUMING aₙ → 0 IMPLIES CONVERGENCE.
     This is the false converse of the nth-term test. The harmonic series is
     the counterexample. Terms going to 0 is NECESSARY but NOT SUFFICIENT.

  3. USING THE nth-TERM TEST TO CONCLUDE CONVERGENCE.
     The nth-term test can only conclude DIVERGENCE (when aₙ ↛ 0). When
     aₙ → 0, the test is inconclusive; you must use a genuine convergence test.

  4. FORGETTING TO CHECK THE nth-TERM TEST FIRST.
     Before applying any other test, check whether aₙ → 0. If not, the series
     diverges immediately. Failing to check wastes time on a test that can
     only end inconclusively.

  5. MISIDENTIFYING a AND r IN A GEOMETRIC SERIES.
     In Σ a rⁿ, a is the FIRST TERM AS WRITTEN and r is the COMMON RATIO.
     If the sum starts at n = 1, the first term is a r, not a. If the sum
     starts at n = 2, the first term is a r², etc.

  6. USING THE GEOMETRIC FORMULA WHEN |r| ≥ 1.
     The formula a/(1 − r) applies only when |r| < 1. For |r| ≥ 1 the series
     diverges; using the formula gives a meaningless "sum."

  7. MISIDENTIFYING THE p IN A p-SERIES.
     Σ 1/√n has p = 1/2 (not p = 2); Σ 1/n^{3/2} has p = 3/2 (not 2/3). The
     exponent in the denominator is p; rewrite 1/n^{1/2} as 1/√n carefully.

  8. APPLYING THE INTEGRAL TEST TO A NON-DECREASING FUNCTION.
     The integral test requires f positive, continuous, and DECREASING. If f
     oscillates (e.g., sin x) or increases initially, the test does not apply
     in its stated form.

  9. ASSUMING THE VALUE OF THE INTEGRAL EQUALS THE SUM.
     ∫₁^∞ 1/x² dx = 1, but Σ 1/n² = π²/6 ≈ 1.6449. The integral test gives
     convergence/divergence, not the value of the sum.

  10. MISAPPLYING THE DIRECT COMPARISON TEST IN THE WRONG DIRECTION.
      To prove CONVERGENCE of aₙ, compare with a LARGER bₙ that converges.
      To prove DIVERGENCE of aₙ, compare with a SMALLER bₙ that diverges.
      Comparing with a larger divergent series or a smaller convergent series
      proves nothing.

  11. IGNORING THE POSITIVITY HYPOTHESIS OF THE COMPARISON TESTS.
      The comparison tests (direct and limit) require NONNEGATIVE (or
      positive) terms. If terms change sign, first use absolute convergence
      or the alternating series test.

  12. CONCLUDING CONVERGENCE FROM L = 1 IN THE RATIO OR ROOT TEST.
      L = 1 is INCONCLUSIVE. Both convergent series (Σ 1/n²) and divergent
      series (Σ 1/n) give L = 1. Use a different test.

  13. FORGETTING THE ABSOLUTE VALUE IN THE RATIO OR ROOT TEST.
      The ratio test uses lim |a_{n+1}/aₙ| and the root test uses
      lim |aₙ|^{1/n}. Omitting the absolute value can give the wrong sign
      for the limit and produce the wrong conclusion.

  14. MISAPPLYING THE ALTERNATING SERIES TEST.
      The test requires bₙ > 0, bₙ DECREASING, and bₙ → 0. If bₙ is not
      decreasing (e.g., bₙ = 1/n for n odd and bₙ = 1/√n for n even), the
      test does not apply.

  15. ASSUMING ALTERNATING SERIES ARE ALWAYS CONDITIONALLY CONVERGENT.
      Some alternating series converge absolutely (e.g., Σ (−1)^{n−1}/n²).
      Check Σ |aₙ| separately to determine whether convergence is absolute or
      conditional.

  16. FORGETTING THAT LINEARITY REQUIRES CONVERGENCE.
      Σ (aₙ − bₙ) = Σ aₙ − Σ bₙ is valid only when both sides converge. For
      divergent series the manipulation is meaningless (∞ − ∞).

  17. ASSUMING REARRANGEMENT PRESERVES THE SUM.
      Only absolutely convergent series are rearrangement-invariant. For
      conditionally convergent series, rearrangements can give any target
      sum (Riemann's theorem).

  18. MISIDENTIFYING THE TELESCOPING STRUCTURE.
      In a telescoping series aₙ = bₙ − b_{n+1}, the sum is b₁ − lim b_{N+1}.
      If b_{N+1} does not tend to 0, the series may diverge (e.g.,
      Σ (ln(n+1) − ln n)). Check the limit of the "b" sequence.

  19. IGNORING THE STARTING INDEX.
      Σ_{n=0}^∞ vs Σ_{n=1}^∞ vs Σ_{n=2}^∞ differ by finitely many terms.
      Convergence is unaffected, but the sum and the identification of a and
      r in a geometric series are affected.

  20. MISAPPLYING THE LIMIT COMPARISON TEST WITH L = 0 OR L = ∞.
      When L = 0, you can only conclude convergence (if the comparison series
      converges); when L = ∞, you can only conclude divergence (if the
      comparison series diverges). The "same behavior" conclusion applies
      only to 0 < L < ∞.

  21. CONFUSING "CONVERGES" WITH "HAS A SUM YOU CAN COMPUTE."
      Most convergent series do not have closed-form sums. Convergence is a
      qualitative property (does the limit exist?); the value of the sum is a
      separate question.

  22. THINKING DIVERGENCE MEANS GOING TO +∞.
      Divergence includes divergence by oscillation (Σ (−1)ⁿ). Always specify
      "diverges to +∞," "diverges to −∞," or "diverges by oscillation" when
      the distinction matters.

  23. USING THE nth-TERM TEST ON AN ALTERNATING SERIES WITH bₙ → 0.
      For an alternating series whose magnitudes go to 0, the nth-term test
      gives aₙ → 0, which is NECESSARY but not sufficient. Use the alternating
      series test or another test. Do not conclude convergence from aₙ → 0.

  24. APPLYING THE INTEGRAL TEST TO A SERIES WITHOUT MATCHING f(n) = aₙ.
      The function f(x) must agree with the series terms at integers:
      f(n) = aₙ. Choosing a different f (even one with the same integral
      behavior) can give a wrong conclusion in edge cases.

  25. FORGETTING THE CAUCHY CONDENSATION HYPOTHESIS.
      The condensation test requires aₙ ≥ 0 and NONINCREASING. If the sequence
      is not monotonic, the test does not apply.

  26. ASSUMING THAT IF Σ aₙ CONVERGES THEN Σ |aₙ| CONVERGES.
      False in general (conditional convergence). Absolute convergence is
      strictly stronger than convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the sum of Σ_{n=0}^∞ (1/2)ⁿ.
     Solution: geometric with a = 1, r = 1/2, |r| < 1. Sum = 1/(1 − 1/2) = 2.

  2. Find the sum of Σ_{n=0}^∞ 3·(2/3)ⁿ.
     Solution: a = 3, r = 2/3. Sum = 3/(1 − 2/3) = 9.

  3. Find the sum of Σ_{n=1}^∞ (1/3)ⁿ.
     Solution: first term (n = 1) is 1/3, ratio r = 1/3. Sum = (1/3)/(1 − 1/3)
     = 1/2.

  4. Express 0.7777... as a fraction.
     Solution: Σ_{n=1}^∞ 7/10ⁿ = (7/10)/(1 − 1/10) = 7/9.

  5. Express 0.232323... as a fraction.
     Solution: 23/100 + 23/10000 + ... = (23/100)/(1 − 1/100) = 23/99.

  6. Express 0.999... as a fraction.
     Solution: 9/10 + 9/100 + ... = (9/10)/(1 − 1/10) = 1. (Yes, 0.999... = 1.)

  7. Does Σ_{n=0}^∞ (5/4)ⁿ converge or diverge?
     Solution: r = 5/4 > 1, |r| > 1. DIVERGES.

  8. Does Σ_{n=0}^∞ (−1)ⁿ converge or diverge?
     Solution: r = −1, |r| = 1 ≥ 1. DIVERGES (by oscillation).

  9. Find the sum of Σ_{n=0}^∞ 5·(1/4)ⁿ.
     Solution: a = 5, r = 1/4, |r| < 1. Sum = 5/(1 − 1/4) = 5/(3/4) = 20/3.

  10. Find the sum of Σ_{n=1}^∞ 2·(1/3)^{n−1}.
      Solution: n = 1 gives 2, ratio r = 1/3. Sum = 2/(1 − 1/3) = 3.

  11. Does Σ_{n=1}^∞ n/(n + 1) converge?
      Solution: nth-term test: n/(n + 1) → 1 ≠ 0. DIVERGES.

  12. Does Σ_{n=1}^∞ 1/(n + 3) converge?
      Solution: 1/(n + 3) → 0, but the series behaves like the harmonic series
      (limit comparison with 1/n: ratio n/(n + 3) → 1). DIVERGES.

  13. Does Σ_{n=1}^∞ 1/n² converge?
      Solution: p-series with p = 2 > 1. CONVERGES (to π²/6).

  14. Does Σ_{n=1}^∞ 1/n³ converge?
      Solution: p-series with p = 3 > 1. CONVERGES.

  15. Does Σ_{n=1}^∞ 1/n converge?
      Solution: p-series with p = 1. DIVERGES (harmonic).

  16. Does Σ_{n=1}^∞ 1/√n converge?
      Solution: 1/√n = 1/n^{1/2}, p = 1/2 ≤ 1. DIVERGES.

  17. Does Σ_{n=1}^∞ 1/n^{1.01} converge?
      Solution: p = 1.01 > 1. CONVERGES (very slowly; sum ≈ 100).

  18. Does Σ_{n=1}^∞ 1/n^{0.99} converge?
      Solution: p = 0.99 ≤ 1. DIVERGES.

  19. Does Σ_{n=1}^∞ 1/n^{3/2} converge?
      Solution: p = 3/2 > 1. CONVERGES.

  20. Does Σ_{n=1}^∞ 1/n^{2/3} converge?
      Solution: p = 2/3 ≤ 1. DIVERGES.

  21. Find the sum of the telescoping series Σ_{n=1}^∞ (1/n − 1/(n + 1)).
      Solution: S_N = 1 − 1/(N + 1) → 1. Sum = 1.

  22. Find the sum of Σ_{n=1}^∞ 1/(n(n + 1)).
      Solution: 1/(n(n+1)) = 1/n − 1/(n+1). Sum = 1.

  23. Find the sum of Σ_{n=1}^∞ 1/(n(n + 1)(n + 2)).
      Solution: 1/(n(n+1)(n+2)) = (1/2)[1/(n(n+1)) − 1/((n+1)(n+2))]. Partial
      sum = (1/2)[1/2 − 1/((N+1)(N+2))] → 1/4. Sum = 1/4.

  24. Find the sum of Σ_{n=1}^∞ (1/2ⁿ − 1/2^{n+1}).
      Solution: telescoping with bₙ = 1/2ⁿ. Partial sum = 1/2 − 1/2^{N+1} →
      1/2. Sum = 1/2.

  25. Does Σ_{n=2}^∞ 1/(n² − 1) converge? If so, to what?
      Solution: 1/(n² − 1) = (1/2)[1/(n−1) − 1/(n+1)]. Partial sum telescopes:
      (1/2)[(1 + 1/2) − 1/N − 1/(N+1)] → (1/2)(3/2) = 3/4. CONVERGES to 3/4.

  26. Does Σ_{n=1}^∞ (−1)^{n−1}/n converge?
      Solution: alternating harmonic. Alternating series test with bₙ = 1/n
      (decreasing, → 0). CONVERGES (conditionally, to ln 2).

  27. Does Σ_{n=1}^∞ (−1)^{n−1}/n² converge?
      Solution: alternating series test with bₙ = 1/n² → CONVERGES. In fact,
      CONVERGES ABSOLUTELY (Σ 1/n² converges).

  28. Does Σ_{n=1}^∞ (−1)^{n−1} · n/(n+1) converge?
      Solution: bₙ = n/(n+1) → 1 ≠ 0. The alternating series test requires
      bₙ → 0. The terms oscillate around ±1, so the nth-term test gives
      DIVERGENCE.

  29. Does Σ_{n=1}^∞ (−1)^{n−1}/√n converge?
      Solution: bₙ = 1/√n is positive, decreasing, → 0. Alternating series
      test: CONVERGES (conditionally, since Σ 1/√n diverges).

  30. Does Σ_{n=1}^∞ 1/(n² + 1) converge?
      Solution: comparison with 1/n²: 1/(n² + 1) < 1/n², and Σ 1/n² converges.
      CONVERGES.

  31. Does Σ_{n=1}^∞ 1/√(n³ + 1) converge?
      Solution: 1/√(n³ + 1) < 1/n^{3/2}. Since Σ 1/n^{3/2} converges (p = 3/2),
      CONVERGES.

  32. Does Σ_{n=1}^∞ sin²(n)/n² converge?
      Solution: 0 ≤ sin²(n)/n² ≤ 1/n². Σ 1/n² converges. CONVERGES.

  33. Does Σ_{n=1}^∞ 1/(n + √n) converge?
      Solution: 1/(n + √n) ≥ 1/(2n) for n ≥ 1, and Σ 1/(2n) diverges.
      DIVERGES.

  34. Does Σ_{n=1}^∞ (n + 1)/(n³ + 1) converge?
      Solution: limit comparison with 1/n²: ratio → 1. Σ 1/n² converges.
      CONVERGES.

  35. Does Σ_{n=1}^∞ sin(1/n) converge?
      Solution: sin(1/n) ~ 1/n, limit comparison with 1/n: ratio → 1. Σ 1/n
      diverges. DIVERGES.

  36. Does Σ_{n=1}^∞ (1 − cos(1/n)) converge?
      Solution: 1 − cos(1/n) ~ 1/(2n²), limit comparison with 1/n² gives ratio
      1/2. Σ 1/n² converges. CONVERGES.

  37. Does Σ_{n=1}^∞ ln(1 + 1/n) converge?
      Solution: ln(1 + 1/n) ~ 1/n, limit comparison with 1/n: ratio → 1.
      Σ 1/n diverges. DIVERGES. (In fact, it telescopes to ln(N+1) → ∞.)

  38. Does Σ_{n=1}^∞ 1/n! converge?
      Solution: ratio test: a_{n+1}/aₙ = 1/(n+1) → 0 < 1. CONVERGES (to
      e − 1 ≈ 1.71828).

  39. Does Σ_{n=1}^∞ 2ⁿ/n! converge?
      Solution: ratio test: 2/(n+1) → 0. CONVERGES.

  40. Does Σ_{n=1}^∞ n!/nⁿ converge?
      Solution: ratio test: a_{n+1}/aₙ = (n/(n+1))ⁿ → 1/e < 1. CONVERGES.

  41. Does Σ_{n=1}^∞ nⁿ/n! converge?
      Solution: ratio test: a_{n+1}/aₙ = (1 + 1/n)ⁿ → e > 1. DIVERGES.

  42. Does Σ_{n=1}^∞ n²/2ⁿ converge?
      Solution: ratio test: a_{n+1}/aₙ = ((n+1)²/n²)(1/2) → 1/2 < 1.
      CONVERGES.

  43. Does Σ_{n=1}^∞ (1/n)ⁿ converge?
      Solution: root test: aₙ^{1/n} = 1/n → 0. CONVERGES.

  44. Does Σ_{n=1}^∞ (n/2)ⁿ converge?
      Solution: root test: aₙ^{1/n} = n/2 → ∞ > 1. DIVERGES.

  45. Does Σ_{n=1}^∞ (1 + 1/n)^{n²} converge?
      Solution: root test: aₙ^{1/n} = (1 + 1/n)ⁿ → e > 1. DIVERGES.

  46. Does Σ_{n=1}^∞ 1/(n ln n) converge (n ≥ 2)?
      Solution: integral test: ∫₂^∞ dx/(x ln x) = ∫_{ln 2}^∞ du/u = ∞.
      DIVERGES. (Also by Cauchy condensation: condensed is (1/ln 2) Σ 1/k.)

  47. Does Σ_{n=2}^∞ 1/(n (ln n)²) converge?
      Solution: integral test: ∫₂^∞ dx/(x (ln x)²) = ∫_{ln 2}^∞ du/u² = 1/ln 2.
      CONVERGES. (Also by Cauchy condensation.)

  48. Does Σ_{n=1}^∞ e^{−n} converge?
      Solution: geometric with r = 1/e < 1. CONVERGES to (1/e)/(1 − 1/e) =
      1/(e − 1).

  49. Does Σ_{n=1}^∞ (−1)^{n−1} · ln(n)/n converge?
      Solution: bₙ = ln(n)/n. For n ≥ 3, ln(n)/n is decreasing and → 0 (since
      ln grows slower than n). Alternating series test: CONVERGES.

  50. Does Σ_{n=1}^∞ (−1)^{n−1} · (n/(n² + 1)) converge? Absolutely or
      conditionally?
      Solution: bₙ = n/(n² + 1) is eventually decreasing and → 0 (check via
      derivative or by noting n/(n²+1) ~ 1/n). Alternating series test:
      CONVERGES. Check absolute: |aₙ| = n/(n²+1) ~ 1/n, so Σ |aₙ| diverges
      (limit comparison with 1/n). So the series converges CONDITIONALLY.

  51. Does Σ_{n=1}^∞ (−1)^{n−1}/n³ converge absolutely?
      Solution: Σ |aₙ| = Σ 1/n³ converges (p = 3). CONVERGES ABSOLUTELY.

  52. Does Σ_{n=1}^∞ (−1)^{n−1} · ln(n)/n² converge absolutely?
      Solution: |aₙ| = ln(n)/n². Compare with 1/n^{3/2}: lim [ln(n)/n²] /
      n^{−3/2} = lim ln(n)/n^{1/2} = 0, so |aₙ| ≤ C/n^{3/2} for large n. Σ
      1/n^{3/2} converges. CONVERGES ABSOLUTELY.

  53. Does Σ_{n=1}^∞ sin(n)/n² converge?
      Solution: |sin(n)/n²| ≤ 1/n², Σ 1/n² converges. CONVERGES ABSOLUTELY.

  54. Does Σ_{n=1}^∞ cos(n)/n converge?
      Solution: |cos(n)/n| ≤ 1/n, Σ 1/n diverges; absolute convergence fails.
      But the series converges conditionally by Dirichlet's test (partial sums
      of cos n are bounded; 1/n decreases to 0). CONVERGES CONDITIONALLY.

  55. Evaluate the telescoping series Σ_{n=1}^∞ ln((n+1)/n).
      Solution: S_N = ln(N + 1) − ln 1 = ln(N + 1) → ∞. DIVERGES.

  56. Show that Σ_{n=1}^∞ 1/nᵖ converges for p = 3/2 using the integral test.
      Solution: f(x) = x^{−3/2} is positive, continuous, decreasing on [1, ∞).
      ∫₁^∞ x^{−3/2} dx = lim_{b→∞} [−2 x^{−1/2}]₁^b = lim (2 − 2/√b) = 2
      converges. CONVERGES. ✓

  57. Use Cauchy condensation to determine the convergence of Σ_{n=1}^∞ 1/nᵖ
      for p = 1.
      Solution: condensed series is Σ 2^k/(2^k)¹ = Σ 1, which diverges.
      DIVERGES. ✓

  58. Use the limit comparison test to determine Σ_{n=1}^∞ 1/(2n + 1).
      Solution: compare with 1/n: L = lim [1/(2n+1)] / [1/n] = lim n/(2n+1) =
      1/2. Σ 1/n diverges (harmonic), so Σ 1/(2n+1) DIVERGES. ✓

  59. Use the ratio test to determine Σ_{n=1}^∞ (n!)²/(2n)!.
      Solution: a_{n+1}/aₙ = [(n+1)!)²/(2n+2)!] · [(2n)!/(n!)²]
      = (n+1)²/[(2n+2)(2n+1)] = (n+1)²/(2(n+1)(2n+1)) = (n+1)/(2(2n+1)) → 1/4.
      L = 1/4 < 1. CONVERGES. ✓

  60. Determine the convergence of Σ_{n=1}^∞ (−1)^{n−1} · n/(n² + 1).
      Solution: bₙ = n/(n²+1). Is bₙ decreasing? b′(x) = (1·(x²+1) −
      x·2x)/(x²+1)² = (1 − x²)/(x²+1)² < 0 for x > 1. So bₙ is decreasing
      for n ≥ 2. Limit bₙ → 0. Alternating series test: CONVERGES. Absolute
      check: Σ n/(n²+1) ~ Σ 1/n diverges. CONDITIONAL. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Σ aₙ = lim_{N→∞} S_N,  where  S_N = a₁ + a₂ + ... + a_N.

  CONVERGES iff the partial sums approach a finite limit; DIVERGES otherwise.

  GEOMETRIC SERIES
    Σ_{n=0}^∞ a rⁿ = a/(1 − r)  for |r| < 1;  diverges for |r| ≥ 1.

  nth-TERM TEST
    Converges ⟹ aₙ → 0.  Contrapositive: aₙ ↛ 0 ⟹ diverges.
    aₙ → 0 does NOT imply convergence (harmonic series).

  HARMONIC SERIES
    Σ 1/n diverges.

  p-SERIES
    Σ 1/nᵖ converges iff p > 1; diverges iff p ≤ 1.

  INTEGRAL TEST (f positive, continuous, decreasing, f(n) = aₙ)
    Σ aₙ converges ⟺ ∫₁^∞ f(x) dx converges.

  DIRECT COMPARISON (positive terms)
    0 ≤ aₙ ≤ bₙ, Σ bₙ converges ⟹ Σ aₙ converges.
    0 ≤ bₙ ≤ aₙ, Σ bₙ diverges ⟹ Σ aₙ diverges.

  LIMIT COMPARISON (positive terms, L = lim aₙ/bₙ)
    0 < L < ∞ ⟹ same behavior as Σ bₙ.
    L = 0, Σ bₙ converges ⟹ Σ aₙ converges.
    L = ∞, Σ bₙ diverges ⟹ Σ aₙ diverges.

  RATIO TEST (L = lim |a_{n+1}/aₙ|)
    L < 1 ⟹ converges absolutely;  L > 1 ⟹ diverges;  L = 1 ⟹ inconclusive.

  ROOT TEST (L = lim |aₙ|^{1/n})
    L < 1 ⟹ converges absolutely;  L > 1 ⟹ diverges;  L = 1 ⟹ inconclusive.

  ALTERNATING SERIES TEST
    bₙ > 0, decreasing, bₙ → 0 ⟹ Σ (−1)^{n−1} bₙ converges.
    Error bound: |S − S_N| ≤ b_{N+1}.

  ABSOLUTE / CONDITIONAL
    Σ |aₙ| converges ⟹ Σ aₙ converges (absolute).
    Σ aₙ converges but Σ |aₙ| diverges ⟹ conditional.

  CAUCHY CONDENSATION
    aₙ ≥ 0 nonincreasing: Σ aₙ ⟺ Σ 2^k a_{2^k}.

  TELESCOPING
    aₙ = bₙ − b_{n+1} ⟹ S_N = b₁ − b_{N+1}.

  LINEARITY
    Σ (aₙ ± bₙ) = Σ aₙ ± Σ bₙ and Σ c aₙ = c Σ aₙ (when all converge).

  REARRANGEMENT
    Absolute convergence ⟹ rearrangements give the same sum.
    Conditional convergence ⟹ rearrangements can give any target (Riemann).

  CLASSICAL SUMS
    Σ 1/n² = π²/6;  Σ 1/n⁴ = π⁴/90;  Σ (−1)^{n−1}/n = ln 2;
    Σ (−1)ⁿ/(2n+1) = π/4;  Σ 1/n! = e.

  CHOOSING A TEST (decision tree)

    1. Check aₙ → 0. If not, DIVERGES. (nth-term test.)
    2. Is it geometric? Use |r| < 1 test.
    3. Is it a p-series? Use p > 1 test.
    4. Does it telescope? Compute b₁ − lim b_{N+1}.
    5. Is it alternating with bₙ decreasing → 0? Use AST.
    6. Positive terms? Try comparison, limit comparison, integral test.
    7. Factorials/exponentials? Try ratio test.
    8. n-th powers? Try root test.
    9. Mixed signs? Check absolute convergence first; if fails, try AST
       (alternating) or Dirichlet's test (oscillatory).

  POWER SERIES (preview)
    Σ cₙ xⁿ with radius of convergence R from ratio/root test.
    Taylor/Maclaurin series for eˣ, sin x, cos x, ln(1 + x), 1/(1 − x).

  COMMON MISTAKES
    - Confusing sequence (list) with series (sum)
    - Assuming aₙ → 0 implies convergence (false: harmonic)
    - Using nth-term test to prove convergence (only divergence)
    - Not checking nth-term test first
    - Misidentifying a and r in geometric series
    - Using a/(1 − r) when |r| ≥ 1
    - Misidentifying p in p-series
    - Integral test on non-decreasing f
    - Confusing integral value with series sum
    - Comparison test in wrong direction
    - Ignoring positivity hypothesis
    - Concluding convergence from L = 1
    - Omitting absolute value in ratio/root test
    - Misapplying alternating series test (need decreasing)
    - Assuming alternating ⟹ conditional (check absolute)
    - Applying linearity to divergent series
    - Assuming rearrangement preserves sum (only absolute)
    - Telescope not converging (b_{N+1} not 0)
    - Ignoring starting index
    - Wrong use of limit comparison when L = 0 or ∞
    - Confusing "converges" with "has closed-form sum"
    - Thinking divergence = +∞ (oscillation also)
    - nth-term test on alternating bₙ → 0 (inconclusive)
    - Integral test without matching f(n) = aₙ
    - Cauchy condensation without monotonicity
    - Assuming convergence ⟹ absolute convergence

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An infinite series is the limit of the partial sums of a sequence:

  Σ_{n=1}^∞ aₙ = lim_{N→∞} (a₁ + a₂ + ... + a_N).

The series CONVERGES when that limit is a finite real number S (and we write
Σ aₙ = S); it DIVERGES when the limit does not exist (is infinite or
oscillates). Everything in the topic geometric series, p-series, harmonic
series, comparison tests, ratio and root tests, alternating series test,
absolute convergence, rearrangement, power series is a consequence of this
definition and of the tests derived from it.

The five operational truths:

  1. THE PARTIAL SUMS ARE THE SERIES.
     Every question about a series is a question about the limit of its
     partial sums S_N. Convergence means S_N approaches a finite limit.
     Divergence means it does not. The sum S, when it exists, is unique and
     is the "infinite addition" made rigorous.

  2. THE nth-TERM TEST IS THE FIRST CHECK, BUT NOT THE LAST WORD.
     If aₙ does not go to 0, the series diverges immediately. But if aₙ → 0,
     nothing is decided: the harmonic series Σ 1/n goes to 0 termwise yet
     diverges. Convergence requires the terms to go to 0 AT A SUFFICIENT RATE,
     and the tests (p-test, comparison, integral, ratio, root) measure the
     rate.

  3. THE GEOMETRIC AND p-SERIES ARE THE BENCHMARKS.
     Σ a rⁿ converges iff |r| < 1, with sum a/(1 − r). Σ 1/nᵖ converges iff
     p > 1. Almost every other test reduces to comparing a given series with
     one of these benchmarks (via comparison, limit comparison, or the
     integral test). The threshold p = 1 (harmonic series) is sharp and
     fundamental.

  4. ALTERNATION AND ABSOLUTE CONVERGENCE SEPARATE ROBUST FROM FRAGILE SUMS.
     Absolute convergence (Σ |aₙ| < ∞) implies convergence and makes the sum
     invariant under rearrangement. Conditional convergence (Σ aₙ finite but
     Σ |aₙ| = ∞) is fragile: rearrangements can give any target sum (Riemann).
     Alternating series with decreasing terms are the standard conditional
     examples (Σ (−1)^{n−1}/n = ln 2, Σ (−1)ⁿ/(2n+1) = π/4).

  5. SERIES ARE THE LANGUAGE OF FUNCTIONS AND APPLICATIONS.
     Power series, Taylor series, and Maclaurin series express eˣ, sin x,
     cos x, ln(1 + x), 1/(1 − x), and more as infinite series; they are the
     computational basis for exponentials, trigonometric functions, and
     numerical algorithms. Beyond calculus, series appear in Fourier
     analysis, probability (geometric distribution, moment generating
     functions), the Riemann zeta function, and mathematical physics.

The connection to sequences. A series is a sequence its sequence of partial
sums. Convergence of the series is convergence of that sequence. The nth-term
test says the terms aₙ (the differences of the partial sums) must go to 0
when the partial sums converge; but the partial sums can fail to converge
even when the terms go to 0, because the terms can decay too slowly.

The connection to improper integrals. The integral test links Σ f(n) and
∫₁^∞ f(x) dx: under positivity, continuity, and monotonicity, they converge
or diverge together. This is the bridge from discrete summation to continuous
accumulation; it yields the p-series test from the p-integral test, the
divergence of the harmonic series from the divergence of ∫ 1/x dx, and the
error bounds for numerical truncation.

The connection to power series. A power series Σ cₙ xⁿ is an infinite series
whose terms depend on a parameter x. Its convergence set is an interval
(centered at the expansion point), with a radius of convergence R determined
by the ratio or root test applied to the coefficients. Taylor and Maclaurin
series are the canonical power series; they represent differentiable
functions as infinite sums and are the basis of numerical evaluation of
exponentials, trigonometric functions, and logarithms.

The connection to the wider world. Infinite series are everywhere: the
geometric series sums repeating decimals; the p-series computes the Basel
problem (π²/6) and the zeta function; alternating series give ln 2 and π/4;
power series give the Taylor expansions of eˣ, sin x, cos x, and ln(1 + x);
the harmonic series diverges (a fact that underlies the "slow" divergence of
log n); and conditional convergence shows the profound sensitivity of
infinite sums to ordering. The tests of this topic nth-term, comparison,
limit comparison, integral, ratio, root, alternating are the practical
toolkit for deciding convergence, and the concepts of absolute and conditional
convergence, rearrangement, and power series connect the topic to advanced
analysis and to applications throughout mathematics, physics, and engineering.
`,
  examples: [
    "Σ_{n=0}^∞ (1/2)ⁿ = 1 + 1/2 + 1/4 + ... = 2 (geometric, a = 1, r = 1/2)",
    "Σ_{n=1}^∞ (1/3)ⁿ = 1/2 (geometric, first term 1/3, r = 1/3)",
    "0.777... = (7/10)/(1 − 1/10) = 7/9 (geometric series for repeating decimal)",
    "Σ_{n=1}^∞ 1/n² = π²/6 ≈ 1.6449 (p-series, p = 2 > 1, converges)",
    "Σ_{n=1}^∞ 1/n = diverges (harmonic series, p = 1)",
    "Σ_{n=1}^∞ 1/√n = diverges (p-series, p = 1/2 < 1)",
    "Σ_{n=1}^∞ (1/n − 1/(n+1)) = 1 (telescoping)",
    "Σ_{n=1}^∞ 1/(n(n+1)) = 1 (telescoping via partial fractions)",
    "Σ_{n=1}^∞ (−1)^{n−1}/n = ln 2 (alternating harmonic, conditional)",
    "Σ_{n=1}^∞ (−1)^{n−1}/n² = π²/12 (absolutely convergent)",
    "Σ_{n=0}^∞ (−1)ⁿ/(2n+1) = π/4 (Leibniz formula for π)",
    "Σ_{n=1}^∞ n/(n+1) diverges (nth-term test: limit of terms = 1 ≠ 0)",
    "Σ_{n=1}^∞ 1/n! = e − 1 (ratio test: 1/(n+1) → 0)",
    "Σ_{n=1}^∞ 2ⁿ/n! converges (ratio test: 2/(n+1) → 0)",
    "Σ_{n=1}^∞ n!/nⁿ converges (ratio test: L = 1/e < 1)",
    "Σ_{n=1}^∞ nⁿ/n! diverges (ratio test: L = e > 1)",
    "Σ_{n=1}^∞ (1/n)ⁿ converges (root test: L = 0)",
    "Σ_{n=1}^∞ (n/2)ⁿ diverges (root test: L = ∞)",
    "Σ_{n=1}^∞ 1/(n ln n) diverges (integral test: ∫₁^∞ dx/(x ln x) = ∞)",
    "Σ_{n=2}^∞ 1/(n (ln n)²) converges (integral test: value 1/ln 2)",
    "Σ_{n=1}^∞ 1/(n² + 1) converges (comparison with 1/n²)",
    "Σ_{n=1}^∞ 1/(n + √n) diverges (limit comparison with 1/n)",
    "Σ_{n=1}^∞ sin(1/n) diverges (limit comparison with 1/n)",
    "Σ_{n=1}^∞ (1 − cos(1/n)) converges (limit comparison with 1/n²)",
    "Σ_{n=1}^∞ sin²(n)/n² converges (comparison with 1/n², absolute)",
    "Σ_{n=1}^∞ e^{−n} converges to 1/(e − 1) (geometric with r = 1/e)",
    "Geometric series converges iff |r| < 1; diverges iff |r| ≥ 1",
    "Absolute convergence ⟹ convergence; converse false (alternating harmonic)",
    "Rearrangement of conditionally convergent series can give any sum (Riemann)",
  ],
};

export default topic;