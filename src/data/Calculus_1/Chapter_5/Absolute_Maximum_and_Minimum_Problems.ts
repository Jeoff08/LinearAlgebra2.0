// filename: absolute-maximum-and-minimum-problems.ts

const topic = {
  id: "absolute-maximum-and-minimum-problems",
  title: "Absolute Maximum and Minimum Problems",
  summary:
    "Optimization problems in which we determine the largest (absolute maximum) or smallest (absolute minimum) value a function attains over a specified domain or closed interval. On a closed interval [a, b], for a continuous function, the Extreme Value Theorem guarantees that both absolute extrema exist, and they can occur only at critical points (where f'(c) = 0 or f'(c) does not exist) or at the endpoints a and b. The closed-interval method find the derivative, find critical numbers in (a, b), evaluate f at each critical number and at both endpoints, compare the values, and report both the extremum value and every location where it occurs is the complete algorithm. This treatment develops the formal definitions of absolute maximum and minimum, the value-versus-location-versus-point distinction, the contrast between absolute and relative extrema, why endpoints are always candidates, the Extreme Value Theorem and why each hypothesis is necessary, the closed-interval method step by step, a full catalogue of worked examples (polynomial, rational, absolute value, trigonometric, piecewise), the possibility of multiple locations and of no extrema, the relationship to the First and Second Derivative Tests, the real-world optimization workflow, and the fourteen common mistakes that lead to wrong answers.",
  details: `
Absolute maximum and minimum problems are the payoff of differential calculus. Everything built up to this point the derivative, critical points, the First and Second Derivative Tests, the Extreme Value Theorem exists, in a practical sense, to answer the question: over a given interval, what is the largest or smallest value the function attains, and where does it attain it? That question is the mathematical core of optimization, and the closed-interval method is the complete algorithm that answers it.

The one-sentence idea:

  On a closed interval, the absolute extrema of a continuous function are
  found by evaluating the function at every critical point and at both
  endpoints, then comparing the values.

The one-formula summary:

  DEFINITIONS:

    Absolute maximum at c:  f(c) ≥ f(x)  for every x ∈ D.
    Absolute minimum at c:  f(c) ≤ f(x)  for every x ∈ D.

  CANDIDATE SET for absolute extrema on [a, b]:

    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}.

  CLOSED-INTERVAL METHOD:

    Absolute maximum = max { f(x) : x ∈ Candidates }.
    Absolute minimum = min { f(x) : x ∈ Candidates }.

  Report both the VALUE (a number) and the LOCATION (an x-value) and
  all locations if the extremum occurs at several points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An absolute maximum is the largest output a function produces over a domain. An absolute minimum is the smallest output. Finding them is the central problem of optimization the mathematical form of "what is the best (or worst) possible outcome?"

  THE PICTURE:

    Imagine the graph of f over an interval [a, b]. The absolute maximum
    is the highest point of the graph; the absolute minimum is the lowest
    point. These are global comparisons: no other point on the interval
    produces a larger (or smaller) output.

  WHERE CAN THEY OCCUR?

    On a closed interval, an absolute extremum can occur at:

      • An interior point where the derivative vanishes (a horizontal
        tangent a "peak" or "valley" of the graph).

      • An interior point where the derivative fails to exist (a corner
        or cusp the graph can turn sharply without a horizontal tangent).

      • An endpoint a or b (the graph can be highest or lowest right at
        the boundary).

    These three categories exhaust all possibilities. This is the
    theoretical foundation of the closed-interval method.

  WHY THIS MATTERS:

    A common mistake is to look only for critical points (where f' = 0).
    But a function can reach its highest value at an endpoint (e.g.,
    f(x) = x on [0, 5] has its maximum at x = 5, not at any interior
    point). Another common mistake is to look only at critical points
    where f' = 0, forgetting points where f' does not exist (e.g.,
    f(x) = |x| on [−2, 2] has its minimum at x = 0, where f' does not
    exist).

    The complete method checks all three categories.

  WHAT "ABSOLUTE" MEANS:

    The word absolute (or global) distinguishes this from local (or
    relative) extrema. A local maximum is higher than nearby points; an
    absolute maximum is higher than EVERY point on the domain. A local
    maximum need not be the absolute maximum a higher peak might exist
    elsewhere, or an endpoint might exceed it.

  WHY CLOSED INTERVALS MATTER:

    On a closed interval [a, b] with f continuous, the Extreme Value
    Theorem guarantees that both absolute extrema exist. On an open or
    unbounded interval, they may fail to exist the function may approach
    a highest value without ever attaining it (e.g., f(x) = x on (0, 1)).

    This is why most optimization problems are posed on closed intervals:
    the answer is guaranteed to exist before we search for it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION (ABSOLUTE MAXIMUM):

    A function f has an absolute maximum at x = c on a domain D if:

      f(c) ≥ f(x)   for every x ∈ D.

    The number f(c) is the absolute maximum value of f on D.

  DEFINITION (ABSOLUTE MINIMUM):

    A function f has an absolute minimum at x = c on a domain D if:

      f(c) ≤ f(x)   for every x ∈ D.

    The number f(c) is the absolute minimum value of f on D.

Structural points:

  • The definitions are GLOBAL: the comparison is against every x in D,
    not just nearby points. This is what distinguishes absolute from local
    extrema.

  • The maximum (or minimum) VALUE is UNIQUE: there is only one largest
    (or smallest) output. But the LOCATION may not be unique several
    x-values can produce the same maximum (or minimum) output.

  • The definition applies to ANY domain D an interval, a union of
    intervals, all of ℝ. On a closed interval with continuity, the
    extrema are guaranteed to exist (Extreme Value Theorem, §5).

  • A function may have an absolute maximum but no absolute minimum
    (e.g., f(x) = x² on ℝ: minimum 0 at x = 0, no maximum), or vice
    versa, or neither, or both.

  • The "absolute" and "local" (relative) extrema are different concepts
    (§3). Every interior absolute extremum is also a local extremum, but
    not conversely.

  EXAMPLES:

    • f(x) = x² on [−2, 3]: absolute maximum 9 at x = 3 (endpoint);
      absolute minimum 0 at x = 0 (critical point). Both exist.

    • f(x) = x on (0, 1): no absolute maximum (the supremum 1 is not
      attained) and no absolute minimum (the infimum 0 is not attained).
      The open interval fails to guarantee existence.

    • f(x) = x on [0, 1]: absolute maximum 1 at x = 1 (endpoint);
      absolute minimum 0 at x = 0 (endpoint). Both exist, both at
      endpoints.

    • f(x) = sin x on [0, 2π]: absolute maximum 1 at x = π/2 (critical);
      absolute minimum −1 at x = 3π/2 (critical). Both interior.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. VALUE VS. LOCATION VS. POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every absolute extremum has three related descriptions, and conflating them is one of the most common sources of errors in optimization problems.

  THE VALUE:

    The extremum value is the NUMBER f(c) the actual largest or smallest
    output of the function. It is a single number (unique for the maximum,
    unique for the minimum).

  THE LOCATION:

    The location is the INPUT c where the extremum occurs the x-value.
    There may be one such x-value, or several, or (on an infinite domain)
    infinitely many.

  THE POINT:

    The extremum point is the ordered pair (c, f(c)) the coordinates
    on the graph.

  EXAMPLE: f(x) = x² − 4x + 5 has a minimum at (2, 1).

    • Value:    1
    • Location: x = 2
    • Point:    (2, 1)

  WHY THIS MATTERS IN APPLICATIONS:

    In a real-world problem, the three parts typically have different units:

      • Value:    the quantity being optimized (dollars, area, volume, etc.).
      • Location: the decision variable (production level, side length, time,
                  etc.).
      • Point:    rarely meaningful in applied contexts (the abstract pair).

    Example: "Maximize profit P(x) = −x² + 80x − 100 on [0, 80]."

      • The value is a dollar amount the maximum profit.
      • The location is a production level the quantity x that achieves it.
      • Reporting "the maximum is 40" (the location) when asked for the
        maximum profit is wrong: 40 is the quantity, not the profit.
      • Reporting "the maximum is 1500" without saying "at x = 40" is
        incomplete: the decision-maker needs the production level.

  THE THREE FAILURE MODES:

    • Reporting only the location: "The maximum is x = 3." Incomplete.
      Three is where the maximum occurs, not what the maximum value is.

    • Reporting only the value: "The maximum is 12." Incomplete.
      Twelve is the highest output, but where does it occur?

    • Conflating value and location: "The maximum profit is 40 units."
     Nonsensical: 40 units is the production level; profit is in dollars.

  THE DISCIPLINE:

    Always report BOTH the value AND the location, with units:

      "The maximum profit is $1500, achieved at a production level of 40
      units."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ABSOLUTE VS. RELATIVE (LOCAL) EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between absolute and relative extrema is scope: absolute compares against the entire domain, relative against a small neighbourhood.

  ABSOLUTE (GLOBAL) MAXIMUM:

    f(c) ≥ f(x) for every x in the ENTIRE domain D.

  RELATIVE (LOCAL) MAXIMUM:

    f(c) ≥ f(x) for every x in some open interval around c (intersected
    with D).

  THE ANALOGY:

    • Relative maximum: "the highest point on a small hill."
    • Absolute maximum: "the highest point on the entire landscape."

    A landscape can have many hills (local maxima). Only one of them is
    the highest (the absolute maximum).

  THE RELATIONSHIP:

    • Every interior absolute maximum is also a local maximum (because
      it is the highest not just globally but also in its immediate
      neighbourhood).

    • A local maximum need not be the absolute maximum (there may be
      other peaks, or an endpoint may be higher).

    • An absolute extremum at an ENDPOINT is not a local extremum (no
      two-sided neighbourhood exists at an endpoint), yet it is still
      the absolute extremum.

  EXAMPLE:

    Consider a graph with two peaks one at height 10 (at x = 1) and
    one at height 15 (at x = 4).

      • Both peaks are local maxima.
      • The height-15 peak is the absolute maximum.
      • The height-10 peak is a local maximum but NOT the absolute maximum.

  WHY THE DISTINCTION MATTERS:

    The First and Second Derivative Tests (§11) classify LOCAL extrema.
    They tell you the "peaks and valleys" of the graph. But they do not
    by themselves tell you the ABSOLUTE extrema. For that, you must
    compare the values at all critical points AND endpoints the
    closed-interval method.

    A local maximum that is not the absolute maximum is a common trap in
    optimization: finding a peak and stopping is not the same as finding
    the highest peak.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY ENDPOINTS MATTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common error in absolute extrema problems is to check only critical points and forget the endpoints. On a closed interval, the endpoints are ALWAYS candidates, and they often produce the extremum.

  WHY ENDPOINTS CAN BE EXTREMA:

    The derivative tells you about local behaviour: it reveals where the
    function "turns around." At an endpoint, there is no two-sided
    neighbourhood, so the function can be highest or lowest there without
    any derivative condition. On a closed interval, the endpoints are part
    of the domain, and their function values are legitimate candidates.

  THE MONOTONIC CASE:

    If f is strictly increasing on [a, b], then f(a) is the absolute
    minimum and f(b) is the absolute maximum both at endpoints. There
    may be NO critical points at all. Checking only critical points
    would find nothing.

  EXAMPLES WHERE THE ENDPOINT WINS:

    • f(x) = x on [0, 5]: no critical points; absolute minimum 0 at
      x = 0 (endpoint), absolute maximum 5 at x = 5 (endpoint).

    • f(x) = x² on [−3, 1]: critical point x = 0 (f(0) = 0); endpoints
      f(−3) = 9, f(1) = 1. The absolute maximum 9 is at the left endpoint
      x = −3, NOT at the critical point. Checking only the critical point
      gives 0 the MINIMUM, not the maximum.

    • f(x) = e^x on [0, 1]: no critical points; absolute minimum 1 at
      x = 0, absolute maximum e at x = 1. Both endpoints.

  THE DISCIPLINE:

    Always evaluate f at BOTH endpoints a and b, regardless of what the
    critical points produce. No exceptions. This is non-negotiable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE EXTREME VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extreme Value Theorem (EVT) is the existence theorem that makes the closed-interval method well-posed.

  THE THEOREM:

    If f is continuous on a closed, bounded interval [a, b], then f
    attains both an absolute maximum and an absolute minimum on [a, b].

    That is, there exist c, d ∈ [a, b] such that:

      f(d) ≤ f(x) ≤ f(c)   for every x ∈ [a, b].

  THE THREE HYPOTHESES (all are necessary):

    (1) CONTINUITY:      f is continuous on [a, b].
    (2) CLOSEDNESS:      the interval is [a, b], not (a, b).
    (3) BOUNDEDNESS:     the interval has finite endpoints.

  FAILURE OF CONTINUITY:

    f(x) = 1/x on [−1, 1] is undefined at x = 0, so not continuous.
    No absolute maximum (f → +∞ as x → 0⁺) and no absolute minimum
    (f → −∞ as x → 0⁻).

  FAILURE OF CLOSEDNESS:

    f(x) = x on (0, 1) is continuous but on an open interval. It never
    attains 0 or 1 (it approaches but does not reach them). No absolute
    maximum and no absolute minimum.

  FAILURE OF BOUNDEDNESS:

    f(x) = x on [0, ∞) is continuous and closed on the left, but
    unbounded on the right. It has an absolute minimum 0 at x = 0,
    but no absolute maximum (f → ∞ as x → ∞).

  THE EVT'S ROLE:

    • It guarantees that a solution exists before you search for it.
    • It justifies the closed-interval method: since the extrema exist,
      and they can only occur at critical points or endpoints, checking
      those candidates WILL find them.
    • It explains why most optimization problems are posed on closed
      intervals: the answer is guaranteed to exist.

  ON OPEN OR UNBOUNDED INTERVALS:

    The EVT does not apply, so extrema may fail to exist. If they do
    exist, they must be established by a separate argument typically by
    analysing the boundary behaviour (limits) and showing that the interior
    critical points dominate the boundary limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE CLOSED-INTERVAL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method is the complete algorithm for finding absolute extrema of a continuous function on a closed interval.

  THE PROCEDURE:

    Given f continuous on [a, b]:

    Step 1 Find f'(x).
      Differentiate the function.

    Step 2 Find all critical numbers in (a, b).
      Solve f'(x) = 0. Also identify any points in (a, b) where f'(x)
      does not exist (corners, cusps, vertical tangents). Keep ONLY
      those in the open interval (a, b). Critical numbers outside the
      interval are irrelevant.

    Step 3 Evaluate f at each critical number.
      Compute the function value at every critical number found in Step 2.

    Step 4 Evaluate f at both endpoints.
      Compute f(a) and f(b). These are ALWAYS candidates.

    Step 5 Compare all values.
      The LARGEST value is the absolute maximum.
      The SMALLEST value is the absolute minimum.

    Step 6 Report both the value and all locations.
      State the extremum value and every x-value where it occurs.

  WHY THE PROCEDURE IS EXHAUSTIVE:

    Suppose f has an absolute maximum at c ∈ [a, b]. Then either:

      • c = a or c = b (endpoint Step 4 covers this).
      • c ∈ (a, b) and f'(c) = 0 (stationary Step 2 covers this).
      • c ∈ (a, b) and f'(c) does not exist (non-differentiable Step 2
        covers this).

    (This is Fermat's theorem: an interior extremum of a differentiable
    function must be at a critical point.)

    These three cases exhaust all possibilities. So checking all critical
    numbers and both endpoints exhausts the candidates.

  COMMON VARIANTS:

    • "Find the absolute maximum and minimum": use all six steps.

    • "Find the absolute extrema": use all six steps.

    • "Find where the absolute maximum occurs": after Step 5, report
      the location(s).

    • "Find the absolute maximum value": after Step 5, report the
      value.

    • "Optimize f on [a, b]": use all six steps; interpret the result
      in the problem's context.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 1 f(x) = x³ − 6x² + 9x + 2 ON [0, 4]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete cubic example the standard first problem.

  STEP 1: Differentiate.
    f'(x) = 3x² − 12x + 9 = 3(x² − 4x + 3) = 3(x − 1)(x − 3).

  STEP 2: Find critical numbers in (0, 4).
    f'(x) = 0  ⇒  (x − 1)(x − 3) = 0  ⇒  x = 1 or x = 3.
    Both 1 and 3 are in (0, 4). ✓
    No points where f' does not exist (polynomial).
    Critical numbers: x = 1, x = 3.

  STEP 3: Evaluate at critical numbers.
    f(1) = 1 − 6 + 9 + 2 = 6.
    f(3) = 27 − 54 + 27 + 2 = 2.

  STEP 4: Evaluate at endpoints.
    f(0) = 0 − 0 + 0 + 2 = 2.
    f(4) = 64 − 96 + 36 + 2 = 6.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    0    |  2
    1    |  6
    3    |  2
    4    |  6

    Largest: 6. Smallest: 2.

  STEP 6: Report.
    Absolute maximum: 6, attained at x = 1 and x = 4.
    Absolute minimum: 2, attained at x = 0 and x = 3.

  STRUCTURAL NOTE: Both the maximum and the minimum are attained at TWO
  points each one interior critical point and one endpoint. This is why
  checking both categories matters; checking only critical points would
  find the maximum 6 at x = 1 but miss the second location x = 4, and
  would find the minimum 2 at x = 3 but miss the second location x = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 2 f(x) = x³ − 3x ON [−2, 2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example where both interior critical points AND endpoints contribute.

  STEP 1: Differentiate.
    f'(x) = 3x² − 3 = 3(x² − 1) = 3(x − 1)(x + 1).

  STEP 2: Critical numbers in (−2, 2).
    f'(x) = 0  ⇒  x = 1 or x = −1. Both in (−2, 2). ✓

  STEP 3: Evaluate at critical numbers.
    f(−1) = (−1)³ − 3(−1) = −1 + 3 = 2.
    f(1) = 1 − 3 = −2.

  STEP 4: Evaluate at endpoints.
    f(−2) = (−2)³ − 3(−2) = −8 + 6 = −2.
    f(2) = 8 − 6 = 2.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    −2   | −2
    −1   |  2
     1   | −2
     2   |  2

    Largest: 2. Smallest: −2.

  STEP 6: Report.
    Absolute maximum: 2, attained at x = −1 and x = 2.
    Absolute minimum: −2, attained at x = −2 and x = 1.

  STRUCTURAL NOTE: The graph has a local maximum at x = −1 (value 2), a
  local minimum at x = 1 (value −2), and the endpoints happen to tie with
  the interior extrema: f(−2) = −2 matches the local minimum, f(2) = 2
  matches the local maximum. Both categories contribute both extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 3 f(x) = x² − 4x + 3 ON [0, 5]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A simple quadratic example the maximum at an endpoint, the minimum at the vertex.

  STEP 1: Differentiate.
    f'(x) = 2x − 4.

  STEP 2: Critical numbers in (0, 5).
    f'(x) = 0  ⇒  2x − 4 = 0  ⇒  x = 2. This is in (0, 5). ✓

  STEP 3: Evaluate at critical number.
    f(2) = 4 − 8 + 3 = −1.

  STEP 4: Evaluate at endpoints.
    f(0) = 0 − 0 + 3 = 3.
    f(5) = 25 − 20 + 3 = 8.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    0    |  3
    2    | −1
    5    |  8

    Largest: 8. Smallest: −1.

  STEP 6: Report.
    Absolute maximum: 8, attained at x = 5 (endpoint).
    Absolute minimum: −1, attained at x = 2 (critical point).

  STRUCTURAL NOTE: The absolute maximum is at the right endpoint, not at
  the vertex. Checking only the critical point (x = 2) would give −1,
  which is the MINIMUM, not the maximum. This example is the classic
  demonstration that endpoints must always be checked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 4 f(x) = x² ON [−3, 1]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical "endpoint wins" example.

  STEP 1: Differentiate.
    f'(x) = 2x.

  STEP 2: Critical numbers in (−3, 1).
    f'(x) = 0  ⇒  x = 0. This is in (−3, 1). ✓

  STEP 3: Evaluate at critical number.
    f(0) = 0.

  STEP 4: Evaluate at endpoints.
    f(−3) = 9.
    f(1) = 1.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    −3   |  9
     0   |  0
     1   |  1

    Largest: 9. Smallest: 0.

  STEP 6: Report.
    Absolute maximum: 9, attained at x = −3 (endpoint).
    Absolute minimum: 0, attained at x = 0 (critical point).

  STRUCTURAL NOTE: The critical point gives the MINIMUM (0), not the
  maximum. The maximum is at the left endpoint. Checking only the critical
  point would give the wrong answer for the maximum. This is the textbook
  illustration of why endpoints are essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 5 f(x) = |x| ON [−2, 2] (NON-DIFFERENTIABLE CRITICAL POINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example where the critical point comes from f' being undefined.

  STEP 1: Differentiate piecewise.
    f'(x) = −1 for x < 0;  +1 for x > 0;  undefined at x = 0.

  STEP 2: Critical numbers in (−2, 2).
    f'(x) = 0: no solution (the derivative is never zero).
    f'(x) undefined at x = 0, which is in (−2, 2). So x = 0 is a critical
    number (from the "derivative undefined" category).

  STEP 3: Evaluate at critical number.
    f(0) = 0.

  STEP 4: Evaluate at endpoints.
    f(−2) = 2.
    f(2) = 2.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    −2   |  2
     0   |  0
     2   |  2

    Largest: 2. Smallest: 0.

  STEP 6: Report.
    Absolute maximum: 2, attained at x = −2 and x = 2 (endpoints).
    Absolute minimum: 0, attained at x = 0 (corner).

  STRUCTURAL NOTE: The minimum is at the corner, where the derivative is
  undefined. Solving only f'(x) = 0 would find NO critical numbers and
  would conclude (wrongly) that both extrema are at endpoints. The
  non-differentiable critical point is essential here.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 6 f(x) = x + 4/x ON [1, 5] (RATIONAL FUNCTION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational example where both critical and endpoint candidates contribute.

  STEP 1: Differentiate.
    f'(x) = 1 − 4/x².

  STEP 2: Critical numbers in (1, 5).
    f'(x) = 0  ⇒  1 − 4/x² = 0  ⇒  x² = 4  ⇒  x = ±2.
    Only x = 2 is in (1, 5). ✓ (x = −2 is outside.)
    f'(x) is undefined at x = 0, but 0 ∉ (1, 5). No other critical numbers.

  STEP 3: Evaluate at critical number.
    f(2) = 2 + 4/2 = 4.

  STEP 4: Evaluate at endpoints.
    f(1) = 1 + 4 = 5.
    f(5) = 5 + 4/5 = 29/5 = 5.8.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    1    |  5
    2    |  4
    5    | 29/5 = 5.8

    Largest: 29/5. Smallest: 4.

  STEP 6: Report.
    Absolute maximum: 29/5, attained at x = 5 (endpoint).
    Absolute minimum: 4, attained at x = 2 (critical point).

  STRUCTURAL NOTE: The maximum is at the right endpoint, the minimum at
  the interior critical point. Both categories are needed. Also note that
  the derivative produced two roots (±2), but only the positive one is
  in the interval filtering is essential.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 7 f(x) = sin x ON [0, 2π] (TRIGONOMETRIC)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with both extrema interior.

  STEP 1: Differentiate.
    f'(x) = cos x.

  STEP 2: Critical numbers in (0, 2π).
    cos x = 0  ⇒  x = π/2 or x = 3π/2. Both in (0, 2π). ✓

  STEP 3: Evaluate at critical numbers.
    f(π/2) = sin(π/2) = 1.
    f(3π/2) = sin(3π/2) = −1.

  STEP 4: Evaluate at endpoints.
    f(0) = sin(0) = 0.
    f(2π) = sin(2π) = 0.

  STEP 5: Compare.

    x       | f(x)
    ─────────────────
    0       |  0
    π/2     |  1
    3π/2    | −1
    2π      |  0

    Largest: 1. Smallest: −1.

  STEP 6: Report.
    Absolute maximum: 1, attained at x = π/2.
    Absolute minimum: −1, attained at x = 3π/2.

  STRUCTURAL NOTE: Both extrema are interior (at critical points); the
  endpoints tie at 0 but are neither the maximum nor the minimum. The
  endpoints are still CANDIDATES and must be evaluated they happen to
  be ruled out by comparison.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 8 f(x) = x³ − 3x² + 2 ON [−1, 3]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cubic where both the maximum and the minimum are attained at multiple points.

  STEP 1: Differentiate.
    f'(x) = 3x² − 6x = 3x(x − 2).

  STEP 2: Critical numbers in (−1, 3).
    f'(x) = 0  ⇒  x = 0 or x = 2. Both in (−1, 3). ✓

  STEP 3: Evaluate at critical numbers.
    f(0) = 2.
    f(2) = 8 − 12 + 2 = −2.

  STEP 4: Evaluate at endpoints.
    f(−1) = −1 − 3 + 2 = −2.
    f(3) = 27 − 27 + 2 = 2.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    −1   | −2
     0   |  2
     2   | −2
     3   |  2

    Largest: 2. Smallest: −2.

  STEP 6: Report.
    Absolute maximum: 2, attained at x = 0 and x = 3.
    Absolute minimum: −2, attained at x = −1 and x = 2.

  STRUCTURAL NOTE: Each extremum is attained at two points one interior
  critical point and one endpoint. This is a common situation when the
  function's symmetry (here, f(1+h) = f(1−h)) causes the endpoints to tie
  with the critical points. A complete answer must report ALL locations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 9 PIECEWISE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A piecewise function with a non-differentiable critical point at the join.

  THE FUNCTION:

    f(x) = { x²   for 0 ≤ x ≤ 1
             2−x  for 1 < x ≤ 3 }

    on [0, 3].

  STEP 1: Differentiate piecewise.
    For x ∈ (0, 1): f'(x) = 2x.
    For x ∈ (1, 3): f'(x) = −1.
    At x = 1: f' does not exist (corner at the join).

  STEP 2: Critical numbers in (0, 3).
    f'(x) = 0 in (0, 1): 2x = 0 ⇒ x = 0, but 0 is an endpoint, not
    interior. So no interior critical numbers from f' = 0.
    f'(x) does not exist at x = 1, which IS in (0, 3). So x = 1 is a
    critical number.

  STEP 3: Evaluate at critical number.
    f(1) = 2 − 1 = 1 (using the second piece; the first piece gives
    1² = 1 too, so the function is continuous at x = 1).

  STEP 4: Evaluate at endpoints.
    f(0) = 0.
    f(3) = 2 − 3 = −1.

  STEP 5: Compare.

    x    | f(x)
    ─────────────
    0    |  0
    1    |  1
    3    | −1

    Largest: 1. Smallest: −1.

  STEP 6: Report.
    Absolute maximum: 1, attained at x = 1 (corner).
    Absolute minimum: −1, attained at x = 3 (endpoint).

  STRUCTURAL NOTE: The critical number at x = 1 comes from the
  non-differentiability at the join. Piecewise functions commonly have
  such "join-point" critical numbers. Missing it would cause the absolute
  maximum to be missed entirely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. MULTIPLE ABSOLUTE EXTREMA REPORT ALL LOCATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The absolute maximum value is unique, but the location may not be. A function can attain the same maximum (or minimum) at several points.

  EXAMPLES:

    • f(x) = x² on [−2, 2]: absolute maximum 4 at x = −2 AND x = 2;
      absolute minimum 0 at x = 0 (unique location).

    • f(x) = x³ − 3x² + 2 on [−1, 3]: absolute maximum 2 at x = 0 and
      x = 3; absolute minimum −2 at x = −1 and x = 2.

    • f(x) = sin x on [0, 2π]: absolute maximum 1 at x = π/2 (unique);
      absolute minimum −1 at x = 3π/2 (unique).

    • f(x) = constant K on [a, b]: absolute maximum K and absolute
      minimum K at EVERY x in [a, b].

  THE RULE:

    When reporting an extremum, state:

      • The value (a single number).
      • ALL locations where that value is attained.

    Example: "The absolute maximum is 2, attained at x = 0 and x = 3."
    Not "The absolute maximum is 2 at x = 0" (which misses x = 3) and
    not "The absolute maximum is x = 0" (which confuses location with
    value).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WHEN EXTREMA DO NOT EXIST OPEN AND UNBOUNDED INTERVALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method applies only to closed intervals. On open or unbounded intervals, extrema may fail to exist.

  EXAMPLE 1: f(x) = x ON (0, 1).

    The function is continuous but the interval is open. It approaches 0
    as x → 0⁺ and 1 as x → 1⁻, but never attains either. No absolute
    maximum, no absolute minimum.

  EXAMPLE 2: f(x) = x ON [0, ∞).

    Continuous and closed on the left, but unbounded on the right. The
    absolute minimum is 0 at x = 0 (attained); the absolute maximum does
    not exist (f → ∞ as x → ∞).

  EXAMPLE 3: f(x) = e^x ON ℝ.

    Continuous, but unbounded and open on both sides. No absolute maximum
    (f → ∞ as x → ∞); no absolute minimum (f → 0 as x → −∞ but never
    attains 0).

  EXAMPLE 4: f(x) = x² ON ℝ.

    Continuous, unbounded. Absolute minimum 0 at x = 0 (attained); no
    absolute maximum.

  HOW TO HANDLE OPEN / UNBOUNDED INTERVALS:

    • Analyse the behaviour at the boundary via limits.

    • Identify any interior critical points.

    • Compare the critical-point values with the boundary limits.

    • If a critical-point value is strictly higher (or lower) than all
      boundary limits, it is the absolute maximum (or minimum).

    • If the supremum (or infimum) is approached at a boundary but not
      attained, there is no absolute maximum (or minimum).

  THE DISCIPLINE:

    Always check whether the interval is closed and bounded. If it is,
    the EVT guarantees the answer exists use the closed-interval method.
    If it is not, the answer may not exist; analyse carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. ABSOLUTE EXTREMA VS. FIRST AND SECOND DERIVATIVE TESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative tests and the closed-interval method serve different purposes and are often confused.

  FIRST DERIVATIVE TEST:

    Classifies a critical point as a local maximum, local minimum, or
    neither, by examining the SIGN CHANGE of f' on either side of the
    critical point.

      • f' changes + to − at c  ⇒  local maximum.
      • f' changes − to + at c  ⇒  local minimum.
      • f' does not change sign ⇒  neither (inflection or plateau).

    It is a LOCAL tool. It tells you the shape of the graph near each
    critical point. It does NOT tell you the absolute extrema.

  SECOND DERIVATIVE TEST:

    Classifies a stationary point (where f'(c) = 0) as a local maximum
    or local minimum, by examining the CONCAVITY at c.

      • f''(c) > 0  ⇒  local minimum (concave up).
      • f''(c) < 0  ⇒  local maximum (concave down).
      • f''(c) = 0  ⇒  inconclusive.

    It is a LOCAL tool. It works only at stationary points (not at
    non-differentiable critical points). It tells you the shape near c.
    It does NOT tell you the absolute extrema.

  CLOSED-INTERVAL METHOD:

    Finds the ABSOLUTE maximum and minimum on [a, b] by COMPARING the
    function values at all critical points and both endpoints.

    It is a GLOBAL tool. It does not use the derivative tests at all
    it simply evaluates and compares. The derivative is used only to
    LOCATE the candidates, not to classify them.

  THE RELATIONSHIP:

    • The derivative tests classify LOCAL extrema.
    • The closed-interval method finds GLOBAL extrema.
    • Every interior absolute extremum IS a local extremum, so it can be
      classified by the derivative tests but classification is not
      needed to find the absolute extremum.
    • The absolute maximum might be at an endpoint, where the derivative
      tests do not apply at all.

  THE PRACTICAL LESSON:

    For absolute extrema problems, use the closed-interval method. Use
    the derivative tests only when the problem explicitly asks for LOCAL
    extrema, or when you want to sketch the graph. The two are separate
    tools for separate questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. REAL-WORLD OPTIMIZATION THE WORKFLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every real-world optimization problem follows the same workflow: reduce it to a single-variable objective on a closed interval, then apply the closed-interval method.

  THE SEVEN STEPS:

    1. IDENTIFY THE OBJECTIVE.
       What quantity is being maximized or minimized? (Area, profit,
       cost, volume, distance, time, etc.)

    2. DEFINE THE VARIABLES.
       Name the quantities involved. Assign x to the decision variable
       (the one you control) and express everything else in terms of x.

    3. WRITE THE CONSTRAINT.
       What relationship must hold? (Fixed perimeter, fixed volume,
       fixed budget, etc.) Use it to eliminate extra variables.

    4. EXPRESS THE OBJECTIVE IN ONE VARIABLE.
       Substitute the constraint into the objective to get a function
       of one variable, f(x).

    5. DETERMINE THE DOMAIN.
       What values of x are physically or mathematically allowed? Usually
       a closed interval [a, b], derived from the constraint and from
       physical limits (nonnegative lengths, etc.).

    6. APPLY THE CLOSED-INTERVAL METHOD.
       Differentiate, find critical numbers, evaluate at critical numbers
       and endpoints, compare, identify the maximum or minimum.

    7. INTERPRET THE RESULT.
       State the answer in the problem's terms, with units. Report both
       the optimal value and the location (the decision).

  EXAMPLES:

    MAXIMUM AREA (fixed perimeter):
      A rectangular field with 40 m of fencing: maximize area.
      Constraint: 2x + 2y = 40, so y = 20 − x.
      Objective: A(x) = x(20 − x) = 20x − x² on [0, 20].
      A'(x) = 20 − 2x = 0 ⇒ x = 10.
      A(10) = 100, A(0) = A(20) = 0.
      Maximum area: 100 m², at x = 10, y = 10 (square).

    MINIMUM COST:
      C(x) = x² − 20x + 150 on [0, 20]: minimize cost.
      C'(x) = 2x − 20 = 0 ⇒ x = 10.
      C(10) = 50, C(0) = C(20) = 150.
      Minimum cost: 50 at x = 10.

    MAXIMUM PROFIT:
      R(x) = 100x − x², C(x) = 20x + 100, so P(x) = −x² + 80x − 100
      on [0, 80].
      P'(x) = −2x + 80 = 0 ⇒ x = 40.
      P(40) = 1500, P(0) = P(80) = −100.
      Maximum profit: 1500 at x = 40.

    MINIMUM SURFACE AREA (packaging):
      Closed box with square base, volume 64 cm³.
      V = x²h = 64, so h = 64/x².
      S(x) = 2x² + 4xh = 2x² + 256/x on (0, ∞).
      S'(x) = 4x − 256/x² = 0 ⇒ x³ = 64 ⇒ x = 4.
      S(4) = 32 + 64 = 96. As x → 0⁺ or x → ∞, S → ∞, so the critical
      point gives the absolute minimum.
      Optimal box: 4 × 4 × 4 cube, surface area 96 cm².

  THE COMMON THREAD:

    Reduce the problem to a single-variable objective on an interval,
    apply the closed-interval method, and interpret the result. The
    theory in this topic is the engine behind every such problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the endpoints.
    The single most common error. f(x) = x² on [−3, 1] has maximum 9 at
    x = −3 (endpoint). Checking only critical points gives 0 the wrong
    answer. ALWAYS evaluate both endpoints.

  MISTAKE 2: Forgetting non-differentiable critical points.
    f(x) = |x| on [−2, 2] has minimum 0 at x = 0, where f' does not
    exist. Solving only f'(x) = 0 misses this entirely. Look for corners,
    cusps, and vertical tangents inside the interval.

  MISTAKE 3: Including critical points outside the interval.
    If the interval is [0, 5] and you find a critical point at x = 7,
    discard it. Only critical numbers in the open interval (a, b) are
    candidates.

  MISTAKE 4: Confusing absolute with relative extrema.
    A local maximum is not necessarily the absolute maximum. The absolute
    maximum might be at an endpoint or at another critical point. Always
    compare ALL candidates.

  MISTAKE 5: Confusing value with location.
    "The maximum is 3" when 3 is the x-value wrong. Report both the
    value and the location: "The maximum value is 7, at x = 3."

  MISTAKE 6: Reporting a single location when the extremum occurs at multiple points.
    f(x) = x³ − 3x² + 2 on [−1, 3] has maximum 2 at x = 0 AND x = 3.
    Reporting only x = 0 is incomplete. List all locations.

  MISTAKE 7: Stopping at the first critical point without comparison.
    The critical point gives a CANDIDATE extremum. It becomes the
    absolute extremum only after comparing with all other candidates.
    The comparison step is not optional.

  MISTAKE 8: Applying the closed-interval method to a discontinuous function.
    The method assumes continuity. If f has a discontinuity in (a, b),
    the EVT does not apply, and the method may give wrong results. Check
    continuity first.

  MISTAKE 9: Applying the closed-interval method to an open interval.
    The EVT requires a closed interval. On (a, b), extrema may not exist,
    and the endpoints a and b are not part of the domain. Handle open
    intervals with boundary-limit analysis.

  MISTAKE 10: Assuming the maximum exists on an unbounded interval.
    f(x) = x on [0, ∞) has no absolute maximum. The supremum is ∞ (not
    a finite value), and no x attains it. Always check whether the
    interval is bounded.

  MISTAKE 11: Miscomputing the function values.
    Arithmetic errors in evaluating f at critical points and endpoints
    are common and fatal. Show the computation clearly.

  MISTAKE 12: Misidentifying the critical numbers.
    A critical number is an INTERIOR point where f'(c) = 0 OR f'(c) does
    not exist. Both categories count. Do not forget the second.

  MISTAKE 13: Not verifying that the critical points lie in the interval.
    A solution of f'(x) = 0 may be outside (a, b). For f(x) = x³ on
    [1, 2]: f'(x) = 3x² = 0 only at x = 0, which is outside [1, 2]. No
    interior critical number. The extrema are at the endpoints (f(1) = 1,
    f(2) = 8).

  MISTAKE 14: Confusing the First/Second Derivative Tests with the
    closed-interval method.
    The derivative tests classify LOCAL extrema; the closed-interval
    method finds GLOBAL extrema. They answer different questions. Do not
    use the derivative tests as a substitute for comparing values.

  MISTAKE 15: Ignoring the domain in real-world problems.
    In applications, the domain is often determined by physical
    constraints (nonnegative lengths, capacity limits, etc.). Forgetting
    the domain can produce nonsensical answers (e.g., a negative length).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Absolute maximum at c:   f(c) ≥ f(x) for all x in D.
    Absolute minimum at c:   f(c) ≤ f(x) for all x in D.

  THE THREE DESCRIPTIONS
    Value:     f(c) the actual largest or smallest output.
    Location:  c the input where it occurs.
    Point:     (c, f(c)) the ordered pair on the graph.

  THE CANDIDATE SET (on [a, b])
    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) DNE}.

  THE CLOSED-INTERVAL METHOD
    1. Find f'(x).
    2. Find critical numbers in (a, b) where f' = 0 or f' DNE.
    3. Evaluate f at each critical number.
    4. Evaluate f at both endpoints f(a) and f(b).
    5. Compare all values: largest = absolute max; smallest = absolute min.
    6. Report both the value and ALL locations.

  THE EXTREME VALUE THEOREM
    f continuous on closed bounded [a, b] ⇒ absolute max and min exist.
    All three hypotheses (continuity, closedness, boundedness) are necessary.

  ABSOLUTE VS. RELATIVE
    Absolute: compared against the entire domain.
    Relative: compared against a neighbourhood around c.
    Every interior absolute extremum is local; not conversely.

  WHY ENDPOINTS MATTER
    A function can reach its extremum at an endpoint (e.g., x² on [−3, 1]
    has max 9 at x = −3). Checking only critical points is a mistake.

  WHY NON-DIFFERENTIABLE POINTS MATTER
    A function can reach its extremum at a corner (e.g., |x| on [−2, 2]
    has min 0 at x = 0). Solving only f'(x) = 0 misses this.

  MULTIPLE LOCATIONS
    The extremum value is unique; the location may not be.
    Report ALL locations (e.g., x = 0 and x = 3).

  WHEN EXTREMA DON'T EXIST
    On an open interval: may not exist (e.g., x on (0, 1)).
    On an unbounded interval: may not exist (e.g., x on [0, ∞)).
    On a discontinuous function: EVT does not apply.

  DERIVATIVE TESTS VS. CLOSED-INTERVAL METHOD
    First/Second Derivative Tests: classify LOCAL extrema.
    Closed-interval method: finds GLOBAL extrema by comparison.
    They are different tools for different questions.

  WORKED EXAMPLES (summary)
    f(x) = x³ − 6x² + 9x + 2 on [0, 4]:   max 6 at x = 1, 4;   min 2 at x = 0, 3.
    f(x) = x³ − 3x on [−2, 2]:           max 2 at x = −1, 2;  min −2 at x = −2, 1.
    f(x) = x² − 4x + 3 on [0, 5]:        max 8 at x = 5;      min −1 at x = 2.
    f(x) = x² on [−3, 1]:                max 9 at x = −3;     min 0 at x = 0.
    f(x) = |x| on [−2, 2]:               max 2 at x = ±2;     min 0 at x = 0.
    f(x) = x + 4/x on [1, 5]:            max 29/5 at x = 5;   min 4 at x = 2.
    f(x) = sin x on [0, 2π]:             max 1 at x = π/2;    min −1 at x = 3π/2.
    f(x) = x³ − 3x² + 2 on [−1, 3]:      max 2 at x = 0, 3;   min −2 at x = −1, 2.
    f(x) = piecewise on [0, 3]:          max 1 at x = 1 (corner); min −1 at x = 3.
    f(x) = x on (0, 1):                  no max, no min (open interval).
    f(x) = x on [0, ∞):                  min 0 at x = 0; no max.

  COMMON ERRORS
    Forgetting endpoints (the #1 error).
    Forgetting non-differentiable critical points.
    Confusing value and location.
    Confusing absolute and relative.
    Stopping at a critical point without comparison.
    Applying the closed-interval method to a discontinuous function or
    open interval.
    Misidentifying critical numbers (forgetting f' DNE cases).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Absolute maximum and minimum problems are the practical destination of
  differential calculus. They answer the question: over an interval, what
  is the largest or smallest value the function attains, and where does
  it attain it?

The five operational truths:

  1. The value, the location, and the point are distinct.
       The value is a number (the largest or smallest output); the
       location is an input (an x-value); the point is an ordered pair
       (c, f(c)). Reporting only one part is incomplete. In applications,
       the three parts usually have different units, and the decision-maker
       needs the location as much as the value.

  2. Absolute and relative extrema have different scopes.
       Relative (local) extrema compare against a neighbourhood; absolute
       (global) extrema compare against the whole domain. Every interior
       absolute extremum is local, but not conversely. The absolute
       maximum might be a local maximum, an endpoint, or even a
       non-differentiable corner.

  3. The candidate set is critical points plus endpoints.
       On [a, b], the absolute extrema can only occur at critical points
       (where f' = 0 or f' DNE) or at endpoints a and b. This exhaustiveness
       (from Fermat's theorem and the trivial endpoint case) is what makes
       the closed-interval method a complete algorithm.

  4. The closed-interval method is comparison, not classification.
       The derivative tests classify LOCAL extrema; the closed-interval
       method finds GLOBAL extrema by evaluating f at every candidate and
       comparing. The largest value is the absolute maximum; the smallest
       is the absolute minimum. No classification is needed.

  5. The EVT guarantees existence; the hypotheses matter.
       On a closed, bounded interval, continuous functions always have
       both absolute extrema. Each hypothesis (continuity, closedness,
       boundedness) is necessary removing any one allows the conclusion
       to fail. On open or unbounded intervals, extrema may not exist, and
       the analysis requires boundary-limit arguments.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  critical points are located.
    Fermat's theorem  →  interior extrema must be at critical points.
    Extreme Value Theorem  →  extrema exist on closed intervals.
    Closed-interval method  →  absolute extrema are found by comparison.
    Interpretation  →  the answer is expressed in the problem's terms.

  The topic connects to:

    • Differentiation rules: the machinery to compute f' for any elementary
      function.

    • Continuity and the EVT: the foundation that guarantees extrema exist
      on closed intervals.

    • The First and Second Derivative Tests: the local classification tools
      that, together with the closed-interval method, give a complete
      picture of the graph.

    • Curve sketching: the extrema are the "peaks and valleys" of the
      graph, and the endpoints complete the picture.

    • Real-world optimization: every applied optimization problem is an
      instance of the closed-interval method.

    • Multivariable calculus: the classification of critical points of
      functions of two variables generalizes the same ideas to higher
      dimensions.

  The single most important formula:
    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) DNE}.
    Absolute max = max { f(candidate) }.
    Absolute min = min { f(candidate) }.

  The single most important discipline:
    Check EVERY candidate both critical points (of both kinds) and both
    endpoints. Evaluate, compare, report. The absolute extremum is
    determined by comparison of values, not by the sign of the derivative,
    not by classification, not by intuition. Everything else is preparation
    for that single comparison step.
  `,
  examples: [
    "f(x) = x³ − 6x² + 9x + 2 on [0, 4]: f'(x) = 3(x−1)(x−3), critical x = 1, 3; f(0) = 2, f(1) = 6, f(3) = 2, f(4) = 6; max 6 at x = 1 and x = 4; min 2 at x = 0 and x = 3",
    "f(x) = x³ − 3x on [−2, 2]: f'(x) = 3(x−1)(x+1), critical x = ±1; f(−2) = −2, f(−1) = 2, f(1) = −2, f(2) = 2; max 2 at x = −1 and x = 2; min −2 at x = −2 and x = 1",
    "f(x) = x² − 4x + 3 on [0, 5]: f'(x) = 2x − 4, critical x = 2; f(0) = 3, f(2) = −1, f(5) = 8; max 8 at x = 5 (endpoint); min −1 at x = 2",
    "f(x) = x² on [−3, 1]: f'(x) = 2x, critical x = 0; f(−3) = 9, f(0) = 0, f(1) = 1; max 9 at x = −3 (endpoint!); min 0 at x = 0 (critical)",
    "f(x) = x² on [−2, 3]: f'(x) = 2x, critical x = 0; f(−2) = 4, f(0) = 0, f(3) = 9; max 9 at x = 3 (endpoint); min 0 at x = 0",
    "f(x) = |x| on [−2, 2]: f'(x) undefined at x = 0 (corner); f(−2) = 2, f(0) = 0, f(2) = 2; max 2 at x = −2 and x = 2; min 0 at x = 0",
    "f(x) = x + 4/x on [1, 5]: f'(x) = 1 − 4/x², critical x = 2 (only, since x = −2 is outside); f(1) = 5, f(2) = 4, f(5) = 29/5 = 5.8; max 29/5 at x = 5; min 4 at x = 2",
    "f(x) = sin x on [0, 2π]: f'(x) = cos x, critical x = π/2 and 3π/2; f(0) = 0, f(π/2) = 1, f(3π/2) = −1, f(2π) = 0; max 1 at x = π/2; min −1 at x = 3π/2",
    "f(x) = x³ − 3x² + 2 on [−1, 3]: f'(x) = 3x(x−2), critical x = 0, 2; f(−1) = −2, f(0) = 2, f(2) = −2, f(3) = 2; max 2 at x = 0 and x = 3; min −2 at x = −1 and x = 2",
    "f(x) = piecewise {x² for 0 ≤ x ≤ 1; 2−x for 1 < x ≤ 3} on [0, 3]: f' DNE at x = 1 (corner); f(0) = 0, f(1) = 1, f(3) = −1; max 1 at x = 1; min −1 at x = 3",
    "f(x) = x² − 4 on [−1, 2]: f'(x) = 2x, critical x = 0; f(−1) = −3, f(0) = −4, f(2) = 0; max 0 at x = 2; min −4 at x = 0",
    "f(x) = x³ on [1, 2]: f'(x) = 3x² = 0 only at x = 0, which is OUTSIDE [1, 2]; no interior critical numbers; f(1) = 1, f(2) = 8; max 8 at x = 2; min 1 at x = 1 (both endpoints)",
    "f(x) = e^x on [0, 1]: f'(x) = e^x > 0 everywhere; no critical numbers; f(0) = 1, f(1) = e; max e at x = 1; min 1 at x = 0 (both endpoints)",
    "f(x) = x on [0, 5]: f'(x) = 1 > 0 everywhere; no critical numbers; f(0) = 0, f(5) = 5; max 5 at x = 5; min 0 at x = 0 (both endpoints)",
    "f(x) = x on (0, 1): continuous but OPEN interval; no max, no min (supremum 1 and infimum 0 are not attained)",
    "f(x) = x on [0, ∞): continuous, closed on left but unbounded; min 0 at x = 0; no max (diverges to ∞ as x → ∞)",
    "f(x) = x² on ℝ: continuous, unbounded; min 0 at x = 0; no max",
    "f(x) = e^x on ℝ: continuous, unbounded; no max (→∞ as x→∞); no min (→0 as x→−∞ but never attains 0)",
    "Value vs. location: f(x) = x² − 4x + 5 has min value 1 at location x = 2, at point (2, 1) all three descriptions are distinct and must be reported clearly",
    "Multiple locations: f(x) = x² on [−2, 2] attains max 4 at BOTH x = −2 and x = 2 report all locations",
    "EVT guarantees existence: f continuous on closed bounded [a, b] ⇒ absolute max and min exist",
    "EVT fails without continuity: f(x) = 1/x on [−1, 1] discontinuous at 0; no extrema (unbounded)",
    "EVT fails without closedness: f(x) = x on (0, 1) no max, no min (approaches 0 and 1 but doesn't attain them)",
    "EVT fails without boundedness: f(x) = x on [0, ∞) no max (diverges to ∞ as x → ∞)",
    "First Derivative Test: f(x) = x³ − 3x² + 2, f'(x) = 3x(x−2), sign +0−0+; local max at x = 0, local min at x = 2 but this only LOCATES local extrema; the closed-interval method is needed for absolute extrema",
    "Second Derivative Test: f(x) = x² − 4x + 5, f'(2) = 0, f''(2) = 2 > 0 → local min at x = 2 but again, local only; compare with endpoints for absolute",
    "Second Derivative Test inconclusive: f(x) = x³, f'(0) = 0, f''(0) = 0 → inconclusive; use First Derivative Test or closed-interval method",
    "Real-world: maximum area with 40 m fencing → A(x) = x(20−x) on [0, 20], max 100 m² at x = 10 (square)",
    "Real-world: minimum cost C(x) = x² − 20x + 150 on [0, 20] → min 50 at x = 10",
    "Real-world: maximum profit P(x) = −x² + 80x − 100 on [0, 80] → max 1500 at x = 40",
    "Real-world: minimum surface area of closed box with square base, V = 64 → S(x) = 2x² + 256/x, S'(x) = 4x − 256/x² = 0 → x = 4 (4×4×4 cube, 96 cm²)",
    "The optimization workflow: identify objective → define variables → write constraint → one-variable objective → domain → closed-interval method → interpret",
    "Common error: forgetting endpoints f(x) = x² on [−3, 1] has max at x = −3 (endpoint), not at the vertex",
    "Common error: forgetting non-differentiable critical points f(x) = |x| on [−2, 2] has min at x = 0 (where f' DNE)",
    "Common error: confusing value and location 'the maximum is 3' when 3 is x, not the max value",
    "Common error: assuming every critical point is an extremum f(x) = x³ at x = 0 has f'(0) = 0 but is not an extremum (saddle)",
    "Common error: stopping at the first critical point must compare with all critical points AND endpoints",
    "Common error: applying the closed-interval method to an open interval EVT does not apply, extrema may not exist",
    "Common error: confusing First/Second Derivative Tests (local) with closed-interval method (global) they answer different questions",
    "The Big Idea: absolute extrema = evaluate at all critical points (both kinds) AND both endpoints, compare, report value and all locations the closed-interval method is comparison, not classification",
  ],
};

export default topic;