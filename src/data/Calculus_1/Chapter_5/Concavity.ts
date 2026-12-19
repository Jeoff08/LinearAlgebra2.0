// filename: concavity.ts

const topic = {
  id: "concavity",
  title: "Concavity",
  summary:
    "The way a function's graph bends upward (concave up) or downward (concave down), determined by the sign of the second derivative: f''(x) > 0 means concave up (cup-shaped, slopes increasing), f''(x) < 0 means concave down (cap-shaped, slopes decreasing). Concavity is independent of increasing/decreasing behaviour: the first derivative gives direction (f' > 0 increasing, f' < 0 decreasing), while the second derivative gives curvature. An inflection point is a point on the graph where the concavity actually changes possible only where f''(x) = 0 or f''(x) does not exist, but requiring a genuine sign change of f'' on either side. Concavity underlies the Second Derivative Test for local extrema (f'(c) = 0 and f''(c) > 0 ⇒ local minimum; f'(c) = 0 and f''(c) < 0 ⇒ local maximum), and it is essential for curve sketching, optimization, and interpreting physical quantities like acceleration (f''(t) is the rate of change of velocity). This treatment develops the formal definitions, the slope-based intuition, the four sign combinations of f' and f'', a full catalogue of worked examples (quadratic, cubic, quartic, rational, trigonometric, exponential, logarithmic), the systematic procedure for finding intervals of concavity and inflection points, the connection to the Second Derivative Test, the real-world motion interpretation, and the fifteen common mistakes that lead to wrong answers.",
  details: `
Concavity is the calculus of curvature. The first derivative tells you which way a function is going (up or down); the second derivative tells you how the graph bends (like a cup or like a cap). Together they give a complete qualitative picture of the graph direction plus curvature which is the foundation of curve sketching and the Second Derivative Test.

The one-sentence idea:

  Concavity describes how the graph bends: concave up (cup-shaped) when
  f''(x) > 0, concave down (cap-shaped) when f''(x) < 0. An inflection
  point is where the concavity actually changes.

The one-formula summary:

  CONCAVITY:

    Concave up:    f''(x) > 0 on an interval  (slopes are increasing).
    Concave down:  f''(x) < 0 on an interval  (slopes are decreasing).

  INFLECTION POINT:

    A point c is an inflection point of f if:
      (i)  f is continuous at c, AND
      (ii) f changes concavity at c (from up to down, or down to up).

    A necessary condition (for twice-differentiable f) is f''(c) = 0 or
    f''(c) does not exist. But this is NOT sufficient the sign of f''
    must actually change across c.

  SECOND DERIVATIVE TEST (for local extrema):

    If f'(c) = 0:
      • f''(c) > 0  ⇒  local MINIMUM at c.
      • f''(c) < 0  ⇒  local MAXIMUM at c.
      • f''(c) = 0  ⇒  INCONCLUSIVE (use the First Derivative Test).

  THE FIRST-SECOND DERIVATIVE CONTRAST:

    f'(x)  →  direction (increasing/decreasing).
    f''(x) →  curvature (concave up/concave down).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Concavity is about how a curve bends. Imagine tracing the graph from left to right is the curve turning upward (like the inside of a cup) or turning downward (like the outside of an umbrella)?

  THE TWO TYPES:

    • CONCAVE UP: the graph bends upward. Slopes are increasing as you
      move right: e.g., −3, −2, −1, 0, 1, 2, 3. The tangent lines get
      progressively steeper (or less negative). The graph looks like a
      cup opening upward.

    • CONCAVE DOWN: the graph bends downward. Slopes are decreasing as
      you move right: e.g., 3, 2, 1, 0, −1, −2, −3. The tangent lines get
      progressively less steep (or more negative). The graph looks like an
      upside-down cup.

  THE KEY DISTINCTION:

    Concavity is NOT about whether the function is increasing or
    decreasing. Those are governed by the first derivative. Concavity is
    about how the SLOPE ITSELF is changing. That is governed by the
    second derivative.

    Example: f(x) = x² on (−∞, ∞) is concave up EVERYWHERE but it is
    decreasing on (−∞, 0) and increasing on (0, ∞). Concavity is constant
    while the direction changes.

    Example: f(x) = x³ on (−∞, ∞) is increasing EVERYWHERE but it is
    concave down on (−∞, 0) and concave up on (0, ∞). Direction is
    constant while concavity changes.

    So the two concepts are genuinely independent: you need both to
    describe a graph.

  WHY CONCAVITY MATTERS:

    • Curve sketching: direction alone is not enough to sketch a graph.
      Knowing whether the curve bends up or down is essential for
      drawing an accurate picture.

    • Optimization: the Second Derivative Test uses concavity to
      classify critical points as maxima or minima.

    • Physics: the second derivative of position is acceleration, so
      concavity of the position graph tells you whether the object is
      accelerating (concave up) or decelerating (concave down).

    • Economics: the second derivative of a cost, revenue, or profit
      function tells you whether marginal cost/revenue/profit is rising
      or falling (diminishing returns vs. economies of scale).

    • Inflection points: points where concavity changes are often
      economically or physically meaningful (e.g., the point of
      diminishing returns, the point of maximum rate of change).

  THE CENTRAL RULE:

    Concavity is completely determined by the sign of f''(x) on an
    interval:

      f''(x) > 0 on an interval  ⇒  concave up on that interval.
      f''(x) < 0 on an interval  ⇒  concave down on that interval.

    Inflection points occur where this sign changes (subject to the
    caveats discussed in §6 and §7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are several equivalent ways to define concavity; the derivative-based characterization is the most useful in calculus.

  DEFINITION 1 (SLOPE-BASED, INFORMAL):

    f is CONCAVE UP on an interval I if the slopes of the tangent lines
    to f are increasing as x increases through I.

    f is CONCAVE DOWN on an interval I if the slopes are decreasing as
    x increases through I.

  DEFINITION 2 (DERIVATIVE-BASED, FORMAL):

    Suppose f is twice differentiable on an open interval I.

    • f is CONCAVE UP on I if f''(x) > 0 for all x ∈ I.

    • f is CONCAVE DOWN on I if f''(x) < 0 for all x ∈ I.

  DEFINITION 3 (CHORD-BASED, GEOMETRIC):

    f is CONCAVE UP on I if, for any two points (a, f(a)) and (b, f(b))
    on the graph with a < b, the chord joining them lies ABOVE the graph
    on [a, b]. Equivalently, the graph lies below its chords it "bows"
    downward when viewed from above, which looks like a cup.

    f is CONCAVE DOWN on I if the chord lies BELOW the graph on [a, b].
    The graph lies above its chords it "bows" upward, which looks like
    a cap.

    This definition does not require differentiability and is the
    rigorous geometric version. The derivative-based Definition 2 is
    equivalent when f is twice differentiable.

  DEFINITION 4 (MIDPOINT FORM):

    f is CONCAVE UP on I if:

      f((x + y)/2) ≤ [f(x) + f(y)]/2   for all x, y ∈ I.

    In words: the function value at the midpoint is at most the average
    of the endpoint values. (For concave down, the inequality is reversed.)

    This is the inequality version of Definition 3 and is used extensively
    in convex analysis.

  DEFINITION (INFLECTION POINT):

    A point (c, f(c)) on the graph of f is an INFLECTION POINT if:

    (i)  f is continuous at c, AND
    (ii) f changes concavity at c (from concave up on one side to
         concave down on the other, or vice versa).

    In the twice-differentiable case, a necessary condition is f''(c) = 0
    or f''(c) does not exist (because if f''(c) ≠ 0 and f'' is continuous,
    then f'' has the same sign on a neighbourhood of c, so no change of
    concavity is possible).

  STRUCTURAL POINTS:

    • Concavity is defined on INTERVALS, not points. It is a property of
      an entire interval.

    • Concavity is distinct from increasing/decreasing. A function can be
      increasing and concave up, increasing and concave down, decreasing
      and concave up, or decreasing and concave down (see §5).

    • Inflection points require a genuine CHANGE of concavity. A point
      where f'' = 0 but the sign of f'' does NOT change is not an
      inflection point (see §7).

    • A point where f'' does not exist can be an inflection point (e.g.,
      f(x) = x^(1/3) at x = 0, where f'' is undefined but the concavity
      changes from down to up).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY THE SECOND DERIVATIVE DETERMINES CONCAVITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative is the derivative of the first derivative. So f'' tells you the rate of change of the slope f'. If f'' > 0, the slope is increasing; if f'' < 0, the slope is decreasing. And the increase or decrease of the slope directly determines whether the curve bends upward or downward.

  THE ARGUMENT:

    • f'(x) is the slope of the tangent line at x.
    • f''(x) is the rate of change of f'(x) with respect to x.
    • If f''(x) > 0, then f'(x) is increasing as x increases the
      slopes are rising. This means the tangent lines are getting steeper
      (or less negative), and the graph bends upward. This is concave up.
    • If f''(x) < 0, then f'(x) is decreasing as x increases the
      slopes are falling. The tangent lines are getting less steep (or
      more negative), and the graph bends downward. This is concave down.

  THE NUMERICAL ILLUSTRATION:

    Consider a concave up function. Its slopes might evolve as follows:

      x:       1     2     3     4     5
      f'(x):  -4    -2     0     2     4

    The slopes are INCREASING (−4 < −2 < 0 < 2 < 4), so f'' > 0, and the
    graph is concave up. Notice that the function is decreasing until
    x = 3 (where f' = 0) and increasing afterwards the direction changes
    while the concavity stays the same.

    Consider a concave down function:

      x:       1     2     3     4     5
      f'(x):   4     2     0    -2    -4

    The slopes are DECREASING, so f'' < 0, and the graph is concave down.

  WHY THIS IS EQUIVALENT TO THE CHORD DEFINITION:

    If the slopes are increasing (concave up), then the graph lies below
    any chord joining two of its points. This is because a curve whose
    tangent lines steepen as x increases must "bow" downward, so the chord
    lies above it. The two definitions are different perspectives on the
    same geometric fact.

  THE INTUITION:

    Think of walking along the curve. If you are turning LEFT (counter-
    clockwise) as you walk rightward, the curve is concave up (the slope
    is increasing). If you are turning RIGHT (clockwise), the curve is
    concave down (the slope is decreasing). This "turning left / turning
    right" intuition is a common way to visualize concavity in physics
    and engineering.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE GEOMETRIC INTERPRETATION CUP VS. CAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The geometric picture of concavity is captured by the everyday words "cup" and "cap."

  CONCAVE UP (CUP-SHAPED):

    The graph opens upward. Water poured into the graph from above would
    collect (the "bowl" holds it). Every chord of the graph lies above
    the graph.

    Visual mnemonic: a smile (∪).

    Tangents: as x increases, the tangent lines steepen, so the slopes
    go from negative (downhill) to zero (flat) to positive (uphill).
    The curve is "accelerating upward."

  CONCAVE DOWN (CAP-SHAPED):

    The graph opens downward. An umbrella held under rain would shed it
    (the cap deflects downward). Every chord of the graph lies below the
    graph.

    Visual mnemonic: a frown (∩).

    Tangents: as x increases, the tangent lines flatten out, so the
    slopes go from positive (uphill) to zero (flat) to negative (downhill).
    The curve is "accelerating downward."

  THE MNEMONIC:

    Concave UP = "holds water" (cup) = smile.
    Concave DOWN = "spills water" (cap) = frown.

  WHAT THE GEOMETRY DOES AND DOES NOT SAY:

    • Concavity is a property of the whole shape, not just of the slope.
      A function that is decreasing can still be concave up (the slope
      is negative but increasing toward zero the curve is flattening
      out as it descends).

    • A function that is increasing can be concave down (the slope is
      positive but decreasing the curve is flattening out as it rises).

    • Concavity does not tell you where the extrema are; it tells you the
      SHAPE of the curve between them.

  THE CHORD INTERPRETATION:

    Take two points on a concave-up graph and draw the straight line
    (chord) connecting them. The graph between them lies BELOW the chord.
    Take two points on a concave-down graph; the graph lies ABOVE the
    chord. This chord property is often the most useful geometric test,
    especially in convex analysis and inequalities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FOUR COMBINATIONS OF f' AND f''
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first derivative gives the DIRECTION (increasing or decreasing). The second gives the CURVATURE (concave up or concave down). Combining them gives four possibilities for the local behaviour of the graph.

  THE FOUR CASES:

    (1) f' > 0, f'' > 0: INCREASING and CONCAVE UP.
        The graph rises and bends upward (steepening). Sketch: rising
        curve that gets steeper.

    (2) f' > 0, f'' < 0: INCREASING and CONCAVE DOWN.
        The graph rises and bends downward (flattening). Sketch: rising
        curve that gets flatter.

    (3) f' < 0, f'' > 0: DECREASING and CONCAVE UP.
        The graph falls and bends upward (flattening). Sketch: falling
        curve that gets flatter.

    (4) f' < 0, f'' < 0: DECREASING and CONCAVE DOWN.
        The graph falls and bends downward (steepening). Sketch: falling
        curve that gets steeper.

  WHY ALL FOUR MATTER:

    • Sketching: knowing which of the four combinations applies on each
      interval lets you draw a highly accurate graph without plotting
      many points.

    • Interpreting extrema: at a local maximum, f' changes from positive
      to negative and f'' is typically negative (concave down). At a
      local minimum, f' changes from negative to positive and f'' is
      typically positive (concave up). The Second Derivative Test makes
      this precise (see §9).

    • Real-world interpretation: in economics, "increasing and concave
      down" often describes diminishing returns (each unit adds less
      than the previous); "increasing and concave up" describes
      increasing returns (each unit adds more than the previous). The
      inflection point between them is the point of maximum marginal
      productivity.

  EXAMPLE:

    f(x) = x³ on (−∞, 0): decreasing and concave down (f' = 3x² > 0? No
      wait, x³ is INCREASING everywhere; better example below).

    Let's use f(x) = x²:
      (−∞, 0): decreasing (f' = 2x < 0), concave up (f'' = 2 > 0).
      (0, ∞):  increasing (f' = 2x > 0), concave up (f'' = 2 > 0).

    And f(x) = −x²:
      (−∞, 0): increasing (f' = −2x > 0), concave down (f'' = −2 < 0).
      (0, ∞):  decreasing (f' = −2x < 0), concave down (f'' = −2 < 0).

    And f(x) = x³:
      (−∞, 0): increasing (f' = 3x² > 0), concave down (f'' = 6x < 0).
      (0, ∞):  increasing (f' = 3x² > 0), concave up (f'' = 6x > 0).

    The last example is the key one: the function is increasing on both
    sides of x = 0, but the concavity flips showing that direction and
    concavity are genuinely independent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CONCAVITY VS. INCREASING/DECREASING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This distinction is one of the most important to master, because mixing up the first and second derivatives is the most common concavity error.

  INCREASING / DECREASING:

    Determined by f'(x).
    Tells you the DIRECTION the function is going.
    f' > 0: increasing (going up as x increases).
    f' < 0: decreasing (going down as x increases).
    Where f' = 0 or DNE: critical points (candidates for extrema).

  CONCAVITY:

    Determined by f''(x).
    Tells you how the graph BENDS.
    f'' > 0: concave up (cup-shaped, bending upward).
    f'' < 0: concave down (cap-shaped, bending downward).
    Where f'' = 0 or DNE: candidates for inflection points.

  THE MNEMONIC:

    First derivative → DIRECTION.
    Second derivative → CURVATURE.

  WHY THEY ARE INDEPENDENT:

    Consider f(x) = x³. It is INCREASING everywhere (f' = 3x² ≥ 0), but
    its concavity changes at x = 0 (f'' = 6x changes sign). So "increasing"
    does not imply "concave up" (or concave down), and vice versa.

    Consider f(x) = x². It is CONCAVE UP everywhere (f'' = 2 > 0), but
    its direction changes at x = 0 (f' = 2x changes sign). So "concave
    up" does not imply "increasing" (or decreasing).

  COMMON ERROR:

    Assuming that "increasing" means "concave up." This is FALSE. A
    function can be increasing and concave down (e.g., f(x) = √x on
    (0, ∞): f' = 1/(2√x) > 0, f'' = −1/(4x^(3/2)) < 0). The graph is
    rising but flattening out.

  THE PRACTICAL RULE:

    Always compute BOTH f' and f'' to describe a graph fully. The first
    tells you the direction; the second tells you the curvature. Neither
    alone suffices for accurate curve sketching.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INFLECTION POINTS DEFINITION, CANDIDATES, AND VERIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inflection point is where the concavity changes. This is a richer and more subtle concept than f'' = 0, and getting it right is essential.

  DEFINITION:

    (c, f(c)) is an inflection point if the concavity changes at c
    that is, f is concave up on one side of c and concave down on the
    other.

  NECESSARY CONDITIONS (TWICE-DIFFERENTIABLE CASE):

    If f is twice differentiable at c and (c, f(c)) is an inflection
    point, then f''(c) = 0.

    (Reason: if f''(c) ≠ 0 and f'' is continuous at c, then f'' has the
    same sign in a neighbourhood of c, so concavity does NOT change there.)

    In cases where f'' is not continuous, or f'' does not exist at c,
    the necessary condition is relaxed: c is a candidate if f''(c) = 0
    OR f''(c) does not exist.

  CANDIDATE POINTS:

    The candidates for inflection points are:
      • Points where f''(c) = 0.
      • Points where f''(c) does not exist (but f is continuous there).

  VERIFICATION (THE CRUCIAL STEP):

    Being a candidate is NOT enough. You must verify that the sign of
    f'' actually changes across c. The verification procedure:

      1. Check that the sign of f'' on (c − δ, c) is OPPOSITE to the
         sign of f'' on (c, c + δ) for some δ > 0.
      2. If the signs differ, (c, f(c)) is an inflection point.
      3. If the signs are the same, (c, f(c)) is NOT an inflection point
         (the function has the same concavity on both sides).

  THE CANONICAL COUNTEREXAMPLE: f(x) = x⁴.

    f'(x) = 4x³, f''(x) = 12x².
    f''(0) = 0 (so x = 0 is a candidate).
    But f''(x) = 12x² > 0 for all x ≠ 0.
    The sign of f'' is positive on BOTH sides of 0.
    No concavity change ⇒ x = 0 is NOT an inflection point.

    The graph is concave up everywhere (a "W" shape, in fact), and
    x = 0 is a flat local minimum, not an inflection.

  THE CANONICAL EXAMPLE: f(x) = x³.

    f'(x) = 3x², f''(x) = 6x.
    f''(0) = 0.
    f''(x) < 0 for x < 0, f''(x) > 0 for x > 0.
    The sign changes ⇒ (0, 0) IS an inflection point.

  POINTS WHERE f'' DOES NOT EXIST:

    Concavity can change at a point where f'' does not exist (but f is
    continuous). Classic example: f(x) = x^(1/3) at x = 0.

    f(x) = x^(1/3) is continuous everywhere.
    f'(x) = (1/3) x^(−2/3) for x ≠ 0 (undefined at 0, vertical tangent).
    f''(x) = −(2/9) x^(−5/3) for x ≠ 0.

    For x < 0: x^(−5/3) is negative, so f''(x) = −(2/9)(negative) > 0 ⇒
      concave up.
    For x > 0: x^(−5/3) is positive, so f''(x) < 0 ⇒ concave down.

    Sign change ⇒ (0, 0) is an inflection point, even though f'' does
    not exist at x = 0.

    This shows why we must include points where f'' does not exist in
    the candidate list.

  THE THREE-STEP PROCEDURE FOR INFLECTION POINTS:

    1. Find all c where f''(c) = 0 or f''(c) does not exist (and f is
       continuous at c). These are the candidates.
    2. Sign-test f'' on the intervals determined by the candidates.
    3. A candidate c is an inflection point if and only if the sign of
       f'' differs on the two sides of c.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 1 f(x) = x²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest concavity example.

  THE FUNCTION: f(x) = x².

  FIRST DERIVATIVE:

    f'(x) = 2x.

    • f'(x) < 0 for x < 0 (decreasing).
    • f'(x) = 0 at x = 0 (stationary).
    • f'(x) > 0 for x > 0 (increasing).

  SECOND DERIVATIVE:

    f''(x) = 2.

    • f''(x) = 2 > 0 for all x.

  CONCAVITY:

    Since f''(x) > 0 everywhere, f is CONCAVE UP on (−∞, ∞).

    The graph is a parabola opening upward (cup shape).

  INFLECTION POINTS:

    None. f'' is never zero and never changes sign. The concavity is
    constant.

  INTERPRETATION:

    The slope f'(x) = 2x is increasing everywhere: it goes from very
    negative (on the far left), through zero (at the vertex), to very
    positive (on the far right). The graph bends upward everywhere
    even though it is decreasing for x < 0 and increasing for x > 0.
    This is the classic demonstration that concavity is independent of
    increasing/decreasing behaviour.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 2 f(x) = −x²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mirror image of Example 1.

  THE FUNCTION: f(x) = −x².

  FIRST DERIVATIVE:

    f'(x) = −2x.

    • f'(x) > 0 for x < 0 (increasing).
    • f'(x) = 0 at x = 0 (stationary).
    • f'(x) < 0 for x > 0 (decreasing).

  SECOND DERIVATIVE:

    f''(x) = −2.

    • f''(x) = −2 < 0 for all x.

  CONCAVITY:

    Since f''(x) < 0 everywhere, f is CONCAVE DOWN on (−∞, ∞).

    The graph is a parabola opening downward (cap shape).

  INFLECTION POINTS:

    None. f'' is constant and never changes sign.

  INTERPRETATION:

    The slope f'(x) = −2x is decreasing everywhere: it goes from very
    positive (far left), through zero (at the maximum), to very negative
    (far right). The graph bends downward everywhere the mirror image
    of Example 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 3 f(x) = x³ (CONCAVITY CHANGES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical inflection-point example.

  THE FUNCTION: f(x) = x³.

  FIRST DERIVATIVE:

    f'(x) = 3x² ≥ 0 for all x (increasing everywhere; stationary only
    at x = 0).

  SECOND DERIVATIVE:

    f''(x) = 6x.

  CANDIDATE FOR INFLECTION:

    f''(x) = 0  ⇒  6x = 0  ⇒  x = 0.

  SIGN ANALYSIS OF f'':

    • For x < 0: f''(x) = 6x < 0  ⇒  CONCAVE DOWN on (−∞, 0).
    • For x > 0: f''(x) = 6x > 0  ⇒  CONCAVE UP on (0, ∞).

  VERIFICATION:

    The sign of f'' changes from negative (left) to positive (right)
    across x = 0. Therefore, (0, f(0)) = (0, 0) IS an inflection point.

  SUMMARY:

    Concave down: (−∞, 0).
    Concave up: (0, ∞).
    Inflection point: (0, 0).

  INTERPRETATION:

    The function is increasing everywhere, but the graph bends downward
    for x < 0 and upward for x > 0. The inflection point at x = 0 is
    where the "bend" flips. Geometrically, the slope f'(x) = 3x² is
    positive on both sides, decreasing toward 0 as x → 0⁻ and increasing
    away from 0 as x → 0⁺. So the slopes are falling, hit a minimum
    (zero) at x = 0, and then rise exactly the concave-down/concave-up
    pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 4 f(x) = x⁴ (f'' = 0 BUT NO INFLECTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical counterexample: f''(c) = 0 does not imply an inflection point.

  THE FUNCTION: f(x) = x⁴.

  FIRST DERIVATIVE:

    f'(x) = 4x³.

    • f'(x) < 0 for x < 0 (decreasing).
    • f'(x) = 0 at x = 0 (stationary minimum).
    • f'(x) > 0 for x > 0 (increasing).

  SECOND DERIVATIVE:

    f''(x) = 12x².

  CANDIDATE:

    f''(x) = 0  ⇒  12x² = 0  ⇒  x = 0.

  SIGN ANALYSIS:

    For all x ≠ 0: f''(x) = 12x² > 0.

    So f'' is positive on BOTH sides of x = 0.

  VERIFICATION:

    There is NO sign change. The function is concave up everywhere
    (except at x = 0, where f'' = 0, but the concavity doesn't change).

    Therefore, x = 0 is NOT an inflection point.

  INTERPRETATION:

    The graph of f(x) = x⁴ is a "W"-like shape (actually, a very flat
    U with a minimum at the origin). The slope f'(x) = 4x³ is negative
    on the left, zero at x = 0, and positive on the right so x = 0 is
    a local minimum. The concavity is upward everywhere; the "flatness"
    at the minimum is extreme (the derivative and second derivative both
    vanish), but there is no change of concavity.

  THE LESSON:

    f''(c) = 0 is a NECESSARY condition for an inflection point (in the
    twice-differentiable case), but NOT sufficient. You must verify the
    sign change.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 5 f(x) = x³ − 6x² + 9x + 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete cubic example with a single inflection point.

  THE FUNCTION: f(x) = x³ − 6x² + 9x + 2.

  FIRST DERIVATIVE:

    f'(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3).

    Critical points at x = 1 and x = 3 (local max at x = 1, local min
    at x = 3).

  SECOND DERIVATIVE:

    f''(x) = 6x − 12 = 6(x − 2).

  CANDIDATE FOR INFLECTION:

    f''(x) = 0  ⇒  x = 2.

  SIGN ANALYSIS OF f'':

    • For x < 2: f''(x) = 6(x − 2) < 0  ⇒  CONCAVE DOWN on (−∞, 2).
    • For x > 2: f''(x) = 6(x − 2) > 0  ⇒  CONCAVE UP on (2, ∞).

  VERIFICATION:

    The sign changes across x = 2 ⇒ (2, f(2)) is an inflection point.

  THE y-COORDINATE:

    f(2) = 2³ − 6(2²) + 9(2) + 2 = 8 − 24 + 18 + 2 = 4.

    So the inflection point is (2, 4).

  SUMMARY:

    Concave down: (−∞, 2).
    Concave up: (2, ∞).
    Inflection point: (2, 4).

  INTERPRETATION:

    The graph has a local maximum at (1, 6) (from the earlier derivative
    analysis), a local minimum at (3, 2), and an inflection point at
    (2, 4) halfway between them. The inflection point is where the graph
    switches from "curving like a cap" to "curving like a cup" as it
    descends from the max to the min. This is the classic shape of a
    cubic with a local max and a local min: it has exactly one
    inflection point, midway between the two extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 6 RATIONAL FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational example where concavity can change and asymptotes constrain the domain.

  THE FUNCTION: f(x) = 1/x.

  FIRST DERIVATIVE:

    f'(x) = −1/x².

    • f'(x) < 0 for all x ≠ 0 (decreasing on both branches).

  SECOND DERIVATIVE:

    f''(x) = 2/x³.

  SIGN ANALYSIS OF f'':

    • For x < 0: x³ < 0, so f''(x) = 2/x³ < 0  ⇒  CONCAVE DOWN on (−∞, 0).
    • For x > 0: x³ > 0, so f''(x) = 2/x³ > 0  ⇒  CONCAVE UP on (0, ∞).

  INFLECTION POINTS:

    f''(x) = 0 has no solution (the numerator 2 is never zero). f''
    does not exist at x = 0, but f is ALSO not defined at x = 0 (vertical
    asymptote), so x = 0 is NOT an inflection point (the function is not
    even defined there).

    Therefore, there are NO inflection points. The concavity changes
    across x = 0, but x = 0 is a vertical asymptote, not a point on the
    graph.

  SUMMARY:

    Concave down: (−∞, 0).
    Concave up: (0, ∞).
    Inflection points: none (the concavity change at x = 0 is at a
      discontinuity, not a point on the graph).

  INTERPRETATION:

    This example shows that a CHANGE OF SIGN of f'' across a point
    where f is undefined is NOT an inflection point. The inflection
    point must be a point ON THE GRAPH (f must be defined and continuous
    there). Concavity can change across a vertical asymptote, but the
    asymptote itself is not an inflection point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 7 TRIGONOMETRIC FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with multiple inflection points.

  THE FUNCTION: f(x) = sin x on [0, 2π].

  FIRST DERIVATIVE:

    f'(x) = cos x.

  SECOND DERIVATIVE:

    f''(x) = −sin x.

  CANDIDATES FOR INFLECTION:

    f''(x) = 0  ⇒  −sin x = 0  ⇒  sin x = 0  ⇒  x = 0, π, 2π.

    On the open interval (0, 2π): x = π is the only interior candidate.
    (The endpoints 0 and 2π are not interior points; an inflection point
    requires the function to be defined and continuous with a two-sided
    concavity change, so we typically consider interior candidates.)

  SIGN ANALYSIS OF f'' ON (0, 2π):

    • On (0, π): sin x > 0, so f''(x) = −sin x < 0  ⇒  CONCAVE DOWN.
    • On (π, 2π): sin x < 0, so f''(x) = −sin x > 0  ⇒  CONCAVE UP.

  VERIFICATION:

    The sign changes across x = π ⇒ (π, sin π) = (π, 0) is an inflection
    point.

  SUMMARY:

    Concave down: (0, π).
    Concave up: (π, 2π).
    Inflection point: (π, 0).

  EXTENSION TO ALL OF ℝ:

    On ℝ, f(x) = sin x has inflection points at every multiple of π:
    x = kπ for all integers k. The concavity alternates: down on
    (0, π), up on (π, 2π), down on (2π, 3π), etc.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 8 EXPONENTIAL FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An exponential example where concavity is constant.

  THE FUNCTION: f(x) = e^x.

  FIRST DERIVATIVE:

    f'(x) = e^x > 0 for all x (increasing everywhere).

  SECOND DERIVATIVE:

    f''(x) = e^x > 0 for all x.

  CONCAVITY:

    CONCAVE UP on (−∞, ∞) (since f''(x) > 0 everywhere).

  INFLECTION POINTS:

    None. f'' is never zero and never changes sign.

  INTERPRETATION:

    The exponential graph rises increasingly steeply the slope f'(x) =
    e^x is itself increasing (in fact, f' = f), so the graph bends upward
    everywhere. This is the mathematical form of exponential growth: the
    rate of growth is proportional to the current value, so the curve
    gets steeper and steeper as x increases.

  VARIANT: f(x) = e^(−x).

    f'(x) = −e^(−x) < 0 (decreasing everywhere).
    f''(x) = e^(−x) > 0 (concave up everywhere).

    This is an example of DECREASING AND CONCAVE UP (combination (3) from
    §5): the graph falls, and it flattens out as it falls (the slope
    approaches 0 as x → ∞).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 9 LOGARITHMIC FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A logarithmic example concave down everywhere on its domain.

  THE FUNCTION: f(x) = ln x.

  DOMAIN: x > 0.

  FIRST DERIVATIVE:

    f'(x) = 1/x > 0 for all x > 0 (increasing everywhere).

  SECOND DERIVATIVE:

    f''(x) = −1/x² < 0 for all x > 0.

  CONCAVITY:

    CONCAVE DOWN on (0, ∞) (since f''(x) < 0 everywhere on the domain).

  INFLECTION POINTS:

    None. f'' is never zero and never changes sign on the domain.

  INTERPRETATION:

    The logarithm rises but increasingly slowly the slope f'(x) = 1/x
    is decreasing, so the graph flattens out as x grows. This is the
    mathematical form of diminishing returns: the rate of growth is
    inversely proportional to the current value, so the curve gets
    flatter as x increases.

  NOTE ON THE ASYMPTOTE:

    f is undefined at x = 0 (vertical asymptote), so the concavity is
    only considered on the open interval (0, ∞). We do not extend the
    analysis to negative x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. CONCAVITY AND THE SECOND DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test uses concavity to classify critical points as local maxima or local minima. It is one of the most important applications of concavity.

  THE TEST:

    Suppose f is twice differentiable and f'(c) = 0 (so c is a stationary
    point).

    • If f''(c) > 0, then f is concave up at c, and (c, f(c)) is a
      LOCAL MINIMUM.

    • If f''(c) < 0, then f is concave down at c, and (c, f(c)) is a
      LOCAL MAXIMUM.

    • If f''(c) = 0, the test is INCONCLUSIVE use the First Derivative
      Test or examine the function's behaviour directly.

  WHY IT WORKS:

    At a stationary point, the tangent is horizontal. If the graph is
    concave up there, the horizontal tangent sits at the bottom of a cup
    a local minimum. If the graph is concave down, the horizontal tangent
    sits at the top of a cap a local maximum.

  EXAMPLE: f(x) = x² − 4x + 3.

    f'(x) = 2x − 4  ⇒  f'(x) = 0 at x = 2.
    f''(x) = 2 > 0 ⇒ f is concave up at x = 2 ⇒ local minimum.

    f(2) = 4 − 8 + 3 = −1.
    Local minimum at (2, −1).

  EXAMPLE: f(x) = −x² + 4.

    f'(x) = −2x  ⇒  f'(x) = 0 at x = 0.
    f''(x) = −2 < 0 ⇒ concave down at x = 0 ⇒ local maximum.

    f(0) = 4. Local maximum at (0, 4).

  INCONCLUSIVE EXAMPLE: f(x) = x³.

    f'(x) = 3x²  ⇒  f'(x) = 0 at x = 0.
    f''(x) = 6x  ⇒  f''(0) = 0. INCONCLUSIVE.

    First Derivative Test: f'(x) = 3x² ≥ 0 on both sides of 0, with
    equality only at 0. So f' does not change sign. x = 0 is NEITHER
    a max nor a min (it is an inflection point).

  INCONCLUSIVE EXAMPLE 2: f(x) = x⁴.

    f'(x) = 4x³  ⇒  f'(x) = 0 at x = 0.
    f''(x) = 12x²  ⇒  f''(0) = 0. INCONCLUSIVE.

    First Derivative Test: f'(x) < 0 for x < 0 and f'(x) > 0 for x > 0,
    so f' changes from − to +, indicating a LOCAL MINIMUM at x = 0.

    So the Second Derivative Test fails (inconclusive) but the First
    Derivative Test succeeds.

  THE RELATIONSHIP TO THE FIRST DERIVATIVE TEST:

    • The First Derivative Test classifies extrema by the SIGN CHANGE of
      f' across the critical point.

    • The Second Derivative Test classifies extrema by the CONCAVITY at
      the critical point.

    • Both are valid; the Second Derivative Test is faster when f''(c) ≠ 0,
      but it fails when f''(c) = 0. The First Derivative Test always
      works (assuming f' changes sign at the critical point).

  CAVEATS:

    • The Second Derivative Test applies only to STATIONARY points
      (f'(c) = 0). It does not apply to critical points where f'(c) does
      not exist (corners, cusps, vertical tangents).

    • It requires f'' to exist at c. If f'' does not exist, the test is
      silent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. CONCAVITY AND CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Concavity is one of the four ingredients of a complete curve sketch, alongside the domain, intercepts, asymptotes, and critical points.

  THE FOUR INGREDIENTS:

    (1) Domain and asymptotes.
    (2) Intercepts and symmetry.
    (3) First-derivative analysis: intervals of increase/decrease,
        critical points, local extrema.
    (4) Second-derivative analysis: intervals of concavity, inflection
        points, verification of extrema.

  THE SECOND-DERIVATIVE ANALYSIS CONTRIBUTES:

    • Where the graph is cup-shaped (concave up) and where it is
      cap-shaped (concave down).

    • Where the graph has inflection points (where the "bend" changes).

    • Whether a critical point is a maximum or a minimum (via the
      Second Derivative Test).

    • The overall qualitative shape of the graph.

  A SKETCHING WORKFLOW:

    1. Find the domain.
    2. Find intercepts.
    3. Find asymptotes (vertical and horizontal).
    4. Compute f'. Find critical points. Determine intervals of increase/
       decrease. Identify local extrema.
    5. Compute f''. Find candidate inflection points. Determine intervals
       of concavity. Identify inflection points.
    6. Use the Second Derivative Test to classify critical points.
    7. Sketch the graph by combining all the information.

  EXAMPLE SKETCH: f(x) = x³ − 6x² + 9x + 2.

    • Domain: all real numbers. No asymptotes.
    • Intercepts: f(0) = 2 (y-intercept); the cubic has one real root
      (approximately x ≈ −0.2).
    • f'(x) = 3(x − 1)(x − 3). Critical points at x = 1 and x = 3.
      Increasing on (−∞, 1) and (3, ∞); decreasing on (1, 3). Local max
      at x = 1 (value 6); local min at x = 3 (value 2).
    • f''(x) = 6(x − 2). Concave down on (−∞, 2); concave up on (2, ∞).
      Inflection point at (2, 4).
    • Second Derivative Test: at x = 1, f''(1) = −6 < 0 → local max
      (consistent). At x = 3, f''(3) = 6 > 0 → local min (consistent).
    • Sketch: rises from the left, reaches a peak at (1, 6), descends to
      (3, 2), and rises thereafter. The shape is concave down before
      x = 2 and concave up after the classic cubic "S" curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE SYSTEMATIC PROCEDURE FOR CONCAVITY PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find the intervals of concavity and the inflection points" problem follows the same procedure.

  STEP 1 COMPUTE THE SECOND DERIVATIVE.

    Differentiate f twice to get f''(x).

  STEP 2 FIND THE CANDIDATES.

    Solve f''(x) = 0. Also identify points where f''(x) does not exist
    (but f is continuous there). These points divide the domain into
    intervals.

  STEP 3 SIGN-TEST f'' ON EACH INTERVAL.

    Pick a test point in each interval and evaluate f''(test point).

    • If f'' > 0, the function is concave up on that interval.
    • If f'' < 0, the function is concave down on that interval.

  STEP 4 IDENTIFY INFLECTION POINTS.

    For each candidate c, check whether the sign of f'' changes across c.

    • If the sign changes, (c, f(c)) is an inflection point.
    • If the sign does not change, it is not an inflection point (the
      function has the same concavity on both sides).

  STEP 5 STATE THE RESULT.

    • Intervals of concavity: list them, with the correct open/closed
      interval notation (usually open, since concavity is defined on
      intervals, not points).

    • Inflection points: list their coordinates (c, f(c)).

  PROBLEM VARIATIONS:

    • "Find the intervals of concavity": Steps 1–3 suffice.

    • "Find the inflection points": Steps 1–4.

    • "Classify the critical points": Use the Second Derivative Test
      (Steps 1, 3 at the critical points).

    • "Sketch the graph": Combine concavity with increasing/decreasing,
      intercepts, and asymptotes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. REAL-WORLD INTERPRETATION MOTION AND ECONOMICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Concavity is not just an abstract geometric property; it has concrete physical and economic interpretations.

  MOTION:

    If s(t) is the position of a moving object at time t:

      s'(t) = v(t)  (velocity).
      s''(t) = a(t)  (acceleration).

    Concavity of s:
      • s'' > 0: velocity is increasing → the object is ACCELERATING
        (speeding up if moving in the positive direction, slowing down
        if moving in the negative direction).
      • s'' < 0: velocity is decreasing → the object is DECELERATING
        (slowing down if moving positively, speeding up negatively).

    Inflection points of s: moments when acceleration changes sign for
    example, the moment when a car transitions from accelerating to
    braking.

  ECONOMICS:

    If C(x) is the cost of producing x units:

      C'(x) = MC  (marginal cost).
      C''(x) = the rate of change of marginal cost.

    Concavity of C:
      • C'' > 0: marginal cost is INCREASING (diminishing returns each
        additional unit costs more than the previous).
      • C'' < 0: marginal cost is DECREASING (economies of scale each
        additional unit costs less).

    If R(x) is revenue:
      • R'' < 0 (typical for downward-sloping demand): marginal revenue
        is decreasing (each additional sale brings in less than the
        previous).

    If P(x) = R(x) − C(x) is profit:
      • P'' < 0: profit is concave down, so MR = MC gives a maximum.
      • P'' > 0: profit is concave up (unusual); the MR = MC point could
        be a minimum or an inflection.

  OTHER FIELDS:

    • Physics: concavity of a velocity-time graph is jerk (the rate of
      change of acceleration).
    • Biology: concavity of a population-growth curve distinguishes
      accelerating growth (concave up) from decelerating growth
      (concave down, approaching carrying capacity).
    • Engineering: concavity of a stress-strain curve indicates yielding
      or hardening of a material.
    • Statistics: concavity of a likelihood function determines whether
      the maximum-likelihood estimate is a maximum (concave) or a
      minimum (convex).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Using f'(x) to determine concavity.
    Concavity is determined by f''(x), not f'(x). Using the first
    derivative confuses direction with curvature the single most
    common error.

  MISTAKE 2: Assuming f''(c) = 0 automatically means an inflection point.
    The canonical counterexample is f(x) = x⁴ at x = 0: f''(0) = 0 but
    there is no concavity change. You MUST verify that the sign of f''
    changes across c.

  MISTAKE 3: Forgetting points where f''(x) does not exist.
    Concavity can change at points where f'' is undefined (e.g.,
    f(x) = x^(1/3) at x = 0). Include these in the candidate list.

  MISTAKE 4: Not testing intervals.
    Finding f''(c) = 0 is not enough. You must determine the sign of
    f'' on the intervals between candidates. A candidate without a sign
    analysis cannot be classified.

  MISTAKE 5: Assuming concavity is constant everywhere.
    Many functions change concavity (cubics, trig, rational functions).
    Always check whether f'' changes sign.

  MISTAKE 6: Confusing "concave up" with "increasing."
    These are independent. f(x) = √x on (0, ∞) is increasing AND concave
    down; f(x) = x² on (−∞, 0) is decreasing AND concave up. Always
    compute both derivatives.

  MISTAKE 7: Confusing "concave down" with "decreasing."
    Same error as Mistake 6, in the opposite direction.

  MISTAKE 8: Reporting an inflection point at a discontinuity.
    For f(x) = 1/x, f'' changes sign across x = 0, but x = 0 is a
    vertical asymptote (the function is undefined there), so it is NOT
    an inflection point. Inflection points must be points ON the graph
    (where f is defined and continuous).

  MISTAKE 9: Reporting an inflection point at a point where f is not defined.
    Related to Mistake 8. The inflection point must be a point (c, f(c))
    where f(c) is a finite real number.

  MISTAKE 10: Forgetting to compute f(c) for the inflection point.
    The inflection point is the ordered pair (c, f(c)), not just the
    x-value c. Always compute both coordinates.

  MISTAKE 11: Applying the Second Derivative Test when f''(c) = 0.
    The test is INCONCLUSIVE in this case. Use the First Derivative Test.

  MISTAKE 12: Applying the Second Derivative Test at a non-stationary
    critical point.
    The test requires f'(c) = 0. At a corner or cusp (where f' does not
    exist), the test is inapplicable.

  MISTAKE 13: Misinterpreting the sign of f'' at a critical point.
    f''(c) > 0 means CONCAVE UP, which means LOCAL MINIMUM (not maximum).
    The sign convention is opposite to what intuition might suggest.

  MISTAKE 14: Using closed interval notation for concavity intervals.
    Concavity is typically stated on OPEN intervals (e.g., "concave up
    on (2, ∞)"). At the candidate point, the concavity is not defined
    (or is a transitional point). Reporting "concave up on [2, ∞)" is
    non-standard and can be ambiguous.

  MISTAKE 15: Skipping the second-derivative analysis when sketching.
    A complete sketch requires BOTH the first-derivative analysis
    (direction) AND the second-derivative analysis (curvature). Skipping
    either produces an incomplete or incorrect picture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Concave up:    f''(x) > 0 on an interval (slopes increasing, cup).
    Concave down:  f''(x) < 0 on an interval (slopes decreasing, cap).

  THE SIGN RULES
    f''(x) > 0  ⇒  concave up.
    f''(x) < 0  ⇒  concave down.
    f''(x) = 0  ⇒  candidate for inflection (must verify sign change).

  THE INFLECTION POINT
    (c, f(c)) is an inflection point if:
      • f is continuous at c, AND
      • f'' changes sign across c.
    Necessary condition (twice-diff): f''(c) = 0 or f''(c) DNE.
    Sufficient condition: f'' changes sign across c.
    NOT sufficient: f''(c) = 0 alone (e.g., x⁴ at 0).

  THE FIRST-SECOND CONTRAST
    f'(x)  →  direction (increasing/decreasing).
    f''(x) →  curvature (concave up/concave down).

  THE FOUR COMBINATIONS
    f' > 0, f'' > 0:  increasing and concave up.
    f' > 0, f'' < 0:  increasing and concave down.
    f' < 0, f'' > 0:  decreasing and concave up.
    f' < 0, f'' < 0:  decreasing and concave down.

  THE SECOND DERIVATIVE TEST
    If f'(c) = 0:
      f''(c) > 0  ⇒  local minimum.
      f''(c) < 0  ⇒  local maximum.
      f''(c) = 0  ⇒  inconclusive.

  THE SYSTEMATIC PROCEDURE
    1. Compute f''(x).
    2. Find where f''(x) = 0 and where f''(x) DNE (candidates).
    3. Sign-test f'' on the intervals between candidates.
    4. Classify concavity: f'' > 0 → up; f'' < 0 → down.
    5. For each candidate, verify sign change → inflection point.
    6. State intervals and coordinates of inflection points.

  WORKED EXAMPLES (summary)
    f(x) = x²:           f'' = 2 > 0 → concave up everywhere.
    f(x) = −x²:          f'' = −2 < 0 → concave down everywhere.
    f(x) = x³:           f'' = 6x → concave down (−∞, 0), concave up
                          (0, ∞), inflection at (0, 0).
    f(x) = x⁴:           f'' = 12x² ≥ 0 → concave up everywhere; f''(0)
                          = 0 but NO inflection point (no sign change).
    f(x) = x³ − 6x² + 9x + 2: f'' = 6(x − 2) → concave down (−∞, 2),
                          concave up (2, ∞), inflection at (2, 4).
    f(x) = 1/x:          f'' = 2/x³ → concave down (−∞, 0), concave up
                          (0, ∞); no inflection point (x = 0 is an
                          asymptote, not on the graph).
    f(x) = sin x:        f'' = −sin x → concave down (0, π), concave up
                          (π, 2π), inflection at (π, 0) and every kπ.
    f(x) = e^x:          f'' = e^x > 0 → concave up everywhere.
    f(x) = ln x:         f'' = −1/x² < 0 → concave down everywhere on
                          (0, ∞).

  COMMON ERRORS
    Using f' instead of f'' for concavity (the #1 error).
    Assuming f''(c) = 0 means an inflection point (x⁴ is the counterexample).
    Forgetting points where f'' DNE.
    Not testing intervals.
    Confusing "concave up" with "increasing."
    Reporting an inflection point at a discontinuity (1/x at 0).
    Forgetting to compute f(c) for the inflection point.
    Applying the Second Derivative Test when f''(c) = 0 (inconclusive).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Concavity is the geometry of curvature. The first derivative tells you
  the direction of the graph; the second derivative tells you how the
  graph bends. Together they give a complete qualitative picture of the
  function on any interval.

The five operational truths:

  1. Concavity is determined by the sign of f''.
       f''(x) > 0 on an interval ⇒ concave up (cup-shaped).
       f''(x) < 0 on an interval ⇒ concave down (cap-shaped).
       This is the fundamental rule, and it is the mathematical expression
       of whether the slopes are increasing or decreasing.

  2. Concavity is independent of direction.
       A function can be increasing and concave down (√x), or decreasing
       and concave up (x² on x < 0), or any of the four combinations.
       Never infer concavity from f' or direction from f''; compute both.

  3. Inflection points require a sign change, not just f'' = 0.
       f''(c) = 0 is a candidate, but the point (c, f(c)) is an inflection
       point only if the sign of f'' actually changes across c. The
       counterexample f(x) = x⁴ shows that f''(0) = 0 alone is not enough.

  4. The Second Derivative Test classifies extrema via concavity.
       If f'(c) = 0:
         f''(c) > 0 ⇒ local minimum (concave up).
         f''(c) < 0 ⇒ local maximum (concave down).
         f''(c) = 0 ⇒ inconclusive (use the First Derivative Test).
       This is the most important application of concavity in calculus.

  5. Concavity is essential for curve sketching and interpretation.
       A complete graph requires both the first-derivative analysis
       (direction) and the second-derivative analysis (curvature).
       Concavity gives the "bend" of the graph, and inflection points
       mark the transitions. In physics, concavity of a position graph
       is acceleration; in economics, it distinguishes diminishing returns
       (concave down) from increasing returns (concave up).

The connection to the rest of calculus:

  The chain of implications is:

    First derivative  →  direction (increasing/decreasing), critical points.
    Second derivative  →  curvature (concave up/down), inflection points.
    Concavity at a critical point  →  classification of extrema (Second
      Derivative Test).
    Combined first- and second-derivative analysis  →  complete curve
      sketch.

  The topic connects to:

    • Differentiation rules: the machinery to compute f'' for any
      elementary function.

    • The First Derivative Test: the complementary tool for classifying
      extrema when the Second Derivative Test is inconclusive.

    • Extreme value theory: concavity often guarantees that a critical
      point is a global maximum or minimum (e.g., if P'' < 0 everywhere,
      the profit function is strictly concave and the critical point is
      the unique global maximum).

    • Inflection points and diminishing returns: the economic concepts
      of diminishing/increasing returns are precisely statements about
      the concavity of the production or cost function.

    • Differential equations: concavity is related to the second
      derivative, which appears in the wave equation, heat equation, and
      other fundamental PDEs.

  The single most important formula:
    f''(x) > 0 ⇒ concave up;   f''(x) < 0 ⇒ concave down.
    f'' changes sign at c ⇒ (c, f(c)) is an inflection point.

  The single most important discipline:
    Compute f'', find the candidates (where f'' = 0 or f'' DNE), sign-test
    the intervals, and verify the sign change for inflection points.
    Never infer concavity from the first derivative, and never assume
    f''(c) = 0 is sufficient for an inflection point. Every concavity
    problem reduces to this sequence, and every common error is a failure
    to follow it.
  `,
  examples: [
    "f(x) = x²: f''(x) = 2 > 0 → concave up everywhere (cup shape); no inflection points",
    "f(x) = −x²: f''(x) = −2 < 0 → concave down everywhere (cap shape); no inflection points",
    "f(x) = x³: f''(x) = 6x → concave down on (−∞, 0), concave up on (0, ∞); inflection at (0, 0)",
    "f(x) = x⁴: f''(x) = 12x² ≥ 0 → concave up everywhere; f''(0) = 0 but NO inflection point (no sign change)",
    "f(x) = x³ − 6x² + 9x + 2: f''(x) = 6(x − 2) → concave down on (−∞, 2), concave up on (2, ∞); inflection at (2, 4)",
    "f(x) = 1/x: f''(x) = 2/x³ → concave down on (−∞, 0), concave up on (0, ∞); no inflection point (x = 0 is an asymptote, not on the graph)",
    "f(x) = sin x on [0, 2π]: f''(x) = −sin x → concave down on (0, π), concave up on (π, 2π); inflection at (π, 0); extends to all multiples of π on ℝ",
    "f(x) = cos x on [0, 2π]: f''(x) = −cos x → concave down on (0, π/2) and (3π/2, 2π), concave up on (π/2, 3π/2); inflections at x = π/2 and 3π/2",
    "f(x) = e^x: f''(x) = e^x > 0 → concave up everywhere; no inflection points (exponential growth)",
    "f(x) = e^(−x): f''(x) = e^(−x) > 0 → concave up everywhere; decreasing and concave up",
    "f(x) = ln x: f''(x) = −1/x² < 0 on (0, ∞) → concave down everywhere on its domain; no inflection points",
    "f(x) = √x on (0, ∞): f'(x) = 1/(2√x) > 0 (increasing), f''(x) = −1/(4x^(3/2)) < 0 (concave down) demonstrates increasing + concave down",
    "f(x) = x^(1/3): f'' undefined at x = 0 but changes sign → inflection at (0, 0); shows f'' DNE can still give an inflection point",
    "f(x) = x^(2/3): f'(x) = (2/3)x^(−1/3), f''(x) = −(2/9)x^(−4/3) < 0 on both sides of 0 (except undefined at 0); no inflection point (f'' doesn't change sign) another f'' DNE candidate that fails",
    "Four combinations: f(x) = x² on x < 0 (decreasing + concave up); f(x) = √x on (0, ∞) (increasing + concave down); f(x) = x³ on x < 0 (increasing + concave down); f(x) = e^(−x) (decreasing + concave up)",
    "Second Derivative Test: f(x) = x² − 4x + 3, f'(2) = 0, f''(2) = 2 > 0 → local min at (2, −1)",
    "Second Derivative Test: f(x) = −x² + 4, f'(0) = 0, f''(0) = −2 < 0 → local max at (0, 4)",
    "Second Derivative Test inconclusive: f(x) = x³, f'(0) = 0, f''(0) = 0 → inconclusive; use First Derivative Test (no sign change of f' → not an extremum)",
    "Second Derivative Test inconclusive but First Derivative Test succeeds: f(x) = x⁴, f'(0) = 0, f''(0) = 0 → inconclusive; f' changes − to + → local min",
    "Second Derivative Test at a non-stationary critical point: f(x) = |x| at x = 0, f'(0) DNE → Second Derivative Test does not apply",
    "Curve sketching: f(x) = x³ − 6x² + 9x + 2 increasing on (−∞, 1), decreasing on (1, 3), increasing on (3, ∞); concave down on (−∞, 2), concave up on (2, ∞); local max at (1, 6), local min at (3, 2), inflection at (2, 4)",
    "Motion interpretation: s(t) = position, s'(t) = velocity, s''(t) = acceleration; s'' > 0 means accelerating, s'' < 0 means decelerating; inflection of s is where acceleration changes sign",
    "Economics interpretation: C'' > 0 means marginal cost is increasing (diminishing returns); C'' < 0 means marginal cost is decreasing (economies of scale); inflection of C is where diminishing returns begin",
    "The systematic procedure: compute f'' → find candidates (f'' = 0 or DNE) → sign-test intervals → classify concavity → verify sign change for inflections → report intervals and coordinates",
    "Common error: using f' for concavity must use f'' (first derivative gives direction, second gives curvature)",
    "Common error: assuming f''(c) = 0 means an inflection point x⁴ at 0 is the counterexample (f''(0) = 0 but no sign change)",
    "Common error: forgetting candidates where f'' DNE x^(1/3) at 0 is an inflection even though f'' DNE there",
    "Common error: reporting an inflection point at a discontinuity 1/x changes concavity at x = 0 but x = 0 is not on the graph",
    "Common error: confusing 'concave up' with 'increasing' they are independent (√x is increasing and concave down; x² on x < 0 is decreasing and concave up)",
    "Common error: applying the Second Derivative Test when f''(c) = 0 inconclusive; use First Derivative Test",
    "Common error: misinterpreting f''(c) > 0 as a local maximum f'' > 0 means concave up, which means local MINIMUM",
    "The Big Idea: concavity = curvature determined by f''; f'' > 0 concave up, f'' < 0 concave down; inflection requires sign change of f''; Second Derivative Test classifies extrema via concavity; essential for curve sketching and physical/economic interpretation",
  ],
};

export default topic;