// filename: horizontal-asymptotes.ts

const topic = {
  id: "horizontal-asymptotes",
  title: "Horizontal Asymptotes A Calculus Perspective",
  summary:
    "A horizontal line y = L that a graph approaches as x → +∞ or x → −∞, defined by the limits lim(x→∞) f(x) = L and lim(x→−∞) f(x) = L. This treatment develops the formal ε-M definition, the distinction from vertical asymptotes, the rational-function degree comparison (three cases), the general limit method (divide by highest power, use standard limits), the possibility of two distinct horizontal asymptotes, functions with none, the fact that a graph can cross its asymptote, the connection to oblique asymptotes, the graph-crossing condition, and the role of horizontal asymptotes in curve sketching, integration, and the long-term behaviour of models.",
  details: `
A horizontal asymptote is a horizontal line that a graph approaches as x becomes arbitrarily large in the positive or negative direction. It is the geometric content of the limits at infinity: the horizontal asymptote y = L means lim(x→∞) f(x) = L or lim(x→−∞) f(x) = L. Horizontal asymptotes describe the *long-term* behaviour of a function where it "settles down" when the input grows without bound.

The one-sentence idea:

  A horizontal asymptote is the horizontal line y = L that f(x) approaches
  as x → +∞ or x → −∞.

The one-formula summary:

  lim(x→∞) f(x) = L   ⇒   y = L is a horizontal asymptote (right side).
  lim(x→−∞) f(x) = L   ⇒   y = L is a horizontal asymptote (left side).

  For rational f = P/Q:
    deg(P) < deg(Q):  y = 0.
    deg(P) = deg(Q):  y = (leading coefficient of P) / (leading coefficient of Q).
    deg(P) > deg(Q):  no horizontal asymptote (possibly an oblique one).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A HORIZONTAL ASYMPTOTE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A horizontal asymptote of a function f is a horizontal line y = L such that:

  lim(x→∞) f(x) = L   or   lim(x→−∞) f(x) = L.

The graph of f approaches the line y = L as x grows without bound (in one or both directions). The function's values get arbitrarily close to L, though they may never equal L for any finite x.

Formal ε-M definition (right side):

  lim(x→∞) f(x) = L means: for every ε > 0, there exists M > 0 such that
  x > M implies |f(x) − L| < ε.

  In words: no matter how small a band of width 2ε around the line y = L
  we draw, there is a point M beyond which the graph stays inside that band.

Formal ε-M definition (left side):

  lim(x→−∞) f(x) = L means: for every ε > 0, there exists M < 0 such that
  x < M implies |f(x) − L| < ε.

The asymptote is a *limiting* object the graph approaches the line, but does not necessarily reach it at any finite x. The function's behaviour near x = ∞ is what the asymptote describes, not its behaviour at any specific finite input.

Example: f(x) = 1/x.

  As x → ∞: 1/10 = 0.1, 1/100 = 0.01, 1/1000 = 0.001, ... → 0.
  As x → −∞: 1/(−10) = −0.1, 1/(−100) = −0.01, ... → 0.

  So lim(x→±∞) 1/x = 0, and y = 0 is a horizontal asymptote (on both sides).

  The graph never touches y = 0 at any finite x it only approaches it as
  x → ±∞.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. HORIZONTAL VS. VERTICAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two types of asymptotes describe entirely different behaviours, and confusing them is a common error.

  HORIZONTAL ASYMPTOTE (HA):
    Form: y = L (a horizontal line).
    Meaning: f(x) → L as x → ±∞.
    Describes: the *end behaviour* (long-term, as input grows).
    Determined by: limits at infinity.
    Example: f(x) = 1/x has HA y = 0.

  VERTICAL ASYMPTOTE (VA):
    Form: x = a (a vertical line).
    Meaning: f(x) → ±∞ as x → a (from one or both sides).
    Describes: the *local behaviour* near a singularity.
    Determined by: infinite limits at finite points.
    Example: f(x) = 1/x has VA x = 0.

Structural contrast:

  • A HA is about "x going to infinity" (the input diverges).
  • A VA is about "f(x) going to infinity" (the output diverges, at a finite input).
  • A HA is approached asymptotically *along the horizontal axis*.
  • A VA is approached asymptotically *along the vertical axis*.

A single function can have both types (f(x) = 1/x has both), or one, or neither:

  • Only HA: f(x) = e^x has HA y = 0 (as x → −∞) but no VA.
  • Only VA: f(x) = 1/x² has VA x = 0 but also HA y = 0 both. Better example
    of only VA: f(x) = 1/x² actually has HA y = 0 too. Try f(x) = 1/(x² + 1)
    has HA y = 0 but no VA. Only VA example: f(x) = tan x has VAs at
    π/2 + nπ but no HA.
  • Both: f(x) = x/(x² − 1) has HA y = 0 and VAs at x = ±1.
  • Neither: f(x) = x² has neither (no HA because it grows without bound;
    no VA because it's a polynomial).

The two concepts are independent. Finding one does not help find the other; each requires its own limit analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RATIONAL FUNCTIONS THE DEGREE COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a rational function f(x) = P(x)/Q(x) (where P and Q are polynomials), the horizontal asymptote is determined entirely by comparing the degrees of P and Q.

  CASE 1 deg(P) < deg(Q):

    The horizontal asymptote is y = 0.

    Reason: for large x, the denominator grows faster than the numerator.
    f(x) = P(x)/Q(x) ≈ (lower-degree polynomial) / (higher-degree polynomial)
         → 0.

    Example: f(x) = (x + 2)/(x² + 1).

      deg(P) = 1, deg(Q) = 2.
      1 < 2, so y = 0 is the HA.

      Check via limits: divide numerator and denominator by x²:

        f(x) = (1/x + 2/x²)/(1 + 1/x²) → 0/1 = 0 as x → ∞.

      So lim(x→∞) f(x) = 0 and lim(x→−∞) f(x) = 0. HA: y = 0.

  CASE 2 deg(P) = deg(Q):

    The horizontal asymptote is y = aₙ/bₙ, where aₙ is the leading
    coefficient of P and bₙ is the leading coefficient of Q.

    Reason: for large x, both P and Q are dominated by their highest-degree
    terms, so P(x)/Q(x) ≈ aₙxⁿ / (bₙxⁿ) = aₙ/bₙ.

    Example: f(x) = (3x² + 2x + 1)/(2x² − 5).

      deg(P) = deg(Q) = 2.
      Leading coefficients: 3 and 2.

      HA: y = 3/2.

      Check via limits: divide numerator and denominator by x²:

        f(x) = (3 + 2/x + 1/x²)/(2 − 5/x²) → 3/2 as x → ∞.

      So lim(x→∞) f(x) = 3/2. Same limit as x → −∞ (the leading terms
      dominate symmetrically). HA: y = 3/2.

  CASE 3 deg(P) > deg(Q):

    No horizontal asymptote.

    Reason: the numerator grows faster than the denominator for large x, so
    the ratio grows without bound. Specifically:

      f(x) ≈ aₙ x^(deg(P) − deg(Q)) / bₘ → ±∞ as x → ±∞.

    The function may have an *oblique asymptote* (§12) a slanted line that
    the graph approaches. Or it may curve upward without settling.

    Example: f(x) = (x³ + 1)/(x² + 2).

      deg(P) = 3, deg(Q) = 2.
      3 > 2, so no HA.

      Behaviour: f(x) ≈ x³/x² = x for large x. So the function grows like x
     it diverges to +∞ as x → +∞ and to −∞ as x → −∞. No horizontal
      asymptote; an oblique asymptote y = x exists (see §12).

  The three cases exhaust all possibilities for rational functions. The rule
  is purely about degrees no calculation is needed beyond identifying the
  leading terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE LIMIT METHOD GENERAL AND UNIVERSAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The degree comparison is a shortcut specific to rational functions. For any function (rational, exponential, logarithmic, trigonometric, or a combination), horizontal asymptotes are found by directly evaluating the limits at infinity.

  lim(x→∞) f(x) and lim(x→−∞) f(x).

If either limit exists and is finite, the corresponding horizontal asymptote exists.

The standard techniques for evaluating limits at infinity:

  (1) DIVIDE BY THE HIGHEST POWER OF x IN THE DENOMINATOR.

    For rational functions (or quotients involving roots or powers), divide
    numerator and denominator by xⁿ where n is the highest power that
    appears. Then use lim(x→±∞) 1/x^k = 0 for k > 0.

    Example: lim(x→∞) (2x + 3)/(x − 1).

      Divide by x:

        (2x + 3)/(x − 1) = (2 + 3/x)/(1 − 1/x).

      As x → ∞: 3/x → 0, 1/x → 0.

      So the limit is 2/1 = 2. HA: y = 2.

  (2) USE STANDARD LIMITS AT INFINITY.

    Common limits:

      lim(x→∞) e^x = ∞ (no HA on the right).
      lim(x→−∞) e^x = 0 (HA y = 0 on the left).
      lim(x→∞) e^(−x) = 0 (HA y = 0 on the right).
      lim(x→−∞) e^(−x) = ∞ (no HA on the left).

      lim(x→∞) ln x = ∞ (no HA).
      lim(x→∞) arctan x = π/2 (HA y = π/2 on the right).
      lim(x→−∞) arctan x = −π/2 (HA y = −π/2 on the left).

      lim(x→∞) sin x = does not exist (no HA).
      lim(x→∞) cos x = does not exist (no HA).
      lim(x→∞) sin(x)/x = 0 (HA y = 0).
      lim(x→∞) tanh x = 1 (HA y = 1).
      lim(x→−∞) tanh x = −1 (HA y = −1).

  (3) USE ALGEBRAIC SIMPLIFICATION FIRST.

    Combine like terms, rationalise, factor out dominant terms any algebraic
    simplification that reveals the leading behaviour helps.

    Example: lim(x→∞) (√(x² + x) − x).

      Multiply by the conjugate:

        (√(x² + x) − x)(√(x² + x) + x)/(√(x² + x) + x)
        = [(x² + x) − x²]/(√(x² + x) + x)
        = x/(√(x² + x) + x).

      Divide numerator and denominator by x:

        = 1/(√(1 + 1/x) + 1) → 1/(1 + 1) = 1/2.

      So lim(x→∞) (√(x² + x) − x) = 1/2. HA: y = 1/2.

The limit method is universal it works for any function for which the limits at infinity can be evaluated. The degree comparison is a shortcut, but the limit method is the definition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. A FUNCTION CAN HAVE TWO HORIZONTAL ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function can have at most two horizontal asymptotes one on the right (as x → ∞) and one on the left (as x → −∞). They may be the same line (if the limits coincide) or different lines (if the limits differ).

  Case A Same limit on both sides:
    lim(x→∞) f(x) = lim(x→−∞) f(x) = L.
    Single horizontal asymptote y = L.

    Example: f(x) = 1/x has lim(x→±∞) = 0. One HA: y = 0.

    Example: f(x) = (3x² + 1)/(x² − 4) has lim(x→±∞) = 3. One HA: y = 3.

  Case B Different limits:
    lim(x→∞) f(x) = L₁, lim(x→−∞) f(x) = L₂, with L₁ ≠ L₂.
    Two distinct horizontal asymptotes: y = L₁ (right) and y = L₂ (left).

    Example: f(x) = arctan(x).

      lim(x→∞) arctan(x) = π/2.
      lim(x→−∞) arctan(x) = −π/2.

      Two HAs: y = π/2 (right) and y = −π/2 (left).

    Example: f(x) = tanh(x) = (e^x − e^(−x))/(e^x + e^(−x)).

      lim(x→∞) tanh(x) = 1.
      lim(x→−∞) tanh(x) = −1.

      Two HAs: y = 1 and y = −1.

    Example: f(x) = x/√(x² + 1).

      For x > 0: x/√(x² + 1) = 1/√(1 + 1/x²) → 1 as x → ∞.
      For x < 0: x/√(x² + 1) = −1/√(1 + 1/x²) → −1 as x → −∞.

      Two HAs: y = 1 (right) and y = −1 (left).

    Example: f(x) = (2e^x + 1)/(e^x − 3).

      As x → ∞: f(x) ≈ 2e^x/e^x = 2. HA: y = 2.
      As x → −∞: e^x → 0, so f(x) ≈ 1/(−3) = −1/3. HA: y = −1/3.

      Two HAs: y = 2 (right) and y = −1/3 (left).

  Case C Only one side has a limit:
    lim(x→∞) f(x) = L but lim(x→−∞) f(x) does not exist (or is infinite).
    Single HA y = L (right side only).

    Example: f(x) = e^x.

      lim(x→∞) e^x = ∞  (no HA on the right).
      lim(x→−∞) e^x = 0  (HA y = 0 on the left).

      Only one HA: y = 0 (left side only).

    Example: f(x) = e^(−x).

      lim(x→∞) e^(−x) = 0  (HA y = 0 on the right).
      lim(x→−∞) e^(−x) = ∞  (no HA on the left).

      Only one HA: y = 0 (right side only).

  Case D No limits on either side:
    Both limits fail to exist finitely.
    No horizontal asymptote.

    Example: f(x) = x² (grows without bound on both sides).
    Example: f(x) = sin x (oscillates, no limit on either side).
    Example: f(x) = x + sin x (grows without bound on both sides).

The possibility of two distinct horizontal asymptotes is important: it means that the "end behaviour" of a function can differ on the two sides. The right and left asymptotes must be checked separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. FUNCTIONS WITH NO HORIZONTAL ASYMPTOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function has no horizontal asymptote when neither limit at infinity exists finitely. Common cases:

  POLYNOMIALS OF DEGREE ≥ 1:
    p(x) = aₙxⁿ + ... with n ≥ 1 grows like aₙxⁿ as x → ±∞, so |p(x)| → ∞.
    No HA.

    Examples: x, x², −x³, x⁵ − 3x², etc. none has a HA.

  RATIONAL FUNCTIONS WITH NUMERATOR DEGREE > DENOMINATOR DEGREE:
    Already covered in §3 (Case 3). No HA.

    Example: (x³ + 1)/(x² + 2) no HA.

  EXPONENTIALS GROWING WITHOUT BOUND:
    e^x grows without bound as x → ∞: no HA on the right.
    e^(−x) grows without bound as x → −∞: no HA on the left.

    Each has a one-sided HA on the other side (y = 0).

  LOGARITHMS:
    ln x → ∞ as x → ∞, so no HA on the right.
    (ln x is undefined for x < 0, so no left-side limit either.)

  OSCILLATORY FUNCTIONS:
    sin x, cos x, sin(1/x) near 0 (a different type of non-limit), and any
    function that oscillates without settling no HA because the limit at
    infinity does not exist (not even as ±∞).

    Example: sin x oscillates between −1 and +1 for all x, never settling.
    No HA.

  FUNCTIONS THAT GROW WITHOUT BOUND BUT SLOWLY:
    Examples: x^(0.5), x^(1/3), ln(ln x), x/ln x all diverge as x → ∞,
    so no HA. But they grow more slowly than x, which matters for comparing
    growth rates.

Recognising when a function has no HA is just as important as finding one it tells you the function's values continue to change without converging, and any graph sketching must show this divergent behaviour rather than a levelling-off.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE GRAPH CAN CROSS ITS HORIZONTAL ASYMPTOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A common misconception is that the graph of a function can never cross its horizontal asymptote. This is false. The asymptote is a description of *end behaviour* the long-term trend as x → ±∞ not a barrier that the graph cannot cross.

  Examples of crossing:

    f(x) = x/(x² + 1) has HA y = 0.
      f(0) = 0 the graph crosses the asymptote at x = 0.
      For x > 0, f(x) > 0 (graph is above the asymptote).
      For x < 0, f(x) < 0 (graph is below).
      So the graph crosses y = 0 at x = 0, then approaches it from above
      on the right and from below on the left.

    f(x) = sin(x)/x has HA y = 0.
      sin(x)/x = 0 whenever sin x = 0 and x ≠ 0, i.e. at x = ±π, ±2π, ±3π, ...
      The graph crosses y = 0 infinitely many times, but approaches it as
      x → ±∞.

    f(x) = (x + 1)/x = 1 + 1/x has HA y = 1.
      (x + 1)/x = 1 when x + 1 = x, i.e. 1 = 0 never. So this function
      never crosses y = 1. The graph is above y = 1 for x > 0 and below for
      x < 0.

    f(x) = (x² + 1)/(x² − 1) has HA y = 1.
      (x² + 1)/(x² − 1) = 1 when x² + 1 = x² − 1, i.e. 1 = −1 never.
      So this function never crosses y = 1 (it's undefined at x = ±1, and
      its values are always > 1 for |x| > 1 and < −1 for |x| < 1).

The correct statement: the graph approaches the asymptote *as x → ±∞*, and may or may not cross it at finite x. Crossing or not is a separate question from the asymptotic behaviour.

Whether the graph crosses: solve f(x) = L. If the equation has finitely many solutions, the graph crosses at those points (if the solutions are finite). If it has no solutions, the graph doesn't cross. If it has infinitely many solutions (as with sin(x)/x), the graph crosses infinitely often.

For rational functions, after clearing denominators, the equation f(x) = L becomes a polynomial equation. The number of finite solutions is finite (or zero). So a rational function crosses its HA either finitely many times or not at all.

For transcendental functions, the crossing can occur infinitely often (sin(x)/x) or never (e^x with HA y = 0: e^x > 0 always, so never crosses; and e^x → 0 as x → −∞, so it asymptotes without crossing).

This distinction matters in graphing and analysis: a HA does not partition the graph into "above" and "below" halves the graph may move between them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLES RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1 deg(num) < deg(den):

  f(x) = (2x + 5)/(3x² + 1).

  deg(P) = 1, deg(Q) = 2. So 1 < 2: HA is y = 0.

  Verification via limit:

    lim(x→∞) (2x + 5)/(3x² + 1)
      = lim(x→∞) (2/x + 5/x²)/(3 + 1/x²)     (divide by x²)
      = 0/3 = 0.

  HA: y = 0 (on both sides same limit).

Example 2 deg(num) = deg(den):

  f(x) = (5x² − 3x + 2)/(2x² + 4x − 1).

  deg(P) = deg(Q) = 2. Leading coefficients: 5 and 2. HA: y = 5/2.

  Verification via limit:

    lim(x→∞) (5x² − 3x + 2)/(2x² + 4x − 1)
      = lim(x→∞) (5 − 3/x + 2/x²)/(2 + 4/x − 1/x²)    (divide by x²)
      = 5/2.

  HA: y = 5/2 (on both sides).

Example 3 deg(num) > deg(den):

  f(x) = (x⁴ + 2x²)/(x² + 1).

  deg(P) = 4, deg(Q) = 2. Since 4 > 2, no HA.

  Behaviour: f(x) ≈ x⁴/x² = x² for large x. As x → ∞, f(x) → ∞.
  As x → −∞, f(x) → ∞. The function diverges to +∞ on both sides, so
  no HA. (There is no oblique asymptote here either, since the degree
  difference is 2 an oblique asymptote requires degree difference 1.
  See §12.)

Example 4 same degree with a sign-flipping denominator:

  f(x) = (2x² + 1)/(x² − 1).

  deg(P) = deg(Q) = 2. Leading coefficients: 2 and 1. HA: y = 2.

  Verification:

    lim(x→∞) (2x² + 1)/(x² − 1) = 2.

  Same limit as x → −∞. HA: y = 2.

  Note: the function has vertical asymptotes at x = ±1 (where x² − 1 = 0).
  HA and VA coexist without conflict they describe different aspects of the
  graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLES NON-RATIONAL FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Example 1 exponential:

  f(x) = e^(−x²).

  As x → ∞: e^(−x²) → 0 (the exponent → −∞, so the value → 0).
  As x → −∞: e^(−x²) → 0 (the exponent → −∞ again, since −x² → −∞).
  HA: y = 0 (on both sides).

  This is the "bell-shaped" Gaussian the graph sits above y = 0, tapers
  to 0 on both sides, and never crosses y = 0 (since e^(−x²) > 0 always).

Example 2 inverse tangent:

  f(x) = arctan(x).

  lim(x→∞) arctan(x) = π/2.
  lim(x→−∞) arctan(x) = −π/2.

  Two HAs: y = π/2 (right) and y = −π/2 (left).

  The graph is strictly increasing and bounded, crossing y = 0 at x = 0.
  It never crosses y = π/2 or y = −π/2 (arctan is strictly bounded
  between them).

Example 3 sigmoid / logistic:

  f(x) = 1/(1 + e^(−x)) = logistic function.

  As x → ∞: e^(−x) → 0, so f(x) → 1/(1+0) = 1.
  As x → −∞: e^(−x) → ∞, so f(x) → 1/(1+∞) = 0.

  Two HAs: y = 1 (right) and y = 0 (left).

  The logistic function is the S-shaped curve used in population growth and
  neural networks. It has two distinct HAs because the population saturates
  at 1 (carrying capacity) on one side and at 0 (extinction) on the other.

Example 4 rational function with a radical:

  f(x) = x/√(x² + 1).

  For x > 0: x/√(x² + 1) = 1/√(1 + 1/x²) → 1 as x → ∞.
  For x < 0: x/√(x² + 1) = −1/√(1 + 1/x²) → −1 as x → −∞.

  Two HAs: y = 1 (right) and y = −1 (left).

  This function shows that the "same-degree" rule for rationals isn't the
  whole story algebraic structure (the sign of x) can produce different
  limits on the two sides.

Example 5 rational function after simplification:

  f(x) = (x² + x)/x = x + 1 for x ≠ 0.

  This is a polynomial for x ≠ 0, so it has no HA (it grows like x).

  But the function has a removable discontinuity at x = 0. The HA is absent
  because the underlying function (x + 1) is a polynomial.

  The lesson: simplify first if possible. The original expression
  (x² + x)/x appears to be a rational function, but it simplifies to a
  polynomial with a hole no HA.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. HORIZONTAL ASYMPTOTES AND END BEHAVIOUR OF MODELS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Horizontal asymptotes are the mathematical language for "saturation" the tendency of many real-world quantities to level off at a long-term value.

  POPULATION MODELS:
    Logistic growth: P(t) = K/(1 + Ae^(−rt)).
    HA: P = K (the carrying capacity) as t → ∞.
    The population approaches the carrying capacity without exceeding it.

  COOLING / HEATING:
    Newton's law of cooling: T(t) = T_env + (T₀ − T_env)e^(−kt).
    HA: T = T_env (the ambient temperature) as t → ∞.
    The object's temperature approaches the ambient temperature.

  DRUG CONCENTRATION:
    C(t) = C₀ e^(−kt).
    HA: C = 0 as t → ∞.
    The drug clears from the body exponentially.

  LEARNING CURVES:
    Many learning models have a HA representing the maximum achievable skill
    level. The curve approaches this ceiling asymptotically without exceeding it.

  SATURATION IN CHEMISTRY / ENZYMES:
    Michaelis–Menten: v = V_max [S]/(K_m + [S]).
    HA: v = V_max as [S] → ∞ (the enzyme is saturated).
    The reaction rate approaches a maximum but never exceeds it.

  OSCILLATORS WITH DAMPING:
    Damped oscillation: x(t) = Ae^(−αt)cos(ωt + φ).
    HA: x = 0 as t → ∞ (the oscillation amplitude decays to zero).
    The motion asymptotes to equilibrium.

The pattern: horizontal asymptotes represent *long-term equilibrium*, *capacity*, *floor*, or *ceiling* values in applied models. They are the mathematical signature of saturation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. HORIZONTAL ASYMPTOTES IN CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a complete curve sketch, horizontal asymptotes describe where the graph goes at the far left and right. The sketching procedure:

  1. Domain: find where the function is defined.
  2. Intercepts: solve f(x) = 0 (x-intercepts) and find f(0) (y-intercept).
  3. Symmetry: check f(−x) = f(x) (even), f(−x) = −f(x) (odd), periodicity.
  4. Vertical asymptotes: find where f(x) → ±∞.
  5. Horizontal asymptotes: compute lim(x→±∞) f(x).
  6. Derivative information: f'(x) for increasing/decreasing, critical points.
  7. Second derivative information: f''(x) for concavity, inflection points.
  8. Sketch: assemble all of the above.

The horizontal asymptote is one of the "bones" of the sketch it tells you what horizontal line the graph settles toward at the far ends. Without it, the sketch would be incomplete at the edges.

Example sketch: f(x) = x/(x² + 1).

  Domain: ℝ.
  x-intercept: x = 0.
  y-intercept: y = 0.
  Symmetry: f(−x) = −f(x) (odd).
  Vertical asymptotes: none (denominator x² + 1 > 0 always).
  Horizontal asymptote: lim(x→±∞) f(x) = 0, so y = 0.
  f'(x) = (1 − x²)/(x² + 1)², so f'(x) = 0 at x = ±1.
    f increases on (−1, 1), decreases on (−∞, −1) and (1, ∞).
    Local max at (1, 1/2), local min at (−1, −1/2).
  f''(x) = 2x(x² − 3)/(x² + 1)³, so f'' = 0 at x = 0, ±√3.
    Inflection points at these points.

  Sketch: an odd function that rises to a peak of 1/2 at x = 1, descends
  to a trough of −1/2 at x = −1, and approaches y = 0 on both sides. The
  graph crosses the asymptote y = 0 at x = 0 (as allowed see §7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. OBLIQUE ASYMPTOTES WHEN deg(num) = deg(den) + 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When deg(P) > deg(Q), the rational function has no horizontal asymptote. But if the degree difference is exactly 1, the function has an *oblique (slant) asymptote* a slanted line y = mx + b that the graph approaches at infinity.

How to find it (polynomial long division):

  Divide P by Q. The quotient gives the oblique asymptote:
    P(x)/Q(x) = (quotient polynomial) + (remainder)/Q(x).

  If deg(P) = deg(Q) + 1, the quotient is a linear polynomial mx + b, and
  the remainder/Q(x) → 0 as x → ±∞. So the oblique asymptote is y = mx + b.

Worked example: f(x) = (x² + 1)/(x − 1).

  deg(P) = 2, deg(Q) = 1. Degree difference = 1, so there is an oblique
  asymptote.

  Long division:

    (x² + 1) ÷ (x − 1) = x + 1 remainder 2.

  Check: (x − 1)(x + 1) + 2 = x² − 1 + 2 = x² + 1. ✓

  So f(x) = x + 1 + 2/(x − 1).

  As x → ±∞: 2/(x − 1) → 0, so f(x) − (x + 1) → 0.

  Oblique asymptote: y = x + 1.

If deg(P) − deg(Q) ≥ 2, there is no oblique (linear) asymptote. There may be *parabolic* or higher-degree asymptotes, but these are rarely discussed in elementary calculus. The general pattern:

  deg(P) − deg(Q) = k:
    k = 0:  horizontal asymptote y = aₙ/bₙ.
    k = 1:  oblique (linear) asymptote y = mx + b.
    k ≥ 2:  no linear asymptote; the function grows like aₙ xᵏ/bₘ.

For non-rational functions, oblique asymptotes can be found by identifying a linear function L(x) such that lim(x→±∞) [f(x) − L(x)] = 0. For example, √(x² + x) → x + 1/2 as x → ∞ (verify via conjugate); so y = x + 1/2 is an oblique asymptote.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. HORIZONTAL ASYMPTOTES AND INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Horizontal asymptotes are relevant to improper integrals:

  ∫_a^∞ f(x) dx.

When the integrand has a nonzero horizontal asymptote L ≠ 0 (as x → ∞), the improper integral diverges, because the integrand doesn't decay fast enough.

  Example: ∫_1^∞ 1 dx diverges (the "asymptote" is y = 1).

  More subtly: ∫_1^∞ (1 + 1/x) dx diverges even though the "leading" term is
  a constant. The 1/x correction doesn't decay fast enough to rescue
  convergence.

  For convergence of ∫_a^∞ f(x) dx, the integrand must decay faster than
  1/x (and decay at least as fast as 1/x^(1+ε) for some ε > 0). A horizontal
  asymptote of y = 0 is necessary but not sufficient for convergence.

The p-test: ∫_1^∞ 1/x^p dx converges iff p > 1. All these functions have
HA y = 0, but only p > 1 gives convergence. The convergence rate is what
matters, not just the value of the asymptote.

For improper integrals with exponential decay (e.g. ∫_1^∞ e^(−x) dx), the
decay is fast enough for convergence, even though the HA is also y = 0.

The role of HAs in integration: they indicate the *level* the function
approaches, but not the *rate*. The rate determines convergence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. HORIZONTAL ASYMPTOTES IN DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In differential equations, horizontal asymptotes often correspond to *equilibrium solutions* constant solutions that the system approaches over time.

  Example: logistic equation y' = ry(1 − y/K).

    Equilibrium solutions: y = 0 and y = K.
    The solution y(t) approaches y = K as t → ∞ if 0 < y(0) < K, and
    approaches y = 0 as t → ∞ if y(0) < 0 (though for populations y(0) ≥ 0
    usually).

    The HA y = K is the "stable" equilibrium; y = 0 is "unstable" (a
    perturbation from 0 grows).

  Example: Newton's law of cooling y' = −k(y − T_env).

    Equilibrium: y = T_env.
    All solutions approach T_env as t → ∞. HA: y = T_env.

  Example: y' = y(1 − y)(2 − y) (a cubic growth model).

    Equilibria at y = 0, 1, 2.
    y = 1 is unstable; y = 0 and y = 2 are stable (depending on initial
    conditions). HA y = 0 or y = 2 depending on the initial state.

The general principle: for the first-order ODE y' = g(y), the equilibria are the roots of g(y) = 0, and the stable equilibria are the horizontal asymptotes that solutions approach as t → ∞. Stability analysis (linearisation of g at each root) determines which equilibria are attracting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing horizontal with vertical asymptotes.
    A HA is a line y = L approached as x → ±∞. A VA is a line x = a
    approached as x → a. They are different objects describing different
    behaviours. f(x) = 1/x has both (y = 0 and x = 0); confusing them
    produces nonsense.

  Mistake 2: Assuming the graph never crosses its HA.
    The HA describes end behaviour; the graph may cross it at finite x.
    f(x) = x/(x² + 1) crosses its HA y = 0 at x = 0. f(x) = sin(x)/x
    crosses y = 0 infinitely often.

  Mistake 3: Assuming the HA is a value the function attains.
    The HA is a value the function *approaches* as x → ±∞; it may never be
    attained. f(x) = 1/x approaches y = 0 but never equals 0 at any finite x.
    f(x) = e^(−x²) approaches 0 but is always > 0.

  Mistake 4: Assuming the HA is unique.
    A function can have two HAs one on the right, one on the left. f(x) =
    arctan x has y = π/2 and y = −π/2. Always check both limits.

  Mistake 5: Assuming one limit's existence implies the other.
    f(x) = e^x has HA y = 0 as x → −∞ but no HA as x → ∞. The two sides
    are independent.

  Mistake 6: Forgetting to check for HA on both sides.
    Checking only x → ∞ misses the left-side asymptote. Both limits must be
    evaluated.

  Mistake 7: Getting the degree comparison backwards.
    deg(num) < deg(den) → HA y = 0.
    deg(num) = deg(den) → HA y = ratio of leading coefficients.
    deg(num) > deg(den) → no HA.
    Confusing "less than" and "greater than" produces wrong answers.

  Mistake 8: Ignoring lower-degree terms in non-rational functions.
    For rationals, only the leading terms matter for the HA. For functions
    like (e^x + 1)/(e^x − 1), the leading terms of the numerator and
    denominator are both e^x, so the HA is 1 but this requires seeing
    the exponential structure, not just a degree comparison.

  Mistake 9: Applying the degree rule to non-rational functions.
    The degree comparison applies only to rational functions (quotients of
    polynomials). For exponential, logarithmic, trigonometric, or mixed
    functions, you must use the limit method directly.

  Mistake 10: Reporting "no HA" when the limit is ±∞ on both sides.
    Technically, if lim(x→∞) f(x) = ∞, there is no HA (the limit is not
    finite). If the limit is +∞ on one side and −∞ on the other, still no HA.
    If the limit doesn't exist at all (oscillation), also no HA. "No HA" is
    correct in all these cases, but the reasons differ.

  Mistake 11: Reporting the VA's x-value as the HA.
    For f(x) = 1/(x − 2): VA at x = 2, HA at y = 0. Reporting "the asymptote
    is 2" without specifying which type is ambiguous and usually wrong.
    Specify both the type and the line equation.

  Mistake 12: Confusing the limit-at-infinity with the value at a finite point.
    lim(x→∞) f(x) = L means the function approaches L as x grows large. It
    says nothing about f(x) for any finite x. Don't substitute a large
    finite value (like 1000) and call that the limit.

  Mistake 13: Assuming all limits at infinity are determined by leading terms.
    For rational functions, yes. But for (e^x + e^(−x))/(e^x − e^(−x)),
    leading terms in the "polynomial" sense don't apply the exponential
    structure is what matters. Evaluate directly.

  Mistake 14: Forgetting to simplify before finding the HA.
    (x² + x)/x simplifies to x + 1 (for x ≠ 0), which has no HA. Treating
    the original form as a rational function with deg(num) = 2 > deg(den) = 1
    and stopping at "no HA" is correct but simplifying reveals the hole at
    x = 0 that might be missed.

  Mistake 15: Concluding that a limit of 0 means "no asymptote."
    lim(x→∞) f(x) = 0 means y = 0 is a HA. Zero is a perfectly good
    horizontal asymptote. Confusing "the limit is 0" with "there is no
    asymptote" is a common student error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    y = L is a horizontal asymptote of f if:
      lim(x→∞) f(x) = L   or   lim(x→−∞) f(x) = L.

  RATIONAL FUNCTIONS (f = P/Q polynomials)
    deg(P) < deg(Q):  y = 0.
    deg(P) = deg(Q):  y = (leading coefficient of P)/(leading coefficient of Q).
    deg(P) > deg(Q):  no horizontal asymptote.
    deg(P) = deg(Q) + 1:  oblique asymptote (found by long division).
    deg(P) − deg(Q) ≥ 2:  no linear asymptote.

  LIMIT METHOD (general)
    Compute lim(x→∞) f(x) and lim(x→−∞) f(x).
    If finite, y = L is a HA on that side.

  TECHNIQUES FOR LIMITS AT INFINITY
    Divide by highest power (for rationals/radicals).
    Use standard limits (e^x, e^(−x), arctan, tanh, sin(x)/x, etc.).
    Simplify algebraically (combine, rationalise, factor).

  STANDARD LIMITS AT INFINITY
    lim(x→∞) 1/x = 0.
    lim(x→±∞) e^(−x²) = 0.
    lim(x→∞) e^x = ∞;  lim(x→−∞) e^x = 0.
    lim(x→∞) arctan x = π/2;  lim(x→−∞) arctan x = −π/2.
    lim(x→∞) tanh x = 1;  lim(x→−∞) tanh x = −1.
    lim(x→∞) sin(x)/x = 0;  lim(x→∞) sin x does not exist.
    lim(x→∞) ln x = ∞.
    lim(x→∞) x^(1/n) = ∞ for n ≥ 1.
    lim(x→∞) (1 + 1/x)^x = e.

  NUMBER OF HORIZONTAL ASYMPTOTES
    0, 1, or 2 never more than 2 (one per side).
    Two distinct HAs when the two limits differ.

  HORIZONTAL VS. VERTICAL
    HA (y = L): about x → ±∞, describes end behaviour.
    VA (x = a): about f → ±∞ as x → a, describes local behaviour near a.

  GRAPH CROSSING
    The graph may or may not cross its HA. Solve f(x) = L to find crossings.
    Crossing does not invalidate the asymptotic relationship at infinity.

  OBLIQUE ASYMPTOTES (when deg(P) = deg(Q) + 1)
    Find via polynomial long division. Quotient = oblique asymptote line.

  APPLICATIONS
    End behaviour of models (saturation, capacity, equilibrium).
    Curve sketching (far-left and far-right behaviour).
    Improper integrals (convergence rate depends on decay, not just HA).
    Differential equations (equilibria and stability).
    Asymptotic analysis (big-O, dominant terms).

  COMMON EXAMPLES
    f(x) = 1/x:              HA y = 0 (both sides).
    f(x) = (3x²+1)/(x²−4):   HA y = 3 (both sides).
    f(x) = (x+2)/(x²+1):     HA y = 0 (both sides).
    f(x) = (x³+1)/(x²+2):    no HA; oblique asymptote y = x.
    f(x) = e^(−x):           HA y = 0 (right side only).
    f(x) = e^x:              HA y = 0 (left side only).
    f(x) = arctan x:         HAs y = π/2 (right), y = −π/2 (left).
    f(x) = tanh x:           HAs y = 1 (right), y = −1 (left).
    f(x) = x/√(x²+1):        HAs y = 1 (right), y = −1 (left).
    f(x) = x²:               no HA.
    f(x) = sin x:            no HA (oscillates).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A horizontal asymptote describes the long-term behaviour of a function:
  the value the function approaches as the input grows without bound. It is
  a horizontal line y = L determined by the limits at infinity.

The five operational truths:

  1. Horizontal asymptotes are limits at infinity.
       y = L is a HA if lim(x→±∞) f(x) = L. This is the definition, and it is
       what the asymptote *means*. Everything else the degree comparison,
       the standard limits, the algebraic manipulations is technique for
       computing these limits.

  2. A function can have 0, 1, or 2 horizontal asymptotes.
       Zero (no limits on either side), one (same limit both sides, or a limit
       on only one side), or two (different limits on the two sides). The two
       sides are independent always check both.

  3. The degree comparison is a shortcut, not the definition.
       For rational functions, comparing the degrees of numerator and
       denominator gives the answer instantly. For non-rational functions,
       the limit method is required. The shortcut works because leading terms
       dominate at infinity but this reasoning is specific to rational
       functions, not a general principle.

  4. The graph can cross its horizontal asymptote.
       The asymptote describes behaviour as x → ±∞, not a barrier. Solving
       f(x) = L gives the crossings. The graph may cross finitely many times
       (rational functions), infinitely often (sin(x)/x), or never (1/x, e^x).
       A HA is a long-term guide, not a boundary.

  5. Horizontal asymptotes describe saturation and equilibrium.
       In applied models, HAs represent the long-term values that quantities
       approach: carrying capacity in population models, ambient temperature
       in cooling, drug clearance in pharmacokinetics, maximum velocity in
       enzyme kinetics. They are the mathematical signature of "levelling off."

The connection to the rest of calculus:

  Horizontal asymptotes are where the finite meets the infinite. They
  describe the limit of a function as the input goes to infinity a limit
  that is finite, so the function's values stay bounded in the long run.

    • Limits at infinity: the underlying concept. The HA is the geometric
      reading of the limit.

    • Curve sketching: the HA is one of the "skeleton" features, along with
      intercepts, VAs, and derivative sign analysis.

    • Improper integrals: the HA indicates the long-run level; whether the
      integral converges depends on the *rate* of approach, not just the
      asymptote value.

    • Differential equations: HAs correspond to stable equilibria the
      values that solutions approach as time grows.

    • Asymptotic analysis: the HA is the leading term in the asymptotic
      expansion; higher-order terms describe the approach.

    • Real-world models: HAs represent capacity, equilibrium, saturation,
      or long-term trend. They are the mathematical signature of a system
      settling down.

  The single most important formula:
    y = L is a horizontal asymptote if lim(x→∞) f(x) = L or lim(x→−∞) f(x) = L.

  The single most important idea:
    The horizontal asymptote is the long-term value a function approaches
    as its input grows without bound. It is not a value the function attains
    (though it may), not a barrier the graph cannot cross (it can), and not
    necessarily unique (there may be two). It is the mathematical
    representation of "settling down" the answer to the question "where
    does this go in the long run?".
  `,
  examples: [
    "f(x) = 1/x: HA y = 0 (both sides 1/x → 0 as x → ±∞); the graph never touches y = 0 at any finite x",
    "f(x) = (x + 2)/(x² + 1): deg(num) = 1 < deg(den) = 2 → HA y = 0",
    "f(x) = (3x² + 2x + 1)/(2x² − 5): deg(num) = deg(den) = 2, leading coefficients 3 and 2 → HA y = 3/2",
    "f(x) = (x⁴ + 2x²)/(x² + 1): deg(num) = 4 > deg(den) = 2 → no HA",
    "f(x) = (x² + 1)/(x − 1): deg(num) = 2, deg(den) = 1, difference 1 → oblique asymptote y = x + 1 (no HA)",
    "f(x) = (2x + 3)/(x − 1): divide by x → (2 + 3/x)/(1 − 1/x) → 2 → HA y = 2",
    "f(x) = e^x: HA y = 0 on the left (x → −∞); no HA on the right (grows without bound)",
    "f(x) = e^(−x): HA y = 0 on the right; no HA on the left",
    "f(x) = arctan x: HA y = π/2 (right) and y = −π/2 (left) two distinct HAs",
    "f(x) = tanh x: HA y = 1 (right) and y = −1 (left) two distinct HAs",
    "f(x) = x/√(x² + 1): HA y = 1 (right) and y = −1 (left) two distinct HAs from algebraic structure, not degree comparison",
    "f(x) = logistic 1/(1 + e^(−x)): HA y = 1 (right) and y = 0 (left) saturation curve with two HAs",
    "f(x) = e^(−x²): HA y = 0 on both sides Gaussian function, never crosses y = 0",
    "f(x) = x²: no HA (grows without bound on both sides)",
    "f(x) = sin x: no HA (oscillates, does not approach a limit)",
    "f(x) = ln x: no HA on the right (grows without bound, slowly); undefined for x ≤ 0",
    "f(x) = x/(x² + 1): HA y = 0; graph crosses the HA at x = 0 (f(0) = 0)",
    "f(x) = sin(x)/x: HA y = 0; graph crosses the HA infinitely often (at x = ±nπ)",
    "f(x) = (x² + 1)/(x² − 1): HA y = 1; solve f(x) = 1 gives 1 = −1 no solution, so the graph never crosses y = 1",
    "Same-degree with sign: f(x) = (2x² + 1)/(x² − 1): HA y = 2; the leading-coefficient ratio determines the level",
    "Rational with radical: (√(x² + x) − x) → 1/2 as x → ∞; HA y = 1/2 (found via conjugate multiplication)",
    "Non-existent limit: lim(x→∞) sin x does not exist (oscillates), so sin x has no HA",
    "Two-sided same limit: f(x) = (3x² + 1)/(x² − 4): lim(x→±∞) = 3, so one HA y = 3",
    "One-sided limit only: f(x) = e^x has lim(x→−∞) = 0 (HA y = 0) but lim(x→∞) = ∞ (no HA on the right)",
    "Simplification reveals no HA: f(x) = (x² + x)/x = x + 1 (for x ≠ 0) a polynomial with a hole, no HA",
    "Logistic population P(t) = K/(1 + Ae^(−rt)): HA P = K (carrying capacity) as t → ∞",
    "Newton's cooling T(t) = T_env + (T₀ − T_env)e^(−kt): HA T = T_env as t → ∞",
    "Enzyme kinetics v = V_max[S]/(K_m + [S]): HA v = V_max as [S] → ∞ (enzyme saturation)",
    "p-test connection: ∫_1^∞ 1/x^p dx converges iff p > 1 all these have HA y = 0, but only p > 1 converges",
    "Logistic ODE y' = ry(1 − y/K): equilibria y = 0 and y = K; y = K is the stable HA",
    "Common error: confusing HA (y = L) with VA (x = a) different objects describing different behaviours",
    "Common error: assuming the graph never crosses the HA f(x) = x/(x² + 1) crosses y = 0 at x = 0",
    "Common error: checking only one side a function can have two different HAs or one-sided HAs",
    "Common error: applying the degree rule to non-rational functions the rule is specific to rational quotients",
    "Common error: concluding 'no asymptote' when the limit is 0 y = 0 is a perfectly good HA",
    "Common error: getting the degree comparison backwards deg(num) < deg(den) gives y = 0, not deg(num) > deg(den)",
  ],
};

export default topic;