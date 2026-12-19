// filename: Sequences.ts

const topic = {
  id: "sequences",
  title: "Sequences",
  summary:
    "An expanded, self-contained guide to sequences in calculus. It develops the definition of a sequence as a function from the positive integers, the notation and terms, explicit and recursive formulas, finite and infinite sequences, arithmetic and geometric sequences (with formulas for the nth term and sums), increasing/decreasing/nondecreasing/nonincreasing and monotonic sequences, boundedness (above, below, bounded), convergence and divergence, the precise ε–N definition of limit, limit laws, the Squeeze Theorem, important standard limits (1/n, 1/nᵖ, rⁿ, n^{1/n}, (1 + 1/n)ⁿ → e, xⁿ/n! → 0, ln(n)/n → 0), the Monotone Convergence Theorem, subsequences and the Bolzano-Weierstrass theorem, the algebra of sequences, worked examples for every pattern, the distinction between sequences and series, the connection to infinite series and power series, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A sequence is an ordered list of numbers that follows a particular pattern or
rule. Sequences are foundational in calculus because they lead directly to
limits of sequences, infinite series, power series, Taylor and Maclaurin
series, and approximation. The central question of the topic is: WHAT HAPPENS
TO THE TERMS aₙ AS n BECOMES ARBITRARILY LARGE?

This guide develops the definition, the notation, the standard families
(arithmetic, geometric), the monotonicity and boundedness properties, the
convergence and divergence classification, the limit laws and standard
limits, the Monotone Convergence Theorem, subsequences, the distinction
between sequences and series, the applications, the common mistakes, and a
practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

0. PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the real number line and the notion of a function f: X → Y;
  - the set of positive integers ℕ = {1, 2, 3, …};
  - the basic function notation f(n) and the subscript notation aₙ;
  - the absolute value |a| and the meaning of |a − L| < ε (distance less
    than ε);
  - the basic algebra of inequalities: adding, subtracting, multiplying by
    positive quantities, and taking reciprocals (which reverses the
    inequality);
  - the powers nᵖ, exponential functions rⁿ, factorials n!, and logarithms
    ln(n);
  - the notion of a limit of a sequence: the formal meaning (Section 14) and
    the informal meaning ("terms get arbitrarily close to L as n grows");
  - the geometric series formula Σ rⁿ = 1/(1 − r) for |r| < 1 (for the sum of
    terms of a geometric sequence);
  - the Squeeze Theorem (for sequences and for functions);
  - the derivative and its connection to the behavior of functions (used for
    the "calculus test" of sequence monotonicity and for certain limits).

The most important prerequisite is the idea of a limit: "as n grows, do the
terms get arbitrarily close to a finite value L?" Everything else in the
topic is a refinement, a computation, or a theorem built on that single idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A SEQUENCE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence can be thought of as a function whose domain is the positive
integers (or a subset thereof):

  a: ℕ → ℝ,  a(n) = aₙ.

Instead of writing a(1), a(2), a(3), …, we normally write

  a₁, a₂, a₃, …, aₙ, …

where aₙ is the n-th term of the sequence.

EXAMPLES

  2, 4, 6, 8, 10, …            aₙ = 2n
  1, 1/2, 1/3, 1/4, …           aₙ = 1/n
  1, 4, 9, 16, 25, …            aₙ = n²
  1, −1, 1, −1, 1, −1, …        aₙ = (−1)ⁿ
  2, 6, 18, 54, 162, …          aₙ = 2 · 3ⁿ⁻¹
  1, 1, 2, 3, 5, 8, 13, 21, …   aₙ = aₙ₋₁ + aₙ₋₂  (Fibonacci)

THE ORDER MATTERS

  Unlike a set (where {1, 2, 3} = {3, 2, 1}), a sequence is ORDERED: the
  sequence 1, 2, 3, 4, … is different from 4, 3, 2, 1, …. The position of
  each term matters, and aₙ refers specifically to the term at position n.

THE DOMAIN

  A sequence's domain is the positive integers ℕ (sometimes starting at
  n = 0 or another index; the convention varies). The function a: ℕ → ℝ
  assigns a real number to each positive integer.

TERMINOLOGY

  - aₙ is called the n-th TERM of the sequence.
  - a₁ is the FIRST term.
  - The sequence itself is denoted {aₙ}, (aₙ), or simply by listing the terms
    separated by commas.
  - Some authors distinguish "sequence" (the list) from "series" (the sum);
    this distinction is crucial (Section 28).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. TERMS OF A SEQUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each individual number in a sequence is called a TERM.

EXAMPLE
  3, 6, 9, 12, 15, …
    a₁ = 3, a₂ = 6, a₃ = 9, a₄ = 12, a₅ = 15.

The general term is aₙ = 3n.

WHY THE GENERAL TERM MATTERS

  The notation aₙ allows us to describe ANY term without listing the entire
  sequence. For example, with aₙ = 3n:

    a₁₀₀ = 3(100) = 300.
    a₁₀₀₀ = 3(1000) = 3000.

  The "nth term" is the key object: once you have a formula for aₙ in terms
  of n, you know the entire sequence.

THE INDEX RANGE

  In many calculus textbooks, sequences are indexed starting at n = 1:
    a₁, a₂, a₃, …
  Some start at n = 0 (especially power series): a₀, a₁, a₂, …
  Some start at n = 2 or other integers (when the formula would be undefined
  at n = 1, e.g., ln(n) or 1/(n − 1)).
  The convergence behavior depends only on the TAIL of the sequence (the
  terms for large n), so the starting index rarely matters for limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FINITE AND INFINITE SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FINITE SEQUENCE

  A finite sequence has a definite LAST term.

  Example: 2, 4, 6, 8, 10.
    There are exactly five terms. The sequence ends at a₅ = 10.

  A finite sequence can be described as a function from {1, 2, …, N} to ℝ.

INFINITE SEQUENCE

  An infinite sequence continues indefinitely (has no last term).

  Example: 2, 4, 6, 8, 10, …
    The dots (…) indicate that the sequence continues forever.

  An infinite sequence is a function from ℕ = {1, 2, 3, …} to ℝ.

THE ROLE OF INFINITE SEQUENCES IN CALCULUS

  In Calculus 2, INFINITE sequences are the focus. The central question is
  about the behavior of aₙ as n → ∞ (as n grows arbitrarily large). Finite
  sequences (lists of finite length) are important for sum formulas but do
  not have a "limit at infinity" in the same sense.

  The infinite sequence {aₙ} converges to L if the terms approach L as n →
  ∞, and diverges otherwise. This is the central notion of the topic
  (Sections 13 through 19).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. EXPLICIT FORMULA FOR A SEQUENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An EXPLICIT formula directly gives the n-th term as a function of n:

  aₙ = f(n).

No previous terms are needed you substitute n into the formula and get aₙ.

EXAMPLE
  aₙ = 2n + 1.
    a₁ = 2(1) + 1 = 3
    a₂ = 2(2) + 1 = 5
    a₃ = 2(3) + 1 = 7
    a₄ = 2(4) + 1 = 9
    …
  The sequence is 3, 5, 7, 9, …

MORE EXAMPLES

  aₙ = n²:           1, 4, 9, 16, 25, …
  aₙ = 1/n:          1, 1/2, 1/3, 1/4, …
  aₙ = 3n − 1:       2, 5, 8, 11, …
  aₙ = 2ⁿ:           2, 4, 8, 16, …
  aₙ = n/(n + 1):    1/2, 2/3, 3/4, 4/5, …
  aₙ = (−1)ⁿ:        −1, 1, −1, 1, …
  aₙ = 1/n!:         1, 1/2, 1/6, 1/24, …
  aₙ = sin(nπ/2):    1, 0, −1, 0, 1, 0, −1, 0, …

ADVANTAGES OF EXPLICIT FORMULAS

  - Direct evaluation: a₁₀₀ is just f(100), no recursion needed.
  - Limits are easier to compute (apply the limit to f(n)).
  - Monotonicity can be tested directly (compare f(n+1) and f(n), or use the
    derivative of the continuous extension).

DISADVANTAGES

  - Some sequences (like the Fibonacci sequence) are naturally defined
    recursively and have no simple explicit formula (though the Fibonacci
    sequence does have the Binet formula).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. RECURSIVE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A RECURSIVE formula defines each term using ONE OR MORE PREVIOUS TERMS.

THE BASIC STRUCTURE

  A recursive sequence requires:
    - one or more INITIAL conditions (e.g., a₁ = 2), and
    - a RECURRENCE RELATION relating aₙ to previous terms (e.g., aₙ = aₙ₋₁ + 3).

EXAMPLE
  a₁ = 2 and aₙ = aₙ₋₁ + 3.
    a₁ = 2
    a₂ = 2 + 3 = 5
    a₃ = 5 + 3 = 8
    a₄ = 8 + 3 = 11
    …
  The sequence is 2, 5, 8, 11, …

  (This is arithmetic with a₁ = 2 and d = 3. The explicit formula is
  aₙ = 2 + 3(n − 1) = 3n − 1.)

TWO-TERM RECURSIONS
  Some sequences need two previous terms.

  Fibonacci sequence: a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ + aₙ₋₂ for n ≥ 3.
    1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …

  Pell numbers: a₁ = 0, a₂ = 1, aₙ = 2aₙ₋₁ + aₙ₋₂.

OTHER EXAMPLES

  a₁ = 3, aₙ = 2aₙ₋₁:   3, 6, 12, 24, … (geometric, ratio 2)
  a₁ = 1, aₙ = 1 + 1/aₙ₋₁: 1, 2, 3/2, 5/3, 8/5, … (convergents to φ,
                            the golden ratio)
  a₁ = √2, aₙ₊₁ = √(2 + aₙ): √2, √(2 + √2), … → 2 (nested radical)

WHY RECURSIVE FORMULAS MATTER

  - Some sequences arise naturally from recurrence relations (Fibonacci,
    factorials aₙ = n · aₙ₋₁, compound interest).
  - Convergence of recursive sequences is a major application of the
    Monotone Convergence Theorem (Section 24).
  - Solving the recurrence (finding a closed-form or explicit formula) is
    itself a major topic (generating functions, characteristic equations).

CONVERGENCE OF RECURSIVE SEQUENCES

  If aₙ → L and the recurrence is continuous, then L satisfies L = F(L)
  the FIXED-POINT equation. This gives a candidate limit; proving that it
  is achieved requires the Monotone Convergence Theorem (proving monotonicity
  and boundedness) or a contraction argument.

  Example: a₁ = 1, aₙ₊₁ = (aₙ + 2)/2.
    Fixed point: L = (L + 2)/2 → 2L = L + 2 → L = 2.
    Monotonicity: a₁ = 1 < a₂ = 3/2 < a₃ = 7/4 < … (increasing).
    Boundedness: aₙ < 2 by induction (a₁ = 1 < 2; if aₙ < 2, then
    aₙ₊₁ = (aₙ + 2)/2 < 2).
    By MCT: converges to 2. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ARITHMETIC SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. An ARITHMETIC SEQUENCE has a CONSTANT DIFFERENCE between
consecutive terms:

  aₙ₊₁ − aₙ = d  (for every n),

where d is called the COMMON DIFFERENCE.

EXAMPLE
  5, 8, 11, 14, 17, …
    d = 8 − 5 = 11 − 8 = 14 − 11 = 3.
    Common difference d = 3.

THE FORMULA FOR THE n-TH TERM

  aₙ = a₁ + (n − 1)d.

DERIVATION
  Starting from a₁:
    a₂ = a₁ + d
    a₃ = a₂ + d = a₁ + 2d
    a₄ = a₃ + d = a₁ + 3d
    …
    aₙ = a₁ + (n − 1)d  (by induction). ∎

EXAMPLE
  a₁ = 5, d = 3:
    aₙ = 5 + 3(n − 1) = 5 + 3n − 3 = 3n + 2.

  Check: a₁ = 3(1) + 2 = 5 ✓; a₂ = 3(2) + 2 = 8 ✓; a₃ = 3(3) + 2 = 11 ✓.

THE SUM OF THE FIRST N TERMS (arithmetic series)

  S_N = a₁ + a₂ + ⋯ + a_N = (N/2)(a₁ + a_N) = (N/2)(2a₁ + (N − 1)d).

  (This is the "arithmetic series" formula; it relates sequences to series.)

CONVERGENCE

  An arithmetic sequence with d ≠ 0 DIVERGES (to +∞ if d > 0, to −∞ if d < 0).
  If d = 0, the sequence is constant and converges to a₁.

  So arithmetic sequences (with nonzero difference) never converge they
  either grow without bound or shrink without bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. GEOMETRIC SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A GEOMETRIC SEQUENCE has a CONSTANT RATIO between consecutive
terms:

  aₙ₊₁/aₙ = r  (for every n with aₙ ≠ 0),

where r is called the COMMON RATIO.

EXAMPLE
  2, 6, 18, 54, 162, …
    r = 6/2 = 18/6 = 54/18 = 3.
    Common ratio r = 3.

THE FORMULA FOR THE n-TH TERM

  aₙ = a₁ · rⁿ⁻¹.

DERIVATION
    a₂ = a₁ r
    a₃ = a₂ r = a₁ r²
    a₄ = a₃ r = a₁ r³
    …
    aₙ = a₁ rⁿ⁻¹. ∎

