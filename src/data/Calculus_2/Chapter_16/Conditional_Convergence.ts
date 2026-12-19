// filename: ConditionalConvergence.ts

const topic = {
  id: "conditional-convergence",
  title: "Conditional Convergence",
  summary:
    "An expanded, self-contained guide to conditional convergence of infinite series. It develops the definition through absolute values, the alternating harmonic series as the canonical example, the three-way classification (absolute, conditional, divergent), the alternating p-series classification, the cancellation mechanism and partial-sum behavior, the role of the Alternating Series Test, the Riemann Rearrangement Theorem and why absolute convergence is stronger, comparison with the Dirichlet and Abel tests, the relationship to the positive/negative decomposition, a step-by-step procedure, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Conditional convergence occurs when an infinite series converges because of
cancellation between positive and negative terms, but the series does not
converge absolutely.

This is one of the most important ideas in infinite series because it shows
that a series can converge even though the corresponding series of absolute
values diverges. The distinction between absolute and conditional convergence
is not a technicality: it separates series that behave like finite sums (safe
to rearrange, group, and multiply) from series whose convergence is an
artifact of the specific ordering of their terms.

The central idea is this: absolute convergence requires the "total amount" of
the terms (counted without signs) to be finite. Conditional convergence allows
the total amount to be infinite, but achieves a finite sum through a delicate
interplay of positive and negative terms. This makes conditional convergence
FRAGILE: rearranging the terms can change the sum, or even destroy
convergence. It also makes conditional convergence essentially a phenomenon of
alternating (or oscillating) series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and of its partial sums
    Sₙ = a₁ + a₂ + … + aₙ;
  - the definition of convergence: Σ aₙ converges if the sequence (Sₙ) has a
    finite limit, and diverges otherwise;
  - the definition of absolute convergence: Σ aₙ converges absolutely if
    Σ|aₙ| converges;
  - the Absolute Convergence Theorem: if Σ|aₙ| converges, then Σ aₙ converges;
  - the nth-term test for divergence: if aₙ ↛ 0, then Σ aₙ diverges;
  - the p-series test: Σ 1/nᵖ converges iff p > 1, diverges iff p ≤ 1;
  - the harmonic series Σ 1/n, which diverges;
  - the Alternating Series Test (Leibniz test): if bₙ ≥ 0, bₙ → 0, and bₙ is
    eventually decreasing, then Σ (−1)ⁿ⁻¹ bₙ converges;
  - the Alternating Series Remainder Estimate: for an alternating series
    satisfying the test, the error after N terms is bounded by the first
    omitted term b_{N+1};
  - the geometric series test: Σ rⁿ converges iff |r| < 1;
  - the Comparison Test and Limit Comparison Test for positive-term series;
  - the Ratio Test and Root Test for absolute convergence;
  - the notion of rearrangement of a series: any reordering of the terms into
    a different sequence;
  - the concept of the supremum and infimum (needed for the rearrangement
    discussion);
  - the basic limits: lim_{n→∞} 1/nᵖ = 0 (p > 0), lim_{n→∞} ln n/n = 0,
    lim_{n→∞} n^(1/n) = 1.

The single most important prerequisite is fluency with the ALTERNATING SERIES
TEST and with the ABSOLUTE CONVERGENCE TEST. Conditional convergence is
defined as "convergent but not absolutely convergent," so both tests are
needed to identify it. The typical problem is: show the series converges
(usually via the Alternating Series Test) and show the absolute series
diverges (usually via the p-test or comparison).

The second most important prerequisite is understanding the CANCELLATION
MECHANISM: why alternating signs can turn a divergent positive-term series
into a convergent alternating series. This is the conceptual heart of the
topic and is essential for the rearrangement discussion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF CONDITIONAL CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have:

  Σₙ₌₁^∞ aₙ.

DEFINITION

  The series Σ aₙ is CONDITIONALLY CONVERGENT if:

    (i)  Σₙ₌₁^∞ aₙ converges (in the ordinary sense), AND
    (ii) Σₙ₌₁^∞ |aₙ| diverges.

SO THERE ARE TWO CONDITIONS

  1. The ORIGINAL series converges.
  2. The ABSOLUTE-VALUE series diverges.

THEREFORE

  Conditional Convergence = Convergence + Failure of Absolute Convergence.

THE KEY PHRASE

  "Converges, but not absolutely."

  This is the standard shorthand for conditional convergence, and it captures
  the essence: the series converges (good), but its absolute-value series
  does not (the convergence is fragile).

THE CONTRAST WITH ABSOLUTE CONVERGENCE

  ABSOLUTELY CONVERGENT: Σ aₙ converges AND Σ|aₙ| converges.

  CONDITIONALLY CONVERGENT: Σ aₙ converges AND Σ|aₙ| diverges.

  DIVERGENT: Σ aₙ does not converge.

  (The fourth logical possibility "Σ aₙ diverges AND Σ|aₙ| converges" is
  IMPOSSIBLE by the Absolute Convergence Theorem, which says Σ|aₙ| convergent
  implies Σ aₙ convergent.)

THE IMPORTANT NOTE

  Conditional convergence can ONLY occur for series with terms of BOTH signs
  (infinitely many positive terms and infinitely many negative terms). A
  series with all nonnegative terms has Σ|aₙ| = Σ aₙ, so "convergent" and
  "absolutely convergent" coincide. Conditional convergence is specifically a
  phenomenon of mixed-sign series, typically alternating series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CLASSIC EXAMPLE: THE ALTERNATING HARMONIC SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most famous example is the ALTERNATING HARMONIC SERIES:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n.

WRITTEN OUT

  1 − 1/2 + 1/3 − 1/4 + 1/5 − 1/6 + …

The terms alternate:

  +, −, +, −, +, −, …

STEP 1: THE ORIGINAL SERIES CONVERGES

  Apply the Alternating Series Test with bₙ = 1/n.

  - bₙ = 1/n > 0 for all n ≥ 1. ✓
  - bₙ → 0 as n → ∞. ✓
  - bₙ is decreasing: 1 > 1/2 > 1/3 > …. ✓

  By the Alternating Series Test, the series converges.

  In fact, the exact sum is known:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/n = ln 2.

STEP 2: THE ABSOLUTE SERIES DIVERGES

  Take absolute values:

    Σₙ₌₁^∞ |(−1)ⁿ⁻¹/n| = Σₙ₌₁^∞ 1/n.

  This is the HARMONIC SERIES, which diverges (p-series with p = 1).

STEP 3: CLASSIFY

  The original series converges, but the absolute series diverges. Therefore:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/n is CONDITIONALLY CONVERGENT.

WHY THIS EXAMPLE IS CANONICAL

  - It is the simplest alternating series with divergent absolute series.
  - Its sum (ln 2) is known and meaningful.
  - It is the standard counterexample to "convergent ⇒ absolutely convergent."
  - It is the standard illustration of the Riemann Rearrangement Theorem
    (Section 15).
  - It appears throughout analysis (power series at the boundary, Fourier
    series, harmonic-like sums).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY IS IT CALLED "CONDITIONAL"?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word CONDITIONAL means that convergence DEPENDS ON A CONDITION in this
case, the alternating signs (or, more precisely, the specific interleaving of
positive and negative terms).

THE CANCELLATION MECHANISM

  Consider:

    1 − 1/2 + 1/3 − 1/4 + ….

  The positive terms and negative terms partially cancel one another. This
  cancellation is what produces convergence.

REMOVE THE SIGNS

  If we remove the signs and make every term positive:

    1 + 1/2 + 1/3 + 1/4 + …,

  the cancellation disappears, and the series diverges (harmonic series).

THEREFORE

  The convergence of the alternating harmonic series is DEPENDENT ON THE
  CONDITION that the terms alternate in sign. Without that condition, the
  series diverges.

THE TERMINOLOGICAL CONTRAST

  - ABSOLUTE CONVERGENCE: convergence that does not depend on the signs
    (the absolute-value series also converges).
  - CONDITIONAL CONVERGENCE: convergence that depends on the signs
    (the absolute-value series diverges).

  This is precisely why the two notions are named as they are: "absolute"
  means convergence unconditionally (regardless of signs); "conditional"
  means convergence conditioned on the specific sign pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CONDITIONAL VS. ABSOLUTE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This distinction is extremely important in the theory of infinite series.

SUPPOSE WE HAVE A SERIES:

  Σ aₙ.

ABSOLUTELY CONVERGENT

  If:

    Σ |aₙ| converges,

  then the series is ABSOLUTELY CONVERGENT (and, by the Absolute Convergence
  Theorem, Σ aₙ also converges).

CONDITIONALLY CONVERGENT

  If:

    Σ aₙ converges but Σ |aₙ| diverges,

  then the series is CONDITIONALLY CONVERGENT.

THE DIFFERENCE IN BEHAVIOR

  Absolutely convergent series behave like FINITE SUMS:
    - Rearrangements preserve the sum.
    - Groupings preserve the sum.
    - Products of series (Cauchy products) work cleanly.
    - The sum is intrinsic to the set of terms.

  Conditionally convergent series do NOT behave like finite sums:
    - Rearrangements can change the sum (Riemann Rearrangement Theorem).
    - Groupings can change the sum.
    - Products of series are delicate.
    - The sum depends on the ORDER of the terms.

THE PRACTICAL IMPORTANCE

  In applications (power series, Fourier series, probability expectations),
  absolute convergence is what guarantees that manipulations are safe. When
  only conditional convergence holds, one must be extremely careful about
  rearranging, grouping, or multiplying series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE THREE MAIN POSSIBILITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every series can be classified into one of three categories based on the two
tests (convergence of Σ aₙ and convergence of Σ|aₙ|).

THE CLASSIFICATION TABLE

  ORIGINAL SERIES    ABSOLUTE SERIES    CLASSIFICATION
  ──────────────────────────────────────────────────────────────
  converges          converges          absolutely convergent
  converges          diverges           conditionally convergent
  diverges           diverges           divergent
  diverges           converges          IMPOSSIBLE (by the Absolute
                                         Convergence Theorem)

THE KEY CASE FOR CONDITIONAL CONVERGENCE

  Σ aₙ converges but Σ|aₙ| diverges.

THE IMPOSSIBLE CASE

  The case "Σ aₙ diverges but Σ|aₙ| converges" cannot occur. The Absolute
  Convergence Theorem states that Σ|aₙ| convergent implies Σ aₙ convergent,
  so this combination is logically impossible. This is why the classification
  has only three categories, not four.

THE DECISION PROCEDURE

  Given a series Σ aₙ, follow this procedure:

  STEP 1: Check the nth-term test. If aₙ ↛ 0, the series DIVERGES. Stop.

  STEP 2: Test the absolute series Σ|aₙ|:
    - If Σ|aₙ| converges → ABSOLUTELY CONVERGENT. Stop.
    - If Σ|aₙ| diverges → continue to Step 3.

  STEP 3: Test the original series Σ aₙ:
    - If Σ aₙ converges → CONDITIONALLY CONVERGENT. Stop.
    - If Σ aₙ diverges → DIVERGENT. Stop.

THE LOGIC BEHIND THE PROCEDURE

  The procedure tests the STRONGER condition first (absolute convergence).
  If absolute convergence holds, we are done. If not, we test the weaker
  condition (ordinary convergence). The final classification records which
  level of convergence holds.

  Testing absolute convergence first is efficient because:
    - The absolute series Σ|aₙ| is a positive-term series, so all the
      positive-term tests (comparison, limit comparison, ratio, root,
      integral, p-series) apply directly.
    - If absolute convergence holds, the Absolute Convergence Theorem
      immediately gives ordinary convergence, so Step 3 is unnecessary.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. HOW TO DETERMINE CONDITIONAL CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose you are given:

  Σ aₙ.

Use this systematic procedure.

STEP 1: TEST THE ORIGINAL SERIES

  Determine whether:

    Σ aₙ

  converges.

  - If it diverges, the series is simply DIVERGENT. Stop.
  - If it converges, continue to Step 2.

  For alternating series, the Alternating Series Test is usually the right
  tool. For non-alternating mixed-sign series, other tools (Dirichlet test,
  Abel test, absolute convergence test) may be needed.

STEP 2: TAKE THE ABSOLUTE VALUES

  Form:

    Σ |aₙ|.

  This is a positive-term series, so all positive-term tests apply.

STEP 3: TEST THE ABSOLUTE-VALUE SERIES

  If:

    Σ |aₙ| converges,

  then the series is ABSOLUTELY CONVERGENT. Stop.

  If:

    Σ |aₙ| diverges

  while the original series converges, then the series is CONDITIONALLY
  CONVERGENT. Stop.

THE ORDER MATTERS

  There are two valid orders:

  ORDER A (absolute first):
    1. Test Σ|aₙ|.
       - If converges → ABSOLUTELY CONVERGENT.
       - If diverges → test Σ aₙ.
         - If converges → CONDITIONALLY CONVERGENT.
         - If diverges → DIVERGENT.

  ORDER B (original first):
    1. Test Σ aₙ.
       - If diverges → DIVERGENT.
       - If converges → test Σ|aₙ|.
         - If converges → ABSOLUTELY CONVERGENT.
         - If diverges → CONDITIONALLY CONVERGENT.

  Both orders give the same classification. Order A is often more efficient
  because the absolute series is a positive-term series with all standard
  tests available, and absolute convergence (when it holds) gives the
  strongest conclusion immediately.

THE PRACTICAL NOTE

  For the standard textbook problems (usually alternating series),
  testing Σ|aₙ| first is usually easier because Σ|aₙ| is a p-series or a
  simple comparison problem, and the verdict (convergent or divergent)
  determines the classification immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CONDITIONAL CONVERGENCE AND THE ALTERNATING SERIES TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conditional convergence frequently appears with alternating series, because
the Alternating Series Test is the main tool for detecting convergence of
alternating series without absolute convergence.

RECALL THE ALTERNATING SERIES TEST

  For:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹ · bₙ,

  the series converges if:

    (i)  lim_{n→∞} bₙ = 0, and
    (ii) bₙ is eventually decreasing.

IF THE ABSOLUTE SERIES DIVERGES

  If the corresponding absolute series:

    Σ bₙ

  diverges, then the original alternating series is CONDITIONALLY CONVERGENT.

THE COMMON PATTERN

  Alternating Series Test (gives convergence) + Divergent absolute series
  (gives failure of absolute convergence) = CONDITIONAL CONVERGENCE.

  This is the standard workflow for the majority of conditional-convergence
  problems.

THE IMPORTANT CAVEAT

  The Alternating Series Test gives CONVERGENCE, not ABSOLUTE CONVERGENCE.
  To classify as conditional, you must ALSO test the absolute series and show
  it diverges. Many students mistakenly say "the Alternating Series Test
  gives conditional convergence" this is wrong. The Alternating Series
  Test gives ordinary convergence; the divergence of the absolute series is
  what makes it conditional.

  EXAMPLE: For Σ (−1)ⁿ⁻¹/n²:

    - Alternating Series Test gives convergence.
    - Absolute series Σ 1/n² converges.
    - So the series is ABSOLUTELY CONVERGENT, not conditional.

  For Σ (−1)ⁿ⁻¹/n:

    - Alternating Series Test gives convergence.
    - Absolute series Σ 1/n diverges.
    - So the series is CONDITIONALLY CONVERGENT.

  The Alternating Series Test is the same in both cases; the classification
  depends on the absolute series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: ALTERNATING HARMONIC SERIES (FULL WORKFLOW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n.

STEP 1: TEST THE ORIGINAL SERIES

  Let bₙ = 1/n.

  - bₙ → 0: lim_{n→∞} 1/n = 0. ✓
  - bₙ decreasing: 1 > 1/2 > 1/3 > …. ✓

  By the Alternating Series Test: the original series CONVERGES.

STEP 2: TEST ABSOLUTE CONVERGENCE

  Take absolute values:

    Σ |(−1)ⁿ⁻¹/n| = Σ 1/n.

  This is the Harmonic Series, which DIVERGES (p-series with p = 1).

STEP 3: CLASSIFY

  Original series converges, absolute series diverges. Therefore:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/n is CONDITIONALLY CONVERGENT.

THE FULL PICTURE

  - The original series sums to ln 2 (exact value known).
  - The absolute series is the harmonic series (diverges to +∞).
  - The convergence is due entirely to the alternation of signs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ANOTHER IMPORTANT EXAMPLE: ALTERNATING p-SERIES WITH p = 1/2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/√n.

Rewrite:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n^(1/2).

STEP 1: ORIGINAL SERIES

  Here bₙ = 1/n^(1/2).

  - bₙ → 0: lim_{n→∞} 1/√n = 0. ✓
  - bₙ decreasing: 1/√n decreases with n. ✓

  By the Alternating Series Test, the original series CONVERGES.

STEP 2: ABSOLUTE SERIES

  Take absolute values:

    Σₙ₌₁^∞ 1/√n = Σ 1/n^(1/2).

  This is a p-series with p = 1/2. Since p = 1/2 ≤ 1, the series DIVERGES.

STEP 3: CLASSIFY

  Original series converges, absolute series diverges. Therefore:

    Σₙ₌₁^∞ (−1)ⁿ⁻¹/√n is CONDITIONALLY CONVERGENT.

THE LESSON

  The exponent p = 1/2 < 1 gives a divergent absolute series but a convergent
  alternating series. This is the borderline regime (0 < p ≤ 1) where
  conditional convergence occurs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE GENERAL ALTERNATING p-SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A very useful family is:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/nᵖ.

This family can be classified completely by the value of p.

IF p > 1: ABSOLUTELY CONVERGENT

  The absolute-value series is:

    Σ 1/nᵖ.

  Since p > 1, it converges (p-series test). Therefore, by the Absolute
  Convergence Theorem, the original series converges, and it is ABSOLUTELY
  CONVERGENT.

IF 0 < p ≤ 1: CONDITIONALLY CONVERGENT

  The Alternating Series Test gives convergence: bₙ = 1/nᵖ → 0 and is
  decreasing (for p > 0).

  But:

    Σ 1/nᵖ

  diverges (p ≤ 1).

  Therefore, the series is CONDITIONALLY CONVERGENT.

IF p ≤ 0: DIVERGENT

  The terms are 1/nᵖ = n^(−p) with −p ≥ 0. As n → ∞, these terms do NOT
  approach 0 (they approach 1 if p = 0, or grow without bound if p < 0).

  By the nth-term test, the series DIVERGES.

THE CLASSIFICATION TABLE

  p > 1        →  ABSOLUTELY CONVERGENT
  0 < p ≤ 1    →  CONDITIONALLY CONVERGENT
  p ≤ 0        →  DIVERGENT

THE BOUNDARY CASE p = 1

  At p = 1, the absolute series is the harmonic series (diverges), and the
  original is the alternating harmonic series (converges). So p = 1 falls in
  the "conditionally convergent" category.

THE IMPORTANCE OF MEMORIZING THIS TABLE

  This table is one of the most frequently used classifications in calculus
  courses and applications. It is worth committing to memory.

THE GENERAL PRINCIPLE

  For any alternating p-series Σ (−1)ⁿ⁻¹/nᵖ, the classification is determined
  entirely by p:
    - p > 1: absolute convergence (absolute series converges).
    - 0 < p ≤ 1: conditional convergence (absolute series diverges, but
      alternating series converges).
    - p ≤ 0: divergence (terms do not approach 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. CONDITIONAL CONVERGENCE AND CANCELLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let's examine more closely why cancellation matters and how it produces
conditional convergence.

THE POSITIVE AND NEGATIVE PARTS

  Consider the alternating harmonic series:

    1 − 1/2 + 1/3 − 1/4 + 1/5 − ….

  The positive terms alone are:

    1 + 1/3 + 1/5 + 1/7 + …

  The negative terms alone are:

    −1/2 − 1/4 − 1/6 − 1/8 − ….

  Each group individually DIVERGES (the positive group to +∞, the negative
  group to −∞). This is a general fact about conditionally convergent series
  (Section 16): the positive and negative parts each diverge to ±∞.

  But when COMBINED (interleaved), the positive and negative terms partially
  cancel. The alternating cancellation becomes increasingly precise, and the
  partial sums converge to a finite limit.

THE FUNDAMENTAL INTUITION

  Conditional convergence is a TUG-OF-WAR between:
    - the positive terms, which push the sum toward +∞, and
    - the negative terms, which push the sum toward −∞.

  If the positive and negative contributions were finite (absolute
  convergence), the tug-of-war would be settled trivially (the sum is the
  difference of two finite numbers).

  If the positive and negative contributions are both infinite (conditional
  convergence), the tug-of-war has an infinite "budget" on each side, but
  the carefully choreographed alternation produces a finite net result.

  This is why the ORDER matters: different choreographies produce different
  net results (Riemann Rearrangement Theorem).

THE ANALOGY

  - Absolutely convergent: total income and total expenses are both finite.
    The net balance is well-defined regardless of transaction order.
  - Conditionally convergent: total income and total expenses are both
    infinite, but the flow is balanced. The net balance is an artifact of
    the specific transaction order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PARTIAL SUMS OF A CONDITIONALLY CONVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A useful way to understand conditional convergence is through the behavior of
the partial sums.

THE ALTERNATING HARMONIC SERIES

  For:

    1 − 1/2 + 1/3 − 1/4 + 1/5 − …,

  the partial sums are:

    S₁ = 1,
    S₂ = 1 − 1/2 = 1/2,
    S₃ = 1 − 1/2 + 1/3 = 5/6 ≈ 0.8333,
    S₄ = 5/6 − 1/4 = 7/12 ≈ 0.5833,
    S₅ = 7/12 + 1/5 = 47/60 ≈ 0.7833,
    …

THE OSCILLATION PATTERN

  - The ODD partial sums (S₁, S₃, S₅, …) decrease: S₁ > S₃ > S₅ > ….
  - The EVEN partial sums (S₂, S₄, S₆, …) increase: S₂ < S₄ < S₆ < ….
  - Every even partial sum is LESS than every odd partial sum: S₂ < S₄ < … <
    S₅ < S₃ < S₁.
  - The gaps between consecutive partial sums are the terms: S_{n+1} − Sₙ =
    (−1)ⁿ/(n+1), which shrink to 0.

THE SQUEEZE PHENOMENON

  The odd partial sums and even partial sums "squeeze" toward each other. The
  common limit is:

    ln 2 ≈ 0.6931.

  So:

    Sₙ → ln 2.

  This is the convergence of the alternating harmonic series.

THE CONTRAST WITH THE ABSOLUTE SERIES

  For the absolute series:

    1 + 1/2 + 1/3 + 1/4 + …,

  the partial sums are:

    T₁ = 1,
    T₂ = 1.5,
    T₃ ≈ 1.833,
    T₄ ≈ 2.083,
    …

  They continually increase (all terms are positive), and they grow without
  bound (the harmonic series diverges).

  So the absolute series diverges to +∞, in contrast to the alternating
  series converging to ln 2.

THE FUNDAMENTAL DIFFERENCE

  - Alternating series: partial sums OSCILLATE around the limit, with
    shrinking amplitude. Convergence.
  - Absolute series: partial sums INCREASE monotonically, without bound.
    Divergence.

  This contrast is the essence of conditional convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CONDITIONAL CONVERGENCE DOES NOT MEAN "ALMOST DIVERGENT"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word "conditional" can sometimes sound like the series is only barely
convergent, or that it might as well be divergent. This is a misunderstanding.

THE PRECISE MEANING

  Mathematically, "conditionally convergent" has a precise meaning:

    Σ aₙ converges while Σ|aₙ| diverges.

  It is not merely a weaker numerical approximation. It describes the
  fundamental behavior of the series when its signs are retained versus
  removed.

THE CONVERGENCE IS GENUINE

  A conditionally convergent series converges in the full sense: the partial
  sums approach a specific finite limit. For the alternating harmonic series,
  the limit is ln 2, and the partial sums approach it with error controlled
  by the first omitted term.

  There is nothing "approximate" about this convergence. It is a genuine
  limit.

WHAT "CONDITIONAL" REALLY MEANS

  "Conditional" refers to the fact that the convergence depends on the
  CONDITION of alternating signs. If the signs are changed (e.g., by taking
  absolute values), the series diverges. The convergence is conditional on
  the specific sign pattern.

THE ANALOGY

  A conditionally convergent series is like a ball balanced on a hilltop:
  the balance is real, but the slightest perturbation (rearranging the terms)
  can knock it off. An absolutely convergent series is like a ball at the
  bottom of a bowl: any perturbation (rearrangement) returns it to the same
  resting position (same sum).

  Both are "genuine" equilibria, but one is fragile and the other is robust.

THE IMPORTANT LESSON

  Do not dismiss conditional convergence as "almost divergent." It is a
  full-fledged convergence phenomenon with distinct properties (fragility
  under rearrangement), and it is central to the theory of infinite series.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. REARRANGING CONDITIONALLY CONVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is one of the most interesting consequences of conditional convergence,
and one of the main reasons absolute convergence is considered stronger.

THE CONTRAST

  For an ABSOLUTELY CONVERGENT series, rearranging the terms does not change
  the sum. Every rearrangement has the same sum as the original.

  For a CONDITIONALLY CONVERGENT series, rearranging the terms CAN change
  the sum (or destroy convergence entirely).

THE EXAMPLE

  The alternating harmonic series:

    1 − 1/2 + 1/3 − 1/4 + 1/5 − …

  converges to:

    ln 2 ≈ 0.6931.

  A specific rearrangement:

    1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + 1/9 + 1/11 − 1/6 + …

  (each negative term preceded by two positive terms) converges to:

    (3/2) ln 2 ≈ 1.0397.

  The sum has CHANGED (from ln 2 to (3/2) ln 2) purely by rearranging the
  terms. The set of terms is the same; only the order is different.

THE RIEMANN REARRANGEMENT THEOREM

  The general result is dramatic:

    If Σ aₙ is a conditionally convergent real series, then:
      - For any real number L, there is a rearrangement that sums to L.
      - There is a rearrangement that diverges to +∞.
      - There is a rearrangement that diverges to −∞.
      - There is a rearrangement whose partial sums fail to have a limit
        at all.

  In other words, a conditionally convergent series can be rearranged to
  produce ANY behavior you want. The "sum" is completely an artifact of the
  ordering.

THE PROOF IDEA

  The proof uses the positive/negative decomposition: in a conditionally
  convergent series, the positive terms sum to +∞ and the negative terms sum
  to −∞ (Section 16). To rearrange and converge to L:
    - Take enough positive terms to push the partial sum above L.
    - Then take enough negative terms to push it below L.
    - Then take enough positive terms to push it above L again.
    - Continue, using enough terms at each step to stay within a shrinking
      tolerance of L.

  Since the individual terms approach 0 (necessary for convergence), the
  overshoots and undershoots can be made arbitrarily small, and the process
  converges to L.

WHY THIS MATTERS

  This result shows that conditional convergence is fundamentally different
  from absolute convergence. The sum of a conditionally convergent series is
  NOT an intrinsic property of the set of terms; it depends on the ORDER.

  For absolutely convergent series, the sum IS intrinsic (rearrangement
  invariant), which is what makes them safe to manipulate in analysis.

THE PRACTICAL CONSEQUENCE

  When manipulating a conditionally convergent series (reordering, grouping,
  multiplying), you CANNOT assume the sum stays the same. Only absolutely
  convergent series are safe for such manipulations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE POSITIVE/NEGATIVE DECOMPOSITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A useful characterization of conditional convergence involves the positive and
negative parts of the terms.

THE DECOMPOSITION

  For each term aₙ, define:

    aₙ⁺ = max(aₙ, 0)    (the positive part),
    aₙ⁻ = max(−aₙ, 0)   (the negative part).

  Then:

    aₙ = aₙ⁺ − aₙ⁻,
    |aₙ| = aₙ⁺ + aₙ⁻.

THE THEOREM

  For a conditionally convergent series Σ aₙ:

    Σ aₙ⁺ diverges to +∞,
    Σ aₙ⁻ diverges to +∞.

  (In other words, the positive terms alone form a divergent series, and the
  negative terms alone form a divergent series. Both diverge to +∞ in
  magnitude.)

THE PROOF

  Suppose Σ aₙ converges (conditional) and Σ|aₙ| diverges.

  If both Σ aₙ⁺ and Σ aₙ⁻ converged, then:

    Σ |aₙ| = Σ aₙ⁺ + Σ aₙ⁻ < ∞,

  contradicting the divergence of Σ|aₙ|. So at least one of Σ aₙ⁺ or Σ aₙ⁻
  diverges.

  Now suppose Σ aₙ⁺ converges (to P) and Σ aₙ⁻ diverges (to +∞). Then:

    Σ aₙ = Σ aₙ⁺ − Σ aₙ⁻ → P − ∞ = −∞,

  contradicting the convergence of Σ aₙ. So Σ aₙ⁻ cannot diverge alone.

  Similarly, Σ aₙ⁺ cannot diverge alone (if Σ aₙ⁻ converges to Q and Σ aₙ⁺
  diverges to +∞, then Σ aₙ → +∞ − Q = +∞, contradicting convergence).

  Therefore both Σ aₙ⁺ and Σ aₙ⁻ must diverge to +∞. ∎

THE INTERPRETATION

  In a conditionally convergent series:
    - The positive terms alone sum to +∞.
    - The negative terms alone sum to −∞.
    - The interleaving of the two infinite sums produces a finite limit.

  This is why rearrangement can change the sum: any reordering that shifts
  the balance between the positive and negative contributions changes the
  limit.

THE CONTRAST WITH ABSOLUTE CONVERGENCE

  In an absolutely convergent series:
    - Both Σ aₙ⁺ and Σ aₙ⁻ converge (to finite values).
    - The sum equals (sum of positive terms) − (sum of negative terms),
      with both sums finite.
    - The sum is intrinsic to the set of terms (rearrangement invariant).

  The positive/negative decomposition is the cleanest way to see the
  structural difference between the two types of convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ALTERNATING SERIES REMAINDER ESTIMATE FOR CONDITIONALLY CONVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conditionally convergent series that satisfy the Alternating Series Test come
with a built-in error estimate. This is one of the practical advantages of
alternating series over general conditionally convergent series.

THE REMAINDER ESTIMATE

  For:

    S = Σₙ₌₁^∞ (−1)ⁿ⁻¹ bₙ

  satisfying the Alternating Series Test (bₙ decreasing, bₙ → 0), the error
  after N terms is bounded by the first omitted term:

    |R_N| = |S − S_N| ≤ b_{N+1}.

THIS APPLIES TO CONDITIONALLY CONVERGENT ALTERNATING SERIES

  Since conditionally convergent alternating series satisfy the Alternating
  Series Test, they inherit the remainder estimate.

  EXAMPLE: For the alternating harmonic series, the error after N terms is
  bounded by 1/(N+1). For 3-digit accuracy (error ≤ 0.001), you need N ≥ 1000.

THE SIGN OF THE REMAINDER

  The remainder has the same sign as the first omitted term:

    R_N has the same sign as (−1)^N b_{N+1}.

  (For Σ (−1)ⁿ⁻¹ bₙ.)

  So the partial sums alternate between overestimates and underestimates of
  the true sum.

THE CAVEAT

  This remainder estimate applies ONLY to alternating series satisfying the
  Alternating Series Test. General conditionally convergent series (those
  not of alternating form) do NOT have such a simple estimate; their error
  analysis requires more delicate methods.

THE COMPARISON WITH ABSOLUTE CONVERGENCE

  For absolutely convergent series, the remainder estimate depends on the
  specific series (ratio test for geometric/factorial series, integral test
  for p-series, etc.). There is no universal estimate.

  For conditionally convergent alternating series, there IS a universal
  estimate (the first omitted term), which is simple and useful.

  This is a happy coincidence: conditional convergence is fragile under
  rearrangement, but when it comes from an alternating series, the error
  estimate is as simple as possible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. DIRICHLET AND ABEL TESTS (CONDITIONAL CONVERGENCE BEYOND ALTERNATING)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Not all conditionally convergent series are alternating. The Dirichlet and
Abel tests handle more general oscillation patterns.

DIRICHLET'S TEST

  Suppose:
    (i)  the partial sums of Σ bₙ are bounded: |B_N| ≤ M for all N, where
         B_N = b₁ + b₂ + … + b_N;
    (ii) aₙ is a decreasing sequence with aₙ → 0.

  Then Σ aₙ bₙ converges.

THE CLASSICAL APPLICATION

  Take bₙ = (−1)ⁿ⁻¹ (partial sums bounded by 1) and aₙ = 1/nᵖ (decreasing to 0
  for p > 0). This recovers the Alternating Series Test.

  More generally: take bₙ = sin(nθ) or cos(nθ) (partial sums bounded for θ
  not a multiple of 2π) and aₙ decreasing to 0. This handles series like
  Σ (sin n)/n or Σ (cos n)/n².

EXAMPLE: Σ (sin n)/n

  - bₙ = sin n: partial sums Σ_{k=1}^N sin k are bounded (standard
    trig-sum bound).
  - aₙ = 1/n: decreasing to 0.

  By Dirichlet's test, the series CONVERGES.

  To classify: absolute series is Σ |sin n|/n. Since |sin n| ≥ c > 0 on a
  positive-density set of n, Σ |sin n|/n diverges (comparison with harmonic
  on that subset). Therefore:

    Σ (sin n)/n is CONDITIONALLY CONVERGENT.

THE IMPORTANT PATTERN

  Dirichlet's test detects convergence of series whose "sign" oscillates in a
  more complex pattern than strict alternation. When the corresponding
  absolute series diverges, the result is conditional convergence.

ABEL'S TEST

  Suppose:
    (i)  Σ bₙ converges;
    (ii) aₙ is a bounded monotonic sequence.

  Then Σ aₙ bₙ converges.

ABEL'S TEST AS AN EXTENSION

  Abel's test is a "summation-by-parts" version of Dirichlet's test. It is
  less commonly needed for elementary conditional-convergence problems but
  is important in advanced analysis.

THE SCOPE OF THIS GUIDE

  For standard calculus and introductory analysis problems, the Alternating
  Series Test handles the vast majority of conditional-convergence cases.
  Dirichlet's test is the next level of generality, needed for oscillatory
  series that are not strictly alternating. Abel's test appears less often
  at this level.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. A STEP-BY-STEP PROCEDURE FOR CLASSIFYING A SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When asked to classify a series Σ aₙ, follow these steps.

STEP 1: CHECK THE nth-TERM TEST

  Compute lim_{n→∞} aₙ. If it is not 0 (or does not exist), the series
  DIVERGES. Stop.

STEP 2: TEST THE ABSOLUTE SERIES

  Form Σ|aₙ|. This is a positive-term series.

  Apply the standard positive-term tests:
    - p-series test (if |aₙ| ~ 1/nᵖ),
    - Comparison Test,
    - Limit Comparison Test,
    - Ratio Test (if |aₙ₊₁/aₙ| → L),
    - Root Test (if |aₙ|^(1/n) → L),
    - Integral Test (if |aₙ| is decreasing and integrable).

  - If Σ|aₙ| converges → ABSOLUTELY CONVERGENT. Stop.
  - If Σ|aₙ| diverges → continue to Step 3.

STEP 3: TEST THE ORIGINAL SERIES

  - If the series is alternating: apply the Alternating Series Test.
    - If it converges → CONDITIONALLY CONVERGENT. Stop.
    - If it diverges → DIVERGENT. Stop.
  - If the series is not strictly alternating: consider Dirichlet's test or
    other cancellation-based tests.
  - If the series has the same sign eventually: it diverges (since the
    absolute series already diverged).

STEP 4: REPORT

  State the final classification:
    - ABSOLUTELY CONVERGENT,
    - CONDITIONALLY CONVERGENT, or
    - DIVERGENT.

THE PRIORITY ORDER

  1. nth-term test (necessary condition, easy to check).
  2. Absolute convergence test (stronger condition).
  3. Ordinary convergence test (weaker condition, needed only if Step 2 fails).

THE UNDERLYING LOGIC

  The logic is a nested test of increasingly weaker convergence conditions:
    - If the strongest condition (absolute convergence) holds, we're done.
    - If not, we test the weaker condition (ordinary convergence).
    - If that fails too, the series diverges.

THE PRACTICAL NOTE

  For alternating series, the workflow is usually:
    (a) Alternating Series Test (convergence) easy to check.
    (b) p-series or comparison test on Σ|aₙ| usually straightforward.
  The verdict in (b) determines the classification: convergent → absolute;
  divergent → conditional.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 19.1 (ALTERNATING HARMONIC)

  Classify Σ (−1)ⁿ⁻¹/n.

  Step 1: aₙ = (−1)ⁿ⁻¹/n → 0. ✓
  Step 2: |aₙ| = 1/n; Σ 1/n diverges (harmonic).
  Step 3: Alternating Series Test: 1/n decreasing, → 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.2 (ALTERNATING p = 2)

  Classify Σ (−1)ⁿ⁻¹/n².

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n²; Σ 1/n² converges (p = 2 > 1).
  Step 3: Not needed (absolute convergence already established).
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.3 (ALTERNATING p = 1/2)

  Classify Σ (−1)ⁿ⁻¹/√n.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/√n; Σ 1/√n diverges (p = 1/2 ≤ 1).
  Step 3: Alternating Series Test: 1/√n decreasing, → 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.4 (ALTERNATING p = 3/2)

  Classify Σ (−1)ⁿ⁻¹/n^(3/2).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n^(3/2); Σ converges (p = 3/2 > 1).
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.5 (ALTERNATING p = 2/3)

  Classify Σ (−1)ⁿ⁻¹/n^(2/3).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n^(2/3); Σ diverges (p = 2/3 ≤ 1).
  Step 3: Alternating Series Test: converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.6 (Nth-TERM FAILS)

  Classify Σ (−1)ⁿ⁻¹ · n/(n+1).

  Step 1: aₙ = (−1)ⁿ⁻¹ · n/(n+1). |aₙ| = n/(n+1) → 1 ≠ 0.
  DIVERGENT. ✓

EXAMPLE 19.7 (RATIONAL FUNCTION, DEGREE GAP 2)

  Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n³ + 5).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| ~ 3/n²; Σ converges (p = 2 > 1). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.8 (RATIONAL FUNCTION, DEGREE GAP 1)

  Classify Σ (−1)ⁿ⁻¹ · (n² + 1)/(n³ + 2).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| ~ 1/n; Σ diverges (p = 1).
  Step 3: Alternating Series Test: decreasing to 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.9 (RATIONAL FUNCTION, DEGREE GAP 0)

  Classify Σ (−1)ⁿ⁻¹ · (n + 1)/(n + 2).

  Step 1: |aₙ| = (n+1)/(n+2) → 1 ≠ 0. DIVERGENT. ✓

EXAMPLE 19.10 (LOGARITHMIC, DIVERGENT ABSOLUTE)

  Classify Σ (−1)ⁿ⁻¹ · ln n/n for n ≥ 2.

  Step 1: aₙ → 0 (ln n/n → 0). ✓
  Step 2: |aₙ| = ln n/n ≥ 1/n for n ≥ 3, so Σ ln n/n diverges.
  Step 3: Alternating Series Test: ln n/n decreases to 0 for n ≥ 3, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.11 (LOGARITHMIC, CONVERGENT ABSOLUTE)

  Classify Σ (−1)ⁿ⁻¹ · ln n/n² for n ≥ 2.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = ln n/n². Since ln n ≤ √n for n large, ln n/n² ≤ 1/n^(3/2),
  which converges. ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.12 (LOGARITHMIC BORDERLINE)

  Classify Σ (−1)ⁿ⁻¹ · 1/(n ln n) for n ≥ 2.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/(n ln n). Integral test: ∫₂^∞ dx/(x ln x) = ∞, diverges.
  Step 3: Alternating Series Test: 1/(n ln n) decreases to 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.13 (LOGARITHMIC, ABSOLUTELY CONVERGENT)

  Classify Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) for n ≥ 2.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/(n (ln n)²). Integral test: ∫₂^∞ dx/(x (ln x)²) = 1/ln 2
  (converges). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.14 (EXPONENTIAL)

  Classify Σ (−1)ⁿ⁻¹ · e^(−n).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = e^(−n) = (1/e)ⁿ; geometric series with r = 1/e < 1, converges.
  ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.15 (FACTORIAL)

  Classify Σ (−1)ⁿ⁻¹ / n!.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n!; ratio test: L = 1/(n+1) → 0 < 1, converges.
  ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.16 (EXPONENTIAL OVER POLYNOMIAL)

  Classify Σ (−1)ⁿ⁻¹ · n²/2ⁿ.

  Step 1: aₙ → 0 (exponential beats polynomial). ✓
  Step 2: |aₙ| = n²/2ⁿ; ratio test: L = 1/2 < 1, converges.
  ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.17 (FACTORIAL OVER EXPONENTIAL)

  Classify Σ (−1)ⁿ⁻¹ · n!/2ⁿ.

  Step 1: |aₙ| = n!/2ⁿ → ∞ (factorial beats exponential). DIVERGENT. ✓

EXAMPLE 19.18 (OSCILLATORY NON-ALTERNATING)

  Classify Σ (sin n)/n.

  Step 1: aₙ = sin n/n → 0 (bounded × zero). ✓
  Step 2: |aₙ| = |sin n|/n; diverges (compare with harmonic on a
  positive-density subset of n).
  Step 3: Dirichlet's test: partial sums of sin n are bounded, 1/n decreases
  to 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.19 (OSCILLATORY, ABSOLUTELY CONVERGENT)

  Classify Σ (cos n)/n².

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| ≤ 1/n²; Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.20 (REMAINDER ESTIMATE)

  Estimate the error of Σ (−1)ⁿ⁻¹/n² after 5 terms.

  b₆ = 1/36 ≈ 0.0278. So |R₅| ≤ 0.0278. ✓

EXAMPLE 19.21 (HOW MANY TERMS FOR ACCURACY)

  How many terms of Σ (−1)ⁿ⁻¹/n are needed for |R_N| ≤ 0.001?

  b_{N+1} = 1/(N+1) ≤ 0.001 → N ≥ 999. So N = 1000 suffices. ✓

EXAMPLE 19.22 (REARRANGEMENT)

  The alternating harmonic series 1 − 1/2 + 1/3 − … sums to ln 2 ≈ 0.6931.
  The rearrangement 1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + … sums to (3/2) ln 2 ≈
  1.0397. Different sum, same terms because the series is conditionally
  convergent. ✓

EXAMPLE 19.23 (MIXED, WITH UNKNOWN VALUE)

  Classify Σ (−1)ⁿ⁻¹ · (2n + 1)/(n² + 2).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| ~ 2/n; Σ diverges (compare with harmonic).
  Step 3: Alternating Series Test: (2n+1)/(n²+2) decreases to 0 for n ≥ 2
  (check: derivative of (2x+1)/(x²+2) is [2(x²+2) − (2x+1)(2x)]/(x²+2)² =
  (2x² + 4 − 4x² − 2x)/(x²+2)² = (−2x² − 2x + 4)/(x²+2)² < 0 for x ≥ 1).
  CONVERGES by Alternating Series Test.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.24 (DOUBLE CHECK: ABSOLUTE CONVERGENT WITH SAME DEGREE GAP)

  Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n⁴ + 5).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| ~ 3/n³; Σ converges (p = 3 > 1). ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.25 (NON-ALTERNATING MIXED SIGN)

  Classify Σ (sin n + cos n)/n.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = |sin n + cos n|/n. Since |sin n + cos n| = |√2 sin(n + π/4)|
  is a bounded oscillatory factor, and on average is positive (like |sin n|),
  Σ |aₙ| diverges by comparison with harmonic on a positive-density subset.
  Step 3: (sin n + cos n)/n = √2 sin(n + π/4)/n. Dirichlet's test: partial
  sums of sin(n + π/4) are bounded, 1/n decreases to 0, converges.
  Step 4: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.26 (ALTERNATING p-SERIES GENERAL)

  Classify Σ (−1)ⁿ⁻¹/n^(2/5).

  p = 2/5 = 0.4. Since 0 < p ≤ 1: CONDITIONALLY CONVERGENT. ✓

