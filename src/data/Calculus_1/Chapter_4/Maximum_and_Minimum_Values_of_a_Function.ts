// filename: maximum-and-minimum-values-of-a-function.ts

const topic = {
  id: "maximum-and-minimum-values-of-a-function",
  title: "Maximum and Minimum Values of a Function A Calculus Perspective",
  summary:
    "The largest and smallest outputs of a function over a domain: absolute (global) extrema, local (relative) extrema, the distinction between the extremum value and the point where it occurs, critical points (where f' = 0 or f' does not exist), the First and Second Derivative Tests, the Extreme Value Theorem and its three hypotheses, and the closed-interval method for finding absolute extrema on [a, b]. This treatment develops the definitions, the classification of extrema, the connection to monotonicity and concavity, the failure modes of each theorem, and the role of extrema as the foundation of optimisation.",
  details: `
The maximum and minimum values of a function are the largest and smallest outputs it produces over a given domain. The search for these values is the central problem of optimisation the question of "what is the best or worst possible outcome?" and it is the point at which the derivative becomes a decision-making tool.

The one-sentence idea:

  The maximum and minimum values of a function are the largest and smallest
  values it attains on a domain; the derivative identifies where they can
  occur, and comparison identifies where they do occur.

The one-formula summary:

  Absolute maximum at c:  f(c) ≥ f(x)  for all x in D.
  Absolute minimum at c:  f(c) ≤ f(x)  for all x in D.
  Local maximum at c:     f(c) ≥ f(x)  for x near c (interior, typically f'(c) = 0).
  Local minimum at c:     f(c) ≤ f(x)  for x near c (interior, typically f'(c) = 0).

  Candidates for absolute extrema on [a, b]:
    {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MAXIMUM VALUE THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The maximum value of a function f on a domain D is the largest value the function attains on D.

  Formal definition:

    f has a maximum value at c ∈ D if:
      f(c) ≥ f(x)   for every x ∈ D.

    The value f(c) is the maximum value; the point c is where it occurs.

Structural points:

  • The maximum value is a *number* the largest output of the function.
  • The location of the maximum is an *input* the x-value where that output is produced.
  • The maximum *point* on the graph is an ordered pair (c, f(c)).
  • The maximum value is unique (there is only one largest value), but the
    location may not be unique several x-values may produce the same maximum.

Example: f(x) = −x² + 4 on [−2, 2].

  The graph is a downward-opening parabola with vertex at (0, 4).

  f(0) = 4.
  f(±2) = 0.
  For all x ∈ [−2, 2]: f(x) ≤ 4, with equality only at x = 0.

  So the maximum value is 4, occurring at x = 0.
  The maximum point on the graph is (0, 4).

Why the definition matters:

  • It establishes the *global* comparison: the maximum is not just "higher than nearby" but "higher than everything in D."
  • It separates the question "what is the highest value?" from "where does it occur?" both are part of a complete answer.
  • It applies to any domain D (an interval, a union of intervals, all of ℝ). On a closed interval [a, b], the Extreme Value Theorem guarantees a maximum exists (under continuity §10).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MINIMUM VALUE THE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The minimum value of f on a domain D is the smallest value the function attains on D.

  Formal definition:

    f has a minimum value at c ∈ D if:
      f(c) ≤ f(x)   for every x ∈ D.

    The value f(c) is the minimum value; the point c is where it occurs.

Structural points:

  • The minimum value is the smallest output the "worst case" if we are
    maximizing, or the "best case" if we are minimizing (e.g. cost, distance,
    material).
  • Like the maximum, the minimum value is unique but the location may not be.
  • The minimum is a global comparison no other point in D produces a
    smaller output.

Example: f(x) = x² − 4x + 5.

  Complete the square: f(x) = (x − 2)² + 1.

  Since (x − 2)² ≥ 0 for all x, f(x) ≥ 1 for all x, with equality at x = 2.

  Minimum value = 1, occurring at x = 2.
  Minimum point: (2, 1).

Geometric reading: the minimum is the lowest point of the graph on D. On a
closed interval, both the maximum and the minimum exist (EVT, §10); on an
open interval, they may not (§11).

The pair of extrema maximum and minimum together gives the full range
of the function on D:

  Range of f on D  =  [absolute minimum value, absolute maximum value].

Finding the range is equivalent to finding the two extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. VALUE VS. LOCATION VS. POINT A CRITICAL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every extremum has three related descriptions, and conflating them is one of the most common sources of errors in optimisation.

  THE VALUE:
    The extremum value is the number f(c) the actual largest or smallest
    output of the function.

  THE LOCATION:
    The location of the extremum is the input c where the extremum occurs
    the x-value.

  THE POINT:
    The extremum point on the graph is the ordered pair (c, f(c)).

Example: f(x) = x² − 4x + 5 has a minimum at (2, 1).

  • Minimum value:       1
  • Location:            x = 2
  • Minimum point:       (2, 1)

In an application, the three parts typically have different units:

  • Value:  the number being optimised (dollars, area, feet, etc.).
  • Location: the decision variable (production level, side length, time, etc.).
  • Point: rarely meaningful in applied contexts (the abstract pair).

The three failure modes:

  Failure 1 Reporting only the location:
    "The maximum is x = 3."
    Incomplete: 3 is where the maximum occurs, not what the maximum value is.
    (And if f(3) = −7, then "the maximum is 3" sounds absurd 3 is the input,
    not the output.)

  Failure 2 Reporting only the value:
    "The maximum is 12."
    Incomplete: 12 is the highest output, but where does it occur? In
    applications, the location is often what the decision-maker needs.

  Failure 3 Conflating value and location:
    "The maximum profit is 40 units."
    Nonsensical: 40 units is the production level; profit is in dollars.

The discipline: always report both the value and the location, with units.

  Complete answer:  "The maximum area is 100 m², occurring when the rectangle
                     is 10 m × 10 m."
  Incomplete:       "The maximum is 100."
  Wrong:            "The maximum is 10."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ABSOLUTE (GLOBAL) EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An absolute (or global) extremum is a maximum or minimum over the *entire* domain D:

  ABSOLUTE MAXIMUM
    f(c) ≥ f(x)   for every x ∈ D.

  ABSOLUTE MINIMUM
    f(c) ≤ f(x)   for every x ∈ D.

The word "absolute" contrasts with "local" (§5): the absolute extremum is the extremum of the whole domain, not just a neighbourhood.

Key properties:

  • The absolute maximum value is unique; the location may not be.
  • Not every function has an absolute maximum (or minimum). Examples:
    • f(x) = x on ℝ: unbounded, no absolute max or min.
    • f(x) = x² on ℝ: no absolute max (grows to ∞), absolute min 0 at x = 0.
    • f(x) = e^x on ℝ: no absolute max, no absolute min (approaches 0 but
      never reaches it infimum is 0, but not attained).
  • On a closed interval with continuity, the Extreme Value Theorem (§10)
    guarantees both absolute extrema exist.

Worked example: f(x) = −x² + 6x on [0, 6].

  Complete the square: f(x) = −(x² − 6x) = −(x² − 6x + 9 − 9) = −(x − 3)² + 9.

  The highest point is at x = 3, giving f(3) = 9.
  f(0) = 0, f(6) = 0.

  Absolute maximum = 9 at x = 3.
  Absolute minimum = 0, at x = 0 and x = 6 (both endpoints).

The problem of finding absolute extrema on a closed interval is solved by the *closed-interval method* (§12).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LOCAL (RELATIVE) EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A local (or relative) extremum is a maximum or minimum over a *small neighbourhood* of a point, not necessarily over the whole domain:

  LOCAL MAXIMUM
    f(c) ≥ f(x)   for every x in some open interval around c (intersected with D).

  LOCAL MINIMUM
    f(c) ≤ f(x)   for every x in some open interval around c (intersected with D).

Intuition: the local maximum is a "peak" of the graph in a small neighbourhood higher than nearby points, but perhaps lower than some distant points. The local minimum is a "valley" lower than nearby points, but perhaps higher than some distant ones.

Key properties:

  • A function can have *many* local maxima and minima.
  • A local extremum cannot occur at an endpoint of a closed interval (no
    two-sided neighbourhood exists there), but endpoints can be *absolute*
    extrema.
  • For a differentiable function, every local extremum in the interior
    occurs at a critical point where f'(c) = 0 (Fermat's theorem).

Example: a function with multiple local extrema.

  Consider a graph with two peaks (values 10 and 15) and two valleys (values
  2 and −3).

  Local maxima at both peaks: 10 and 15.
  Local minima at both valleys: 2 and −3.
  Absolute maximum = 15 (the higher peak).
  Absolute minimum = −3 (the deeper valley).

  The local extrema at 10 and 2 are *not* absolute they are local only.

This example shows that local vs. absolute is a distinction of *scope*, not of *sign*. Every absolute extremum in the interior is also a local extremum, but not conversely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ABSOLUTE VS. LOCAL THE RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relationship between absolute and local extrema is subtle and important.

  THE ONE-WAY IMPLICATIONS:

    Interior absolute extremum  ⇒  local extremum.
    Interior local extremum     ⇏  absolute extremum.

    Endpoint extremum  ⇏  local extremum (no two-sided neighbourhood).
    Endpoint extremum  ⇒  possibly absolute.

  In words:

    • If the absolute maximum occurs in the *interior* of the domain, it is
      also a local maximum (because it's the highest value not just globally
      but also in a small neighbourhood).
    • If it occurs at an *endpoint*, it is not a local maximum (no
      two-sided neighbourhood exists).
    • A local maximum is not necessarily the absolute maximum (there might
      be other peaks, or an endpoint value might be higher).

  CRITICAL CASE:

    The absolute maximum can occur at an endpoint *without being a local
    maximum at all*.

    Example: f(x) = x² on [−3, 1].
      Absolute maximum = 9 at x = −3 (endpoint, not a local max).
      Absolute minimum = 0 at x = 0 (interior, is a local min).
      f'(0) = 0 (critical point).

      At x = −3, the "graph goes up to the left" in the abstract (it doesn't
      exist to the left of −3 in the domain), so it's a "corner" of the domain
     an endpoint, not a local peak.

  WHY THIS MATTERS:

    The closed-interval method (§12) checks both critical points and
    endpoints precisely because the absolute extrema can occur at either.
    Checking only critical points misses endpoint extrema; checking only
    endpoints misses interior extrema.

  THE NUMBER OF EXTREMA:

    • Absolute maximum: one value (unique), possibly multiple locations.
    • Absolute minimum: one value (unique), possibly multiple locations.
    • Local maxima: potentially many.
    • Local minima: potentially many.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. CRITICAL POINTS THE CANDIDATES FOR LOCAL EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A critical point (or critical number) is a point in the *interior* of the domain where either the derivative is zero or the derivative does not exist.

  Definition:

    c is a critical number of f if:
      (i)  c is in the interior of the domain of f, AND
      (ii) f'(c) = 0 or f'(c) does not exist.

The two types of critical number:

  TYPE 1 STATIONARY POINT (f'(c) = 0):

    The tangent line is horizontal at c. The function is "momentarily flat."

    Examples:
      f(x) = x² at x = 0: f'(x) = 2x, f'(0) = 0. Stationary point at 0.
      f(x) = x³ at x = 0: f'(x) = 3x², f'(0) = 0. Stationary point at 0
        (but not an extremum it's an inflection).
      f(x) = sin x at x = π/2: f'(x) = cos x, f'(π/2) = 0. Stationary point.

  TYPE 2 NON-DIFFERENTIABLE POINT (f'(c) does not exist):

    The graph has a corner, cusp, or vertical tangent at c.

    Examples:
      f(x) = |x| at x = 0: f'(0) does not exist (corner).
      f(x) = x^(2/3) at x = 0: f'(0) does not exist (cusp).
      f(x) = x^(1/3) at x = 0: f'(0) does not exist (vertical tangent).

Why critical points matter:

  FERMAT'S THEOREM:

    If f has a local extremum at c and f is differentiable at c,
    then f'(c) = 0.

  Equivalently: local extrema can occur only at critical points or
  at non-differentiable points (which are also critical).

  So the critical points are the *only possible locations* of local extrema
  (in the interior). Every local extremum is at a critical point, but not
  every critical point is a local extremum (§8, §9).

The gap between "critical" and "extremum":

  Not every critical point is an extremum. A stationary point can be:
    • A local maximum (f' changes + to −).
    • A local minimum (f' changes − to +).
    • Neither (f' does not change sign an inflection, as with x³ at 0).

  The First and Second Derivative Tests (§8, §9) distinguish these.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE FIRST DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The First Derivative Test classifies a critical point c by examining the sign of f' on either side of c.

  THE TEST:

    Suppose c is a critical number of continuous f, and f is differentiable
    on a punctured interval (c − δ, c + δ) \ {c}.

    • If f' changes from + to − at c (positive before c, negative after c),
      then f has a LOCAL MAXIMUM at c.

    • If f' changes from − to + at c (negative before c, positive after c),
      then f has a LOCAL MINIMUM at c.

    • If f' does not change sign at c (positive on both sides, or negative on
      both sides), then f has NEITHER a local maximum nor a local minimum at c
      (c is an inflection point or a plateau).

  SIGN TABLE REPRESENTATION:

    c is a local maximum:
      f' | +  +  +  0  −  −  −
          
           increasing → decreasing

    c is a local minimum:
      f' | −  −  −  0  +  +  +
          
           decreasing → increasing

    c is neither:
      f' | +  +  +  0  +  +  +
          
           increasing → increasing (inflection)

Worked example: f(x) = x³ − 3x² + 2.

  f'(x) = 3x² − 6x = 3x(x − 2). Critical numbers: x = 0, x = 2.

  Sign analysis of f':

    x < 0:        f'(x) = 3x(x−2) > 0 (negative × negative = positive).
    0 < x < 2:    f'(x) < 0 (positive × negative = negative).
    x > 2:        f'(x) > 0 (positive × positive = positive).

  Sign table:

    f' | +  0  −  0  +
         x=0      x=2

  Classification:
    At x = 0: f' changes + to −, so LOCAL MAXIMUM. f(0) = 2.
    At x = 2: f' changes − to +, so LOCAL MINIMUM. f(2) = −2.

Structural observation:

  The First Derivative Test is *local* it classifies the critical point
  by looking only at a neighbourhood. It does not tell you whether the local
  extremum is the absolute extremum; for that, you need to compare against
  other critical points and endpoints (the closed-interval method, §12).

  But the sign information it provides (increasing before, decreasing after
  for a max; decreasing before, increasing after for a min) is *exactly*
  what's needed to know the qualitative shape of the graph near each critical
  point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE SECOND DERIVATIVE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Second Derivative Test classifies a stationary point (f'(c) = 0) by examining the concavity of f at c.

  THE TEST:

    Suppose f'(c) = 0 and f''(c) exists.

    • If f''(c) > 0 (concave up at c), then f has a LOCAL MINIMUM at c.

    • If f''(c) < 0 (concave down at c), then f has a LOCAL MAXIMUM at c.

    • If f''(c) = 0 (or f''(c) does not exist), the test is INCONCLUSIVE.
      Use the First Derivative Test instead.

  INTUITION:

    At a stationary point, the tangent is horizontal. If the graph is
    concave up there (f'' > 0), the horizontal tangent is at the bottom of
    a "cup" a local minimum.

    If the graph is concave down there (f'' < 0), the horizontal tangent is
    at the top of a "cap" a local maximum.

    If the graph is flat (f'' = 0), the horizontal tangent might be at an
    inflection (no extremum) hence inconclusive.

Worked example 1: f(x) = x² − 4x + 5.

  f'(x) = 2x − 4, f'(2) = 0. Critical point at x = 2.
  f''(x) = 2 > 0 everywhere.

  Since f''(2) = 2 > 0, x = 2 is a LOCAL MINIMUM. f(2) = 1.

  (This matches the geometric picture: an upward parabola with a minimum
  at its vertex.)

Worked example 2: f(x) = −x² + 4.

  f'(x) = −2x, f'(0) = 0. Critical point at x = 0.
  f''(x) = −2 < 0 everywhere.

  Since f''(0) = −2 < 0, x = 0 is a LOCAL MAXIMUM. f(0) = 4.

Worked example 3 (inconclusive): f(x) = x³.

  f'(x) = 3x², f'(0) = 0. Critical point at x = 0.
  f''(x) = 6x, f''(0) = 0.

  The Second Derivative Test is inconclusive.

  Apply the First Derivative Test: f'(x) = 3x² ≥ 0 on both sides of 0, with
  equality only at 0. So f' does NOT change sign at 0. Hence x = 0 is neither
  a local max nor a local min (it's an inflection).

Worked example 4 (mixed): f(x) = x⁴ − 2x².

  f'(x) = 4x³ − 4x = 4x(x² − 1) = 4x(x−1)(x+1).
  Critical numbers: x = −1, 0, 1.

  f''(x) = 12x² − 4.

  At x = −1: f''(−1) = 12 − 4 = 8 > 0 → local minimum.
  At x = 0:  f''(0) = −4 < 0 → local maximum.
  At x = 1:  f''(1) = 12 − 4 = 8 > 0 → local minimum.

  So the graph has two minima (at x = ±1) and one maximum (at x = 0). The
  values: f(±1) = 1 − 2 = −1, f(0) = 0. This is a "W-shaped" curve with
  two troughs and a central peak.

The Second Derivative Test's limitation:

  • It only works at *stationary* points (f'(c) = 0). If f'(c) does not exist
    (corner, cusp, vertical tangent), the test is silent.

  • It is inconclusive when f''(c) = 0. In that case, use the First Derivative
    Test.

  • When it works (f''(c) ≠ 0), it is usually faster than the First Derivative
    Test, because f''(c) is a single number to compute rather than a sign
    analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE EXTREME VALUE THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Extreme Value Theorem (EVT) is the existence theorem for absolute extrema on closed intervals.

  EXTREME VALUE THEOREM:

    If f is continuous on a closed, bounded interval [a, b], then f attains
    both an absolute maximum and an absolute minimum on [a, b].

    That is, there exist c, d ∈ [a, b] such that:
      f(d) ≤ f(x) ≤ f(c)   for every x ∈ [a, b].

  The hypotheses (all three are necessary):

    (1) f is continuous on [a, b].
    (2) The interval is closed: [a, b], not (a, b).
    (3) The interval is bounded: a and b are finite.

Failure of each hypothesis counterexamples:

  CONTINUITY FAILS:

    f(x) = 1/x on [−1, 1].

    f is undefined at x = 0, so not continuous on [−1, 1]. There is no
    absolute maximum (f → +∞ as x → 0⁺) and no absolute minimum (f → −∞ as
    x → 0⁻).

    f(x) = { 1/x for x ≠ 0; 0 for x = 0 } (with a value at 0).

    f is defined at 0 but not continuous. f is unbounded on [−1, 1]
    (approaching 0 from either side gives arbitrarily large values).
    No absolute maximum.

  CLOSEDNESS FAILS:

    f(x) = x on (0, 1).

    Continuous, bounded, but on an open interval. f(x) → 0 as x → 0⁺ and
    f(x) → 1 as x → 1⁻, but f never attains 0 or 1 (no x ∈ (0, 1) with
    f(x) = 0 or f(x) = 1).

    No absolute maximum, no absolute minimum.

  BOUNDEDNESS FAILS:

    f(x) = x on [0, ∞).

    Continuous, closed on the left, but not bounded on the right.
    f(x) → ∞ as x → ∞, so no absolute maximum. The absolute minimum is 0
    at x = 0.

    f(x) = x on ℝ = (−∞, ∞).

    Continuous, but unbounded both ways. No absolute max, no absolute min.

The EVT is *sharp*: each hypothesis matters. Removing any one allows the conclusion to fail.

The EVT's practical role:

  • Guarantees that a search for absolute extrema will succeed the answer
    exists before we compute it.
  • Justifies the closed-interval method (§12): since the extrema exist,
    and since they can only occur at critical points or endpoints, checking
    those candidates will find them.
  • Provides the existence half of every optimization problem with a closed
    interval constraint.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WHY CLOSED INTERVALS MATTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closedness of [a, b] is not a technicality it is what makes the extrema *attained* rather than *approached*.

  THE ESSENTIAL DIFFERENCE:

    On a closed interval [a, b], the endpoints are part of the domain. If the
    function's highest value "should occur at the boundary," the boundary is
    available the function attains that value at x = a or x = b.

    On an open interval (a, b), the endpoints are excluded. If the function's
    highest value "would occur at the boundary," the boundary is unavailable
    the function approaches but never reaches it. The supremum exists as a
    number, but is not attained.

Example: f(x) = x on the interval.

  On (0, 1): no max, no min. f approaches 0 and 1 but never attains them.
  On [0, 1]: max 1 at x = 1; min 0 at x = 0. Both attained.

Example: f(x) = x² on the interval.

  On (−2, 2): min 0 at x = 0 (interior, attained); no max (approaches 4
  as x → ±2 but doesn't attain 4 would occur at x = ±2, which are excluded).

  On [−2, 2]: max 4 at x = ±2; min 0 at x = 0. Both attained.

The practical consequence:

  • Every optimization problem posed on a closed interval is guaranteed
    a solution (if f is continuous). This is the EVT.
  • Optimization problems on open or unbounded intervals may or may not
    have solutions. The supremum/infimum might be approached but not attained
   so the "best possible outcome" might not exist as an achievable value.

  For an open-interval problem, the extrema (if they exist) must be established
  by a separate argument typically by analyzing the behaviour at the
  boundaries via limits, and showing that the interior critical points (or
  the function's values) dominate the boundary limits.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE CLOSED-INTERVAL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The closed-interval method is the complete algorithm for finding absolute extrema on [a, b].

  THE PROCEDURE:

    Given f continuous on [a, b]:

    Step 1 Find f'(x).

    Step 2 Find all critical numbers in (a, b):
      Solve f'(x) = 0. Identify points where f'(x) does not exist (but f is
      defined). Keep only those in the open interval (a, b).

    Step 3 Evaluate f at each critical number.

    Step 4 Evaluate f at both endpoints: f(a) and f(b).

    Step 5 Compare all values:
      The LARGEST is the absolute maximum.
      The SMALLEST is the absolute minimum.

    Step 6 Report both the value and all locations where it occurs.

Why the procedure is exhaustive:

  Suppose f has an absolute maximum at c ∈ [a, b]. Then either:

    • c = a or c = b (endpoint Step 4 covers this).
    • c ∈ (a, b) and f'(c) = 0 (stationary Step 2 covers this).
    • c ∈ (a, b) and f'(c) does not exist (non-differentiable Step 2 covers
      this).

  (This is Fermat's theorem: an interior extremum of a differentiable function
  must be at a critical point.)

  These three cases exhaust all possibilities. So checking all critical numbers
  and both endpoints exhausts the candidates.

Worked example: f(x) = x³ − 3x² + 2 on [−1, 3].

  Step 1: f'(x) = 3x² − 6x = 3x(x − 2).

  Step 2: Critical numbers from f'(x) = 0: x = 0, x = 2. Both in (−1, 3). ✓
    No non-differentiable points (f is a polynomial).

  Step 3: Evaluate at critical numbers:
    f(0) = 2.
    f(2) = 8 − 12 + 2 = −2.

  Step 4: Evaluate at endpoints:
    f(−1) = −1 − 3 + 2 = −2.
    f(3) = 27 − 27 + 2 = 2.

  Step 5: Compare:

    x     | f(x)
    ─────────────
    −1    | −2
     0    |  2
     2    | −2
     3    |  2

    Absolute maximum = 2, at x = 0 (critical) and x = 3 (endpoint).
    Absolute minimum = −2, at x = −1 (endpoint) and x = 2 (critical).

  Step 6: Report:
    "The absolute maximum is 2, attained at x = 0 and x = 3. The absolute
    minimum is −2, attained at x = −1 and x = 2."

Structural observations:

  • Both the maximum and the minimum are attained at *multiple points* one
    interior critical point and one endpoint each. This is why checking both
    categories matters.

  • The function's symmetry (about x = 1 in the sense f(1+h) = f(1−h)) causes
    the duplication. The endpoints happen to tie with the critical points.

  • If you checked only critical points, you would find the maximum 2 at x = 0
    (correct, but incomplete also at x = 3) and the minimum −2 at x = 2
    (correct, but incomplete also at x = −1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ENDPOINTS CAN BE EXTREMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common error in the closed-interval method: finding critical points and stopping. Endpoints are *always* candidates, and they frequently produce the extremum.

Example where the endpoint *strictly* dominates:

  f(x) = x² on [−3, 1].

  f'(x) = 2x. Critical number: x = 0.

  Evaluate:
    f(−3) = 9 (endpoint).
    f(0) = 0 (critical).
    f(1) = 1 (endpoint).

  Absolute maximum = 9, at x = −3 (endpoint).
  Absolute minimum = 0, at x = 0 (critical).

  Checking only the critical point gives f(0) = 0 which is the *minimum*,
  not the maximum. The maximum is at the endpoint, and missing it gives the
  wrong answer.

Example where endpoints *share* the extremum:

  f(x) = x³ − 3x² + 2 on [−1, 3] (§12):
  Maximum = 2, attained at both x = 0 (critical) and x = 3 (endpoint).
  Minimum = −2, attained at both x = −1 (endpoint) and x = 2 (critical).

Example where endpoints are the *only* extrema:

  f(x) = x on [0, 5].

  f'(x) = 1, never zero. No critical numbers.
  f(0) = 0 (endpoint, minimum).
  f(5) = 5 (endpoint, maximum).

  Both extrema at endpoints. The function is strictly increasing, so the
  minimum is at the left endpoint and the maximum at the right.

The structural reason:

  A function can be monotonic on an interval (increasing or decreasing
  throughout). In that case, it has no interior extrema the extrema occur
  at the endpoints. Checking only critical points would find nothing.

Endpoints are candidates because:

  • The derivative f' tells you about local behaviour. At an endpoint, the
    function's behaviour *within the interval* is only one-sided the
    endpoint is the "edge" of the domain, and its value can be anything
    relative to the interior.

  • In many applied problems, the endpoints correspond to physical limits
    (zero production, maximum capacity, degenerate geometry), and the optimum
    is at one of them.

The discipline: always include both endpoints in the candidate list. No
exceptions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE RATIONAL FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = x + 4/x on [1, 5].

  Step 1: f'(x) = 1 − 4/x².

  Step 2: Critical numbers. f'(x) = 0 ⇒ 1 = 4/x² ⇒ x² = 4 ⇒ x = ±2.
    Only x = 2 is in (1, 5). ✓
    f'(x) is undefined at x = 0, but 0 is not in (1, 5). No other critical
    numbers.

  Step 3: Evaluate at critical number:
    f(2) = 2 + 4/2 = 2 + 2 = 4.

  Step 4: Evaluate at endpoints:
    f(1) = 1 + 4 = 5.
    f(5) = 5 + 4/5 = 25/5 + 4/5 = 29/5 = 5.8.

  Step 5: Compare:

    x    | f(x)
    ────────────
    1    |  5
    2    |  4
    5    | 29/5 = 5.8

    Absolute maximum = 29/5, at x = 5 (endpoint).
    Absolute minimum = 4, at x = 2 (critical).

  Step 6: Report:
    "The absolute maximum is 29/5, attained at x = 5. The absolute minimum
    is 4, attained at x = 2."

Structural observations:

  • The maximum is at the right endpoint, the minimum at the interior critical
    point. Both categories contribute.

  • This function (x + 4/x) is the classic "AM-GM" example by AM-GM,
    x + 4/x ≥ 2√(x · 4/x) = 4 for x > 0, with equality at x = 2. So the
    minimum 4 at x = 2 is confirmed by an alternative argument.

  • The derivative has two roots (±2), but only one is in the interval. This
    is a common situation always filter critical numbers to those inside
    (a, b).

  • The f'(x) is undefined at x = 0, but 0 is not in [1, 5]. If the interval
    had been [−1, 5], then 0 would have been an interior point of
    non-differentiability (and f wouldn't be continuous there a vertical
    asymptote). But for [1, 5], no issue.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE ABSOLUTE VALUE (NON-DIFFERENTIABLE CRITICAL POINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = |x| on [−2, 2].

  Step 1: f'(x) = { −1 for x < 0; +1 for x > 0 }, undefined at x = 0.

  Step 2: Critical numbers.
    f'(x) = 0 has no solution (the derivative is never zero).
    f'(0) does not exist (corner), and 0 is in (−2, 2). So x = 0 is a critical
    number from the "derivative undefined" category.

  Step 3: Evaluate at critical number:
    f(0) = 0.

  Step 4: Evaluate at endpoints:
    f(−2) = 2.
    f(2) = 2.

  Step 5: Compare:

    x    | f(x)
    ────────────
    −2   |  2
     0   |  0
     2   |  2

    Absolute maximum = 2, at x = −2 and x = 2.
    Absolute minimum = 0, at x = 0.

Structural observations:

  • The critical number comes from f' being *undefined*, not zero. This is
    the second category of critical number, and it is essential here without
    it, we would find no critical numbers and conclude the extrema were at
    endpoints only. The minimum is at the corner.

  • If we had solved only f'(x) = 0, we would miss the minimum entirely. The
    corner at x = 0 is the point of minimum value 0.

  • This example illustrates why the definition of "critical number" includes
    points where f' fails to exist. On smooth functions the distinction is
    invisible, but on functions with corners (or cusps, or vertical tangents),
    it is decisive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE TRIGONOMETRIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of f(x) = sin x on [0, 2π].

  Step 1: f'(x) = cos x.

  Step 2: Critical numbers. cos x = 0 when x = π/2 and x = 3π/2 (within
    the interval [0, 2π]). Both are in (0, 2π). ✓
    No non-differentiable points (sin is differentiable everywhere).

  Step 3: Evaluate at critical numbers:
    f(π/2) = sin(π/2) = 1.
    f(3π/2) = sin(3π/2) = −1.

  Step 4: Evaluate at endpoints:
    f(0) = sin(0) = 0.
    f(2π) = sin(2π) = 0.

  Step 5: Compare:

    x       | f(x)
    ─────────────────
    0       |  0
    π/2     |  1
    3π/2    | −1
    2π      |  0

    Absolute maximum = 1, at x = π/2.
    Absolute minimum = −1, at x = 3π/2.

Structural observations:

  • The extrema are both interior, at the critical points where the derivative
    (cosine) vanishes.

  • The endpoints tie at 0 but are neither the max nor the min. They are
    *candidates* that get evaluated and ruled out by comparison.

  • The absolute maximum is at the "top of the sine wave," the absolute minimum
    at the "bottom." This is exactly the visual intuition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE PIECEWISE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the absolute maximum and minimum of

  f(x) = { x² for 0 ≤ x ≤ 1
           2 − x for 1 < x ≤ 3 }

on [0, 3].

  Step 1: Differentiate piecewise.
    For x ∈ (0, 1): f'(x) = 2x.
    For x ∈ (1, 3): f'(x) = −1.
    At x = 1: f' does not exist (corner at the join).

  Step 2: Critical numbers.
    f'(x) = 0 in (0, 1): 2x = 0 ⇒ x = 0. But 0 is an endpoint, not interior.
    So no interior critical numbers from f' = 0.
    f'(x) does not exist at x = 1, which IS an interior point of (0, 3).
    So x = 1 is a critical number.

  Step 3: Evaluate at critical number:
    f(1) = 2 − 1 = 1 (using the second piece, since 1 is in [1, 3]; but note
    f(1) by the first piece would be 1² = 1 the two pieces agree, so the
    function is continuous).

  Step 4: Evaluate at endpoints:
    f(0) = 0² = 0.
    f(3) = 2 − 3 = −1.

  Step 5: Compare:

    x    | f(x)
    ────────────
    0    |  0
    1    |  1
    3    | −1

    Absolute maximum = 1, at x = 1 (critical, corner).
    Absolute minimum = −1, at x = 3 (endpoint).

Structural observations:

  • The critical number at x = 1 comes from the non-differentiability of the
    piecewise function at the join. This is a common feature of piecewise
    functions the "join point" is often a critical number.

  • The corner at x = 1 is a local maximum (the function increases on (0, 1)
    via x² and decreases on (1, 3) via 2 − x). The change from increasing to
    decreasing at the corner gives a local max.

  • The endpoint x = 3 gives the minimum. Endpoints and critical points
    together determine the extrema.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. EXTREMA AND INCREASING/DECREASING BEHAVIOUR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The extrema mark the transitions between increasing and decreasing behaviour:

  LOCAL MAXIMUM:
    f changes from increasing to decreasing.
    Equivalently: f' changes from positive to negative.
    Graphically: a "peak."

  LOCAL MINIMUM:
    f changes from decreasing to increasing.
    Equivalently: f' changes from negative to positive.
    Graphically: a "valley."

This is the content of the First Derivative Test (§8). The extrema are the points where the *direction* of the function's change reverses.

  The derivative's sign is what determines the direction:
    f'(x) > 0: increasing.
    f'(x) < 0: decreasing.
    f'(x) = 0: momentarily flat (transition point).

  At a local maximum, the derivative goes from positive to negative.
  At a local minimum, from negative to positive.
  If the derivative does not change sign, the critical point is not an
  extremum (it's an inflection, as with x³ at x = 0).

The connection to optimisation:

  The extrema are the "peaks and valleys" of the graph. Finding them is the
  geometric content of optimisation. The derivative is the tool that reveals
  where these peaks and valleys are located at the points where the
  function's direction of change reverses.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. REAL-WORLD OPTIMISATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The theory of extrema is the foundation of real-world optimisation. Every applied problem follows the same workflow:

  1. Identify the quantity to optimise (objective).
  2. Define variables.
  3. Write the constraint (if any).
  4. Express the objective in one variable.
  5. Determine the domain (usually a closed interval).
  6. Apply the closed-interval method.
  7. Interpret the result.

Examples:

  MAXIMUM AREA (fixed perimeter):
    A rectangular field with 40 m of fencing: maximise area.
    Constraint: 2x + 2y = 40 ⇒ y = 20 − x.
    Objective: A(x) = x(20 − x) = 20x − x², x ∈ [0, 20].
    Maximum at x = 10, y = 10: area 100 m² (square).

  MINIMUM COST:
    C(x) = x² − 20x + 150 on [0, 20]: minimise cost.
    C'(x) = 2x − 20 ⇒ x = 10.
    C(10) = 50, C(0) = C(20) = 150. Minimum cost 50 at x = 10.

  MAXIMUM PROFIT:
    R(x) = 100x − x², C(x) = 20x + 100, P(x) = R − C = −x² + 80x − 100
    on [0, 80].
    P'(x) = −2x + 80 ⇒ x = 40.
    P(40) = 1500, P(0) = P(80) = −100. Maximum profit 1500 at x = 40.

  MAXIMUM HEIGHT (projectile):
    h(t) = −16t² + 64t + 5 on [0, t_ground].
    h'(t) = −32t + 64 ⇒ t = 2.
    h(2) = 69 ft. Maximum height 69 ft at t = 2 s.

  MINIMUM SURFACE AREA (packaging):
    Closed box with square base, volume 64 cm³.
    V = x²h = 64 ⇒ h = 64/x².
    S(x) = 2x² + 4xh = 2x² + 256/x on (0, ∞).
    S'(x) = 4x − 256/x² ⇒ x = 4.
    Optimal box: 4 × 4 × 4 cube, surface area 96 cm².

The common thread: reduce the problem to a single-variable objective on an
interval, apply the closed-interval method, interpret the result. The theory
of extrema (this topic) provides the underlying justification.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing the extremum value with the location.
    "The maximum is 3" when 3 is the x-value, not the maximum value. Report
    both, with units and clarity: "the maximum value is M, attained at x = c."

  Mistake 2: Forgetting endpoints in the closed-interval method.
    The single most common error. f(x) = x² on [−3, 1] has maximum 9 at x = −3
    (endpoint). Checking only critical points gives the wrong answer.

  Mistake 3: Forgetting non-differentiable critical points.
    f(x) = |x| on [−2, 2] has minimum 0 at x = 0 (where f' does not exist).
    Solving f'(x) = 0 alone misses this entirely.

  Mistake 4: Assuming every critical point is an extremum.
    f'(c) = 0 does NOT mean c is a local extremum. f(x) = x³ at x = 0 has
    f'(0) = 0 but is not an extremum (saddle point). Classify with the First
    or Second Derivative Test.

  Mistake 5: Confusing local and absolute.
    A local maximum is not necessarily the absolute maximum. On an interval,
    a local max might be exceeded by an endpoint. Always compare with all
    candidates.

  Mistake 6: Applying the Second Derivative Test when f''(c) = 0.
    The test is inconclusive. Use the First Derivative Test in this case.
    Example: f(x) = x³ at x = 0 has f'(0) = 0 and f''(0) = 0 inconclusive
    (actually a saddle point).

  Mistake 7: Applying the Second Derivative Test at a non-stationary critical
              point.
    The test requires f'(c) = 0. At a corner (where f' does not exist), the
    test is inapplicable. Use the First Derivative Test (or direct analysis).

  Mistake 8: Forgetting the domain.
    The absolute max/min depend on the domain. f(x) = x² has minimum 0 on
    ℝ, but on [1, 3] its minimum is 1 (at x = 1). Always check which domain
    the problem specifies.

  Mistake 9: Assuming the maximum exists.
    On an open interval, the maximum may not exist (it may be approached
    but not attained). f(x) = x on (0, 1) has no maximum. The EVT requires
    a *closed* interval.

  Mistake 10: Assuming the EVT applies when a hypothesis fails.
    f(x) = 1/x on [−1, 1] is discontinuous at 0. The EVT does not apply, and
    indeed no extrema exist. Check continuity before invoking the EVT.

  Mistake 11: Reporting only one extremum when both are asked.
    Many problems ask for both max and min. Missing one is incomplete.

  Mistake 12: Reporting a single location when the extremum occurs at multiple.
    f(x) = x³ − 3x² + 2 on [−1, 3] has max 2 at x = 0 AND x = 3. Report both.

  Mistake 13: Stopping at the critical point without comparison.
    The critical point gives a *candidate* extremum. It becomes the absolute
    extremum only after comparing with other candidates. The comparison step
    is not optional.

  Mistake 14: Misinterpreting the sign of the second derivative.
    f''(c) > 0 → concave up → local MINIMUM (not maximum). f''(c) < 0 →
    concave down → local MAXIMUM. The sign convention is opposite to what
    intuition might suggest (because the "cup shape" holds the minimum at its
    bottom).

  Mistake 15: Forgetting to check whether the function is continuous on the
              closed interval before applying the closed-interval method.
    The method assumes continuity. If f has a discontinuity in (a, b), the
    method's guarantee (from EVT) fails, and extrema may not exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Absolute max at c:    f(c) ≥ f(x) for all x in D.
    Absolute min at c:    f(c) ≤ f(x) for all x in D.
    Local max at c:       f(c) ≥ f(x) for x near c.
    Local min at c:       f(c) ≤ f(x) for x near c.
    Critical number:      interior c where f'(c) = 0 or f'(c) does not exist.

  VALUE VS. LOCATION VS. POINT
    Value:     f(c) (a number the extremum value).
    Location:  c (an x-value where it occurs).
    Point:     (c, f(c)) (an ordered pair on the graph).

  CRITICAL NUMBER SOURCES
    f'(c) = 0:        stationary point (horizontal tangent).
    f'(c) DNE:        corner, cusp, vertical tangent.

  FIRST DERIVATIVE TEST
    f' changes + to − at c  ⇒  local maximum at c.
    f' changes − to + at c  ⇒  local minimum at c.
    f' does not change sign  ⇒  neither (inflection or plateau).

  SECOND DERIVATIVE TEST (requires f'(c) = 0)
    f''(c) > 0  ⇒  local minimum (concave up).
    f''(c) < 0  ⇒  local maximum (concave down).
    f''(c) = 0  ⇒  inconclusive (use First Derivative Test).

  EXTREME VALUE THEOREM
    f continuous on closed bounded [a, b]  ⇒  absolute max and min exist on [a, b].
    All three hypotheses (continuity, closedness, boundedness) are necessary.

  CLOSED-INTERVAL METHOD
    1. Find f'(x).
    2. Find critical numbers in (a, b).
    3. Evaluate f at each critical number.
    4. Evaluate f at both endpoints: f(a), f(b).
    5. Compare largest is the absolute max, smallest is the absolute min.
    6. Report both value and location (and all locations if multiple).

  CANDIDATE SET
    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) DNE}.
    Absolute max = max{f(x) : x ∈ Candidates}.
    Absolute min = min{f(x) : x ∈ Candidates}.

  INCREASING / DECREASING
    f' > 0 → increasing.
    f' < 0 → decreasing.
    f' = 0 → momentarily flat (candidate for extremum).

  RELATIONSHIP TO CONCAVITY
    f'' > 0 → concave up.
    f'' < 0 → concave down.
    f'' = 0 with sign change → inflection point.

  OPEN-INTERVAL CAVEAT
    On (a, b), the EVT does not apply. Extrema may not exist (approached
    but not attained). Handle via boundary limits and interior analysis.

  WHICH EXTREMUM OCCURS WHERE
    Absolute max:  at critical point OR endpoint.
    Absolute min:  at critical point OR endpoint.
    Local max:     at interior critical point only.
    Local min:     at interior critical point only.

  WORKED EXAMPLES (summary)
    f(x) = −x² + 4 on [−2, 2]: max 4 at x = 0, min 0 at x = ±2.
    f(x) = x² − 4x + 5: min 1 at x = 2 (no max on ℝ).
    f(x) = x³ − 3x² + 2 on [−1, 3]: max 2 at x = 0, 3; min −2 at x = −1, 2.
    f(x) = x² on [−3, 1]: max 9 at x = −3, min 0 at x = 0.
    f(x) = |x| on [−2, 2]: max 2 at x = ±2, min 0 at x = 0.
    f(x) = x + 4/x on [1, 5]: max 29/5 at x = 5, min 4 at x = 2.
    f(x) = sin x on [0, 2π]: max 1 at x = π/2, min −1 at x = 3π/2.

  COMMON ERRORS
    Forgetting endpoints (the #1 error).
    Forgetting non-differentiable critical points.
    Confusing value and location.
    Confusing local and absolute.
    Applying the Second Derivative Test when f'' = 0 (inconclusive).
    Stopping at the critical point without comparison.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The maximum and minimum values of a function are the largest and smallest
  outputs it produces on a domain. Finding them is the central problem of
  optimisation, and the derivative is the tool that locates the candidates.

The five operational truths:

  1. The extremum has three parts: value, location, point.
       The value is a number (f(c)); the location is an input (c); the point
       is an ordered pair (c, f(c)). All three are part of a complete answer,
       and conflating them is the most common error in applications.

  2. Local and absolute are different scopes of comparison.
       Local compares against nearby values; absolute compares against the
       whole domain. Every interior absolute extremum is also local, but not
       conversely. A local maximum is not necessarily the absolute maximum
       the absolute max might be at an endpoint or at another critical point.

  3. Critical points and endpoints exhaust the candidates.
       On a closed interval [a, b], the absolute extrema can only occur at
       critical points (where f' = 0 or f' does not exist) or at the endpoints
       a and b. This exhaustiveness (Fermat's theorem + the trivial endpoint
       case) is what makes the closed-interval method a complete algorithm.

  4. The derivative classifies what the candidates are.
       The First Derivative Test (sign change of f') and the Second Derivative
       Test (concavity f'') classify each critical point as a local maximum,
       local minimum, or neither. They are *local* tools they tell you the
       shape near each critical point, not which is the absolute extremum.
       The comparison step (closed-interval method) is what determines
       absoluteness.

  5. The EVT guarantees existence the hypotheses matter.
       On a closed, bounded interval, continuous functions always have both
       extrema (EVT). Each hypothesis (continuity, closedness, boundedness)
       is necessary removing any one allows the conclusion to fail. For
       open or unbounded intervals, extrema may not exist (only suprema and
       infima may), and the analysis requires boundary-limit arguments.

The connection to the rest of calculus:

  Maximum and minimum values are the destination of every differentiation
  technique. The chain of implications is:

    Differentiation rules  →  f'(x) is computable.
    Critical points        →  candidates for extrema are located.
    First/Second Derivative Tests  →  candidates are classified.
    Closed-interval method  →  absolute extrema are found.
    Interpretation         →  the answer is expressed in the problem's terms.

  The topic connects to:

    • Differentiation rules: the machinery to compute f' and f'' for any
      elementary function.
    • Continuity and the EVT: the foundation that guarantees extrema exist
      on closed intervals.
    • Curve sketching: the extrema and their classification are the "peaks
      and valleys" of the graph.
    • Optimisation applications: every real-world optimisation problem is
      an instance of the closed-interval method.
    • Taylor series: the coefficients involve derivatives at critical points,
      and the local extrema are classified by the sign of the second
      derivative (or higher).
    • Multivariable calculus: the classification of critical points of
      functions of two variables generalises the First and Second Derivative
      Tests to the Hessian matrix.

  The single most important formula:
    Candidates = {a, b} ∪ {c ∈ (a, b) : f'(c) = 0 or f'(c) does not exist}.
    Absolute max = max{f(candidate)}.
    Absolute min = min{f(candidate)}.

  The single most important discipline:
    Check every candidate. The absolute extremum is determined by comparison
    of values not by the sign of the derivative, not by the classification
    of local extrema, not by intuition. Evaluate at critical points and
    endpoints, compare, and report. Everything else is preparation for that
    single step.
  `,
  examples: [
    "f(x) = −x² + 4 on [−2, 2]: max 4 at x = 0 (interior); min 0 at x = ±2 (endpoints)",
    "f(x) = x² − 4x + 5: rewritten as (x−2)² + 1; min 1 at x = 2 (no max on ℝ)",
    "f(x) = −x² + 6x on [0, 6]: rewritten as −(x−3)² + 9; max 9 at x = 3; min 0 at x = 0 and x = 6",
    "f(x) = x³ − 3x² + 2 on [−1, 3]: f'(x) = 3x(x−2), critical x = 0, 2; f(−1) = −2, f(0) = 2, f(2) = −2, f(3) = 2; max 2 at x = 0 and x = 3; min −2 at x = −1 and x = 2",
    "f(x) = x² on [−3, 1]: f'(x) = 2x, critical x = 0; f(−3) = 9, f(0) = 0, f(1) = 1; max 9 at x = −3 (endpoint!); min 0 at x = 0",
    "f(x) = |x| on [−2, 2]: f'(x) undefined at x = 0 (corner); critical x = 0; f(−2) = 2, f(0) = 0, f(2) = 2; max 2 at x = ±2; min 0 at x = 0",
    "f(x) = x + 4/x on [1, 5]: f'(x) = 1 − 4/x², critical x = 2 (only, since x = −2 is outside); f(1) = 5, f(2) = 4, f(5) = 29/5; max 29/5 at x = 5; min 4 at x = 2",
    "f(x) = sin x on [0, 2π]: f'(x) = cos x, critical x = π/2, 3π/2; f(0) = 0, f(π/2) = 1, f(3π/2) = −1, f(2π) = 0; max 1 at x = π/2; min −1 at x = 3π/2",
    "Piecewise f(x) = {x² for x<1; 2−x for x≥1} on [0, 3]: f'(x) DNE at x = 1 (critical); f(0) = 0, f(1) = 1, f(3) = −1; max 1 at x = 1; min −1 at x = 3",
    "First Derivative Test: f(x) = x³ − 3x² + 2, f'(x) = 3x(x−2), sign +0−0+; local max at x = 0, local min at x = 2",
    "First Derivative Test with no sign change: f(x) = x³, f'(x) = 3x² ≥ 0, no sign change at x = 0 → neither max nor min (inflection)",
    "Second Derivative Test: f(x) = x² − 4x + 5, f'(2) = 0, f''(2) = 2 > 0 → local min at x = 2",
    "Second Derivative Test: f(x) = −x² + 4, f'(0) = 0, f''(0) = −2 < 0 → local max at x = 0",
    "Second Derivative Test inconclusive: f(x) = x³, f'(0) = 0, f''(0) = 0 → inconclusive (use First Derivative Test)",
    "Second Derivative Test with mixed classification: f(x) = x⁴ − 2x², f'(x) = 4x(x²−1), critical x = −1, 0, 1; f''(−1) = 8 > 0 → local min; f''(0) = −4 < 0 → local max; f''(1) = 8 > 0 → local min",
    "EVT guarantees existence: f continuous on closed bounded [a, b] ⇒ absolute max and min exist",
    "EVT fails without continuity: f(x) = 1/x on [−1, 1] discontinuous at 0, no extrema (unbounded)",
    "EVT fails without closedness: f(x) = x on (0, 1) no max, no min (approaches 0 and 1 but doesn't attain)",
    "EVT fails without boundedness: f(x) = x on [0, ∞) no max (diverges to ∞ as x → ∞)",
    "Closed-interval method: differentiate → critical numbers in (a,b) → evaluate at critical numbers → evaluate at endpoints → compare → report max and min",
    "Exhaustiveness: Fermat's theorem (interior extremum + differentiable ⇒ f' = 0) + endpoints are always candidates + non-differentiable points are candidates by definition",
    "Multiple locations: f(x) = x³ − 3x² + 2 has max 2 at x = 0 and x = 3 report both locations",
    "Common error: reporting 'the maximum is 3' when 3 is the location, not the value must report both with units",
    "Common error: forgetting endpoints f(x) = x² on [−3, 1] has max at x = −3 (endpoint), not at the vertex",
    "Common error: forgetting non-differentiable critical points f(x) = |x| has only critical point at x = 0 (where f' DNE)",
    "Common error: assuming f'(c) = 0 means extremum f(x) = x³ at x = 0 is a saddle point (inflection)",
    "Common error: applying Second Derivative Test when f''(c) = 0 inconclusive, must use First Derivative Test",
    "Common error: confusing f''(c) > 0 with maximum f'' > 0 means concave up, so local MINIMUM",
    "Common error: confusing local with absolute local max not necessarily global max (endpoint might be higher)",
    "Real-world: maximum area (fixed perimeter → square), minimum cost (C'(x) = 0), maximum profit (P'(x) = 0), maximum height (h'(t) = 0), minimum surface area (S'(x) = 0)",
    "The optimisation workflow: identify objective → variables → constraint → one-variable objective → domain → closed-interval method → interpret",
  ],
};

export default topic;