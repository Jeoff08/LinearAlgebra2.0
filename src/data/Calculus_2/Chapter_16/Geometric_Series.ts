// filename: GeometricSeries.ts

const topic = {
  id: "geometric-series",
  title: "Geometric Series",
  summary:
    "An expanded, self-contained guide to geometric series. It develops the general form and common ratio, the distinction between geometric sequences and series, the finite-sum formula and its derivation, the infinite-sum formula and the convergence condition |r| < 1, the three-case classification (convergent, divergent for |r| > 1, divergent for |r| = 1), the role of the partial-sum limit, the geometric series as the fundamental power series 1/(1 − x), substitution and re-indexing techniques, the connection to repeating decimals, growth/decay models, and the standard applications in calculus, probability, finance, and physics, worked examples for every case, comparison tables, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A geometric series is an infinite series in which every term is obtained by
multiplying the previous term by the same constant number. That constant is
called the COMMON RATIO.

For example:

  1 + 1/2 + 1/4 + 1/8 + 1/16 + …

Each term is obtained by multiplying the previous term by 1/2. Therefore
r = 1/2, and this is a geometric series.

Geometric series are one of the most important topics in calculus because they
provide the foundation for understanding many later topics, including power
series, Taylor series, Maclaurin series, and convergence tests. The geometric
series is the simplest nontrivial infinite series, and its closed-form sum is
one of the few infinite series whose value can be computed exactly in
elementary terms.

The central idea is this: a geometric series converges if and only if the
common ratio satisfies |r| < 1. When it converges, its sum is a/(1 − r), where
a is the first term. This formula is the prototype for all power-series
manipulations, and it is the source of the fundamental identity
1/(1 − x) = Σ xⁿ for |x| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and of its partial sums
    Sₙ = a₁ + a₂ + … + aₙ;
  - the definition of convergence: Σ aₙ converges if the sequence (Sₙ) has a
    finite limit, and diverges otherwise;
  - the nth-term test for divergence: if aₙ ↛ 0, then Σ aₙ diverges;
  - the basic limit lim_{n→∞} rⁿ: it equals 0 if |r| < 1, equals 1 if r = 1,
    oscillates if r = −1, and diverges to ±∞ (or oscillates with growing
    amplitude) if |r| > 1;
  - the absolute value |r| and the inequality |r| < 1;
  - algebraic manipulation of fractions and powers;
  - the sigma notation Σ and index shifting;
  - the difference between a sequence (a list of terms) and a series (a sum
    of terms);
  - the notion of a partial sum and the relationship between partial sums and
    the infinite sum;
  - the geometric sequence formula: the n-th term is a r^(n−1);
  - the basic power-series notion: a series of the form Σ cₙ xⁿ.

The single most important prerequisite is the LIMIT OF rⁿ AS n → ∞. The
convergence condition |r| < 1 and the sum formula a/(1 − r) both hinge on the
fact that rⁿ → 0 iff |r| < 1. Without this limit, the geometric series
formula cannot be justified.

The second most important prerequisite is the ALGEBRAIC DERIVATION of the
finite-sum formula (Sₙ = a(1 − rⁿ)/(1 − r) for r ≠ 1). This derivation is the
source of the infinite-sum formula, and understanding it is essential for
applying the formula correctly (especially for identifying the first term a and
the common ratio r).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GENERAL FORM OF A GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A geometric series has the form:

  a + ar + ar² + ar³ + ar⁴ + …

where:

  a = first term,
  r = common ratio.

IN SIGMA NOTATION

  Σₙ₌₀^∞ a rⁿ.

(Note the index starts at n = 0 so that the first term is a·r⁰ = a.)

EQUIVALENT FORM STARTING AT n = 1

  Σₙ₌₁^∞ a rⁿ⁻¹.

(The first term is a·r⁰ = a, since n = 1 gives r^(1−1) = r⁰ = 1.)

EXAMPLE

  3 + 6 + 12 + 24 + 48 + …

has:

  a = 3    and    r = 2.

Check: 3·2 = 6, 6·2 = 12, 12·2 = 24, … ✓

THE IMPORTANT IDENTIFICATION TASK

  Given a series, identify a and r:

  - a is the FIRST term (the term at the starting index).
  - r is the ratio of any term to the previous term:
      r = (second term)/(first term) = (third term)/(second term) = ….

  This is often the hardest step in solving geometric-series problems,
  especially when the series is written in a disguised form (e.g., starting
  at n = 1, or with a fractional or negative ratio).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT IS THE COMMON RATIO?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The common ratio is the number used to multiply one term to obtain the next
term.

DEFINITION

  For a sequence a₁, a₂, a₃, …, the common ratio is:

    r = a₂/a₁ = a₃/a₂ = a₄/a₃ = ….

  If all these ratios are equal (and well-defined), the sequence is geometric.

EXAMPLE: 2, 6, 18, 54, 162, …

  Compute the ratios:
    6/2 = 3,
    18/6 = 3,
    54/18 = 3,
    162/54 = 3.

  The ratio is constant: r = 3. So the sequence is geometric. ✓

EXAMPLE: 1, −1/2, 1/4, −1/8, …

  Compute the ratios:
    (−1/2)/1 = −1/2,
    (1/4)/(−1/2) = −1/2,
    (−1/8)/(1/4) = −1/2.

  The ratio is constant: r = −1/2. So the sequence is geometric. ✓

EXAMPLE: 1, 1, 2, 6, 24, …

  Compute the ratios:
    1/1 = 1,
    2/1 = 2,
    6/2 = 3.

  The ratios are NOT constant. So this sequence is NOT geometric. ✓ (It is
  the sequence of factorials, which has a different pattern.)

THE IMPORTANT DISTINCTION

  A geometric series requires the ratio of CONSECUTIVE terms to be CONSTANT.
  If the ratio varies, the series is not geometric, and the geometric-series
  formula does not apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GEOMETRIC SEQUENCE VS. GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two concepts should not be confused.

GEOMETRIC SEQUENCE

  a, ar, ar², ar³, …

  This is simply a LIST of terms. It is a sequence in the sense of a function
  from ℕ to ℝ. It has no "sum" in itself.

GEOMETRIC SERIES

  a + ar + ar² + ar³ + …

  This is the SUM of those terms. It is a series, and the question is whether
  this infinite sum converges (has a finite value) or diverges.

THE EXAMPLE

  Sequence:   1, 1/2, 1/4, 1/8, …    (list of terms).
  Series:     1 + 1/2 + 1/4 + 1/8 + …    (sum of terms).

THE RELATIONSHIP

  The geometric series is the LIMIT OF PARTIAL SUMS of the geometric sequence:

    Series sum = lim_{N→∞} (a + ar + ar² + … + ar^N).

  The geometric sequence gives the terms; the geometric series gives their
  infinite sum.

THE IMPORTANT CONSEQUENCE

  A geometric sequence ALWAYS exists (as a list of terms), regardless of r.
  A geometric series CONVERGES only when |r| < 1; otherwise it DIVERGES (the
  sum has no finite value, though the sequence of terms still exists).

  For example:
    - Sequence 1, 2, 4, 8, … exists and is well-defined for every n.
    - Series 1 + 2 + 4 + 8 + … diverges (the partial sums grow without bound).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE INFINITE GEOMETRIC SERIES FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FORMULA

  Σₙ₌₀^∞ a rⁿ = a/(1 − r)    for |r| < 1.

THE CONDITION

  The formula is valid ONLY when:

    |r| < 1.

  If |r| ≥ 1, the series diverges and the formula does not apply.

THE THREE INGREDIENTS

  1. a is the FIRST TERM (at the starting index).
  2. r is the COMMON RATIO.
  3. |r| < 1 is the CONVERGENCE CONDITION.

  All three must be correctly identified for the formula to give the right
  answer. Mistakes in any of them produce wrong results.

THE FORMULA IN WORDS

  Sum = (first term) / (1 − ratio).

THE MOST IMPORTANT FORMULA IN THIS TOPIC

  This formula, together with the condition |r| < 1, is the central result of
  the topic. Everything else (the finite-sum formula, the derivation, the
  variants for re-indexed series) is built around it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY DOES THE FORMULA WORK? (DERIVATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's derive the formula from scratch.

STEP 1: START WITH A FINITE GEOMETRIC SUM

  Let:

    Sₙ = a + ar + ar² + … + arⁿ.

  (Here Sₙ has n + 1 terms, from a r⁰ to a rⁿ.)

STEP 2: MULTIPLY BOTH SIDES BY r

  rSₙ = ar + ar² + ar³ + … + arⁿ⁺¹.

STEP 3: SUBTRACT (THE TELESCOPING TRICK)

  Sₙ − rSₙ = (a + ar + ar² + … + arⁿ) − (ar + ar² + … + arⁿ⁺¹).

  Almost all terms cancel:

    Sₙ − rSₙ = a − arⁿ⁺¹.

STEP 4: FACTOR BOTH SIDES

  Left side: Sₙ(1 − r).
  Right side: a(1 − rⁿ⁺¹).

  Therefore:

    Sₙ(1 − r) = a(1 − rⁿ⁺¹).

STEP 5: SOLVE FOR Sₙ

  Provided r ≠ 1:

    Sₙ = a(1 − rⁿ⁺¹)/(1 − r).

  This is the FINITE geometric sum formula.

STEP 6: TAKE THE LIMIT AS n → ∞

  If |r| < 1, then rⁿ⁺¹ → 0 as n → ∞. Therefore:

    lim_{n→∞} Sₙ = lim_{n→∞} a(1 − rⁿ⁺¹)/(1 − r) = a(1 − 0)/(1 − r) = a/(1 − r).

  This is the INFINITE geometric sum formula.

THE KEY IDEA OF THE DERIVATION

  The telescoping trick: multiplying by r and subtracting shifts the series by
  one term, so almost everything cancels. The surviving terms are the first
  term a and the "overflow" term arⁿ⁺¹. This reduction from an infinite sum to
  a simple expression is why the geometric series has a closed-form sum.

THE CONVERGENCE CONDITION REVISITED

  The limit step requires rⁿ⁺¹ → 0, which holds iff |r| < 1. If |r| ≥ 1,
  then rⁿ⁺¹ does not tend to 0, and the limit step fails (the partial sums
  either grow without bound or oscillate), giving divergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. FROM FINITE TO INFINITE THE PARTIAL-SUM LIMIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The infinite sum is defined as the LIMIT of the partial sums:

  S = lim_{N→∞} S_N,

where:

  S_N = a + ar + ar² + … + ar^N.

USING THE FINITE-SUM FORMULA

  For r ≠ 1:

    S_N = a(1 − r^(N+1))/(1 − r).

TAKING THE LIMIT

  If |r| < 1:

    lim_{N→∞} r^(N+1) = 0,

  so:

    S = lim_{N→∞} a(1 − r^(N+1))/(1 − r) = a/(1 − r).

  If |r| > 1:

    |r^(N+1)| → ∞,

  so the partial sums S_N grow without bound (or oscillate with growing
  amplitude). The series DIVERGES.

  If r = 1:

    S_N = a + a + … + a = (N + 1)a → ±∞ (or 0 if a = 0).

  The series DIVERGES (unless a = 0, in which case the series is trivially
  0 + 0 + … = 0, but this is a degenerate case).

  If r = −1:

    S_N alternates between a and 0 (for N even: S_N = a; for N odd:
    S_N = a − a + a − … − a = 0). The partial sums oscillate and do not
    converge. The series DIVERGES.

THE UNIFIED CRITERION

  Combining the cases:

    |r| < 1  →  converges, sum a/(1 − r).
    |r| ≥ 1  →  diverges.

  This is the complete classification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHY MUST |r| < 1?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the most important condition in the topic. Its justification has two
parts.

PART 1: NECESSITY (NTH-TERM TEST)

  For any series Σ aₙ to converge, its terms must approach zero:

    lim_{n→∞} aₙ = 0.

  For a geometric series, the terms are a rⁿ. Therefore, a necessary condition
  for convergence is:

    lim_{n→∞} a rⁿ = 0.

  If a ≠ 0, this requires:

    lim_{n→∞} rⁿ = 0.

  The limit lim_{n→∞} rⁿ = 0 holds IF AND ONLY IF |r| < 1.

  So |r| < 1 is NECESSARY for convergence (except in the degenerate case
  a = 0, where the series is trivially 0 + 0 + … = 0).

PART 2: SUFFICIENCY (PARTIAL-SUM LIMIT)

  If |r| < 1, the partial-sum computation of Section 6 gives:

    S_N = a(1 − r^(N+1))/(1 − r) → a/(1 − r) as N → ∞.

  So |r| < 1 is also SUFFICIENT for convergence, and the sum is a/(1 − r).

COMBINING: |r| < 1 is BOTH NECESSARY AND SUFFICIENT for convergence of the
geometric series (when a ≠ 0).

THE INTUITION

  - If |r| < 1, the terms shrink exponentially, so the sum has a chance to
    stabilize to a finite value.
  - If |r| ≥ 1, the terms do not shrink (they stay constant, grow, or
    oscillate), so the series cannot converge.

THE IMPORTANT CONTRAST WITH p-SERIES

  For the p-series Σ 1/nᵖ, the convergence condition is p > 1 (polynomial
  decay). For the geometric series, the convergence condition is |r| < 1
  (exponential decay). Geometric decay is much faster than any polynomial
  decay, which is why geometric series converge for a much wider range of
  ratios.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THREE IMPORTANT CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a geometric series Σₙ₌₀^∞ a rⁿ, there are three major cases (subdividing
|r| ≥ 1 further).

CASE 1: |r| < 1 (CONVERGENCE)

  The terms a rⁿ → 0 (decay exponentially).
  The partial sums converge to a/(1 − r).
  The series CONVERGES with sum:

    S = a/(1 − r).

CASE 2: |r| > 1 (DIVERGENCE TO INFINITY)

  The terms |a rⁿ| → ∞ (grow exponentially).
  The partial sums grow without bound (in magnitude).
  The series DIVERGES.

  (More precisely: if r > 1 and a > 0, S_N → +∞; if r > 1 and a < 0,
  S_N → −∞; if r < −1, the partial sums oscillate with growing amplitude
  and do not converge in any sense.)

CASE 3: |r| = 1 (DIVERGENCE BY NONZERO TERMS OR OSCILLATION)

  SUBCASE 3A: r = 1.

    Terms are a, a, a, a, ….
    If a ≠ 0, the nth-term test fails (aₙ = a ↛ 0), so the series DIVERGES.
    (The partial sums are (N+1)a, which grow without bound.)

  SUBCASE 3B: r = −1.

    Terms are a, −a, a, −a, ….
    If a ≠ 0, the terms oscillate between a and −a, so aₙ ↛ 0. By the
    nth-term test, the series DIVERGES.
    (The partial sums oscillate between 0 and a, so they do not converge.)

THE COMPLETE CLASSIFICATION TABLE

  COMMON RATIO      BEHAVIOR OF TERMS       RESULT
  ────────────────  ──────────────────────  ─────────────────────────
  |r| < 1           shrink exponentially   CONVERGES, sum a/(1 − r)
  |r| > 1           grow exponentially     DIVERGES
  r = 1             constant (a ≠ 0)       DIVERGES (nth-term test)
  r = −1            oscillate (±a)         DIVERGES (nth-term test)
  r = 0             eventually zero        CONVERGES (sum = a)

THE UNIFIED RULE

  |r| < 1   →   converges,
  |r| ≥ 1   →   diverges.

  (The special case r = 0 gives |r| = 0 < 1, so the series converges; the
  terms are a, 0, 0, 0, …, summing to a, consistent with a/(1 − 0) = a.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE 1: BASIC GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Find:

  1 + 1/2 + 1/4 + 1/8 + ….

IDENTIFY

  First term: a = 1.
  Common ratio: r = (1/2)/1 = 1/2.

CHECK CONVERGENCE

  |r| = 1/2 < 1. ✓ (Convergence condition satisfied.)

USE THE FORMULA

  S = a/(1 − r) = 1/(1 − 1/2) = 1/(1/2) = 2.

THEREFORE

  S = 2.

THE GEOMETRIC PICTURE

  The partial sums are:
    S₁ = 1,
    S₂ = 1.5,
    S₃ = 1.75,
    S₄ = 1.875,
    S₅ = 1.9375,
    ….

  They approach 2 from below, never reaching it. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE 2: FIRST TERM IS NOT 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Find:

  3 + 3/2 + 3/4 + 3/8 + ….

IDENTIFY

  First term: a = 3.
  Common ratio: r = (3/2)/3 = 1/2.

CHECK CONVERGENCE

  |r| = 1/2 < 1. ✓

USE THE FORMULA

  S = a/(1 − r) = 3/(1 − 1/2) = 3/(1/2) = 6.

THEREFORE

  S = 6.

THE FACTORIZATION VIEW

  Notice: 3 + 3/2 + 3/4 + … = 3(1 + 1/2 + 1/4 + …) = 3 · 2 = 6.

  So this series is just 3 times the basic geometric series. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE 3: NEGATIVE COMMON RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 − 1/2 + 1/4 − 1/8 + 1/16 − ….

IDENTIFY

  First term: a = 1.
  Common ratio: r = (−1/2)/1 = −1/2.

  Notice the signs alternate: +, −, +, −, +, ….

CHECK CONVERGENCE

  |r| = |−1/2| = 1/2 < 1. ✓

USE THE FORMULA

  S = a/(1 − r) = 1/(1 − (−1/2)) = 1/(1 + 1/2) = 1/(3/2) = 2/3.

THEREFORE

  S = 2/3.

THE SIGN ALTERNATION

  With a negative ratio, the terms alternate in sign, but if |r| < 1, the
  magnitudes shrink and the series still converges. The sum formula works
  with r = −1/2 (negative), giving the same computational structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. NEGATIVE RATIOS AND OSCILLATING PARTIAL SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When −1 < r < 0, the terms alternate signs.

Consider:

  2 − 1 + 1/2 − 1/4 + 1/8 − …

IDENTIFY

  a = 2, r = −1/2.

PARTIAL SUMS

  S₁ = 2,
  S₂ = 2 − 1 = 1,
  S₃ = 1 + 1/2 = 1.5,
  S₄ = 1.5 − 1/4 = 1.25,
  S₅ = 1.25 + 1/8 = 1.375,
  S₆ = 1.375 − 1/16 = 1.3125,
  ….

THE PATTERN

  The partial sums OSCILLATE:
    - Odd partial sums decrease toward 4/3 from above.
    - Even partial sums increase toward 4/3 from below.
    - The oscillation amplitude shrinks to 0.

THE SUM

  S = 2/(1 − (−1/2)) = 2/(3/2) = 4/3.

So:

  2 − 1 + 1/2 − 1/4 + … = 4/3. ✓

THE GENERAL PRINCIPLE

  With −1 < r < 0, the series converges (because |r| < 1), but the partial
  sums oscillate around the limit rather than approaching it monotonically.
  This is a feature of alternating series in general (the alternation of signs
  produces oscillation in the partial sums).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXAMPLE 4: A DIVERGENT GEOMETRIC SERIES (|r| > 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 + 2 + 4 + 8 + 16 + ….

IDENTIFY

  a = 1, r = 2.

CHECK CONVERGENCE

  |r| = 2 > 1. ✗ (Convergence condition FAILS.)

CONCLUSION

  The series DIVERGES.

  The terms grow without bound (1, 2, 4, 8, 16, …), so the nth-term test
  fails (terms do not approach 0). There is no finite sum.

THE GENERAL RULE

  For |r| > 1, the terms |a rⁿ| grow exponentially, so the series diverges.
  This holds regardless of the sign of a (if a = 0, the series is trivially
  0, but this is degenerate).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EXAMPLE 5: RATIO EQUAL TO 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  5 + 5 + 5 + 5 + ….

IDENTIFY

  a = 5, r = 1.

CHECK CONVERGENCE

  |r| = 1 ≥ 1. ✗

DIRECT ARGUMENT (NTH-TERM TEST)

  The terms are all 5 (constant), so they do not approach 0. By the nth-term
  test, the series DIVERGES.

THE PARTIAL SUMS

  S_N = 5(N + 1) → ∞ as N → ∞. ✓

CONCLUSION

  DIVERGES.

THE GENERAL RULE

  For r = 1 (with a ≠ 0), the terms are constant and the nth-term test fails,
  so the series diverges. The partial sums grow without bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. EXAMPLE 6: RATIO EQUAL TO −1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 − 1 + 1 − 1 + 1 − 1 + ….

IDENTIFY

  a = 1, r = −1.

CHECK CONVERGENCE

  |r| = 1 ≥ 1. ✗

DIRECT ARGUMENT

  The terms oscillate between 1 and −1, so they do not approach 0. By the
  nth-term test, the series DIVERGES.

THE PARTIAL SUMS

  S₁ = 1,
  S₂ = 1 − 1 = 0,
  S₃ = 1 − 1 + 1 = 1,
  S₄ = 1 − 1 + 1 − 1 = 0,
  ….

  The partial sums oscillate between 1 and 0 and never settle. ✓

CONCLUSION

  DIVERGES (by oscillation).

THE LESSON

  This example demonstrates why |r| = 1 does NOT satisfy the convergence
  condition. Even though the terms are bounded (they oscillate between 1 and
  −1), they do not approach 0, so the series cannot converge.

  THE IMPORTANT POINT: bounded terms are NOT sufficient for convergence of a
  series. The terms must approach 0 (nth-term test), and for a geometric
  series, this requires |r| < 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. FINDING THE SUM WHEN THE SERIES STARTS AT n = 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Be careful with the starting index.

Suppose:

  Σₙ₌₁^∞ a rⁿ.

THE FIRST TERM IS NOT a

  At n = 1, the term is a r¹ = a r. So the first term is a r, NOT a.

THE CORRECT FORMULA

  Σₙ₌₁^∞ a rⁿ = (a r)/(1 − r)    for |r| < 1.

  Equivalently: with first term a₁ = a r, the sum is a₁/(1 − r).

THE EXAMPLE

  Σₙ₌₁^∞ (1/2)ⁿ = ?

  Here: a = 1 (coefficient), r = 1/2, starting index n = 1.
  First term: (1/2)¹ = 1/2.
  Sum: (1/2)/(1 − 1/2) = (1/2)/(1/2) = 1.

  CHECK: (1/2) + (1/4) + (1/8) + … = 1. ✓

THE GENERAL ADVICE

  When given a series in sigma notation, ALWAYS identify the first term
  explicitly (by evaluating the term at the starting index), and use that as
  "a" in the formula. Do not assume the coefficient of rⁿ is the first term
  unless the index starts at 0.

THE RE-INDEXING TRICK

  To convert a series starting at n = 1 to one starting at n = 0:

    Σₙ₌₁^∞ a rⁿ = Σₘ₌₀^∞ (a r) rᵐ    (letting m = n − 1).

  Then the first term is a r (the new constant), and the ratio is still r.
  Apply the formula with a_new = a r.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. FINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not every geometric series is infinite. A finite geometric sum has the form:

  a + ar + ar² + … + arⁿ⁻¹

(There are n terms, from r⁰ to rⁿ⁻¹.)

THE FORMULA

  Sₙ = a(1 − rⁿ)/(1 − r)    for r ≠ 1.

  (When r = 1, Sₙ = n a.)

THE EXAMPLE

  Compute 2 + 6 + 18 + 54.

  Here: a = 2, r = 3, n = 4 (four terms).

  S₄ = 2(1 − 3⁴)/(1 − 3) = 2(1 − 81)/(−2) = 2(−80)/(−2) = 80.

  CHECK: 2 + 6 + 18 + 54 = 80. ✓

THE GENERAL FORMULA FOR A FINITE GEOMETRIC SUM

  Σₖ₌₀^(n−1) a rᵏ = a(1 − rⁿ)/(1 − r)    for r ≠ 1.

THE IMPORTANT DISTINCTION FROM THE INFINITE CASE

  - Finite sum: valid for ALL r ≠ 1 (no convergence condition needed).
  - Infinite sum: valid ONLY for |r| < 1 (requires convergence).

  The finite-sum formula is the STARTING POINT for the derivation of the
  infinite-sum formula (Section 5), and it is also useful in its own right
  (e.g., for computing the sum of a finite list of terms in a geometric
  progression).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. INFINITE VS. FINITE GEOMETRIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FINITE

  Form: a + ar + ar² + … + arⁿ⁻¹ (n terms).
  Formula: Sₙ = a(1 − rⁿ)/(1 − r), r ≠ 1.
  Convergence: not applicable (finite sum is always finite).
  Number of terms: n (finite).

INFINITE

  Form: a + ar + ar² + ar³ + ….
  Formula: S = a/(1 − r), |r| < 1.
  Convergence: requires |r| < 1; if |r| ≥ 1, diverges.
  Number of terms: infinitely many.

THE RELATIONSHIP

  The infinite sum is the LIMIT of the finite sums as n → ∞:

    S = lim_{n→∞} Sₙ = lim_{n→∞} a(1 − rⁿ)/(1 − r) = a/(1 − r)  (for |r| < 1).

  The finite-sum formula is the foundation; the infinite-sum formula is its
  limit.

THE PRACTICAL ADVICE

  When a problem asks for a geometric sum, determine whether the number of
  terms is finite or infinite:
    - Finite: use a(1 − rⁿ)/(1 − r) with n = number of terms.
    - Infinite: check |r| < 1, then use a/(1 − r).

  Confusing the two formulas (e.g., using the infinite formula for a finite
  sum, or vice versa) is a common error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. GEOMETRIC SERIES WITH FRACTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  5/2 + 5/4 + 5/8 + 5/16 + ….

IDENTIFY

  First term: a = 5/2.
  Common ratio: r = (5/4)/(5/2) = (5/4)(2/5) = 1/2.

CHECK CONVERGENCE

  |r| = 1/2 < 1. ✓

USE THE FORMULA

  S = (5/2)/(1 − 1/2) = (5/2)/(1/2) = 5.

THEREFORE

  S = 5. ✓

THE GENERAL LESSON

  Fractional first terms and fractional ratios are handled exactly like
  integer ones: identify a and r (as fractions if necessary), check |r| < 1,
  and apply the formula. The arithmetic is just fraction arithmetic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. GEOMETRIC SERIES WITH A VARIABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 + x + x² + x³ + x⁴ + ….

IDENTIFY

  a = 1, r = x.

CONVERGENCE CONDITION

  |x| < 1.

THE FORMULA

  1 + x + x² + x³ + … = 1/(1 − x)    for |x| < 1.

THIS IS THE FUNDAMENTAL GEOMETRIC SERIES IDENTITY

  The formula:

    1/(1 − x) = Σₙ₌₀^∞ xⁿ    for |x| < 1

  is the single most important identity in power-series theory. It is the
  starting point for:
    - deriving the Maclaurin series of ln(1 + x) (by integration);
    - deriving the Maclaurin series of arctan x (by substituting x → x²
      and integrating);
    - differentiating to get 1/(1 − x)² = Σ (n+1) xⁿ;
    - differentiating repeatedly to get k!/(1 − x)ᵏ⁺¹ = Σ C(n+k, k) k! xⁿ;
    - constructing Taylor series of rational functions;
    - the Binomial Series with negative integer exponents.

  This identity is the bridge between geometric series and power series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE GEOMETRIC SERIES AS A FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formula:

  1 + x + x² + x³ + … = 1/(1 − x)    (|x| < 1)

means that the function:

  f(x) = 1/(1 − x)

can be represented by an infinite power series when |x| < 1.

THE DOMAIN OF VALIDITY

  The identity holds on the open interval:

    −1 < x < 1,

  which is exactly the interval of convergence of the power series.

  Outside this interval, the left side (the power series) diverges, while the
  right side (the rational function) is still defined (except at x = 1).
  So the identity is only valid on the interval of convergence.

THE IMPORTANT CONNECTION

  This is one of the most important connections between geometric series and
  later topics:
    - The geometric series is the Maclaurin series of 1/(1 − x).
    - The Maclaurin series of 1/(1 − x) is Σ xⁿ with radius R = 1.
    - This is the prototype for all power-series expansions of rational
      functions.

THE GENERALIZATION

  For any constant c and any center a:

    1/(1 − (x − a)/c) = Σₙ₌₀^∞ ((x − a)/c)ⁿ    for |(x − a)/c| < 1.

  This general form is used to find power series for 1/(c − x) and similar
  rational functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. EXAMPLE: GEOMETRIC SERIES WITH A SCALED VARIABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 + 2x + 4x² + 8x³ + ….

IDENTIFY

  First term: a = 1.
  Common ratio: r = 2x.

CONVERGENCE CONDITION

  |r| < 1  ⟺  |2x| < 1  ⟺  |x| < 1/2.

THE SUM

  S = 1/(1 − 2x)    for |x| < 1/2.

THEREFORE

  1 + 2x + 4x² + 8x³ + … = 1/(1 − 2x)    for |x| < 1/2.

THE INTERVAL OF CONVERGENCE

  The interval is:

    −1/2 < x < 1/2.

  At the endpoints x = ±1/2, the ratio |r| = 1, so the series diverges. ✓

THE LESSON

  When the ratio involves a variable (here r = 2x), the convergence condition
  |r| < 1 becomes a condition on x (here |x| < 1/2). The interval of
  convergence is determined by solving the inequality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. GEOMETRIC SERIES AND LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reason geometric series work is directly connected to limits.

RECALL THE FINITE SUM

  S_N = a(1 − r^(N+1))/(1 − r).

IF |r| < 1

  Then:

    lim_{N→∞} r^(N+1) = 0.

THEREFORE

  lim_{N→∞} S_N = lim_{N→∞} a(1 − r^(N+1))/(1 − r) = a(1 − 0)/(1 − r) = a/(1 − r).

SO THE INFINITE GEOMETRIC SERIES FORMULA IS ACTUALLY A CONSEQUENCE OF THE LIMIT
OF THE PARTIAL SUMS

  This is an important conceptual connection:

    Geometric Series → Partial Sums → Limits → Infinite Sum.

THE KEY LIMIT

  The entire theory of geometric series hinges on the single limit:

    lim_{n→∞} rⁿ = 0    iff    |r| < 1.

  Everything else (the formula, the convergence condition, the divergence
  cases) follows from this limit and the finite-sum formula.

THE GENERAL PRINCIPLE

  For any infinite series, convergence is defined as the limit of partial
  sums. The geometric series is special because the partial sums have a
  closed form (the finite-sum formula), so the limit can be computed
  explicitly. This is why the geometric series has a closed-form sum while
  most other series do not.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. WHY DOES A GEOMETRIC SERIES CONVERGE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  1 + 1/2 + 1/4 + 1/8 + ….

THE TERMS

  The terms become smaller:

    1, 1/2, 1/4, 1/8, 1/16, 1/32, ….

THE PARTIAL SUMS

  S₁ = 1,
  S₂ = 1.5,
  S₃ = 1.75,
  S₄ = 1.875,
  S₅ = 1.9375,
  S₆ = 1.96875,
  ….

THE PATTERN

  The partial sums get closer and closer to 2. The gap is:

    2 − S_N = 1/2^N,

  which shrinks to 0 as N → ∞.

THE LIMIT

  The partial sums never need to "finish" adding infinitely many terms.
  Instead, the sequence of partial sums approaches a limit:

    lim_{N→∞} S_N = 2.

  That limit is the infinite sum: 2.

THE CONCEPTUAL PICTURE

  - The terms shrink geometrically (each term is half the previous one).
  - The partial sums approach a finite limit (because the terms shrink fast
    enough).
  - The infinite sum is the limit of partial sums, which equals 2.

THE CONTRAST WITH DIVERGENT GEOMETRIC SERIES

  For 1 + 2 + 4 + 8 + …:
    - The terms grow (2ⁿ → ∞).
    - The partial sums grow without bound (S_N = 2^(N+1) − 1 → ∞).
    - There is no finite limit.

  The difference is entirely due to the ratio: |r| < 1 makes terms shrink,
  |r| ≥ 1 makes terms stay constant or grow.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON RATIO DETERMINES EVERYTHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a geometric series a + ar + ar² + …, the common ratio r determines its
behavior completely.

THE SIX CASES

  0 < r < 1:    Positive terms decrease toward zero. Series converges.

  −1 < r < 0:   Terms alternate signs and shrink toward zero. Series
                converges.

  r = 0:        All terms after the first are zero. Series converges
                (sum = a).

  r = 1:        Terms are constant (a, a, a, …). Series diverges (if a ≠ 0).

  r = −1:       Terms alternate between a and −a. Series diverges.

  |r| > 1:      Terms grow in magnitude (exponentially). Series diverges.

THE UNIFIED RULE

  The behavior is entirely determined by |r|:

    |r| < 1  →  converges,
    |r| ≥ 1  →  diverges.

  The sign of r affects the pattern (monotone vs. oscillating) but not the
  convergence verdict.

THE IMPORTANT NOTE

  The value of the first term a affects the SUM (scales it) but NOT the
  convergence behavior. Convergence depends only on r.

  Exception: if a = 0, the series is trivially 0 + 0 + 0 + … = 0 (converges
  for all r). This is a degenerate case; usually we assume a ≠ 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. QUICK CLASSIFICATION TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  COMMON RATIO r     BEHAVIOR              RESULT
  ─────────────────  ────────────────────  ─────────────────────
  0 < r < 1          Positive terms shrink CONVERGES
  −1 < r < 0         Alternating shrink    CONVERGES
  r = 0              All later terms zero  CONVERGES (sum = a)
  r = 1              Constant terms        DIVERGES
  r = −1             Oscillates            DIVERGES
  r > 1              Terms grow            DIVERGES
  r < −1             Alternating grow      DIVERGES

THE COMPLETE RULE

  |r| < 1  →  CONVERGES, sum = a/(1 − r).
  |r| ≥ 1  →  DIVERGES.

THE PARTIAL-SUM SUMMARY

  For |r| < 1:  partial sums converge to a/(1 − r).
  For |r| > 1:  partial sums grow without bound (|S_N| → ∞).
  For r = 1:    partial sums grow linearly ((N+1)a).
  For r = −1:   partial sums oscillate (0 and a alternately).
  For r = 0:    partial sums equal a for all N ≥ 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 27.1 (BASIC)

  Find Σₙ₌₀^∞ (1/3)ⁿ.

  a = 1, r = 1/3. |r| < 1. Sum = 1/(1 − 1/3) = 1/(2/3) = 3/2. ✓

EXAMPLE 27.2 (WITH COEFFICIENT)

  Find Σₙ₌₀^∞ 4·(2/3)ⁿ.

  a = 4, r = 2/3. |r| < 1. Sum = 4/(1 − 2/3) = 4/(1/3) = 12. ✓

EXAMPLE 27.3 (NEGATIVE RATIO)

  Find Σₙ₌₀^∞ (−1/4)ⁿ.

  a = 1, r = −1/4. |r| < 1. Sum = 1/(1 − (−1/4)) = 1/(5/4) = 4/5. ✓

EXAMPLE 27.4 (STARTING AT n = 1)

  Find Σₙ₌₁^∞ (2/5)ⁿ.

  First term = 2/5 (at n = 1). Ratio = 2/5.
  Sum = (2/5)/(1 − 2/5) = (2/5)/(3/5) = 2/3. ✓

EXAMPLE 27.5 (ALTERNATING, STARTING AT n = 1)

  Find Σₙ₌₁^∞ (−1)ⁿ⁻¹ · (1/3)ⁿ.

  Terms: 1/3 − 1/9 + 1/27 − 1/81 + ….
  First term a = 1/3. Ratio r = −1/3.
  Sum = (1/3)/(1 − (−1/3)) = (1/3)/(4/3) = 1/4. ✓

EXAMPLE 27.6 (GEOMETRIC SERIES FOR 1/(1 − x))

  Find the power series for 1/(1 + x).

  Write 1/(1 + x) = 1/(1 − (−x)) = Σ (−x)ⁿ = Σ (−1)ⁿ xⁿ.
  Valid for |−x| < 1, i.e., |x| < 1. ✓

EXAMPLE 27.7 (POWER SERIES FOR 1/(1 − 2x))

  Find the power series for 1/(1 − 2x).

  Write 1/(1 − 2x) = Σ (2x)ⁿ = Σ 2ⁿ xⁿ.
  Valid for |2x| < 1, i.e., |x| < 1/2. ✓

EXAMPLE 27.8 (RE-INDEXING)

  Find Σₙ₌₂^∞ 3·(1/2)ⁿ.

  Let m = n − 2, so n = m + 2. Then 3·(1/2)ⁿ = 3·(1/2)^(m+2) = 3·(1/4)·(1/2)^m.
  So the series is Σₘ₌₀^∞ (3/4)·(1/2)^m.
  a = 3/4, r = 1/2. Sum = (3/4)/(1 − 1/2) = (3/4)/(1/2) = 3/2. ✓

  CHECK directly: 3/4 + 3/8 + 3/16 + … = 3/4 · (1 + 1/2 + 1/4 + …) =
  (3/4)·2 = 3/2. ✓

EXAMPLE 27.9 (FINITE SUM)

  Compute 1 + 2 + 4 + 8 + 16 + 32.

  a = 1, r = 2, n = 6 terms.
  S₆ = 1·(1 − 2⁶)/(1 − 2) = (1 − 64)/(−1) = 63. ✓

EXAMPLE 27.10 (FINITE SUM WITH NEGATIVE RATIO)

  Compute 1 − 1/2 + 1/4 − 1/8 (4 terms).

  a = 1, r = −1/2, n = 4.
  S₄ = 1·(1 − (−1/2)⁴)/(1 − (−1/2)) = (1 − 1/16)/(3/2) = (15/16)/(3/2) =
  (15/16)·(2/3) = 30/48 = 5/8. ✓

  CHECK: 1 − 1/2 + 1/4 − 1/8 = 8/8 − 4/8 + 2/8 − 1/8 = 5/8. ✓

EXAMPLE 27.11 (REPEATING DECIMAL)

  Write 0.333… as a geometric series and find its value.

  0.333… = 3/10 + 3/100 + 3/1000 + … = Σₙ₌₁^∞ 3/10ⁿ.
  First term a = 3/10. Ratio r = 1/10.
  Sum = (3/10)/(1 − 1/10) = (3/10)/(9/10) = 3/9 = 1/3. ✓

EXAMPLE 27.12 (REPEATING DECIMAL)

  Write 0.121212… as a geometric series.

  0.121212… = 12/100 + 12/10000 + 12/1000000 + …
  = Σₙ₌₁^∞ 12/100ⁿ.
  a = 12/100 = 3/25. r = 1/100.
  Sum = (12/100)/(1 − 1/100) = (12/100)/(99/100) = 12/99 = 4/33. ✓

  CHECK: 4/33 = 0.121212… ✓

EXAMPLE 27.13 (GEOMETRIC SERIES IN A FUNCTION)

  Express f(x) = 1/(3 + x) as a power series centered at 0.

  1/(3 + x) = (1/3)·1/(1 + x/3) = (1/3) Σₙ₌₀^∞ (−x/3)ⁿ = Σₙ₌₀^∞ (−1)ⁿ xⁿ/3ⁿ⁺¹.
  Valid for |x/3| < 1, i.e., |x| < 3. ✓

EXAMPLE 27.14 (SOLVING FOR A VARIABLE)

  For what values of x does the series 1 + 2x + 4x² + … converge?

  r = 2x. Convergence iff |2x| < 1, i.e., |x| < 1/2. ✓

EXAMPLE 27.15 (GEOMETRIC SERIES WITH MULTIPLE TERMS)

  Find Σₙ₌₀^∞ (3/5)ⁿ · 2.

  a = 2, r = 3/5. Sum = 2/(1 − 3/5) = 2/(2/5) = 5. ✓

EXAMPLE 27.16 (GEOMETRIC SERIES WITH A SHIFT)

  Find Σₙ₌₁^∞ (1/3)ⁿ·(n wait, n is not allowed because that's not geometric).

  Actually Σ (1/3)ⁿ·n is NOT a geometric series (the coefficient n varies).
  This is a different type of series (related to derivative of geometric
  series). For a geometric series, the coefficient of rⁿ must be constant.

  So: Σₙ₌₁^∞ (1/3)ⁿ = (1/3)/(1 − 1/3) = (1/3)/(2/3) = 1/2. ✓

EXAMPLE 27.17 (GEOMETRIC SERIES WITH e)

  Find Σₙ₌₀^∞ (e^(−2))ⁿ.

  r = e^(−2) ≈ 0.1353 < 1. Sum = 1/(1 − e^(−2)) ≈ 1/(1 − 0.1353) ≈ 1.1565. ✓

EXAMPLE 27.18 (DIFFERENCE OF GEOMETRIC SERIES)

  Find Σₙ₌₀^∞ (1/2)ⁿ − (1/3)ⁿ.

  = Σ (1/2)ⁿ − Σ (1/3)ⁿ = 1/(1 − 1/2) − 1/(1 − 1/3) = 2 − 3/2 = 1/2. ✓

EXAMPLE 27.19 (FINDING A POWER SERIES)

  Find the power series for 1/(1 + x²).

  1/(1 + x²) = 1/(1 − (−x²)) = Σ (−x²)ⁿ = Σ (−1)ⁿ x^(2n).
  Valid for |x²| < 1, i.e., |x| < 1. ✓

EXAMPLE 27.20 (GEOMETRIC SERIES WITH THREE TERMS)

  Find Σₙ₌₀^∞ (1/4)ⁿ + (1/5)ⁿ.

  = Σ (1/4)ⁿ + Σ (1/5)ⁿ = 1/(1 − 1/4) + 1/(1 − 1/5) = 4/3 + 5/4 =
  16/12 + 15/12 = 31/12. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (CALCULUS AND ANALYSIS)

  - The fundamental power series identity 1/(1 − x) = Σ xⁿ for |x| < 1.
  - Deriving new power series by substitution, differentiation, and
    integration (Section 20 and the companion topics).
  - Taylor and Maclaurin series of rational functions.
  - Convergence tests: the geometric series is the benchmark for the Ratio
    Test and the Root Test (when the limit L < 1, the series behaves like a
    geometric series with ratio L).
  - Repeating decimals as geometric series (Section 27, Examples 27.11 and
    27.12).

PROBABILITY AND STATISTICS

  - The geometric distribution: P(X = k) = (1 − p)^(k−1) p, whose sum over
    k = 1, 2, … equals 1 (using the geometric series formula with a = p,
    r = 1 − p).
  - Expected value of the geometric distribution: E[X] = 1/p (derived from
    differentiating the geometric series).
  - Variance of the geometric distribution: Var(X) = (1 − p)/p².
  - Generating functions: the probability-generating function of the
    geometric distribution is p/(1 − (1 − p)z).
  - Tail probabilities: P(X > n) = (1 − p)ⁿ, a geometric sequence.

FINANCE AND ECONOMICS

  - Present value of a perpetuity: PV = C/(1 + i) + C/(1 + i)² + … = C/i
    (geometric series with a = C/(1 + i), r = 1/(1 + i)).
  - Annuity payments: finite geometric sums.
  - Compound interest: the future value of a series of deposits is a
    geometric sum.
  - Discounted cash flows: the present value of a growing perpetuity is
    C/(i − g) (geometric series with ratio (1 + g)/(1 + i), converges if
    g < i).
  - Depreciation: the value of an asset after n years, V₀(1 − d)ⁿ, a geometric
    sequence.

PHYSICS AND ENGINEERING

  - Damped oscillations: the amplitude of a damped oscillator decays
    geometrically, so the total energy dissipated is a geometric sum.
  - Electrical circuits: the total charge or current in an infinite ladder
    network is a geometric series.
  - Wave reflections: multiple reflections in a medium form a geometric
    series of amplitudes.
  - Radioactive decay: each half-life halves the remaining quantity; the
    total number of decay events in an infinite number of half-lives is a
    geometric sum.
  - Signal processing: the impulse response of a recursive filter is a
    geometric sequence (FIR-like behavior from IIR filters).

COMPUTER SCIENCE

  - Algorithm analysis: the total work in a recursive algorithm that halves
    the problem size at each step is a geometric series (e.g., binary search:
    O(log n), but the sum of work over levels is geometric).
  - Binary representations: fractional binary numbers are geometric series
    (e.g., 0.101₂ = 1/2 + 1/8 + 1/32 + …).
  - Data structures: the sum of sizes of subtrees in a balanced binary tree
    is a geometric series (sum over levels).
  - Machine learning: the discounted sum of future rewards in reinforcement
    learning is a geometric series.

EVERYDAY ANALOGIES

  - A bouncing ball: each bounce reaches a fraction r of the previous height;
    the total distance traveled is a geometric series (if r < 1, finite total
    distance).
  - Halving a piece of paper repeatedly: each step halves the area; the total
    area of all pieces is a geometric series summing to twice the original.
  - A rumor spreading: each person tells r others; the total number of people
    informed is a geometric series.
  - A Zeno's paradox: covering half the remaining distance at each step; the
    total distance covered is a geometric series summing to the full distance.
  - Compounding: repeatedly multiplying by a factor of (1 + i); the total
    accumulated value is a geometric series.

THE UNIFYING IDEA

  The geometric series is the simplest infinite series with a closed-form sum.
  Its behavior is completely governed by the common ratio r: if |r| < 1, the
  terms shrink exponentially and the series converges to a/(1 − r); if
  |r| ≥ 1, the terms do not shrink and the series diverges. This dichotomy is
  the prototype for all convergence tests: a series converges when its terms
  shrink fast enough (exponentially, in the geometric case), and diverges
  otherwise. The geometric series is also the fundamental power series
  1/(1 − x) = Σ xⁿ, which is the starting point for Taylor series, Maclaurin
  series, and the entire theory of power-series expansions of elementary
  functions. Mastering geometric series is therefore the gateway to the rest
  of the theory of infinite series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. MISIDENTIFYING THE FIRST TERM a.
     When the series starts at n = 1 (or another nonzero index), the first
     term is NOT the coefficient of rⁿ. For Σₙ₌₁^∞ a rⁿ, the first term is a r,
     not a. Always evaluate the term at the starting index.

  2. MISIDENTIFYING THE COMMON RATIO r.
     The ratio is the constant multiplier between consecutive terms:
     r = a₂/a₁ = a₃/a₂ = …. A common error is to look at the wrong pair of
     terms or to miscompute the ratio when the terms are fractions or have
     negative signs.

  3. APPLYING THE FORMULA WHEN |r| ≥ 1.
     The formula a/(1 − r) is valid ONLY when |r| < 1. Applying it when
     |r| ≥ 1 gives a "sum" that is meaningless (the series actually diverges).
     Always check |r| < 1 first.

  4. FORGETTING TO CHECK CONVERGENCE.
     Before using a/(1 − r), verify that |r| < 1. If the problem asks "does
     the series converge?", the answer might be "no" (diverges), and the sum
     formula does not apply.

  5. CONFUSING SEQUENCE AND SERIES.
     A geometric sequence (the list of terms) always exists. A geometric
     series (the infinite sum) exists (converges) only when |r| < 1. Saying
     "the geometric sequence diverges" when |r| ≥ 1 is a category error; it's
     the SERIES that diverges.

  6. USING THE INFINITE FORMULA FOR A FINITE SUM.
     The formula a/(1 − r) is for INFINITE sums. For a finite sum of n terms,
     use a(1 − rⁿ)/(1 − r). Using the infinite formula for a finite sum gives
     the wrong answer (too large, since the infinite sum includes infinitely
     many more terms).

  7. USING THE FINITE FORMULA FOR AN INFINITE SUM.
     Conversely, using a(1 − rⁿ)/(1 − r) for an infinite sum (with no specific
     n) is meaningless. The infinite formula a/(1 − r) is the limit as n → ∞.

  8. FORGETTING THE |r| < 1 CONDITION IN THE FINITE FORMULA.
     The finite-sum formula a(1 − rⁿ)/(1 − r) is valid for ALL r ≠ 1 (no
     convergence condition needed, because the sum is finite). The |r| < 1
     condition applies only to the INFINITE sum.

  9. MISCOMPUTING THE SIGN WITH NEGATIVE RATIOS.
     When r is negative, the formula a/(1 − r) involves 1 − (negative) = 1 +
     |r| in the denominator. Forgetting this (e.g., writing 1 − |r| instead
     of 1 + |r|) gives the wrong sum.

  10. CONFUSING THE CONVERGENCE CONDITION WITH THE NTH-TERM TEST.
      The nth-term test says: if aₙ ↛ 0, the series diverges. For a geometric
      series, aₙ = a rⁿ → 0 iff |r| < 1. So the nth-term test is equivalent to
      |r| < 1 for the geometric series (when a ≠ 0). But the nth-term test is
      a general necessary condition; for geometric series, it is also
      sufficient.

  11. APPLYING THE GEOMETRIC FORMULA TO NON-GEOMETRIC SERIES.
      The formula a/(1 − r) requires the series to be GEOMETRIC (constant
      ratio). For series like Σ 1/n², Σ n xⁿ, Σ xⁿ/n!, etc., the ratio is NOT
      constant, and the geometric formula does NOT apply. Check that the ratio
      is constant before using the formula.

  12. MIS-COMPUTING THE RATIO FOR A SERIES WITH VARIABLE.
      For 1 + 2x + 4x² + 8x³ + …, the ratio is r = 2x (not 2, not x, not
      2/x). The convergence condition is |2x| < 1, i.e., |x| < 1/2. A common
      error is to say |x| < 1 (forgetting the factor 2) or to confuse the
      coefficient with the ratio.

  13. FORGETTING THE DOMAIN RESTRICTION FOR VARIABLE SERIES.
      For Σ (x/2)ⁿ, the convergence condition is |x/2| < 1, i.e., |x| < 2.
      Reporting |x| < 1 (without adjusting for the factor 1/2) is wrong.

  14. ASSUMING A BOUNDED SEQUENCE OF TERMS IMPLIES CONVERGENCE.
      For r = −1, the terms are bounded (they oscillate between a and −a),
      but the series DIVERGES (the terms do not approach 0). Boundedness of
      terms is not sufficient for convergence of a series.

  15. FORGETTING THE SPECIAL CASE r = 0.
      When r = 0, the series is a + 0 + 0 + 0 + … = a (converges). The formula
      a/(1 − 0) = a is consistent. But some students forget that r = 0 is a
      valid geometric ratio (the series is trivially convergent).

  16. MISCOMPUTING THE FINITE-SUM NUMBER OF TERMS.
      For a + ar + … + arⁿ⁻¹, there are n terms. For a + ar + … + arⁿ, there
      are n + 1 terms. Off-by-one errors in counting terms are common.

  17. CONFUSING THE NUMBER OF TERMS WITH THE LARGEST EXPONENT.
      In a + ar + ar² + … + arⁿ⁻¹, the number of terms is n (not n − 1 or
      n + 1). In a + ar + … + arⁿ, the number of terms is n + 1. The largest
      exponent is one less than the number of terms (if starting at r⁰).

  18. ASSUMING THE GEOMETRIC SERIES FORMULA GIVES THE SUM FOR ALL x.
      The identity 1/(1 − x) = Σ xⁿ holds ONLY for |x| < 1. For |x| ≥ 1, the
      series diverges, and the identity is meaningless (the left side is still
      defined except at x = 1, but the right side diverges). Writing the
      identity without the domain restriction is incomplete.

  19. FORGETTING THE FACTORIZATION TRICK.
      For Σ (2/3)ⁿ, the first term is 1 (a = 1), and the ratio is 2/3. The
      sum is 1/(1 − 2/3) = 3. Some students mistakenly set a = 2/3, getting a
      wrong sum. Always identify the first term explicitly.

  20. CONFUSING THE SUM FORMULA FOR THE SEQUENCE FORMULA.
      The sum formula is a/(1 − r). The n-th term formula is a r^(n−1) (or
      a rⁿ depending on indexing). These are different formulas; confusing
      them produces wrong answers (especially when asked for a specific term
      vs. the infinite sum).

  21. MIS-USING THE FORMULA FOR SERIES WITH LEADING CONSTANTS.
      For Σ 5·(1/3)ⁿ, the sum is 5/(1 − 1/3) = 5/(2/3) = 15/2, NOT
      (1/3)/(1 − 1/3) = 1/2. The coefficient 5 multiplies the entire sum
      (it is part of a). Always include the constant factor in a.

  22. FORGETTING TO REWRITE DISGUISED GEOMETRIC SERIES.
      For Σ (x + 1)ⁿ, the series is geometric with ratio r = x + 1 and first
      term a = 1 (if starting at n = 0). The convergence condition is
      |x + 1| < 1, i.e., −2 < x < 0. Recognizing the disguised form (the
      series IS geometric, just with a shifted variable) is a common
      difficulty.

  23. CONFUSING THE RADIUS OF CONVERGENCE WITH THE INTERVAL OF CONVERGENCE.
      For a power series with radius R, the series converges for |x − a| < R
      and possibly at the endpoints. For the geometric series 1/(1 − x) =
      Σ xⁿ, R = 1 and the interval is (−1, 1) (no endpoints included, since
      at x = ±1 the terms do not → 0). Confusing R with the interval is an
      error.

  24. MIS-APPLYING THE GEOMETRIC FORMULA TO SERIES THAT ARE NOT PURELY
      GEOMETRIC.
      Series like Σ (1/2)ⁿ + (1/3)ⁿ (sum of two geometric series) are NOT
      themselves geometric (the ratio varies). They can be split into two
      geometric series and summed separately. Recognizing when a series is
      "geometric plus perturbation" or "sum of geometric series" requires
      algebraic manipulation.

  25. FORGETTING THAT THE GEOMETRIC SERIES IS THE PROTOTYPE FOR
      CONVERGENCE TESTS.
      The geometric series is the benchmark series in the Ratio Test and the
      Root Test: when L < 1, the series behaves like a geometric series with
      ratio L < 1 (convergent); when L > 1, like a geometric series with ratio
      L > 1 (divergent). This connection is often overlooked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find Σₙ₌₀^∞ (1/2)ⁿ.
     Solution: a = 1, r = 1/2, |r| < 1. Sum = 1/(1 − 1/2) = 2. ✓

  2. Find Σₙ₌₀^∞ (1/3)ⁿ.
     Solution: 1/(1 − 1/3) = 3/2. ✓

  3. Find Σₙ₌₀^∞ (1/4)ⁿ.
     Solution: 1/(1 − 1/4) = 4/3. ✓

  4. Find Σₙ₌₀^∞ (2/3)ⁿ.
     Solution: 1/(1 − 2/3) = 3. ✓

  5. Find Σₙ₌₀^∞ (3/4)ⁿ.
     Solution: 1/(1 − 3/4) = 4. ✓

  6. Find Σₙ₌₀^∞ (1/5)ⁿ.
     Solution: 1/(1 − 1/5) = 5/4. ✓

  7. Find Σₙ₌₀^∞ 5·(1/2)ⁿ.
     Solution: a = 5, r = 1/2. Sum = 5/(1 − 1/2) = 10. ✓

  8. Find Σₙ₌₀^∞ 3·(2/5)ⁿ.
     Solution: a = 3, r = 2/5. Sum = 3/(1 − 2/5) = 3/(3/5) = 5. ✓

  9. Find Σₙ₌₀^∞ (−1/3)ⁿ.
     Solution: a = 1, r = −1/3. Sum = 1/(1 + 1/3) = 1/(4/3) = 3/4. ✓

  10. Find Σₙ₌₀^∞ (−1/2)ⁿ.
      Solution: 1/(1 + 1/2) = 2/3. ✓

  11. Find Σₙ₌₀^∞ (2/5)ⁿ.
      Solution: 1/(1 − 2/5) = 5/3. ✓

  12. Find Σₙ₌₀^∞ (3/7)ⁿ.
      Solution: 1/(1 − 3/7) = 7/4. ✓

  13. Find Σₙ₌₁^∞ (1/2)ⁿ.
      Solution: first term 1/2, ratio 1/2. Sum = (1/2)/(1/2) = 1. ✓

  14. Find Σₙ₌₁^∞ (1/3)ⁿ.
      Solution: (1/3)/(1 − 1/3) = (1/3)/(2/3) = 1/2. ✓

  15. Find Σₙ₌₁^∞ (2/5)ⁿ.
      Solution: (2/5)/(1 − 2/5) = (2/5)/(3/5) = 2/3. ✓

  16. Find Σₙ₌₁^∞ (−1/2)ⁿ.
      Solution: first term −1/2, ratio −1/2. Sum = (−1/2)/(1 + 1/2) = (−1/2)/(3/2) = −1/3. ✓

  17. Find Σₙ₌₂^∞ (1/2)ⁿ.
      Solution: first term (1/2)² = 1/4. Sum = (1/4)/(1 − 1/2) = 1/2. ✓

  18. Does Σ 2ⁿ converge? If so, find the sum.
      Solution: r = 2, |r| > 1, DIVERGES. ✓

  19. Does Σ (−2)ⁿ converge?
      Solution: |r| = 2 > 1, DIVERGES. ✓

  20. Does Σ 1 converge?
      Solution: r = 1, terms don't → 0, DIVERGES. ✓

  21. Does Σ (−1)ⁿ converge?
      Solution: r = −1, terms oscillate, DIVERGES. ✓

  22. Does Σ (3/2)ⁿ converge?
      Solution: r = 3/2 > 1, DIVERGES. ✓

  23. Find the sum of 0.555… (repeating 5).
      Solution: 5/10 + 5/100 + 5/1000 + … = (5/10)/(1 − 1/10) = (5/10)/(9/10) = 5/9. ✓

  24. Find the sum of 0.777….
      Solution: (7/10)/(1 − 1/10) = (7/10)/(9/10) = 7/9. ✓

  25. Find the sum of 0.272727….
      Solution: 27/100 + 27/10000 + … = (27/100)/(1 − 1/100) = (27/100)/(99/100) = 27/99 = 3/11. ✓

  26. Find the sum of 0.142857142857… (repeating 142857).
      Solution: 142857/10⁶ + 142857/10¹² + … = (142857/10⁶)/(1 − 1/10⁶).
      This equals 142857/999999 = 1/7. ✓

  27. Find the power series for 1/(1 + x).
      Solution: Σ (−x)ⁿ = Σ (−1)ⁿ xⁿ, |x| < 1. ✓

  28. Find the power series for 1/(1 − 2x).
      Solution: Σ (2x)ⁿ = Σ 2ⁿ xⁿ, |x| < 1/2. ✓

  29. Find the power series for 1/(1 + 3x).
      Solution: Σ (−3x)ⁿ = Σ (−1)ⁿ 3ⁿ xⁿ, |x| < 1/3. ✓

  30. Find the power series for 1/(2 − x).
      Solution: (1/2)/(1 − x/2) = Σ xⁿ/2ⁿ⁺¹, |x| < 2. ✓

  31. Find the power series for 1/(3 + x).
      Solution: (1/3)/(1 + x/3) = (1/3) Σ (−x/3)ⁿ = Σ (−1)ⁿ xⁿ/3ⁿ⁺¹, |x| < 3. ✓

  32. Find the power series for x/(1 − x).
      Solution: x/(1 − x) = x Σ xⁿ = Σ xⁿ⁺¹ = Σₘ₌₁^∞ xᵐ, |x| < 1. ✓

  33. Find the power series for 1/(1 − x²).
      Solution: Σ (x²)ⁿ = Σ x^(2n), |x| < 1. ✓

  34. Find the power series for 1/(1 + x²).
      Solution: Σ (−x²)ⁿ = Σ (−1)ⁿ x^(2n), |x| < 1. ✓

  35. Find the finite sum 1 + 3 + 9 + 27 + 81.
      Solution: a = 1, r = 3, n = 5. S₅ = (1 − 3⁵)/(1 − 3) = (1 − 243)/(−2) = 121. ✓

  36. Find the finite sum 2 + 4 + 8 + 16 + 32 + 64.
      Solution: a = 2, r = 2, n = 6. S₆ = 2(1 − 2⁶)/(1 − 2) = 2(1 − 64)/(−1) = 126. ✓

  37. Find the finite sum 1 − 1/2 + 1/4 − 1/8 + 1/16.
      Solution: a = 1, r = −1/2, n = 5. S₅ = (1 − (−1/2)⁵)/(1 − (−1/2)) =
      (1 − (−1/32))/(3/2) = (33/32)/(3/2) = (33/32)(2/3) = 66/96 = 11/16. ✓

  38. Find Σₙ₌₀^∞ 2·(1/4)ⁿ.
      Solution: a = 2, r = 1/4. Sum = 2/(1 − 1/4) = 2/(3/4) = 8/3. ✓

  39. Find Σₙ₌₀^∞ (1/2)ⁿ + (1/3)ⁿ.
      Solution: Σ (1/2)ⁿ + Σ (1/3)ⁿ = 2 + 3/2 = 7/2. ✓

  40. Find Σₙ₌₀^∞ (2/3)ⁿ − (1/2)ⁿ.
      Solution: 3 − 2 = 1. ✓

  41. For what x does Σ (x/3)ⁿ converge?
      Solution: |x/3| < 1 → |x| < 3. ✓

  42. For what x does Σ (2x)ⁿ converge?
      Solution: |2x| < 1 → |x| < 1/2. ✓

  43. For what x does Σ (x − 1)ⁿ converge?
      Solution: |x − 1| < 1 → 0 < x < 2. ✓

  44. For what x does Σ ((x + 2)/3)ⁿ converge?
      Solution: |(x + 2)/3| < 1 → |x + 2| < 3 → −5 < x < 1. ✓

  45. Find the sum of Σₙ₌₀^∞ (1/2)ⁿ·(1/3)ⁿ.
      Solution: (1/6)ⁿ. a = 1, r = 1/6. Sum = 1/(1 − 1/6) = 6/5. ✓

  46. Find the sum of Σₙ₌₀^∞ (2/3)ⁿ · (3/2)ⁿ.
      Solution: The ratio is (2/3)(3/2) = 1. So the series is 1 + 1 + 1 + …
      Diverges. ✓

  47. Find the sum of Σₙ₌₀^∞ (1/4)ⁿ · 4ⁿ.
      Solution: Ratio is 1. Series is 1 + 1 + … Diverges. ✓

  48. If a geometric series has first term 6 and sum 18, find the ratio.
      Solution: 6/(1 − r) = 18 → 1 − r = 1/3 → r = 2/3. ✓

  49. If a geometric series has first term 9 and sum 12, find the ratio.
      Solution: 9/(1 − r) = 12 → 1 − r = 9/12 = 3/4 → r = 1/4. ✓

  50. If a geometric series has ratio 1/2 and sum 10, find the first term.
      Solution: a/(1 − 1/2) = 10 → a/(1/2) = 10 → 2a = 10 → a = 5. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL GEOMETRIC SERIES

    a + ar + ar² + ar³ + …

  SIGMA NOTATION

    Σₙ₌₀^∞ a rⁿ    (starting at n = 0, first term a),
    Σₙ₌₁^∞ a rⁿ⁻¹  (starting at n = 1, first term a).

  INFINITE GEOMETRIC SUM

    S = a/(1 − r)    if and only if |r| < 1.

  FINITE GEOMETRIC SUM (n terms)

    Sₙ = a(1 − rⁿ)/(1 − r)    for r ≠ 1.

  CONVERGENCE CONDITION

    |r| < 1   →  converges, sum a/(1 − r).
    |r| ≥ 1   →  diverges.

  THE FUNDAMENTAL POWER-SERIES IDENTITY

    1/(1 − x) = Σₙ₌₀^∞ xⁿ    for |x| < 1.

  THE PARTIAL-SUM LIMIT

    S = lim_{N→∞} a(1 − r^(N+1))/(1 − r) = a/(1 − r)    (for |r| < 1).

  THE KEY LIMIT

    lim_{n→∞} rⁿ = 0  ⟺  |r| < 1.

  RE-INDEXED SERIES

    Σₙ₌₁^∞ a rⁿ = (a r)/(1 − r)    for |r| < 1.

  VARIABLE RATIO

    For Σ xⁿ, convergence iff |x| < 1, sum 1/(1 − x).
    For Σ (cx)ⁿ, convergence iff |x| < 1/|c|, sum 1/(1 − cx).

  THE CLASSIFICATION TABLE

    |r| < 1:  converges, sum = a/(1 − r).
    |r| > 1:  diverges (terms grow).
    r = 1:    diverges (terms constant).
    r = −1:   diverges (terms oscillate).
    r = 0:    converges, sum = a.

  THE RE-INDEXING TRICK

    Σₙ₌ₖ^∞ a rⁿ = a rᵏ/(1 − r)    for |r| < 1 (first term is a rᵏ).

  THE FINITE SUM COUNT

    a + ar + … + arⁿ⁻¹  has n terms.
    a + ar + … + arⁿ   has n + 1 terms.

  THE REPEATING DECIMAL FORMULA

    For repeating decimal with repeating block B of length d digits:
      0.BBBB… = B/(10^d − 1).

  EXAMPLES OF VALUES

    Σ (1/2)ⁿ = 2       (n from 0).
    Σ (−1/2)ⁿ = 2/3    (n from 0).
    Σ (1/3)ⁿ = 3/2     (n from 0).
    Σₙ₌₁^∞ (1/2)ⁿ = 1  (n from 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

32. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central idea behind a geometric series is repeated multiplication.

FOR

  a + ar + ar² + ar³ + …,

every term is obtained by multiplying by r.

IF |r| < 1

  The terms become smaller and smaller:

    arⁿ → 0.

  The partial sums approach a finite number, so the series converges:

    Σₙ₌₀^∞ a rⁿ = a/(1 − r).

IF |r| ≥ 1

  The terms do not shrink sufficiently toward zero, and the series diverges:

    |r| > 1:  terms grow, series diverges.
    r = 1:    terms constant, series diverges (nth-term test).
    r = −1:   terms oscillate, series diverges (nth-term test).

SO THE SINGLE MOST IMPORTANT RULE TO REMEMBER IS

  |r| < 1  →  Geometric series CONVERGES.
  |r| ≥ 1  →  Geometric series DIVERGES.

AND WHEN IT CONVERGES

  S = a/(1 − r).

THE MOST IMPORTANT EXAMPLES

  1 + 1/2 + 1/4 + 1/8 + … = 2       (a = 1, r = 1/2).
  1 − 1/2 + 1/4 − 1/8 + … = 2/3     (a = 1, r = −1/2).
  3 + 3/2 + 3/4 + 3/8 + … = 6       (a = 3, r = 1/2).
  1 + 2 + 4 + 8 + … diverges         (r = 2 > 1).
  1 − 1 + 1 − 1 + … diverges         (r = −1).

THE FUNDAMENTAL POWER-SERIES IDENTITY

  1/(1 − x) = Σₙ₌₀^∞ xⁿ  for |x| < 1.

  This identity is the bridge between geometric series and power series, and
  it is the starting point for most Maclaurin-series derivations.

EASY WAY TO REMEMBER

  A geometric series converges when the common ratio has absolute value less
  than 1. The sum is the first term divided by (1 minus the ratio). If |r| ≥ 1,
  it diverges.

THE BIG IDEA

  The geometric series is the simplest infinite series with a closed-form
  sum. Its convergence is completely governed by the common ratio: terms
  shrink exponentially iff |r| < 1, and this exponential decay is precisely
  what allows the sum to be finite. The formula a/(1 − r) is the prototype for
  all power-series manipulations, and the identity 1/(1 − x) = Σ xⁿ is the
  foundation of Taylor and Maclaurin series. Mastering geometric series is
  the gateway to the entire theory of infinite series, convergence tests, and
  power-series methods in calculus and its applications.
`,
  examples: [
    "1 + 1/2 + 1/4 + ... = 2 (a = 1, r = 1/2)",
    "3 + 3/2 + 3/4 + ... = 6 (a = 3, r = 1/2)",
    "1 − 1/2 + 1/4 − 1/8 + ... = 2/3 (a = 1, r = −1/2)",
    "2 − 1 + 1/2 − 1/4 + ... = 4/3 (a = 2, r = −1/2)",
    "1 + 2 + 4 + 8 + ... diverges (r = 2 > 1)",
    "5 + 5 + 5 + ... diverges (r = 1)",
    "1 − 1 + 1 − 1 + ... diverges (r = −1)",
    "Σₙ₌₁^∞ (1/2)ⁿ = 1 (starts at n = 1)",
    "1 + x + x² + x³ + ... = 1/(1 − x), |x| < 1",
    "Sₙ = a(1 − rⁿ)/(1 − r) for finite geometric series",
    "5/2 + 5/4 + 5/8 + ... = 5 (a = 5/2, r = 1/2)",
    "1 + 2x + 4x² + ... = 1/(1 − 2x), |x| < 1/2",
    "0.333... = 1/3 (geometric series 3/10 + 3/100 + ...)",
    "0.121212... = 4/33 (geometric series 12/100 + 12/10000 + ...)",
    "1/(1 − x) = Σ xⁿ for |x| < 1 (fundamental identity)",
    "1/(1 − 2x) = Σ 2ⁿ xⁿ for |x| < 1/2",
    "1/(1 + x²) = Σ (−1)ⁿ x^(2n) for |x| < 1",
    "1/(3 + x) = Σ (−1)ⁿ xⁿ/3ⁿ⁺¹ for |x| < 3",
    "Σ (1/2)ⁿ + (1/3)ⁿ = 2 + 3/2 = 7/2",
    "Σ (2/3)ⁿ = 3",
    "Σ (−1/3)ⁿ = 3/4",
    "Σₙ₌₁^∞ (1/3)ⁿ = 1/2",
    "Σₙ₌₂^∞ (1/2)ⁿ = 1/2",
    "Finite sum 1 + 3 + 9 + 27 + 81 = 121",
    "Finite sum 2 + 6 + 18 + 54 = 80",
    "If a = 6 and sum = 18, then r = 2/3",
    "If a = 9 and sum = 12, then r = 1/4",
    "If r = 1/2 and sum = 10, then a = 5",
    "|r| < 1 → converges, sum = a/(1 − r)",
    "|r| ≥ 1 → diverges",
    "lim_{n→∞} rⁿ = 0 iff |r| < 1",
    "S = lim_{N→∞} a(1 − r^(N+1))/(1 − r) = a/(1 − r) for |r| < 1",
    "Geometric series is the benchmark for the Ratio Test (L < 1 case)",
    "0.555... = 5/9; 0.777... = 7/9; 0.2727... = 3/11",
    "Perpetuity present value = C/i (geometric series with r = 1/(1+i))",
    "Geometric distribution: P(X=k) = (1−p)^(k−1) p sums to 1",
    "Bouncing ball total distance = (a)/(1 − r) if r < 1",
    "Zeno's paradox: 1/2 + 1/4 + 1/8 + ... = 1",
    "A geometric series converges iff |r| < 1",
    "A geometric series can be finite (n terms) or infinite",
    "Finite formula valid for all r ≠ 1; infinite formula requires |r| < 1",
    "For variable ratio, |r(x)| < 1 determines the interval of convergence",
    "A geometric sequence always exists; a geometric series may diverge",
    "Do not confuse the sequence formula a r^(n−1) with the sum formula a/(1 − r)",
    "The constant factor a scales the sum but does not affect convergence",
  ],
};

export default topic;