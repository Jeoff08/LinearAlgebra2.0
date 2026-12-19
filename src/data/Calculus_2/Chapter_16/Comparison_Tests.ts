// filename: ComparisonTests.ts

const topic = {
  id: "comparison-tests",
  title: "Comparison Tests",
  summary:
    "An expanded, self-contained guide to the Direct Comparison Test and Limit Comparison Test for infinite series. It develops the basic comparison principle, the two direct-comparison rules (convergence from above, divergence from below), why comparison works, the standard benchmark series (p-series, geometric series, harmonic series), the Limit Comparison Test with its three cases (0 < L < ∞, L = 0, L = ∞), the dominant-term strategy for choosing bₙ, the degree-comparison shortcut for rational functions, comparison with radicals, logarithms, and trigonometric terms, worked examples for every case, the critical warning about inequality direction, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The Comparison Tests are methods used to determine whether an infinite series
converges or diverges by comparing it with another series whose behavior is
already known.

They are especially useful when a series is difficult to evaluate directly,
but its terms resemble a familiar series such as a geometric series or a
p-series.

The central idea is this: if the terms of one series are pointwise smaller
than the terms of a convergent series, then the smaller series must also
converge (its partial sums are bounded above by the partial sums of the larger
series). If the terms of one series are pointwise larger than the terms of a
divergent series, then the larger series must also diverge (its partial sums
dominate the unbounded partial sums of the smaller series). The Limit
Comparison Test replaces the pointwise inequality with an asymptotic ratio,
which is often much easier to compute.

The most important limitation: the Direct Comparison Test requires a pointwise
inequality in the correct direction. Choosing the wrong direction, or the wrong
comparison series, or an inequality that goes the wrong way, gives no
information. The Limit Comparison Test removes the inequality requirement and
only needs an asymptotic ratio with a finite positive limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and its partial sums
    Sₙ = a₁ + a₂ + … + aₙ;
  - the definition of convergence of a series: Σ aₙ converges if (Sₙ) has a
    finite limit, and diverges otherwise;
  - the nth-term test for divergence: if aₙ ↛ 0, then Σ aₙ diverges;
  - the p-series test: Σ 1/nᵖ converges iff p > 1, diverges iff p ≤ 1;
  - the harmonic series Σ 1/n, which diverges;
  - the geometric series test: Σ rⁿ converges iff |r| < 1, with sum 1/(1 − r);
  - the "eventually" convention: for convergence tests, the behavior of
    finitely many initial terms does not matter (only the tail matters);
  - the fundamental limit facts for rational functions:
      lim_{n→∞} (polynomial)/(polynomial) = ratio of leading coefficients
      (if the degrees match), 0 (if the denominator has higher degree), or
      ±∞ (if the numerator has higher degree);
  - the fundamental limit lim_{n→∞} 1/nᵖ = 0 for p > 0;
  - the notion of asymptotic equivalence: aₙ ~ bₙ means aₙ/bₙ → 1;
  - the existence of a limit of a ratio of sequences (via standard limit
    laws or L'Hôpital's Rule in continuous form);
  - algebraic manipulation of rational functions and radicals;
  - the elementary inequalities: n² + 5 > n², √(n + 1) > √n, etc.;
  - the properties of the absolute value and of positive terms.

The single most important prerequisite is fluency with the STANDARD SERIES
whose convergence is already known (p-series, geometric series, harmonic
series). The Comparison Tests work by reducing a new series to one of these
known benchmarks. If you don't recognize the benchmarks, you cannot use the
tests.

The second most important prerequisite is the ability to identify the
DOMINANT TERM of an expression for large n. Comparison tests reduce a
complicated series to a simple model series, and identifying the model series
is the key skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have:

  Σₙ₌₁^∞ aₙ

and we want to know whether it converges or diverges.

Instead of working directly with aₙ, we compare it with another series:

  Σₙ₌₁^∞ bₙ

whose convergence behavior we already know.

The most important comparison principle is:

  0 ≤ aₙ ≤ bₙ    (one direction)

or:

  0 ≤ bₙ ≤ aₙ    (the other direction).

The DIRECTION of the inequality determines what conclusion we can make. This
is the heart of the Direct Comparison Test: the two directions give different
conclusions (convergence from the upper bound, divergence from the lower
bound).

THE TWO FUNDAMENTAL PRINCIPLES

  PRINCIPLE 1 (CONVERGENCE FROM ABOVE):
    If the larger series Σ bₙ converges, then the smaller series Σ aₙ
    converges.

  PRINCIPLE 2 (DIVERGENCE FROM BELOW):
    If the smaller series Σ bₙ diverges, then the larger series Σ aₙ
    diverges.

The other two "directions" (smaller diverges, larger converges) give NO
information. This asymmetry is the single most important structural fact
about the Direct Comparison Test.

WHY COMPARISON IS USEFUL

  Many series have no elementary closed form for their sum (e.g., Σ 1/n²,
  Σ 1/n³, Σ 1/(n² + 5)). We can't directly compute the sum. But we can often
  determine whether the sum is FINITE by bounding the series between known
  series. Comparison tests answer the CONVERGENCE question even when the
  sum cannot be evaluated explicitly.

  This is what makes comparison tests powerful: they decide convergence
  without needing the sum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DIRECT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Direct Comparison Test compares the terms of two positive series directly.

THE STATEMENT

  Suppose:

    0 ≤ aₙ ≤ bₙ    for all n ≥ N

  (for some N; "eventually" the inequality holds).

  Then there are two cases.

CASE 1: THE LARGER SERIES CONVERGES

  If:

    Σ bₙ converges,

  then:

    Σ aₙ also converges.

WHY?

  Because aₙ ≤ bₙ, the partial sums of Σ aₙ are bounded above by the partial
  sums of Σ bₙ:

    a₁ + a₂ + … + aₙ ≤ b₁ + b₂ + … + bₙ.

  Since Σ bₙ converges, its partial sums have a finite limit (are bounded
  above). Therefore, the partial sums of Σ aₙ are also bounded above (and
  they are increasing since aₙ ≥ 0). By the Monotone Convergence Theorem,
  the partial sums of Σ aₙ converge. Hence Σ aₙ converges. ∎

CASE 2: THE SMALLER SERIES DIVERGES

  If:

    0 ≤ bₙ ≤ aₙ    and    Σ bₙ diverges,

  then:

    Σ aₙ also diverges.

WHY?

  Because aₙ ≥ bₙ ≥ 0, the partial sums of Σ aₙ are at least as large as the
  partial sums of Σ bₙ:

    a₁ + a₂ + … + aₙ ≥ b₁ + b₂ + … + bₙ.

  Since Σ bₙ diverges and bₙ ≥ 0, its partial sums go to +∞. Therefore, the
  partial sums of Σ aₙ also go to +∞. Hence Σ aₙ diverges. ∎

THE TWO RULES IN ONE LINE EACH

  For convergence:  0 ≤ aₙ ≤ bₙ and Σ bₙ converges ⇒ Σ aₙ converges.
  For divergence:   0 ≤ bₙ ≤ aₙ and Σ bₙ diverges ⇒ Σ aₙ diverges.

THE ESSENTIAL REQUIREMENT

  Both aₙ and bₙ must be NONNEGATIVE (eventually). If either series has
  negative terms, the Direct Comparison Test (in its standard positive-term
  form) does NOT apply. For series with negative terms, either take absolute
  values (to test absolute convergence) or use the Alternating Series Test
  or other tools.

THE "EVENTUALLY" CLAUSE

  The inequality 0 ≤ aₙ ≤ bₙ must hold for all n ≥ N, for some threshold N.
  Finitely many initial terms do not affect convergence. This is convenient
  because many inequalities only hold for large n (e.g., n² + 5 > n² holds
  for all n ≥ 1, but 3n + 2 ≤ 5n holds for all n ≥ 1 as well; some
  inequalities only hold for n ≥ 2 or n ≥ 3, and that is fine).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE TWO RULES TO MEMORIZE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These are the two most important rules of the Direct Comparison Test.

FOR CONVERGENCE

  If:

    0 ≤ aₙ ≤ bₙ    (eventually)

  and:

    Σ bₙ converges,

  then:

    Σ aₙ converges.

  MNEMONIC: "Small thing is controlled by a convergent big thing."

  "Your series aₙ is SMALLER than a known convergent series bₙ. Therefore
  your series also converges."

FOR DIVERGENCE

  If:

    0 ≤ bₙ ≤ aₙ    (eventually)

  and:

    Σ bₙ diverges,

  then:

    Σ aₙ diverges.

  MNEMONIC: "Big thing contains a divergent small thing."

  "Your series aₙ is LARGER than a known divergent series bₙ. Therefore your
  series also diverges."

THE TWO "USELESS" DIRECTIONS

  The other two combinations give NO conclusion:

  - 0 ≤ aₙ ≤ bₙ with Σ bₙ DIVERGENT: NO conclusion. (Your series is smaller
    than a divergent series; it might converge or diverge.)

  - 0 ≤ bₙ ≤ aₙ with Σ bₙ CONVERGENT: NO conclusion. (Your series is larger
    than a convergent series; it might converge or diverge.)

  These "useless" directions are the source of the most common mistakes in
  applying the Direct Comparison Test (Section 18).

THE VISUAL PICTURE

    Σ bₙ CONVERGES  (big thing has finite total)
        │
        │ 0 ≤ aₙ ≤ bₙ
        ▼
    Σ aₙ CONVERGES  (small thing has even smaller total)

    Σ bₙ DIVERGES   (small thing has infinite total)
        │
        │ 0 ≤ bₙ ≤ aₙ
        ▼
    Σ aₙ DIVERGES   (big thing has even bigger total)

  In both diagrams, the inequality goes "in the same direction" as the
  conclusion: the smaller series inherits convergence from the larger
  convergent one, and the larger series inherits divergence from the smaller
  divergent one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY COMPARISON WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  0 ≤ aₙ ≤ bₙ.

Imagine adding all the terms:

  a₁ + a₂ + a₃ + …

and:

  b₁ + b₂ + b₃ + ….

Since each aₙ is no larger than bₙ, the sum of the aₙ's cannot grow faster
than the sum of the bₙ's:

  a₁ + a₂ + … + a_N ≤ b₁ + b₂ + … + b_N    for every N.

Therefore:

  - If Σ bₙ has a finite total, then Σ aₙ must also have a finite total.
    (Formally: the partial sums of Σ aₙ are bounded above by the partial
    sums of Σ bₙ, which are bounded above by the sum of Σ bₙ. Since the
    partial sums of Σ aₙ are also increasing (aₙ ≥ 0), they converge by the
    Monotone Convergence Theorem.)

  - Contrapositively, if Σ aₙ has an infinite total, then Σ bₙ must also
    have an infinite total. (This is the divergence half, in the appropriate
    direction.)

THE PROOF IN THREE LINES

  Let S_N = a₁ + … + a_N and T_N = b₁ + … + b_N.

  Hypothesis: 0 ≤ aₙ ≤ bₙ, so 0 ≤ S_N ≤ T_N for all N.

  If Σ bₙ converges, then T_N → L < ∞, so S_N ≤ L for all N. The sequence
  (S_N) is increasing (aₙ ≥ 0) and bounded above. By the Monotone Convergence
  Theorem, S_N converges. Hence Σ aₙ converges. ∎

THE KEY INSIGHT

  Comparison works because of the MONOTONICITY of partial sums for positive
  terms. A series with nonnegative terms has increasing partial sums; whether
  it converges depends on whether the partial sums are BOUNDED ABOVE. The
  Direct Comparison Test is essentially a boundedness argument for partial
  sums.

  This is why the Direct Comparison Test requires nonnegativity: without it,
  the partial sums are not necessarily increasing, and the boundedness
  argument breaks down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. BENCHMARK SERIES: WHAT YOU SHOULD KNOW BY HEART
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Comparison Tests work by reducing a new series to one of the benchmark
series whose convergence is already known. You must know these benchmarks by
heart.

THE p-SERIES

  Σₙ₌₁^∞ 1/nᵖ

  CONVERGES when:

    p > 1.

  DIVERGES when:

    p ≤ 1.

EXAMPLES

  Σ 1/n²  →  converges (p = 2 > 1).
  Σ 1/n³  →  converges (p = 3 > 1).
  Σ 1/n^1.5  →  converges (p = 1.5 > 1).
  Σ 1/n^0.5  →  diverges (p = 0.5 ≤ 1).
  Σ 1/√n = Σ 1/n^(1/2)  →  diverges (p = 1/2 ≤ 1).
  Σ 1/n  →  diverges (p = 1).
  Σ 1/n^(2/3)  →  diverges (p = 2/3 ≤ 1).

THE HARMONIC SERIES

  Σₙ₌₁^∞ 1/n  →  diverges.

  This is the p-series with p = 1. It is the borderline case (and diverges).
  It is the most frequently used divergent benchmark.

THE GEOMETRIC SERIES

  Σₙ₌₀^∞ a rⁿ  (or Σₙ₌₁^∞ a rⁿ)

  CONVERGES when:

    |r| < 1.

  DIVERGES when:

    |r| ≥ 1.

EXAMPLES

  Σ 1/2ⁿ = Σ (1/2)ⁿ  →  converges (r = 1/2, |r| < 1).
  Σ 2/3ⁿ = Σ 2·(1/3)ⁿ  →  converges (r = 1/3).
  Σ 2ⁿ  →  diverges (r = 2 > 1).
  Σ (−1)ⁿ  →  diverges (r = −1, |r| = 1).

OTHER USEFUL BENCHMARKS

  Σ 1/n!  →  converges (ratio test: L = 1/(n+1) → 0 < 1).

  Σ 1/(n ln n)  →  diverges (integral test).

  Σ 1/(n (ln n)²)  →  converges (integral test).

  Σ (−1)ⁿ/n  →  converges (alternating harmonic, conditional).

THE PRIORITY ORDER FOR BENCHMARKS

  When choosing a comparison series, prefer:

  1. p-series (simplest and most useful).
  2. Geometric series (when the terms involve exponential growth/decay).
  3. Harmonic series (p-series with p = 1, for borderline divergence).
  4. Known convergent series like Σ 1/n², Σ 1/n³.

  For rational functions of n, the p-series is almost always the right
  benchmark.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EXAMPLE: PROVING CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/(n² + 5).

We want to determine whether it converges.

STEP 1: IDENTIFY THE BENCHMARK

  For large n, n² + 5 behaves like n², so 1/(n² + 5) behaves like 1/n².
  The benchmark is the p-series Σ 1/n² (which converges, since p = 2 > 1).

STEP 2: ESTABLISH THE INEQUALITY

  Notice that:

    n² + 5 > n²    for all n ≥ 1.

  Taking reciprocals (both sides positive):

    1/(n² + 5) < 1/n².

  Therefore:

    0 < 1/(n² + 5) < 1/n²    for all n ≥ 1.

STEP 3: APPLY THE DIRECT COMPARISON TEST

  We have:

    0 ≤ aₙ ≤ bₙ

  with:

    aₙ = 1/(n² + 5)    and    bₙ = 1/n².

  And we know:

    Σ 1/n² converges (p = 2 > 1).

  Therefore, by the Direct Comparison Test:

    Σ 1/(n² + 5) converges. ✓

THE DIRECTION CHECK

  Our series is SMALLER than the convergent series, so it converges. This is
  the "convergence from above" principle: the smaller series inherits
  convergence from the larger convergent one. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: PROVING DIVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ 1/(n + 5).

We want to determine whether it diverges.

STEP 1: IDENTIFY THE BENCHMARK

  For large n, n + 5 behaves like n, so 1/(n + 5) behaves like 1/n. The
  benchmark is the Harmonic Series Σ 1/n (which diverges).

STEP 2: ESTABLISH THE INEQUALITY

  We know that:

    n + 5 ≤ 6n    for all n ≥ 1.

  (Indeed, n + 5 ≤ 6n ⟺ 5 ≤ 5n ⟺ n ≥ 1. ✓)

  Taking reciprocals:

    1/(n + 5) ≥ 1/(6n).

  Therefore:

    0 < 1/(6n) ≤ 1/(n + 5)    for all n ≥ 1.

STEP 3: APPLY THE DIRECT COMPARISON TEST

  We have:

    0 ≤ bₙ ≤ aₙ

  with:

    aₙ = 1/(n + 5)    and    bₙ = 1/(6n).

  Now:

    Σ 1/(6n) = (1/6) Σ 1/n.

  The Harmonic Series Σ 1/n diverges, so Σ 1/(6n) also diverges (a constant
  multiple of a divergent series diverges).

  Therefore, since bₙ ≤ aₙ and Σ bₙ diverges:

    Σ 1/(n + 5) diverges. ✓

THE DIRECTION CHECK

  Our series is LARGER than the divergent series, so it diverges. This is the
  "divergence from below" principle: the larger series inherits divergence
  from the smaller divergent one. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE WITH A POLYNOMIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (3n + 2)/(n³ + 1).

We want to determine the behavior.

STEP 1: IDENTIFY THE DOMINANT BEHAVIOR

  For large n:

    3n + 2 ~ 3n    (the linear term dominates),
    n³ + 1 ~ n³    (the cubic term dominates).

  Therefore:

    (3n + 2)/(n³ + 1) ~ 3n/n³ = 3/n².

  The benchmark is Σ 3/n², which converges (since p = 2 > 1). So we expect
  the original series to converge.

STEP 2: ESTABLISH A DIRECT COMPARISON

  For n ≥ 1:

    3n + 2 ≤ 3n + 2n = 5n    (since 2 ≤ 2n for n ≥ 1),
    n³ + 1 ≥ n³.

  Therefore:

    (3n + 2)/(n³ + 1) ≤ 5n/n³ = 5/n².

  So:

    0 < (3n + 2)/(n³ + 1) ≤ 5/n²    for all n ≥ 1.

STEP 3: APPLY THE DIRECT COMPARISON TEST

  Since:

    Σ 5/n² = 5 · Σ 1/n²

  converges (p = 2 > 1), and our terms are bounded above by 5/n², the Direct
  Comparison Test gives:

    Σ (3n + 2)/(n³ + 1) converges. ✓

THE LESSON

  The Direct Comparison Test often requires a bit of algebraic creativity
  to establish the inequality. The Limit Comparison Test (Section 10) avoids
  the inequality by computing a ratio limit instead usually easier.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE USING THE HARMONIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (2n + 1)/(n² + 3).

We want to determine the behavior.

STEP 1: IDENTIFY THE DOMINANT BEHAVIOR

  For large n:

    2n + 1 ~ 2n,
    n² + 3 ~ n².

  Therefore:

    (2n + 1)/(n² + 3) ~ 2n/n² = 2/n.

  The benchmark is Σ 2/n = 2 · Σ 1/n, which diverges (Harmonic Series). So
  we expect the original series to diverge.

STEP 2: ESTABLISH A DIRECT COMPARISON

  For n ≥ 1:

    2n + 1 ≥ 2n,
    n² + 3 ≤ n² + 3n² = 4n²    (since 3 ≤ 3n² for n ≥ 1).

  Therefore:

    (2n + 1)/(n² + 3) ≥ 2n/(4n²) = 1/(2n).

  So:

    0 < 1/(2n) ≤ (2n + 1)/(n² + 3)    for all n ≥ 1.

STEP 3: APPLY THE DIRECT COMPARISON TEST

  Since:

    Σ 1/(2n) = (1/2) Σ 1/n

  diverges (Harmonic Series), and our terms are bounded below by 1/(2n), the
  Direct Comparison Test gives:

    Σ (2n + 1)/(n² + 3) diverges. ✓

THE LESSON

  For divergence, you need a LOWER bound that is a divergent series. Finding
  such a bound often requires slightly loosening the denominator (to make the
  fraction larger) or tightening the numerator (to make the fraction larger).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE LIMIT COMPARISON TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes it is difficult to establish a direct inequality. In that situation,
the Limit Comparison Test is often much easier.

THE STATEMENT

  Suppose:

    aₙ > 0    and    bₙ > 0    for all sufficiently large n.

  Calculate:

    L = lim_{n→∞} aₙ/bₙ.

  THE THREE CASES

  CASE A: 0 < L < ∞

    Then:

      Σ aₙ and Σ bₙ either both converge or both diverge.

    "Same behavior."

  CASE B: L = 0

    Then:

      If Σ bₙ converges, then Σ aₙ converges.

    (The series aₙ is "much smaller" than bₙ, so if bₙ converges, aₙ also
    converges.)

  CASE C: L = ∞

    Then:

      If Σ bₙ diverges, then Σ aₙ diverges.

    (The series aₙ is "much larger" than bₙ, so if bₙ diverges, aₙ also
    diverges.)

THE MAIN CASE

  In practice, Case A (0 < L < ∞) is by far the most common and most useful.
  Cases B and C are occasionally useful but secondary. For most problems,
  choosing bₙ so that L is a finite positive number is straightforward.

WHY IT WORKS (CASE A)

  If aₙ/bₙ → L with 0 < L < ∞, then eventually:

    L/2 ≤ aₙ/bₙ ≤ 2L.

  Multiplying by bₙ:

    (L/2) bₙ ≤ aₙ ≤ 2L bₙ.

  So aₙ is bounded above and below by constant multiples of bₙ. By the Direct
  Comparison Test, both series have the same convergence behavior. ∎

THE KEY IDEA

  If aₙ and bₙ are asymptotic ("same size" for large n, up to a constant
  factor), then their series behave the same way. The Limit Comparison Test
  formalizes this: it replaces the pointwise inequality with a limit ratio,
  which is usually much easier to compute than an explicit inequality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: LIMIT COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (3n + 2)/(n³ + 1).

STEP 1: CHOOSE THE BENCHMARK

  For large n, the dominant behavior is:

    (3n + 2)/(n³ + 1) ~ 3n/n³ = 3/n².

  So choose:

    bₙ = 1/n².

  (The constant 3 can be absorbed into the ratio L; we use bₙ = 1/n² for
  simplicity.)

STEP 2: COMPUTE THE RATIO LIMIT

  Calculate:

    L = lim_{n→∞} aₙ/bₙ
      = lim_{n→∞} [(3n + 2)/(n³ + 1)] / [1/n²]
      = lim_{n→∞} n²(3n + 2)/(n³ + 1)
      = lim_{n→∞} (3n³ + 2n²)/(n³ + 1).

  Divide numerator and denominator by n³:

    L = lim_{n→∞} (3 + 2/n)/(1 + 1/n³)
      = (3 + 0)/(1 + 0)
      = 3.

STEP 3: CHECK THE CASE

  We have:

    0 < L = 3 < ∞.

  So Case A applies: Σ aₙ and Σ bₙ have the same behavior.

STEP 4: APPLY THE BENCHMARK VERDICT

  We know:

    Σ 1/n² converges (p = 2 > 1).

  Therefore:

    Σ (3n + 2)/(n³ + 1) converges. ✓

THE LESSON

  The Limit Comparison Test avoids all the algebraic gymnastics of finding
  an explicit inequality (compare with Section 8). Computing a ratio limit is
  usually much more straightforward. This is why the Limit Comparison Test
  is often preferred in practice.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. HOW TO CHOOSE bₙ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is often the hardest part of applying the Limit Comparison Test. The
key is to look at the dominant terms.

THE PRINCIPLE

  For large n, keep only the highest powers of n in numerator and denominator
  (and any other dominant factors like exponentials or factorials). The
  resulting simplified expression is the candidate bₙ.

WORKED EXAMPLE 12.1: RATIONAL FUNCTION

  Consider:

    aₙ = (5n³ + 2n + 1)/(7n⁵ + 4n² + 8).

  For very large n, the highest powers dominate:

    5n³ + 2n + 1 ~ 5n³,
    7n⁵ + 4n² + 8 ~ 7n⁵.

  Therefore:

    aₙ ~ 5n³/(7n⁵) = 5/(7n²).

  So a natural comparison is:

    bₙ = 1/n².

  Since Σ 1/n² converges, the original series converges. ✓

WORKED EXAMPLE 12.2: WITH A SQUARE ROOT

  Consider:

    aₙ = 1/√(n² + 1).

  For large n:

    √(n² + 1) ~ √(n²) = n.

  So:

    aₙ ~ 1/n.

  Choose:

    bₙ = 1/n.

  Since Σ 1/n diverges, the original series diverges. ✓

WORKED EXAMPLE 12.3: WITH A CUBE ROOT

  Consider:

    aₙ = 1/∛(n⁵ + 1).

  For large n:

    ∛(n⁵ + 1) ~ ∛(n⁵) = n^(5/3).

  So:

    aₙ ~ 1/n^(5/3).

  Choose:

    bₙ = 1/n^(5/3).

  Since Σ 1/n^(5/3) converges (p = 5/3 > 1), the original series converges. ✓

WORKED EXAMPLE 12.4: WITH MIXED POWERS

  Consider:

    aₙ = (n² + √n)/(n⁴ + n³).

  For large n:

    Numerator: n² + √n ~ n² (since n² dominates √n).
    Denominator: n⁴ + n³ ~ n⁴ (since n⁴ dominates n³).

  So:

    aₙ ~ n²/n⁴ = 1/n².

  Choose bₙ = 1/n².

  Since Σ 1/n² converges, the original series converges. ✓

WORKED EXAMPLE 12.5: WITH LOGARITHMIC FACTORS

  Consider:

    aₙ = 1/(n² ln n).

  For large n:

    aₙ = 1/(n² ln n) < 1/n²

  (since ln n > 1 for n ≥ 3).

  So choose:

    bₙ = 1/n².

  Compute the ratio limit:

    L = lim_{n→∞} [1/(n² ln n)] / [1/n²] = lim_{n→∞} 1/ln n = 0.

  We are in Case B (L = 0). Since Σ bₙ = Σ 1/n² converges, the Limit
  Comparison Test (Case B) gives:

    Σ 1/(n² ln n) converges. ✓

  (Or use Direct Comparison: 1/(n² ln n) ≤ 1/n² for n ≥ 3, and Σ 1/n²
  converges, so the series converges. Even simpler.)

WORKED EXAMPLE 12.6: WITH LOGARITHMIC NUMERATOR

  Consider:

    aₙ = ln n / n².

  For large n, ln n grows slower than any power of n. So:

    aₙ = ln n / n² = (ln n)/n².

  Choose bₙ = 1/n^1.5 (for example, any p with 1 < p < 2 works).

  Compute:

    L = lim_{n→∞} [ln n / n²] / [1/n^1.5] = lim_{n→∞} ln n / n^0.5 = 0.

  Case B: L = 0. Since Σ 1/n^1.5 converges (p = 1.5 > 1), the Limit
  Comparison Test gives:

    Σ ln n / n² converges. ✓

WORKED EXAMPLE 12.7: WITH LOGARITHMIC DENOMINATOR

  Consider:

    aₙ = 1/(n ln n).

  For large n:

    aₙ = 1/(n ln n).

  This is smaller than 1/n, so choose bₙ = 1/n? Then L = lim (1/(n ln n))/
  (1/n) = lim 1/ln n = 0. Case B: L = 0. Since Σ bₙ = Σ 1/n DIVERGES, Case B
  gives NO conclusion. ✗

  Try instead bₙ = 1/(n · something smaller than ln n)? Hmm, the usual
  comparison is with Σ 1/(n^1.1) or Σ 1/(n (ln n)²), but the direct approach
  is via the integral test: ∫ dx/(x ln x) = ln(ln x), which diverges. So
  Σ 1/(n ln n) diverges.

  For the Limit Comparison Test to work cleanly, you would need a benchmark
  that is known to diverge and is asymptotically comparable. Since
  1/(n ln n) is smaller than 1/n, comparing with 1/n gives L = 0 (Case B,
  no divergence conclusion). Comparing with 1/(n^p) for p < 1 gives L = ∞
  (Case C, but bₙ = 1/n^p diverges for p < 1, so Case C gives: if Σ bₙ
  diverges then Σ aₙ diverges which does apply! Let's verify:

  Take bₙ = 1/n^0.9 (p = 0.9 < 1, so Σ bₙ diverges).

    L = lim [1/(n ln n)] / [1/n^0.9] = lim n^(−0.1)/ln n = lim 1/(n^0.1 ln n) = 0.

  Hmm, this gives L = 0, which is Case B (not Case C). And Case B says: if Σ
  bₙ converges then Σ aₙ converges. Since Σ bₙ DIVERGES (for p = 0.9), Case B
  gives no conclusion.

  Try bₙ = 1/n^(1/2)? L = lim [1/(n ln n)]/[1/n^0.5] = lim n^(−0.5)/ln n = 0.
  Case B again, no conclusion.

  In general, 1/(n ln n) is between 1/n^(1+ε) (convergent) and 1/n (divergent),
  so no pure p-series benchmark gives a Case A or Case C conclusion. This is
  why the integral test (or a direct comparison with Σ 1/(n^p) for suitable
  p, combined with the integral test) is needed.

  CONCLUSION: the Limit Comparison Test does not handle all series. For
  logarithmically borderline series like Σ 1/(n ln n), the integral test is
  usually the right tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. A VERY USEFUL SHORTCUT FOR RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For series of the form:

  Σ (polynomial in n)/(polynomial in n),

look at the degrees of numerator and denominator.

THE DEGREE-COMPARISON RULE

  Suppose:

    aₙ = P(n)/Q(n),

  with:

    deg P = m    and    deg Q = k.

  Then for large n:

    aₙ ~ C · n^(m−k)

  where C is the ratio of leading coefficients. Equivalently:

    aₙ ~ C / n^(k−m).

  Therefore:

    - If k − m > 1: Σ aₙ converges (compare with 1/n^(k−m), p > 1).
    - If k − m = 1: Σ aₙ diverges (compare with 1/n, the harmonic series).
    - If k − m ≤ 0: Σ aₙ diverges (the terms do not approach 0, or the
      terms behave like n^(something ≥ 0), which does not decay).

THE RULE IN ONE LINE

  Look at the degree gap (denominator degree minus numerator degree):

    gap > 1 → converges;
    gap = 1 → diverges;
    gap ≤ 0 → diverges (and terms don't → 0).

WORKED EXAMPLE 13.1

  aₙ = (n² + 3)/(n⁵ + 1).

  Numerator degree 2, denominator degree 5. Gap = 3.

  aₙ ~ 1/n³, Σ 1/n³ converges (p = 3 > 1).

  So Σ aₙ converges. ✓

WORKED EXAMPLE 13.2

  aₙ = (n⁴ + 2)/(3n⁵ + 7).

  Numerator degree 4, denominator degree 5. Gap = 1.

  aₙ ~ 1/(3n), Σ 1/n diverges.

  So Σ aₙ diverges. ✓

WORKED EXAMPLE 13.3

  aₙ = (n³ + 1)/(n³ + 2).

  Numerator and denominator both degree 3. Gap = 0.

  aₙ → 1 ≠ 0. By the nth-term test, Σ aₙ diverges. ✓

WORKED EXAMPLE 13.4

  aₙ = (2n² + n)/(3n² + 1).

  Gap = 0. aₙ → 2/3 ≠ 0. Series diverges. ✓

WORKED EXAMPLE 13.5

  aₙ = n²/(n³ + 1).

  Gap = 1. aₙ ~ 1/n. Series diverges. ✓

WORKED EXAMPLE 13.6

  aₙ = n/(n³ + 1).

  Gap = 2. aₙ ~ 1/n². Series converges. ✓

THE EXTENSION TO RADICALS

  The degree-comparison rule extends to expressions with radicals by treating
  n^(p/q) as a fractional degree p/q. For example:

  aₙ = 1/√(n³ + 1) ~ 1/n^(3/2).

  Denominator "degree" is 3/2 (from √(n³)), numerator degree 0. Gap = 3/2 > 1.
  So Σ aₙ converges. ✓

  aₙ = 1/√(n + 1) ~ 1/n^(1/2).

  Gap = 1/2 < 1. Σ aₙ diverges. ✓

  aₙ = 1/∛(n² + 1) ~ 1/n^(2/3).

  Gap = 2/3 < 1. Σ aₙ diverges. ✓

  aₙ = (n + 1)/√(n³ + n) ~ n/n^(3/2) = 1/n^(1/2).

  Numerator degree 1, denominator degree 3/2. Gap = 3/2 − 1 = 1/2 < 1. Series
  diverges. ✓

THE GENERALIZED RULE

  For an expression whose dominant numerator term is n^m and dominant
  denominator term is n^k (with m, k real, possibly fractional):

    aₙ ~ C / n^(k−m).

  The series behaves like Σ 1/n^(k−m):
    - k − m > 1: converges.
    - k − m ≤ 1: diverges.

  This is the "fractional-degree comparison" rule, and it handles most
  radical series in one line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ANOTHER EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (n⁴ + 2)/(3n⁵ + 7).

The dominant terms are n⁴ (numerator) and 3n⁵ (denominator).

Thus:

  aₙ ~ n⁴/(3n⁵) = 1/(3n).

Therefore, compare with:

  1/n.

Since the Harmonic Series diverges:

  Σ (n⁴ + 2)/(3n⁵ + 7) diverges. ✓

THE LIMIT COMPARISON VERIFICATION

  Set bₙ = 1/n. Compute:

    L = lim [(n⁴ + 2)/(3n⁵ + 7)] / (1/n)
      = lim n(n⁴ + 2)/(3n⁵ + 7)
      = lim (n⁵ + 2n)/(3n⁵ + 7)
      = lim (1 + 2/n⁴)/(3 + 7/n⁵)
      = 1/3.

  L = 1/3 ∈ (0, ∞). Case A: same behavior as Σ 1/n, which diverges. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. DIRECT COMPARISON VS. LIMIT COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two tests are related but used differently.

  FEATURE            DIRECT COMPARISON        LIMIT COMPARISON
  ─────────────────  ───────────────────────  ──────────────────────────────
  METHOD             Direct inequality        Calculate a limit
  MAIN REQUIREMENT   aₙ ≤ bₙ or bₙ ≤ aₙ      0 < L < ∞ (usually)
  DIFFICULTY         Sometimes difficult      Often easier
  BEST FOR           Simple inequalities      Similar-looking expressions
  COMMON BENCHMARK   p-series, geometric      p-series, geometric
  CONCLUSION         One-sided (convergence   Same behavior (both converge
                     or divergence)           or both diverge)
  FAILURE MODE       Wrong inequality         L = 0 or L = ∞ (needs Case B
                     direction (gives no      or C; not "same behavior")
                     conclusion)              
  NEGATIVITY         Requires aₙ, bₙ ≥ 0      Requires aₙ, bₙ > 0

THE DECISION GUIDE

  When should you use which?

  - USE DIRECT COMPARISON when you can easily write an inequality between
    your series and a known benchmark series. This is often the case when
    your series is obtained from a benchmark by "perturbing" it slightly
    (e.g., n² + 5 vs n², or n + 5 vs n).

  - USE LIMIT COMPARISON when you can compute the asymptotic behavior of aₙ
    (dominant terms) and identify the benchmark, but establishing an explicit
    inequality is awkward. This is the more common situation for rational
    functions and expressions with radicals.

  - USE DIRECT COMPARISON FOR DIVERGENCE when you can find a smaller
    divergent benchmark (often easier than finding a larger divergent one).

  - USE LIMIT COMPARISON FOR THE HARD CASE of log-over-power or
    exponential-over-polynomial expressions, where the dominant-term
    analysis is easier than an explicit inequality.

THE RECOMMENDED STRATEGY

  1. Identify the dominant behavior of aₙ (for large n).
  2. Identify the corresponding benchmark bₙ (p-series or geometric).
  3. Try the Limit Comparison Test first (compute L = lim aₙ/bₙ).
     - If 0 < L < ∞: use the benchmark verdict.
     - If L = 0 and Σ bₙ converges: conclude convergence.
     - If L = ∞ and Σ bₙ diverges: conclude divergence.
     - If the case is inconclusive (L = 0 with Σ bₙ diverging, or L = ∞
       with Σ bₙ converging): switch to a different benchmark or use the
       Direct Comparison Test.
  4. If the Limit Comparison is inconclusive, try Direct Comparison.

  The Limit Comparison Test is often the fastest route, but the Direct
  Comparison Test sometimes gives a cleaner proof when the inequality is
  easy to spot.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. A CRITICAL WARNING ABOUT INEQUALITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most common mistakes. Understanding the direction of the
inequality is essential.

THE TRAP

  Suppose:

    0 < aₙ < bₙ.

  And suppose:

    Σ bₙ DIVERGES.

  Can we conclude that:

    Σ aₙ DIVERGES?

  NO! This tells us NOTHING.

COUNTEREXAMPLE

  Consider:

    1/n² < 1/n    for all n ≥ 2.

  We know:

    Σ 1/n diverges (Harmonic Series).

  But:

    Σ 1/n² converges (p = 2 > 1).

  So:

    smaller than a divergent series ≠ necessarily divergent.

  In fact, ANY series that converges is "smaller than some divergent series"
  (for example, every convergent series is eventually smaller than Σ 1/n,
  since even Σ 1/n² is smaller than Σ 1/n). So the comparison "aₙ < bₙ and
  Σ bₙ diverges" is almost vacuous: it applies to nearly every convergent
  series.

THE SYMMETRIC TRAP

  Suppose:

    aₙ > bₙ

  and:

    Σ bₙ CONVERGES.

  Can we conclude that:

    Σ aₙ CONVERGES?

  NO! This tells us NOTHING.

COUNTEREXAMPLE

  Consider:

    1/n > 1/n²    for all n ≥ 2.

  We know:

    Σ 1/n² converges.

  But:

    Σ 1/n diverges.

  So:

    larger than a convergent series ≠ necessarily convergent.

THE LESSON

  The ONLY valid directions for the Direct Comparison Test are:

    - SMALLER than CONVERGENT ⇒ CONVERGENT.
    - LARGER than DIVERGENT ⇒ DIVERGENT.

  The other two combinations (smaller than divergent, larger than convergent)
  give no information.

THE MEMORY TRICK

  Think of it as "pushing in the direction of the known verdict":

    - Convergent verdict pushes DOWN to smaller series: if the big one
      converges, the small one converges.
    - Divergent verdict pushes UP to larger series: if the small one
      diverges, the big one diverges.

  The "push" direction is always from the benchmark to the conclusion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BEST MEMORY TRICK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Think of the comparison like this:

FOR CONVERGENCE

  You need to put your series UNDER a known convergent series:

    0 ≤ aₙ ≤ bₙ    where Σ bₙ converges.

  Then:

    Σ aₙ converges.

  "Under a convergent roof."

FOR DIVERGENCE

  You need to put your series ABOVE a known divergent series:

    0 ≤ bₙ ≤ aₙ    where Σ bₙ diverges.

  Then:

    Σ aₙ diverges.

  "Above a divergent floor."

THE VISUAL PICTURE

  For convergence:

    [convergent bₙ]
    ┌────────────────────┐
    │   (your aₙ ≤ bₙ)    │
    └────────────────────┘
         converges

  For divergence:

    ┌────────────────────┐
    │   (your aₙ ≥ bₙ)    │
    └────────────────────┘
    [divergent bₙ]
         diverges

  In both cases, the inequality places your series on the "safe" side of the
  benchmark: the side that inherits the benchmark's verdict.

THE LIMIT COMPARISON SIMPLIFICATION

  If you use the Limit Comparison Test (0 < L < ∞), the direction doesn't
  matter: both series have the same behavior. So the Limit Comparison Test
  sidesteps the direction issue entirely which is why it's often preferred.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPARISON WITH COMMON SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When doing comparison problems, these are the series you should immediately
recognize.

HARMONIC SERIES

  Σ 1/n    diverges.

  (p-series with p = 1; the borderline divergent case.)

p-SERIES

  Σ 1/nᵖ    converges iff p > 1, diverges iff p ≤ 1.

  Examples:
    Σ 1/n²    converges.
    Σ 1/n³    converges.
    Σ 1/n^(1/2)    diverges.
    Σ 1/n^(3/2)    converges.

GEOMETRIC SERIES

  Σ a rⁿ    converges iff |r| < 1, diverges iff |r| ≥ 1.

  Examples:
    Σ 1/2ⁿ    converges.
    Σ (2/3)ⁿ    converges.
    Σ 2ⁿ    diverges.
    Σ (−1)ⁿ    diverges (|r| = 1).

OTHER USEFUL BENCHMARKS

  Σ 1/n!    converges (ratio test).
  Σ 1/(n ln n)    diverges (integral test).
  Σ 1/(n (ln n)²)    converges (integral test).

THE BENCHMARK SELECTION GUIDE

  Given aₙ, identify the "shape" of the terms:

  - Pure powers of n: use p-series.
  - Exponentials (rⁿ): use geometric series.
  - Factorials (n!): use ratio test (not comparison tests, typically).
  - Mixed powers and logs: use p-series with a slightly shifted exponent
    (see Section 12).
  - Rational functions: use p-series with exponent equal to the degree gap
    (see Section 13).

  In practice, the p-series is the benchmark for most comparison problems
  involving rational and radical expressions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 19.1 (DIRECT COMPARISON, CONVERGENCE)

  Does Σ 1/(n² + 5) converge?

  Direct comparison: n² + 5 > n², so 1/(n² + 5) < 1/n². Since Σ 1/n²
  converges, the series CONVERGES. ✓

EXAMPLE 19.2 (DIRECT COMPARISON, DIVERGENCE)

  Does Σ 1/(n + 5) diverge?

  Direct comparison: n + 5 ≤ 6n, so 1/(n + 5) ≥ 1/(6n). Since Σ 1/(6n)
  diverges, the series DIVERGES. ✓

EXAMPLE 19.3 (DIRECT COMPARISON, CONVERGENCE)

  Does Σ 1/(n² + n) converge?

  Direct comparison: n² + n > n², so 1/(n² + n) < 1/n². Since Σ 1/n²
  converges, the series CONVERGES. ✓

EXAMPLE 19.4 (DIRECT COMPARISON, DIVERGENCE)

  Does Σ 1/(n + n²) diverge? Wait n + n² = n(1 + n) ≥ n², so 1/(n + n²)
  ≤ 1/n². That gives convergence, not divergence.

  Actually: Σ 1/(n + n²) = Σ 1/(n(n+1)) converges (telescoping:
  1/[n(n+1)] = 1/n − 1/(n+1); the telescoping sum = 1). So this series
  CONVERGES. ✓

  The Direct Comparison: 1/(n + n²) ≤ 1/n² for all n ≥ 1, and Σ 1/n²
  converges, so series converges. ✓

EXAMPLE 19.5 (LIMIT COMPARISON, CONVERGENCE)

  Does Σ (3n + 2)/(n³ + 1) converge?

  Dominant: 3n/n³ = 3/n². Benchmark: 1/n².

  L = lim [(3n + 2)/(n³ + 1)] / (1/n²) = lim (3n³ + 2n²)/(n³ + 1) = 3.

  0 < 3 < ∞: same behavior as Σ 1/n², which converges.

  So the series CONVERGES. ✓

EXAMPLE 19.6 (LIMIT COMPARISON, DIVERGENCE)

  Does Σ (2n + 1)/(n² + 3) diverge?

  Dominant: 2n/n² = 2/n. Benchmark: 1/n.

  L = lim [(2n + 1)/(n² + 3)] / (1/n) = lim (2n² + n)/(n² + 3) = 2.

  0 < 2 < ∞: same behavior as Σ 1/n, which diverges.

  So the series DIVERGES. ✓

EXAMPLE 19.7 (LIMIT COMPARISON, CONVERGENCE)

  Does Σ (n² + 3)/(n⁵ + 1) converge?

  Dominant: n²/n⁵ = 1/n³. Benchmark: 1/n³.

  L = lim [(n² + 3)/(n⁵ + 1)] / (1/n³) = lim (n⁵ + 3n³)/(n⁵ + 1) = 1.

  0 < 1 < ∞: same behavior as Σ 1/n³, which converges.

  So the series CONVERGES. ✓

EXAMPLE 19.8 (LIMIT COMPARISON, DIVERGENCE)

  Does Σ (n⁴ + 2)/(3n⁵ + 7) diverge?

  Dominant: n⁴/(3n⁵) = 1/(3n). Benchmark: 1/n.

  L = lim [(n⁴ + 2)/(3n⁵ + 7)] / (1/n) = lim (n⁵ + 2n)/(3n⁵ + 7) = 1/3.

  0 < 1/3 < ∞: same behavior as Σ 1/n, which diverges.

  So the series DIVERGES. ✓

EXAMPLE 19.9 (LIMIT COMPARISON, CONVERGENCE, MIXED POWERS)

  Does Σ (n + 1)/(n² + 1) diverge?

  Dominant: n/n² = 1/n. Benchmark: 1/n.

  L = lim [(n + 1)/(n² + 1)] / (1/n) = lim (n² + n)/(n² + 1) = 1.

  Same behavior as Σ 1/n (divergent). So the series DIVERGES. ✓

EXAMPLE 19.10 (LIMIT COMPARISON, CONVERGENCE, RADICAL)

  Does Σ 1/√(n² + 1) diverge?

  Dominant: 1/√(n²) = 1/n. Benchmark: 1/n.

  L = lim [1/√(n² + 1)] / (1/n) = lim n/√(n² + 1) = lim 1/√(1 + 1/n²) = 1.

  Same behavior as Σ 1/n (divergent). So the series DIVERGES. ✓

EXAMPLE 19.11 (LIMIT COMPARISON, CONVERGENCE, RADICAL)

  Does Σ 1/√(n³ + 1) converge?

  Dominant: 1/√(n³) = 1/n^(3/2). Benchmark: 1/n^(3/2).

  L = lim [1/√(n³ + 1)] / [1/n^(3/2)] = lim n^(3/2)/√(n³ + 1)
      = lim 1/√(1 + 1/n³) = 1.

  Same behavior as Σ 1/n^(3/2) (convergent, p = 3/2 > 1). So the series
  CONVERGES. ✓

EXAMPLE 19.12 (LIMIT COMPARISON, DIVERGENCE, RADICAL)

  Does Σ 1/(n + √n) diverge?

  Dominant: n dominates √n, so 1/(n + √n) ~ 1/n. Benchmark: 1/n.

  L = lim [1/(n + √n)] / (1/n) = lim n/(n + √n) = lim 1/(1 + 1/√n) = 1.

  Same behavior as Σ 1/n (divergent). So the series DIVERGES. ✓

EXAMPLE 19.13 (LIMIT COMPARISON, CONVERGENCE, RADICAL)

  Does Σ 1/(n² + √n) converge?

  Dominant: n² dominates √n, so 1/(n² + √n) ~ 1/n². Benchmark: 1/n².

  L = lim [1/(n² + √n)] / (1/n²) = lim n²/(n² + √n) = 1.

  Same behavior as Σ 1/n² (convergent). So the series CONVERGES. ✓

EXAMPLE 19.14 (DIRECT COMPARISON, CONVERGENCE, LOGARITHM)

  Does Σ 1/(n² ln n) converge (for n ≥ 2)?

  For n ≥ 2, ln n > 0, so n² ln n > n²? NO: ln n > 1 for n ≥ 3, so
  n² ln n > n² for n ≥ 3. Wait, ln n > 1 iff n > e, so for n ≥ 3 (integer),
  ln n > 1. So n² ln n > n² · 1 = n², so 1/(n² ln n) < 1/n².

  By Direct Comparison with Σ 1/n² (convergent): the series CONVERGES. ✓

EXAMPLE 19.15 (DIRECT COMPARISON, DIVERGENCE, LOGARITHM)

  Does Σ 1/(n ln n) diverge (for n ≥ 2)?

  We have 1/(n ln n) < 1/n (since ln n > 1 for n ≥ 3). But Σ 1/n diverges,
  and 1/(n ln n) is SMALLER than 1/n: Direct Comparison gives no conclusion.

  Try: 1/(n ln n) ≥ 1/n² for n large enough. Check: 1/(n ln n) ≥ 1/n²
  ⟺ n² ≥ n ln n ⟺ n ≥ ln n. This holds for all n ≥ 1 (since n grows
  faster than ln n). So 1/(n ln n) ≥ 1/n². And Σ 1/n² converges but
  that's the "smaller than convergent" case (aₙ ≥ bₙ with Σ bₙ convergent),
  which gives NO divergence conclusion either.

  Hmm. To prove divergence of Σ 1/(n ln n), the Direct Comparison Test with
  p-series doesn't work cleanly. The standard approach is the INTEGRAL TEST:

    ∫₂^∞ dx/(x ln x) = [ln(ln x)]₂^∞ = ∞.

  So Σ 1/(n ln n) DIVERGES. ✓

  (This is a known limitation: the comparison tests do not always resolve
  logarithmic borderline cases. The integral test is the tool for these.)

EXAMPLE 19.16 (DIRECT COMPARISON, CONVERGENCE, SQUARE ROOT)

  Does Σ 1/√(n³ + 1) converge?

  n³ + 1 > n³, so √(n³ + 1) > √(n³) = n^(3/2). Taking reciprocals:

    1/√(n³ + 1) < 1/n^(3/2).

  Since Σ 1/n^(3/2) converges (p = 3/2 > 1), the series CONVERGES. ✓

EXAMPLE 19.17 (DIRECT COMPARISON, DIVERGENCE, SQUARE ROOT)

  Does Σ 1/√(n + 1) diverge?

  n + 1 ≤ n + n = 2n for n ≥ 1, so √(n + 1) ≤ √(2n) = √2 · √n.

  Therefore:

    1/√(n + 1) ≥ 1/(√2 · √n) = (1/√2) · 1/n^(1/2).

  Since Σ 1/n^(1/2) diverges (p = 1/2 ≤ 1), and our terms are bounded below
  by a constant multiple of 1/n^(1/2):

    Σ 1/√(n + 1) DIVERGES. ✓

EXAMPLE 19.18 (LIMIT COMPARISON, CONVERGENCE, EXPONENTIAL)

  Does Σ n/2ⁿ converge?

  Dominant: 2ⁿ grows much faster than n, so the terms behave like n · 2^(−n).
  But the benchmark is the geometric series: Σ 1/2ⁿ converges (r = 1/2 < 1).

  L = lim [n/2ⁿ] / [1/2ⁿ] = lim n = ∞.

  Case C: L = ∞. Case C says: if Σ bₙ diverges, then Σ aₙ diverges. But
  Σ bₙ = Σ 1/2ⁿ CONVERGES, so Case C is inconclusive (doesn't apply). ✗

  Try: the Ratio Test. aₙ = n/2ⁿ. Ratio |aₙ₊₁/aₙ| = [(n+1)/2^(n+1)] / [n/2ⁿ]
  = (n+1)/(2n) → 1/2 < 1. So the series CONVERGES (by Ratio Test). ✓

  (This shows that the Limit Comparison Test is not always the right tool.
   Exponential-vs-polynomial series are usually best handled by the Ratio
   Test.)

EXAMPLE 19.19 (RATIO TEST ALTERNATIVE)

  Does Σ n²/2ⁿ converge?

  Ratio test: |aₙ₊₁/aₙ| = [(n+1)²/2^(n+1)]/[n²/2ⁿ] = (n+1)²/(2n²) → 1/2 < 1.
  CONVERGES. ✓

EXAMPLE 19.20 (MIXED: EXPONENTIAL AND POLYNOMIAL)

  Does Σ 2ⁿ/n² diverge?

  Ratio test: |aₙ₊₁/aₙ| = [2^(n+1)/(n+1)²] / [2ⁿ/n²] = 2n²/(n+1)² → 2 > 1.
  DIVERGES. ✓

  Also: nth-term test fails since aₙ = 2ⁿ/n² → ∞. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMPARISON TABLE OF COMMON SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered series and their
comparison-test classifications.

  SERIES                              BENCHMARK           VERDICT
  ──────────────────────────────────  ──────────────────  ───────────────────
  Σ 1/n²                              p = 2               converges
  Σ 1/n³                              p = 3               converges
  Σ 1/n                               p = 1               diverges
  Σ 1/√n                              p = 1/2             diverges
  Σ 1/n^(3/2)                         p = 3/2             converges
  Σ 1/(n² + 5)                        1/n²                converges
  Σ 1/(n + 5)                         1/n                 diverges
  Σ 1/(n² + n)                        1/n²                converges
  Σ 1/(n² − n)  (n ≥ 2)               1/n²                converges
  Σ 1/(n + √n)                        1/n                 diverges
  Σ 1/(n² + √n)                       1/n²                converges
  Σ 1/√(n² + 1)                       1/n                 diverges
  Σ 1/√(n³ + 1)                       1/n^(3/2)           converges
  Σ 1/√(n + 1)                        1/n^(1/2)           diverges
  Σ (3n + 2)/(n³ + 1)                 1/n²                converges
  Σ (2n + 1)/(n² + 3)                 1/n                 diverges
  Σ (n² + 3)/(n⁵ + 1)                 1/n³                converges
  Σ (n⁴ + 2)/(3n⁵ + 7)                1/n                 diverges
  Σ (n + 1)/(n² + 1)                  1/n                 diverges
  Σ 1/(n² ln n)  (n ≥ 2)              1/n²                converges
  Σ 1/(n ln n)  (n ≥ 2)               integral test       diverges
  Σ n/2ⁿ                               ratio test          converges
  Σ n²/2ⁿ                              ratio test          converges
  Σ 2ⁿ/n²                              ratio test          diverges
  Σ 1/n!                               ratio test          converges
  Σ 1/(n² + 1)                        1/n²                converges
  Σ 1/(n³ + 2n)                       1/n³                converges
  Σ n/(n³ + 1)                        1/n²                converges
  Σ (n³ + 1)/(n⁴ + 2)                 1/n                 diverges
  Σ (n + 2)/(n³ + n)                  1/n²                converges
  Σ 1/∛(n² + 1)                       1/n^(2/3)           diverges
  Σ 1/∛(n³ + 1)                       1/n                 diverges
  Σ 1/∛(n⁵ + 1)                       1/n^(5/3)           converges

THE PATTERNS

  - Rational functions: compare degree gap (Section 13).
  - Radicals: fractional degrees (Section 13).
  - Exponentials vs. polynomials: Ratio Test is better than comparison.
  - Logarithms: compare with slightly adjusted power series.
  - Logarithmically borderline (like 1/(n ln n)): integral test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (ANALYSIS)

  - Determining the convergence of p-series and generalized p-series.
  - Convergence of power series at the endpoints of the radius of convergence:
    the series Σ aₙ Rⁿ at x = ±R often reduces to a p-series or a comparison
    problem.
  - Fourier series convergence: comparing Fourier coefficients to p-series
    determines whether the series converges absolutely or conditionally.
  - Asymptotic series and error bounds: comparison techniques bound the
    remainder of numerical approximations.

PROBABILITY AND STATISTICS

  - Determining whether expected values and higher moments exist:
    E[|X|ᵏ] = Σ |xₙ|ᵏ pₙ is often a comparison problem (is the series
    bounded by a convergent p-series or not?).
  - Tail bounds for distributions: comparison with known series gives
    bounds on tail probabilities.

PHYSICS

  - Perturbation theory: determining whether perturbation expansions converge
    or are asymptotic (usually requires comparison tests).
  - Lattice sums in solid-state physics: comparing Coulomb or dipole sums
    over infinite lattices uses comparison tests to determine convergence.
  - Renormalization group: determining convergence radii of perturbative
    expansions.

ENGINEERING

  - Signal processing: determining whether the energy or power of a signal
    (expressed as a series) is finite.
  - Numerical methods: error analysis of iterative algorithms often involves
    comparison of error series to benchmark series.
  - Structural stability: convergence of mode expansions in vibration
    analysis.

EVERYDAY ANALOGIES

  - Comparing debts: if your total monthly debt payments are smaller than a
    known finite credit line, your total debt is finite. If they are larger
    than a known infinite payment schedule (like paying $1 forever), your
    total debt is infinite.
  - Comparing stacking: if you stack blocks of decreasing height, and the
    heights sum to a finite total, your stack has finite height. If they
    sum to infinity, the stack is infinitely tall.
  - Comparing resource consumption: if your annual consumption is less than
    the total available resource, you never run out. If it exceeds a known
    infinite supply, you do run out.

THE UNIFYING IDEA

  Comparison tests are the "boundedness principle" applied to series: a
  positive-term series converges iff its partial sums are bounded above. The
  Direct Comparison Test realizes this by bounding the partial sums above
  by the partial sums of a known convergent series. The Limit Comparison
  Test replaces the pointwise bound with an asymptotic bound (aₙ ≈ L·bₙ),
  which is often easier to verify. Together, the two tests reduce almost
  every positive-term series to a benchmark series whose convergence is
  known, making the determination of convergence a routine matter.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. USING THE WRONG DIRECTION OF THE INEQUALITY.
     The most common mistake. The valid directions are:
       - SMALLER than CONVERGENT ⇒ CONVERGENT.
       - LARGER than DIVERGENT ⇒ DIVERGENT.
     The "useless" directions (smaller than divergent, larger than convergent)
     give no information. Always check which direction your inequality goes.

  2. APPLYING COMPARISON TO A SERIES WITH NEGATIVE TERMS.
     The Direct Comparison Test requires aₙ ≥ 0 (and bₙ ≥ 0). For series
     with negative terms (e.g., alternating series), you must either test
     absolute convergence (apply comparison to |aₙ|), or use the Alternating
     Series Test, or use other tools. Applying comparison directly to signed
     series is invalid.

  3. CHOOSING THE WRONG BENCHMARK SERIES.
     If you choose a benchmark bₙ whose behavior differs from aₙ, the Limit
     Comparison Test gives L = 0 or L = ∞ (Case B or C), and may not resolve
     the convergence. Choosing the benchmark requires identifying the dominant
     behavior of aₙ correctly.

  4. FORGETTING THE LIMIT COMPARISON TEST'S THREE CASES.
     Many students only remember "0 < L < ∞ → same behavior." But L = 0 and
     L = ∞ are also informative (in specific directions). Know all three
     cases:
       - 0 < L < ∞: same behavior.
       - L = 0: aₙ is much smaller; if Σ bₙ converges then Σ aₙ converges.
       - L = ∞: aₙ is much larger; if Σ bₙ diverges then Σ aₙ diverges.

  5. USING THE WRONG bₙ IN THE LIMIT COMPARISON TEST.
     For aₙ = (3n + 2)/(n³ + 1), choosing bₙ = 1/n (instead of 1/n²) gives
     L = lim n(3n + 2)/(n³ + 1) = 0 (Case B). Since Σ 1/n DIVERGES, Case B
     is inconclusive. The right choice is bₙ = 1/n² (giving L = 3, Case A,
     conclusive). Choosing the benchmark correctly is essential.

  6. NOT CHECKING THE CASE BEFORE CONCLUDING "SAME BEHAVIOR."
     The "same behavior" conclusion applies ONLY when 0 < L < ∞. If L = 0
     or L = ∞, the series do NOT have the same behavior; different cases
     apply. Verify the case before drawing conclusions.

  7. MIS-COMPUTING THE LIMIT L.
     A common error is computing the limit of aₙ/bₙ (which is 0 for many
     reasonable choices of bₙ) rather than bₙ/aₙ or a different ratio. Make
     sure you are computing aₙ/bₙ as stated, and that the limit is finite
     positive.

  8. FORGETTING THE NONNEGATIVITY REQUIREMENT.
     The Direct Comparison Test requires aₙ, bₙ ≥ 0. The Limit Comparison
     Test requires aₙ, bₙ > 0. Applying either test to series with negative
     or zero terms (without taking absolute values first) is invalid.

  9. USING COMPARISON ON SERIES WHERE RATIO TEST IS SIMPLER.
     For series involving factorials or exponentials (e.g., Σ 1/n!, Σ n/2ⁿ),
     the Ratio Test is usually simpler than comparison. Comparison tests
     are best for rational, radical, and power-like expressions.

  10. USING COMPARISON ON LOGARITHMIC BORDERLINE SERIES.
      For Σ 1/(n ln n) and Σ 1/(n (ln n)²), the comparison tests with p-series
      do not cleanly resolve the question. The integral test is the standard
      tool for these cases.

  11. MIS-IDENTIFYING THE DOMINANT TERM.
      For aₙ = (n + √n)/(n² + n), the dominant numerator is n (not √n), and
      the dominant denominator is n² (not n). So aₙ ~ n/n² = 1/n (divergent).
      Missing the dominant terms gives the wrong benchmark.

  12. FORGETTING THAT THE INEQUALITY MUST HOLD FOR ALL SUFFICIENTLY LARGE n.
      The inequality 0 ≤ aₙ ≤ bₙ must hold for all n ≥ N (for some threshold
      N). Checking it for only a few initial terms is insufficient; finitely
      many exceptional terms can be absorbed, but if the inequality fails for
      infinitely many n (even sparsely), the test does not apply.

  13. ASSUMING THE INEQUALITY 0 ≤ aₙ ≤ bₙ NEEDS TO HOLD FOR ALL n.
      Actually, it only needs to hold for all n ≥ N for some N. The first
      few terms do not affect convergence. So if the inequality holds for
      n ≥ 3 but not for n = 1, 2, the test still applies.

  14. FORGETTING THAT THE CONSTANT MULTIPLE DOES NOT AFFECT CONVERGENCE.
      Σ c/n² has the same convergence behavior as Σ 1/n² (for any c > 0).
      The constant factor can be dropped when choosing the benchmark, as
      long as the limit L ends up finite and positive.

  15. MIS-USING THE LIMIT COMPARISON TEST TO CONCLUDE DIVERGENCE WHEN L = 0.
      If L = 0 and Σ bₙ diverges, the Limit Comparison Test gives NO
      conclusion (Case B requires Σ bₙ to converge). To prove divergence,
      you need L = ∞ (with Σ bₙ divergent), or a different benchmark, or
      the Direct Comparison Test.

  16. CONFUSING "Σ aₙ CONVERGES" WITH "aₙ → 0."
      The nth-term test gives a necessary condition: if aₙ ↛ 0, Σ aₙ diverges.
      But aₙ → 0 does NOT guarantee convergence (e.g., aₙ = 1/n → 0 but
      Σ 1/n diverges). Comparison tests address convergence of the series,
      not just the sequence of terms.

  17. IGNORING THE nth-TERM TEST.
      If aₙ ↛ 0, the series diverges immediately (by the nth-term test).
      There is no need for comparison. Checking the nth-term test first
      often saves work.

  18. MIS-APPLYING THE DEGREE-GAP RULE TO NON-RATIONAL FUNCTIONS.
      The degree-gap rule (Section 13) applies to rational functions and
      expressions reducible to fractional powers. It does NOT apply to
      exponential/polynomial combinations (like 2ⁿ/n²), where the Ratio Test
      is needed.

  19. CONFUSING COMPARISON TESTS WITH RATIO/ROOT TESTS.
      Comparison tests compare aₙ with a benchmark bₙ whose series is known.
      Ratio and root tests compute a limit (|aₙ₊₁/aₙ| or |aₙ|^(1/n)) and
      compare it to 1. They are different tools; mixing them up is a
      conceptual error.

  20. FORGETTING THE LIMIT COMPARISON TEST REQUIRES POSITIVE TERMS.
      "aₙ > 0 and bₙ > 0" is required. For series with negative terms (even
      alternating series), taking |aₙ| first (to test absolute convergence)
      or using other tests is needed.

  21. MIS-COMPUTING THE BENCHMARK LIMIT FOR RADICALS.
      For aₙ = 1/√(n² + 1), choosing bₙ = 1/n and computing L = lim aₙ/bₙ =
      lim n/√(n² + 1) = lim 1/√(1 + 1/n²) = 1 (Case A, same behavior as
      Σ 1/n, divergent). But if you compute bₙ/aₙ instead, you get 1 too
      (both ratios have the same limit for this case). Be consistent: use
      aₙ/bₙ as stated.

  22. FORGETTING TO CHECK THAT THE BENCHMARK ITSELF IS KNOWN.
      You can only use a benchmark series if you KNOW its convergence
      behavior. Choosing an unknown series as the benchmark is circular.
      Use only standard benchmarks: p-series, geometric, harmonic, factorial,
      etc.

  23. ASSUMING THE LIMIT COMPARISON TEST ALWAYS APPLIES.
      The Limit Comparison Test requires 0 < L < ∞ for the "same behavior"
      conclusion. For L = 0 or L = ∞, the test is inconclusive (unless you use
      the specific Cases B or C). In practice, if your L is 0 or ∞, you may
      need to try a different benchmark or a different test.

  24. MIXING UP THE DIRECTION OF THE RATIO IN LIMIT COMPARISON.
      Compute L = lim aₙ/bₙ (not bₙ/aₙ). The three cases are stated in terms
      of aₙ/bₙ:
        - L = lim aₙ/bₙ = 0 means aₙ is MUCH SMALLER than bₙ.
        - L = lim aₙ/bₙ = ∞ means aₙ is MUCH LARGER than bₙ.
      Getting the ratio backward reverses the interpretation of L = 0 and
      L = ∞.

  25. CONFUSING THE "EVENTUALLY" CLAUSE WITH "FOR ALL n."
      Convergence tests (including comparison tests) consider the tail of
      the series. An inequality that holds for all n ≥ N (not necessarily
      all n ≥ 1) suffices. This is convenient and often necessary (some
      inequalities only hold beyond a threshold).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Does Σ 1/(n² + 1) converge?
     Solution: 1/(n² + 1) < 1/n², Σ 1/n² converges. CONVERGES. ✓

  2. Does Σ 1/(n + 1) diverge?
     Solution: 1/(n + 1) ≥ 1/(2n) for n ≥ 1 (since n + 1 ≤ 2n), Σ 1/(2n)
     diverges. DIVERGES. ✓

  3. Does Σ 1/(n² − 1) converge (n ≥ 2)?
     Solution: 1/(n² − 1) = 1/[(n−1)(n+1)]. For n ≥ 2: n² − 1 ≥ n²/2
     (check: n² − 1 ≥ n²/2 ⟺ n² ≥ 2 ⟺ n ≥ 2). So 1/(n² − 1) ≤ 2/n².
     Σ 2/n² converges. CONVERGES. ✓

  4. Does Σ 1/(n² + 5) converge?
     Solution: 1/(n² + 5) < 1/n², Σ 1/n² converges. CONVERGES. ✓

  5. Does Σ 1/(n + 5) diverge?
     Solution: 1/(n + 5) ≥ 1/(6n) for n ≥ 1, Σ 1/(6n) diverges. DIVERGES. ✓

  6. Does Σ (3n + 2)/(n³ + 1) converge?
     Solution: Limit comparison with 1/n²: L = lim (3n³ + 2n²)/(n³ + 1) = 3.
     CONVERGES. ✓

  7. Does Σ (2n + 1)/(n² + 3) diverge?
     Solution: Limit comparison with 1/n: L = lim (2n² + n)/(n² + 3) = 2.
     DIVERGES. ✓

  8. Does Σ (n² + 3)/(n⁵ + 1) converge?
     Solution: Limit comparison with 1/n³: L = lim (n⁵ + 3n³)/(n⁵ + 1) = 1.
     CONVERGES. ✓

  9. Does Σ (n⁴ + 2)/(3n⁵ + 7) diverge?
     Solution: Limit comparison with 1/n: L = lim (n⁵ + 2n)/(3n⁵ + 7) = 1/3.
     DIVERGES. ✓

  10. Does Σ (n + 1)/(n² + 1) diverge?
      Solution: Limit comparison with 1/n: L = lim (n² + n)/(n² + 1) = 1.
      DIVERGES. ✓

  11. Does Σ (2n² + 1)/(n³ + n) converge?
      Solution: Dominant: 2n²/n³ = 2/n. Limit comparison with 1/n: L = 2.
      DIVERGES. ✓

  12. Does Σ (n³ + 1)/(n⁵ + n²) converge?
      Solution: Dominant: n³/n⁵ = 1/n². Limit comparison with 1/n²: L = 1.
      CONVERGES. ✓

  13. Does Σ 1/√(n² + 1) diverge?
      Solution: Limit comparison with 1/n: L = lim n/√(n² + 1) = 1.
      DIVERGES. ✓

  14. Does Σ 1/√(n³ + 1) converge?
      Solution: Limit comparison with 1/n^(3/2): L = 1. CONVERGES. ✓

  15. Does Σ 1/√(n + 1) diverge?
      Solution: 1/√(n + 1) ≥ 1/√(2n) = (1/√2)/√n (since n + 1 ≤ 2n for
      n ≥ 1). Σ 1/√n diverges. DIVERGES. ✓

  16. Does Σ 1/∛(n² + 1) diverge?
      Solution: Limit comparison with 1/n^(2/3): L = 1. p = 2/3 ≤ 1, so
      DIVERGES. ✓

  17. Does Σ 1/∛(n³ + 1) diverge?
      Solution: Limit comparison with 1/n: L = 1. DIVERGES. ✓

  18. Does Σ 1/∛(n⁵ + 1) converge?
      Solution: Limit comparison with 1/n^(5/3): L = 1. p = 5/3 > 1, so
      CONVERGES. ✓

  19. Does Σ 1/(n + √n) diverge?
      Solution: Limit comparison with 1/n: L = 1. DIVERGES. ✓

  20. Does Σ 1/(n² + √n) converge?
      Solution: Limit comparison with 1/n²: L = 1. CONVERGES. ✓

  21. Does Σ 1/(√n + n) diverge?
      Solution: Same as #19: 1/(√n + n) ~ 1/n. DIVERGES. ✓

  22. Does Σ 1/(√n + n²) converge?
      Solution: ~ 1/n². Limit comparison with 1/n²: L = 1. CONVERGES. ✓

  23. Does Σ 1/(n ln n) diverge?
      Solution: Integral test (not comparison): ∫₂^∞ dx/(x ln x) = ∞.
      DIVERGES. ✓

  24. Does Σ 1/(n² ln n) converge?
      Solution: 1/(n² ln n) ≤ 1/n² for n ≥ 3 (ln n > 1). Σ 1/n² converges.
      CONVERGES. ✓

  25. Does Σ n/2ⁿ converge?
      Solution: Ratio test: L = 1/2 < 1. CONVERGES. ✓

  26. Does Σ n²/2ⁿ converge?
      Solution: Ratio test: L = 1/2 < 1. CONVERGES. ✓

  27. Does Σ 2ⁿ/n² diverge?
      Solution: Ratio test: L = 2 > 1. DIVERGES. ✓

  28. Does Σ 1/n! converge?
      Solution: Ratio test: L = 0. CONVERGES. ✓

  29. Does Σ 1/(n² + 2n + 1) converge?
      Solution: 1/(n² + 2n + 1) = 1/(n + 1)². Compare with 1/n²: 1/(n + 1)²
      < 1/n². Σ 1/n² converges. CONVERGES. ✓

  30. Does Σ 1/(n³ + 2n) converge?
      Solution: 1/(n³ + 2n) < 1/n³. Σ 1/n³ converges. CONVERGES. ✓

  31. Does Σ (n² + 1)/(n⁴ + n) converge?
      Solution: Dominant: n²/n⁴ = 1/n². Limit comparison with 1/n²: L = 1.
      CONVERGES. ✓

  32. Does Σ (2n³ + 1)/(n⁴ + 2) diverge?
      Solution: Dominant: 2n³/n⁴ = 2/n. Limit comparison with 1/n: L = 2.
      DIVERGES. ✓

  33. Does Σ (n + 1)/(n² + n) diverge?
      Solution: (n + 1)/(n² + n) = (n + 1)/[n(n + 1)] = 1/n. DIVERGES
      (harmonic series). ✓

  34. Does Σ (2n² + 3)/(n³ + n) diverge?
      Solution: Dominant: 2/n. Limit comparison with 1/n: L = 2. DIVERGES. ✓

  35. Does Σ 1/(n² + 2n) converge?
      Solution: 1/(n² + 2n) < 1/n². CONVERGES. ✓

  36. Does Σ 1/(n³ + 2n²) converge?
      Solution: 1/(n³ + 2n²) < 1/n³. CONVERGES. ✓

  37. Does Σ (n + 2)/(n³ + n) converge?
      Solution: Dominant: n/n³ = 1/n². Limit comparison with 1/n²: L = 1.
      CONVERGES. ✓

  38. Does Σ (n² + 1)/(n² + 2) diverge?
      Solution: Limit is 1 (terms don't → 0). nth-term test: DIVERGES. ✓

  39. Does Σ (n + 1)/√(n⁴ + 1) converge?
      Solution: Dominant: n/n² = 1/n. DIVERGES. ✓

  40. Does Σ (n² + 1)/√(n⁵ + 1) diverge?
      Solution: Dominant: n²/n^(5/2) = n^(−1/2) = 1/√n. DIVERGES. ✓

  41. Does Σ 1/(n^(2/3) + 1) diverge?
      Solution: ~ 1/n^(2/3). DIVERGES (p = 2/3 ≤ 1). ✓

  42. Does Σ 1/(n^(2/3) + 1) diverge?
      Solution: ~ 1/n^(2/3). DIVERGES. ✓

  43. Does Σ 1/(n³ + √n) converge?
      Solution: n³ dominates √n (for large n), so 1/(n³ + √n) ~ 1/n³.
      CONVERGES. ✓

  44. Does Σ 1/(n^(3/2) + 1) converge?
      Solution: 1/(n^(3/2) + 1) ~ 1/n^(3/2). CONVERGES. ✓

  45. Does Σ 1/(n^(1/2) + n^(1/3)) diverge?
      Solution: n^(1/2) dominates n^(1/3), so ~ 1/n^(1/2). DIVERGES. ✓

  46. Does Σ 1/(n^(4/5) + 1) diverge?
      Solution: ~ 1/n^(4/5). p = 4/5 ≤ 1. DIVERGES. ✓

  47. Does Σ (n + 1)/(n² + 2n + 1) diverge?
      Solution: (n + 1)/(n + 1)² = 1/(n + 1). DIVERGES. ✓

  48. Does Σ 1/(n² − 2n + 1) diverge? (n ≥ 2)
      Solution: 1/(n² − 2n + 1) = 1/(n − 1)². Let m = n − 1, series
      = Σ 1/m² (m ≥ 1). CONVERGES. ✓

  49. Does Σ (n² − 1)/(n⁴ + 1) converge?
      Solution: Dominant: n²/n⁴ = 1/n². CONVERGES. ✓

  50. Does Σ (n³ + 1)/(n⁴ + n) diverge?
      Solution: Dominant: n³/n⁴ = 1/n. DIVERGES. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DIRECT COMPARISON TEST

    For convergence:  0 ≤ aₙ ≤ bₙ (eventually) and Σ bₙ converges
                      ⇒ Σ aₙ converges.

    For divergence:   0 ≤ bₙ ≤ aₙ (eventually) and Σ bₙ diverges
                      ⇒ Σ aₙ diverges.

    Useless directions: aₙ ≤ bₙ with Σ bₙ divergent (no conclusion);
                        aₙ ≥ bₙ with Σ bₙ convergent (no conclusion).

  LIMIT COMPARISON TEST

    Given aₙ > 0, bₙ > 0, define L = lim_{n→∞} aₙ/bₙ.

    Case A: 0 < L < ∞     →  same behavior (both converge or both diverge).
    Case B: L = 0 and Σ bₙ converges  →  Σ aₙ converges.
    Case C: L = ∞ and Σ bₙ diverges   →  Σ aₙ diverges.

  BENCHMARK SERIES

    p-series:    Σ 1/nᵖ   converges iff p > 1;  diverges iff p ≤ 1.
    Harmonic:    Σ 1/n    diverges (p = 1).
    Geometric:   Σ rⁿ     converges iff |r| < 1;  diverges iff |r| ≥ 1.
    Factorial:   Σ 1/n!   converges (ratio test).

  DOMINANT-TERM STRATEGY

    For rational aₙ = P(n)/Q(n):
      aₙ ~ (leading term of P)/(leading term of Q).

    For radical expressions:
      treat n^(p/q) as fractional degree p/q.

    Degree-gap rule:
      deg Q − deg P > 1  →  converges;
      deg Q − deg P = 1  →  diverges (compare with 1/n);
      deg Q − deg P ≤ 0  →  diverges (terms don't → 0).

  THE nth-TERM TEST (ALWAYS CHECK FIRST)

    If aₙ ↛ 0 (or does not exist), then Σ aₙ diverges.

  THE STRATEGY

    1. Check nth-term test (aₙ → 0 required).
    2. Identify dominant behavior of aₙ as n → ∞.
    3. Choose benchmark bₙ (p-series or geometric).
    4. Try Limit Comparison (compute L = lim aₙ/bₙ).
       - 0 < L < ∞: use benchmark verdict.
       - L = 0 and Σ bₙ converges: conclude convergence.
       - L = ∞ and Σ bₙ diverges: conclude divergence.
       - Otherwise: try a different benchmark or Direct Comparison.
    5. Use Direct Comparison when the inequality is easy to spot.

  THE DEGREE-GAP TABLE

    aₙ ~ 1/n^(k−m) where m = deg(numerator), k = deg(denominator):
      k − m > 1  →  converges.
      k − m ≤ 1  →  diverges.

  THE "USELESS DIRECTIONS" WARNING

    The two combinations
      aₙ ≤ bₙ and Σ bₙ diverges      →  no conclusion.
      aₙ ≥ bₙ and Σ bₙ converges     →  no conclusion.
    Must use the appropriate direction:
      aₙ ≤ bₙ and Σ bₙ converges     →  Σ aₙ converges.
      aₙ ≥ bₙ and Σ bₙ diverges      →  Σ aₙ diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Comparison Tests determine the convergence or divergence of an infinite
series by comparing it with a known series.

THE MAIN STRATEGY

  Find what aₙ behaves like for large n, then compare with a familiar
  series usually a p-series Σ 1/nᵖ or a geometric series Σ rⁿ.

THE DIRECT COMPARISON TEST

  For convergence:  aₙ ≤ bₙ and Σ bₙ converges ⇒ Σ aₙ converges.
  For divergence:   aₙ ≥ bₙ and Σ bₙ diverges ⇒ Σ aₙ diverges.

  ("Smaller than convergent ⇒ convergent."
   "Larger than divergent ⇒ divergent.")

THE LIMIT COMPARISON TEST

  Compute L = lim aₙ/bₙ:
    - 0 < L < ∞: same behavior.
    - L = 0 and Σ bₙ converges: Σ aₙ converges.
    - L = ∞ and Σ bₙ diverges: Σ aₙ diverges.

THE SINGLE MOST USEFUL SHORTCUT

  For rational functions of n, compare the highest powers in the numerator
  and denominator:

    aₙ ~ n^(numerator degree) / n^(denominator degree) = n^(num − den).

  Then the series behaves like Σ 1/n^(den − num), a p-series with
  p = den − num:
    - p > 1: converges.
    - p ≤ 1: diverges.

  Equivalently, using the degree gap (denominator degree minus numerator
  degree):
    - gap > 1: converges.
    - gap ≤ 1: diverges.

EXAMPLES

  (n³ + 5)/(n⁷ + 2) ~ 1/n⁴: p = 4 > 1, converges.

  (n⁴ + 1)/(n⁵ + 3) ~ 1/n: p = 1, diverges (harmonic).

  (n² + 1)/(n² + 2) ~ 1: terms don't → 0, diverges.

  (n + 1)/(n³ + 1) ~ 1/n²: p = 2 > 1, converges.

EASY WAY TO REMEMBER

  To prove convergence, find a bigger convergent series.

  To prove divergence, find a smaller divergent series.

  For rational functions, compare the highest powers.

THE BIG IDEA

  The Comparison Tests are the boundedness principle applied to series: a
  positive-term series converges iff its partial sums are bounded above. The
  Direct Comparison Test realizes this by bounding the partial sums above by
  the partial sums of a known convergent series (for convergence), or below
  by the partial sums of a known divergent series (for divergence). The Limit
  Comparison Test replaces the pointwise inequality with an asymptotic bound
  (aₙ ≈ L·bₙ), which is usually easier to verify. Together, the two tests
  reduce almost every positive-term series to a benchmark series whose
  behavior is known, making the convergence determination routine. The
  essential caution is that the inequality direction matters for the Direct
  Comparison Test (only two of the four possible directions give conclusions),
  and the Limit Comparison Test requires checking which of its three cases
  applies (0 < L < ∞, L = 0, or L = ∞).
`,
  examples: [
    "Σ 1/(n² + 5) converges (compare with 1/n²)",
    "Σ 1/(n + 5) diverges (compare with 1/n)",
    "Σ (3n + 2)/(n³ + 1) converges (limit comparison with 1/n², L = 3)",
    "Σ (2n + 1)/(n² + 3) diverges (limit comparison with 1/n, L = 2)",
    "Σ (n² + 3)/(n⁵ + 1) converges (limit comparison with 1/n³, L = 1)",
    "Σ (n⁴ + 2)/(3n⁵ + 7) diverges (limit comparison with 1/n, L = 1/3)",
    "Σ 1/(n² + n) converges (compare with 1/n²)",
    "Σ 1/(n + √n) diverges (compare with 1/n)",
    "Σ 1/(n² + √n) converges (compare with 1/n²)",
    "Σ 1/√(n² + 1) diverges (compare with 1/n)",
    "Σ 1/√(n³ + 1) converges (compare with 1/n^(3/2))",
    "Σ 1/√(n + 1) diverges (compare with 1/n^(1/2))",
    "Σ 1/∛(n² + 1) diverges (compare with 1/n^(2/3))",
    "Σ 1/∛(n³ + 1) diverges (compare with 1/n)",
    "Σ 1/∛(n⁵ + 1) converges (compare with 1/n^(5/3))",
    "Σ 1/(n² ln n) converges (compare with 1/n²)",
    "Σ 1/(n ln n) diverges (integral test, not comparison)",
    "Σ n/2ⁿ converges (ratio test, L = 1/2)",
    "Σ n²/2ⁿ converges (ratio test, L = 1/2)",
    "Σ 2ⁿ/n² diverges (ratio test, L = 2)",
    "Σ 1/n! converges (ratio test, L = 0)",
    "Σ 1/(n² + 1) converges (compare with 1/n²)",
    "Σ 1/(n³ + 2n) converges (compare with 1/n³)",
    "Σ n/(n³ + 1) converges (compare with 1/n²)",
    "Σ (n³ + 1)/(n⁴ + 2) diverges (compare with 1/n)",
    "Σ (n + 2)/(n³ + n) converges (compare with 1/n²)",
    "Σ (2n³ + 1)/(n⁴ + 2) diverges (compare with 1/n)",
    "Σ (n² + 1)/(n² + 2) diverges (nth-term test, terms → 1)",
    "Σ 1/(n² + 2n + 1) converges (compare with 1/n²)",
    "Σ 1/(n² − 1) converges for n ≥ 2 (compare with 1/n²)",
    "Σ 1/(n + 1) diverges (compare with 1/n)",
    "Σ 1/(n + n²) converges (telescoping; also ≤ 1/n²)",
    "Direct comparison: smaller than convergent ⇒ convergent",
    "Direct comparison: larger than divergent ⇒ divergent",
    "Direct comparison: smaller than divergent ⇒ NO conclusion",
    "Direct comparison: larger than convergent ⇒ NO conclusion",
    "Limit comparison: 0 < L < ∞ ⇒ same behavior",
    "Limit comparison: L = 0 and Σ bₙ converges ⇒ Σ aₙ converges",
    "Limit comparison: L = ∞ and Σ bₙ diverges ⇒ Σ aₙ diverges",
    "Degree-gap rule: gap > 1 ⇒ converges; gap ≤ 1 ⇒ diverges",
    "p-series: Σ 1/nᵖ converges iff p > 1",
    "Harmonic series: Σ 1/n diverges",
    "Geometric series: Σ rⁿ converges iff |r| < 1",
    "nth-term test: aₙ ↛ 0 ⇒ Σ aₙ diverges (always check first)",
  ],
};

export default topic;