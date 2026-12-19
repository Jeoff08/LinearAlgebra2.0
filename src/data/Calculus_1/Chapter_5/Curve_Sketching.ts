// filename: curve-sketching.ts

const topic = {
  id: "curve-sketching",
  title: "Curve Sketching",
  summary:
    "The process of analyzing a function mathematically using its domain, intercepts, symmetry, limits, asymptotes, continuity, critical points, increasing/decreasing behaviour, relative extrema, concavity, and inflection points to produce an accurate sketch of its graph. Curve sketching is the culmination of differential calculus: the first derivative f'(x) supplies direction (f' > 0 increasing, f' < 0 decreasing) and locates critical points (f' = 0 or f' DNE), which are candidates for relative extrema; the second derivative f''(x) supplies curvature (f'' > 0 concave up, f'' < 0 concave down) and locates inflection points (where f'' changes sign). Combining the two derivatives yields a complete sign table four possible combinations of direction and curvature on each interval that determines the exact shape of the graph. The complete algorithm is: domain, intercepts, symmetry, limits and asymptotes (vertical, horizontal, and possibly slant), first-derivative analysis, second-derivative analysis, end behaviour, then sketch. This treatment develops each step in detail, a full curve-sketching table, a complete worked example on a cubic, rational-function and trigonometric examples, the connection to the Second Derivative Test, the role of end behaviour, the fourteen common mistakes that produce wrong sketches, and the big-picture synthesis of all differential-calculus topics that curve sketching represents.",
  details: `
Curve sketching is the synthesis of differential calculus. Every technique you have built limits, continuity, the first derivative, the second derivative, critical points, concavity, the First and Second Derivative Tests, asymptotes comes together here to answer a single, concrete question: what does the graph of this function actually look like? Not approximately, from a handful of plotted points, but completely, from the analytical structure of the function itself.

The one-sentence idea:

  Curve sketching is the analytical reconstruction of a function's graph
  from its domain, asymptotes, first derivative (direction), and second
  derivative (curvature), combined into a complete picture.

The one-formula summary:

  THE TWO DERIVATIVES:

    f'(x) governs DIRECTION:
      f'(x) > 0  ⇒  increasing.
      f'(x) < 0  ⇒  decreasing.
      f'(x) = 0 or DNE  ⇒  critical point (candidate for extremum).

    f''(x) governs CURVATURE:
      f''(x) > 0  ⇒  concave up (cup-shaped).
      f''(x) < 0  ⇒  concave down (cap-shaped).
      f''(x) = 0 or DNE with sign change  ⇒  inflection point (candidate).

  THE FOUR SHAPE COMBINATIONS:

    f' > 0, f'' > 0:  increasing and concave up.
    f' > 0, f'' < 0:  increasing and concave down.
    f' < 0, f'' > 0:  decreasing and concave up.
    f' < 0, f'' < 0:  decreasing and concave down.

  THE COMPLETE ALGORITHM:

    1. Domain.
    2. Intercepts (x and y).
    3. Symmetry (even / odd / neither).
    4. Limits and asymptotes (vertical, horizontal, slant).
    5. First derivative: critical points, increase/decrease, extrema.
    6. Second derivative: concavity, inflection points.
    7. End behaviour.
    8. Curve analysis table.
    9. Sketch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Curve sketching answers the question: what is the complete shape of this function's graph, and why?

  WHY PLOTTING POINTS IS NOT ENOUGH:

    Given f(x) = x³ − 3x² − 9x + 5, you could plug in x = 0, 1, 2, 3,
    and plot the points. But the points tell you almost nothing about:

      • Where the function increases or decreases.
      • Where it reaches its highest and lowest points (relative extrema).
      • How it bends (concavity).
      • Where its curvature changes (inflection points).
      • What it does at the far ends (end behaviour, asymptotes).

    A graph drawn from five plotted points may miss the peak and valley
    entirely, may show the wrong curvature, or may fail to show a vertical
    asymptote that the graph never crosses.

  WHY CALCULUS FIXES THIS:

    The derivative f' tells you WHERE the function goes (direction). The
    second derivative f'' tells you HOW it bends (curvature). Combined with
    the domain, intercepts, and asymptotes, these give a complete
    qualitative description of the graph enough to sketch it accurately
    without plotting a single extra point beyond the key features.

  THE CENTRAL STRUCTURE:

    Curve sketching is not a single technique but an organized synthesis
    of many techniques. Each step contributes a distinct piece of
    information:

      • Domain: where the graph exists.
      • Intercepts: anchor points.
      • Symmetry: exploits reflection to halve the work.
      • Limits: behaviour at boundaries.
      • Asymptotes: lines the graph approaches but never crosses.
      • First derivative: direction + extrema.
      • Second derivative: curvature + inflection points.
      • End behaviour: far-left and far-right.
      • Sketch: combine all of the above.

  WHAT IT IS AND IS NOT:

    • It IS an analytical derivation of the graph's structure.
    • It IS a synthesis of every differential-calculus topic.
    • It is NOT a numerical exercise in plotting many points.
    • It is NOT optional to check the hypotheses (e.g., continuity)
      the derivative-based conclusions require differentiability.

  WHY IT MATTERS BEYOND CALCULUS:

    In physics, engineering, economics, biology, and data science,
    understanding the shape of a function is often more important than
    computing particular values. Is the growth accelerating or
    decelerating? Where does the rate of change peak? Where is the
    function discontinuous? Curve sketching gives the qualitative
    answers, driven by the analytical power of the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE COMPLETE CURVE-SKETCHING PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The complete procedure has nine steps. Each is essential; each contributes distinct information. Skipping a step risks an incomplete or wrong sketch.

  THE NINE STEPS:

    Step 1 DOMAIN.
      Where is f defined? This sets the boundaries for everything that
      follows.

    Step 2 INTERCEPTS.
      The y-intercept (0, f(0)); the x-intercepts (where f(x) = 0).

    Step 3 SYMMETRY.
      Is f even [f(−x) = f(x)], odd [f(−x) = −f(x)], or neither? Even
      functions are symmetric about the y-axis; odd functions about the
      origin.

    Step 4 LIMITS AND ASYMPTOTES.
      Vertical asymptotes (where f → ±∞). Horizontal asymptotes (where
      f → L as x → ±∞). Possibly slant asymptotes (for rational functions
      where deg(numerator) = deg(denominator) + 1).

    Step 5 FIRST DERIVATIVE.
      Compute f'. Find critical numbers (f' = 0 or f' DNE). Determine
      intervals of increase and decrease. Identify relative extrema (via
      the First Derivative Test or Second Derivative Test).

    Step 6 SECOND DERIVATIVE.
      Compute f''. Find candidate inflection points (f'' = 0 or f'' DNE
      with f defined). Determine intervals of concavity. Identify
      inflection points (where f'' changes sign).

    Step 7 END BEHAVIOUR.
      What is lim(x→−∞) f(x) and lim(x→∞) f(x)? For polynomials this is
      determined by the leading term; for rational functions by the
      horizontal asymptote.

    Step 8 CURVE ANALYSIS TABLE.
      Combine the first- and second-derivative information into a single
      table showing sign of f' and f'' on each interval, with the
      corresponding shape.

    Step 9 SKETCH.
      Plot the key points (intercepts, extrema, inflection points) and
      draw the curve consistent with all the above.

  A NOTE ON ORDER:

    Steps 1–4 (domain, intercepts, symmetry, asymptotes) are "static"
    information about f itself. Steps 5–6 (derivatives) are "dynamic"
    information about how f changes. Doing the static steps first often
    simplifies the dynamic ones (e.g., if f is odd, you only need to
    analyze the positive half).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. STEP 1 DOMAIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain is the set of all x-values for which f is defined. It is the most fundamental constraint on the graph.

  COMMON DOMAIN RULES:

    • Polynomials: domain is all of ℝ.
    • Rational functions: exclude x where the denominator is zero.
    • Even roots (√x, x^(1/4), etc.): the radicand must be ≥ 0.
    • Odd roots: domain is all of ℝ.
    • Logarithms (ln x, log_b x): the argument must be > 0.
    • Tangent, secant: exclude where cosine is zero.
    • Cotangent, cosecant: exclude where sine is zero.
    • Inverse trig functions: restricted domains.

  THE DOMAIN SETS THE BOUNDARIES:

    • Points excluded from the domain are candidates for vertical
      asymptotes (if the function blows up there) or for holes (if the
      limit is finite).
    • The endpoints of the domain (if any) are where the graph stops.
    • The intervals between excluded points are where you will analyze
      the derivatives.

  EXAMPLE: f(x) = 1/(x − 2).

    Denominator is zero at x = 2. So the domain is:

      (−∞, 2) ∪ (2, ∞).

    This immediately tells you: (i) there is no graph at x = 2, and
    (ii) x = 2 is a candidate for a vertical asymptote.

  EXAMPLE: f(x) = √(4 − x²).

    The radicand 4 − x² ≥ 0 ⇒ x² ≤ 4 ⇒ −2 ≤ x ≤ 2. Domain: [−2, 2].

    The domain here is closed and bounded, so the endpoints ±2 are part
    of the graph (where the derivative becomes infinite vertical
    tangents).

  WHY THE DOMAIN COMES FIRST:

    Every subsequent step (intercepts, derivatives, asymptotes) is
    computed on the domain. Knowing the domain before differentiating
    prevents errors like analyzing a derivative at a point where f is
    undefined, or claiming an asymptote at a point where f is actually
    continuous.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. STEP 2 INTERCEPTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Intercepts are points where the graph crosses the axes. They provide fixed anchor points that the sketch must pass through.

  THE y-INTERCEPT:

    Set x = 0 and evaluate f(0). The point is (0, f(0)).

    For f(x) = x³ − 3x² − 9x + 5:

      f(0) = 5 ⇒ y-intercept is (0, 5).

  THE x-INTERCEPTS (ROOTS OR ZEROS):

    Set f(x) = 0 and solve for x. Each solution a gives the point (a, 0).

    For f(x) = x³ − 3x² − 9x + 5:

      x³ − 3x² − 9x + 5 = 0.

    This cubic has no simple rational roots, so the x-intercepts must be
    found numerically (approximately x ≈ 0.479, x ≈ −2.216, and
    x ≈ 4.737, or similar depending on the exact factoring).

  IMPORTANT DISTINCTIONS:

    • An x-intercept can be a CROSSING (the graph goes from positive to
      negative, or vice versa) or a TOUCHING (the graph touches the axis
      and turns back). The multiplicity of the root determines which:

        Odd multiplicity: crossing.
        Even multiplicity: touching.

    • An x-intercept at x = a with odd multiplicity will also be a
      critical point if the tangent is horizontal there (f'(a) = 0); if
      the derivative is nonzero at the crossing, the graph crosses
      transversally.

  WHY INTERCEPTS MATTER:

    They anchor the sketch: the curve must pass through these points.
    Without knowing them, the sketch is speculative even after all the
    derivative analysis. The intercepts also help in identifying which
    "branch" of the graph is which when there are asymptotes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. STEP 3 SYMMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Symmetry is a powerful simplification: if you know one half of the graph, symmetry gives you the other half for free.

  EVEN FUNCTION:

    f is even if f(−x) = f(x) for all x in the domain.

    Geometric meaning: the graph is symmetric about the y-axis. The left
    half is the mirror image of the right half.

    Examples:
      f(x) = x²: f(−x) = (−x)² = x² = f(x). Even.
      f(x) = cos x: f(−x) = cos(−x) = cos x = f(x). Even.
      f(x) = |x|: f(−x) = |−x| = |x| = f(x). Even.

  ODD FUNCTION:

    f is odd if f(−x) = −f(x) for all x in the domain.

    Geometric meaning: the graph is symmetric about the origin (a 180°
    rotation about the origin leaves the graph unchanged). Equivalently,
    reflecting through the origin maps the graph to itself.

    Examples:
      f(x) = x³: f(−x) = (−x)³ = −x³ = −f(x). Odd.
      f(x) = sin x: f(−x) = sin(−x) = −sin x = −f(x). Odd.
      f(x) = x: f(−x) = −x = −f(x). Odd.

  NEITHER:

    If f(−x) equals neither f(x) nor −f(x), the function has no symmetry.

    Examples:
      f(x) = x² + x: neither even nor odd.
      f(x) = e^x: neither even nor odd.

  HOW TO USE SYMMETRY:

    If f is even: analyze f on [0, ∞) and reflect across the y-axis.

    If f is odd: analyze f on [0, ∞) and rotate 180° about the origin
    to get the left half.

    This reduces the work by half. For an odd function, critical points
    and inflection points on the positive side correspond to mirrored
    points on the negative side.

  CONNECTION TO DERIVATIVES:

    • If f is even, f' is odd and f'' is even. So the critical points
      and inflection points of an even function are symmetric about the
      y-axis, and the second derivative repeats itself.

    • If f is odd, f' is even and f'' is odd. So critical points and
      inflection points come in pairs symmetric about the origin, and
      the second derivative has opposite signs on the two sides.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. STEP 4 LIMITS AND ASYMPTOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Asymptotes describe the behaviour of the graph at the boundaries of its domain and at infinity.

  VERTICAL ASYMPTOTES:

    A line x = a is a vertical asymptote if lim(x→a⁻) f(x) = ±∞ or
    lim(x→a⁺) f(x) = ±∞.

    For rational functions, vertical asymptotes occur at the zeros of the
    denominator that do not cancel with the numerator.

    Example: f(x) = 1/(x − 2) has a vertical asymptote at x = 2, because
    as x → 2, the denominator → 0 while the numerator → 1 (nonzero).

  HORIZONTAL ASYMPTOTES:

    A line y = L is a horizontal asymptote if lim(x→∞) f(x) = L or
    lim(x→−∞) f(x) = L.

    For rational functions, horizontal asymptotes are determined by the
    degrees of numerator and denominator:

      • deg(numerator) < deg(denominator): y = 0 is the horizontal
        asymptote.
      • deg(numerator) = deg(denominator): y = (leading coefficient of
        numerator)/(leading coefficient of denominator) is the horizontal
        asymptote.
      • deg(numerator) > deg(denominator): no horizontal asymptote (the
        function diverges as x → ±∞, possibly with a slant asymptote).

  SLANT (OBLIQUE) ASYMPTOTES:

    If deg(numerator) = deg(denominator) + 1, the function has a slant
    asymptote y = mx + b, found by polynomial long division.

    Example: f(x) = (x² + 1)/(x) = x + 1/x has a slant asymptote y = x
    (the linear part after division).

  END BEHAVIOUR (POLYNOMIALS):

    For polynomials, the end behaviour is determined by the leading term:

      • Even degree, positive leading coefficient: f → +∞ at both ends.
      • Even degree, negative leading coefficient: f → −∞ at both ends.
      • Odd degree, positive leading coefficient: f → −∞ as x → −∞,
        f → +∞ as x → +∞.
      • Odd degree, negative leading coefficient: f → +∞ as x → −∞,
        f → −∞ as x → +∞.

  WHY ASYMPTOTES MATTER IN THE SKETCH:

    A vertical asymptote divides the graph into separate branches. The
    curve approaches the asymptote without crossing it, so its behaviour
    on each side of the asymptote is qualitatively distinct.

    A horizontal asymptote describes where the graph "levels off" as
    x → ±∞. It constrains the far-left and far-right behaviour of the
    sketch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. STEP 5 THE FIRST DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first derivative gives the direction of the graph and locates the critical points.

  COMPUTING f':

    Differentiate f once. Simplify and factor if possible (factoring
    makes it much easier to find zeros and signs).

  FINDING CRITICAL NUMBERS:

    A critical number is a point c in the DOMAIN of f where:

      • f'(c) = 0, OR
      • f'(c) does not exist.

    These are the only possible locations of relative extrema (by Fermat's
    theorem, in the interior case).

  DETERMINING INCREASING/DECREASING INTERVALS:

    The critical numbers divide the domain into intervals. On each
    interval, evaluate f' at a test point:

      • f'(test) > 0 ⇒ f is increasing on that interval.
      • f'(test) < 0 ⇒ f is decreasing on that interval.

  IDENTIFYING RELATIVE EXTREMA:

    Use the First Derivative Test (or Second Derivative Test, if f''):

      • f' changes from + to − at c: relative maximum at c.
      • f' changes from − to + at c: relative minimum at c.
      • f' does not change sign at c: neither max nor min at c (could
        be an inflection point, a plateau, or a sharp corner).

  EXAMPLE: f(x) = x³ − 3x² − 9x + 5.

    f'(x) = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).

    Critical numbers: x = 3, x = −1.

    Sign analysis of f':

      x < −1:  f' > 0 (increasing).
      −1 < x < 3:  f' < 0 (decreasing).
      x > 3:  f' > 0 (increasing).

    So f increases on (−∞, −1), decreases on (−1, 3), increases on (3, ∞).

    Relative maximum at x = −1 (f' changes + to −).
    Relative minimum at x = 3 (f' changes − to +).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. STEP 6 THE SECOND DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative gives the curvature of the graph and locates the inflection points.

  COMPUTING f'':

    Differentiate f' once more.

  FINDING CANDIDATE INFLECTION POINTS:

    Solve f''(x) = 0. Also identify points where f''(x) does not exist
    (but f is defined there). These are the candidates.

  DETERMINING CONCAVITY INTERVALS:

    The candidates divide the domain into intervals. On each interval,
    evaluate f'' at a test point:

      • f''(test) > 0 ⇒ f is concave up on that interval.
      • f''(test) < 0 ⇒ f is concave down on that interval.

  IDENTIFYING INFLECTION POINTS:

    For each candidate c, check whether the sign of f'' changes across c:

      • f'' changes sign: (c, f(c)) is an inflection point.
      • f'' does not change sign: no inflection point at c (even if
        f''(c) = 0).

  EXAMPLE: f(x) = x³ − 3x² − 9x + 5.

    f''(x) = 6x − 6 = 6(x − 1).

    Candidate: x = 1 (where f''(1) = 0).

    Sign analysis of f'':

      x < 1:  f'' < 0 (concave down).
      x > 1:  f'' > 0 (concave up).

    The sign changes across x = 1, so (1, f(1)) is an inflection point.

    f(1) = 1 − 3 − 9 + 5 = −6. Inflection point: (1, −6).

  THE SECOND DERIVATIVE TEST (FOR CRITICAL POINTS):

    At a critical point c with f'(c) = 0:

      • f''(c) > 0 ⇒ local minimum.
      • f''(c) < 0 ⇒ local maximum.
      • f''(c) = 0 ⇒ inconclusive (use the First Derivative Test).

    This test is typically faster than the First Derivative Test when
    f''(c) is easy to evaluate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. STEP 7 END BEHAVIOUR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

End behaviour describes the function's limiting behaviour as x → ±∞.

  FOR POLYNOMIALS:

    Dominated by the leading term. Examples:

      f(x) = x³ − 3x² − 9x + 5:  leading term x³ ⇒ f → −∞ as x → −∞,
        f → +∞ as x → +∞.

      f(x) = −2x⁴ + x:  leading term −2x⁴ ⇒ f → −∞ as x → ±∞.

      f(x) = x² + 5:  leading term x² ⇒ f → +∞ as x → ±∞.

  FOR RATIONAL FUNCTIONS:

    Determined by the horizontal asymptote (if it exists) or by the slant
    asymptote / polynomial division (if the degree of the numerator
    exceeds that of the denominator).

  FOR EXPONENTIAL AND LOGARITHMIC:

    e^x → 0 as x → −∞, e^x → +∞ as x → +∞.

    ln x → −∞ as x → 0⁺, ln x → +∞ as x → +∞.

  WHY END BEHAVIOUR MATTERS:

    The end behaviour tells you the directions of the "tails" of the
    graph. Together with the increase/decrease and concavity information,
    it completes the sketch: you know where the graph goes on the far
    left and far right, and how it rises/falls/bends in between.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. STEP 8 THE CURVE ANALYSIS TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The curve analysis table is the single most useful organizational tool in curve sketching. It combines the first- and second-derivative analyses into a compact description of the graph's shape on each interval.

  THE STRUCTURE:

    Columns: interval, sign of f', behaviour (increasing/decreasing),
    sign of f'', concavity, overall shape.

    Rows: each interval between consecutive critical numbers and
    inflection-point candidates.

  EXAMPLE: f(x) = x³ − 3x² − 9x + 5.

    Critical numbers: x = −1, x = 3 (from f').
    Inflection candidate: x = 1 (from f'').

    Combined critical/break points: x = −1, x = 1, x = 3.

    Intervals: (−∞, −1), (−1, 1), (1, 3), (3, ∞).

    Table:

      Interval        f'    Behaviour      f''    Concavity
      ─────────────────────────────────────────────────────────
      (−∞, −1)        +     Increasing     −      Concave Down
      (−1, 1)         −     Decreasing     −      Concave Down
      (1, 3)          −     Decreasing     +      Concave Up
      (3, ∞)          +     Increasing     +      Concave Up

  THE FOUR SHAPES AND THEIR MEANINGS:

    (1) f' > 0, f'' < 0: increasing and concave down. The graph rises
        but bends downward the slope is positive and decreasing (the
        curve is flattening out as it rises). Looks like a ramp with a
        cap.

    (2) f' < 0, f'' < 0: decreasing and concave down. The graph falls
        and bends downward the slope is negative and decreasing (the
        curve is steepening as it falls). Looks like the right side of a
        downward parabola.

    (3) f' < 0, f'' > 0: decreasing and concave up. The graph falls
        and bends upward the slope is negative and increasing (the
        curve is flattening out as it falls). Looks like the left side of
        an upward parabola.

    (4) f' > 0, f'' > 0: increasing and concave up. The graph rises and
        bends upward the slope is positive and increasing (the curve is
        steepening as it rises). Looks like the inside of a cup.

  READING THE TABLE:

    Each row tells you exactly how to draw the curve on that interval.
    On (−∞, −1), draw an increasing but flattening curve; on (−1, 1),
    draw a decreasing curve that is steepening; on (1, 3), draw a
    decreasing curve that is flattening out; on (3, ∞), draw an
    increasing curve that is steepening. Joining these pieces smoothly,
    and respecting the values at the endpoints, gives the sketch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 1 CUBIC POLYNOMIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete curve sketch of a cubic with a maximum, minimum, and inflection point.

  THE FUNCTION: f(x) = x³ − 3x² − 9x + 5.

  STEP 1 DOMAIN.

    Polynomial ⇒ domain = (−∞, ∞).

  STEP 2 INTERCEPTS.

    y-intercept: f(0) = 5 ⇒ (0, 5).

    x-intercepts: solve x³ − 3x² − 9x + 5 = 0. Not convenient by hand;
    numerically, the roots are approximately x ≈ −2.22, x ≈ 0.48, and
    x ≈ 4.74.

  STEP 3 SYMMETRY.

    f(−x) = −x³ − 3x² + 9x + 5, which equals neither f(x) nor −f(x).
    So f is NEITHER even nor odd. No symmetry.

  STEP 4 ASYMPTOTES AND END BEHAVIOUR.

    No vertical asymptotes (polynomial).

    No horizontal asymptote (polynomial of odd degree diverges).

    End behaviour: leading term x³ ⇒ f → −∞ as x → −∞, f → +∞ as
    x → +∞.

  STEP 5 FIRST DERIVATIVE.

    f'(x) = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).

    Critical numbers: x = −1, x = 3.

    Sign analysis:

      x < −1:  f' > 0 → increasing on (−∞, −1).
      −1 < x < 3:  f' < 0 → decreasing on (−1, 3).
      x > 3:  f' > 0 → increasing on (3, ∞).

    Relative extrema:

      At x = −1: f' changes + to − ⇒ relative maximum.
        f(−1) = −1 − 3 + 9 + 5 = 10 ⇒ (−1, 10).

      At x = 3: f' changes − to + ⇒ relative minimum.
        f(3) = 27 − 27 − 27 + 5 = −22 ⇒ (3, −22).

  STEP 6 SECOND DERIVATIVE.

    f''(x) = 6x − 6 = 6(x − 1).

    Candidate inflection point: x = 1.

    Sign analysis:

      x < 1:  f'' < 0 → concave down on (−∞, 1).
      x > 1:  f'' > 0 → concave up on (1, ∞).

    Since f'' changes sign at x = 1, (1, f(1)) is an inflection point.

    f(1) = 1 − 3 − 9 + 5 = −6 ⇒ inflection point at (1, −6).

  STEP 7 SECOND DERIVATIVE TEST (VERIFICATION).

    At x = −1: f''(−1) = 6(−1) − 6 = −12 < 0 ⇒ local maximum (matches).
    At x = 3:  f''(3) = 6(3) − 6 = 12 > 0 ⇒ local minimum (matches).

  STEP 8 CURVE ANALYSIS TABLE.

    Interval      f'    Behaviour     f''    Concavity
    ─────────────────────────────────────────────────────
    (−∞, −1)      +     Increasing    −      Concave Down
    (−1, 1)       −     Decreasing    −      Concave Down
    (1, 3)        −     Decreasing    +      Concave Up
    (3, ∞)        +     Increasing    +      Concave Up

  STEP 9 SUMMARY AND SKETCH.

    Feature                  Result
    ────────────────────────────────────────────
    Domain                   (−∞, ∞)
    y-intercept              (0, 5)
    x-intercepts             approx. −2.22, 0.48, 4.74
    Critical numbers         x = −1, 3
    Relative maximum         (−1, 10)
    Relative minimum         (3, −22)
    Increasing               (−∞, −1) and (3, ∞)
    Decreasing               (−1, 3)
    Concave down             (−∞, 1)
    Concave up               (1, ∞)
    Inflection point         (1, −6)
    End behaviour            f → −∞ as x → −∞; f → +∞ as x → +∞

    SKETCH DESCRIPTION: The curve enters from the bottom left (f → −∞,
    increasing and concave down), reaches a peak at (−1, 10), descends
    through the inflection point (1, −6) while still concave down,
    continues descending (now concave up) to the valley at (3, −22),
    then rises to the top right (f → +∞). The overall shape is the
    classic cubic "S" curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 2 RATIONAL FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete curve sketch of a rational function with vertical and horizontal asymptotes.

  THE FUNCTION: f(x) = 1/(x − 2).

  STEP 1 DOMAIN.

    Denominator zero at x = 2. Domain: (−∞, 2) ∪ (2, ∞).

  STEP 2 INTERCEPTS.

    y-intercept: f(0) = 1/(−2) = −1/2 ⇒ (0, −1/2).

    x-intercepts: 1/(x − 2) = 0 has no solution (the numerator is 1,
    never zero). No x-intercepts.

  STEP 3 SYMMETRY.

    f(−x) = 1/(−x − 2) = −1/(x + 2), which equals neither f(x) nor
    −f(x). No symmetry.

  STEP 4 ASYMPTOTES.

    Vertical asymptote: x = 2 (denominator zero, no cancellation).

    Horizontal asymptote: as x → ±∞, f(x) → 0, so y = 0 is a horizontal
    asymptote.

    Note: the graph approaches x = 2 from both sides but does not cross
    it. It approaches y = 0 as x → ±∞ but does not cross it either
    (since 1/(x − 2) = 0 has no solution).

  STEP 5 FIRST DERIVATIVE.

    f'(x) = −1/(x − 2)².

    Critical numbers: f'(x) = 0 has no solution (numerator of f' is −1).
    f'(x) does not exist at x = 2, but x = 2 is not in the domain, so
    it is not a critical number.

    Sign analysis:

      For all x in domain: f'(x) = −1/(x − 2)² < 0.
      So f is DECREASING on both (−∞, 2) and (2, ∞).

  STEP 6 SECOND DERIVATIVE.

    f''(x) = 2/(x − 2)³.

    Candidate inflection points: f''(x) = 0 has no solution (numerator 2
    is never zero). f''(x) does not exist at x = 2, but again x = 2 is
    not in the domain.

    Sign analysis:

      x < 2:  (x − 2)³ < 0, so f''(x) < 0 → concave down on (−∞, 2).
      x > 2:  (x − 2)³ > 0, so f''(x) > 0 → concave up on (2, ∞).

    No inflection points (the concavity changes across x = 2, but x = 2
    is a vertical asymptote, not a point on the graph).

  STEP 7 END BEHAVIOUR AND LIMITS AT ASYMPTOTES.

    lim(x→2⁻) f(x) = 1/(0⁻) = −∞.
    lim(x→2⁺) f(x) = 1/(0⁺) = +∞.
    lim(x→∞) f(x) = 0.
    lim(x→−∞) f(x) = 0.

  STEP 8 CURVE ANALYSIS TABLE.

    Interval      f'    Behaviour     f''    Concavity
    ─────────────────────────────────────────────────────
    (−∞, 2)       −     Decreasing    −      Concave Down
    (2, ∞)        −     Decreasing    +      Concave Up

  STEP 9 SKETCH.

    Left branch (x < 2): decreasing, concave down, approaching y = 0
    from below as x → −∞, and diving to −∞ as x → 2⁻.

    Right branch (x > 2): decreasing, concave up, diving from +∞ as
    x → 2⁺, and approaching y = 0 from above as x → +∞.

    The two branches are the classic hyperbola-like shape, one in each
    quadrant defined by the asymptotes x = 2 and y = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 3 RATIONAL FUNCTION WITH HOLE AND ASYMPTOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational function with both a hole (removable discontinuity) and a vertical asymptote.

  THE FUNCTION: f(x) = (x² − 1)/(x² − x − 2).

  STEP 1 DOMAIN.

    Denominator: x² − x − 2 = (x − 2)(x + 1). Zeros at x = 2, x = −1.

    Domain: all x except x = 2 and x = −1.

  STEP 2 SIMPLIFY.

    Factor numerator: x² − 1 = (x − 1)(x + 1).

    f(x) = (x − 1)(x + 1)/((x − 2)(x + 1)) = (x − 1)/(x − 2), for
    x ≠ −1 (the factor x + 1 cancels).

    So the graph is the rational function (x − 1)/(x − 2) with a HOLE
    at x = −1.

  STEP 3 INTERCEPTS.

    y-intercept: f(0) = (−1)/(−2) = 1/2 ⇒ (0, 1/2).

    x-intercept: set (x − 1)/(x − 2) = 0 ⇒ x = 1 ⇒ (1, 0).

  STEP 4 SYMMETRY.

    Neither even nor odd (shifted rational).

  STEP 5 ASYMPTOTES.

    Vertical asymptote: x = 2 (denominator zero, no cancellation with
    numerator).

    Hole: x = −1 (factor canceled). The y-value at the hole is found
    by evaluating the SIMPLIFIED function at x = −1:

      (−1 − 1)/(−1 − 2) = (−2)/(−3) = 2/3.

      So the hole is at (−1, 2/3).

    Horizontal asymptote: deg(numerator) = deg(denominator) = 2 in the
    original form; after simplification, both are degree 1, so the
    horizontal asymptote is y = (leading coefficient ratio) = 1/1 = 1.

  STEP 6 FIRST DERIVATIVE.

    f'(x) = [1 · (x − 2) − (x − 1) · 1] / (x − 2)²
          = (x − 2 − x + 1)/(x − 2)²
          = −1/(x − 2)².

    Critical numbers: none in the domain (the numerator −1 is never 0).

    Sign analysis:

      For all x in domain (x ≠ 2, x ≠ −1): f'(x) = −1/(x − 2)² < 0.
      So f is decreasing on each interval of its domain.

  STEP 7 SECOND DERIVATIVE.

    f''(x) = 2/(x − 2)³.

    Sign analysis:

      x < 2:  f'' < 0 → concave down on (−∞, 2) (excluding x = −1).
      x > 2:  f'' > 0 → concave up on (2, ∞).

    No inflection point (the sign change at x = 2 is at the asymptote,
    not a point on the graph).

  STEP 8 END BEHAVIOUR.

    lim(x→2⁻) f(x) = 1/(0⁻) = −∞.
    lim(x→2⁺) f(x) = 1/(0⁺) = +∞.

    lim(x→∞) f(x) = 1 (horizontal asymptote y = 1).
    lim(x→−∞) f(x) = 1.

  STEP 9 SKETCH SUMMARY.

    Feature                  Result
    ────────────────────────────────────────────
    Domain                   all x except x = 2, x = −1
    y-intercept              (0, 1/2)
    x-intercept              (1, 0)
    Hole                     (−1, 2/3)
    Vertical asymptote       x = 2
    Horizontal asymptote     y = 1
    Increasing/decreasing    decreasing on every interval
    Concavity                down on (−∞, 2) \ {−1}; up on (2, ∞)
    End behaviour            f → 1 as x → ±∞

    SKETCH DESCRIPTION: The graph is essentially the hyperbola
    (x − 1)/(x − 2) decreasing on each side of x = 2, with a hole at
    x = −1. The left branch approaches y = 1 as x → −∞ and dives to
    −∞ as x → 2⁻. The right branch dives from +∞ as x → 2⁺ and
    approaches y = 1 as x → +∞. The hole at (−1, 2/3) is a missing
    point on the left branch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 4 TRIGONOMETRIC FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete curve sketch of a trigonometric function on a restricted interval.

  THE FUNCTION: f(x) = sin x on [0, 2π].

  STEP 1 DOMAIN (RESTRICTED).

    [0, 2π] (given).

  STEP 2 INTERCEPTS.

    y-intercept: f(0) = sin 0 = 0 ⇒ (0, 0).

    x-intercepts: sin x = 0 on [0, 2π] ⇒ x = 0, π, 2π.

  STEP 3 SYMMETRY.

    Not even (sin(−x) = −sin x, but the domain is [0, 2π] and sin is odd
    on ℝ; on this restricted interval, symmetry is not applicable in the
    usual sense). We do note that sin x is periodic, which helps with
    extension beyond [0, 2π].

  STEP 4 ASYMPTOTES.

    None on [0, 2π] (sin is continuous and bounded).

  STEP 5 FIRST DERIVATIVE.

    f'(x) = cos x.

    Critical numbers: cos x = 0 ⇒ x = π/2, 3π/2 (both in (0, 2π)).

    Sign analysis:

      0 < x < π/2:  cos x > 0 → increasing on (0, π/2).
      π/2 < x < 3π/2:  cos x < 0 → decreasing on (π/2, 3π/2).
      3π/2 < x < 2π:  cos x > 0 → increasing on (3π/2, 2π).

    Relative extrema:

      At x = π/2: f' changes + to − ⇒ relative maximum.
        f(π/2) = 1 ⇒ (π/2, 1).

      At x = 3π/2: f' changes − to + ⇒ relative minimum.
        f(3π/2) = −1 ⇒ (3π/2, −1).

  STEP 6 SECOND DERIVATIVE.

    f''(x) = −sin x.

    Candidate inflection points: −sin x = 0 ⇒ x = 0, π, 2π in [0, 2π].

    Sign analysis:

      0 < x < π:  sin x > 0 ⇒ f''(x) = −sin x < 0 → concave down on
        (0, π).

      π < x < 2π:  sin x < 0 ⇒ f''(x) = −sin x > 0 → concave up on
        (π, 2π).

    The sign changes at x = π ⇒ (π, sin π) = (π, 0) is an inflection
    point.

    (The candidates x = 0 and x = 2π are endpoints; the standard
    convention is to require a two-sided concavity change for an
    inflection point, so these endpoints are typically not called
    inflection points.)

  STEP 7 SECOND DERIVATIVE TEST.

    At x = π/2: f''(π/2) = −sin(π/2) = −1 < 0 ⇒ local maximum (matches).
    At x = 3π/2: f''(3π/2) = −sin(3π/2) = 1 > 0 ⇒ local minimum (matches).

  STEP 8 END BEHAVIOUR (ENDPOINTS).

    f(0) = 0.
    f(2π) = 0.

    No asymptotes; the function is bounded on [0, 2π].

  STEP 9 CURVE ANALYSIS TABLE.

    Interval         f'    Behaviour     f''    Concavity
    ─────────────────────────────────────────────────────────
    (0, π/2)         +     Increasing    −      Concave Down
    (π/2, π)         −     Decreasing    −      Concave Down
    (π, 3π/2)        −     Decreasing    +      Concave Up
    (3π/2, 2π)       +     Increasing    +      Concave Up

  STEP 10 SUMMARY AND SKETCH.

    Feature                  Result
    ────────────────────────────────────────────
    Domain                   [0, 2π]
    y-intercept              (0, 0)
    x-intercepts             (0, 0), (π, 0), (2π, 0)
    Critical numbers         x = π/2, 3π/2
    Relative maximum         (π/2, 1)
    Relative minimum         (3π/2, −1)
    Increasing               (0, π/2) and (3π/2, 2π)
    Decreasing               (π/2, 3π/2)
    Concave down             (0, π)
    Concave up               (π, 2π)
    Inflection point         (π, 0)
    Endpoints                (0, 0), (2π, 0)

    SKETCH DESCRIPTION: The graph is the classic sine wave on [0, 2π],
    rising from (0, 0) to the peak (π/2, 1), descending through the
    inflection point (π, 0) to the trough (3π/2, −1), then rising back
    to (2π, 0). The concavity is down on (0, π) and up on (π, 2π),
    matching the "cap then cup" shape of the sine wave.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE FIRST AND SECOND DERIVATIVE WORKING TOGETHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two derivatives are not independent tools; they work together to give a complete picture of the graph.

  THE DIVISION OF LABOUR:

    • f' tells you the DIRECTION of the graph: where it rises, where it
      falls, and where the extrema are.

    • f'' tells you the CURVATURE of the graph: where it bends upward,
      where it bends downward, and where the curvature changes.

  THE COMBINED INTERPRETATION:

    On any interval between consecutive critical/inflection points, the
    graph has one of four shapes (see §10). Reading the curve analysis
    table row by row reconstructs the entire graph.

  THE FIRST DERIVATIVE TEST AND SECOND DERIVATIVE TEST:

    • First Derivative Test: classifies a critical point by the SIGN
      CHANGE of f' across it. Works for ALL critical points (including
      those where f' DNE).

    • Second Derivative Test: classifies a STATIONARY critical point
      (f'(c) = 0) by the sign of f''(c). Faster when it applies, but
      inconclusive when f''(c) = 0.

    In curve sketching, you can use either but the Second Derivative
    Test is convenient when you already need f'' for concavity.

  WHY BOTH ARE NEEDED:

    The first derivative alone tells you the peaks and valleys but not
    whether the approach to the peak is "steepening" or "flattening."
    The second derivative alone tells you the curvature but not where
    the extrema are. Together they give the complete shape direction
    plus curvature, step by step across the domain.

  THE FOUR SHAPES IN WORDS:

    (1) Increasing and concave up: rising steeply, like the right half
        of a parabola.
    (2) Increasing and concave down: rising but flattening out, like
        the left half of a logarithmic curve.
    (3) Decreasing and concave up: falling but flattening out, like
        the left half of an exponential decay.
    (4) Decreasing and concave down: falling steeply, like the left
        half of a downward parabola.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. RELATIVE EXTREMA AND INFLECTION POINTS THE KEY FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Relative extrema and inflection points are the "skeleton" of the graph the key points that determine its overall shape.

  RELATIVE EXTREMA (PEAKS AND VALLEYS):

    Found where f' changes sign. They are the local maxima and minima
    of the function, and they mark the turning points of the graph.

    In the sketch, they appear as the "tops of hills" and "bottoms of
    valleys."

  INFLECTION POINTS (CHANGES OF CURVATURE):

    Found where f'' changes sign. They mark where the graph switches
    between concave up and concave down.

    In the sketch, they are where the curve "flips" its bending from
    cup-like to cap-like, or vice versa.

    For a cubic, the inflection point is always exactly halfway between
    the local max and the local min (in x-coordinate).

  THE TYPICAL CUBIC PATTERN:

    Increase → local max → decrease → inflection → decrease →
    local min → increase.

    The inflection point sits between the max and the min, marking
    where the graph changes from "bending down" to "bending up."

  THE TYPICAL RATIONAL PATTERN:

    On each side of a vertical asymptote, the graph has one branch.
    Each branch may have its own critical points and inflection points
    (though many rational functions have none).

  THE TYPICAL TRIG PATTERN:

    Periodic oscillations between maxima and minima, with inflection
    points halfway between (where the second derivative vanishes).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. END BEHAVIOUR AND ASYMPTOTES THE "TAILS" OF THE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

End behaviour describes where the graph goes at the far left and far right, and asymptotes describe lines the graph approaches.

  FOR POLYNOMIALS:

    Determined by the leading term.

    Odd degree, positive leading coefficient: f → −∞ at far left,
    f → +∞ at far right (e.g., x³).

    Odd degree, negative leading coefficient: f → +∞ at far left,
    f → −∞ at far right (e.g., −x³).

    Even degree, positive leading coefficient: f → +∞ at both ends
    (e.g., x², x⁴).

    Even degree, negative leading coefficient: f → −∞ at both ends
    (e.g., −x², −x⁴).

  FOR RATIONAL FUNCTIONS:

    Horizontal asymptote if deg(numerator) ≤ deg(denominator).

    No horizontal asymptote if deg(numerator) > deg(denominator); the
    function may have a slant asymptote if the degree difference is
    exactly 1.

  FOR EXPONENTIAL, LOGARITHMIC, TRIG:

    Each has its own characteristic end behaviour (exponential growth/
    decay, logarithmic divergence, oscillation).

  WHY THIS MATTERS IN THE SKETCH:

    The end behaviour and asymptotes are the "external frame" of the
    graph. They tell you where the tails of the sketch go, so that the
    derivative-based analysis in the middle can be connected smoothly to
    the far-left and far-right.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE SYSTEMATIC ALGORITHM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Here is the complete algorithm, in the order it should be executed.

  THE 14-STEP ALGORITHM:

    Step 1: Domain.
    Step 2: y-intercept.
    Step 3: x-intercepts.
    Step 4: Symmetry (even/odd/neither).
    Step 5: Vertical asymptotes.
    Step 6: Horizontal asymptotes (or slant).
    Step 7: First derivative.
    Step 8: Critical numbers.
    Step 9: Intervals of increase/decrease.
    Step 10: Relative extrema (First or Second Derivative Test).
    Step 11: Second derivative.
    Step 12: Concavity intervals and inflection points.
    Step 13: End behaviour.
    Step 14: Curve analysis table and sketch.

  NOTE ON EFFICIENCY:

    Steps 1–6 can be done in any order, but doing them first "sets the
    stage." Steps 7–12 are the "engine" the derivative analysis that
    determines the shape. Step 13 connects the shape to the far ends.
    Step 14 integrates everything into the final sketch.

  NOTE ON HYBRID FUNCTIONS:

    Some functions (e.g., piecewise functions) require a separate
    analysis on each piece, plus a careful check of continuity and
    differentiability at the join points. The general algorithm applies
    piece by piece.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Only plotting points.
    A handful of plotted points tells you almost nothing about the
    function's behaviour. Use derivatives and limits to analyze the
    shape systematically. Plotting points is a supplement, not a
    substitute.

  MISTAKE 2: Forgetting the domain.
    The graph cannot exist where the function is undefined. Sketching
    beyond the domain is a fundamental error. Always state the domain
    first.

  MISTAKE 3: Forgetting asymptotes.
    For rational functions, vertical asymptotes split the graph into
    separate branches, and horizontal asymptotes constrain the tails.
    A sketch that ignores asymptotes is qualitatively wrong.

  MISTAKE 4: Finding critical points but not testing them.
    Finding f'(x) = 0 does not tell you whether the critical point is a
    maximum, minimum, or neither. Use the First Derivative Test or the
    Second Derivative Test.

  MISTAKE 5: Assuming f''(x) = 0 is automatically an inflection point.
    You must verify that concavity actually changes. f(x) = x⁴ at x = 0
    has f''(0) = 0 but is NOT an inflection point.

  MISTAKE 6: Forgetting candidates where f' or f'' does not exist.
    Critical points include points where f' DNE (e.g., f(x) = |x| at
    x = 0). Inflection point candidates include points where f'' DNE
    (e.g., f(x) = x^(1/3) at x = 0).

  MISTAKE 7: Confusing increasing/decreasing with concavity.
    The first derivative governs direction (increasing/decreasing); the
    second derivative governs curvature (concavity). Confusing them
    leads to wrong conclusions about the shape.

  MISTAKE 8: Reporting inflection points at discontinuities.
    For f(x) = 1/x, f'' changes sign at x = 0, but x = 0 is a vertical
    asymptote (f is not defined there), so x = 0 is NOT an inflection
    point. Inflection points must be points on the graph.

  MISTAKE 9: Ignoring the multiplicity of roots for x-intercepts.
    An x-intercept with even multiplicity (e.g., x = 0 for f(x) = x²)
    is a TOUCHING point (the graph turns around), not a crossing. This
    affects how the graph behaves near that intercept.

  MISTAKE 10: Forgetting to check end behaviour.
    The far-left and far-right behaviour (determined by limits as x →
    ±∞) is part of the graph. A sketch without end behaviour is
    incomplete.

  MISTAKE 11: Misinterpreting the second derivative sign.
    f'' > 0 means CONCAVE UP (cup), which means a local MINIMUM at a
    critical point. f'' < 0 means CONCAVE DOWN (cap), which means a
    local MAXIMUM. The sign convention is opposite to intuition.

  MISTAKE 12: Applying the Second Derivative Test when f''(c) = 0.
    The test is inconclusive. Use the First Derivative Test instead.

  MISTAKE 13: Assuming symmetry without checking.
    Only even functions are symmetric about the y-axis; only odd
    functions are symmetric about the origin. Do not assume symmetry
    without verifying f(−x) = f(x) or f(−x) = −f(x).

  MISTAKE 14: Sketching without a curve analysis table.
    The table is the single most useful organizational tool: it prevents
    sign errors and ensures that the four shape combinations are
    correctly identified on each interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE ALGORITHM
    1. Domain.
    2. Intercepts.
    3. Symmetry.
    4. Limits and asymptotes.
    5. First derivative: critical numbers, increase/decrease, extrema.
    6. Second derivative: concavity, inflection points.
    7. End behaviour.
    8. Curve analysis table.
    9. Sketch.

  THE TWO DERIVATIVE RULES
    f'(x) > 0  ⇒  increasing.
    f'(x) < 0  ⇒  decreasing.
    f''(x) > 0  ⇒  concave up (cup).
    f''(x) < 0  ⇒  concave down (cap).

  THE FOUR SHAPES
    f' > 0, f'' > 0: increasing, concave up.
    f' > 0, f'' < 0: increasing, concave down.
    f' < 0, f'' > 0: decreasing, concave up.
    f' < 0, f'' < 0: decreasing, concave down.

  CRITICAL POINTS
    Where f'(x) = 0 or f'(x) DNE (and f is defined).
    First Derivative Test: f' changes + to − ⇒ max; − to + ⇒ min; no
    change ⇒ neither.
    Second Derivative Test: f'(c) = 0 and f''(c) > 0 ⇒ min;
    f''(c) < 0 ⇒ max; f''(c) = 0 ⇒ inconclusive.

  INFLECTION POINTS
    Where f''(x) = 0 or f''(x) DNE (and f is defined), AND f'' changes
    sign across the candidate.
    f''(c) = 0 alone is NOT sufficient (counterexample: x⁴ at 0).

  ASYMPTOTES
    Vertical: x = a where f → ±∞ as x → a.
    Horizontal: y = L where f → L as x → ±∞.
    Slant: y = mx + b where f − (mx + b) → 0 as x → ±∞.

  SYMMETRY
    Even: f(−x) = f(x) → symmetric about y-axis.
    Odd: f(−x) = −f(x) → symmetric about origin.
    Neither: no symmetry.

  END BEHAVIOUR (POLYNOMIALS)
    Odd degree: opposite signs at ±∞ (determined by leading coefficient).
    Even degree: same sign at ±∞ (determined by leading coefficient).

  CURVE ANALYSIS TABLE
    Interval | f' | Behaviour | f'' | Concavity
    One row per interval between consecutive critical/inflection points.

  WORKED EXAMPLES (summary)
    f(x) = x³ − 3x² − 9x + 5: max (−1, 10), min (3, −22),
      inflection (1, −6), increasing (−∞, −1) ∪ (3, ∞),
      decreasing (−1, 3), concave down (−∞, 1), concave up (1, ∞).
    f(x) = 1/(x − 2): vertical asymptote x = 2, horizontal asymptote
      y = 0, decreasing, concave down on (−∞, 2), concave up on (2, ∞).
    f(x) = (x² − 1)/(x² − x − 2): simplifies to (x − 1)/(x − 2) with
      a hole at (−1, 2/3); vertical asymptote x = 2, horizontal
      asymptote y = 1.
    f(x) = sin x on [0, 2π]: max (π/2, 1), min (3π/2, −1), inflection
      (π, 0), increasing (0, π/2) ∪ (3π/2, 2π), decreasing (π/2, 3π/2),
      concave down (0, π), concave up (π, 2π).

  COMMON ERRORS
    Only plotting points (the #1 error misses extrema and curvature).
    Forgetting the domain or asymptotes.
    Not testing critical points.
    Assuming f''(c) = 0 means an inflection point.
    Forgetting candidates where f' or f'' DNE.
    Confusing direction (f') with curvature (f'').
    Reporting inflection points at discontinuities.
    Ignoring multiplicity of roots.
    Misinterpreting f'' > 0 as a maximum (it is a minimum).
    Applying the Second Derivative Test when f''(c) = 0.
    Sketching without a curve analysis table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Curve sketching is the synthesis of differential calculus. Every topic
  you have studied limits, continuity, derivatives, critical points,
  the First and Second Derivative Tests, concavity, inflection points,
  asymptotes comes together to answer a single question: what does the
  graph of this function look like?

The five operational truths:

  1. The domain and asymptotes frame the graph.
       Before any derivative is computed, the domain tells you where the
       graph exists, the intercepts tell you where it crosses the axes,
       and the asymptotes tell you where the graph approaches lines.
       This "static" information sets the boundaries of the sketch and
       prevents the most common errors (sketching beyond the domain,
       missing a vertical branch).

  2. The first derivative gives direction.
       f' > 0 means increasing; f' < 0 means decreasing. Critical
       points (f' = 0 or f' DNE) are where the direction may reverse,
       and they are the candidates for relative extrema. Classifying
       them via the First or Second Derivative Test locates the peaks
       and valleys of the graph.

  3. The second derivative gives curvature.
       f'' > 0 means concave up (cup); f'' < 0 means concave down
       (cap). Inflection points (where f'' changes sign) mark where
       the curvature flips. Concavity is independent of direction
       the first derivative alone is not enough to determine the shape.

  4. The curve analysis table integrates everything.
       The table is the single most powerful organizational tool: it
       lists each interval between critical and inflection points, and
       records the sign of f' (direction) and f'' (curvature) on that
       interval. Each row specifies one of the four shapes, and the
       sequence of rows specifies the entire graph.

  5. The sketch is the synthesis.
       With all the information in hand domain, intercepts,
       asymptotes, extrema, inflection points, end behaviour, and the
       curve analysis table the sketch is a matter of plotting the
       key points and connecting them smoothly according to the four
       shapes. The result is a complete, accurate graph, not just a
       collection of plotted points.

The connection to the rest of calculus:

  The chain of implications is:

    Limits  →  domain, continuity, asymptotes.
    Differentiation  →  direction (f'), curvature (f'').
    Critical points  →  relative extrema (First/Second Derivative Test).
    Inflection points  →  concavity changes.
    Curve analysis table  →  complete shape on every interval.
    Synthesis  →  the curve sketch.

  Curve sketching connects to:

    • Limits and continuity: the domain, asymptotes, and continuity
      behaviour at boundaries.

    • Differentiation rules: the machinery for computing f' and f''.

    • The First Derivative Test: classification of critical points by
      sign change of f'.

    • The Second Derivative Test: classification by concavity.

    • Concavity and inflection points: the curvature story.

    • Optimization: relative extrema are the peaks and valleys of the
      graph, which are the candidates for absolute extrema.

    • Real-world modeling: the shape of a function often tells you more
      than any single value whether growth is accelerating or
      decelerating, whether an object is speeding up or slowing down,
      whether a curve is approaching an equilibrium.

  The single most important formula:
    f'(x) > 0 ⇒ increasing;  f'(x) < 0 ⇒ decreasing.
    f''(x) > 0 ⇒ concave up;  f''(x) < 0 ⇒ concave down.
    Critical point: f' = 0 or f' DNE (candidate for extremum).
    Inflection point: f'' = 0 or f'' DNE with sign change.

  The single most important discipline:
    Follow the algorithm. Do not skip steps, especially not the domain,
    asymptotes, or the curve analysis table. Each step contributes
    distinct, essential information, and skipping any one produces an
    incomplete or wrong sketch. Every common mistake is a failure to
    follow one of the steps, and every complete sketch is the
    accumulation of all of them.
  `,
  examples: [
    "f(x) = x³ − 3x² − 9x + 5: domain all reals; y-int (0, 5); critical x = −1, 3; max (−1, 10); min (3, −22); increasing (−∞, −1) ∪ (3, ∞); decreasing (−1, 3); f'' = 6x − 6; concave down (−∞, 1); concave up (1, ∞); inflection (1, −6); end behavior f → −∞ (left), f → +∞ (right)",
    "f(x) = 1/(x − 2): domain all x ≠ 2; y-int (0, −1/2); no x-int; vertical asymptote x = 2; horizontal asymptote y = 0; decreasing on both branches; concave down (−∞, 2); concave up (2, ∞); no inflection points",
    "f(x) = (x² − 1)/(x² − x − 2): simplifies to (x − 1)/(x − 2) with a hole at (−1, 2/3); vertical asymptote x = 2; horizontal asymptote y = 1; decreasing on each interval",
    "f(x) = sin x on [0, 2π]: max (π/2, 1); min (3π/2, −1); inflection (π, 0); increasing (0, π/2) ∪ (3π/2, 2π); decreasing (π/2, 3π/2); concave down (0, π); concave up (π, 2π)",
    "f(x) = x²: even function (symmetric about y-axis); domain all reals; y-int (0,0); x-int (0,0); no asymptotes; decreasing (−∞, 0); increasing (0, ∞); concave up everywhere; local min (0,0); no inflection points",
    "f(x) = x³: odd function (symmetric about origin); domain all reals; y-int (0,0); x-int (0,0); increasing everywhere; concave down (−∞, 0); concave up (0, ∞); inflection (0,0); no extrema (flat inflection at 0)",
    "f(x) = x⁴: even function; domain all reals; y-int (0,0); decreasing (−∞, 0); increasing (0, ∞); concave up everywhere; local min (0,0); f''(0) = 0 but NO inflection point (no concavity change)",
    "f(x) = x^(1/3): odd function; domain all reals; vertical tangent at x = 0; increasing everywhere; concave down (−∞, 0); concave up (0, ∞); inflection (0, 0) even though f'' DNE at 0",
    "f(x) = e^x: domain all reals; y-int (0, 1); horizontal asymptote y = 0 (as x → −∞); increasing everywhere; concave up everywhere; no extrema or inflection points",
    "f(x) = ln x: domain (0, ∞); x-int (1, 0); vertical asymptote x = 0 (as x → 0⁺); increasing everywhere; concave down everywhere; no extrema or inflection points",
    "f(x) = √x: domain [0, ∞); y-int and x-int (0,0); increasing everywhere; concave down everywhere; vertical tangent at x = 0; no extrema or inflection points",
    "f(x) = 1/x: domain all x ≠ 0; no intercepts; vertical asymptote x = 0; horizontal asymptote y = 0; decreasing on both branches; concave down (−∞, 0); concave up (0, ∞); no inflection points (x = 0 is an asymptote)",
    "f(x) = x + 1/x: domain all x ≠ 0; vertical asymptote x = 0; slant asymptote y = x; local min (1, 2); local max (−1, −2); increasing on (−∞, −1) ∪ (1, ∞); decreasing on (−1, 0) ∪ (0, 1)",
    "f(x) = tan x on (−π/2, π/2): domain (−π/2, π/2); vertical asymptotes at ±π/2; y-int (0,0); x-int (0,0); increasing everywhere; concave down (−π/2, 0); concave up (0, π/2); inflection (0, 0)",
    "Curve analysis table for f(x) = x³ − 3x² − 9x + 5: (−∞, −1) f' + f'' − (increasing, concave down); (−1, 1) f' − f'' − (decreasing, concave down); (1, 3) f' − f'' + (decreasing, concave up); (3, ∞) f' + f'' + (increasing, concave up)",
    "The four shape combinations: f' > 0 and f'' > 0 (increasing, concave up, steepening rise); f' > 0 and f'' < 0 (increasing, concave down, flattening rise); f' < 0 and f'' > 0 (decreasing, concave up, flattening fall); f' < 0 and f'' < 0 (decreasing, concave down, steepening fall)",
    "Even function: f(−x) = f(x), symmetric about y-axis (e.g., x², cos x); odd function: f(−x) = −f(x), symmetric about origin (e.g., x³, sin x); neither: no symmetry (e.g., x² + x, e^x)",
    "End behavior of polynomials: odd degree positive leading coefficient (f → −∞ left, +∞ right); odd degree negative leading coefficient (+∞ left, −∞ right); even degree positive leading coefficient (+∞ both ends); even degree negative leading coefficient (−∞ both ends)",
    "Asymptote rules for rational functions: deg(num) < deg(den) → y = 0; deg(num) = deg(den) → y = leading coefficient ratio; deg(num) = deg(den) + 1 → slant asymptote; deg(num) > deg(den) + 1 → no horizontal or slant asymptote (diverges)",
    "Vertical asymptote vs hole: f(x) = 1/(x − 2) has vertical asymptote at x = 2 (no cancellation); f(x) = (x² − 4)/(x − 2) = x + 2 has a HOLE at x = 2 (factor cancels)",
    "Second Derivative Test: f(x) = x³ − 3x² − 9x + 5, f'(−1) = 0 and f''(−1) = −12 < 0 → local max at (−1, 10); f'(3) = 0 and f''(3) = 12 > 0 → local min at (3, −22)",
    "First Derivative Test: f(x) = x³, f'(x) = 3x² ≥ 0 on both sides of 0 (no sign change) → x = 0 is neither max nor min (it's an inflection point)",
    "Multiplicity of x-intercepts: odd multiplicity → graph crosses the axis (e.g., x³ at 0); even multiplicity → graph touches and turns (e.g., x² at 0, x⁴ at 0)",
    "The complete algorithm: domain → intercepts → symmetry → limits and asymptotes → first derivative (critical points, increase/decrease, extrema) → second derivative (concavity, inflection points) → end behavior → curve analysis table → sketch",
    "The curve analysis table: list intervals between critical and inflection points; record sign of f' and f''; classify shape (increasing/decreasing, concave up/down)",
    "Common error: only plotting points misses extrema and curvature; must use derivatives and limits for a complete sketch",
    "Common error: forgetting domain or asymptotes leads to drawing outside the domain or missing separate branches",
    "Common error: finding critical points without testing must use First or Second Derivative Test to classify",
    "Common error: assuming f''(c) = 0 means an inflection must verify sign change (x⁴ at 0 is the counterexample)",
    "Common error: forgetting candidates where f' or f'' DNE |x| at 0 (f' DNE), x^(1/3) at 0 (f'' DNE)",
    "Common error: confusing direction (f') with curvature (f'') they are independent",
    "Common error: reporting inflection point at a discontinuity 1/x at 0 is not an inflection (x = 0 not on graph)",
    "Common error: misinterpreting f'' > 0 as a local max f'' > 0 means concave up, which means local MINIMUM at a critical point",
    "Common error: applying Second Derivative Test when f''(c) = 0 inconclusive; use First Derivative Test",
    "The Big Idea: curve sketching synthesizes all of differential calculus domain and asymptotes (frame), f' (direction), f'' (curvature), curve analysis table (integration), sketch (synthesis); every step contributes distinct essential information, and every common error is a failure to follow one of the steps",
  ],
};

export default topic;