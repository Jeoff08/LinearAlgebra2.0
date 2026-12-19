// filename: infinite-limits-calculus.ts

const topic = {
  id: "infinite-limits-calculus",
  title: "Infinite Limits A Calculus Perspective",
  summary:
    "An infinite limit occurs when f(x) grows without bound as x approaches a finite number a. In calculus, infinite limits define vertical asymptotes, classify infinite discontinuities, drive the formal ε–M definition, govern the behaviour of rational functions at their poles, explain vertical tangents (f'(a) = ±∞), underpin improper integrals, and must be carefully distinguished from limits at infinity (x → ±∞). This treatment develops the formal definition, one-sided sign analysis, pole behaviour, asymptote classification, and the role of infinite limits in integration and differentiation.",
  details: `
An infinite limit occurs when a function's values grow without bound as the input approaches a particular finite number. In Algebra, this is introduced as "the graph shoots off to infinity." In Calculus, infinite limits are precise statements with formal definitions, geometric consequences (vertical asymptotes), and analytic roles (infinite discontinuities, improper integrals, vertical tangents). This expanded treatment traces infinite limits from their intuitive meaning into the formal ε–M definition and the calculus concepts they support.

  • Notation:      lim(x→a) f(x) = ∞   means f(x) grows without bound as x → a.
  • Formal form:   ∀M > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ f(x) > M.
  • Consequence:   the line x = a is a vertical asymptote.
  • Distinction:   infinite limit (x → a, f → ±∞) ≠ limit at infinity (x → ±∞, f → L).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT INFINITY MEANS IN A LIMIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The symbol ∞ is not a real number. It is a shorthand for *unbounded growth*. When we write

  lim(x→a) f(x) = ∞,

we mean: as x approaches a, the values of f(x) become larger than any preassigned positive number M. The statement says nothing about f "reaching" infinity it describes a *process* of unbounded increase.

  Similarly:
    lim(x→a) f(x) = -∞   means  f(x) < -M  for all sufficiently large M > 0.
    lim(x→a) f(x) = ∞    does NOT mean the limit exists in the usual sense.

Key point: An infinite limit is a *descriptive* statement about divergence. It is not a finite limit, and the two-sided limit still "does not exist" in the strict sense of the definition (which requires a real number L). But the notation is useful: it captures *how* the limit fails to exist by unbounded growth in a specific direction.

Common errors to avoid:

  ✗  ∞ - ∞ = 0                (indeterminate no operation defined on ∞)
  ✗  ∞/∞ = 1                  (indeterminate form)
  ✗  ∞ · 0 = 0                (indeterminate form)
  ✓  lim(x→0) 1/x² = ∞        (the limit itself is well-defined as infinite)
  ✗  lim(x→0) 1/x = ∞         (false the two sides go to opposite infinities)

Indeterminate forms like ∞ - ∞, ∞/∞, and 0·∞ are exactly the situations where the "arithmetic of infinity" fails and further analysis (L'Hôpital's rule, algebraic manipulation) is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL ε–M DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The intuitive "grows without bound" is made rigorous with a definition analogous to the ε–δ definition of a finite limit, with M playing the role of ε:

  lim(x→a) f(x) = ∞   ⇔   for every M > 0 there exists δ > 0 such that
                            0 < |x - a| < δ  ⇒  f(x) > M.

  lim(x→a) f(x) = -∞  ⇔   for every M > 0 there exists δ > 0 such that
                            0 < |x - a| < δ  ⇒  f(x) < -M.

  One-sided forms:
    lim(x→a⁺) f(x) = ∞  ⇔  ∀M > 0 ∃δ > 0: a < x < a + δ ⇒ f(x) > M.
    lim(x→a⁻) f(x) = ∞  ⇔  ∀M > 0 ∃δ > 0: a - δ < x < a ⇒ f(x) > M.

Compare the structures:

  Finite limit:      ∀ε > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ |f(x) - L| < ε.
  Infinite limit:    ∀M > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ f(x) > M.

The ε in the finite case is replaced by M, and the conclusion "f(x) is close to L" is replaced by "f(x) exceeds M." Both definitions express: *no matter how demanding the output condition, we can find an input neighborhood that forces it.*

Worked example prove lim(x→0) 1/x² = ∞:

  Need: for every M > 0, find δ > 0 such that 0 < |x| < δ ⇒ 1/x² > M.
  Simplify: 1/x² > M  ⇔  x² < 1/M  ⇔  |x| < 1/√M.
  Choose: δ = 1/√M.
  Then 0 < |x| < δ = 1/√M ⇒ |x|² < 1/M ⇒ 1/x² > M.  ∎

Worked example prove lim(x→2⁺) 1/(x - 2) = ∞:

  Need: for every M > 0, find δ > 0 such that 2 < x < 2 + δ ⇒ 1/(x - 2) > M.
  Simplify: 1/(x - 2) > M  ⇔  x - 2 < 1/M  ⇔  x < 2 + 1/M.
  Choose: δ = 1/M.
  Then 2 < x < 2 + δ = 2 + 1/M ⇒ x - 2 < 1/M ⇒ 1/(x - 2) > M.  ∎

These proofs follow the same pattern as ε–δ proofs, with the inequality rearranged to solve for the input bound.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ONE-SIDED INFINITE LIMITS AND SIGN ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a denominator approaches zero, the sign of the fraction as x approaches a from each side determines whether the limit is +∞ or -∞. The method is:

  Step 1: Locate the candidate point a (where the denominator vanishes).
  Step 2: Determine the sign of the numerator near a (positive or negative, nonzero).
  Step 3: Determine the sign of the denominator as x → a⁻ and as x → a⁺.
  Step 4: Apply "sign of numerator / sign of denominator" to get the sign of the result.
  Step 5: If the magnitudes blow up, assign +∞ or -∞ accordingly.

For the linear denominator x - a:

  x → a⁺:   x - a is small positive.
  x → a⁻:   x - a is small negative.

  So for f(x) = P(x)/(x - a) with P(a) > 0:
    lim(x→a⁺) f(x) = +∞   (positive / small positive)
    lim(x→a⁻) f(x) = -∞   (positive / small negative)

  For a squared denominator (x - a)²:
    (x - a)² is always positive for x ≠ a.
    So lim(x→a) P(x)/(x - a)² has the sign of P(a):
      P(a) > 0  ⇒  lim = +∞  (both sides).
      P(a) < 0  ⇒  lim = -∞  (both sides).

  For higher odd powers (x - a)³:
    (x - a)³ changes sign at a.
    x → a⁺: small positive.
    x → a⁻: small negative.
    Signs of the one-sided limits are opposite.

  For even powers (x - a)⁴:
    Always positive for x ≠ a.
    Two-sided limit goes to the same-sign infinity.

This sign analysis is a complete method for rational functions at their poles no numerical tables needed. It directly connects to the sign chart from the Sets, Real Numbers, and Inequalities topic.

Examples:

  1/(x - 3):
    x → 3⁺:  1/(small positive) = +∞.
    x → 3⁻:  1/(small negative) = -∞.
    Two-sided limit: does not exist.

  -2/(x - 3):
    x → 3⁺:  -2/(small positive) = -∞.
    x → 3⁻:  -2/(small negative) = +∞.

  3/(x - 2)²:
    (x - 2)² is always positive near 2.
    Numerator 3 > 0  ⇒  lim = +∞ on both sides.

  -3/(x - 2)²:
    Numerator -3 < 0  ⇒  lim = -∞ on both sides.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TWO-SIDED INFINITE LIMITS AND WHEN THEY EXIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A two-sided infinite limit lim(x→a) f(x) = ∞ exists (in the extended sense) only if *both* one-sided limits are +∞:

  lim(x→a) f(x) = ∞  ⇔  lim(x→a⁻) f(x) = ∞  AND  lim(x→a⁺) f(x) = ∞.

  lim(x→a) f(x) = -∞  ⇔  both one-sided limits are -∞.

If the one-sided limits have different signs (+∞ on one side, -∞ on the other), the two-sided infinite limit does not exist:

  lim(x→a) f(x) does not exist (not even as an extended value).

  Example:  f(x) = 1/x at x = 0.
    lim(x→0⁺) = +∞,  lim(x→0⁻) = -∞.
    So lim(x→0) 1/x does not exist as a two-sided limit.

  Example:  f(x) = 1/x² at x = 0.
    lim(x→0⁺) = +∞,  lim(x→0⁻) = +∞.
    So lim(x→0) 1/x² = +∞.  (Exists as an extended two-sided limit.)

This distinction is fundamental to classifying infinite discontinuities (§6) and to stating results cleanly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Definition:  The line x = a is a vertical asymptote of f if at least one of the one-sided limits at a is +∞ or -∞.

  x = a is a vertical asymptote  ⇔  lim(x→a⁻) f(x) = ±∞  or  lim(x→a⁺) f(x) = ±∞.

Types of vertical asymptote behaviour:

  • Both sides go to +∞:  the graph "rises to +∞" on both sides of x = a.
  • Both sides go to -∞:  the graph "falls to -∞" on both sides.
  • Opposite signs:        the graph rises on one side and falls on the other
                            (typical of simple poles).

  The sign pattern is determined by the sign analysis of §3.

How to find vertical asymptotes of a rational function P(x)/Q(x):

  Step 1: Find the zeros of Q: solve Q(x) = 0.
  Step 2: For each zero a, check whether P(a) = 0 as well.
    • If P(a) ≠ 0:  x = a is a vertical asymptote.
    • If P(a) = 0:  factor out the common factor (x - a); the behaviour depends
                    on the remaining multiplicities. This is a HOLE, not an
                    asymptote.
  Step 3: For each asymptote, classify the signs of the one-sided limits using §3.

  Example:  f(x) = (x + 1)/(x - 4)
    Zero of denominator: x = 4.  Numerator at 4: 5 ≠ 0.  Vertical asymptote x = 4.
    Sign analysis:  x → 4⁺, numerator positive, denominator positive ⇒ +∞.
                    x → 4⁻, numerator positive, denominator negative ⇒ -∞.
    Graph:  rises to +∞ on the right of 4, falls to -∞ on the left.

  Example:  f(x) = (x - 2)/(x - 2)²
    At x = 2: numerator 0, denominator 0.  Factor: (x - 2)/(x - 2)² = 1/(x - 2).
    So the behaviour is that of 1/(x - 2) vertical asymptote at x = 2, with
    opposite signs on the two sides. (The factor (x - 2) cancels once but not twice.)

  Example:  f(x) = (x - 2)²/(x - 2)
    At x = 2: numerator 0, denominator 0.  Factor: (x - 2)²/(x - 2) = x - 2 for x ≠ 2.
    So x = 2 is a HOLE (removable discontinuity), not an asymptote.

The distinction between a hole and a vertical asymptote is entirely a question of whether the numerator vanishes simultaneously with the denominator (and to what multiplicity).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INFINITE DISCONTINUITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An infinite limit at a point a means that f is **not continuous** at a and the discontinuity is called an **infinite discontinuity**.

Recall the classification of discontinuities (from the Continuity topic):

  • Removable:    lim(x→a) f(x) = L finite, but f(a) undefined or ≠ L.
  • Jump:         lim(x→a⁻) f(x) ≠ lim(x→a⁺) f(x), both finite.
  • Infinite:     at least one one-sided limit is ±∞. ← this topic.
  • Oscillating:  limit fails to exist for other reasons (e.g., sin(1/x) at 0).

Infinite discontinuities are always **non-removable**. No redefinition of f(a) can repair them: any finite value at a would fail either continuity from the left or from the right (or both), since one side goes to ±∞.

  Example:  f(x) = 1/(x - 2) at x = 2.
    lim(x→2⁺) = +∞,  lim(x→2⁻) = -∞.
    Infinite discontinuity (non-removable) at x = 2.

  Example:  f(x) = 1/x² at x = 0.
    lim(x→0) = +∞  (both sides).
    Infinite discontinuity (non-removable) at x = 0.

For piecewise functions, an infinite limit at a join point means the piece's expression blows up there. For rational functions, infinite discontinuities occur exactly at the vertical asymptotes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INFINITE LIMITS VS. LIMITS AT INFINITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two concepts have similar notation but describe opposite situations:

  INFINITE LIMIT:
    lim(x→a) f(x) = ±∞
    The INPUT approaches a finite number a; the OUTPUT grows without bound.
    Geometric meaning:  vertical asymptote at x = a.
    Example:  lim(x→0) 1/x² = ∞.

  LIMIT AT INFINITY:
    lim(x→±∞) f(x) = L
    The INPUT grows without bound; the OUTPUT approaches a finite number L.
    Geometric meaning:  horizontal asymptote y = L.
    Example:  lim(x→∞) 1/x = 0.

  MIXED CASE (possible, but each part analysed separately):
    lim(x→∞) f(x) = ∞
    Both input and output grow describes the end behaviour of f as x → ∞,
    not a vertical or horizontal asymptote (but a "growth rate" statement).

  MIXED CASE (another):
    lim(x→a) f(x) = L  and  lim(x→∞) f(x) = M
    Both a finite limit at a finite input AND a finite limit at infinite input
    continuity at a, horizontal asymptote at M.

The two ideas are independent, and confusing them leads to errors in graphing and in improper integral analysis. The distinction in symbol form:

  x → a          (finite)      with  f → ±∞ (infinite)   ⇒  vertical asymptote
  x → ±∞         (infinite)    with  f → L  (finite)     ⇒  horizontal asymptote
  x → a          (finite)      with  f → L  (finite)     ⇒  ordinary continuity
  x → ±∞         (infinite)    with  f → ±∞ (infinite)   ⇒  end behaviour of
                                                              unbounded growth

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INFINITE LIMITS OF RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rational functions exhibit infinite limits at their poles, and the *order* of the pole (multiplicity of the factor in the denominator) determines the qualitative behaviour:

  Simple pole (multiplicity 1):  factor (x - a)^1
    Signs of one-sided limits are opposite.
    Example:  lim(x→a⁺) = +∞,  lim(x→a⁻) = -∞  for P(a)/[(x - a) · Q(a)] with
              P(a)/Q(a) > 0.

  Even-order pole (multiplicity 2, 4, 6, …):  factor (x - a)^(2k)
    Denominator is always positive near a (for even power).
    Both one-sided limits have the same sign the sign of P(a)/Q(a).
    Example:  lim(x→2) 3/(x - 2)² = +∞  (both sides).

  Odd-order pole (multiplicity 3, 5, 7, …):  factor (x - a)^(2k+1)
    Denominator changes sign at a (like simple pole).
    One-sided limits have opposite signs.
    Example:  lim(x→2⁺) 1/(x - 2)³ = +∞,  lim(x→2⁻) = -∞.

  Zero of numerator also at a (cancellation):
    If both numerator and denominator vanish, factor and simplify first.
    If the cancellation is complete (numerator's zero order ≥ denominator's zero
    order):  hole (removable), not an infinite limit.
    If the cancellation is partial (numerator's zero order < denominator's zero
    order):  still an infinite limit, of reduced order.

  Example multiplicity analysis for f(x) = (x + 1)/[(x - 2)³(x + 3)]:
    Poles:  x = 2 (odd order 3),  x = -3 (simple order 1).
    At x = 2:  numerator → 3 > 0,  denominator behaves like (x - 2)³ · 5.
      x → 2⁺:  (x - 2)³ positive,  sign of f → +∞.
      x → 2⁻:  (x - 2)³ negative,  sign of f → -∞.
    At x = -3:  numerator → -2 < 0,  denominator behaves like (x + 3) · (-5)³.
      x → -3⁺:  (x + 3) positive,  sign of f → (-2)/(positive · negative) = positive.
      Limit → +∞  (numerator negative, denominator negative).
      x → -3⁻:  (x + 3) negative,  sign of f → (-2)/(negative · negative) = negative.
      Limit → -∞.

Multiplicity analysis turns the sign computation into a systematic procedure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INFINITE LIMITS AND VERTICAL TANGENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Infinite limits can also appear in the **derivative**: if f'(a) = ±∞ (in the extended sense), the graph of f has a vertical tangent at x = a.

  Example:  f(x) = √x at x = 0.
    f'(x) = 1/(2√x).
    lim(x→0⁺) f'(x) = +∞.
    So the derivative has an infinite right-hand limit at 0 this corresponds
    to the vertical tangent at the origin.

  Example:  f(x) = x^(1/3) at x = 0.
    f'(x) = (1/3) x^(-2/3) → +∞  as x → 0.
    Vertical tangent at the origin.

  Example:  f(x) = x^(2/3) at x = 0.
    f'(x) = (2/3) x^(-1/3).
    Right-hand limit: x → 0⁺, f'(x) = (2/3)(+∞) = +∞.
    Left-hand limit: x → 0⁻, f'(x) = (2/3)(-∞) = -∞.
    One-sided derivatives are opposite infinite this is a CUSP, not a vertical
    tangent (the curve has a sharp point, not a smooth vertical tangent).

So the precise classification depends on whether the one-sided limits of f' agree:

  • Both +∞ (or both -∞):        vertical tangent (smooth, just vertical).
  • Opposite infinities:          cusp (sharp point).
  • Finite from one side, ∞ from the other:  corner with a vertical side.

The sign of the derivative near a vertical tangent is analysed exactly like the sign of a rational function near a pole.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INFINITE LIMITS AND IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Improper integrals of the second kind occur when the integrand has an infinite limit at a finite endpoint:

  ∫ from a to b f(x) dx,   where  lim(x→a⁺) f(x) = ±∞  (or at b).

The integral is defined as a limit:

  ∫ from a to b f(x) dx  =  lim(t→a⁺) ∫ from t to b f(x) dx.

  If the limit exists and is finite, the improper integral converges.
  If the limit is ±∞ or does not exist, it diverges.

Example 1 convergent (p > 1):

  ∫ from 1 to ∞ ... no, that is a limit at infinity.
  ∫ from 0 to 1 1/√x dx,   where 1/√x → +∞ as x → 0⁺.
    ∫ from t to 1 x^(-1/2) dx = [2x^(1/2)] from t to 1 = 2 - 2√t.
    As t → 0⁺, 2 - 2√t → 2.
    So the improper integral converges to 2.

Example 2 divergent (p ≤ 1):

  ∫ from 0 to 1 1/x dx,   where 1/x → +∞ as x → 0⁺.
    ∫ from t to 1 1/x dx = [ln x] from t to 1 = 0 - ln(t) = -ln(t).
    As t → 0⁺, -ln(t) → +∞.
    So the improper integral diverges.

The p-test for improper integrals of the second kind:

  ∫ from 0 to a 1/x^p dx  converges  ⇔  p < 1.
  ∫ from 0 to a 1/x^p dx  diverges   ⇔  p ≥ 1.

The p-test connects directly to the infinite limit behaviour at the singularity:

  • p < 1:  f(x) = 1/x^p grows to ∞ slowly enough that the area is finite.
  • p ≥ 1:  f(x) = 1/x^p grows too fast; the area is infinite.

More generally, if f has an infinite limit at a and behaves like C/(x - a)^p near a:

  • p < 1:  the improper integral converges.
  • p ≥ 1:  the improper integral diverges.

This convergence/divergence distinction is the analytic face of the infinite limit the limit tells us the *rate* of blow-up, which determines whether the accumulated area is finite or infinite.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INFINITE LIMITS AND COMPARISON OF GROWTH RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When multiple functions have infinite limits at the same point, comparing which grows faster matters for computing limits of ratios and for improper integral convergence.

  Standard hierarchies near a pole x = a:

    Slowest growth:    ln|x - a|            (grows to -∞ slowly)
    Algebraic:         1/|x - a|^p          (p > 0)
    Exponential:       e^(1/|x - a|)       (grows fastest)

  Within algebraic powers, smaller p grows slower:

    1/|x - a|^0.5  <  1/|x - a|^1  <  1/|x - a|^2

  Ratio limits that discriminate:

    lim(x→a) (1/|x - a|^p) / (1/|x - a|^q)  =  ∞  if p > q,
                                               0  if p < q,
                                               1  if p = q.

    The larger exponent dominates the *faster-growing* function is in the
    denominator for the ratio to go to 0, and in the numerator for it to go to ∞.

  Growth-rate comparisons are used in:

    • Computing limits of ratios (deciding whether 0/0 or ∞/∞ occurs and
      resolving it by L'Hôpital or by comparing growth rates directly).
    • Comparison tests for improper integrals: if 0 ≤ f ≤ g near a and
      ∫ g converges, then ∫ f converges.
    • Asymptotic analysis: identifying the dominant term near a singular point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INFINITE LIMITS AND L'HÔPITAL'S RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

L'Hôpital's rule resolves indeterminate forms by differentiating. It applies directly to forms where an infinite limit is involved:

  If lim(x→a) f(x) = ∞ and lim(x→a) g(x) = ∞, then

    lim(x→a) f(x)/g(x)  =  lim(x→a) f'(x)/g'(x),   provided the latter exists.

  Similarly, the 0/0 form: if both f and g approach 0, the same formula applies.

  Example ∞/∞ form:
    lim(x→0⁺) (1/x) / (1/x²)  numerator and denominator both → ∞.
    Simplify first: (1/x) / (1/x²) = x² / x = x.
    So lim(x→0⁺) x = 0. (No L'Hôpital needed algebraic simplification works.)

  Example ∞/∞ form requiring L'Hôpital:
    lim(x→0⁺) ln(x) / (1/x)  numerator → -∞, denominator → +∞.
    Apply L'Hôpital: lim (1/x) / (-1/x²) = lim (1/x) · (-x²) = lim -x = 0.
    So the limit is 0.

  Example 0 · ∞ form (converted to 0/0 or ∞/∞):
    lim(x→0⁺) x ln x.
    Rewrite: x ln x = ln(x) / (1/x). Now numerator → -∞, denominator → +∞.
    L'Hôpital: lim (1/x) / (-1/x²) = lim -x = 0.
    So lim(x→0⁺) x ln x = 0.

The ∞ forms are precisely where L'Hôpital's rule is used the rule's power is that it converts an indeterminate infinite limit into a ratio of derivatives, which may be easier to evaluate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1:  Analyse f(x) = (x + 2)/(x² - 1) at its vertical asymptotes.

  Step 1 Find zeros of denominator: x² - 1 = 0  ⇒  x = ±1.
  Step 2 Check numerator at these points:
    At x = 1:  x + 2 = 3 ≠ 0.  Vertical asymptote.
    At x = -1: x + 2 = 1 ≠ 0.  Vertical asymptote.
  Step 3 Sign analysis at x = 1:
    Near x = 1: numerator ≈ 3 > 0, denominator ≈ 2(x - 1).
    x → 1⁺:  denominator positive ⇒ +∞.
    x → 1⁻:  denominator negative ⇒ -∞.
  Step 4 Sign analysis at x = -1:
    Near x = -1: numerator ≈ 1 > 0, denominator ≈ (x + 1)(-2) (since x - 1 ≈ -2).
    x → -1⁺:  x + 1 positive, x - 1 negative ⇒ denominator negative ⇒ -∞.
    x → -1⁻:  x + 1 negative, x - 1 negative ⇒ denominator positive ⇒ +∞.
  Conclusion:  two vertical asymptotes at x = 1 and x = -1, with opposite-sign
              one-sided limits at each.

Problem 2:  Evaluate lim(x→2) 1/(x - 2)² · sin(x).

  Step 1 The factor 1/(x - 2)² → +∞ as x → 2.
  Step 2 The factor sin(x) → sin(2) ≈ 0.909 > 0.
  Step 3 Product: +∞ · positive finite = +∞.
  Conclusion:  lim(x→2) sin(x)/(x - 2)² = +∞.

Problem 3:  Evaluate lim(x→0⁺) x² ln(x).

  Direct substitution: 0 · (-∞) indeterminate.
  Rewrite:  x² ln(x) = ln(x) / x^(-2).  Now numerator → -∞, denominator → +∞.
  L'Hôpital:  lim (1/x) / (-2x^(-3)) = lim (1/x) · (x³/(-2)) = lim -x²/2 = 0.
  Conclusion:  lim(x→0⁺) x² ln(x) = 0.

Problem 4:  Determine whether ∫ from 0 to 1 1/x^(1/2) dx converges.

  Infinite limit at x = 0:  1/x^(1/2) = x^(-1/2) → +∞ as x → 0⁺.
  p = 1/2 < 1  ⇒  integral converges.
  Verify:  ∫ from t to 1 x^(-1/2) dx = [2x^(1/2)] from t to 1 = 2 - 2√t.
  As t → 0⁺:  limit = 2.  Converges to 2.

Problem 5:  Classify the discontinuity of f(x) = (x² - 1)/(x - 1)² at x = 1.

  Factor: (x - 1)(x + 1)/(x - 1)² = (x + 1)/(x - 1)  for x ≠ 1.
  At x = 1: denominator behaves like (x - 1); numerator → 2.
  Sign: x → 1⁺: (x - 1) positive, (x + 1) positive ⇒ +∞.
        x → 1⁻: (x - 1) negative, (x + 1) positive ⇒ -∞.
  Conclusion:  infinite discontinuity (vertical asymptote) at x = 1, with
              opposite-sign one-sided limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
  lim(x→a) f(x) = ∞   ⇔  ∀M > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ f(x) > M.
  lim(x→a) f(x) = -∞  ⇔  ∀M > 0 ∃δ > 0: 0 < |x - a| < δ ⇒ f(x) < -M.

  ONE-SIDED VERSIONS
  lim(x→a⁺) f(x) = ∞  ⇔  ∀M > 0 ∃δ > 0: a < x < a + δ ⇒ f(x) > M.
  lim(x→a⁻) f(x) = -∞ ⇔  ∀M > 0 ∃δ > 0: a - δ < x < a ⇒ f(x) < -M.

  TWO-SIDED INFINITE LIMIT
  lim(x→a) f(x) = ∞  ⇔  both one-sided limits are +∞.
  lim(x→a) f(x) = -∞ ⇔  both one-sided limits are -∞.
  If one-sided limits have opposite signs:  lim(x→a) f(x) does not exist.

  VERTICAL ASYMPTOTE
  x = a is a vertical asymptote of f  ⇔  at least one one-sided limit at a is ±∞.

  RATIONAL FUNCTION AT A POLE P(x)/Q(x)
  Find zeros of Q. For each zero a where P(a) ≠ 0:
    Simple pole (x - a):    one-sided limits have opposite signs.
    Even-order pole:        both one-sided limits have the same sign (that of P(a)/Q(a)).
    Odd-order pole:         one-sided limits have opposite signs (like simple pole).
  If P(a) = 0 as well: cancel the common factor; hole if fully cancelled, still
    infinite limit (of reduced order) if partially cancelled.

  SIGN ANALYSIS NEAR A POLE (P(a) ≠ 0)
  Compute sign of P(a). Determine sign of Q(x) as x → a⁺ and as x → a⁻.
    Sign of limit = (sign of P) / (sign of Q near a).

  INFINITE LIMIT vs. LIMIT AT INFINITY
  Infinite limit:     x → a (finite),  f → ±∞.       Vertical asymptote.
  Limit at infinity:  x → ±∞ (infinite),  f → L.     Horizontal asymptote.

  INFINITE DISCONTINUITY
  Any point where at least one one-sided limit is ±∞.
  Always non-removable cannot be repaired by redefining f(a).

  VERTICAL TANGENT
  f'(a) = ±∞ (in the extended sense, one-sided).
    Both one-sided limits of f' agree in sign (or both are same infinite sign)
    ⇒ vertical tangent.
    One-sided limits are opposite infinities ⇒ cusp.
    One-sided limits are finite-and-infinite ⇒ corner with vertical side.

  IMPROPER INTEGRALS (SECOND KIND)
  ∫ from a to b f(x) dx with f infinite at a (or b):
    Define as  lim(t→a⁺) ∫ from t to b f(x) dx.
    Converges if the limit is finite; diverges if ±∞ or does not exist.

  P-TEST (SINGULARITY AT ENDPOINT)
  ∫ from 0 to a 1/x^p dx  converges  ⇔  p < 1.
  ∫ from 0 to a 1/x^p dx  diverges   ⇔  p ≥ 1.

  INDETERMINATE FORMS INVOLVING ∞
  ∞ - ∞,  ∞/∞,  0 · ∞  all require further analysis.
  L'Hôpital:  if both f(x) and g(x) → 0 or both → ±∞, then
              lim f(x)/g(x) = lim f'(x)/g'(x)  (when the latter exists).

  GROWTH-RATE HIERARCHY NEAR A POLE (from slowest to fastest):
  ln|x - a|  ≪  1/|x - a|^p (p > 0)  ≪  e^(1/|x - a|)
  Within algebraic powers:  smaller p grows slower.

  STANDARD EXAMPLES
  lim(x→0⁺) 1/x = +∞       lim(x→0⁻) 1/x = -∞
  lim(x→0) 1/x² = +∞       lim(x→0) -1/x² = -∞
  lim(x→2⁺) 1/(x - 2) = +∞  lim(x→2⁻) 1/(x - 2) = -∞
  lim(x→2) 3/(x - 2)² = +∞  lim(x→2) -3/(x - 2)² = -∞
  lim(x→0⁺) √x · ln x = 0   (0 · ∞ form, L'Hôpital)
  lim(x→0⁺) x² ln x = 0     (0 · ∞ form, L'Hôpital)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An infinite limit describes unbounded growth of f(x) as x approaches a finite
  number a. It is not a finite limit, and it is not a limit at infinity it is
  a statement about the *behaviour* of a function near a singular point.

The five operational truths:

  1. Infinity is not a number it is a description of unbounded growth.
       The notation lim(x→a) f(x) = ∞ is shorthand for the formal ε–M statement:
       for every M > 0, there is a δ-neighborhood of a on which f(x) > M.
       Treating ∞ as a number leads to indeterminate forms (∞ - ∞, ∞/∞, 0·∞),
       which require algebraic manipulation or L'Hôpital's rule.

  2. Vertical asymptotes are the geometric face of infinite limits.
       The line x = a is a vertical asymptote exactly when at least one one-sided
       limit at a is ±∞. Finding vertical asymptotes of a rational function
       reduces to finding the zeros of the denominator that do not cancel with
       the numerator.

  3. One-sided analysis determines the sign.
       For a pole at a where the numerator is nonzero, the sign of the limit
       on each side is determined by the sign of the numerator divided by the
       sign of the denominator near a. Even-order poles give same-sign limits;
       odd-order poles give opposite-sign limits. This is the calculus version
       of the sign chart.

  4. Infinite limits classify discontinuities.
       An infinite discontinuity is one where at least one one-sided limit is
       ±∞. It is always non-removable no finite f(a) can repair it. This is
       the most severe kind of discontinuity, and it is what rational functions
       exhibit at their poles.

  5. Infinite limits underlie improper integrals and vertical tangents.
       An improper integral with a singularity at an endpoint is defined as a
       limit of proper integrals. Its convergence depends on the *rate* of
       blow-up: 1/x^p near 0 converges iff p < 1. The derivative f'(a) can
       also be infinite producing vertical tangents (both one-sided limits
       agree in sign) or cusps (they disagree).

The distinction between an infinite limit (x → a, f → ±∞) and a limit at infinity
(x → ±∞, f → L) is fundamental: the first identifies vertical asymptotes, the
second identifies horizontal asymptotes. Both are essential tools of graphing
and analysis, and both rest on the same limit framework but they answer
opposite questions about the behaviour of a function.
  `,
  examples: [
    "lim(x→0⁺) 1/x = +∞; lim(x→0⁻) 1/x = -∞; lim(x→0) 1/x does not exist",
    "lim(x→0) 1/x² = +∞ (both sides positive because x² > 0)",
    "lim(x→0) -1/x² = -∞ (both sides negative because numerator is -1)",
    "lim(x→2⁺) 1/(x-2) = +∞; lim(x→2⁻) 1/(x-2) = -∞ (simple pole, opposite signs)",
    "lim(x→2) 3/(x-2)² = +∞ (even-order pole, same sign)",
    "lim(x→2) -3/(x-2)² = -∞ (even-order pole with negative numerator)",
    "Formal ε–M proof: lim(x→0) 1/x² = ∞ via δ = 1/√M",
    "Formal ε–M proof: lim(x→2⁺) 1/(x-2) = ∞ via δ = 1/M",
    "Vertical asymptote: x = a is a vertical asymptote iff at least one one-sided limit at a is ±∞",
    "Rational function f(x) = (x+1)/(x-4): vertical asymptote at x = 4 (numerator 5 ≠ 0); +∞ from right, -∞ from left",
    "Hole vs. asymptote: (x-2)²/(x-2) = x-2 for x ≠ 2 hole at x = 2, not asymptote",
    "Partial cancellation: (x-2)/(x-2)² = 1/(x-2) still a vertical asymptote at x = 2",
    "Infinite limit vs. limit at infinity: lim(x→0) 1/x² = ∞ (infinite limit) vs. lim(x→∞) 1/x = 0 (limit at infinity)",
    "Infinite discontinuity: lim(x→2) 1/(x-2) = ±∞ on the two sides non-removable, cannot be repaired",
    "Vertical tangent: f(x) = √x at 0 has f'(x) = 1/(2√x) → +∞ as x → 0⁺",
    "Cusp: f(x) = x^(2/3) at 0 has f'(x) = (2/3)x^(-1/3) → +∞ on right, -∞ on left",
    "Improper integral convergent: ∫ from 0 to 1 1/√x dx = 2 (p = 1/2 < 1)",
    "Improper integral divergent: ∫ from 0 to 1 1/x dx diverges (p = 1)",
    "P-test: ∫ from 0 to a 1/x^p dx converges iff p < 1",
    "L'Hôpital for ∞/∞: lim(x→0⁺) ln(x)/(1/x) = lim (1/x)/(-1/x²) = lim -x = 0",
    "0·∞ form: lim(x→0⁺) x ln x = lim ln(x)/(1/x) = lim -x = 0 (via L'Hôpital)",
    "0·∞ form: lim(x→0⁺) x² ln x = 0 (via L'Hôpital after rewriting)",
    "Sign analysis: 1/(x-3) → +∞ as x → 3⁺ (positive / small positive), -∞ as x → 3⁻ (positive / small negative)",
    "Sign analysis with negative numerator: -2/(x-3) → -∞ as x → 3⁺, +∞ as x → 3⁻",
    "Multiplicity analysis: f(x) = 1/(x-2)³ has opposite-sign infinite limits (odd-order pole)",
    "Growth-rate comparison: 1/|x-a|^p grows faster than 1/|x-a|^q iff p > q",
    "Full worked example: f(x) = (x+2)/(x²-1) has vertical asymptotes at x = ±1 with opposite-sign limits at each",
    "Full worked example: lim(x→2) sin(x)/(x-2)² = +∞ (positive finite × +∞)",
    "Indeterminate forms involving ∞: ∞-∞, ∞/∞, 0·∞ none can be computed directly",
  ],
};

export default topic;