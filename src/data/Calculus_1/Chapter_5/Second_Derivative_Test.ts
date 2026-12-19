// filename: second-derivative-test.ts

const topic = {
  id: "second-derivative-test",
  title: "Second Derivative Test",
  summary:
    "A method to determine whether a critical point is a local maximum or minimum using the second derivative: if f'(c) = 0 and f''(c) > 0, then f has a LOCAL MINIMUM at c (concave up, cup-shaped); if f'(c) = 0 and f''(c) < 0, then f has a LOCAL MAXIMUM at c (concave down, cap-shaped); if f''(c) = 0, the test is INCONCLUSIVE (the point could be a max, a min, or neither use the First Derivative Test instead). The Second Derivative Test is a direct application of concavity: at a stationary point (f'(c) = 0), the horizontal tangent sits at the bottom of a cup if f''(c) > 0 (local minimum) or at the top of a cap if f''(c) < 0 (local maximum). It is typically faster than the First Derivative Test because it requires only ONE evaluation of f'' at the critical point rather than a full sign chart, but it has two important limitations: (1) it applies only at stationary points (f'(c) = 0), so it cannot classify critical points where f' does not exist (corners, cusps, vertical tangents); and (2) it is inconclusive when f''(c) = 0, which happens in the classic examples f(x) = x⁴ (local min with f''(0) = 0), f(x) = −x⁴ (local max with f''(0) = 0), and f(x) = x³ (neither an inflection point with f''(0) = 0). This treatment develops the formal statement, the geometric intuition via concavity, the connection to the First Derivative Test, a full catalogue of worked examples (quadratic minima and maxima, quartic inconclusive cases, cubic inflection, multiple critical points), the in-depth analysis of why f''(c) = 0 is inconclusive, the comparison with the First Derivative Test (including when to use which), the role of the test in curve sketching and optimization, and the fifteen common mistakes that produce wrong classifications.",
  details: `
The Second Derivative Test is the faster cousin of the First Derivative Test. It classifies a stationary point (where f'(c) = 0) by evaluating the concavity at c a single number f''(c) that tells you whether the horizontal tangent is at the bottom of a cup (minimum) or the top of a cap (maximum). When it applies, it is the quickest classification tool in calculus. When f''(c) = 0 or when f'(c) does not exist, it is silent, and the First Derivative Test takes over.

The one-sentence idea:

  At a stationary point c, the sign of the second derivative f''(c)
  determines the type of critical point: positive means concave up
  (local minimum), negative means concave down (local maximum), zero
  means inconclusive.

The one-formula summary:

  SECOND DERIVATIVE TEST:

    Suppose f'(c) = 0 and f''(c) exists.

      f''(c) > 0  ⇒  LOCAL MINIMUM at c (concave up, ∪).
      f''(c) < 0  ⇒  LOCAL MAXIMUM at c (concave down, ∩).
      f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  THE MEMORY RULE:

    Positive second derivative = concave up (bowl) = MINIMUM.
    Negative second derivative = concave down (cap) = MAXIMUM.
    Zero second derivative = no information = INCONCLUSIVE.

  THE LIMITATIONS:

    (1) Requires f'(c) = 0. Does not apply at corners, cusps, or
        points where f'(c) does not exist.
    (2) Inconclusive when f''(c) = 0. Use the First Derivative Test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test classifies stationary points by looking at the concavity of the graph at the point. It is a direct application of the geometry of cup-shaped and cap-shaped curves.

  THE PICTURE:

    At a stationary point c (where f'(c) = 0), the tangent line is
    horizontal. The question is: what kind of extremum is it?

    • If the graph is concave up at c (f''(c) > 0), the horizontal
      tangent sits at the bottom of a cup. The function rises away
      from c in both directions. So c is a LOCAL MINIMUM.

    • If the graph is concave down at c (f''(c) < 0), the horizontal
      tangent sits at the top of a cap. The function falls away from
      c in both directions. So c is a LOCAL MAXIMUM.

    • If f''(c) = 0, the concavity at c is not determined by the
      second derivative (it could be changing, or it could be
      non-standard). The test gives no information, and we must use
      the First Derivative Test.

  WHY THE TEST WORKS:

    Concavity is a local property: if f''(c) > 0, then (by continuity
    of f'' for elementary functions) f'' > 0 on a small interval
    around c, so f is concave up on that interval. Combined with
    f'(c) = 0, the graph has a horizontal tangent at the bottom of a
    cup a local minimum.

  WHY THE TEST IS FAST:

    It requires only one evaluation of f'' at c, not a full sign
    chart. For example, if you have already computed f'(c) = 0 and
    f''(x) is easy to compute, a single evaluation f''(c) classifies
    the point immediately.

  WHY THE TEST IS LIMITED:

    • It applies only at STATIONARY points (f'(c) = 0). At a corner or
      cusp (where f'(c) does not exist), the test does not apply, even
      though the point may be a relative extremum.
    • It is INCONCLUSIVE when f''(c) = 0. In that case, the concavity
      does not determine the classification (see §7).

  THE RELATIONSHIP TO THE FIRST DERIVATIVE TEST:

    Both tests classify the same critical points, but they use
    different information:
      • First Derivative Test: uses the SIGN CHANGE of f' on either
        side of c.
      • Second Derivative Test: uses the VALUE of f'' at c.

    They give the same classification when both apply. When the Second
    Derivative Test is inconclusive (f''(c) = 0), the First Derivative
    Test must be used.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SECOND DERIVATIVE TEST:

    Let f be a function such that f'(c) = 0 (so c is a stationary
    point) and f''(c) exists.

    (1) LOCAL MINIMUM:
        If f''(c) > 0, then f has a LOCAL MINIMUM at c.

    (2) LOCAL MAXIMUM:
        If f''(c) < 0, then f has a LOCAL MAXIMUM at c.

    (3) INCONCLUSIVE:
        If f''(c) = 0, the test gives no information. The critical
        point could be a local maximum, a local minimum, or neither.
        Use the First Derivative Test.

  STRUCTURAL POINTS:

    • The precondition is f'(c) = 0. Without a stationary point, the
      test does not apply.

    • The test is a statement about LOCAL extrema, not absolute
      extrema. A local maximum might not be the absolute maximum.

    • The test depends on f''(c) existing. If f''(c) does not exist,
      the test is silent (use the First Derivative Test).

    • The test is SUFFICIENT but not NECESSARY: if f''(c) ≠ 0, the
      classification is definitive. If f''(c) = 0, the classification
      is not determined by the test, but the point could still be an
      extremum (see f(x) = x⁴).

  THE THREE CASES IN WORDS:

    f''(c) > 0: the graph is concave up at c → local minimum.
    f''(c) < 0: the graph is concave down at c → local maximum.
    f''(c) = 0: the concavity does not determine the answer →
                inconclusive.

  THE CONTRAST WITH THE FIRST DERIVATIVE TEST:

    First Derivative Test: looks at f' on both sides of c (SIGN CHANGE).
    Second Derivative Test: looks at f'' at c (VALUE, via CONCAVITY).

    The First Derivative Test always classifies (given a sign change of
    f' or the lack thereof); the Second Derivative Test sometimes
    cannot (when f''(c) = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE GEOMETRIC INTUITION WHY f''(c) > 0 MEANS MINIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The maximum case and the minimum case are mirror images. The minimum case is the one to internalize first, since it is the "cup" shape.

  THE PICTURE:

    A concave-up graph is cup-shaped (∪). At the bottom of the cup,
    the tangent line is horizontal (f'(c) = 0), and the function is at
    its lowest point in a small neighbourhood.

  THE REASONING:

    • f''(c) > 0 means f' is INCREASING at c.
    • Since f'(c) = 0, the derivative f' changes from negative (before
      c) to positive (after c).
    • A change of f' from − to + means f is decreasing before c and
      increasing after c the definition of a local minimum.

  THE CONCRETE EXAMPLE:

    f(x) = x² − 4x + 3.

    f'(x) = 2x − 4, critical point x = 2 (f'(2) = 0).
    f''(x) = 2 > 0 for all x, so f''(2) = 2 > 0.

    Conclusion: local MINIMUM at x = 2. The minimum value is
    f(2) = 4 − 8 + 3 = −1, so the minimum point is (2, −1).

  WHY THIS IS INTUITIVE:

    A positive second derivative means the graph is "smiling" the
    slope is getting more positive (going from negative through zero
    to positive). A smile has its minimum at the bottom of the smile.
    So a critical point where f'' > 0 is a local minimum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE GEOMETRIC INTUITION WHY f''(c) < 0 MEANS MAXIMUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The maximum case is the mirror image of the minimum case.

  THE PICTURE:

    A concave-down graph is cap-shaped (∩). At the top of the cap,
    the tangent line is horizontal (f'(c) = 0), and the function is at
    its highest point in a small neighbourhood.

  THE REASONING:

    • f''(c) < 0 means f' is DECREASING at c.
    • Since f'(c) = 0, the derivative f' changes from positive (before
      c) to negative (after c).
    • A change of f' from + to − means f is increasing before c and
      decreasing after c the definition of a local maximum.

  THE CONCRETE EXAMPLE:

    f(x) = −x² + 4x + 1.

    f'(x) = −2x + 4, critical point x = 2 (f'(2) = 0).
    f''(x) = −2 < 0 for all x, so f''(2) = −2 < 0.

    Conclusion: local MAXIMUM at x = 2. The maximum value is
    f(2) = −4 + 8 + 1 = 5, so the maximum point is (2, 5).

  WHY THIS IS INTUITIVE:

    A negative second derivative means the graph is "frowning" the
    slope is getting more negative (going from positive through zero
    to negative). A frown has its maximum at the top of the frown.
    So a critical point where f'' < 0 is a local maximum.

  THE MEMORY PATTERN:

    + second derivative → smile (∪) → minimum (bowl bottom).
    − second derivative → frown (∩) → maximum (cap top).

    OR: "positive = cup = holds water = minimum."
        "negative = cap = sheds water = maximum."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE RELATIONSHIP TO CONCAVITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test is a direct corollary of the concavity story.

  THE CONCAVITY RECAP:

    f''(x) > 0 on an interval  ⇒  concave up on that interval (∪).
    f''(x) < 0 on an interval  ⇒  concave down on that interval (∩).

  HOW CONCAVITY CLASSIFIES STATIONARY POINTS:

    At a stationary point c:
      • If the graph is concave up at c, the horizontal tangent is at
        the bottom of a cup ⇒ local minimum.
      • If the graph is concave down at c, the horizontal tangent is
        at the top of a cap ⇒ local maximum.

  WHY CONCAVITY IS THE KEY:

    Concavity tells you whether the graph "holds water" (cup) or
    "sheds water" (cap). At a horizontal tangent, this distinction
    determines the type of extremum.

  THE CONNECTION TO THE SIGN OF f'':

    Concavity is determined by the sign of f''. So evaluating f'' at
    c is exactly the same as determining the concavity at c, which in
    turn determines the type of stationary point.

  THE PRACTICAL CONSEQUENCE:

    Whenever you can compute f'' and evaluate it at a stationary
    point (getting a nonzero number), the classification is immediate
   you do not need a sign chart.

  WHEN CONCAVITY DOES NOT DETERMINE THE ANSWER:

    When f''(c) = 0, the concavity at c is not pinned down by the
    second derivative alone. The graph could be concave up (x⁴ at 0),
    concave down (−x⁴ at 0), or transitioning (x³ at 0). So the test
    is inconclusive, and you must look elsewhere (First Derivative
    Test).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "use the Second Derivative Test" problem follows the same five-step procedure.

  STEP 1 COMPUTE f'(x).

    Differentiate f. Factor or simplify if possible.

  STEP 2 FIND CRITICAL NUMBERS.

    Solve f'(x) = 0 to find stationary points. (For this test, we
    focus on stationary points; points where f' DNE are not directly
    handled by the Second Derivative Test.)

  STEP 3 COMPUTE f''(x).

    Differentiate f' to get f''.

  STEP 4 EVALUATE f''(c) AT EACH CRITICAL NUMBER.

    For each stationary point c, compute f''(c).

  STEP 5 CLASSIFY.

    f''(c) > 0  ⇒  LOCAL MINIMUM.
    f''(c) < 0  ⇒  LOCAL MAXIMUM.
    f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  STEP 6 (OPTIONAL) COMPUTE THE y-COORDINATES.

    For each classified extremum, compute f(c) to get the point
    (c, f(c)).

  STEP 7 (OPTIONAL) REPORT.

    List all local maxima and minima with their coordinates.

  A NOTE ON THE TWO CLASSIFICATION PATHS:

    The Second Derivative Test handles the STATIONARY points
    efficiently. If any critical point has f'(c) DNE, the Second
    Derivative Test cannot classify it use the First Derivative Test
    for that point.

    If any critical point has f''(c) = 0, the Second Derivative Test
    is inconclusive for that point use the First Derivative Test
    for that point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WHY f''(c) = 0 IS INCONCLUSIVE THE THREE POSSIBILITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inconclusive case is the most important subtlety of the Second Derivative Test. When f''(c) = 0, the test cannot determine the classification but the point may still be an extremum.

  THE THREE POSSIBILITIES AT A STATIONARY POINT WITH f''(c) = 0:

    (1) LOCAL MINIMUM:  Example f(x) = x⁴ at x = 0.
        f'(x) = 4x³, f'(0) = 0.
        f''(x) = 12x², f''(0) = 0.
        f(x) = x⁴ ≥ 0 everywhere with equality at 0 ⇒ LOCAL MINIMUM.
        (The First Derivative Test: f' < 0 before 0, f' > 0 after 0
        ⇒ min.)

    (2) LOCAL MAXIMUM:  Example f(x) = −x⁴ at x = 0.
        f'(x) = −4x³, f'(0) = 0.
        f''(x) = −12x², f''(0) = 0.
        f(x) = −x⁴ ≤ 0 everywhere with equality at 0 ⇒ LOCAL MAXIMUM.
        (The First Derivative Test: f' > 0 before 0, f' < 0 after 0
        ⇒ max.)

    (3) NEITHER:  Example f(x) = x³ at x = 0.
        f'(x) = 3x², f'(0) = 0.
        f''(x) = 6x, f''(0) = 0.
        f'(x) = 3x² ≥ 0 on both sides of 0 ⇒ NEITHER (inflection
        point with horizontal tangent).

  WHY THE TEST IS INCONCLUSIVE:

    When f''(c) = 0, the concavity at c could be:
      • Concave up everywhere (x⁴ case: f'' > 0 for x ≠ 0, though
        f''(0) = 0) ⇒ minimum.
      • Concave down everywhere (−x⁴ case: f'' < 0 for x ≠ 0, though
        f''(0) = 0) ⇒ maximum.
      • Changing sign (x³ case: f'' < 0 before 0, f'' > 0 after 0)
        ⇒ neither (inflection).

    A single value f''(0) = 0 does not distinguish these cases. The
    second derivative is identically zero at the point but behaves
    differently nearby.

  THE REMEDY:

    Use the First Derivative Test: look at the sign of f' on both
    sides of c. This always classifies the point (given f is
    continuous at c and the sign of f' is well-defined on each side).

  THE GENERAL LESSON:

    "f''(c) = 0" does NOT mean "neither max nor min." It means
    "inconclusive use another method." The point could be any of
    the three possibilities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 1 f(x) = x² − 4x + 3 (LOCAL MINIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest example a quadratic with a single local minimum.

  THE FUNCTION: f(x) = x² − 4x + 3.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = 2x − 4.

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0  ⇒  2x − 4 = 0  ⇒  x = 2.

    Critical number: c = 2.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = 2.

  STEP 4 EVALUATE f''(c).

    f''(2) = 2 > 0.

  STEP 5 CLASSIFY.

    f''(2) > 0  ⇒  LOCAL MINIMUM at x = 2.

  STEP 6 COORDINATE.

    f(2) = 4 − 8 + 3 = −1.

    Local minimum point: (2, −1).

  INTERPRETATION:

    The parabola opens upward (f'' = 2 > 0 everywhere), so the vertex
    at (2, −1) is the global minimum on ℝ. The Second Derivative Test
    confirmed this in a single evaluation of f''.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 2 f(x) = −x² + 4x + 1 (LOCAL MAXIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mirror image a downward parabola with a single local maximum.

  THE FUNCTION: f(x) = −x² + 4x + 1.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = −2x + 4.

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0  ⇒  −2x + 4 = 0  ⇒  x = 2.

    Critical number: c = 2.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = −2.

  STEP 4 EVALUATE f''(c).

    f''(2) = −2 < 0.

  STEP 5 CLASSIFY.

    f''(2) < 0  ⇒  LOCAL MAXIMUM at x = 2.

  STEP 6 COORDINATE.

    f(2) = −4 + 8 + 1 = 5.

    Local maximum point: (2, 5).

  INTERPRETATION:

    The parabola opens downward (f'' = −2 < 0 everywhere), so the
    vertex at (2, 5) is the global maximum on ℝ. The Second Derivative
    Test classified it in a single evaluation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 3 f(x) = x⁴ (INCONCLUSIVE, ACTUALLY MINIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The canonical example of an inconclusive case that is actually a minimum.

  THE FUNCTION: f(x) = x⁴.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = 4x³.

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0  ⇒  4x³ = 0  ⇒  x = 0.

    Critical number: c = 0.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = 12x².

  STEP 4 EVALUATE f''(c).

    f''(0) = 12(0)² = 0.

  STEP 5 CLASSIFY (SECOND DERIVATIVE TEST).

    f''(0) = 0  ⇒  INCONCLUSIVE.

  STEP 6 USE FIRST DERIVATIVE TEST.

    For x < 0: f'(x) = 4x³ < 0 (decreasing).
    For x > 0: f'(x) = 4x³ > 0 (increasing).

    Sign change: − → + ⇒ LOCAL MINIMUM at x = 0.

  STEP 7 COORDINATE.

    f(0) = 0.

    Local minimum point: (0, 0).

  WHY THIS IS INSTRUCTIVE:

    • f''(0) = 0 made the Second Derivative Test inconclusive.
    • The First Derivative Test resolved the ambiguity.
    • "Inconclusive" is not "neither" the point IS a minimum.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 4 f(x) = −x⁴ (INCONCLUSIVE, ACTUALLY MAXIMUM)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The mirror-image inconclusive case a maximum with f''(0) = 0.

  THE FUNCTION: f(x) = −x⁴.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = −4x³.

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0  ⇒  −4x³ = 0  ⇒  x = 0.

    Critical number: c = 0.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = −12x².

  STEP 4 EVALUATE f''(c).

    f''(0) = −12(0)² = 0.

  STEP 5 SECOND DERIVATIVE TEST: INCONCLUSIVE.

  STEP 6 FIRST DERIVATIVE TEST.

    For x < 0: f'(x) = −4x³ > 0 (increasing).
    For x > 0: f'(x) = −4x³ < 0 (decreasing).

    Sign change: + → − ⇒ LOCAL MAXIMUM at x = 0.

  STEP 7 COORDINATE.

    f(0) = 0.

    Local maximum point: (0, 0).

  WHY THIS IS INSTRUCTIVE:

    • f''(0) = 0 again, and the Second Derivative Test is inconclusive.
    • But the point IS a local maximum, showing once more that
      "inconclusive" does not mean "neither."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 5 f(x) = x³ (INCONCLUSIVE, NEITHER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The third possibility at an inconclusive point neither max nor min.

  THE FUNCTION: f(x) = x³.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = 3x².

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0  ⇒  3x² = 0  ⇒  x = 0.

    Critical number: c = 0.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = 6x.

  STEP 4 EVALUATE f''(c).

    f''(0) = 6(0) = 0.

  STEP 5 SECOND DERIVATIVE TEST: INCONCLUSIVE.

  STEP 6 FIRST DERIVATIVE TEST.

    For x < 0: f'(x) = 3x² > 0 (increasing).
    For x > 0: f'(x) = 3x² > 0 (increasing).

    No sign change (+ → +) ⇒ NEITHER local max nor min.

  STEP 7 INTERPRET.

    x = 0 is a critical point but NOT an extremum. It is an INFLECTION
    POINT with a horizontal tangent. The function is increasing
    throughout ℝ (f' = 3x² ≥ 0 everywhere).

  THE THREE INCONCLUSIVE EXAMPLES TOGETHER:

    f(x) = x⁴:   f''(0) = 0 ⇒ inconclusive ⇒ actually MIN (via FDT).
    f(x) = −x⁴:  f''(0) = 0 ⇒ inconclusive ⇒ actually MAX (via FDT).
    f(x) = x³:   f''(0) = 0 ⇒ inconclusive ⇒ actually NEITHER (via FDT).

    All three have f''(0) = 0, but the First Derivative Test
    distinguishes all three cases. This is why the First Derivative
    Test is called the "more robust" tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 6 f(x) = x³ − 3x² − 9x + 5 (MULTIPLE CRITICAL POINTS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cubic with two critical points, both classified by the Second Derivative Test.

  THE FUNCTION: f(x) = x³ − 3x² − 9x + 5.

  STEP 1 FIRST DERIVATIVE.

    f'(x) = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).

  STEP 2 CRITICAL NUMBERS.

    f'(x) = 0  ⇒  x = 3 or x = −1.

    Critical numbers: c = −1, c = 3.

  STEP 3 SECOND DERIVATIVE.

    f''(x) = 6x − 6.

  STEP 4 EVALUATE f''(c).

    f''(−1) = 6(−1) − 6 = −12 < 0  ⇒ LOCAL MAXIMUM at x = −1.
    f''(3) = 6(3) − 6 = 12 > 0    ⇒ LOCAL MINIMUM at x = 3.

  STEP 5 COORDINATES.

    f(−1) = −1 − 3 + 9 + 5 = 10  ⇒ ( −1, 10) is the local maximum.
    f(3) = 27 − 27 − 27 + 5 = −22 ⇒ (3, −22) is the local minimum.

  INTERPRETATION:

    The Second Derivative Test classified both critical points with
    two evaluations of f''. A sign chart of f' would have required
    testing three intervals. This illustrates the efficiency of the
    Second Derivative Test when f'' is easy to compute and nonzero at
    all critical points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 7 SECOND DERIVATIVE TEST FAILS AT A CORNER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An example showing when the Second Derivative Test does not apply.

  THE FUNCTION: f(x) = |x|.

  STEP 1 FIRST DERIVATIVE (PIECEWISE).

    f'(x) = −1 for x < 0.
    f'(x) = +1 for x > 0.
    f'(x) DNE at x = 0 (corner).

  STEP 2 CRITICAL NUMBER.

    f'(x) = 0 has no solution.
    f'(x) DNE at x = 0 (in domain).

    Critical number: c = 0.

  STEP 3 CAN WE USE THE SECOND DERIVATIVE TEST?

    The test requires f'(c) = 0. Here f'(0) does not exist, so the
    Second Derivative Test does not apply.

    We must use the First Derivative Test.

  STEP 4 FIRST DERIVATIVE TEST.

    f'(x) < 0 for x < 0 (decreasing).
    f'(x) > 0 for x > 0 (increasing).

    Sign change: − → + ⇒ LOCAL MINIMUM at x = 0.

  STEP 5 COORDINATE.

    f(0) = 0.

    Local minimum point: (0, 0).

  WHY THIS IS INSTRUCTIVE:

    • The Second Derivative Test is silent at corners because it
      requires f'(c) = 0. At |x|, f'(0) does not exist.
    • The First Derivative Test handles the corner correctly.
    • In general, whenever f' does not exist at a critical point,
      the Second Derivative Test does not apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. SECOND DERIVATIVE TEST VS. FIRST DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two tests are complementary tools. Understanding their differences helps you choose the right one.

  THE COMPARISON TABLE:

    Feature                  First Derivative Test      Second Derivative Test
    ────────────────────────┼───────────────────────────┼─────────────────────────
    Uses                     f' (sign change)           f'' (value at c)
    Precondition             f continuous at c          f'(c) = 0 and f''(c) exists
    Speed                    Requires sign chart         One evaluation
    Handles f'(c) DNE?       Yes                        No
    Handles f''(c) = 0?      Yes (via sign of f')       No (inconclusive)
    Always classifies?       Yes                        No (inconclusive when f''(c) = 0)
    When to use              Always                     When f'(c) = 0 and f'' easy

  THE ADVANTAGES OF THE SECOND DERIVATIVE TEST:

    • Faster when it applies (one evaluation, no sign chart).
    • Clean for polynomials and functions with easy f''.
    • Directly connected to the geometry of concavity.

  THE ADVANTAGES OF THE FIRST DERIVATIVE TEST:

    • Works at ALL critical points, including corners and cusps.
    • Always gives a definitive answer (given f continuous at c).
    • Provides the increasing/decreasing information needed for curve
      sketching.

  WHEN TO USE WHICH:

    • Use the Second Derivative Test when:
        - f'(c) = 0 (stationary point).
        - f''(c) is easy to compute and evaluate.
        - You are confident f''(c) ≠ 0.

    • Use the First Derivative Test when:
        - f''(c) = 0 (the Second Derivative Test is inconclusive).
        - f'(c) does not exist (corner, cusp, vertical tangent).
        - You also need the increasing/decreasing intervals.
        - You want a more general, always-works classification.

  THE CONSISTENCY CHECK:

    When both tests apply (f'(c) = 0 and f''(c) ≠ 0), they must agree.
    If they disagree, you have made an arithmetic error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE SECOND DERIVATIVE TEST IN CURVE SKETCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test plays two roles in curve sketching: classifying critical points and revealing the concavity structure.

  THE TWO ROLES:

    (1) Classifying stationary points: after finding f'(x) = 0, use
        f''(c) to determine whether each is a local max or min.

    (2) Revealing concavity: the sign of f'' on each interval tells
        you whether the graph is cup-shaped or cap-shaped. This is the
        same information that classifies stationary points, so the
        Second Derivative Test is naturally embedded in the curve-
        sketching workflow.

  THE CURVE ANALYSIS TABLE (WITH SECOND DERIVATIVE COLUMN):

    Interval    | f'    | Behaviour    | f''    | Concavity | Shape
    ────────────┼───────┼──────────────┼────────┼───────────┼───────
    ...         | +/−   | incr/decr    | +/−    | up/down   | ...

    The f'' column serves double duty: it tells you the concavity on
    each interval AND, at stationary points, it classifies the type of
    extremum.

  THE WORKFLOW:

    1. Domain and asymptotes.
    2. Intercepts and symmetry.
    3. f' analysis: critical points, increase/decrease.
    4. f'' analysis: concavity, inflection points. ALSO classify
       stationary points via the Second Derivative Test (if f'' ≠ 0).
    5. Combined curve analysis table.
    6. Sketch.

  WHY THE SECOND DERIVATIVE TEST IS INTRINSIC TO SKETCHING:

    In curve sketching, you are already computing f'' for the
    concavity analysis. Using it to classify stationary points is
    essentially free the same f''(c) values serve both purposes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE SECOND DERIVATIVE TEST IN OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In applied optimization problems, the Second Derivative Test is often the fastest way to confirm that a critical point is a maximum or minimum.

  THE ROLE IN OPTIMIZATION:

    After setting up the objective function f(x) and solving f'(x) = 0
    for the critical points, you need to classify each. The Second
    Derivative Test:
      • Confirms a MAXIMUM (f''(c) < 0) useful for profit, area,
        volume, revenue maximization.
      • Confirms a MINIMUM (f''(c) > 0) useful for cost, distance,
        time minimization.
      • Is inconclusive when f''(c) = 0 fall back to the First
        Derivative Test or comparison of candidate values.

  WHY IT IS ESPECIALLY USEFUL IN OPTIMIZATION:

    Most optimization problems have a single critical point, and the
    objective function is often a quadratic or a simple polynomial.
    For these, f'' is easy to compute, and the Second Derivative Test
    gives the classification immediately.

  THE TYPICAL PATTERN:

    Objective: maximize area A(x) = x(50 − x).
    A'(x) = 50 − 2x, critical x = 25.
    A''(x) = −2 < 0 ⇒ x = 25 is a local (and global) maximum.

    This pattern (quadratic objective, f'' a nonzero constant)
    covers most textbook optimization problems.

  WHEN THE TEST FAILS IN OPTIMIZATION:

    • When f''(c) = 0 e.g., a cost function with a flat critical
      point. Use the First Derivative Test or compare boundary values.
    • When the objective is not twice differentiable at the critical
      point e.g., a piecewise objective with a corner. Use the
      First Derivative Test.

  THE CLOSED-INTERVAL COMPARISON:

    Even when the Second Derivative Test works, you must still check
    endpoints for absolute extrema on a closed interval. The test
    classifies LOCAL extrema; the absolute extremum might be at a
    boundary.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Thinking f''(c) = 0 means "neither max nor min."
    The most common error. f''(c) = 0 means the test is INCONCLUSIVE,
    not that the point is neither. The point could be a max (f(x) =
    −x⁴ at 0), a min (f(x) = x⁴ at 0), or neither (f(x) = x³ at 0).
    Use the First Derivative Test to find out.

  MISTAKE 2: Forgetting to find critical points first.
    The test requires f'(c) = 0. You cannot apply the test without
    first finding the stationary points. Evaluating f''(a) at a
    non-critical point a tells you nothing about extrema.

  MISTAKE 3: Reversing the signs.
    f''(c) > 0 means MINIMUM (concave up, cup). f''(c) < 0 means
    MAXIMUM (concave down, cap). This is easy to reverse by accident.
    Memory: positive = bowl = bottom = min.

  MISTAKE 4: Applying the test at a point where f'(c) does not exist.
    The Second Derivative Test requires f'(c) = 0. At a corner (|x|
    at 0), f'(0) does not exist, so the test is not applicable. Use
    the First Derivative Test.

  MISTAKE 5: Not computing the y-coordinate.
    The test classifies the x-value, but the extremum is the point
    (c, f(c)). Always compute f(c) for the final answer.

  MISTAKE 6: Assuming the test classifies all critical points.
    The test handles stationary points where f''(c) ≠ 0. It does not
    handle f' DNE points or f''(c) = 0 points. For those, use the
    First Derivative Test.

  MISTAKE 7: Forgetting to check whether f''(c) exists.
    If f'' does not exist at c, the test is silent. For example,
    f(x) = x^(4/3) at x = 0 has f'(0) = 0 but f''(0) does not exist
    (f''(x) = (4/9)x^(−2/3) → ∞ as x → 0). Use the First Derivative
    Test.

  MISTAKE 8: Applying the test to find ABSOLUTE extrema.
    The Second Derivative Test finds LOCAL extrema. For absolute
    extrema on a closed interval, also check endpoints. A local
    maximum may not be the absolute maximum.

  MISTAKE 9: Miscomputing f''(c).
    Arithmetic errors in f''(c) lead to wrong classifications. Show
    the computation clearly.

  MISTAKE 10: Confusing the test with the concavity analysis.
    The test uses concavity AT A POINT (f''(c)) to classify a
    stationary point. The concavity analysis uses the sign of f'' on
    INTERVALS to determine where the graph bends up or down. They are
    related but distinct.

  MISTAKE 11: Skipping the First Derivative Test when inconclusive.
    When f''(c) = 0, you must switch to the First Derivative Test.
    Stopping at "inconclusive" leaves the problem unsolved.

  MISTAKE 12: Assuming the test works for every differentiable
    function.

    The test requires f'' to exist at the critical point. For
    functions with vertical tangents or cusps at the critical point,
    f'' may not exist, and the test does not apply.

  MISTAKE 13: Forgetting that the test gives a NECESSARY but not
    SUFFICIENT condition at f''(c) = 0.

    When f''(c) ≠ 0, the test is definitive. When f''(c) = 0, it is
    inconclusive, and the actual classification requires additional
    analysis.

  MISTAKE 14: Misidentifying the critical point.
    The critical number must satisfy f'(c) = 0. Solving f'(x) = 0
    incorrectly (algebra error) leads to wrong critical points and
    wrong classifications.

  MISTAKE 15: Using the test when f is not twice differentiable.
    If f is not differentiable twice at c (e.g., piecewise functions
    with kinks), the Second Derivative Test may not apply. Check the
    differentiability before using the test.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE TEST
    Suppose f'(c) = 0 and f''(c) exists.

    f''(c) > 0  ⇒  LOCAL MINIMUM (concave up, cup).
    f''(c) < 0  ⇒  LOCAL MAXIMUM (concave down, cap).
    f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  THE MEMORY RULE
    Positive second derivative = bowl = bottom = MIN.
    Negative second derivative = cap = top = MAX.
    Zero second derivative = no info = INCONCLUSIVE.

  THE PRECONDITIONS
    (1) f'(c) = 0 (stationary point).
    (2) f''(c) exists.
    If either fails, the test does not apply.

  THE LIMITATIONS
    Does not apply at f'(c) DNE (corners, cusps, vertical tangents).
    Inconclusive when f''(c) = 0.
    Does not find absolute extrema (need endpoint check).

  THE THREE INCONCLUSIVE EXAMPLES
    f(x) = x⁴:   f''(0) = 0 ⇒ inconclusive ⇒ actually MIN (via FDT).
    f(x) = −x⁴:  f''(0) = 0 ⇒ inconclusive ⇒ actually MAX (via FDT).
    f(x) = x³:   f''(0) = 0 ⇒ inconclusive ⇒ actually NEITHER (via FDT).

  THE COMPARISON WITH THE FIRST DERIVATIVE TEST
    Feature                  First Derivative Test      Second Derivative Test
    ────────────────────────┼───────────────────────────┼─────────────────────────
    Uses                     f' (sign change)           f'' (value at c)
    Handles f'(c) DNE?       Yes                        No
    Handles f''(c) = 0?      Yes                        No (inconclusive)
    Always classifies?       Yes                        No
    Speed                    Sign chart                 One evaluation
    When to use              Always                     When f'(c) = 0 and f'' easy

  THE PROCEDURE
    1. Compute f'(x).
    2. Solve f'(x) = 0 for critical numbers.
    3. Compute f''(x).
    4. Evaluate f''(c) at each critical number.
    5. Classify: f''(c) > 0 ⇒ min; f''(c) < 0 ⇒ max; f''(c) = 0 ⇒
       inconclusive.
    6. For inconclusive points, use the First Derivative Test.
    7. Compute f(c) for the extremum points.

  WORKED EXAMPLES (summary)
    f(x) = x² − 4x + 3:      f'(2) = 0, f''(2) = 2 > 0 ⇒ local min (2, −1).
    f(x) = −x² + 4x + 1:     f'(2) = 0, f''(2) = −2 < 0 ⇒ local max (2, 5).
    f(x) = x⁴:               f'(0) = 0, f''(0) = 0 ⇒ inconclusive ⇒
                             FDT: − → + ⇒ local min (0, 0).
    f(x) = −x⁴:              f'(0) = 0, f''(0) = 0 ⇒ inconclusive ⇒
                             FDT: + → − ⇒ local max (0, 0).
    f(x) = x³:               f'(0) = 0, f''(0) = 0 ⇒ inconclusive ⇒
                             FDT: + → + ⇒ neither (inflection).
    f(x) = x³ − 3x² − 9x + 5:
                             f'(−1) = 0, f''(−1) = −12 < 0 ⇒ local max (−1, 10);
                             f'(3) = 0, f''(3) = 12 > 0 ⇒ local min (3, −22).
    f(x) = |x|:              f'(0) DNE ⇒ Second Derivative Test does
                             not apply; FDT: − → + ⇒ local min (0, 0).

  COMMON ERRORS
    Thinking f''(c) = 0 means "neither" (it means inconclusive).
    Forgetting to find f'(c) = 0 first.
    Reversing the sign convention (f'' > 0 = min, not max).
    Applying the test at f'(c) DNE.
    Forgetting the y-coordinate.
    Assuming the test handles all critical points.
    Forgetting to check f''(c) exists.
    Applying the test to find absolute extrema.
    Skipping the First Derivative Test when inconclusive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The Second Derivative Test is the fast classifier of stationary
  points. It uses the concavity of the graph the sign of f'' at the
  critical point to decide whether a horizontal tangent is at the
  bottom of a cup (minimum) or the top of a cap (maximum). When it
  applies, it is one evaluation away from the answer. When it does
  not (f'(c) DNE or f''(c) = 0), it is silent, and the First
  Derivative Test takes over.

The five operational truths:

  1. The test is about concavity at the critical point.
       f''(c) > 0 means the graph is concave up at c, so the horizontal
       tangent sits at the bottom of a cup a local minimum.
       f''(c) < 0 means concave down, so the tangent sits at the top
       of a cap a local maximum. This is the whole test.

  2. The precondition is f'(c) = 0.
       The test applies only at stationary points. It does not
       classify critical points where f' does not exist (corners,
       cusps, vertical tangents). For those, use the First Derivative
       Test.

  3. f''(c) = 0 means INCONCLUSIVE, not "neither."
       The test gives no information when f''(c) = 0. The point could
       be a local minimum (x⁴ at 0), a local maximum (−x⁴ at 0), or
       neither (x³ at 0). All three cases have f''(0) = 0, but the
       First Derivative Test distinguishes them.

  4. The test is faster but less general.
       One evaluation of f'' classifies a stationary point, versus a
       full sign chart for the First Derivative Test. But the Second
       Derivative Test fails when f''(c) = 0 or f'(c) DNE. Knowing
       both tests gives you flexibility.

  5. The First Derivative Test is the reliable fallback.
       Whenever the Second Derivative Test is inconclusive or
       inapplicable, use the First Derivative Test. It always
       classifies (given f continuous at c and the sign of f' is
       testable on both sides).

The connection to the rest of calculus:

  The chain of implications is:

    Differentiation  →  f' computable.
    Stationary points  →  f'(c) = 0; candidates for extrema.
    Second derivative  →  f''(c); concavity at c.
    Second Derivative Test  →  classify the stationary points as max,
                               min, or inconclusive.
    First Derivative Test  →  fallback for inconclusive cases.
    Curve sketching  →  integrate extrema, concavity, and inflection
                        points into a complete picture.
    Optimization  →  classify the critical points of the objective.

  The topic connects to:

    • Concavity: the second derivative measures concavity, and the
      test uses concavity at the critical point to classify it.

    • First Derivative Test: the more general classification tool;
      the Second Derivative Test is often faster when it applies.

    • Points of Inflection: where concavity changes; the Second
      Derivative Test is inconclusive at some inflection points
      (e.g., f(x) = x³ at 0).

    • Relative Maximum and Minimum: the test classifies relative
      extrema at stationary points.

    • Curve sketching: the test is embedded in the curve analysis
      (classifying extrema and revealing concavity simultaneously).

    • Optimization: the test is the standard quick check for whether
      a critical point of an objective function is a maximum or
      minimum.

  The single most important formula:
    f'(c) = 0 and f''(c) > 0  ⇒  LOCAL MINIMUM.
    f'(c) = 0 and f''(c) < 0  ⇒  LOCAL MAXIMUM.
    f'(c) = 0 and f''(c) = 0  ⇒  INCONCLUSIVE (use First Derivative Test).

  The single most important discipline:
    Find f'(x), solve f'(x) = 0, compute f''(x), evaluate f''(c) at
    each critical point, and classify. When f''(c) = 0 or f'(c) DNE,
    switch to the First Derivative Test. Do not confuse "inconclusive"
    with "neither." Do not apply the test without first checking
    f'(c) = 0. Every Second Derivative Test problem reduces to this
    sequence, and every common error is a failure to follow it.
  `,
  examples: [
    "f(x) = x² − 4x + 3: f'(x) = 2x − 4, critical x = 2; f''(x) = 2 > 0 ⇒ local minimum at (2, −1)",
    "f(x) = −x² + 4x + 1: f'(x) = −2x + 4, critical x = 2; f''(x) = −2 < 0 ⇒ local maximum at (2, 5)",
    "f(x) = x⁴: f'(x) = 4x³, critical x = 0; f''(x) = 12x², f''(0) = 0 ⇒ INCONCLUSIVE; First Derivative Test: f' < 0 on (−∞, 0), f' > 0 on (0, ∞) ⇒ local minimum at (0, 0)",
    "f(x) = −x⁴: f'(x) = −4x³, critical x = 0; f''(x) = −12x², f''(0) = 0 ⇒ INCONCLUSIVE; First Derivative Test: f' > 0 on (−∞, 0), f' < 0 on (0, ∞) ⇒ local maximum at (0, 0)",
    "f(x) = x³: f'(x) = 3x², critical x = 0; f''(x) = 6x, f''(0) = 0 ⇒ INCONCLUSIVE; First Derivative Test: f' > 0 on both sides ⇒ NEITHER (inflection point at (0, 0))",
    "f(x) = x³ − 3x² − 9x + 5: f'(x) = 3(x − 3)(x + 1), critical x = −1, 3; f''(x) = 6x − 6; f''(−1) = −12 < 0 ⇒ local max (−1, 10); f''(3) = 12 > 0 ⇒ local min (3, −22)",
    "f(x) = |x|: f'(x) DNE at x = 0 ⇒ Second Derivative Test does NOT apply; First Derivative Test: f' − → + ⇒ local minimum at (0, 0)",
    "f(x) = x^(4/3): f'(x) = (4/3)x^(1/3), critical x = 0 (f'(0) = 0); f''(x) = (4/9)x^(−2/3), f''(0) DNE ⇒ Second Derivative Test does not apply; First Derivative Test: f' − → + ⇒ local min (0, 0)",
    "f(x) = x³ + x: f'(x) = 3x² + 1 > 0 everywhere; no critical numbers; no extrema; Second Derivative Test not applicable",
    "f(x) = e^x: f'(x) = e^x > 0; no critical numbers; no extrema",
    "f(x) = e^(−x²): f'(x) = −2x e^(−x²), critical x = 0; f''(x) = (4x² − 2) e^(−x²), f''(0) = −2 < 0 ⇒ local maximum at (0, 1)",
    "f(x) = ln x: f'(x) = 1/x > 0 on (0, ∞); no critical numbers; no extrema",
    "The procedure: f'(x) → solve f'(x) = 0 → f''(x) → f''(c) → classify → compute f(c) → report (c, f(c))",
    "The memory rule: positive second derivative = bowl = minimum; negative second derivative = cap = maximum; zero second derivative = inconclusive",
    "The three cases: f''(c) > 0 ⇒ min; f''(c) < 0 ⇒ max; f''(c) = 0 ⇒ inconclusive",
    "The preconditions: f'(c) = 0 (stationary point) AND f''(c) exists. If either fails, the test does not apply",
    "The limitation at corners: f'(c) DNE ⇒ Second Derivative Test cannot be used; use First Derivative Test (e.g., |x| at 0, x^(4/3) at 0)",
    "The limitation at f''(c) = 0: inconclusive; three possibilities (min, max, neither) distinguished by First Derivative Test",
    "Three canonical inconclusive examples: x⁴ at 0 (actually min); −x⁴ at 0 (actually max); x³ at 0 (actually neither)",
    "The comparison: Second Derivative Test is faster when it applies; First Derivative Test is more general (handles f' DNE and f'' = 0)",
    "The consistency check: when both tests apply, they must agree if not, check the arithmetic",
    "In curve sketching: the Second Derivative Test classifies stationary points AND reveals concavity the f'' computation serves both purposes",
    "In optimization: the Second Derivative Test quickly confirms whether a critical point is a max (f'' < 0) or min (f'' > 0); must still check endpoints for absolute extrema",
    "Common error: assuming f''(c) = 0 means 'neither' it means inconclusive; the point could be a min, max, or neither",
    "Common error: applying the test without first finding f'(c) = 0 the test requires a stationary point",
    "Common error: reversing the signs f''(c) > 0 is MINIMUM (not maximum)",
    "Common error: applying the test at f'(c) DNE (corner, cusp) the test requires f'(c) = 0",
    "Common error: forgetting the y-coordinate the extremum is the point (c, f(c))",
    "Common error: assuming the test handles all critical points it does not handle f'(c) DNE or f''(c) = 0",
    "Common error: applying the test to find absolute extrema the test finds LOCAL extrema; use closed-interval method for absolute",
    "The Big Idea: the Second Derivative Test classifies stationary points by concavity (f''(c) > 0 = min, f''(c) < 0 = max, f''(c) = 0 = inconclusive); it is fast when it applies, but must be complemented by the First Derivative Test for corners and inconclusive cases",
  ],
};

export default topic;