// filename: graph-of-the-natural-logarithmic-function.ts

const topic = {
  id: "graph-of-the-natural-logarithmic-function",
  title: "Graph of the Natural Logarithmic Function A Calculus Perspective",
  summary:
    "The graph of y = ln x, the inverse of y = eˣ: domain (0, ∞), range (−∞, ∞), x-intercept (1, 0), vertical asymptote x = 0, always increasing (f′(x) = 1/x > 0), always concave down (f″(x) = −1/x² < 0), growing without bound as x → ∞ but extremely slowly, and falling without bound as x → 0⁺. This treatment develops the inverse relationship with eˣ, the key plotted points and their spacing, the behaviour at the two ends of the domain, the calculus justification of increasing and concave-down behaviour, the relative-growth comparison against polynomials and exponentials, the step-by-step sketching procedure, and the common-mistake catalogue.",
  details: `
The natural logarithmic function y = ln x is the inverse of the natural exponential function y = eˣ. Its graph is therefore the reflection of the exponential graph across the line y = x. That single fact inversion determines every qualitative and quantitative feature of the graph: its domain is the range of eˣ, its range is the domain of eˣ, its asymptote is the "reflected" asymptote of eˣ, and its shape (increasing, concave down) is the reflection of the exponential's shape (increasing, concave up).

The one-sentence idea:

  The graph of y = ln x is the reflection of y = eˣ across the line y = x.

The one-formula summary:

  Function:              y = ln x.
  Domain:                x > 0       (0 is excluded; negatives excluded).
  Range:                 −∞ < y < ∞   (all real numbers).
  x-intercept:           (1, 0).
  y-intercept:           none.
  Vertical asymptote:    x = 0        (ln x → −∞ as x → 0⁺).
  First derivative:      y′ = 1/x > 0  → always increasing.
  Second derivative:     y″ = −1/x² < 0 → always concave down.
  Limiting behaviour:    ln x → ∞ as x → ∞ (slowly);
                         ln x → −∞ as x → 0⁺ (fast).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT THE GRAPH REPRESENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The equation y = ln x defines the unique y such that eʸ = x. Equivalently, ln x is the "logarithm to the base e."

  INVERSE DEFINING EQUATION:

    y = ln x   ⇔   eʸ = x   (for x > 0).

  This is the operational meaning of the graph: for every point (x, y) on the graph, the exponential relation holds.

  KEY VALUES TO ANCHOR THE GRAPH:

    x = 1:        y = ln 1 = 0       →  (1, 0).
    x = e:        y = ln e = 1       →  (e, 1)     ≈ (2.718, 1).
    x = e²:       y = ln(e²) = 2     →  (e², 2)    ≈ (7.389, 2).
    x = e³:       y = 3              →  (e³, 3)    ≈ (20.086, 3).
    x = e⁻¹ = 1/e: y = −1            →  (1/e, −1)  ≈ (0.368, −1).
    x = e⁻²:      y = −2             →  (1/e², −2) ≈ (0.135, −2).
    x = e⁻³:      y = −3             →  (1/e³, −3) ≈ (0.050, −3).

  THE SPACING OF POINTS:

    Notice that y advances by 1 at each of the x-values 1/e, 1, e, e², e³, ...
    i.e., at x = eᵏ for k = −3, −2, −1, 0, 1, 2, 3, ....

    Because these x-values are geometric (ratio e), the graph "stretches
    horizontally" as y increases: equal increments of y correspond to
    *multiplicative* increments of x. This is the visual signature of the
    logarithm.

  COMPARING WITH THE EXPONENTIAL GRAPH:

    On y = eˣ:
      (0, 1), (1, e), (2, e²), (3, e³), (−1, 1/e), (−2, 1/e²), ...

    On y = ln x (x and y swapped):
      (1, 0), (e, 1), (e², 2), (e³, 3), (1/e, −1), (1/e², −2), ...

    Every point on eˣ corresponds to a swapped point on ln x the reflection
    across y = x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. DOMAIN x > 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain of y = ln x is the set of all positive real numbers:

  Domain:  (0, ∞),   i.e.  x > 0.

  WHY x = 0 IS EXCLUDED:

    There is no real y such that eʸ = 0. Since eʸ > 0 for all real y,
    the equation eʸ = 0 has no solution. Hence ln 0 is undefined in the
    real number system.

  WHY NEGATIVE x IS EXCLUDED:

    There is no real y such that eʸ = negative number (eʸ > 0 always).
    Hence ln(negative) is undefined as a real number.

  GEOMETRIC CONSEQUENCE:

    The graph exists only in the right half-plane (x > 0). It never
    crosses or touches the y-axis, because the y-axis is the line x = 0,
    and x = 0 is not in the domain.

  EXTENDING TO THE COMPLEX PLANE:

    In complex analysis, the logarithm extends to negative and complex
    numbers (with multivalued "branches"). For example, ln(−1) = iπ on the
    principal branch because e^(iπ) = −1 (Euler's identity). This is beyond
    the scope of real calculus but explains why "ln(−1) is undefined" is a
    statement about the *real* logarithm, not about logarithms in general.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RANGE ALL REAL NUMBERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The range of y = ln x is:

  Range:  (−∞, ∞).

  JUSTIFICATION:

    For any real number y, we can solve ln x = y by exponentiating:
      x = eʸ.

    Since eʸ > 0 for every real y, the value eʸ is in the domain. So every
    real y is achieved by some x > 0 the range is all of ℝ.

  CONSEQUENCES:

    • The graph has no horizontal asymptote (the range is unbounded above
      and below).
    • The graph crosses the x-axis (y = 0 is in the range) at (1, 0).
    • The graph takes negative values (for 0 < x < 1) and positive values
      (for x > 1) the sign of ln x mirrors the position of x relative to 1.

  DOMAIN-RANGE SWAP WITH EXPONENTIAL:

    eˣ:  domain ℝ,  range (0, ∞).
    ln x: domain (0, ∞),  range ℝ.

    The domains and ranges are exchanged as expected for inverse functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE X-INTERCEPT AND THE ABSENCE OF A Y-INTERCEPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  X-INTERCEPT:

    Set y = 0:
      ln x = 0.
    Since ln 1 = 0 (equivalently e⁰ = 1):
      x = 1.
    The x-intercept is (1, 0).

    This is the *unique* x-intercept, because ln is a strictly increasing
    function it can hit y = 0 at most once.

  Y-INTERCEPT:

    Set x = 0:
      y = ln 0 undefined.
    There is *no* y-intercept.

  THE POINT (1, 0) IS SPECIAL:

    • It is the unique point where the graph crosses the x-axis.
    • The sign of ln x flips there: negative for 0 < x < 1, positive for x > 1.
    • It corresponds (under the y = x reflection) to the y-intercept (0, 1)
      of eˣ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE VERTICAL ASYMPTOTE AT x = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph has a vertical asymptote at x = 0:

  lim(x→0⁺) ln x = −∞.

  ASYMPTOTIC BEHAVIOUR:

    As x shrinks toward 0 from the right, ln x falls without bound. The
    graph is unbounded below in the y-direction, but only approaches the
    y-axis from the right. It never touches the y-axis (since x = 0 is not
    in the domain).

  NUMERICAL ILLUSTRATION:

    x = 0.1:   ln 0.1 ≈ −2.30.
    x = 0.01:  ln 0.01 ≈ −4.61.
    x = 0.001: ln 0.001 ≈ −6.91.
    x = 10⁻⁶:  ln 10⁻⁶ ≈ −13.82.

    Each factor-of-10 decrease in x adds about −2.30 to ln x. So the graph
    descends at a steady logarithmic rate never reaching −∞ at any
    finite x, but approaching it as x → 0⁺.

  WHY THE ASYMPTOTE EXISTS:

    The exponential y = eˣ approaches 0 as x → −∞. Under the reflection
    across y = x, that horizontal asymptote (y = 0 on eˣ) becomes the
    vertical asymptote (x = 0 on ln x). The behaviour "→ 0 as argument → −∞"
    on eˣ translates to "argument → 0⁺ as y → −∞" on ln x the exact
    description of lim(x→0⁺) ln x = −∞.

  RELATIONSHIP TO THE DOMAIN:

    The asymptote is not a "boundary that the graph cannot cross" it is
    a "boundary the graph approaches asymptotically." Since x = 0 is not
    in the domain (the graph is not defined there), the graph *cannot*
    touch it. The asymptote and the domain-boundary coincide.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INCREASING BEHAVIOUR FIRST DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first derivative of ln x is:

  f′(x) = 1/x.

  Since x > 0 (the domain), 1/x > 0 for all x in the domain. Therefore:

  ln x is strictly increasing on (0, ∞).

  MEANING:

    As x increases, y = ln x increases never decreasing, never flat.
    The graph rises from −∞ (as x → 0⁺) to +∞ (as x → ∞), passing through
    (1, 0) on the way.

  THE RATE OF INCREASE:

    The derivative 1/x is itself decreasing (see §7 on concavity). So the
    graph rises "at a slowing rate":

      At x = 1:        slope = 1.
      At x = e ≈ 2.7:  slope = 1/e ≈ 0.368.
      At x = 10:       slope = 0.1.
      At x = 100:      slope = 0.01.

    The slope shrinks toward 0 as x grows the graph keeps climbing but
    becomes nearly flat for large x. This is why ln x is described as
    "always increasing, but increasingly slowly."

  CONTRAST WITH eˣ:

    eˣ: f′(x) = eˣ > 0 also always increasing, but with *increasing*
    slope (concave up).

    ln x: f′(x) = 1/x > 0 always increasing with *decreasing* slope
    (concave down).

    The "dual" behaviour: eˣ rises ever faster; ln x rises ever more slowly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CONCAVITY SECOND DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative of ln x is:

  f″(x) = d/dx (1/x) = −1/x².

  Since x² > 0 for all x ≠ 0 (and in particular for x > 0), we have:

    −1/x² < 0  for all x > 0.

  Therefore:

  ln x is strictly concave down on (0, ∞).

  GEOMETRIC MEANING:

    Concave down means the graph "arches downward" the tangent line lies
    *above* the graph. The slope decreases as x increases (as noted in §6).

    Alternatively: the graph turns clockwise as you move along it from left
    to right.

  VISUAL PICTURE:

    Picture the graph starting at x = 0⁺ with slope +∞ (vertical from below),
    then flattening out as x increases. The curve is "bowed upward" in the
    concave-down sense it bends toward the horizontal without reaching it.

    Compares like a "hill" that gets flatter: you climb it, but the climb
    becomes gentler, not steeper.

  NO INFLECTION POINTS:

    Since f″(x) = −1/x² is *never zero* on the domain (it is always negative),
    ln x has no inflection points. The concavity is uniformly downward
    throughout.

  CONTRAST WITH eˣ:

    eˣ: f″(x) = eˣ > 0 → concave up.

    ln x: f″(x) = −1/x² < 0 → concave down.

    The dual again: eˣ bends upward; ln x bends downward.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE INVERSE RELATIONSHIP WITH eˣ THE REFLECTION PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of ln x is the reflection of the graph of eˣ across the line y = x.

  WHY REFLECTION EQUALS INVERSION:

    For an invertible function f with inverse f⁻¹, the graph of y = f⁻¹(x)
    is the reflection of y = f(x) across y = x. This is because:

      y = f⁻¹(x)  ⇔  x = f(y)  (swap variables).

    The point (a, b) on f (meaning b = f(a)) reflects to (b, a) on f⁻¹
    (meaning a = f⁻¹(b)) the swapped point.

  IN THIS CASE:

    f(x) = eˣ; f⁻¹(x) = ln x.

    Key swaps:
      (0, 1) on eˣ  →  (1, 0) on ln x.
      (1, e) on eˣ  →  (e, 1) on ln x.
      (−1, 1/e) on eˣ  →  (1/e, −1) on ln x.
      (2, e²) on eˣ  →  (e², 2) on ln x.

    Asymptotes swap:
      Horizontal asymptote y = 0 (of eˣ, as x → −∞)  →  vertical asymptote
        x = 0 (of ln x, as y → −∞).
      The "behaviour" of eˣ approaching 0 from above as x → −∞ becomes the
        behaviour of ln x approaching −∞ as x → 0⁺.

    Concavity swaps:
      eˣ is concave up on its domain; reflecting across y = x turns "concave
        up" into "concave down" (a fact about inverse functions whose graphs
        are reflections: concavity is preserved, and reflection across y = x
        preserves concavity *direction* wait, let me re-check this).

    Let me be precise: reflection across y = x is an isometry that *preserves*
    concavity direction (it does not flip concave-up to concave-down).
    But eˣ is concave up and ln x is concave down how is that consistent?

    Answer: the reflection relation between eˣ (concave up) and ln x
    (concave down) is a *consequence of the reflection* acting on the
    specific function, not a general rule for inverse functions.

    More precisely: if y = f(x) is concave up, then the inverse function
    y = f⁻¹(x) is generally concave down (provided the derivative is
    positive everywhere). This is a theorem about inverse functions, not
    just about the reflection.

    Theorem: if f is increasing and concave up, then f⁻¹ is increasing and
    concave down. (Proof sketch: concavity of f⁻¹ is determined by the sign
    of (f⁻¹)″(x) = −f″(f⁻¹(x)) / [f′(f⁻¹(x))]³. Since f″ > 0 and f′ > 0,
    the numerator is negative and the denominator is positive, so (f⁻¹)″ < 0.)

    So the concavity swap IS a general consequence of inversion for
    increasing functions and eˣ (concave up, increasing) gives ln x
    (concave down, increasing).

  THE DERIVATIVE RELATION:

    Using the inverse-function derivative formula:

      (f⁻¹)′(x) = 1 / f′(f⁻¹(x)).

    For f = eˣ, f′ = eˣ, so:

      (ln)′(x) = 1 / e^(ln x) = 1 / x.

    This recovers the familiar derivative d/dx(ln x) = 1/x directly from
    the inverse relationship without needing the limit-definition
    derivation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. BEHAVIOUR AS x BECOMES VERY LARGE SLOW GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

As x → ∞:

  lim(x→∞) ln x = ∞.

  The graph continues to rise without bound but *extremely slowly*.

  NUMERICAL ILLUSTRATION:

    ln 10       ≈ 2.30.
    ln 100      ≈ 4.61.
    ln 1000     ≈ 6.91.
    ln 10⁶      ≈ 13.82.
    ln 10⁹      ≈ 20.72.
    ln 10⁶⁰     ≈ 138.16.

    Even x = 10⁶⁰ (a 1 followed by 60 zeros) gives ln x only about 138.
    The logarithm compresses enormous ranges of x into modest ranges of y.

  LOGARITHMIC SCALES:

    This is exactly why logarithmic scales are used for data spanning many
    orders of magnitude:

      • Earthquake magnitude (Richter scale each whole number is ×10 in
        amplitude).
      • Sound intensity (decibels each 10 dB is ×10 in intensity).
      • pH scale (each unit is ×10 in H⁺ concentration).
      • Star brightness (magnitudes).
      • Information theory (bits, nats).

    The "smallness" of ln x for huge x is the *feature*, not a defect.

  COMPARISON WITH POLYNOMIALS AND EXPONENTIALS:

    For any p > 0:

      lim(x→∞) (ln x) / x^p = 0.

    For example:
      lim(x→∞) ln x / x = 0.
      lim(x→∞) ln x / √x = 0.
      lim(x→∞) ln x / x^(0.0001) = 0.

    The logarithm is beaten by *any* positive power of x. This is the
    logarithm's position in the growth-rate hierarchy:

      logarithms ≪ polynomial (any degree > 0) ≪ exponentials ≪ factorials.

  VISUAL CONSEQUENCE:

    On any graph that shows both axes on a linear scale, ln x will appear
    to flatten against the x-axis it looks "almost horizontal" for large x,
    even though it never actually stops increasing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. BEHAVIOUR AS x APPROACHES ZERO FROM THE RIGHT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

As x → 0⁺:

  lim(x→0⁺) ln x = −∞.

  The graph falls without bound as x approaches 0 from the right.

  NUMERICAL ILLUSTRATION:

    ln 0.1   ≈ −2.30.
    ln 0.01  ≈ −4.61.
    ln 0.001 ≈ −6.91.
    ln 10⁻⁶  ≈ −13.82.
    ln 10⁻⁶⁰ ≈ −138.16.

    Small x gives large negative y the graph descends steeply near the
    y-axis.

  RATE OF DESCENT:

    The derivative f′(x) = 1/x becomes arbitrarily large as x → 0⁺.
    So the graph becomes nearly vertical near the y-axis (steep slope).
    This is what "vertical asymptote" means visually: the tangent lines
    become steeper and steeper, tending toward vertical.

  CONVERSE OF THE LARGE-x CASE:

    Just as ln x "compresses" huge x-values into modest y-values, it
    "amplifies" tiny x-values into hugely negative y-values. Halving x
    from x = 1 to x = 1/2 subtracts ln 2 ≈ 0.693 from y. Halving again
    subtracts another ln 2. So the graph's distance from y = 0 grows
    linearly in the *number of halvings*.

  THE DUAL WITH eˣ:

    As x → −∞ on eˣ, the graph approaches y = 0 from above (never touching).
    Reflecting across y = x gives: as y → −∞ on ln x, the graph approaches
    x = 0 from the right (never touching).

    These are the same statement, viewed in two coordinate systems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE COMPLETE SHAPE PUTTING IT ALL TOGETHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Synthesising §§2–10, the graph of y = ln x has the following full profile:

  ON THE LEFT END (x → 0⁺):

    y → −∞ steeply. The graph hugs the y-axis, becoming almost vertical
    (slope 1/x → ∞). It never touches the y-axis.

  THROUGH THE MIDDLE (0 < x < 1):

    y is negative, rising from −∞ to 0. The graph is concave down
    (slope decreasing) but always positive slope.

  AT x = 1:

    y = 0. This is the x-intercept (1, 0). The slope is exactly 1 here,
    so the tangent line at (1, 0) is y = x − 1 (45° angle).

  PAST x = 1 (x > 1):

    y is positive and continues to rise. The slope 1/x is now less than 1
    and keeps decreasing. The graph is concave down flattening out.

  ON THE RIGHT END (x → ∞):

    y → ∞ slowly. The graph appears almost horizontal on linear axes,
    despite never ceasing to rise.

  THE TANGENT LINE AT (1, 0):

    f′(1) = 1/1 = 1.
    Tangent line: y − 0 = 1 · (x − 1) → y = x − 1.

    Since ln x is concave down, the tangent at (1, 0) lies *above* the graph
    for x ≠ 1. So:

      ln x ≤ x − 1   for all x > 0,

    with equality at x = 1. This is a famous and useful inequality.

  THE LINEARISATION AT x = 1:

    Near x = 1, ln x ≈ x − 1. This is the first-order Taylor approximation
    and is the basis for the small-change approximation: for x = 1 + h with
    small h,

      ln(1 + h) ≈ h.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SKETCHING THE GRAPH THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To sketch y = ln x accurately:

  Step 1 Plot the anchor points.
    (1/e², −2) ≈ (0.135, −2).
    (1/e, −1)  ≈ (0.368, −1).
    (1, 0).
    (e, 1)     ≈ (2.718, 1).
    (e², 2)    ≈ (7.389, 2).
    (e³, 3)    ≈ (20.086, 3).

  Step 2 Draw the vertical asymptote.
    The line x = 0 (the y-axis). Note: the graph approaches but never
    touches it.

  Step 3 Note that there is no horizontal asymptote.
    The graph rises without bound.

  Step 4 Mark the x-intercept at (1, 0).
    And note there is no y-intercept.

  Step 5 Indicate the increasing behaviour.
    f′(x) = 1/x > 0 everywhere. The graph rises from left to right.

  Step 6 Indicate the concave-down shape.
    f″(x) = −1/x² < 0 everywhere. The graph arches downward. Near x = 0⁺,
    the slope is steep (approaching +∞); near x → ∞, the slope approaches 0.

  Step 7 Draw the curve through the anchor points, respecting the
           asymptote and the concavity.

  THE FINAL PICTURE:

    A curve that comes up from far below on the left (hugging the y-axis),
    steeply rises through (1/e², −2), (1/e, −1), crosses the x-axis at
    (1, 0), continues through (e, 1), (e², 2), (e³, 3), and keeps rising
    ever more slowly toward the right. It is concave down throughout.

  CHECK ON A GRAPHING CALCULATOR:

    On a standard window (say x from −1 to 10, y from −3 to 3), ln x:
      • Has a vertical asymptote you can "see" at the left (the curve dives).
      • Crosses the x-axis at 1.
      • Passes through (e, 1) ≈ (2.718, 1).
      • Is barely above 2 at x ≈ 7.4 (e²).
      • Appears to flatten out but it does keep rising.

    On a very wide window (x up to 100, y up to 5), the graph still rises
    to about y ≈ 4.6 at x = 100. On a still wider window (x up to 10⁶, y
    up to 15), the graph is only at y ≈ 13.8 visibly "almost horizontal"
    but still increasing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. IMPORTANT INEQUALITIES AND BOUNDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several inequalities involving ln x are frequently used in analysis.

  THE FUNDAMENTAL INEQUALITY:

    ln x ≤ x − 1   for all x > 0,  with equality iff x = 1.

    This is the tangent-line inequality at (1, 0) concavity down implies
    that the graph lies below its tangent line. It is the source of many
    bounds in analysis.

  REFINEMENT NEAR x = 1:

    For x > 0 with x ≠ 1:

      ln x < x − 1.

    And for small |h| with 1 + h > 0:

      ln(1 + h) ≈ h − h²/2 + h³/3 − ...   (Taylor series).

  THE LOGARITHMIC BOUNDS:

    For x > 0:

      x / (1 + x) ≤ ln(1 + x) ≤ x.

    This pair of inequalities (for x > −1) is used to prove limits involving
    logarithms, such as lim(x→0) ln(1 + x)/x = 1.

  THE LOGARITHMIC GROWTH RATE:

    For every ε > 0,  ln x < x^ε for all sufficiently large x.

    In other words, ln x grows slower than *any* positive power of x.
    This is the precise statement of the "ln x is slow" observation.

  THE CONVERSE (for small x):

    For every ε > 0,  |ln x| < x^(−ε) for all sufficiently small positive x.

    In other words, ln x blows up to −∞ slower than 1/x^ε. The vertical
    asymptote is "slow" compared to, say, 1/x or 1/x².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONNECTIONS TO OTHER CALCULUS TOPICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of ln x connects to many other parts of calculus:

  LIMITS:

    lim(x→0⁺) ln x = −∞    (the vertical asymptote).
    lim(x→∞) ln x = ∞      (the unbounded slow growth).
    lim(x→0⁺) x ln x = 0   (a "0 · ∞" indeterminate form resolved via
                            the graph: x shrinks faster than ln x grows).
    lim(x→∞) (ln x)/x = 0  (the "slow growth" limit).

  DERIVATIVES:

    d/dx (ln x) = 1/x     (the fundamental derivative).
    d/dx (ln u) = u′/u    (Chain Rule with ln).

  INTEGRALS:

    ∫ (1/x) dx = ln|x| + C  (ln as the antiderivative of 1/x).
    ∫ ln x dx = x ln x − x + C  (integration by parts).

  INVERSE FUNCTIONS:

    ln x is the inverse of eˣ. Its graph is the reflection of eˣ across y = x.

  LOGARITHMIC DIFFERENTIATION:

    For complicated products and quotients, differentiate ln of both sides:

      ln y = ln(f(x)) → (ln y)′ = f′(x)/f(x) → y′ = y · f′(x)/f(x).

  L'HÔPITAL'S RULE:

    Many indeterminate forms involving ln x are resolved by L'Hôpital, using
    the fact that d/dx(ln x) = 1/x.

  TAYLOR SERIES:

    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ...   (for |x| < 1).

    This series converges to ln(1 + x) on the interval (−1, 1] (with
    alternating behaviour at the endpoint x = 1, giving ln 2 = 1 − 1/2 +
    1/3 − 1/4 + ...).

  GROWTH-RATE HIERARCHY:

    At infinity: ln x ≪ x^p ≪ eˣ ≪ x! for any p > 0.

    The graph's "slow rise" is the visual signature of the slowest function
    in this hierarchy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Assuming the domain is all real numbers.
    ln x is only defined for x > 0. ln 0 and ln(negative) are undefined in
    the real number system. The graph exists only in the right half-plane.

  Mistake 2: Assuming there is a y-intercept.
    Since x = 0 is not in the domain, there is no y-intercept. Only the
    x-intercept (1, 0).

  Mistake 3: Confusing the vertical asymptote at x = 0 with a "boundary
              the graph cannot approach."
    The graph approaches x = 0 asymptotically (as x → 0⁺, ln x → −∞). It
    never touches it because x = 0 is not in the domain but it gets
    arbitrarily close. The asymptote is the boundary of the domain, not a
    barrier in the graph's interior.

  Mistake 4: Assuming ln x has a horizontal asymptote.
    The range is all of ℝ, so there is no horizontal asymptote. ln x → ∞
    as x → ∞ (slowly, but without bound).

  Mistake 5: Believing "ln x is decreasing for x < 1."
    The *values* of ln x are negative for 0 < x < 1, but the function is
    increasing throughout its domain. Negative values ≠ decreasing function.
    The graph rises from very negative to zero as x goes from 0⁺ to 1.

  Mistake 6: Assuming the tangent at (1, 0) has slope 0.
    The tangent at (1, 0) has slope 1 (since f′(1) = 1/1 = 1). The
    tangent line is y = x − 1, not y = 0. It is *not* horizontal.

  Mistake 7: Assuming ln x is concave up.
    f″(x) = −1/x² < 0 everywhere on the domain. The graph is concave down
    throughout. (Some students confuse "increasing" with "concave up"
    these are independent properties.)

  Mistake 8: Assuming the inverse of eˣ flips concavity.
    The concavity *does* flip (concave up → concave down), but this is not
    a general reflection rule it is a theorem about inverses of increasing
    concave-up functions. The graph's reflection across y = x preserves
    "which side of the curve" but the second derivative changes sign
    because of the inverse-function formula.

  Mistake 9: Sketching the graph as a straight line or close to linear.
    The graph is strictly concave down it curves, not a straight line.
    Between (1, 0) and (e, 1), the graph is a slight downward curve; it
    does not look like a straight segment.

  Mistake 10: Confusing ln x with log x.
    In calculus, "ln x" means logarithm base e. "log x" can mean base 10
    (in some countries) or base e (in some others). Always use "ln" for
    the natural logarithm in a calculus context.

  Mistake 11: Assuming the reflection across y = x maps the graph to itself.
    The graph of ln x is the reflection of eˣ, not of itself. ln x is not
    symmetric about y = x (only self-inverse functions are).

  Mistake 12: Forgetting that the logarithm is the antiderivative of 1/x.
    The derivative of ln x is 1/x, so by FTC, ln x = ∫₁ˣ (1/t) dt. This is
    the *definition* of the natural logarithm used in many rigorous
    treatments, and it explains both the domain (t > 0) and the value at
    x = 1 (the integral has zero width).

  Mistake 13: Overlooking the "slow growth" for large x.
    The graph appears nearly flat on linear axes at large x, but it is
    *not* actually asymptotically horizontal. It keeps rising just very
    slowly. The derivative 1/x is positive for all x > 0.

  Mistake 14: Misreading the asymptote's "side."
    The vertical asymptote x = 0 has the graph approaching from the RIGHT
    (x → 0⁺). There is no graph to the left of the y-axis (domain excludes
    x ≤ 0). The asymmetry is essential the graph does not exist on the
    left.

  Mistake 15: Assuming the tangent-line inequality at (1, 0) is equality.
    ln x ≤ x − 1 with equality ONLY at x = 1. The inequality is strict
    for all other x > 0. This is a common oversight in proofs using the
    inequality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FUNCTION:              y = ln x.

  DOMAIN:                x > 0   (0, ∞).
  RANGE:                 all real numbers   (−∞, ∞).

  KEY POINTS:
    (1/e², −2)  ≈ (0.135, −2).
    (1/e, −1)   ≈ (0.368, −1).
    (1, 0)      x-intercept.
    (e, 1)      ≈ (2.718, 1).
    (e², 2)     ≈ (7.389, 2).
    (e³, 3)     ≈ (20.086, 3).

  INTERCEPTS:
    x-intercept: (1, 0).
    y-intercept: none (x = 0 is not in domain).

  ASYMPTOTES:
    Vertical:   x = 0       (ln x → −∞ as x → 0⁺).
    Horizontal: none        (ln x → ∞ as x → ∞, without bound).

  DERIVATIVES:
    f′(x) = 1/x            (> 0 on domain → always increasing).
    f″(x) = −1/x²          (< 0 on domain → always concave down).
    No inflection points (f″ never zero on domain).

  LIMITS:
    lim(x→0⁺) ln x = −∞.
    lim(x→∞) ln x = ∞.
    lim(x→0⁺) x ln x = 0.
    lim(x→∞) (ln x)/x = 0.
    lim(x→∞) (ln x)/x^p = 0   for any p > 0.

  INVERSE:
    y = eˣ  (reflection across y = x).
    ln(eˣ) = x  and  e^(ln x) = x.

  TANGENT AT (1, 0):
    Slope = 1.
    Tangent line: y = x − 1.
    Inequality: ln x ≤ x − 1, equality iff x = 1.

  LINEARISATION NEAR x = 1:
    ln(1 + h) ≈ h  for small h.

  TAYLOR SERIES:
    ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ...   (|x| < 1).

  GROWTH RATE:
    ln x ≪ x^p ≪ eˣ ≪ x!   as x → ∞, for any p > 0.

  THE "TWO ENDS" BEHAVIOUR:
    Left:  x → 0⁺  →  y → −∞  (steep, hugging the y-axis).
    Right: x → ∞   →  y → +∞  (slow, nearly flat on linear axes).

  SKETCHING STEPS:
    1. Anchor points at x = 1/e², 1/e, 1, e, e², e³.
    2. Vertical asymptote x = 0.
    3. x-intercept (1, 0), no y-intercept.
    4. Always increasing, always concave down.
    5. Slope 1 at (1, 0), tangent y = x − 1.
    6. Steep at left end, slowly flattening toward right end.

  CONNECTIONS:
    ln and eˣ are inverses.
    d/dx(ln x) = 1/x; ∫ (1/x) dx = ln|x| + C.
    Logarithmic differentiation.
    L'Hôpital's rule (many ln-based limits).
    Growth-rate hierarchy (ln is the slowest).
    Logarithmic scales (pH, dB, Richter) reflect the "small y for huge x"
      feature.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The graph of y = ln x is the reflection of y = eˣ across the line y = x.
  It lives only on the right half-plane (x > 0), rises from −∞ at the
  vertical asymptote x = 0, crosses the x-axis at (1, 0), and continues to
  rise without bound as x → ∞ but extremely slowly while remaining
  always increasing and always concave down.

The five operational truths:

  1. The graph is the reflection of eˣ across y = x.
       Every feature of ln x has a counterpart on eˣ: the horizontal
       asymptote y = 0 becomes the vertical asymptote x = 0; the y-intercept
       (0, 1) becomes the x-intercept (1, 0); the concave-up shape becomes
       concave down; the increasing behaviour is preserved. Understanding
       one graph is understanding the other.

  2. The domain is (0, ∞) and the range is all real numbers.
       The two constraints (x > 0, no restriction on y) are equivalent to
       "eʸ is always positive" and "eʸ covers all positive values." The
       graph exists only to the right of the y-axis, and its y-values span
       the entire real line.

  3. The vertical asymptote is at x = 0.
       As x → 0⁺, ln x → −∞. The graph approaches the y-axis from the
       right, becoming almost vertical. There is no horizontal asymptote
       the function grows without bound as x → ∞.

  4. The graph is strictly increasing and strictly concave down.
       f′(x) = 1/x > 0 for all x > 0 → increasing.
       f″(x) = −1/x² < 0 for all x > 0 → concave down.
       No inflection points. The slope starts at +∞ (near x = 0⁺), passes
       through 1 at (1, 0), and approaches 0 as x → ∞.

  5. The growth is extremely slow at large x.
       For any p > 0, ln x / x^p → 0 as x → ∞. The graph rises without
       bound, but so slowly that on linear axes it looks nearly horizontal.
       This is why logarithmic scales (pH, dB, Richter) are used to represent
       phenomena that span many orders of magnitude.

The connection to the rest of calculus:

  The graph of ln x is the visual anchor for the entire logarithmic
  calculus:

    • Derivatives: d/dx(ln x) = 1/x, d/dx(ln u) = u′/u the Chain Rule
      applied to logarithms.
    • Integrals: ∫ (1/x) dx = ln|x| + C the logarithm as the natural
      antiderivative of the reciprocal.
    • Limits: many limits involving ln x are resolved by relating ln x's
      slow growth to the faster growth of polynomials or exponentials.
    • Differential equations: the solution of y′ = y/x is ln|y| = ln|x| + C,
      giving y = Cx the logarithm appears whenever the growth rate is
      proportional to the current value.
    • Series: ln(1 + x) = Σ (−1)^(n+1) xⁿ/n for |x| < 1.
    • Probability and statistics: ln x appears in log-normal distributions,
      maximum-likelihood estimators, and entropy.
    • Information theory: the nat (base-e unit of information) is defined
      via ln.

  The single most important formula:
    f′(x) = 1/x,   with f(x) = ln x.

  The single most important idea:
    The graph of ln x is the mirror image of eˣ across y = x. Everything
    about the graph its domain, range, asymptote, intercept, increasing
    behaviour, concavity, and "slow growth" is a consequence of this
    inversion and of the defining property d/dx(eˣ) = eˣ. Understanding
    the reflection gives the graph; understanding the derivative gives
    the shape; understanding the asymptote gives the behaviour at both
    ends.
  `,
  examples: [
    "ln(1) = 0 → graph passes through (1, 0) the x-intercept",
    "ln(e) = 1 → graph passes through (e, 1) ≈ (2.718, 1)",
    "ln(e²) = 2 → graph passes through (e², 2) ≈ (7.389, 2)",
    "ln(1/e) = −1 → graph passes through (1/e, −1) ≈ (0.368, −1)",
    "ln(1/e²) = −2 → graph passes through (1/e², −2) ≈ (0.135, −2)",
    "Domain: x > 0; Range: (−∞, ∞)",
    "No y-intercept (x = 0 is not in domain)",
    "Vertical asymptote at x = 0: lim(x→0⁺) ln x = −∞",
    "No horizontal asymptote: lim(x→∞) ln x = ∞",
    "First derivative: f′(x) = 1/x > 0 → always increasing",
    "Second derivative: f″(x) = −1/x² < 0 → always concave down",
    "No inflection points (f″ ≠ 0 on domain)",
    "Tangent line at (1, 0): slope 1, equation y = x − 1",
    "Inequality: ln x ≤ x − 1 for all x > 0, equality iff x = 1",
    "Linearisation near x = 1: ln(1 + h) ≈ h for small h",
    "Slow growth: ln(10) ≈ 2.30, ln(100) ≈ 4.61, ln(1000) ≈ 6.91, ln(10⁶) ≈ 13.82, ln(10⁹) ≈ 20.72",
    "Limiting behaviour: ln x → −∞ as x → 0⁺; ln x → ∞ as x → ∞",
    "lim(x→∞) (ln x)/x^p = 0 for any p > 0 (logarithm loses to any power)",
    "lim(x→0⁺) x ln x = 0 (0 · ∞ indeterminate form resolved)",
    "Inverse relationship: y = ln x is the reflection of y = eˣ across y = x",
    "Inverse identities: ln(eˣ) = x and e^(ln x) = x",
    "Key swap: (0, 1) on eˣ ↔ (1, 0) on ln x; (1, e) on eˣ ↔ (e, 1) on ln x",
    "Asymptote swap: y = 0 horizontal on eˣ ↔ x = 0 vertical on ln x",
    "Concavity swap: eˣ is concave up; its inverse ln x is concave down",
    "Derivative via inverse formula: (ln x)′ = 1/e^(ln x) = 1/x",
    "Taylor series: ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... for |x| < 1",
    "Logarithmic scale: pH, dB, Richter all use ln's compression of huge ranges",
    "Growth-rate hierarchy: ln x ≪ x^p ≪ eˣ ≪ x! as x → ∞",
    "Sketching: plot anchors at (1/e², −2), (1/e, −1), (1, 0), (e, 1), (e², 2), (e³, 3); draw vertical asymptote x = 0; curve concave down",
    "Common error: assuming domain is all reals no, x > 0 only",
    "Common error: assuming there is a y-intercept no, x = 0 is undefined",
    "Common error: assuming horizontal asymptote no, range is all reals",
    "Common error: assuming ln x is decreasing for x < 1 no, it is increasing (values are negative but rising toward 0)",
    "Common error: assuming tangent at (1, 0) is horizontal no, slope is 1",
    "Common error: assuming ln x is concave up no, concave down throughout",
    "Common error: sketching ln x as a straight line no, it is strictly concave down",
    "Common error: forgetting the tangent-line inequality ln x ≤ x − 1 equality only at x = 1",
    "Common error: confusing ln x with log x (base-10) in calculus, ln means base e",
  ],
};

export default topic;