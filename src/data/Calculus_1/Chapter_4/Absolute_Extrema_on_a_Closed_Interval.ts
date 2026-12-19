// filename: absolute-extrema-on-a-closed-interval.ts

const topic = {
  id: "absolute-extrema-on-a-closed-interval",
  title: "Absolute Extrema on a Closed Interval A Calculus Perspective",
  summary:
    "A systematic method for finding the absolute maximum and minimum of a continuous function on a closed interval [a, b] by comparing values at interior critical numbers (where f' = 0 or f' does not exist) and at the two endpoints. This treatment develops the definitions of absolute vs. local extrema, the Extreme Value Theorem and its three hypotheses (continuity, closedness, boundedness), the closed-interval method and why it is exhaustive, worked examples across polynomials, rationals, absolute-value functions, and radicals, the failure of the method on open intervals, the distinction between candidate points and extrema, and the role of the method as the foundation of optimisation.",
  details: `
Absolute extrema on a closed interval is the first and most important optimisation technique in calculus. It answers the question: given a continuous function on a closed interval, what are its highest and lowest values? The method is systematic, exhaustive, and complete: compare the function's values at its critical numbers and at the two endpoints, and the largest is the absolute maximum, the smallest the absolute minimum.

The one-sentence idea:

  The absolute extrema of a continuous function on a closed interval occur at
  critical numbers or at endpoints nowhere else.

The one-formula summary:

  Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}
  Absolute maximum = max{ f(candidate) : candidate ∈ Candidates }
  Absolute minimum = min{ f(candidate) : candidate ∈ Candidates }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT ARE ABSOLUTE EXTREMA?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word "extrema" is the plural of "extremum" a largest or smallest value. There are two kinds:

  ABSOLUTE (global) extrema:
    The overall highest and lowest values of f on a given domain.

  LOCAL (relative) extrema:
    The highest or lowest values of f in a small neighbourhood of a point.

The definitions on a set D:

  ABSOLUTE MAXIMUM
    f has an absolute maximum at c ∈ D if:
      f(c) ≥ f(x)   for every x ∈ D.
    The value f(c) is the highest output anywhere in D.

  ABSOLUTE MINIMUM
    f has an absolute minimum at c ∈ D if:
      f(c) ≤ f(x)   for every x ∈ D.
    The value f(c) is the lowest output anywhere in D.

  LOCAL MAXIMUM
    f has a local maximum at c ∈ D if:
      f(c) ≥ f(x)   for every x in some open interval around c.
    The value f(c) is the highest output nearby but not necessarily globally.

  LOCAL MINIMUM
    f has a local minimum at c ∈ D if:
      f(c) ≤ f(x)   for every x in some open interval around c.

The relationship between absolute and local:

  • Every absolute extremum is a local extremum (if it occurs in the interior).
  • Not every local extremum is an absolute extremum.
  • An absolute extremum may occur at an endpoint, in which case it is not a
    local extremum in the usual sense (because there is no function on one side
    of an endpoint).

This is the critical distinction: the closed-interval method finds the
absolute extrema, using local extrema and endpoints as candidates.

Key terminology: "absolute maximum" refers to the *value* (a number) and sometimes also to the *point* where it occurs. When precision is needed, one says "the absolute maximum value is M, attained at x = c." For intervals where the extremum occurs at multiple points, one reports all the locations.

Uniqueness: The absolute maximum *value* is unique (there is only one highest value), but the *location* need not be unique several different x-values may produce the same maximum value. Example: f(x) = x² on [−1, 1] has an absolute maximum value of 1, attained at both x = −1 and x = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT IS A CLOSED INTERVAL?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A closed interval [a, b] is the set of all real numbers x satisfying a ≤ x ≤ b. The square brackets mean the endpoints a and b *are included*.

  CLOSED:      [a, b]     →  a ≤ x ≤ b       (endpoints included)
  OPEN:        (a, b)     →  a < x < b       (endpoints excluded)
  HALF-OPEN:   [a, b) or (a, b]              (one endpoint included)

Examples:

  [−2, 4]    closed, endpoints −2 and 4 included.
  (0, 5)     open, endpoints 0 and 5 excluded.
  [0, ∞)     half-open, unbounded on the right.
  (−∞, ∞)    open, unbounded on both sides.

For the closed-interval method, the interval MUST be closed and bounded (of the form [a, b] with a, b finite). This is what guarantees (via the Extreme Value Theorem) that the function attains its extrema rather than merely approaching them.

Why closedness matters:

  On [a, b], the endpoints are in the domain. If the function's highest value
  occurs "at the boundary" as f(a) or f(b) the function actually attains
  that value (because a and b are in the domain).

  On (a, b), the endpoints are excluded. If the function's highest value would
  occur at a (or b), the function *approaches* but never *reaches* it. The
  absolute maximum may not exist.

Example: f(x) = x on (0, 1). The supremum is 1, but f never attains 1
(no x in (0, 1) satisfies x = 1). So f has no absolute maximum on (0, 1).
On [0, 1], f attains its maximum of 1 at x = 1.

Boundedness matters:

  If the interval is unbounded (like [0, ∞)), the function might grow without
  bound, and no absolute maximum exists.

  Example: f(x) = x on [0, ∞) has no absolute maximum (f(x) → ∞ as x → ∞).

  On a closed and bounded interval [a, b], the function's values are contained
  in a finite range, and (if continuous) its extrema exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE EXTREME VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extreme Value Theorem (EVT) is the theoretical foundation for the closed-interval method. It guarantees that absolute extrema actually exist so we can search for them without worrying that the search is in vain.

  EXTREME VALUE THEOREM

    If f is continuous on a closed and bounded interval [a, b], then f
    attains an absolute maximum and an absolute minimum on [a, b].

    That is: there exist c, d ∈ [a, b] such that

      f(d) ≤ f(x) ≤ f(c)   for all x ∈ [a, b].

    So f(c) is the absolute maximum and f(d) is the absolute minimum.

The three hypotheses:

  (1) f is continuous on [a, b].
      If f has a break, jump, or vertical asymptote inside [a, b], the theorem
      does not apply, and extrema may fail to exist.

  (2) The interval is closed: [a, b], not (a, b).
      If the endpoints are excluded, the function may approach but not attain
      its extrema.

  (3) The interval is bounded: a and b are finite.
      If the interval is unbounded, the function may grow without limit and
      have no maximum.

Failure of each hypothesis (examples showing EVT is sharp):

  Continuity fails:
    f(x) = { 1/x, x ≠ 0; 0, x = 0 } on [−1, 1].
    Discontinuous at 0 (infinite). No absolute maximum (f → +∞ as x → 0⁺).
    Actually f is unbounded on [−1, 1] (though the single point f(0) = 0
    doesn't help) this is an extreme case of failure.

    Simpler: f(x) = 1/x on [−1, 1] is undefined at 0, so not continuous on
    the closed interval. No absolute max or min.

  Closedness fails:
    f(x) = x on (0, 1). Continuous on (0, 1), bounded (values in (0, 1)), but
    no maximum and no minimum (they would be at 1 and 0, which are excluded).

  Boundedness fails:
    f(x) = x on [0, ∞). Continuous on [0, ∞), closed, but not bounded. No
    absolute maximum.

What EVT guarantees and does not guarantee:

  • GUARANTEES existence (if hypotheses hold).
  • Does NOT tell you where the extrema are (you still need to find them).
  • Does NOT guarantee uniqueness of location (the maximum may occur at
    several points).
  • Does NOT apply to open intervals, unbounded intervals, or discontinuous
    functions (though extrema may still exist in those cases EVT just
    doesn't guarantee it).

The practical consequence: on a closed interval [a, b] with f continuous,
you know the answer exists so the search is guaranteed to succeed. This is
what makes the closed-interval method a complete algorithm: it cannot fail to
find the extrema when the hypotheses hold.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CLOSED-INTERVAL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The method is exhaustive: it checks every possible location of an extremum.

  THE PROCEDURE

    Given f continuous on [a, b], to find the absolute maximum and minimum:

    Step 1 Find f'(x).

    Step 2 Find all critical numbers of f in the open interval (a, b):
      Solve f'(x) = 0, and identify all points in (a, b) where f'(x) does
      not exist (but f is defined). Keep only those that lie in (a, b).

    Step 3 Evaluate f at every critical number found in Step 2.

    Step 4 Evaluate f at both endpoints: f(a) and f(b).

    Step 5 Compare all the values. The largest is the absolute maximum,
      the smallest is the absolute minimum.

    Step 6 Report the answer as both value and location: "the absolute
      maximum is M at x = c." If the extremum occurs at multiple points,
      report all of them.

Why the method is exhaustive the geometric argument:

  Between any two consecutive candidates, the function is either strictly
  increasing or strictly decreasing (because f' has constant sign there,
  having no zeros between the candidates). So the function's value cannot
  attain a new maximum or minimum strictly between two consecutive candidates.

  More carefully: suppose the absolute maximum occurred at a point p that is
  not a critical number and not an endpoint. Since p is in (a, b) and is not
  a critical number, f'(p) exists and is nonzero. If f'(p) > 0, then f is
  increasing at p, so f is larger just to the right of p contradicting the
  assumption that f(p) is the maximum. If f'(p) < 0, then f is decreasing at
  p, so f is larger just to the left of p same contradiction. So the
  absolute maximum cannot occur at a non-critical interior point.

  Therefore, the absolute maximum must occur at a critical number or an
  endpoint. The same argument applies to the minimum.

  This is the geometric heart of the method: extrema can only occur where the
  function is momentarily flat (f' = 0), or momentarily non-differentiable
  (f' undefined), or at the boundary of the interval.

The candidates set:

  Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}

  The absolute maximum value is max{f(candidate)}, and the absolute minimum
  value is min{f(candidate)}. This is the formula to memorise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE 1 A CUBIC POLYNOMIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = x³ − 3x² + 2 on [−1, 3].

  Step 1 Derivative:
    f'(x) = 3x² − 6x = 3x(x − 2).

  Step 2 Critical numbers in (−1, 3):
    f'(x) = 0 ⇒ 3x(x − 2) = 0 ⇒ x = 0 or x = 2.
    Both are in (−1, 3). ✓
    No points in (−1, 3) where f' fails to exist (f is a polynomial, smooth
    everywhere).

  Step 3 Evaluate f at critical numbers:
    f(0) = 0 − 0 + 2 = 2.
    f(2) = 8 − 12 + 2 = −2.

  Step 4 Evaluate f at endpoints:
    f(−1) = −1 − 3 + 2 = −2.
    f(3) = 27 − 27 + 2 = 2.

  Step 5 Compare:

      f(−1) = −2
      f(0)  =  2
      f(2)  = −2
      f(3)  =  2

    Largest value = 2, occurring at x = 0 and x = 3.
    Smallest value = −2, occurring at x = −1 and x = 2.

  Step 6 Report:

    Absolute maximum: 2, attained at x = 0 (interior critical point) and
    at x = 3 (endpoint).

    Absolute minimum: −2, attained at x = −1 (endpoint) and at x = 2
    (interior critical point).

Structural observations:

  • The maximum occurs at BOTH an interior critical point (x = 0) and an
    endpoint (x = 3). This is the strongest illustration of why endpoints
    cannot be ignored.

  • The minimum occurs at both an endpoint (x = −1) and an interior point
    (x = 2). The same duality for the minimum.

  • The function is symmetric about x = 1 (in the sense that f(1 + h) =
    f(1 − h) verify: 1 + h gives (1+h)³ − 3(1+h)² + 2 and 1 − h gives
    (1−h)³ − 3(1−h)² + 2; both expand to the same expression). This symmetry
    is why the maximum and minimum each occur twice.

  • Local extrema vs. absolute: the point x = 0 is a local maximum (f'(0) = 0,
    f''(0) = −6 < 0), and x = 2 is a local minimum (f''(2) = 6 > 0). But
    whether these local extrema are *absolute* on [−1, 3] depends on the
    endpoint values. The comparison step is what makes this determination.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE 2 ENDPOINTS DOMINATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = x² on [−3, 1].

  Step 1 Derivative:
    f'(x) = 2x.

  Step 2 Critical numbers in (−3, 1):
    f'(x) = 0 ⇒ x = 0.
    0 is in (−3, 1). ✓
    No points where f' fails to exist.

  Step 3 Evaluate at critical numbers:
    f(0) = 0.

  Step 4 Evaluate at endpoints:
    f(−3) = 9.
    f(1) = 1.

  Step 5 Compare:

      f(−3) = 9
      f(0)  = 0
      f(1)  = 1

    Absolute maximum = 9, at x = −3.
    Absolute minimum = 0, at x = 0.

Structural observations:

  • The absolute maximum occurs at the LEFT endpoint (x = −3), not at the
    interior critical point. This is the entire point of checking endpoints:
    the "peak" of the parabola is at x = 0 (the vertex), but within [−3, 1],
    the function rises higher at the left boundary.

  • If one only checked f'(x) = 0 (which gives x = 0, f(0) = 0), the answer
    would be completely wrong the "minimum" 0 is not the maximum.

  • The function is increasing on [0, 1] and decreasing on [−3, 0]. The
    maximum value on a monotonic segment occurs at the far endpoint and
    within [−3, 1], the farther endpoint is x = −3.

  • This example is the standard demonstration of why endpoints matter, and it
    appears in virtually every calculus textbook as a warning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE 3 ABSOLUTE VALUE (CORNER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = |x| on [−2, 2].

  Step 1 Derivative (piecewise):
    f'(x) = −1  for x < 0.
    f'(x) = +1  for x > 0.
    f'(x) does not exist at x = 0.

  Step 2 Critical numbers in (−2, 2):
    No points where f'(x) = 0 (the derivative is never zero).
    x = 0 is in (−2, 2) and f'(0) does not exist so x = 0 is a critical
    number. ✓

  Step 3 Evaluate at critical numbers:
    f(0) = 0.

  Step 4 Evaluate at endpoints:
    f(−2) = 2.
    f(2) = 2.

  Step 5 Compare:

      f(−2) = 2
      f(0)  = 0
      f(2)  = 2

    Absolute maximum = 2, at x = −2 and x = 2.
    Absolute minimum = 0, at x = 0.

Structural observations:

  • The critical number comes from the derivative's *failure to exist*, not
    from the derivative being zero. This is the second category of critical
    number, and it is essential: without checking the corner, we would find
    no critical points and conclude the minimum was at one of the endpoints.

  • If a student only solves f'(x) = 0, the solution set is empty (the
    derivative is never 0), which can lead to the incorrect conclusion that
    there is no minimum (or that the minimum is at an endpoint). The corner
    at x = 0 is the minimum.

  • This example illustrates why the definition of "critical number" includes
    points where f' fails to exist. On smooth functions this distinction is
    invisible, but on functions with corners, cusps, or vertical tangents, it
    is essential.

  • The function is continuous on [−2, 2] and the interval is closed and
    bounded, so EVT guarantees the extrema exist. The computation finds them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE 4 RATIONAL FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = x + 4/x on [1, 5].

  Step 1 Derivative:
    f'(x) = 1 − 4/x².

  Step 2 Critical numbers in (1, 5):
    f'(x) = 0 ⇒ 1 − 4/x² = 0 ⇒ 4/x² = 1 ⇒ x² = 4 ⇒ x = ±2.
    Only x = 2 lies in (1, 5). ✓
    No points in (1, 5) where f' fails to exist (the denominator x² is zero
    only at x = 0, which is outside (1, 5)).

  Step 3 Evaluate at critical numbers:
    f(2) = 2 + 4/2 = 2 + 2 = 4.

  Step 4 Evaluate at endpoints:
    f(1) = 1 + 4/1 = 5.
    f(5) = 5 + 4/5 = 25/5 + 4/5 = 29/5 = 5.8.

  Step 5 Compare:

      f(1) = 5
      f(2) = 4
      f(5) = 29/5 = 5.8

    Absolute maximum = 29/5 at x = 5.
    Absolute minimum = 4 at x = 2.

Structural observations:

  • The maximum occurs at the right endpoint (x = 5), and the minimum at the
    interior critical point (x = 2). Both categories contribute.

  • The function is continuous on [1, 5] (the only singularity, x = 0, is
    outside the interval). EVT applies.

  • The derivative has two roots (x = ±2), but only one is in the interval.
    This is common: always filter critical numbers to those inside (a, b).

  • Behaviour check: f(x) = x + 4/x has a local minimum at x = 2 (this is a
    standard AM-GM result: x + 4/x ≥ 2√(x · 4/x) = 4, with equality at
    x = 2). On [1, 5], this local minimum of 4 is also the absolute minimum.
    The function grows both to the left (toward x = 1) and to the right
    (toward x = 5), but grows more toward the right (f(5) > f(1)).

  • The answer 29/5 is exact (not a decimal approximation). Always report
    exact values unless a decimal is requested.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE 5 RADICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = x√(4 − x²) on [0, 2].

  Step 1 Derivative (Product Rule + Chain Rule):
    f(x) = x · (4 − x²)^(1/2).

    f'(x) = 1 · (4 − x²)^(1/2) + x · (1/2)(4 − x²)^(−1/2) · (−2x)
          = √(4 − x²) − x² / √(4 − x²)
          = [(4 − x²) − x²] / √(4 − x²)
          = (4 − 2x²) / √(4 − x²).

  Step 2 Critical numbers in (0, 2):
    f'(x) = 0 ⇒ 4 − 2x² = 0 ⇒ x² = 2 ⇒ x = √2 (positive root in (0, 2)).
    f'(x) fails to exist at x = 2 (where 4 − x² = 0), but x = 2 is an
    endpoint, not in (0, 2). So no interior critical numbers from undefined
    derivatives.
    Critical numbers in (0, 2): {√2}.

  Step 3 Evaluate at critical numbers:
    f(√2) = √2 · √(4 − 2) = √2 · √2 = 2.

  Step 4 Evaluate at endpoints:
    f(0) = 0 · √4 = 0.
    f(2) = 2 · √0 = 0.

  Step 5 Compare:

      f(0)    = 0
      f(√2)   = 2
      f(2)    = 0

    Absolute maximum = 2 at x = √2.
    Absolute minimum = 0 at x = 0 and x = 2.

Structural observations:

  • The derivative's denominator √(4 − x²) vanishes at x = ±2. Within the
    interval [0, 2], only x = 2 is affected and it is an endpoint, not an
    interior point. The one-sided derivative at x = 2 (from the left) is
    −∞, signalling a vertical tangent. This does not create an interior
    critical number, but it does affect the local behaviour at the endpoint.

  • The critical number x = √2 arises from f'(x) = 0 (the numerator
    vanishes), which is the more familiar case.

  • The function has a maximum at the critical point and equal minima at
    both endpoints. The graph is an arch: rising from (0, 0) to (√2, 2),
    then falling back to (2, 0).

  • Geometric meaning: f(x) = x√(4 − x²) is (up to a constant) the area of
    a rectangle inscribed in a semicircle of radius 2 (or equivalently, the
    positive half of a circle centred at the origin with radius 2). The
    maximum at x = √2 gives the maximum area a classic optimisation
    problem in geometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY WE MUST CHECK THE ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important lesson in this topic: endpoints are just as important as
interior critical numbers.

The theoretical reason: the derivative measures *local* behaviour, and at an
endpoint the function is only defined on one side. The derivative at an
endpoint (if it exists) is a one-sided derivative, which tells you about the
function's behaviour only toward the interior. The endpoint itself is a
candidate for the extremum and no derivative condition can rule it out.

The practical reason: on many real-world problems, the extremum occurs at
the boundary of the feasible region. A car's minimum stopping distance might
occur at the maximum braking force. A factory's minimum cost might occur at
the maximum capacity. A projectile's maximum height might occur at the moment
it leaves the ground (an endpoint of its trajectory). In every case, the
extremum is at a boundary and the closed-interval method is what catches it.

Example where skipping endpoints fails catastrophically:

  f(x) = x on [0, 5].
  f'(x) = 1 (never zero).
  Solving f'(x) = 0 gives no solutions.
  Skipping endpoints would suggest "no extrema."
  But with endpoints:
    f(0) = 0 (absolute minimum).
    f(5) = 5 (absolute maximum).
  The function has extrema, and both are at endpoints.

Example where the endpoint *shares* the extremum with an interior point:

  f(x) = x³ − 3x² + 2 on [−1, 3] (§5):
  The maximum value 2 is attained at both x = 0 (interior) and x = 3 (endpoint).

Example where the endpoint *beats* the interior critical point:

  f(x) = x² on [−3, 1] (§6):
  The maximum is 9 at x = −3, while the interior critical point gives only 0.

So endpoints are not a technicality they are often where the answer lives.

The correct rule: always include both endpoints in the candidate list, and
always evaluate f at them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. CRITICAL NUMBERS VS. ENDPOINTS A CAREFUL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two types of candidates are structurally different, and it is important
not to conflate them.

  CRITICAL NUMBERS
    A point c in the *interior* of the domain (here, in (a, b)) such that
    either f'(c) = 0 or f'(c) does not exist. These are the points where the
    function *might* have a local extremum (or an inflection, or a corner).

    Critical numbers are always *interior* points. Endpoints are not critical
    numbers, by definition.

  ENDPOINTS
    The points a and b themselves. These are always candidates for the
    absolute extrema, regardless of whether f is differentiable there.

    Endpoints are boundary points, not interior points. Their role in the
    closed-interval method is distinct from the role of critical numbers.

Why endpoints are NOT critical numbers:

  The definition of critical number requires the point to be in the interior
  of the domain. At an endpoint, the function is only defined on one side.
  The notion of "local extremum" is not defined at an endpoint in the standard
  way the function cannot have a *neighbourhood* on both sides there.

  But endpoints CAN be absolute extrema. That is why the closed-interval
  method treats them separately: they are candidates for absoluteness, not
  for criticalness.

The combined candidate set:

  Candidates = {a, b} ∪ {critical numbers in (a, b)}

  or, in set notation:

  C = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}.

Every absolute extremum must lie in C. The absolute maximum is the largest
value of f on C, and the absolute minimum is the smallest.

A common mistake:

  "I found all the critical numbers, so I've found all the extrema."
 FALSE. You've found all the *interior* candidates. The endpoints are
  still on the table, and they often win.

The complementary mistake:

  "I'll just check the endpoints and skip the critical points."
 Also FALSE. The interior critical points are often where the extrema are
  (e.g. x = 0 in f(x) = x² on [−3, 1] gives the minimum).

The correct rule:

  Check BOTH. Every candidate matters. Compare all values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. CRITICAL NUMBERS FROM NON-DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The definition of critical number includes points where f' does not exist,
provided f itself is defined there. This second category is often overlooked.

  A critical number c satisfies:
    • c is in the domain of f, AND
    • f'(c) = 0 OR f'(c) does not exist.

  Common sources of critical numbers from non-differentiability:

    (1) Sharp corners: |x| at x = 0; |sin x| at multiples of π.
    (2) Cusps: x^(2/3) at x = 0.
    (3) Vertical tangents: x^(1/3) at x = 0; √x at x = 0 (one-sided).
    (4) Piecewise-defined functions at the "join" points, if the pieces do
        not have matching derivatives.

  Each of these is a candidate for absolute extrema.

Example: f(x) = |x| on [−2, 2].

  f'(0) does not exist (corner), so x = 0 is a critical number. The absolute
  minimum is at x = 0 (value 0).

Example: f(x) = |x² − 1| on [−2, 2].

  Inside [−2, 2]: x² − 1 = 0 at x = ±1. At those points, f'(x) does not exist
  (corners, where the sign of x² − 1 changes). So x = −1 and x = 1 are
  critical numbers.

  Also: for x² − 1 > 0 (i.e. |x| > 1), f(x) = x² − 1 and f'(x) = 2x. For
  x² − 1 < 0 (i.e. |x| < 1), f(x) = −(x² − 1) = 1 − x² and f'(x) = −2x.

  So f'(x) = 2x for |x| > 1, f'(x) = −2x for |x| < 1. Neither is zero
  inside these regions except x = 0 (for |x| < 1). At x = 0: f(0) = 1.

  Evaluate all candidates:
    f(−2) = 3, f(−1) = 0, f(0) = 1, f(1) = 0, f(2) = 3.

  Absolute max = 3 at x = ±2 (endpoints).
  Absolute min = 0 at x = ±1 (corners).

  If we had only solved f'(x) = 0, we would get x = 0 (f(0) = 1) and miss
  both minima. The non-differentiability points are essential.

This is why the closed-interval method explicitly says "critical numbers"
(rather than "solutions of f'(x) = 0") the definition includes both cases,
and both must be checked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ABSOLUTE VS. LOCAL EXTREMA THE DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A clear understanding of absolute vs. local extrema prevents conceptual errors.

  LOCAL EXTREMUM (relative extremum):
    A point where f is highest or lowest *nearby*.
    It need not be highest or lowest *overall*.

  ABSOLUTE EXTREMUM (global extremum):
    A point where f is highest or lowest *overall* (on the whole domain D).

Relationship:

  • Every absolute extremum in the *interior* is a local extremum (if the
    function is differentiable there).
  • An absolute extremum at an *endpoint* is not a local extremum (no function
    exists on one side).
  • Not every local extremum is absolute (some local maxima are smaller than
    other local maxima, or smaller than endpoint values).

Example: f(x) = x³ − 3x on [−2, 2].

  f'(x) = 3x² − 3 = 3(x − 1)(x + 1).
  Critical numbers in (−2, 2): x = −1 and x = 1.

  f(−2) = −8 + 6 = −2.       (endpoint)
  f(−1) = −1 + 3 = 2.        (local max)
  f(1)  = 1 − 3 = −2.        (local min)
  f(2)  = 8 − 6 = 2.         (endpoint)

  Absolute maximum = 2, at x = −1 (local max) AND at x = 2 (endpoint).
  Absolute minimum = −2, at x = −2 (endpoint) AND at x = 1 (local min).

So the absolute maximum is shared by an interior local max and an endpoint.
The local max at x = −1 *happens* to be absolute (its value 2 equals the
endpoint value), but the endpoint also attains it. If the endpoint value had
been larger, the local max would not have been absolute.

Contrast: f(x) = x³ − 3x on [−1, 1].

  Same derivative, critical numbers x = ±1 (both at endpoints now).
  f(−1) = 2, f(1) = −2.
  No interior critical numbers (the critical numbers of f' are at the
  boundary, not strictly inside).

  On [−1, 1], the function has absolute max 2 at x = −1 and absolute min −2
  at x = 1 both at endpoints. The interior of the interval shows f
  increasing then decreasing? No f' = 3x² − 3 = 3(x² − 1) is negative for
  x in (−1, 1), so f is strictly decreasing on [−1, 1]. So the max is at the
  left endpoint and the min at the right endpoint, with no interior extrema
  at all. This is the "monotone on the whole interval" case.

The take-away: the closed-interval method finds *absolute* extrema (global
on the interval). Local extrema are found during the process (they are the
interior critical numbers, evaluated), but the *answer* is determined by
comparison across all candidates not by classification as local vs. absolute
at each point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WHEN THE HYPOTHESES FAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method is guaranteed to work only when the EVT hypotheses
hold. When they fail, the method may still find extrema, but the existence is
no longer guaranteed.

FAILURE 1 DISCONTINUITY ON [a, b]:

  f(x) = 1/x on [−1, 1].

  f is undefined at x = 0 discontinuity. The closed-interval method cannot
  even start: f is not continuous on [−1, 1].

  Analysis: as x → 0⁺, f(x) → +∞. As x → 0⁻, f(x) → −∞. No absolute maximum,
  no absolute minimum on [−1, 1].

  Remedy: split the interval at the discontinuity and analyse each piece
  separately. On [−1, 0) and on (0, 1] the behaviour is different.

FAILURE 2 OPEN INTERVAL (a, b):

  f(x) = x on (0, 1).

  f is continuous, bounded, but the interval is not closed. As x → 0⁺, f(x)
  → 0; as x → 1⁻, f(x) → 1. But f never reaches 0 or 1.

  Analysis: no absolute maximum, no absolute minimum.

  Remedy: for open intervals, check the endpoints' limiting behaviour. If the
  limits at both endpoints are smaller than all interior critical values, the
  infimum is at an endpoint but not attained so no minimum. Similar for the
  maximum. The extrema may or may not exist.

FAILURE 3 UNBOUNDED INTERVAL [a, ∞) or (−∞, b] or (−∞, ∞):

  f(x) = x on [0, ∞).

  f is continuous, closed on the left, but unbounded on the right. As x → ∞,
  f(x) → ∞.

  Analysis: no absolute maximum (the function grows without bound). The
  absolute minimum is at x = 0 (value 0).

  Remedy: analyse the behaviour as x → ±∞ (via limits). If the function tends
  to +∞ in one direction, no maximum exists in that direction. If it tends
  to −∞, no minimum exists.

FAILURE 4 DISCONTINUOUS AT A POINT BUT CONTINUOUS ELSEWHERE:

  f(x) = { x² for x ≠ 1; 5 for x = 1 } on [0, 2].

  f is continuous everywhere except x = 1 (removable discontinuity the
  limit exists but does not equal f(1)).

  The method still works for the continuous portions, but the discontinuity
  point must be checked separately. f(0) = 0, f(2) = 4. On the continuous
  part x² for x ∈ [0, 1) ∪ (1, 2], the function ranges over [0, 4). At
  x = 1, f(1) = 5 a "spike." So f(1) = 5 is the absolute maximum. But
  the EVT does not guarantee this; the continuity hypothesis is violated
  at x = 1, so the theorem is silent. In this case, the maximum does exist
  (the spike is higher than everything else), but on other discontinuous
  functions it might not.

The general principle:

  EVT GUARANTEES existence when hypotheses hold.
  When hypotheses fail, extrema MAY STILL exist but their existence must
  be established by direct argument, not invoked from EVT.

  For problems in this course, continuity and closed intervals are typically
  given. When they are not, check first whether EVT applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. A REAL-WORLD EXAMPLE MAXIMISING AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method is the core of most optimisation applications.

Problem: a farmer has 100 metres of fencing and wants to enclose a rectangular
field against a straight river (no fence needed along the river). What
dimensions maximise the area?

  Step 1 Variables and constraint:
    Let x = length parallel to the river (metres).
    Let y = width perpendicular to the river (metres).

    Fencing: two widths + one length = 100.
    So: 2y + x = 100, giving y = (100 − x)/2 = 50 − x/2.

    Constraints: x ≥ 0 and y ≥ 0, so x ∈ [0, 100].

  Step 2 Objective function (to maximise):
    Area A = x · y = x · (50 − x/2) = 50x − x²/2.

  Step 3 Differentiate:
    A'(x) = 50 − x.

  Step 4 Critical numbers:
    A'(x) = 0 ⇒ x = 50.
    x = 50 is in (0, 100). ✓

  Step 5 Evaluate at critical numbers and endpoints:
    A(0)  = 0 − 0 = 0.
    A(50) = 50 · 50 − 50²/2 = 2500 − 1250 = 1250.
    A(100) = 50 · 100 − 100²/2 = 5000 − 5000 = 0.

  Step 6 Compare:
    Maximum area = 1250 m², attained at x = 50.
    Minimum area = 0, attained at x = 0 and x = 100 (degenerate cases).

  Step 7 Answer:
    The maximum area is 1250 m², achieved when:
      x = 50 m (length parallel to river),
      y = 50 − 25 = 25 m (width).

    So the field should be 50 m by 25 m.

This is the archetype of every optimisation problem: define the objective,
express it as a function of one variable using constraints, restrict the
domain to a closed interval, apply the method, and interpret the answer. Every
optimisation problem in calculus follows this template.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHY THE METHOD IS EXHAUSTIVE THE FORMAL ARGUMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method is not just a heuristic it is a complete algorithm.
Here is the rigorous argument that no extremum can occur outside the candidate
set.

  Claim: If f is continuous on [a, b] and f has an absolute maximum at c ∈
  [a, b], then c is either an endpoint or a critical number.

  Proof (by cases on the location of c):

    Case 1 c = a or c = b: c is an endpoint. Done.

    Case 2 c ∈ (a, b) and f'(c) exists:
      Suppose f'(c) > 0. Then the difference quotient approaches a positive
      limit, so for h small enough (positive), [f(c+h) − f(c)]/h > 0, meaning
      f(c + h) > f(c) contradicting that f(c) is the maximum.
      Suppose f'(c) < 0. Then for h small enough (negative), [f(c+h) − f(c)]/h
      > 0 (ratio of negatives), meaning f(c + h) > f(c) for some h < 0
      same contradiction.
      Therefore f'(c) = 0. So c is a critical number. Done.

    Case 3 c ∈ (a, b) and f'(c) does not exist:
      By the definition of critical number, c is a critical number. Done.

    These cases exhaust all possibilities. QED.

  The same argument applies to the absolute minimum (swap the inequalities).

The key insight from this proof: if f has a maximum at an interior point and
f is differentiable there, then the derivative must be zero. This is the
content of Fermat's theorem (the first-derivative test's foundation). The
closed-interval method is the combination of:

  • Fermat's theorem: interior differentiability + extremum ⇒ f' = 0.
  • The trivial observation: endpoints are always candidates.
  • The definition: non-differentiable points where f is defined are candidates.

Together, these three sources exhaust all possible locations of extrema.

This is why the method is not just "check these three things" it is "check
these three things, and no other point can possibly be the answer." The
method is complete.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the endpoints.
    The most common error. Students solve f'(x) = 0, find critical points,
    evaluate there and forget f(a) and f(b). Endpoints are candidates,
    always. Example: f(x) = x² on [−3, 1] the maximum is at x = −3, not
    at the vertex x = 0.

  Mistake 2: Forgetting critical numbers from non-differentiability.
    The definition of critical number includes points where f' does not
    exist. On |x|, the only critical number is at x = 0 (where f' fails),
    not at any point where f' = 0 (there are none). Missing this skips the
    minimum entirely.

  Mistake 3: Reporting the location but not the value.
    The absolute maximum is a *value* (a number). The location (x = c) is
    auxiliary. "The maximum is x = 3" is incomplete "the maximum value is
    12, attained at x = 3" is complete.

  Mistake 4: Reporting the value but not the location.
    Equally incomplete. "The maximum is 12" without specifying where it
    occurs. The full answer gives both.

  Mistake 5: Confusing local and absolute extrema.
    A local maximum is not necessarily the absolute maximum. On [−1, 3] for
    f(x) = x³ − 3x² + 2, x = 0 is a local max with value 2, and x = 2 is a
    local min with value −2. But whether these are *absolute* depends on the
    endpoint values (here, f(3) = 2 also, so the local max at x = 0 is also
    the absolute max; but if the interval were [−1, 2], the endpoint f(−1) =
    −2 would equal the local min, and if the interval were different, the
    local extrema might not be absolute). The method's comparison step is
    what determines absoluteness.

  Mistake 6: Including critical numbers outside the interval.
    Solving f'(x) = 0 may give critical numbers outside [a, b]. These must be
    excluded. Example: f(x) = x + 4/x on [1, 5] has critical numbers x = ±2
    from f'(x) = 0; only x = 2 is in [1, 5]. Including x = −2 would introduce
    a spurious candidate.

  Mistake 7: Assuming continuity without checking.
    EVT requires continuity. If f has a discontinuity in [a, b], the method
    may not work, and extrema may not exist. Check continuity first. For
    example, f(x) = 1/x is not continuous at x = 0, so [−1, 1] is not a
    valid interval for the closed-interval method.

  Mistake 8: Missing the distinction between endpoints and critical numbers.
    Endpoints are NOT critical numbers (by definition, critical numbers are
    interior). But endpoints ARE candidates. Both must be checked. Treating
    them as the same category leads to errors (e.g. thinking an endpoint can
    be "a critical point" and then confusing definitions).

  Mistake 9: Stopping after finding critical numbers.
    "I found the critical numbers, I'm done." No you must evaluate f at
    each critical number and at each endpoint, and compare. The critical
    numbers are just candidates; the comparison determines which is the
    actual extremum.

  Mistake 10: Using the derivative's sign to determine absoluteness.
    The derivative tells you local behaviour, not global. The absolute maximum
    is determined by comparison of *values*, not by sign analysis. f'(c) = 0
    and f' changing sign from + to − tells you c is a *local* maximum; it
    does not tell you c is the *absolute* maximum (which requires comparing
    f(c) to f(a), f(b), and f at other critical points).

  Mistake 11: Forgetting to report all locations.
    If the absolute maximum occurs at multiple points (e.g. x = 0 and x = 3
    in the §5 example), report all of them. Reporting only one is incomplete.

  Mistake 12: Arithmetic errors in evaluating f.
    The method's correctness depends on correct evaluation. Careless
    arithmetic (especially with negative numbers, fractions, or high powers)
    produces wrong answers. Work carefully, and double-check.

  Mistake 13: Applying the method on an open interval.
    On (a, b), the endpoints are excluded, so the method as stated does not
    apply. Extrema may not exist, or may occur only as limits. The method
    requires [a, b].

  Mistake 14: Assuming f'(x) = 0 gives the extrema.
    f'(x) = 0 gives the *candidates* (interior stationary points). Whether
    they are extrema local or absolute requires further analysis. On
    f(x) = x³ at x = 0, f'(0) = 0 but there is no extremum (saddle point).

  Mistake 15: Ignoring the endpoints' physical meaning in applications.
    In optimisation problems, endpoints often correspond to physical
    constraints (e.g. x = 0 means zero production, x = capacity means full
    production). These are often the locations of the optimal solution. In
    applied problems, always ask: "could the answer be at a boundary?" If
    yes, check the boundary.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Absolute maximum at c:   f(c) ≥ f(x) for all x in D.
    Absolute minimum at c:   f(c) ≤ f(x) for all x in D.
    Local maximum at c:      f(c) ≥ f(x) for x in some open neighbourhood of c.
    Local minimum at c:      f(c) ≤ f(x) for x in some open neighbourhood of c.
    Critical number:         c in interior of domain, with f'(c) = 0 or
                             f'(c) does not exist.

  EXTREME VALUE THEOREM
    f continuous on closed [a, b] ⇒ absolute max and min exist on [a, b].

  THE CLOSED-INTERVAL METHOD
    1. Verify f is continuous on [a, b].
    2. Compute f'(x).
    3. Find all critical numbers in (a, b): solve f'(x) = 0; identify points
       where f'(x) does not exist.
    4. Evaluate f at each critical number in (a, b).
    5. Evaluate f(a) and f(b).
    6. Compare all values:
         max = largest value (absolute maximum).
         min = smallest value (absolute minimum).
    7. Report as "value at location" (all locations if multiple).

  THE CANDIDATE FORMULA
    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}
    Absolute maximum = max{ f(x) : x ∈ Candidates }
    Absolute minimum = min{ f(x) : x ∈ Candidates }

  THE PROCEDURE (short form)
    Differentiate → Find critical numbers → Check endpoints →
    Evaluate → Compare → Report

  WHY IT IS EXHAUSTIVE
    Fermat's theorem: interior extremum + differentiability ⇒ f' = 0.
    Endpoints are trivially candidates (one-sided context).
    Non-differentiable points are candidates by definition.
    These exhaust all possible locations.

  WHEN THE METHOD APPLIES
    f continuous on closed, bounded [a, b].

  WHEN IT FAILS
    Open interval (endpoints excluded): extrema may be attained only in the limit.
    Unbounded interval: extrema may be infinite.
    Discontinuity inside [a, b]: extrema may not exist.

  SPECIAL CASES
    f'(x) = 0 has no solution in (a, b) ⇒ extrema are at endpoints only.
    f'(x) does not exist inside (a, b) ⇒ those points are critical numbers
    (e.g. corners of |x|).
    Multiple occurrences of the extremum ⇒ report all locations.

  WORKED EXAMPLES (summary)
    f(x) = x³ − 3x² + 2 on [−1, 3]:
      Max 2 at x = 0 and x = 3; Min −2 at x = −1 and x = 2.
    f(x) = x² on [−3, 1]:
      Max 9 at x = −3; Min 0 at x = 0.
    f(x) = |x| on [−2, 2]:
      Max 2 at x = ±2; Min 0 at x = 0.
    f(x) = x + 4/x on [1, 5]:
      Max 29/5 at x = 5; Min 4 at x = 2.

  COMMON PITFALLS
    Forgetting endpoints (the #1 mistake).
    Forgetting non-differentiable critical points.
    Confusing local vs. absolute extrema.
    Including critical numbers outside (a, b).
    Reporting only one of value and location.

  RELATIONSHIP TO OPTIMISATION
    Every optimisation problem is: define objective → reduce to one variable →
    restrict to a closed interval → apply closed-interval method → interpret.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The absolute extrema of a continuous function on a closed interval occur at
  critical numbers (where f' = 0 or f' does not exist) or at the endpoints
  and nowhere else. The closed-interval method is a complete algorithm for
  finding them.

The five operational truths:

  1. EVT guarantees existence.
       Continuity on a closed, bounded interval is enough to guarantee that
       the absolute maximum and minimum exist. This is not a triviality
       it is the reason the search is guaranteed to succeed. On open
       intervals, unbounded intervals, or discontinuous functions, the
       extrema may fail to exist, and no amount of searching can help.

  2. The candidate set is exhaustive.
       Fermat's theorem (interior extremum + differentiability ⇒ f' = 0)
       plus the trivial observation (endpoints are candidates) plus the
       definition (non-differentiable points are candidates) exhaust all
       possible locations. There are no other possibilities.

  3. Endpoints are just as important as critical numbers.
       Endpoints are not a technicality they are often where the answer
       lives. On f(x) = x² on [−3, 1], the maximum is at an endpoint. On
       f(x) = x³ − 3x² + 2 on [−1, 3], the maximum is *shared* between an
       interior point and an endpoint. In applied optimisation, the
       boundary of the feasible region is often optimal.

  4. Critical numbers include non-differentiability.
       The definition of critical number includes points where f' fails to
       exist. On functions with corners (|x|), cusps (x^(2/3)), or vertical
       tangents (x^(1/3)), these are the critical numbers. Solving only
       f'(x) = 0 misses them entirely.

  5. The comparison determines absoluteness.
       The absolute extremum is determined by comparing values not by
       sign analysis of f', not by local-extremum classification, not by
       assumption. Evaluate at every candidate, compare, and report.

The connection to the rest of calculus:

  The closed-interval method is the first comprehensive optimisation
  technique the algorithm that answers "what are the highest and lowest
  values?" for any continuous function on a closed interval. It is:

    • The culmination of the differentiation rules: apply Power, Product,
      Quotient, Chain (and General Power) to compute f'(x), then apply the
      closed-interval method to find extrema.

    • The first application of the derivative to real optimisation: in
      every applied optimisation problem, one reduces the objective to a
      function of one variable on a closed interval, then applies the
      closed-interval method.

    • The foundation of the first-derivative and second-derivative tests:
      the interior critical points found in the method can be classified as
      local maxima, local minima, or saddle points using sign analysis
      (first-derivative test) or the concavity (second-derivative test).
      But classification is not needed to find *absolute* extrema it is
      needed for full understanding.

    • The gateway to more advanced optimisation: constrained optimisation
      (Lagrange multipliers), global optimisation (where the domain may be
      unbounded or non-convex), and numerical optimisation (where the
      method's exactness is replaced by iterative approximation) all
      generalise the closed-interval method's core idea.

  The single most important formula:
    Absolute max = max{f(a), f(b), f(c₁), f(c₂), ...}
    Absolute min = min{f(a), f(b), f(c₁), f(c₂), ...}
    where c₁, c₂, ... are the critical numbers in (a, b).

  The single most important discipline:
    Check every candidate. Never skip the endpoints. Never skip the
    non-differentiable critical numbers. The method is exhaustive, but only
    if you actually evaluate every candidate. The comparison step is what
    turns a list of candidates into the answer.
  `,
  examples: [
    "f(x) = x³ − 3x² + 2 on [−1, 3]: f'(x) = 3x(x − 2); critical x = 0, 2; endpoints −1, 3; values f(−1) = −2, f(0) = 2, f(2) = −2, f(3) = 2; max 2 at x = 0 and x = 3; min −2 at x = −1 and x = 2",
    "f(x) = x² on [−3, 1]: f'(x) = 2x; critical x = 0; endpoints −3, 1; values f(−3) = 9, f(0) = 0, f(1) = 1; max 9 at x = −3 (endpoint!); min 0 at x = 0",
    "f(x) = |x| on [−2, 2]: f'(x) = ±1 for x ≠ 0, undefined at x = 0; critical x = 0 (non-differentiable); endpoints −2, 2; values f(−2) = 2, f(0) = 0, f(2) = 2; max 2 at x = ±2; min 0 at x = 0",
    "f(x) = x + 4/x on [1, 5]: f'(x) = 1 − 4/x²; critical x = 2 (only, since x = −2 outside); endpoints 1, 5; values f(1) = 5, f(2) = 4, f(5) = 29/5; max 29/5 at x = 5; min 4 at x = 2",
    "f(x) = x√(4 − x²) on [0, 2]: f'(x) = (4 − 2x²)/√(4 − x²); critical x = √2; endpoints 0, 2; values f(0) = 0, f(√2) = 2, f(2) = 0; max 2 at x = √2; min 0 at x = 0 and x = 2",
    "f(x) = x³ − 3x on [−2, 2]: f'(x) = 3x² − 3 = 3(x−1)(x+1); critical x = ±1; endpoints −2, 2; values f(−2) = −2, f(−1) = 2, f(1) = −2, f(2) = 2; max 2 at x = −1 and x = 2; min −2 at x = −2 and x = 1",
    "f(x) = x³ − 3x on [−1, 1]: critical x = ±1 (at endpoints, not interior); values f(−1) = 2, f(1) = −2; max 2 at x = −1; min −2 at x = 1 (monotone decreasing on interval, extrema at endpoints)",
    "f(x) = x² on [0, 2]: f'(x) = 2x; critical x = 0 (endpoint); values f(0) = 0, f(2) = 4; max 4 at x = 2; min 0 at x = 0 (increasing on entire interval extrema at endpoints)",
    "f(x) = x on [0, 5]: f'(x) = 1 (never 0); no interior critical numbers; values f(0) = 0, f(5) = 5; max 5 at x = 5; min 0 at x = 0 (monotone both extrema at endpoints)",
    "f(x) = (x − 2)² on [0, 4]: f'(x) = 2(x − 2); critical x = 2; endpoints 0, 4; values f(0) = 4, f(2) = 0, f(4) = 4; max 4 at x = 0 and x = 4; min 0 at x = 2 (parabola vertex is interior minimum)",
    "f(x) = |x² − 1| on [−2, 2]: critical x = ±1 (non-differentiable corners where x² − 1 changes sign) and x = 0 (f' = 0 for |x| < 1); endpoints −2, 2; values f(−2) = 3, f(−1) = 0, f(0) = 1, f(1) = 0, f(2) = 3; max 3 at x = ±2; min 0 at x = ±1",
    "Application (maximising area): 100 m fencing, river on one side; x + 2y = 100; A = x(50 − x/2) = 50x − x²/2 on [0, 100]; A'(x) = 50 − x; critical x = 50; A(0) = 0, A(50) = 1250, A(100) = 0; max area 1250 m² at x = 50 m, y = 25 m",
    "EVT guarantees existence: f continuous on closed [a, b] ⇒ absolute max and min exist",
    "EVT fails on open intervals: f(x) = x on (0, 1) has no max or min (values approach 0 and 1 but never reach them)",
    "EVT fails on unbounded intervals: f(x) = x on [0, ∞) has no absolute maximum (grows without bound)",
    "EVT fails on discontinuities: f(x) = 1/x on [−1, 1] has no max or min (undefined at 0, unbounded nearby)",
    "The candidate set: {a, b} ∪ {c ∈ (a,b) : f'(c) = 0 or f'(c) DNE}",
    "Why exhaustive: Fermat's theorem (interior extremum + differentiable ⇒ f' = 0) + endpoints are trivially candidates + non-differentiable points are candidates by definition",
    "Common error: forgetting endpoints (f(x) = x² on [−3, 1] max is at x = −3, not vertex x = 0)",
    "Common error: forgetting non-differentiable critical points (f(x) = |x| only critical is x = 0 where f' DNE)",
    "Common error: reporting location only or value only need both: 'maximum value 12 at x = 3'",
    "Common error: confusing local and absolute extrema local max not necessarily global max",
    "Common error: including critical numbers outside (a, b) filter to interior candidates",
    "Common error: assuming continuity must check first (f(x) = 1/x has no EVT on [−1, 1])",
    "Common error: solving f'(x) = 0 and stopping must evaluate and compare at all candidates",
    "Common error: applying method to open interval endpoints excluded, EVT does not apply",
    "Common error: reporting only one location when the extremum occurs at multiple points",
    "Procedure: verify continuity → differentiate → find critical numbers in (a,b) → evaluate at critical numbers and endpoints → compare → report",
    "Connection to optimisation: every optimisation problem reduces to this method on a closed interval",
  ],
};

export default topic;