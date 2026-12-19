// filename: first-derivative-test.ts

const topic = {
  id: "first-derivative-test",
  title: "First Derivative Test",
  summary:
    "A method to determine whether a critical point is a local maximum, local minimum, or neither by examining the sign change of the first derivative around the critical point. A critical number c (where f'(c) = 0 or f'(c) does not exist, with c in the domain of f) is classified as follows: if f' changes from positive to negative at c, then f has a local maximum at c; if f' changes from negative to positive at c, then f has a local minimum at c; if f' does not change sign at c (both sides positive, or both sides negative), then f has neither a local maximum nor a local minimum at c. The First Derivative Test is the direct application of the increasing/decreasing behaviour governed by the sign of f'. It classifies local extrema by the qualitative shape of the graph around each critical point (up-then-down for a max, down-then-up for a min, continuing in the same direction for neither), and it works equally for critical points where f' = 0 and for critical points where f' fails to exist (corners, cusps, vertical tangents), provided f is continuous there. This treatment develops the formal statement, the intuition via increasing/decreasing behaviour, the complete procedure, a full catalogue of worked examples (cubic, quartic, absolute value, piecewise), the 'neither' cases, the contrast with the Second Derivative Test, the relationship to local versus absolute extrema, and the fifteen common mistakes that lead to wrong classifications.",
  details: `
The First Derivative Test is the workhorse of local-extremum classification. It takes the qualitative information encoded in the sign of f' whether the function is increasing or decreasing and uses it to decide what happens at a critical point. It is the first derivative counterpart to the Second Derivative Test, and unlike the Second Derivative Test, it works even when the second derivative is zero or does not exist. It is also the underlying justification for the relative-extrema step of curve sketching.

The one-sentence idea:

  A critical point is a local maximum if the function is increasing
  immediately to its left and decreasing immediately to its right
  (f' changes + to −); a local minimum if the function is decreasing
  to its left and increasing to its right (f' changes − to +); and
  neither if f' has the same sign on both sides.

The one-formula summary:

  Suppose c is a critical number of f (f'(c) = 0 or f'(c) DNE, and c is
  in the domain of f).

  SIGN CHANGE OF f' AT c:

    +  →  −   ⇒  LOCAL MAXIMUM at c.
    −  →  +   ⇒  LOCAL MINIMUM at c.
    +  →  +   ⇒  NEITHER (not an extremum).
    −  →  −   ⇒  NEITHER (not an extremum).

  IN WORDS:

    Local maximum: increasing before c, decreasing after c (peak).
    Local minimum: decreasing before c, increasing after c (valley).
    Neither: same direction on both sides (inflection or plateau).

  THE ONE-SENTENCE RULE:

    A critical point is classified by the sign change of f' across it,
    not by the value f'(c) itself.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The First Derivative Test answers a question that arises constantly in calculus: at a critical point where the function momentarily stops, does it turn around (peak or valley), or does it just keep going?

  THE PICTURE:

    Imagine walking along the graph of a function from left to right.

    • If you are going UP (f' > 0) and then, at some point, you start
      going DOWN (f' < 0), you must have reached a peak. That peak is a
      local maximum.

    • If you are going DOWN (f' < 0) and then start going UP (f' > 0),
      you must have passed through a valley. That valley is a local
      minimum.

    • If you are going UP and keep going UP (f' stays positive), there
      is no turn the point where f' momentarily hits zero is just a
      plateau or a wiggle in the path, not a peak or a valley. Neither.

    • Similarly, if you are going DOWN and keep going DOWN, no turn.

  WHY THIS WORKS:

    The critical point is where the direction COULD change (because the
    derivative is zero or undefined). The First Derivative Test asks:
    does the direction actually change, and if so, in which direction?

    • A change from increasing to decreasing is exactly what defines a
      local maximum.
    • A change from decreasing to increasing is exactly what defines a
      local minimum.
    • No change of direction means no extremum.

  THE KEY DISTINCTION:

    The value f'(c) is not what matters. What matters is the SIGN of
    f'(x) immediately to the left of c and immediately to the right of
    c.

    • f'(c) = 0 with f' positive on both sides → still increasing on
      both sides → no extremum (inflection or plateau).

    • f'(c) undefined with f' positive on one side and negative on the
      other → extremum (corner or cusp).

    The First Derivative Test is about the SIGN CHANGE, not the VALUE.

  WHY THIS MATTERS:

    The Second Derivative Test fails when f''(c) = 0 or when f'' does
    not exist. The First Derivative Test does not fail it works
    whenever f' has a well-defined sign on each side of the critical
    point. It is the more robust of the two classification tools.

    The First Derivative Test also works at critical points where f'
    is undefined (corners, cusps, vertical tangents), making it
    applicable to a broader class of functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FIRST DERIVATIVE TEST:

    Suppose c is a critical number of a continuous function f that is,
    f'(c) = 0 or f'(c) does not exist, and c is in the domain of f.

    (1) LOCAL MAXIMUM:
        If f'(x) > 0 for x in some interval immediately to the left of c
        AND f'(x) < 0 for x in some interval immediately to the right of c
        (i.e., f' changes from + to − at c), then f has a LOCAL MAXIMUM
        at c.

    (2) LOCAL MINIMUM:
        If f'(x) < 0 for x in some interval immediately to the left of c
        AND f'(x) > 0 for x in some interval immediately to the right of c
        (i.e., f' changes from − to + at c), then f has a LOCAL MINIMUM
        at c.

    (3) NEITHER:
        If f'(x) has the same sign on both sides of c (both positive, or
        both negative), then f has NEITHER a local maximum nor a local
        minimum at c.

  STRUCTURAL POINTS:

    • The conclusion is one of three possibilities: max, min, or neither.
      There is no fourth case.

    • The test requires only that f be CONTINUOUS at c and that f' have a
      well-defined sign on each side. It does NOT require f to be
      differentiable at c.

    • The test works for critical points where f'(c) = 0 (stationary
      points) AND for critical points where f'(c) does not exist
      (corners, cusps, vertical tangents).

    • The test does NOT classify extrema at endpoints of the domain,
      because endpoints have only one side. Endpoints are handled
      separately (closed-interval method, §17).

    • The test is about LOCAL extrema, not absolute extrema. A local
      maximum may or may not be the absolute maximum (§17).

  WHAT "IMMEDIATELY TO THE LEFT/RIGHT" MEANS:

    Strictly, the test requires the sign conditions to hold on an open
    interval (c − δ, c) to the left and (c, c + δ) to the right, for
    some δ > 0. In practice, for functions whose critical points are
    isolated, we verify this by picking a test point in each interval
    created by the critical numbers.

  THE MOST COMMON MISTAKE:

    Confusing the VALUE of f'(c) with the SIGN CHANGE of f'. A critical
    point has f'(c) = 0 or f'(c) DNE, but that alone says nothing about
    whether the point is a max, a min, or neither. You must check the
    sign on both sides.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE INTUITION WHY + → − MEANS MAXIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Understanding the max case is the key to remembering the whole test.

  THE REASONING:

    Before c:  f'(x) > 0  ⇒  f is increasing  ⇒  the graph is going up.
    At c:      f'(c) = 0 or DNE  ⇒  the graph momentarily stops.
    After c:   f'(x) < 0  ⇒  f is decreasing  ⇒  the graph is going down.

    The function rises to c, then falls away. That is the definition of
    a local maximum the highest point in a small neighbourhood.

  THE GEOMETRIC PICTURE:

    A peak (∧-shape). The tangent line (where it exists) is horizontal
    at the peak; where f' is undefined, the peak may be a corner or a
    cusp.

  THE MEMORY PHRASE:

    "Up then down that's a crown." (Or: "rising then falling a
    peak is calling.")

  THE CONCRETE ILLUSTRATION:

    Consider f(x) = x² − 2x + 3.

      f'(x) = 2x − 2.

      Critical point at x = 1 (f'(1) = 0).

      For x < 1: f'(x) < 0 (decreasing).
      For x > 1: f'(x) > 0 (increasing).

      The sign changes from − to +, so by the First Derivative Test,
      x = 1 is a local MINIMUM. f(1) = 2.

    Consider f(x) = −x² + 2x + 3.

      f'(x) = −2x + 2.

      Critical point at x = 1 (f'(1) = 0).

      For x < 1: f'(x) > 0 (increasing).
      For x > 1: f'(x) < 0 (decreasing).

      The sign changes from + to −, so by the First Derivative Test,
      x = 1 is a local MAXIMUM. f(1) = 4.

  WHY THIS IS MORE THAN MEMORIZATION:

    The reasoning above ("rises to c, falls away") is not just a
    mnemonic it is the geometric content of the test. The First
    Derivative Test is, at bottom, a restatement of what "local maximum"
    and "local minimum" mean, together with the sign-based
    characterization of increasing and decreasing behaviour.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE INTUITION WHY − → + MEANS MINIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The minimum case is the mirror image of the maximum case.

  THE REASONING:

    Before c:  f'(x) < 0  ⇒  f is decreasing  ⇒  the graph is going down.
    At c:      f'(c) = 0 or DNE  ⇒  the graph momentarily stops.
    After c:   f'(x) > 0  ⇒  f is increasing  ⇒  the graph is going up.

    The function falls to c, then rises away. That is the definition of
    a local minimum the lowest point in a small neighbourhood.

  THE GEOMETRIC PICTURE:

    A valley (∨-shape). The tangent line (where it exists) is horizontal
    at the valley; where f' is undefined, the valley may be a corner or
    a cusp.

  THE MEMORY PHRASE:

    "Down then up that's a cup." (Or: "falling then rising a valley
    is arising.")

  THE CONCRETE ILLUSTRATION:

    Consider f(x) = x² (already discussed). f'(x) = 2x. Critical at
    x = 0. f' < 0 for x < 0, f' > 0 for x > 0. So x = 0 is a local
    minimum.

    Consider f(x) = |x|. f'(x) = −1 for x < 0, +1 for x > 0, and
    undefined at x = 0. The sign changes from − to + at 0, so x = 0 is
    a local minimum. Note that f' does not exist at 0 the First
    Derivative Test still works.

  WHY THIS IS IMPORTANT:

    The minimum case is often confused with the "neither" case when
    f' DNE. The key is that the sign still changes from − to + even
    though f' is not defined AT the critical point. The First Derivative
    Test only looks at the sign of f' on the two sides, so it handles
    corners and cusps gracefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FOUR SIGN PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every critical point falls into one of four sign patterns. The first two are extrema; the last two are not.

  THE TABLE:

    Sign of f'    |  Sign of f'    |  Classification
    before c      |  after c       |
    ──────────────┼────────────────┼──────────────────────
    +             |  −             |  Local Maximum
    −             |  +             |  Local Minimum
    +             |  +             |  Neither (increasing throughout)
    −             |  −             |  Neither (decreasing throughout)

  THE TWO IMPORTANT PATTERNS:

    + → −  =  MAX  (a peak).
    − → +  =  MIN  (a valley).

  THE TWO "NEITHER" PATTERNS:

    + → +  =  increasing, momentarily flat, still increasing. Example:
              f(x) = x³ at x = 0 (f'(x) = 3x² ≥ 0, zero only at 0).

    − → −  =  decreasing, momentarily flat, still decreasing. Example:
              f(x) = −x³ at x = 0 (f'(x) = −3x² ≤ 0, zero only at 0).

  WHY THE "NEITHER" CASES MATTER:

    A function can have f'(c) = 0 without having an extremum at c. The
    graph "wiggles" through the critical point without turning around.
    The point is called an INFLECTION POINT with a horizontal tangent,
    or a SADDLE POINT (in multivariable analogues).

    Examples:
      f(x) = x³: f'(0) = 0, f' > 0 on both sides → neither.
      f(x) = x⁵: f'(0) = 0, f' > 0 on both sides → neither.
      f(x) = −x³: f'(0) = 0, f' < 0 on both sides → neither.

  THE RELATIONSHIP TO CONCAVITY:

    In the "neither" cases with f'(c) = 0, the point is typically an
    inflection point (the concavity changes there), but it is not always
    e.g., f(x) = x⁶ at x = 0 has f'(0) = 0, f' > 0 on both sides, and
    f is concave up on both sides (not an inflection either). The
    classification "neither" simply means "not a local extremum" it
    does not pin down the exact nature of the point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CRITICAL NUMBERS THE CANDIDATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A critical number is a point where the derivative is zero or undefined. These are the ONLY candidates for local extrema in the interior of the domain.

  DEFINITION:

    c is a critical number of f if:

      (1) c is in the interior of the domain of f, AND
      (2) f'(c) = 0 OR f'(c) does not exist.

  TWO TYPES:

    Type 1 STATIONARY POINT (f'(c) = 0):
      The tangent line is horizontal. The function momentarily "flattens."
      Examples: f(x) = x² at x = 0; f(x) = sin x at x = π/2.

    Type 2 NON-DIFFERENTIABLE POINT (f'(c) DNE):
      The graph has a corner, cusp, or vertical tangent at c.
      Examples: f(x) = |x| at x = 0; f(x) = x^(2/3) at x = 0.

  WHY CRITICAL NUMBERS ARE THE ONLY INTERIOR CANDIDATES:

    Fermat's theorem: if f has a local extremum at c and f is
    differentiable at c, then f'(c) = 0. So if f has a local extremum
    at an interior point c, then either f'(c) = 0 (stationary) or f'(c)
    does not exist (non-differentiable). These are precisely the critical
    numbers.

    Endpoints of the domain are handled separately (§17) because they
    have only one side.

  THE CRITICAL-NUMBER vs. EXTREMUM DISTINCTION:

    Being a critical number does NOT make a point a local extremum.
    Every local extremum (in the interior of a differentiable
    function) is a critical number, but not every critical number is a
    local extremum.

    Examples of critical numbers that are NOT extrema:
      f(x) = x³ at x = 0 (f'(0) = 0, but not an extremum).
      f(x) = x⁵ at x = 0 (f'(0) = 0, but not an extremum).

    The First Derivative Test is the tool that decides which critical
    numbers are extrema.

  THE PROCEDURE FOR FINDING CRITICAL NUMBERS:

    (1) Compute f'(x).
    (2) Solve f'(x) = 0 for x in the domain. These are the stationary
        critical numbers.
    (3) Identify points in the domain where f'(x) does not exist (but f
        is defined). These are the non-differentiable critical numbers.
    (4) Combine both lists they are the full set of critical numbers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "find and classify the local extrema" problem follows the same eight-step procedure.

  STEP 1 FIND f'(x).

    Differentiate f. Simplify and factor if possible.

  STEP 2 FIND ALL CRITICAL NUMBERS.

    Solve f'(x) = 0. Identify points where f'(x) does not exist (but f
    is defined). List all critical numbers in the domain.

  STEP 3 MARK THE CRITICAL NUMBERS ON A NUMBER LINE.

    The critical numbers divide the domain into intervals. These
    intervals are where the sign of f' is constant.

  STEP 4 DETERMINE THE SIGN OF f' ON EACH INTERVAL.

    Pick a test point in each interval. Evaluate f' at that point.
    Record whether f' is positive (+) or negative (−).

  STEP 5 CONSTRUCT A SIGN CHART.

    List the intervals and the sign of f' on each, with the critical
    numbers as boundaries.

  STEP 6 IDENTIFY THE SIGN CHANGE AT EACH CRITICAL NUMBER.

    For each critical number c:
      • Does f' change from + to − at c? → Local Maximum.
      • Does f' change from − to + at c? → Local Minimum.
      • Does f' fail to change sign at c? → Neither.

  STEP 7 EVALUATE f AT EACH CLASSIFIED CRITICAL NUMBER.

    If the problem asks for the extrema points (not just x-values),
    compute f(c) at each extremum.

  STEP 8 STATE THE CONCLUSION.

    List the local maxima and minima with their coordinates, and note
    any "neither" critical points.

  A NOTE ON EFFICIENCY:

    In practice, once you have the sign chart, steps 6–8 are quick.
    The bulk of the work is Steps 1–4. Factoring f' (Step 1) is crucial
    it makes solving f' = 0 (Step 2) and sign-testing (Step 4) much
    easier.

  A NOTE ON CONTINUITY:

    The First Derivative Test requires f to be continuous at c. If f is
    discontinuous at c, the test cannot be applied the behaviour of f'
    on the two sides does not determine anything about f at c.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 1 f(x) = x³ − 3x² + 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A classic cubic with one maximum and one minimum.

  THE FUNCTION: f(x) = x³ − 3x² + 2.

  STEP 1 FIND f'(x).

    f'(x) = 3x² − 6x = 3x(x − 2).

  STEP 2 FIND CRITICAL NUMBERS.

    f'(x) = 0  ⇒  3x(x − 2) = 0  ⇒  x = 0 or x = 2.

    f is a polynomial, so f' exists everywhere. Critical numbers: x = 0,
    x = 2.

  STEP 3 NUMBER LINE.

    The critical numbers divide ℝ into three intervals:

      (−∞, 0), (0, 2), (2, ∞).

  STEP 4 SIGN OF f' ON EACH INTERVAL.

    Test x = −1 (in (−∞, 0)):   f'(−1) = 3(−1)(−3) = 9 > 0 → +.
    Test x = 1 (in (0, 2)):    f'(1) = 3(1)(−1) = −3 < 0 → −.
    Test x = 3 (in (2, ∞)):    f'(3) = 3(3)(1) = 9 > 0 → +.

  STEP 5 SIGN CHART.

    x       | (−∞, 0) | 0 | (0, 2) | 2 | (2, ∞)
    ────────┼─────────┼───┼────────┼───┼────────
    f'(x)   |    +    | 0 |   −    | 0 |   +
    f(x)    |   ↗     | max|  ↘    | min|  ↗

  STEP 6 CLASSIFY EACH CRITICAL NUMBER.

    At x = 0: f' changes + to − ⇒ LOCAL MAXIMUM.

    At x = 2: f' changes − to + ⇒ LOCAL MINIMUM.

  STEP 7 EVALUATE f AT EACH EXTREMUM.

    f(0) = 0 − 0 + 2 = 2  ⇒ local maximum at (0, 2).
    f(2) = 8 − 12 + 2 = −2 ⇒ local minimum at (2, −2).

  STEP 8 STATE THE CONCLUSION.

    f has a local maximum of 2 at x = 0 and a local minimum of −2 at
    x = 2.

  INTERPRETATION:

    The graph rises from the far left, peaks at (0, 2), descends to the
    valley at (2, −2), and then rises to the far right. This matches the
    classic "cubic with two turning points" picture.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 2 f(x) = x³ (A "NEITHER" CASE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical example of a critical point that is not an extremum.

  THE FUNCTION: f(x) = x³.

  STEP 1 FIND f'(x).

    f'(x) = 3x².

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 0.

    f' exists everywhere. Critical number: x = 0.

  STEP 3 NUMBER LINE.

    Intervals: (−∞, 0), (0, ∞).

  STEP 4 SIGN OF f'.

    Test x = −1: f'(−1) = 3(−1)² = 3 > 0 → +.
    Test x = 1:  f'(1) = 3(1)² = 3 > 0 → +.

  STEP 5 SIGN CHART.

    x       | (−∞, 0) | 0 | (0, ∞)
    ────────┼─────────┼───┼────────
    f'(x)   |    +    | 0 |   +
    f(x)    |   ↗     | flat| ↗

  STEP 6 CLASSIFY.

    At x = 0: f' does NOT change sign (both sides positive). ⇒ NEITHER.

  STEP 7 CONCLUSION.

    x = 0 is a critical point but NOT a local extremum. It is an
    INFLECTION POINT with a horizontal tangent.

  WHY THIS MATTERS:

    This is the standard counterexample to "f'(c) = 0 means c is an
    extremum." It does not. The derivative must CHANGE SIGN for an
    extremum to exist. x = 0 has f'(0) = 0 but no sign change, so no
    extremum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 3 f(x) = x⁴ − 4x² (MULTIPLE EXTREMA)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A quartic with two minima and one maximum a complete illustration of multiple extrema.

  THE FUNCTION: f(x) = x⁴ − 4x².

  STEP 1 FIND f'(x).

    f'(x) = 4x³ − 8x = 4x(x² − 2) = 4x(x − √2)(x + √2).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 0, x = √2, x = −√2.

    f' exists everywhere (polynomial). All three are in the domain.

  STEP 3 NUMBER LINE.

    Critical numbers: −√2 ≈ −1.414, 0, √2 ≈ 1.414.

    Intervals:
      (−∞, −√2),  (−√2, 0),  (0, √2),  (√2, ∞).

  STEP 4 SIGN OF f' ON EACH INTERVAL.

    Test x = −2 (in (−∞, −√2)): f'(−2) = 4(−2)(4 − 2) = −16 < 0 → −.

    Test x = −1 (in (−√2, 0)):  f'(−1) = 4(−1)(1 − 2) = 4 > 0 → +.

    Test x = 1 (in (0, √2)):    f'(1) = 4(1)(1 − 2) = −4 < 0 → −.

    Test x = 2 (in (√2, ∞)):    f'(2) = 4(2)(4 − 2) = 16 > 0 → +.

  STEP 5 SIGN CHART.

    x       | (−∞,−√2) | −√2 | (−√2,0) | 0 | (0,√2) | √2 | (√2,∞)
    ────────┼──────────┼─────┼─────────┼───┼────────┼────┼───────
    f'(x)   |    −     |  0  |    +    | 0 |   −    | 0  |   +
    f(x)    |   ↘      | min |   ↗     | max|  ↘    | min|  ↗

  STEP 6 CLASSIFY.

    At x = −√2: f' changes − to + ⇒ LOCAL MINIMUM.

    At x = 0:   f' changes + to − ⇒ LOCAL MAXIMUM.

    At x = √2:  f' changes − to + ⇒ LOCAL MINIMUM.

  STEP 7 EVALUATE f AT EACH EXTREMUM.

    f(−√2) = (−√2)⁴ − 4(−√2)² = 4 − 4(2) = −4.
    f(0) = 0.
    f(√2) = (√2)⁴ − 4(√2)² = 4 − 4(2) = −4.

  STEP 8 CONCLUSION.

    Local minimum of −4 at x = −√2 and x = √2.
    Local maximum of 0 at x = 0.

  INTERPRETATION:

    The graph is "W-shaped": two symmetric troughs at (±√2, −4) and a
    central peak at (0, 0). This is a classic quartic with three
    critical points a reminder that a function can have more than one
    extremum of the same type.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 4 f(x) = |x| (NON-DIFFERENTIABLE CRITICAL POINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A critical point where the derivative does not exist and the First Derivative Test still works.

  THE FUNCTION: f(x) = |x|.

  STEP 1 FIND f'(x) (PIECEWISE).

    For x < 0: f'(x) = −1.
    For x > 0: f'(x) = +1.
    At x = 0: f'(x) does NOT exist (corner).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0 has no solution (the derivative is never zero).
    f'(x) does not exist at x = 0, and x = 0 is in the domain.

    Critical number: x = 0.

  STEP 3 NUMBER LINE.

    Intervals: (−∞, 0), (0, ∞).

  STEP 4 SIGN OF f'.

    Test x = −1: f'(−1) = −1 < 0 → −.
    Test x = 1:  f'(1) = +1 > 0 → +.

  STEP 5 SIGN CHART.

    x       | (−∞, 0) | 0     | (0, ∞)
    ────────┼─────────┼───────┼────────
    f'(x)   |    −    | DNE   |   +
    f(x)    |   ↘     | min   |  ↗

  STEP 6 CLASSIFY.

    At x = 0: f' changes − to + ⇒ LOCAL MINIMUM.

  STEP 7 EVALUATE.

    f(0) = 0.

  STEP 8 CONCLUSION.

    Local minimum of 0 at x = 0.

  WHY THIS IS IMPORTANT:

    The First Derivative Test works here even though f'(0) does not
    exist. The classification depends only on the SIGN of f' on the two
    sides of the critical point, not on its value at the point. This
    makes the First Derivative Test more general than the Second
    Derivative Test (which requires f''(c) to exist and be nonzero).

  THE SECOND DERIVATIVE TEST WOULD FAIL HERE:

    f'(0) is not zero (it does not exist), so the Second Derivative
    Test does not even apply. The First Derivative Test is the only
    tool available.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 5 f(x) = x^(2/3) (CUSP CASE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cusp example where the derivative is undefined and the sign changes in the opposite direction to what one might first guess.

  THE FUNCTION: f(x) = x^(2/3).

  STEP 1 FIND f'(x).

    f'(x) = (2/3) x^(−1/3) = 2 / (3 x^(1/3)).

    Defined for x ≠ 0; undefined at x = 0 (vertical tangent/cusp).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0 has no solution (numerator 2 is never zero).
    f'(x) does not exist at x = 0, and x = 0 is in the domain.

    Critical number: x = 0.

  STEP 3 NUMBER LINE.

    Intervals: (−∞, 0), (0, ∞).

  STEP 4 SIGN OF f'.

    For x < 0: x^(1/3) < 0, so f'(x) = 2/(3 · negative) < 0 → −.

    For x > 0: x^(1/3) > 0, so f'(x) = 2/(3 · positive) > 0 → +.

  STEP 5 SIGN CHART.

    x       | (−∞, 0) | 0     | (0, ∞)
    ────────┼─────────┼───────┼────────
    f'(x)   |    −    | DNE   |   +
    f(x)    |   ↘     | min   |  ↗

  STEP 6 CLASSIFY.

    At x = 0: f' changes − to + ⇒ LOCAL MINIMUM.

  STEP 7 EVALUATE.

    f(0) = 0.

  STEP 8 CONCLUSION.

    Local minimum of 0 at x = 0 (at the cusp).

  WHY THIS IS INTERESTING:

    The graph of x^(2/3) has a cusp at the origin (pointed like a
    "V" but with a vertical tangent). The First Derivative Test
    classifies this as a local minimum despite the derivative being
    undefined. Another example of the test's robustness.

  CONTRAST WITH |x|:

    Both |x| and x^(2/3) have critical points at x = 0 where f' DNE.
    Both are local minima. But the "shape" of the corner/cusp is
    different (|x| has a finite-angled corner; x^(2/3) has a vertical
    tangent cusp). The First Derivative Test does not distinguish these
    shapes it only classifies max/min/neither.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 6 TRIGONOMETRIC FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with multiple critical points on a restricted interval.

  THE FUNCTION: f(x) = sin x on [0, 2π].

  STEP 1 FIND f'(x).

    f'(x) = cos x.

  STEP 2 CRITICAL NUMBERS IN (0, 2π).

    cos x = 0  ⇒  x = π/2, 3π/2.

    Both are in (0, 2π). Critical numbers: x = π/2, x = 3π/2.

  STEP 3 NUMBER LINE.

    Intervals: (0, π/2), (π/2, 3π/2), (3π/2, 2π).

  STEP 4 SIGN OF f'.

    Test x = π/4 (in (0, π/2)):     cos(π/4) = √2/2 > 0 → +.
    Test x = π (in (π/2, 3π/2)):    cos(π) = −1 < 0 → −.
    Test x = 7π/4 (in (3π/2, 2π)):  cos(7π/4) = √2/2 > 0 → +.

  STEP 5 SIGN CHART.

    x       | (0,π/2) | π/2 | (π/2,3π/2) | 3π/2 | (3π/2,2π)
    ────────┼─────────┼─────┼────────────┼──────┼──────────
    f'(x)   |    +    |  0  |     −      |  0   |    +
    f(x)    |   ↗     | max |    ↘       | min  |   ↗

  STEP 6 CLASSIFY.

    At x = π/2:  f' changes + to − ⇒ LOCAL MAXIMUM.

    At x = 3π/2: f' changes − to + ⇒ LOCAL MINIMUM.

  STEP 7 EVALUATE.

    f(π/2) = sin(π/2) = 1.
    f(3π/2) = sin(3π/2) = −1.

  STEP 8 CONCLUSION.

    Local maximum of 1 at x = π/2.
    Local minimum of −1 at x = 3π/2.

  INTERPRETATION:

    The sine wave rises from 0 (at x = 0) to the peak at (π/2, 1),
    descends to the trough at (3π/2, −1), then rises back to 0 at
    x = 2π. Both extrema are interior; both are correctly classified by
    the First Derivative Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 7 PIECEWISE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A piecewise function whose "join point" is a critical point.

  THE FUNCTION:

    f(x) = { x²     for x ≤ 1
             2 − x  for x > 1 }

  on (−∞, ∞).

  STEP 1 CHECK CONTINUITY AT x = 1.

    f(1⁻) = 1² = 1.
    f(1⁺) = 2 − 1 = 1.
    f(1) = 1. So f is continuous at x = 1.

  STEP 2 FIND f'(x) PIECEWISE.

    For x < 1: f'(x) = 2x.
    For x > 1: f'(x) = −1.
    At x = 1: f' does not exist (the two one-sided derivatives are 2
    and −1, which differ corner).

  STEP 3 CRITICAL NUMBERS.

    f'(x) = 0 in (−∞, 1): 2x = 0 ⇒ x = 0. This is a critical number.

    f'(x) = 0 in (1, ∞): −1 = 0 has no solution.

    f'(x) DNE at x = 1 (corner). x = 1 is a critical number.

    Critical numbers: x = 0, x = 1.

  STEP 4 SIGN OF f' ON EACH INTERVAL.

    Test x = −1 (in (−∞, 0)): f'(−1) = 2(−1) = −2 < 0 → −.

    Test x = 0.5 (in (0, 1)): f'(0.5) = 2(0.5) = 1 > 0 → +.

    Test x = 2 (in (1, ∞)):   f'(2) = −1 < 0 → −.

  STEP 5 SIGN CHART.

    x       | (−∞, 0) | 0 | (0, 1) | 1 | (1, ∞)
    ────────┼─────────┼───┼────────┼───┼────────
    f'(x)   |    −    | 0 |   +    |DNE|   −
    f(x)    |   ↘     |min|   ↗    |max|  ↘

  STEP 6 CLASSIFY.

    At x = 0: f' changes − to + ⇒ LOCAL MINIMUM.

    At x = 1: f' changes + to − ⇒ LOCAL MAXIMUM (even though f' DNE
    there the sign still changes).

  STEP 7 EVALUATE.

    f(0) = 0.
    f(1) = 1.

  STEP 8 CONCLUSION.

    Local minimum of 0 at x = 0.
    Local maximum of 1 at x = 1 (corner).

  WHY THIS IS INSTRUCTIVE:

    • The join point of a piecewise function is often a critical number
      because f' is undefined there.

    • The First Derivative Test handles the join point correctly
      because it only requires the SIGN of f' on each side.

    • Checking continuity first is essential: if f were discontinuous
      at x = 1, the First Derivative Test would not apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. FIRST DERIVATIVE TEST VS. SECOND DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two tests classify critical points, but they work differently and have different scopes of applicability.

  FIRST DERIVATIVE TEST:

    Method: examine the sign of f' on either side of c.
    Conclusion:
      + → − : max.
      − → + : min.
      no change : neither.

    Applicability:
      • Works for f'(c) = 0 (stationary points).
      • Works for f'(c) DNE (corners, cusps, vertical tangents).
      • Requires f continuous at c.

    Advantages:
      • More general than the Second Derivative Test.
      • Always classifies (never inconclusive).
      • Handles non-differentiable critical points.

    Disadvantages:
      • Requires a sign analysis (more work than evaluating f'').

  SECOND DERIVATIVE TEST:

    Method: evaluate f''(c) at a critical point where f'(c) = 0.
    Conclusion:
      f''(c) > 0 : min.
      f''(c) < 0 : max.
      f''(c) = 0 : inconclusive (use First Derivative Test).

    Applicability:
      • Works only when f'(c) = 0 (stationary points).
      • Requires f'' to exist at c.
      • Does NOT work at f'(c) DNE.

    Advantages:
      • Usually faster (evaluate a number, no sign analysis).

    Disadvantages:
      • Inconclusive when f''(c) = 0.
      • Fails at non-differentiable critical points.
      • Requires a second derivative (more computation).

  WHEN TO USE WHICH:

    • Use the Second Derivative Test when:
        - f'(c) = 0 and f'' is easy to compute and evaluate.
        - You need a quick classification for a stationary point.

    • Use the First Derivative Test when:
        - f''(c) = 0 (the Second Derivative Test is inconclusive).
        - f'(c) does not exist (corner, cusp, vertical tangent).
        - The sign analysis is easy and you want to be sure.
        - You also need the increasing/decreasing intervals (e.g., for
          curve sketching).

  THE RELATIONSHIP:

    Both tests classify LOCAL extrema. They should agree when both
    apply (i.e., when f'(c) = 0 and f''(c) ≠ 0). If they disagree, you
    have made an error.

  THE EXAMPLE WHERE SECOND DERIVATIVE FAILS:

    f(x) = x³: f'(0) = 0, f''(0) = 0.
      Second Derivative Test: inconclusive.
      First Derivative Test: f' > 0 on both sides, so NEITHER.

    f(x) = |x|: f'(0) DNE.
      Second Derivative Test: not applicable.
      First Derivative Test: f' changes − to +, so MIN.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. CRITICAL NUMBER vs. LOCAL EXTREMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The distinction between "critical number" and "local extremum" is fundamental.

  CRITICAL NUMBER:

    A candidate location. Defined by f'(c) = 0 or f'(c) DNE (with c in
    the domain). Says nothing about whether the point is a max, min, or
    neither.

  LOCAL EXTREMUM:

    A classified point. A critical number that has been shown (by the
    First Derivative Test or Second Derivative Test) to be a local
    maximum or a local minimum.

  THE RELATIONSHIP:

    Every local extremum (in the interior of the domain) is a critical
    number. But not every critical number is a local extremum.

  THE COUNTEREXAMPLES:

    • f(x) = x³ at x = 0: critical number, but not an extremum.
    • f(x) = x⁵ at x = 0: critical number, but not an extremum.
    • f(x) = x⁴ at x = 0: critical number, and it IS a local minimum
      (even though f''(0) = 0 the First Derivative Test handles it).

  THE DISCIPLINE:

    Always classify critical numbers explicitly. Do not say "the
    extrema are at x = 1 and x = 2" without checking that both are
    actually extrema. Use the First Derivative Test (or Second
    Derivative Test) to make the classification.

  THE EXAM PHRASE:

    "Find all critical numbers and classify each as a local maximum,
    local minimum, or neither."

    This is the standard form of a First Derivative Test problem. The
    answer has two parts: the list of critical numbers, and the
    classification of each.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. LOCAL VS. ABSOLUTE EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The First Derivative Test classifies LOCAL extrema. It does not directly find ABSOLUTE extrema, which are the global maxima and minima over the entire domain.

  LOCAL EXTREMUM:

    A point that is higher (or lower) than nearby points.
    Classified by the First Derivative Test (or Second Derivative Test).
    Interior points only.

  ABSOLUTE EXTREMUM:

    The highest (or lowest) value over the entire domain or interval.
    May occur at a critical number OR at an endpoint.
    Found via the closed-interval method (for [a, b]): evaluate at all
    critical numbers and both endpoints, then compare.

  THE RELATIONSHIP:

    • Every interior absolute extremum is also a local extremum.
    • Not every local extremum is an absolute extremum.
    • Absolute extrema at endpoints are NOT local extrema (no two-sided
      neighbourhood).

  THE IMPLICATION:

    The First Derivative Test finds the local extrema, which are the
    interior CANDIDATES for absolute extrema. To find the absolute
    extrema on a closed interval [a, b], you must ALSO evaluate f at
    the endpoints and compare.

  EXAMPLE:

    f(x) = x³ − 3x on [−2, 2].

    First Derivative Test: f'(x) = 3x² − 3 = 3(x − 1)(x + 1). Critical
    at x = ±1. Local max at x = −1 (value 2), local min at x = 1
    (value −2).

    But the absolute maximum on [−2, 2] is f(−1) = 2 AND f(2) = 2
    the endpoint x = 2 ties the local max. The absolute minimum is
    f(−2) = −2 AND f(1) = −2.

    So the First Derivative Test found two of the four extremum
    locations; the endpoints must be checked separately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Assuming f'(c) = 0 means c is an extremum.
    The most common error. f'(c) = 0 is NECESSARY for an interior
    extremum of a differentiable function, but NOT SUFFICIENT. The
    derivative must also CHANGE SIGN. Example: f(x) = x³ at x = 0.

  MISTAKE 2: Checking only the sign of f'(c), not the sign change.
    The value f'(c) (zero, positive, negative) is irrelevant to the
    classification. Only the SIGNS of f' on either side of c matter.

  MISTAKE 3: Forgetting non-differentiable critical numbers.
    If f'(c) DNE but f is continuous, c is still a critical number and
    may be an extremum. Example: f(x) = |x| at x = 0. Solving only
    f'(x) = 0 misses this.

  MISTAKE 4: Not testing intervals properly.
    Just finding f'(c) = 0 is not enough. You must pick test points in
    each interval created by the critical numbers and evaluate f' there.

  MISTAKE 5: Only checking one side of the critical point.
    The classification requires the sign on BOTH sides. Checking only
    the left or only the right gives at best half the information.

  MISTAKE 6: Confusing the sign pattern.
    + → − is MAX, not min. − → + is MIN, not max. This is easy to
    reverse by accident. Mnemonic: "+ to − = going up then down = peak
    = max."

  MISTAKE 7: Treating "no sign change" as an extremum.
    + → + or − → − means NEITHER. The function does not turn around.
    Example: f(x) = x³ at x = 0.

  MISTAKE 8: Applying the test at a discontinuity.
    The First Derivative Test requires f to be continuous at c. If f
    has a jump or vertical asymptote at c, the test cannot be applied.

  MISTAKE 9: Applying the test at endpoints.
    Endpoints have only one side, so the sign-change test does not
    apply. Endpoints are handled by the closed-interval method
    (evaluate and compare).

  MISTAKE 10: Assuming "local max" = "absolute max".
    The First Derivative Test finds LOCAL extrema. The absolute maximum
    may occur at an endpoint or at another critical point. Always check
    endpoints for absolute extrema problems.

  MISTAKE 11: Reporting only the x-value, not the function value.
    When the problem asks for extrema points, you must compute f(c).
    Reporting "local max at x = 2" without giving f(2) is incomplete.

  MISTAKE 12: Misinterpreting the sign chart.
    Make sure the sign chart records the sign of f' on each OPEN
    interval between critical numbers, not at the critical numbers
    themselves.

  MISTAKE 13: Applying the test to a non-continuous function at the
    critical point.

    For example, f(x) = 1/x on [−1, 1]: f'(0) DNE, but f is
    discontinuous at x = 0, so the First Derivative Test does not
    apply.

  MISTAKE 14: Forgetting to include critical numbers outside a
    restricted interval.

    If the problem is on [a, b] and a critical number lies outside
    [a, b], it is not relevant for the classification on [a, b]. But
    its sign-analysis implications might still matter if it affects
    the sign of f' inside [a, b].

  MISTAKE 15: Skipping the factor-check.
    If f' factors, use the factors to solve f'(c) = 0 and to sign-test.
    Not factoring often leads to arithmetic errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE TEST
    Suppose c is a critical number of continuous f.

    f' changes + to − at c  ⇒  LOCAL MAXIMUM at c.
    f' changes − to + at c  ⇒  LOCAL MINIMUM at c.
    f' does not change sign ⇒  NEITHER.

  THE SIGN TABLE
    Before c  |  After c  |  Result
    ──────────┼───────────┼────────────────
    +         |  −        |  Local Maximum
    −         |  +        |  Local Minimum
    +         |  +        |  Neither
    −         |  −        |  Neither

  THE MEMORY PHRASES
    + → − = MAX (up then down = peak).
    − → + = MIN (down then up = valley).

  THE PROCEDURE
    1. Find f'(x).
    2. Find critical numbers: f'(x) = 0 or f'(x) DNE (with f defined).
    3. Place critical numbers on a number line.
    4. Pick a test point in each interval.
    5. Determine the sign of f' on each interval.
    6. Look for sign changes at critical numbers.
    7. Classify each critical number.
    8. Evaluate f(c) if the extremum point is needed.

  CRITICAL NUMBER vs. EXTREMUM
    Every interior local extremum is a critical number.
    Not every critical number is an extremum.
    Use the First Derivative Test to classify.

  NON-DIFFERENTIABLE CRITICAL POINTS
    The First Derivative Test works even when f'(c) DNE
    (corners, cusps, vertical tangents), provided f is continuous at c.

  FIRST vs. SECOND DERIVATIVE TEST
    First: uses sign change of f'; always classifies; works for f' DNE.
    Second: uses sign of f''; fails when f''(c) = 0 or f' DNE.

  LOCAL vs. ABSOLUTE
    First Derivative Test: finds LOCAL extrema.
    Closed-interval method: finds ABSOLUTE extrema (includes endpoints).

  WORKED EXAMPLES (summary)
    f(x) = x³ − 3x² + 2:  f' = 3x(x−2); x = 0 is max (f' + to −);
                          x = 2 is min (f' − to +).
    f(x) = x³:            f' = 3x²; x = 0 is neither (+ to +).
    f(x) = x⁴ − 4x²:      f' = 4x(x−√2)(x+√2); x = −√2 is min;
                          x = 0 is max; x = √2 is min.
    f(x) = |x|:           f' DNE at 0; − to + ⇒ min.
    f(x) = x^(2/3):       f' DNE at 0; − to + ⇒ min (cusp).
    f(x) = sin x on [0,2π]: f' = cos x; x = π/2 is max; x = 3π/2 is min.
    f(x) = piecewise:     f' DNE at join x = 1; + to − ⇒ max.

  COMMON ERRORS
    Assuming f'(c) = 0 means extremum (counterexample: x³ at 0).
    Checking only f'(c), not the sign on both sides.
    Forgetting f' DNE critical points (|x|, x^(2/3), corners).
    Not testing intervals properly (just finding critical numbers).
    Only checking one side.
    Reversing the sign pattern (confusing + to − with − to +).
    Treating "no sign change" as an extremum.
    Applying the test at a discontinuity.
    Applying the test at endpoints (use closed-interval method).
    Confusing local with absolute extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The First Derivative Test turns the qualitative information in the
  sign of f' increasing or decreasing into a definitive
  classification of every critical point: local maximum, local minimum,
  or neither. It is the classification counterpart to the
  increasing/decreasing analysis that precedes it.

The five operational truths:

  1. The test is about SIGN CHANGE, not value.
       A critical point has f'(c) = 0 or f'(c) DNE. That fact alone
       tells you nothing about whether the point is a max, a min, or
       neither. The classification comes entirely from the SIGN of f'
       immediately to the left and immediately to the right. The value
       f'(c) itself is irrelevant.

  2. The four sign patterns exhaust all possibilities.
       + → − is a local maximum; − → + is a local minimum; + → + and
       − → − are neither. There is no other case. Memorize the two
       extremum patterns ("+ to − = peak; − to + = valley"), and any
       other pattern is automatically "neither."

  3. The test works at non-differentiable critical points.
       Unlike the Second Derivative Test, the First Derivative Test does
       not require f' to exist AT the critical point only that f' has
       a well-defined sign on each side. This makes it applicable to
       corners (|x| at 0), cusps (x^(2/3) at 0), and vertical tangents
       (x^(1/3) at 0).

  4. Every interior local extremum is a critical number, but not
     conversely.
       The test's classification has two parts: (a) find the critical
       numbers, (b) classify each. Confusing the two produces errors
       like "f'(c) = 0 means c is a max." The critical number is a
       CANDIDATE; the First Derivative Test is what turns a candidate
       into a classification.

  5. The First Derivative Test finds LOCAL extrema, not absolute.
       The absolute extrema on a closed interval require the
       closed-interval method (evaluate at all critical numbers AND
       both endpoints, then compare). The First Derivative Test is a
       crucial step (it identifies the interior candidates), but it is
       not the whole story for absolute extrema.

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f' is computable.
    Increasing/decreasing  →  sign of f' reveals direction.
    Critical points  →  f' = 0 or f' DNE; candidates for extrema.
    First Derivative Test  →  classifies each candidate as max, min,
                              or neither.
    Curve sketching  →  local extrema are the peaks and valleys of
                        the graph.
    Closed-interval method  →  absolute extrema (uses the First
                               Derivative Test plus endpoints).

  The topic connects to:

    • Increasing/decreasing functions: the sign of f' is the foundation
      of the test.

    • Concavity and the Second Derivative Test: the alternative
      classification tool; the First Derivative Test is often used when
      f''(c) = 0 or f' DNE.

    • Curve sketching: local extrema are key features of the graph;
      they are classified by the First Derivative Test (or Second
      Derivative Test).

    • Absolute extrema: the interior candidates for absolute extrema on
      a closed interval are found by the First Derivative Test; then
      endpoints are added for comparison.

    • Optimization: in applied problems, the First Derivative Test
      classifies the critical points of cost, revenue, profit, area,
      volume, etc.

  The single most important formula:
    Sign of f' at c:   + → −   ⇒  MAX.
                       − → +   ⇒  MIN.
                       no change ⇒  NEITHER.

  The single most important discipline:
    Find f', find critical numbers (both kinds), test intervals, look
    for sign changes, classify. Do not assume f'(c) = 0 is sufficient.
    Do not skip the f' DNE critical points. Do not forget that
    "no change" means "neither." Every First Derivative Test problem
    reduces to this sequence, and every common error is a failure to
    follow it.
  `,
  examples: [
    "f(x) = x³ − 3x² + 2: f'(x) = 3x(x−2), critical x = 0, 2; f' changes + to − at x = 0 → local max (0, 2); f' changes − to + at x = 2 → local min (2, −2)",
    "f(x) = −x² + 2x + 3: f'(x) = −2x + 2, critical x = 1; f' changes + to − at x = 1 → local max (1, 4)",
    "f(x) = x² − 2x + 3: f'(x) = 2x − 2, critical x = 1; f' changes − to + at x = 1 → local min (1, 2)",
    "f(x) = x³: f'(x) = 3x², critical x = 0; f' is + on both sides (+ → +) → NEITHER (inflection point, not extremum)",
    "f(x) = −x³: f'(x) = −3x², critical x = 0; f' is − on both sides (− → −) → NEITHER",
    "f(x) = x⁵: f'(x) = 5x⁴, critical x = 0; f' is + on both sides (+ → +) → NEITHER",
    "f(x) = x⁴ − 4x²: f'(x) = 4x(x−√2)(x+√2), critical x = −√2, 0, √2; f' changes − to + at x = −√2 → local min (−√2, −4); f' changes + to − at x = 0 → local max (0, 0); f' changes − to + at x = √2 → local min (√2, −4)",
    "f(x) = x⁴: f'(x) = 4x³, critical x = 0; f' changes − to + at x = 0 → local min (0, 0) note f''(0) = 0 so Second Derivative Test would be inconclusive",
    "f(x) = |x|: f'(x) = −1 for x < 0, +1 for x > 0, DNE at x = 0; f' changes − to + at x = 0 → local min (0, 0); First Derivative Test works even though f'(0) DNE",
    "f(x) = x^(2/3): f'(x) = 2/(3·x^(1/3)) for x ≠ 0, DNE at x = 0; f' changes − to + at x = 0 → local min (0, 0) (cusp)",
    "f(x) = sin x on [0, 2π]: f'(x) = cos x, critical x = π/2, 3π/2; f' changes + to − at x = π/2 → local max (π/2, 1); f' changes − to + at x = 3π/2 → local min (3π/2, −1)",
    "f(x) = cos x on [0, 2π]: f'(x) = −sin x, critical x = 0, π, 2π (in [0,2π]); f' changes − to + at x = 0? Actually f'(x) = −sin x is negative on (0,π) and positive on (π,2π); so x = π is a local min (f' changes − to +); endpoints x = 0 and 2π are extrema by closed-interval method",
    "f(x) = piecewise {x² for x ≤ 1; 2 − x for x > 1}: f'(x) = 2x for x < 1, −1 for x > 1, DNE at x = 1 (corner); critical x = 0, 1; f' changes − to + at x = 0 → local min (0, 0); f' changes + to − at x = 1 → local max (1, 1)",
    "f(x) = x³ − 3x on [−2, 2]: f'(x) = 3(x−1)(x+1), critical x = ±1; local max (−1, 2), local min (1, −2); combined with endpoints f(−2) = −2 and f(2) = 2, absolute extrema: max 2 at x = −1 and x = 2; min −2 at x = −2 and x = 1",
    "f(x) = x + 4/x on [1, 5]: f'(x) = 1 − 4/x², critical x = 2 (in (1,5)); f' changes − to + at x = 2 → local min (2, 4); endpoint f(1) = 5 and f(5) = 29/5 ≈ 5.8; absolute max at x = 5, absolute min at x = 2",
    "The four sign patterns: + → − (max), − → + (min), + → + (neither), − → − (neither); only the first two are extrema",
    "The First Derivative Test vs Second Derivative Test: First works at f'(c) = 0 AND f'(c) DNE; Second works only at f'(c) = 0 with f''(c) ≠ 0",
    "Why f'(c) = 0 alone is not enough: f(x) = x³ at x = 0 has f'(0) = 0 but f' > 0 on both sides, so x = 0 is not an extremum need sign change",
    "Critical number vs extremum: every interior local extremum is a critical number; not every critical number is an extremum First Derivative Test distinguishes",
    "Local vs absolute: First Derivative Test finds LOCAL extrema; absolute extrema on [a,b] require the closed-interval method (critical numbers + endpoints, then compare)",
    "Continuity requirement: f(x) = 1/x has f'(0) DNE but f is not continuous at 0, so the First Derivative Test does not apply at x = 0",
    "Endpoints: f'(x) does not have a two-sided sign at x = a or x = b, so the First Derivative Test does not classify endpoints; use the closed-interval method",
    "Sign chart for f(x) = x³ − 3x² + 2: (−∞,0) f' + (increasing), 0 (critical), (0,2) f' − (decreasing), 2 (critical), (2,∞) f' + (increasing); at 0: + to − → max; at 2: − to + → min",
    "Test points: for f(x) = x⁴ − 4x², use x = −2, −1, 1, 2 in the intervals (−∞,−√2), (−√2,0), (0,√2), (√2,∞); signs are −, +, −, +; so minima at ±√2 and max at 0",
    "Common error: assuming f'(c) = 0 means extremum counterexample x³ at 0 (neither)",
    "Common error: checking only f'(c), not the sign on both sides must test intervals",
    "Common error: forgetting f' DNE critical points |x| at 0, x^(2/3) at 0; First Derivative Test handles them",
    "Common error: reversing the sign pattern + to − is MAX (not min); − to + is MIN (not max)",
    "Common error: treating 'no sign change' as an extremum + to + and − to − are NEITHER",
    "Common error: applying the test at a discontinuity f must be continuous at c",
    "Common error: applying the test at endpoints endpoints have only one side; use closed-interval method",
    "Common error: confusing local with absolute First Derivative Test is for LOCAL; absolute needs endpoints too",
    "Common error: reporting only x-value for extrema point, compute f(c)",
    "The Big Idea: First Derivative Test classifies critical points by sign change of f'; + to − = max, − to + = min, no change = neither; works for f' DNE as long as f is continuous; robust alternative to Second Derivative Test; foundation for local extrema and curve sketching",
  ],
};

export default topic;