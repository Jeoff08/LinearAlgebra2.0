// filename: MonotonicSequences.ts

const topic = {
  id: "monotonic-sequences",
  title: "Monotonic Sequences",
  summary:
    "An expanded, self-contained guide to monotonic sequences in calculus. It develops the sequence notation and the four monotonicity types (strictly increasing, nondecreasing, strictly decreasing, nonincreasing), the constant sequence, the three practical monotonicity tests (difference test a_{n+1} − a_n, ratio test a_{n+1}/a_n for positive sequences, and the derivative test via f(x)), worked examples for every test, the Monotone Convergence Theorem with the boundedness conditions (bounded above for increasing, bounded below for decreasing), eventual monotonicity, recursive sequences and induction, subsequences, the graphical interpretation on the (n, aₙ) plane, the role in series convergence tests, iterative and fixed-point algorithms, the connection to limits and e, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A monotonic sequence is a sequence whose terms consistently move in one
direction as the index n increases: it either keeps increasing, keeps
decreasing, stays the same, or moves monotonically without reversing direction.
Monotonic sequences are central to Calculus 2 because they connect directly to
boundedness, convergence, and the Monotone Convergence Theorem the theorem
that turns a monotonicity check into a convergence proof.

This guide develops the definitions, the tests, the theorem, the worked
examples, the applications to series and iterative algorithms, the common
mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

0. PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of a sequence: an ordered list a₁, a₂, a₃, … indexed by
    n = 1, 2, 3, … (sometimes starting at n = 0 or another index);
  - the notation {aₙ} or (aₙ) for the sequence, and aₙ or a(n) for the n-th
    term;
  - the limit of a sequence: lim_{n→∞} aₙ = L means the terms approach L as n
    grows arbitrarily large;
  - the difference between aₙ (the n-th term) and a_{n+1} (the next term);
  - inequalities and their manipulation (adding, subtracting, multiplying by
    positive quantities, taking reciprocals reverses the inequality);
  - the real number line and the notions of upper bound, lower bound, supremum
    (least upper bound), and infimum (greatest lower bound);
  - basic algebra: factoring, expanding squares, common denominators;
  - the derivative rules (product, quotient, chain) and the relation between
    the sign of f′ and the monotonicity of f (for the calculus-based test);
  - the notion of bounded set: bounded above, bounded below, bounded.

The single most important prerequisite is the definition of a sequence and
the notion of a limit, because everything about monotonic sequences is
ultimately about whether the terms approach a finite limit and how to prove it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence {aₙ} is a function from the positive integers (or a subset of them)
to the real numbers:

  a₁, a₂, a₃, a₄, a₅, …

The index n counts the position; the value aₙ is the n-th term.

To say a sequence is MONOTONIC is to say the terms consistently move in one
direction:

  - they increase:     aₙ₊₁ > aₙ (or ≥ aₙ) for every n,
  - or they decrease:  aₙ₊₁ < aₙ (or ≤ aₙ) for every n,
  - or they are constant: aₙ₊₁ = aₙ for every n.

The key word is "consistently": the sequence does not reverse direction. A
sequence that goes up and then down (or down and then up) is NOT monotonic.

WORKED EXAMPLE 1.1 an increasing sequence
  Consider the sequence 1, 2, 3, 4, 5, 6, …
    Every term is greater than the term before it:
      2 > 1,  3 > 2,  4 > 3,  …
    So aₙ₊₁ > aₙ for every n. The sequence is strictly increasing.

WORKED EXAMPLE 1.2 a decreasing sequence
  Consider the sequence 10, 8, 6, 4, 2, …
    Every term is smaller than the previous term:
      8 < 10,  6 < 8,  4 < 6,  …
    So aₙ₊₁ < aₙ for every n. The sequence is strictly decreasing.

WORKED EXAMPLE 1.3 a non-monotonic sequence
  Consider 1, 2, 3, 2, 4, 5, …
    The sequence increases from 1 to 2 to 3, then DECREASES from 3 to 2, then
    increases again. The direction reverses. The sequence is NOT monotonic.

The essential idea: monotonic means "one direction only" never a change of
direction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FOUR MONOTONICITY DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence {aₙ} is:

  STRICTLY INCREASING if   a_{n+1} > aₙ   for every n (in the domain).

  NONDECREASING (weakly increasing) if   a_{n+1} ≥ aₙ   for every n.

  STRICTLY DECREASING if   a_{n+1} < aₙ   for every n.

  NONINCREASING (weakly decreasing) if   a_{n+1} ≤ aₙ   for every n.

A sequence is MONOTONIC (in the weak sense) if it is either nondecreasing or
nonincreasing. Some textbooks use "monotonic" to mean weak monotonicity (≥ or
≤), and reserve "strictly monotonic" for the strict versions. The convention
in this guide follows that usage: monotonic = weak monotonicity.

RELATIONSHIP AMONG THE FOUR TYPES

  - Strictly increasing ⇒ nondecreasing (but not conversely).
  - Strictly decreasing ⇒ nonincreasing (but not conversely).
  - A CONSTANT sequence (a_{n+1} = aₙ for all n) is BOTH nondecreasing and
    nonincreasing.
  - A sequence that is strictly increasing is not nonincreasing (unless it's
    the empty sequence). A sequence that is strictly decreasing is not
    nondecreasing.
  - A sequence can be monotonic in the weak sense even if it has repetitions
    (like 1, 2, 2, 3, 4, 4, 5, … which is nondecreasing).

EXAMPLES FOR EACH TYPE

  STRICTLY INCREASING:   1, 2, 3, 4, 5, …
                         aₙ = n.
  NONDECREASING (with repetitions):  1, 2, 2, 3, 4, 4, 5, …
                         aₙ = ⌈n/2⌉ (ceiling of n/2).
  STRICTLY DECREASING:   10, 8, 6, 4, 2, …
                         aₙ = 12 − 2n.
  NONINCREASING (with repetitions):  10, 8, 8, 6, 4, 4, 2, …
                         aₙ = ⌊(12 − n)/2⌋.
  CONSTANT:              5, 5, 5, 5, …
                         aₙ = 5.

DIAGNOSTIC PICTURE

  Plot (n, aₙ) on the Cartesian plane:
    strictly increasing → points rise strictly from left to right;
    nondecreasing       → points rise or stay level;
    strictly decreasing → points fall strictly from left to right;
    nonincreasing       → points fall or stay level;
    constant            → points lie on a horizontal line;
    non-monotonic       → points zigzag (rise and fall).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. STRICTLY INCREASING ELABORATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION.  {aₙ} is strictly increasing if a_{n+1} > aₙ for every n.

This means every new term is STRICTLY GREATER than the previous term. Equality
is forbidden.

EXAMPLES

  aₙ = n:                1, 2, 3, 4, …   (a_{n+1} − aₙ = 1 > 0)
  aₙ = 2n:               2, 4, 6, 8, …   (a_{n+1} − aₙ = 2 > 0)
  aₙ = 3n + 2:           5, 8, 11, 14, … (a_{n+1} − aₙ = 3 > 0)
  aₙ = 1 − 1/n:          0, 1/2, 2/3, 3/4, …   (increasing toward 1)
  aₙ = n/(n+1):          1/2, 2/3, 3/4, 4/5, … (increasing toward 1)
  aₙ = 2ⁿ:               2, 4, 8, 16, …   (a_{n+1}/aₙ = 2 > 1)
  aₙ = √n:               √1, √2, √3, …   (increasing)
  aₙ = ln(n):            ln 1, ln 2, ln 3, … (increasing)
  aₙ = n! (factorial):   1, 2, 6, 24, 120, … (increasing)

NON-EXAMPLES (not strictly increasing)

  aₙ = 5:                5, 5, 5, …  (not strictly increasing; constant)
  aₙ = ⌈n/2⌉:            1, 1, 2, 2, 3, 3, …  (nondecreasing but not strictly)
  aₙ = (−1)ⁿ:            −1, 1, −1, 1, …  (not monotonic)
  aₙ = sin(n):           oscillates (not monotonic)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. NONDECREASING ELABORATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION.  {aₙ} is nondecreasing (or "weakly increasing") if
a_{n+1} ≥ aₙ for every n.

Equality is allowed: consecutive terms may be equal, but they never decrease.

EXAMPLES

  aₙ = ⌈n/2⌉:           1, 1, 2, 2, 3, 3, 4, 4, …  (each value repeated twice)
  aₙ = ⌊(n+1)/2⌋:       1, 1, 2, 2, 3, 3, …
  aₙ = 2 + 1/n:         3, 5/2, 7/3, 9/4, …   (this is DECREASING, not
                                              nondecreasing be careful!)
  aₙ = n for n even, aₙ = n − 1 for n odd:  0, 2, 2, 4, 4, 6, 6, …
                                              (nondecreasing)

KEY POINT

  Every strictly increasing sequence is nondecreasing (the strict inequality
  implies the weak inequality). The converse fails: a nondecreasing sequence
  may have repetitions and thus fail to be strictly increasing.

  A sequence can be BOTH nondecreasing AND nonincreasing if and only if it is
  constant: a_{n+1} = aₙ for every n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. STRICTLY DECREASING ELABORATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION.  {aₙ} is strictly decreasing if a_{n+1} < aₙ for every n.

Every new term is STRICTLY SMALLER than the previous one.

EXAMPLES

  aₙ = 1/n:              1, 1/2, 1/3, 1/4, …   (decreasing toward 0)
  aₙ = 1/n²:             1, 1/4, 1/9, 1/16, …  (decreasing toward 0)
  aₙ = 1/2ⁿ:             1/2, 1/4, 1/8, 1/16, … (decreasing toward 0)
  aₙ = 12 − 2n:          10, 8, 6, 4, 2, 0, −2, … (decreasing without bound)
  aₙ = 1 + 1/n:          2, 3/2, 4/3, 5/4, …   (decreasing toward 1)
  aₙ = e⁻ⁿ:              1/e, 1/e², 1/e³, …    (decreasing toward 0)
  aₙ = n/(n² + 1):       For n ≥ 1: 1/2, 2/5, 3/10, 4/17, … (decreasing for
                         n ≥ 1; check via derivative or difference)
  aₙ = 1/√n:             1, 1/√2, 1/√3, …      (decreasing toward 0)
  aₙ = π/2 − arctan(n):  π/2 − arctan(1), π/2 − arctan(2), …  (decreasing)

NON-EXAMPLES (not strictly decreasing)

  aₙ = 5:                5, 5, 5, …  (constant, not strictly decreasing)
  aₙ = ⌊(12−n)/2⌋:       5, 5, 4, 4, 3, 3, …  (nonincreasing but not strict)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. NONINCREASING ELABORATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION.  {aₙ} is nonincreasing (or "weakly decreasing") if
a_{n+1} ≤ aₙ for every n.

Equality is allowed, but the terms never increase.

EXAMPLES

  aₙ = ⌊(12 − n)/2⌋:    5, 5, 4, 4, 3, 3, 2, 2, …
  aₙ = 1 − ⌈n/2⌉:       0, 0, −1, −1, −2, −2, …

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE WORD "MONOTONIC"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In most calculus textbooks, MONOTONIC means "either nondecreasing or
nonincreasing":

  {aₙ} is monotonic   ⇔   (a_{n+1} ≥ aₙ for all n)  OR  (a_{n+1} ≤ aₙ for all n).

So monotonic (weak sense) = consistently moving in ONE direction (up or down,
with repetition allowed).

A sequence such as 1, 2, 3, 2, 4, 5, … is NOT monotonic: it increases
(1 → 2 → 3) and then decreases (3 → 2), changing direction.

A sequence such as 1, 2, 2, 3, 3, 4, … IS monotonic (nondecreasing) even
though the repeats mean it's not strictly increasing.

The term "strictly monotonic" is sometimes used to mean "either strictly
increasing or strictly decreasing", excluding constant sequences. Context
determines whether "monotonic" is used in the strict or weak sense.

THE NEGATION OF MONOTONIC

  A sequence is NOT monotonic if there exist indices m < n such that the terms
  do not move consistently: the sequence rises somewhere and falls somewhere
  else (a "change of direction"). Concretely, there exist indices i < j < k
  with aᵢ < aⱼ AND aⱼ > aₖ (a peak) or with aᵢ > aⱼ AND aⱼ < aₖ (a valley).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. HOW TO DETERMINE MONOTONICITY THREE METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are three standard methods to test whether a sequence {aₙ} is monotonic:

  METHOD 1 DIFFERENCE TEST: compute a_{n+1} − aₙ and examine its sign.

  METHOD 2 RATIO TEST: compute a_{n+1}/aₙ (when all terms are positive) and
  compare it to 1.

  METHOD 3 CALCULUS TEST: define f(x) = a(x) (a continuous function agreeing
  with the sequence at integer x), differentiate, and use the sign of f′.

Each method has its own domain of applicability and its own pitfalls.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. METHOD 1 THE DIFFERENCE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE IDEA.  Compute the difference a_{n+1} − aₙ. Its sign tells the direction:

  a_{n+1} − aₙ > 0   ⇒   a_{n+1} > aₙ   ⇒   strictly increasing.
  a_{n+1} − aₙ ≥ 0   ⇒   a_{n+1} ≥ aₙ   ⇒   nondecreasing.
  a_{n+1} − aₙ < 0   ⇒   a_{n+1} < aₙ   ⇒   strictly decreasing.
  a_{n+1} − aₙ ≤ 0   ⇒   a_{n+1} ≤ aₙ   ⇒   nonincreasing.
  a_{n+1} − aₙ = 0   ⇒   a_{n+1} = aₙ   ⇒   constant.

If the sign is the SAME for every n, the sequence is monotonic in the
corresponding sense. If the sign changes with n, the sequence is not monotonic.

THIS IS THE MOST DIRECT METHOD. It works for any sequence whose formula allows
computing a_{n+1} − aₙ and simplifying the expression.

WORKED EXAMPLE 9.1 linear sequence
  Determine the monotonicity of aₙ = 3n + 2.

    a_{n+1} = 3(n + 1) + 2 = 3n + 5.
    a_{n+1} − aₙ = (3n + 5) − (3n + 2) = 3.
    Since 3 > 0 for every n, the sequence is STRICTLY INCREASING.

WORKED EXAMPLE 9.2 reciprocal sequence
  Determine the monotonicity of aₙ = 1/n.

    a_{n+1} = 1/(n + 1).
    a_{n+1} − aₙ = 1/(n + 1) − 1/n
                 = (n − (n + 1))/(n(n + 1))
                 = −1/(n(n + 1)).
    Since n ≥ 1, n(n + 1) > 0, so −1/(n(n + 1)) < 0 for every n.
    Therefore the sequence is STRICTLY DECREASING.

WORKED EXAMPLE 9.3 rational sequence
  Determine the monotonicity of aₙ = n/(n + 1).

    a_{n+1} = (n + 1)/(n + 2).
    a_{n+1} − aₙ = (n + 1)/(n + 2) − n/(n + 1)
                 = [(n + 1)² − n(n + 2)]/[(n + 1)(n + 2)]
                 = [n² + 2n + 1 − n² − 2n]/[(n + 1)(n + 2)]
                 = 1/[(n + 1)(n + 2)].
    Since (n + 1)(n + 2) > 0 for n ≥ 1, the difference is positive.
    Therefore the sequence is STRICTLY INCREASING.

  This sequence increases toward 1: 1/2, 2/3, 3/4, 4/5, … → 1.

WORKED EXAMPLE 9.4 quadratic sequence
  Determine the monotonicity of aₙ = n² − 4n.

    a_{n+1} = (n + 1)² − 4(n + 1) = n² + 2n + 1 − 4n − 4 = n² − 2n − 3.
    a_{n+1} − aₙ = (n² − 2n − 3) − (n² − 4n) = 2n − 3.
    For n ≥ 2: 2n − 3 ≥ 1 > 0 → increasing for n ≥ 2.
    For n = 1: 2(1) − 3 = −1 < 0 → decreasing from a₁ to a₂.
    So the sequence is NOT monotonic on all n ≥ 1, but it is EVENTUALLY
    INCREASING (for n ≥ 2). (Values: −3, −4, −3, 0, 5, …)

WORKED EXAMPLE 9.5 exponential vs polynomial
  Compare aₙ = 2ⁿ and bₙ = n².

    aₙ = 2ⁿ: a_{n+1} − aₙ = 2^{n+1} − 2ⁿ = 2ⁿ > 0 → strictly increasing.
    bₙ = n²: b_{n+1} − bₙ = (n+1)² − n² = 2n + 1 > 0 for n ≥ 1 → strictly
    increasing.

  Both are increasing. But 2ⁿ eventually dominates n² (exponential growth beats
  polynomial growth), which matters for comparing rates of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. METHOD 2 THE RATIO TEST FOR POSITIVE SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE IDEA.  If all terms aₙ are POSITIVE (aₙ > 0 for every n), form the ratio
a_{n+1}/aₙ and compare it to 1:

  a_{n+1}/aₙ > 1   ⇒   a_{n+1} > aₙ   ⇒   strictly increasing.
  a_{n+1}/aₙ = 1   ⇒   a_{n+1} = aₙ   ⇒   constant (if it holds for all n).
  a_{n+1}/aₙ < 1   ⇒   a_{n+1} < aₙ   ⇒   strictly decreasing.

The ratio test is especially convenient for sequences involving exponentials,
factorials, and products, where the ratio simplifies dramatically.

REQUIREMENT POSITIVE TERMS. The ratio test requires all terms to be
positive. If the terms change sign (or are zero), the ratio a_{n+1}/aₙ may be
negative or undefined, and the test does not apply. For sequences with
negative terms, use the difference test (Method 1) or compare absolute values
carefully.

WORKED EXAMPLE 10.1 geometric sequence
  Determine the monotonicity of aₙ = 2ⁿ.

    aₙ > 0 for all n.
    a_{n+1}/aₙ = 2^{n+1}/2ⁿ = 2 > 1.
    Therefore the sequence is STRICTLY INCREASING. ✓

WORKED EXAMPLE 10.2 geometric sequence with ratio < 1
  Determine the monotonicity of aₙ = (1/2)ⁿ.

    aₙ > 0 for all n.
    a_{n+1}/aₙ = (1/2)^{n+1}/(1/2)ⁿ = 1/2 < 1.
    Therefore the sequence is STRICTLY DECREASING. ✓

WORKED EXAMPLE 10.3 factorial sequence
  Determine the monotonicity of aₙ = n!.

    aₙ > 0 for all n ≥ 1.
    a_{n+1}/aₙ = (n+1)!/(n!) = n + 1.
    For n ≥ 1: n + 1 ≥ 2 > 1 → ratio > 1 → STRICTLY INCREASING.

WORKED EXAMPLE 10.4 ratio sequence
  Determine the monotonicity of aₙ = n!/2ⁿ.

    aₙ > 0 for all n.
    a_{n+1}/aₙ = [(n+1)!/2^{n+1}]/[n!/2ⁿ] = (n + 1)/2.
    For n ≥ 2: (n + 1)/2 ≥ 3/2 > 1 → increasing for n ≥ 2.
    For n = 1: (1 + 1)/2 = 1 → a₂ = a₁ (both = 1/2).
    So the sequence is NONDECREASING for n ≥ 1 (and strictly increasing for
    n ≥ 2). Values: 1/2, 1/2, 3/4, 3/2, 15/8, … ✓

WORKED EXAMPLE 10.5 rational sequence with positive terms
  Determine the monotonicity of aₙ = (n + 1)/n = 1 + 1/n.

    aₙ > 0 for all n.
    a_{n+1}/aₙ = [(n + 2)/(n + 1)] / [(n + 1)/n] = n(n + 2)/(n + 1)²
               = (n² + 2n)/(n² + 2n + 1) < 1 (since the numerator is smaller
    by 1).
    Therefore the sequence is STRICTLY DECREASING (consistent with aₙ = 1 + 1/n
    decreasing toward 1). ✓

WORKED EXAMPLE 10.6 exponential vs polynomial ratio
  Determine the monotonicity of aₙ = n²/2ⁿ.

    aₙ > 0 for all n ≥ 1.
    a_{n+1}/aₙ = [(n+1)²/2^{n+1}]/[n²/2ⁿ] = (n+1)²/(2n²).
    For n = 1: (2)²/(2 · 1) = 4/2 = 2 > 1 → a₂ > a₁.
    For n = 2: (3)²/(2 · 4) = 9/8 > 1 → a₃ > a₂.
    For n = 3: (4)²/(2 · 9) = 16/18 < 1 → a₄ < a₃.
    For n ≥ 4: (n+1)²/(2n²) → 1/2 < 1 → ratio < 1.
    So the sequence INCREASES for n = 1 to n = 3 and then DECREASES for n ≥ 4.
    It is NOT monotonic globally, but it is eventually strictly decreasing.
    (Values: 1/2, 1, 9/8, 1, 25/32, 36/64, …)

The ratio test naturally handles exponentials and factorials, where the
difference test would be messy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. METHOD 3 THE CALCULUS TEST (DERIVATIVE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE IDEA.  Find a differentiable function f(x) such that f(n) = aₙ for every
positive integer n. Then compute f′(x). If f′ has a consistent sign on the
relevant interval, the sequence has the corresponding monotonicity.

  f′(x) > 0 for x ≥ N   ⇒   f increasing on [N, ∞)   ⇒   aₙ increasing for n ≥ N.
  f′(x) < 0 for x ≥ N   ⇒   f decreasing on [N, ∞)   ⇒   aₙ decreasing for n ≥ N.

THE CHAIN OF LOGIC. If f is differentiable and f′ > 0 on an interval [N, ∞),
then f is increasing on that interval (by the Mean Value Theorem: for x > y,
f(x) − f(y) = f′(ξ)(x − y) > 0, so f(x) > f(y)). Since the sequence terms are
f(n), they inherit the monotonicity: f(n+1) > f(n) for n ≥ N.

CAVEAT THE CONTINUOUS EXTENSION MUST EXIST. Not every sequence has a
natural continuous extension. The method requires a function f(x) that agrees
with aₙ at integer x and is differentiable on [N, ∞). Common choices:

  - polynomial sequences: f(x) = same polynomial formula;
  - rational sequences: f(x) = same rational formula (provided no poles);
  - exponential sequences: f(x) = same exponential formula;
  - logarithmic sequences: f(x) = same log formula;
  - factorial sequences: f(x) = Γ(x + 1) (Gamma function) advanced;
    usually the ratio test is easier for factorials.

CAVEAT THE TEST IS SUFFICIENT BUT NOT NECESSARY. If f′ has a consistent
sign, the sequence is monotonic. But a sequence can be monotonic even if
f′ changes sign between integers (the integer samples may still move
consistently). The derivative test is a convenient sufficient condition, not
a necessary one.

WORKED EXAMPLE 11.1 a rational sequence
  Determine the monotonicity of aₙ = n/(n² + 1).

    Define f(x) = x/(x² + 1).
    Differentiate by the quotient rule:
      f′(x) = [(x² + 1) − x(2x)]/(x² + 1)² = (1 − x²)/(x² + 1)².

    For x > 1: 1 − x² < 0, so f′(x) < 0 (since the denominator is positive).
    Thus f is decreasing on (1, ∞), hence STRICTLY DECREASING for n ≥ 2.

  Check via the difference test: for n = 1, a₁ = 1/2 and a₂ = 2/5 = 0.4. Since
  0.4 < 0.5, the sequence is already decreasing at n = 1. So for n ≥ 1, the
  sequence is strictly decreasing. ✓

  The derivative test gave "decreasing for x > 1, i.e., for n ≥ 2" a slightly
  weaker but sufficient conclusion. The difference test showed it's decreasing
  for all n ≥ 1. Both methods are valid; the derivative test is often quicker
  when the formula is complex, the difference test is sometimes sharper.

WORKED EXAMPLE 11.2 a sequence involving logarithm
  Determine the monotonicity of aₙ = ln(n)/n.

    Define f(x) = ln(x)/x.
    f′(x) = [x · (1/x) − ln(x) · 1]/x² = (1 − ln(x))/x².
    The sign of f′ depends on 1 − ln(x). For x > e (approximately 2.718):
      1 − ln(x) < 0 → f′(x) < 0 → f decreasing.
    For 1 ≤ x < e: 1 − ln(x) > 0 → f′(x) > 0 → f increasing.

    At integer points: n = 1 (a₁ = 0), n = 2 (a₂ = ln 2/2 ≈ 0.347), n = 3
    (a₃ = ln 3/3 ≈ 0.366), n = 4 (a₄ = ln 4/4 ≈ 0.347), n = 5 (a₅ = ln 5/5
    ≈ 0.322), …
    The sequence increases up to n = 3 and decreases from n = 3 onward
    (eventually strictly decreasing). NOT monotonic on all n ≥ 1, but
    EVENTUALLY DECREASING. ✓

WORKED EXAMPLE 11.3 arctangent sequence
  Determine the monotonicity of aₙ = arctan(1/n).

    Define f(x) = arctan(1/x).
    f′(x) = (1/(1 + (1/x)²)) · (−1/x²) = −1/(x² + 1) < 0 for all x ≠ 0.
    So f is strictly decreasing on (0, ∞), hence the sequence is STRICTLY
    DECREASING for n ≥ 1. ✓

WORKED EXAMPLE 11.4 exponential-decay sequence
  Determine the monotonicity of aₙ = n e^{−n}.

    Define f(x) = x e^{−x}.
    f′(x) = e^{−x} − x e^{−x} = e^{−x}(1 − x).
    For x > 1: 1 − x < 0 → f′(x) < 0 → f decreasing.
    For 0 < x < 1: 1 − x > 0 → f′(x) > 0 → f increasing.
    At integer points: a₁ = 1/e ≈ 0.368, a₂ = 2/e² ≈ 0.271, a₃ = 3/e³ ≈ 0.149,
    a₄ ≈ 0.073, …
    The sequence is DECREASING for n ≥ 1 (even though f is increasing on
    (0, 1), the integer samples n = 1, 2, 3, … are in the decreasing region
    for n ≥ 2 and a₁ > a₂). So the sequence is strictly decreasing on n ≥ 1.
    (The derivative's sign at x between 0 and 1 doesn't affect the integer
    samples at n ≥ 1.)

WORKED EXAMPLE 11.5 a sequence with a maximum inside
  Determine the monotonicity of aₙ = n/(n² + 1).

    (Already done in 11.1. Sequence is strictly decreasing for n ≥ 1.)

  Let me try a sequence with a genuine interior peak:
  aₙ = 1/(n² − 4n + 5).

    Define f(x) = 1/(x² − 4x + 5). The denominator is x² − 4x + 5 = (x − 2)²
    + 1 ≥ 1, always positive, no pole.
    f′(x) = −(2x − 4)/(x² − 4x + 5)² = −2(x − 2)/((x − 2)² + 1)².
    Sign: f′(x) > 0 when x < 2 (numerator positive since x − 2 < 0, so −2(x−2)
    > 0). f′(x) < 0 when x > 2.
    So f increases on (−∞, 2) and decreases on (2, ∞).
    At integer points: a₁ = 1/(1 − 4 + 5) = 1/2, a₂ = 1/(4 − 8 + 5) = 1/1 = 1,
    a₃ = 1/(9 − 12 + 5) = 1/2, a₄ = 1/(16 − 16 + 5) = 1/5, a₅ = 1/(25 − 20 + 5)
    = 1/10.
    So the sequence increases from n = 1 to n = 2, then decreases for n ≥ 2.
    NOT monotonic globally, but eventually decreasing (for n ≥ 2). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EVENTUAL MONOTONICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence does not have to be monotonic from the very first term. It may
become monotonic after some index N:

  {aₙ} is EVENTUALLY MONOTONIC if there is an index N such that {aₙ} is
  monotonic for all n ≥ N.

  {aₙ} is EVENTUALLY INCREASING if there is N with a_{n+1} ≥ aₙ for all n ≥ N.
  {aₙ} is EVENTUALLY DECREASING if there is N with a_{n+1} ≤ aₙ for all n ≥ N.

Eventual monotonicity is sufficient for all convergence theorems (because
convergence depends only on the "tail" of the sequence, not the initial
finitely many terms).

EXAMPLES

  aₙ = n² − 4n:    decreasing for n = 1 (a₁ = −3, a₂ = −4), increasing for
                    n ≥ 2 (a₂ = −4 < a₃ = −3 < a₄ = 0 < a₅ = 5 < …).
                    Eventual strictly increasing (for n ≥ 2).

  aₙ = ln(n)/n:    increasing for n = 1, 2, 3 (values 0, 0.347, 0.366),
                    decreasing for n ≥ 3 (a₃ = 0.366, a₄ = 0.347, a₅ = 0.322,
                    …). Eventual strictly decreasing (for n ≥ 3).

  aₙ = n²/2ⁿ:      increasing for n = 1, 2, 3 (values 0.5, 1, 1.125),
                    decreasing for n ≥ 4 (a₄ = 1, a₅ = 0.781, a₆ = 0.563, …).
                    Eventual strictly decreasing (for n ≥ 4).

  aₙ = sin(n)/n:   not monotonic even eventually (oscillates with decaying
                    amplitude; the sign alternates based on sin(n), which
                    varies irregularly with n).

THE PRACTICAL IMPORTANCE

  - Convergence proofs: eventual monotonicity is enough (the theorem's
    "bounded monotonic ⇒ convergent" applies to any tail).
  - Series tests: the Alternating Series Test, Integral Test, Comparison Test,
    and Ratio Test all rely on properties of the tail, so eventual
    monotonicity suffices.
  - Optimization: the maximum of a monotonic-after-N sequence lies in the
    finite initial segment, which can be checked directly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. BOUNDEDNESS THE MISSING INGREDIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Monotonicity alone does NOT guarantee convergence. The missing condition is
BOUNDEDNESS.

DEFINITIONS

  {aₙ} is BOUNDED ABOVE if there exists a number M such that aₙ ≤ M for all n.
  The number M is an UPPER BOUND.

  {aₙ} is BOUNDED BELOW if there exists a number m such that aₙ ≥ m for all n.
  The number m is a LOWER BOUND.

  {aₙ} is BOUNDED if it is bounded above AND bounded below: |aₙ| ≤ K for some
  K > 0, for all n.

EXAMPLES

  aₙ = n:             unbounded above (no upper bound), bounded below by 0.
  aₙ = 1/n:           bounded above by 1, bounded below by 0, so bounded.
  aₙ = 1 − 1/n:       bounded below by 0, bounded above by 1, so bounded.
  aₙ = 2 − 1/n:       bounded below by 1, bounded above by 2, so bounded.
  aₙ = 1 + 1/n:       bounded below by 1, bounded above by 2, so bounded.
  aₙ = (−1)ⁿ:         bounded (|aₙ| = 1), but not convergent.
  aₙ = 1 + 1/n:       bounded; sequence is 2, 3/2, 4/3, 5/4, … → 1.

MONOTONIC + BOUNDED IN THE RIGHT DIRECTION

  For an INCREASING sequence: convergence requires boundedness ABOVE (the
  sequence is automatically bounded below by its first term a₁ if it's
  increasing).

  For a DECREASING sequence: convergence requires boundedness BELOW (the
  sequence is automatically bounded above by its first term a₁ if it's
  decreasing).

  So the effective conditions are:

    Increasing + bounded above  →  convergent.
    Decreasing + bounded below  →  convergent.

  In each case, the limit equals the supremum (for increasing) or infimum (for
  decreasing) of the sequence's range.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE MONOTONE CONVERGENCE THEOREM (MCT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM.  Every bounded monotonic sequence converges.

More precisely:

  - If {aₙ} is nondecreasing and bounded above (by M), then {aₙ} converges,
    and lim_{n→∞} aₙ = sup{aₙ} ≤ M.
  - If {aₙ} is nonincreasing and bounded below (by m), then {aₙ} converges,
    and lim_{n→∞} aₙ = inf{aₙ} ≥ m.

The completeness axiom of the real numbers is what makes this work: every
nonempty set of reals bounded above has a least upper bound (supremum), and
the supremum of a bounded increasing sequence is exactly its limit.

WHY IT WORKS INTUITION

  An increasing sequence that is bounded above can never "escape" its upper
  bound. Because it increases, it must "push toward" some value L (the
  supremum). Because it is bounded above, there is a ceiling it cannot cross.
  The convergence theorem says it must approach that ceiling (the supremum)
  as its limit.

  Similarly, a decreasing sequence bounded below approaches its infimum.

WHY MONOTONIC ALONE IS NOT ENOUGH

  aₙ = n: increasing but unbounded above. It diverges to +∞. Monotonic but
  not convergent.

  aₙ = 1/n: decreasing and bounded below by 0. Converges to 0. ✓

  aₙ = (−1)ⁿ: bounded (|aₙ| = 1) but NOT monotonic. It diverges by oscillation
  (alternates between −1 and 1). The MCT requires BOTH monotonicity and
  boundedness neither alone is sufficient.

  aₙ = (−1)ⁿ/n: bounded and converges (to 0), but NOT monotonic (alternates
  sign with decreasing amplitude). So convergence does not require
  monotonicity; monotonicity is a SUFFICIENT condition, not necessary.

THE TWO HALVES OF THE MCT

  HALF 1 (INCREASING):   nondecreasing + bounded above  ⇒  convergent.
  HALF 2 (DECREASING):   nonincreasing + bounded below  ⇒  convergent.

  A sequence that is nondecreasing and bounded BELOW but not above can diverge
  (example: aₙ = n, bounded below by 1, diverges to +∞).
  A sequence that is nonincreasing and bounded ABOVE but not below can diverge
  (example: aₙ = −n, bounded above by −1, diverges to −∞).

  The "right direction" of boundedness matters: increasing needs a ceiling;
  decreasing needs a floor.

WORKED EXAMPLE 14.1 increasing and bounded above
  Show that aₙ = 1 − 1/n converges, and find its limit.

    Monotonicity: a_{n+1} − aₙ = (1 − 1/(n+1)) − (1 − 1/n) = 1/n − 1/(n+1)
    = 1/(n(n+1)) > 0. So the sequence is STRICTLY INCREASING.

    Boundedness above: 1 − 1/n < 1 for every n (since 1/n > 0). So M = 1 is an
    upper bound.

    By the Monotone Convergence Theorem: increasing + bounded above ⇒
    convergent.

    Limit: lim_{n→∞} (1 − 1/n) = 1 − 0 = 1. The limit equals the supremum
    (which is 1, not attained). ✓

WORKED EXAMPLE 14.2 decreasing and bounded below
  Show that aₙ = 1 + 1/n converges, and find its limit.

    Monotonicity: a_{n+1} − aₙ = 1/(n+1) − 1/n = −1/(n(n+1)) < 0. So the
    sequence is STRICTLY DECREASING.

    Boundedness below: 1 + 1/n > 1 for every n. So m = 1 is a lower bound.

    By the MCT: decreasing + bounded below ⇒ convergent.

    Limit: lim_{n→∞} (1 + 1/n) = 1 + 0 = 1. The limit equals the infimum
    (which is 1, not attained). ✓

WORKED EXAMPLE 14.3 increasing but unbounded (diverges)
  Show that aₙ = n diverges.

    Monotonicity: a_{n+1} − aₙ = 1 > 0. So the sequence is strictly increasing.

    Boundedness: there is no upper bound M (given any M, choose n > M, then
    aₙ = n > M). So the sequence is UNBOUNDED above.

    The MCT does NOT apply. The sequence diverges to +∞ (lim_{n→∞} aₙ = +∞).

WORKED EXAMPLE 14.4 bounded but not monotonic (diverges)
  Show that aₙ = (−1)ⁿ diverges.

    Monotonicity: a_{n+1} − aₙ alternates sign: a₂ − a₁ = 2, a₃ − a₂ = −2,
    a₄ − a₃ = 2, … So the sequence is NOT monotonic.

    Boundedness: |aₙ| = 1 for all n, so bounded.

    The MCT does NOT apply (monotonicity fails). The sequence diverges by
    oscillation (alternates between −1 and 1).

WORKED EXAMPLE 14.5 a recursive sequence (the "nested radical" 2)
  Define a₁ = √2, a_{n+1} = √(2 + aₙ). Show that the sequence converges and
  find its limit.

    Boundedness above: claim aₙ < 2 for all n. Proof by induction: a₁ = √2 < 2.
    If aₙ < 2, then a_{n+1} = √(2 + aₙ) < √(2 + 2) = √4 = 2. ✓

    Monotonicity (increasing): claim a_{n+1} > aₙ for all n. Proof: a_{n+1} −
    aₙ = √(2 + aₙ) − aₙ. If aₙ < 2, then √(2 + aₙ) > √aₙ... hmm, need
    a_{n+1}² − aₙ² = (2 + aₙ) − aₙ² = −aₙ² + aₙ + 2 = −(aₙ − 2)(aₙ + 1) > 0
    (since aₙ < 2 means aₙ − 2 < 0, and aₙ + 1 > 0). So a_{n+1}² > aₙ²,
    hence a_{n+1} > aₙ (positive terms). ✓

    By the MCT: increasing + bounded above (by 2) ⇒ convergent. Let L =
    lim aₙ. Then L = √(2 + L), so L² = 2 + L, L² − L − 2 = 0, (L − 2)(L + 1)
    = 0, L = 2 (since L > 0). The limit is 2. ✓

  This recursive example illustrates the typical use of the MCT: proving
  convergence of an implicitly defined sequence (often arising in fixed-point
  iteration and numerical methods).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RECURSIVE SEQUENCES AND MONOTONICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A RECURSIVE sequence is defined by a starting value and a rule relating each
term to the previous ones: a_{n+1} = F(aₙ). Many important sequences in
calculus, numerical analysis, and dynamical systems are defined recursively.

PROVING CONVERGENCE FOR A RECURSIVE SEQUENCE THE STANDARD METHOD

  To prove that a recursively defined sequence converges (using the MCT):

    STEP 1 Guess the monotonicity direction and the bound. Often one guesses
    a candidate limit L by setting L = F(L) (fixed point) and solving for L.

    STEP 2 Prove boundedness (typically by mathematical induction). Show
    that aₙ < L (or aₙ > L) for all n, or that aₙ ≤ M for an appropriate M.

    STEP 3 Prove monotonicity (also by induction). Show that a_{n+1} > aₙ
    (increasing) or a_{n+1} < aₙ (decreasing) for all n, often using the
    bound from Step 2 and algebra.

    STEP 4 Apply the MCT. Increasing + bounded above (or decreasing + bounded
    below) ⇒ convergent.

    STEP 5 Find the limit. If the sequence converges to L, then taking
    limits in the recurrence gives L = F(L) (often a simple algebraic
    equation), and L is the fixed point. Solve for L, using the bound to
    choose among multiple fixed points.

WORKED EXAMPLE 15.1 Newton's method for √2
  Define a₁ = 1, a_{n+1} = (aₙ + 2/aₙ)/2 (Newton's method for √2).

    Fixed point: L = (L + 2/L)/2 → 2L = L + 2/L → L = 2/L → L² = 2 →
    L = √2 (positive).

    Bounded below: aₙ > 0 for all n (by induction, since aₙ + 2/aₙ > 0 for
    aₙ > 0). More sharply, aₙ ≥ √2 by the AM–GM inequality:
    a_{n+1} = (aₙ + 2/aₙ)/2 ≥ √((aₙ)(2/aₙ)) = √2 for all n. ✓

    Monotonicity (decreasing): a_{n+1} − aₙ = (aₙ + 2/aₙ)/2 − aₙ = (2/aₙ −
    aₙ)/2 = (2 − aₙ²)/(2aₙ). Since aₙ ≥ √2, aₙ² ≥ 2, so 2 − aₙ² ≤ 0, hence
    a_{n+1} − aₙ ≤ 0. So the sequence is NONDECREASING wait, it's ≤ 0, so
    it's NONINCREASING (decreasing or equal). ✓

    By the MCT: decreasing + bounded below (by √2) ⇒ convergent. Limit:
    L = √2. ✓

  This is a textbook illustration of the MCT applied to a recursive sequence
  arising in numerical analysis (Newton's method).

WORKED EXAMPLE 15.2 the harmonic-like iteration
  Define a₁ = 1, a_{n+1} = √(1 + aₙ). Guess the limit first.

    Fixed point: L = √(1 + L) → L² = 1 + L → L² − L − 1 = 0 → L = (1 + √5)/2
    ≈ 1.618 (the golden ratio φ), or L = (1 − √5)/2 < 0 (rejected since aₙ > 0).

    Bounded above: claim aₙ < φ for all n. By induction: a₁ = 1 < φ ≈ 1.618.
    If aₙ < φ, then a_{n+1} = √(1 + aₙ) < √(1 + φ) = √(φ²) = φ (since
    φ² = 1 + φ). ✓

    Monotonicity (increasing): a₁ = 1, a₂ = √2 ≈ 1.414, a₃ = √(1 + 1.414) ≈
    1.554, a₄ ≈ 1.598, … Looks increasing. Prove by induction: a_{n+1} > aₙ
    if and only if √(1 + aₙ) > aₙ, i.e., 1 + aₙ > aₙ², i.e., aₙ² − aₙ − 1 < 0,
    i.e., (aₙ − φ)(aₙ + 1/φ) < 0. Since aₙ < φ (by the bound) and aₙ > 0,
    aₙ − φ < 0 and aₙ + 1/φ > 0, so the product is negative ✓. Hence
    a_{n+1} > aₙ for all n. ✓

    By the MCT: increasing + bounded above ⇒ convergent, limit = φ ≈ 1.618. ✓

This recursive example shows the nested-radical convergence to the golden
ratio, a classic application of the MCT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. SUBSEQUENCES AND MONOTONICITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A SUBSEQUENCE of {aₙ} is a sequence {a_{n_k}} obtained by selecting infinitely
many terms of {aₙ} while preserving the order (n₁ < n₂ < n₃ < …).

THE BOLZANO-WEIERSTRASS THEOREM (for sequences)

  Every bounded sequence has a convergent subsequence.

Consequence: every bounded sequence has a MONOTONIC subsequence (the
convergent subsequence can be chosen monotonic, by the general theory of
monotone subsequences).

THE MONOTONE SUBSEQUENCE LEMMA

  Every sequence of real numbers has a monotonic subsequence (either an
  increasing subsequence or a decreasing subsequence).

This is a stronger statement than Bolzano-Weierstrass (it does not require
boundedness; it just says a monotone subsequence exists, possibly divergent).

The proof uses either the "peaks" argument (if the sequence has infinitely
many peaks, take a decreasing subsequence of them; if it has finitely many
peaks, take an increasing subsequence after the last peak) or a Ramsey-type
argument.

RELEVANCE TO MONOTONIC SEQUENCES

  - Not every sequence is monotonic, but every sequence CONTAINS a monotonic
    subsequence.
  - Bolzano-Weierstrass: bounded sequence → convergent subsequence (which can
    be chosen monotonic).
  - The MCT for sequences is the "engine" behind many existence results in
    analysis (the least upper bound property, the convergence of fixed-point
    iterations, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. GRAPHICAL INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence can be visualized by plotting the points (n, aₙ) on the Cartesian
plane. The graph is a discrete set of points (at integer x-values), not a
continuous curve.

FOR aₙ = 1/n:

  (1, 1), (2, 1/2), (3, 1/3), (4, 1/4), …

  The points move downward as n increases (decreasing sequence). They
  accumulate along the horizontal asymptote y = 0 (the limit).

FOR aₙ = n:

  (1, 1), (2, 2), (3, 3), (4, 4), …

  The points move upward (increasing sequence) and do not accumulate (no
  horizontal asymptote; diverges to +∞).

FOR aₙ = (−1)ⁿ:

  (1, −1), (2, 1), (3, −1), (4, 1), …

  The points alternate between y = −1 and y = 1 (oscillating; not monotonic;
  no limit).

FOR aₙ = 1 − 1/n:

  (1, 0), (2, 1/2), (3, 2/3), (4, 3/4), …

  The points move upward (increasing) toward the horizontal asymptote y = 1.

THE DIFFERENCE FROM AN ORDINARY FUNCTION

  An ordinary function f(x) is defined for all real (or interval) x-values.
  Its graph is a continuous curve (if f is continuous).

  A sequence {aₙ} is defined only at integer n (or a subset of integers). Its
  graph is a discrete set of points. The monotonicity of the sequence is
  about the trend of these discrete points, which is related to but not
  identical to the monotonicity of a continuous extension f(x).

  A continuous extension f(x) can be non-monotonic (have wiggles between
  integers) while the sequence at integers is monotonic. The converse can
  also happen (f monotonic but sampled sequence non-monotonic if the samples
  are not at consecutive points).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. EXAMPLES IS THIS SEQUENCE MONOTONIC?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 18.1 alternating sequence
  aₙ = (−1)ⁿ: −1, 1, −1, 1, −1, 1, …

    a₂ − a₁ = 1 − (−1) = 2 > 0 (increasing step).
    a₃ − a₂ = −1 − 1 = −2 < 0 (decreasing step).
    The direction reverses at every step.
    NOT monotonic. Also NOT convergent (oscillates between −1 and 1).

EXAMPLE 18.2 constant sequence
  aₙ = 5: 5, 5, 5, 5, 5, …

    a_{n+1} − aₙ = 0 for every n. The sequence is CONSTANT, hence both
    nondecreasing and nonincreasing. It is monotonic (in the weak sense). It
    converges to 5.

EXAMPLE 18.3 periodic non-constant sequence
  aₙ = sin(nπ/2): 1, 0, −1, 0, 1, 0, −1, 0, …

    The sequence repeats 1, 0, −1, 0. It is NOT monotonic (periodic with
    direction changes) and NOT convergent.

EXAMPLE 18.4 eventually monotonic sequence
  aₙ = n²/(n² + 1) − 1/n: for n = 1, 2, 3, …, the terms are
    0, 4/5 − 1/2 = 3/10 = 0.3, 9/10 − 1/3 ≈ 0.567, 16/17 − 1/4 ≈ 0.691,
    25/26 − 1/5 ≈ 0.762, …
  The sequence appears to increase toward 1. Is it monotonic on all n? Check:
  a_{n+1} − aₙ requires careful algebra, but numerically the sequence is
  increasing. Strictly increasing can be verified by the difference test.

EXAMPLE 18.5 "eventually" decreasing (with a peak)
  aₙ = 1/((n − 3)² + 1):
    a₁ = 1/5 = 0.2, a₂ = 1/2 = 0.5, a₃ = 1/1 = 1, a₄ = 1/2 = 0.5,
    a₅ = 1/5 = 0.2, a₆ = 1/10 = 0.1, a₇ = 1/17 ≈ 0.059, …
  Increases from n = 1 to n = 3, then decreases for n ≥ 3.
  NOT monotonic globally, but EVENTUALLY DECREASING (for n ≥ 3).

EXAMPLE 18.6 a monotonic but divergent sequence
  aₙ = √n: √1, √2, √3, √4, … = 1, 1.414, 1.732, 2, …
  Strictly increasing (a_{n+1} − aₙ = √(n+1) − √n > 0 for all n). But
  UNBOUNDED above (lim = ∞). Diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. MONOTONIC SEQUENCES AND SERIES CONVERGENCE TESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Monotonicity of sequences is essential in many infinite-series tests.

THE INTEGRAL TEST

  For a positive, continuous, DECREASING function f on [1, ∞):

    Σ f(n) converges   ⇔   ∫₁^∞ f(x) dx converges.

  The monotonicity (decreasing) of the sequence is a hypothesis of the test.
  The proof uses the "monotone convergence" of the partial sums (which are
  increasing because the terms are positive) and the boundedness of the
  partial sums (from the integral).

THE ALTERNATING SERIES TEST (LEIBNIZ TEST)

  For an alternating series Σ (−1)ⁿ bₙ with bₙ > 0:

    If bₙ is DECREASING (or eventually decreasing) and bₙ → 0, then Σ (−1)ⁿ bₙ
    converges.

  The monotonicity of the positive-term sequence bₙ (decreasing toward 0) is
  the key hypothesis. The partial sums of the alternating series satisfy the
  MCT-like conditions (increasing in magnitude toward the limit).

THE RATIO TEST

  For a series Σ aₙ with aₙ > 0:

    Let L = lim_{n→∞} a_{n+1}/aₙ.

    If L < 1: converges (absolutely).
    If L > 1: diverges.
    If L = 1: inconclusive.

  The ratio test relates to sequence monotonicity because if a_{n+1}/aₙ < 1
  (ratio less than 1 for large n), the sequence is decreasing (and tends to
  0 for a convergent series).

THE ROOT TEST

  Similar to the ratio test, with L = lim_{n→∞} aₙ^{1/n}.

THE COMPARISON TESTS

  For Σ aₙ and Σ bₙ with 0 ≤ aₙ ≤ bₙ:

    If Σ bₙ converges, then Σ aₙ converges.
    If Σ aₙ diverges, then Σ bₙ diverges.

  The tests apply to positive-term series (which form increasing partial-sum
  sequences, and the MCT justifies the reasoning).

THE DIRECT CONNECTION PARTIAL SUMS

  For a series Σ aₙ, the partial sums Sₙ = a₁ + a₂ + ⋯ + aₙ form a sequence
  {Sₙ}.

  If all aₙ ≥ 0, then {Sₙ} is NONDECREASING (S_{n+1} = Sₙ + a_{n+1} ≥ Sₙ).

  By the MCT: if {Sₙ} is bounded above (equivalently, the series has a finite
  sum), then {Sₙ} converges to the series sum.

  This is why the Integral Test, Comparison Tests, and all "positive-term"
  series convergence tests are fundamentally applications of the MCT to the
  partial-sum sequence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. FIXED-POINT ITERATION AND ITERATIVE ALGORITHMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MCT is the theoretical foundation for convergence of many iterative
algorithms.

FIXED-POINT ITERATION

  Given a function g and a starting point x₀, define

    x_{n+1} = g(xₙ).

  Under appropriate conditions (g maps an interval [a, b] into itself, and
  is a contraction: |g′(x)| ≤ k < 1), the sequence {xₙ} converges to a fixed
  point x* = g(x*).

  The proof uses the MCT (or the Banach fixed-point theorem, which is the
  abstract version): the sequence {xₙ} is Cauchy (hence convergent), and the
  limit is the fixed point.

NEWTON'S METHOD FOR ROOT-FINDING

  To solve f(x) = 0, Newton's iteration is

    x_{n+1} = xₙ − f(xₙ)/f′(xₙ).

  Under appropriate conditions (starting point close enough to the root,
  f′ ≠ 0 near the root, etc.), the sequence converges QUADRATICALLY to the
  root. The monotonicity depends on the function and the starting point.

  For convex f and a starting point on the "right" side, Newton's iteration
  is monotonic decreasing (for positive f) or increasing (for negative f);
  the MCT then ensures convergence to the root.

BISECTION METHOD

  To solve f(x) = 0 on an interval [a, b] with f(a) and f(b) of opposite sign,
  the bisection method repeatedly halves the interval. The midpoints converge
  to a root. The bisection iterates do not necessarily form a monotonic
  sequence (they alternate around the root), but the intervals' widths form a
  monotone decreasing sequence converging to 0.

SUCCESSIVE APPROXIMATION FOR SERIES

  Computing the partial sums of a positive-term series: the partial sums form
  an INCREASING sequence. The MCT says: if bounded above, the series converges
  (the partial sums approach the supremum, which is the sum of the series).

COMPUTING e VIA LIMITS

  The sequence aₙ = (1 + 1/n)ⁿ is INCREASING and BOUNDED ABOVE (by 3, or by e
  itself if one already knows e). By the MCT, it converges. Its limit is
  defined as e ≈ 2.71828…

  The sequence bₙ = (1 + 1/n)^{n+1} is DECREASING and bounded below by e. The
  two sequences "sandwich" e from opposite sides:
    (1 + 1/n)ⁿ < e < (1 + 1/n)^{n+1}    for all n ≥ 1.

  This is a classic example of the MCT used to DEFINE the constant e as the
  common limit of two monotonic sequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK COMPARISON TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TYPE                     CONDITION                  VISUAL TREND
  ───────────────────────  ─────────────────────────  ────────────────────
  Strictly increasing      a_{n+1} > aₙ               rising, no plateau
  Nondecreasing            a_{n+1} ≥ aₙ               rising or flat
  Strictly decreasing      a_{n+1} < aₙ               falling, no plateau
  Nonincreasing            a_{n+1} ≤ aₙ               falling or flat
  Constant                 a_{n+1} = aₙ               horizontal line
  Monotonic                (nondecreasing) or         one direction only
                           (nonincreasing)
  Bounded above            aₙ ≤ M for all n           finite ceiling
  Bounded below            aₙ ≥ m for all n           finite floor
  Bounded                  |aₙ| ≤ K for all n         finite band

  CONVERGENCE CONDITION (MCT)
  ──────────────────────────────────────────────────────────────────────────
  Nondecreasing + bounded above  ⇒  convergent (limit = sup{aₙ}).
  Nonincreasing + bounded below  ⇒  convergent (limit = inf{aₙ}).
  Monotonic alone: NOT enough (aₙ = n diverges).
  Bounded alone:  NOT enough (aₙ = (−1)ⁿ diverges).
  Both: SUFFICIENT (MCT).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Strictly increasing:  a_{n+1} > aₙ  (for all n)
    Nondecreasing:        a_{n+1} ≥ aₙ  (for all n)
    Strictly decreasing:  a_{n+1} < aₙ  (for all n)
    Nonincreasing:        a_{n+1} ≤ aₙ  (for all n)
    Monotonic:            nondecreasing OR nonincreasing

  DIFFERENCE TEST
    a_{n+1} − aₙ > 0 ⇒ increasing; < 0 ⇒ decreasing; = 0 ⇒ constant.
    Consistent sign for all n ⇒ monotonic.

  RATIO TEST (positive terms only)
    a_{n+1}/aₙ > 1 ⇒ increasing; < 1 ⇒ decreasing; = 1 ⇒ constant.
    Consistent comparison to 1 for all n ⇒ monotonic.

  DERIVATIVE TEST
    Define f(x) with f(n) = aₙ.
    f′(x) > 0 for x ≥ N ⇒ aₙ increasing for n ≥ N.
    f′(x) < 0 for x ≥ N ⇒ aₙ decreasing for n ≥ N.

  MONOTONE CONVERGENCE THEOREM
    Nondecreasing + bounded above  ⇒  convergent.
    Nonincreasing + bounded below  ⇒  convergent.

  BOUNDEDNESS
    Bounded above:   ∃M: aₙ ≤ M for all n.
    Bounded below:   ∃m: aₙ ≥ m for all n.
    Bounded:         ∃K: |aₙ| ≤ K for all n.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. IMPORTANT EXAMPLES TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  EXAMPLE 1: aₙ = n.
    Strictly increasing, unbounded above.
    DIVERGES (to +∞).

  EXAMPLE 2: aₙ = 1/n.
    Strictly decreasing, bounded below by 0.
    CONVERGES to 0.

  EXAMPLE 3: aₙ = 1 − 1/n.
    Strictly increasing, bounded above by 1.
    CONVERGES to 1.

  EXAMPLE 4: aₙ = 1 + 1/n.
    Strictly decreasing, bounded below by 1.
    CONVERGES to 1.

  EXAMPLE 5: aₙ = (−1)ⁿ.
    NOT monotonic, bounded (|aₙ| = 1).
    DIVERGES by oscillation.

  EXAMPLE 6: aₙ = 5.
    Constant (both nondecreasing and nonincreasing), bounded.
    CONVERGES to 5.

  EXAMPLE 7: aₙ = n/(n + 1).
    Strictly increasing (difference test: 1/((n+1)(n+2)) > 0), bounded above
    by 1.
    CONVERGES to 1.

  EXAMPLE 8: aₙ = 2ⁿ.
    Strictly increasing (ratio 2 > 1), unbounded above.
    DIVERGES (to +∞).

  EXAMPLE 9: aₙ = (1/2)ⁿ.
    Strictly decreasing (ratio 1/2 < 1), bounded below by 0.
    CONVERGES to 0.

  EXAMPLE 10: aₙ = n/(n² + 1).
    Strictly decreasing for n ≥ 1 (derivative test: f′(x) = (1 − x²)/
    (x²+1)² < 0 for x > 1; difference test shows decreasing from n = 1),
    bounded below by 0.
    CONVERGES to 0.

  EXAMPLE 11: aₙ = n²/2ⁿ.
    Eventually strictly decreasing (ratio (n+1)²/(2n²) < 1 for n ≥ 4),
    bounded below by 0.
    CONVERGES to 0.

  EXAMPLE 12: aₙ = ln(n)/n.
    Eventually strictly decreasing (for n ≥ 3), bounded below by 0.
    CONVERGES to 0.

  EXAMPLE 13: aₙ = (1 + 1/n)ⁿ.
    Strictly increasing, bounded above (by 3).
    CONVERGES to e ≈ 2.71828…

  EXAMPLE 14: aₙ = (1 + 1/n)^{n+1}.
    Strictly decreasing, bounded below (by e).
    CONVERGES to e ≈ 2.71828…

  EXAMPLE 15 (recursive): a₁ = √2, a_{n+1} = √(2 + aₙ).
    Strictly increasing, bounded above by 2.
    CONVERGES to 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you encounter a sequence in Calculus 2, the standard thought process is:

  STEP 1 Determine whether it is increasing or decreasing (or neither).
           Use the difference test (a_{n+1} − aₙ), ratio test (a_{n+1}/aₙ for
           positive terms), or derivative test (f′(x)).

  STEP 2 Determine whether it is bounded (above for increasing, below for
           decreasing; or in absolute value).

  STEP 3 Apply the Monotone Convergence Theorem if appropriate.
           Increasing + bounded above → convergent.
           Decreasing + bounded below → convergent.

  STEP 4 Find the limit (if convergent).
           Often by taking limits of the formula, or by solving the fixed-
           point equation for recursive sequences.

THE MOST IMPORTANT RELATIONSHIP TO MEMORIZE

  Bounded Monotonic Sequence  →  Convergent Sequence.

But note: MONOTONIC BY ITSELF IS NOT ENOUGH.
  1, 2, 3, 4, 5, … is monotonic (increasing) but diverges to ∞.
  (−1)ⁿ is bounded but not monotonic and diverges by oscillation.

THE TWO INGREDIENTS

  Monotonicity + boundedness (in the correct direction) together give
  convergence. Neither alone suffices.

  - Monotonic alone: aₙ = n (increasing, unbounded) → diverges.
  - Bounded alone: aₙ = (−1)ⁿ (bounded, not monotonic) → diverges.

THE COMBINATION IS THE MCT

  Nondecreasing + bounded above  ⇒  convergent (limit = sup).
  Nonincreasing + bounded below  ⇒  convergent (limit = inf).

THE CONNECTION TO CALCULUS

  - The MCT is a completeness theorem of the real numbers. It is the
    sequence-level analogue of the least-upper-bound property.
  - It is the engine behind the convergence of partial sums (positive-term
    series), fixed-point iteration, Newton's method, and the definitions of
    fundamental constants (e as the limit of (1 + 1/n)ⁿ).
  - It underlies the Alternating Series Test, Integral Test, and the
    comparison tests for series.
  - It generalizes to sequences in metric spaces (Banach's contraction
    principle) and to function sequences (monotone convergence of
    measurable functions in measure theory).

THE FIVE CRITICAL POINTS TO UNDERSTAND

  1. Monotonic means "one direction only" never a reversal.
  2. Strict monotonic (>, <) versus weak monotonic (≥, ≤) the distinction
     matters for constant sequences and plateau sequences.
  3. Three tests for monotonicity: difference (most general), ratio (positive
     terms, exponentials and factorials), derivative (continuous extension,
     complicated formulas).
  4. The MCT requires BOTH monotonicity AND boundedness (in the right
     direction): increasing needs a ceiling; decreasing needs a floor.
  5. The limit is the supremum (increasing) or infimum (decreasing), and the
     supremum/infimum existence is a completeness property of ℝ.

This distinction between monotonic alone and monotonic-plus-bounded is one
of the fundamental ideas to understand before moving into infinite series,
convergence tests, and the general theory of limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. ASSUMING MONOTONIC ⇒ CONVERGENT.
     aₙ = n is monotonic but diverges. Monotonicity alone does not imply
     convergence. The MCT requires boundedness in the correct direction.

  2. ASSUMING BOUNDED ⇒ CONVERGENT.
     aₙ = (−1)ⁿ is bounded but diverges (oscillates). Boundedness alone does
     not imply convergence.

  3. APPLYING THE RATIO TEST TO SEQUENCES WITH NEGATIVE OR ZERO TERMS.
     The ratio test a_{n+1}/aₙ requires positive terms. If some terms are
     negative or zero, the ratio is negative or undefined, and the comparison
     to 1 fails. Use the difference test instead.

  4. CONFUSING "STRICTLY MONOTONIC" WITH "MONOTONIC".
     A constant sequence is monotonic (weak sense) but not strictly monotonic.
     A plateau sequence (like 1, 2, 2, 3) is nondecreasing but not strictly
     increasing. The convention for "monotonic" (weak or strict) must be
     clarified.

  5. FORGETTING THE "IN THE RIGHT DIRECTION" PART OF THE MCT.
     An increasing sequence needs an UPPER bound (ceiling); a decreasing
     sequence needs a LOWER bound (floor). A decreasing sequence bounded
     only above (but not below) may diverge (e.g., aₙ = −n, decreasing, bounded
     above by −1, but unbounded below, so it diverges to −∞).

  6. CHECKING ONLY A FEW TERMS TO CONCLUDE MONOTONICITY.
     Checking a₁, a₂, a₃ is not enough to prove monotonicity for all n. A
     sequence can agree with an increasing trend on its first few terms but
     turn around later (e.g., aₙ = sin(nπ/6) increases for the first few terms
     then decreases). Must verify the general-n condition (algebra, derivative,
     induction).

  7. MISUSING THE DERIVATIVE TEST ON A DISCONTINUOUS EXTENSION.
     If the continuous extension f(x) has a pole or discontinuity, the
     derivative sign analysis is invalid. Ensure f is continuous and
     differentiable on the relevant interval.

  8. CONFUSING EVENTUAL MONOTONICITY WITH GLOBAL MONOTONICITY.
     Many sequences are monotonic only after some index N. Eventual
     monotonicity is sufficient for convergence (MCT) and for series tests,
     but "monotonic" in the strict global sense requires monotonicity from
     the very first term.

  9. ASSUMING MONOTONICITY OF f(x) IMPLIES MONOTONICITY OF THE SEQUENCE, AND
     VICE VERSA.
     If f(x) = sin(2πx), then f is not monotonic (oscillates), but the
     sequence aₙ = f(n) = sin(2πn) = 0 for all n (constant, hence monotonic).
     Conversely, a continuous function can be monotonic while the sampled
     sequence at non-consecutive integers is not monotonic. Be careful to
     check the sequence directly, not just the extension.

  10. NOT CHECKING ALL TERMS FOR A SIGN CHANGE.
      For a sequence to be nondecreasing, a_{n+1} ≥ aₙ must hold for EVERY n.
      If a_{n+1} < aₙ for even ONE n, the sequence is not nondecreasing. (It
      might be eventually nondecreasing, but not globally.)

  11. MISIDENTIFYING THE LIMIT OF A CONVERGENT MONOTONIC SEQUENCE.
      The limit of an increasing bounded sequence is its SUPREMUM (least upper
      bound), not necessarily its maximum (the sequence may not attain the
      supremum). Similarly for decreasing bounded sequences: the limit is
      the INFIMUM, not the minimum.

  12. APPLYING THE MCT TO A NON-MONOTONIC SEQUENCE.
      The theorem requires monotonicity as a hypothesis. Applying it to a
      non-monotonic sequence (even if bounded) is invalid reasoning.

  13. TREATING A CONSTANT SEQUENCE AS "NOT MONOTONIC".
      A constant sequence satisfies both a_{n+1} ≥ aₙ and a_{n+1} ≤ aₙ, so it
      is both nondecreasing and nonincreasing, hence monotonic (in the weak
      sense). It is NOT strictly monotonic (unless considered vacuously true
      for the empty sequence).

  14. CONFUSING "CONSTANT" WITH "CONVERGENT" (IN THE CONVERSE DIRECTION).
      Every constant sequence converges (to the constant). But not every
      convergent sequence is constant. Constant is a stronger property than
      convergent.

  15. DROPPING THE +1 IN n+1 WHEN COMPUTING DIFFERENCES.
      When testing a_{n+1} − aₙ, make sure to compute a_{n+1} correctly
      (replace every n with n+1). Errors like writing a_{n+1} = 3n + 2 instead
      of 3(n+1) + 2 = 3n + 5 lead to wrong conclusions.

  16. FORGETTING THE DOMAIN OF VALIDITY.
      A sequence defined for n ≥ 1 must be tested for n ≥ 1. If the
      monotonicity holds only for n ≥ 2 (or some other N > 1), the sequence is
      not globally monotonic but is eventually monotonic.

  17. MISUSING THE RATIO TEST COMPARISON.
      a_{n+1}/aₙ > 1 ⇒ increasing (given positive terms). But if a_{n+1}/aₙ
      equals 1 for some n but not all, the sequence may not be monotonic
      (could be constant at that step only) or may be weakly monotonic (if
      ≥ 1 always). Must verify the sign of the ratio consistently across all n.

  18. CONFUSING MONOTONIC SEQUENCES WITH MONOTONIC FUNCTIONS.
      A monotonic function satisfies f(x₁) ≤ f(x₂) for x₁ < x₂ (everywhere,
      continuously). A monotonic sequence satisfies a_{n+1} ≥ aₙ only at
      integer points. The two notions are related (if f is monotonic, the
      sampled sequence is monotonic) but not identical.

  19. NOT CHECKING THE ACTUAL PROBLEM'S DEFINITION OF MONOTONIC.
      Some textbooks use "monotonic" for the strict version (either strictly
      increasing or strictly decreasing); others use it for the weak version.
      Check the textbook's convention before answering questions.

  20. FORGETTING TO CHECK BOUNDEDNESS WHEN USING THE MCT IN A PROOF.
      The MCT has TWO hypotheses: monotonicity AND boundedness (in the right
      direction). A proof that uses the MCT must verify BOTH. Many student
      proofs that "apply the MCT" forget the boundedness check (or check the
      wrong direction).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Determine the monotonicity of aₙ = 5n − 3.
     Solution: a_{n+1} − aₙ = [5(n+1) − 3] − (5n − 3) = 5 > 0. Strictly
     increasing.

  2. Determine the monotonicity of aₙ = 7 − 4n.
     Solution: a_{n+1} − aₙ = [7 − 4(n+1)] − (7 − 4n) = −4 < 0. Strictly
     decreasing.

  3. Determine the monotonicity of aₙ = 1/(2n).
     Solution: a_{n+1} − aₙ = 1/(2(n+1)) − 1/(2n) = −1/(2n(n+1)) < 0.
     Strictly decreasing.

  4. Determine the monotonicity of aₙ = n/(n + 2).
     Solution: a_{n+1} − aₙ = [(n+1)/(n+3)] − [n/(n+2)] = [(n+1)(n+2) −
     n(n+3)]/[(n+3)(n+2)] = [n² + 3n + 2 − n² − 3n]/[(n+3)(n+2)] =
     2/[(n+3)(n+2)] > 0. Strictly increasing.

  5. Determine the monotonicity of aₙ = 2/(n + 1).
     Solution: a_{n+1} − aₙ = 2/(n+2) − 2/(n+1) = [2(n+1) − 2(n+2)]/
     [(n+2)(n+1)] = [2n + 2 − 2n − 4]/[(n+2)(n+1)] = −2/[(n+2)(n+1)] < 0.
     Strictly decreasing.

  6. Determine the monotonicity of aₙ = 3ⁿ.
     Solution: aₙ > 0, a_{n+1}/aₙ = 3 > 1. Strictly increasing.

  7. Determine the monotonicity of aₙ = (3/4)ⁿ.
     Solution: aₙ > 0, a_{n+1}/aₙ = 3/4 < 1. Strictly decreasing.

  8. Determine the monotonicity of aₙ = n!/nⁿ.
     Solution: aₙ > 0 for n ≥ 1. a_{n+1}/aₙ = [(n+1)!/n+1)^{n+1}]/[n!/nⁿ]
     = [(n+1)/n+1)^{n+1}]/[1/nⁿ] = (n+1) nⁿ/(n+1)^{n+1} = nⁿ/(n+1)ⁿ
     = (n/(n+1))ⁿ < 1. So strictly decreasing.

  9. Determine the monotonicity of aₙ = n/(n² + 4).
     Solution: Use the derivative test. f(x) = x/(x² + 4). f′(x) = (x² + 4 −
     2x²)/(x² + 4)² = (4 − x²)/(x² + 4)².
     For x > 2: 4 − x² < 0 → f′(x) < 0 → f decreasing → aₙ decreasing for
     n ≥ 3.
     For x < 2: f′(x) > 0 → f increasing → aₙ increasing for n ≤ 1.
     Check: a₁ = 1/5 = 0.2, a₂ = 2/8 = 0.25, a₃ = 3/13 ≈ 0.2308, a₄ = 4/20
     = 0.2, a₅ = 5/29 ≈ 0.1724.
     So the sequence INCREASES from n = 1 to n = 2, then DECREASES for n ≥ 2.
     Eventual decreasing (for n ≥ 2). NOT globally monotonic on n ≥ 1.

  10. Determine the monotonicity of aₙ = (2n + 1)/(3n + 2).
      Solution: a_{n+1} − aₙ = [(2n+3)/(3n+5)] − [(2n+1)/(3n+2)]
      = [(2n+3)(3n+2) − (2n+1)(3n+5)]/[(3n+5)(3n+2)]
      = [6n² + 4n + 9n + 6 − (6n² + 10n + 3n + 5)]/[(3n+5)(3n+2)]
      = [6n² + 13n + 6 − 6n² − 13n − 5]/[(3n+5)(3n+2)]
      = 1/[(3n+5)(3n+2)] > 0. Strictly increasing (toward 2/3).

  11. Determine the monotonicity of aₙ = sin(nπ/2).
      Solution: The sequence is 1, 0, −1, 0, 1, 0, −1, 0, … (periodic). It
      oscillates between 1 and −1. Not monotonic. Also diverges (no limit).

  12. Determine the monotonicity of aₙ = e^{1/n}.
      Solution: Use derivative test. f(x) = e^{1/x}. f′(x) = e^{1/x} ·
      (−1/x²) < 0 for x ≠ 0. So f is strictly decreasing on (0, ∞). Hence the
      sequence is strictly decreasing (from e toward 1).

  13. Determine the monotonicity of aₙ = 1/n − 1/(n+1).
      Solution: Simplify first: 1/n − 1/(n+1) = (n+1 − n)/(n(n+1)) = 1/(n(n+1)).
      Then a_{n+1} = 1/((n+1)(n+2)), and a_{n+1} − aₙ = 1/((n+1)(n+2)) −
      1/(n(n+1)) = [n − (n+2)]/(n(n+1)(n+2)) = −2/(n(n+1)(n+2)) < 0.
      Strictly decreasing.

  14. Determine the monotonicity of aₙ = n/(2n + 1).
      Solution: a_{n+1} − aₙ = [(n+1)/(2n+3)] − [n/(2n+1)] = [(n+1)(2n+1) −
      n(2n+3)]/[(2n+3)(2n+1)] = [2n² + n + 2n + 1 − 2n² − 3n]/[(2n+3)(2n+1)]
      = [2n² + 3n + 1 − 2n² − 3n]/[(2n+3)(2n+1)] = 1/[(2n+3)(2n+1)] > 0.
      Strictly increasing (toward 1/2).

  15. Show that the sequence aₙ = (2n)/(n + 1) is bounded.
      Solution: aₙ = 2n/(n+1) = 2 − 2/(n+1) (via division). So 0 < aₙ < 2
      for all n ≥ 1. (Actually aₙ ≥ 1 for n ≥ 1: a₁ = 1, a₂ = 4/3, a₃ = 3/2,
      a₄ = 8/5 = 1.6, … increasing toward 2.) Bounded: 1 ≤ aₙ < 2.
      Monotonic: increasing (verify via difference or the formula 2 −
      2/(n+1) which increases as n increases since 2/(n+1) decreases).

  16. Show that aₙ = (2n)/(n + 1) is strictly increasing and find its limit.
      Solution: aₙ = 2 − 2/(n+1). As n increases, n+1 increases, so 2/(n+1)
      decreases, so 2 − 2/(n+1) increases. Strictly increasing.
      Limit: lim (2 − 2/(n+1)) = 2 − 0 = 2. Bounded above by 2. ✓

  17. Show that the sequence aₙ = 1/(n² + 1) is strictly decreasing and
      bounded, then find its limit.
      Solution: a_{n+1} − aₙ = 1/((n+1)² + 1) − 1/(n² + 1). Since (n+1)² > n²,
      (n+1)² + 1 > n² + 1, so 1/((n+1)² + 1) < 1/(n² + 1). Hence difference
      is negative → strictly decreasing.
      Bounded below by 0 (positive terms) and above by a₁ = 1/2.
      Limit: 0 (as n → ∞, n² + 1 → ∞).

  18. Show that aₙ = (2n + 1)/(3n − 1) is increasing and find its limit.
      Solution: a_{n+1} − aₙ = [(2n+3)/(3n+2)] − [(2n+1)/(3n−1)]
      = [(2n+3)(3n−1) − (2n+1)(3n+2)]/[(3n+2)(3n−1)]
      = [6n² − 2n + 9n − 3 − (6n² + 4n + 3n + 2)]/[(3n+2)(3n−1)]
      = [6n² + 7n − 3 − 6n² − 7n − 2]/[(3n+2)(3n−1)]
      = −5/[(3n+2)(3n−1)] < 0 for n ≥ 1 (since 3n − 1 ≥ 2 > 0).
      Strictly DECREASING. Wait, the problem says "increasing" let me
      recheck. a₁ = 3/2 = 1.5, a₂ = 5/5 = 1, a₃ = 7/8 = 0.875, a₄ = 9/11 ≈
      0.818. So the sequence is actually DECREASING toward 2/3. The problem
      statement is wrong. Correct answer: strictly decreasing, limit 2/3.

  19. Show that the recursive sequence a₁ = 1, a_{n+1} = (aₙ + 2)/2 converges.
      Solution: Fixed point: L = (L + 2)/2 → 2L = L + 2 → L = 2.
      Monotonicity: a₁ = 1, a₂ = 3/2, a₃ = 7/4, a₄ = 15/8, … increasing.
      Check: a_{n+1} − aₙ = (aₙ + 2)/2 − aₙ = (2 − aₙ)/2. Since a₁ = 1 < 2 and
      the recurrence pushes toward 2, we should have aₙ < 2 for all n.
      Prove by induction: a₁ = 1 < 2. If aₙ < 2, then a_{n+1} = (aₙ + 2)/2 <
      (2 + 2)/2 = 2. ✓
      So aₙ < 2 for all n, hence a_{n+1} − aₙ = (2 − aₙ)/2 > 0, so strictly
      increasing.
      Bounded above by 2.
      By MCT, converges. Limit is fixed point L = 2. ✓

  20. Show that the sequence aₙ = (1 + 1/n)ⁿ is bounded above.
      Solution: The binomial expansion gives
      (1 + 1/n)ⁿ = Σ_{k=0}^n C(n,k)/n^k = Σ 1/k! · (product_{j=0}^{k−1}(1 −
      j/n)) ≤ Σ_{k=0}^n 1/k! ≤ 1 + 1 + 1/2 + 1/6 + … + 1/n! ≤ 3 (using the
      bound Σ_{k=0}^n 1/k! < 3, which holds because 1/k! ≤ 1/2^{k−1} for
      k ≥ 1 and Σ_{k=1}^∞ 1/2^{k−1} = 2, so Σ_{k=0}^∞ 1/k! ≤ 1 + 2 = 3).
      So the sequence is bounded above by 3. It is also increasing (a
      known result); by the MCT it converges. Its limit is e ≈ 2.71828…
      The bound 3 is a (loose but valid) upper bound.

  21. Show that the sequence aₙ = 1 − 1/2 + 1/3 − 1/4 + ⋯ + (−1)^{n+1}/n
      (the partial sums of the alternating harmonic series) has a limit.
      Solution: This sequence of partial sums satisfies Sₙ ∈ [1/2, 1]:
      S₁ = 1, S₂ = 1/2, S₃ = 5/6, S₄ = 7/12, S₅ = 47/60, …
      It oscillates but is bounded (each term contributes less and less
      alternating). More precisely, the EVEN partial sums S_{2k} are
      INCREASING and bounded above (by 1); the ODD partial sums S_{2k−1} are
      DECREASING and bounded below (by 1/2). By the MCT, both subsequences
      converge to the same limit (the alternating harmonic series sum = ln 2).
      So the overall sequence of partial sums converges to ln 2. This uses the
      MCT applied to subsequences (even and odd partial sums separately).

  22. Show that aₙ = n sin(1/n) converges using the MCT.
      Solution: As n → ∞, 1/n → 0, so sin(1/n) ≈ 1/n (Taylor), so n sin(1/n)
      ≈ 1. In fact, the sequence converges to 1. For the MCT, need monotonicity.
      Define f(x) = x sin(1/x) for x > 0. f′(x) = sin(1/x) − (1/x) cos(1/x).
      For large x, sin(1/x) ≈ 1/x and (1/x) cos(1/x) ≈ 1/x, so the difference
      ≈ 0. More precisely, sin(u) − u cos(u) for u = 1/x small is ≈ u³/3 > 0
      (Taylor), so f′(x) > 0 for large x → f is increasing. So aₙ is
      EVENTUALLY INCREASING (after some N). Bounded above by 1 (since
      sin(u) ≤ u, so n sin(1/n) ≤ n(1/n) = 1). By MCT, converges. Limit = 1. ✓

  23. Show that aₙ = (n!)^{1/n}/n is decreasing.
      Solution: Stirling-type result. Let bₙ = (n!)^{1/n}/n. Then
      b_{n+1}/bₙ = [(n+1)!^{1/(n+1)}/(n+1)] / [n!^{1/n}/n]
      = (n+1)!^{1/(n+1)} · n!^{−1/n} · n/(n+1).
      Messy. Alternative: use (n!)^{1/n} ≈ n/e (Stirling), so bₙ ≈ (n/e)/n =
      1/e (constant-ish). The sequence bₙ is decreasing to 1/e. The proof uses
      the AM-GM inequality: (n!)^{1/n} ≥ geometric mean... Actually,
      (n!)^{1/n}/n is known to decrease. Use AM-GM: (1 + 2 + … + n)/n ≥
      (n!)^{1/n}, so (n+1)/2 ≥ (n!)^{1/n}, so (n!)^{1/n}/n ≤ (n+1)/(2n) →
      1/2. Hmm, the limit is 1/e ≈ 0.368, not 1/2 I need the sharper result.
      The monotonicity proof uses AM-GM on n factors: (n!)^{1/n} ≤ (n+1)/2
      is too weak; the sharp result is via the inequality
      (n!)^{1/n} < ((n+1)/2) for all n (true, but the limit is 1/e).
      The standard proof uses b_{n+1} < bₙ via direct inequality or via Stirling.
      The result: bₙ = (n!)^{1/n}/n is strictly decreasing and converges to 1/e.
      The monotonicity can be checked numerically: b₁ = 1, b₂ = √2/2 ≈ 0.707,
      b₃ = 6^{1/3}/3 ≈ 0.606, b₄ = 24^{1/4}/4 ≈ 0.555, b₅ = 120^{1/5}/5 ≈
      0.519, … decreasing toward 1/e ≈ 0.368. ✓

  24. Show that aₙ = √(n + 1) − √n is strictly decreasing and converges.
      Solution: aₙ = (√(n+1) − √n)(√(n+1) + √n)/(√(n+1) + √n) = 1/(√(n+1) +
      √n). As n increases, the denominator increases, so aₙ decreases.
      Strictly decreasing. Bounded below by 0. By MCT, converges. Limit:
      0 (since denominator → ∞).

  25. Show that aₙ = 1/ln(n + 1) is decreasing for n ≥ 1 and find its limit.
      Solution: ln(n + 1) increases with n, so 1/ln(n + 1) decreases.
      a_{n+1} − aₙ = 1/ln(n+2) − 1/ln(n+1) < 0 (since ln(n+2) > ln(n+1)
      > 0 for n ≥ 1). Strictly decreasing. Bounded below by 0. Limit = 0.

  26. Determine whether aₙ = 1/n − 1/n² is increasing or decreasing.
      Solution: aₙ = (n − 1)/n². a_{n+1} = n/(n+1)². a_{n+1} − aₙ = n/(n+1)²
      − (n−1)/n² = [n³ − (n−1)(n+1)²]/[n²(n+1)²]
      = [n³ − (n−1)(n² + 2n + 1)]/[n²(n+1)²]
      = [n³ − (n³ + 2n² + n − n² − 2n − 1)]/[n²(n+1)²]
      = [n³ − n³ − n² + n + 1]/[n²(n+1)²]
      = (−n² + n + 1)/[n²(n+1)²].
      Sign of numerator: −n² + n + 1. For n = 1: 1 → positive. n = 2: −4 + 2
      + 1 = −1 → negative. So a₂ > a₁ (increasing step), then a₃ < a₂
      (decreasing step). Eventual decreasing for n ≥ 2.

  27. Show that aₙ = n/2ⁿ is eventually decreasing and converges.
      Solution: a_{n+1}/aₙ = [(n+1)/2^{n+1}]/[n/2ⁿ] = (n+1)/(2n). For n > 1:
      (n+1)/(2n) < 1 iff n+1 < 2n iff 1 < n. So ratio < 1 for n ≥ 2. So
      aₙ is strictly decreasing for n ≥ 2. Bounded below by 0 (positive terms).
      By MCT, converges. Limit: 0.

  28. Show that aₙ = 1/√n is strictly decreasing and converges to 0.
      Solution: √n increases with n, so 1/√n decreases. Strictly decreasing.
      Bounded below by 0. Limit = 0 (since √n → ∞).

  29. Determine whether aₙ = 2n/(n + 2) is increasing, decreasing, or neither.
      Solution: aₙ = 2n/(n + 2) = 2 − 4/(n + 2). As n increases, 4/(n + 2)
      decreases, so 2 − 4/(n + 2) increases. Strictly increasing (toward 2).
      Check difference: a_{n+1} − aₙ = [2 − 4/(n+3)] − [2 − 4/(n+2)] = 4/(n+2)
      − 4/(n+3) = 4[(n+3) − (n+2)]/[(n+2)(n+3)] = 4/[(n+2)(n+3)] > 0. ✓

  30. Show that aₙ = (2n + 1)/(n + 3) is increasing.
      Solution: aₙ = (2n + 1)/(n + 3) = 2 − 5/(n + 3). As n increases,
      5/(n + 3) decreases, so aₙ increases. Strictly increasing toward 2.

  31. Find the limit of aₙ = (3n² + 2n + 1)/(n² + n + 1).
      Solution: Divide numerator and denominator by n²: (3 + 2/n + 1/n²)/(1 +
      1/n + 1/n²) → 3/1 = 3 as n → ∞. Limit = 3.
      Monotonicity: the sequence approaches 3 from above? a₁ = 6/3 = 2, a₂ =
      17/7 ≈ 2.429, a₃ = 34/13 ≈ 2.615, a₄ = 57/21 ≈ 2.714, … increasing
      toward 3. Verify with the difference or use the asymptotic expansion:
      aₙ = 3 + (2/n + 1/n² − 3/n − 3/n²)/(1 + 1/n + 1/n²) = 3 + (−1/n − 2/n²)/
      (1 + 1/n + 1/n²). For large n, aₙ ≈ 3 − 1/n < 3 and increases toward 3
      (since −1/n approaches 0 from below). Increasing.

  32. Determine the monotonicity of aₙ = n + 1/n.
      Solution: a₁ = 2, a₂ = 2.5, a₃ = 3.333, … increasing.
      Difference: a_{n+1} − aₙ = (n+1 + 1/(n+1)) − (n + 1/n) = 1 + 1/(n+1) −
      1/n = 1 + (n − (n+1))/(n(n+1)) = 1 − 1/(n(n+1)) > 0 for n ≥ 1 (since
      1/(n(n+1)) ≤ 1/2 < 1). Strictly increasing. (Diverges to +∞.)

  33. Show that aₙ = (1 + 1/n)^{n+1} is strictly decreasing.
      Solution: This is a standard result. Using the binomial theorem,
      (1 + 1/n)^{n+1} > (1 + 1/(n+1))^{n+2} for all n ≥ 1 (by the Bernoulli-
      type expansion). The sequence decreases toward e ≈ 2.71828… from above.
      (Numerically: (2)² = 4, (3/2)³ = 27/8 ≈ 3.375, (4/3)⁴ ≈ 3.160, (5/4)⁵
      ≈ 3.052, (6/5)⁶ ≈ 2.986, … approaching e ≈ 2.718 from above.)

  34. For the sequence aₙ = (−1)ⁿ/n, determine monotonicity and convergence.
      Solution: Not monotonic (sign alternates). But bounded: |aₙ| = 1/n ≤ 1.
      The sequence converges to 0 (since |aₙ| = 1/n → 0, and aₙ → 0 by the
      squeeze theorem). Not monotonic. The MCT does not apply, but convergence
      does hold (via absolute-value convergence).

  35. Show that aₙ = 1/n − 1/(n+1) is decreasing and find the sum of the
      related telescoping series Σ aₙ.
      Solution: aₙ = 1/(n(n+1)). a_{n+1} − aₙ = 1/((n+1)(n+2)) − 1/(n(n+1))
      = [n − (n+2)]/[n(n+1)(n+2)] = −2/[n(n+1)(n+2)] < 0. Strictly decreasing.
      The related series Σ 1/(n(n+1)) telescopes: partial sum S_N = Σ_{n=1}^N
      (1/n − 1/(n+1)) = 1 − 1/(N+1) → 1. So the series converges to 1. The
      partial sums S_N = 1 − 1/(N+1) are increasing toward 1 (bounded above
      by 1). ✓

  36. Show that the sequence of partial sums Sₙ = Σ_{k=1}^n 1/k² is increasing
      and bounded above by 2.
      Solution: Sₙ increases since each term 1/k² > 0. Bound: 1/k² ≤ 1/(k(k−1))
      = 1/(k−1) − 1/k for k ≥ 2, so Σ_{k=2}^n 1/k² ≤ Σ_{k=2}^n (1/(k−1) −
      1/k) = 1 − 1/n < 1. So Sₙ = 1 + Σ_{k=2}^n 1/k² ≤ 1 + (1 − 1/n) < 2.
      Bounded above by 2. By MCT, converges. (The limit is π²/6 ≈ 1.6449, the
      Basel problem.)

  37. Consider the sequence aₙ = (n + 1)/(2n). Determine monotonicity and limit.
      Solution: aₙ = (n+1)/(2n) = 1/2 + 1/(2n). As n increases, 1/(2n)
      decreases, so aₙ decreases toward 1/2. Strictly decreasing. Bounded
      below by 1/2. Limit = 1/2.

  38. Show that aₙ = (2n − 1)/(2n) is strictly increasing and converges to 1.
      Solution: aₙ = 1 − 1/(2n). As n increases, 1/(2n) decreases, so aₙ
      increases. Strictly increasing. Bounded above by 1. Limit = 1.

  39. Show that the sequence aₙ = ln(n)/n eventually decreases.
      Solution: Use the derivative test with f(x) = ln(x)/x.
      f′(x) = (1 − ln(x))/x². For x > e: 1 − ln(x) < 0, so f′(x) < 0. For
      integer n ≥ 3: 3 > e (since e ≈ 2.718), so f′(x) < 0 for x ≥ 3.
      Thus aₙ is eventually decreasing (for n ≥ 3). Bounded below by 0.
      Limit = 0. (Values: a₁ = 0, a₂ ≈ 0.347, a₃ ≈ 0.366, a₄ ≈ 0.347, a₅ ≈
      0.322, a₆ ≈ 0.299, …)

  40. Show that aₙ = n/(n² − 1) (for n ≥ 2) is decreasing.
      Solution: Derivative test: f(x) = x/(x² − 1). f′(x) = (x² − 1 − 2x²)/
      (x² − 1)² = (−x² − 1)/(x² − 1)² < 0 for x > 1. So f is decreasing for
      x > 1, hence aₙ is decreasing for n ≥ 2. Bounded below by 0.
      Limit = 0.

  41. Show that aₙ = 1/(n ln(n)) for n ≥ 2 is decreasing.
      Solution: ln(n) increases with n (for n ≥ 2, ln(n) ≥ ln 2 > 0), so
      n ln(n) increases, so 1/(n ln(n)) decreases. Strictly decreasing.
      Bounded below by 0. Limit = 0.

  42. Determine whether aₙ = 1 + (−1)ⁿ/n is monotonic.
      Solution: a₁ = 1 − 1 = 0, a₂ = 1 + 1/2 = 1.5, a₃ = 1 − 1/3 ≈ 0.667,
      a₄ = 1 + 1/4 = 1.25, a₅ = 1 − 1/5 = 0.8, a₆ = 1 + 1/6 ≈ 1.167, …
      The sequence oscillates around 1 with decreasing amplitude. NOT
      monotonic. Converges to 1 (oscillating convergence).

  43. Show that aₙ = e^{−n} is strictly decreasing.
      Solution: a_{n+1}/aₙ = e^{−(n+1)}/e^{−n} = e^{−1} < 1 (with positive
      terms). Strictly decreasing. Bounded below by 0. Limit = 0.

  44. Show that aₙ = √(n) − √(n − 1) is strictly decreasing (for n ≥ 1, with
      a₁ = 1 defined separately).
      Solution: For n ≥ 2, aₙ = √n − √(n−1) = 1/(√n + √(n−1)). As n increases,
      the denominator increases, so aₙ decreases. Strictly decreasing. Bounded
      below by 0. Limit = 0. (For n = 1, a₁ = 1 if defined as √1 − √0 = 1;
      the same formula holds.)

  45. Show that aₙ = 1/ln(n + 1) is bounded and decreasing, hence convergent.
      Solution: For n ≥ 1, ln(n+1) ≥ ln 2 > 0, so aₙ > 0. As n increases,
      ln(n+1) increases, so 1/ln(n+1) decreases. Strictly decreasing. Bounded
      below by 0. Limit: 1/ln(n+1) → 1/∞ = 0. By MCT, converges to 0. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Strictly increasing:  a_{n+1} > aₙ
    Nondecreasing:        a_{n+1} ≥ aₙ
    Strictly decreasing:  a_{n+1} < aₙ
    Nonincreasing:        a_{n+1} ≤ aₙ
    Constant:             a_{n+1} = aₙ
    Monotonic:            nondecreasing OR nonincreasing

  THREE TESTS FOR MONOTONICITY
    1. Difference:  compute a_{n+1} − aₙ; sign indicates direction.
    2. Ratio:       compute a_{n+1}/aₙ (requires aₙ > 0); compare to 1.
    3. Derivative:  define f(x) with f(n) = aₙ; check sign of f′(x).

  BOUNDEDNESS
    Bounded above:  ∃M: aₙ ≤ M for all n.
    Bounded below:  ∃m: aₙ ≥ m for all n.
    Bounded:        ∃K: |aₙ| ≤ K for all n.

  MONOTONE CONVERGENCE THEOREM
    Nondecreasing + bounded above  ⇒  convergent (limit = sup{aₙ}).
    Nonincreasing + bounded below  ⇒  convergent (limit = inf{aₙ}).
    Monotonic alone: NOT sufficient (aₙ = n diverges).
    Bounded alone:  NOT sufficient (aₙ = (−1)ⁿ diverges).

  EVENTUAL MONOTONICITY
    Monotonic after some index N; sufficient for convergence tests and
    series tests.

  RECURSIVE SEQUENCE CONVERGENCE PROCEDURE
    1. Find fixed point L = F(L) (candidate limit).
    2. Prove boundedness by induction (often relative to L).
    3. Prove monotonicity by induction (often using the bound).
    4. Apply MCT.
    5. Conclude L is the limit.

  SERIES TESTS USING MONOTONICITY
    - Integral Test (positive, decreasing f).
    - Alternating Series Test (bₙ decreasing to 0).
    - Ratio/Root Tests (positive terms, a_{n+1}/aₙ < 1 implies decreasing).
    - Comparison Tests (positive terms, partial sums increasing).
    - Partial sums of positive-term series: nondecreasing; MCT gives
      convergence iff bounded above.

  KEY EXAMPLES
    aₙ = n                →  strictly increasing, diverges to +∞
    aₙ = 1/n              →  strictly decreasing, converges to 0
    aₙ = 1 − 1/n          →  strictly increasing, converges to 1
    aₙ = 1 + 1/n          →  strictly decreasing, converges to 1
    aₙ = (−1)ⁿ            →  not monotonic, bounded, diverges by oscillation
    aₙ = 5                →  constant (both nondecreasing and nonincreasing),
                              converges to 5
    aₙ = n/(n+1)          →  strictly increasing, converges to 1
    aₙ = 2ⁿ               →  strictly increasing (ratio 2 > 1), diverges to +∞
    aₙ = (1/2)ⁿ           →  strictly decreasing (ratio 1/2 < 1), converges
                              to 0
    aₙ = n²/2ⁿ            →  eventually decreasing (ratio < 1 for n ≥ 4),
                              converges to 0
    aₙ = ln(n)/n          →  eventually decreasing (for n ≥ 3), converges to 0
    aₙ = (1 + 1/n)ⁿ       →  strictly increasing, bounded above, converges to e
    aₙ = (1 + 1/n)^{n+1}  →  strictly decreasing, bounded below, converges to e
    a₁ = √2, a_{n+1} = √(2 + aₙ)  →  strictly increasing, bounded above by 2,
                                        converges to 2

  COMMON MISTAKES
    - Monotonic alone does not imply convergence (aₙ = n)
    - Bounded alone does not imply convergence (aₙ = (−1)ⁿ)
    - Ratio test requires positive terms
    - Confusing strict vs. weak monotonicity
    - Forgetting "in the right direction" of boundedness
    - Checking only a few terms to conclude monotonicity
    - Misusing derivative test on discontinuous extensions
    - Confusing eventual vs. global monotonicity
    - Misidentifying the limit (sup for increasing, inf for decreasing)
    - Applying MCT to non-monotonic sequences
    - Treating constant sequences as "not monotonic"
    - Forgetting the +1 in n+1 when computing differences
    - Not verifying consistency across all n (sign changes at some n break
      monotonicity)
    - Misusing ratio test comparison (= 1 case)
    - Confusing monotonic sequences with monotonic functions
    - Ignoring the direction of boundedness in the MCT
    - Not checking both hypotheses (monotonicity + boundedness) in proofs

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A monotonic sequence consistently moves in one direction as n increases: it
either keeps increasing (a_{n+1} ≥ aₙ) or keeps decreasing (a_{n+1} ≤ aₙ), with
the strict versions (>, <) excluding plateaus and repetitions. The four
monotonicity types strictly increasing, nondecreasing, strictly decreasing,
nonincreasing are tested by three practical methods: the difference test
(a_{n+1} − aₙ), the ratio test (a_{n+1}/aₙ for positive terms), and the
derivative test (via a continuous extension f(x)). The Monotone Convergence
Theorem then turns monotonicity plus boundedness (in the correct direction)
into a convergence proof: increasing + bounded above ⇒ convergent;
decreasing + bounded below ⇒ convergent.

The five operational truths:

  1. MONOTONIC MEANS "ONE DIRECTION ONLY."
     A monotonic sequence does not reverse direction: it either keeps rising
     or keeps falling (with equality allowed in the weak sense). The strict
     versions (a_{n+1} > aₙ or a_{n+1} < aₙ) forbid equality; the weak
     versions (≥ or ≤) allow it. A constant sequence is weakly monotonic in
     BOTH directions (it is both nondecreasing and nonincreasing).

  2. THREE TESTS FOR MONOTONICITY.
     The DIFFERENCE test computes a_{n+1} − aₙ and reads the sign: positive →
     increasing, negative → decreasing, zero → constant. The RATIO test
     computes a_{n+1}/aₙ for positive terms and compares to 1: > 1 → increasing,
     < 1 → decreasing. The DERIVATIVE test defines f(x) with f(n) = aₙ and
     checks the sign of f′: f′ > 0 → increasing, f′ < 0 → decreasing. Each
     method has strengths and pitfalls; choosing the right one depends on the
     formula (difference for polynomial/rational, ratio for exponential/
     factorial, derivative for complicated continuous extensions).

  3. BOUNDEDNESS IS THE MISSING INGREDIENT FOR CONVERGENCE.
     Monotonicity alone does not guarantee convergence (aₙ = n is increasing
     but diverges). Boundedness alone does not guarantee convergence
     (aₙ = (−1)ⁿ is bounded but diverges by oscillation). The Monotone
     Convergence Theorem requires BOTH, and specifically:
       Nondecreasing + bounded above ⇒ convergent (limit = sup).
       Nonincreasing + bounded below ⇒ convergent (limit = inf).
     The "in the right direction" of boundedness matters: increasing sequences
     need a ceiling, decreasing sequences need a floor.

  4. EVENTUAL MONOTONICITY SUFFICES FOR CONVERGENCE.
     A sequence may be monotonic only after some index N (eventual
     monotonicity). Since convergence depends only on the tail of the sequence
     (finitely many initial terms don't affect convergence), eventual
     monotonicity plus boundedness (for the tail) suffices to prove
     convergence. Many calculus sequences are eventually monotonic rather than
     globally monotonic.

  5. THE MCT IS THE ENGINE BEHIND SERIES TESTS AND ITERATIVE METHODS.
     In infinite series, the partial sums of a positive-term series form a
     nondecreasing sequence; convergence holds iff they are bounded above
     (MCT). The Integral Test, Alternating Series Test, Comparison Tests,
     and Ratio/Root Tests all rely on monotonicity properties of the terms or
     partial sums. In numerical analysis, the MCT proves convergence of
     fixed-point iterations, Newton's method (under conditions), and the
     definition of e as the limit of the monotonic sequences (1 + 1/n)ⁿ
     (increasing, bounded above) and (1 + 1/n)^{n+1} (decreasing, bounded
     below).

The connection to completeness. The Monotone Convergence Theorem is a
sequence-level statement of the completeness of the real numbers: every
nonempty set of reals bounded above has a least upper bound (supremum). The
MCT is logically equivalent to the least-upper-bound property (together with
the Archimedean property of ℝ), and it is the engine behind existence theorems
in real analysis, fixed-point theory, and the theory of series. Without
completeness (for example, in ℚ), the MCT fails: the sequence 1, 1.4, 1.41,
1.414, … of decimal truncations of √2 is increasing and bounded above by 2,
but has no rational limit.

The connection to calculus. In Calculus 2, sequences are the bridge between
functions and series. The monotone convergence of sequences of partial sums
is what makes positive-term series converge (when their sums are finite), and
the monotone behavior of alternating terms (decreasing magnitude toward 0) is
what makes alternating series converge (Leibniz test). The MCT is the
theoretical foundation for the convergence tests, and the three monotonicity
tests (difference, ratio, derivative) are practical tools for verifying the
monotonicity hypotheses.

The practical takeaway: when you encounter a sequence {aₙ} in Calculus 2,
the standard procedure is:
  (1) Determine monotonicity (difference, ratio, or derivative test).
  (2) Determine boundedness (upper bound for increasing, lower bound for
      decreasing).
  (3) Apply the MCT if both hold.
  (4) Find the limit (typically by direct evaluation, fixed point for
      recursive sequences, or known standard results).

But remember: monotonicity alone is NOT enough, and boundedness alone is NOT
enough the COMBINATION is what guarantees convergence. This distinction,
between monotonic alone (aₙ = n diverges) and monotonic-plus-bounded
(aₙ = 1 − 1/n converges), is one of the fundamental ideas to master before
moving into infinite series and convergence tests.

Master the definitions, the tests, the MCT, and the applications, and
monotonic sequences become a powerful tool for analyzing convergence
existence of limits, convergence of iterative algorithms, and the theory of
series. The Monotone Convergence Theorem is the bridge between the algebraic
properties of sequences and the analytic property of convergence, and it is
one of the most-used theorems in all of calculus.
  `,
  examples: [
    "aₙ = 3n + 2 → strictly increasing (aₙ₊₁ - aₙ = 3 > 0)",
    "aₙ = 1/n → strictly decreasing (aₙ₊₁ - aₙ = -1/(n(n+1)) < 0)",
    "aₙ = n/(n + 1) → strictly increasing, converges to 1",
    "aₙ = n → increasing but unbounded, diverges to ∞",
    "aₙ = 1 - 1/n → increasing, bounded above by 1, converges to 1",
    "aₙ = 1 + 1/n → decreasing, bounded below by 1, converges to 1",
    "aₙ = (-1)ⁿ → not monotonic, bounded, diverges by oscillation",
    "aₙ = 5 → constant, both nondecreasing and nonincreasing, converges to 5",
    "Monotone Convergence Theorem: Bounded + Monotonic → Convergent",
    "aₙ = 2ⁿ → strictly increasing (ratio 2 > 1), unbounded, diverges",
    "aₙ = (1/2)ⁿ → strictly decreasing (ratio 1/2 < 1), bounded below by 0, converges to 0",
    "aₙ = n/(n² + 1) → strictly decreasing for n ≥ 1 (derivative test), bounded below by 0, converges to 0",
    "aₙ = n²/2ⁿ → eventually strictly decreasing (ratio < 1 for n ≥ 4), converges to 0",
    "aₙ = ln(n)/n → eventually strictly decreasing (for n ≥ 3), converges to 0",
    "aₙ = (1 + 1/n)ⁿ → strictly increasing, bounded above, converges to e",
    "aₙ = (1 + 1/n)^{n+1} → strictly decreasing, bounded below, converges to e",
    "a₁ = √2, a_{n+1} = √(2 + aₙ) → strictly increasing, bounded above by 2, converges to 2",
    "a₁ = 1, a_{n+1} = (aₙ + 2)/2 → strictly increasing, bounded above by 2, converges to 2",
    "a₁ = 1, a_{n+1} = √(1 + aₙ) → strictly increasing, bounded above by golden ratio φ, converges to φ",
    "aₙ = 3n + 2 → difference test: a_{n+1} - aₙ = 3 > 0 → strictly increasing",
    "aₙ = 1/n → difference test: -1/(n(n+1)) < 0 → strictly decreasing",
    "aₙ = n/(n+1) → difference test: 1/((n+1)(n+2)) > 0 → strictly increasing",
    "aₙ = n² - 4n → not monotonic globally (a₁ = -3, a₂ = -4 decreasing, then increasing); eventually increasing for n ≥ 2",
    "aₙ = (1/2)ⁿ → ratio test: a_{n+1}/aₙ = 1/2 < 1 → strictly decreasing",
    "aₙ = 2ⁿ → ratio test: a_{n+1}/aₙ = 2 > 1 → strictly increasing",
    "aₙ = n! → ratio test: (n+1) > 1 → strictly increasing",
    "aₙ = n!/2ⁿ → ratio test: (n+1)/2 > 1 for n ≥ 2 → increasing for n ≥ 2",
    "aₙ = n²/2ⁿ → ratio test: (n+1)²/(2n²) < 1 for n ≥ 4 → eventually decreasing",
    "aₙ = arctan(1/n) → derivative test: f'(x) = -1/(x²+1) < 0 → strictly decreasing",
    "aₙ = n e^(-n) → derivative test: f'(x) = e^(-x)(1-x) < 0 for x > 1 → decreasing for n ≥ 2",
    "aₙ = n/(n²+4) → derivative test: f'(x) = (4 - x²)/(x²+4)² → increasing for x < 2, decreasing for x > 2",
    "aₙ = 1/((n-3)² + 1) → peak at n = 3, eventually decreasing for n ≥ 3",
    "Monotone Subsequence Lemma: every sequence has a monotone subsequence",
    "Bolzano-Weierstrass: every bounded sequence has a convergent subsequence (which can be chosen monotonic)",
    "Partial sums of positive-term series form a nondecreasing sequence",
    "MCT applied to partial sums: convergence iff partial sums bounded above",
    "Integral Test uses monotonicity (decreasing) of f",
    "Alternating Series Test uses bₙ decreasing to 0",
    "Ratio Test relates to a_{n+1}/aₙ < 1 for decreasing sequence",
    "Fixed-point iteration x_{n+1} = g(xₙ) converges under contraction conditions (MCT-based)",
    "Newton's method converges monotonically for convex f with appropriate start",
    "e defined as limit of (1 + 1/n)ⁿ (increasing, bounded above by 3)",
    "e defined as limit of (1 + 1/n)^{n+1} (decreasing, bounded below by e)",
    "Basel problem: partial sums of 1/n² increase toward π²/6 ≈ 1.6449",
    "Telescoping series: partial sums of (1/n - 1/(n+1)) increase toward 1",
    "Warning: monotonic alone does NOT imply convergence (aₙ = n diverges)",
    "Warning: bounded alone does NOT imply convergence (aₙ = (-1)ⁿ diverges)",
    "Warning: ratio test requires positive terms",
    "Warning: strict monotonic ≠ weak monotonic (constant is weakly monotonic, not strictly)",
    "Warning: MCT requires boundedness in the RIGHT direction (increasing needs ceiling; decreasing needs floor)",
    "Warning: checking only a few terms is not sufficient to prove monotonicity",
    "Warning: derivative test requires continuous differentiable extension",
    "Warning: eventual monotonicity ≠ global monotonicity",
    "Warning: derivative test is sufficient, not necessary (sampled sequence may be monotonic even if extension isn't)",
    "Warning: the limit of increasing bounded sequence is the supremum, not necessarily the maximum",
    "Warning: apply MCT only to monotonic sequences (monotonicity is a hypothesis)",
    "Warning: constant sequence IS monotonic (weakly) both nondecreasing and nonincreasing",
    "Warning: don't forget the +1 when computing a_{n+1} - aₙ (e.g., a_{n+1} of 3n+2 is 3n+5, not 3n+2)",
    "Warning: sign change at even ONE n breaks global monotonicity",
    "Warning: ratio test comparison = 1 is the ambiguous case",
    "Warning: monotonic sequences vs. monotonic functions related but distinct",
    "Warning: MCT proofs must verify BOTH monotonicity AND boundedness",
    "Warning: a_{n+1} ≥ aₙ is nondecreasing, not strictly increasing (equality allowed)",
    "Warning: a constant sequence converges (to the constant) but is not strictly monotonic",
    "Warning: partial sums of alternating series are not monotonic (they oscillate)",
    "Warning: the Alternating Series Test requires bₙ eventually decreasing to 0, not just bₙ → 0",
    "Warning: recursive sequence convergence requires proving both boundedness and monotonicity by induction",
  ],
};

export default topic;