EXAMPLE
  a₁ = 2, r = 3:
    aₙ = 2 · 3ⁿ⁻¹.
    a₄ = 2 · 3³ = 2 · 27 = 54. ✓
    a₅ = 2 · 3⁴ = 2 · 81 = 162. ✓

THE SUM OF THE FIRST N TERMS (geometric series)

  S_N = a₁ + a₁ r + a₁ r² + ⋯ + a₁ r^{N−1} = a₁ · (1 − r^N)/(1 − r),  r ≠ 1.

  For r = 1: S_N = N a₁.

  The INFINITE geometric series Σ_{n=0}^∞ rⁿ converges to 1/(1 − r) when
  |r| < 1, and diverges when |r| ≥ 1.

CONVERGENCE OF A GEOMETRIC SEQUENCE

  The sequence aₙ = a₁ rⁿ⁻¹ converges iff |r| < 1 (to 0) or r = 1 (constant
  a₁, converges to a₁). For |r| > 1, |r| = −1 (oscillating), the sequence
  diverges.

  - |r| < 1: aₙ → 0 (converges).
  - r = 1: aₙ = a₁ (constant, converges to a₁).
  - |r| > 1: aₙ → ±∞ (diverges).
  - r = −1: aₙ alternates between a₁ and −a₁ (diverges by oscillation).

