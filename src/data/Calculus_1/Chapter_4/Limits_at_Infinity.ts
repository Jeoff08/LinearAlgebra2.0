// filename: limits-at-infinity.ts

const topic = {
  id: "limits-at-infinity",
  title: "Limits at Infinity A Calculus Perspective",
  summary:
    "The behaviour of a function as x grows without bound (x → +∞) or as x becomes more and more negative (x → −∞). This treatment develops the formal ε-M definition, the distinction from infinite limits, the standard limit building blocks (1/xⁿ → 0, e^x growth/decay, arctan, tanh), the rational-function degree comparison with all three cases and their sign corrections, the algebraic techniques for evaluating limits at infinity (divide by highest power, conjugate, factor), the two-sided independence of limits at infinity, the connection to horizontal asymptotes, the classification of end-behaviour types, and the role of limits at infinity in curve sketching, asymptotic analysis, improper integrals, and long-term model behaviour.",
  details: `
Limits at infinity describe what a function does when its input grows without bound. They are the mathematical language for "end behaviour" the answer to "where does this function go in the long run?" The horizontal asymptote is the geometric reading of this limit, and the degree comparison for rational functions is the fastest technique for computing it.

The one-sentence idea:

  lim(x→+∞) f(x) = L means that f(x) gets arbitrarily close to L as x becomes
  arbitrarily large; lim(x→−∞) f(x) = L is the analogous statement for x
  becoming arbitrarily negative.

The one-formula summary:

  lim(x→+∞) f(x) = L    and/or    lim(x→−∞) f(x) = L
  If either limit is finite, the corresponding horizontal asymptote is y = L.

  Building blocks:
    lim(x→±∞) 1/xⁿ = 0    (n > 0)
    lim(x→+∞) e^x = ∞,    lim(x→−∞) e^x = 0
    lim(x→+∞) e^(−x) = 0, lim(x→−∞) e^(−x) = ∞
    lim(x→±∞) arctan x = ±π/2
    lim(x→±∞) tanh x = ±1

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT x → ∞ MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The notation x → ∞ does NOT mean that x reaches a "value" called infinity. Infinity is not a number in the ordinary sense it is not an element of ℝ, and arithmetic with ∞ follows its own rules (or fails to). Instead, "x → ∞" is shorthand for a *process*: x takes on values that grow without any upper bound.

  Formally: "x → ∞" means: for every real number M, however large, the value
  of x eventually exceeds M.

  Similarly: "x → −∞" means: for every real number M, however negative, the
  value of x eventually falls below M.

So the limit statement

  lim(x→∞) f(x) = L

means: as x gets larger and larger (10, 100, 1000, 10^6, 10^9, ...), the value f(x) gets closer and closer to L. Precisely:

  For every ε > 0, there exists M ∈ ℝ such that:
    x > M  ⇒  |f(x) − L| < ε.

  For x → −∞:
    For every ε > 0, there exists M ∈ ℝ such that:
    x < M  ⇒  |f(x) − L| < ε.

The two limits are independent:

  • lim(x→∞) f(x) and lim(x→−∞) f(x) are computed separately.
  • One can exist without the other.
  • They can have different values.
  • Both can fail to exist.

Example: f(x) = 1/x.

  x = 10:      f(10) = 0.1
  x = 100:     f(100) = 0.01
  x = 1000:    f(1000) = 0.001
  x = 10^6:    f(10^6) = 0.000001

  As x → ∞, f(x) → 0. Similarly, as x → −∞, f(x) → 0 (negative but
  arbitrarily small in magnitude).

  So lim(x→±∞) 1/x = 0.

Common misconception: "lim(x→∞) f(x) = L means f(x) = L when x = ∞." There
is no x = ∞; the limit describes the *trend*, not an evaluation. The function
may never equal L at any finite x and often doesn't.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ε-M definition is the rigorous version of "f(x) approaches L as x → ∞."

  Definition (limit at +∞):

    lim(x→∞) f(x) = L  ⇔  for every ε > 0, there exists M ∈ ℝ such that
                          x > M implies |f(x) − L| < ε.

  Definition (limit at −∞):

    lim(x→−∞) f(x) = L  ⇔  for every ε > 0, there exists M ∈ ℝ such that
                           x < M implies |f(x) − L| < ε.

Structural comparison with the ε-δ definition (for finite limits):

  • Finite limit at a: control |f(x) − L| by making 0 < |x − a| < δ.
  • Limit at +∞:      control |f(x) − L| by making x > M.
  • Limit at −∞:      control |f(x) − L| by making x < M.

  The "M" plays the role that "δ" plays near a finite point it is a
  threshold beyond which the desired closeness is guaranteed.

Worked example: prove lim(x→∞) 1/x = 0.

  Given ε > 0, choose M = 1/ε. Then for x > M = 1/ε:

    |1/x − 0| = 1/x < 1/(1/ε) = ε.

  So the definition is satisfied with M = 1/ε. Hence lim(x→∞) 1/x = 0.

The ε-M definition is rarely used in practice limits at infinity are almost always computed via the standard limit laws and shortcut rules. But the definition is what makes those shortcuts rigorous, and it is worth understanding the logical structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LIMITS AT INFINITY VS. INFINITE LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two types of limits are often confused because both involve the symbol ∞. But they describe fundamentally different things.

  LIMIT AT INFINITY:

    Form: lim(x→∞) f(x) = L   or   lim(x→−∞) f(x) = L.

    Meaning: the INPUT x grows without bound; the OUTPUT f(x) approaches
    a finite value L.

    Location: the "action" is at the far ends of the x-axis.

    Example: lim(x→∞) 1/x = 0.

    The input diverges; the output converges.

  INFINITE LIMIT:

    Form: lim(x→a) f(x) = ∞   or   lim(x→a) f(x) = −∞.

    Meaning: the INPUT x approaches a finite point a; the OUTPUT f(x) grows
    without bound.

    Location: the "action" is near a specific finite x = a.

    Example: lim(x→0⁺) 1/x = ∞.

    The input converges; the output diverges.

Notation clue:

  • In "lim(x→∞)," the arrow is under x the arrow affects the variable,
    not the result. This is a limit at infinity.

  • In "lim(x→a) f(x) = ∞," the arrow is under the limit symbol (between
    lim and the expression), signalling that the RESULT is infinite. This
    is an infinite limit.

Why the distinction matters:

  • Limits at infinity → describe horizontal asymptotes and end behaviour.
  • Infinite limits → describe vertical asymptotes and local blow-up.

  A function can have both kinds (f(x) = 1/x has both: y = 0 as x → ±∞ and
  x = 0 as a vertical asymptote). Confusing them leads to mis-diagnosing the
  shape of the graph.

Combined with composition:

  lim(x→∞) 1/x = 0  (limit at infinity, output → 0).
  lim(x→∞) x = ∞    (limit at infinity, output → ∞).
  lim(x→∞) x² = ∞   (limit at infinity, output → ∞).

  lim(x→0⁺) 1/x = ∞   (infinite limit, input → 0).
  lim(x→0⁻) 1/x = −∞  (infinite limit, input → 0).
  lim(x→0) 1/x² = ∞   (infinite limit, input → 0).

The notation distinguishes the two: the arrow under the variable is about
the input; the arrow (or ∞) on the right of the equals sign is about the
output.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE STANDARD LIMIT BUILDING BLOCKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Almost every limit at infinity reduces to a few standard cases. Memorising these is essential.

  RECIPROCAL POWERS:

    lim(x→±∞) 1/xⁿ = 0    for any n > 0 (integer, fractional, irrational).

    Examples:
      lim(x→∞) 1/x = 0.
      lim(x→±∞) 1/x² = 0.
      lim(x→−∞) 1/x³ = 0.
      lim(x→∞) 1/√x = 0 (i.e. x^(−1/2) → 0).
      lim(x→∞) 1/x^(π) = 0.

    This is the single most useful standard limit. Every rational-function
    computation ultimately rests on it.

  EXPONENTIALS:

    lim(x→∞) eˣ = ∞.
    lim(x→−∞) eˣ = 0.
    lim(x→∞) e^(−x) = 0.
    lim(x→−∞) e^(−x) = ∞.

    More generally: lim(x→∞) e^(kx) = ∞ if k > 0, 0 if k < 0;
                    lim(x→−∞) e^(kx) = 0 if k > 0, ∞ if k < 0.

    The key fact: eˣ → 0 as x → −∞, and eˣ → ∞ as x → +∞. Exponentials
    dominate polynomials at infinity (see §13).

  LOGARITHMS:

    lim(x→∞) ln x = ∞.
    lim(x→0⁺) ln x = −∞.

    (ln x is undefined for x ≤ 0, so no two-sided limit at −∞ for the log
    itself.)

  TRIGONOMETRIC INVERSE:

    lim(x→∞) arctan x = π/2.
    lim(x→−∞) arctan x = −π/2.
    lim(x→∞) arcsin(1/x) = 0.
    lim(x→∞) arccos(1/x) = π/2.

  HYPERBOLIC:

    lim(x→∞) tanh x = 1.
    lim(x→−∞) tanh x = −1.
    lim(x→∞) sinh x = ∞.
    lim(x→∞) cosh x = ∞.

  RATIOS OF POLYNOMIALS treated in §5–§7, but the building-block
  intuition is that lower-degree terms vanish relative to higher-degree
  terms.

  RATIOS INVOLVING EXPONENTIALS:

    lim(x→∞) x/eˣ = 0.      (exponential beats polynomial)
    lim(x→∞) ln x/x = 0.    (logarithm is beaten by any power)
    lim(x→∞) eˣ/xⁿ = ∞.     (exponential dominates any polynomial)

  OSCILLATORY DO NOT HAVE LIMITS:

    lim(x→∞) sin x     does not exist.
    lim(x→∞) cos x     does not exist.
    lim(x→∞) sin(1/x) = 0 (composition: 1/x → 0, sin continuous).
    lim(x→∞) x sin(1/x) = 1 (algebraic manipulation required see §10).
    lim(x→∞) sin x / x = 0 (sandwich theorem).

All of these are "standard limits" in the sense that they appear repeatedly
as sub-problems within larger computations. Recognising which one applies
is the key skill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. RATIONAL FUNCTIONS THE DEGREE COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a rational function f(x) = P(x)/Q(x) with P, Q polynomials, the limit at infinity is determined by the degrees of P and Q. Three cases:

  CASE 1 deg(P) < deg(Q):

    lim(x→±∞) P(x)/Q(x) = 0.

    The denominator grows faster; the ratio decays to 0.

    Example: f(x) = (5x + 2)/(x² + 3).
      deg(P) = 1, deg(Q) = 2 → limit 0.

    Verification: divide by x²:
      (5x + 2)/(x² + 3) = (5/x + 2/x²)/(1 + 3/x²) → (0 + 0)/(1 + 0) = 0.

  CASE 2 deg(P) = deg(Q):

    lim(x→±∞) P(x)/Q(x) = a/b,

    where a is the leading coefficient of P and b is the leading coefficient
    of Q.

    The leading terms dominate; the ratio of leading coefficients is the
    limit.

    Example: f(x) = (4x² + 3x − 1)/(2x² + 7x + 5).
      deg(P) = deg(Q) = 2. Leading coefficients: 4 and 2.
      Limit = 4/2 = 2.

    Verification: divide by x²:
      (4 + 3/x − 1/x²)/(2 + 7/x + 5/x²) → (4 + 0 − 0)/(2 + 0 + 0) = 2.

  CASE 3 deg(P) > deg(Q):

    lim(x→±∞) P(x)/Q(x) does not exist as a finite number. The ratio grows
    without bound in magnitude, with the sign determined by the leading
    coefficients and the parities of the degrees (§8).

    • If deg(P) = deg(Q) + 1: the function has an oblique asymptote y = mx + b
      (found by polynomial long division).
    • If deg(P) − deg(Q) ≥ 2: no linear asymptote; the function behaves like
      a polynomial of degree deg(P) − deg(Q).

    Example: f(x) = (x³ + 2)/(x² + 1).
      deg(P) = 3, deg(Q) = 2. Difference 1 → oblique asymptote.

      Long division: (x³ + 2) ÷ (x² + 1) = x + (2 − x)/(x² + 1).
      As x → ∞, the remainder term → 0. So the oblique asymptote is y = x.

    Example: f(x) = (2x⁴ + 3x)/(x² + 1).
      deg(P) = 4, deg(Q) = 2. Difference 2 → no linear asymptote.
      Function behaves like 2x² for large x.

Summary table for rational functions:

  deg(P) vs. deg(Q)      Limit at ±∞              Asymptote
  ─────────────────────────────────────────────────────────────────────
  deg(P) < deg(Q)        0                        y = 0
  deg(P) = deg(Q)        a/b (leading coeffs)     y = a/b
  deg(P) = deg(Q) + 1    ∞ (sign §8)              oblique: y = mx + b
  deg(P) ≥ deg(Q) + 2    ∞ (sign §8)              none (polynomial-like)

The degree comparison is a shortcut it works because lower-degree terms
are negligible compared to leading terms at infinity (§4, §13). The general
limit method (divide by highest power) is the justification, and it is what
to do if the shortcut doesn't apply (e.g. for non-rational functions).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLES THE THREE CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1 denominator dominates (limit 0):

  Evaluate lim(x→∞) (3x² + 5)/(x⁴ + 2x + 1).

  deg(numerator) = 2, deg(denominator) = 4. Since 2 < 4, the denominator
  grows faster, and the limit is 0.

  Verification: divide numerator and denominator by x⁴:

    (3x² + 5)/(x⁴ + 2x + 1) = (3/x² + 5/x⁴)/(1 + 2/x³ + 1/x⁴).

  As x → ∞: 3/x² → 0, 5/x⁴ → 0, 2/x³ → 0, 1/x⁴ → 0.

  Limit: (0 + 0)/(1 + 0 + 0) = 0.

  Same limit as x → −∞ (all terms involve even or odd powers in a way that
  gives 0/1 = 0 either way).

Example 2 same degree (limit = leading-coefficient ratio):

  Evaluate lim(x→∞) (7x³ − 4x + 1)/(2x³ + 5x² − 9).

  Both degrees are 3. Leading coefficients: 7 and 2. Limit = 7/2.

  Verification: divide by x³:

    (7 − 4/x² + 1/x³)/(2 + 5/x − 9/x³) → (7 − 0 + 0)/(2 + 0 − 0) = 7/2.

  Same result as x → −∞ (both leading terms have the same sign behaviour
  at −∞ because the degrees are equal see §8).

  Horizontal asymptote: y = 7/2.

Example 3 numerator dominates (no finite limit):

  Evaluate lim(x→∞) (2x⁴ + 3x)/(x² + 1).

  deg(numerator) = 4, deg(denominator) = 2. Numerator dominates.

  Behaviour: (2x⁴ + 3x)/(x² + 1) ≈ 2x⁴/x² = 2x² for large x → ∞.

  So lim(x→∞) = ∞.

  As x → −∞: 2x² → ∞ (since x² > 0 for x ≠ 0). So lim(x→−∞) = ∞ as well.

  No horizontal asymptote. The function grows like 2x² on both sides.

  Note: even though both limits are +∞, the signs are the same because the
  leading term 2x⁴ is even-powered. For odd leading terms, the sign would
  differ between +∞ and −∞ (see §8).

  No oblique asymptote (degree difference = 2, not 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SIGN BEHAVIOUR AT x → −∞
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When x → −∞, the signs of the leading terms depend on the parities of the degrees. This produces *different* limits (or different infinities) on the two sides a case that cannot happen with equal degrees.

  EVEN POWERS (x², x⁴, x⁶, ...):

    x^(even) → +∞ as x → −∞ (negative times negative gives positive).

  ODD POWERS (x, x³, x⁵, ...):

    x^(odd) → −∞ as x → −∞.

The sign of a polynomial's limit at −∞ is determined by the parity of its highest degree and the sign of its leading coefficient.

  Examples:

    lim(x→−∞) x² = +∞.
    lim(x→−∞) x³ = −∞.
    lim(x→−∞) −x³ = +∞.
    lim(x→−∞) x⁴ = +∞.
    lim(x→−∞) −x⁴ = −∞.

For a rational function P(x)/Q(x) with deg(P) > deg(Q), the leading
behaviour is:

  f(x) ≈ (aₙ / bₘ) · x^(deg(P) − deg(Q))    as x → ±∞,

where aₙ, bₘ are leading coefficients. The parity of deg(P) − deg(Q) determines the sign at −∞.

  If deg(P) − deg(Q) is even: the limit at −∞ has the same sign as at +∞.
  If deg(P) − deg(Q) is odd:  the sign flips.

  Examples:

    f(x) = (x³ + 1)/(x² + 1). Leading terms: x³/x² = x (odd difference 1).
      lim(x→∞) = ∞, lim(x→−∞) = −∞.

    f(x) = (x⁴ + 1)/(x² + 1). Leading terms: x⁴/x² = x² (even difference 2).
      lim(x→∞) = ∞, lim(x→−∞) = ∞.

    f(x) = (2x² − 3x)/(4x² + 1). Equal degree 2. Leading coeffs 2 and 4.
      lim(x→∞) = 1/2, lim(x→−∞) = 1/2 (same because leading-coefficient
      ratio, no sign dependence on direction).

    f(x) = (−x³ + 1)/(x + 1). Leading terms: −x³/x = −x² (even difference 2,
    with negative leading coefficient).
      lim(x→∞) = −∞, lim(x→−∞) = −∞.

    f(x) = (−x⁵ + 1)/(x² + 1). Leading terms: −x⁵/x² = −x³ (odd difference 3,
    negative leading coefficient).
      lim(x→∞) = −∞, lim(x→−∞) = +∞ (sign flips).

The parity rule is the "sign correction" to the degree comparison: after
identifying which case applies, check the parity of the degree difference
(if the numerator dominates) or the parity of the equal-degree leading
terms (if the degrees are equal which usually gives the same sign on both
sides because x^(even) = |x|^(even), but careful with odd cases).

For the case deg(P) = deg(Q):

  The limit is a/b regardless of the direction of x, because the ratio
  aₙ xⁿ / bₙ xⁿ = aₙ / bₙ for both positive and negative x. There is no
  parity effect when the degrees are equal.

  This is why the same-degree rule gives the same limit on both sides.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE HIGHEST-POWER PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The reason the degree comparison works, and the reason all rational limits at infinity reduce to leading-term analysis, is the highest-power principle:

  As x → ±∞, higher-degree terms dominate lower-degree terms.

More precisely: in a polynomial P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₀, the highest-degree term aₙxⁿ grows so much faster than every other term that the ratio of any lower-degree term to aₙxⁿ tends to zero:

  lim(x→±∞) aₖ xᵏ / (aₙ xⁿ) = 0    for k < n.

  Example (n = 4, x = 10^6):
    x⁴ = 10^24.
    x³ = 10^18.   Ratio: x³ / x⁴ = 1/x = 10^(−6) → 0.
    x² = 10^12.   Ratio: x² / x⁴ = 1/x² = 10^(−12) → 0.
    x = 10^6.     Ratio: x / x⁴ = 1/x³ = 10^(−18) → 0.
    Constant = 1. Ratio: 1 / x⁴ = 10^(−24) → 0.

The highest-degree term is the "dominant" behaviour at infinity. The function is asymptotically equal to its leading term:

  P(x) ~ aₙ xⁿ  as x → ±∞.

This principle justifies:

  • The degree comparison for rational functions (only leading terms
    contribute to the ratio).

  • The divide-by-highest-power technique (which reduces lower-degree
    terms to vanishing 1/x^k expressions).

  • The intuitive shortcut of "only the leading terms matter at infinity."

Beyond polynomials, the same idea extends to any functions with different
growth rates see §13 (growth-rate hierarchies).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE GENERAL TECHNIQUE DIVIDE BY HIGHEST POWER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general method for evaluating limits at infinity of rational expressions (or expressions with roots that behave like rationals) is:

  Divide numerator and denominator by the highest power of x that appears
  in the denominator. Then use lim(x→±∞) 1/xⁿ = 0.

This is more general than the degree comparison because it works for expressions with radicals, mixed powers, and non-integer degrees.

Worked example 1: lim(x→∞) (x² + 3x)/(x³ − 5).

  Denominator's highest power: x³. Divide numerator and denominator by x³:

    (x²/x³ + 3x/x³) / (x³/x³ − 5/x³)
    = (1/x + 3/x²) / (1 − 5/x³).

  As x → ∞: 1/x → 0, 3/x² → 0, 5/x³ → 0.

  So the expression → (0 + 0)/(1 − 0) = 0.

  Limit = 0. Same as degree comparison would give.

Worked example 2: lim(x→∞) (√(x² + 3) − x).

  The expression is not a quotient it's a difference involving a root.
  Multiply by the conjugate:

    (√(x² + 3) − x)(√(x² + 3) + x) / (√(x² + 3) + x)
      = [(x² + 3) − x²] / (√(x² + 3) + x)
      = 3 / (√(x² + 3) + x).

  Now divide numerator and denominator by x:

    = (3/x) / (√(1 + 3/x²) + 1).

  As x → ∞: 3/x → 0, 3/x² → 0.

  Limit = 0 / (√(1 + 0) + 1) = 0/2 = 0.

  So lim(x→∞) (√(x² + 3) − x) = 0. The curve y = √(x² + 3) is asymptotic
  to y = x.

Worked example 3: lim(x→−∞) √(x² + x) + x.

  For x → −∞, x < 0, so √(x²) = |x| = −x. The expression √(x² + x) + x.

  Divide numerator and denominator by |x| (using conjugate):

    (√(x² + x) + x)(√(x² + x) − x) / (√(x² + x) − x)
      = [(x² + x) − x²] / (√(x² + x) − x)
      = x / (√(x² + x) − x).

  Divide numerator and denominator by |x| = −x (since x < 0):

    = (x/(−x)) / [(√(x² + x))/(−x) − (x/(−x))]
    = (−1) / [√(1 + 1/x) + 1]    (since √(x² + x)/(−x) = √(1 + 1/x) when x < 0)

  As x → −∞: 1/x → 0.

  Limit = (−1) / (1 + 1) = −1/2.

  So lim(x→−∞) √(x² + x) + x = −1/2. The curve y = √(x² + x) is asymptotic
  to y = −x − 1/2 for x → −∞.

The divide-by-highest-power technique is the universal method. The degree
comparison is the shortcut for pure rational functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. RADICALS AND SPECIAL ALGEBRAIC CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Limits at infinity involving radicals require careful attention to sign, especially when x → −∞.

  KEY FACT:  √(x²) = |x|.

    For x > 0: √(x²) = x.
    For x < 0: √(x²) = −x.

  When x → ∞: treat √(x²) as x.
  When x → −∞: treat √(x²) as −x.

Example 1: lim(x→∞) √(x² + x)/x.

  Since x > 0, √(x² + x) = x√(1 + 1/x).

  So √(x² + x)/x = x√(1 + 1/x)/x = √(1 + 1/x).

  As x → ∞: √(1 + 1/x) → √(1 + 0) = 1.

  Limit = 1.

Example 2: lim(x→−∞) √(x² + x)/x.

  Since x < 0, we handle the sign carefully.

  Divide numerator and denominator by |x| = −x:

    √(x² + x)/x = −√(x² + x)/(−x) = −√(1 + 1/x) (for x < 0).

  As x → −∞: √(1 + 1/x) → 1, so limit = −1.

  The sign flip comes from x < 0 in the denominator.

Example 3: lim(x→∞) x sin(1/x).

  Substitute u = 1/x, so as x → ∞, u → 0⁺.

    x sin(1/x) = sin(u)/u.

  lim(u→0⁺) sin(u)/u = 1.

  Limit = 1.

  This is a limit at infinity that reduces to a special trigonometric limit
  at 0.

Example 4: lim(x→∞) (e^x + e^(−x))/(e^x − e^(−x)) = lim(x→∞) tanh x = 1.

  Divide numerator and denominator by e^x:

    (1 + e^(−2x))/(1 − e^(−2x)) → (1 + 0)/(1 − 0) = 1.

  Limit = 1. This is one of the two horizontal asymptotes of tanh.

Example 5: lim(x→−∞) (e^x + e^(−x))/(e^x − e^(−x)) = lim(x→−∞) tanh x = −1.

  For x → −∞, e^(−x) dominates (since x is very negative, −x is very positive).
  Divide by e^(−x):

    (e^(2x) + 1)/(e^(2x) − 1).

  As x → −∞: e^(2x) → 0.

  Limit = (0 + 1)/(0 − 1) = −1.

  Limit = −1. Same function, different asymptote on the left.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INDEPENDENCE OF THE TWO-SIDED LIMITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The limits at +∞ and at −∞ are *independent* computing one tells you nothing about the other. This is fundamentally different from two-sided limits at finite points, where the left and right limits must agree for the two-sided limit to exist.

  THE INDEPENDENCE:

    • lim(x→∞) f(x) may exist, and lim(x→−∞) f(x) may not (or vice versa).
    • Both may exist and be equal.
    • Both may exist and differ.
    • Both may fail to exist.

  EXAMPLES:

    f(x) = e^x:
      lim(x→∞) = ∞ (does not exist as a finite number).
      lim(x→−∞) = 0 (exists, HA y = 0 on the left).
      One finite limit.

    f(x) = arctan x:
      lim(x→∞) = π/2.
      lim(x→−∞) = −π/2.
      Both exist, different.

    f(x) = x²:
      lim(x→±∞) = ∞.
      Neither exists as finite.

    f(x) = sin x:
      Neither exists (oscillation).

    f(x) = (x² + 1)/(x² − 4):
      lim(x→±∞) = 1.
      Both exist, equal (same HA y = 1).

    f(x) = (e^x − 1)/(e^x + 1) = tanh(x/2):
      lim(x→∞) = 1, lim(x→−∞) = −1.
      Both exist, different.

  CONSEQUENCE FOR HORIZONTAL ASYMPTOTES:

    A function can have 0, 1, or 2 horizontal asymptotes never more. The
    number is:
      0 if neither limit is finite.
      1 if exactly one is finite, or both are finite and equal.
      2 if both are finite and different.

The two-sided independence means: always compute both limits. Skipping one side can miss an asymptote entirely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LIMITS AT INFINITY OF SPECIAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Beyond rational functions, several important function families have notable behaviour at infinity.

  EXPONENTIAL GROWTH (e^x, 2^x, a^x for a > 1):

    lim(x→∞) a^x = ∞.
    lim(x→−∞) a^x = 0.

    One-sided horizontal asymptote: y = 0 (left side).
    No HA on the right.

  EXPONENTIAL DECAY (e^(−x), a^(−x) for a > 1):

    lim(x→∞) a^(−x) = 0.
    lim(x→−∞) a^(−x) = ∞.

    One-sided horizontal asymptote: y = 0 (right side).

  LOGARITHMS:

    lim(x→∞) ln x = ∞.
    lim(x→0⁺) ln x = −∞.

    No limits at infinity exist finitely (log grows without bound).

    But: lim(x→∞) (ln x)/x = 0 (log is beaten by any positive power).
         lim(x→∞) (ln x)/xⁿ = 0 for n > 0.
         lim(x→∞) x/ln x = ∞.
         lim(x→∞) (ln x)ⁿ/x = 0 for any n.

  GAUSSIAN (e^(−x²)):

    lim(x→±∞) e^(−x²) = 0.

    HA: y = 0 on both sides. Bell-shaped decay to 0.

  LOGISTIC (1/(1 + e^(−x))):

    lim(x→∞) = 1.
    lim(x→−∞) = 0.

    Two HAs: y = 1 (right), y = 0 (left).

  ARCTANGENT:

    lim(x→∞) arctan x = π/2.
    lim(x→−∞) arctan x = −π/2.

    Two HAs.

  HYPERBOLIC TANGENT:

    lim(x→∞) tanh x = 1.
    lim(x→−∞) tanh x = −1.

    Two HAs.

  OSCILLATORY (sin x, cos x, sin(1/x)):

    lim(x→∞) sin x, lim(x→∞) cos x: do not exist (bounded oscillation).
    lim(x→∞) sin(1/x) = 0 (oscillation vanishes as 1/x → 0).
    lim(x→∞) sin(x)/x = 0 (bounded × decaying).

  RATIOS GROWTH-RATE HIERARCHY:

    At infinity, growth rates follow this hierarchy (from slowest to fastest):
      constant < log < polynomial (any degree) < exponential < factorial.

    So:
      lim(x→∞) x^p / e^x = 0 for any p.
      lim(x→∞) (ln x)/x^p = 0 for any p > 0.
      lim(x→∞) e^x / x^p = ∞ for any p.

    This is why exponential growth "eventually beats" polynomial growth, and
    polynomial growth "eventually beats" logarithmic growth.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. GROWTH-RATE HIERARCHY AT INFINITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A key insight underlying limits at infinity: different function families grow at fundamentally different rates, and the relative rate determines the limit of their ratio.

  THE HIERARCHY (slowest to fastest as x → ∞):

    constants  ≪  logarithms  ≪  powers  ≪  exponentials  ≪  factorials.

  More precisely:
    For any a > 0, b > 0, c > 1, n! :
      (ln x)^a ≪ x^b ≪ c^x ≪ x!    as x → ∞.

  Consequences:

    lim(x→∞) (ln x)^a / x^b = 0.
    lim(x→∞) x^b / c^x = 0.
    lim(x→∞) c^x / x! = 0.
    lim(x→∞) x! / c^x = ∞ (factorial beats exponential).

  Within families, the ordering is:
    x^b₁ ≪ x^b₂ if b₁ < b₂.
    a^x ≪ b^x if a < b (for a, b > 1).

This hierarchy explains the degree-comparison rule and extends it to non-rational functions. When evaluating a limit at infinity of a ratio, identify the function family of the numerator and denominator; the one with the faster-growing family dominates.

  Example: lim(x→∞) (x^100 + 2^x)/(3^x).

    x^100 is polynomial (power family). 2^x is exponential. 3^x is exponential
    with larger base.

    Dominant term in numerator: 2^x (exponential with larger base than
    polynomial). But 3^x grows faster than 2^x.

    So the limit is 0.

  Verification: divide numerator and denominator by 3^x:

    x^100/3^x + (2/3)^x → 0 + 0 = 0.

  (Both x^100/3^x → 0 by exponential-beats-polynomial, and (2/3)^x → 0
  since 2/3 < 1.)

  Example: lim(x→∞) (ln x + x)/(x + √x).

    Numerator: ln x + x. Dominant term: x.
    Denominator: x + √x. Dominant term: x.
    Ratio ≈ x/x = 1.

    Limit = 1.

    Verification: divide by x:
    (ln x/x + 1)/(1 + 1/√x) → (0 + 1)/(1 + 0) = 1.

The growth-rate hierarchy is the conceptual core of asymptotic analysis the study of how functions compare at infinity. It is the foundation of big-O notation, algorithmic complexity analysis, and approximation theory.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLES MIXED FAMILIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1: lim(x→∞) (2x² + 3)/(x² + 5x).

  Both degrees are 2 (rational function). Limit = 2/1 = 2.

  Both x → ∞ and x → −∞ give limit 2 (equal degrees, no parity flip).

Example 2: lim(x→∞) (e^x + x^10)/(e^x + 1).

  Divide by e^x: (1 + x^10/e^x)/(1 + 1/e^x) → (1 + 0)/(1 + 0) = 1.

  Limit = 1. (Polynomial is dominated by exponential at infinity.)

Example 3: lim(x→∞) (ln x + x²)/(2x² − x).

  Numerator's dominant term: x². Denominator's dominant term: 2x².

  Limit = 1/2.

  Divide by x²: (ln x/x² + 1)/(2 − 1/x) → (0 + 1)/(2 − 0) = 1/2.

Example 4: lim(x→∞) √(x⁴ + x³)/(2x² + 3).

  √(x⁴ + x³) ~ x² for large x (since x⁴ dominates; √(x⁴) = x² for x > 0).

  So numerator ~ x², denominator ~ 2x².

  Limit = 1/2.

  Verification: divide numerator and denominator by x²:

    √(x⁴ + x³)/x² = √(1 + 1/x) → 1.
    (2x² + 3)/x² → 2.

  Ratio = 1/2.

Example 5: lim(x→−∞) √(x⁴ + x³)/(2x² + 3).

  For x < 0, √(x⁴ + x³) = √(x⁴(1 + 1/x)) = |x²|√(1 + 1/x) = x²√(1 + 1/x).

  Actually, since x² > 0 regardless of x's sign, √(x⁴) = x². But the inside
  √(x⁴ + x³) for x very negative, x⁴ dominates and is positive, so the
  square root is positive. And x² > 0 also.

  Limit still = 1/2 (same as x → ∞ because the parity is even).

  More carefully: as x → −∞, x⁴ + x³ = x⁴(1 + 1/x) with 1/x → 0⁻, so
  x⁴ + x³ ≈ x⁴ (positive). √(x⁴ + x³) ≈ x² (positive). Denominator
  2x² + 3 ≈ 2x² (positive). Ratio ≈ x²/(2x²) = 1/2.

  Limit = 1/2.

Example 6: lim(x→∞) x/(√(x² + 1) + x).

  Divide numerator and denominator by x:

    (1) / (√(1 + 1/x²) + 1) → 1/(1 + 1) = 1/2.

  Limit = 1/2.

Example 7: lim(x→−∞) x/(√(x² + 1) + x).

  Divide numerator and denominator by x (but x < 0):

    Numerator: 1.
    Denominator: √(x² + 1)/x + 1 = √(1 + 1/x²) · (|x|/x) + 1
               = √(1 + 1/x²) · (−1) + 1 → −1 + 1 = 0.

  So we have 1/0 form (denominator → 0). This is not a finite limit.

  Actually, for x → −∞:
    Numerator x → −∞.
    Denominator √(x² + 1) + x ≈ |x| + x = −x + x = 0⁺ (since |x| = −x, and
    √(x² + 1) > |x|, so √(x² + 1) + x = √(x² + 1) − |x| > 0 but small).

  So numerator → −∞, denominator → 0⁺. The ratio → −∞.

  Limit = −∞ (no finite horizontal limit on the left).

These mixed examples show that limits at infinity require identifying the dominant term in each expression and using the growth-rate hierarchy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. LIMITS AT INFINITY AND HORIZONTAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The primary application of limits at infinity is finding horizontal asymptotes:

  If lim(x→+∞) f(x) = L (finite), then y = L is a horizontal asymptote
  on the right.

  If lim(x→−∞) f(x) = L (finite), then y = L is a horizontal asymptote
  on the left.

The two asymptotes may be the same line (same limit on both sides) or different (different limits).

Examples:

  f(x) = 1/x: lim(x→±∞) = 0. HA: y = 0 (both sides).

  f(x) = (3x + 1)/(x + 2): lim(x→±∞) = 3. HA: y = 3 (both sides).

  f(x) = arctan x: lim(x→∞) = π/2, lim(x→−∞) = −π/2. Two HAs.

  f(x) = e^x: lim(x→∞) = ∞, lim(x→−∞) = 0. One HA: y = 0 (left).

  f(x) = tanh x: lim(x→±∞) = ±1. Two HAs.

Important nuance: a horizontal asymptote is NOT a barrier the graph cannot
cross. The graph may cross y = L at finite x, but still approach L as
x → ±∞. The limit describes the *end behaviour*, not the graph's local
position. (For full treatment, see the horizontal-asymptotes topic.)

The number of horizontal asymptotes:

  • 0: no finite limit at either end.
  • 1: finite limit at one or both ends, same value.
  • 2: finite limits at both ends, different values.

Never more than 2 because there are only two "ends" (+∞ and −∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. END BEHAVIOUR CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The end behaviour of a function is classified by its limits at both infinities. Five types:

  TYPE A Settles at a finite value on both sides (same value).
    lim(x→∞) = lim(x→−∞) = L.
    One horizontal asymptote y = L.
    Examples: 1/x, rationals of equal degree, e^(−x²).

  TYPE B Settles at different finite values on the two sides.
    lim(x→∞) = L₁ ≠ L₂ = lim(x→−∞).
    Two horizontal asymptotes.
    Examples: arctan x, tanh x, logistic function.

  TYPE C Settles at a finite value on one side, diverges on the other.
    lim(x→∞) = L, lim(x→−∞) = ±∞ (or vice versa).
    One horizontal asymptote.
    Examples: e^x, e^(−x), (x² + 1)/(x).

  TYPE D Diverges to ±∞ on both sides.
    Both limits are infinite (possibly same or opposite sign).
    No horizontal asymptotes.
    Examples: x², −x², x³, x² + sin x.

  TYPE E Does not have a limit at either infinity.
    At least one side oscillates or otherwise fails to have a limit.
    No horizontal asymptotes.
    Examples: sin x, cos x, x sin(1/x) (though this one has limit 1 as x → ∞).

The classification is complete every function's end behaviour fits into one of these five types.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. LIMITS AT INFINITY AND CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a complete curve sketch, limits at infinity describe the "far ends" of the graph the behaviour as the curve extends indefinitely left and right.

  The sketch procedure (simplified):

    1. Domain: where is f defined?
    2. Intercepts: f(x) = 0 (x-intercepts); f(0) (y-intercept).
    3. Symmetry: even/odd/periodic?
    4. Vertical asymptotes: where does f(x) → ±∞?
    5. Horizontal asymptotes: lim(x→±∞) f(x) = L → y = L.    ← limits at infinity
    6. First derivative: increasing/decreasing, critical points.
    7. Second derivative: concavity, inflection points.
    8. Sketch: assemble all features.

  The horizontal asymptotes (from limits at infinity) tell you what the graph
  "hugs" as it extends to the left and right. Without them, the sketch would
  be incomplete at the edges the curve could go anywhere.

  Worked example sketch: f(x) = x/(x² + 1).

    Domain: ℝ (denominator always positive).
    x-intercept: x = 0 (only).
    y-intercept: y = 0.
    Symmetry: f(−x) = −f(x) (odd function symmetric about origin).
    Vertical asymptotes: none.
    Horizontal asymptote: lim(x→±∞) x/(x² + 1) = 0 (degree of num 1 <
    degree of den 2). HA: y = 0.
    First derivative: f'(x) = (1 − x²)/(x² + 1)². Critical points at x = ±1.
      f increasing on (−1, 1), decreasing outside.
      Local max at (1, 1/2), local min at (−1, −1/2).
    Second derivative: f''(x) = 2x(x² − 3)/(x² + 1)³. Inflection points at
    x = 0, ±√3.
    Sketch: an odd function with a peak at (1, 1/2) and a trough at (−1, −1/2),
    crossing the origin, approaching y = 0 on both sides.

  The horizontal asymptote y = 0 is part of the "skeleton" of this sketch.
  Without it, the far ends of the graph would be undetermined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. LIMITS AT INFINITY AND IMPROPER INTEGRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Limits at infinity are essential for improper integrals of the form ∫_a^∞ f(x) dx.

  Definition: ∫_a^∞ f(x) dx = lim(t→∞) ∫_a^t f(x) dx.

  The integral converges if the limit exists (and is finite); diverges
  otherwise.

For a function with a nonzero horizontal asymptote (lim(x→∞) f(x) = L ≠ 0), the improper integral ∫_a^∞ f(x) dx diverges, because the integrand doesn't decay it keeps contributing an amount approximately L per unit of x.

  Example: ∫_1^∞ 1 dx diverges (f(x) = 1, HA y = 1). The "area under the
  curve" grows like t → ∞.

For a function with horizontal asymptote y = 0, whether the integral converges depends on the *rate of decay*:

  ∫_1^∞ 1/x^p dx converges iff p > 1.

All these functions have HA y = 0, but only p > 1 gives convergence. The
asymptote value is 0, but the rate of approach to 0 matters.

  ∫_1^∞ e^(−x) dx = 1 (converges decay is fast enough).
  ∫_1^∞ 1/√x dx = ∞ (diverges decays too slowly, even though limit is 0).

The role of limits at infinity in integrals: they determine convergence, but
the *rate* of convergence (how fast the limit is approached) is what
determines whether the integral of the function converges. The HA tells
you the eventual level; the integral asks about the total accumulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. LIMITS AT INFINITY AND DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In differential equations, limits at infinity describe the *long-term behaviour* of solutions.

  Example: dy/dt = k(y − L) (Newton's cooling / exponential approach).

    Solution: y(t) = L + (y₀ − L)e^(kt).

    As t → ∞:
      If k < 0: e^(kt) → 0, so y(t) → L. Stable equilibrium at y = L.
      If k > 0: e^(kt) → ∞, so y(t) diverges from L. Unstable.

  Example: logistic growth dP/dt = rP(1 − P/K).

    Solution: P(t) = K/(1 + Ae^(−rt)).

    As t → ∞: P(t) → K (the carrying capacity). The HA y = K is the stable
    equilibrium.

  Example: dy/dt = sin y.

    Equilibria at y = nπ. As t → ∞, solutions approach the nearest even
    multiple of π (stable) or diverge from odd multiples (unstable).

The general principle: for autonomous first-order ODEs y' = g(y), the
equilibria are the roots g(y) = 0, and stable equilibria are the horizontal
asymptotes that solutions approach as t → ∞. Limits at infinity (in t)
are how this is stated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To evaluate lim(x→±∞) f(x), follow these steps:

  Step 1 Identify the function type.
    Polynomial, rational, exponential, logarithmic, trigonometric, radical,
    or a combination?

  Step 2 Look for the dominant term on each side of any quotient or
           difference.
    Use the growth-rate hierarchy (§13): constant < log < polynomial <
    exponential.

  Step 3 Simplify algebraically if needed.
    Divide by the highest power; multiply by the conjugate if radicals;
    factor out the dominant term.

  Step 4 Apply the standard limits (§4).
    1/x^n → 0, e^x → ∞, e^(−x) → 0, arctan → ±π/2, etc.

  Step 5 Compute both limits independently.
    lim(x→∞) and lim(x→−∞) are separate. Compute each.

  Step 6 Interpret.
    If lim(x→∞) f(x) = L, then y = L is a horizontal asymptote (right).
    Same for the left side.

  Step 7 For rational functions, use the shortcut.
    Compare degrees; if deg(num) < deg(den): limit 0. If equal: ratio of
    leading coefficients. If greater: no finite limit (check sign per §8).

The procedure works for all function types the key is identifying the
dominant behaviour on each side.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Treating ∞ as a number.
    "Plugging in ∞" is not a valid operation. ∞ is not in ℝ; it is shorthand
    for "grows without bound." The limit is a statement about *approach*, not
    an evaluation at "x = ∞."

  Mistake 2: Confusing limits at infinity with infinite limits.
    lim(x→∞) 1/x = 0 (limit at infinity: input grows, output → 0).
    lim(x→0⁺) 1/x = ∞ (infinite limit: input → 0, output grows).
    These are different objects describing different features of the graph.

  Mistake 3: Forgetting to check both sides independently.
    lim(x→∞) and lim(x→−∞) are independent. One may exist while the other
    doesn't; or they may differ. f(x) = e^x has HA y = 0 on the left only.

  Mistake 4: Ignoring sign at x → −∞ for odd degrees.
    lim(x→−∞) x³ = −∞, not +∞. The sign of an odd power flips at −∞.
    Rational functions with odd-degree dominance have signs that differ at
    the two ends (see §7).

  Mistake 5: Applying the degree comparison without checking the sign.
    For deg(P) > deg(Q), the limit is not simply "∞" it is ±∞ depending
    on the sign of leading coefficients and the parity of the degree
    difference. Compute carefully.

  Mistake 6: Forgetting that √(x²) = |x|.
    For x → −∞, √(x²) = −x (not x). This affects limits involving √(x² + ...)
    and must be handled explicitly.

  Mistake 7: Dividing by a power that isn't the highest.
    When using the divide-by-highest-power technique, divide by the HIGHEST
    power in the denominator. Dividing by a lower power leaves some terms
    still growing.

  Mistake 8: Assuming a horizontal asymptote is a barrier.
    A function can cross its HA at finite x. The HA describes end behaviour,
    not a wall the graph cannot cross. (See horizontal-asymptotes topic.)

  Mistake 9: Concluding "limit doesn't exist" when the limit is infinite.
    lim(x→∞) x² = ∞ is an extended real limit. It is not "no limit" it's a
    divergent limit with infinite value. Saying "the limit is ∞" is correct.
    Saying "the limit doesn't exist" is technically true in the *finite* sense
    but misses the infinite-limit information.

  Mistake 10: Assuming all limits at infinity exist.
    Oscillating functions like sin x do not have a limit at infinity (the
    limit does not exist, even as an extended value). Distinguish "diverges
    to ∞" from "does not exist due to oscillation."

  Mistake 11: Forgetting the domain.
    lim(x→∞) ln x = ∞ (well-defined). lim(x→−∞) ln x does not make sense
    (ln is undefined for x ≤ 0). Limits at infinity require the function to
    be defined for arbitrarily large |x| otherwise the limit is over an
    empty domain.

  Mistake 12: Misidentifying the dominant term.
    In x^100 + e^x, e^x is dominant (exponential beats polynomial). In
    x^100 + ln x, x^100 is dominant (polynomial beats log). The growth-rate
    hierarchy (§13) determines which term wins.

  Mistake 13: Forgetting that the horizontal asymptote is determined by
              the *limit*, not by "the function getting close to a value."
    The function must approach the value *as x → ±∞*; being near a value
    for some finite x is not an asymptote.

  Mistake 14: In rational limits, ignoring whether the limit is at +∞ or −∞
              when degrees are *unequal* with odd difference.
    For deg(P) = deg(Q) + 1 with leading coefficient 1, the limit at +∞ and
    at −∞ have opposite signs (as with f(x) = x). Do not assume the two
    limits are the same.

  Mistake 15: Forgetting to simplify before applying limits.
    (x² − 1)/(x − 1) simplifies to x + 1 (for x ≠ 1). The limit at infinity
    is the same either way (∞), but the simplification makes the asymptotic
    behaviour (oblique asymptote y = x + 1) clearer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    lim(x→∞) f(x) = L:  for every ε > 0, there exists M with x > M ⇒ |f(x) − L| < ε.
    lim(x→−∞) f(x) = L: for every ε > 0, there exists M with x < M ⇒ |f(x) − L| < ε.
    The two limits are independent (compute each separately).

  RATIONAL FUNCTIONS (P/Q)
    deg(P) < deg(Q):     limit = 0.
    deg(P) = deg(Q):     limit = (leading coeff of P)/(leading coeff of Q).
    deg(P) = deg(Q) + 1: limit = ±∞ (oblique asymptote if deg difference 1).
    deg(P) ≥ deg(Q) + 2: limit = ±∞ (no linear asymptote).
    Sign at −∞ depends on parity of degree difference (§7).

  STANDARD LIMITS (memorize)
    lim(x→±∞) 1/xⁿ = 0  (n > 0).
    lim(x→∞) e^x = ∞, lim(x→−∞) e^x = 0.
    lim(x→∞) e^(−x) = 0, lim(x→−∞) e^(−x) = ∞.
    lim(x→∞) ln x = ∞.
    lim(x→∞) arctan x = π/2, lim(x→−∞) arctan x = −π/2.
    lim(x→∞) tanh x = 1, lim(x→−∞) tanh x = −1.
    lim(x→∞) e^(−x²) = 0 (both sides).
    lim(x→∞) sin(x)/x = 0.
    lim(x→∞) sin x = does not exist (oscillation).

  GROWTH-RATE HIERARCHY
    Constant ≪ log ≪ polynomial ≪ exponential ≪ factorial.
    Concretely: lim(x→∞) x^p/e^x = 0; lim(x→∞) (ln x)/x^p = 0; lim(x→∞) e^x/x^p = ∞.

  TECHNIQUES
    Divide by highest power in denominator.
    Multiply by conjugate (for radicals).
    Factor dominant terms.
    Use standard limits.

  HORIZONTAL ASYMPTOTES
    y = L is an HA iff lim(x→+∞) f(x) = L or lim(x→−∞) f(x) = L (finite).
    0 HAs: no finite limit on either side.
    1 HA:  finite limit on one or both sides, same value.
    2 HAs: finite limits on both sides, different values.

  END BEHAVIOUR CLASSIFICATION
    A: Same finite limit both sides 1 HA.
    B: Different finite limits 2 HAs.
    C: Finite one side, infinite other 1 HA.
    D: Infinite both sides 0 HAs.
    E: No limit (oscillation) 0 HAs.

  PROCEDURE
    1. Identify function type.
    2. Find dominant terms.
    3. Simplify (divide, conjugate, factor).
    4. Apply standard limits.
    5. Compute both sides independently.
    6. Interpret as HA if finite.

  CONNECTIONS
    Horizontal asymptotes: y = L from lim(x→±∞) f(x) = L.
    Curve sketching: HAs are the far-end features.
    Improper integrals: convergence depends on decay rate, not just HA value.
    Differential equations: HAs are equilibria; stable equilibria are limits.
    Growth-rate analysis: exponential > polynomial > log at infinity.

  WORKED EXAMPLES (summary)
    lim(x→∞) (3x + 1)/(x + 2) = 3 (same degree).
    lim(x→∞) (5x + 2)/(x² + 3) = 0 (den dominates).
    lim(x→∞) (2x⁴ + 3x)/(x² + 1) = ∞ (num dominates).
    lim(x→−∞) x³ = −∞ (odd power at −∞).
    lim(x→−∞) x² = ∞ (even power at −∞).
    lim(x→∞) (2x² + 3)/(x² + 5x) = 2 (same degree).
    lim(x→∞) (e^x + x^10)/(e^x + 1) = 1 (exponential dominates polynomial).
    lim(x→∞) (ln x)/x = 0 (polynomial beats log).
    lim(x→∞) x/e^x = 0 (exponential beats polynomial).
    lim(x→±∞) 1/x = 0 (basic reciprocal).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Limits at infinity describe the long-term behaviour of a function what
  happens to the output as the input grows without bound. They are the
  mathematical representation of end behaviour, and their geometric
  counterpart is the horizontal asymptote.

The five operational truths:

  1. x → ∞ is a process, not a value.
       Infinity is not a number; "x → ∞" means x grows without bound. The
       limit is a statement about approach, not evaluation. The ε-M definition
       formalises this: for every ε, there is a threshold M beyond which the
       function stays within ε of L.

  2. Limits at infinity and infinite limits are different.
       lim(x→∞) f(x) = L describes input divergence, output convergence.
       lim(x→a) f(x) = ∞ describes input convergence, output divergence.
       The notation distinguishes them (the arrow under x vs. the = ∞ on the
       right). They correspond to horizontal asymptotes vs. vertical
       asymptotes.

  3. Rational functions are governed by degree comparison.
       For P(x)/Q(x) as x → ±∞:
         deg(P) < deg(Q):  limit 0.
         deg(P) = deg(Q):  limit = ratio of leading coefficients.
         deg(P) > deg(Q):  limit diverges (sign depends on parity and leading
                           coefficients §7).
       This shortcut works because higher-degree terms dominate at infinity.

  4. Non-rational functions require the growth-rate hierarchy.
       At infinity, exponential > polynomial > log. The dominant term
       determines the limit. For ratios, divide by the dominant denominator
       term; the others vanish. For differences with radicals, use conjugate
       multiplication.

  5. The two limits are independent.
       lim(x→∞) and lim(x→−∞) are computed separately. A function may have
       0, 1, or 2 horizontal asymptotes depending on which limits exist and
       whether they agree. Never assume one side from the other always
       compute both.

The connection to the rest of calculus:

  Limits at infinity are the foundation of asymptotic analysis the study
  of how functions behave at the extremes.

    • Horizontal asymptotes: the geometric interpretation of the limits.
    • Curve sketching: the far-end features of the graph.
    • Improper integrals: convergence requires decay to zero; the HA must be
      zero, and the decay rate must be fast enough.
    • Differential equations: stable equilibria are the limits of solutions
      as t → ∞.
    • Growth-rate analysis: the hierarchy (log < poly < exp) classifies
      relative growth and underlies big-O notation, algorithmic complexity,
      and asymptotic approximations.
    • Taylor and Laurent series: convergence at infinity is a limit statement.

  The single most important formula:
    lim(x→∞) 1/xⁿ = 0 for n > 0.
  Every rational limit at infinity is a reduction to this, and the degree
  comparison is a shorthand for the reduction.

  The single most important idea:
    Limits at infinity describe where a function goes in the long run. The
    horizontal asymptote is the geometric picture; the limit is the analytic
    content. Compute each side independently, look for the dominant term,
    and the answer follows.
  `,
  examples: [
    "lim(x→∞) (2 + 1/x) = 2 (standard reciprocal vanishes)",
    "lim(x→∞) 1/x = 0; lim(x→−∞) 1/x = 0 (the basic reciprocal limit)",
    "lim(x→±∞) 1/x² = 0; lim(x→±∞) 1/xⁿ = 0 for any n > 0",
    "lim(x→∞) (3x + 1)/(x + 2) = 3 (same degree, ratio of leading coefficients)",
    "lim(x→∞) (4x² + 3x − 1)/(2x² + 7x + 5) = 2 (same degree 2)",
    "lim(x→∞) (5x + 2)/(x² + 3) = 0 (deg num < deg den)",
    "lim(x→∞) (3x² + 5)/(x⁴ + 2x + 1) = 0 (deg num 2 < deg den 4)",
    "lim(x→∞) (7x³ − 4x + 1)/(2x³ + 5x² − 9) = 7/2 (same degree 3)",
    "lim(x→∞) (x³ + 2)/(x² + 1) = ∞ (num dominates); oblique asymptote y = x",
    "lim(x→∞) (2x⁴ + 3x)/(x² + 1) = ∞ (num dominates, degree diff 2)",
    "lim(x→∞) (6x² − 4x + 7)/(3x² + 8x − 2) = 2 (same degree)",
    "lim(x→∞) (8x⁴ + 3x² − 7x + 10)/(2x⁴ − 5x³ + 9) = 4 (leading-coefficient ratio)",
    "lim(x→−∞) x³ = −∞ (odd power at negative infinity)",
    "lim(x→−∞) x² = ∞ (even power at negative infinity)",
    "lim(x→−∞) (3x² + 1)/(5x² − 7) = 3/5 (same degree, no parity sign flip)",
    "lim(x→−∞) √(x² + x)/x = −1 (careful with sign of x < 0)",
    "lim(x→∞) √(x² + x) − x = 1/2 (conjugate multiplication)",
    "lim(x→∞) x sin(1/x) = 1 (substitute u = 1/x)",
    "lim(x→∞) (e^x + e^(−x))/(e^x − e^(−x)) = 1 = lim(x→∞) tanh x",
    "lim(x→−∞) tanh x = −1 (different HA on left)",
    "lim(x→∞) e^x = ∞; lim(x→−∞) e^x = 0 (exponential growth only on right; HA y = 0 left)",
    "lim(x→∞) e^(−x) = 0; lim(x→−∞) e^(−x) = ∞ (exponential decay only on right)",
    "lim(x→∞) arctan x = π/2; lim(x→−∞) arctan x = −π/2 (two distinct HAs)",
    "lim(x→∞) e^(−x²) = 0 (both sides; bell-shaped decay)",
    "lim(x→∞) ln x = ∞ (no HA for log)",
    "lim(x→∞) (ln x)/x = 0 (polynomial beats log)",
    "lim(x→∞) x/e^x = 0 (exponential beats polynomial)",
    "lim(x→∞) e^x/x^10 = ∞ (exponential beats polynomial, the other way)",
    "lim(x→∞) sin x does not exist (oscillation; no HA)",
    "lim(x→∞) sin(x)/x = 0 (bounded × decaying)",
    "lim(x→∞) sin(1/x) = 0 (composition: 1/x → 0, sin continuous)",
    "lim(x→∞) (2x² + 3)/(x² + 5x) = 2 (same degree)",
    "lim(x→∞) (e^x + x^10)/(e^x + 1) = 1 (exponential dominates polynomial)",
    "lim(x→∞) (ln x + x²)/(2x² − x) = 1/2 (leading-term ratio)",
    "lim(x→∞) √(x⁴ + x³)/(2x² + 3) = 1/2 (leading terms after dividing by x²)",
    "lim(x→∞) x/(√(x² + 1) + x) = 1/2 (divide by x)",
    "Two-sided vs. one-sided: lim(x→∞) e^x = ∞ (no finite limit); lim(x→−∞) e^x = 0 (HA y = 0)",
    "End behaviour type A: same limit both sides f(x) = (x² + 1)/(x² − 4) has HA y = 1",
    "End behaviour type B: different limits f(x) = arctan x has HA y = π/2 (right) and y = −π/2 (left)",
    "End behaviour type C: finite one side only f(x) = e^x has HA y = 0 on the left",
    "End behaviour type D: infinite both sides f(x) = x² (no HA)",
    "End behaviour type E: no limit (oscillation) f(x) = sin x (no HA)",
    "Common error: treating ∞ as a number to plug in it is a process, not a value",
    "Common error: confusing limits at infinity (input grows) with infinite limits (output grows)",
    "Common error: forgetting to check both sides independently one side may differ or fail",
    "Common error: applying degree comparison without checking the sign at −∞ for odd-degree-difference cases",
    "Common error: forgetting √(x²) = |x| sign flip at x → −∞",
    "Common error: dividing by the wrong power in the divide-by-highest technique",
    "Common error: assuming the HA is a barrier the graph cannot cross graphs can cross their HAs",
    "Common error: misidentifying the dominant term (exponential always beats polynomial; polynomial always beats log)",
    "Common error: calling an infinite limit 'does not exist' it's more accurate to say it diverges to ±∞",
    "Procedure: identify type → dominant term → simplify (divide/conjugate/factor) → apply standard limits → compute both sides → interpret as HA if finite",
    "Application to integrals: ∫_1^∞ 1/x^p dx converges iff p > 1 all these have HA y = 0, but only fast decay converges",
    "Application to ODEs: stable equilibria (e.g. logistic carrying capacity) appear as lim(t→∞) y(t) = K",
  ],
};

export default topic;