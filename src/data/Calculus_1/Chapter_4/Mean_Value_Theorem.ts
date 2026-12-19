// filename: mean-value-theorem.ts

const topic = {
  id: "mean-value-theorem",
  title: "Mean Value Theorem (MVT)",
  summary:
    "A fundamental theorem of differential calculus stating that if a function f is continuous on the closed interval [a, b] and differentiable on the open interval (a, b), then there exists at least one interior point c ∈ (a, b) such that f'(c) = (f(b) − f(a))/(b − a). In words: the instantaneous rate of change equals the average rate of change at some interior point. Geometrically, the tangent line at c is parallel to the secant line through the endpoints. The theorem connects local behaviour (the derivative at a point) to global behaviour (the average slope over the interval), and it is the backbone of Rolle's Theorem, the Fundamental Theorem of Calculus, Taylor's Theorem, and every error bound in numerical analysis. This treatment develops the formal statement, the two hypotheses (continuity and differentiability) and why each is necessary, the geometric and motion interpretations, the relationship to Rolle's Theorem, a full catalogue of worked examples (polynomial, rational, trigonometric, radical), the failure modes when the hypotheses break, the systematic solution procedure, the common mistakes, and the role of the theorem as a bridge between average and instantaneous rates of change.",
  details: `
The Mean Value Theorem (MVT) is the central structural theorem of differential calculus. It converts local information (the derivative at a point) into global information (the average slope over an interval) and vice versa. Every major result that connects a function to its derivative the First Derivative Test, the Fundamental Theorem of Calculus, Taylor's Theorem, l'Hôpital's Rule, error bounds in numerical integration ultimately relies on it.

The one-sentence idea:

  If a function is continuous on a closed interval and differentiable on the
  open interval, then at some interior point the instantaneous rate of change
  equals the average rate of change over the entire interval.

The one-formula summary:

  MVT:  f'(c) = (f(b) − f(a)) / (b − a)   for some  c ∈ (a, b).

  Conditions:  f continuous on [a, b]  AND  f differentiable on (a, b).

  Rolle's Theorem (special case when f(a) = f(b)):
    f'(c) = 0   for some  c ∈ (a, b).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Mean Value Theorem establishes a precise relationship between two rates of change that at first seem unrelated:

  • The AVERAGE rate of change over [a, b]: the slope of the secant line,
    which measures the overall trend of the function between the endpoints.

  • The INSTANTANEOUS rate of change at a point c: the slope of the tangent
    line, which measures the function's local behaviour at that specific point.

The theorem says these two rates coincide at least once somewhere strictly inside the interval. The secant slope is a single number computed from just two values f(a) and f(b); the derivative f'(c) varies with c. The theorem guarantees that no matter how the function wiggles between the endpoints, it cannot avoid matching the secant slope at some interior point.

Why this is surprising and powerful:

  • The average rate is a global quantity it uses only the endpoints.
  • The instantaneous rate is a local quantity it uses the derivative at
    one point.
  • The theorem asserts a precise equality between a global and a local
    quantity. This is the mechanism that lets us infer local behaviour from
    endpoint data, and vice versa.

The motion intuition:

  Suppose you drive 120 km in 2 hours. Your average speed is 60 km/h. The MVT
  guarantees that at some instant during the trip your speedometer read exactly
  60 km/h. You may have driven faster or slower at every other instant, but at
  least once your instantaneous speed matched your average speed.

This is not a coincidence of the example it is forced. If your instantaneous speed were never exactly 60, it would have to be strictly above 60 at every instant or strictly below 60 at every instant (by continuity of the speed function, assuming your position is differentiable). But then your average would also be strictly above or strictly below 60, contradicting the given average. The theorem is the formal statement of this intuition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FORMAL STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MEAN VALUE THEOREM:

    Suppose f is a function satisfying:

      (1) f is continuous on the closed interval [a, b], AND
      (2) f is differentiable on the open interval (a, b).

    Then there exists at least one point c in the open interval (a, b) such that:

      f'(c) = (f(b) − f(a)) / (b − a).

Structural points:

  • The conclusion is EXISTENTIAL: it asserts the existence of at least one
    such c, not the uniqueness of c. There may be exactly one, several, or
    infinitely many points where the tangent slope equals the secant slope.

  • The location is STRICTLY interior: c ∈ (a, b), never c = a or c = b.
    The derivative at the endpoints is not even required to exist.

  • The equality is an EQUATION: it says the number f'(c) equals the specific
    number (f(b) − f(a))/(b − a). In problems, this becomes an algebraic
    equation to solve for c.

  • The conditions are HYPOTHESES, not conclusions: both continuity on [a, b]
    and differentiability on (a, b) must be verified before the theorem
    applies.

  • The theorem is an EXISTENCE theorem, not an algorithm. It tells you c
    exists; finding it requires solving the equation.

The analogy with the Extreme Value Theorem:

  The EVT says extrema exist on closed intervals; the MVT says a point with
  f'(c) = average slope exists. Both are existence theorems that justify the
  next step in an algorithm (EVT → closed-interval method; MVT → the tool
  for proving inequalities, error bounds, and the Fundamental Theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE TWO CONDITIONS AND WHY EACH IS NECESSARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the MVT to apply, the function must satisfy two conditions. Each is necessary: removing either one allows the conclusion to fail.

  CONDITION 1: CONTINUITY ON [a, b].

    The function must be unbroken on the entire closed interval. No holes,
    no jumps, no vertical asymptotes, no removable discontinuities.

    Why this is needed: the theorem invokes the function values f(a) and f(b)
    at the endpoints, so f must be defined there. More fundamentally, the
    proof of the MVT (via Rolle's Theorem) requires the EVT, which requires
    continuity on the closed interval. Without continuity, the function can
    "jump over" the secant slope without ever matching it.

  CONDITION 2: DIFFERENTIABILITY ON (a, b).

    The function must have a derivative at every interior point. No corners,
    no cusps, no vertical tangents inside the interval.

    Why this is needed: the conclusion is f'(c) = secant slope, which requires
    f'(c) to exist. If the function has a sharp corner inside the interval,
    the derivative may not exist anywhere the secant slope is "crossed,"
    and the conclusion can fail.

  WHY [a, b] FOR CONTINUITY BUT (a, b) FOR DIFFERENTIABILITY:

    At the endpoints a and b, the derivative is one-sided (or undefined) we
    only need f to be defined and continuous there so that f(a) and f(b) exist
    and the EVT can be applied. Inside the interval, we need a genuine
    two-sided derivative so that f'(c) is well-defined.

  FAILURE MODE 1: CONTINUITY FAILS.

    f(x) = 1/x on [−1, 1]: undefined at x = 0, so not continuous on [−1, 1].
    There is no c with f'(c) = (f(1) − f(−1))/(1 − (−1)) = (1 − (−1))/2 = 1.
    Indeed, f'(x) = −1/x² is always negative, so f'(c) = 1 is impossible.

  FAILURE MODE 2: DIFFERENTIABILITY FAILS.

    f(x) = |x| on [−1, 1]: continuous but has a corner at x = 0, so not
    differentiable on (−1, 1). The average slope is (f(1) − f(−1))/(1 − (−1))
    = (1 − 1)/2 = 0, but f'(x) = ±1 everywhere it exists, never 0. No c with
    f'(c) = 0 exists.

  FAILURE MODE 3: BOTH FAIL (but differentiability is the essential culprit).

    f(x) = x^(2/3) on [−1, 1]: continuous everywhere, has a cusp at x = 0
    (vertical tangent), so not differentiable at 0. The average slope is 0,
    but f'(x) = (2/3)x^(−1/3) is never zero. No c with f'(c) = 0 exists.

The lesson: check both conditions before applying the theorem. If either fails, the theorem cannot be invoked, and the conclusion may be false.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE GEOMETRIC INTERPRETATION SECANT AND TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT has a clean geometric statement that is often easier to remember than the algebraic formula.

  THE SECANT LINE:

    The line connecting the two endpoints of the graph:
      (a, f(a))  and  (b, f(b)).

    Its slope is (f(b) − f(a))/(b − a).
    This is the AVERAGE SLOPE of f over [a, b].

  THE TANGENT LINE:

    The line touching the graph at a point c, with slope f'(c).
    This is the INSTANTANEOUS SLOPE at c.

  THE MVT, GEOMETRICALLY:

    There exists a point c ∈ (a, b) at which the tangent line is PARALLEL to
    the secant line through the endpoints:

      Tangent slope at c  =  Secant slope through (a, f(a)) and (b, f(b)).

      f'(c)  =  (f(b) − f(a))/(b − a).

This geometric reading has several advantages:

  • It is visual. Given the graph and the secant line, you can "see" that the
    tangent must become parallel to the secant somewhere the curve has to
    bend to close the gap.

  • It explains why the theorem is plausible. If the curve starts below the
    secant and ends on it, its slope at the start is "too shallow" and at the
    end "too steep" (or vice versa), so by continuity of the derivative the
    slope must pass through the secant value.

  • It directly gives a test: if you can find c where f'(c) = secant slope,
    you have verified the MVT for that function; if you cannot, either the
    function violates a hypothesis or your algebra is wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FORMULA AND WHAT IT SAYS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT is encapsulated in a single equation:

  f'(c) = (f(b) − f(a))/(b − a),   where  a < c < b.

Reading the equation:

  • The RIGHT side is a number, fully determined by the four values a, b,
    f(a), f(b). Compute it once; it is the target value.

  • The LEFT side is a function of c, obtained by differentiating f and
    evaluating at the unknown point c.

  • The equation says: "find all c in (a, b) for which the derivative equals
    the target." This is a standard algebraic/trigonometric/exponential
    equation to solve.

Why the theorem is useful even before solving:

  • It guarantees a solution exists (so the algebra is not in vain).

  • It lets you assert properties of the derivative: if the average slope is
    positive, there must be a point where f' > 0; if the average slope is
    zero, there must be a point where f' = 0 (Rolle).

  • It provides a bridge in proofs: many results use "by the MVT, there
    exists c such that f'(c) = (f(b) − f(a))/(b − a)" as an intermediate step.

The formula in words:

  Instantaneous rate at some interior point  =  Average rate over the interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE POINT c EXISTENCE, LOCATION, UNIQUENESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three separate questions must be distinguished about c:

  EXISTENCE (guaranteed by the theorem):

    The theorem guarantees AT LEAST ONE c exists, provided the hypotheses
    hold. You do not have to prove existence it is the content of the MVT.

  LOCATION (strictly interior):

    c satisfies a < c < b. It cannot be an endpoint. This is because:

      • The derivative at the endpoints is not required to exist, so the
        conclusion f'(c) = secant slope would not even be well-defined there.

      • The theorem needs a two-sided neighbourhood to make sense of the
        "instantaneous" rate; endpoints have only one-sided behaviour.

    When solving, always verify your c satisfies a < c < b. If it doesn't,
    you've either made an algebra error or misidentified the interval.

  UNIQUENESS (not guaranteed):

    The theorem says "there exists at least one c." It does NOT say c is
    unique. There may be one, several, or infinitely many.

    Examples:
      • f(x) = x² on [1, 3]: secant slope 4; f'(x) = 2x; c = 2 (unique).
      • f(x) = sin x on [0, 2π]: secant slope 0; f'(x) = cos x = 0 at
        x = π/2 and 3π/2 (two values of c).
      • f(x) = constant on [a, b]: secant slope 0; f'(x) = 0 everywhere
        (infinitely many c).

  In a problem asking "find all values of c," you must report every solution
  of f'(c) = secant slope that lies in (a, b).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. AVERAGE RATE VS. INSTANTANEOUS RATE THE CORE DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT is about the relationship between two fundamentally different rates of change.

  AVERAGE RATE OF CHANGE over [a, b]:

    (f(b) − f(a))/(b − a).

    • A global, endpoint-based number.
    • One value per interval.
    • Computable without any calculus (just function values).
    • Interpreted as the slope of the secant line.

  INSTANTANEOUS RATE OF CHANGE at c:

    f'(c).

    • A local, point-based number.
    • Varies from point to point.
    • Requires differentiation.
    • Interpreted as the slope of the tangent line.

  THE MVT'S CLAIM:

    These two rates coincide at some interior point:
      f'(c) = (f(b) − f(a))/(b − a).

  WHY THIS MATTERS:

    Without the MVT, the average rate and the instantaneous rate appear
    unrelated one is a global average, the other a local derivative.
    The theorem says they must agree somewhere. This is the bridge that
    connects differentiation to accumulation, and it is the reason the
    Fundamental Theorem of Calculus can be proved at all.

  AN IMPORTANT MISCONCEPTION:

    "The MVT says the function is linear between a and b." FALSE.
    The MVT says only that ONE tangent is parallel to the secant. The
    function may be wildly non-linear; the tangent-parallel point is just
    the instant where the local slope happens to match the average.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ROLLE'S THEOREM THE SPECIAL CASE f(a) = f(b)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rolle's Theorem is the MVT applied when the two endpoint values are equal.

  ROLLE'S THEOREM:

    Suppose f is continuous on [a, b], differentiable on (a, b), and
    f(a) = f(b). Then there exists at least one c ∈ (a, b) such that
    f'(c) = 0.

  DERIVATION FROM MVT:

    The MVT gives f'(c) = (f(b) − f(a))/(b − a). If f(a) = f(b), then
    f(b) − f(a) = 0, so:

      f'(c) = 0/(b − a) = 0.

  GEOMETRIC MEANING:

    If the graph starts and ends at the same height, there must be a point
    inside where the tangent is horizontal. Intuitively: to return to the
    starting height, the function must "turn around" and at the turn, the
    derivative is zero (if it exists).

  EXAMPLES:

    • f(x) = x² on [−1, 1]: f(−1) = f(1) = 1; f'(x) = 2x = 0 at x = 0.
    • f(x) = sin x on [0, π]: f(0) = f(π) = 0; f'(x) = cos x = 0 at x = π/2.
    • f(x) = x³ − x on [−1, 1]: f(−1) = f(1) = 0; f'(x) = 3x² − 1 = 0
      at x = ±1/√3 (two values of c).

  WHY ROLLE IS USUALLY PROVED FIRST:

    The standard proof of the MVT constructs an auxiliary function that
    "tilts" f so that the endpoints become equal, then applies Rolle to
    the auxiliary function. So Rolle is logically prior to MVT but MVT
    subsumes Rolle as the f(a) = f(b) case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 1 f(x) = x² ON [1, 3]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the canonical MVT example a polynomial on a small interval.

  STEP 1: Verify continuity.
    f(x) = x² is a polynomial, hence continuous everywhere.
    In particular, it is continuous on [1, 3]. ✓

  STEP 2: Verify differentiability.
    A polynomial is differentiable everywhere, so f is differentiable
    on (1, 3). ✓

    Both hypotheses hold, so the MVT applies.

  STEP 3: Compute the average rate of change.
    f(3) = 9, f(1) = 1.
    (f(3) − f(1))/(3 − 1) = (9 − 1)/2 = 8/2 = 4.

    So the MVT guarantees some c ∈ (1, 3) with f'(c) = 4.

  STEP 4: Differentiate.
    f'(x) = 2x.

  STEP 5: Set f'(c) equal to the average slope and solve.
    2c = 4  ⇒  c = 2.

  STEP 6: Verify c ∈ (1, 3).
    1 < 2 < 3. ✓

  STEP 7: Interpret.
    At x = 2, the tangent slope f'(2) = 4 equals the secant slope over [1, 3].
    The tangent line at (2, 4) is parallel to the secant through (1, 1) and (3, 9).

  STRUCTURAL NOTE: For a quadratic, the MVT point c is always the midpoint of the interval. (For f(x) = x² on [a, b], c = (a + b)/2.) This is a special property of quadratics, not of the MVT in general.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE 2 f(x) = x³ ON [1, 2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This example shows c can be irrational and not the midpoint.

  STEP 1: Verify continuity and differentiability.
    f(x) = x³ is a polynomial: continuous on [1, 2], differentiable on (1, 2). ✓

  STEP 2: Compute the average slope.
    f(2) = 8, f(1) = 1.
    (8 − 1)/(2 − 1) = 7/1 = 7.

  STEP 3: Differentiate.
    f'(x) = 3x².

  STEP 4: Set f'(c) = 7.
    3c² = 7  ⇒  c² = 7/3  ⇒  c = √(7/3)  or  c = −√(7/3).

  STEP 5: Filter to c ∈ (1, 2).
    −√(7/3) ≈ −1.528 is outside the interval; reject it.
    √(7/3) ≈ 1.5275, which satisfies 1 < 1.5275 < 2. ✓

  STEP 6: Interpret.
    The MVT point is c ≈ 1.528. This is NOT the midpoint 1.5 the MVT does
    not assert c is the midpoint; it only asserts c exists.

  STRUCTURAL NOTES:

    • The square-root produced two candidate values, only one of which lies
      in the interval. Always filter.
    • The result is irrational. There is no requirement that c be "nice."
    • Unlike the quadratic case, c is not the midpoint.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE 3 f(x) = x² + 2x ON [0, 4]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the "complete exam-style" example every step shown.

  STEP 1: Continuity.
    f is a polynomial, hence continuous on [0, 4]. ✓

  STEP 2: Differentiability.
    Polynomial ⇒ differentiable on (0, 4). ✓
    So the MVT applies.

  STEP 3: Average slope.
    f(4) = 16 + 8 = 24.
    f(0) = 0 + 0 = 0.
    (24 − 0)/(4 − 0) = 24/4 = 6.

  STEP 4: Derivative.
    f'(x) = 2x + 2.

  STEP 5: Solve f'(c) = 6.
    2c + 2 = 6  ⇒  2c = 4  ⇒  c = 2.

  STEP 6: Check c ∈ (0, 4).
    0 < 2 < 4. ✓

  STEP 7: Interpret.
    At x = 2, f'(2) = 6 = the average slope over [0, 4]. The tangent at
    (2, 8) is parallel to the secant through (0, 0) and (4, 24).

  STRUCTURAL NOTE: The function f(x) = x² + 2x is still quadratic, so the MVT
  point c = (0 + 4)/2 = 2 is again the midpoint. This confirms the quadratic
  pattern without proving it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE 4 f(x) = √x ON [1, 9]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A radical example where the MVT point is not the midpoint.

  STEP 1: Continuity.
    f(x) = √x is continuous on its domain [0, ∞), hence on [1, 9]. ✓

  STEP 2: Differentiability.
    f'(x) = 1/(2√x), defined for x > 0, hence on (1, 9). ✓

  STEP 3: Average slope.
    f(9) = 3, f(1) = 1.
    (3 − 1)/(9 − 1) = 2/8 = 1/4.

  STEP 4: Solve f'(c) = 1/4.
    1/(2√c) = 1/4  ⇒  2√c = 4  ⇒  √c = 2  ⇒  c = 4.

  STEP 5: Check.
    1 < 4 < 9. ✓

  STEP 6: Interpret.
    At x = 4, the tangent to y = √x has slope 1/4, matching the secant slope
    over [1, 9].

  STRUCTURAL NOTE: c = 4 is not the midpoint (midpoint would be 5). The MVT
  guarantees a point, not a specific one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE 5 f(x) = sin x ON [0, π/2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric example with a non-midpoint solution.

  STEP 1: Continuity.
    sin x is continuous everywhere. ✓

  STEP 2: Differentiability.
    sin x is differentiable everywhere, with derivative cos x. ✓

  STEP 3: Average slope.
    f(π/2) = 1, f(0) = 0.
    (1 − 0)/(π/2 − 0) = 1/(π/2) = 2/π.

  STEP 4: Solve f'(c) = 2/π.
    cos c = 2/π ≈ 0.6366  ⇒  c = arccos(2/π) ≈ 0.8807.

  STEP 5: Check.
    0 < 0.8807 < π/2 ≈ 1.5708. ✓

  STEP 6: Interpret.
    At c ≈ 0.8807, the tangent to sin x has slope 2/π ≈ 0.6366, matching
    the secant slope over [0, π/2].

  STRUCTURAL NOTE: The trigonometric equation cos c = 2/π has multiple solutions in general, but only one lies in [0, π/2] the restricted interval ensures uniqueness here.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 6 f(x) = x + 4/x ON [1, 4]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rational example where only one of two critical roots is interior.

  STEP 1: Continuity.
    f(x) = x + 4/x is undefined at x = 0. Since 0 ∉ [1, 4], f is continuous
    on [1, 4]. ✓

  STEP 2: Differentiability.
    f'(x) = 1 − 4/x² is defined for all x ≠ 0, hence on (1, 4). ✓

  STEP 3: Average slope.
    f(4) = 4 + 1 = 5.
    f(1) = 1 + 4 = 5.
    (5 − 5)/(4 − 1) = 0.

  Since the average slope is 0, we expect f'(c) = 0 this is effectively Rolle.

  STEP 4: Solve f'(c) = 0.
    1 − 4/c² = 0  ⇒  c² = 4  ⇒  c = 2  or  c = −2.

  STEP 5: Filter to c ∈ (1, 4).
    Only c = 2 is in (1, 4). ✓ (c = −2 is outside.)

  STEP 6: Interpret.
    At x = 2, f'(2) = 1 − 1 = 0, matching the average slope 0. Note f(1) = f(4)
    = 5, so this is a Rolle's Theorem situation: the endpoints have equal
    values, and the tangent is horizontal at the interior point.

  STRUCTURAL NOTE: The function x + 4/x has a local minimum at x = 2 (by
  AM-GM, x + 4/x ≥ 4 for x > 0). The MVT "finds" this minimum because the
  average slope over the symmetric-in-value interval [1, 4] is 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WHEN THE MVT DOES NOT APPLY THREE CANONICAL FAILURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

It is just as important to recognize when the MVT fails as when it applies.

  FAILURE 1 CONTINUITY FAILS: f(x) = 1/x on [−1, 1].

    • f is undefined at x = 0, so not continuous on [−1, 1].
    • Average slope: (f(1) − f(−1))/(1 − (−1)) = (1 − (−1))/2 = 1.
    • f'(x) = −1/x² < 0 for all x ≠ 0.
    • Since f'(c) is always negative, it can never equal the positive average
      slope 1.
    • No such c exists. The MVT is silent (and the conclusion is false).

    WHAT GOES WRONG: The function "jumps from −∞ to +∞" at x = 0, so it can
    cross the secant slope without ever equaling it.

  FAILURE 2 DIFFERENTIABILITY FAILS: f(x) = |x| on [−1, 1].

    • f is continuous on [−1, 1]. ✓
    • f is not differentiable at x = 0 (corner). ✗
    • Average slope: (f(1) − f(−1))/(1 − (−1)) = (1 − 1)/2 = 0.
    • f'(x) = +1 for x > 0, −1 for x < 0; undefined at 0.
    • f'(c) is ±1 everywhere it exists, never 0.
    • No c with f'(c) = 0 exists.

    WHAT GOES WRONG: The corner "hides" the point where the tangent would need
    to be horizontal the derivative simply doesn't exist there.

  FAILURE 3 BOTH FAIL: f(x) = x^(2/3) on [−1, 1].

    • f is continuous everywhere. ✓
    • f is not differentiable at x = 0 (cusp, vertical tangent). ✗
    • Average slope: (1 − 1)/(1 − (−1)) = 0.
    • f'(x) = (2/3)x^(−1/3) ≠ 0 for all x ≠ 0; undefined at 0.
    • No c with f'(c) = 0 exists.

    WHAT GOES WRONG: Same as |x| the non-differentiable point is exactly
    where the tangent would have been horizontal.

  THE LESSON:

    Check both hypotheses explicitly. If either fails, the MVT does not apply,
    and the conclusion may not hold. This is not a technicality these
    examples show the conclusion genuinely fails when a hypothesis fails.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE MOTION INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT becomes most intuitive when interpreted as a statement about motion.

  THE SETUP:

    Let s(t) be the position of a moving object at time t.
    Assume s is continuous on [t₁, t₂] and differentiable on (t₁, t₂).

  THE AVERAGE VELOCITY:

    (s(t₂) − s(t₁))/(t₂ − t₁)  =  total displacement / total time.

  THE INSTANTANEOUS VELOCITY:

    s'(t) = v(t).

  THE MVT'S CONCLUSION:

    There is at least one instant c ∈ (t₁, t₂) at which:

      v(c) = s'(c) = (s(t₂) − s(t₁))/(t₂ − t₁) = average velocity.

  IN WORDS:

    At some instant during any trip, the speedometer reads exactly the
    average speed for the whole trip.

  EXAMPLE:

    You drive 150 km in 2 hours. Average speed = 75 km/h.
    The MVT guarantees that at some instant your speedometer read exactly
    75 km/h. You may have driven 90 km/h on the highway and 40 km/h in town,
    but somewhere in between, you hit 75 exactly.

  WHY THE THEOREM IS "OBVIOUS" IN THIS CONTEXT:

    If your speed were always above 75, your average would be above 75.
    If your speed were always below 75, your average would be below 75.
    Since your average is exactly 75, your speed must pass through 75 at
    some instant (assuming the speed function is continuous, which follows
    from differentiability of position).

  THE CONTRAST WITH DISCONTINUOUS MOTION:

    If you teleport (a discontinuity in position), the MVT can fail you
    can go from 0 km/h to 200 km/h instantaneously without ever having
    speed 75. This is precisely the continuity hypothesis at work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WHY THE THEOREM IS TRUE PROOF VIA ROLLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard proof of the MVT reduces it to Rolle's Theorem by "tilting" the function so the endpoints become equal.

  THE AUXILIARY FUNCTION:

    Define:

      g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)] · (x − a).

    Interpretation: g(x) is the vertical distance between f(x) and the secant
    line through (a, f(a)) and (b, f(b)).

  PROPERTIES OF g:

    • g(a) = f(a) − f(a) − 0 = 0.
    • g(b) = f(b) − f(a) − [(f(b) − f(a))/(b − a)] · (b − a)
             = f(b) − f(a) − (f(b) − f(a)) = 0.
    • g is continuous on [a, b] (it's f minus a linear function).
    • g is differentiable on (a, b), with

        g'(x) = f'(x) − (f(b) − f(a))/(b − a).

  APPLYING ROLLE TO g:

    Since g(a) = g(b) = 0 and g satisfies the hypotheses of Rolle's Theorem,
    there exists c ∈ (a, b) with g'(c) = 0:

      f'(c) − (f(b) − f(a))/(b − a) = 0.

    Therefore:

      f'(c) = (f(b) − f(a))/(b − a).

  This is exactly the MVT.

  WHY THIS PROOF MATTERS:

    • It shows the MVT follows from Rolle, which follows from the EVT, which
      follows from continuity on a closed interval.
    • It explains why the hypotheses of the MVT are exactly the hypotheses
      needed for Rolle: continuity on [a, b], differentiability on (a, b),
      and equal endpoint values (which g has by construction).

  THE LOGICAL CHAIN:

    Continuity on [a, b] + EVT  →  Rolle's Theorem  →  MVT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. EXTENSIONS OF THE MVT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT is the seed of several more general theorems.

  CAUCHY'S MEAN VALUE THEOREM:

    For f and g continuous on [a, b] and differentiable on (a, b), with
    g'(x) ≠ 0 on (a, b), there exists c ∈ (a, b) such that:

      f'(c)/g'(c) = (f(b) − f(a))/(g(b) − g(a)).

    The ordinary MVT is the special case g(x) = x.

    Cauchy's MVT is the key step in proving l'Hôpital's Rule.

  TAYLOR'S THEOREM:

    Taylor's Theorem expresses a function as a polynomial plus an error term
    (the remainder). The remainder is often expressed using the MVT (or
    Cauchy's MVT). The Lagrange remainder formula is:

      R_n(x) = f^(n+1)(c) · (x − a)^(n+1)/(n + 1)!

    for some c between a and x. The MVT is the n = 0 case.

  THE FUNDAMENTAL THEOREM OF CALCULUS:

    The proof that ∫ₐᵇ f'(x) dx = f(b) − f(a) uses the MVT to show that the
    derivative of the accumulation function F(x) = ∫ₐˣ f(t) dt equals f(x).

  INEQUALITY PROOFS:

    If |f'(x)| ≤ M for all x in (a, b), the MVT gives:

      |f(b) − f(a)| = |f'(c)| · |b − a| ≤ M |b − a|.

    This is the standard "MVT bound" used in error analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. APPLICATIONS OF THE MVT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The MVT is not an isolated curiosity it is the engine behind many results.

  MOTION:

    Guarantees that instantaneous velocity equals average velocity at some
    instant. Used in physics to justify the connection between average and
    instantaneous quantities.

  PROVING IDENTITIES:

    To show f(x) = constant on an interval, it suffices to show f'(x) = 0
    everywhere (a corollary of the MVT). For example, to prove
    sin²x + cos²x = 1, differentiate: derivative is 0, so the function is
    constant; evaluate at one point.

  INEQUALITIES:

    MVT bounds: |f(b) − f(a)| ≤ M|b − a| when |f'| ≤ M. Used in numerical
    analysis and in proofs of convergence.

  L'HÔPITAL'S RULE:

    Cauchy's MVT (an extension of MVT) is the key ingredient in the proof
    of l'Hôpital's Rule for limits of the form 0/0 and ∞/∞.

  ERROR BOUNDS:

    Taylor's Theorem uses the MVT to give explicit error bounds for
    polynomial approximations.

  EXISTENCE OF ROOTS:

    If f(a) and f(b) have opposite signs and f is continuous on [a, b],
    the Intermediate Value Theorem (a cousin of the MVT) guarantees a root
    in (a, b). Combined with the MVT, this can be used to bound the root's
    location and count roots via the derivative.

  ECONOMICS:

    Relates average changes (e.g., average cost) to marginal changes (e.g.,
    marginal cost). The MVT guarantees that average and marginal values agree
    at some production level.

  ENGINEERING:

    Used to bound errors in numerical methods, to prove convergence of
    iterative schemes, and to establish stability criteria.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE SYSTEMATIC PROCEDURE FOR SOLVING MVT PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "verify the MVT and find c" problem follows the same seven-step procedure.

  STEP 1 CHECK CONTINUITY.
    Verify f is continuous on [a, b]. Polynomials, sin, cos, exponentials
    are continuous everywhere. Rational functions need the denominator to
    be nonzero on [a, b]. Radicals need the radicand to be nonnegative.

  STEP 2 CHECK DIFFERENTIABILITY.
    Verify f is differentiable on (a, b). Polynomials, sin, cos, exponentials
    are differentiable everywhere. Rational functions are differentiable
    where defined. Radicals √x are differentiable for x > 0. Absolute values
    are not differentiable at the corner.

  STEP 3 COMPUTE THE AVERAGE SLOPE.
    Calculate (f(b) − f(a))/(b − a). Simplify to a single number.

  STEP 4 DIFFERENTIATE.
    Compute f'(x). Simplify.

  STEP 5 SET UP THE EQUATION.
    Write f'(c) = (f(b) − f(a))/(b − a). Substitute the expression for f'
    and the number from Step 3.

  STEP 6 SOLVE FOR c.
    Solve the equation. If multiple solutions arise (e.g., from a square
    root or a periodic function), filter to those in (a, b).

  STEP 7 INTERPRET.
    State that the value(s) of c are the points where the instantaneous
    rate equals the average rate. If the problem asks for the tangent line,
    compute it: y = f(c) + f'(c)(x − c).

  A NOTE ON PROBLEM VARIATIONS:

    • "Verify the MVT applies and find c": follow all seven steps.
    • "Does the MVT apply? If so, find c": steps 1–2 may reveal that it
      doesn't apply (e.g., 1/x on [−1, 1]); in that case, stop and explain.
    • "Show that there exists c such that...": you may not need to find c
      explicitly existence follows from the theorem once hypotheses are
      verified.
    • "Find all values of c": after Step 6, verify EVERY solution is in
      (a, b); discard those that are not.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Skipping the hypothesis check.
    The MVT does not apply unless BOTH continuity on [a, b] and
    differentiability on (a, b) are verified. Many students jump straight
    to f'(c) = average slope, which is only valid once the hypotheses hold.
    Always check first.

  MISTAKE 2: Reporting a c outside (a, b).
    The MVT guarantees c ∈ (a, b) strictly interior. If your solution gives
    c = a, c = b, or c outside the interval, discard it. If no solution lies
    in (a, b), you either made an algebra error or a hypothesis failed.

  MISTAKE 3: Confusing the MVT with Rolle's Theorem.
    Rolle requires f(a) = f(b) and concludes f'(c) = 0. The MVT does not
    require f(a) = f(b) and concludes f'(c) = average slope. Rolle is a
    special case of the MVT, not the other way around.

  MISTAKE 4: Assuming c is the midpoint.
    The MVT guarantees existence, not that c = (a + b)/2. For a quadratic,
    c does turn out to be the midpoint, but this is a special property of
    quadratics, not of the MVT.

  MISTAKE 5: Assuming c is unique.
    The MVT says "at least one c." There may be one, several, or infinitely
    many. For f(x) = sin x on [0, 2π], the MVT point is not unique: both
    π/2 and 3π/2 work for the secant slope 0.

  MISTAKE 6: Forgetting to filter multiple roots.
    When solving f'(c) = average slope produces more than one value (e.g.,
    c² = 4 gives c = ±2), you must keep only those in (a, b). Reporting both
    when one is outside the interval is wrong.

  MISTAKE 7: Miscomputing the average slope.
    The average slope is (f(b) − f(a))/(b − a), not f(b) − f(a) and not
    (f(b) + f(a))/(b + a). A common slip is forgetting to subtract or
    dividing incorrectly. Compute it separately and write it down.

  MISTAKE 8: Applying the MVT when a hypothesis fails.
    f(x) = 1/x on [−1, 1] is not continuous (undefined at 0). f(x) = |x|
    on [−1, 1] is not differentiable (corner at 0). In both cases, the MVT
    cannot be applied, and the conclusion may not hold.

  MISTAKE 9: Believing the MVT says f is linear on some subinterval.
    The MVT says one tangent is parallel to the secant. It does not say the
    function is linear anywhere. The function may be non-linear throughout.

  MISTAKE 10: Confusing the MVT with the Fundamental Theorem of Calculus.
    The FTC relates integrals and derivatives. The MVT relates average rates
    and instantaneous rates. They are related (the FTC is proved using the
    MVT) but distinct theorems.

  MISTAKE 11: Forgetting to interpret the result.
    A complete answer states what c means: "At x = c, the instantaneous
    rate of change equals the average rate over the interval." Just writing
    "c = 2" without interpretation is incomplete.

  MISTAKE 12: Using an inclusive interval for differentiability.
    The MVT requires differentiability on the OPEN interval (a, b), not the
    closed interval [a, b]. At endpoints, the derivative may not exist. This
    matters in problems where f is, e.g., √x on [0, 4]: f'(0) is undefined
    (infinite), but this is fine because the MVT only needs differentiability
    on (0, 4).

  MISTAKE 13: Misapplying the theorem to functions with vertical asymptotes.
    f(x) = tan x on [0, π] is not continuous (vertical asymptote at π/2),
    so the MVT fails. Always check that the function is continuous on the
    ENTIRE closed interval.

  MISTAKE 14: Assuming the MVT point is a local extremum.
    The MVT point is where f' equals the average slope not necessarily
    where f' = 0, and not necessarily an extremum. The tangent is parallel
    to the secant, nothing more.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THEOREM
    f continuous on [a, b] AND f differentiable on (a, b)
      ⇒ ∃ c ∈ (a, b) with f'(c) = (f(b) − f(a))/(b − a).

  THE FORMULA
    f'(c) = (f(b) − f(a))/(b − a),   a < c < b.

  THE INTERPRETATION
    Instantaneous rate at c  =  Average rate over [a, b].

  THE GEOMETRY
    Tangent line at c is parallel to the secant line through (a, f(a)) and (b, f(b)).

  THE HYPOTHESES
    (1) Continuity on the closed interval [a, b].
    (2) Differentiability on the open interval (a, b).
    Both are necessary; if either fails, the conclusion may fail.

  ROLLE'S THEOREM (special case)
    If additionally f(a) = f(b), then ∃ c ∈ (a, b) with f'(c) = 0.

  THE LOCATION OF c
    Strictly interior: a < c < b. Never an endpoint.

  THE NUMBER OF c
    At least one. May be one, several, or infinitely many. The theorem does
    not assert uniqueness.

  THE c IS NOT NECESSARILY THE MIDPOINT
    For quadratics c = (a + b)/2, but for other functions c can be any
    interior point. Do not assume c is the midpoint.

  FAILURE MODES
    Continuity fails:   f(x) = 1/x on [−1, 1] (undefined at 0).
    Differentiability fails: f(x) = |x| on [−1, 1] (corner at 0).
    Neither applies:    f(x) = x^(2/3) on [−1, 1] (cusp at 0).

  THE SOLUTION PROCEDURE
    1. Check continuity on [a, b].
    2. Check differentiability on (a, b).
    3. Compute average slope: (f(b) − f(a))/(b − a).
    4. Differentiate f'(x).
    5. Set f'(c) = average slope.
    6. Solve for c; keep only a < c < b.
    7. Interpret.

  THE MOTION INTERPRETATION
    At some instant, instantaneous velocity = average velocity.

  THE PROOF
    Construct g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)](x − a), apply Rolle
    to g.

  EXTENSIONS
    Cauchy's MVT:  f'(c)/g'(c) = (f(b) − f(a))/(g(b) − g(a)).
    Taylor's Theorem:  uses MVT for the remainder term.
    FTC:  proved using the MVT.
    L'Hôpital:  proved using Cauchy's MVT.

  KEY THEOREM LANDSCAPE
    EVT:    existence of extrema on [a, b].
    Rolle:  f(a) = f(b) ⇒ f'(c) = 0.
    MVT:    f'(c) = average slope.
    FTC:    ∫ₐᵇ f' = f(b) − f(a).

  COMMON ERRORS
    Skipping hypothesis check (the #1 error).
    Reporting c outside (a, b).
    Assuming c is unique.
    Assuming c is the midpoint.
    Confusing MVT with Rolle.
    Forgetting to filter multiple roots.
    Miscomputing the average slope.

  WORKED EXAMPLES (summary)
    f(x) = x² on [1, 3]:               avg slope 4;  f'(x) = 2x;    c = 2.
    f(x) = x³ on [1, 2]:               avg slope 7;  f'(x) = 3x²;   c = √(7/3) ≈ 1.528.
    f(x) = x² + 2x on [0, 4]:          avg slope 6;  f'(x) = 2x+2;  c = 2.
    f(x) = √x on [1, 9]:               avg slope 1/4; f'(x) = 1/(2√x); c = 4.
    f(x) = sin x on [0, π/2]:          avg slope 2/π; f'(x) = cos x; c = arccos(2/π) ≈ 0.881.
    f(x) = x + 4/x on [1, 4]:          avg slope 0;  f'(x) = 1 − 4/x²; c = 2.
    f(x) = 1/x on [−1, 1]:             MVT fails (not continuous at 0).
    f(x) = |x| on [−1, 1]:             MVT fails (not differentiable at 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The Mean Value Theorem is the bridge between the local and the global.
  It says that at some interior point, the derivative a purely local
  quantity must equal the average slope a purely global quantity.

The five operational truths:

  1. The hypotheses are part of the theorem.
       Continuity on [a, b] and differentiability on (a, b) are not formalities.
       They are what make the conclusion true. Check them every time. If either
       fails, the theorem cannot be invoked, and the conclusion may be false
       (as with 1/x or |x| on [−1, 1]).

  2. The point c is interior and not necessarily unique.
       It lies strictly between a and b, never at the endpoints. There may be
       one such point, several, or infinitely many. The theorem is an existence
       statement, not a uniqueness statement and it never claims c is the
       midpoint.

  3. The formula is an equation to be solved.
       f'(c) = (f(b) − f(a))/(b − a) is the setup for an algebraic or
       transcendental equation. Compute the right side once, differentiate the
       left side, set them equal, solve for c, and filter to (a, b).

  4. Rolle's Theorem is the special case f(a) = f(b).
       When the endpoints have equal values, the average slope is zero, so the
       MVT guarantees a horizontal tangent inside. Rolle is not a separate
       theorem it is the MVT with one extra condition.

  5. The theorem is the engine behind the rest of calculus.
       The Fundamental Theorem of Calculus, Taylor's Theorem, l'Hôpital's
       Rule, error bounds in numerical analysis, and the standard "if f' = 0
       then f is constant" result all rest on the MVT. It is the structural
       theorem that makes the derivative a useful global tool.

The connection to the rest of calculus:

  The chain of implications is:

    Continuity on [a, b] + EVT  →  Rolle's Theorem  →  Mean Value Theorem
    →  Fundamental Theorem of Calculus  →  Taylor's Theorem  →  error bounds
    →  l'Hôpital's Rule  →  everything else that compares a function to its
    derivative.

  The MVT is the pivotal link in this chain. Without it, the derivative would
  be a local curiosity. With it, the derivative becomes a global instrument
  the tool that lets us infer the behaviour of a function everywhere from its
  behaviour at a point.

  The single most important formula:
    f'(c) = (f(b) − f(a))/(b − a),   with a < c < b.

  The single most important discipline:
    Check the hypotheses, compute the average slope, differentiate, set equal,
    solve, filter to (a, b), interpret. Every MVT problem reduces to this
    sequence. The theorem guarantees the algebra will succeed; the student's
    job is to perform it correctly and interpret it honestly.
  `,
  examples: [
    "f(x) = x² on [1, 3]: f continuous and differentiable; avg slope (9−1)/(3−1) = 4; f'(x) = 2x; 2c = 4 → c = 2 ∈ (1, 3)",
    "f(x) = x³ on [1, 2]: avg slope (8−1)/(2−1) = 7; f'(x) = 3x²; 3c² = 7 → c = √(7/3) ≈ 1.528 ∈ (1, 2)",
    "f(x) = x² + 2x on [0, 4]: avg slope (24−0)/(4−0) = 6; f'(x) = 2x+2; 2c+2 = 6 → c = 2 ∈ (0, 4)",
    "f(x) = √x on [1, 9]: avg slope (3−1)/(9−1) = 1/4; f'(x) = 1/(2√x); 1/(2√c) = 1/4 → c = 4 ∈ (1, 9)",
    "f(x) = sin x on [0, π/2]: avg slope (1−0)/(π/2) = 2/π; f'(x) = cos x; cos c = 2/π → c = arccos(2/π) ≈ 0.881 ∈ (0, π/2)",
    "f(x) = x + 4/x on [1, 4]: f(1) = f(4) = 5, avg slope 0; f'(x) = 1 − 4/x²; 1 − 4/c² = 0 → c = 2 ∈ (1, 4) (Rolle case)",
    "f(x) = x³ − x on [−1, 1]: f(−1) = f(1) = 0 (Rolle); f'(x) = 3x² − 1; 3c² − 1 = 0 → c = ±1/√3, both in (−1, 1) (two MVT points)",
    "f(x) = sin x on [0, 2π]: f(0) = f(2π) = 0 (Rolle); f'(x) = cos x; cos c = 0 → c = π/2 or 3π/2 (two MVT points)",
    "f(x) = 1/x on [−1, 1]: NOT continuous at x = 0; MVT does not apply; no c with f'(c) = 1 exists (f'(x) < 0 everywhere)",
    "f(x) = |x| on [−1, 1]: continuous but NOT differentiable at x = 0 (corner); MVT does not apply; no c with f'(c) = 0 exists",
    "f(x) = x^(2/3) on [−1, 1]: continuous but NOT differentiable at x = 0 (cusp, vertical tangent); MVT does not apply",
    "f(x) = tan x on [0, π]: NOT continuous at x = π/2 (vertical asymptote); MVT does not apply",
    "Motion: drive 120 km in 2 h → average 60 km/h; MVT guarantees the speedometer read exactly 60 km/h at some instant",
    "Rolle as special case: f(a) = f(b) → average slope 0 → MVT gives f'(c) = 0 → horizontal tangent at some interior c",
    "Proof: define g(x) = f(x) − f(a) − [(f(b)−f(a))/(b−a)](x−a); g(a) = g(b) = 0; apply Rolle to g → g'(c) = 0 → f'(c) = secant slope",
    "Cauchy's MVT (extension): f'(c)/g'(c) = (f(b)−f(a))/(g(b)−g(a)); used to prove l'Hôpital's Rule",
    "Taylor's Theorem (extension): remainder R_n(x) = f^(n+1)(c)·(x−a)^(n+1)/(n+1)! the MVT is the n = 0 case",
    "Inequality bound via MVT: if |f'(x)| ≤ M on (a, b), then |f(b) − f(a)| ≤ M|b − a| used in error analysis",
    "Corollary: if f'(x) = 0 for all x in an interval, then f is constant on that interval (proof: MVT gives f(b) − f(a) = f'(c)(b − a) = 0)",
    "Corollary: if f'(x) = g'(x) for all x in an interval, then f − g is constant (proof: apply the previous corollary to f − g)",
    "Corollary: if f'(x) > 0 on an interval, then f is strictly increasing there (proof: for b > a, f(b) − f(a) = f'(c)(b − a) > 0)",
    "The solution procedure: check continuity → check differentiability → compute avg slope → differentiate → set equal → solve → filter to (a, b) → interpret",
    "Common error: reporting only 'c = 2' without interpretation a complete answer states that at x = 2, instantaneous rate = average rate over the interval",
    "Common error: skipping the hypothesis check for f(x) = 1/x on [−1, 1], the algebra gives no c, but this is because the MVT never applied in the first place",
    "Common error: keeping both roots when solving c² = k for f(x) = x³ on [1, 2], c = ±√(7/3), but only the positive root lies in (1, 2)",
    "Common error: assuming c = midpoint true for quadratics, false in general; for f(x) = x³ on [1, 2], c ≈ 1.528 ≠ 1.5",
    "Common error: applying the MVT to f(x) = |x| on [−1, 1] because it's 'continuous' continuity alone is not enough; differentiability is also required",
    "Rolle vs MVT: Rolle requires f(a) = f(b) and concludes f'(c) = 0; MVT does not require equal endpoints and concludes f'(c) = average slope; Rolle is the special case",
    "The Big Idea: the MVT converts local information (f'(c)) into global information (average slope over [a, b]), and is the engine behind FTC, Taylor, l'Hôpital, and all error bounds",
  ],
};

export default topic;