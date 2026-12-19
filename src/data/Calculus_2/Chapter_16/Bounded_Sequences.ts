// filename: BoundedSequences.ts

const topic = {
  id: "bounded-sequences",
  title: "Bounded Sequences",
  summary:
    "An expanded, self-contained guide to bounded sequences. It develops the definitions of bounded above, bounded below, and bounded sequences, the geometric picture of a sequence trapped in a range, upper bounds vs. maxima, least upper bound (supremum) and greatest lower bound (infimum), the three-way classification of boundedness and monotonicity, the Monotone Convergence Theorem and its two cases, the fact that every convergent sequence is bounded, the converse failure (bounded does not imply convergent), the Squeeze Theorem and its use with bounded factors, monotonicity checks via calculus, the relationship to infinite series and subsequences, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A bounded sequence is a sequence whose terms never escape a fixed finite range.
In simple terms, the values of the sequence are trapped inside a fixed interval.

For example:

  1/2, 2/3, 3/4, 4/5, …

always stays between 0 and 1. Therefore, it is a bounded sequence.

Bounded sequences are very important in calculus because of their relationship
with monotonic sequences, convergence, limits, and infinite series. The
Monotone Convergence Theorem one of the cornerstone results of analysis
states that a bounded monotonic sequence must converge. This theorem is the
bridge between the algebraic notion of boundedness and the analytic notion of
convergence.

The central idea is this: boundedness is a GEOMETRIC property (the terms stay
in a finite interval), while convergence is an ANALYTIC property (the terms
approach a single limit). Boundedness alone does not force convergence a
sequence can oscillate forever inside its bounds. But boundedness COMBINED with
monotonicity does force convergence, because a monotonic sequence cannot
oscillate; it can only march in one direction, and boundedness prevents it from
marching to infinity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a sequence {aₙ} as a function from the positive integers
    to the reals: a₁, a₂, a₃, …;
  - the definition of convergence: lim_{n→∞} aₙ = L means that for every
    ε > 0 there is an N such that |aₙ − L| < ε for all n ≥ N;
  - the definition of divergence: a sequence diverges if it does not converge
    (either it tends to ±∞ or it oscillates);
  - monotonicity: a sequence is INCREASING if aₙ₊₁ ≥ aₙ for all n, DECREASING
    if aₙ₊₁ ≤ aₙ for all n, and MONOTONIC if it is either increasing or
    decreasing;
  - the difference between "eventually" and "for all n" (boundedness and
    monotonicity are often only required eventually for limit theorems);
  - the inequality symbols ≤, ≥, <, >, and the absolute value |x|;
  - the basic real-number order properties: any nonempty set bounded above has
    a least upper bound (supremum), and any nonempty set bounded below has a
    greatest lower bound (infimum);
  - the Squeeze Theorem for sequences: if aₙ ≤ bₙ ≤ cₙ and aₙ → L, cₙ → L,
    then bₙ → L;
  - the derivatives of standard functions (needed to check monotonicity via
    calculus): powers, sin, cos, eˣ, ln x;
  - the elementary limits: lim_{n→∞} 1/nᵖ = 0 (p > 0), lim_{n→∞} rⁿ = 0
    (|r| < 1), lim_{n→∞} n = ∞, lim_{n→∞} (−1)ⁿ does not exist;
  - the notion of a subsequence (a sequence formed by selecting terms of the
    original sequence in order).

The single most important prerequisite is the DEFINITION OF CONVERGENCE. The
Monotone Convergence Theorem is a statement about when convergence is forced;
understanding what convergence means (and does not mean) is essential to
appreciating why boundedness alone is insufficient.

The second most important prerequisite is the notion of MONOTONICITY. Most of
the theorems in this topic combine boundedness with monotonicity, and checking
monotonicity (by inspection or by calculus) is a core skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT DOES "BOUNDED" MEAN?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a sequence:

  {aₙ} = a₁, a₂, a₃, ….

DEFINITION (BOUNDED ABOVE)

  The sequence {aₙ} is BOUNDED ABOVE if there exists a real number M such that:

    aₙ ≤ M    for every n.

  The number M is called an UPPER BOUND of the sequence.

DEFINITION (BOUNDED BELOW)

  The sequence {aₙ} is BOUNDED BELOW if there exists a real number m such that:

    aₙ ≥ m    for every n.

  The number m is called a LOWER BOUND of the sequence.

DEFINITION (BOUNDED)

  The sequence {aₙ} is BOUNDED if it is both bounded above and bounded below.
  Equivalently, there exist real numbers m and M such that:

    m ≤ aₙ ≤ M    for every n.

  Equivalently, there exists a positive number B such that:

    |aₙ| ≤ B    for every n.

THE EQUIVALENCE OF THE TWO FORMS

  The condition m ≤ aₙ ≤ M is equivalent to |aₙ| ≤ B (with B = max(|m|, |M|)).
  Both forms are used in practice:
    - the two-sided form m ≤ aₙ ≤ M is convenient for estimating bounds;
    - the absolute-value form |aₙ| ≤ B is convenient for algebraic estimates
      and for the definition of boundedness in general metric spaces.

THE KEY IDEA

  Boundedness is a GEOMETRIC property: the terms of the sequence all lie in
  some fixed finite interval [m, M]. The interval may be as wide as we like,
  but it must be FIXED (independent of n). If no such interval exists, the
  sequence is UNBOUNDED.

THE NEGATION

  A sequence is UNBOUNDED (above) if for every M, there exists some n with
  aₙ > M. Similarly, unbounded below means: for every m, there exists some n
  with aₙ < m.

  Unboundedness is therefore a statement about the TAIL of the sequence: the
  sequence eventually exceeds any proposed bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. BOUNDED ABOVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence is bounded above if there is a number that the sequence never
exceeds.

EXAMPLE: aₙ = 1 − 1/n

  The sequence is:

    0, 1/2, 2/3, 3/4, 4/5, …

  Every term is less than 1:

    aₙ < 1.

  Therefore, 1 is an upper bound, and the sequence is bounded above.

  In fact, ANY number ≥ 1 is also an upper bound (2, 3, 100, …), but 1 is
  the SMALLEST upper bound (the supremum Section 13).

EXAMPLE: aₙ = 2 − 1/n²

  The sequence is:

    1, 7/4, 17/9, 31/16, …

  Every term is less than 2:

    aₙ < 2.

  So 2 is an upper bound. The sequence is bounded above.

EXAMPLE: aₙ = (−1)ⁿ · n

  The sequence is:

    −1, 2, −3, 4, −5, 6, …

  This is NOT bounded above: for any proposed upper bound M, we can choose
  n > M and get aₙ = n > M (for even n). Also not bounded below. So the
  sequence is unbounded.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. BOUNDED BELOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence is bounded below if there is a number that the sequence never goes
below.

EXAMPLE: aₙ = 1/n

  The sequence is:

    1, 1/2, 1/3, 1/4, …

  Every term is greater than 0:

    aₙ > 0.

  Therefore, 0 is a lower bound, and the sequence is bounded below.

  In fact, ANY number ≤ 0 is also a lower bound (−1, −100, …), but 0 is the
  GREATEST lower bound (the infimum Section 14).

EXAMPLE: aₙ = 2 + 1/n

  The sequence is:

    3, 5/2, 7/3, 9/4, …

  Every term is greater than 2:

    aₙ > 2.

  So 2 is a lower bound. The sequence is bounded below.

EXAMPLE: aₙ = n²

  The sequence is:

    1, 4, 9, 16, 25, …

  This is bounded below by 0 (indeed, by 1), but NOT bounded above. So the
  sequence is not bounded (it is bounded below only).

THE IMPORTANT DISTINCTION

  Bounded above is about the sequence not growing too large (in the positive
  direction). Bounded below is about the sequence not becoming too negative
  (or, for a positive sequence, not dropping too low).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BOUNDED SEQUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence is BOUNDED if it has both an upper bound and a lower bound. In
mathematical notation:

  m ≤ aₙ ≤ M    for every positive integer n.

Equivalently:

  |aₙ| ≤ B    for every n, for some B > 0.

EXAMPLE: aₙ = 1/n

  We know:

    0 < 1/n ≤ 1.

  Therefore:

    0 ≤ aₙ ≤ 1,

  so the sequence is bounded.

EXAMPLE: aₙ = 1/(n + 1)

  We have:

    0 < 1/(n + 1) ≤ 1/2    for all n ≥ 1.

  So the sequence is bounded (between 0 and 1/2).

EXAMPLE: aₙ = n/(n + 1)

  We have:

    0 < n/(n + 1) < 1    for all n ≥ 1.

  So the sequence is bounded (between 0 and 1).

THE GENERAL PATTERN

  Many sequences defined by ratios of polynomials are bounded. For example:

    aₙ = P(n)/Q(n),

  where P and Q are polynomials of the same degree d, is bounded: as n → ∞,
  aₙ → (leading coefficient of P)/(leading coefficient of Q), and the
  sequence has finitely many values before the tail. Indeed, a bounded
  sequence by definition has all its terms in a finite interval, and the ratio
  P(n)/Q(n) has finitely many terms in any finite range.

  However, note: boundedness requires ALL terms to be in the range, not just
  eventually. Since the first few terms are finitely many numbers, they can
  always be encompassed by adjusting the bounds. So "eventually bounded"
  (bounded tail) is equivalent to "bounded."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. EXAMPLE: A SIMPLE BOUNDED SEQUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = (−1)ⁿ.

Its terms are:

  −1, 1, −1, 1, −1, 1, …

Every term satisfies:

  −1 ≤ aₙ ≤ 1.

Therefore:

  The sequence is BOUNDED (between −1 and 1).

CRITICAL OBSERVATION

  However, notice something very important:

    lim_{n→∞} (−1)ⁿ

  does NOT exist.

  The sequence keeps oscillating between −1 and 1; it never settles on a
  single value.

THIS GIVES AN IMPORTANT LESSON

  Bounded does NOT necessarily mean convergent.

  The sequence (−1)ⁿ is trapped between −1 and 1, but it does not approach any
  single limit. The terms "bounce" back and forth forever.

  This is the canonical counterexample to "bounded ⇒ convergent."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. BOUNDED DOES NOT MEAN MONOTONIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A bounded sequence does not necessarily have to increase or decrease
consistently.

CONSIDER: aₙ = (−1)ⁿ

  It is bounded because:

    −1 ≤ aₙ ≤ 1.

  But it is NOT monotonic:

    −1, 1, −1, 1, −1, 1, …

  It repeatedly changes direction (alternates between −1 and 1). Thus it is
  neither increasing (since 1 > −1 at some steps) nor decreasing (since
  −1 < 1 at other steps).

THEREFORE:

  Bounded ⇏ Monotonic.

ANOTHER EXAMPLE: aₙ = sin(n)

  The sequence is:

    sin(1), sin(2), sin(3), …

  It is bounded because −1 ≤ sin(n) ≤ 1. But it is not monotonic (sin
  oscillates). ✓

A BOUNDED MONOTONIC SEQUENCE (CONTRAST)

  aₙ = 1 − 1/n = (0, 1/2, 2/3, 3/4, …) is bounded AND increasing. ✓

  aₙ = 1/n = (1, 1/2, 1/3, …) is bounded AND decreasing. ✓

  So boundedness does not rule out monotonicity; it just doesn't force it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. BOUNDED DOES NOT MEAN CONVERGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most important ideas in the topic.

CONSIDER: aₙ = (−1)ⁿ

  It is bounded:

    −1 ≤ (−1)ⁿ ≤ 1.

  But:

    lim_{n→∞} (−1)ⁿ

  does not exist (the sequence oscillates between −1 and 1 forever).

THEREFORE:

  A bounded sequence can still DIVERGE.

THE REASON

  Boundedness only tells us that the sequence stays inside a particular range.
  It does not tell us that the sequence approaches a SINGLE NUMBER. A bounded
  sequence can:
    - converge (e.g., 1/n → 0, or (−1)ⁿ/n → 0),
    - oscillate between two values (e.g., (−1)ⁿ), or
    - oscillate in a more complicated way (e.g., sin(n), which is bounded
      but does not converge its terms are dense in [−1, 1] in fact).

MORE EXAMPLES OF BOUNDED DIVERGENT SEQUENCES

  - (−1)ⁿ: oscillates between −1 and 1.
  - sin(n): oscillates between −1 and 1.
  - cos(n): oscillates between −1 and 1.
  - (−1)ⁿ · (1 + 1/n): oscillates between approximately −1 and 1.
  - The sequence (1, 0, 1, 0, 1, 0, …): oscillates between 0 and 1.

  All of these are bounded but divergent.

THE CORRECT STATEMENT

  Boundedness is a NECESSARY condition for convergence (every convergent
  sequence is bounded Section 23), but NOT a SUFFICIENT condition.

  To guarantee convergence from boundedness, you need an additional condition
 typically monotonicity (the Monotone Convergence Theorem, Section 8).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. BOUNDED AND MONOTONIC: THE MONOTONE CONVERGENCE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Now we reach one of the most important theorems in calculus.

THE MONOTONE CONVERGENCE THEOREM

  If a sequence is both:

    - MONOTONIC, and
    - BOUNDED,

  then it must CONVERGE.

IN SYMBOLS

  Monotonic + Bounded  →  Convergent.

THE TWO VERSIONS

  INCREASING CASE: If {aₙ} is increasing and bounded above, then it converges.

    aₙ₊₁ ≥ aₙ  and  aₙ ≤ M  →  aₙ converges.

  DECREASING CASE: If {aₙ} is decreasing and bounded below, then it converges.

    aₙ₊₁ ≤ aₙ  and  aₙ ≥ m  →  aₙ converges.

THE ASYMMETRY OF THE CONDITIONS

  Notice the asymmetry:
    - An INCREASING sequence only needs to be bounded ABOVE (it is
      automatically bounded below by its first term).
    - A DECREASING sequence only needs to be bounded BELOW (it is
      automatically bounded above by its first term).

  So the full statements are:

    Increasing + bounded above → converges (to the supremum).
    Decreasing + bounded below → converges (to the infimum).

THE PROOF IDEA

  Suppose {aₙ} is increasing and bounded above. Let L = sup{aₙ}, the least
  upper bound (Section 13).

  Claim: aₙ → L.

  Proof: Since L is an upper bound, aₙ ≤ L for all n. Since L is the LEAST
  upper bound, for any ε > 0, L − ε is NOT an upper bound. Therefore there
  exists some N such that a_N > L − ε. Since the sequence is increasing,
  for all n ≥ N, aₙ ≥ a_N > L − ε. Combining:

    L − ε < aₙ ≤ L    for all n ≥ N.

  This means |aₙ − L| < ε for all n ≥ N, which is exactly the definition of
  aₙ → L. ∎

  The decreasing case is analogous (use infimum instead of supremum).

THE GEOMETRIC INTUITION

  An increasing sequence marches upward. Bounded above by M, it cannot go past
  M. Since it can never decrease, it must "pile up" against some level ≤ M.
  The least upper bound L is precisely that level, and the sequence converges
  to it.

  A decreasing sequence marches downward. Bounded below by m, it must "pile
  up" against some level ≥ m, namely its greatest lower bound.

THE HISTORICAL IMPORTANCE

  The Monotone Convergence Theorem is one of the foundational results of
  real analysis. It is often taken as an AXIOM of the real numbers (the
  completeness axiom or least-upper-bound property), from which many other
  results (Intermediate Value Theorem, Extreme Value Theorem, Bolzano-
  Weierstrass Theorem) are derived.

  In a calculus course, it is presented as a theorem, but it rests on the
  completeness of the reals (the existence of sup and inf for bounded sets).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. EXAMPLE: INCREASING AND BOUNDED ABOVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = 1 − 1/n.

THE SEQUENCE

  0, 1/2, 2/3, 3/4, 4/5, …

CHECK INCREASING

  We have aₙ₊₁ − aₙ = (1 − 1/(n+1)) − (1 − 1/n) = 1/n − 1/(n+1) = 1/[n(n+1)] > 0.

  So aₙ₊₁ > aₙ for all n. The sequence is strictly increasing. ✓

CHECK BOUNDED ABOVE

  Since 1/n > 0, we have 1 − 1/n < 1. So aₙ < 1. The sequence is bounded
  above (by 1). ✓

CONCLUSION (MONOTONE CONVERGENCE THEOREM)

  The sequence converges.

THE LIMIT

  lim_{n→∞} (1 − 1/n) = 1 − 0 = 1.

  Indeed, the sequence increases toward 1 (the supremum), which is the
  limit. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: DECREASING AND BOUNDED BELOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = 1 + 1/n.

THE SEQUENCE

  2, 3/2, 4/3, 5/4, 6/5, …

CHECK DECREASING

  aₙ₊₁ − aₙ = (1 + 1/(n+1)) − (1 + 1/n) = 1/(n+1) − 1/n < 0.

  So aₙ₊₁ < aₙ for all n. The sequence is strictly decreasing. ✓

CHECK BOUNDED BELOW

  Since 1/n > 0, we have 1 + 1/n > 1. So aₙ > 1. The sequence is bounded
  below (by 1). ✓

CONCLUSION (MONOTONE CONVERGENCE THEOREM)

  The sequence converges.

THE LIMIT

  lim_{n→∞} (1 + 1/n) = 1 + 0 = 1.

  Indeed, the sequence decreases toward 1 (the infimum), which is the
  limit. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. FINDING BOUNDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose:

  aₙ = n/(n + 1).

We want to find an upper and lower bound.

LOWER BOUND

  Since n > 0 and n + 1 > 0 for all n ≥ 1, we have:

    n/(n + 1) > 0.

  Thus, 0 is a lower bound. ✓

UPPER BOUND

  Also n < n + 1. Dividing by n + 1 > 0:

    n/(n + 1) < 1.

  Thus, 1 is an upper bound. ✓

COMBINING

  0 < aₙ < 1    for all n.

So:

  0 < aₙ < 1.

The sequence is BOUNDED.

FURTHERMORE

  The sequence aₙ = n/(n + 1) = 1 − 1/(n + 1) is increasing (check: aₙ₊₁ −
  aₙ = 1/(n+1) − 1/(n+2) = 1/[(n+1)(n+2)] > 0) and bounded above by 1. By
  the Monotone Convergence Theorem, it converges. Its limit is:

    lim_{n→∞} n/(n + 1) = lim_{n→∞} 1/(1 + 1/n) = 1/(1 + 0) = 1.

  The supremum (least upper bound) is 1, which equals the limit. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. UPPER BOUND VS. MAXIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These terms are related but NOT identical.

SETUP

  Suppose:

    aₙ = 1 − 1/n.

  We have:

    aₙ < 1.

  Therefore, 1 is an upper bound.

THE SUBTLE POINT

  But the sequence never actually REACHES 1 (it approaches it, but aₙ ≠ 1
  for any n). So 1 is not a MAXIMUM TERM of the sequence.

DIFFERENCE BETWEEN THE TWO CONCEPTS

  UPPER BOUND: a number M such that aₙ ≤ M for all n (equality allowed).

  MAXIMUM: a term a_N that is ≥ every other term, i.e., a_N = max{aₙ}.
    The maximum must be ACHIEVED by some term of the sequence.

  More precisely:
    - An upper bound need not be attained. It is just a barrier.
    - A maximum is attained. It is a specific term equal to the largest
      value of the sequence.

EXAMPLE

  For aₙ = 1 − 1/n:
    - Upper bound: 1 (also 2, 3, 100, etc.).
    - Maximum: none (the sequence never reaches 1).

  For aₙ = 1/n:
    - Upper bound: 1 (also 2, 3, …).
    - Maximum: 1 (attained at n = 1).

THE GENERAL PRINCIPLE

  A maximum is a special kind of upper bound (one that is attained). If a
  sequence attains its supremum (the least upper bound), then the supremum
  IS the maximum. If not, the supremum is an upper bound that is never
  achieved.

  For bounded monotonic sequences, the limit is the supremum (for increasing)
  or infimum (for decreasing), whether or not the supremum/infimum is
  attained.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. LEAST UPPER BOUND (SUPREMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Among all possible upper bounds, there may be a SMALLEST one. This is called
the LEAST UPPER BOUND, or SUPREMUM, written sup{aₙ}.

DEFINITION

  The supremum of a bounded-above set S is the smallest number L such that:

    (i)  x ≤ L for all x ∈ S (L is an upper bound), and
    (ii) no number smaller than L is an upper bound (L is the LEAST upper
         bound).

  In symbols:

    L = sup(S) iff:
      - x ≤ L for all x ∈ S, and
      - for every ε > 0, there exists x ∈ S with x > L − ε.

THE LAST CONDITION

  The second condition says: any number strictly less than L fails to be an
  upper bound (there is a point of S above it). Equivalently, L is the
  "tightest" upper bound.

FOR A SEQUENCE

  For a sequence {aₙ}, sup{aₙ} is the smallest upper bound for the terms.

EXAMPLE

  aₙ = 1 − 1/n.

  All terms satisfy:

    aₙ < 1.

  There are many upper bounds: 2, 3, 10, 100.

  But the SMALLEST upper bound is 1.

  Therefore:

    sup{aₙ} = 1.

CONNECTION TO CONVERGENCE

  For a bounded INCREASING sequence, the limit is precisely the supremum:

    lim_{n→∞} aₙ = sup{aₙ}.

  This is the content of the Monotone Convergence Theorem (combined with the
  completeness of the reals).

  For a bounded DECREASING sequence, the limit is the infimum:

    lim_{n→∞} aₙ = inf{aₙ}.

THE COMPLETENESS AXIOM

  The existence of a supremum for every bounded-above nonempty set is one of
  the defining axioms of the real numbers (the completeness axiom). It is
  what distinguishes ℝ from ℚ (the rationals), and it is what makes the
  Monotone Convergence Theorem possible.

  In a calculus course, this is often taken for granted; but it is the
  foundational reason bounded monotonic sequences must converge.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. GREATEST LOWER BOUND (INFIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Similarly, a bounded sequence can have a GREATEST LOWER BOUND, called the
INFIMUM, written inf{aₙ}.

DEFINITION

  The infimum of a bounded-below set S is the largest number m such that:

    (i)  x ≥ m for all x ∈ S (m is a lower bound), and
    (ii) no number larger than m is a lower bound (m is the GREATEST lower
         bound).

  In symbols:

    m = inf(S) iff:
      - x ≥ m for all x ∈ S, and
      - for every ε > 0, there exists x ∈ S with x < m + ε.

THE LAST CONDITION

  Any number strictly greater than m fails to be a lower bound (there is a
  point of S below it). Equivalently, m is the "tightest" lower bound.

EXAMPLE

  aₙ = 1 + 1/n.

  Every term is greater than 1:

    aₙ > 1.

  Therefore, 1 is a lower bound.

  It is also the greatest lower bound:

    inf{aₙ} = 1.

AND

  lim_{n→∞} aₙ = 1.

  For a decreasing bounded sequence, the limit is the infimum. ✓

THE SYMMETRY

  The supremum and infimum are dual concepts:
    - sup is the smallest upper bound;
    - inf is the largest lower bound.

  For a bounded set S:
    - if S has a maximum, sup(S) = max(S);
    - if S has a minimum, inf(S) = min(S);
    - but sup or inf need not be attained.

  By the completeness of ℝ, every nonempty bounded set has BOTH a sup and
  an inf.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. A USEFUL VISUALIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Think of a bounded sequence as being trapped between two horizontal barriers:

  m ≤ aₙ ≤ M.

For example:

  0 ≤ aₙ ≤ 1.

The sequence cannot go below 0 and cannot go above 1. It is confined to the
"strip" of height 1.

HOWEVER, IT CAN STILL JUMP AROUND INSIDE THE INTERVAL

For example:

  1, 0, 3/4, 1/4, 1/2, 3/8, 5/8, …

can remain bounded (all terms in [0, 1]) without converging.

So:

  - Boundedness means: the sequence stays inside a fixed region.
  - Convergence means: the sequence eventually settles toward one specific
    value.

These are different geometric properties:
  - Boundedness is about the RANGE of values.
  - Convergence is about the LIMIT of the terms.

THE VISUAL ANALOGY

  Picture the sequence as a ball bouncing inside a box of height M − m. The
  ball stays in the box (bounded), but it may bounce forever (diverge) if it
  keeps moving. If the ball is slowly rolling in one direction (monotonic),
  it must eventually stop at the wall (converge).

  So:
    - Bounded = trapped in a box.
    - Monotonic = moving in one direction.
    - Bounded + Monotonic = must settle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. BOUNDED SEQUENCE THAT CONVERGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = 1/n.

BOUNDED

  We have:

    0 < aₙ ≤ 1.

  Therefore, it is bounded (between 0 and 1). ✓

MONOTONIC

  It is also decreasing:

    1 > 1/2 > 1/3 > 1/4 > ….

  Thus, it is monotonic. ✓

CONCLUSION (MONOTONE CONVERGENCE THEOREM)

  It converges.

THE LIMIT

  lim_{n→∞} 1/n = 0.

  The infimum is 0 (the greatest lower bound), which equals the limit. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. BOUNDED SEQUENCE THAT DIVERGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = (−1)ⁿ.

BOUNDED

  We have:

    −1 ≤ aₙ ≤ 1.

  So it is bounded (between −1 and 1). ✓

NOT MONOTONIC

  The sequence:

    −1, 1, −1, 1, −1, 1, …

  does not approach a single value. It alternates between −1 and 1.

DIVERGENT

  Therefore:

    It DIVERGES.

  lim_{n→∞} (−1)ⁿ does not exist.

THIS IS A CLASSIC EXAMPLE THAT DEMONSTRATES

  Bounded ⇏ Convergent.

  (Boundedness alone does not guarantee convergence; the sequence also needs
  monotonicity or some other structure to force convergence.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. UNBOUNDED SEQUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence is UNBOUNDED if there is no finite upper and/or lower limit that
contains all of its terms.

EXAMPLE: aₙ = n

  The terms are:

    1, 2, 3, 4, 5, …

  For any proposed upper bound M, we can choose n > M. Then aₙ = n > M.

  Therefore, no finite number can serve as an upper bound.

  Hence:

    The sequence is UNBOUNDED ABOVE.

  And:

    lim_{n→∞} n = ∞.

  The sequence diverges to +∞.

EXAMPLE: aₙ = n²

  Even faster unboundedness: for any M, choose n > √M to get n² > M.

  Unbounded above, diverges to +∞. ✓

EXAMPLE: aₙ = 2ⁿ

  Exponential growth: unbounded above, diverges to +∞. ✓

AN UNBOUNDED SEQUENCE THAT IS NOT JUST "GOES TO ∞"

  aₙ = (−1)ⁿ · n is unbounded (its terms reach arbitrarily large positive and
  negative values) but does not tend to either +∞ or −∞.

  It is unbounded (not bounded above or below), and diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. ANOTHER UNBOUNDED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = −n.

THE SEQUENCE

  −1, −2, −3, −4, −5, …

It becomes increasingly negative.

THEREFORE

  It is UNBOUNDED BELOW: no finite lower bound exists.

  lim_{n→∞} (−n) = −∞.

  The sequence diverges to −∞. ✓

NOTE ON BOUNDED ABOVE

  The sequence −n IS bounded above (by −1, since all terms ≤ −1). But it is
  not bounded below, so it is not bounded overall.

  Boundedness requires BOTH an upper and a lower bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. EXAMPLE WITH A SQUARE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  aₙ = n²/(n² + 1).

BOUNDED

  Since n² < n² + 1 for all n, we have:

    0 < n²/(n² + 1) < 1.

  Therefore:

    0 < aₙ < 1.

  The sequence is bounded (between 0 and 1). ✓

FINDING THE LIMIT

  We can rewrite:

    aₙ = n²/(n² + 1) = 1 − 1/(n² + 1).

  Therefore:

    lim_{n→∞} aₙ = 1 − 0 = 1.

MONOTONICITY

  aₙ = 1 − 1/(n² + 1) is increasing (as n increases, 1/(n² + 1) decreases,
  so 1 − 1/(n² + 1) increases).

  Bounded + increasing → converges to 1 (its supremum). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. EXAMPLE: BOUNDED USING ABSOLUTE VALUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes we can prove boundedness using absolute values.

Consider:

  aₙ = sin(n)/n.

BOUNDEDNESS

  We know:

    −1 ≤ sin(n) ≤ 1.

  Therefore:

    −1/n ≤ sin(n)/n ≤ 1/n.

  Since:

    −1/n ≥ −1    (for n ≥ 1),
    1/n ≤ 1      (for n ≥ 1),

  we have:

    −1 ≤ aₙ ≤ 1.

  The sequence is bounded (between −1 and 1). ✓

LIMIT (VIA SQUEEZE THEOREM)

  More importantly, because both outer sequences:

    −1/n → 0    and    1/n → 0,

  the Squeeze Theorem gives:

    lim_{n→∞} sin(n)/n = 0.

  So the sequence converges to 0. ✓

THE GENERAL PATTERN

  For any BOUNDED sequence {bₙ} and any sequence {cₙ} → 0:

    lim_{n→∞} bₙ cₙ = 0.

  This is because |bₙ| ≤ B for some B, so |bₙ cₙ| ≤ B|cₙ| → 0.

  This is a standard limit rule: "bounded × zero = zero."

  In the example, bₙ = sin(n) (bounded by 1) and cₙ = 1/n → 0, so bₙcₙ → 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. BOUNDEDNESS AND THE SQUEEZE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Bounded sequences are closely related to the Squeeze Theorem.

THE STATEMENT

  Suppose:

    aₙ ≤ bₙ ≤ cₙ.

  If:

    lim_{n→∞} aₙ = L    and    lim_{n→∞} cₙ = L,

  then:

    lim_{n→∞} bₙ = L.

APPLICATION TO TRIGONOMETRIC EXPRESSIONS

  This is especially useful when a sequence contains trigonometric
  expressions, which are bounded by ±1.

  For example:

    −1/n ≤ sin(n)/n ≤ 1/n.

  Both outer sequences approach 0, so the middle sequence must also approach
  0. ✓

ANOTHER EXAMPLE

  −1/n² ≤ cos(n)/n² ≤ 1/n².

  Both outer sequences approach 0, so cos(n)/n² → 0. ✓

THE "BOUNDED TIMES ZERO" RULE

  A particularly useful special case: if {bₙ} is bounded and {cₙ} → 0, then
  bₙcₙ → 0.

  This is used constantly in limit computations involving trigonometric or
  oscillatory factors multiplied by decaying factors.

THE LOGICAL STRUCTURE

  The Squeeze Theorem uses boundedness in TWO ways:
    (i)  the outer sequences aₙ and cₙ must converge to the SAME limit L;
    (ii) the middle sequence bₙ is "squeezed" between them.

  Note: it is the SANDWICHING (both bounds → same limit), not boundedness
  alone, that forces convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THEOREM: EVERY CONVERGENT SEQUENCE IS BOUNDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is another fundamental theorem:

  EVERY CONVERGENT SEQUENCE IS BOUNDED.

PROOF SKETCH

  Suppose aₙ → L. By the definition of convergence with ε = 1, there exists N
  such that for all n ≥ N:

    |aₙ − L| < 1,    i.e.,    L − 1 < aₙ < L + 1.

  So the tail (from n = N onward) is bounded by [L − 1, L + 1].

  The finitely many terms before N (a₁, a₂, …, a_{N−1}) are also bounded
  (there are only finitely many of them). Let:

    m = min{a₁, a₂, …, a_{N−1}, L − 1},
    M = max{a₁, a₂, …, a_{N−1}, L + 1}.

  Then m ≤ aₙ ≤ M for ALL n (both the finitely many initial terms and the
  tail). Therefore the sequence is bounded. ∎

THE CONVERSE FAILS

  A bounded sequence does NOT necessarily converge (Section 17). Again:

    aₙ = (−1)ⁿ

is bounded but divergent.

THEREFORE

  Convergent  →  Bounded

  but

  Bounded  ⇏  Convergent.

CONSEQUENCES

  - The contrapositive is often useful: an UNBOUNDED sequence must DIVERGE.
    (If a sequence is unbounded, it cannot converge.)

  - To prove divergence, it suffices to prove unboundedness. This is the
    basis of the nth-term test for series: if the terms aₙ do not approach 0,
    the sequence is not "eventually bounded near 0" in the required sense,
    and the series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. RELATIONSHIP BETWEEN BOUNDED AND MONOTONIC SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most important relationships in calculus. The following
three situations summarize the logical relationships.

SITUATION 1: BOUNDED ONLY

  Bounded sequence

  Not necessarily convergent.

  EXAMPLE: aₙ = (−1)ⁿ (bounded, not monotonic, not convergent).

SITUATION 2: MONOTONIC ONLY

  Monotonic sequence

  Not necessarily convergent.

  EXAMPLE: aₙ = n (monotonic increasing, unbounded, not convergent).

  Also: aₙ = −n (monotonic decreasing, unbounded, not convergent).

SITUATION 3: BOUNDED AND MONOTONIC

  Bounded + Monotonic sequence

  Then: CONVERGENT.

  This is the Monotone Convergence Theorem.

  EXAMPLE: aₙ = 1 − 1/n (bounded increasing, converges to 1).

  EXAMPLE: aₙ = 1/n (bounded decreasing, converges to 0).

THE LOGICAL DIAGRAM

       BOUNDED
          │
          │  (bounded alone does not imply convergence)
          │
          ▼
    Not necessarily convergent
    (e.g., (−1)ⁿ)

    MONOTONIC
          │
          │  (monotonic alone does not imply convergence)
          │
          ▼
    Not necessarily convergent
    (e.g., n)

    BOUNDED + MONOTONIC
          │
          │  (both together DO imply convergence)
          │
          ▼
       CONVERGENT
    (e.g., 1/n, 1 − 1/n)

THE KEY INSIGHT

  Neither boundedness alone nor monotonicity alone guarantees convergence.
  But the COMBINATION does. This is why the Monotone Convergence Theorem is
  so useful: it gives a sufficient condition for convergence that is often
  easy to check (boundedness and monotonicity are typically easier to verify
  than a direct limit computation).

THE NECESSITY OF BOTH

  - Bounded without monotonic: can oscillate forever (diverge).
  - Monotonic without bounded: can march to infinity (diverge).
  - Bounded AND monotonic: cannot oscillate (monotonic) and cannot escape
    (bounded), so must settle (converge).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. QUICK CLASSIFICATION TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SEQUENCE       BOUNDED?   MONOTONIC?   CONVERGENT?   LIMIT
  ─────────────────────────────────────────────────────────────────────
  1/n            Yes        Yes (dec.)   Yes           0
  n              No         Yes (inc.)   No            ∞
  (−1)ⁿ          Yes        No           No            DNE
  1 − 1/n        Yes        Yes (inc.)   Yes           1
  −n             No         Yes (dec.)   No            −∞
  Constant 5     Yes        Yes          Yes           5
  1/n²           Yes        Yes (dec.)   Yes           0
  n²             No         Yes (inc.)   No            ∞
  (−1)ⁿ/n        Yes        No           Yes           0
  sin(n)         Yes        No           No            DNE
  sin(n)/n       Yes        No (event.)  Yes           0
  n/(n+1)        Yes        Yes (inc.)   Yes           1
  (−1)ⁿ·n        No         No           No            DNE
  2ⁿ             No         Yes (inc.)   No            ∞
  (1/2)ⁿ         Yes        Yes (dec.)   Yes           0

REMARKS ON THE TABLE

  - "DNE" means "does not exist."
  - "Yes (dec.)" means monotonic decreasing; "Yes (inc.)" means monotonic
    increasing.
  - "No (event.)" means not monotonic initially but eventually monotonic
    (which suffices for limit theorems).
  - (−1)ⁿ/n → 0: alternating but the amplitude shrinks to 0, so it converges
    (though not monotonically). This shows that monotonicity is not
    NECESSARY for convergence, only sufficient (with boundedness).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. HOW TO CHECK MONOTONICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Monotonicity is a key ingredient of the Monotone Convergence Theorem. Here is
a systematic way to check it.

METHOD 1: ALGEBRAIC COMPARISON

  Compute aₙ₊₁ − aₙ and determine its sign:
    - If aₙ₊₁ − aₙ ≥ 0 for all n: increasing.
    - If aₙ₊₁ − aₙ ≤ 0 for all n: decreasing.

  EXAMPLE: aₙ = 1/n.

    aₙ₊₁ − aₙ = 1/(n+1) − 1/n = (n − (n+1))/[n(n+1)] = −1/[n(n+1)] < 0.

    So decreasing. ✓

METHOD 2: RATIO TEST (FOR POSITIVE SEQUENCES)

  If aₙ > 0, compute aₙ₊₁/aₙ and determine whether it is ≥ 1 or ≤ 1:
    - If aₙ₊₁/aₙ ≥ 1 for all n: non-decreasing (increasing).
    - If aₙ₊₁/aₙ ≤ 1 for all n: non-increasing (decreasing).

  EXAMPLE: aₙ = 1/n.

    aₙ₊₁/aₙ = [1/(n+1)] / [1/n] = n/(n+1) < 1.

    So decreasing. ✓

  EXAMPLE: aₙ = n/(n+1).

    aₙ₊₁/aₙ = [(n+1)/(n+2)] / [n/(n+1)] = (n+1)²/[n(n+2)] = (n² + 2n + 1)/(n² + 2n)
             = 1 + 1/(n² + 2n) > 1.

    So increasing. ✓

METHOD 3: CALCULUS (DIFFERENTIATE)

  Define f(x) = aₓ (interpreting n as a continuous variable x ≥ 1). Compute
  f'(x) and determine its sign on x ≥ 1:
    - If f'(x) ≥ 0 for x ≥ 1: increasing.
    - If f'(x) ≤ 0 for x ≥ 1: decreasing.

  EXAMPLE: aₙ = ln(n)/n.

    f(x) = ln(x)/x,
    f'(x) = (1 − ln x)/x².

    f'(x) < 0 for x > e (i.e., ln x > 1). So the sequence is decreasing for
    n ≥ 3 (eventually decreasing). ✓

THE EVENTUAL REQUIREMENT

  For the Monotone Convergence Theorem, monotonicity is only required
  EVENTUALLY (for sufficiently large n). So a sequence that is decreasing for
  n ≥ 3 (but not necessarily for n = 1, 2) still qualifies as "eventually
  decreasing" and the theorem applies.

  In practice: change finitely many terms doesn't affect convergence behavior.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 27.1 (BOUNDED, MONOTONIC, CONVERGENT)

  Classify aₙ = 1/(n + 1).

  Bounded? Yes: 0 < aₙ ≤ 1/2. ✓
  Monotonic? aₙ₊₁ − aₙ = 1/(n+2) − 1/(n+1) < 0. Decreasing. ✓
  Convergent? Yes (bounded + monotonic). Limit = 0. ✓

EXAMPLE 27.2 (BOUNDED, NOT MONOTONIC, NOT CONVERGENT)

  Classify aₙ = (−1)ⁿ.

  Bounded? Yes: −1 ≤ aₙ ≤ 1. ✓
  Monotonic? No (alternates). ✗
  Convergent? No (DNE). ✗

EXAMPLE 27.3 (UNBOUNDED, MONOTONIC, NOT CONVERGENT)

  Classify aₙ = n².

  Bounded? No (unbounded above). ✗
  Monotonic? Yes (increasing). ✓
  Convergent? No (→ ∞). ✗

EXAMPLE 27.4 (BOUNDED, EVENTUALLY MONOTONIC, CONVERGENT)

  Classify aₙ = (ln n)/n for n ≥ 1.

  Bounded? Yes: 0 ≤ aₙ ≤ 1 (the max is at n = 3, roughly). ✓
  Monotonic? Eventually decreasing (for n ≥ 3, as shown in Section 26). ✓
  Convergent? Yes (eventually bounded + eventually monotonic). Limit = 0. ✓

EXAMPLE 27.5 (BOUNDED, NOT MONOTONIC, CONVERGENT)

  Classify aₙ = (−1)ⁿ/n.

  Bounded? Yes: −1 ≤ aₙ ≤ 1. ✓
  Monotonic? No (alternates). ✗
  Convergent? Yes (by Squeeze Theorem: |aₙ| ≤ 1/n → 0). ✓

  This shows: convergence does NOT require monotonicity (only boundedness
  with amplitude → 0, or other conditions).

EXAMPLE 27.6 (CHECK MONOTONICITY VIA CALCULUS)

  Classify aₙ = n/(n² + 1).

  Bounded? Yes: 0 < aₙ ≤ 1/2 (max at n = 1 is 1/2; the sequence is
  decreasing). ✓
  Monotonic? f(x) = x/(x² + 1), f'(x) = (1 − x²)/(x² + 1)². f'(x) ≤ 0 for
  x ≥ 1. So decreasing for n ≥ 1. ✓
  Convergent? Yes. Limit = 0. ✓

EXAMPLE 27.7 (FIND THE SUPREMUM AND INFIMUM)

  Find sup and inf of aₙ = 2 − 1/n.

  As n increases: a₁ = 1, a₂ = 3/2, a₃ = 5/3, …, aₙ → 2.

  Increasing, bounded above by 2.

  sup{aₙ} = 2 (not attained).
  inf{aₙ} = 1 (attained at n = 1).

  Limit = 2 = sup. ✓

EXAMPLE 27.8 (BOUNDED TIMES ZERO)

  Evaluate lim_{n→∞} cos(n)/√n.

  Bounded × zero: |cos(n)| ≤ 1, 1/√n → 0.

  So |cos(n)/√n| ≤ 1/√n → 0.

  By Squeeze Theorem: lim_{n→∞} cos(n)/√n = 0. ✓

EXAMPLE 27.9 (RECURSIVE SEQUENCE)

  Suppose a₁ = 1 and aₙ₊₁ = √(2 + aₙ). Show {aₙ} converges.

  BOUNDEDNESS: We claim aₙ < 2 for all n. Base: a₁ = 1 < 2. ✓
  Inductive step: if aₙ < 2, then aₙ₊₁ = √(2 + aₙ) < √(2 + 2) = 2. ✓
  So the sequence is bounded above by 2. Also aₙ > 0, so bounded. ✓

  MONOTONICITY: We claim aₙ is increasing, i.e., aₙ₊₁ ≥ aₙ.

  Compute: aₙ₊₁ − aₙ = √(2 + aₙ) − aₙ.

  If aₙ < 2, then 2 + aₙ > aₙ² (check: aₙ² − aₙ − 2 < 0 iff aₙ ∈ (−1, 2),
  which holds), so √(2 + aₙ) > aₙ. So aₙ₊₁ > aₙ. ✓

  CONCLUSION: bounded above by 2, increasing → converges (Monotone
  Convergence Theorem).

  LIMIT: Let L = lim aₙ. Then L = √(2 + L), so L² = 2 + L, L² − L − 2 = 0,
  (L − 2)(L + 1) = 0. Since aₙ > 0, L = 2. ✓

  This is a beautiful use of the Monotone Convergence Theorem: proving
  convergence without knowing the limit, then finding the limit from the
  recursive equation.

EXAMPLE 27.10 (RECURSIVE, DECREASING)

  Suppose a₁ = 3 and aₙ₊₁ = (aₙ + 2)/2. Show {aₙ} converges and find its limit.

  BOUNDEDNESS: We claim 2 < aₙ ≤ 3 for all n. Base: a₁ = 3, in (2, 3]. ✓
  Step: if 2 < aₙ ≤ 3, then aₙ₊₁ = (aₙ + 2)/2 ∈ (2, 2.5] ⊂ (2, 3]. ✓

  MONOTONICITY: aₙ₊₁ − aₙ = (aₙ + 2)/2 − aₙ = (2 − aₙ)/2 < 0 (since aₙ > 2).
  So decreasing. ✓

  CONCLUSION: bounded below by 2, decreasing → converges.

  LIMIT: L = (L + 2)/2 → 2L = L + 2 → L = 2. ✓

EXAMPLE 27.11 (SQUEEZE THEOREM)

  Evaluate lim_{n→∞} (2 + sin(n))/n.

  We have 1 ≤ 2 + sin(n) ≤ 3, so 1/n ≤ (2 + sin(n))/n ≤ 3/n.

  Both 1/n and 3/n → 0. By Squeeze Theorem: (2 + sin(n))/n → 0. ✓

EXAMPLE 27.12 (UNBOUNDED SEQUENCE, NOT TENDING TO ∞)

  Classify aₙ = (−1)ⁿ · n.

  The terms are −1, 2, −3, 4, −5, 6, ….

  Bounded? No (terms grow in magnitude without bound). ✗
  Monotonic? No (sign alternates). ✗
  Convergent? No (diverges by oscillation AND unboundedness). ✗

  The sequence is unbounded and does not tend to either +∞ or −∞; it
  oscillates with growing amplitude.

EXAMPLE 27.13 (BOUNDED, NOT CONVERGENT SUBSEQUENCES)

  Classify aₙ = sin(nπ/2).

  Terms: 1, 0, −1, 0, 1, 0, −1, 0, ….

  Bounded? Yes: −1 ≤ aₙ ≤ 1. ✓
  Monotonic? No. ✗
  Convergent? No (it cycles through 1, 0, −1, 0; does not approach a single
  value). ✗

  This is a periodic sequence with period 4, bounded but divergent. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (ANALYSIS)

  - Proving convergence of recursive sequences (Section 27, Examples 27.9 and
    27.10): the Monotone Convergence Theorem allows proving convergence without
    knowing the limit, then the limit is found from the recursive equation.
  - Constructing the real numbers: the completeness axiom (every bounded
    sequence has a supremum) is the foundation of the real number system. The
    Monotone Convergence Theorem is equivalent to completeness.
  - Bolzano–Weierstrass theorem: every bounded sequence has a convergent
    subsequence. (A stronger result than the Monotone Convergence Theorem.)
  - Convergence of infinite series: a series converges iff its sequence of
    partial sums converges; the Monotone Convergence Theorem applies to the
    partial sums of a positive-term series, giving the "bounded partial sums
    ⇒ convergence" criterion for positive-term series.
  - Fixed-point theorems: many fixed-point theorems (Banach, Brouwer) rest
    on compactness or boundedness arguments.
  - Iterative methods: numerical algorithms that produce bounded monotonic
    sequences are guaranteed to converge (e.g., Newton's method for convex
    functions, gradient descent with appropriate step sizes).

PROBABILITY AND STATISTICS

  - Laws of large numbers: sample averages are bounded (if the distribution
    has finite moments) and converge.
  - Martingale convergence theorems: bounded martingales converge.
  - Stochastic processes: boundedness conditions ensure the existence of
    limits of various processes.

PHYSICS

  - Stability of equilibria: a system that is bounded and driven in one
    direction converges to equilibrium (Lyapunov stability).
  - Convergence of iterative numerical solvers for differential equations:
    bounded monotonic iterations converge.
  - Energy arguments: physical systems that dissipate energy (monotonic
    decrease) and are bounded below must converge to an equilibrium.

ENGINEERING

  - Iterative algorithms in control theory: bounded monotonic sequences of
    gains, states, or outputs converge.
  - Signal processing: bounded sequences of filter coefficients or samples
    are often required for stability.
  - Numerical analysis: convergence proofs for iterative methods (fixed-point
    iteration, Newton's method, gradient descent) use the Monotone Convergence
    Theorem.

EVERYDAY ANALOGIES

  - A thermostat-controlled heater: the temperature oscillates around the
    set point (bounded), but doesn't converge unless the thermostat is
    monotonic (which it isn't). A proportional controller with damping gives
    a monotonic approach (converges).
  - A ball rolling down a bowl: the height is bounded below (by the bottom)
    and decreases (monotonic), so it must come to rest (converge) in the
    idealized frictionless case, it oscillates forever (bounded, not
    monotonic).
  - Water filling a tank: the level is bounded above (by the tank height)
    and increases (monotonic), so it must settle at a level (converge) or
    overflow (hit the bound).
  - A student's knowledge of a subject: bounded above by "perfect knowledge"
    and increasing with study, so it converges to some plateau.
  - A damped pendulum: the amplitude is bounded (by initial amplitude) and
    decreases (monotonic after each half-swing), so it converges to rest
    (amplitude → 0).

THE UNIFYING IDEA

  Boundedness is the geometric condition "the sequence stays in a box."
  Monotonicity is the dynamical condition "the sequence moves in one
  direction." Together they force convergence, because a sequence that moves
  in one direction cannot oscillate forever, and being confined to a box
  prevents it from escaping to infinity. The Monotone Convergence Theorem is
  the precise statement of this intuition, and it is the most important tool
  for proving convergence of sequences without computing the limit directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ASSUMING BOUNDED ⇒ CONVERGENT.
     False. (−1)ⁿ is bounded but divergent. Boundedness alone is not enough;
     monotonicity (or some other structure) is also required.

  2. ASSUMING MONOTONIC ⇒ CONVERGENT.
     False. n is monotonic but divergent (unbounded). Monotonicity alone is
     not enough; boundedness (in the direction of motion) is also required.

  3. ASSUMING CONVERGENT ⇒ BOUNDED IS THE ONLY DIRECTION.
     Actually, convergent ⇒ bounded IS true (Section 23). The mistake is
     reversing it: bounded ⇒ convergent is FALSE.

  4. FORGETTING THAT BOUNDEDNESS REQUIRES BOTH BOUNDS.
     A sequence that is bounded above (like −n) but not below is NOT a
     "bounded sequence." Boundedness requires both an upper and a lower bound.

  5. CONFUSING UPPER BOUND WITH MAXIMUM.
     An upper bound need not be attained (e.g., 1 is an upper bound for
     1 − 1/n but not a maximum, since the sequence never equals 1).

  6. CONFUSING SUPREMUM WITH MAXIMUM.
     The supremum (least upper bound) of 1 − 1/n is 1, but 1 is not a term
     of the sequence. The supremum is a bound, not necessarily a value.

  7. FORGETTING THAT THE MONOTONE CONVERGENCE THEOREM APPLIES ONLY TO ONE-
     SIDED BOUNDS IN THE DIRECTION OF MOTION.
     An increasing sequence needs boundedness ABOVE only (boundedness below
     is automatic, by a₁). A decreasing sequence needs boundedness BELOW only.
     Requiring both bounds (full boundedness) for an increasing sequence is
     harmless but redundant.

  8. MIS-CHECKING MONOTONICITY.
     Checking monotonicity by testing only a few terms is insufficient
     (the sequence might not be monotonic even if the first few terms look
     like they're increasing). Verify monotonicity for ALL n (or for all
     sufficiently large n, using calculus or algebra).

  9. FORGETTING THE EVENTUAL VERSION.
     Monotonicity and boundedness are often only required EVENTUALLY (for
     sufficiently large n). Finite initial terms do not affect convergence
     or boundedness. For example, aₙ = (ln n)/n is eventually decreasing
     (for n ≥ 3) though not from n = 1, and this suffices for the Monotone
     Convergence Theorem.

  10. CONFUSING BOUNDED WITH EVENTUALLY BOUNDED.
      Actually, these are equivalent: a sequence is bounded iff it is
      eventually bounded (since finitely many initial terms can always be
      absorbed into the bounds). So no error here, but it is worth knowing
      the equivalence.

  11. MIS-COMPUTING THE SUPREMUM OR INFIMUM.
      For 1 − 1/n, the supremum is 1 (not 0 or 1/2). For 1 + 1/n, the
      infimum is 1 (not 2). Check by considering the limit of the sequence.

  12. ASSUMING THE LIMIT OF A BOUNDED MONOTONIC SEQUENCE IS ITS SUPREMUM
      EVEN IF THE SEQUENCE IS DECREASING.
      For a DECREASING sequence, the limit is the INFIMUM, not the supremum.
      For an INCREASING sequence, the limit is the SUPREMUM. Keep the two
      straight.

  13. USING BOUNDEDNESS TO PROVE CONVERGENCE OF A NON-MONOTONIC SEQUENCE.
      Boundedness alone cannot prove convergence of an arbitrary sequence.
      For non-monotonic sequences, you need other tools (Squeeze Theorem,
      Cauchy criterion, etc.).

  14. FORGETTING THAT AN UNBOUNDED SEQUENCE MUST DIVERGE.
      This is the contrapositive of "convergent ⇒ bounded." If a sequence is
      unbounded, it cannot converge. Use this to prove divergence quickly.

  15. MIS-USING THE SQUEEZE THEOREM.
      The Squeeze Theorem requires BOTH outer sequences to converge to the
      SAME limit. Using different limits for the two sides gives no
      conclusion. Also, the inequality aₙ ≤ bₙ ≤ cₙ must hold for all
      sufficiently large n (eventually), not necessarily for all n.

  16. FORGETTING THE CONDITION "for all n" IN THE DEFINITION OF BOUNDEDNESS.
      A bound M must satisfy aₙ ≤ M for EVERY n, not just for large n. If
      M holds for all n ≥ N but fails for some initial n < N, then M is not
      an upper bound for the sequence (though it is an eventual upper bound;
      the sequence is bounded, but M isn't a valid bound you'd need to use
      max(M, a₁, …, a_{N−1}) instead).

  17. CONFUSING THE ORDER OF QUANTIFIERS IN THE DEFINITION.
      "Bounded above" means: there exists M, for all n: aₙ ≤ M. The order
      (∃ M ∀ n) is crucial. Reversing it (∀ n ∃ M: aₙ ≤ M) is trivially true
      for every sequence (each term has its own bound) and doesn't mean
      boundedness.

  18. ASSUMING THE SUPREMUM IS ATTAINED.
      The supremum (least upper bound) need not be a term of the sequence.
      For 1 − 1/n, sup = 1 but no term equals 1. The "maximum" may not exist.

  19. FORGETTING THAT A SEQUENCE CAN BE BOUNDED BUT HAVE NO LIMIT.
      (−1)ⁿ, sin(n), and other oscillating sequences are bounded but have
      no limit. Boundedness is necessary for convergence, not sufficient.

  20. MIS-USING CALCULUS TO CHECK MONOTONICITY OF A DISCRETE SEQUENCE.
      Differentiating f(x) = aₓ and checking f'(x) < 0 for x ≥ 1 IS valid
      (if f is decreasing as a function, then aₙ is decreasing as a
      sequence). But be careful: if f is not strictly decreasing for all
      x ≥ 1 (e.g., f'(x) has both signs), the sequence might still be
      monotonic or might not; calculus is a SUFFICIENT condition for
      monotonicity, not necessary.

  21. CONFUSING "EVENTUALLY MONOTONIC" WITH "MONOTONIC."
      These are not the same, but for the Monotone Convergence Theorem, the
      weaker condition suffices. The theorem applies to eventually monotonic
      sequences (since changing finitely many terms doesn't affect the
      limit).

  22. FORGETTING THE DEFINITION OF CONVERGENCE WHEN USING THE MONOTONE
      CONVERGENCE THEOREM.
      The theorem says the sequence CONVERGES (the limit exists), not that
      the limit equals a specific value. To find the limit, you must compute
      it separately (often via the algebraic relationship of the sequence or
      an equation derived from a recursion).

  23. MIS-APPLYING THE THEOREM TO SEQUENCES WITH OSCILLATING BEHAVIOR.
      The Monotone Convergence Theorem applies only to monotonic sequences.
      Oscillating sequences (like (−1)ⁿ, sin n) are not monotonic and the
      theorem does not apply even if they are bounded.

  24. FORGETTING THAT THE MONOTONICITY MUST BE GLOBAL (OR EVENTUAL).
      A sequence that is increasing on some subsequence and decreasing on
      another is not monotonic. The condition is global: either aₙ₊₁ ≥ aₙ
      for all (sufficiently large) n, or aₙ₊₁ ≤ aₙ for all (sufficiently
      large) n. Mixed behavior disqualifies the theorem.

  25. CONFUSING BOUNDEDNESS OF THE SEQUENCE WITH BOUNDEDNESS OF THE FUNCTION.
      For a sequence aₙ = f(n), the sequence being bounded is about the
      values f(n) for integer n ≥ 1. The function f might not be bounded
      over its entire domain (e.g., f(x) = sin(x) is bounded, but f(x) = x
      is not; consider aₙ = sin(n), bounded, even though f(x) = sin(x) is
      also bounded). More subtly, a sequence can be bounded even if the
      underlying function is unbounded elsewhere (in domains not sampled by
      n).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Determine if aₙ = 1/n is bounded.
     Solution: 0 < 1/n ≤ 1. Bounded (between 0 and 1). ✓

  2. Determine if aₙ = n is bounded.
     Solution: Unbounded above (no finite upper bound). Not bounded. ✓

  3. Determine if aₙ = (−1)ⁿ is bounded.
     Solution: −1 ≤ aₙ ≤ 1. Bounded. ✓

  4. Determine if aₙ = 1 − 1/n is bounded.
     Solution: 0 ≤ aₙ < 1. Bounded. ✓

  5. Determine if aₙ = 1 + 1/n is bounded.
     Solution: 1 < aₙ ≤ 2. Bounded. ✓

  6. Determine if aₙ = n²/(n² + 1) is bounded.
     Solution: 0 < aₙ < 1. Bounded. ✓

  7. Determine if aₙ = sin(n)/n is bounded.
     Solution: |sin(n)/n| ≤ 1/n ≤ 1. Bounded. ✓

  8. Find the supremum of aₙ = 1 − 1/n.
     Solution: The sequence increases toward 1. sup = 1. ✓

  9. Find the infimum of aₙ = 1 + 1/n.
     Solution: The sequence decreases toward 1. inf = 1. ✓

  10. Find sup and inf of aₙ = (−1)ⁿ.
      Solution: Terms are −1 and 1. sup = 1, inf = −1. ✓

  11. Find sup and inf of aₙ = 1/n.
      Solution: Terms start at 1 and decrease. sup = 1 (attained at n = 1),
      inf = 0 (not attained, but approached). ✓

  12. Is the sequence aₙ = (−1)ⁿ/n bounded?
      Solution: |(−1)ⁿ/n| = 1/n ≤ 1. Bounded. ✓

  13. Does aₙ = (−1)ⁿ/n converge?
      Solution: Yes, by Squeeze Theorem: |aₙ| ≤ 1/n → 0, so aₙ → 0. ✓

  14. Is the sequence aₙ = n/(n + 1) bounded? Monotonic? Convergent?
      Solution: Bounded (0 < aₙ < 1). Increasing. Convergent to 1. ✓

  15. Is the sequence aₙ = n/(n² + 1) bounded? Monotonic? Convergent?
      Solution: Bounded (0 < aₙ ≤ 1/2). Decreasing (for n ≥ 1). Convergent
      to 0. ✓

  16. Is the sequence aₙ = 2ⁿ bounded?
      Solution: Unbounded (grows without bound). ✓

  17. Is the sequence aₙ = (1/2)ⁿ bounded? Monotonic? Convergent?
      Solution: Bounded (0 < aₙ ≤ 1/2). Decreasing. Convergent to 0. ✓

  18. Determine if aₙ = n·sin(1/n) is bounded.
      Solution: As n → ∞, n·sin(1/n) → 1 (substitution u = 1/n: sin u/u → 1).
      So the sequence converges to 1, hence bounded. ✓

  19. Is aₙ = cos(n) bounded? Convergent?
      Solution: Bounded (−1 ≤ aₙ ≤ 1). Not convergent (oscillates; the set
      of limit points is dense in [−1, 1]). ✓

  20. Determine if aₙ = (2n + 1)/(n + 1) is bounded. Find its limit.
      Solution: (2n + 1)/(n + 1) = 2 − 1/(n + 1) < 2. Also > 0. Bounded.
      Limit: 2. ✓

  21. Find the least upper bound of aₙ = 2 − 1/n.
      Solution: Increasing, limit 2. sup = 2. ✓

  22. Find the greatest lower bound of aₙ = 2 + 1/n.
      Solution: Decreasing, limit 2. inf = 2. ✓

  23. Is aₙ = (−1)ⁿ · (2 + 1/n) bounded? Convergent?
      Solution: Bounded: |aₙ| ≤ 3 (for all n). Not convergent (oscillates
      between approximately 2 and −2). ✓

  24. Determine if aₙ = (3n² + 1)/(n² + 2) is bounded. Find its limit.
      Solution: (3n² + 1)/(n² + 2) = 3 − 5/(n² + 2), so < 3 and > 0 (actually
      > 3/2 or thereabouts). Bounded. Limit = 3. ✓

  25. Is aₙ = ln(n)/n bounded? Monotonic? Convergent?
      Solution: Bounded (0 ≤ aₙ ≤ ~0.37 for n ≥ 1). Eventually decreasing
      (for n ≥ 3). Convergent to 0. ✓

  26. Is aₙ = n/2ⁿ bounded? Monotonic? Convergent?
      Solution: Bounded (0 < aₙ ≤ 1/2; terms: 1/2, 1/2, 3/8, 1/4, 5/32, …).
      Eventually decreasing (n ≥ 2). Convergent to 0. ✓

  27. Show aₙ = 2 + (−1)ⁿ/n is bounded and convergent.
      Solution: |aₙ − 2| = 1/n → 0, so |aₙ| ≤ 3 (bounded). Converges to 2
      (by Squeeze Theorem). ✓

  28. Use the Monotone Convergence Theorem to show aₙ = (2n)/(n + 1) converges.
      Solution: (a) Bounded above: aₙ = 2 − 2/(n + 1) < 2. (b) Increasing:
      aₙ₊₁ − aₙ = −2/(n + 2) + 2/(n + 1) = 2/[(n+1)(n+2)] > 0. Increasing.
      By MCT, converges. Limit = 2. ✓

  29. Show aₙ = 1/n! is bounded, monotonic, convergent.
      Solution: 0 < aₙ ≤ 1 (bounded). Decreasing (n! increases). Convergent
      to 0. ✓

  30. Show aₙ = (1 + 1/n)ⁿ is bounded and monotonic, hence convergent.
      Solution: Increasing (well-known; can be shown via binomial expansion
      comparison) and bounded above by 3 (standard result). By MCT, converges.
      Limit = e (Euler's constant). ✓

  31. Is aₙ = (−1)ⁿ · n bounded?
      Solution: No (terms grow in magnitude without bound). ✓

  32. Is aₙ = (−1)ⁿ / n! bounded? Convergent?
      Solution: Bounded (|aₙ| ≤ 1). Convergent (by Squeeze Theorem: |aₙ| ≤
      1/n! → 0). ✓

  33. If aₙ is bounded and bₙ → 0, show aₙbₙ → 0.
      Solution: Since |aₙ| ≤ M for some M, |aₙ bₙ| ≤ M |bₙ| → 0. So aₙbₙ → 0.
      ✓

  34. Is aₙ = (n + sin n)/(n + 1) bounded? Find its limit.
      Solution: |sin n| ≤ 1, so |n + sin n| ≤ n + 1, so aₙ ≤ 1. Also
      n + sin n ≥ n − 1 ≥ 0 for n ≥ 1 (actually n + sin n > 0 for n ≥ 1).
      So 0 ≤ aₙ ≤ 1. Bounded. Limit: (n + sin n)/(n + 1) = (1 + sin(n)/n)/(1 + 1/n)
      → (1 + 0)/(1 + 0) = 1. ✓

  35. Is aₙ = sin(n²) bounded? Convergent?
      Solution: Bounded (−1 ≤ aₙ ≤ 1). Divergent (oscillates; does not tend
      to a limit). ✓

  36. Determine if aₙ = (2n + sin(n))/n is bounded and find its limit.
      Solution: aₙ = 2 + sin(n)/n. |sin(n)/n| ≤ 1/n → 0, so aₙ → 2. Hence
      bounded (eventually near 2, and finitely many initial terms are bounded).
      ✓

  37. If aₙ is increasing and aₙ ≤ 5 for all n, what can you conclude?
      Solution: By MCT, aₙ converges to some limit L ≤ 5. ✓

  38. If aₙ is decreasing and aₙ ≥ 0 for all n, what can you conclude?
      Solution: By MCT, aₙ converges to some limit L ≥ 0. ✓

  39. Give an example of a bounded sequence that is not monotonic and not
      convergent.
      Solution: aₙ = (−1)ⁿ (bounded, not monotonic, not convergent). ✓

  40. Give an example of a monotonic sequence that is not bounded and not
      convergent.
      Solution: aₙ = n (monotonic increasing, unbounded, divergent). ✓

  41. Determine the monotonicity of aₙ = (3n + 1)/(n + 2).
      Solution: Use calculus: f(x) = (3x + 1)/(x + 2), f'(x) = [3(x+2) − (3x+1)]/(x+2)²
      = (3x + 6 − 3x − 1)/(x+2)² = 5/(x+2)² > 0. Increasing. ✓

  42. Determine the monotonicity of aₙ = 1/(2n − 1).
      Solution: As n increases, 2n − 1 increases, so 1/(2n − 1) decreases.
      Decreasing. ✓

  43. Determine the monotonicity of aₙ = n²/(2ⁿ).
      Solution: For small n, a₁ = 1/2, a₂ = 1, a₃ = 9/8, a₄ = 1, a₅ = 25/32,
      a₆ = 9/16, … So it increases through n = 3, then decreases for n ≥ 4.
      Eventually decreasing (for n ≥ 4). ✓

  44. Show aₙ = (1/n) − (1/(n+1)) = 1/[n(n+1)] is decreasing.
      Solution: 1/[n(n+1)] vs 1/[(n+1)(n+2)]: the second denominator is
      larger, so the second fraction is smaller, so aₙ₊₁ < aₙ. Decreasing. ✓

  45. Is aₙ = n/(n² + 1) bounded? Convergent? Find its limit.
      Solution: 0 < aₙ ≤ 1/2 (max at n = 1 is 1/2). Bounded. Decreasing
      (for n ≥ 1). Convergent to 0. ✓

  46. Determine if aₙ = (−1)ⁿ · (1/n) is bounded.
      Solution: |aₙ| = 1/n ≤ 1. Bounded. ✓

  47. Is aₙ = 1/n − 1/n² bounded? Convergent?
      Solution: aₙ = (n − 1)/n². For n = 1: 0. For n ≥ 2: 0 < aₙ ≤ 1/4
      (max at n = 2 is 1/4). Bounded. Convergent to 0. ✓

  48. Show that if aₙ → L and aₙ is bounded above by M, then L ≤ M.
      Solution: Suppose L > M. Choose ε = (L − M)/2 > 0. Then for all
      sufficiently large n, |aₙ − L| < ε, so aₙ > L − ε = L − (L−M)/2 =
      (L+M)/2 > M (since L > M). But aₙ ≤ M for all n. Contradiction.
      Therefore L ≤ M. ✓

  49. Give an example of a bounded sequence with no limit points.
      Solution: Hmm, every bounded sequence in ℝ has at least one limit
      point (by Bolzano–Weierstrass). So there are NO such examples. (This
      is a trick question; the answer is "impossible.") ✓

  50. Show aₙ = (2n − 1)/(3n + 2) is bounded and find its limit.
      Solution: 0 < aₙ < 2/3 for all n. Bounded. Increasing (check: the
      ratio (2n−1)/(3n+2) → 2/3 as n → ∞, and a₁ = 1/5 < 2/3). Limit = 2/3.
      ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS

    Bounded above:   exists M, for all n:  aₙ ≤ M.
    Bounded below:   exists m, for all n:  aₙ ≥ m.
    Bounded:         exists m, M, for all n:  m ≤ aₙ ≤ M,
                     equivalently:  exists B > 0, for all n:  |aₙ| ≤ B.

    Supremum (least upper bound):  smallest upper bound.
    Infimum (greatest lower bound):  largest lower bound.

  MONOTONICITY

    Increasing:  aₙ₊₁ ≥ aₙ for all n (equivalently aₙ₊₁ − aₙ ≥ 0).
    Decreasing:  aₙ₊₁ ≤ aₙ for all n (equivalently aₙ₊₁ − aₙ ≤ 0).
    Strictly increasing/decreasing: replace ≥ with >, ≤ with <.
    Monotonic: either increasing or decreasing (eventually suffices).

  THE LOGICAL RELATIONSHIPS

    Convergent  →  Bounded           (true, always).
    Bounded     ⇏  Convergent        (false in general; e.g., (−1)ⁿ).
    Monotonic   ⇏  Convergent        (false in general; e.g., n).
    Bounded + Monotonic  →  Convergent (Monotone Convergence Theorem).

  THE MONOTONE CONVERGENCE THEOREM

    Increasing + bounded above  →  converges to sup{aₙ}.
    Decreasing + bounded below  →  converges to inf{aₙ}.

  THE NEGATIONS

    Not bounded above:  for every M, exists n with aₙ > M.
    Not bounded below:  for every m, exists n with aₙ < m.
    Not bounded:  unbounded above or unbounded below.

  THE SQUEEZE THEOREM

    If aₙ ≤ bₙ ≤ cₙ and aₙ → L, cₙ → L, then bₙ → L.

  BOUNDED TIMES ZERO

    If {bₙ} is bounded and cₙ → 0, then bₙ cₙ → 0.

  THE DEFINITION OF CONVERGENCE (RIGOROUS)

    aₙ → L iff for every ε > 0, there exists N such that |aₙ − L| < ε for all
    n ≥ N.

  USEFUL LIMITS FOR MONOTONICITY CHECKS

    lim_{n→∞} 1/nᵖ = 0 (p > 0),
    lim_{n→∞} rⁿ = 0 (|r| < 1),
    lim_{n→∞} ln n / n = 0,
    lim_{n→∞} (1 + 1/n)ⁿ = e,
    lim_{n→∞} n^(1/n) = 1.

  THE COMPLETENESS AXIOM

    Every nonempty set of real numbers bounded above has a least upper bound
    (supremum). Every nonempty set bounded below has a greatest lower bound
    (infimum). This is what makes ℝ complete and what underlies the Monotone
    Convergence Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

32. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Think of boundedness as putting a sequence inside a "box."

For example:

  0 ≤ aₙ ≤ 10.

No matter how large n becomes, the terms must stay between 0 and 10.

BUT BEING TRAPPED INSIDE THE BOX DOES NOT MEAN THE SEQUENCE SETTLES DOWN

For example:

  1, −1, 1, −1, 1, −1, …

is trapped between −1 and 1, but it never settles on one number.

HOWEVER, IF THE SEQUENCE IS BOTH BOUNDED AND MONOTONIC, IT CANNOT KEEP
MOVING FOREVER WITHOUT APPROACHING A LIMIT

A monotonic sequence moves in only one direction; it can't oscillate. And
boundedness prevents it from escaping to infinity. So it must "pile up"
against some limit.

THUS, THE KEY RELATIONSHIP IS

  Bounded + Monotonic  →  Convergent.

While:

  Bounded alone  ⇏  Convergent.

THE THREE POSSIBILITIES FOR A SEQUENCE

  1. Bounded and monotonic: must converge. (Monotone Convergence Theorem.)
  2. Bounded but not monotonic: may converge (e.g., (−1)ⁿ/n) or diverge
     (e.g., (−1)ⁿ).
  3. Not bounded: must diverge. (Convergent ⇒ bounded, contrapositive.)

EASY WAY TO REMEMBER

  A bounded sequence is trapped within a finite range. But being trapped
  doesn't guarantee it settles down it might oscillate. If it's also
  monotonic, then it must converge.

THE KEY FORMULAS

  Bounded above:    aₙ ≤ M
  Bounded below:    aₙ ≥ m
  Bounded:          m ≤ aₙ ≤ M  (equivalently  |aₙ| ≤ B)

  Convergent  →  Bounded  (always true)
  Bounded  ⇏  Convergent  (false in general)

  Bounded + Monotonic  →  Convergent  (Monotone Convergence Theorem)

THE BIG IDEA

  Boundedness is a geometric constraint (the sequence is confined to a finite
  interval). Monotonicity is a dynamical constraint (the sequence moves in only
  one direction). Boundedness alone does not force convergence the sequence
  can oscillate forever inside the interval. Monotonicity alone does not force
  convergence the sequence can march monotonically to infinity. But
  boundedness PLUS monotonicity forces convergence: the sequence cannot
  oscillate (monotonic) and cannot escape (bounded), so it must settle at a
  limit (the supremum for increasing, the infimum for decreasing). This is the
  Monotone Convergence Theorem, and it is the most important tool for proving
  convergence of sequences without computing the limit directly. This
  distinction is fundamental before moving to the next major calculus topic:
  infinite series, where the sequence of partial sums is analyzed for
  boundedness and monotonicity to determine convergence.
`,
  examples: [
    "aₙ = 1/n → bounded (0 < aₙ ≤ 1), monotonic decreasing, converges to 0",
    "aₙ = n → unbounded above, monotonic increasing, diverges to ∞",
    "aₙ = (−1)ⁿ → bounded (−1 ≤ aₙ ≤ 1), not monotonic, diverges by oscillation",
    "aₙ = 1 − 1/n → bounded (0 ≤ aₙ < 1), monotonic increasing, converges to 1",
    "aₙ = 1 + 1/n → bounded (1 < aₙ ≤ 2), monotonic decreasing, converges to 1",
    "aₙ = n²/(n² + 1) → bounded (0 < aₙ < 1), monotonic increasing, converges to 1",
    "aₙ = sin n / n → bounded (−1 ≤ aₙ ≤ 1), converges to 0 (Squeeze Theorem)",
    "aₙ = n/(n + 1) → bounded (0 < aₙ < 1), increasing, converges to 1",
    "aₙ = n/(n² + 1) → bounded (0 < aₙ ≤ 1/2), decreasing, converges to 0",
    "aₙ = 2ⁿ → unbounded above, monotonic increasing, diverges to ∞",
    "aₙ = (1/2)ⁿ → bounded (0 < aₙ ≤ 1/2), monotonic decreasing, converges to 0",
    "aₙ = (−1)ⁿ/n → bounded, not monotonic, converges to 0",
    "aₙ = (−1)ⁿ · n → unbounded, not monotonic, diverges",
    "aₙ = sin(n) → bounded (−1 ≤ aₙ ≤ 1), not monotonic, diverges (oscillates)",
    "aₙ = ln(n)/n → bounded, eventually decreasing, converges to 0",
    "aₙ = n/2ⁿ → bounded, eventually decreasing (n ≥ 2), converges to 0",
    "aₙ = n²/2ⁿ → bounded, eventually decreasing (n ≥ 4), converges to 0",
    "aₙ = (2n + 1)/(n + 1) → bounded (< 2), limit 2",
    "aₙ = (3n² + 1)/(n² + 2) → bounded (< 3), limit 3",
    "aₙ = (2n + sin n)/(n + 1) → bounded, limit 1",
    "aₙ = n sin(1/n) → bounded (limit 1)",
    "aₙ = cos(n)/√n → bounded, converges to 0 (bounded × zero)",
    "aₙ = (2 + sin n)/n → bounded, converges to 0 (Squeeze Theorem)",
    "aₙ = 1/n! → bounded (0 < aₙ ≤ 1), decreasing, converges to 0",
    "aₙ = (1 + 1/n)ⁿ → increasing, bounded above by 3, converges to e",
    "sup{1 − 1/n} = 1 (not attained), inf{1 − 1/n} = 0 (attained)",
    "sup{1/n} = 1 (attained), inf{1/n} = 0 (not attained)",
    "sup{(−1)ⁿ} = 1, inf{(−1)ⁿ} = −1 (both attained)",
    "Convergent → Bounded (always true), Bounded ⇏ Convergent (false in general)",
    "Bounded + Monotonic → Convergent (Monotone Convergence Theorem)",
    "Increasing + bounded above → converges to sup{aₙ}",
    "Decreasing + bounded below → converges to inf{aₙ}",
    "Unbounded sequence must diverge (contrapositive of convergent ⇒ bounded)",
    "Recursive sequence a₁ = 1, aₙ₊₁ = √(2 + aₙ): bounded by 2, increasing, converges to 2",
    "Recursive sequence a₁ = 3, aₙ₊₁ = (aₙ + 2)/2: bounded below by 2, decreasing, converges to 2",
    "Bounded × zero = zero: if {bₙ} bounded and cₙ → 0, then bₙcₙ → 0",
    "Squeeze Theorem: aₙ ≤ bₙ ≤ cₙ, aₙ → L, cₙ → L ⇒ bₙ → L",
    "Monotonicity check via calculus: f(x) = ln x/x, f'(x) < 0 for x > e",
    "Monotonicity check via algebra: aₙ₊₁ − aₙ ≥ 0 (increasing) or ≤ 0 (decreasing)",
    "Boundedness is necessary for convergence, not sufficient",
    "Monotonicity is not necessary for convergence, only sufficient (with boundedness)",
  ],
};

export default topic;