EXAMPLE 19.27 (ALTERNATING p-SERIES GENERAL)

  Classify Σ (−1)ⁿ⁻¹/n^(5/2).

  p = 5/2 = 2.5 > 1. ABSOLUTELY CONVERGENT. ✓

EXAMPLE 19.28 (ALTERNATING p-SERIES, p = 0)

  Classify Σ (−1)ⁿ⁻¹ · n⁰ = Σ (−1)ⁿ⁻¹.

  Terms don't → 0. DIVERGENT. ✓

EXAMPLE 19.29 (ALTERNATING p-SERIES, p NEGATIVE)

  Classify Σ (−1)ⁿ⁻¹/n^(−1) = Σ (−1)ⁿ⁻¹ · n.

  Terms grow. DIVERGENT. ✓

EXAMPLE 19.30 (MIXED, WITH TWO COMPETING TERMS)

  Classify Σ (−1)ⁿ⁻¹ · (√n + 1)/(n² + n).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = (√n + 1)/(n² + n) ~ √n/n² = 1/n^(3/2). Σ 1/n^(3/2) converges
  (p = 3/2 > 1). ABSOLUTELY CONVERGENT. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMPARISON TABLE OF COMMON SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered series and their
conditional-convergence classifications.

  SERIES                              |aₙ| BEHAVIOR       CLASSIFICATION
  ──────────────────────────────────  ────────────────────  ──────────────────────
  Σ (−1)ⁿ⁻¹/n                         diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹/n²                        converges             absolutely convergent
  Σ (−1)ⁿ⁻¹/n³                        converges             absolutely convergent
  Σ (−1)ⁿ⁻¹/√n                        diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹/n^(2/3)                   diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹/n^(1/3)                   diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹/n^(3/2)                   converges             absolutely convergent
  Σ (−1)ⁿ⁻¹/n^(1.1)                   converges             absolutely convergent
  Σ (−1)ⁿ⁻¹/n^(0.9)                   diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹                            diverges              divergent (nth-term)
  Σ (−1)ⁿ⁻¹ · n/(n+1)                 diverges              divergent (nth-term)
  Σ (−1)ⁿ⁻¹ · n                       diverges              divergent (nth-term)
  Σ (−1)ⁿ⁻¹/(n² + 3)                  converges             absolutely convergent
  Σ (−1)ⁿ⁻¹/(n + 1)                   diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹ · ln n/n                  diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹ · ln n/n²                 converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · 1/(n ln n)              diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²)           converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · (3n+1)/(n³+5)           converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · (n²+1)/(n³+2)           diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹ · (2n+1)/(n²+2)           diverges              conditionally convergent
  Σ (−1)ⁿ⁻¹ · (3n+1)/(n⁴+5)           converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · e^(−n)                  converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · n/eⁿ                    converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ / n!                      converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · 2ⁿ/n!                   converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · n²/2ⁿ                   converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · n²/3ⁿ                   converges             absolutely convergent
  Σ (−1)ⁿ⁻¹ · n!/2ⁿ                   diverges              divergent (nth-term)
  Σ (sin n)/n                         diverges              conditionally convergent
  Σ (cos n)/n²                        converges             absolutely convergent
  Σ (sin n)/n²                        converges             absolutely convergent

