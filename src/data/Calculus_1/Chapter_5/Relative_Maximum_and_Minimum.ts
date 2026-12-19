// filename: relative-maximum-and-minimum.ts

const topic = {
  id: "relative-maximum-and-minimum",
  title: "Relative Maximum and Minimum",
  summary:
    "Local peaks (relative maxima) and valleys (relative minima) where a function reaches a high or low value compared with nearby points, determined by the sign change of the first derivative. A function f has a RELATIVE MAXIMUM at c if f(c) ≥ f(x) for all x in some open interval around c (a local peak); it has a RELATIVE MINIMUM at c if f(c) ≤ f(x) for all x in some open interval around c (a local valley). The two concepts are collectively called RELATIVE EXTREMA (also LOCAL EXTREMA). The First Derivative Test classifies them: if f' changes from positive to negative at c, then c is a relative maximum; if f' changes from negative to positive at c, then c is a relative minimum; if f' does not change sign, c is neither. The Second Derivative Test offers an alternative: if f'(c) = 0 and f''(c) > 0, c is a relative minimum; if f'(c) = 0 and f''(c) < 0, c is a relative maximum; if f''(c) = 0, the test is inconclusive. Relative extrema are distinct from ABSOLUTE (global) extrema: a relative maximum need not be the absolute maximum (there may be a higher peak elsewhere, or the endpoint of a closed interval may dominate). Every relative extremum in the interior of a differentiable function occurs at a critical number (where f'(c) = 0 or f'(c) does not exist), but not every critical number is a relative extremum (counterexample: f(x) = x³ at x = 0). This treatment develops the formal definitions, the relative-versus-absolute distinction, the First and Second Derivative Tests, the relationship to critical points, the role of endpoints, a full catalogue of worked examples (cubic, quartic, quadratic, absolute value, non-differentiable), the graphical interpretation, the terminology equivalence (relative = local, absolute = global), and the fifteen common mistakes that produce wrong classifications.",
  details: `
Relative maximum and relative minimum are the local peaks and valleys of a function. They are the "tops of hills" and "bottoms of valleys" on the graph points where the function is higher (or lower) than all nearby points. Along with concavity and inflection points, they are the key features of a curve sketch, and they are the starting point for every optimization problem.

The one-sentence idea:

  A relative (local) maximum is a point that is higher than all nearby
  points; a relative (local) minimum is a point that is lower than all
  nearby points. The First Derivative Test classifies them by the sign
  change of f': + → − means max, − → + means min, no change means
  neither.

The one-formula summary:

  DEFINITIONS:

    Relative maximum at c:
      f(c) ≥ f(x) for all x in some open interval around c.

    Relative minimum at c:
      f(c) ≤ f(x) for all x in some open interval around c.

  THE FIRST DERIVATIVE TEST (for interior critical points):

    f' changes + to − at c  ⇒  RELATIVE MAXIMUM.
    f' changes − to + at c  ⇒  RELATIVE MINIMUM.
    f' does not change sign ⇒  NEITHER.

  THE SECOND DERIVATIVE TEST (for stationary points, f'(c) = 0):

    f''(c) > 0  ⇒  RELATIVE MINIMUM.
    f''(c) < 0  ⇒  RELATIVE MAXIMUM.
    f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  RELATIVE VS. ABSOLUTE:

    Relative (local):   compared against nearby points.
    Absolute (global):  compared against all points in the domain.

  CRITICAL POINT vs. RELATIVE EXTREMUM:

    Every interior relative extremum is a critical number (for
    differentiable f); not every critical number is a relative
    extremum (e.g., f(x) = x³ at x = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A relative extremum is a point that stands out from its immediate neighbours a peak or a valley in a small neighbourhood.

  THE PICTURE:

    Imagine a mountain range. Each peak is higher than the points
    immediately around it, so each is a relative maximum. Each valley
    is lower than the points immediately around it, so each is a
    relative minimum.

    The landscape may have several peaks and several valleys. Each one
    is a LOCAL feature the comparison is only with nearby terrain.

  THE COMPARISON:

    A relative maximum is not necessarily the highest point in the
    whole landscape. It is only higher than its immediate neighbours.
    There might be a taller peak elsewhere.

    This is the fundamental distinction between "relative" (local) and
    "absolute" (global) extrema.

  THE DERIVATIVE PICTURE:

    At a smooth relative maximum, the function goes up to the peak and
    then comes down. In derivative terms: f' > 0 before the peak,
    f' < 0 after. The sign of f' changes from + to −.

    At a smooth relative minimum, the function comes down to the
    valley and then goes up. In derivative terms: f' < 0 before,
    f' > 0 after. The sign of f' changes from − to +.

    At a point where f' does not change sign (e.g., f(x) = x³ at
    x = 0), there is no extremum.

  WHY THIS MATTERS:

    Relative extrema are the "turning points" of a graph. They tell
    you where the function stops rising and starts falling (max) or
    stops falling and starts rising (min). They are essential for
    curve sketching, for optimization, and for understanding the
    qualitative shape of any function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL DEFINITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formal definitions use a neighbourhood around the point a small open interval to capture the "local" comparison.

  DEFINITION (RELATIVE MAXIMUM):

    f has a RELATIVE MAXIMUM at c if there exists an open interval
    (a, b) containing c such that:

      f(c) ≥ f(x)   for every x in (a, b).

    In words: f(c) is at least as large as every value of f in some
    neighbourhood of c.

  DEFINITION (RELATIVE MINIMUM):

    f has a RELATIVE MINIMUM at c if there exists an open interval
    (a, b) containing c such that:

      f(c) ≤ f(x)   for every x in (a, b).

    In words: f(c) is at least as small as every value of f in some
    neighbourhood of c.

  STRUCTURAL POINTS:

    • The comparison is LOCAL: only points in a small neighbourhood of
      c matter. The rest of the graph is irrelevant.

    • The point c must be an INTERIOR point of the domain it must
      have a two-sided neighbourhood. Endpoints are excluded (§15).

    • A function can have MANY relative maxima and MANY relative
      minima. Each is a local feature.

    • The relative maximum VALUE is unique within its neighbourhood,
      but the function can attain the same value at multiple locations
      in the domain (e.g., f(x) = x² on ℝ has a single relative min,
      but f(x) = sin x has infinitely many).

  THE RELATIONSHIP TO CRITICAL POINTS:

    Fermat's theorem: if f has a relative extremum at an interior
    point c and f is differentiable at c, then f'(c) = 0.

    So interior relative extrema of differentiable functions occur
    ONLY at stationary points (f' = 0) or at non-differentiable
    points (f' DNE). These are the CRITICAL NUMBERS.

    But the converse is false: a critical number may NOT be a relative
    extremum (e.g., f(x) = x³ at x = 0 has f'(0) = 0 but is not a
    relative extremum).

  THE TERMINOLOGY:

    "Relative" and "local" are used interchangeably in calculus. Both
    mean "compared against nearby points."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE RELATIVE-VERSUS-ABSOLUTE DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important distinction in the topic of extrema is between relative (local) and absolute (global).

  RELATIVE MAXIMUM:

    Higher than all nearby points.
    Found via the First or Second Derivative Test on critical numbers.
    Can be exceeded by other relative maxima elsewhere in the domain.

  ABSOLUTE MAXIMUM:

    The highest value over the entire domain (or over a specified
    closed interval).
    Found via the closed-interval method: evaluate f at all critical
    numbers AND at both endpoints, then compare.
    Is unique as a value (though it may be attained at multiple
    points).

  THE ANALOGY:

    • Relative maximum: the highest point on a small hill.
    • Absolute maximum: the highest point in the entire landscape.

    A landscape can have many hills (relative maxima). Only one of
    them is the tallest (the absolute maximum).

  THE RELATIONSHIP:

    • Every interior absolute maximum is also a relative maximum
      (because it is the highest everywhere, so in particular it is
      the highest nearby).

    • A relative maximum need NOT be the absolute maximum (a higher
      peak may exist elsewhere, or an endpoint may dominate).

    • The absolute maximum may occur at an ENDPOINT, in which case it
      is not a relative maximum (no two-sided neighbourhood).

  WHY THIS MATTERS:

    In optimization problems, you usually want the ABSOLUTE extremum,
    not just a local one. The First and Second Derivative Tests alone
    give only the relative extrema you must also check endpoints
    (for closed intervals) or compare across the domain to find the
    absolute extremum.

    In curve sketching, you need BOTH the relative extrema (for the
    local peaks and valleys) AND the absolute extrema (for the overall
    highest and lowest points).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE VISUAL PICTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphical interpretation of relative extrema is the most intuitive way to understand them.

  THE MOUNTAIN RANGE:

    Consider a graph that looks like a mountain range:

               /\                /\
              /  \              /  \
             /    \            /    \
    ________/      \__________/      \____

    There are two peaks. Each is a RELATIVE MAXIMUM because each is
    higher than the points immediately around it.

    But one peak may be taller than the other. The taller one is the
    ABSOLUTE MAXIMUM (if no endpoint is even higher).

  THE VALLEY VIEW:

    Similarly, each valley between peaks is a RELATIVE MINIMUM (lower
    than nearby points), and the deepest valley is the ABSOLUTE
    MINIMUM.

  THE "TURNING POINT" VIEW:

    A relative maximum is where the graph turns from going up to going
    down.
    A relative minimum is where the graph turns from going down to
    going up.

  WHAT THE PICTURE TELLS YOU:

    • Relative extrema are visible as peaks (max) or valleys (min).
    • There may be several of each.
    • The absolute extremum is the highest peak or deepest valley
      overall.

  WHAT THE PICTURE DOES NOT TELL YOU:

    • Whether the peak is "sharp" (corner) or "smooth" (horizontal
      tangent). Both are relative maxima; the First Derivative Test
      handles both.

    • Whether the function continues beyond the visible window.
      Outside the window, there may be higher peaks or deeper valleys.

    • The precise coordinates. For those, you need calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DERIVATIVE SIGN-CHANGE CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative sign change is the mathematical fingerprint of a relative extremum.

  THE MAXIMUM CASE:

    If the function is increasing just before c (f' > 0) and
    decreasing just after c (f' < 0), then f reaches a local peak at c.

    In symbols: f' changes from + to − at c.

    This is a RELATIVE MAXIMUM.

  THE MINIMUM CASE:

    If the function is decreasing just before c (f' < 0) and
    increasing just after c (f' > 0), then f reaches a local valley at c.

    In symbols: f' changes from − to + at c.

    This is a RELATIVE MINIMUM.

  THE "NEITHER" CASE:

    If f' has the same sign on both sides of c (both positive or both
    negative), then the function is increasing (or decreasing)
    throughout the neighbourhood.

    There is no peak and no valley no relative extremum at c.

  WHY THIS WORKS:

    A relative maximum is, by definition, a point where the function is
    higher than its neighbours. If f is increasing before c and
    decreasing after, then f(c) is indeed the highest point in a small
    neighbourhood that is exactly the definition of relative
    maximum.

  THE MEMORY PATTERNS:

    + → −  =  MAX  (up then down = peak).
    − → +  =  MIN  (down then up = valley).

  THE SIGNIFICANCE:

    This is the First Derivative Test. It is the primary tool for
    classifying relative extrema. It is more general than the Second
    Derivative Test (works at corners and cusps where f'' may not
    exist), and it is the foundation for the "increasing/decreasing"
    analysis in curve sketching.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CRITICAL POINTS THE CANDIDATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every interior relative extremum of a differentiable function occurs at a critical number. But not every critical number is a relative extremum.

  DEFINITION (CRITICAL NUMBER):

    c is a critical number of f if:
      • c is in the interior of the domain of f, AND
      • f'(c) = 0 OR f'(c) does not exist.

  WHY CRITICAL NUMBERS ARE THE CANDIDATES:

    Fermat's theorem: if f has a relative extremum at an interior
    point c and f is differentiable at c, then f'(c) = 0.

    So if f has a relative extremum at an interior point c, then
    either f'(c) = 0 (stationary) or f'(c) does not exist
    (non-differentiable). These are precisely the critical numbers.

  NOT EVERY CRITICAL NUMBER IS AN EXTREMUM:

    • f(x) = x³ at x = 0: f'(0) = 0, but f' > 0 on both sides (the
      function is increasing throughout). x = 0 is NOT a relative
      extremum.

    • f(x) = x⁵ at x = 0: same critical but not extremum.

    • f(x) = x^(1/3) at x = 0: f'(0) does not exist, but f' > 0 on
      both sides (the function is increasing throughout). x = 0 is NOT
      a relative extremum.

  THE ROLE OF THE DERIVATIVE TESTS:

    The First and Second Derivative Tests are the tools that separate
    "critical numbers that are extrema" from "critical numbers that
    are not."

  WHY THIS DISTINCTION MATTERS:

    Students often stop at "f'(c) = 0" and declare c a maximum or
    minimum. This is wrong. f'(c) = 0 is necessary but not sufficient.
    The derivative tests are what determine the classification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE FIRST DERIVATIVE TEST FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The First Derivative Test classifies a critical number by the sign change of f' around it.

  FIRST DERIVATIVE TEST:

    Suppose c is a critical number of a continuous function f.

    (1) RELATIVE MAXIMUM:
        If f'(x) > 0 for x in some interval immediately to the left
        of c, AND f'(x) < 0 for x in some interval immediately to the
        right of c (f' changes + to − at c), then f has a RELATIVE
        MAXIMUM at c.

    (2) RELATIVE MINIMUM:
        If f'(x) < 0 for x in some interval immediately to the left
        of c, AND f'(x) > 0 for x in some interval immediately to the
        right of c (f' changes − to + at c), then f has a RELATIVE
        MINIMUM at c.

    (3) NEITHER:
        If f'(x) has the same sign on both sides of c (both positive,
        or both negative), then f has NEITHER a relative maximum nor
        a relative minimum at c.

  THE PROCEDURE:

    1. Compute f'(x).
    2. Find critical numbers (f' = 0 or f' DNE, with f defined).
    3. Sign-test f' on the intervals between critical numbers.
    4. Look for sign changes:
       + → − ⇒ max;  − → + ⇒ min;  no change ⇒ neither.
    5. Compute f(c) for each classified extremum.

  ADVANTAGES:

    • Works at ALL critical points, including those where f' DNE
      (corners, cusps, vertical tangents).
    • Always gives a definitive answer (never inconclusive).
    • Directly uses the "up then down / down then up" intuition.

  DISADVANTAGES:

    • Requires a full sign analysis (more work than just evaluating
      f'' at c).

  THE COMPARISON TO THE SECOND DERIVATIVE TEST:

    See §8. The Second Derivative Test is usually faster when it
    applies, but the First Derivative Test is more general.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE SECOND DERIVATIVE TEST FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test classifies a stationary point (f'(c) = 0) by the concavity at c.

  SECOND DERIVATIVE TEST:

    Suppose f'(c) = 0 and f''(c) exists.

    (1) f''(c) > 0 (concave up at c)   ⇒  RELATIVE MINIMUM.
    (2) f''(c) < 0 (concave down at c) ⇒  RELATIVE MAXIMUM.
    (3) f''(c) = 0                    ⇒  INCONCLUSIVE.

  WHY IT WORKS:

    At a stationary point, the tangent is horizontal. If the graph is
    concave up there, the horizontal tangent sits at the bottom of a
    cup a local minimum. If the graph is concave down, the
    horizontal tangent sits at the top of a cap a local maximum.

  THE INCONCLUSIVE CASE:

    If f''(c) = 0, the test gives no information. The critical point
    could be a maximum (e.g., f(x) = −x⁴ at x = 0 wait, that's
    actually a maximum; better example: f(x) = x⁴ at x = 0 is a
    minimum), a minimum, or neither (e.g., f(x) = x³ at x = 0 an
    inflection point).

    In the inconclusive case, use the First Derivative Test.

  ADVANTAGES:

    • Usually faster (evaluate f'' at c, no sign chart needed).
    • Clean when the objective is a polynomial or has an easy second
      derivative.

  DISADVANTAGES:

    • Only works at stationary points (f'(c) = 0). Not applicable at
      corners or cusps.
    • Inconclusive when f''(c) = 0.
    • Requires computing f'' (extra differentiation).

  WHEN TO USE WHICH:

    • Use the Second Derivative Test when: f'(c) = 0 and f'' is easy
      to compute.
    • Use the First Derivative Test when: f''(c) = 0, or f'(c) DNE,
      or you also need the increasing/decreasing intervals (for curve
      sketching).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 1 f(x) = x³ − 3x² + 2 (CLASSIC CUBIC)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard first example a cubic with one max and one min.

  THE FUNCTION: f(x) = x³ − 3x² + 2.

  STEP 1 DIFFERENTIATE.

    f'(x) = 3x² − 6x = 3x(x − 2).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  3x(x − 2) = 0  ⇒  x = 0 or x = 2.

    f' exists everywhere (polynomial). Critical numbers: x = 0, x = 2.

  STEP 3 SIGN CHART OF f'.

    Intervals: (−∞, 0), (0, 2), (2, ∞).

    Test x = −1: f'(−1) = 3(−1)(−3) = 9 > 0 → +.
    Test x = 1:  f'(1) = 3(1)(−1) = −3 < 0 → −.
    Test x = 3:  f'(3) = 3(3)(1) = 9 > 0 → +.

    Interval    | (−∞, 0) | 0 | (0, 2) | 2 | (2, ∞)
    ────────────┼─────────┼───┼────────┼───┼────────
    f'(x)       |    +    | 0 |   −    | 0 |   +
    f(x)        |    ↗    | ? |   ↘    | ? |   ↗

  STEP 4 CLASSIFY (FIRST DERIVATIVE TEST).

    At x = 0: f' changes + to − ⇒ RELATIVE MAXIMUM.
    At x = 2: f' changes − to + ⇒ RELATIVE MINIMUM.

  STEP 5 COMPUTE COORDINATES.

    f(0) = 0 − 0 + 2 = 2.  ⇒ (0, 2) is the relative maximum.
    f(2) = 8 − 12 + 2 = −2. ⇒ (2, −2) is the relative minimum.

  STEP 6 REPORT.

    Relative maximum: 2 at x = 0.
    Relative minimum: −2 at x = 2.

  INTERPRETATION:

    The graph rises from the left, peaks at (0, 2), descends to the
    valley at (2, −2), and rises to the right. This is the classic
    cubic "S" shape with one peak and one valley.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 2 f(x) = x⁴ − 4x² (TWO MINIMA AND ONE MAXIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quartic with three relative extrema a "W-shaped" graph.

  THE FUNCTION: f(x) = x⁴ − 4x².

  STEP 1 DIFFERENTIATE.

    f'(x) = 4x³ − 8x = 4x(x² − 2) = 4x(x − √2)(x + √2).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 0, x = √2, x = −√2.

    f' exists everywhere. Critical numbers: −√2, 0, √2.

  STEP 3 SIGN CHART OF f'.

    Intervals: (−∞, −√2), (−√2, 0), (0, √2), (√2, ∞).

    Test x = −2: f'(−2) = 4(−2)(4 − 2) = −16 < 0 → −.
    Test x = −1: f'(−1) = 4(−1)(1 − 2) = 4 > 0 → +.
    Test x = 1:  f'(1) = 4(1)(1 − 2) = −4 < 0 → −.
    Test x = 2:  f'(2) = 4(2)(4 − 2) = 16 > 0 → +.

    Interval    | (−∞,−√2) | −√2 | (−√2,0) | 0 | (0,√2) | √2 | (√2,∞)
    ────────────┼──────────┼─────┼─────────┼───┼────────┼────┼───────
    f'(x)       |    −     |  0  |    +    | 0 |   −    | 0  |   +
    f(x)        |    ↘     | min |    ↗    | max|  ↘    | min|  ↗

  STEP 4 CLASSIFY (FIRST DERIVATIVE TEST).

    At x = −√2: f' changes − to + ⇒ RELATIVE MINIMUM.
    At x = 0:   f' changes + to − ⇒ RELATIVE MAXIMUM.
    At x = √2:  f' changes − to + ⇒ RELATIVE MINIMUM.

  STEP 5 COMPUTE COORDINATES.

    f(−√2) = (−√2)⁴ − 4(−√2)² = 4 − 4(2) = −4.
    f(0) = 0.
    f(√2) = (√2)⁴ − 4(√2)² = 4 − 4(2) = −4.

  STEP 6 REPORT.

    Relative maximum: 0 at x = 0.
    Relative minima: −4 at x = −√2 and x = √2.

  INTERPRETATION:

    The graph is "W-shaped": two symmetric troughs at (±√2, −4) and a
    central peak at (0, 0). A quartic can have three critical points
    a reminder that functions can have multiple extrema of the same
    type.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 3 f(x) = x³ (CRITICAL BUT NOT EXTREMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical counterexample a critical point that is not an extremum.

  THE FUNCTION: f(x) = x³.

  STEP 1 DIFFERENTIATE.

    f'(x) = 3x².

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 0.

    f' exists everywhere. Critical number: x = 0.

  STEP 3 SIGN CHART OF f'.

    Intervals: (−∞, 0), (0, ∞).

    Test x = −1: f'(−1) = 3 > 0 → +.
    Test x = 1:  f'(1) = 3 > 0 → +.

    Interval    | (−∞, 0) | 0 | (0, ∞)
    ────────────┼─────────┼───┼────────
    f'(x)       |    +    | 0 |   +
    f(x)        |    ↗    | |   ↗

  STEP 4 CLASSIFY.

    At x = 0: f' does NOT change sign (both +). ⇒ NEITHER.

  STEP 5 CONCLUSION.

    x = 0 is a critical number but NOT a relative maximum or minimum.
    The function is increasing on both sides (and on the whole line
    f' = 3x² ≥ 0 everywhere, with equality only at x = 0). The point
    (0, 0) is an INFLECTION POINT with a horizontal tangent, but not
    a relative extremum.

  WHY THIS MATTERS:

    This is the standard counterexample to "f'(c) = 0 means c is an
    extremum." It does not. The derivative must CHANGE SIGN for an
    extremum to exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 4 f(x) = x³ − 6x² + 9x + 1 (SECOND DERIVATIVE TEST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cubic where the Second Derivative Test works cleanly.

  THE FUNCTION: f(x) = x³ − 6x² + 9x + 1.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = 3x² − 12x + 9 = 3(x² − 4x + 3) = 3(x − 1)(x − 3).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 1 or x = 3.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = 6x − 12.

  STEP 4 CLASSIFY (SECOND DERIVATIVE TEST).

    At x = 1: f''(1) = 6(1) − 12 = −6 < 0 ⇒ RELATIVE MAXIMUM.
    At x = 3: f''(3) = 6(3) − 12 = 6 > 0  ⇒ RELATIVE MINIMUM.

  STEP 5 COORDINATES.

    f(1) = 1 − 6 + 9 + 1 = 5 ⇒ (1, 5) is the relative maximum.
    f(3) = 27 − 54 + 27 + 1 = 1 ⇒ (3, 1) is the relative minimum.

  INTERPRETATION:

    The Second Derivative Test classified both critical points in a
    single evaluation each much faster than the sign chart. This is
    the typical advantage of the Second Derivative Test when the
    second derivative is easy to compute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 5 NON-DIFFERENTIABLE CRITICAL POINT (f(x) = |x|)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A relative minimum at a corner where f' does not exist.

  THE FUNCTION: f(x) = |x|.

  STEP 1 DERIVATIVE (PIECEWISE).

    f'(x) = −1 for x < 0.
    f'(x) = +1 for x > 0.
    f'(x) DNE at x = 0 (corner).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0: no solution (derivative never zero).
    f'(x) DNE at x = 0 (in domain).

    Critical number: x = 0.

  STEP 3 SIGN CHART OF f'.

    Test x = −1: f'(−1) = −1 < 0 → −.
    Test x = 1:  f'(1) = +1 > 0 → +.

    Interval    | (−∞, 0) | 0 (DNE) | (0, ∞)
    ────────────┼─────────┼─────────┼────────
    f'(x)       |    −    |   DNE   |   +
    f(x)        |    ↘    |   min   |   ↗

  STEP 4 CLASSIFY.

    At x = 0: f' changes − to + ⇒ RELATIVE MINIMUM.

  STEP 5 COORDINATE.

    f(0) = 0 ⇒ (0, 0) is the relative minimum.

  WHY THIS IS INSTRUCTIVE:

    • The First Derivative Test works even though f'(0) does not exist.
    • The Second Derivative Test would fail here (f'(0) ≠ 0, so it
      doesn't apply).
    • This is the standard example of a non-differentiable critical
      point that IS a relative extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 6 f(x) = x³ − 3x ON [−2, 2] (RELATIVE VS. ABSOLUTE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example showing the distinction between relative and absolute extrema on a closed interval.

  THE FUNCTION: f(x) = x³ − 3x on [−2, 2].

  STEP 1 DERIVATIVE.

    f'(x) = 3x² − 3 = 3(x² − 1) = 3(x − 1)(x + 1).

  STEP 2 CRITICAL NUMBERS IN (−2, 2).

    f'(x) = 0  ⇒  x = 1 or x = −1. Both in (−2, 2).

  STEP 3 SIGN CHART OF f'.

    Intervals: (−2, −1), (−1, 1), (1, 2).

    Test x = −1.5: f'(−1.5) = 3(2.25 − 1) = 3.75 > 0 → +.
    Test x = 0:    f'(0) = −3 < 0 → −.
    Test x = 1.5:  f'(1.5) = 3(2.25 − 1) = 3.75 > 0 → +.

  STEP 4 CLASSIFY (RELATIVE EXTREMA).

    At x = −1: f' changes + to − ⇒ RELATIVE MAXIMUM.
    At x = 1:  f' changes − to + ⇒ RELATIVE MINIMUM.

  STEP 5 COORDINATES OF RELATIVE EXTREMA.

    f(−1) = −1 + 3 = 2 ⇒ relative max at (−1, 2).
    f(1) = 1 − 3 = −2 ⇒ relative min at (1, −2).

  STEP 6 ABSOLUTE EXTREMA (CLOSED-INTERVAL METHOD).

    Evaluate at endpoints:
      f(−2) = −8 + 6 = −2.
      f(2) = 8 − 6 = 2.

    Compare all values:
      x = −2: f = −2.
      x = −1: f = 2  (relative max).
      x = 1:  f = −2  (relative min).
      x = 2:  f = 2.

    Absolute maximum: 2, attained at x = −1 AND x = 2.
    Absolute minimum: −2, attained at x = 1 AND x = −2.

  THE KEY OBSERVATION:

    The relative maximum at x = −1 (value 2) ties with the endpoint
    x = 2 (value 2). The relative minimum at x = 1 (value −2) ties
    with the endpoint x = −2 (value −2).

    This shows that:
      • Relative extrema are found by derivative tests (interior only).
      • Absolute extrema require checking endpoints too.
      • The absolute maximum may be attained at an endpoint, not at a
        relative maximum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RELATIVE EXTREMA AT ENDPOINTS WHY ENDPOINTS ARE EXCLUDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard definition of relative extremum requires a TWO-SIDED neighbourhood, which excludes endpoints.

  THE DEFINITION'S REQUIREMENT:

    A relative maximum at c requires an open interval (a, b)
    containing c such that f(c) ≥ f(x) for all x in (a, b).

    An endpoint a of a closed interval [a, b] does not have a two-
    sided neighbourhood inside the domain. So endpoints are NOT
    relative extrema by this definition.

  WHY THE DEFINITION EXCLUDES ENDPOINTS:

    • The "local" comparison at an endpoint is one-sided, which is
      qualitatively different from the "local" comparison at an
      interior point.

    • Including endpoints would complicate the statement of Fermat's
      theorem (the derivative at an endpoint is not defined in the
      usual sense).

    • The classical convention is to define relative extrema only on
      open intervals.

  WHY ENDPOINTS STILL MATTER:

    For ABSOLUTE extrema on a closed interval [a, b], endpoints are
    CANDIDATES. The absolute extremum may occur at an endpoint even
    though that point is not a relative extremum.

    So the closed-interval method (evaluate at critical points AND
    endpoints, compare) is essential for absolute extrema, even
    though it would be wrong to classify endpoints as "relative"
    extrema.

  SOME TEXTBOOKS RELAX THIS:

    A few textbooks define relative extrema on the closed interval,
    treating endpoints as candidates for "relative extrema" via a
    one-sided comparison. This is non-standard. The standard convention
    (used in most calculus texts) excludes endpoints from "relative
    extrema" but includes them for "absolute extrema."

  THE PRACTICAL RULE:

    When asked for "relative extrema," look only at interior points
    (critical numbers). When asked for "absolute extrema on [a, b],"
    check both critical numbers AND endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find the relative extrema" problem follows the same seven-step procedure.

  STEP 1 COMPUTE f'(x).

    Differentiate f. Factor or simplify if possible.

  STEP 2 FIND CRITICAL NUMBERS.

    Solve f'(x) = 0. Identify points where f'(x) does not exist (but f
    is defined). List all critical numbers.

  STEP 3 BUILD A SIGN CHART OF f'.

    Place the critical numbers on a number line. Pick a test point in
    each interval. Evaluate f'(test point) and record the sign (+ or −).

  STEP 4 IDENTIFY SIGN CHANGES.

    For each critical number c:
      • f' changes + to − ⇒ relative maximum.
      • f' changes − to + ⇒ relative minimum.
      • no sign change ⇒ neither.

  STEP 5 (OPTIONAL) CLASSIFY VIA SECOND DERIVATIVE TEST.

    For each stationary critical point c (where f'(c) = 0), if f'' is
    easy to compute, evaluate f''(c):
      • f''(c) > 0 ⇒ relative minimum.
      • f''(c) < 0 ⇒ relative maximum.
      • f''(c) = 0 ⇒ use First Derivative Test instead.

  STEP 6 COMPUTE COORDINATES.

    For each classified relative extremum c, compute f(c) to get the
    point (c, f(c)).

  STEP 7 REPORT.

    List all relative maxima and relative minima with their
    coordinates.

  A NOTE ON THE TWO TESTS:

    Steps 1–4 constitute the First Derivative Test (always works).
    Step 5 is the Second Derivative Test (faster when applicable).
    Either classification method is valid; use whichever is more
    convenient for the problem.

  A NOTE ON CONTINUITY:

    The First Derivative Test requires f to be continuous at c. If f
    is discontinuous at c, the sign change of f' is not sufficient to
    guarantee an extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. RELATIVE EXTREMA AND CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Relative extrema are one of the key features of a curve sketch.

  THE FOUR PILLARS OF CURVE SKETCHING:

    1. Domain and asymptotes.
    2. First derivative: critical points, increasing/decreasing,
       relative extrema.
    3. Second derivative: concavity, inflection points.
    4. End behaviour and overall shape.

    Relative extrema are the "peaks and valleys" of pillar 2.

  THE ROLE OF RELATIVE EXTREMA:

    • They mark the tops of hills and bottoms of valleys.
    • They are the points where the graph changes direction
      (increasing to decreasing, or vice versa).
    • Together with inflection points, they determine the qualitative
      shape of the graph.

  THE CURVE ANALYSIS TABLE:

    Interval    | f'    | Behaviour    | f''    | Concavity | Shape
    ────────────┼───────┼──────────────┼────────┼───────────┼───────
    ...         | +/−   | incr/decr    | +/−    | up/down   | ...

    The sign changes of f' identify the extrema; the sign changes of
    f'' identify the inflection points.

  THE SKETCHING WORKFLOW:

    1. Domain and asymptotes.
    2. Intercepts and symmetry.
    3. f' analysis (critical points, incr/decr, extrema).
    4. f'' analysis (concavity, inflection points).
    5. Combined curve analysis table.
    6. Sketch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Assuming every critical point is a relative extremum.
    The most common error. f'(c) = 0 only makes c a CANDIDATE. Use the
    First or Second Derivative Test to classify. Counterexample:
    f(x) = x³ at x = 0.

  MISTAKE 2: Confusing relative with absolute extrema.
    Relative = local comparison (nearby points). Absolute = global
    comparison (entire domain). The absolute maximum may be at an
    endpoint, not at any relative extremum.

  MISTAKE 3: Forgetting to compute the y-coordinate.
    The relative extremum is the point (c, f(c)), not just the
    x-value c. Always compute f(c).

  MISTAKE 4: Assuming f''(c) = 0 means no extremum.
    f''(c) = 0 means the Second Derivative Test is INCONCLUSIVE, not
    that there is no extremum. Use the First Derivative Test instead.

  MISTAKE 5: Reporting a relative extremum at an endpoint.
    The standard definition of relative extremum requires a two-sided
    neighbourhood, which endpoints do not have. Endpoints are only
    relevant for absolute extrema (closed-interval method).

  MISTAKE 6: Forgetting non-differentiable critical points.
    If f'(c) DNE (corner, cusp, vertical tangent) and f is
    continuous, c is a critical number and may be a relative
    extremum. Example: f(x) = |x| at x = 0.

  MISTAKE 7: Not testing intervals properly.
    Just finding f'(c) = 0 is not enough. You must determine the sign
    of f' on the intervals between critical numbers.

  MISTAKE 8: Only checking one side.
    The classification requires the sign on BOTH sides. Checking only
    one side gives at most half the information.

  MISTAKE 9: Confusing the sign patterns.
    + → − is MAX, not min. − → + is MIN, not max. Easy to reverse by
    accident. Mnemonic: "+ to − = up then down = peak = max."

  MISTAKE 10: Treating "no sign change" as an extremum.
    + → + or − → − means NEITHER (no extremum). Example: x³ at 0.

  MISTAKE 11: Applying the Second Derivative Test at a non-stationary
    critical point.

    The Second Derivative Test requires f'(c) = 0. At a corner where
    f'(c) DNE, the test does not apply. Use the First Derivative Test.

  MISTAKE 12: Reporting only one of several extrema.
    A function may have multiple relative maxima and minima (e.g.,
    f(x) = x⁴ − 4x² has two minima and one maximum). Report ALL of
    them.

  MISTAKE 13: Misinterpreting the value at the extremum.
    The relative maximum VALUE is f(c), not c. Reporting "the
    maximum is x = 2" is incomplete/wrong it should be "the maximum
    value is f(2) = 4, at x = 2."

  MISTAKE 14: Forgetting the domain.
    A critical number outside the domain of f is irrelevant. Only
    critical numbers in the domain can be relative extrema.

  MISTAKE 15: Confusing "relative" with "the highest point of the
    graph."

    "Relative" means "local" the highest point in a small
    neighbourhood. It does not mean the highest point overall. Use
    "absolute" for the global highest point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Relative max at c: f(c) ≥ f(x) for all x near c (local peak).
    Relative min at c: f(c) ≤ f(x) for all x near c (local valley).

  THE FIRST DERIVATIVE TEST
    f' changes + to − at c  ⇒  RELATIVE MAXIMUM.
    f' changes − to + at c  ⇒  RELATIVE MINIMUM.
    f' does not change sign ⇒  NEITHER.

  THE SECOND DERIVATIVE TEST (for f'(c) = 0)
    f''(c) > 0  ⇒  RELATIVE MINIMUM.
    f''(c) < 0  ⇒  RELATIVE MAXIMUM.
    f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  THE MEMORY PATTERNS
    + → −  =  MAX  (up then down = peak).
    − → +  =  MIN  (down then up = valley).

  CRITICAL POINT vs. RELATIVE EXTREMUM
    Every interior relative extremum is a critical number (for
    differentiable f). Not every critical number is a relative
    extremum (e.g., x³ at 0).

  RELATIVE vs. ABSOLUTE
    Relative (local):   nearby comparison.
    Absolute (global):  entire domain comparison.
    Absolute max may occur at an endpoint, not at any relative max.

  ENDPOINTS
    Endpoints are NOT relative extrema (no two-sided neighbourhood).
    Endpoints ARE candidates for absolute extrema (closed-interval
    method).

  TERMINOLOGY
    Relative = local.  Absolute = global.

  THE PROCEDURE
    1. Compute f'(x).
    2. Find critical numbers (f' = 0 or f' DNE, with f defined).
    3. Sign-test f' on intervals between critical numbers.
    4. Identify sign changes (First Derivative Test).
    5. (Optional) Use Second Derivative Test at stationary points.
    6. Compute f(c) for each classified extremum.
    7. Report the points (c, f(c)).

  WORKED EXAMPLES (summary)
    f(x) = x³ − 3x² + 2:  relative max (0, 2); relative min (2, −2).
    f(x) = x⁴ − 4x²:      relative max (0, 0); relative mins (±√2, −4).
    f(x) = x³:            critical at 0 but NOT an extremum (neither).
    f(x) = x³ − 6x² + 9x + 1:
                          relative max (1, 5); relative min (3, 1).
    f(x) = |x|:           relative min (0, 0) at corner (f' DNE).
    f(x) = x³ − 3x on [−2, 2]:
                          relative max (−1, 2); relative min (1, −2);
                          absolute max 2 at x = −1 AND x = 2;
                          absolute min −2 at x = 1 AND x = −2.

  COMMON ERRORS
    Assuming every critical point is an extremum (counterexample: x³ at 0).
    Confusing relative with absolute.
    Forgetting the y-coordinate.
    Thinking f''(c) = 0 means no extremum (it means inconclusive).
    Reporting extrema at endpoints.
    Forgetting non-differentiable critical points (|x| at 0).
    Not testing both sides.
    Reversing the sign pattern.
    Treating "no sign change" as an extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Relative extrema are the local peaks and valleys of a function. They
  are the "turning points" of the graph, found by classifying the
  critical numbers via the sign change of f' (First Derivative Test) or
  the concavity of f'' (Second Derivative Test).

The five operational truths:

  1. Relative is LOCAL; absolute is GLOBAL.
       A relative maximum is higher than nearby points; it does not
       have to be the highest point in the domain. The absolute
       maximum (which requires checking endpoints) is a separate
       question. Conflating the two is the most fundamental error in
       the topic.

  2. The derivative sign change is the fingerprint.
       A relative maximum is where f' changes from + to − (up then
       down). A relative minimum is where f' changes from − to + (down
       then up). No sign change means no extremum. This is the First
       Derivative Test, and it is the primary classification tool.

  3. Critical points are candidates, not conclusions.
       f'(c) = 0 (or f' DNE) makes c a critical number, which is a
       candidate for a relative extremum. But the classification
       requires a sign change or a concavity check. The counterexample
       f(x) = x³ at x = 0 shows that f'(0) = 0 alone is not enough.

  4. Both derivative tests have their place.
       The First Derivative Test always works (including at
       non-differentiable points) and gives a definitive answer. The
       Second Derivative Test is faster when f'(c) = 0 and f'' is easy
       to compute, but it is inconclusive when f''(c) = 0. Use
       whichever is convenient, but know both.

  5. The y-coordinate is part of the answer.
       A relative extremum is the point (c, f(c)), not just the
       x-value c. Always compute f(c) and report the full point. The
       "value" of the extremum is f(c); the "location" is c. Both are
       important.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f' computable.
    Critical points  →  f' = 0 or f' DNE; candidates for extrema.
    First/Second Derivative Tests  →  classify each candidate.
    Relative extrema  →  the local peaks and valleys of the graph.
    Closed-interval method  →  absolute extrema (uses critical points
                               plus endpoints).
    Curve sketching  →  combines extrema, concavity, asymptotes, and
                        intercepts into a complete picture.

  The topic connects to:

    • Increasing/decreasing functions: the sign of f' is the foundation
      of the First Derivative Test.

    • Concavity and the Second Derivative Test: the alternative
      classification tool.

    • First Derivative Test: the detailed treatment of the sign-change
      classification.

    • Absolute maximum and minimum: the global counterparts, requiring
      endpoint analysis.

    • Curve sketching: relative extrema are the peaks and valleys of
      the graph.

    • Optimization problems: relative extrema are the interior
      candidates for the absolute optimum.

    • Economics: relative extrema of profit, cost, and revenue
      functions correspond to optimal production levels.

  The single most important formula:
    f' changes + to − at c  ⇒  relative MAXIMUM.
    f' changes − to + at c  ⇒  relative MINIMUM.
    no sign change          ⇒  NEITHER.

  The single most important discipline:
    Find f', find critical numbers (both kinds), sign-test the
    intervals, classify by sign change, and report the points
    (c, f(c)). Do not assume f'(c) = 0 is sufficient. Do not confuse
    relative with absolute. Do not forget the y-coordinate. Every
    relative-extrema problem reduces to this sequence, and every
    common error is a failure to follow it.
  `,
  examples: [
    "f(x) = x³ − 3x² + 2: f'(x) = 3x(x − 2), critical x = 0, 2; f' + → − at 0 ⇒ relative max (0, 2); f' − → + at 2 ⇒ relative min (2, −2)",
    "f(x) = x⁴ − 4x²: f'(x) = 4x(x − √2)(x + √2), critical x = −√2, 0, √2; f' − → + at −√2 ⇒ relative min (−√2, −4); f' + → − at 0 ⇒ relative max (0, 0); f' − → + at √2 ⇒ relative min (√2, −4)",
    "f(x) = x³: f'(x) = 3x², critical x = 0; f' + on both sides ⇒ NEITHER (critical but not extremum inflection point at (0, 0))",
    "f(x) = x³ − 6x² + 9x + 1: f'(x) = 3(x − 1)(x − 3), critical x = 1, 3; f''(x) = 6x − 12; f''(1) = −6 < 0 ⇒ relative max (1, 5); f''(3) = 6 > 0 ⇒ relative min (3, 1)",
    "f(x) = |x|: f'(x) = −1 for x < 0, +1 for x > 0, DNE at x = 0; f' − → + at 0 ⇒ relative min (0, 0) at the corner",
    "f(x) = x³ − 3x on [−2, 2]: f'(x) = 3(x − 1)(x + 1), critical x = ±1; relative max (−1, 2), relative min (1, −2); endpoints f(−2) = −2 and f(2) = 2; absolute max 2 at x = −1 and x = 2; absolute min −2 at x = 1 and x = −2",
    "f(x) = x²: f'(x) = 2x, critical x = 0; f' − → + ⇒ relative min (0, 0); also absolute min on ℝ",
    "f(x) = −x²: f'(x) = −2x, critical x = 0; f' + → − ⇒ relative max (0, 0); also absolute max on ℝ",
    "f(x) = x^(1/3): f'(x) = (1/3)x^(−2/3) > 0 for x ≠ 0, DNE at 0; f' + on both sides ⇒ NEITHER (critical but not extremum inflection point at (0, 0))",
    "f(x) = x^(2/3): f'(x) = (2/3)x^(−1/3), DNE at x = 0; f' − → + ⇒ relative min (0, 0) at the cusp",
    "f(x) = sin x on [0, 2π]: f'(x) = cos x, critical x = π/2, 3π/2; f' + → − at π/2 ⇒ relative max (π/2, 1); f' − → + at 3π/2 ⇒ relative min (3π/2, −1)",
    "f(x) = x⁴: f'(x) = 4x³, critical x = 0; f' − → + ⇒ relative min (0, 0); note f''(0) = 0 (Second Derivative Test would be inconclusive, but First Derivative Test works)",
    "f(x) = x³ + x: f'(x) = 3x² + 1 > 0 everywhere; no critical numbers; no relative extrema (function strictly increasing)",
    "f(x) = e^x: f'(x) = e^x > 0 everywhere; no critical numbers; no relative extrema",
    "f(x) = e^(−x): f'(x) = −e^(−x) < 0 everywhere; no critical numbers; no relative extrema",
    "f(x) = ln x: f'(x) = 1/x > 0 on (0, ∞); no critical numbers; no relative extrema",
    "The First Derivative Test: + → − ⇒ max; − → + ⇒ min; no change ⇒ neither",
    "The Second Derivative Test (for f'(c) = 0): f''(c) > 0 ⇒ min; f''(c) < 0 ⇒ max; f''(c) = 0 ⇒ inconclusive",
    "Critical point vs. relative extremum: every interior relative extremum is a critical number; not every critical number is a relative extremum (x³ at 0)",
    "Relative vs. absolute: relative is local (nearby); absolute is global (entire domain); absolute extrema require checking endpoints on closed intervals",
    "Endpoints are not relative extrema (no two-sided neighbourhood) but ARE candidates for absolute extrema (closed-interval method)",
    "Terminology: relative = local; absolute = global",
    "Curve sketching: relative extrema are the peaks and valleys; combined with concavity and inflection points for the complete picture",
    "Economics: relative extrema of profit, revenue, cost functions correspond to optimal production levels",
    "Common error: assuming f'(c) = 0 means extremum counterexample x³ at 0 (neither)",
    "Common error: confusing relative with absolute a relative max may not be the highest point in the domain",
    "Common error: forgetting the y-coordinate a relative extremum is the point (c, f(c)), not just c",
    "Common error: thinking f''(c) = 0 means no extremum it means the Second Derivative Test is inconclusive; use First Derivative Test",
    "Common error: reporting extrema at endpoints endpoints are not relative extrema (no two-sided neighbourhood)",
    "Common error: forgetting non-differentiable critical points (|x| at 0, x^(2/3) at 0)",
    "Common error: not testing both sides of a critical point sign change requires comparing both sides",
    "Common error: reversing the sign pattern + to − is MAX, − to + is MIN",
    "Common error: treating 'no sign change' as an extremum + to + and − to − are NEITHER",
    "The Big Idea: relative extrema are local peaks and valleys; First Derivative Test classifies by sign change of f'; Second Derivative Test classifies by concavity; every interior relative extremum is a critical number, but not every critical number is an extremum; report (c, f(c)), not just c; relative ≠ absolute",
  ],
};

export default topic;