KEY POINT exponential decay vs. growth

  For |r| < 1: the sequence DECAYS to 0 (converges).
  For |r| > 1: the sequence GROWS (or oscillates with growing amplitude,
  if r < 0) without bound (diverges).

  The convergence depends entirely on |r|, not on a₁ (unless a₁ = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INCREASING, DECREASING, AND MONOTONIC SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITIONS

  STRICTLY INCREASING:   aₙ₊₁ > aₙ for all n.
  NONDECREASING:         aₙ₊₁ ≥ aₙ for all n.
  STRICTLY DECREASING:   aₙ₊₁ < aₙ for all n.
  NONINCREASING:         aₙ₊₁ ≤ aₙ for all n.
  MONOTONIC:             either nondecreasing or nonincreasing.

EXAMPLES

  1, 2, 3, 4, 5, …          strictly increasing (aₙ = n)
  1, 1, 2, 2, 3, 3, …       nondecreasing (has repeats)
  10, 8, 6, 4, 2, …         strictly decreasing
  1, 1/2, 1/3, 1/4, …       strictly decreasing
  5, 5, 5, 5, …             constant (both nondecreasing and nonincreasing)
  1, 2, 3, 2, 4, 5, …       NOT monotonic (direction changes)

TESTS FOR MONOTONICITY

  1. DIFFERENCE TEST: compute aₙ₊₁ − aₙ. If consistently positive → increasing;
     negative → decreasing; zero → constant.
  2. RATIO TEST (for positive terms): compute aₙ₊₁/aₙ. > 1 → increasing;
     < 1 → decreasing; = 1 → constant.
  3. DERIVATIVE TEST: define f(x) = a(x) with f(n) = aₙ, compute f′(x).
     Sign of f′ determines monotonicity for large x.

EXAMPLE difference test
  aₙ = 3n + 2.
    aₙ₊₁ − aₙ = [3(n + 1) + 2] − (3n + 2) = 3 > 0.
    Strictly increasing. ✓

EXAMPLE ratio test
  aₙ = 2ⁿ.
    aₙ₊₁/aₙ = 2^{n+1}/2ⁿ = 2 > 1.
    Strictly increasing. ✓

EXAMPLE derivative test
  aₙ = n/(n² + 1).
    f(x) = x/(x² + 1). f′(x) = (1 − x²)/(x² + 1)².
    f′(x) < 0 for x > 1 → decreasing for n ≥ 2.

THE ROLE OF MONOTONICITY

  Monotonicity alone does not guarantee convergence (aₙ = n is increasing but
  diverges). However, combined with boundedness, it guarantees convergence
  via the Monotone Convergence Theorem (Section 24).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. BOUNDED SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITIONS

  BOUNDED ABOVE: there exists a number M such that aₙ ≤ M for every n.
  (M is an UPPER BOUND.)

  BOUNDED BELOW: there exists a number m such that aₙ ≥ m for every n.
  (m is a LOWER BOUND.)

  BOUNDED: bounded above AND bounded below, i.e., there exists K > 0 such
  that |aₙ| ≤ K for every n.

EXAMPLES

  aₙ = 1/n:            bounded (0 < aₙ ≤ 1; M = 1, m = 0).
  aₙ = n:              unbounded above, bounded below (by 1).
  aₙ = 1 − 1/n:        bounded (0 ≤ aₙ < 1; M = 1, m = 0).
  aₙ = (−1)ⁿ:          bounded (|aₙ| = 1), but divergent (oscillates).
  aₙ = n²:             unbounded above.
  aₙ = −n:             bounded above (by −1), unbounded below.
  aₙ = 2 − 1/n:        bounded (1 < aₙ ≤ 2; M = 2, m = 1).

UPPER AND LOWER BOUNDS

  An upper bound M is any number ≥ every term. There are infinitely many
  upper bounds; the SMALLEST one is the SUPREMUM (least upper bound). A
  supremum may or may not be attained by the sequence.
  Similarly, the infimum (greatest lower bound) is the largest lower bound.

  For aₙ = 1 − 1/n: sup = 1 (not attained; the terms approach 1 from below);
  inf = 0 (attained at n = 1).

  For aₙ = 1/n: sup = 1 (attained at n = 1); inf = 0 (not attained; terms
  approach 0 from above).

BOUNDEDNESS AND CONVERGENCE

  - Every convergent sequence is bounded.
  - The converse is false: aₙ = (−1)ⁿ is bounded but divergent.
  - Boundedness alone is insufficient for convergence; it requires additional
    structure (like monotonicity) see the Monotone Convergence Theorem
    (Section 24).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. MONOTONIC SEQUENCES DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A MONOTONIC sequence consistently moves in one direction:

  MONOTONICALLY INCREASING (weak sense):
    a₁ ≤ a₂ ≤ a₃ ≤ ⋯

  MONOTONICALLY DECREASING (weak sense):
    a₁ ≥ a₂ ≥ a₃ ≥ ⋯

  STRICTLY MONOTONIC: replace ≤ by < (increasing) or ≥ by > (decreasing).

EXAMPLE
  aₙ = 1/n: 1, 1/2, 1/3, 1/4, …
    Decreasing: 1 > 1/2 > 1/3 > 1/4 > ⋯
    Strictly decreasing. ✓

  aₙ = 1 − 1/n: 0, 1/2, 2/3, 3/4, …
    Increasing: 0 < 1/2 < 2/3 < 3/4 < ⋯
    Strictly increasing. ✓

THE IMPORTANCE OF MONOTONICITY

  Monotonicity + boundedness (in the correct direction) guarantees
  convergence via the Monotone Convergence Theorem:
    - Increasing + bounded above → convergent.
    - Decreasing + bounded below → convergent.

  This is why monotonicity is one of the most useful properties in sequence
  analysis: it turns a convergence question into a boundedness question.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. CONVERGENCE OF A SEQUENCE THE CENTRAL IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence a₁, a₂, a₃, … CONVERGES TO L if the terms get arbitrarily close to
L as n becomes arbitrarily large. We write

  lim_{n→∞} aₙ = L

(or "aₙ → L as n → ∞", or "the sequence converges to L").

INFORMAL MEANING

  "The sequence converges to L" means: for any tolerance ε > 0 (no matter how
  small), there is a starting index N such that for all n > N, the distance
  |aₙ − L| is less than ε. The terms eventually all lie within ε of L.

  Equivalently: as n grows, the terms get arbitrarily close to L, and stay
  close.

EXAMPLE
  aₙ = 1/n: 1, 1/2, 1/3, 1/4, 1/5, …
    As n → ∞: 1/n → 0.
    Therefore lim_{n→∞} 1/n = 0, and the sequence converges to 0.

  More terms: 1/1000 = 0.001, 1/1000000 = 0.000001, 1/10⁹ = 10⁻⁹, …
  The terms get closer and closer to 0 (but never equal 0), and for any
  tolerance ε, the terms for large n are less than ε from 0.

THE UNIQUE LIMIT

  If a sequence converges, its limit is UNIQUE. A sequence cannot converge
  to two different numbers (this follows from the triangle inequality:
  if aₙ → L and aₙ → M, then |L − M| ≤ |L − aₙ| + |aₙ − M| → 0, so L = M).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WHAT DOES n → ∞ MEAN?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"Infinity" is NOT a number. The expression

  n → ∞

means n becomes ARBITRARILY LARGE (n increases without bound). It does not
mean "n equals infinity" (there is no such number); it describes a PROCESS
(n growing beyond any fixed threshold).

EXAMPLE
  aₙ = 1/n.

  As n takes values 1, 10, 100, 1000, 10⁶, …:
    1/1 = 1
    1/10 = 0.1
    1/100 = 0.01
    1/1000 = 0.001
    1/10⁶ = 0.000001
    …

  The terms become progressively closer to 0. "lim_{n→∞} 1/n = 0" summarizes
  this: no matter how close to 0 you want the terms to be (say within 10⁻⁹),
  there is a threshold N beyond which all terms are that close (here N =
  10⁹ works: for n > 10⁹, 1/n < 10⁻⁹).

THE INFORMAL vs. FORMAL STATEMENT

  INFORMAL: "n → ∞" means "n grows without bound."
  FORMAL (ε–N definition, Section 14): For every ε > 0, there exists N such
  that for all n > N, |aₙ − L| < ε. This makes precise what "the terms
  approach L" means.

  The formal definition is what makes convergence a rigorous mathematical
  concept. It is not needed to COMPUTE limits (the limit laws and standard
  limits are enough), but it is essential for PROVING theorems about limits
  and for understanding what convergence really means.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DIVERGENT SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence DIVERGES if it does not converge to a finite number. There are
several modes of divergence:

  1. DIVERGENCE TO +∞: aₙ → +∞ (terms grow without bound above).
     Example: aₙ = n = 1, 2, 3, 4, …
     Example: aₙ = n² = 1, 4, 9, 16, …
     Example: aₙ = 2ⁿ = 2, 4, 8, 16, …
     Example: aₙ = ln(n) = 0, ln 2, ln 3, … → +∞.

  2. DIVERGENCE TO −∞: aₙ → −∞ (terms grow without bound below).
     Example: aₙ = −n = −1, −2, −3, …
     Example: aₙ = −n².

  3. DIVERGENCE BY OSCILLATION (no single limit, no divergence to ±∞):
     Example: aₙ = (−1)ⁿ = −1, 1, −1, 1, …
     Example: aₙ = sin(n) (oscillates, no limit).
     Example: aₙ = (−1)ⁿ n (oscillates with growing amplitude).

FORMAL DEFINITIONS

  - lim_{n→∞} aₙ = +∞: for every M > 0, there exists N such that for all
    n > N, aₙ > M. ("The terms eventually exceed any bound M.")
  - lim_{n→∞} aₙ = −∞: for every M > 0, there exists N such that for all
    n > N, aₙ < −M.
  - DIVERGENCE (general): the sequence does not converge to any finite
    limit L. This includes divergence to ±∞ and divergence by oscillation.

NOTE: "diverges to +∞" and "diverges to −∞" are sometimes written as
"lim = +∞" or "lim = −∞", but this is a shorthand for "the terms grow
without bound" it does NOT mean the limit exists as a number. ∞ is a
symbol for divergence, not a value.

EXAMPLE aₙ = (−1)ⁿ
  Terms: −1, 1, −1, 1, −1, 1, …
  Odd terms: a_{2k−1} = −1 → −1.
  Even terms: a_{2k} = 1 → 1.
  The two subsequences have different limits, so the full sequence has no
  limit. It diverges by oscillation.

  NOTE: it is NOT "divergent to ∞" the terms do not grow without bound.
  They oscillate between −1 and 1.

EXAMPLE aₙ = 1/n
  Terms: 1, 1/2, 1/3, 1/4, …
  The terms approach 0. So aₙ → 0 (converges to 0). ✓

EXAMPLE aₙ = n/(n + 1)
  Terms: 1/2, 2/3, 3/4, 4/5, …
  The terms approach 1. So aₙ → 1 (converges to 1). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE PRECISE (ε–N) DEFINITION OF LIMIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE DEFINITION. A sequence {aₙ} converges to L (written lim_{n→∞} aₙ = L) if:

  For every ε > 0, there exists an integer N (depending on ε) such that
  for all n > N:

    |aₙ − L| < ε.

IN WORDS

  "No matter how small a tolerance ε you choose, the sequence eventually
  (after some index N) stays within ε of L."

  The index N can depend on ε (smaller ε may need a larger N), but for each
  ε, SOME N must exist.

NOTATION

  ∀ ε > 0, ∃ N ∈ ℕ such that ∀ n > N, |aₙ − L| < ε.

EXAMPLE PROVING lim_{n→∞} 1/n = 0

  Let ε > 0 be arbitrary. We need N such that for all n > N, |1/n − 0| =
  1/n < ε.

  Equivalently: n > 1/ε.

  Choose N = ⌈1/ε⌉ (the smallest integer ≥ 1/ε). Then for all n > N ≥ 1/ε,
  we have 1/n < 1/(1/ε) = ε.

  So |1/n − 0| < ε for all n > N, and the definition is satisfied with
  L = 0. ∎

  Note: the choice of N depends on ε (as ε gets smaller, N gets larger)
  this is allowed and expected.

THE UNIQUENESS OF THE LIMIT PROOF

  Suppose aₙ → L and aₙ → M, both limits. Let ε > 0. Then:
    - there exists N₁ with |aₙ − L| < ε/2 for n > N₁;
    - there exists N₂ with |aₙ − M| < ε/2 for n > N₂.
  For n > max(N₁, N₂), both hold, so:
    |L − M| = |L − aₙ + aₙ − M| ≤ |L − aₙ| + |aₙ − M| < ε/2 + ε/2 = ε.
  Since ε > 0 was arbitrary, |L − M| = 0, so L = M. ∎

  So the limit, if it exists, is unique.

THE RELATION TO THE INFORMAL DEFINITION

  The informal idea ("terms get arbitrarily close to L") is made precise
  by the ε–N definition. In calculus computation, you rarely need the formal
  definition you use limit laws and standard limits. But the formal
  definition underlies all theorems about limits (uniqueness, limit laws,
  squeeze, MCT, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. SEQUENCES THAT APPROACH INFINITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Some sequences increase (or decrease) without bound. This is a special mode
of divergence.

EXAMPLE aₙ = n²
  Terms: 1, 4, 9, 16, 25, …
  As n increases, aₙ grows without bound. So aₙ → +∞ (diverges to +∞).

EXAMPLE aₙ = −n²
  Terms: −1, −4, −9, −16, …
  As n increases, aₙ decreases without bound. So aₙ → −∞ (diverges to −∞).

EXAMPLE aₙ = 2ⁿ
  Terms: 2, 4, 8, 16, 32, …
  Grows exponentially. aₙ → +∞.

EXAMPLE aₙ = (1/2)ⁿ
  Terms: 1/2, 1/4, 1/8, 1/16, …
  Decays exponentially. aₙ → 0 (converges).

EXAMPLE aₙ = ln(n)
  Terms: 0, ln 2 ≈ 0.693, ln 3 ≈ 1.099, ln 4 ≈ 1.386, …
  Grows (slowly) without bound. aₙ → +∞.

THE FORMAL DEFINITION FOR +∞

  lim_{n→∞} aₙ = +∞ means: for every M > 0 (arbitrary large threshold),
  there exists N such that for all n > N, aₙ > M.

  In other words: the terms eventually exceed any bound M.

  Example: aₙ = n². Given M > 0, take N = ⌈√M⌉. For n > N ≥ √M, we have
  n² > M. ✓

DIVERGENCE TO ±∞ VS. CONVERGENCE

  - CONVERGENT: the terms approach a finite limit L.
  - DIVERGENT TO +∞: the terms grow without bound above (symbolically
    lim = +∞).
  - DIVERGENT TO −∞: the terms shrink without bound below.
  - DIVERGENT BY OSCILLATION: neither of the above (e.g., (−1)ⁿ).

  Only the first is convergence. The others are all divergence (even though
  the shorthand "lim = ∞" is sometimes used, it is not a limit in the strict
  sense).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. FINDING THE LIMIT OF A SEQUENCE BASIC TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE CENTRAL QUESTION: compute lim_{n→∞} aₙ (or determine that it diverges).

TECHNIQUE 1 DIVIDE BY THE HIGHEST POWER

  For a rational function aₙ = P(n)/Q(n), divide numerator and denominator
  by the highest power of n appearing in the denominator. This leaves a
  constant plus terms like 1/n, 1/n², etc., which go to 0.

EXAMPLE
  aₙ = (2n + 3)/(n + 1).

  Divide numerator and denominator by n:
    aₙ = (2 + 3/n)/(1 + 1/n).

  As n → ∞: 3/n → 0 and 1/n → 0.

  So lim aₙ = (2 + 0)/(1 + 0) = 2/1 = 2.

EXAMPLE quadratic over quadratic
  aₙ = (3n² + 5n − 1)/(2n² + 7).

  Divide by n²:
    aₙ = (3 + 5/n − 1/n²)/(2 + 7/n²).

  As n → ∞: 5/n → 0, 1/n² → 0, 7/n² → 0.

  So lim aₙ = (3 + 0 − 0)/(2 + 0) = 3/2.

TECHNIQUE 2 THE RATIONAL FUNCTION RULE

  For aₙ = (a_k n^k + ⋯)/(b_j n^j + ⋯):

    - If k < j (numerator degree < denominator degree): lim = 0.
    - If k = j (degrees equal): lim = a_k/b_j (ratio of leading coefficients).
    - If k > j (numerator degree > denominator degree): lim = ±∞ (diverges).

  Examples:
    (2n + 3)/(n + 1): degrees equal (1 = 1) → lim = 2/1 = 2. ✓
    (3n² + 5n − 1)/(2n² + 7): degrees equal (2 = 2) → lim = 3/2. ✓
    n/(n² + 1): degree 1 < degree 2 → lim = 0.
    n²/(n + 1): degree 2 > degree 1 → lim = +∞ (diverges).
    5n³/(2n²): degree 3 > degree 2 → lim = +∞ (diverges).
    (2n + 1)/(3n² + 1): degree 1 < 2 → lim = 0.

  (For the k > j case, the sign of the limit depends on the leading
  coefficients and the sign of n for n > 0, the sign is the ratio of
  leading coefficients.)

TECHNIQUE 3 FACTORING INSIDE RADICALS

  For aₙ = √(n² + 1)/n, factor n² inside the square root:
    √(n² + 1) = √(n²(1 + 1/n²)) = n√(1 + 1/n²) (for n > 0).
  So aₙ = n√(1 + 1/n²)/n = √(1 + 1/n²) → √(1 + 0) = 1.

TECHNIQUE 4 STANDARD LIMITS

  Known limits can be applied directly (Section 18):
    lim 1/n = 0, lim 1/nᵖ = 0 (p > 0), lim c = c, etc.

TECHNIQUE 5 L'HÔPITAL'S RULE (VIA CONTINUOUS EXTENSION)

  If the sequence is f(n) for a function f(x) and lim_{x→∞} f(x) = L (by
  L'Hôpital's rule or other means), then lim_{n→∞} f(n) = L.

  Important: L'Hôpital's rule applies to CONTINUOUS functions (differentiable
  in x), not directly to discrete sequences. It must be applied to a
  continuous extension f(x) that agrees with aₙ at integer points. Then the
  limit of the sequence equals the limit of the function.

  Example: lim n^{1/n}. Consider f(x) = x^{1/x} = e^{ln(x)/x}. By L'Hôpital,
  ln(x)/x → 0 as x → ∞ (since (1/x)/1 = 1/x → 0 after one application of
  L'Hôpital). So f(x) → e⁰ = 1. Hence lim n^{1/n} = 1.

TECHNIQUE 6 SQUEEZE THEOREM

  If aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L (Section 21).

TECHNIQUE 7 THE RATIO TEST FOR SEQUENCES (when aₙ involves factorials)

  If lim |aₙ₊₁/aₙ| = L (the ratio), then:
    - L < 1: aₙ → 0.
    - L > 1: aₙ → ±∞ (diverges).
    - L = 1: inconclusive for the sequence (but often still useful with
      other methods).

  Example: aₙ = 2ⁿ/n!.
    aₙ₊₁/aₙ = [2^{n+1}/(n+1)!]/[2ⁿ/n!] = 2/(n+1) → 0.
    So aₙ → 0 (converges to 0). ✓

  Example: aₙ = n!/nⁿ.
    aₙ₊₁/aₙ = [(n+1)!/(n+1)^{n+1}]/[n!/nⁿ] = nⁿ/(n+1)ⁿ = (n/(n+1))ⁿ < 1 →
    wait, (n/(n+1))ⁿ → e^{−1} ≈ 0.368 < 1. So aₙ → 0.

  (The ratio test is the sequence analogue of the series ratio test; it
  determines whether the terms grow, decay, or stay balanced.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. LIMITS OF RATIONAL SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE GENERAL RULE

  For aₙ = (a_k n^k + a_{k−1} n^{k−1} + ⋯ + a₀)/(b_j n^j + b_{j−1} n^{j−1}
  + ⋯ + b₀) with a_k ≠ 0, b_j ≠ 0:

    - k < j: lim = 0.
    - k = j: lim = a_k/b_j.
    - k > j: lim = ∞ (diverges to ±∞, sign from a_k/b_j and n's sign).

EXAMPLES

  (3n² + 5n − 1)/(2n² + 7): k = j = 2 → lim = 3/2. ✓
  (n + 1)/(n² + 1): k = 1 < j = 2 → lim = 0.
  (n³ + 1)/(n² + 1): k = 3 > j = 2 → lim = +∞ (diverges).
  (5n² − 1)/(3n² + 2n): k = j = 2 → lim = 5/3.
  (2n + 1)/(n + 1): k = j = 1 → lim = 2/1 = 2.
  (n + 1)/(2n + 3): k = j = 1 → lim = 1/2.

A WORKED EXAMPLE WITH EXPLICIT DIVISION

  aₙ = (3n² + 5n − 1)/(2n² + 7).

  Divide numerator and denominator by n² (the highest power in the
  denominator):

    aₙ = (3 + 5/n − 1/n²)/(2 + 7/n²).

  As n → ∞: 5/n → 0, 1/n² → 0, 7/n² → 0.

  So lim aₙ = (3 + 0 − 0)/(2 + 0) = 3/2. ✓

WHY DIVIDING BY THE HIGHEST POWER WORKS

  When numerator and denominator have the same degree, dividing by n^k
  (the highest power) gives a constant plus decaying terms, and the
  decaying terms → 0. The limit is the ratio of leading coefficients.

  When numerator has lower degree, dividing by the highest denominator power
  gives 0 in the numerator (leading terms decay to 0), so the limit is 0.

  When numerator has higher degree, the quotient grows with n (diverges).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. IMPORTANT LIMIT PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several limits occur so often that they are worth memorizing.

RECIPROCAL OF n

  lim_{n→∞} 1/n = 0.

  Reason: as n grows, 1/n shrinks toward 0.

RECIPROCAL OF A POWER

  lim_{n→∞} 1/nᵖ = 0   for every p > 0.

  Examples: 1/n² → 0, 1/√n → 0, 1/n^{0.1} → 0.

CONSTANT TIMES RECIPROCAL

  lim_{n→∞} c/nᵖ = 0   for every constant c and p > 0.

  Examples: 5/n → 0, −3/n² → 0, 100/√n → 0.

POLYNOMIAL GROWTH

  If aₙ = nᵖ with p > 0, then aₙ → +∞ (diverges to infinity).

  Examples: n → ∞, n² → ∞, √n → ∞, n^{0.1} → ∞.

  (Note: nᵖ grows for any positive p, no matter how small even n^{0.1}
  grows without bound, though slowly.)

EXPONENTIAL GROWTH/DECAY

  If aₙ = rⁿ (r > 0):
    - r > 1: rⁿ → +∞ (diverges).
    - r = 1: rⁿ = 1 (constant, converges to 1).
    - 0 < r < 1: rⁿ → 0 (converges to 0).

  If aₙ = rⁿ with r < 0: the sequence oscillates in sign with growing
  amplitude (|r| > 1) or decaying amplitude (|r| < 1). For |r| < 1, still
  converges to 0. For |r| ≥ 1, diverges.

FACTORIALS

  lim_{n→∞} xⁿ/n! = 0   for every real x.

  Reason: factorials grow faster than any exponential (for fixed x).
  Proof sketch: for n > |x| (fix an integer m > |x|), the terms decay by
  a factor ≥ n/|x| > 1... wait, they decay by ratio |x|/(n+1) < 1 for
  n > |x|. More precisely, |xⁿ/n!| → 0 because each ratio |x|/(n+1) → 0.
  (This is a standard limit; it can be proven by the squeeze/ratio test.)

  Specific cases:
    n/n! = 1/(n−1)! → 0.
    n²/n! → 0.
    xⁿ/n! → 0 for any fixed x.

LIMIT INVOLVING n^{1/n}

  lim_{n→∞} n^{1/n} = 1.

  Reason: consider f(x) = x^{1/x} = e^{ln(x)/x}. As x → ∞, ln(x)/x → 0 (by
  L'Hôpital or standard growth comparison: logarithm grows slower than any
  power). So f(x) → e⁰ = 1. Hence n^{1/n} → 1.

LIMIT OF (1 + 1/n)ⁿ

  lim_{n→∞} (1 + 1/n)ⁿ = e ≈ 2.71828…

  This is the definition of e (or one of the standard definitions). It is
  the basis for continuous compounding and the exponential function.

  The sequence (1 + 1/n)ⁿ is STRICTLY INCREASING and BOUNDED ABOVE (by 3);
  by the MCT, it converges. Its limit is e.

LIMIT INVOLVING ln(n)/n

  lim_{n→∞} ln(n)/n = 0.

  Reason: logarithm grows slower than any power of n. (By L'Hôpital applied
  to ln(x)/x: derivative (1/x)/1 = 1/x → 0.)

  More generally, ln(n)/nᵖ → 0 for every p > 0.

LIMIT OF n^{1/n} AT SPECIAL POINTS

  n^{1/n} → 1. (Standard limit.)
  (n!)^{1/n}/n → 1/e. (Stirling-type.)

SUMMARY TABLE

  LIMIT                              RESULT
  ─────────────────────────────────  ─────────────────────
  lim 1/n                           0
  lim 1/nᵖ  (p > 0)                 0
  lim c/nᵖ  (p > 0)                 0
  lim nᵖ  (p > 0)                   +∞ (diverges)
  lim rⁿ  (|r| < 1)                 0
  lim rⁿ  (r > 1)                   +∞ (diverges)
  lim rⁿ  (r = 1)                   1
  lim xⁿ/n! (any x)                 0
  lim n^{1/n}                       1
  lim (1 + 1/n)ⁿ                    e
  lim ln(n)/n                       0
  lim ln(n)/nᵖ  (p > 0)             0
  lim n/kⁿ  (k > 1)                 0
  lim n²/2ⁿ                         0
  lim 2ⁿ/n²                         +∞ (diverges)
  lim n^(1/n)                       1

THE "GROWTH HIERARCHY" (for large n)

  For large n, the following functions grow in the indicated order (from
  slowest to fastest):

    ln(n)  <  nᵖ (any p > 0)  <  nᵖ (larger p)  <  rⁿ (r > 1)  <  n!  <  nⁿ.

  This explains the standard limits:
    - ln(n)/n → 0 (log slower than any power).
    - nᵖ/rⁿ → 0 (any power slower than any exponential with r > 1).
    - rⁿ/n! → 0 (any exponential slower than factorial).
    - n!/nⁿ → 0 (factorial slower than nⁿ; more precisely (n!/nⁿ) ~
      √(2πn)/eⁿ → 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. LIMIT LAWS FOR SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If lim aₙ = A and lim bₙ = B (both finite limits), then:

  SUM:        lim (aₙ + bₙ) = A + B.
  DIFFERENCE: lim (aₙ − bₙ) = A − B.
  PRODUCT:    lim (aₙ · bₙ) = A · B.
  QUOTIENT:   lim (aₙ/bₙ) = A/B,   provided B ≠ 0.
  CONSTANT:   lim (c · aₙ) = c · A  for any constant c.
  POWER:      lim (aₙ)ᵖ = Aᵖ  (for appropriate p; e.g., p ∈ ℕ, or A > 0).
  ROOT:       lim (aₙ)^{1/k} = A^{1/k}  (for A > 0, k even; or A ≥ 0 for k
              odd).
  COMPARISON: If aₙ ≤ bₙ eventually, then A ≤ B.

CONDITIONS

  The sum, difference, product, and quotient laws require that BOTH limits
  exist (are finite). If one limit is infinite, the laws need care
  (∞ + ∞ = ∞, ∞ · c = ∞ for c > 0, etc., but ∞ − ∞ is indeterminate;
  these are handled with the standard techniques for indeterminate forms).

EXAMPLES

  lim (3 + 1/n) = lim 3 + lim 1/n = 3 + 0 = 3. ✓
  lim (1/n + 1/n²) = 0 + 0 = 0. ✓
  lim ((n+1)/n) = lim (1 + 1/n) = 1 + 0 = 1. ✓
  lim (n/(n+1)) = lim (1/(1 + 1/n)) = 1/(1 + 0) = 1. ✓
  lim (2ⁿ/n! · n²) = lim (2ⁿ/n!) · lim n² → 0 · ∞ indeterminate; not a
  direct application of limit laws.

THE LIMIT LAWS MAKE MOST COMPUTATIONS ROUTINE

  Once the standard limits (Section 18) are known, the limit laws let you
  compute limits of algebraically combined sequences by decomposition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE SQUEEZE THEOREM FOR SEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM. If there exist sequences {aₙ}, {bₙ}, {cₙ} such that

  aₙ ≤ bₙ ≤ cₙ   for all n (or for all n ≥ N),
  lim aₙ = L,  lim cₙ = L,

then

  lim bₙ = L.

IN WORDS

  If bₙ is "squeezed" between two sequences that both converge to L, then
  bₙ also converges to L.

EXAMPLE sin(n)/n

  For all n ≥ 1:
    −1 ≤ sin(n) ≤ 1.
  Divide by n (positive):
    −1/n ≤ sin(n)/n ≤ 1/n.

  Since lim (−1/n) = 0 and lim (1/n) = 0, the Squeeze Theorem gives
    lim sin(n)/n = 0.

EXAMPLE (−1)ⁿ/n

  For all n ≥ 1:
    −1/n ≤ (−1)ⁿ/n ≤ 1/n.
  Both endpoints → 0, so lim (−1)ⁿ/n = 0.

EXAMPLE n! / nⁿ

  We have 0 ≤ n!/nⁿ = (1/n)(2/n)(3/n)⋯(n/n) ≤ 1/n (since each factor ≤ 1,
  and the first factor is 1/n).
  Since 1/n → 0, by squeeze, n!/nⁿ → 0. ✓

THE SQUEEZE THEOREM IS A POWERFUL TOOL FOR

  - Bounding oscillating sequences (sin n, cos n) divided by growing n;
  - Sequences involving factorials;
  - Sequences where a direct limit computation is hard but bounds are easy;
  - Proving standard limits (e.g., n^{1/n} → 1 via bounds).

THE PROOF OF THE SQUEEZE THEOREM

  Let ε > 0. Since aₙ → L, there exists N₁ with |aₙ − L| < ε for n > N₁.
  Since cₙ → L, there exists N₂ with |cₙ − L| < ε for n > N₂. Let N =
  max(N₁, N₂). For n > N:
    L − ε < aₙ ≤ bₙ ≤ cₙ < L + ε.
  Hence |bₙ − L| < ε. So bₙ → L. ∎

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. EXAMPLE SEQUENCE LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 21.1
  Find lim_{n→∞} (3n + 1)/n.

  Rewrite: (3n + 1)/n = 3 + 1/n.
  As n → ∞, 1/n → 0, so:
    lim (3 + 1/n) = 3 + 0 = 3.

EXAMPLE 21.2
  Find lim_{n→∞} (2n + 3)/(n + 1).

  Divide by n: (2 + 3/n)/(1 + 1/n).
  As n → ∞: 3/n → 0, 1/n → 0.
  Limit: (2 + 0)/(1 + 0) = 2.

EXAMPLE 21.3
  Find lim_{n→∞} (3n² + 5n − 1)/(2n² + 7).

  Divide by n²: (3 + 5/n − 1/n²)/(2 + 7/n²).
  Limit: (3 + 0 − 0)/(2 + 0) = 3/2.

EXAMPLE 21.4
  Find lim_{n→∞} n/(n + 1).

  Rewrite: n/(n + 1) = 1/(1 + 1/n) = 1/(1 + 1/n).
  As n → ∞: 1 + 1/n → 1.
  Limit: 1/1 = 1.

  Alternative: n/(n + 1) = 1 − 1/(n + 1) → 1 − 0 = 1. ✓

EXAMPLE 21.5 square root
  Find lim_{n→∞} √(n² + 1)/n.

  √(n² + 1)/n = √(n²(1 + 1/n²))/n = √(1 + 1/n²) (for n > 0).
  As n → ∞: 1/n² → 0.
  Limit: √(1 + 0) = 1.

EXAMPLE 21.6 a sequence involving 2ⁿ and n
  Find lim_{n→∞} 2ⁿ/n³.

  For large n, 2ⁿ grows much faster than n³ (exponential beats polynomial).
  So 2ⁿ/n³ → +∞ (diverges to +∞).

  (Check: n = 10 gives 1024/1000 ≈ 1.024; n = 20 gives 1,048,576/8000 ≈ 131;
  n = 30 gives 1,073,741,824/27000 ≈ 39,768. Growing rapidly.)

EXAMPLE 21.7 a sequence involving n!
  Find lim_{n→∞} 2ⁿ/n!.

  n! grows much faster than 2ⁿ, so 2ⁿ/n! → 0 (converges to 0).

  More precisely, 2ⁿ/n! = (2/1)(2/2)(2/3)⋯(2/n) ≤ 2·1·(2/3)⋯ → 0.

  (Check: n = 10 gives 1024/3628800 ≈ 0.00028; n = 20 gives 1,048,576/2.43 ×
  10¹⁸ ≈ 4.3 × 10⁻¹³.)

EXAMPLE 21.8 a sequence involving (−1)ⁿ
  Find lim_{n→∞} (−1)ⁿ/n.

  |(−1)ⁿ/n| = 1/n → 0. So (−1)ⁿ/n → 0 (converges to 0).

  (This is an example where the terms alternate sign but the magnitude
  decays to 0 the sequence still converges to 0.)

EXAMPLE 21.9 a divergent oscillating sequence
  Find lim_{n→∞} (−1)ⁿ.

  Terms alternate −1, 1, −1, 1, … The sequence does not approach a single
  value. It diverges by oscillation.

EXAMPLE 21.10 a sequence with n^{1/n}
  Find lim_{n→∞} n^{1/n}.

  This is a standard limit (Section 18): n^{1/n} → 1.

  (Check: n = 10 gives 10^{0.1} ≈ 1.259; n = 100 gives 100^{0.01} ≈ 1.047;
  n = 1000 gives 1000^{0.001} ≈ 1.007; approaching 1.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. EXAMPLE SEQUENCE WITH A SQUARE ROOT (DETAILED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider aₙ = √(n² + 1)/n.

STEP 1 FACTOR n² INSIDE THE SQUARE ROOT

  √(n² + 1) = √(n²(1 + 1/n²)) = √(n²) · √(1 + 1/n²).

STEP 2 SIMPLIFY √(n²)

  Since n > 0, √(n²) = n. So:
    aₙ = n√(1 + 1/n²)/n = √(1 + 1/n²).

STEP 3 TAKE THE LIMIT

  As n → ∞, 1/n² → 0, so:
    lim aₙ = √(1 + 0) = 1.

A SECOND EXAMPLE CUBE ROOT

  Consider aₙ = ∛(n³ + 5n²)/n.

  Factor n³ inside the cube root:
    ∛(n³ + 5n²) = ∛(n³(1 + 5/n)) = n ∛(1 + 5/n) (for n > 0, since ∛(n³) = n).
  So:
    aₙ = n ∛(1 + 5/n)/n = ∛(1 + 5/n).

  As n → ∞, 5/n → 0, so:
    lim aₙ = ∛(1 + 0) = 1.

A THIRD EXAMPLE NEGATIVE EXPONENTS INSIDE ROOT

  Consider aₙ = √(4n² + 9)/(2n + 1).

  Factor n² from inside the square root, and n from the denominator:
    √(4n² + 9) = n√(4 + 9/n²).
    2n + 1 = n(2 + 1/n).
  So:
    aₙ = n√(4 + 9/n²)/[n(2 + 1/n)] = √(4 + 9/n²)/(2 + 1/n).

  As n → ∞: 9/n² → 0, 1/n → 0.
  Limit: √(4 + 0)/(2 + 0) = 2/2 = 1.

THE KEY TECHNIQUE

  For sequences involving roots and powers, factor the HIGHEST POWER OF n
  from inside the root (or from the whole expression), simplify the root of
  the highest power (e.g., √(n²) = n for n > 0, ∛(n³) = n), and then take the
  limit of the remaining expression (which has decaying 1/n terms).

  CAUTION: for even roots, √(n²) = |n| = n only when n > 0. Since sequences
  are usually indexed by n ≥ 1 (positive), we have √(n²) = n without
  absolute value bars. For sequences indexed starting at negative integers,
  √(n²) = |n| = −n, and the sign would need care.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE MONOTONE CONVERGENCE THEOREM (MCT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE THEOREM. Every bounded monotonic sequence converges.

More precisely:

  - INCREASING + BOUNDED ABOVE ⇒ CONVERGENT.
    The limit equals the least upper bound (supremum) of {aₙ}.
  - DECREASING + BOUNDED BELOW ⇒ CONVERGENT.
    The limit equals the greatest lower bound (infimum) of {aₙ}.

WHY IT MATTERS

  The MCT is the primary theorem for proving that a sequence converges
  WITHOUT computing its limit directly. It is used:
    - to prove convergence of recursive sequences (Section 5, 15);
    - to prove convergence of partial sums of positive series;
    - to justify convergence of fixed-point iterations and numerical
      algorithms;
    - to define the constant e as the limit of (1 + 1/n)ⁿ.

EXAMPLE aₙ = 1 − 1/n

  The sequence is 0, 1/2, 2/3, 3/4, 4/5, …
  - INCREASING: aₙ₊₁ − aₙ = 1/n − 1/(n+1) = 1/(n(n+1)) > 0.
  - BOUNDED ABOVE: aₙ = 1 − 1/n < 1 for all n.
  Therefore, by the MCT, the sequence converges.
  Its limit: lim (1 − 1/n) = 1 − 0 = 1 (consistent with the supremum 1). ✓

EXAMPLE aₙ = 1 + 1/n

  Sequence: 2, 3/2, 4/3, 5/4, …
  - DECREASING: aₙ₊₁ − aₙ = 1/(n+1) − 1/n = −1/(n(n+1)) < 0.
  - BOUNDED BELOW: aₙ = 1 + 1/n > 1 for all n.
  MCT: converges. Limit = 1 + 0 = 1 (the infimum). ✓

EXAMPLE aₙ = (1 + 1/n)ⁿ → e

  - INCREASING: (1 + 1/n)ⁿ < (1 + 1/(n+1))^{n+1} for all n (known result).
  - BOUNDED ABOVE: (1 + 1/n)ⁿ < 3 for all n (binomial expansion bound).
  MCT: converges. Limit = e ≈ 2.71828…

  This is one standard definition of the number e.

EXAMPLE aₙ = n (NOT convergent)

  - INCREASING: aₙ₊₁ − aₙ = 1 > 0.
  - BOUNDED ABOVE: NO (n → ∞).
  MCT does NOT apply. The sequence diverges to +∞.

EXAMPLE aₙ = (−1)ⁿ (NOT convergent)

  - MONOTONIC: NO (oscillates).
  - BOUNDED: YES (|aₙ| = 1).
  MCT does NOT apply (monotonicity fails). The sequence diverges by
  oscillation.

EXAMPLE RECURSIVE SEQUENCE a₁ = √2, aₙ₊₁ = √(2 + aₙ)

  - BOUNDED ABOVE by 2: a₁ = √2 < 2; if aₙ < 2, aₙ₊₁ = √(2 + aₙ) <
    √(2 + 2) = 2. By induction, aₙ < 2 for all n.
  - INCREASING: a_{n+1}² − aₙ² = (2 + aₙ) − aₙ² = −(aₙ − 2)(aₙ + 1) > 0
    (since aₙ < 2 and aₙ + 1 > 0), so aₙ₊₁ > aₙ (positive terms).
  MCT: converges. Limit L satisfies L = √(2 + L) → L² = 2 + L → L² − L − 2 =
  0 → (L − 2)(L + 1) = 0 → L = 2 (since L > 0). ✓

THE MCT IS A COMPLETENESS PROPERTY OF ℝ

  The MCT is logically equivalent (together with the Archimedean property)
  to the completeness of the real numbers: every nonempty set of reals
  bounded above has a least upper bound. This completeness is what makes
  the MCT hold; in ℚ (rationals), the MCT fails (e.g., decimal truncations
  of √2 form an increasing bounded sequence in ℚ with no rational limit).

THE MCT IS SUFFICIENT BUT NOT NECESSARY

  - Convergence can occur without monotonicity (e.g., (−1)ⁿ/n → 0,
    oscillating but convergent).
  - Convergence can occur without boundedness? No a convergent sequence
    is always bounded.
  - So boundedness is NECESSARY for convergence; monotonicity is SUFFICIENT
    (combined with boundedness) but not necessary.

  The MCT is: MONOTONIC + BOUNDED → CONVERGENT.
  The converse is not true (e.g., (−1)ⁿ/n converges, bounded, NOT monotonic).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. SUBSEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A SUBSEQUENCE of {aₙ} is a sequence {a_{n_k}} obtained by
selecting infinitely many terms of {aₙ} in their original order:

  n₁ < n₂ < n₃ < ⋯ → ∞.

EXAMPLE
  Original sequence: 1, 2, 3, 4, 5, 6, 7, 8, …
  Subsequence: 2, 4, 6, 8, … (even terms: n_k = 2k).
  Another subsequence: 1, 3, 5, 7, … (odd terms: n_k = 2k − 1).

KEY PROPERTIES

  1. If aₙ → L, then EVERY subsequence a_{n_k} → L.
     (The subsequence inherits the limit of the original sequence.)

  2. If two subsequences have DIFFERENT limits, the original sequence
     diverges.
     Example: (−1)ⁿ has odd subsequence → −1, even subsequence → 1. Since
     they differ, (−1)ⁿ diverges.

  3. If ALL subsequences of the form {a_{2k}} and {a_{2k−1}} (odd and even)
     converge to the same limit L, then aₙ → L.
     Example: aₙ = (−1)ⁿ/n: odd subsequence −1/(2k−1) → 0, even subsequence
     1/(2k) → 0. Both → 0, so aₙ → 0. ✓

THE BOLZANO-WEIERSTRASS THEOREM

  Every BOUNDED sequence has a CONVERGENT SUBSEQUENCE.

  Proof sketch (for the monotone subsequence version): every sequence has a
  monotone subsequence (by the "peaks" argument). A bounded monotone
  subsequence is convergent (by MCT). Hence every bounded sequence has a
  convergent subsequence.

  This theorem is fundamental in real analysis and its generalizations
  (compactness in metric spaces).

SUBSEQUENCES AND THE MCT

  If aₙ is bounded (but maybe not monotonic), the Bolzano-Weierstrass
  theorem gives a convergent subsequence. This is a weaker statement than
  the MCT (which requires monotonicity of the whole sequence), but it is
  often useful.

LIMITS OF SUBSEQUENCES

  If aₙ → L, then for any subsequence, a_{n_k} → L. Conversely, if a
  sequence has subsequences converging to different values, the sequence
  diverges.

  So a sequence converges iff every subsequence converges to the same limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. BOUNDEDNESS AND CONVERGENCE THE FULL PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FUNDAMENTAL RELATIONSHIP

  CONVERGENT ⇒ BOUNDED.

  (Every convergent sequence is bounded.)

PROOF (sketch)

  If aₙ → L, take ε = 1. Then there exists N such that for all n > N,
  |aₙ − L| < 1, i.e., |aₙ| < |L| + 1. So the tail of the sequence is bounded
  by |L| + 1. The finite initial segment a₁, …, a_N has max M₀. Then
  |aₙ| ≤ max(M₀, |L| + 1) for all n. So the sequence is bounded. ∎

CONVERSE FALSE

  BOUNDED ⇏ CONVERGENT.
  Example: aₙ = (−1)ⁿ is bounded (|aₙ| = 1) but divergent (oscillates).
  Example: aₙ = sin(n) is bounded (|sin(n)| ≤ 1) but divergent.

THE COMBINED SUFFICIENT CONDITION

  BOUNDED + MONOTONIC ⇒ CONVERGENT.

  This is the Monotone Convergence Theorem (Section 23).

THE LOGICAL STRUCTURE

  - Convergent → bounded (TRUE).
  - Bounded → convergent (FALSE).
  - Bounded + Monotonic → convergent (TRUE, MCT).
  - Monotonic → convergent (FALSE, e.g., aₙ = n).

THE MCT AS A COMPLETENESS STATEMENT

  The MCT says: if a sequence is squeezed between "cannot escape its bound"
  (bounded) and "cannot turn back" (monotonic), then it must settle on a
  limit (the supremum or infimum). This is a version of the completeness of
  ℝ (every bounded-above set has a least upper bound).

THE PRACTICAL DECISION TREE

  Given a sequence {aₙ}, to determine convergence:

    1. Does aₙ → L directly (by limit computation / standard limits / limit
       laws)? → CONVERGES to L.
    2. Is the sequence monotonic AND bounded (in the correct direction)?
       → CONVERGES (by MCT; the limit is the supremum/infimum, often
       computed by taking limits or solving a fixed-point equation).
    3. Is the sequence monotonic but UNBOUNDED (in the divergent direction)?
       → DIVERGES (to ±∞).
    4. Is the sequence bounded but NOT monotonic? → May or may not converge;
       use subsequences (Bolzano-Weierstrass), squeeze theorem, or direct
       limit computation.
    5. Are there subsequences with different limits? → DIVERGES.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. SEQUENCES AND CALCULUS THE PROGRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sequences are the foundation for the entire sequence-and-series portion of
Calculus 2:

  SEQUENCES
    ↓ (limits of sequences)
  LIMITS OF SEQUENCES
    ↓ (partial sums)
  INFINITE SERIES
    ↓ (as infinite polynomials)
  POWER SERIES
    ↓ (Taylor expansions)
  TAYLOR AND MACLAURIN SERIES

WHY THIS ORDER

  - A sequence is an ordered list of numbers; its limit is the value the
    terms approach.
  - A series is the SUM of the terms of a sequence (the infinite sum
    a₁ + a₂ + a₃ + ⋯). Convergence of a series is defined in terms of the
    sequence of PARTIAL SUMS S_N = a₁ + a₂ + ⋯ + a_N (which is itself a
    sequence).
  - A power series is a series whose terms involve (x − a)ⁿ; its
    convergence is analyzed using the tools of series.
  - Taylor and Maclaurin series are power series whose coefficients come
    from the derivatives of a function.

CONNECTIONS TO OTHER TOPICS

  - Series convergence tests (Ratio, Root, Comparison, Integral, Alternating)
    all rely on limits of sequences (the ratio a_{n+1}/aₙ is a sequence;
    the root aₙ^{1/n} is a sequence; the terms aₙ form a sequence).
  - The Divergence Test (nth term test) says: if aₙ ↛ 0, then Σ aₙ
    diverges. This is a direct sequence-limit statement.
  - Partial sums S_N form a sequence; series convergence is sequence
    convergence of {S_N}.
  - Power series convergence intervals are determined by limits of
    coefficients.
  - Taylor series involves the sequence of derivatives f⁽ⁿ⁾(a).

THE UNIFYING ROLE

  Sequences are the "microscope" for series: every convergence question
  about a series reduces to a convergence question about a sequence (of
  partial sums, or of terms, or of ratios). Mastering sequences is
  therefore the prerequisite for mastering series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. SEQUENCE VS. SERIES THE CRITICAL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two concepts are often confused. The distinction is fundamental.

SEQUENCE

  An ordered LIST of numbers:
    a₁, a₂, a₃, a₄, …

  Example: 1, 1/2, 1/3, 1/4, …

  The sequence is the LIST itself. Each term is a separate number. The
  sequence converges to L if the terms approach L.

SERIES

  The SUM of the terms of a sequence:
    a₁ + a₂ + a₃ + a₄ + ⋯ = Σ aₙ.

  Example: 1 + 1/2 + 1/3 + 1/4 + ⋯ (harmonic series).

  The series converges to S if the PARTIAL SUMS S_N = a₁ + ⋯ + a_N
  converge to S.

THE KEY DIFFERENCES

  - A sequence is a LIST (with commas); a series is a SUM (with plus signs).
  - A sequence converges to the LIMIT OF THE TERMS; a series converges to
    the LIMIT OF THE PARTIAL SUMS.
  - A sequence can converge while its associated series DIVERGES. For example,
    aₙ = 1/n → 0 (sequence converges), but Σ 1/n diverges (harmonic series).
  - A series can converge even though the sequence does not have a "simple"
    pattern, as long as the partial sums converge.
  - The nth-term test for series: if Σ aₙ converges, then aₙ → 0 (necessary
    condition). The converse fails: aₙ → 0 does NOT imply Σ aₙ converges
    (harmonic series is the counterexample).

THE RULE OF THUMB

  - "Does the sequence aₙ converge?" ask about lim aₙ.
  - "Does the series Σ aₙ converge?" ask about lim S_N where S_N = a₁ +
    ⋯ + a_N.

THE RELATIONSHIP

  The sequence of partial sums {S_N} is a sequence. Series convergence is
  DEFINED by the convergence of this sequence. So the theory of series is
  built on the theory of sequences (of partial sums).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL SEQUENCE
    a₁, a₂, a₃, …, aₙ, …

  TERM NOTATION
    aₙ = the n-th term; the sequence is {aₙ}.

  ARITHMETIC SEQUENCE
    aₙ = a₁ + (n − 1)d     (common difference d)
    Sum of first N: S_N = (N/2)(a₁ + a_N)

  GEOMETRIC SEQUENCE
    aₙ = a₁ · rⁿ⁻¹        (common ratio r)
    Sum of first N: S_N = a₁(1 − r^N)/(1 − r),  r ≠ 1

  MONOTONICITY
    Strictly increasing:   aₙ₊₁ > aₙ
    Nondecreasing:         aₙ₊₁ ≥ aₙ
    Strictly decreasing:   aₙ₊₁ < aₙ
    Nonincreasing:         aₙ₊₁ ≤ aₙ
    Monotonic:             nondecreasing or nonincreasing

  BOUNDEDNESS
    Bounded above:  ∃M: aₙ ≤ M for all n
    Bounded below:  ∃m: aₙ ≥ m for all n
    Bounded:        ∃K: |aₙ| ≤ K for all n

  CONVERGENCE
    lim_{n→∞} aₙ = L   (the terms approach L as n → ∞)

  ε–N DEFINITION
    ∀ε > 0, ∃N: ∀n > N, |aₙ − L| < ε.

  LIMIT LAWS (when lim aₙ = A and lim bₙ = B, both finite)
    lim (aₙ + bₙ) = A + B
    lim (aₙ − bₙ) = A − B
    lim (aₙ · bₙ) = A · B
    lim (aₙ/bₙ) = A/B,  B ≠ 0
    lim (c · aₙ) = c · A

  SQUEEZE THEOREM
    If aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L.

  STANDARD LIMITS
    lim 1/n = 0
    lim 1/nᵖ = 0   (p > 0)
    lim c/nᵖ = 0   (p > 0)
    lim rⁿ = 0     (|r| < 1)
    lim rⁿ = +∞    (r > 1)
    lim xⁿ/n! = 0  (any real x)
    lim n^{1/n} = 1
    lim (1 + 1/n)ⁿ = e
    lim ln(n)/n = 0
    lim ln(n)/nᵖ = 0   (p > 0)
    lim n/kⁿ = 0   (k > 1)

  RATIONAL SEQUENCE LIMIT
    For (a_k n^k + ⋯)/(b_j n^j + ⋯):
      k < j: 0;  k = j: a_k/b_j;  k > j: ±∞

  MONOTONE CONVERGENCE THEOREM
    Increasing + bounded above  ⇒  convergent (limit = sup).
    Decreasing + bounded below  ⇒  convergent (limit = inf).

  CONVERGENT ⇒ BOUNDED
    (but the converse is false).

  SUBSEQUENCES
    aₙ → L implies every subsequence → L.
    Different subsequence limits ⇒ original sequence diverges.

  BOLZANO-WEIERSTRASS
    Every bounded sequence has a convergent subsequence.

  RECURSIVE SEQUENCE CONVERGENCE
    If aₙ → L and recurrence is a_{n+1} = F(aₙ) (continuous), then
    L = F(L) (fixed point).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING A SEQUENCE WITH A SERIES.
     A sequence is a LIST (1, 1/2, 1/3, …); a series is a SUM (1 + 1/2 + 1/3
     + …). The sequence 1/n converges to 0, but the series Σ 1/n diverges
     (harmonic series). Different questions, different answers.

  2. ASSUMING aₙ → 0 IMPLIES Σ aₙ CONVERGES.
     FALSE. The harmonic series Σ 1/n has terms aₙ = 1/n → 0, but the series
     diverges. (The nth-term test is NECESSARY, not sufficient: aₙ → 0 does
     not imply Σ aₙ converges.)

  3. FORGETTING THAT "n → ∞" IS NOT A NUMBER.
     "n → ∞" means "n grows without bound." It is a process, not an
     arithmetic operation. Do not attempt to "substitute ∞" and "compute
     ∞/∞" use limit techniques instead.

  4. CONFUSING THE LIMIT WITH A TERM OF THE SEQUENCE.
     The limit L is the VALUE the terms approach; it is not necessarily
     attained by any term. For example, aₙ = 1/n has limit 0, but no term
     equals 0.

  5. FORGETTING TO CHECK ALL MODES OF DIVERGENCE.
     A sequence can diverge by approaching +∞, by approaching −∞, or by
     oscillation (like (−1)ⁿ). "Divergent" does not mean "approaches ∞"
     it means "does not converge to a finite limit."

  6. MISAPPLYING LIMIT LAWS WHEN LIMITS ARE INFINITE OR DO NOT EXIST.
     The limit laws (sum, product, quotient) require BOTH limits to be
     finite. For infinite limits, handle indeterminate forms (∞ − ∞, 0 · ∞,
     ∞/∞) with appropriate techniques (e.g., L'Hôpital on a continuous
     extension, factoring, or algebraic manipulation).

  7. FAILING TO DIVIDE BY THE HIGHEST POWER OF n.
     For rational sequences, dividing numerator and denominator by the
     highest power in the denominator is the standard technique. Not doing
     this leads to incorrect conclusions (e.g., seeing "∞/∞" and stopping).

  8. CONFUSING RATIO |r| < 1 WITH r < 1.
     For a geometric sequence aₙ = rⁿ, convergence requires |r| < 1, not
     r < 1. If r = −1/2, |r| = 1/2 < 1, so it converges to 0 (the sequence
     oscillates in sign but converges). If r = −2, |r| = 2 > 1, diverges
     (oscillates with growing amplitude). The absolute value is essential.

  9. FORGETTING THAT √(n²) = |n|.
     For n > 0, √(n²) = n. But for n < 0, √(n²) = −n = |n|. Most calculus
     sequences are indexed by n ≥ 1 (so √(n²) = n), but in other contexts
     (sequences indexed by negative integers), the absolute value matters.

  10. ASSUMING THAT MONOTONIC SEQUENCES ALWAYS CONVERGE.
      aₙ = n is monotonic (increasing) but diverges to +∞. Monotonicity
      alone is insufficient; boundedness (in the correct direction) is
      required for convergence (Monotone Convergence Theorem).

  11. ASSUMING THAT BOUNDED SEQUENCES ALWAYS CONVERGE.
      aₙ = (−1)ⁿ is bounded (|aₙ| = 1) but diverges by oscillation.
      Boundedness alone is insufficient; it must be combined with
      monotonicity (or other structure) for convergence.

  12. USING THE MCT WITH THE WRONG DIRECTION OF BOUNDEDNESS.
      The MCT for an INCREASING sequence requires BOUNDED ABOVE (not below).
      The MCT for a DECREASING sequence requires BOUNDED BELOW. A sequence
      that is increasing and bounded BELOW but unbounded above (aₙ = n)
      diverges. The direction of boundedness must match the direction of
      monotonicity.

  13. MISCOMPUTING THE LIMIT OF A RATIONAL FUNCTION OF DIFFERENT DEGREES.
      For (2n² + 1)/(n³ + 1): numerator degree 2 < denominator degree 3 →
      limit is 0. For (n³ + 1)/(n² + 1): degree 3 > 2 → diverges to +∞.
      The rule k < j → 0, k = j → leading coefficient ratio, k > j → ±∞
      must be applied carefully.

  14. FORGETTING TO MULTIPLY BY THE RECIPROCAL WHEN DIVIDING BY A POWER.
      When dividing numerator and denominator by nᵖ, divide EVERY term by
      nᵖ. Missing a term leads to an incorrect limit.

  15. CONFUSING RECURSIVE AND EXPLICIT FORMULAS.
      A recursive formula defines aₙ in terms of previous terms (with
      initial condition). An explicit formula defines aₙ directly in terms
      of n. To find aₙ for large n, use the explicit formula (or iterate
      the recursion if no explicit formula exists).

  16. NOT CHECKING THE DOMAIN OF THE FORMULA.
      Some formulas are undefined for some n (e.g., ln(n) at n = 1 is 0;
      ln(n − 1) at n = 1 is undefined). Sequences must have a well-defined
      term for each index in the index range (often starting at n = 2 if
      the formula requires n ≥ 2).

  17. ASSUMING A SEQUENCE HAS A LIMIT IF IT "LOOKS" LIKE IT SETTLES.
      Numerical evidence is not a proof. A sequence can appear to settle
      (e.g., for the first million terms) but diverge (e.g., slowly
      growing sequences). Limit computations must be analytic (using limit
      laws, standard limits, MCT, etc.), not purely numerical.

  18. MISUSING L'HÔPITAL'S RULE ON DISCRETE SEQUENCES.
      L'Hôpital's rule applies to continuous functions (differentiable in x).
      For a sequence {aₙ}, define a continuous extension f(x) with f(n) =
      aₙ, apply L'Hôpital to lim_{x→∞} f(x), and then conclude the same for
      the sequence. Do not attempt to "differentiate aₙ with respect to n"
      directly.

  19. FORGETTING THE ABSOLUTE VALUE IN THE RATIO TEST FOR SEQUENCES.
      The ratio test for sequences uses |aₙ₊₁/aₙ|. Without absolute value,
      the sign of the ratio is misleading.

  20. CONFUSING THE SQUEEZE THEOREM'S HYPOTHESES.
      The squeeze theorem requires aₙ ≤ bₙ ≤ cₙ AND lim aₙ = lim cₙ = L
      (the SAME limit). If the bounds have different limits, the theorem
      does not apply.

  21. ASSUMING ALL SUBSEQUENCES OF A CONVERGENT SEQUENCE CONVERGE TO THE
      SAME LIMIT forgetting the converse.
      If aₙ → L, then EVERY subsequence → L (true). Conversely, if some
      subsequence does not converge to L (or converges to a different
      limit), then the original sequence does not converge to L. This is
      useful for proving divergence (find two subsequences with different
      limits).

  22. MISUSING THE MCT FOR RECURSIVE SEQUENCES WITHOUT CHECKING BOTH
      MONOTONICITY AND BOUNDEDNESS.
      To prove convergence of a recursive sequence, BOTH monotonicity (often
      by induction) AND boundedness (in the correct direction) must be
      verified. Then MCT gives convergence. Then the fixed-point equation
      gives the limit.

  23. CONFUSING "SEQUENCE DIVERGES TO +∞" WITH "SEQUENCE DOES NOT CONVERGE."
      "Diverges to +∞" is a specific mode of divergence (terms grow without
      bound). "Does not converge" is the general statement (includes
      divergence to ±∞ AND divergence by oscillation). The shorthand
      "lim = +∞" means "diverges to +∞," not "converges to a number called
      infinity."

  24. FORGETTING THAT A CONSTANT SEQUENCE CONVERGES.
      aₙ = c converges to c. It is monotonic (both nondecreasing and
      nonincreasing) and bounded, so MCT applies. Not all constant sequences
      "trivially" diverge constants are the simplest convergent sequences.

  25. NOT RECOGNIZING THE DIFFERENCE BETWEEN "EVENTUALLY" AND "GLOBALLY."
      Many properties (monotonicity, sign, boundedness) can hold "eventually"
      (for n > N) rather than "globally" (for all n). For convergence, only
      the tail matters: eventual properties are enough. For monotonicity of
      the whole sequence, global properties are needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Write the first five terms of aₙ = 2n + 3.
     Solution: a₁ = 5, a₂ = 7, a₃ = 9, a₄ = 11, a₅ = 13. Sequence: 5, 7, 9,
     11, 13, …

  2. Write the first five terms of aₙ = n² − 1.
     Solution: 0, 3, 8, 15, 24, …

  3. Write the first five terms of aₙ = 1/n!.
     Solution: 1, 1/2, 1/6, 1/24, 1/120, …

  4. Write the first five terms of aₙ = (−1)ⁿ/n.
     Solution: −1, 1/2, −1/3, 1/4, −1/5, …

  5. Write the first five terms of aₙ = n/(n + 1).
     Solution: 1/2, 2/3, 3/4, 4/5, 5/6, …

  6. Find the explicit formula for the sequence 3, 6, 9, 12, 15, ….
     Solution: Arithmetic with a₁ = 3, d = 3: aₙ = 3 + 3(n − 1) = 3n.

  7. Find the explicit formula for the sequence 2, 6, 18, 54, ….
     Solution: Geometric with a₁ = 2, r = 3: aₙ = 2 · 3ⁿ⁻¹.

  8. Find the explicit formula for the sequence 1, 4, 9, 16, 25, ….
     Solution: aₙ = n².

  9. Find the recursive formula for 2, 5, 8, 11, ….
     Solution: a₁ = 2, aₙ = aₙ₋₁ + 3 for n ≥ 2. (Arithmetic, d = 3.)

  10. Find the recursive formula for 1, 2, 6, 24, 120, ….
      Solution: a₁ = 1, aₙ = n · aₙ₋₁ for n ≥ 2. (Factorials: aₙ = n!.)

  11. Find the recursive formula for 1, 1, 2, 3, 5, 8, 13, ….
      Solution: a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ + aₙ₋₂ for n ≥ 3. (Fibonacci.)

  12. Determine whether aₙ = 3n + 2 is increasing, decreasing, or neither.
      Solution: aₙ₊₁ − aₙ = 3 > 0 → strictly increasing.

  13. Determine whether aₙ = 12 − 2n is increasing, decreasing, or neither.
      Solution: aₙ₊₁ − aₙ = −2 < 0 → strictly decreasing.

  14. Determine whether aₙ = 1/n is increasing, decreasing, or neither.
      Solution: aₙ₊₁ − aₙ = 1/(n+1) − 1/n = −1/(n(n+1)) < 0 → strictly
      decreasing.

  15. Determine whether aₙ = n/(n + 1) is increasing, decreasing, or neither.
      Solution: aₙ₊₁ − aₙ = (n+1)/(n+2) − n/(n+1) = [(n+1)² − n(n+2)]/
      [(n+1)(n+2)] = [n² + 2n + 1 − n² − 2n]/[(n+1)(n+2)] = 1/[(n+1)(n+2)]
      > 0 → strictly increasing.

  16. Determine whether aₙ = (−1)ⁿ is monotonic.
      Solution: Terms alternate: −1, 1, −1, 1, … Direction changes each step.
      NOT monotonic.

  17. Determine whether aₙ = 2ⁿ is bounded.
      Solution: aₙ = 2ⁿ grows without bound above. Bounded below by 2 (or
      by 2 > 0), but UNBOUNDED ABOVE. So the sequence is UNBOUNDED (not
      bounded above, hence not bounded).

  18. Determine whether aₙ = 1/n is bounded.
      Solution: 0 < aₙ ≤ 1 for all n ≥ 1. Bounded above by 1, bounded below
      by 0. So bounded.

  19. Determine whether aₙ = 1 − 1/n is bounded.
      Solution: 0 ≤ aₙ < 1 for all n ≥ 1. Bounded above by 1, bounded below
      by 0. Bounded.

  20. Find lim_{n→∞} (3n + 2)/(n + 1).
      Solution: Divide by n: (3 + 2/n)/(1 + 1/n) → (3 + 0)/(1 + 0) = 3.

  21. Find lim_{n→∞} (2n² + 5n − 3)/(4n² + n + 1).
      Solution: Divide by n²: (2 + 5/n − 3/n²)/(4 + 1/n + 1/n²) → 2/4 = 1/2.

  22. Find lim_{n→∞} (n³ + 1)/(n² + 1).
      Solution: Degrees: numerator 3 > denominator 2 → diverges to +∞.

  23. Find lim_{n→∞} (5n + 2)/(2n² + 7).
      Solution: Degrees: numerator 1 < denominator 2 → limit is 0.

  24. Find lim_{n→∞} 1/n².
      Solution: 0 (since 1/n² → 0 as n → ∞).

  25. Find lim_{n→∞} 5/n.
      Solution: 0 (constant times 1/n).

  26. Find lim_{n→∞} (1/2)ⁿ.
      Solution: Geometric with |r| = 1/2 < 1 → converges to 0.

  27. Find lim_{n→∞} 3ⁿ.
      Solution: r = 3 > 1 → diverges to +∞.

  28. Find lim_{n→∞} (−1/3)ⁿ.
      Solution: |r| = 1/3 < 1 → converges to 0 (oscillates in sign but
      decays).

  29. Find lim_{n→∞} (−2)ⁿ.
      Solution: |r| = 2 > 1 → diverges (oscillating with growing amplitude).

  30. Find lim_{n→∞} (1 + 1/n)ⁿ.
      Solution: Standard limit = e ≈ 2.71828.

  31. Find lim_{n→∞} n^{1/n}.
      Solution: Standard limit = 1.

  32. Find lim_{n→∞} 2ⁿ/n!.
      Solution: Factorials grow faster than exponentials → 0.

  33. Find lim_{n→∞} n!/nⁿ.
      Solution: Bound: 0 ≤ n!/nⁿ ≤ 1/n (since each factor (k/n) ≤ 1 and
      the first is 1/n). By squeeze, → 0.

  34. Find lim_{n→∞} sin(n)/n.
      Solution: −1/n ≤ sin(n)/n ≤ 1/n → both bounds → 0 → by squeeze,
      limit = 0.

  35. Find lim_{n→∞} √(n² + 4)/n.
      Solution: √(n²(1 + 4/n²))/n = √(1 + 4/n²) → √(1 + 0) = 1.

  36. Find lim_{n→∞} √(n² + 4)/(2n + 3).
      Solution: Factor n from numerator: √(n²(1 + 4/n²)) = n√(1 + 4/n²).
      Factor n from denominator: n(2 + 3/n). Quotient: √(1 + 4/n²)/(2 + 3/n)
      → √1/2 = 1/2.

  37. Find lim_{n→∞} (√n + 1)/(√n + 3).
      Solution: Divide numerator and denominator by √n:
      (1 + 1/√n)/(1 + 3/√n) → (1 + 0)/(1 + 0) = 1.

  38. Find lim_{n→∞} (2ⁿ + 3ⁿ)/3ⁿ.
      Solution: (2/3)ⁿ + 1 → 0 + 1 = 1.

  39. Find lim_{n→∞} ln(n)/n.
      Solution: Standard limit = 0.

  40. Find lim_{n→∞} (n² + 1)/(3n² − 2n).
      Solution: Divide by n²: (1 + 1/n²)/(3 − 2/n) → 1/3.

  41. Use the Monotone Convergence Theorem to argue that aₙ = 1 − 1/n²
      converges, and find its limit.
      Solution: Monotonicity: aₙ₊₁ − aₙ = [1 − 1/(n+1)²] − [1 − 1/n²] =
      1/n² − 1/(n+1)² > 0 (since (n+1)² > n² → 1/n² > 1/(n+1)²). So
      strictly increasing. Bounded above by 1 (since 1 − 1/n² < 1). By MCT,
      converges. Limit = lim (1 − 1/n²) = 1 − 0 = 1 (the supremum).

  42. Use the MCT to argue that aₙ = 1 + 1/n² converges.
      Solution: Monotonicity: aₙ₊₁ − aₙ = 1/(n+1)² − 1/n² < 0 → strictly
      decreasing. Bounded below by 1 (since 1 + 1/n² > 1). By MCT, converges.
      Limit = 1 + 0 = 1 (the infimum).

  43. Define a₁ = 1, aₙ₊₁ = (aₙ + 3)/2. Prove the sequence converges and
      find its limit.
      Solution: Fixed point: L = (L + 3)/2 → 2L = L + 3 → L = 3.
      Monotonicity: a₁ = 1, a₂ = 2, a₃ = 5/2 = 2.5, a₄ = 11/4 = 2.75, …
      increasing. Proof: aₙ₊₁ − aₙ = (aₙ + 3)/2 − aₙ = (3 − aₙ)/2. Claim
      aₙ < 3 for all n (induction): a₁ = 1 < 3; if aₙ < 3, then aₙ₊₁ =
      (aₙ + 3)/2 < (3 + 3)/2 = 3. ✓ So aₙ₊₁ − aₙ = (3 − aₙ)/2 > 0 → strictly
      increasing.
      Bounded above by 3.
      By MCT, converges. Limit L = 3. ✓

  44. Find whether aₙ = (−1)ⁿ + 1/n converges.
      Solution: The sequence oscillates between approximately −1 and 1,
      with the 1/n term shrinking. Explicitly: n odd → aₙ = −1 + 1/n →
      −1; n even → aₙ = 1 + 1/n → 1. The odd subsequence → −1, the even
      subsequence → 1. Different limits → the sequence DIVERGES (by
      oscillation).

  45. Find whether aₙ = sin(nπ/2)/n converges.
      Solution: |aₙ| = |sin(nπ/2)|/n ≤ 1/n → 0. So by squeeze, aₙ → 0.
      (The sequence is 1, 0, −1, 0, 1/5, 0, −1/7, … converging to 0.)

  46. Compute lim_{n→∞} (n! · 2ⁿ)/(nⁿ).
      Solution: Bound the terms. For n large: n! · 2ⁿ/nⁿ = 2ⁿ (1·2·…·n)/nⁿ
      ≤ 2ⁿ/n (since each factor (k/n) ≤ 1 and the first factor is 1/n, with
      equality at k = n giving 1). Wait, more carefully:
      n!/nⁿ = (1/n)(2/n)⋯(n/n) ≤ 1/n. So n! · 2ⁿ/nⁿ ≤ 2ⁿ/n → ∞ (diverges).
      Let me check: 2ⁿ/n! would go to 0, but here it's 2ⁿ · n!/nⁿ.
      Actually 2ⁿ · n!/nⁿ = 2ⁿ(1)(2)⋯(n)/nⁿ. For large n, most factors k/n
      are < 1 but the product is still ≤ 1. So this ≤ 2ⁿ → ∞. So the
      sequence DIVERGES to +∞.

  47. Determine whether aₙ = n/eⁿ converges.
      Solution: Exponential beats polynomial. As n → ∞, n/eⁿ → 0. (Use
      L'Hôpital on f(x) = x/eˣ: f′(x) = (1 − x)/eˣ → −∞/∞ form; applying
      L'Hôpital: d/dx(1 − x)/d/dx(eˣ) = −1/eˣ → 0 as x → ∞. So lim x/eˣ = 0,
      and aₙ → 0.) ✓

  48. Determine whether aₙ = n²/eⁿ converges.
      Solution: Apply L'Hôpital twice: lim x²/eˣ = lim 2x/eˣ = lim 2/eˣ = 0.
      So aₙ → 0. ✓

  49. Find lim_{n→∞} (1 − 1/n)ⁿ.
      Solution: (1 − 1/n)ⁿ = [(1 + (−1/n))^n]. As n → ∞, this tends to
      e^{−1} = 1/e. (Standard limit: lim (1 + c/n)ⁿ = e^c.)

  50. Determine whether aₙ = cos(nπ) converges.
      Solution: cos(nπ) = (−1)ⁿ = −1, 1, −1, 1, … It alternates between −1
      and 1. The sequence DIVERGES (oscillates).

  51. Determine whether aₙ = ln(n)/n² converges.
      Solution: n² grows faster than ln(n), so ln(n)/n² → 0. (Use L'Hôpital:
      lim ln(x)/x² = lim (1/x)/(2x) = lim 1/(2x²) = 0.) ✓

  52. Show that aₙ = 1/n is bounded and decreasing, hence converges (MCT).
      Solution: Bounded: 0 < aₙ ≤ 1. Decreasing: aₙ₊₁ − aₙ = 1/(n+1) − 1/n
      = −1/(n(n+1)) < 0. By MCT (decreasing, bounded below by 0), converges.
      Limit: lim 1/n = 0 (the infimum). ✓

  53. Show that aₙ = 2 − 1/n is increasing and bounded, hence convergent.
      Solution: aₙ₊₁ − aₙ = (2 − 1/(n+1)) − (2 − 1/n) = 1/n − 1/(n+1) =
      1/(n(n+1)) > 0 → strictly increasing. Bounded above by 2. By MCT,
      converges. Limit = 2 (the supremum). ✓

  54. Determine the behavior of aₙ = n^n/n!.
      Solution: n^n/n! = nⁿ/(1·2·3⋯n). For large n, n! grows as
      √(2πn)(n/e)ⁿ, so n!/nⁿ ~ √(2πn)/eⁿ → 0. So nⁿ/n! → +∞ (since n!/nⁿ
      → 0, the reciprocal → ∞). Actually, let me be careful: nⁿ/n! grows
      without bound (nⁿ grows as nⁿ, n! grows as (n/e)ⁿ · √(2πn), so
      nⁿ/n! ~ eⁿ/√(2πn) → ∞). So the sequence DIVERGES to +∞.

  55. Compute lim_{n→∞} (1 + 2/n)ⁿ.
      Solution: Standard limit: lim (1 + c/n)ⁿ = e^c. Here c = 2, so limit =
      e² ≈ 7.389. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    A sequence is a function a: ℕ → ℝ, written a₁, a₂, a₃, …, aₙ, …
    aₙ is the n-th TERM.

  EXPLICIT vs. RECURSIVE
    Explicit:   aₙ = f(n)  (formula directly in terms of n).
    Recursive:  aₙ = F(aₙ₋₁, aₙ₋₂, …) with initial term(s).

  ARITHMETIC SEQUENCE
    aₙ = a₁ + (n − 1)d    (common difference d)
    Sum of first N: S_N = (N/2)(a₁ + a_N) = (N/2)(2a₁ + (N − 1)d).
    Convergence: constant if d = 0; diverges if d ≠ 0.

  GEOMETRIC SEQUENCE
    aₙ = a₁ · rⁿ⁻¹        (common ratio r)
    Sum of first N: S_N = a₁(1 − r^N)/(1 − r),  r ≠ 1.
    Infinite series: Σ_{n=0}^∞ rⁿ = 1/(1 − r) for |r| < 1.
    Convergence: |r| < 1 → 0 (converges); r = 1 → a₁ (constant);
    |r| > 1 or r = −1 → diverges.

  MONOTONICITY
    Strictly increasing:   aₙ₊₁ > aₙ
    Nondecreasing:         aₙ₊₁ ≥ aₙ
    Strictly decreasing:   aₙ₊₁ < aₙ
    Nonincreasing:         aₙ₊₁ ≤ aₙ
    Monotonic:             nondecreasing or nonincreasing

  BOUNDEDNESS
    Bounded above:  ∃M: aₙ ≤ M
    Bounded below:  ∃m: aₙ ≥ m
    Bounded:        ∃K: |aₙ| ≤ K

  CONVERGENCE
    lim_{n→∞} aₙ = L   (the terms approach L as n → ∞)
    ε–N definition: ∀ε > 0, ∃N: ∀n > N, |aₙ − L| < ε.

  THREE BEHAVIORS
    Converges to a finite L.
    Diverges to ±∞.
    Diverges by oscillation (e.g., (−1)ⁿ).

  LIMIT LAWS (when lim aₙ = A, lim bₙ = B, both finite)
    lim (aₙ + bₙ) = A + B
    lim (aₙ − bₙ) = A − B
    lim (aₙ bₙ) = AB
    lim (aₙ/bₙ) = A/B,  B ≠ 0
    lim (c aₙ) = cA

  SQUEEZE THEOREM
    If aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L.

  STANDARD LIMITS
    lim 1/n = 0
    lim 1/nᵖ = 0  (p > 0)
    lim c/nᵖ = 0  (p > 0)
    lim rⁿ = 0    (|r| < 1)
    lim rⁿ = +∞   (r > 1)
    lim xⁿ/n! = 0 (any x)
    lim n^{1/n} = 1
    lim (1 + 1/n)ⁿ = e
    lim (1 + c/n)ⁿ = e^c
    lim ln(n)/n = 0
    lim ln(n)/nᵖ = 0  (p > 0)
    lim n/kⁿ = 0  (k > 1)

  GROWTH HIERARCHY (slowest to fastest for large n)
    ln(n)  <  nᵖ (p > 0)  <  rⁿ (r > 1)  <  n!  <  nⁿ

  RATIONAL SEQUENCE RULE
    (a_k n^k + ⋯)/(b_j n^j + ⋯):
      k < j  →  0
      k = j  →  a_k/b_j
      k > j  →  ±∞

  MONOTONE CONVERGENCE THEOREM
    Increasing + bounded above  ⇒  convergent (limit = sup).
    Decreasing + bounded below  ⇒  convergent (limit = inf).

  CONVERGENT ⇒ BOUNDED
    (the converse is false; e.g., (−1)ⁿ is bounded but divergent).

  SUBSEQUENCES
    aₙ → L implies every subsequence → L.
    Different subsequence limits ⇒ original diverges.
    Bolzano-Weierstrass: every bounded sequence has a convergent
    subsequence.

  RECURSIVE SEQUENCE CONVERGENCE
    If aₙ → L and aₙ₊₁ = F(aₙ) with F continuous, then L = F(L)
    (fixed point).

  SEQUENCE vs. SERIES
    Sequence: LIST  a₁, a₂, a₃, …
    Series:   SUM   a₁ + a₂ + a₃ + ⋯ = Σ aₙ
    (Series convergence is defined by the convergence of the sequence of
    partial sums S_N = a₁ + ⋯ + a_N.)

  COMMON MISTAKES
    - Confusing sequence with series
    - Assuming aₙ → 0 implies Σ aₙ converges (FALSE harmonic counterexample)
    - Treating "n → ∞" as a number
    - Confusing limit with an attained term
    - Forgetting divergence by oscillation
    - Misapplying limit laws when limits are infinite
    - Not dividing by highest power of n for rational sequences
    - Confusing |r| < 1 with r < 1
    - Forgetting √(n²) = |n| for n < 0
    - Assuming monotonic implies convergent (needs boundedness)
    - Assuming bounded implies convergent (needs monotonicity)
    - Wrong direction of boundedness in MCT
    - Not multiplying all terms when dividing by nᵖ
    - Confusing recursive and explicit formulas
    - Applying L'Hôpital directly to discrete sequences
    - Forgetting absolute value in ratio test for sequences
    - Squeeze theorem with different bound limits
    - Missing subsequence analysis for divergent sequences
    - Assuming recursive convergence without checking monotonicity + boundedness
    - Not recognizing constant sequences as convergent

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

32. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A sequence is an ordered list of numbers a₁, a₂, a₃, …, aₙ, … defined by a
function from the positive integers to the real numbers. The central question
of the topic is: WHAT HAPPENS TO aₙ AS n BECOMES ARBITRARILY LARGE?

The five operational truths:

  1. THERE ARE THREE POSSIBLE BEHAVIORS.
     A sequence either:
       - CONVERGES to a finite limit L (lim aₙ = L);
       - DIVERGES TO ±∞ (terms grow without bound);
       - DIVERGES BY OSCILLATION (terms fluctuate without settling, e.g.,
         aₙ = (−1)ⁿ).
     Recognizing which mode applies is the first step in analyzing any
     sequence.

  2. MONOTONICITY AND BOUNDEDNESS ARE THE STRUCTURAL PROPERTIES.
     A sequence is monotonic if it consistently moves in one direction (all
     increasing or all decreasing, possibly weakly). It is bounded if all
     terms lie within a finite band. The Monotone Convergence Theorem
     combines these: increasing + bounded above → convergent; decreasing +
     bounded below → convergent. The boundedness direction must match the
     monotonicity direction.

  3. THE LIMIT LAWS AND STANDARD LIMITS COMPUTE MOST CONVERGENT SEQUENCES.
     For finite limits A and B, the sum, difference, product, and quotient
     laws hold. The standard limits (1/n → 0, 1/nᵖ → 0, rⁿ → 0 for |r| < 1,
     xⁿ/n! → 0, n^{1/n} → 1, (1 + 1/n)ⁿ → e, ln(n)/n → 0, etc.) cover the
     most common patterns. The growth hierarchy (log < power < exponential <
     factorial < nⁿ) resolves comparisons.

  4. MONOTONICITY + BOUNDEDNESS → CONVERGENCE (MCT), AND THE CONVERSE OF
     NEITHER ALONE IS TRUE.
     Monotonic alone is insufficient (aₙ = n diverges to ∞); bounded alone is
     insufficient (aₙ = (−1)ⁿ diverges by oscillation). But monotonic +
     bounded (correct direction) guarantees convergence, with the limit
     equal to the supremum (increasing) or infimum (decreasing). This
     theorem is the bridge between qualitative properties and quantitative
     convergence.

  5. SEQUENCES ARE THE FOUNDATION OF SERIES.
     A series is the sum of the terms of a sequence, and its convergence is
     defined by the convergence of the sequence of partial sums S_N = a₁ +
     ⋯ + a_N. The nth-term test (aₙ → 0 necessary for series convergence)
     and the convergence tests (Ratio, Root, Comparison, Integral,
     Alternating) all reduce to sequence-limit questions. Mastering sequences
     is therefore essential for the entire series portion of Calculus 2.

The logical structure of convergence:

  - CONVERGENT ⇒ BOUNDED (every convergent sequence is bounded).
  - BOUNDED ⇏ CONVERGENT (e.g., (−1)ⁿ).
  - MONOTONIC + BOUNDED ⇒ CONVERGENT (MCT).
  - MONOTONIC ⇏ CONVERGENT (e.g., n → ∞).
  - CONVERGENCE of terms ⇏ CONVERGENCE of series (Σ 1/n diverges despite
    1/n → 0).

The distinction between sequence and series is one of the most commonly
confused points: a sequence is a LIST (e.g., 1, 1/2, 1/3, …), a series is
a SUM (e.g., 1 + 1/2 + 1/3 + …). The sequence 1/n converges to 0, but the
series Σ 1/n (harmonic) diverges. This is why the nth-term test for series
is only a NECESSARY condition (aₙ → 0 does not imply Σ aₙ converges).

The connection to infinite series and calculus. A sequence is the "atomic"
object of the sequence-and-series theory: every series convergence question
is a sequence convergence question about partial sums. Infinite series are
sequences of partial sums; power series are series of monomials; Taylor
series are power series built from derivative sequences. The convergence
tools developed for sequences (limit laws, squeeze, MCT, subsequences)
transfer to all these objects.

The practical takeaway: when you encounter a sequence {aₙ}, ask:
  (1) What is the explicit or recursive formula?
  (2) Is it monotonic? (Check difference, ratio, or derivative.)
  (3) Is it bounded? (Above/below/banded.)
  (4) Does it converge? Apply limit laws, standard limits, or MCT.
  (5) If it converges, what is the limit? Compute directly, or use the
      fixed-point equation for recursive sequences.
  (6) If it diverges, in which mode (to +∞, to −∞, by oscillation)?

Master the definitions, the two standard families (arithmetic and geometric),
the structural properties (monotonicity, boundedness), the convergence
classification, the limit techniques, the MCT, and the subsequence theory,
and sequences become a complete and powerful framework for analyzing infinite
processes the foundation for series, power series, and the analytic
structure of calculus.
  `,
  examples: [
    "aₙ = 2n → 2, 4, 6, 8, … (explicit formula)",
    "a₁ = 2, aₙ = aₙ₋₁ + 3 → 2, 5, 8, 11, … (recursive, arithmetic)",
    "aₙ = 5 + 3(n − 1) → 5, 8, 11, 14, … (arithmetic, d = 3)",
    "aₙ = 2(3)ⁿ⁻¹ → 2, 6, 18, 54, … (geometric, r = 3)",
    "aₙ = 1/n → 1, 1/2, 1/3, 1/4, … (strictly decreasing, converges to 0)",
    "aₙ = 1 − 1/n → 0, 1/2, 2/3, 3/4, … (increasing, bounded above by 1, converges to 1)",
    "aₙ = n → 1, 2, 3, 4, … (increasing, unbounded, diverges to +∞)",
    "aₙ = (−1)ⁿ → −1, 1, −1, 1, … (bounded, not monotonic, diverges by oscillation)",
    "aₙ = 5 → 5, 5, 5, … (constant, both nondecreasing and nonincreasing, converges to 5)",
    "aₙ = n/(n + 1) → 1/2, 2/3, 3/4, … (strictly increasing, bounded above by 1, converges to 1)",
    "aₙ = 2ⁿ → 2, 4, 8, 16, … (geometric, r = 2, diverges to +∞)",
    "aₙ = (1/2)ⁿ → 1/2, 1/4, 1/8, … (geometric, |r| < 1, converges to 0)",
    "aₙ = (−1/3)ⁿ → −1/3, 1/9, −1/27, … (oscillates in sign, converges to 0)",
    "aₙ = n² → 1, 4, 9, 16, … (diverges to +∞)",
    "aₙ = 1/n! → 1, 1/2, 1/6, 1/24, … (converges to 0)",
    "aₙ = n! → 1, 2, 6, 24, 120, … (diverges to +∞)",
    "Fibonacci: a₁ = 1, a₂ = 1, aₙ = aₙ₋₁ + aₙ₋₂ → 1, 1, 2, 3, 5, 8, 13, …",
    "a₁ = √2, aₙ₊₁ = √(2 + aₙ) → √2, √(2 + √2), … (increasing, bounded above by 2, converges to 2)",
    "a₁ = 1, aₙ₊₁ = (aₙ + 2)/2 → 1, 3/2, 7/4, 15/8, … (increasing, bounded above by 2, converges to 2)",
    "a₁ = 1, aₙ₊₁ = √(1 + aₙ) → 1, √2, √(1 + √2), … (increasing, bounded above by φ = (1 + √5)/2, converges to φ)",
    "lim_{n→∞} 1/n = 0",
    "lim_{n→∞} 1/nᵖ = 0  (p > 0)",
    "lim_{n→∞} c/nᵖ = 0  (p > 0)",
    "lim_{n→∞} rⁿ = 0  (|r| < 1)",
    "lim_{n→∞} rⁿ = +∞  (r > 1)",
    "lim_{n→∞} rⁿ = 1  (r = 1, constant sequence)",
    "lim_{n→∞} xⁿ/n! = 0  (any real x)",
    "lim_{n→∞} n^{1/n} = 1",
    "lim_{n→∞} (1 + 1/n)ⁿ = e",
    "lim_{n→∞} (1 + c/n)ⁿ = e^c",
    "lim_{n→∞} ln(n)/n = 0",
    "lim_{n→∞} ln(n)/nᵖ = 0  (p > 0)",
    "lim_{n→∞} n/kⁿ = 0  (k > 1)",
    "lim_{n→∞} n²/2ⁿ = 0",
    "lim_{n→∞} n²/eⁿ = 0",
    "lim_{n→∞} 2ⁿ/n! = 0",
    "lim_{n→∞} n!/nⁿ = 0",
    "lim_{n→∞} 2ⁿ/n² = +∞ (diverges)",
    "lim_{n→∞} nⁿ/n! = +∞ (diverges)",
    "Growth hierarchy (slowest to fastest for large n): ln(n) < nᵖ (p > 0) < rⁿ (r > 1) < n! < nⁿ",
    "Rational sequence rule: (a_k n^k + ...)/(b_j n^j + ...) → 0 if k < j; a_k/b_j if k = j; ±∞ if k > j",
    "lim (3n² + 5n − 1)/(2n² + 7) = 3/2",
    "lim (2n + 3)/(n + 1) = 2",
    "lim √(n² + 1)/n = 1",
    "lim √(n² + 4)/(2n + 3) = 1/2",
    "lim sin(n)/n = 0 (by squeeze theorem)",
    "lim (−1)ⁿ/n = 0 (by squeeze theorem)",
    "Squeeze theorem: if aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L",
    "Limit laws: lim(aₙ + bₙ) = A + B; lim(aₙ bₙ) = AB; lim(aₙ/bₙ) = A/B (B ≠ 0)",
    "ε–N definition of limit: for every ε > 0, there exists N such that for all n > N, |aₙ − L| < ε",
    "Convergent ⇒ bounded (necessary condition); converse is false",
    "Monotonic + bounded → convergent (Monotone Convergence Theorem)",
    "Increasing + bounded above → convergent (limit = sup)",
    "Decreasing + bounded below → convergent (limit = inf)",
    "Monotonic alone is insufficient: aₙ = n is monotonic but diverges",
    "Bounded alone is insufficient: aₙ = (−1)ⁿ is bounded but diverges",
    "Every convergent sequence is bounded (necessary condition)",
    "Subsequence of convergent sequence converges to the same limit",
    "Different subsequence limits ⇒ original sequence diverges",
    "Bolzano-Weierstrass: every bounded sequence has a convergent subsequence",
    "Recursive sequence: fixed point L = F(L) gives candidate limit; verify monotonicity and boundedness",
    "Sequence vs. series: sequence is a LIST; series is a SUM",
    "Sequence 1/n → 0 (converges), but series Σ 1/n diverges (harmonic)",
    "aₙ → 0 is NECESSARY but NOT SUFFICIENT for Σ aₙ convergence",
    "Partial sums S_N = a₁ + a₂ + ⋯ + a_N form a sequence; series convergence = convergence of {S_N}",
    "Warning: confusing sequence (list) with series (sum) is a major error",
    "Warning: aₙ → 0 does NOT imply Σ aₙ converges (harmonic counterexample)",
    "Warning: 'n → ∞' is not a number, just a shorthand for 'n grows without bound'",
    "Warning: the limit L is not necessarily attained by any term",
    "Warning: divergence includes oscillation as well as divergence to ±∞",
    "Warning: limit laws require finite limits A and B",
    "Warning: divide by the highest power of n for rational sequences",
    "Warning: |r| < 1 (not r < 1) for geometric convergence",
    "Warning: √(n²) = |n| (not always n)",
    "Warning: monotonic alone does not guarantee convergence",
    "Warning: bounded alone does not guarantee convergence",
    "Warning: MCT requires boundedness in the direction matching monotonicity",
    "Warning: multiply ALL terms when dividing by nᵖ",
    "Warning: recursive and explicit formulas are different",
    "Warning: do not apply L'Hôpital directly to sequences use a continuous extension",
    "Warning: absolute value required in ratio test for sequences",
    "Warning: squeeze theorem requires the SAME limit for both bounds",
    "Warning: subsequence analysis can prove divergence (different limits)",
    "Warning: recursive sequence convergence requires BOTH monotonicity and boundedness checks",
    "Warning: 'lim = ∞' means divergence to ∞, not convergence",
    "Warning: constant sequences DO converge (to the constant)",
    "Warning: eventual properties (for n > N) often suffice for convergence questions",
    "Warning: numerical evidence of convergence is not a proof use analytic methods",
  ],
};

export default topic;