THE PATTERNS

  - Alternating p-series: p > 1 → absolute; 0 < p ≤ 1 → conditional; p ≤ 0 →
    divergent.
  - Alternating rational functions: degree gap (deg denominator − deg
    numerator) > 1 → absolute; = 1 → conditional; ≤ 0 → divergent.
  - Alternating log-over-power: log n/nᵖ behaves like 1/n^(p − ε) for any
    ε > 0, so absolute convergence iff p > 1, conditional iff 0 < p ≤ 1.
    (Slight care at p = 1: log n/n diverges absolutely.)
  - Alternating exponential/factorial: ratio test usually settles it;
    L < 1 → absolute; L > 1 → divergent; L = 1 → inconclusive.
  - Oscillatory non-alternating (sin n/n type): Dirichlet's test gives
    convergence; absolute series typically diverges → conditional.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (ANALYSIS)

  - Power series at the boundary of the radius of convergence: the series
    may converge conditionally at x = ±R. The classification (absolute vs.
    conditional) determines whether the sum function is continuous at the
    boundary (Abel's theorem requires only ordinary convergence, but
    differentiability and other properties need absolute convergence).
  - Fourier series: the Fourier series of a piecewise-smooth function
    converges (by Dirichlet's test) at points of continuity, but the
    convergence is often conditional (the absolute series of Fourier
    coefficients may diverge). This is why Gibbs phenomenon occurs and why
    manipulating Fourier series requires care.
  - The Riemann Rearrangement Theorem: conditional convergence is the
    precise boundary between order-independent and order-dependent sums.
  - The distinction between absolute and conditional convergence is
    fundamental in the theory of integration (improper integrals have
    analogous distinctions: absolutely integrable vs. conditionally
    integrable functions).

PROBABILITY AND STATISTICS

  - Expectation of random variables: E[X] = Σ xₙ pₙ is defined only when
    Σ |xₙ| pₙ < ∞ (absolute convergence). If only conditional convergence
    holds, the expectation is undefined (the sum depends on the order of
    summation, which is not acceptable for an expectation).
  - Tail probabilities and heavy-tailed distributions: the distinction
    between finite and infinite moments corresponds to absolute vs.
    conditional convergence of moment sums.
  - Martingales and stopping theorems: martingale convergence theorems often
    require uniform integrability, which is an absolute-convergence-like
    condition.

PHYSICS

  - Perturbation theory: perturbation series in quantum mechanics and
    celestial mechanics are often asymptotic or conditionally convergent.
    The order of summation (which Feynman diagrams to include first) can
    affect the physical prediction, reflecting the order-dependence of
    conditionally convergent sums.
  - Renormalization: in quantum field theory, conditional convergence is
    related to the need for renormalization (different summation orders give
    different finite results).
  - Lattice sums: Coulomb and gravitational sums over infinite lattices are
    conditionally convergent (they depend on the order of summation). The
    physically correct order is determined by the geometry of the lattice
    (Ewald summation and related techniques).

ENGINEERING

  - Signal processing: Fourier coefficients of signals with jump
    discontinuities produce conditionally convergent series (Gibbs
    phenomenon). Filtering and reconstruction algorithms must account for
    this.
  - Numerical analysis: iterative methods that produce conditionally
    convergent series of corrections are unreliable; the algorithms are
    designed to produce absolutely convergent series instead.
  - Control theory: stability of feedback systems is often expressed as
    absolute convergence of series, not conditional, to ensure robustness.

EVERYDAY ANALOGIES

  - Two bank accounts with infinite deposits and infinite withdrawals, but
    balanced flow: the net balance is real but depends on the order of
    transactions (conditional convergence). Two accounts with finite deposits
    and finite withdrawals: the net balance is order-independent (absolute
    convergence).
  - A person walking alternately forward and backward, with decreasing step
    sizes: the total distance covered is infinite (divergent absolute), but
    the position converges to a finite limit (conditional convergence). The
    order of forward/backward steps determines the final position (rearrangement).
  - A vibrating string with damping: the displacement is bounded and decays
    (converges), but the total vibrational energy over time is infinite
    (divergent absolute). The "vibrational budget" is infinite even though
    the string settles down.

THE UNIFYING IDEA

  Conditional convergence is the boundary between order-independent and
  order-dependent summation. When the total amount of terms (counted without
  signs) is finite absolute convergence the sum is intrinsic to the set
  of terms. When the total amount is infinite but sign cancellation produces
  a finite result conditional convergence the sum is an artifact of the
  specific ordering. The alternating harmonic series is the canonical
  illustration: its convergence to ln 2 is genuine, but rearranging its terms
  can change the sum to any value (Riemann Rearrangement Theorem). This makes
  conditional convergence a delicate and fascinating phenomenon, and it is
  why absolute convergence is the "safe" notion of convergence for series
  that must be manipulated in analysis and applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING CONDITIONAL CONVERGENCE WITH ABSOLUTE CONVERGENCE.
     Conditional convergence means Σ aₙ converges but Σ|aₙ| diverges.
     Absolute convergence means Σ|aₙ| converges (which implies Σ aₙ converges).
     These are distinct categories; mislabeling a series as absolute when it
     is conditional (or vice versa) is a common error.

  2. ASSUMING THE ALTERNATING SERIES TEST GIVES CONDITIONAL CONVERGENCE.
     The Alternating Series Test gives ORDINARY convergence, not conditional
     convergence. To determine whether the convergence is conditional, you
     must separately test the absolute series Σ|aₙ|. For Σ (−1)ⁿ⁻¹/n², the
     Alternating Series Test gives convergence, but the series is ABSOLUTELY
     convergent (since Σ 1/n² converges).

  3. FORGETTING TO TEST THE ABSOLUTE SERIES.
     After showing the series converges (e.g., via the Alternating Series
     Test), you must still test Σ|aₙ| to distinguish absolute from conditional.
     Many students stop after showing convergence and wrongly classify the
     series as conditional.

  4. ASSUMING "ALTERNATING ⇒ CONDITIONAL."
     Alternating series can be absolutely convergent (e.g., Σ (−1)ⁿ⁻¹/n²),
     conditionally convergent (e.g., Σ (−1)ⁿ⁻¹/n), or divergent (e.g.,
     Σ (−1)ⁿ⁻¹). The alternation alone does not determine the classification.

  5. APPLYING THE ALTERNATING SERIES TEST TO A SERIES THAT IS NOT STRICTLY
     ALTERNATING.
     The Alternating Series Test requires terms of the form (−1)ⁿ⁻¹ bₙ with
     bₙ > 0 and bₙ decreasing to 0. For more general oscillatory series (like
     Σ (sin n)/n), the Alternating Series Test does not apply; Dirichlet's
     test (or other tools) is needed.

  6. FORGETTING THE MONOTONICITY CONDITION IN THE ALTERNATING SERIES TEST.
     The Alternating Series Test requires bₙ to be DECREASING to 0, not just
     → 0. Series like Σ (−1)ⁿ⁻¹ · sin²(n)/n fail the decreasing condition and
     require other methods.

  7. MIS-USING THE p-SERIES CLASSIFICATION TABLE FOR ALTERNATING p-SERIES.
     For alternating p-series Σ (−1)ⁿ⁻¹/nᵖ:
       - p > 1 → absolute;
       - 0 < p ≤ 1 → conditional;
       - p ≤ 0 → divergent.
     Using the wrong inequality direction (e.g., "p < 1 → absolute") or the
     wrong threshold (confusing with non-alternating p-series) gives wrong
     classifications.

  8. ASSUMING CONDITIONAL CONVERGENCE IS "ALMOST DIVERGENT."
     Conditional convergence is genuine convergence; the partial sums
     approach a specific finite limit. The "conditional" label refers to
     fragility under rearrangement, not to the accuracy or robustness of the
     convergence itself.

  9. ASSUMING THE SUM OF A CONDITIONALLY CONVERGENT SERIES IS ORDER-
     INVARIANT.
     The sum depends on the order of terms (Riemann Rearrangement Theorem).
     Rearranging a conditionally convergent series can produce any real sum
     or divergence to ±∞. Only absolutely convergent series have order-
     invariant sums.

  10. REARRANGING CONDITIONALLY CONVERGENT SERIES WITHOUT CARE.
      In advanced computations, manipulating a conditionally convergent
      series (grouping, reordering, combining terms) can change the sum.
      The Riemann Rearrangement Theorem shows the sum is not intrinsic.
      Absolute convergence is required for safe manipulation.

  11. FORGETTING THE POSITIVE/NEGATIVE DECOMPOSITION.
      In a conditionally convergent series, the positive terms sum to +∞ and
      the negative terms sum to −∞. This explains why rearrangement can
      change the sum: the balance between the two infinite sums is
      determined by the ordering. Forgetting this can make the behavior of
      conditional series seem mysterious.

  12. CONFUSING CONDITIONAL CONVERGENCE WITH DIVERGENCE.
      Conditional convergence IS convergence (the series converges). A
      conditionally convergent series is not divergent. Divergence means the
      series does not converge at all.

  13. APPLYING ABSOLUTE CONVERGENCE TESTS TO CONDITIONALLY CONVERGENT
      SERIES WITHOUT ACKNOWLEDGING THE DISTINCTION.
      For example, applying the Ratio Test with L = 1 to a conditionally
      convergent series gives "inconclusive," but the series might be
      conditionally convergent (not divergent). The Ratio Test's L = 1 is
      inconclusive precisely because conditional convergence can occur at
      the borderline.

  14. MIS-IDENTIFYING THE DOMAIN OF AN ALTERNATING SERIES.
      Some series start at n = 2 (e.g., Σ (−1)ⁿ⁻¹/(n ln n) has ln 1 = 0 at
      n = 1, so it starts at n = 2). Check the domain before applying tests.

  15. FORGETTING THAT THE REMAINDER ESTIMATE APPLIES ONLY TO ALTERNATING
      SERIES SATISFYING THE TEST.
      The estimate |R_N| ≤ b_{N+1} requires the Alternating Series Test
      conditions (bₙ decreasing, bₙ → 0). For general conditionally convergent
      series (or series where the Alternating Series Test does not apply),
      this estimate may not be valid.

  16. MISCOMPUTING THE ERROR BOUND INDEX.
      For an alternating series, |R_N| ≤ b_{N+1} (the first OMITTED term),
      not b_N. Off-by-one errors are common.

  17. ASSUMING THE ALTERNATING SERIES TEST DETERMINES THE SUM.
      The Alternating Series Test determines only convergence, not the sum.
      For the alternating harmonic series, the sum is ln 2, but this is a
      separate result (not from the Alternating Series Test itself).

  18. CONFUSING THE CONDITIONALLY CONVERGENT CASE WITH THE BORDERLINE p = 1
      OF THE NON-ALTERNATING p-SERIES.
      For the non-alternating p-series Σ 1/nᵖ, p = 1 gives divergence
      (harmonic). For the alternating p-series Σ (−1)ⁿ⁻¹/nᵖ, p = 1 gives
      CONDITIONAL CONVERGENCE (alternating harmonic). The threshold behavior
      differs: divergence at p = 1 for non-alternating, conditional
      convergence at p = 1 for alternating.

  19. FORGETTING THAT "Σ aₙ CONVERGES" IS A NECESSARY CONDITION FOR
      CONDITIONAL CONVERGENCE.
      A divergent series cannot be conditionally convergent, no matter what
      the absolute series does. Both conditions (Σ aₙ converges AND Σ|aₙ|
      diverges) are needed for conditional convergence.

  20. MIS-USING DIRICHLET'S TEST.
      Dirichlet's test requires bounded partial sums of Σ bₙ AND aₙ
      decreasing to 0. Both conditions are essential. Applying Dirichlet's
      test without checking both conditions can give wrong conclusions.

  21. ASSUMING CONDITIONAL CONVERGENCE REQUIRES STRICT ALTERNATION.
      Not all conditionally convergent series are strictly alternating.
      Oscillatory series like Σ (sin n)/n can be conditionally convergent
      without strict alternation of signs. Dirichlet's test handles these
      cases.

  22. FORGETTING THAT THE SUM OF A CONDITIONALLY CONVERGENT SERIES DEPENDS
      ON THE SPECIFIC ORDERING.
      The "sum" is defined as the limit of partial sums in the given order.
      Different orderings give different sums. The notation "Σ aₙ = L" for
      a conditionally convergent series implicitly assumes the terms are
      summed in the given order.

  23. MISUSING THE COMPARISON TEST ON CONDITIONALLY CONVERGENT SERIES.
      The standard Comparison Test requires positive terms. For conditional
      convergence, you test the ABSOLUTE series Σ|aₙ| (which has positive
      terms), or use the Alternating Series Test / Dirichlet's test on the
      original series. Applying the positive-term comparison test directly
      to signed series is invalid.

  24. FORGETTING THE nth-TERM TEST BEFORE ANYTHING ELSE.
      If aₙ ↛ 0, the series diverges immediately. Always check this first
      (it's fast and catches many divergent series). For example,
      Σ (−1)ⁿ⁻¹ · n/(n+1) diverges by the nth-term test (terms don't → 0),
      not by any comparison test.

  25. CONFUSING THE CONVERGENCE OF THE ALTERNATING SERIES WITH THE
      CONVERGENCE OF THE CORRESPONDING ABSOLUTE SERIES.
      The alternating series Σ (−1)ⁿ⁻¹ bₙ can converge even when Σ bₙ
      diverges. This is the essence of conditional convergence. Do not
      mistakenly think "if the absolute series diverges, the alternating
      series must also diverge."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Classify Σ (−1)ⁿ⁻¹/n.
     Solution: absolute Σ 1/n diverges; alternating converges. CONDITIONALLY
     CONVERGENT. ✓

  2. Classify Σ (−1)ⁿ⁻¹/n².
     Solution: absolute Σ 1/n² converges (p = 2 > 1). ABSOLUTELY
     CONVERGENT. ✓

  3. Classify Σ (−1)ⁿ⁻¹/n³.
     Solution: absolute Σ 1/n³ converges. ABSOLUTELY CONVERGENT. ✓

  4. Classify Σ (−1)ⁿ⁻¹/√n.
     Solution: absolute Σ 1/√n diverges (p = 1/2 ≤ 1); alternating
     converges. CONDITIONALLY CONVERGENT. ✓

  5. Classify Σ (−1)ⁿ⁻¹/n^(3/2).
     Solution: absolute Σ 1/n^(3/2) converges. ABSOLUTELY CONVERGENT. ✓

  6. Classify Σ (−1)ⁿ⁻¹/n^(2/3).
     Solution: CONDITIONALLY CONVERGENT. ✓

  7. Classify Σ (−1)ⁿ⁻¹/n^(1/4).
     Solution: CONDITIONALLY CONVERGENT. ✓

  8. Classify Σ (−1)ⁿ⁻¹/n^(1.5).
     Solution: ABSOLUTELY CONVERGENT. ✓

  9. Classify Σ (−1)ⁿ⁻¹/n^(0.9).
     Solution: CONDITIONALLY CONVERGENT. ✓

  10. Classify Σ (−1)ⁿ⁻¹/n^(1.1).
      Solution: ABSOLUTELY CONVERGENT. ✓

  11. Classify Σ (−1)ⁿ⁻¹.
      Solution: terms don't → 0. DIVERGENT. ✓

  12. Classify Σ (−1)ⁿ⁻¹ · n/(n+1).
      Solution: terms → ±1. DIVERGENT. ✓

  13. Classify Σ (−1)ⁿ⁻¹ · n²/(n² + 1).
      Solution: terms → ±1. DIVERGENT. ✓

  14. Classify Σ (−1)ⁿ⁻¹ · (n + 1)/(n + 2).
      Solution: terms → ±1. DIVERGENT. ✓

  15. Classify Σ (−1)ⁿ⁻¹ · 1/(n² + 3).
      Solution: absolute Σ 1/(n² + 3) < Σ 1/n² converges. ABSOLUTELY
      CONVERGENT. ✓

  16. Classify Σ (−1)ⁿ⁻¹ · 1/(n + 1).
      Solution: absolute Σ 1/(n+1) diverges (compare with harmonic);
      alternating converges. CONDITIONALLY CONVERGENT. ✓

  17. Classify Σ (−1)ⁿ⁻¹ · ln n/n for n ≥ 2.
      Solution: absolute Σ ln n/n diverges (compare with 1/n); alternating
      converges (ln n/n decreasing for n ≥ 3, → 0). CONDITIONALLY
      CONVERGENT. ✓

  18. Classify Σ (−1)ⁿ⁻¹ · ln n/n² for n ≥ 2.
      Solution: absolute Σ ln n/n² converges (ln n ≤ √n for large n, so
      ≤ 1/n^(3/2)). ABSOLUTELY CONVERGENT. ✓

  19. Classify Σ (−1)ⁿ⁻¹ · 1/(n ln n) for n ≥ 2.
      Solution: absolute Σ 1/(n ln n) diverges (integral test); alternating
      converges (1/(n ln n) decreasing, → 0). CONDITIONALLY CONVERGENT. ✓

  20. Classify Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) for n ≥ 2.
      Solution: absolute Σ 1/(n (ln n)²) converges (integral test:
      1/ln 2). ABSOLUTELY CONVERGENT. ✓

  21. Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n³ + 5).
      Solution: absolute ~ Σ 3/n² converges (p = 2 > 1). ABSOLUTELY
      CONVERGENT. ✓

  22. Classify Σ (−1)ⁿ⁻¹ · (n² + 1)/(n³ + 2).
      Solution: absolute ~ Σ 1/n diverges; alternating converges
      (eventually decreasing, → 0). CONDITIONALLY CONVERGENT. ✓

  23. Classify Σ (−1)ⁿ⁻¹ · (2n + 1)/(n² + 2).
      Solution: absolute ~ Σ 2/n diverges; alternating converges.
      CONDITIONALLY CONVERGENT. ✓

  24. Classify Σ (−1)ⁿ⁻¹ · (3n + 1)/(n⁴ + 5).
      Solution: absolute ~ Σ 3/n³ converges. ABSOLUTELY CONVERGENT. ✓

  25. Classify Σ (−1)ⁿ⁻¹ · e^(−n).
      Solution: absolute Σ e^(−n) = Σ (1/e)ⁿ converges (geometric, r = 1/e).
      ABSOLUTELY CONVERGENT. ✓

  26. Classify Σ (−1)ⁿ⁻¹ · n/eⁿ.
      Solution: absolute Σ n/eⁿ converges (ratio test L = 1/e < 1).
      ABSOLUTELY CONVERGENT. ✓

  27. Classify Σ (−1)ⁿ⁻¹ / n!.
      Solution: absolute Σ 1/n! converges (ratio test L = 0). ABSOLUTELY
      CONVERGENT. ✓

  28. Classify Σ (−1)ⁿ⁻¹ · 2ⁿ/n!.
      Solution: absolute Σ 2ⁿ/n! converges (ratio test L = 0). ABSOLUTELY
      CONVERGENT. ✓

  29. Classify Σ (−1)ⁿ⁻¹ · n²/2ⁿ.
      Solution: absolute Σ n²/2ⁿ converges (ratio test L = 1/2 < 1).
      ABSOLUTELY CONVERGENT. ✓

  30. Classify Σ (−1)ⁿ⁻¹ · n²/3ⁿ.
      Solution: ABSOLUTELY CONVERGENT (ratio test L = 1/3 < 1). ✓

  31. Classify Σ (−1)ⁿ⁻¹ · n!/2ⁿ.
      Solution: terms grow without bound. DIVERGENT. ✓

  32. Classify Σ (sin n)/n.
      Solution: Dirichlet's test: partial sums of sin n bounded, 1/n
      decreasing to 0, converges. Absolute: Σ |sin n|/n diverges (positive
      density subset). CONDITIONALLY CONVERGENT. ✓

  33. Classify Σ (cos n)/n².
      Solution: |(cos n)/n²| ≤ 1/n²; Σ 1/n² converges. ABSOLUTELY
      CONVERGENT. ✓

  34. Classify Σ (sin n)/n².
      Solution: ABSOLUTELY CONVERGENT. ✓

  35. Classify Σ (−1)ⁿ⁻¹ · n/(n² + 1).
      Solution: absolute ~ Σ 1/n diverges; alternating converges (decreasing,
      → 0). CONDITIONALLY CONVERGENT. ✓

  36. Classify Σ (−1)ⁿ⁻¹ · n²/(n⁴ + 1).
      Solution: absolute ~ Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

  37. Classify Σ (−1)ⁿ⁻¹ · (n + 1)/(n³ + 1).
      Solution: absolute ~ Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

  38. Classify Σ (−1)ⁿ⁻¹ · (2n² + 1)/(n⁴ + n).
      Solution: absolute ~ Σ 2/n² converges. ABSOLUTELY CONVERGENT. ✓

  39. Classify Σ (−1)ⁿ⁻¹ · (n² + 1)/(n⁵ + 1).
      Solution: absolute ~ Σ 1/n³ converges. ABSOLUTELY CONVERGENT. ✓

  40. Classify Σ (−1)ⁿ⁻¹ · (n³ + 1)/(n⁴ + 1).
      Solution: absolute ~ Σ 1/n diverges; alternating converges.
      CONDITIONALLY CONVERGENT. ✓

  41. Classify Σ (−1)ⁿ⁻¹ · sin²(n)/n.
      Solution: The Alternating Series Test does NOT apply (sin²(n) is not
      decreasing). Absolute series Σ sin²(n)/n diverges. Convergence
      requires a more delicate analysis (write sin²(n) = (1 − cos 2n)/2 and
      use Dirichlet's test on the cos term; the 1/(2n) term diverges, so
      actually the series DIVERGES).

      Wait, let me redo: sin²(n)/n = (1 − cos(2n))/(2n) = 1/(2n) −
      cos(2n)/(2n). The first term Σ 1/(2n) diverges; the second term
      Σ cos(2n)/(2n) converges by Dirichlet's test. So the series
      Σ sin²(n)/n = (divergent) − (convergent) = DIVERGENT.

      So Σ (−1)ⁿ⁻¹ sin²(n)/n: the sign pattern is irregular (alternation
      disrupted by sin²(n)). The series is NOT of the form (−1)ⁿ⁻¹ bₙ with
      bₙ → 0 decreasing. Actually sin²(n) · 1/n with the outer (−1)ⁿ⁻¹
      gives terms that alternate in sign ONLY according to the (−1)ⁿ⁻¹
      factor, but with irregular magnitudes. Convergence depends on
      cancellation. This is a more delicate case; standard tests don't
      resolve it easily. For a calculus course, this is beyond the standard
      scope; the answer depends on subtle number-theoretic properties of
      sin²(n).

      (For the standard problems, alternating series with irregular
      magnitudes like this are rarely asked. The Alternating Series Test
      fails because the magnitudes are not decreasing.)

  42. Find the remainder bound for Σ (−1)ⁿ⁻¹/n after 10 terms.
      Solution: |R₁₀| ≤ b₁₁ = 1/11 ≈ 0.0909. ✓

  43. Find the remainder bound for Σ (−1)ⁿ⁻¹/n² after 5 terms.
      Solution: |R₅| ≤ b₆ = 1/36 ≈ 0.0278. ✓

  44. How many terms of Σ (−1)ⁿ⁻¹/n³ for |R_N| ≤ 10^(−4)?
      Solution: (N+1)³ ≥ 10⁴ → N ≥ 20 (N+1 ≥ 22). N = 21 suffices. ✓

  45. How many terms of Σ (−1)ⁿ⁻¹/n² for |R_N| ≤ 10^(−6)?
      Solution: (N+1)² ≥ 10⁶ → N ≥ 999. N = 1000 suffices. ✓

  46. How many terms of Σ (−1)ⁿ⁻¹/n for |R_N| ≤ 0.001?
      Solution: 1/(N+1) ≤ 0.001 → N ≥ 999. N = 1000 suffices. ✓

  47. Show that Σ (−1)ⁿ⁻¹/n^(1/2) is conditionally convergent.
      Solution: Alternating Series Test: 1/√n decreasing, → 0, converges.
      Absolute: Σ 1/√n diverges (p = 1/2 ≤ 1). CONDITIONALLY CONVERGENT. ✓

  48. Show that Σ (−1)ⁿ⁻¹/n^(3/4) is conditionally convergent.
      Solution: Same reasoning, p = 3/4 ∈ (0, 1]. CONDITIONALLY
      CONVERGENT. ✓

  49. Show that Σ (−1)ⁿ⁻¹/n^(5/4) is absolutely convergent.
      Solution: p = 5/4 > 1, so Σ 1/n^(5/4) converges. ABSOLUTELY
      CONVERGENT. ✓

  50. Classify Σ (−1)ⁿ⁻¹ · (2n + 3)/(n² + n + 1).
      Solution: absolute ~ Σ 2/n diverges; alternating: (2n+3)/(n²+n+1)
      decreases to 0 for large n, so converges by Alternating Series Test.
      CONDITIONALLY CONVERGENT. ✓

  51. Classify Σ (−1)ⁿ⁻¹ · (n³ + 1)/(n⁵ + 2).
      Solution: absolute ~ Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

  52. Classify Σ (−1)ⁿ⁻¹ · 1/(n² − 1) for n ≥ 2.
      Solution: absolute: 1/(n² − 1) = 1/[(n−1)(n+1)] ~ 1/n², converges.
      ABSOLUTELY CONVERGENT. ✓

  53. Classify Σ (−1)ⁿ⁻¹ · (n + 1)/n².
      Solution: absolute ~ Σ 1/n diverges; alternating: (n+1)/n² = 1/n +
      1/n², decreasing for n ≥ 1, → 0, converges. CONDITIONALLY
      CONVERGENT. ✓

  54. Classify Σ (−1)ⁿ⁻¹ · 1/(√n + n).
      Solution: absolute ~ Σ 1/n diverges; alternating: 1/(√n + n) decreasing
      to 0, converges. CONDITIONALLY CONVERGENT. ✓

  55. Classify Σ (−1)ⁿ⁻¹ · 1/(n² + √n).
      Solution: absolute ~ Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

  56. Classify Σ (−1)ⁿ⁻¹ · n/(n³ + 1).
      Solution: absolute ~ Σ 1/n² converges. ABSOLUTELY CONVERGENT. ✓

  57. Classify Σ (−1)ⁿ⁻¹ · (n + 2)/(n⁴ + 1).
      Solution: absolute ~ Σ 1/n³ converges. ABSOLUTELY CONVERGENT. ✓

  58. Classify Σ (−1)ⁿ⁻¹ · (n² − 1)/(n³ + 1).
      Solution: absolute ~ Σ 1/n diverges; alternating converges.
      CONDITIONALLY CONVERGENT. ✓

  59. Classify Σ (−1)ⁿ⁻¹ · 1/(n · 2ⁿ).
      Solution: absolute Σ 1/(n·2ⁿ) ≤ Σ 1/2ⁿ converges. ABSOLUTELY
      CONVERGENT. ✓

  60. Classify Σ (−1)ⁿ⁻¹ · 2ⁿ/(n! · n).
      Solution: absolute Σ 2ⁿ/(n! · n) converges (ratio test L = 2/(n+1) → 0).
      ABSOLUTELY CONVERGENT. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION

    Σ aₙ is CONDITIONALLY CONVERGENT if Σ aₙ converges AND Σ|aₙ| diverges.

  THE THREE-WAY CLASSIFICATION

    ABSOLUTELY CONVERGENT:  Σ aₙ converges AND Σ|aₙ| converges.
    CONDITIONALLY CONVERGENT:  Σ aₙ converges AND Σ|aₙ| diverges.
    DIVERGENT:  Σ aₙ does not converge.

    (The combination "Σ aₙ diverges AND Σ|aₙ| converges" is IMPOSSIBLE by
    the Absolute Convergence Theorem.)

  ABSOLUTE CONVERGENCE THEOREM

    Σ|aₙ| < ∞  ⇒  Σ aₙ converges.

  ALTERNATING p-SERIES CLASSIFICATION

    Σ (−1)ⁿ⁻¹/nᵖ:  p > 1 → absolute;  0 < p ≤ 1 → conditional;  p ≤ 0 →
    divergent.

  RATIONAL FUNCTION CLASSIFICATION (Σ (−1)ⁿ⁻¹ P(n)/Q(n), d = deg Q, m = deg P)

    d − m > 1  →  ABSOLUTELY CONVERGENT.
    d − m = 1  →  CONDITIONALLY CONVERGENT (if P/Q decreasing to 0).
    d − m ≤ 0  →  DIVERGENT.

  THE ALTERNATING SERIES TEST (WITH CLASSIFICATION)

    For Σ (−1)ⁿ⁻¹ bₙ with bₙ decreasing to 0: converges.
    Then test Σ bₙ:
      - Σ bₙ converges → absolute convergence.
      - Σ bₙ diverges → conditional convergence.

  REMAINDER ESTIMATE (ALTERNATING SERIES SATISFYING THE TEST)

    |R_N| = |S − S_N| ≤ b_{N+1}.
    R_N has the same sign as (−1)^N b_{N+1}.

  POSITIVE/NEGATIVE DECOMPOSITION (CONDITIONALLY CONVERGENT SERIES)

    aₙ⁺ = max(aₙ, 0),  aₙ⁻ = max(−aₙ, 0);
    Σ aₙ⁺ = +∞  and  Σ aₙ⁻ = +∞.

  REARRANGEMENT

    Absolute convergence: every rearrangement has the same sum (Dirichlet).
    Conditional convergence: rearrangements can achieve any sum or diverge
    (Riemann Rearrangement Theorem).

  DIRICHLET'S TEST (FOR GENERAL OSCILLATORY SERIES)

    If partial sums of Σ bₙ are bounded and aₙ decreases to 0, then Σ aₙ bₙ
    converges. If the absolute series diverges, the result is conditional
    convergence.

  THE BENCHMARK CLASSIFICATION TABLE

    p > 1 (alternating p-series): absolute;
    0 < p ≤ 1 (alternating p-series): conditional;
    degree gap > 1 (alternating rational): absolute;
    degree gap = 1 (alternating rational): conditional;
    exponential/factorial (ratio test L < 1): absolute;
    oscillatory non-alternating with bounded partial sums: conditional.

  THE CANONICAL EXAMPLE

    Σ (−1)ⁿ⁻¹/n = ln 2 (conditionally convergent).

  EXAMPLES OF CONDITIONAL CONVERGENCE

    Σ (−1)ⁿ⁻¹/n,  Σ (−1)ⁿ⁻¹/√n,  Σ (−1)ⁿ⁻¹/n^(2/3),
    Σ (−1)ⁿ⁻¹ · ln n/n,  Σ (−1)ⁿ⁻¹ · 1/(n ln n),
    Σ (−1)ⁿ⁻¹ · (n²+1)/(n³+2),  Σ (sin n)/n.

  EXAMPLES OF ABSOLUTE CONVERGENCE (CONTRAST)

    Σ (−1)ⁿ⁻¹/n²,  Σ (−1)ⁿ⁻¹/n^(3/2),  Σ (−1)ⁿ⁻¹/(n² + 3),
    Σ (−1)ⁿ⁻¹ · ln n/n²,  Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²),
    Σ (−1)ⁿ⁻¹ · e^(−n),  Σ (−1)ⁿ⁻¹ / n!.

  EXAMPLES OF DIVERGENCE (CONTRAST)

    Σ (−1)ⁿ⁻¹,  Σ (−1)ⁿ⁻¹ · n/(n+1),  Σ (−1)ⁿ⁻¹ · n,
    Σ (−1)ⁿ⁻¹ · n²/(n² + 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A series:

  Σ aₙ

is CONDITIONALLY CONVERGENT when:

  Σ aₙ converges

but:

  Σ |aₙ| diverges.

THE CLASSIC EXAMPLE

  1 − 1/2 + 1/3 − 1/4 + …

  - Converges by the Alternating Series Test (terms decrease to 0).
  - Absolute series is 1 + 1/2 + 1/3 + 1/4 + …, which diverges (harmonic).
  - Therefore: CONDITIONALLY CONVERGENT.

THE THREE CLASSIFICATIONS TO REMEMBER

  Σ|aₙ| converges                          → ABSOLUTELY CONVERGENT
  Σ aₙ converges but Σ|aₙ| diverges         → CONDITIONALLY CONVERGENT
  Σ aₙ diverges                              → DIVERGENT

THE ALTERNATING p-SERIES TABLE

  Σ (−1)ⁿ⁻¹/nᵖ:
    p > 1: absolute convergence.
    0 < p ≤ 1: conditional convergence.
    p ≤ 0: divergence.

THE MEANING OF "CONDITIONAL"

  The convergence DEPENDS ON THE CONDITION of sign cancellation. Remove the
  signs (take absolute values), and the series diverges. The convergence is
  fragile: rearranging the terms can change the sum (Riemann Rearrangement
  Theorem).

EASY MEMORY TRICK

  Conditional convergence means the series converges ONLY WHILE ITS SIGNS ARE
  ALLOWED TO CANCEL.

  To identify it:
    1. Show the series converges (usually via the Alternating Series Test).
    2. Show the absolute series diverges (usually via p-series or comparison).
    3. Conclude: conditional convergence.

THE MOST IMPORTANT EXAMPLE TO REMEMBER

  Σ (−1)ⁿ⁻¹/n is conditionally convergent.

THE BIG IDEA

  Conditional convergence is the boundary between order-independent and
  order-dependent summation. When the total amount of terms (counted without
  signs) is finite absolute convergence the sum is intrinsic to the set
  of terms and is invariant under rearrangement. When the total amount is
  infinite but sign cancellation produces a finite result conditional
  convergence the sum is an artifact of the specific ordering, and
  rearranging the terms can produce any sum or divergence (Riemann
  Rearrangement Theorem). The alternating harmonic series (sum ln 2) is the
  canonical illustration: its convergence is genuine, but its sum is not
  intrinsic. This is why absolute convergence is the "safe" notion of
  convergence for series that must be manipulated in analysis and
  applications, and why conditional convergence is regarded as a delicate
  and fascinating phenomenon.
`,
  examples: [
    "Σ (−1)ⁿ⁻¹/n → conditionally convergent (alternating harmonic)",
    "Σ (−1)ⁿ⁻¹/√n → conditionally convergent (p = 1/2)",
    "Σ (−1)ⁿ⁻¹/n^(2/3) → conditionally convergent (p = 2/3)",
    "Σ (−1)ⁿ⁻¹/n² → absolutely convergent (p = 2 > 1)",
    "Σ (−1)ⁿ⁻¹/n^(3/2) → absolutely convergent (p = 3/2 > 1)",
    "Σ (−1)ⁿ⁻¹ · n/(n²+1) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · (n²+1)/(n³+2) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · (3n+1)/(n³+5) → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · ln n/n → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · ln n/n² → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n ln n) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n (ln n)²) → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · e^(−n) → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n²/2ⁿ → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ / n! → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · n!/2ⁿ → divergent (nth-term test)",
    "Σ (−1)ⁿ⁻¹ · n/(n+1) → divergent (nth-term test)",
    "Σ (−1)ⁿ⁻¹ → divergent (nth-term test)",
    "Σ (sin n)/n → conditionally convergent (Dirichlet's test)",
    "Σ (cos n)/n² → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n² + 3) → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/(n + 1) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/∛n → conditionally convergent (p = 1/3)",
    "Σ (−1)ⁿ⁻¹ · 1/n^(1/4) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^(1.1) → absolutely convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^(0.9) → conditionally convergent",
    "Σ (−1)ⁿ⁻¹ · 1/n^(1.5) → absolutely convergent",
    "Alternating p-series: p > 1 → absolute; 0 < p ≤ 1 → conditional; p ≤ 0 → divergent",
    "Rational function: d − m > 1 → absolute; d − m = 1 → conditional; d − m ≤ 0 → divergent",
    "Rearranging conditionally convergent series can change the sum (Riemann)",
    "Conditional convergence depends on sign cancellation",
    "Σ aₙ⁺ = +∞ and Σ aₙ⁻ = +∞ for conditionally convergent series",
    "Remainder estimate |R_N| ≤ b_{N+1} for alternating series satisfying the test",
    "Absolute convergence is order-invariant; conditional convergence is not",
    "The alternating harmonic series sums to ln 2 (conditional)",
    "The rearrangement 1 + 1/3 − 1/2 + ... sums to (3/2) ln 2",
    "Convergent → not necessarily absolute (conditional is the exception)",
    "The combination 'divergent AND absolute series convergent' is impossible",
    "Conditional convergence = convergence without absolute convergence",
    "Oscillatory non-alternating series can be conditionally convergent (Dirichlet)",
    "The classification of a series depends on both Σ aₙ and Σ|aₙ|",
  ],
};

export default topic;