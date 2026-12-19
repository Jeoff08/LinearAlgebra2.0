// filename: points-of-inflection.ts

const topic = {
  id: "points-of-inflection",
  title: "Points of Inflection",
  summary:
    "A point (c, f(c)) on the graph of a function where the function's concavity changes from concave up to concave down, or from concave down to concave up determined by a sign change of the second derivative f'' across c. The crucial condition is the CHANGE of concavity, not merely f''(c) = 0. A candidate inflection point is any interior point c in the domain of f where f''(c) = 0 or f''(c) does not exist; the candidate is an actual inflection point if and only if the sign of f'' differs on the two sides of c. The canonical counterexample f(x) = x⁴ at x = 0 shows that f''(0) = 0 alone is NOT sufficient (there is no sign change, so no inflection point). The canonical positive example f(x) = x³ at x = 0 shows a genuine sign change (concave down for x < 0, concave up for x > 0, so (0, 0) is an inflection point). Inflection points are distinct from critical points (which are governed by f') and from local extrema (which require a sign change of f'): a point can be a critical point, an inflection point, both, or neither. This treatment develops the formal definition, the 'change of concavity' criterion, the systematic procedure, the sign-chart method, a full catalogue of worked examples (cubic, quartic, cusp, rational, trigonometric, exponential, logarithmic, piecewise), the f''(c) = 0 counterexample, the candidates-where-f''-DNE case, the relationship to critical points and extrema, the role in curve sketching, and the fifteen common mistakes that lead to wrong or incomplete answers.",
  details: `
A point of inflection is the point where a graph stops bending one way and starts bending the other. It is the boundary between concave-up and concave-down regions the moment when a "smile" turns into a "frown" (or vice versa). The second derivative f'' locates the candidate points (where f'' = 0 or f'' does not exist), but the actual classification requires a sign change: the sign of f'' must differ on the two sides of the point.

The one-sentence idea:

  A point of inflection is a point on the graph where the concavity
  changes; it occurs at a candidate c (where f''(c) = 0 or f''(c) does
  not exist) if and only if the sign of f'' changes across c.

The one-formula summary:

  DEFINITION:

    (c, f(c)) is a point of inflection of f if:
      (i)  f is continuous at c, AND
      (ii) the concavity of f changes at c.

  CANDIDATES (where to look):

    c is a candidate inflection point if f''(c) = 0 OR f''(c) does
    not exist (and c is in the domain of f).

  THE TEST (the actual classification):

    The candidate c is an actual inflection point if and only if the
    sign of f'' is positive on one side of c and negative on the other:

      f'' > 0 on one side, f'' < 0 on the other  ⇒  inflection point.
      f'' > 0 on both sides (or f'' < 0 on both) ⇒  NOT an inflection.

  THE CONTRAST:

    Inflection point: determined by f'' (concavity change).
    Critical point:   determined by f'  (f' = 0 or f' DNE).
    Local extremum:   requires a sign change of f' AND f'(c) = 0 (or DNE).

  THE KEY DIFFERENCE FROM CONCAVITY:

    Concavity describes the bending on an INTERVAL.
    A point of inflection is the POINT where the bending changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A point of inflection marks a transition in how the graph bends. It is not a peak, not a valley, not (necessarily) a flat spot it is where the curvature itself changes direction.

  THE PICTURE:

    Imagine driving along the graph. While you are on a concave-up
    stretch, you are turning left (counter-clockwise). While on a
    concave-down stretch, you are turning right (clockwise). The
    moment you switch from turning one way to turning the other is
    the inflection point.

    Visually: the graph looks like a smile (∪) on one side and a
    frown (∩) on the other, meeting at the inflection point.

  WHY THE POINT IS SPECIAL:

    • It is where the graph's "bend" reverses.
    • It is where the slope f'(x) reaches a local extremum (the slope
      stops increasing and starts decreasing, or vice versa).
    • In physical contexts, it often marks a transition between
      regimes e.g., from acceleration to deceleration, from
      diminishing returns to increasing returns, from concave to
      convex.

  WHY THE SECOND DERIVATIVE IS THE TOOL:

    Concavity is governed by the sign of f''. So a change of
    concavity means a change of sign of f''. Where can the sign of
    f'' change? Only at points where f'' = 0 or f'' does not exist
    (assuming f'' is continuous where it is defined, which is the
    case for elementary functions). So:

      Candidates:  f''(c) = 0 or f''(c) DNE.
      Actual inflection:  f'' changes sign across c.

  THE COMMON MISTAKE:

    Students often stop at f''(c) = 0 and declare c an inflection
    point. But f''(c) = 0 is only a CANDIDATE. The actual test is
    whether the sign of f'' changes. The counterexample f(x) = x⁴ at
    x = 0 (f''(0) = 0 but f'' > 0 on both sides) shows why the sign
    change is essential.

  WHY THIS DISTINCTION MATTERS:

    In curve sketching, inflection points tell you where the graph
    switches between "bending up" and "bending down." Missing them
    (or wrongly including non-inflection candidates) produces a
    qualitatively wrong sketch. In economics, the inflection point of
    a production function is the moment when returns switch from
    increasing to diminishing. In physics, it is where acceleration
    changes sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definition of an inflection point combines continuity with a change of concavity.

  DEFINITION (POINT OF INFLECTION):

    A point (c, f(c)) on the graph of f is a POINT OF INFLECTION if:

      (1) f is continuous at c, AND
      (2) f changes concavity at c that is, f is concave up on one
          side of c and concave down on the other.

  THE PRACTICAL CRITERION (FOR TWICE-DIFFERENTIABLE f):

    If f is twice differentiable on a neighbourhood of c (except
    possibly at c itself), then c is a point of inflection if and only
    if:

      • f''(c) = 0 or f''(c) does not exist, AND
      • f'' has opposite signs on the two sides of c.

  THE NECESSARY CONDITION:

    If f'' is continuous at c and (c, f(c)) is an inflection point,
    then f''(c) = 0.

    (Reason: if f''(c) ≠ 0 and f'' is continuous at c, then f'' has
    the same sign on a neighbourhood of c, so no concavity change can
    occur.)

  THE SUFFICIENT CONDITION:

    If f''(c) = 0 (or f''(c) does not exist) and f'' changes sign
    across c, then (c, f(c)) is an inflection point.

  WHY BOTH CONTINUITY AND SIGN CHANGE ARE NEEDED:

    • Continuity at c ensures that (c, f(c)) is a genuine point on
      the graph (not a hole or a jump). A vertical asymptote where
      the concavity changes is NOT an inflection point (the function
      is not defined at the asymptote).

    • Sign change of f'' ensures that the concavity actually changes.
      f''(c) = 0 with no sign change is just a flat spot in the
      curvature (like the bottom of a W-shape) not an inflection.

  THE CANONICAL EXAMPLES:

    f(x) = x³: f''(x) = 6x, f''(0) = 0, f'' < 0 for x < 0, f'' > 0
      for x > 0. Sign change ⇒ (0, 0) IS an inflection point.

    f(x) = x⁴: f''(x) = 12x², f''(0) = 0, f'' > 0 for x ≠ 0. No
      sign change ⇒ x = 0 is NOT an inflection point.

    f(x) = x^(1/3): f''(x) DNE at x = 0 (vertical tangent); f'' > 0
      for x < 0, f'' < 0 for x > 0. Sign change ⇒ (0, 0) IS an
      inflection point (even though f'' is undefined there).

  STRUCTURAL POINTS:

    • The definition is a PROPERTY OF A POINT ON THE GRAPH, not an
      interval. Concavity is defined on intervals; the inflection
      point is where the concavity on one side differs from the
      concavity on the other.

    • The candidate list includes f''(c) DNE, not just f''(c) = 0.
      This matters for functions with cusps or vertical tangents
      (e.g., x^(1/3), x^(2/3) is NOT an inflection because no sign
      change).

    • The y-coordinate matters: the inflection point is (c, f(c)),
      not just c. Always compute f(c).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE INTUITION CHANGING THE BEND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The intuition behind inflection points is simple: it is the moment the graph's curvature switches.

  THE "SMILE AND FROWN" PICTURE:

    Concave up (∪): the graph bends upward, like the bottom of a
      cup. The slopes are increasing as x increases.

    Concave down (∩): the graph bends downward, like the top of a
      cap. The slopes are decreasing as x increases.

    An inflection point is where the graph changes from ∪ to ∩, or
    from ∩ to ∪.

  THE "TURNING THE STEERING WHEEL" PICTURE:

    Drive along the graph from left to right. On a concave-up
    stretch, you turn left. On a concave-down stretch, you turn
    right. The inflection point is the instant you switch from
    turning one way to turning the other the steering wheel is
    momentarily straight, then turns the other way.

  THE "SLOPE REACHES AN EXTREMUM" PICTURE:

    Concavity is determined by whether f' is increasing (concave up)
    or decreasing (concave down). An inflection point is where f'
    changes from increasing to decreasing (a local max of f') or
    from decreasing to increasing (a local min of f'). So at an
    inflection point, the SLOPE ITSELF reaches a local extremum.

  THE "PHYSICAL MOTION" PICTURE:

    If s(t) is position, then s'(t) is velocity and s''(t) is
    acceleration. An inflection point of s is where acceleration
    changes sign from positive (speeding up) to negative
    (slowing down), or vice versa. It is the moment the driver
    switches from accelerating to braking.

  WHAT THE PICTURE DOES NOT SAY:

    • The graph does NOT need to turn around at an inflection point.
      It can continue increasing (or decreasing) through the point.
      f(x) = x³ increases everywhere, yet has an inflection point
      at x = 0.

    • The tangent at an inflection point is NOT necessarily
      horizontal. For f(x) = x³ + x at x = 0, the slope is 1, not 0,
      and (0, 0) is still an inflection point (f''(x) = 6x changes
      sign at 0).

    • The inflection point is NOT a peak or valley. It is a
      curvature transition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE ROLE OF THE SECOND DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative is the engine of inflection-point analysis. It determines concavity, and hence where the concavity changes.

  THE SIGN CONNECTION:

    f''(x) > 0 on an interval  ⇒  concave up on that interval.
    f''(x) < 0 on an interval  ⇒  concave down on that interval.
    f''(x) = 0 at a point      ⇒  candidate inflection point.
    f''(x) DNE at a point      ⇒  candidate inflection point.

  WHERE THE SIGN OF f'' CAN CHANGE:

    At points where f'' = 0 or f'' DNE (assuming f'' is continuous
    on the intervals between these points). So these are the
    candidates.

  WHERE THE SIGN OF f'' CANNOT CHANGE:

    In the interior of an interval where f'' exists and is nonzero,
    the sign of f'' is constant (by continuity of f''). So no
    concavity change can occur there.

  THE PRACTICAL CONSEQUENCE:

    To find all inflection points, you must:
      1. Compute f''(x).
      2. Solve f''(x) = 0.
      3. Identify points where f''(x) DNE (and f is defined).
      4. Sign-test f'' on the intervals between these candidates.
      5. Keep only those candidates where the sign changes.

  THE PITFALL:

    f''(c) = 0 does NOT guarantee a sign change. For example,
    f(x) = x⁴ has f''(0) = 0 but f'' > 0 on both sides. No sign
    change, so no inflection. This is why step 4 is essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find the inflection points" problem follows the same seven-step procedure.

  STEP 1 COMPUTE f''(x).

    Differentiate f twice. Simplify and factor if possible (factoring
    makes it easy to solve f'' = 0 and to sign-test).

  STEP 2 FIND CANDIDATES.

    Solve f''(x) = 0. Also identify points where f''(x) does not exist
    (but f is defined there). Both types are candidates.

  STEP 3 FILTER TO THE DOMAIN.

    Keep only candidates in the domain of f (i.e., where f(c) is
    defined and finite).

  STEP 4 BUILD A SIGN CHART OF f''.

    The candidates divide the domain into intervals. For each
    interval, pick a test point and evaluate f''. Record the sign.

  STEP 5 IDENTIFY SIGN CHANGES.

    For each candidate c, check whether the sign of f'' on the left
    differs from the sign on the right.

    • Sign changes (+ → − or − → +): c is an inflection point.
    • Sign stays the same (+ → + or − → −): c is NOT an inflection.

  STEP 6 COMPUTE THE y-COORDINATE.

    For each actual inflection point c, compute f(c). The point is
    (c, f(c)).

  STEP 7 STATE THE CONCLUSION.

    List all inflection points with their coordinates. Note any
    candidates that failed the sign-change test (these are NOT
    inflection points).

  A NOTE ON THE ORDER OF STEPS:

    Steps 1–3 identify the candidates. Steps 4–5 do the classification.
    Steps 6–7 report. The most error-prone step is Step 5 failing to
    distinguish between f'' = 0 (a candidate) and f'' changing sign
    (an actual inflection).

  A NOTE ON CONTINUITY:

    The definition of inflection point requires f to be continuous
    at c. If f has a vertical asymptote at c (e.g., f(x) = 1/x at
    x = 0), the concavity may change across c, but c is NOT an
    inflection point because f is not defined there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE SIGN-CHART METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign chart organizes the second-derivative analysis into a compact format.

  THE STRUCTURE:

    Rows: interval, sign of f'', concavity (up/down).
    Columns (or vertical entries): candidates and their sign-change
    status.

  EXAMPLE: f(x) = x³.

    f''(x) = 6x.
    Candidate: x = 0.

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f''(x)      |    −    | 0 |   +
    Concavity   |   Down  | |  Up

    Sign change − → + ⇒ inflection point at (0, 0).

  EXAMPLE: f(x) = x⁴.

    f''(x) = 12x².
    Candidate: x = 0.

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f''(x)      |    +    | 0 |   +
    Concavity   |   Up    | |  Up

    No sign change ⇒ x = 0 is NOT an inflection point.

  WHY THE SIGN CHART WORKS:

    By continuity of f'' on each interval between candidates, the
    sign of f'' is constant on that interval. So one test point per
    interval determines the sign throughout the interval. Comparing
    signs across each candidate then reveals whether concavity
    changes.

  THE SYMBOLS:

    + for f'' > 0 (concave up), − for f'' < 0 (concave down),
    0 for f'' = 0 (candidate), DNE for f'' DNE (candidate).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE 1 f(x) = x³ (THE CLASSIC)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical first example.

  THE FUNCTION: f(x) = x³.

  STEP 1 COMPUTE f''.

    f'(x) = 3x².
    f''(x) = 6x.

  STEP 2 CANDIDATES.

    f''(x) = 0  ⇒  6x = 0  ⇒  x = 0.

    f'' exists everywhere. Candidate: x = 0.

  STEP 3 DOMAIN.

    All real x; x = 0 is in the domain.

  STEP 4 SIGN CHART.

    Test x = −1: f''(−1) = −6 < 0 → − (concave down).
    Test x = 1:  f''(1) = 6 > 0 → + (concave up).

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f''(x)      |    −    | 0 |   +
    Concavity   |   Down  | |  Up

  STEP 5 SIGN CHANGE.

    − → + ⇒ sign changes ⇒ x = 0 IS an inflection point.

  STEP 6 y-COORDINATE.

    f(0) = 0³ = 0.

  STEP 7 CONCLUSION.

    Inflection point: (0, 0).

  WHY THIS IS INSTRUCTIVE:

    • f'(0) = 0 as well, so (0, 0) is BOTH a critical point and an
      inflection point.
    • The function is increasing everywhere (f' = 3x² ≥ 0), so there
      is no local extremum at x = 0 just a change of concavity.
    • This example shows that an inflection point does NOT require a
      local extremum and does NOT require the derivative to change
      sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 2 f(x) = x⁴ (THE COUNTEREXAMPLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical counterexample: f''(c) = 0 but no inflection.

  THE FUNCTION: f(x) = x⁴.

  STEP 1 COMPUTE f''.

    f'(x) = 4x³.
    f''(x) = 12x².

  STEP 2 CANDIDATES.

    f''(x) = 0  ⇒  12x² = 0  ⇒  x = 0.

    Candidate: x = 0.

  STEP 3 DOMAIN.

    All real x.

  STEP 4 SIGN CHART.

    Test x = −1: f''(−1) = 12 > 0 → + (concave up).
    Test x = 1:  f''(1) = 12 > 0 → + (concave up).

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f''(x)      |    +    | 0 |   +
    Concavity   |   Up    | |  Up

  STEP 5 SIGN CHANGE.

    + → + ⇒ NO sign change ⇒ x = 0 is NOT an inflection point.

  STEP 6 CONCLUSION.

    f''(0) = 0, but x = 0 is NOT an inflection point. It is a
    critical point (f'(0) = 0) and a local minimum, but the
    concavity does not change.

  WHY THIS MATTERS:

    This is the standard counterexample to "f''(c) = 0 means c is an
    inflection point." It does not. The second derivative must CHANGE
    SIGN for an inflection point to exist. This example is essential
    for mastering the distinction between a candidate and an actual
    inflection point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 3 f(x) = x^(1/3) (f'' DNE AT A CANDIDATE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inflection point where f'' does not exist at the point itself.

  THE FUNCTION: f(x) = x^(1/3).

  STEP 1 COMPUTE f''.

    f'(x) = (1/3) x^(−2/3) = 1/(3 x^(2/3)).
    f''(x) = −(2/9) x^(−5/3) = −2/(9 x^(5/3)).

  STEP 2 CANDIDATES.

    f''(x) = 0: no solution (numerator is −2, never 0).

    f''(x) DNE at x = 0 (the denominator vanishes), and f(0) = 0 is
    defined and finite.

    Candidate: x = 0.

  STEP 3 DOMAIN.

    All real x.

  STEP 4 SIGN CHART.

    For x < 0: x^(5/3) < 0, so f''(x) = −2/(9 · negative) = positive
      → + (concave up).

    For x > 0: x^(5/3) > 0, so f''(x) = −2/(9 · positive) = negative
      → − (concave down).

    Interval    | (−∞, 0) | 0   | (0, ∞)
    ────────────┼─────────┼─────┼────────
    f''(x)      |    +    | DNE |   −
    Concavity   |   Up    |   |  Down

  STEP 5 SIGN CHANGE.

    + → − ⇒ sign changes ⇒ x = 0 IS an inflection point.

  STEP 6 y-COORDINATE.

    f(0) = 0.

  STEP 7 CONCLUSION.

    Inflection point: (0, 0).

  WHY THIS IS INSTRUCTIVE:

    • f''(0) does not exist, yet x = 0 is an inflection point. This
      shows that the candidate list must include points where f''
      DNE, not just where f'' = 0.
    • The graph has a vertical tangent at x = 0 (f' → ∞ as x → 0),
      yet the concavity changes. The First Derivative Test would see
      f'(0) as a critical point (DNE), but f is increasing on both
      sides (x^(1/3) is increasing everywhere), so x = 0 is NOT a
      local extremum. It IS an inflection point (by the second-
      derivative analysis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 4 f(x) = x⁴ − 4x³ (MULTIPLE INFLECTIONS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quartic with two inflection points.

  THE FUNCTION: f(x) = x⁴ − 4x³.

  STEP 1 COMPUTE f''.

    f'(x) = 4x³ − 12x².
    f''(x) = 12x² − 24x = 12x(x − 2).

  STEP 2 CANDIDATES.

    f''(x) = 0  ⇒  12x(x − 2) = 0  ⇒  x = 0 or x = 2.

    f'' exists everywhere. Candidates: x = 0, x = 2.

  STEP 3 DOMAIN.

    All real x.

  STEP 4 SIGN CHART.

    Intervals: (−∞, 0), (0, 2), (2, ∞).

    Test x = −1: f''(−1) = 12(−1)(−3) = 36 > 0 → + (concave up).
    Test x = 1:  f''(1) = 12(1)(−1) = −12 < 0 → − (concave down).
    Test x = 3:  f''(3) = 12(3)(1) = 36 > 0 → + (concave up).

    Interval    | (−∞, 0) | 0 | (0, 2) | 2 | (2, ∞)
    ────────────┼─────────┼───┼────────┼───┼────────
    f''(x)      |    +    | 0 |   −    | 0 |   +
    Concavity   |   Up    | |  Down  | |  Up

  STEP 5 SIGN CHANGES.

    At x = 0: + → − ⇒ sign changes ⇒ inflection point.
    At x = 2: − → + ⇒ sign changes ⇒ inflection point.

  STEP 6 y-COORDINATES.

    f(0) = 0⁴ − 4(0)³ = 0.
    f(2) = 2⁴ − 4(2)³ = 16 − 32 = −16.

  STEP 7 CONCLUSION.

    Inflection points: (0, 0) and (2, −16).

  WHY THIS IS INSTRUCTIVE:

    • A quartic can have zero, one, or two inflection points. Here
      there are two.
    • Both candidates turn out to be actual inflection points
      because both show sign changes.
    • The function also has critical points (f'(0) = 0 and f'(2) = 0
     wait, f'(2) = 4(8) − 12(4) = 32 − 48 = −16 ≠ 0. Let me
      re-check.)

    Correction: f'(x) = 4x³ − 12x² = 4x²(x − 3). So f' = 0 at x = 0
    (double root) and x = 3. At x = 0, f' = 0 (critical, but no sign
    change it's an inflection point, not an extremum). At x = 3,
    f' changes − to + → local minimum at (3, f(3)).

    So the inflection points (0, 0) and (2, −16) are distinct from
    the local minimum at (3, −27). This is a good illustration of the
    independence of concavity and extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 5 RATIONAL FUNCTION (f'' DNE AT A VERTICAL ASYMPTOTE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational function where f'' changes sign across a vertical asymptote but this is NOT an inflection point.

  THE FUNCTION: f(x) = 1/x.

  STEP 1 COMPUTE f''.

    f'(x) = −1/x².
    f''(x) = 2/x³.

  STEP 2 CANDIDATES.

    f''(x) = 0: no solution (numerator is 2, never 0).

    f''(x) DNE at x = 0. But x = 0 is also NOT in the domain (f is
    undefined there). So x = 0 is NOT a candidate inflection point.

  STEP 3 DOMAIN.

    (−∞, 0) ∪ (0, ∞).

  STEP 4 SIGN CHART.

    For x < 0: x³ < 0, so f''(x) = 2/(negative) < 0 → − (concave
      down).

    For x > 0: x³ > 0, so f''(x) = 2/(positive) > 0 → + (concave
      up).

    Interval    | (−∞, 0) | 0 (DNE) | (0, ∞)
    ────────────┼─────────┼─────────┼────────
    f''(x)      |    −    |   DNE   |   +
    Concavity   |   Down  |  asympt |  Up

  STEP 5 SIGN CHANGE?

    The sign of f'' changes from − to + across x = 0, but x = 0 is
    NOT a point on the graph (f is not defined there there is a
    vertical asymptote). So x = 0 is NOT an inflection point.

  STEP 6 CONCLUSION.

    No inflection points.

  WHY THIS IS INSTRUCTIVE:

    • The sign change of f'' is necessary but not sufficient: the
      point c must also be in the domain of f (the function must be
      continuous there).
    • A vertical asymptote can "separate" concave-down and
      concave-up regions, but the asymptote itself is not an
      inflection point.
    • Always check whether the candidate c is in the domain before
      declaring an inflection point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 6 TRIGONOMETRIC FUNCTION (MULTIPLE INFLECTIONS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with infinitely many inflection points on ℝ.

  THE FUNCTION: f(x) = sin x.

  STEP 1 COMPUTE f''.

    f'(x) = cos x.
    f''(x) = −sin x.

  STEP 2 CANDIDATES.

    f''(x) = 0  ⇒  −sin x = 0  ⇒  sin x = 0  ⇒  x = kπ for any
    integer k.

    f'' exists everywhere.

    Candidates: x = 0, ±π, ±2π, ...

  STEP 3 DOMAIN.

    All real x.

  STEP 4 SIGN CHART.

    Interval    | (0, π) | π | (π, 2π) | 2π | ...
    ────────────┼────────┼───┼─────────┼────┼────
    f''(x)      |   −    | 0 |    +    | 0  | ...
    Concavity   |  Down  | |   Up    |  | ...

    (Also check (−π, 0): f''(x) = −sin x, and sin x < 0 on (−π, 0),
    so f'' > 0 → concave up.)

  STEP 5 SIGN CHANGES.

    At x = 0: f'' changes from + (on (−π, 0)) to − (on (0, π)).
    Sign change ⇒ inflection point at (0, 0).

    At x = π: f'' changes from − to + ⇒ inflection point at
    (π, sin π) = (π, 0).

    Similarly at every multiple of π.

  STEP 6 y-COORDINATES.

    f(kπ) = sin(kπ) = 0 for all integers k.

  STEP 7 CONCLUSION.

    Inflection points: (kπ, 0) for all integers k.

  WHY THIS IS INSTRUCTIVE:

    • A periodic function has infinitely many inflection points.
    • The sign changes occur at every zero of f''.
    • The inflection points coincide with the zeros of the function
      itself (because sin(kπ) = 0), but this is a coincidence the
      inflection points are determined by f'' = 0, not by f = 0.

  CONTRAST WITH COS:

    f(x) = cos x: f''(x) = −cos x. Candidates at x = π/2 + kπ.
    Inflection points at ((π/2) + kπ, 0) for all integers k.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 7 EXPONENTIAL AND LOGARITHMIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two common functions with NO inflection points.

  f(x) = e^x:

    f'(x) = e^x, f''(x) = e^x > 0 for all x.
    No candidates (f'' is never zero, never DNE).
    No inflection points. Concave up everywhere.

  f(x) = ln x:

    f'(x) = 1/x, f''(x) = −1/x².
    f''(x) = 0: no solution.
    f''(x) DNE at x = 0, but 0 is not in the domain (ln x is only
    defined for x > 0).
    No inflection points. Concave down on (0, ∞).

  WHY THESE MATTER:

    They are clean examples showing that many functions have no
    inflection points the concavity is constant on the domain.
    Not every function has an inflection point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. INFLECTION POINTS VS. CRITICAL POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between inflection points and critical points is fundamental.

  CRITICAL POINT:

    c is a critical number if:
      • f'(c) = 0, OR
      • f'(c) does not exist,
      AND c is in the domain of f.

    Critical points are CANDIDATES for local extrema. Governed by the
    FIRST derivative.

  INFLECTION POINT:

    (c, f(c)) is an inflection point if:
      • f is continuous at c, AND
      • the concavity of f changes at c.

    Inflection points mark changes of CURVATURE. Governed by the
    SECOND derivative.

  A POINT CAN BE:

    (1) Both a critical point and an inflection point:
        f(x) = x³ at x = 0 (f'(0) = 0, f'' changes sign).

    (2) A critical point but NOT an inflection point:
        f(x) = x² at x = 0 (f'(0) = 0, f'' = 2 > 0 everywhere, no
        sign change).

    (3) An inflection point but NOT a critical point:
        f(x) = x³ + x at x = 0 (f'(0) = 1 ≠ 0, f'(0) exists, but f''
        changes sign).
        f(x) = x^(1/3) at x = 0 (f'(0) DNE, f'' DNE, but f' does not
        change sign so x = 0 is not a critical point in the
        "extremum candidate" sense; it is an inflection point).

    (4) Neither:
        f(x) = x² at x = 1 (f'(1) = 2 ≠ 0, f''(1) = 2 ≠ 0, no
        extremum, no inflection).

  WHY THIS MATTERS:

    In curve sketching, you need BOTH critical points (for peaks and
    valleys) AND inflection points (for curvature transitions). They
    answer different questions and are computed with different
    derivatives (f' for critical points, f'' for inflection points).

    Confusing them is a common error: e.g., claiming that an
    inflection point "must be a critical point" (false: x³ + x at 0)
    or that a critical point "must be an inflection point" (false:
    x² at 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. INFLECTION POINTS VS. LOCAL EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inflection point is NOT a local maximum or minimum it is a curvature transition.

  THE DISTINCTION:

    Local maximum:  f is higher than nearby points. f' changes + to −.
    Local minimum:  f is lower than nearby points. f' changes − to +.
    Inflection:     f changes concavity. f'' changes sign.

  INDEPENDENCE:

    • An inflection point can occur at a local extremum?  NO the
      local extremum requires f' to change sign, and the inflection
      requires f'' to change sign. These can happen at the same
      point only in degenerate cases (e.g., a function with a
      particular structure). Generally, a local extremum is NOT an
      inflection point.

    • An inflection point can occur where the function is monotonic
      (no extremum): YES f(x) = x³ at x = 0, f(x) = x^(1/3) at
      x = 0, f(x) = x³ + x at x = 0. The function passes through
      the inflection without turning around.

    • A local extremum can occur where there is no inflection: YES
      f(x) = x² at x = 0. The function turns around but does not
      change concavity (it is concave up on both sides).

  THE "INFLECTION = CHANGE OF CURVATURE" PHRASE:

    Some textbooks call inflection points "points of change of
    curvature" to emphasize that the function does not need to turn
    around. This is a useful conceptual distinction: extremum =
    turning point; inflection = curvature transition.

  WHY THIS MATTERS:

    Students sometimes think "inflection point" means "point where
    the graph changes direction." This is FALSE. The graph changes
    direction (up/down) only at extrema. The graph changes CURVATURE
    (concave up/down) at inflection points. These are independent
    phenomena.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. POINTS OF INFLECTION IN CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inflection points are one of the key features of a curve sketch, along with domain, intercepts, asymptotes, extrema, and end behaviour.

  THE ROLE OF INFLECTION POINTS:

    • They mark where the concavity flips.
    • They give the "S-curve" shape to cubics and other functions.
    • They help determine the overall qualitative shape of the graph.

  THE CURVE ANALYSIS TABLE (INCLUDING INFLECTION POINTS):

    Interval    | f'    | Behaviour    | f''    | Concavity
    ────────────┼───────┼──────────────┼────────┼───────────
    (−∞, c₁)    | +/−   | incr/decr    | +/−    | up/down
    c₁ (inflection) | |            | sign change |
    (c₁, c₂)    | ...   | ...          | ...    | ...
    ...

  THE FOUR SHAPES:

    f' > 0, f'' > 0: increasing, concave up (steepening rise).
    f' > 0, f'' < 0: increasing, concave down (flattening rise).
    f' < 0, f'' > 0: decreasing, concave up (flattening fall).
    f' < 0, f'' < 0: decreasing, concave down (steepening fall).

    The inflection points are the boundaries between the + and −
    regions of f''.

  THE SKETCHING WORKFLOW:

    1. Domain and asymptotes.
    2. Intercepts and symmetry.
    3. f' analysis: critical points, increasing/decreasing,
       extrema.
    4. f'' analysis: candidates, sign chart, inflection points.
    5. Combined curve analysis table.
    6. Sketch.

  THE TYPICAL CUBIC PATTERN:

    Cubic functions (with a local max and a local min) have exactly
    one inflection point, located exactly halfway (in x) between the
    two extrema. This is because f'' is linear (for a cubic), so it
    has exactly one zero, and by symmetry of the cubic's shape, the
    inflection point is centered between the extrema.

    Example: f(x) = x³ − 3x² − 9x + 5. Local max at x = −1, local
    min at x = 3, inflection at x = 1 = (−1 + 3)/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Assuming f''(c) = 0 means c is an inflection point.
    The most common error. f''(c) = 0 is a CANDIDATE, not a
    conclusion. The sign of f'' must also change. Counterexample:
    f(x) = x⁴ at x = 0.

  MISTAKE 2: Forgetting candidates where f'' does not exist.
    If f''(c) DNE and f is continuous at c, c is a candidate. Example:
    f(x) = x^(1/3) at x = 0.

  MISTAKE 3: Not checking the sign change.
    Even after finding f''(c) = 0, you must verify that the sign of
    f'' differs on the two sides of c. Without this, you cannot
    distinguish an inflection from a flat spot.

  MISTAKE 4: Reporting an inflection point at a vertical asymptote.
    For f(x) = 1/x, f'' changes sign at x = 0, but x = 0 is not in
    the domain. The asymptote is not a point on the graph, so it is
    not an inflection point.

  MISTAKE 5: Reporting only the x-value.
    The inflection point is the ordered pair (c, f(c)), not just c.
    Always compute the y-coordinate.

  MISTAKE 6: Confusing inflection points with extrema.
    An inflection point is a curvature transition, not a turning
    point. f(x) = x³ at x = 0 is both a critical point and an
    inflection point, but its value is neither a local max nor a
    local min.

  MISTAKE 7: Confusing inflection points with critical points.
    Critical points are about f' (direction); inflection points are
    about f'' (curvature). A point can be one, the other, both, or
    neither.

  MISTAKE 8: Applying the inflection test to non-continuous
    candidates.

    If f is not continuous at c, the candidate is disqualified (no
    inflection point).

  MISTAKE 9: Forgetting the domain restriction.
    For functions defined only on an interval (e.g., √x on [0, ∞)),
    the candidate must lie in that interval. Inflection at x = 0 for
    √x is not meaningful because f'(0) is infinite and the domain is
    [0, ∞).

  MISTAKE 10: Assuming the inflection point is at a midpoint.
    For cubics, the inflection is between the extrema. But for
    general functions, this is not true. The location of the
    inflection point is determined by f''(c) = 0 and the sign change,
    not by any symmetry.

  MISTAKE 11: Missing sign changes across multiple candidates.
    For f(x) = x⁴ − 4x³, there are two candidates (x = 0, x = 2),
    and both give sign changes. Missing one of them gives an
    incomplete answer.

  MISTAKE 12: Forgetting to include candidates where f'' has a
    rational expression.

    For f(x) = x/(x² + 1), f''(x) = 2x(x² − 3)/(x² + 1)³. The
    candidates are x = 0 and x = ±√3. Each requires a sign-check.

  MISTAKE 13: Using the second derivative to classify local extrema
    when it is inconclusive.

    If f'(c) = 0 and f''(c) = 0, the Second Derivative Test is
    inconclusive. Use the First Derivative Test (sign change of f').
    Do not confuse this with the inflection test (sign change of
    f'').

  MISTAKE 14: Applying the test to the wrong derivative.
    Inflection points are about f'', not f'. Local extrema are about
    f'. Do not mix them up.

  MISTAKE 15: Forgetting to verify that the candidate is in the
    interior of the domain.

    For functions on closed intervals [a, b], the endpoints are not
    inflection points (they have only one side, so "change of
    concavity" is not defined there). Inflection points are interior
    points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITION
    (c, f(c)) is an inflection point if the concavity of f changes
    at c (f must be continuous at c).

  THE CANDIDATES
    c is a candidate if f''(c) = 0 or f''(c) does not exist (and c
    is in the domain of f).

  THE TEST
    The candidate c is an inflection point if and only if f''
    changes sign across c:
      f'' > 0 on one side, f'' < 0 on the other  ⇒  inflection.
      f'' > 0 on both sides (or f'' < 0 on both) ⇒  no inflection.

  THE CRITICAL DISTINCTION
    f''(c) = 0 is a CANDIDATE, not a conclusion.
    The sign change of f'' is the DEFINITIVE test.

  THE STANDARD EXAMPLES
    f(x) = x³:      f'' = 6x, sign change at 0 ⇒ inflection (0, 0).
    f(x) = x⁴:      f'' = 12x², no sign change at 0 ⇒ NOT inflection.
    f(x) = x^(1/3): f'' DNE at 0, sign change ⇒ inflection (0, 0).
    f(x) = 1/x:     f'' sign change at 0, but 0 not in domain ⇒
                    NOT an inflection point.

  THE PROCEDURE
    1. Compute f''(x).
    2. Find candidates (f'' = 0 or f'' DNE, with f defined).
    3. Sign-test f'' on each interval between candidates.
    4. Identify sign changes ⇒ inflection points.
    5. Compute f(c) ⇒ the point (c, f(c)).

  THE RELATIONSHIP TO OTHER CONCEPTS
    Concavity:        f'' > 0 up, f'' < 0 down (governed by f'').
    Inflection:       change of concavity (governed by sign change of f'').
    Critical point:   f' = 0 or f' DNE (governed by f').
    Local extremum:   sign change of f' (governed by f').
    Second Deriv. Test: f'(c) = 0 and f''(c) > 0 ⇒ min; f''(c) < 0 ⇒ max.

  THE SIGN-CHART PATTERNS
    + → −  ⇒  inflection (concave up → concave down).
    − → +  ⇒  inflection (concave down → concave up).
    + → +  ⇒  no inflection.
    − → −  ⇒  no inflection.

  WORKED EXAMPLES (summary)
    f(x) = x³:            inflection (0, 0).
    f(x) = x⁴:            no inflection (f''(0) = 0 but no sign change).
    f(x) = x^(1/3):       inflection (0, 0) (f'' DNE at 0).
    f(x) = x⁴ − 4x³:      inflections (0, 0) and (2, −16).
    f(x) = 1/x:           no inflection (sign change at asymptote).
    f(x) = sin x:         inflections at (kπ, 0) for all integers k.
    f(x) = e^x:           no inflection (concave up everywhere).
    f(x) = ln x:          no inflection (concave down everywhere).

  COMMON ERRORS
    f''(c) = 0 alone is not enough need sign change.
    Forgetting candidates where f'' DNE (x^(1/3), cusps).
    Reporting an inflection at a vertical asymptote.
    Reporting only the x-value, not the point (c, f(c)).
    Confusing inflection points with extrema.
    Confusing inflection points with critical points.
    Missing sign changes across multiple candidates.
    Applying the test to non-continuous candidates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A point of inflection is the place where the graph stops bending
  one way and starts bending the other. It is the geometric
  signature of a change in the sign of the second derivative.

The five operational truths:

  1. The definition is CHANGE of concavity, not f'' = 0.
       The candidate c must have f''(c) = 0 or f''(c) DNE, but the
       actual inflection requires the sign of f'' to differ on the
       two sides of c. The counterexample f(x) = x⁴ at x = 0 is the
       standard illustration of why f''(c) = 0 alone is not enough.

  2. The candidate list includes f'' DNE.
       Points where f'' does not exist (but f is continuous) are
       candidates just like points where f'' = 0. Example: f(x) =
       x^(1/3) at x = 0, where f'' is undefined but the concavity
       changes. Missing these candidates produces incomplete answers.

  3. The y-coordinate matters.
       An inflection point is the ordered pair (c, f(c)), not just
       the x-value c. Always compute f(c) and report the point.

  4. Inflection ≠ extremum, inflection ≠ critical point.
       Inflection points concern curvature (f'' sign change);
       extrema concern direction (f' sign change); critical points
       concern stationary behaviour (f' = 0 or DNE). A point can be
       any combination of these, so treat them independently in the
       analysis.

  5. The point must be in the domain.
       A sign change of f'' across a vertical asymptote (e.g., f(x)
       = 1/x at x = 0) is NOT an inflection point, because the
       function is not defined there. The inflection point must be a
       genuine point on the graph.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f'' computable.
    Sign of f''  →  concavity (up or down).
    Sign change of f''  →  inflection point.
    Combined with f'  →  curve sketching (direction + curvature).
    Combined with the Second Derivative Test  →  classification of
      extrema (using concavity at critical points).

  The topic connects to:

    • Concavity: the interval-level concept; inflection points are
      the boundary between concave-up and concave-down regions.

    • The Second Derivative Test: uses concavity at critical points
      to classify extrema. Inflection points tell you where the
      concavity changes, which is essential context for the test.

    • Curve sketching: inflection points are one of the key features
      of a complete sketch (along with domain, asymptotes, extrema,
      and end behaviour).

    • Optimization: inflection points of the cost or profit function
      mark transitions between increasing and diminishing returns
      important for understanding the economics of production.

    • Real-world interpretation: in physics, inflection points of
      position mark acceleration reversals; in economics, they mark
      diminishing-returns transitions; in biology, they mark the
      onset of saturation in growth curves.

  The single most important formula:
    Candidate: f''(c) = 0 or f''(c) DNE (with f defined).
    Inflection: f'' changes sign across c.
    Point: (c, f(c)).

  The single most important discipline:
    Find f'', find candidates, sign-test on both sides, keep only
    the candidates with a sign change, and report the point. Do not
    stop at f''(c) = 0. Do not forget f'' DNE candidates. Do not
    confuse inflection with extremum. Every points-of-inflection
    problem reduces to this sequence, and every common error is a
    failure to follow it.
  `,
  examples: [
    "f(x) = x³: f''(x) = 6x; candidate x = 0; f'' < 0 on (−∞, 0), f'' > 0 on (0, ∞); sign change − → + ⇒ inflection point at (0, 0)",
    "f(x) = x⁴: f''(x) = 12x²; candidate x = 0; f'' > 0 on both sides (+ → +); no sign change ⇒ NOT an inflection point (f''(0) = 0 but no concavity change)",
    "f(x) = x^(1/3): f''(x) = −2/(9 x^(5/3)); f'' DNE at x = 0; f'' > 0 on (−∞, 0), f'' < 0 on (0, ∞); sign change ⇒ inflection point at (0, 0) even though f'' DNE at 0",
    "f(x) = x⁴ − 4x³: f''(x) = 12x(x − 2); candidates x = 0, 2; f'' > 0 on (−∞, 0), f'' < 0 on (0, 2), f'' > 0 on (2, ∞); sign changes at both ⇒ inflection points at (0, 0) and (2, −16)",
    "f(x) = 1/x: f''(x) = 2/x³; sign change at x = 0 (− → +), but x = 0 is a vertical asymptote (not in domain) ⇒ NOT an inflection point",
    "f(x) = sin x: f''(x) = −sin x; candidates at x = kπ for all integers k; f'' changes sign at each ⇒ inflection points at (kπ, 0) for all integers k",
    "f(x) = cos x: f''(x) = −cos x; candidates at x = π/2 + kπ; inflection points at ((π/2) + kπ, 0) for all integers k",
    "f(x) = e^x: f''(x) = e^x > 0 everywhere; no candidates ⇒ no inflection points (concave up everywhere)",
    "f(x) = ln x: f''(x) = −1/x² < 0 on (0, ∞); no candidates ⇒ no inflection points (concave down everywhere on domain)",
    "f(x) = x³ + x: f'(x) = 3x² + 1, f''(x) = 6x; candidate x = 0; f' ≠ 0 at x = 0, so NOT a critical point, but f'' changes sign ⇒ (0, 0) IS an inflection point shows inflection and critical are independent",
    "f(x) = x²: f'(x) = 2x, f''(x) = 2 > 0; x = 0 is a critical point (f'(0) = 0) but NOT an inflection point (concavity does not change) shows critical and inflection are independent",
    "The systematic procedure: compute f'' → find candidates (f'' = 0 or f'' DNE) → filter to domain → sign-test on each interval → check sign change → compute f(c) → report (c, f(c))",
    "The sign-chart patterns: + → − (inflection); − → + (inflection); + → + (no inflection); − → − (no inflection)",
    "Why f''(c) = 0 is not sufficient: f(x) = x⁴ at x = 0 has f''(0) = 0 but f'' > 0 on both sides, so concavity does not change no inflection point",
    "Why f'' DNE must be included as a candidate: f(x) = x^(1/3) at x = 0 has f'' DNE but the concavity changes inflection point",
    "Continuity requirement: f(x) = 1/x has f'' sign change at x = 0, but x = 0 is not in the domain (vertical asymptote) ⇒ not an inflection point",
    "Inflection vs. critical point: critical point is about f' = 0 or f' DNE; inflection is about f'' sign change independent concepts",
    "Inflection vs. extremum: extremum is a turning point (f' sign change); inflection is a curvature transition (f'' sign change) independent",
    "A point can be both critical and inflection: f(x) = x³ at x = 0 (f'(0) = 0 and f'' changes sign)",
    "A point can be critical but NOT inflection: f(x) = x² at x = 0 (f'(0) = 0, f'' > 0 everywhere)",
    "A point can be inflection but NOT critical: f(x) = x³ + x at x = 0 (f'(0) = 1 ≠ 0, f'' changes sign)",
    "Cubic pattern: for a cubic with a local max and a local min, there is exactly one inflection point, located at the midpoint (in x) between the extrema",
    "Second Derivative Test classification: at a critical point c with f'(c) = 0, f''(c) > 0 ⇒ local min; f''(c) < 0 ⇒ local max; f''(c) = 0 ⇒ inconclusive (use First Derivative Test)",
    "Curve sketching: inflection points are the boundaries between concave-up and concave-down regions; together with extrema, they determine the qualitative shape of the graph",
    "Physics: inflection of position s(t) is where acceleration changes sign the moment when acceleration switches to deceleration (or vice versa)",
    "Economics: inflection of a production function is the onset of diminishing returns the point where each additional unit of input yields less additional output",
    "Common error: assuming f''(c) = 0 means inflection must verify sign change (x⁴ at 0 is the counterexample)",
    "Common error: forgetting f'' DNE candidates x^(1/3) at 0 is an inflection even though f'' DNE there",
    "Common error: reporting an inflection at a discontinuity 1/x at 0 is not an inflection because 0 is not in the domain",
    "Common error: reporting only x-value inflection is the point (c, f(c)), compute f(c)",
    "Common error: confusing inflection with extremum inflection is about curvature change, not about turning points",
    "Common error: confusing inflection with critical point inflection is about f'' sign change, critical is about f' = 0 or f' DNE",
    "The Big Idea: a point of inflection is where the graph changes its bending; candidates at f'' = 0 or f'' DNE; actual inflection requires a sign change of f''; the y-coordinate must be reported; the point must be in the domain",
  ],
};

export default topic;