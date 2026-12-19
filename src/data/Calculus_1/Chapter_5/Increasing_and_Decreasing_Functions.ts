// filename: increasing-and-decreasing-functions.ts

const topic = {
  id: "increasing-and-decreasing-functions",
  title: "Increasing and Decreasing Functions",
  summary:
    "Determining where a function rises (increasing) or falls (decreasing) using the first derivative: f'(x) > 0 on an interval means f is increasing there, f'(x) < 0 means f is decreasing there, and f'(x) = 0 at a point means the tangent is momentarily horizontal (a candidate critical point, not necessarily an extremum). A function is increasing on an interval if, for any x₁ < x₂ in the interval, f(x₁) < f(x₂); decreasing if f(x₁) > f(x₂). The derivative connection is exact: on any interval where f'(x) > 0, f is strictly increasing; where f'(x) < 0, f is strictly decreasing. The test relies on the Mean Value Theorem for its proof, but in practice it is applied by differentiating, finding critical numbers (where f' = 0 or f' does not exist, with f defined), building a sign chart of f' between consecutive critical numbers, and reading off the intervals of increase and decrease. The sign changes of f' at critical numbers are exactly the patterns that classify local extrema: + → − means local maximum, − → + means local minimum, no change means neither. This treatment develops the formal definitions, the geometric and motion intuition, the derivative connection and its proof via the MVT, the complete sign-chart procedure, worked examples (quadratic, cubic, rational, trigonometric, exponential, logarithmic, absolute value, piecewise), the relationship to the First Derivative Test, the importance of domain breaks, and the fifteen common mistakes that lead to wrong intervals.",
  details: `
Increasing and decreasing functions are the first qualitative story that the derivative tells. Once you can differentiate, the sign of f' answers a question that is fundamental to every branch of applied mathematics: on which intervals does this function rise, and on which does it fall? This topic is the conceptual foundation for the First Derivative Test, for curve sketching, for optimization, and for the economic and physical interpretations of rates of change.

The one-sentence idea:

  The sign of the first derivative determines the direction of the
  function: f'(x) > 0 means the function rises as x moves right, and
  f'(x) < 0 means the function falls as x moves right.

The one-formula summary:

  DERIVATIVE TEST FOR MONOTONICITY:

    On any interval where f'(x) > 0:  f is INCREASING there.
    On any interval where f'(x) < 0:  f is DECREASING there.
    Where f'(x) = 0 (isolated point): tangent is horizontal (critical
      point candidate for extremum, not necessarily an extremum).

  FORMAL DEFINITIONS:

    f is INCREASING on an interval I if x₁ < x₂ ⇒ f(x₁) < f(x₂)
      for all x₁, x₂ in I.

    f is DECREASING on an interval I if x₁ < x₂ ⇒ f(x₁) > f(x₂)
      for all x₁, x₂ in I.

  THE SIGN-CHART PATTERNS:

    Sign chart of f': ... − 0 + ...
      ⇒ decreasing, then increasing ⇒ LOCAL MINIMUM at the critical point.

    Sign chart of f': ... + 0 − ...
      ⇒ increasing, then decreasing ⇒ LOCAL MAXIMUM at the critical point.

    Sign chart of f': ... + 0 + ... or ... − 0 − ...
      ⇒ no sign change ⇒ NEITHER maximum nor minimum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An increasing function rises as you move from left to right. A decreasing function falls. The derivative detects both directions with a single computation: differentiate once, examine the sign.

  THE PICTURE:

    Imagine walking along the graph of f from left to right.

    • If you are walking UPHILL (y increases as x increases), the
      function is INCREASING on that stretch of the walk.

    • If you are walking DOWNHILL (y decreases as x increases), the
      function is DECREASING on that stretch.

    • If the path is momentarily FLAT (the tangent is horizontal),
      that is a candidate for a turning point but only if the
      direction actually changes. Otherwise the walk continues in the
      same direction.

  THE DERIVATIVE INTERPRETATION:

    The derivative f'(x) is the SLOPE of the tangent line at x.

    • f'(x) > 0: the tangent line slopes upward, so the function is
      rising. Increasing.

    • f'(x) < 0: the tangent line slopes downward, so the function is
      falling. Decreasing.

    • f'(x) = 0: the tangent line is horizontal. The function is
      momentarily flat. This is a CRITICAL POINT a candidate for a
      turning point, but not necessarily one.

  WHY THIS MATTERS BEYOND CALCULUS:

    • In economics, increasing/decreasing tells you whether marginal
      returns are rising or falling, whether cost is growing or
      shrinking as output grows, etc.

    • In physics, the derivative of position is velocity; f'>0 means
      moving in the positive direction, f'<0 in the negative direction.

    • In biology, a growth curve's increasing interval is where the
      population expands; the decreasing interval is where it shrinks.

    • In curve sketching, the increasing/decreasing analysis is one of
      the four pillars (along with domain, asymptotes, and concavity)
      that determine the complete shape of the graph.

  THE CENTRAL PROCEDURE:

    1. Differentiate f.
    2. Find critical numbers (where f' = 0 or f' DNE, with f defined).
    3. Use the critical numbers (and any domain breaks) to divide the
       domain into intervals.
    4. Test the sign of f' on each interval (pick a test point).
    5. Read off the intervals of increase and decrease.

    This procedure is the operational content of the topic, and it is
    the same procedure that underpins the First Derivative Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formal definitions use the order property of the real numbers. They are the foundation of the derivative test and of every proof about monotonicity.

  DEFINITION (INCREASING):

    A function f is INCREASING on an interval I if, for every pair
    x₁, x₂ ∈ I with x₁ < x₂:

      f(x₁) < f(x₂).

    In words: larger inputs produce larger outputs.

  DEFINITION (DECREASING):

    A function f is DECREASING on an interval I if, for every pair
    x₁, x₂ ∈ I with x₁ < x₂:

      f(x₁) > f(x₂).

    In words: larger inputs produce smaller outputs.

  DEFINITION (STRICTLY / NON-STRICTLY):

    The definitions above are for STRICT monotonicity (strictly
    increasing / strictly decreasing). A function can also be
    non-strictly increasing (f(x₁) ≤ f(x₂)) or non-strictly
    decreasing (f(x₁) ≥ f(x₂)), but in calculus we typically mean
    the strict versions unless specified. A constant function is both
    non-strictly increasing and non-strictly decreasing, but neither
    strictly increasing nor strictly decreasing.

  STRUCTURAL POINTS:

    • The interval I is essential. A function is not "increasing"
      full stop; it is increasing ON A SPECIFIC INTERVAL. The same
      function may be increasing on one interval and decreasing on
      another.

    • The definition is a GLOBAL condition on the interval it must
      hold for every pair of points, not just for nearby ones.

    • The definition does not require differentiability. It is purely
      about the ordering of function values. (The derivative test is
      a computational shortcut, valid under differentiability.)

    • The definition does not require the function to be continuous.
      A discontinuous function can be increasing on an interval (as
      long as the inequality holds).

  EXAMPLES:

    f(x) = x² is increasing on [0, ∞): for any 0 ≤ x₁ < x₂,
    x₁² < x₂². It is decreasing on (−∞, 0]: for any x₁ < x₂ ≤ 0,
    x₁² > x₂² (since both are nonnegative and x₁ is farther from 0
    in absolute value).

    f(x) = 2x + 1 is increasing on ℝ: for any x₁ < x₂,
    2x₁ + 1 < 2x₂ + 1.

    f(x) = −x is decreasing on ℝ: for any x₁ < x₂, −x₁ > −x₂.

    f(x) = e^x is increasing on ℝ: e^x₁ < e^x₂ whenever x₁ < x₂.

    f(x) = ln x is increasing on (0, ∞).

    f(x) = e^(−x) is decreasing on ℝ.

  WHY THE DEFINITIONS MATTER:

    They are the ground truth. The derivative test is a theorem that
    connects the sign of f' to the monotonicity property. If the
    derivative test seems to contradict the definition, the derivative
    test is being misapplied (or the derivative does not exist, or the
    function is not continuous on the interval).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DERIVATIVE CONNECTION THE CENTRAL THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative test is a theorem, not just an observation. It states that the sign of f' on an interval determines the monotonicity of f on that interval.

  THE THEOREM (MONOTONICITY FROM THE DERIVATIVE):

    Suppose f is continuous on [a, b] and differentiable on (a, b).

    (1) If f'(x) > 0 for all x in (a, b), then f is INCREASING on
        [a, b].

    (2) If f'(x) < 0 for all x in (a, b), then f is DECREASING on
        [a, b].

    (3) If f'(x) = 0 for all x in (a, b), then f is CONSTANT on
        [a, b].

  THE PROOF (VIA THE MEAN VALUE THEOREM):

    Take any two points x₁ < x₂ in [a, b]. By the Mean Value Theorem,
    there exists c in (x₁, x₂) such that:

      f(x₂) − f(x₁) = f'(c)(x₂ − x₁).

    • If f'(c) > 0 (case (1)): since x₂ − x₁ > 0, we have
      f(x₂) − f(x₁) > 0, so f(x₂) > f(x₁). Increasing.

    • If f'(c) < 0 (case (2)): since x₂ − x₁ > 0, we have
      f(x₂) − f(x₁) < 0, so f(x₂) < f(x₁). Decreasing.

    • If f'(c) = 0 (case (3)): f(x₂) − f(x₁) = 0, so f(x₂) = f(x₁).
      Constant.

    Since x₁, x₂ were arbitrary, the conclusion holds on the entire
    interval.

  WHY THIS IS IMPORTANT:

    The theorem converts a LOCAL piece of information (the sign of the
    derivative at each point) into a GLOBAL piece of information (the
    monotonicity of the function on the whole interval). This is one
    of the most powerful uses of the MVT.

  THE CONVERSE:

    The converse is false. If f is increasing on an interval, it does
    NOT necessarily follow that f'(x) > 0 everywhere (f' could be zero
    at isolated points, or f might not be differentiable at some
    points). Example: f(x) = x³ is increasing on ℝ, but f'(0) = 0.
    Example: f(x) = x^(1/3) is increasing on ℝ, but f'(0) does not
    exist.

    So: "f' > 0 ⇒ increasing" is true, but "increasing ⇒ f' > 0" is
    not. The test gives a SUFFICIENT condition, not a necessary one.

  THE PRACTICAL CONSEQUENCE:

    For polynomial, rational, trigonometric, exponential, and
    logarithmic functions that are differentiable on their domains,
    the derivative test works. For functions with non-differentiable
    points, the test applies on each subinterval where f is
    differentiable, and you check the non-differentiable points
    separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INCREASING THE INTUITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Increasing means the graph rises as x grows. Intuition, examples, and slope reasoning.

  THE PICTURE:

    A curve that goes up as you move right. Walking along the curve,
    you are climbing.

  THE SLOPE INTERPRETATION:

    Tangent slopes are positive (or at least non-negative).

  THE CONCRETE EXAMPLE:

    f(x) = x² on [0, ∞): x² grows as x grows. At x = 1: f = 1.
    At x = 2: f = 4. At x = 3: f = 9. Values rise.

    f(x) = 2x + 1 on ℝ: linear with positive slope 2. Every step
    right increases the value by 2.

    f(x) = e^x on ℝ: exponential growth. Values rise increasingly
    fast.

    f(x) = √x on [0, ∞): grows (but increasingly slowly).

    f(x) = ln x on (0, ∞): grows (slowly at first, faster later no,
    actually, ln x grows increasingly slowly too; growth rate is
    1/x, which decreases).

  INCREASING DOES NOT MEAN:

    • Increasing does NOT mean concave up. f(x) = √x is increasing
      AND concave down. Concavity is a separate question (governed
      by f'').

    • Increasing does NOT mean the slope is constant. f(x) = x²
      increases but the slope 2x varies.

    • Increasing does NOT mean the function is unbounded. f(x) = 1
      − e^(−x) is increasing and bounded above by 1.

  WHY THE DERIVATIVE CAPTURES IT:

    On an interval where the tangent slope is positive at every point,
    every step to the right must produce an increase. This is made
    rigorous by the MVT (see §3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DECREASING THE INTUITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Decreasing means the graph falls as x grows.

  THE PICTURE:

    A curve that goes down as you move right. Walking along the curve,
    you are descending.

  THE SLOPE INTERPRETATION:

    Tangent slopes are negative (or at least non-positive).

  THE CONCRETE EXAMPLE:

    f(x) = −x on ℝ: every step right decreases the value by 1.

    f(x) = −x² on [0, ∞): at x = 1: f = −1. At x = 2: f = −4.
    At x = 3: f = −9. Values fall.

    f(x) = e^(−x) on ℝ: exponential decay.

    f(x) = 1/x on (0, ∞): values fall from +∞ toward 0.

  DECREASING DOES NOT MEAN:

    • Decreasing does NOT mean concave down. f(x) = 1/x on (0, ∞) is
      decreasing AND concave up (f'' = 2/x³ > 0).

    • Decreasing does NOT mean the slope is constant.

    • Decreasing does NOT mean the function is unbounded below.
      f(x) = e^(−x) is decreasing and bounded below by 0.

  WHY THE DERIVATIVE CAPTURES IT:

    On an interval where the tangent slope is negative at every
    point, every step right must produce a decrease (MVT, §3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INCREASING VS. DECREASING THE MEMORY TRICK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest mnemonic is the "walk" interpretation.

  THE WALK:

    Imagine walking on the graph from left to right.

    UPHILL  →  INCREASING  (the graph goes up).
    DOWNHILL →  DECREASING  (the graph goes down).
    FLAT    →  tangent slope zero  (momentarily horizontal; not
                necessarily a turning point).

  THE SLOPE:

    POSITIVE SLOPE  →  INCREASING.
    NEGATIVE SLOPE  →  DECREASING.
    ZERO SLOPE      →  momentarily flat (critical point).

  THE MEMORY PHRASES:

    "Positive derivative, positive altitude going up."
    "Negative derivative, negative altitude going down."

    Or:
    f' > 0: "up arrow."
    f' < 0: "down arrow."

  WHAT THIS DOES NOT SAY:

    The mnemonic is about DIRECTION, not about CURVATURE. An increasing
    function can bend up or down. The concavity is a separate question
    (second derivative). Do not confuse "increasing" with "concave up."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE MAIN DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The complete rule for using f' to determine monotonicity.

  THE RULE:

    On any interval where f is differentiable:

      f'(x) > 0 for all x in the interval  ⇒  f is increasing there.
      f'(x) < 0 for all x in the interval  ⇒  f is decreasing there.

  THE INTERVAL IS ESSENTIAL:

    The conclusion is stated on an INTERVAL, not at a point. Knowing
    f'(a) > 0 at a single point a tells you nothing about whether f
    is increasing on any interval containing a (unless you know f' is
    continuous and positive in a neighbourhood of a).

  THE CRITICAL POINTS:

    Where f'(x) = 0 (isolated), the tangent is horizontal. These are
    CANDIDATES for local extrema, but they are not automatically
    extrema. You must check the sign change of f' around each critical
    point (First Derivative Test).

  WHAT ABOUT f'(x) DNE:

    If f'(c) does not exist (but f is defined and continuous at c),
    then c is also a critical number. The intervals on either side of
    c are analyzed separately. A sign change of f' across c (if f'
    exists on both sides) indicates an extremum. If f' does not exist
    on one side (e.g., an endpoint of the domain), c is handled by the
    closed-interval method.

  THE SUFFICIENT-NOT-NECESSARY CAVEAT:

    The rule is sufficient: if f' > 0 everywhere on the interval, then
    f is increasing. But it is not necessary: f can be increasing even
    if f' = 0 at isolated points (x³) or if f' does not exist at
    isolated points (x^(1/3)). The derivative test works because it
    gives a strong sufficient condition that covers the vast majority
    of elementary functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE SIGN-CHART METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign chart organizes the analysis into a compact, visual format.

  THE STEPS:

    1. Compute f'(x). Factor it if possible.
    2. Solve f'(x) = 0. Record each solution.
    3. Identify points where f'(x) DNE (but f is defined).
    4. Identify any points excluded from the domain of f (asymptotes,
       discontinuities).
    5. List all of these breakpoints in increasing order.
    6. These breakpoints divide the domain into intervals.
    7. For each interval, pick a test point and evaluate f'(test
       point). Record the sign.
    8. Read off the intervals of increase (f' > 0) and decrease
       (f' < 0).

  THE FORMAT:

    A standard sign chart looks like this:

      Interval    | (−∞, c₁) | c₁ | (c₁, c₂) | c₂ | (c₂, ∞)
      ────────────┼──────────┼────┼──────────┼────┼─────────
      f'(x)       |    +     | 0  |    −     | 0  |    +
      f(x)        |    ↗     | max|    ↘     | min|    ↗

  THE SYMBOLS:

    + for f' > 0 (increasing), − for f' < 0 (decreasing), 0 for
    stationary, DNE for non-differentiable (but f defined), ↗ for
    increasing, ↘ for decreasing.

  WHY THE SIGN CHART WORKS:

    Between consecutive breakpoints, the sign of f' cannot change
    (because f' is continuous on each open interval by continuity
    of polynomial, rational, trig, exp, log derivatives on their
    domains). So one test point per interval determines the sign on
    the entire interval.

  THE CAVEAT:

    If f' has a zero INSIDE an interval without being a breakpoint
    (which can only happen if f' is not continuous, or if we missed a
    solution of f' = 0), the sign could change undetected. So always
    solve f'(x) = 0 completely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find the intervals of increase and decrease" problem follows the same procedure.

  STEP 1 DOMAIN.

    Find where f is defined. Note any excluded values (denominator
    zeros, log-domain restrictions, etc.). These become breakpoints
    in the sign chart.

  STEP 2 DIFFERENTIATE.

    Compute f'(x). Factor or simplify if possible.

  STEP 3 CRITICAL NUMBERS.

    Solve f'(x) = 0. List all solutions in the domain.
    Identify points where f'(x) DNE (but f is defined).
    Combine all breakpoints (critical numbers + domain exclusions).

  STEP 4 SIGN CHART.

    Plot the breakpoints on a number line. Pick a test point in each
    interval. Evaluate f'(test point) and record the sign.

  STEP 5 INTERPRET.

    • f' > 0 on an interval ⇒ increasing.
    • f' < 0 on an interval ⇒ decreasing.

  STEP 6 STATE THE CONCLUSION.

    List the intervals of increase and decrease in interval notation.
    Use open intervals (concavity is typically stated on open
    intervals; at critical numbers, the function is momentarily flat
    but still part of the increasing/decreasing behavior).

  STEP 7 (OPTIONAL) IDENTIFY EXTREMA.

    If asked to classify extrema, use the sign changes:
      + → − ⇒ local maximum.
      − → + ⇒ local minimum.
      no change ⇒ neither.

  A NOTE ON THE CONNECTION TO THE FIRST DERIVATIVE TEST:

    Steps 1–6 give you the increasing/decreasing intervals. Step 7 is
    the First Derivative Test it takes the sign chart one step
    further to classify the critical points. The two topics are
    intimately linked: increasing/decreasing is the "what," and the
    First Derivative Test is the "so what."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 1 QUADRATIC (f(x) = x² − 4x + 3)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest example a parabola with one critical point.

  THE FUNCTION: f(x) = x² − 4x + 3.

  STEP 1 DOMAIN.

    Polynomial ⇒ domain = ℝ.

  STEP 2 DIFFERENTIATE.

    f'(x) = 2x − 4.

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  2x − 4 = 0  ⇒  x = 2.

    f' exists everywhere (polynomial). No other breakpoints.

  STEP 4 SIGN CHART.

    Breakpoint: x = 2.
    Intervals: (−∞, 2), (2, ∞).

    Test x = 0: f'(0) = −4 < 0 → −.
    Test x = 3: f'(3) = 2 > 0 → +.

    Sign chart:

      Interval    | (−∞, 2) | 2 | (2, ∞)
      ────────────┼─────────┼───┼────────
      f'(x)       |    −    | 0 |    +
      f(x)        |    ↘    | min|   ↗

  STEP 5 INTERPRET.

    f is DECREASING on (−∞, 2).
    f is INCREASING on (2, ∞).

  STEP 6 CONCLUSION.

    Increasing on (2, ∞); decreasing on (−∞, 2).

  STEP 7 LOCAL MINIMUM.

    At x = 2, f' changes − to + ⇒ local minimum.
    f(2) = 4 − 8 + 3 = −1. Local minimum at (2, −1).

  INTERPRETATION:

    The parabola opens upward, with vertex at (2, −1). The function
    falls until x = 2, then rises. This is exactly what the sign chart
    shows.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 2 DOWNWARD PARABOLA (f(x) = −x² + 4x + 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mirror image increasing then decreasing.

  THE FUNCTION: f(x) = −x² + 4x + 1.

  STEP 1 DOMAIN. ℝ.

  STEP 2 DERIVATIVE. f'(x) = −2x + 4.

  STEP 3 CRITICAL NUMBERS. f'(x) = 0 ⇒ x = 2.

  STEP 4 SIGN CHART.

    Test x = 0: f'(0) = 4 > 0 → +.
    Test x = 3: f'(3) = −2 < 0 → −.

    Interval    | (−∞, 2) | 2 | (2, ∞)
    ────────────┼─────────┼───┼────────
    f'(x)       |    +    | 0 |    −
    f(x)        |    ↗    | max|   ↘

  STEP 5 INTERPRET.

    f is INCREASING on (−∞, 2).
    f is DECREASING on (2, ∞).

  STEP 6 LOCAL MAXIMUM.

    At x = 2, f' changes + to − ⇒ local maximum.
    f(2) = −4 + 8 + 1 = 5. Local maximum at (2, 5).

  INTERPRETATION:

    The parabola opens downward, with vertex at (2, 5). The function
    rises to the peak and then falls. The sign chart +/− confirms the
    local maximum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 3 CUBIC (f(x) = x³ − 3x² − 9x + 5)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cubic with two critical points one max, one min.

  THE FUNCTION: f(x) = x³ − 3x² − 9x + 5.

  STEP 1 DOMAIN. ℝ.

  STEP 2 DERIVATIVE.

    f'(x) = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 3 or x = −1.

  STEP 4 SIGN CHART.

    Breakpoints: x = −1, x = 3.
    Intervals: (−∞, −1), (−1, 3), (3, ∞).

    Test x = −2: f'(−2) = 3(−5)(−1) = 15 > 0 → +.
    Test x = 0: f'(0) = 3(−3)(1) = −9 < 0 → −.
    Test x = 4: f'(4) = 3(1)(5) = 15 > 0 → +.

    Interval    | (−∞, −1) | −1 | (−1, 3) | 3 | (3, ∞)
    ────────────┼──────────┼────┼─────────┼───┼────────
    f'(x)       |    +     | 0  |    −    | 0 |    +
    f(x)        |    ↗     | max|    ↘    | min|   ↗

  STEP 5 INTERPRET.

    f is INCREASING on (−∞, −1) ∪ (3, ∞).
    f is DECREASING on (−1, 3).

  STEP 6 CONCLUSION.

    Local max at x = −1: f(−1) = −1 − 3 + 9 + 5 = 10.
    Local min at x = 3: f(3) = 27 − 27 − 27 + 5 = −22.

  INTERPRETATION:

    The cubic rises, peaks at (−1, 10), falls through an inflection
    point, reaches a valley at (3, −22), then rises. The sign chart +/−/+
    is the signature of a cubic with one local max and one local min.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 4 "NO SIGN CHANGE" (f(x) = x³)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A critical point where the function never turns.

  THE FUNCTION: f(x) = x³.

  STEP 1 DOMAIN. ℝ.

  STEP 2 DERIVATIVE. f'(x) = 3x².

  STEP 3 CRITICAL NUMBERS. f'(x) = 0  ⇒  x = 0.

  STEP 4 SIGN CHART.

    Intervals: (−∞, 0), (0, ∞).

    Test x = −1: f'(−1) = 3 > 0 → +.
    Test x = 1: f'(1) = 3 > 0 → +.

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f'(x)       |    +    | 0 |    +
    f(x)        |    ↗    | flat|  ↗

  STEP 5 INTERPRET.

    f is INCREASING on (−∞, 0) AND on (0, ∞). Indeed, f is
    increasing on all of ℝ (since f' ≥ 0 everywhere, with equality
    only at x = 0).

  STEP 6 CONCLUSION.

    f is increasing on ℝ. The critical point at x = 0 is NOT a
    local extremum (no sign change).

  INTERPRETATION:

    The cubic y = x³ rises everywhere, momentarily flattening at the
    origin. The critical point is an inflection point (with horizontal
    tangent), not a turning point. This example is the classic
    counterexample to "f'(c) = 0 means c is an extremum."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 5 RATIONAL FUNCTION (f(x) = (x − 1)/(x + 1))
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational function where the domain break matters.

  THE FUNCTION: f(x) = (x − 1)/(x + 1).

  STEP 1 DOMAIN.

    Denominator x + 1 ≠ 0  ⇒  x ≠ −1.

    Domain: (−∞, −1) ∪ (−1, ∞).

  STEP 2 DERIVATIVE (QUOTIENT RULE).

    f'(x) = [(1)(x + 1) − (x − 1)(1)] / (x + 1)²
          = (x + 1 − x + 1) / (x + 1)²
          = 2 / (x + 1)².

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0: no solution (numerator is 2, never 0).

    f'(x) DNE at x = −1, but x = −1 is not in the domain (it is a
    vertical asymptote, not a critical number in the interior).

    No critical numbers.

  STEP 4 SIGN CHART.

    Breakpoint: x = −1 (domain exclusion).

    Intervals: (−∞, −1), (−1, ∞).

    For any x ≠ −1: 2 > 0 and (x + 1)² > 0, so f'(x) > 0.

    Interval    | (−∞, −1) | −1 (DNE) | (−1, ∞)
    ────────────┼──────────┼──────────┼────────
    f'(x)       |    +     |   DNE    |    +
    f(x)        |    ↗     |  asympt  |    ↗

  STEP 5 INTERPRET.

    f is INCREASING on (−∞, −1) AND on (−1, ∞).

  STEP 6 CONCLUSION.

    Increasing on (−∞, −1) and on (−1, ∞).

    The two intervals are stated SEPARATELY because f is not defined
    at x = −1.

  WHAT NOT TO DO:

    Do NOT write "increasing on (−∞, −1) ∪ (−1, ∞)" as if the
    function were increasing across the asymptote. The function
    jumps from +∞ (just left of −1) to −∞ (just right of −1), which
    is a dramatic decrease; but the definition of "increasing on an
    interval" only applies ON each separate interval, not across a
    domain break.

  INTERPRETATION:

    The graph is the hyperbola y = (x − 1)/(x + 1), with a vertical
    asymptote at x = −1 and horizontal asymptote y = 1. Each branch
    is increasing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 6 TRIGONOMETRIC (f(x) = sin x on [0, 2π])
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with multiple critical points.

  THE FUNCTION: f(x) = sin x on [0, 2π].

  STEP 1 DOMAIN. [0, 2π] (given).

  STEP 2 DERIVATIVE. f'(x) = cos x.

  STEP 3 CRITICAL NUMBERS IN (0, 2π).

    cos x = 0  ⇒  x = π/2, x = 3π/2.

  STEP 4 SIGN CHART.

    Intervals: (0, π/2), (π/2, 3π/2), (3π/2, 2π).

    Test x = π/4 (in (0, π/2)):     cos(π/4) = √2/2 > 0 → +.
    Test x = π (in (π/2, 3π/2)):    cos(π) = −1 < 0 → −.
    Test x = 7π/4 (in (3π/2, 2π)):  cos(7π/4) = √2/2 > 0 → +.

    Interval    | (0, π/2) | π/2 | (π/2, 3π/2) | 3π/2 | (3π/2, 2π)
    ────────────┼──────────┼─────┼─────────────┼──────┼───────────
    f'(x)       |    +     |  0  |      −      |  0   |     +
    f(x)        |    ↗     | max |      ↘      | min  |     ↗

  STEP 5 INTERPRET.

    f is INCREASING on (0, π/2) ∪ (3π/2, 2π).
    f is DECREASING on (π/2, 3π/2).

  STEP 6 EXTREMA.

    Local max at x = π/2: f(π/2) = 1.
    Local min at x = 3π/2: f(3π/2) = −1.

  INTERPRETATION:

    The classic sine wave rises to its peak at π/2, falls to its
    trough at 3π/2, and rises again exactly as the sign chart
    describes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 7 EXPONENTIAL AND LOGARITHMIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two important examples where the monotonicity is clean and constant.

  f(x) = e^x:

    Domain: ℝ.
    f'(x) = e^x > 0 for all x.
    So f is INCREASING on all of ℝ.

    No critical numbers. The exponential curve rises everywhere.

  f(x) = e^(−x):

    Domain: ℝ.
    f'(x) = −e^(−x) < 0 for all x.
    So f is DECREASING on all of ℝ.

    No critical numbers. The decaying exponential falls everywhere.

  f(x) = ln x:

    Domain: (0, ∞).
    f'(x) = 1/x > 0 for all x > 0.
    So f is INCREASING on (0, ∞).

    No critical numbers. The logarithmic curve rises on its entire
    domain.

  WHY THESE MATTER:

    They are clean, unambiguous cases that show the derivative test
    at its simplest. They also illustrate that the derivative test
    is applied on the DOMAIN of the function (ln x is not increasing
    on x ≤ 0 because it is not defined there).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE 8 ABSOLUTE VALUE AND NON-DIFFERENTIABLE POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

How to handle critical points where f' does not exist.

  THE FUNCTION: f(x) = |x|.

  STEP 1 DOMAIN. ℝ.

  STEP 2 DERIVATIVE (PIECEWISE).

    f'(x) = −1 for x < 0.
    f'(x) = +1 for x > 0.
    f'(x) DNE at x = 0 (corner).

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0: no solution.

    f'(x) DNE at x = 0 (in domain).

    Critical number: x = 0.

  STEP 4 SIGN CHART.

    Intervals: (−∞, 0), (0, ∞).

    Test x = −1: f'(−1) = −1 < 0 → −.
    Test x = 1:  f'(1) = +1 > 0 → +.

    Interval    | (−∞, 0) | 0 (DNE) | (0, ∞)
    ────────────┼─────────┼─────────┼────────
    f'(x)       |    −    |   DNE   |   +
    f(x)        |    ↘    |   min   |   ↗

  STEP 5 INTERPRET.

    f is DECREASING on (−∞, 0).
    f is INCREASING on (0, ∞).

  STEP 6 EXTREMUM.

    At x = 0, the sign changes − to + ⇒ local minimum (0, 0).

  IMPORTANT POINT:

    The derivative does not exist at x = 0, but the increasing/
    decreasing analysis still works: you examine the sign of f' on
    each side of the critical point, where f' DOES exist. The corner
    point is the boundary between the two intervals.

  THE GENERAL RULE FOR NON-DIFFERENTIABLE CRITICAL POINTS:

    If f is continuous at c and f' has well-defined signs on both
    sides of c (even if f'(c) does not exist), then the intervals of
    increase and decrease are determined as usual, and the sign
    change at c (if any) is interpreted by the First Derivative Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 9 PIECEWISE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A piecewise function where the join point is a critical point.

  THE FUNCTION:

    f(x) = { x²      for x ≤ 1
             2 − x   for x > 1 }

  STEP 1 CONTINUITY AT THE JOIN.

    f(1⁻) = 1² = 1.
    f(1⁺) = 2 − 1 = 1.
    f(1) = 1.

    Continuous at x = 1.

  STEP 2 DERIVATIVE PIECEWISE.

    For x < 1: f'(x) = 2x.
    For x > 1: f'(x) = −1.
    At x = 1: f' DNE (corner).

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0 in (−∞, 1): 2x = 0 ⇒ x = 0. Critical.
    f'(x) = 0 in (1, ∞): none.
    f'(x) DNE at x = 1. Critical.

    Critical numbers: x = 0, x = 1.

  STEP 4 SIGN CHART.

    Intervals: (−∞, 0), (0, 1), (1, ∞).

    Test x = −1:    f'(−1) = −2 < 0 → −.
    Test x = 0.5:   f'(0.5) = 1 > 0 → +.
    Test x = 2:     f'(2) = −1 < 0 → −.

    Interval    | (−∞, 0) | 0 | (0, 1) | 1 (DNE) | (1, ∞)
    ────────────┼─────────┼───┼────────┼─────────┼────────
    f'(x)       |    −    | 0 |   +    |   DNE   |   −
    f(x)        |    ↘    | min|   ↗   |   max   |   ↘

  STEP 5 INTERPRET.

    f is DECREASING on (−∞, 0).
    f is INCREASING on (0, 1).
    f is DECREASING on (1, ∞).

  STEP 6 EXTREMA.

    At x = 0: sign change − to + ⇒ local min (0, 0).
    At x = 1: sign change + to − ⇒ local max (1, 1).

  IMPORTANT POINTS:

    • The piecewise function is continuous at the join, so the
      increasing/decreasing analysis across the join makes sense.

    • The join point x = 1 is a critical number (f' DNE), and the
      sign of f' changes there so it is a local maximum.

    • If the function were discontinuous at the join, the increasing/
      decreasing analysis across the join would NOT be valid (the
      function values would jump, violating the definition of
      increasing/decreasing on an interval).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. CONNECTION TO THE FIRST DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Increasing/decreasing analysis and the First Derivative Test are two sides of the same sign chart.

  THE INCREASING/DECREASING ANALYSIS:

    Produces the intervals where f' is positive and negative.
    Answers: "where does the function rise and fall?"

  THE FIRST DERIVATIVE TEST:

    Uses the same sign chart, plus the critical numbers, to classify
    the extrema.
    Answers: "which critical points are maxima, minima, or neither?"

  THE CONNECTION:

    The sign change of f' at a critical number is exactly what the
    First Derivative Test uses:
      + → − ⇒ local maximum.
      − → + ⇒ local minimum.
      no change ⇒ neither.

    The increasing/decreasing intervals tell you the DIRECTION of
    the function; the First Derivative Test tells you the TURNING
    POINTS.

  THE LOGICAL SEQUENCE:

    Increasing/decreasing analysis comes FIRST. It requires finding
    the sign chart. The First Derivative Test comes SECOND. It reuses
    the same sign chart to classify the critical points.

  WHY THEY ARE OFTEN TAUGHT TOGETHER:

    Both are direct applications of the sign of f'. Both use the same
    procedure (differentiate, find critical numbers, sign-test
    intervals). The only difference is what you conclude at the end:
    intervals of increase/decrease vs. classification of extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. CONNECTION TO CURVE SKETCHING AND OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Increasing/decreasing analysis is one of the four pillars of curve sketching and the foundation of optimization.

  IN CURVE SKETCHING:

    The four pillars are:
      1. Domain and asymptotes (the "frame").
      2. First-derivative analysis (direction, extrema).
      3. Second-derivative analysis (curvature, inflection points).
      4. End behaviour (tails).

    Increasing/decreasing analysis supplies pillar 2. Without it,
    the sketch has no direction, and you cannot place the peaks and
    valleys.

  IN OPTIMIZATION:

    The first step of any optimization problem is to find the
    critical points. The next step is to classify them which
    requires increasing/decreasing analysis (or the equivalent
    derivative tests). The intervals of increase/decrease tell you
    which critical points are maxima, minima, or neither, and hence
    where the absolute extrema might be.

  IN ECONOMICS:

    Increasing/decreasing of a cost, revenue, or profit function
    tells you whether the economic quantity is rising or falling as
    production rises. Coupled with concavity, this gives the
    marginal analysis (diminishing returns vs. economies of scale).

  IN PHYSICS:

    If s(t) is position, then increasing/decreasing of s tells you
    the direction of motion (v = s' > 0: moving forward; v < 0:
    moving backward).

  THE COMMON THREAD:

    Wherever a function's qualitative behaviour matters, the sign of
    f' matters. Increasing/decreasing analysis is the first
    qualitative question you can answer about a differentiable
    function, and it is the entry point to all the deeper questions
    (extrema, concavity, optimization).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Assuming f'(c) = 0 means c is an extremum.
    The most common error. f'(c) = 0 means the tangent is horizontal
    at c, not that the function turns around. Example: f(x) = x³
    at x = 0.

  MISTAKE 2: Stopping after solving f'(x) = 0.
    Finding the critical numbers is only the first part of the
    analysis. You must also sign-test f' on the intervals between them
    to determine increase/decrease.

  MISTAKE 3: Forgetting the domain.
    The intervals of increase/decrease are stated on the DOMAIN of f.
    Excluded values (asymptotes, denominator zeros) break the interval
    and must be treated as breakpoints. Example: f(x) = 1/x.

  MISTAKE 4: Combining intervals across a domain break.
    For f(x) = 1/x, do NOT say "increasing on (−∞, 0) ∪ (0, ∞)." Each
    interval is separate. The function "jumps" at x = 0, so it is not
    monotonic across the asymptote.

  MISTAKE 5: Using f' to determine concavity.
    Concavity is determined by f'', not f'. Increasing/decreasing
    (f') and concavity (f'') are independent.

  MISTAKE 6: Confusing "increasing" with "concave up."
    f(x) = √x is increasing AND concave down. f(x) = 1/x on (0, ∞)
    is decreasing AND concave up. Do not conflate the two.

  MISTAKE 7: Forgetting non-differentiable critical points.
    If f'(c) DNE (corner, cusp, vertical tangent), then c is a
    critical number. Example: f(x) = |x| at x = 0.

  MISTAKE 8: Mis-identifying the sign of f' on an interval.
    Always pick a test point in each interval and evaluate f'
    explicitly. Do not guess.

  MISTAKE 9: Reporting the intervals incorrectly (with closed brackets
    at critical numbers).

    It is usually acceptable to state intervals of increase/decrease
    as open (e.g., "increasing on (0, ∞)") or as closed-at-the-
    critical-number (e.g., "increasing on [0, ∞)"). But the standard
    convention is OPEN intervals, because the function is momentarily
    flat at the critical point and does not strictly increase there.
    Use open intervals for consistency.

  MISTAKE 10: Ignoring the possibility that f' has no real zeros.
    If f'(x) ≠ 0 everywhere, the function is monotonic on its entire
    domain (e.g., f(x) = e^x is increasing; f(x) = e^(−x) is
    decreasing). No breakpoints but you still need to state the
    interval.

  MISTAKE 11: Treating "no sign change" as an extremum.
    + → + or − → − means the function continues in the same
    direction. The critical point is not a max or min.

  MISTAKE 12: Applying the analysis at a discontinuity.
    Increasing/decreasing is defined on intervals where f is defined
    and monotonic. If f is discontinuous at c, the analysis on either
    side of c is separate.

  MISTAKE 13: Forgetting that f'(c) = 0 is a necessary but not
    sufficient condition for an interior extremum of a differentiable
    function.

    Every interior local extremum of a differentiable function is a
    critical number, but not every critical number is an extremum.

  MISTAKE 14: Using the second derivative to determine increase/
    decrease.

    The sign of f' determines direction; the sign of f'' determines
    curvature. Do not use f'' for increasing/decreasing analysis.

  MISTAKE 15: Mis-interpreting the sign chart at the critical numbers.
    The sign chart records the sign of f' on the OPEN intervals
    between critical numbers, not at the critical numbers themselves.
    At the critical numbers, f'(c) = 0 (or DNE), and the
    classification of the critical point comes from the sign change
    across it, not from f'(c) alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Increasing: x₁ < x₂ ⇒ f(x₁) < f(x₂).
    Decreasing: x₁ < x₂ ⇒ f(x₁) > f(x₂).

  THE DERIVATIVE RULE
    f'(x) > 0 on an interval  ⇒  increasing there.
    f'(x) < 0 on an interval  ⇒  decreasing there.
    f'(x) = 0 at an isolated point  ⇒  tangent is horizontal
                                      (candidate critical point).

  THE SIGN-CHART PATTERNS
    + → −  ⇒  local maximum (increasing, then decreasing).
    − → +  ⇒  local minimum (decreasing, then increasing).
    + → +  or − → −  ⇒  no extremum.

  THE SYSTEMATIC PROCEDURE
    1. Find the domain of f.
    2. Compute f'(x).
    3. Find critical numbers: f'(x) = 0 or f'(x) DNE (with f defined).
    4. Plot critical numbers and domain exclusions as breakpoints.
    5. Sign-test f' on each interval (pick a test point).
    6. State intervals of increase (f' > 0) and decrease (f' < 0).
    7. (Optional) Classify critical points via sign changes.

  THE FORMAL THEOREM
    If f is continuous on [a, b] and differentiable on (a, b):
      f' > 0 on (a, b) ⇒ f increasing on [a, b].
      f' < 0 on (a, b) ⇒ f decreasing on [a, b].
      f' = 0 on (a, b) ⇒ f constant on [a, b].

  THE PROOF
    Via the Mean Value Theorem: for x₁ < x₂, f(x₂) − f(x₁) =
    f'(c)(x₂ − x₁) for some c in (x₁, x₂). The sign of f'(c) equals
    the sign of f(x₂) − f(x₁).

  THE CONVERSE CAVEAT
    f increasing does NOT imply f' > 0 (counterexample: x³ at 0).
    The derivative test is sufficient, not necessary.

  THE DOMAIN BREAK
    If f is undefined at c, do NOT combine the intervals on either
    side. State increase/decrease on each interval SEPARATELY.

  THE CONNECTION TO EXTREMA
    Sign change of f' at c:
      + → −  ⇒  local max.
      − → +  ⇒  local min.
      no change ⇒  neither.

  WORKED EXAMPLES (summary)
    f(x) = x² − 4x + 3: decreasing (−∞, 2), increasing (2, ∞); min (2, −1).
    f(x) = −x² + 4x + 1: increasing (−∞, 2), decreasing (2, ∞); max (2, 5).
    f(x) = x³ − 3x² − 9x + 5: increasing (−∞, −1) ∪ (3, ∞),
      decreasing (−1, 3); max (−1, 10), min (3, −22).
    f(x) = x³: increasing on ℝ; no extremum (flat inflection at 0).
    f(x) = (x − 1)/(x + 1): increasing on (−∞, −1) and on (−1, ∞);
      no extrema (vertical asymptote at x = −1).
    f(x) = sin x on [0, 2π]: increasing (0, π/2) ∪ (3π/2, 2π),
      decreasing (π/2, 3π/2); max (π/2, 1), min (3π/2, −1).
    f(x) = e^x: increasing on ℝ; no critical numbers.
    f(x) = e^(−x): decreasing on ℝ; no critical numbers.
    f(x) = ln x: increasing on (0, ∞); no critical numbers.
    f(x) = |x|: decreasing (−∞, 0), increasing (0, ∞); min (0, 0).
    f(x) piecewise: decreasing (−∞, 0), increasing (0, 1), decreasing
      (1, ∞); min (0, 0), max (1, 1).

  COMMON ERRORS
    Assuming f'(c) = 0 means extremum (counterexample: x³ at 0).
    Stopping after f'(x) = 0 without sign-testing.
    Forgetting the domain or domain breaks.
    Combining intervals across an asymptote.
    Using f' for concavity.
    Confusing "increasing" with "concave up."
    Forgetting non-differentiable critical points.
    Mis-reporting the sign on an interval.
    Treating "no sign change" as an extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Increasing and decreasing analysis is the simplest qualitative
  question the derivative can answer. It converts the sign of f' at
  each point into a global statement about the direction of the
  function on an interval. Every deeper theorem in differential
  calculus the First Derivative Test, concavity, curve sketching,
  optimization, the MVT itself builds on this foundation.

The five operational truths:

  1. The sign of f' is the direction of f.
       f'(x) > 0 means the function rises as x increases; f'(x) < 0
       means it falls. This is the definition-level content of the
       derivative test, and it is what every subsequent analysis
       (extremum classification, curve sketching, optimization)
       builds on.

  2. The interval is everything.
       Increasing/decreasing is stated on intervals, not at points.
       A single point where f'(x) > 0 tells you almost nothing; an
       entire interval where f'(x) > 0 tells you the function is
       increasing there. This is why we build sign charts to
       organize the sign of f' on each interval.

  3. Critical numbers and domain breaks split the domain.
       The intervals of increase/decrease are determined by the
       critical numbers (f' = 0 or f' DNE) and by any excluded values
       in the domain. Each interval is treated separately. In
       particular, do not combine intervals across a vertical
       asymptote or a discontinuity.

  4. The sign change of f' at a critical number classifies the point.
       + → − means local max; − → + means local min; no change means
       neither. The First Derivative Test is exactly this observation,
       applied to the classification of critical points. Increasing/
       decreasing analysis is the "direction" half; the First
       Derivative Test is the "turning points" half.

  5. The derivative test is sufficient, not necessary.
       f' > 0 on an interval guarantees f is increasing there, but f
       can be increasing even when f' = 0 at isolated points (x³) or
       when f' does not exist at isolated points (x^(1/3)). The test
       is a powerful sufficient condition that covers the vast
       majority of elementary functions, and it is what makes
       monotonicity a calculus question rather than a pure ordering
       question.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f' is computable.
    Sign of f'  →  direction (increasing/decreasing).
    Sign chart  →  intervals of monotonicity.
    Sign changes  →  classification of critical points (First
      Derivative Test).
    Combined with f''  →  curve sketching (direction + curvature).
    Combined with endpoints  →  absolute extrema (closed-interval
      method).

  The topic connects to:

    • The Mean Value Theorem: the theoretical justification for
      "f' > 0 ⇒ increasing" (via the MVT's difference quotient
      formula).

    • The First Derivative Test: the direct application of sign
      changes to classify extrema.

    • Concavity: the second-derivative counterpart, which together
      with increasing/decreasing gives the four shape combinations.

    • Curve sketching: increasing/decreasing is one of the four
      pillars of the complete graph.

    • Optimization: increasing/decreasing tells you where the
      critical points are and how to classify them; the closed-
      interval method then finds absolute extrema.

    • Applications in economics, physics, biology: wherever the sign
      of a rate of change has qualitative meaning (rising/falling,
      speeding up/slowing down, growing/shrinking).

  The single most important formula:
    f'(x) > 0 on an interval  ⇒  f is increasing there.
    f'(x) < 0 on an interval  ⇒  f is decreasing there.

  The single most important discipline:
    Find the domain, differentiate, find all critical numbers (both
    kinds), sign-test f' on every interval, and state the intervals
    of increase and decrease. Do not confuse f'(c) = 0 with an
    extremum. Do not use f' for concavity. Do not combine intervals
    across domain breaks. Every increasing/decreasing problem reduces
    to this sequence, and every common error is a failure to follow
    it.
  `,
  examples: [
    "f(x) = x² − 4x + 3: f'(x) = 2x − 4, critical x = 2; f' < 0 on (−∞, 2) (decreasing), f' > 0 on (2, ∞) (increasing); local min at (2, −1)",
    "f(x) = −x² + 4x + 1: f'(x) = −2x + 4, critical x = 2; f' > 0 on (−∞, 2) (increasing), f' < 0 on (2, ∞) (decreasing); local max at (2, 5)",
    "f(x) = x³ − 3x² − 9x + 5: f'(x) = 3(x−3)(x+1), critical x = −1, 3; increasing on (−∞, −1) ∪ (3, ∞), decreasing on (−1, 3); max (−1, 10), min (3, −22)",
    "f(x) = x³: f'(x) = 3x² ≥ 0, increasing on ℝ; critical point x = 0 is NOT an extremum (+ → +)",
    "f(x) = x⁵: f'(x) = 5x⁴ ≥ 0, increasing on ℝ; critical x = 0 is NOT an extremum (+ → +)",
    "f(x) = −x³: f'(x) = −3x² ≤ 0, decreasing on ℝ; critical x = 0 is NOT an extremum (− → −)",
    "f(x) = x⁴ − 4x²: f'(x) = 4x(x−√2)(x+√2), critical x = −√2, 0, √2; increasing on (−√2, 0) ∪ (√2, ∞), decreasing on (−∞, −√2) ∪ (0, √2); min at ±√2 (value −4), max at 0 (value 0)",
    "f(x) = x⁴: f'(x) = 4x³, critical x = 0; decreasing on (−∞, 0), increasing on (0, ∞); local min (0, 0)",
    "f(x) = |x|: f'(x) = −1 for x < 0, +1 for x > 0, DNE at 0; decreasing (−∞, 0), increasing (0, ∞); local min (0, 0)",
    "f(x) = x^(2/3): f'(x) = 2/(3·x^(1/3)) for x ≠ 0, DNE at 0; decreasing (−∞, 0), increasing (0, ∞); local min (0, 0) at the cusp",
    "f(x) = x^(1/3): f'(x) = (1/3)·x^(−2/3) > 0 for x ≠ 0, DNE at 0; increasing on ℝ (including across x = 0); critical x = 0 is not an extremum",
    "f(x) = e^x: f'(x) = e^x > 0 for all x; increasing on ℝ; no critical numbers",
    "f(x) = e^(−x): f'(x) = −e^(−x) < 0 for all x; decreasing on ℝ; no critical numbers",
    "f(x) = ln x: f'(x) = 1/x > 0 for x > 0; increasing on (0, ∞); no critical numbers",
    "f(x) = sin x on [0, 2π]: f'(x) = cos x, critical x = π/2, 3π/2; increasing on (0, π/2) ∪ (3π/2, 2π), decreasing on (π/2, 3π/2); max (π/2, 1), min (3π/2, −1)",
    "f(x) = cos x on [0, 2π]: f'(x) = −sin x, critical x = π (in interior); decreasing on (0, π), increasing on (π, 2π); local min (π, −1)",
    "f(x) = (x − 1)/(x + 1): f'(x) = 2/(x+1)² > 0 for x ≠ −1; increasing on (−∞, −1) and on (−1, ∞) stated SEPARATELY because x = −1 is not in the domain",
    "f(x) = 1/x: f'(x) = −1/x² < 0 for x ≠ 0; decreasing on (−∞, 0) and on (0, ∞) stated separately",
    "f(x) = x + 1/x: f'(x) = 1 − 1/x² = (x² − 1)/x², critical x = ±1 (both in domain x ≠ 0); increasing on (−∞, −1) and (1, ∞), decreasing on (−1, 0) and (0, 1); local max (−1, −2), local min (1, 2)",
    "f(x) piecewise {x² for x ≤ 1; 2 − x for x > 1}: continuous at x = 1; f'(x) = 2x for x < 1, −1 for x > 1, DNE at x = 1; decreasing (−∞, 0), increasing (0, 1), decreasing (1, ∞); min (0, 0), max (1, 1)",
    "f(x) = x² on [−3, 1]: f'(x) = 2x, critical x = 0; decreasing on (−3, 0), increasing on (0, 1); combining with endpoints f(−3) = 9, f(0) = 0, f(1) = 1 gives absolute max 9 at x = −3 and absolute min 0 at x = 0",
    "The derivative theorem (via MVT): if f' > 0 on (a, b), then f is increasing on [a, b]; proof uses f(x₂) − f(x₁) = f'(c)(x₂ − x₁) with x₁ < x₂ and f'(c) > 0",
    "Sufficient-not-necessary: f(x) = x³ is increasing on ℝ even though f'(0) = 0 (the derivative test does not require f' > 0 everywhere; it only requires f' ≥ 0 with f' = 0 only at isolated points)",
    "Domain break: for f(x) = (x − 1)/(x + 1), increasing on (−∞, −1) and on (−1, ∞) do NOT combine into (−∞, −1) ∪ (−1, ∞) as if the function increases across x = −1; the vertical asymptote splits the domain",
    "Sign changes and classification: at a critical point, + → − ⇒ local max, − → + ⇒ local min, + → + or − → − ⇒ neither",
    "Common error: assuming f'(c) = 0 means an extremum counterexample x³ at x = 0 (increasing on both sides, no turn)",
    "Common error: stopping after finding critical numbers must sign-test f' on intervals",
    "Common error: forgetting the domain excluded values break the intervals",
    "Common error: combining intervals across a vertical asymptote or discontinuity",
    "Common error: using f'' to determine increasing/decreasing use f'",
    "Common error: confusing 'increasing' with 'concave up' they are independent (√x is increasing and concave down)",
    "Common error: forgetting non-differentiable critical points (|x|, x^(2/3), corners, cusps, vertical tangents)",
    "The Big Idea: f' > 0 ⇒ increasing, f' < 0 ⇒ decreasing; sign chart of f' between critical numbers and domain breaks gives the intervals; sign changes classify extrema; the derivative test is the foundation for the First Derivative Test, curve sketching, and optimization",
  ],
};

export default topic;