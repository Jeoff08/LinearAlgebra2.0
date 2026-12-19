// filename: AbsoluteConvergence.ts

const topic = {
  id: "absolute-convergence",
  title: "Absolute Convergence",
  summary:
    "An expanded, self-contained guide to absolute and conditional convergence of infinite series. It develops the definition through absolute values, why absolute convergence is stronger than ordinary convergence, the three-way classification (absolutely convergent, conditionally convergent, divergent), the Absolute Convergence Theorem and its proof, the p-series classification, comparison and limit comparison for absolute convergence, the ratio and root tests for absolute convergence, the alternating series test and its relationship to conditional convergence, rearrangement and the Riemann Rearrangement Theorem, the Cauchy and Dirichlet tests, the distinction between absolute and conditional convergence, a step-by-step procedure, worked examples for every case, comparison tables, applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Absolute convergence is an important concept when studying infinite series,
especially series that contain both positive and negative terms.

The main idea is simple:

  A series is ABSOLUTELY CONVERGENT if the series formed by taking the absolute
  value of every term also converges.

The concept is important because absolute convergence is STRICTLY STRONGER than
ordinary convergence. An absolutely convergent series behaves like a finite sum
in every important respect: terms may be rearranged freely, grouped freely, and
multiplied by constants without changing the sum. A merely convergent (but not
absolutely convergent) series does not have these properties its sum can
change dramatically under rearrangement.

The central idea is this: absolute convergence removes the effect of sign
cancellation. If a series still converges after all cancellation is destroyed
(by taking absolute values), then its convergence is robust; if it relies on
the interplay of positive and negative terms, its convergence is fragile.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the definition of an infinite series Σ aₙ and of its partial sums
    Sₙ = a₁ + a₂ + … + aₙ;
  - the definition of convergence of a series: Σ aₙ converges if the sequence
    of partial sums (Sₙ) has a finite limit;
  - the nth-term test for divergence: if aₙ does not converge to 0, then Σ aₙ
    diverges;
  - the p-series test: Σ 1/nᵖ converges iff p > 1;
  - the geometric series test: Σ rⁿ converges iff |r| < 1, with sum 1/(1 − r);
  - the Comparison Test and the Limit Comparison Test for positive-term series;
  - the Ratio Test and the Root Test for absolute convergence;
  - the Integral Test for positive-term series;
  - the Alternating Series Test (Leibniz test): if bₙ ≥ 0, bₙ → 0, and bₙ is
    decreasing, then Σ (−1)ⁿ⁻¹ bₙ converges;
  - the meaning of absolute value: |x| = x if x ≥ 0, |x| = −x if x < 0, and
    |x| ≥ 0 always;
  - the triangle inequality: |a + b| ≤ |a| + |b|;
  - the notion of a rearrangement of a series: any reordering of the terms
    into a different sequence.

The single most important prerequisite is fluency with the ALTERNATING SERIES
TEST and the POSITIVE-TERM TESTS (p-series, comparison, ratio, root). Absolute
convergence is tested by applying the positive-term tests to Σ|aₙ|; the
distinction between absolute and conditional convergence is determined by
comparing the verdict on Σ|aₙ| with the verdict on Σ aₙ.

The second most important prerequisite is understanding WHY convergence of
Σ|aₙ| implies convergence of Σ aₙ (the Absolute Convergence Theorem). This is
the conceptual heart of the topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS ABSOLUTE CONVERGENCE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose we have a series:

  Σₙ₌₁^∞ aₙ.

Take the absolute value of every term:

  |aₙ|.

We obtain a new series:

  Σₙ₌₁^∞ |aₙ|,

whose terms are all nonnegative.

DEFINITION

  The series Σₙ₌₁^∞ aₙ is ABSOLUTELY CONVERGENT if the series of absolute values
  Σₙ₌₁^∞ |aₙ| converges.

  The series Σₙ₌₁^∞ aₙ is CONDITIONALLY CONVERGENT if Σ aₙ converges but Σ |aₙ|
  diverges.

  The series Σₙ₌₁^∞ aₙ is DIVERGENT if Σ aₙ does not converge.

THE KEY OBSERVATION

  Because |aₙ| ≥ 0 for every n, the absolute-value series Σ|aₙ| is a series of
  NONNEGATIVE terms. All the tests for positive-term series comparison,
  limit comparison, ratio, root, integral, p-series apply directly to Σ|aₙ|.

  This is why absolute convergence is easy to test: after taking absolute
  values, you are back in the familiar territory of positive-term series.

THE IMPORTANT FACT

  The absolute-value series Σ|aₙ| is generally DIFFERENT from the original
  series Σ aₙ. The two may have different convergence behavior. Absolute
  convergence is about the relationship between them:

    Σ|aₙ| converges  →  Σ aₙ is absolutely convergent.
    Σ|aₙ| diverges but Σ aₙ converges  →  Σ aₙ is conditionally convergent.
    Σ aₙ diverges  →  Σ aₙ is divergent (regardless of Σ|aₙ|).

THE TERMINOLOGY

  "Absolutely convergent" means Σ|aₙ| converges (which implies Σ aₙ converges,
  by the Absolute Convergence Theorem Section 4).

  "Conditionally convergent" means Σ aₙ converges but Σ|aₙ| diverges.

  "Divergent" means Σ aₙ does not converge (even though Σ|aₙ| might although
  it can't, by the theorem or might not).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY DO WE TAKE ABSOLUTE VALUES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the alternating harmonic series:

  1 − 1/2 + 1/3 − 1/4 + 1/5 − ….

The positive and negative terms partially cancel each other. The convergence
of this series (which does converge, to ln 2) depends crucially on this
cancellation.

Absolute convergence asks:

  What happens if we remove all the cancellation?

Taking absolute values gives:

  1 + 1/2 + 1/3 + 1/4 + 1/5 + …

This is the HARMONIC SERIES, which diverges.

THEREFORE

  1 − 1/2 + 1/3 − 1/4 + …

is NOT absolutely convergent. It is conditionally convergent.

THE CONCEPTUAL POINT

  Absolute convergence is a test of ROBUSTNESS. It asks whether the series
  would still converge even if all sign cancellation were removed.

  - If YES: the convergence does not rely on cancellation. The series is
    absolutely convergent. Its sum is invariant under rearrangement (Section
    15), and the series can be manipulated like a finite sum.
  - If NO: the convergence relies on cancellation. The series is conditionally
    convergent. Its sum can change under rearrangement (Riemann Rearrangement
    Theorem), and it must be handled more carefully.

THE ANALOGY

  Think of a series as a tug-of-war between positive terms and negative terms.

  - Absolutely convergent: the total positive sum and total negative sum are
    each FINITE (in magnitude). The result is robust.
  - Conditionally convergent: the positive terms sum to +∞ and the negative
    terms sum to −∞, but the interleaving makes the partial sums converge.
    The result depends on the ORDER of the terms.

  This is why absolute convergence is the "safe" form of convergence and
  conditional convergence is the "delicate" form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ABSOLUTE CONVERGENCE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STATEMENT

  If Σ|aₙ| converges, then Σ aₙ converges.

  Equivalently: absolute convergence implies ordinary convergence.

IN SYMBOLS

  Σ|aₙ| < ∞  ⇒  Σ aₙ converges.

THE CONVERSE FAILS

  The converse is FALSE: Σ aₙ can converge while Σ|aₙ| diverges. This is
  exactly conditional convergence.

  Classic example: Σ (−1)ⁿ⁻¹/n converges (alternating harmonic series), but
  Σ 1/n diverges.

THEREFORE

  Absolute convergence is STRICTLY STRONGER than ordinary convergence.

  Every absolutely convergent series is convergent, but not every convergent
  series is absolutely convergent.

WHY THIS MATTERS

  Once you have proven absolute convergence, you do not need to separately
  prove ordinary convergence. Absolute convergence is a SUFFICIENT condition
  for ordinary convergence, and it comes with additional benefits (rearrangement
  invariance, Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PROOF OF THE ABSOLUTE CONVERGENCE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The proof uses a clever decomposition of aₙ into its positive and negative
parts.

THE POSITIVE AND NEGATIVE PARTS

  For each term aₙ, define:

    aₙ⁺ = max(aₙ, 0)    (the positive part: aₙ if aₙ ≥ 0, otherwise 0),
    aₙ⁻ = max(−aₙ, 0)   (the negative part: −aₙ if aₙ < 0, otherwise 0).

  Then:

    aₙ = aₙ⁺ − aₙ⁻,
    |aₙ| = aₙ⁺ + aₙ⁻.

  Note that aₙ⁺ ≥ 0 and aₙ⁻ ≥ 0 for every n.

THE PROOF

  Suppose Σ|aₙ| converges. Then:

    0 ≤ aₙ⁺ ≤ |aₙ|    for every n,
    0 ≤ aₙ⁻ ≤ |aₙ|    for every n.

  By the Comparison Test, both Σ aₙ⁺ and Σ aₙ⁻ converge.

  Therefore, the series:

    Σ aₙ = Σ (aₙ⁺ − aₙ⁻)

  is the difference of two convergent series. The difference of two convergent
  series is convergent (with value equal to the difference of the two sums).

  Hence Σ aₙ converges. ∎

THE INTUITION OF THE PROOF

  The absolute convergence of Σ|aₙ| means that the total "amount of stuff"
  positive plus negative, counted without signs is finite. If the total
  amount is finite, then the positive amount alone is finite and the negative
  amount alone is finite. So Σ aₙ is (finite positive) − (finite negative),
  which is finite. Convergence follows.

  Conversely, if the total amount is infinite (Σ|aₙ| diverges), the positive
  and negative sums may each be infinite, and the series Σ aₙ can only converge
  if the two infinities "cancel" which requires the specific interleaving
  that makes conditional convergence work.

A COROLLARY

  If Σ aₙ converges absolutely with sum S, then:

    Σ aₙ⁺ converges to some P ≥ 0,
    Σ aₙ⁻ converges to some Q ≥ 0,
    S = P − Q,
    Σ|aₙ| = P + Q.

  This gives a useful interpretation: the absolute sum equals the total
  positive contribution plus the total negative contribution (in magnitude).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE THREE POSSIBLE BEHAVIORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a series containing positive and negative terms, there are three important
possibilities.

① ABSOLUTELY CONVERGENT:

  Σ aₙ converges AND Σ|aₙ| converges.

② CONDITIONALLY CONVERGENT:

  Σ aₙ converges BUT Σ|aₙ| diverges.

③ DIVERGENT:

  Σ aₙ does not converge.

(Note: by the Absolute Convergence Theorem, the case "Σ aₙ diverges but Σ|aₙ|
converges" is IMPOSSIBLE. Absolute convergence implies convergence.)

THE CLASSIFICATION TABLE

  ORIGINAL SERIES    ABSOLUTE SERIES    CLASSIFICATION
  ─────────────────────────────────────────────────────────────
  Converges          Converges          Absolutely convergent
  Converges          Diverges           Conditionally convergent
  Diverges           Diverges           Divergent
  Diverges           Converges          IMPOSSIBLE (by the theorem)

THE DECISION PROCEDURE

  Given a series Σ aₙ, follow this procedure:

  STEP 1: Check the nth-term test. If aₙ ↛ 0, the series DIVERGES. Stop.

  STEP 2: Test Σ|aₙ| (using p-series, comparison, ratio, root, etc.):
    - If Σ|aₙ| converges → ABSOLUTELY CONVERGENT. Stop.
    - If Σ|aₙ| diverges → continue to Step 3.

  STEP 3: Test Σ aₙ directly (using alternating series test, Dirichlet test,
  etc.):
    - If Σ aₙ converges → CONDITIONALLY CONVERGENT. Stop.
    - If Σ aₙ diverges → DIVERGENT. Stop.

THE LOGIC BEHIND THE PROCEDURE

  The procedure tests the STRONGER condition first (absolute convergence).
  If absolute convergence holds, we are done. If not, we test the weaker
  condition (ordinary convergence). The final classification records which
  level of convergence holds.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. EXAMPLE: ABSOLUTELY CONVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/n².

STEP 1: TAKE ABSOLUTE VALUES

  |(−1)ⁿ/n²| = 1/n².

STEP 2: TEST THE ABSOLUTE SERIES

  Σₙ₌₁^∞ |(−1)ⁿ/n²| = Σₙ₌₁^∞ 1/n².

This is a p-series with p = 2. Since p > 1, the series converges.

STEP 3: CLASSIFY

  Since Σ|aₙ| converges, the original series Σ (−1)ⁿ/n² is ABSOLUTELY
  CONVERGENT.

  By the Absolute Convergence Theorem, it also converges (in the ordinary
  sense), without any need to invoke the Alternating Series Test.

THE LESSON

  When the absolute-value series is a convergent p-series (or a convergent
  comparison series), absolute convergence follows immediately. No need to
  check the original series separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE: CONDITIONALLY CONVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ⁻¹/n.

STEP 1: TEST THE ORIGINAL SERIES

  This is the alternating harmonic series. By the Alternating Series Test:

    - the terms 1/n are positive,
    - 1/n → 0,
    - 1/n is decreasing (since 1/(n+1) < 1/n for all n ≥ 1).

  Therefore, Σ (−1)ⁿ⁻¹/n converges.

STEP 2: TEST THE ABSOLUTE SERIES

  Σₙ₌₁^∞ |(−1)ⁿ⁻¹/n| = Σₙ₌₁^∞ 1/n.

  This is the harmonic series, which DIVERGES (p = 1 ≤ 1).

STEP 3: CLASSIFY

  The original series converges, but the absolute series diverges. Therefore,
  Σ (−1)ⁿ⁻¹/n is CONDITIONALLY CONVERGENT.

THE LESSON

  Conditional convergence occurs exactly when the original series converges
  (typically by the Alternating Series Test or a similar cancellation test)
  but the absolute series diverges. The convergence relies on the sign
  cancellation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE: DIVERGENT SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ.

STEP 1: TEST THE ORIGINAL SERIES

  The terms are:

    −1 + 1 − 1 + 1 − 1 + ….

  For convergence, the terms must approach zero (the nth-term test).

  But:

    lim_{n→∞} (−1)ⁿ

  does not exist (it oscillates between −1 and +1).

STEP 2: CONCLUDE

  Since the terms do not approach 0, the series DIVERGES by the nth-term test.

  There is no need to perform an absolute convergence test because the original
  series already fails the necessary condition for convergence.

THE LESSON

  Always apply the nth-term test first. If aₙ ↛ 0, the series diverges
  immediately, regardless of what the absolute series does. This saves effort.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. ABSOLUTE CONVERGENCE AND p-SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Absolute convergence is particularly easy to determine when the absolute-value
series becomes a p-series.

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/nᵖ.

Taking absolute values gives:

  Σₙ₌₁^∞ 1/nᵖ.

We know:

  Σ 1/nᵖ converges if and only if p > 1.

Therefore:

  p > 1  →  Σ 1/nᵖ converges  →  Σ (−1)ⁿ/nᵖ is ABSOLUTELY CONVERGENT.

If 0 < p ≤ 1:

  The absolute series diverges, but the original alternating series converges
  by the Alternating Series Test (since 1/nᵖ → 0 and 1/nᵖ is decreasing for
  all p > 0). So:

  0 < p ≤ 1  →  Σ (−1)ⁿ/nᵖ is CONDITIONALLY CONVERGENT.

If p ≤ 0:

  The terms 1/nᵖ do not approach 0 (for p ≤ 0, 1/nᵖ = n^(−p) → ∞ or → 1 as
  n → ∞). By the nth-term test, the series diverges.

  p ≤ 0  →  Σ (−1)ⁿ/nᵖ is DIVERGENT.

THE COMPLETE CLASSIFICATION

  p > 1        →  ABSOLUTELY CONVERGENT
  0 < p ≤ 1    →  CONDITIONALLY CONVERGENT
  p ≤ 0        →  DIVERGENT

THE BOUNDARY CASE p = 1

  At p = 1, the absolute series is the harmonic series (diverges), and the
  original is the alternating harmonic series (converges). So p = 1 falls in
  the "conditionally convergent" category.

THE GENERAL PRINCIPLE

  For any alternating p-series Σ (−1)ⁿ/nᵖ, the classification is determined
  entirely by p:
    - p > 1: the absolute series is a convergent p-series → absolutely
      convergent.
    - 0 < p ≤ 1: the absolute series is a divergent p-series, but the
      alternating series test gives ordinary convergence → conditionally
      convergent.
    - p ≤ 0: the nth-term test fails → divergent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EXAMPLE: p = 3/2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/n^(3/2).

Take absolute values:

  Σₙ₌₁^∞ 1/n^(3/2).

Here p = 3/2 > 1.

Therefore Σ 1/n^(3/2) converges.

Thus Σ (−1)ⁿ/n^(3/2) is ABSOLUTELY CONVERGENT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE: p = 1/2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/√n.

Taking absolute values:

  Σₙ₌₁^∞ 1/√n = Σₙ₌₁^∞ 1/n^(1/2).

Since p = 1/2 < 1, the absolute-value series diverges.

However, the original alternating series satisfies the Alternating Series Test
because:
  - 1/√n → 0,
  - 1/√n is decreasing (since n^(−1/2) decreases with n).

Therefore Σ (−1)ⁿ/√n is CONDITIONALLY CONVERGENT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. ABSOLUTE CONVERGENCE USING COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You do not always get a p-series after taking absolute values. Sometimes you
can use the Comparison Test.

Consider:

  Σₙ₌₁^∞ (−1)ⁿ/(n² + 1).

Take absolute values:

  Σₙ₌₁^∞ 1/(n² + 1).

Since:

  n² + 1 > n²    for all n ≥ 1,

we have:

  1/(n² + 1) < 1/n²    for all n ≥ 1.

Because Σ 1/n² converges (p = 2 > 1), the Comparison Test gives:

  Σ 1/(n² + 1) converges.

Therefore the original series is ABSOLUTELY CONVERGENT.

THE DIRECTION OF THE INEQUALITY

  Remember the Comparison Test logic: to prove convergence, we need an UPPER
  bound that converges. Here 1/(n² + 1) < 1/n² and Σ 1/n² converges, so we
  get convergence. ✓

  To prove divergence, we would need a LOWER bound that diverges. This is the
  opposite direction and would not work here.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ABSOLUTE CONVERGENCE USING LIMIT COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider:

  Σₙ₌₁^∞ (−1)ⁿ · (3n + 1)/(n³ + 5).

Take absolute values:

  Σₙ₌₁^∞ (3n + 1)/(n³ + 5).

We expect this to behave like 3/n² as n → ∞. Use Limit Comparison with
bₙ = 1/n².

Calculate:

  L = lim_{n→∞} [(3n + 1)/(n³ + 5)] / (1/n²)
    = lim_{n→∞} n²(3n + 1)/(n³ + 5)
    = lim_{n→∞} (3n³ + n²)/(n³ + 5).

Divide numerator and denominator by n³:

  L = lim_{n→∞} (3 + 1/n)/(1 + 5/n³) = 3.

Since 0 < 3 < ∞, the absolute-value series has the same behavior as Σ 1/n²,
which converges.

Therefore the original series Σ (−1)ⁿ · (3n + 1)/(n³ + 5) is ABSOLUTELY
CONVERGENT.

THE DOMINANT-TERM RULE

  For a rational function of n, compare the highest power of n in the numerator
  with the highest power in the denominator:
    - If the denominator dominates by more than one power (degree gap > 1),
      the absolute series converges → absolutely convergent.
    - If the degree gap is exactly 1, the absolute series behaves like the
      harmonic series → diverges; test the original series for conditional
      convergence.
    - If the numerator dominates (degree gap ≤ 0), the terms do not approach 0
      → divergent by the nth-term test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ABSOLUTE CONVERGENCE OF RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose you encounter:

  Σ (−1)ⁿ · P(n)/Q(n).

Take absolute values:

  Σ |P(n)/Q(n)|.

Then look at the dominant powers.

For example:

  (n³ + 1)/(n⁶ + 2n)

behaves like:

  n³/n⁶ = 1/n³

as n → ∞.

Since Σ 1/n³ converges (p = 3 > 1), the original alternating series is
ABSOLUTELY CONVERGENT.

THE GENERAL RULE FOR RATIONAL FUNCTIONS

  Let deg P = m and deg Q = d. As n → ∞:

    |P(n)/Q(n)| ~ C/n^(d − m)

  for some constant C > 0. Therefore:

    - If d − m > 1: Σ |P/Q| converges → absolutely convergent.
    - If d − m = 1: Σ |P/Q| behaves like the harmonic series → diverges
      (original series may converge conditionally by the alternating test).
    - If d − m ≤ 0: terms do not approach 0 → divergent by the nth-term test.

  For an alternating series Σ (−1)ⁿ P(n)/Q(n):
    - d − m > 1  →  absolutely convergent.
    - d − m = 1  →  conditionally convergent (assuming P/Q is decreasing to 0).
    - d − m ≤ 0  →  divergent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE RATIO TEST AND ABSOLUTE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Ratio Test is one of the most important tools for detecting absolute
convergence.

THE STATEMENT

  For a series Σ aₙ (not necessarily positive), consider:

    L = lim_{n→∞} |aₙ₊₁/aₙ|.

  Then:
    - If L < 1: the series converges ABSOLUTELY.
    - If L > 1: the series DIVERGES.
    - If L = 1: the test is INCONCLUSIVE.

THE KEY POINT

  The Ratio Test naturally tests absolute convergence because it uses |aₙ₊₁/aₙ|,
  not aₙ₊₁/aₙ. So the conclusion "L < 1 → convergence" is specifically
  ABSOLUTE convergence.

  This is why the Ratio Test applies to series with arbitrary signs: the
  absolute values eliminate sign issues.

WORKED EXAMPLE 15.1

  Determine the convergence of Σ (−1)ⁿ/n!.

  Compute:

    L = lim_{n→∞} |aₙ₊₁/aₙ| = lim_{n→∞} [1/(n+1)!] / [1/n!]
      = lim_{n→∞} n!/(n+1)! = lim_{n→∞} 1/(n+1) = 0.

  Since L = 0 < 1, the series converges ABSOLUTELY.

WORKED EXAMPLE 15.2

  Determine the convergence of Σ (−1)ⁿ · n²/2ⁿ.

  Compute:

    L = lim_{n→∞} |aₙ₊₁/aₙ| = lim_{n→∞} [(n+1)²/2^(n+1)] / [n²/2ⁿ]
      = lim_{n→∞} (n+1)²/(2 n²) = lim_{n→∞} (n² + 2n + 1)/(2n²)
      = lim_{n→∞} (1 + 2/n + 1/n²)/2 = 1/2.

  Since L = 1/2 < 1, the series converges ABSOLUTELY.

WORKED EXAMPLE 15.3

  Determine the convergence of Σ (−1)ⁿ · n!/(2ⁿ).

  Compute:

    L = lim_{n→∞} |aₙ₊₁/aₙ| = lim_{n→∞} [(n+1)!/2^(n+1)] / [n!/2ⁿ]
      = lim_{n→∞} (n+1)/2 = ∞.

  Since L > 1, the series DIVERGES (the terms grow without bound).

WORKED EXAMPLE 15.4 (INCONCLUSIVE)

  Determine the convergence of Σ (−1)ⁿ/n.

  Compute:

    L = lim_{n→∞} |aₙ₊₁/aₙ| = lim_{n→∞} [1/(n+1)] / [1/n] = lim_{n→∞} n/(n+1) = 1.

  Since L = 1, the Ratio Test is INCONCLUSIVE. Need to use the Alternating
  Series Test (gives convergence) and the p-test on the absolute series (gives
  divergence → conditional convergence).

THE LESSON

  The Ratio Test works best when factorials or exponentials appear (because
  ratios simplify). It is inconclusive when the terms behave like 1/nᵖ (because
  the ratio tends to 1 for all such series).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE ROOT TEST AND ABSOLUTE CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Root Test is the companion of the Ratio Test and also naturally tests
absolute convergence.

THE STATEMENT

  For a series Σ aₙ, consider:

    L = lim_{n→∞} |aₙ|^(1/n).

  Then:
    - If L < 1: the series converges ABSOLUTELY.
    - If L > 1: the series DIVERGES.
    - If L = 1: the test is INCONCLUSIVE.

THE KEY POINT

  Like the Ratio Test, the Root Test uses |aₙ|, so it tests absolute
  convergence. It works best when the terms involve n-th powers (e.g., aⁿ,
  b^(n²)) because the n-th root simplifies them.

WORKED EXAMPLE 16.1

  Determine the convergence of Σ (−1)ⁿ/3ⁿ.

  Compute:

    L = lim_{n→∞} (1/3ⁿ)^(1/n) = lim_{n→∞} 1/3 = 1/3.

  Since L = 1/3 < 1, the series converges ABSOLUTELY. (Indeed, it is a
  geometric series with ratio −1/3, which converges absolutely.)

WORKED EXAMPLE 16.2

  Determine the convergence of Σ (−1)ⁿ · (n/(2n + 1))ⁿ.

  Compute:

    L = lim_{n→∞} |(n/(2n + 1))ⁿ|^(1/n) = lim_{n→∞} n/(2n + 1) = 1/2.

  Since L = 1/2 < 1, the series converges ABSOLUTELY.

WORKED EXAMPLE 16.3 (INCONCLUSIVE)

  Determine the convergence of Σ (−1)ⁿ/n².

  Compute:

    L = lim_{n→∞} (1/n²)^(1/n) = lim_{n→∞} 1/n^(2/n).

  As n → ∞, n^(2/n) → 1 (since n^(1/n) → 1), so L = 1.

  Since L = 1, the Root Test is INCONCLUSIVE. Use the p-test instead
  (p = 2 > 1 → absolute convergence).

THE RATIO-ROOT HIERARCHY

  Both tests give absolute convergence when they succeed, and both are
  inconclusive when the terms are polynomial-like (behavior ~1/nᵖ). In practice:
    - Factorials and exponentials → Ratio Test.
    - n-th powers → Root Test.
    - Power-like terms (1/nᵖ) → p-test or comparison tests.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE ALTERNATING SERIES TEST AND CONDITIONAL CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Alternating Series Test is the main tool for detecting CONDITIONAL
convergence (convergence without absolute convergence).

THE STATEMENT (LEIBNIZ TEST)

  Let bₙ ≥ 0 for all n. Suppose:
    (i)   bₙ → 0 as n → ∞,
    (ii)  bₙ is decreasing: bₙ₊₁ ≤ bₙ for all n.
  Then Σ (−1)ⁿ⁻¹ bₙ converges.

THE ROLE OF THIS TEST

  The Alternating Series Test detects CONVERGENCE of an alternating series
  without checking absolute convergence. It is used in the classification
  procedure (Section 5) at Step 3: after the absolute series is found to
  diverge, the Alternating Series Test determines whether the original series
  converges (giving conditional convergence) or diverges.

THE COMBINATION

  For an alternating series Σ (−1)ⁿ⁻¹ bₙ with bₙ decreasing to 0:

    - Test Σ bₙ (the absolute series).
    - If Σ bₙ converges: ABSOLUTE convergence.
    - If Σ bₙ diverges: the Alternating Series Test gives ordinary convergence,
      so CONDITIONAL convergence.

WORKED EXAMPLE 17.1 (CONDITIONAL)

  Consider Σ (−1)ⁿ⁻¹/n.

  Absolute series: Σ 1/n diverges (harmonic).

  Alternating Series Test: bₙ = 1/n → 0 and is decreasing → converges.

  Classification: CONDITIONAL convergence.

WORKED EXAMPLE 17.2 (ABSOLUTE)

  Consider Σ (−1)ⁿ⁻¹/n².

  Absolute series: Σ 1/n² converges (p = 2 > 1).

  Classification: ABSOLUTE convergence (no need for the Alternating Series
  Test at all).

WORKED EXAMPLE 17.3 (ALTERNATING SERIES TEST FAILS)

  Consider Σ (−1)ⁿ⁻¹ · (1/n) · sin²(n).

  Here bₙ = sin²(n)/n. Note that bₙ is NOT decreasing (sin²(n) oscillates
  between 0 and 1). The Alternating Series Test does not apply. Determining
  convergence requires more delicate methods (Dirichlet's test, Section 19).

THE IMPORTANT LIMITATION

  The Alternating Series Test requires DECREASING bₙ. Many series (like the
  one just considered) fail this condition. In such cases, more advanced tests
  (Dirichlet, Section 19) are needed. But for the standard problems in this
  topic, the Alternating Series Test is usually sufficient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. CONDITIONAL CONVERGENCE AND SIGN GROUPING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A conditionally convergent series has the property that the positive terms sum
to +∞ and the negative terms sum to −∞.

THE DECOMPOSITION

  Let Σ aₙ be conditionally convergent. Write aₙ = aₙ⁺ − aₙ⁻ as in Section 4.

  Since Σ aₙ converges and Σ|aₙ| = Σ aₙ⁺ + Σ aₙ⁻ diverges, at least one of
  Σ aₙ⁺ or Σ aₙ⁻ must diverge.

  In fact, BOTH must diverge. Why?

    Suppose Σ aₙ⁺ converges to P and Σ aₙ⁻ converges to Q. Then:

      Σ|aₙ| = P + Q < ∞,

    contradicting the conditional convergence assumption. Therefore at least
    one of Σ aₙ⁺, Σ aₙ⁻ diverges.

    Suppose Σ aₙ⁺ converges (to P) and Σ aₙ⁻ diverges (to +∞). Then:

      Σ aₙ = P − Σ aₙ⁻ → P − ∞ = −∞,

    contradicting the convergence of Σ aₙ. Therefore neither can converge.

    Hence BOTH Σ aₙ⁺ and Σ aₙ⁻ diverge to +∞.

THE INTERPRETATION

  In a conditionally convergent series:
    - the positive terms alone sum to +∞,
    - the negative terms alone sum to −∞,
    - the interleaving makes the partial sums converge.

  This is why rearrangement can change the sum: any reordering that shifts the
  balance between positive and negative terms can shift the limit.

THE POSSIBLE LIMITS

  A remarkable fact (the Riemann Rearrangement Theorem, Section 20) is that
  for a conditionally convergent series, ANY real number can be achieved as
  the sum by a suitable rearrangement. The sum is therefore NOT intrinsic to
  the series; it depends on the order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE DIRICHLET TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For series where the Alternating Series Test does not apply, Dirichlet's test
provides a more general convergence criterion.

THE STATEMENT

  Suppose:
    (i)   the partial sums of Σ bₙ are bounded: |Bₙ| ≤ M for all n,
          where Bₙ = b₁ + b₂ + … + bₙ;
    (ii)  aₙ is a decreasing sequence with aₙ → 0.

  Then Σ aₙ bₙ converges.

THE ABEL-DIRICHLET APPLICATION

  The classical application is with bₙ = (−1)ⁿ⁻¹ (whose partial sums are 0 or
  1, hence bounded) and aₙ = 1/nᵖ (decreasing to 0). This recovers the
  alternating series test.

  A more general application: bₙ = sin(nθ) or cos(nθ) (partial sums are bounded
  for θ not a multiple of 2π), and aₙ decreasing to 0. This handles series like
  Σ (sin n)/n or Σ (cos n)/n².

WORKED EXAMPLE 19.1

  Consider Σ (sin n)/n.

  - bₙ = sin n. The partial sums Σ_{k=1}ᴺ sin k are bounded (for n not a
    multiple of 2π).
  - aₙ = 1/n is decreasing with aₙ → 0.

  By Dirichlet's test, the series CONVERGES.

  To classify: absolute series is Σ |sin n|/n. Note that |sin n| ≥ |sin 1| > 0
  on a positive-density set of n (in fact, |sin n| doesn't decay). So Σ |sin n|/n
  diverges by comparison with a harmonic-like series. Therefore Σ (sin n)/n is
  CONDITIONALLY CONVERGENT.

WORKED EXAMPLE 19.2

  Consider Σ (cos n)/n².

  - bₙ = cos n: partial sums bounded.
  - aₙ = 1/n²: decreasing to 0.

  By Dirichlet's test, the series CONVERGES.

  Absolute series: Σ |cos n|/n² ≤ Σ 1/n², which converges (p = 2 > 1).
  Therefore the original series is ABSOLUTELY CONVERGENT.

THE ROLE OF DIRICHLET'S TEST

  Dirichlet's test is needed when the Alternating Series Test does not apply
  (for example, when the "sign" of the term is not strictly alternating, but
  oscillating). For the standard problems in this topic, the alternating series
  test and the p-series classification usually suffice. Dirichlet's test is the
  next level of generality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. REARRANGING TERMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Absolute convergence has another very important property: rearrangements do not
change the sum.

THE DEFINITION OF REARRANGEMENT

  A rearrangement of a series Σ aₙ is a new series Σ a_{σ(n)}, where σ is a
  bijection from ℕ to ℕ. In other words, the same terms, in a different order.

THE THEOREM (DIRICHLET)

  If Σ aₙ converges ABSOLUTELY, then every rearrangement of Σ aₙ also converges,
  and to the SAME sum.

IN SYMBOLS

  Σ|aₙ| < ∞  ⇒  for every rearrangement σ,  Σ a_{σ(n)} = Σ aₙ.

WHY THIS IS REMARKABLE

  The sum of an absolutely convergent series is INTRINSIC to the set of terms;
  it does not depend on the order. This is what makes absolutely convergent
  series behave like finite sums.

  For a FINITE sum, rearranging terms never changes the total. For an infinite
  series, this is generally FALSE rearranging can change the sum, or even
  destroy convergence. Absolute convergence is precisely the condition under
  which the finite-sum property extends to infinite series.

THE CONTRAST WITH CONDITIONAL CONVERGENCE

  For conditionally convergent series, rearrangement CAN change the sum.

  Riemann Rearrangement Theorem (next section): a conditionally convergent
  real series can be rearranged to converge to ANY real number, or to diverge
  to ±∞, or to fail to have a limit.

  So the sum of a conditionally convergent series is NOT intrinsic; it is an
  artifact of the ordering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE RIEMANN REARRANGEMENT THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Riemann Rearrangement Theorem is the extreme opposite of the rearrangement
invariance of absolutely convergent series.

THE STATEMENT

  Let Σ aₙ be a conditionally convergent real series. Then for every real
  number L (or L = ±∞), there exists a rearrangement σ such that:

    Σ a_{σ(n)} = L.

  Moreover, there exists a rearrangement whose partial sums fail to converge
  at all.

THE INTUITION

  A conditionally convergent series has positive terms summing to +∞ and
  negative terms summing to −∞ (Section 18). The positive and negative terms
  are each individually divergent; their interleaving is what produces the
  (finite) sum.

  By rearranging:
    - Putting many positive terms first pushes the partial sums high (toward
      +∞).
    - Then putting many negative terms pulls them low.
    - By alternating "enough positive to exceed L" with "enough negative to
      drop below L," one can force the partial sums to converge to L.

  This is sometimes called the "Riemann rearrangement recipe."

EXAMPLE: THE ALTERNATING HARMONIC SERIES

  The alternating harmonic series:

    1 − 1/2 + 1/3 − 1/4 + 1/5 − … = ln 2.

  Rearranged to: 

    1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + … = (3/2) ln 2.

  The sum has changed from ln 2 to (3/2) ln 2. This is a famous example showing
  the non-invariance of conditionally convergent sums.

HOW THE REARRANGEMENT CHANGES THE SUM

  The rearranged series (1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …) has the same
  terms as the original, just in a different order. The positive terms are
  grouped in pairs before each negative term. This shifts the balance and
  changes the limit from ln 2 to (3/2) ln 2.

THE IMPLICATION

  When you manipulate a conditionally convergent series (reorder, group terms,
  combine into fewer terms), you CANNOT be sure the sum stays the same. Only
  absolutely convergent series are safe to rearrange.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. WHY ABSOLUTE CONVERGENCE IS STRONGER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Imagine a series containing positive and negative terms.

For example:

  a₁ − a₂ + a₃ − a₄ + ….

The signs can create cancellation.

CONDITIONAL CONVERGENCE

  Depends on this cancellation. The positive terms alone diverge to +∞, the
  negative terms alone diverge to −∞, and the interleaving produces a finite
  limit. This limit depends on the order.

ABSOLUTE CONVERGENCE

  Does not depend on cancellation. The positive and negative sums are each
  finite in magnitude. The limit is intrinsic to the set of terms.

THE COMPARISON

  ABSOLUTE CONVERGENCE:
    - Σ|aₙ| < ∞ (the "total amount" is finite).
    - Σ aₙ converges (by the Absolute Convergence Theorem).
    - Rearrangements preserve the sum.
    - Grouping terms preserves the sum.
    - The sum is intrinsic to the set of terms.

  CONDITIONAL CONVERGENCE:
    - Σ|aₙ| = ∞ (the "total amount" is infinite).
    - Σ aₙ converges (by cancellation).
    - Rearrangements can change the sum arbitrarily.
    - Grouping terms may change the sum (depending on the grouping).
    - The sum is an artifact of the ordering.

THE ANALOGY

  Think of the terms as money transfers in a bank account.

  - Absolute convergence: the total deposited is finite and the total withdrawn
    is finite. The final balance is well-defined regardless of the order of
    transactions.
  - Conditional convergence: the total deposited is infinite and the total
    withdrawn is infinite. The final balance depends on the ORDER of the
    transactions.

THE KEY IDEA

  Absolute convergence is the natural notion of convergence for series that can
  be freely manipulated. Conditional convergence is a more delicate phenomenon
  that arises only when sign cancellation produces a finite limit from two
  divergent components.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE COMPARISON OF ABSOLUTE AND ORDINARY CONVERGENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY OF RELATIONSHIPS

  - Absolute convergence implies ordinary convergence (Absolute Convergence
    Theorem, Section 3).
  - Ordinary convergence does NOT imply absolute convergence (alternating
    harmonic series).
  - Absolute convergence is preserved by rearrangement; ordinary convergence
    is NOT.
  - Absolute convergence implies that the series can be reordered and grouped
    freely; ordinary convergence does not.

THE IMPLICATION DIAGRAM

  ABSOLUTE CONVERGENCE ──→ ORDINARY CONVERGENCE
                              │
                              ▼
                        CONDITIONAL CONVERGENCE
                              │
                              ▼
                         (Fragile: order matters)

  THE "SAFE" AND "FRAGILE" REGIMES

  - Absolute convergence: safe. All manipulations are valid.
  - Conditional convergence: fragile. Rearrangements and groupings can change
    the result.

THE CLASSIFICATION OF EXAMPLES

  ABSOLUTELY CONVERGENT (safe):
    Σ 1/n²,  Σ (−1)ⁿ/n²,  Σ (−1)ⁿ/(n² + 1),  Σ 1/n!,  Σ (−1)ⁿ/n!,
    Σ (−1)ⁿ/n^(3/2),  Σ (−1)ⁿ · (2n + 3)/(n³ + 1),  Σ (−1)ⁿ/2ⁿ.

  CONDITIONALLY CONVERGENT (fragile):
    Σ (−1)ⁿ⁻¹/n (alternating harmonic),
    Σ (−1)ⁿ/√n,
    Σ (−1)ⁿ/n^(2/3),
    Σ (−1)ⁿ · sin²(n)/n,
    Σ (sin n)/n.

  DIVERGENT:
    Σ (−1)ⁿ (terms don't go to 0),
    Σ (−1)ⁿ · n/(n + 1) (terms don't go to 0),
    Σ (−1)ⁿ · (2n + 1)/(n + 3) (terms approach 2, not 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. A STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When asked to classify a series Σ aₙ (which may or may not contain negative
terms), follow these steps.

STEP 1: CHECK THE Nth-TERM TEST

  Compute lim_{n→∞} aₙ. If it is not 0 (or does not exist), the series
  DIVERGES. Stop.

STEP 2: COMPUTE THE ABSOLUTE SERIES

  Form Σ|aₙ|. All terms are nonnegative.

STEP 3: TEST THE ABSOLUTE SERIES

  Apply any of:
    - p-series test (if |aₙ| = 1/nᵖ, or behaves like it),
    - Comparison Test (if |aₙ| ≤ bₙ and Σ bₙ converges),
    - Limit Comparison Test (if |aₙ|/bₙ → L with 0 < L < ∞),
    - Ratio Test (if |aₙ₊₁/aₙ| → L < 1),
    - Root Test (if |aₙ|^(1/n) → L < 1),
    - Integral Test (if the terms decrease and integrate nicely).

  - If Σ|aₙ| converges → the series is ABSOLUTELY CONVERGENT. Stop.
  - If Σ|aₙ| diverges → continue to Step 4.

STEP 4: TEST THE ORIGINAL SERIES

  - If the series alternates: use the Alternating Series Test.
    - If it converges → CONDITIONALLY CONVERGENT. Stop.
    - If it diverges → DIVERGENT. Stop.
  - If the series does not alternate strictly: consider Dirichlet's test or
    other cancellation-based tests.
  - If the series has the same sign eventually: it diverges (since the
    absolute series already diverged).

STEP 5: REPORT

  State the final classification:
    - ABSOLUTELY CONVERGENT,
    - CONDITIONALLY CONVERGENT, or
    - DIVERGENT.

THE PRIORITY ORDER

  1. Nth-term test (necessary condition, easy to check).
  2. Absolute convergence test (stronger condition).
  3. Ordinary convergence test (weaker condition, needed only if Step 2 fails).

THE UNDERLYING LOGIC

  The logic is a nested test of increasingly weaker convergence conditions:
    - If the strongest condition (absolute convergence) holds, we're done.
    - If not, we test the weaker condition (ordinary convergence).
    - If that fails too, the series diverges.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. WORKED EXAMPLES FROM START TO FINISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 25.1 (ABSOLUTELY CONVERGENT, p-SERIES)

  Classify Σ (−1)ⁿ/n².

  Step 1: aₙ = (−1)ⁿ/n² → 0. ✓
  Step 2: |aₙ| = 1/n².
  Step 3: Σ 1/n² is a p-series with p = 2 > 1, so it converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.2 (CONDITIONALLY CONVERGENT, ALTERNATING HARMONIC)

  Classify Σ (−1)ⁿ⁻¹/n.

  Step 1: aₙ = (−1)ⁿ⁻¹/n → 0. ✓
  Step 2: |aₙ| = 1/n.
  Step 3: Σ 1/n is the harmonic series, DIVERGES (p = 1).
  Step 4: Alternating Series Test: 1/n decreasing, → 0, so Σ (−1)ⁿ⁻¹/n
  converges. CONDITIONALLY CONVERGENT. ✓

EXAMPLE 25.3 (DIVERGENT, Nth-TERM FAILS)

  Classify Σ (−1)ⁿ · n/(n + 1).

  Step 1: aₙ = (−1)ⁿ n/(n + 1) → ±1, does NOT tend to 0.
  Step 2: DIVERGENT. ✓ (Stop at Step 1.)

EXAMPLE 25.4 (ABSOLUTELY CONVERGENT, RATIO TEST)

  Classify Σ (−1)ⁿ/n!.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n!.
  Step 3: Ratio Test: |aₙ₊₁/aₙ| = 1/(n+1) → 0 < 1. Converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.5 (ABSOLUTELY CONVERGENT, LIMIT COMPARISON)

  Classify Σ (−1)ⁿ (3n + 1)/(n³ + 5).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = (3n + 1)/(n³ + 5).
  Step 3: Limit comparison with 1/n²: ratio → 3. Σ 1/n² converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.6 (CONDITIONALLY CONVERGENT, p = 1/2)

  Classify Σ (−1)ⁿ/√n.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n^(1/2).
  Step 3: Σ 1/n^(1/2) diverges (p = 1/2 < 1).
  Step 4: Alternating Series Test: 1/√n decreasing, → 0, converges.
  CONDITIONALLY CONVERGENT. ✓

EXAMPLE 25.7 (ABSOLUTELY CONVERGENT, COMPARISON)

  Classify Σ (−1)ⁿ/(n² + 1).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/(n² + 1).
  Step 3: Comparison: 1/(n² + 1) < 1/n², and Σ 1/n² converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.8 (DIVERGENT, GEOMETRIC)

  Classify Σ (−1)ⁿ · 2ⁿ.

  Step 1: aₙ = (−1)ⁿ 2ⁿ, |aₙ| = 2ⁿ → ∞, does NOT tend to 0.
  Step 2: DIVERGENT. ✓

EXAMPLE 25.9 (ABSOLUTELY CONVERGENT, GEOMETRIC)

  Classify Σ (−1)ⁿ/2ⁿ.

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/2ⁿ.
  Step 3: Σ 1/2ⁿ is a geometric series with ratio 1/2 < 1, converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.10 (CONDITIONALLY CONVERGENT, GENERAL p)

  Classify Σ (−1)ⁿ/n^(2/3).

  Step 1: aₙ → 0. ✓
  Step 2: |aₙ| = 1/n^(2/3).
  Step 3: p = 2/3 < 1, so Σ 1/n^(2/3) diverges.
  Step 4: Alternating Series Test: 1/n^(2/3) decreasing, → 0, converges.
  CONDITIONALLY CONVERGENT. ✓

EXAMPLE 25.11 (ABSOLUTELY CONVERGENT, MIXED)

  Classify Σ (−1)ⁿ n²/3ⁿ.

  Step 1: aₙ → 0 (exponential beats polynomial). ✓
  Step 2: |aₙ| = n²/3ⁿ.
  Step 3: Ratio Test: |aₙ₊₁/aₙ| = [(n+1)²/3^(n+1)] / [n²/3ⁿ]
        = (n+1)²/(3n²) → 1/3 < 1. Converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.12 (DIVERGENT, RATIO > 1)

  Classify Σ (−1)ⁿ n!/3ⁿ.

  Step 1: aₙ = (−1)ⁿ n!/3ⁿ, |aₙ| = n!/3ⁿ → ∞ (factorial beats exponential).
  Actually, by the nth-term test, aₙ does not go to 0? Let's check:
    n!/3ⁿ: for n = 10, 10!/3^10 = 3628800/59049 ≈ 61.5.
    For n = 20, 20!/3^20 ≈ 2.4 × 10^18 / 3.5 × 10^9 ≈ 7 × 10^8.
  The terms grow without bound, so the nth-term test gives DIVERGENCE.

  Step 2: DIVERGENT. ✓

EXAMPLE 25.13 (CONDITIONALLY CONVERGENT, DIRECTED)

  Classify Σ (−1)ⁿ · (n² + 1)/(n³ + 2).

  Step 1: aₙ = (−1)ⁿ (n² + 1)/(n³ + 2). |aₙ| = (n² + 1)/(n³ + 2) ~ 1/n → 0. ✓
  Step 2: |aₙ| = (n² + 1)/(n³ + 2).
  Step 3: Limit comparison with 1/n: ratio = n(n² + 1)/(n³ + 2) → 1.
        Σ 1/n diverges, so Σ|aₙ| diverges.
  Step 4: Alternating Series Test? Need bₙ = (n² + 1)/(n³ + 2) to be decreasing.
        Check b₁ = 2/3, b₂ = 5/10 = 0.5, b₃ = 10/29 ≈ 0.345, ... looks
        decreasing. In general, bₙ = (n² + 1)/(n³ + 2) is decreasing for
        large n. (Verify: bₙ' w.r.t. n is negative for n sufficiently large.)
        So the alternating series converges.
  CONDITIONALLY CONVERGENT. ✓

EXAMPLE 25.14 (ABSOLUTELY CONVERGENT, ROOT TEST)

  Classify Σ (−1)ⁿ (n/(2n + 1))ⁿ.

  Step 1: aₙ → 0 (the base → 1/2, so (1/2)ⁿ → 0). ✓
  Step 2: |aₙ| = (n/(2n + 1))ⁿ.
  Step 3: Root Test: |aₙ|^(1/n) = n/(2n + 1) → 1/2 < 1. Converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

EXAMPLE 25.15 (CONDITIONALLY CONVERGENT, SIN)

  Classify Σ (sin n)/n.

  Step 1: |aₙ| = |sin n|/n → 0. ✓
  Step 2: |aₙ| = |sin n|/n.
  Step 3: Σ |sin n|/n diverges (compare with a positive-density subset;
        |sin n| doesn't decay). More precisely, |sin n| ≥ c > 0 on a
        positive fraction of n, so Σ |sin n|/n diverges.
  Step 4: Dirichlet's test: partial sums of sin n are bounded, 1/n
        decreases to 0, so Σ (sin n)/n converges.
  CONDITIONALLY CONVERGENT. ✓

EXAMPLE 25.16 (ABSOLUTELY CONVERGENT, SIN OVER n²)

  Classify Σ (cos n)/n².

  Step 1: |aₙ| ≤ 1/n² → 0. ✓
  Step 2: |aₙ| = |cos n|/n² ≤ 1/n².
  Step 3: Σ 1/n² converges (p = 2 > 1). Comparison: Σ|aₙ| converges.
  Step 4: ABSOLUTELY CONVERGENT. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMPARISON TABLE OF COMMON SERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quick-reference table of frequently encountered series and their
classifications.

  SERIES                              |aₙ| SERIES       CLASSIFICATION
  ──────────────────────────────────  ────────────────  ──────────────────────
  Σ 1/n²                              convergent        absolutely convergent
  Σ 1/n³                              convergent        absolutely convergent
  Σ 1/n                               divergent         divergent (no sign
                                                        cancellation)
  Σ (−1)ⁿ/n²                          Σ 1/n² conv.      absolutely convergent
  Σ (−1)ⁿ/n³                          Σ 1/n³ conv.      absolutely convergent
  Σ (−1)ⁿ/n                           Σ 1/n div.        conditionally convergent
  Σ (−1)ⁿ/√n                          Σ 1/√n div.       conditionally convergent
  Σ (−1)ⁿ/n^(2/3)                     Σ 1/n^(2/3) div.  conditionally convergent
  Σ (−1)ⁿ/n^(3/2)                     Σ 1/n^(3/2) conv. absolutely convergent
  Σ (−1)ⁿ/(n² + 1)                    Σ 1/(n²+1) conv.  absolutely convergent
  Σ (−1)ⁿ/(n + 1)                     Σ 1/(n+1) div.    conditionally convergent
  Σ (−1)ⁿ · (3n + 1)/(n³ + 5)         Σ ~3/n² conv.     absolutely convergent
  Σ (−1)ⁿ · (n² + 1)/(n³ + 2)         Σ ~1/n div.       conditionally convergent
  Σ (−1)ⁿ/n!                          Σ 1/n! conv.      absolutely convergent
  Σ (−1)ⁿ/2ⁿ                          Σ 1/2ⁿ conv.      absolutely convergent
  Σ (−1)ⁿ · 2ⁿ                        Σ 2ⁿ div.         divergent (nth-term)
  Σ (−1)ⁿ · 3ⁿ/n²                     Σ 3ⁿ/n² div.      divergent (nth-term)
  Σ (−1)ⁿ · n²/2ⁿ                     Σ n²/2ⁿ conv.     absolutely convergent
  Σ (−1)ⁿ · n²/3ⁿ                     Σ n²/3ⁿ conv.     absolutely convergent
  Σ (−1)ⁿ · n!/2ⁿ                     Σ n!/2ⁿ div.      divergent (nth-term)
  Σ (−1)ⁿ · n!/(2ⁿ)                   diverges          divergent (nth-term)
  Σ (−1)ⁿ · (n/(2n+1))ⁿ               Σ conv.           absolutely convergent
  Σ (sin n)/n                         Σ |sin n|/n div.  conditionally convergent
  Σ (cos n)/n²                        Σ |cos n|/n² conv. absolutely convergent
  Σ (sin n)/n²                        Σ |sin n|/n² conv. absolutely convergent
  Σ (−1)ⁿ · sin²(n)/n                 Σ sin²(n)/n div.  conditionally convergent
  Σ (−1)ⁿ · 1/ln n                    Σ 1/ln n div.     conditionally convergent
                                                        (for large n, alternating)
  Σ (−1)ⁿ · ln n/n                    Σ ln n/n div.     conditionally convergent
  Σ (−1)ⁿ · ln n/n²                   Σ ln n/n² conv.   absolutely convergent
  Σ (−1)ⁿ · 1/(n ln n)                Σ 1/(n ln n) div. conditionally convergent
  Σ (−1)ⁿ · 1/(n (ln n)²)             Σ 1/(n(ln n)²) conv. absolutely convergent

THE PATTERNS

  - Alternating p-series: p > 1 → absolute; 0 < p ≤ 1 → conditional; p ≤ 0 →
    divergent.
  - Alternating rational functions: degree gap (denominator minus numerator)
    > 1 → absolute; = 1 → conditional; ≤ 0 → divergent.
  - Alternating exponential/factorial: Ratio Test usually settles it.
  - Alternating trig-over-power: absolute when denominator grows faster than
    1/n (e.g., /n²); conditional when denominator is ~1/n (e.g., /n) and the
    trig factor oscillates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MATHEMATICS (ANALYSIS)

  - Defining power series and their radius of convergence: a power series
    Σ aₙ xⁿ converges absolutely for |x| < R and diverges for |x| > R, where
    R = 1/(lim sup |aₙ|^(1/n)). Absolute convergence is the generic behavior
    inside the radius of convergence.
  - Rearrangement invariance: absolutely convergent series can be manipulated
    freely (grouping, reordering, multiplying by constants), which is essential
    for Fourier series, power series, and analytic function theory.
  - Uniform convergence: absolute convergence of Σ|fₙ(x)| (Weierstrass M-test)
    implies uniform convergence, which is crucial for interchanging limits,
    derivatives, and integrals.
  - Product of series: the Cauchy product of two absolutely convergent series
    is absolutely convergent, with sum equal to the product of the sums. This
    fails for conditionally convergent series.

PROBABILITY AND STATISTICS

  - Expectation of a random variable: E[X] = Σ xₙ pₙ is defined when
    Σ |xₙ| pₙ < ∞ (absolute convergence). If this fails, E[X] may not exist
    even if the series Σ xₙ pₙ converges conditionally.
  - Variance and higher moments: defined analogously via absolute convergence.
  - Fubini's theorem for sums: interchanging the order of summation is valid
    when the double sum converges absolutely.

PHYSICS

  - Fourier series and Fourier transforms: the expansions converge absolutely
    (or in L² norm) under appropriate conditions. Absolute convergence ensures
    that pointwise evaluation and term-by-term differentiation/integration are
    valid.
  - Quantum mechanics perturbation theory: perturbation series must be
    absolutely convergent for the theory to be reliable; conditionally
    convergent series are a sign of non-perturbative effects.
  - Statistical mechanics: partition functions and free energies are often
    expressed as absolutely convergent series in the Boltzmann weights.

ENGINEERING

  - Signal processing: absolutely convergent series of basis functions
    (Fourier, wavelet) allow robust reconstruction and filtering.
  - Control theory: stability of discrete-time systems is often expressed as
    absolute convergence of a series involving system matrices.
  - Numerical analysis: iterative methods are designed to produce absolutely
    convergent series of corrections, ensuring the result is independent of
    the iteration order.

EVERYDAY ANALOGIES

  - Accounting: if total income and total expenses are each finite (absolute
    convergence), the net balance is well-defined regardless of transaction
    order. If both are infinite but the flow is balanced (conditional
    convergence), the net balance depends on order.
  - Reservoir management: if total inflow and total outflow are each finite,
    the reservoir level is well-defined. If both are infinite, only a
    carefully choreographed flow produces a finite level and the level
    depends on the choreography.
  - Packing a suitcase: if the total volume of items to pack is finite
    (absolute convergence), the packing order doesn't affect whether it fits.
    If items both add and remove volume (conditional convergence), the order
    matters.

THE UNIFYING IDEA

  Absolute convergence is the condition under which infinite series behave
  like finite sums: order-invariant, groupable, and safe to manipulate.
  Conditional convergence is the delicate regime where convergence is an
  artifact of the specific ordering and can be destroyed by rearrangement.
  Every application where series must be manipulated freely (power series,
  Fourier series, expectations, products of series) therefore requires
  absolute convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING ABSOLUTE AND ORDINARY CONVERGENCE.
     Absolute convergence implies ordinary convergence, but not conversely.
     A series can converge without being absolutely convergent (conditional
     convergence). Always test absolute convergence separately.

  2. ASSUMING ORDINARY CONVERGENCE IMPLIES ABSOLUTE CONVERGENCE.
     This is the reverse of the theorem and is FALSE. The alternating harmonic
     series is the classic counterexample.

  3. APPLYING THE ALTERNATING SERIES TEST WITHOUT CHECKING THE ABSOLUTE
     SERIES.
     The Alternating Series Test gives convergence but does not determine
     whether the convergence is absolute or conditional. You must also test
     Σ|aₙ| to classify.

  4. FORGETTING THE nth-TERM TEST.
     Always check aₙ → 0 first. If it fails, the series diverges regardless
     of what the absolute series does. This is often the fastest verdict.

  5. TESTING THE ABSOLUTE SERIES WITHOUT FIRST CHECKING THE ORIGINAL TERMS.
     If aₙ does not approach 0, the series diverges by the nth-term test;
     checking the absolute series is wasted work (and might give a misleading
     impression that convergence is possible).

  6. ASSUMING THAT IF Σ|aₙ| DIVERGES, THEN Σ aₙ DIVERGES.
     FALSE. The absolute series can diverge while the original series
     converges (conditional convergence). This is the most common conceptual
     error.

  7. MIS-IDENTIFYING CONDITIONAL CONVERGENCE AS ABSOLUTE.
     If you only check the Alternating Series Test (which gives convergence)
     and forget to check the absolute series, you might wrongly call a
     conditionally convergent series "absolutely convergent." Always test
     Σ|aₙ|.

  8. USING THE RATIO OR ROOT TEST ON THE ORIGINAL SERIES WITHOUT ABSOLUTE
     VALUES.
     The Ratio Test and Root Test are stated in terms of |aₙ₊₁/aₙ| and
     |aₙ|^(1/n). Using the signed values aₙ₊₁/aₙ and aₙ^(1/n) can produce
     wrong answers (especially for alternating series). Always use absolute
     values.

  9. FORGETTING THAT RATIO/ROOT TEST GIVE ABSOLUTE CONVERGENCE, NOT JUST
     CONVERGENCE.
     When L < 1 in the Ratio Test or Root Test, the conclusion is ABSOLUTE
     convergence. This is stronger than ordinary convergence and includes the
     rearrangement invariance properties.

  10. APPLYING THE RATIO TEST TO A p-SERIES.
      For Σ 1/nᵖ, the ratio test gives L = 1 (inconclusive) for every p. The
      p-series test is the right tool. Using Ratio Test on a p-series is wasted
      effort.

  11. MIS-COMPUTING THE LIMIT IN THE LIMIT COMPARISON TEST.
      In Limit Comparison, the ratio |aₙ|/bₙ must tend to a finite positive
      constant. If the limit is 0 or ∞, the test needs adjustment (comparison
      with a different bₙ, or use direct comparison).

  12. FORGETTING THE DIRECTION OF COMPARISON INEQUALITIES.
      For the Comparison Test: to prove convergence of Σ|aₙ|, you need
      |aₙ| ≤ bₙ with Σ bₙ convergent (upper bound). To prove divergence, you
      need |aₙ| ≥ bₙ with Σ bₙ divergent (lower bound). Mixing up the directions
      proves nothing.

  13. ASSUMING ALL ALTERNATING SERIES ARE CONDITIONALLY CONVERGENT.
      An alternating series can be absolutely convergent (e.g., Σ (−1)ⁿ/n²) or
      conditionally convergent (e.g., Σ (−1)ⁿ/n) or divergent (e.g., Σ (−1)ⁿ).
      The classification depends on the magnitude of the terms, not merely on
      the alternation.

  14. IGNORING THE MONOTONICITY CONDITION OF THE ALTERNATING SERIES TEST.
      The Alternating Series Test requires bₙ to be DECREASING to 0, not just
      → 0. Series like Σ (−1)ⁿ · sin²(n)/n fail the decreasing condition and
      require Dirichlet's test or other methods.

  15. ASSUMING REARRANGEMENT IS ALWAYS VALID.
      Rearrangement preserves the sum ONLY for absolutely convergent series.
      For conditionally convergent series, rearrangement can change the sum
      arbitrarily (Riemann Rearrangement Theorem).

  16. GROUPING TERMS OF A CONDITIONALLY CONVERGENT SERIES.
      Grouping terms is a form of rearrangement. For a conditionally convergent
      series, grouping can change the sum (the classic example is
      1 − 1/2 + 1/3 − 1/4 + … = ln 2; grouping (1 − 1/2) + (1/3 − 1/4) + …
      changes the sum? Wait, that particular grouping doesn't change the sum
      for the alternating harmonic series, but grouping in other ways can).
      For absolutely convergent series, grouping is always safe.

  17. CONFUSING THE ABSOLUTE CONVERGENCE THEOREM WITH ITS CONVERSE.
      The theorem is Σ|aₙ| < ∞ ⇒ Σ aₙ converges. The converse is FALSE. Do
      not reverse the implication.

  18. FORGETTING THAT ABSOLUTE CONVERGENCE OF Σ aₙ IS EQUIVALENT TO CONVERGENCE
      OF Σ aₙ⁺ AND Σ aₙ⁻ SEPARATELY.
      By Section 4, absolute convergence means both the positive-part sum and
      the negative-part sum are finite. This is useful for verification.

  19. MIS-USING THE RATIO TEST FOR SERIES WITH n! IN THE DENOMINATOR.
      For Σ 1/n!, the ratio test gives L = 0 (conclusive, absolute convergence).
      But for Σ (−1)ⁿ · n!/nⁿ, the ratio test gives L = 1/e < 1 (conclusive,
      absolute convergence). The ratio test handles factorial-in-denominator
      cases naturally; do not switch to a comparison test unnecessarily.

  20. FORGETTING TO CHECK BOTH DIRECTIONS OF A p-TEST.
      For alternating p-series Σ (−1)ⁿ/nᵖ, the absolute test uses p > 1 (for
      convergence of Σ|aₙ|); the conditional test uses the Alternating Series
      Test (valid for p > 0). The cases p > 1, 0 < p ≤ 1, and p ≤ 0 give
      absolute, conditional, and divergent respectively. Do not use the wrong
      inequality for the wrong regime.

  21. ASSUMING Σ aₙ² CONVERGENCE IS EQUIVALENT TO Σ|aₙ| CONVERGENCE.
      False. For example, aₙ = 1/n gives Σ aₙ² = Σ 1/n² converging, but
      Σ|aₙ| = Σ 1/n diverging. The square can converge while the absolute
      value diverges.

  22. APPLYING ABSOLUTE CONVERGENCE TESTS TO SERIES WITH ZERO TERMS.
      If aₙ = 0 for some n, the ratio |aₙ₊₁/aₙ| is undefined (division by zero).
      Handle zero terms separately or note that finitely many zero terms do not
      affect convergence.

  23. CONFUSING THE CONDITION OF THE RATIO TEST WITH THE VALUE OF THE LIMIT.
      The Ratio Test says: L < 1 → absolute convergence, L > 1 → divergence,
      L = 1 → inconclusive. The test does NOT say "if the ratio approaches 1,
      the series converges" or "if the ratio is less than 1, the series
      diverges." The direction matters.

  24. FORGETTING THE ABSOLUTE VALUE IN THE RATIO TEST FOR ALTERNATING SERIES.
      For Σ (−1)ⁿ/n!, the ratio aₙ₊₁/aₙ = −1/(n+1) → 0, so |aₙ₊₁/aₙ| → 0. The
      absolute value is what the ratio test uses. Without absolute values, the
      sign alternates and the ratio is negative, but the test still works
      because we take the limit of the absolute value anyway.

  25. ASSUMING THAT IF Σ|aₙ| DIVERGES, THEN Σ aₙ² ALSO DIVERGES.
      False. For aₙ = 1/n, Σ|aₙ| = Σ 1/n diverges, but Σ aₙ² = Σ 1/n² converges.
      The absolute series and the squared series are different tests.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Classify Σ (−1)ⁿ/n².
     Solution: |aₙ| = 1/n², p = 2 > 1, converges. ABSOLUTELY CONVERGENT. ✓

  2. Classify Σ (−1)ⁿ/n.
     Solution: |aₙ| = 1/n diverges (harmonic). Alternating Series Test:
     1/n decreasing → 0, converges. CONDITIONALLY CONVERGENT. ✓

  3. Classify Σ (−1)ⁿ/√n.
     Solution: |aₙ| = 1/√n, p = 1/2 < 1, diverges. Alternating test: converges.
     CONDITIONALLY CONVERGENT. ✓

  4. Classify Σ (−1)ⁿ/n^(3/2).
     Solution: |aₙ| = 1/n^(3/2), p = 3/2 > 1, converges.
     ABSOLUTELY CONVERGENT. ✓

  5. Classify Σ (−1)ⁿ/n^(1/3).
     Solution: |aₙ| = 1/n^(1/3), p = 1/3 < 1, diverges. Alternating test:
     converges. CONDITIONALLY CONVERGENT. ✓

  6. Classify Σ (−1)ⁿ/n^(2/3).
     Solution: |aₙ| = 1/n^(2/3), p = 2/3 < 1, diverges. Alternating test:
     converges. CONDITIONALLY CONVERGENT. ✓

  7. Classify Σ (−1)ⁿ · 1/n⁰·⁵.
     Solution: p = 0.5 < 1, absolute diverges. Alternating: converges.
     CONDITIONALLY CONVERGENT. ✓

  8. Classify Σ (−1)ⁿ · 1/n^1.5.
     Solution: p = 1.5 > 1, absolute converges. ABSOLUTELY CONVERGENT. ✓

  9. Classify Σ (−1)ⁿ.
     Solution: aₙ = (−1)ⁿ does not → 0. DIVERGENT (nth-term test). ✓

  10. Classify Σ (−1)ⁿ · n/(n + 1).
      Solution: |aₙ| = n/(n + 1) → 1, does not → 0. DIVERGENT. ✓

  11. Classify Σ (−1)ⁿ/(n² + 1).
      Solution: |aₙ| = 1/(n² + 1) < 1/n², converges. ABSOLUTELY CONVERGENT. ✓

  12. Classify Σ (−1)ⁿ/(n + 1).
      Solution: |aₙ| = 1/(n + 1) ~ 1/n, diverges. Alternating: 1/(n + 1)
      decreasing → 0, converges. CONDITIONALLY CONVERGENT. ✓

  13. Classify Σ (−1)ⁿ · (3n + 1)/(n³ + 5).
      Solution: |aₙ| ~ 3/n², limit comparison with 1/n² gives ratio 3, so
      Σ|aₙ| converges. ABSOLUTELY CONVERGENT. ✓

  14. Classify Σ (−1)ⁿ · (n² + 1)/(n³ + 2).
      Solution: |aₙ| ~ 1/n, limit comparison with 1/n gives ratio 1, so
      Σ|aₙ| diverges. Alternating: bₙ = (n² + 1)/(n³ + 2) decreases to 0
      (check: b₁ = 2/3, b₂ = 5/10 = 0.5, b₃ = 10/29 ≈ 0.345, decreasing ✓).
      CONDITIONALLY CONVERGENT. ✓

  15. Classify Σ (−1)ⁿ/n!.
      Solution: |aₙ| = 1/n!. Ratio test: L = 1/(n+1) → 0 < 1, converges.
      ABSOLUTELY CONVERGENT. ✓

  16. Classify Σ (−1)ⁿ/2ⁿ.
      Solution: |aₙ| = 1/2ⁿ. Geometric series ratio 1/2 < 1, converges.
      ABSOLUTELY CONVERGENT. ✓

  17. Classify Σ (−1)ⁿ · 2ⁿ.
      Solution: |aₙ| = 2ⁿ → ∞. DIVERGENT (nth-term test). ✓

  18. Classify Σ (−1)ⁿ · n²/2ⁿ.
      Solution: |aₙ| = n²/2ⁿ. Ratio test: L = (n+1)²/(2n²) → 1/2 < 1,
      converges. ABSOLUTELY CONVERGENT. ✓

  19. Classify Σ (−1)ⁿ · n²/3ⁿ.
      Solution: |aₙ| = n²/3ⁿ. Ratio test: L = (n+1)²/(3n²) → 1/3 < 1,
      converges. ABSOLUTELY CONVERGENT. ✓

  20. Classify Σ (−1)ⁿ · n!/2ⁿ.
      Solution: |aₙ| = n!/2ⁿ → ∞ (factorial beats exponential). DIVERGENT
      (nth-term test). ✓

  21. Classify Σ (−1)ⁿ · n!/3ⁿ.
      Solution: |aₙ| = n!/3ⁿ → ∞ for n ≥ ... (factorial beats exponential).
      DIVERGENT. ✓

  22. Classify Σ (−1)ⁿ · n!/(2ⁿ).
      Solution: same as #20. DIVERGENT. ✓

  23. Classify Σ (−1)ⁿ · n!/(2n)!.
      Solution: ratio test: |aₙ₊₁/aₙ| = [(n+1)!/(2n+2)!] · [(2n)!/n!]
      = (n+1)/[(2n+2)(2n+1)] = 1/(2(2n+1)) → 0 < 1. Converges. ABSOLUTELY
      CONVERGENT. ✓

  24. Classify Σ (−1)ⁿ · 1/(n ln n) for n ≥ 2.
      Solution: |aₙ| = 1/(n ln n). Integral test: ∫₂^∞ dx/(x ln x) =
      ln(ln ∞) − ln(ln 2) = ∞, diverges. Alternating: 1/(n ln n) decreases
      to 0 (for n ≥ 2), so converges. CONDITIONALLY CONVERGENT. ✓

  25. Classify Σ (−1)ⁿ · 1/(n (ln n)²) for n ≥ 2.
      Solution: |aₙ| = 1/(n (ln n)²). Integral test: ∫₂^∞ dx/(x (ln x)²)
      = [−1/ln x]₂^∞ = 0 + 1/ln 2 = 1/ln 2, converges.
      ABSOLUTELY CONVERGENT. ✓

  26. Classify Σ (−1)ⁿ · ln n/n.
      Solution: |aₙ| = ln n/n. Compare with 1/n: ln n/n ≥ 1/n for n ≥ 3,
      so diverges. Alternating test: ln n/n decreases to 0 for n ≥ 3
      (verify: d/dn [ln n/n] = (1 − ln n)/n² < 0 for n > e ≈ 2.718).
      CONDITIONALLY CONVERGENT. ✓

  27. Classify Σ (−1)ⁿ · ln n/n².
      Solution: |aₙ| = ln n/n². Comparison: ln n ≤ √n for large n, so
      ln n/n² ≤ n^(1/2)/n² = 1/n^(3/2), which converges (p = 3/2 > 1).
      ABSOLUTELY CONVERGENT. ✓

  28. Classify Σ (−1)ⁿ · 1/ln n for n ≥ 2.
      Solution: |aₙ| = 1/ln n → 0. But is Σ 1/ln n convergent? NO: 1/ln n
      ≥ 1/n for n ≥ e (since ln n ≤ n), so diverges by comparison with
      harmonic. Alternating: 1/ln n decreases to 0 (since ln n increases).
      CONDITIONALLY CONVERGENT. ✓

  29. Classify Σ (−1)ⁿ · sin²(n)/n.
      Solution: |aₙ| = sin²(n)/n. Since sin²(n) doesn't decay (it averages
      ~1/2), Σ sin²(n)/n diverges. The alternating series test fails
      (sin²(n) is not decreasing). Use Dirichlet's test on the imaginary part
      or a more delicate analysis: actually, sin²(n) = (1 − cos(2n))/2, so
      Σ sin²(n)/n = (1/2) Σ 1/n − (1/2) Σ cos(2n)/n. The first term diverges
      and the second converges (by Dirichlet), so Σ sin²(n)/n diverges.
      For the original alternating series, convergence requires a more
      delicate analysis. This is an advanced example; for standard problems,
      such cases don't arise.

  30. Classify Σ (sin n)/n.
      Solution: absolute series Σ |sin n|/n diverges (since |sin n| ≥ c > 0
      on a positive-density subset). Dirichlet's test: partial sums of sin n
      are bounded, 1/n decreases to 0, so Σ (sin n)/n converges.
      CONDITIONALLY CONVERGENT. ✓

  31. Classify Σ (cos n)/n².
      Solution: |aₙ| ≤ 1/n², converges. ABSOLUTELY CONVERGENT. ✓

  32. Classify Σ (sin n)/n².
      Solution: |aₙ| ≤ 1/n², converges. ABSOLUTELY CONVERGENT. ✓

  33. Classify Σ (−1)ⁿ · 1/(n + √n).
      Solution: |aₙ| = 1/(n + √n) ~ 1/n. Compare: 1/(n + √n) < 1/n, but
      1/n diverges, so this upper bound doesn't prove divergence. Lower bound:
      1/(n + √n) ≥ 1/(n + n) = 1/(2n) for n ≥ 1 (since √n ≤ n for n ≥ 1).
      So Σ|aₙ| diverges (comparison with 1/(2n)). Alternating: 1/(n + √n)
      decreases to 0 (verify). CONDITIONALLY CONVERGENT. ✓

  34. Classify Σ (−1)ⁿ · 1/(n² + √n).
      Solution: |aₙ| = 1/(n² + √n) ≤ 1/n², converges. ABSOLUTELY
      CONVERGENT. ✓

  35. Classify Σ (−1)ⁿ · 1/(√n + √(n+1)).
      Solution: rationalize: 1/(√n + √(n+1)) = √(n+1) − √n (multiply by
      conjugate). This is a telescoping-like difference, but the series
      Σ (√(n+1) − √n) diverges (partial sums = √(N+1) − √1 → ∞). Wait, this
      is a sum of positive terms (since √(n+1) > √n), so Σ |aₙ| = Σ (√(n+1) −
      √n) diverges (telescoping gives √(N+1) − 1 → ∞).
      Now the original: Σ (−1)ⁿ/(√n + √(n+1)). This is alternating with bₙ =
      1/(√n + √(n+1)) decreasing to 0. So the alternating series converges.
      CONDITIONALLY CONVERGENT. ✓

  36. Classify Σ (−1)ⁿ · 1/(n^(1/2) + n^(1/3)).
      Solution: |aₙ| = 1/(n^(1/2) + n^(1/3)) ~ 1/n^(1/2) (the n^(1/2) term
      dominates). So Σ|aₙ| diverges (p = 1/2 < 1). Alternating: bₙ decreasing
      to 0. CONDITIONALLY CONVERGENT. ✓

  37. Classify Σ (−1)ⁿ · 1/(n^(1/2) + n).
      Solution: |aₙ| ~ 1/n^(1/2), diverges. Alternating: converges.
      CONDITIONALLY CONVERGENT. ✓

  38. Classify Σ (−1)ⁿ · 1/(n² + 1/√n).
      Solution: |aₙ| = 1/(n² + n^(−1/2)) ~ 1/n², converges.
      ABSOLUTELY CONVERGENT. ✓

  39. Classify Σ (−1)ⁿ · (n + 1)/n².
      Solution: |aₙ| = (n + 1)/n² = 1/n + 1/n². Compare with 1/n: Σ 1/n
      diverges, so Σ|aₙ| diverges. Alternating: bₙ = (n + 1)/n² = 1/n + 1/n²
      is decreasing for n ≥ 1 (verify: b₁ = 2, b₂ = 3/4 = 0.75, b₃ = 4/9 ≈
      0.444, decreasing ✓). So the alternating series converges.
      CONDITIONALLY CONVERGENT. ✓

  40. Classify Σ (−1)ⁿ · (n + 1)/n³.
      Solution: |aₙ| = (n + 1)/n³ = 1/n² + 1/n³. Both terms converge.
      ABSOLUTELY CONVERGENT. ✓

  41. Classify Σ (−1)ⁿ · (2n³ + 1)/(n⁴ + 3).
      Solution: |aₙ| ~ 2/n, diverges. Alternating: bₙ = (2n³ + 1)/(n⁴ + 3)
      decreasing to 0 (verify). CONDITIONALLY CONVERGENT. ✓

  42. Classify Σ (−1)ⁿ · (2n³ + 1)/(n⁵ + 3).
      Solution: |aₙ| ~ 2/n², converges. ABSOLUTELY CONVERGENT. ✓

  43. Classify Σ (−1)ⁿ · (n² + 1)/(n⁴ + n).
      Solution: |aₙ| ~ 1/n², converges. ABSOLUTELY CONVERGENT. ✓

  44. Classify Σ (−1)ⁿ · e^(−n).
      Solution: |aₙ| = e^(−n) = 1/eⁿ, geometric series ratio 1/e < 1,
      converges. ABSOLUTELY CONVERGENT. ✓

  45. Classify Σ (−1)ⁿ · eⁿ.
      Solution: |aₙ| = eⁿ → ∞, does not → 0. DIVERGENT. ✓

  46. Classify Σ (−1)ⁿ · n/eⁿ.
      Solution: |aₙ| = n/eⁿ. Ratio test: L = (n+1)/(e·n) → 1/e < 1,
      converges. ABSOLUTELY CONVERGENT. ✓

  47. Classify Σ (−1)ⁿ · eⁿ/n!.
      Solution: |aₙ| = eⁿ/n!. Ratio test: L = e/(n+1) → 0 < 1, converges.
      ABSOLUTELY CONVERGENT. ✓

  48. Classify Σ (−1)ⁿ · n! / eⁿ.
      Solution: |aₙ| = n!/eⁿ → ∞ (factorial beats exponential). DIVERGENT. ✓

  49. Classify Σ (−1)ⁿ · n! / (2n)!.
      Solution: |aₙ| = n!/(2n)!. Ratio test: L = (n+1)/[(2n+2)(2n+1)] →
      0 < 1. ABSOLUTELY CONVERGENT. ✓

  50. Classify Σ (−1)ⁿ · (2n)!/(n!)².
      Solution: |aₙ| = C(2n, n) (central binomial coefficient), which grows
      like 4ⁿ/√(πn) → ∞. DIVERGENT (nth-term test). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION

    Σ aₙ is ABSOLUTELY CONVERGENT if Σ|aₙ| converges.
    Σ aₙ is CONDITIONALLY CONVERGENT if Σ aₙ converges but Σ|aₙ| diverges.
    Σ aₙ is DIVERGENT if Σ aₙ does not converge.

  ABSOLUTE CONVERGENCE THEOREM

    Σ|aₙ| < ∞  ⇒  Σ aₙ converges.

  THE CONVERSE FAILS

    Σ aₙ converges does NOT imply Σ|aₙ| converges.

  THE CLASSIFICATION TABLE

    Σ aₙ conv.  &  Σ|aₙ| conv.  →  ABSOLUTELY CONVERGENT.
    Σ aₙ conv.  &  Σ|aₙ| div.   →  CONDITIONALLY CONVERGENT.
    Σ aₙ div.   &  Σ|aₙ| div.   →  DIVERGENT.
    Σ aₙ div.   &  Σ|aₙ| conv.  →  IMPOSSIBLE.

  ALTERNATING p-SERIES CLASSIFICATION

    Σ (−1)ⁿ/nᵖ:  p > 1 → absolute;  0 < p ≤ 1 → conditional;  p ≤ 0 → divergent.

  RATIONAL FUNCTION CLASSIFICATION (Σ (−1)ⁿ P(n)/Q(n), d = deg Q, m = deg P)

    d − m > 1  →  ABSOLUTELY CONVERGENT.
    d − m = 1  →  CONDITIONALLY CONVERGENT (if P/Q decreasing to 0).
    d − m ≤ 0  →  DIVERGENT.

  TESTS FOR ABSOLUTE CONVERGENCE

    Comparison Test:    0 ≤ |aₙ| ≤ bₙ and Σ bₙ converges → Σ|aₙ| converges.
    Limit Comparison:   |aₙ|/bₙ → L ∈ (0, ∞) → same behavior as Σ bₙ.
    Ratio Test:         |aₙ₊₁/aₙ| → L < 1 → absolute convergence;
                        L > 1 → divergence;  L = 1 → inconclusive.
    Root Test:          |aₙ|^(1/n) → L < 1 → absolute convergence;
                        L > 1 → divergence;  L = 1 → inconclusive.
    Integral Test:      |aₙ| = f(n), f decreasing, ∫ f converges → Σ|aₙ| converges.
    p-Series Test:      |aₙ| ~ 1/nᵖ → converges iff p > 1.

  TESTS FOR ORDINARY CONVERGENCE (WHEN ABSOLUTE FAILS)

    Alternating Series Test:  Σ (−1)ⁿ⁻¹ bₙ with bₙ ↓ 0 → converges.
    Dirichlet's Test:         Σ aₙ bₙ with bounded partial sums of Σ bₙ and
                              aₙ ↓ 0 → converges.

  REARRANGEMENT

    Absolutely convergent: every rearrangement has the SAME sum (Dirichlet).
    Conditionally convergent: rearrangements can have ANY sum (Riemann
                              Rearrangement Theorem).

  THE POSITIVE/NEGATIVE DECOMPOSITION

    aₙ⁺ = max(aₙ, 0),  aₙ⁻ = max(−aₙ, 0);
    aₙ = aₙ⁺ − aₙ⁻,  |aₙ| = aₙ⁺ + aₙ⁻.
    Σ|aₙ| converges iff Σ aₙ⁺ and Σ aₙ⁻ both converge.

  KEY EXAMPLES

    Σ (−1)ⁿ/n²          absolutely convergent.
    Σ (−1)ⁿ⁻¹/n         conditionally convergent (alternating harmonic).
    Σ (−1)ⁿ/√n          conditionally convergent.
    Σ (−1)ⁿ/n^(3/2)     absolutely convergent.
    Σ (−1)ⁿ             divergent.
    Σ (−1)ⁿ/n!          absolutely convergent.
    Σ (−1)ⁿ/2ⁿ          absolutely convergent.
    Σ (sin n)/n         conditionally convergent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

31. SIMPLE SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central definition is:

  Σ aₙ is ABSOLUTELY CONVERGENT if Σ|aₙ| converges.

The hierarchy is:

  Absolute convergence  →  Convergence

but:

  Convergence  →  Absolute convergence  is FALSE.

The three-way classification is:

  ABSOLUTELY CONVERGENT:   Σ aₙ converges and Σ|aₙ| converges.
  CONDITIONALLY CONVERGENT: Σ aₙ converges but Σ|aₙ| diverges.
  DIVERGENT:               Σ aₙ does not converge.

THE CLASSIC EXAMPLES

  Absolutely convergent:

    Σ (−1)ⁿ/n²

  because Σ 1/n² converges (p = 2 > 1).

  Conditionally convergent:

    Σ (−1)ⁿ⁻¹/n

  because the alternating harmonic series converges (Alternating Series Test),
  but Σ 1/n diverges (harmonic series).

  Divergent:

    Σ (−1)ⁿ

  because the terms do not approach zero.

THE DECISION PROCEDURE

  1. Check the nth-term test (if aₙ ↛ 0, DIVERGENT).
  2. Test Σ|aₙ| (using p-series, comparison, ratio, root).
     If it converges → ABSOLUTELY CONVERGENT.
  3. Test Σ aₙ directly (using Alternating Series Test, Dirichlet's test).
     If it converges → CONDITIONALLY CONVERGENT.
     If not → DIVERGENT.

THE KEY PROPERTY

  Absolute convergence makes a series behave like a finite sum:
  - rearrangement invariance (every rearrangement has the same sum);
  - grouping invariance (terms may be grouped freely);
  - safe multiplication (Cauchy products work).

  Conditional convergence does NOT have these properties: rearrangement can
  change the sum to any desired value (Riemann Rearrangement Theorem).

EASY WAY TO REMEMBER

  Absolute convergence = ignore the signs and see if the series still
  converges.

  If YES → absolutely convergent.

  If NO, but the original series converges → conditionally convergent.

  If the original series also fails to converge → divergent.

THE BIG IDEA

  Absolute convergence is the condition under which infinite series inherit
  the properties of finite sums. Because absolute convergence requires the
  "total amount" of the terms (counted without signs) to be finite, it
  guarantees that the series converges regardless of the order in which the
  terms are added. Conditional convergence, by contrast, achieves a finite
  sum only through a delicate interplay of positive and negative terms; the
  sum is then an artifact of the ordering, not an intrinsic property of the
  set of terms. This is why every application where series must be manipulated
  freely power series, Fourier series, expectation values, products of
  series requires absolute convergence. Absolute convergence is the natural
  notion of convergence for infinite series; ordinary (conditional)
  convergence is the exceptional case that requires sign cancellation.
`,
  examples: [
    "Σ (−1)ⁿ/n² → absolutely convergent (p = 2 > 1)",
    "Σ (−1)ⁿ/n³ → absolutely convergent (p = 3 > 1)",
    "Σ (−1)ⁿ/n^(3/2) → absolutely convergent (p = 3/2 > 1)",
    "Σ (−1)ⁿ⁻¹/n → conditionally convergent (alternating harmonic)",
    "Σ (−1)ⁿ/√n → conditionally convergent (p = 1/2 < 1)",
    "Σ (−1)ⁿ/n^(2/3) → conditionally convergent (p = 2/3 < 1)",
    "Σ (−1)ⁿ/(n² + 1) → absolutely convergent (comparison with 1/n²)",
    "Σ (−1)ⁿ/(n + 1) → conditionally convergent",
    "Σ (−1)ⁿ · (3n+1)/(n³+5) → absolutely convergent (limit comparison)",
    "Σ (−1)ⁿ · (n²+1)/(n³+2) → conditionally convergent",
    "Σ (−1)ⁿ/n! → absolutely convergent (ratio test)",
    "Σ (−1)ⁿ/2ⁿ → absolutely convergent (geometric)",
    "Σ (−1)ⁿ · n²/2ⁿ → absolutely convergent (ratio test)",
    "Σ (−1)ⁿ · n²/3ⁿ → absolutely convergent (ratio test)",
    "Σ (−1)ⁿ → divergent (terms don't → 0)",
    "Σ (−1)ⁿ · n/(n+1) → divergent (terms → ±1)",
    "Σ (−1)ⁿ · 2ⁿ → divergent (terms grow)",
    "Σ (−1)ⁿ · n!/2ⁿ → divergent (factorial beats exponential)",
    "Σ (sin n)/n → conditionally convergent (Dirichlet's test)",
    "Σ (cos n)/n² → absolutely convergent",
    "Σ (−1)ⁿ · ln n/n² → absolutely convergent",
    "Σ (−1)ⁿ · ln n/n → conditionally convergent",
    "Σ (−1)ⁿ · 1/(n ln n) → conditionally convergent",
    "Σ (−1)ⁿ · 1/(n (ln n)²) → absolutely convergent",
    "Absolute convergence ⇒ convergence, but not conversely",
    "Σ|aₙ| < ∞ ⇒ Σ aₙ converges (Absolute Convergence Theorem)",
    "Rearranging absolutely convergent series doesn't change the sum",
    "Riemann Rearrangement Theorem: conditional series can reach any sum",
    "Even functions have only even powers; odd functions have only odd powers",
    "Alternating p-series: p > 1 → absolute; 0 < p ≤ 1 → conditional; p ≤ 0 → divergent",
    "Rational function: d − m > 1 → absolute; d − m = 1 → conditional; d − m ≤ 0 → divergent",
    "Ratio Test: L < 1 → absolute; L > 1 → divergent; L = 1 → inconclusive",
    "Root Test: L < 1 → absolute; L > 1 → divergent; L = 1 → inconclusive",
    "Alternating Series Test gives convergence, not classification; must also test Σ|aₙ|",
    "Positive/negative decomposition: Σ|aₙ| = Σ aₙ⁺ + Σ aₙ⁻",
  ],
};

export default topic;