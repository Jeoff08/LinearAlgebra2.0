// filename: continuity-on-an-interval.ts

const topic = {
  id: "continuity-on-an-interval",
  title: "Continuity on an Interval A Calculus Perspective",
  summary:
    "A function is continuous on an interval if it is continuous at every point of that interval. For open intervals, this means two-sided continuity at each point. For closed intervals, it means two-sided continuity on the interior plus right-continuity at the left endpoint and left-continuity at the right endpoint. This treatment develops the definition, the endpoint conditions and why they use one-sided limits, the classification of discontinuities, the continuity of the standard function families, the composition theorem, the connections to the Intermediate Value Theorem and Extreme Value Theorem, and the systematic procedure for verifying continuity on any type of interval.",
  details: `
Continuity on an interval is the global version of the pointwise continuity idea. A function that is continuous at a single point has no break *at that point*. A function that is continuous on an interval has no break *anywhere on the interval* the graph can be drawn in one unbroken stroke from one endpoint to the other, without lifting the pencil or jumping.

The one-sentence idea:

  f is continuous on an interval I if and only if f is continuous at every
  point of I with one-sided continuity at any endpoints that are included.

  • Pointwise:  f continuous at a  ⇔  lim(x→a) f(x) = f(a)
  • Open (a,b):  two-sided continuity at every c ∈ (a,b)
  • Closed [a,b]: two-sided continuity on (a,b), plus
                  lim(x→a⁺) f(x) = f(a)   and   lim(x→b⁻) f(x) = f(b)
  • Half-open:   one-sided continuity at the included endpoint,
                 two-sided on the interior

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CONTINUITY AT A POINT THE BUILDING BLOCK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Everything about continuity on an interval rests on the pointwise definition. A function f is continuous at x = a if:

  lim(x→a) f(x) = f(a).

This single equation packages three requirements:

  (1) f(a) exists the function is defined at a.
  (2) lim(x→a) f(x) exists the two-sided limit exists (and is finite).
  (3) The limit equals the function value.

If any one fails, f is discontinuous at a.

Worked example: f(x) = x² + 3x − 2 at x = 2.

  f(2) = 4 + 6 − 2 = 8.
  lim(x→2) (x² + 3x − 2) = 4 + 6 − 2 = 8.
  So lim(x→2) f(x) = f(2) = 8. Continuous at x = 2.

Because f is a polynomial, the same check succeeds at every real number f is continuous everywhere.

The pointwise definition is what every interval-continuity statement reduces to: "continuous on I" is simply "continuous at every a ∈ I." The interesting content is not a new definition but the *consequences* that limits can be evaluated by substitution, that the IVT and EVT apply, that the function is well-behaved over the whole interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONTINUITY ON AN INTERVAL THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let I be an interval (open, closed, half-open, or unbounded) and f a function defined on I.

  f is continuous on I if f is continuous at every point of I,
  with the caveat that at any included endpoint, continuity is
  understood in the one-sided sense.

For an open interval (a, b), the definition is direct:

  f is continuous on (a, b) if lim(x→c) f(x) = f(c) for every c ∈ (a, b).

For a closed interval [a, b], the definition is:

  f is continuous on [a, b] if:
    (i)   lim(x→c) f(x) = f(c)   for every c ∈ (a, b) two-sided on the interior,
    (ii)  lim(x→a⁺) f(x) = f(a)  right-continuous at the left endpoint,
    (iii) lim(x→b⁻) f(x) = f(b)  left-continuous at the right endpoint.

For half-open intervals [a, b) or (a, b], the corresponding one-sided condition is applied at the included endpoint, and two-sided continuity on the open interior.

Example: f(x) = x² is continuous on [−2, 3].

  On the interior (−2, 3): x² is a polynomial, continuous at every real number, hence continuous at every interior point.

  At the left endpoint x = −2:
    f(−2) = 4.
    lim(x→−2⁺) x² = 4.
    Right-continuity holds.

  At the right endpoint x = 3:
    f(3) = 9.
    lim(x→3⁻) x² = 9.
    Left-continuity holds.

  So f is continuous on [−2, 3].

Graphically: the graph of x² on [−2, 3] is an unbroken arc no holes, jumps, or asymptotes anywhere on the interval, including at the endpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TYPES OF INTERVALS AND THEIR CONTINUITY REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An interval is a connected subset of the real line all the numbers between two endpoints (possibly ±∞). The type of interval determines exactly what must be checked.

  OPEN INTERVAL (a, b):
    Set: { x : a < x < b }.
    Continuity required: two-sided at every c ∈ (a, b).
    No endpoint conditions (endpoints are not in the interval).

  CLOSED INTERVAL [a, b]:
    Set: { x : a ≤ x ≤ b }.
    Continuity required: two-sided on (a, b), right-sided at a, left-sided at b.

  HALF-OPEN [a, b):
    Set: { x : a ≤ x < b }.
    Continuity required: two-sided on (a, b), right-sided at a. No condition at b.

  HALF-OPEN (a, b]:
    Set: { x : a < x ≤ b }.
    Continuity required: two-sided on (a, b), left-sided at b. No condition at a.

  UNBOUNDED [a, ∞):
    Set: { x : x ≥ a }.
    Continuity required: two-sided on (a, ∞), right-sided at a.

  UNBOUNDED (−∞, b]:
    Similar left-sided at b, two-sided on (−∞, b).

  UNBOUNDED (−∞, ∞) = ℝ:
    Set: all reals.
    Continuity required: two-sided at every real number. No endpoint conditions.

The structural principle: continuity is required only at points where the function is *defined within the interval*. At excluded endpoints (open interval), there is nothing to require the function may not even be defined there. At included endpoints, the function is defined, and the natural continuity condition is one-sided.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY ONE-SIDED LIMITS AT ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two-sided limit definition requires approach from both sides. At an endpoint of an interval, one side is not in the interval so a two-sided approach is impossible within the interval's context.

Consider f(x) = x² on [0, 3].

  At x = 0: the interval is [0, 3], so the only points of the interval near 0 are to the right (0 < x < 3). There are no points of the interval to the left of 0. A two-sided limit lim(x→0) x² would need to consider x < 0, which is outside the interval and the function's behaviour outside the interval is irrelevant.

  The natural question at the endpoint is: "as x approaches 0 from *within the interval*, does f(x) approach f(0)?" This is exactly the right-hand limit:

    lim(x→0⁺) x² = 0 = f(0).

  So the correct endpoint condition is one-sided.

At x = 3 (right endpoint):

  The interval's points near 3 are to the left (0 < x < 3). Approach from within the interval means approach from the left:

    lim(x→3⁻) x² = 9 = f(3).

  Left-continuity at the right endpoint.

The rule, in general:

  LEFT ENDPOINT of an interval: right-continuity required.
    lim(x→a⁺) f(x) = f(a).

  RIGHT ENDPOINT of an interval: left-continuity required.
    lim(x→b⁻) f(x) = f(b).

  INTERIOR POINT: two-sided continuity required.
    lim(x→c) f(x) = f(c).

Why this is not a technicality:

  The one-sided condition at an endpoint is what makes interval-continuity consistent with the pointwise definition when the interval is viewed as the domain. If the function is only defined on [0, 3], then "as x approaches 0" must mean "as x approaches 0 through the domain" and the domain only has points to the right of 0. The one-sided limit is the correct interpretation of "limit at 0" on the interval [0, 3].

The graphical intuition: on [0, 3], the graph has a left end (at x = 0) and a right end (at x = 3). Continuity at these ends means the graph is attached to the end values no jump at the endpoint. You don't need to approach from outside the interval because there is no graph outside the interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE CHECKING CONTINUITY ON A CLOSED INTERVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: show that f(x) = x² + 1 is continuous on [1, 4].

  Step 1 Interior points.
    f(x) = x² + 1 is a polynomial, so it is continuous at every real number,
    hence at every c ∈ (1, 4).

  Step 2 Left endpoint.
    f(1) = 1 + 1 = 2.
    lim(x→1⁺) (x² + 1) = 1 + 1 = 2.
    So lim(x→1⁺) f(x) = f(1). Right-continuity holds.

  Step 3 Right endpoint.
    f(4) = 16 + 1 = 17.
    lim(x→4⁻) (x² + 1) = 16 + 1 = 17.
    So lim(x→4⁻) f(x) = f(4). Left-continuity holds.

  Conclusion: f is continuous on [1, 4].

Structural observations:

  • The interior check is automatic for polynomials. The endpoint checks are
    what make the closed-interval claim specific they verify that the
    function's restriction to [1, 4] is truly unbroken end to end.

  • The value computations at the endpoints (f(1) = 2, f(4) = 17) appear in
    both the "evaluate f" and "compute limit" sides of each condition. The
    equality of the two is the content of endpoint continuity.

  • This example is typical of what's expected in introductory calculus
    the work is small, but the *structure* (interior + two endpoints) is
    what earns full credit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE FAILURE OF CONTINUITY ON AN INTERVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: is f(x) = 1/(x − 2) continuous on [0, 4]?

  Step 1 Interior points.
    f is a rational function. It is continuous wherever the denominator is
    nonzero: x − 2 ≠ 0, i.e. x ≠ 2.

    The point x = 2 is in (0, 4). So f is *not* continuous at x = 2.

    In more detail:
      f(2) is undefined (the denominator vanishes).
      lim(x→2) 1/(x − 2) does not exist (it diverges to −∞ from the left
      and +∞ from the right).

    Both requirements (existence of f(a), existence of the limit) fail at
    x = 2, so f is discontinuous there.

  Step 2 Conclusion.
    Since f is discontinuous at an interior point of [0, 4], f is not
    continuous on [0, 4].

  Step 3 Partial continuity.
    Even though f is not continuous on [0, 4], it *is* continuous on
    subintervals that exclude x = 2: for example, on [0, 1], on [3, 4], on
    [0, 2), or on (2, 4]. The failure is localized at x = 2.

Structural observations:

  • A single discontinuity anywhere in the interval is enough to break
    continuity on the whole interval. The definition requires continuity at
    *every* point.

  • The failure at x = 2 is an infinite discontinuity (vertical asymptote).
    There are also removable (hole) and jump discontinuities see §9.

  • The "domain check" is the first thing to do: if the function is not
    defined at some point of the interval, continuity there is impossible.
    In this case, f is undefined at x = 2, which is in [0, 4] an immediate
    disqualifier.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE PIECEWISE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: is f continuous on [0, 3], where

  f(x) = { x²       for 0 ≤ x < 1
           2 − x    for 1 ≤ x ≤ 3 }?

  Step 1 Interior points.
    On [0, 1), f(x) = x² is a polynomial continuous.
    On (1, 3], f(x) = 2 − x is a polynomial continuous.
    The only potential interior issue is at x = 1, where the rule changes.

  Step 2 Continuity at x = 1.
    f(1) = 2 − 1 = 1 (using the second piece).
    lim(x→1⁻) f(x) = lim(x→1⁻) x² = 1.
    lim(x→1⁺) f(x) = lim(x→1⁺) (2 − x) = 1.
    Both one-sided limits equal f(1) = 1, so the two-sided limit exists and
    equals f(1). Continuous at x = 1.

  Step 3 Left endpoint x = 0.
    f(0) = 0² = 0.
    lim(x→0⁺) f(x) = lim(x→0⁺) x² = 0.
    Right-continuous at x = 0.

  Step 4 Right endpoint x = 3.
    f(3) = 2 − 3 = −1.
    lim(x→3⁻) f(x) = lim(x→3⁻) (2 − x) = −1.
    Left-continuous at x = 3.

  Conclusion: f is continuous on [0, 3].

Structural observations:

  • The junction point x = 1 is an *interior* point of the interval. Continuity
    there requires the two-sided limit to exist which requires that the
    left and right pieces *meet* at x = 1 (both give 1). If the pieces met at
    different values (a jump), continuity would fail.

  • Endpoint continuity is *separate* from the junction. The endpoints 0 and 3
    are handled by one-sided limits; the interior junction is handled by a
    two-sided check.

  • The piecewise definition doesn't affect continuity *within* a piece each
    piece is polynomial, hence continuous on its subinterval. The question is
    only at the join.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE COMMON CONTINUOUS FUNCTION FAMILIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Knowing which function families are automatically continuous saves substantial work most continuity questions reduce to identifying the family and noting where its natural domain has gaps.

  POLYNOMIALS
    Continuous everywhere on ℝ.
    Examples: x², x³ − 4x + 7, 5x⁴ − 2x² + 1, any aₙxⁿ + ... + a₀.

  RATIONAL FUNCTIONS
    Continuous wherever the denominator is nonzero.
    Example: f(x) = (x + 1)/(x − 3) is continuous on ℝ \ {3}.
    On any interval that excludes the zeros of the denominator, f is
    continuous.

  ROOT FUNCTIONS
    √x: continuous on [0, ∞).
    ∛x: continuous on ℝ (odd roots are defined for all reals).
    ⁿ√x for even n: continuous on [0, ∞).
    ⁿ√x for odd n: continuous on ℝ.
    In each case, continuous on the natural domain, which depends on n.

  EXPONENTIALS
    aˣ (a > 0): continuous everywhere on ℝ.
    e^x: continuous everywhere on ℝ.

  LOGARITHMS
    ln x: continuous on (0, ∞).
    log_a x (a > 0, a ≠ 1): continuous on (0, ∞).
    Undefined and discontinuous for x ≤ 0.

  TRIGONOMETRIC
    sin x, cos x: continuous everywhere on ℝ.
    tan x = sin x / cos x: continuous where cos x ≠ 0, i.e. x ≠ π/2 + nπ.
    cot x = cos x / sin x: continuous where sin x ≠ 0, i.e. x ≠ nπ.
    sec x = 1/cos x: continuous where cos x ≠ 0.
    csc x = 1/sin x: continuous where sin x ≠ 0.

  INVERSE TRIGONOMETRIC
    arcsin x, arccos x: continuous on [−1, 1].
    arctan x: continuous everywhere on ℝ.

  ABSOLUTE VALUE
    |x|: continuous everywhere on ℝ.
    Continuous but not differentiable at 0.

The principle: for any of these families, determine the natural domain (where the function is defined), and the function is continuous on that domain. Continuity on a given interval I then reduces to: does I lie entirely within the natural domain? If yes, f is continuous on I. If no, f is discontinuous at every point of I that is outside the natural domain.

This is why the "first check the domain" step in the procedure (§11) is so powerful: for elementary functions, checking the domain is equivalent to checking continuity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CLASSIFICATION OF DISCONTINUITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a function fails to be continuous at a point, the failure has a recognizable form. The four types:

  REMOVABLE DISCONTINUITY
    The limit exists, but either f(a) is undefined or f(a) ≠ lim(x→a) f(x).
    The graph has a "hole" at a that could be filled by redefining f(a).

    Example: f(x) = (x² − 1)/(x − 1) at x = 1.
      f(1) is undefined.
      lim(x→1) (x² − 1)/(x − 1) = lim(x→1) (x + 1) = 2.
      The hole at (1, 2) can be removed by defining f(1) = 2.

  JUMP DISCONTINUITY
    Both one-sided limits exist and are finite, but they are unequal.
    The graph jumps from one value to another at a.

    Example: f(x) = { 0 if x < 0; 1 if x ≥ 0 } at x = 0.
      lim(x→0⁻) f(x) = 0.
      lim(x→0⁺) f(x) = 1.
      The jump is from 0 to 1 at x = 0.

    The magnitude of the jump is |1 − 0| = 1.

  INFINITE DISCONTINUITY
    At least one one-sided limit is +∞ or −∞.
    The graph has a vertical asymptote at a.

    Example: f(x) = 1/(x − 2) at x = 2.
      lim(x→2⁻) 1/(x − 2) = −∞.
      lim(x→2⁺) 1/(x − 2) = +∞.
      Vertical asymptote at x = 2.

  OSCILLATORY DISCONTINUITY
    The limit does not exist because the function oscillates infinitely
    often near a.

    Example: f(x) = sin(1/x) at x = 0.
      As x → 0, 1/x → ±∞, and sin(1/x) oscillates between −1 and +1 with
      no settling.

    This is the "wild" discontinuity the function is bounded but does
    not approach any limit.

Each type has its own visual signature on the graph (hole, jump, asymptote, wild oscillation), and each has different implications for the function's behaviour e.g. removable discontinuities can often be "fixed," infinite discontinuities cannot, and oscillatory discontinuities may signal pathology that requires careful handling in integration.

For interval continuity, what matters is simply *whether* a discontinuity occurs at any point in the interval the type matters for understanding, not for the definition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. CONTINUITY AND ALGEBRAIC OPERATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continuity is preserved under the standard algebraic operations. If f and g are continuous at a, then:

  • f + g is continuous at a.
  • f − g is continuous at a.
  • c · f is continuous at a (c any constant).
  • f · g is continuous at a.
  • f / g is continuous at a, provided g(a) ≠ 0.
  • [f]ⁿ is continuous at a (n any positive integer).
  • ⁿ√f is continuous at a, provided the root is defined (f(a) ≥ 0 for even n).

These follow from the limit laws (the limit of a sum is the sum of the limits, etc.). Continuity of the parts transfers to continuity of the combination.

Consequences:

  • Sums, differences, products, quotients, powers, and roots of continuous
    functions are continuous on their domains (quotients where the
    denominator is nonzero, roots where the radicand is non-negative).

  • Polynomials are continuous everywhere (from the identity function,
    constant functions, and the operations).

  • Rational functions are continuous wherever the denominator is nonzero
    (from polynomials and division).

  • The standard transcendental functions are continuous on their natural
    domains (from their defining properties and the operations).

The key caveat: the preservation of continuity applies only at points where the combined function is *defined*. Division by zero introduces an undefined point, where the quotient is not continuous (it's undefined). Roots of negative numbers introduce undefined points for even roots.

This algebraic preservation is what makes continuity a *tractable* property. For any function built from elementary functions via the algebraic operations, checking continuity is a matter of checking the operations' domains that is, checking where the denominators vanish, where the radicands become negative, and so on.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE COMPOSITION THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The composition of continuous functions is continuous under the appropriate conditions.

  COMPOSITION THEOREM (pointwise form)

    If g is continuous at a, and f is continuous at g(a), then:

      h(x) = f(g(x))

    is continuous at a.

  Proof sketch:

    We need to show lim(x→a) f(g(x)) = f(g(a)).

    Since g is continuous at a, lim(x→a) g(x) = g(a). Since f is continuous
    at g(a), lim(u→g(a)) f(u) = f(g(a)).

    Substitute u = g(x): as x → a, u → g(a), so lim(x→a) f(g(x)) = f(g(a)).

    This is the Composition Law for limits (§ from limits topic), applied
    with the continuity hypotheses on both g (to make lim g(x) = g(a)) and
    f (to make the substitution legal).

  EXTENSION TO INTERVALS

    If g is continuous on an interval I, and f is continuous on g(I)
    (the image of I under g), then f(g(x)) is continuous on I.

Worked example: h(x) = √(x² + 1).

  The inner function g(x) = x² + 1 is a polynomial, hence continuous everywhere on ℝ.

  Its image is g(ℝ) = [1, ∞) (since x² + 1 ≥ 1 with equality at x = 0).

  The outer function f(u) = √u is continuous on [0, ∞), which contains [1, ∞).

  So h(x) = f(g(x)) is continuous everywhere on ℝ.

Worked example: h(x) = e^(sin x).

  Inner g(x) = sin x is continuous on ℝ.

  Image g(ℝ) = [−1, 1].

  Outer f(u) = e^u is continuous on ℝ, which contains [−1, 1].

  So h is continuous on ℝ.

Worked example: h(x) = ln(1 − x²).

  Inner g(x) = 1 − x² is continuous on ℝ.

  Image g(ℝ) = (−∞, 1].

  Outer f(u) = ln u is continuous on (0, ∞), but the image of g is (−∞, 1],
  which includes 0 and negative values.

  The composition is continuous only where g(x) > 0, i.e. 1 − x² > 0, i.e.
  |x| < 1. So h is continuous on (−1, 1).

  On this interval, the composition is continuous. Outside this interval,
  the composition is undefined (ln of non-positive).

The composition theorem's practical role: it validates the "continuous on the domain" claim for composite functions. If you can decompose a composite into pieces, each continuous on the relevant domains, and the image of the inner lies in the domain of the outer, then the composite is continuous.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INTERMEDIATE VALUE THEOREM WHY INTERVAL CONTINUITY MATTERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Intermediate Value Theorem (IVT) is one of the primary reasons interval continuity is important.

  INTERMEDIATE VALUE THEOREM

    If f is continuous on [a, b], and if N is any number between f(a) and
    f(b), then there exists at least one c ∈ [a, b] such that f(c) = N.

  In words: a continuous function on a closed interval cannot "skip" values
  between its endpoint values it takes every intermediate value.

The content:

  • If f(a) = 2 and f(b) = 10 and f is continuous on [a, b], then for every
    N ∈ [2, 10], there exists c with f(c) = N.

  • If f(a) and f(b) have opposite signs, then there exists c ∈ (a, b) with
    f(c) = 0 a root of f in the interval.

The IVT is used to *prove the existence* of solutions to equations:

  Example: show that x³ − x − 1 = 0 has a root in [1, 2].

    Let f(x) = x³ − x − 1.
    f(1) = 1 − 1 − 1 = −1 < 0.
    f(2) = 8 − 2 − 1 = 5 > 0.
    f is a polynomial, continuous on [1, 2].
    By IVT (with N = 0), there exists c ∈ (1, 2) with f(c) = 0.

  The theorem guarantees a root exists; finding it requires numerical
  methods (bisection, Newton's method). But the existence guarantee is
  often enough.

The IVT requires continuity on the *entire closed interval* [a, b]. If f has any discontinuity on [a, b], the theorem fails.

  Counterexample: f(x) = { 0 if x < 1; 1 if x ≥ 1 } on [0, 2].
    f(0) = 0, f(2) = 1.
    The IVT would predict c with f(c) = 1/2 in [0, 2].
    But f only takes values 0 and 1 it skips everything in between.
    The discontinuity at x = 1 is what breaks the IVT guarantee.

  The IVT's "no skipping" property is exactly what the continuity hypothesis
  ensures: no breaks means no jumps in the value, which means no skipped values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXTREME VALUE THEOREM WHY INTERVAL CONTINUITY MATTERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extreme Value Theorem (EVT) is the other major reason closed-interval continuity is important.

  EXTREME VALUE THEOREM

    If f is continuous on a closed, bounded interval [a, b], then f attains
    an absolute maximum and an absolute minimum on [a, b].

  That is, there exist c, d ∈ [a, b] such that:
    f(d) ≤ f(x) ≤ f(c)   for all x ∈ [a, b].

The content:

  • The maximum and minimum are *attained* not just approached. There is an
    x in the interval where f reaches its highest value, and an x where f
    reaches its lowest.

  • The maximum value f(c) is unique; the location c may not be.

  • This is the theorem that guarantees optimisation problems have solutions.

The hypotheses are all necessary:

  CONTINUITY:
    A discontinuous function on a closed interval may fail to attain extrema.
    Example: f(x) = { 1/x, x ≠ 0; 0, x = 0 } on [−1, 1] is unbounded and
    has no maximum.

  CLOSEDNESS:
    An open interval may not contain the endpoints, so the extrema may be
    approached but not attained.
    Example: f(x) = x on (0, 1) approaches 1 but never reaches it.

  BOUNDEDNESS:
    An unbounded interval may allow the function to grow without bound.
    Example: f(x) = x on [0, ∞) has no maximum.

The EVT's connection to interval continuity:

  The closed-interval method for finding absolute extrema (§ from the
  absolute-extrema topic) is the *constructive* version of the EVT: it tells
  you how to *find* the maximum and minimum, given that they exist. The EVT
  is the *existence* theorem it guarantees the search will succeed.

  Both IVT and EVT fail if continuity breaks anywhere in the closed interval.
  The interval-continuity hypothesis is what makes both theorems valid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONTINUITY ON DIFFERENT TYPES OF INTERVALS SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The endpoint conditions vary with the interval type. Here is the complete summary:

  OPEN INTERVAL (a, b):
    Two-sided continuity at every c ∈ (a, b).
    No conditions at a or b (they are not in the interval).

  CLOSED INTERVAL [a, b]:
    Two-sided on (a, b).
    Right-continuous at a:    lim(x→a⁺) f(x) = f(a).
    Left-continuous at b:     lim(x→b⁻) f(x) = f(b).

  HALF-OPEN [a, b):
    Two-sided on (a, b).
    Right-continuous at a.
    No condition at b.

  HALF-OPEN (a, b]:
    Two-sided on (a, b).
    Left-continuous at b.
    No condition at a.

  UNBOUNDED [a, ∞):
    Two-sided on (a, ∞).
    Right-continuous at a.

  UNBOUNDED (−∞, b]:
    Two-sided on (−∞, b).
    Left-continuous at b.

  ALL OF ℝ = (−∞, ∞):
    Two-sided everywhere.
    No endpoint conditions.

The rule in one sentence: require two-sided continuity at every interior point, and the appropriate one-sided continuity at every included endpoint.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE CONTINUITY ON AN UNBOUNDED INTERVAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: is f(x) = √x continuous on [0, ∞)?

  Step 1 Interior.
    For x > 0, √x is defined and continuous (as a composition of the
    identity function with the continuous square root function).

  Step 2 Left endpoint x = 0.
    f(0) = 0.
    lim(x→0⁺) √x = 0.
    Right-continuity holds.

  Step 3 Right endpoint.
    There is no right endpoint (the interval is unbounded to the right).
    No condition to check.

  Conclusion: f(x) = √x is continuous on [0, ∞).

Structural observations:

  • The right side is unbounded, so no endpoint condition applies there.
    The function simply needs to be continuous for every finite x > 0.

  • The left endpoint x = 0 is included so right-continuity is required,
    and it holds (√0 = 0, and √x → 0⁺ as x → 0⁺).

  • If the interval were (0, ∞), no endpoint conditions would apply f would
    still be continuous on (0, ∞). The choice of [0, ∞) vs (0, ∞) changes the
    endpoint requirement but not the interior behaviour.

  • The example illustrates the "no endpoint condition when unbounded" rule:
    continuity at ∞ is not a thing ∞ is not a real number, so there is no
    f(∞) to check against.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To determine whether f is continuous on a given interval I, follow this procedure:

  Step 1 Identify the interval type.
    Open, closed, half-open, unbounded? This determines which endpoint
    conditions apply.

  Step 2 Check the domain.
    Is f defined at every point of I? If f is undefined at any point of I,
    f cannot be continuous on I. Common sources of undefined points:
    denominators, radicands of even roots, arguments of logarithms.

  Step 3 Check interior continuity.
    For each c ∈ (a, b) (the interior of I), verify lim(x→c) f(x) = f(c).
    For elementary functions, this is automatic on the domain the
    function is continuous wherever it is defined.

  Step 4 Check left endpoint (if included).
    If a is in I, verify lim(x→a⁺) f(x) = f(a).

  Step 5 Check right endpoint (if included).
    If b is in I, verify lim(x→b⁻) f(x) = f(b).

  Step 6 Check any piecewise junctions.
    If f is defined piecewise, any point where the rule changes is an
    interior point (if in I) requiring a two-sided check. Both one-sided
    limits must equal f at that point.

  Step 7 State the conclusion.
    If all the checks pass, f is continuous on I. If any fails, f is not
    continuous on I (though it may be continuous on a subinterval).

For simple elementary functions, Steps 3–5 are often trivial (the function is
continuous everywhere on its domain). The work is concentrated in Step 2 (the
domain check) and Step 6 (any piecewise junctions).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using two-sided limits at endpoints.
    At the left endpoint of an interval, only the right-hand limit is
    meaningful (within the interval). Using a two-sided limit at an endpoint
    is a category error the function may not even be defined on the other
    side. Always use one-sided limits at endpoints.

  Mistake 2: Forgetting the endpoint conditions on closed intervals.
    A closed interval requires right-continuity at the left endpoint and
    left-continuity at the right endpoint in addition to interior
    continuity. Checking only the interior is incomplete.

  Mistake 3: Forgetting the domain check.
    If the function is undefined at any point of the interval, it cannot be
    continuous there. A single undefined point disqualifies continuity on
    the whole interval. Always check the domain first.

  Mistake 4: Assuming a function continuous on (a, b) is continuous on [a, b].
    Continuity on the open interval does not imply continuity at the
    endpoints. The function might be undefined at an endpoint, or might fail
    to have the right/left limit match the function value.

    Example: f(x) = 1/x is continuous on (0, 1) but not on [0, 1] (undefined
    at 0). The open-interval continuity does not extend.

  Mistake 5: Concluding that a function is continuous on a union of intervals
              just because it's continuous on each.
    Continuity on [0, 1] and continuity on [2, 3] do NOT imply continuity
    on [0, 1] ∪ [2, 3] *as a single interval* the union is not an interval.
    Interval continuity applies to intervals, not arbitrary sets.

  Mistake 6: Missing the piecewise junction check.
    For piecewise functions, the join point is a point that must be checked.
    If the join is at an interior point of the interval, both one-sided
    limits must exist and agree with f at the join. If the join is at an
    endpoint, only the relevant one-sided limit applies.

  Mistake 7: Treating "no vertical asymptote" as "continuous."
    A function can have a jump discontinuity (finite one-sided limits
    differing) without any vertical asymptote. The absence of an asymptote
    is not the same as continuity.

  Mistake 8: Assuming a function with a removable discontinuity is continuous.
    f(x) = (x² − 1)/(x − 1) has a removable discontinuity at x = 1 the
    limit exists (2) but f(1) is undefined. The function is *not* continuous
    at 1 (because f(1) does not exist). Removing the discontinuity requires
    redefining f(1) = 2.

  Mistake 9: Confusing continuity on an interval with continuity at a point.
    A function can be continuous at every point of a set without being
    continuous on the set *as an interval*. For example, f(x) = 1/x is
    continuous at every nonzero point, but the domain ℝ \ {0} is not an
    interval it's a union of intervals.

  Mistake 10: Forgetting that interval continuity matters for IVT and EVT.
    These theorems require continuity on the *entire* interval (IVT on a
    closed interval, EVT on a closed bounded interval). If continuity fails
    anywhere in the interval, neither theorem applies. The consequences
    of the failure can be dramatic see the counterexamples in §12 and §13.

  Mistake 11: Assuming the continuity of a function is preserved under
              composition without checking the range condition.
    The Composition Theorem requires that the image of the inner function
    lie in the domain of the outer function. If it doesn't (e.g. ln of a
    negative number), the composition is not defined at some points, and
    continuity is lost there.

  Mistake 12: Believing that continuity at every point of an interval
              guarantees uniform continuity.
    Uniform continuity is a stronger condition than pointwise continuity on
    an interval. Continuous functions on closed bounded intervals are
    uniformly continuous (Heine-Cantor), but continuous functions on open
    or unbounded intervals may not be. The interval-continuity concept
    treats only pointwise continuity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POINTWISE CONTINUITY
    f continuous at a  ⇔  lim(x→a) f(x) = f(a).
    Requires: f(a) exists, lim exists, the two are equal.

  INTERVAL CONTINUITY
    Open (a, b):    two-sided at every c ∈ (a, b).
    Closed [a, b]:  two-sided on (a, b); right at a; left at b.
    Half-open:      one-sided at the included endpoint only.
    Unbounded:      one-sided at the finite endpoint only (if included).

  ENDPOINT CONDITIONS
    Left endpoint a:   lim(x→a⁺) f(x) = f(a)   (right-continuity).
    Right endpoint b:  lim(x→b⁻) f(x) = f(b)   (left-continuity).
    Rationale: only one side of an endpoint is inside the interval.

  CONTINUOUS FUNCTION FAMILIES
    Polynomials:          continuous on ℝ.
    Rational:             continuous wherever denominator ≠ 0.
    √x, ⁿ√x (even n):     continuous on [0, ∞).
    ∛x, ⁿ√x (odd n):      continuous on ℝ.
    e^x, aˣ:              continuous on ℝ.
    ln x, log_a x:        continuous on (0, ∞).
    sin x, cos x:         continuous on ℝ.
    tan x:                continuous where cos x ≠ 0.
    arcsin x, arccos x:   continuous on [−1, 1].
    arctan x:             continuous on ℝ.
    |x|:                  continuous on ℝ.

  DISCONTINUITY TYPES
    Removable:     limit exists, but f(a) missing or unequal.
    Jump:          one-sided limits exist but unequal.
    Infinite:      one-sided limit is ±∞ (vertical asymptote).
    Oscillatory:   limit does not exist (wild oscillation).

  COMPOSITION
    g continuous at a, f continuous at g(a)  ⇒  f∘g continuous at a.
    For intervals: g continuous on I, f continuous on g(I) ⇒ f∘g continuous on I.

  CONNECTIONS
    IVT:  f continuous on [a, b]  ⇒  f takes every value between f(a) and f(b).
    EVT:  f continuous on closed bounded [a, b]  ⇒  absolute max and min exist.

  PROCEDURE
    1. Identify interval type.
    2. Check domain (f defined everywhere on the interval?).
    3. Check interior continuity.
    4. Check left endpoint (if included).
    5. Check right endpoint (if included).
    6. Check piecewise junctions.
    7. State conclusion.

  GRAPHICAL INTUITION
    Continuous on an interval  ⇔  graph drawn without lifting the pencil
    from the left end to the right end (with the endpoints included or
    excluded according to the interval type).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A function is continuous on an interval if it is continuous at every point
  of that interval with one-sided continuity at any included endpoints.
  Continuity on an interval is the property that makes the graph an unbroken
  curve on that interval, and it is the hypothesis that powers the IVT and EVT.

The five operational truths:

  1. Interval continuity is pointwise continuity plus endpoint conditions.
       "Continuous on I" is not a new definition it is "continuous at every
       point of I," with the natural one-sided interpretation at any included
       endpoint. The interior and the endpoints use different limit types
       because the interval restricts approach.

  2. One-sided limits at endpoints are the correct interpretation.
       At the left endpoint of an interval, only the right side is in the
       interval. At the right endpoint, only the left side. The one-sided
       condition is not a technicality it is the correct interpretation of
       "limit at the endpoint on the interval."

  3. The domain is the first thing to check.
       If f is undefined anywhere in I, continuity on I fails immediately.
       For elementary functions, checking the domain is equivalent to checking
       continuity on the domain the function is continuous wherever it is
       defined. This makes continuity checking reduce to domain checking for
       most functions.

  4. The standard families are continuous on their domains.
       Polynomials, rational functions, root functions, exponentials,
       logarithms, trigonometric functions each is continuous on its
       natural domain. Continuity on an interval is therefore a domain
       question: is the interval contained in the domain? If yes, continuous;
       if no, discontinuous at the points outside the domain.

  5. Continuity on an interval is the hypothesis of the foundational theorems.
       The Intermediate Value Theorem (no value-skipping) and the Extreme
       Value Theorem (existence of absolute extrema) both require continuity
       on a closed interval. Without interval continuity, neither theorem
       applies. Interval continuity is the gatekeeper for these theorems and
       for the entire analytic structure of calculus on intervals.

The connection to the rest of calculus:

  Continuity on an interval is where the pointwise theory meets the global
  theory. It is the property that:

    • Enables direct substitution for limits: if f is continuous at a, then
      lim(x→a) f(x) = f(a), so limits reduce to evaluation.

    • Underlies the derivative: the definition of the derivative requires
      the limit (f(x+h) − f(x))/h to exist, which requires f to be continuous
      in a neighbourhood of x (differentiability ⇒ continuity).

    • Justifies the IVT: which guarantees the existence of roots, solutions
      to equations, and intermediate values in applications.

    • Justifies the EVT: which guarantees that optimisation problems have
      solutions, and which underlies the closed-interval method for finding
      absolute extrema.

    • Enables the Riemann integral: which requires the integrand to be
      continuous (or nearly continuous) for the integral to exist and
      behave well.

    • Underpins Taylor series, Fourier series, and the entire analytic
      apparatus: continuity is the first hypothesis of every convergence
      theorem.

  The single most important formula:
    For an interval I and a function f:
      f continuous on I  ⇔  for every c ∈ I (interior): lim(x→c) f(x) = f(c),
                            and for every included endpoint (one-sided limit):
                            lim(x→endpoint from inside) f(x) = f(endpoint).

  The single most important idea:
    Continuity on an interval means the graph is an unbroken curve on that
    interval. This unbrokenness is the property that makes analysis on
    intervals possible it is the condition under which limits are values,
    intermediate values are attained, extrema exist, and calculus can be
    applied. Continuity on an interval is not merely a technical hypothesis;
    it is the structural property that makes a function well-behaved over
    a range of inputs.
  `,
  examples: [
    "f(x) = x² + 3x − 2 at x = 2: f(2) = 8, lim = 8 → continuous at 2",
    "f(x) = x² is continuous on [−2, 3]: polynomial, hence continuous everywhere, including endpoints",
    "f(x) = x² + 1 on [1, 4]: interior continuity (polynomial); right-cont at 1 (lim = 2 = f(1)); left-cont at 4 (lim = 17 = f(4))",
    "f(x) = 1/(x − 2) on [0, 4]: NOT continuous undefined at x = 2 (vertical asymptote inside the interval)",
    "f(x) = 1/(x − 2) on [0, 1]: continuous (as rational function with no pole in interval)",
    "Piecewise f(x) = {x² for x<1; 2−x for x≥1} on [0,3]: interior continuity on each piece, junction at x=1 checked (both sides → 1 = f(1)), endpoints checked → continuous on [0,3]",
    "√x is continuous on [0, ∞): right-continuous at 0 (lim = 0 = f(0)); no right endpoint (unbounded)",
    "ln x is continuous on (0, ∞): undefined at x ≤ 0; continuous on the interior of its domain",
    "Polynomials are continuous on ℝ; rational functions wherever denominator ≠ 0",
    "sin x, cos x continuous on ℝ; tan x continuous where cos x ≠ 0 (x ≠ π/2 + nπ)",
    "e^x continuous on ℝ; ln x continuous on (0, ∞)",
    "Removable discontinuity: (x² − 1)/(x − 1) at x = 1 (limit = 2, but undefined at 1)",
    "Jump discontinuity: {0 if x<0; 1 if x≥0} at x = 0 (left limit 0, right limit 1)",
    "Infinite discontinuity: 1/(x−2) at x=2 (one-sided limits ±∞)",
    "Oscillatory discontinuity: sin(1/x) at x=0 (limit does not exist)",
    "Composition: √(x² + 1) is continuous on ℝ (inner polynomial continuous, outer √ continuous on [0,∞), image of inner is [1,∞) ⊂ [0,∞))",
    "Composition: ln(1 − x²) is continuous on (−1, 1) only (where 1 − x² > 0, i.e. inside the domain of ln)",
    "IVT: if f continuous on [a,b], f(a) = 2, f(b) = 10, then f takes every value in [2, 10]",
    "IVT application: x³ − x − 1 = 0 has a root in [1, 2] because f(1) = −1 < 0 and f(2) = 5 > 0",
    "EVT: f continuous on closed [a,b] ⇒ absolute max and min exist",
    "EVT application: f(x) = x² on [−2, 3] is continuous, so it attains its max 9 at x=3 and min 0 at x=0",
    "IVT/EVT fail without continuity: {0 if x<1; 1 if x≥1} on [0,2] skips the value 1/2 (no c with f(c) = 1/2), despite f(0)=0 and f(2)=1",
    "Common error: using two-sided limit at endpoint only the inside limit is meaningful",
    "Common error: forgetting endpoint conditions on closed interval must check right-cont at left and left-cont at right",
    "Common error: skipping domain check undefined points in the interval disqualify continuity",
    "Common error: confusing continuity on (a,b) with continuity on [a,b] open-interval continuity doesn't extend to endpoints automatically",
    "Common error: missing piecewise junction check the join point is where continuity most often fails",
    "Common error: assuming removable discontinuity is 'continuous' the function is undefined at the hole, so it's discontinuous there",
    "Procedure: identify interval type → check domain → check interior → check endpoints (one-sided) → check piecewise junctions → state conclusion",
  ],
};

export default topic;