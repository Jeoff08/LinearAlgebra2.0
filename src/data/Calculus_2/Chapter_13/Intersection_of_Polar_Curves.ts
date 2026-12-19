// filename: IntersectionOfPolarCurves.ts

const topic = {
  id: "intersection-of-polar-curves",
  title: "Intersection of Polar Curves",
  summary:
    "An expanded, self-contained guide to finding the intersection points of polar curves. It develops the set-theoretic definition of intersection, the non-uniqueness of polar coordinates as the source of every subtlety, the naive method r₁ = r₂ and why it misses points, the complete three-case method (direct f(θ) = g(θ), opposite f(θ) = −g(θ + π), and the pole check), the flagship rose-circle example with eight intersections, worked examples for circles, cardioids, limaçons, roses and lemniscates, special cases (identical curves, concentric curves, tangent intersections), graphing verification, applications to the area between polar curves, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The intersection of two polar curves is the set of physical points (x, y) that
lie on both curves. Because polar coordinates are non-unique, the algebraic
equation r₁ = r₂ does NOT always produce every intersection point: the same
physical point can be described by many different (r, θ) pairs, and the two
curves can pass through that point using different representations. The subject
is therefore the art of finding every physical intersection while avoiding
duplicates.

This guide develops the definitions, the complete method, the worked examples,
and the applications to area calculations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the polar coordinate system: pole (origin), polar axis (positive x-axis),
    radius r, angle θ;
  - the non-uniqueness of polar coordinates:
      (r, θ) = (r, θ + 2πk)    for any integer k,
      (r, θ) = (−r, θ + π),
      (0, θ) = (0, θ')         for any θ, θ' (the pole has infinitely many
                               representations);
  - the standard polar curves and their equations:
      circles: r = a (at pole), r = 2a cos θ, r = 2a sin θ (through pole);
      cardioids: r = a(1 ± cos θ), r = a(1 ± sin θ);
      limaçons: r = a + b cos θ, r = a + b sin θ;
      roses: r = a cos(nθ), r = a sin(nθ) n petals if n odd, 2n if n even;
      lemniscates: r² = a² cos 2θ, r² = a² sin 2θ;
      spirals: r = aθ, r = a e^(bθ);
  - solving trigonometric equations of the form sin(kθ) = c, cos(kθ) = c,
    tan(kθ) = c, including finding all solutions in [0, 2π);
  - the polar area formula A = (1/2) ∫ₐᵇ r² dθ, and the area between two
    polar curves A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ;
  - the conversion formulas x = r cos θ, y = r sin θ, r² = x² + y².

The single most important prerequisite is the negative-radius rule
(−r, θ) = (r, θ + π). Everything that makes polar intersection problems
subtle is a consequence of that rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT AN INTERSECTION IS THE SET-THEORETIC DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Let the two curves be

  C₁ = { (f(θ), θ) : θ in the domain of f },
  C₂ = { (g(θ), θ) : θ in the domain of g },

where each (r, θ) is interpreted as the physical point (r cos θ, r sin θ) in
the Cartesian plane.

The intersection of the curves is the set of physical points

  C₁ ∩ C₂ = { P : P ∈ C₁ and P ∈ C₂ }.

The task is to enumerate this set, expressed in canonical polar form.

Two important observations from the definition:

  (i)  The same physical point P has infinitely many polar representations.
       So a point can appear in C₁ under one representation and in C₂ under a
       different representation. The algebraic equation f(θ) = g(θ) detects
       only the "same representation" case; the "different representation"
       case must be handled separately.

  (ii) The pole (0, 0) is a single physical point, but it has the polar
       representation (0, θ) for EVERY θ. So a curve "passes through the pole"
       if and only if r = 0 at some angle but the angle does not matter. Two
       curves that pass through the pole at DIFFERENT angles still intersect
       at the pole.

These two observations generate the two additional cases beyond the naive
f(θ) = g(θ): the opposite-angle case and the pole check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. POLAR COORDINATE NON-UNIQUENESS THE SOURCE OF EVERY SUBTLETY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A single physical point has infinitely many polar representations. The three
mechanisms are:

  (1) ANGLE PERIODICITY.
      (r, θ) = (r, θ + 2πk)   for any integer k.
      Example: (3, 30°) = (3, 390°) = (3, −330°).

  (2) NEGATIVE RADIUS.
      (r, θ) = (−r, θ + π)   for any real r.
      Example: (3, 30°) = (−3, 210°) = (−3, −150°).

  (3) POLE DEGENERACY.
      (0, θ) = (0, θ')   for any θ, θ'.
      Example: the pole is (0, 0°), (0, π/2), (0, π), (0, 3π/2), (0, 47°),
      (0, −123°) all the same point.

Combining (1) and (2):

  (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)  for any integer k.

Every intersection problem in this topic is a consequence of these three
mechanisms. When the naive equation f(θ) = g(θ) is solved, it detects only
mechanism (1) (the same representation) and misses (2) and (3). The complete
method below is built to catch all three.

A useful consequence: two equations that look different can describe the same
curve. Examples of genuinely identical curves:

  r = 2 and r = −2                    (same circle at pole; mechanism (2))
  r = 2 cos θ and r = 2 cos(−θ)       (cos is even; trivial mechanism (1))
  r = 2 cos θ and r = −2 cos(θ + π)   (cos(θ+π) = −cos θ; mechanism (2))
  r = 2 sin θ and r = 2 cos(θ − π/2)  (sin θ = cos(θ − π/2); identity)
  r = 2 cos θ and r = 2 cos(θ + 2πk)  (trivial mechanism (1))

A common misconception: r = cos θ and r = −cos θ are NOT the same circle.
r = cos θ is the circle centered at (1/2, 0) with radius 1/2 (passing through
the pole and (1, 0)). r = −cos θ is the circle centered at (−1/2, 0) with
radius 1/2 (passing through the pole and (−1, 0)). They are mirror images
across the y-axis and intersect only at the pole. Setting r₁ = r₂ correctly
finds that intersection: cos θ = −cos θ → cos θ = 0 → θ = π/2, 3π/2, r = 0,
which is the pole.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE NAIVE METHOD SET r₁ = r₂
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest attempt is to set the two expressions equal:

  f(θ) = g(θ).

Solve for θ, substitute back into either equation to get r, and list the
resulting points (r, θ).

This method is CORRECT as far as it goes: any θ satisfying f(θ) = g(θ) gives
a physical point (f(θ), θ) that lies on both curves (using the same
representation). What it MISSES:

  - intersections where the two curves arrive at the same physical point with
    DIFFERENT representations (negative radius, angle shifted by π);
  - the pole, if the two curves reach it at different angles;
  - the case where the two equations describe the same curve (then infinitely
    many intersections, and f(θ) = g(θ) might find none or only some).

Worked example 3.1 the basic case that works
  Find the intersection of r = 2 cos θ and r = 2 sin θ.
    Set equal: 2 cos θ = 2 sin θ → cos θ = sin θ → tan θ = 1 → θ = π/4 + kπ.
    At θ = π/4: r = 2 · √2/2 = √2. Point (√2, π/4).
    At θ = 5π/4: r = 2 · (−√2/2) = −√2. Point (−√2, 5π/4) = (√2, 5π/4 + π)
    = (√2, 9π/4) = (√2, π/4) SAME point (different representation).
    So the naive method finds one physical point (√2, π/4).
  This is correct but INCOMPLETE. The pole is also an intersection (both
  circles pass through it; see Section 5), so the complete answer is
  (√2, π/4) and the pole.

Worked example 3.2 the case that catches students off guard
  Find the intersection of r = 2 cos(2θ) and r = 1.
    Naive: 2 cos(2θ) = 1 → cos(2θ) = 1/2 → 2θ = ±π/3 + 2kπ →
    θ = ±π/6 + kπ.
    In [0, 2π): θ = π/6, 5π/6, 7π/6, 11π/6.
    At each, r = 1. Points: (1, π/6), (1, 5π/6), (1, 7π/6), (1, 11π/6).
  That is FOUR intersections but the true answer is EIGHT. The rose has four
  petals, each with max radius 2, and the circle r = 1 crosses every petal
  twice: four petals × two crossings = eight intersections. The naive method
  missed the four intersections from the negative-radius representation (see
  Section 6 for the full calculation).

This example is the flagship illustration of why the naive method is
insufficient.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE COMPLETE METHOD THREE CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find ALL intersections of r = f(θ) and r = g(θ), work through three cases
and then deduplicate.

CASE A DIRECT (same-angle, same-radius)

  Solve  f(θ) = g(θ).

  For each solution θ, the intersection point is (f(θ), θ) = (g(θ), θ). This
  catches intersections where the two curves use the SAME representation.

CASE B OPPOSITE (opposite-angle, opposite-radius)

  Solve  f(θ) = −g(θ + π)     equivalently    f(θ + π) = −g(θ).

  For each solution θ, the intersection point is (f(θ), θ) = (−g(θ + π), θ)
  = (g(θ + π), θ + π)  [using the negative-radius rule].

  This catches intersections where the two curves use DIFFERENT
  representations related by the negative-radius rule: curve 1 is at
  (f(θ), θ), curve 2 is at (g(θ + π), θ + π), and the two coincide because
  f(θ) = −g(θ + π).

  Note: if g is π-periodic (g(θ + π) = g(θ), as for g = constant or
  g = a cos 2θ etc.), then Case B reduces to f(θ) = −g(θ). This is why for
  many textbook examples "solve f(θ) = −g(θ)" works but it is NOT general.

CASE C THE POLE

  The pole is a single physical point (0, 0) = (0, θ) for every θ. It is an
  intersection if and only if:

    (i)  curve 1 passes through the pole: f(θ₁) = 0 for some θ₁ in its domain;
    (ii) curve 2 passes through the pole: g(θ₂) = 0 for some θ₂ in its domain.

  If both (i) and (ii) hold, the pole is an intersection (regardless of
  whether θ₁ = θ₂). If either fails, the pole is not an intersection.

DEDUPLICATION

  The three cases may produce the same physical point more than once (for
  example, a point found in Case A might reappear in Case B at a different
  angle, or the pole might appear multiple times). After collecting all
  candidates, deduplicate by converting each to a canonical representation:

    r ≥ 0,  θ ∈ [0, 2π)   (or [0°, 360°) in degrees),

  and listing distinct points. The pole is listed once, as (0, 0°).

WHY THESE THREE CASES ARE EXHAUSTIVE

  Suppose P is an intersection. Then P ∈ C₁ and P ∈ C₂, so there exist θ₁, θ₂
  with P = (f(θ₁), θ₁) and P = (g(θ₂), θ₂). Using the equivalence
  (r, α) = (−r, α + π):

    - If θ₁ ≡ θ₂ (mod 2π), then P = (f(θ₁), θ₁) = (g(θ₁), θ₁), so f(θ₁) =
      g(θ₁) Case A.
    - If θ₁ ≡ θ₂ + π (mod 2π), then P = (f(θ₁), θ₁) = (g(θ₂), θ₂) =
      (g(θ₁ − π), θ₁ − π) = (−g(θ₁ − π), θ₁), so f(θ₁) = −g(θ₁ − π),
      equivalently f(θ) = −g(θ + π) with θ = θ₁ Case B.
    - If P is the pole, then f(θ₁) = 0 and g(θ₂) = 0 Case C.

  These cover all possibilities, so the three-case method is complete.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY THE NAIVE METHOD MISSES INTERSECTIONS THE POLE AND THE NEGATIVE RADIUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE POLE

  A curve passes through the pole whenever r = 0 at some angle. The angle is
  irrelevant to the physical point, so two curves can pass through the pole at
  completely different angles and still intersect there.

  Example: r = sin θ and r = cos θ.
    r = sin θ reaches r = 0 at θ = 0, π.
    r = cos θ reaches r = 0 at θ = π/2, 3π/2.
    The angles are different, but the physical point is the same: the pole.
    Setting sin θ = cos θ gives tan θ = 1, θ = π/4, r = √2/2: a genuine
    intersection in the first quadrant. The pole is an ADDITIONAL intersection
    that the naive method misses.

  Example: r = 2 cos θ and r = 2 sin θ.
    r = 2 cos θ reaches r = 0 at θ = π/2, 3π/2.
    r = 2 sin θ reaches r = 0 at θ = 0, π.
    Both curves pass through the pole → pole is an intersection.
    The naive method gives (√2, π/4) only; the complete answer is (√2, π/4)
    and the pole.

  Example where the pole is NOT an intersection: r = 1 and r = 1 + cos θ.
    r = 1 never equals 0, so the pole is not on the first curve.
    Therefore the pole is not an intersection, even though r = 1 + cos θ
    passes through it (at θ = π).

THE NEGATIVE RADIUS

  The negative-radius rule (−r, θ) = (r, θ + π) means a curve can arrive at a
  physical point P using the representation (−|r|, φ) while another curve
  arrives at P using (+|r|, φ + π). The naive equation f(θ) = g(θ) compares
  the two representations at the SAME angle and therefore misses this case.

  The flagship example: r = 2 cos(2θ) and r = 1.
    The rose r = 2 cos(2θ) has four petals at 0°, 90°, 180°, 270° with
    max radius 2. The circle r = 1 has radius 1. Each petal extends from
    r = 0 (pole) out to r = 2 and back to r = 0, so the circle crosses each
    petal twice: 4 × 2 = 8 intersections.

    Naive method (Case A): 2 cos(2θ) = 1 → cos(2θ) = 1/2 → 2θ = ±π/3 + 2kπ
    → θ = ±π/6 + kπ. In [0, 2π): θ = π/6, 5π/6, 7π/6, 11π/6. Four points:
      (1, π/6), (1, 5π/6), (1, 7π/6), (1, 11π/6).

    Case B: f(θ) = −g(θ + π) = −1 → 2 cos(2θ) = −1 → cos(2θ) = −1/2 →
    2θ = ±2π/3 + 2kπ → θ = ±π/3 + kπ. In [0, 2π): θ = π/3, 2π/3, 4π/3,
    5π/3. At each, f(θ) = −1, g(θ + π) = 1, and the intersection point is
    (−1, θ) = (1, θ + π). Points:
      (−1, π/3) = (1, 4π/3),
      (−1, 2π/3) = (1, 5π/3),
      (−1, 4π/3) = (1, 7π/3) = (1, π/3),
      (−1, 5π/3) = (1, 8π/3) = (1, 2π/3).

    Case C: does the rose pass through pole? Yes (r = 0 at θ = π/4, 3π/4,
    5π/4, 7π/4). Does the circle r = 1 pass through pole? No. So the pole is
    not an intersection.

    Total distinct points: (1, π/6), (1, π/3), (1, 2π/3), (1, 5π/6),
    (1, 7π/6), (1, 4π/3), (1, 5π/3), (1, 11π/6). EIGHT intersections. ✓

  This is the canonical demonstration that the naive method loses half the
  answer when negative-radius representations are involved.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SPECIAL CASES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IDENTICAL CURVES

  If the two equations describe the same physical curve, the intersection is
  the entire curve (infinitely many points). The three-case method detects
  this: Case A finds a continuum of solutions (the equation f(θ) = g(θ) holds
  for all θ, or for all θ in the parametrization), and the answer is "the two
  curves coincide".

  Example: r = 2 and r = −2.
    Both describe the circle of radius 2 centered at the pole. Setting
    2 = −2 is impossible, so Case A finds nothing. Case B: f(θ) = −g(θ + π)
    → 2 = −(−2) = 2 true for all θ. So the curves coincide. Case C: neither
    passes through the pole, so the pole is not an intersection. Answer: the
    two curves are the same circle.

  Example: r = 2 cos θ and r = −2 cos(θ + π).
    Since cos(θ + π) = −cos θ, the second equation is r = −2(−cos θ) =
    2 cos θ, identical to the first. Case A: 2 cos θ = 2 cos θ true for all
    θ. Curves coincide.

  Example: r = 2 sin θ and r = 2 cos(θ − π/2).
    Since cos(θ − π/2) = sin θ, the second equation is r = 2 sin θ, identical
    to the first. Curves coincide.

CONCENTRIC CIRCLES (different radii)

  If r = a and r = b with a ≠ b and both positive (or both negative), the two
  circles are concentric at the pole, and they do NOT intersect.

  Example: r = 2 and r = 4. No intersection (Case A: 2 = 4 impossible;
  Case B: 2 = −4 impossible; Case C: neither is 0).

  Example: r = 2 and r = −4. No intersection (Case A: 2 = −4 impossible;
  Case B: 2 = −(−4) = 4 impossible; Case C: neither is 0).

  Example: r = 2 and r = −2. Same circle (Section "Identical curves" above).

TANGENT INTERSECTIONS

  Two curves are tangent at an intersection if their tangent lines coincide
  there. The intersection is a "double" intersection in the sense of
  multiplicity, and it typically appears as a repeated root in the algebra.

  Example: r = 2 cos θ and r = 2.
    Case A: 2 cos θ = 2 → cos θ = 1 → θ = 0, r = 2. Point (2, 0).
    At θ = 0, both curves have vertical tangent lines (the circle r = 2 at
    its rightmost point; the circle r = 2 cos θ at its rightmost point). So
    the intersection (2, 0) is a tangent intersection the two circles are
    internally tangent at (2, 0).
    Case B: 2 cos θ = −2 → cos θ = −1 → θ = π, r = −2. Point (−2, π) =
    (2, 0) the same point. So the tangent intersection appears in both
    cases.
    Case C: r = 2 cos θ has r = 0 at θ = π/2, 3π/2 (pole); r = 2 never 0.
    Pole not an intersection.
    Total: one tangent intersection at (2, 0).

  Example: r² = 4 cos 2θ and r = 2.
    Case A: 4 = 4 cos 2θ → cos 2θ = 1 → θ = 0, π. At θ = 0: r = 2 (positive
    branch of lemniscate), point (2, 0). At θ = π: r = 2 (positive branch),
    point (2, π) = (−2, 0). Two tangent intersections: (2, 0) and (−2, 0).
    (Both are the tips of the lemniscate lobes, and both are rightmost or
    leftmost points of the circle r = 2.)
    Case B: 4 = −4 cos 2(θ + π) → cos 2θ = −1 → θ = π/2, 3π/2. At θ = π/2:
    r = 2, point (2, π/2) = (0, 2); is (0, 2) on the lemniscate? Lemniscate
    r² = 4 cos 2θ at θ = π/2 is r² = 4 cos π = −4, no real r not on the
    lemniscate. So Case B gives no new intersections. (The calculation
    f(θ) = −g(θ + π) with f = ±2√(cos 2θ) gives an inconsistency here because
    the lemniscate has no points at θ = π/2.)
    Case C: lemniscate r = 0 at cos 2θ = 0 → θ = ±π/4, ±3π/4 (pole); circle
    r = 2 never 0. Pole not an intersection.
    Total: two tangent intersections at (2, 0) and (−2, 0).

CURVES THAT MEET AT THE POLE ONLY

  Example: r = cos θ and r = −cos θ (Section 2). Different circles, meeting
  only at the pole.

  Example: r = 2 and r = −2 these are the same circle, not different.
  Distinguish carefully.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WORKED EXAMPLE 7.1 two circles through the pole
  Find all intersections of r = 2 cos θ and r = 2 sin θ.

  Case A: 2 cos θ = 2 sin θ → tan θ = 1 → θ = π/4 + kπ.
    θ = π/4: r = √2. Point (√2, π/4).
    θ = 5π/4: r = −√2. Point (−√2, 5π/4) = (√2, 5π/4 + π) = (√2, 9π/4)
    = (√2, π/4) same point.
  Case B: 2 cos θ = −2 sin(θ + π) = −2(−sin θ) = 2 sin θ → same equation
    as Case A → same point (√2, π/4).
  Case C: r = 2 cos θ = 0 at θ = π/2, 3π/2 (pole); r = 2 sin θ = 0 at
    θ = 0, π (pole). Both pass through pole → pole is an intersection.
  Distinct intersections: (√2, π/4) and the pole.
  Geometric check: r = 2 cos θ is circle center (1, 0) radius 1; r = 2 sin θ
  is circle center (0, 1) radius 1. Two unit circles centered at (1, 0) and
  (0, 1) intersect at (0, 0) and (1, 1)? Wait: (1, 1) is at distance √2 from
  each center, not 1. Let me recompute: (1, 1) distance from (1, 0) is
  √((0)² + 1²) = 1 ✓. Distance from (0, 1) is √(1² + 0²) = 1 ✓. So (1, 1) is
  on both circles. ✓ And (1, 1) in polar is r = √2, θ = π/4 the point
  (√2, π/4) found above. ✓✓

WORKED EXAMPLE 7.2 circle and cardioid
  Find all intersections of r = 1 and r = 1 + cos θ.

  Case A: 1 = 1 + cos θ → cos θ = 0 → θ = π/2, 3π/2. At each, r = 1.
    Points: (1, π/2) and (1, 3π/2).
  Case B: 1 = −(1 + cos(θ + π)) = −(1 − cos θ) = cos θ − 1 → cos θ = 2,
    impossible. No solutions.
  Case C: r = 1 never 0, so pole is not an intersection (even though the
    cardioid passes through pole at θ = π).
  Distinct intersections: (1, π/2) and (1, 3π/2).
  Geometric check: r = 1 is the unit circle at the pole. r = 1 + cos θ is the
  cardioid with cusp at the pole pointing right, far tip at (2, 0). The unit
  circle crosses the cardioid's upper and lower arcs at the points (0, 1) and
  (0, −1) which in polar are (1, π/2) and (1, 3π/2). ✓

WORKED EXAMPLE 7.3 circle and limaçon with inner loop
  Find all intersections of r = 1 and r = 1 + 2 cos θ.

  Case A: 1 = 1 + 2 cos θ → cos θ = 0 → θ = π/2, 3π/2. At each, r = 1.
    Points: (1, π/2) and (1, 3π/2).
  Case B: 1 = −(1 + 2 cos(θ + π)) = −(1 − 2 cos θ) = 2 cos θ − 1 → cos θ = 1
    → θ = 0, r = 1. Point (1, 0). Check: on r = 1 + 2 cos θ at θ = 0, r = 3,
    not 1. Hmm the condition for Case B is f(θ) = −g(θ + π), i.e.
    1 = −(1 + 2 cos(θ + π)) = −1 + 2 cos θ, so cos θ = 1, θ = 0, and then
    the intersection point is (f(0), 0) = (1, 0). Is (1, 0) on the limaçon?
    At θ = π (since (1, 0) = (−1, π)): r = 1 + 2 cos π = −1. So the limaçon
    passes through (1, 0) at θ = π with r = −1. ✓ So (1, 0) is an
    intersection! (And it's inside the outer loop the limaçon r = 1 + 2cos θ
    has an inner loop, and the point (1, 0) lies on that inner loop.)
    Wait: what about θ = 0 in Case B? We found cos θ = 1 → θ = 0. But let me
    double-check: at θ = 0, f(0) = 1 and g(0 + π) = g(π) = 1 + 2 cos π = −1,
    so −g(π) = 1 = f(0). ✓ The point is (1, 0), and it's on the limaçon at
    θ = π with r = −1, giving the point (−1, π) = (1, π + π) = (1, 2π) = (1, 0).
    ✓
  Case C: r = 1 never 0, so pole is not an intersection.
  Wait, let me reconsider. The limaçon r = 1 + 2 cos θ passes through the pole
  at cos θ = −1/2 → θ = 2π/3, 4π/3. The circle r = 1 never passes through
  the pole. So pole is not an intersection. ✓
  Distinct intersections: (1, π/2), (1, 3π/2), (1, 0).
  Geometric check: the unit circle at the pole. The limaçon r = 1 + 2 cos θ
  has an outer curve with far tip at (3, 0) and an inner loop. The unit circle
  passes through (1, 0) [inside the outer curve, on the inner loop] and through
  (0, 1) and (0, −1) [the top and bottom of the outer curve, since
  r = 1 + 2 cos(π/2) = 1 and r = 1 + 2 cos(3π/2) = 1]. So three intersections:
  (1, 0), (1, π/2), (1, 3π/2). ✓

WORKED EXAMPLE 7.4 rose and circle (the flagship)
  Find all intersections of r = 2 cos(2θ) and r = 1.

  Case A: 2 cos(2θ) = 1 → cos(2θ) = 1/2 → 2θ = ±π/3 + 2kπ → θ = ±π/6 + kπ.
    In [0, 2π): θ = π/6, 5π/6, 7π/6, 11π/6. Points:
      (1, π/6), (1, 5π/6), (1, 7π/6), (1, 11π/6).
  Case B: 2 cos(2θ) = −1 → cos(2θ) = −1/2 → 2θ = ±2π/3 + 2kπ → θ = ±π/3 + kπ.
    In [0, 2π): θ = π/3, 2π/3, 4π/3, 5π/3. Points (−1, θ) = (1, θ + π):
      (−1, π/3) = (1, 4π/3),
      (−1, 2π/3) = (1, 5π/3),
      (−1, 4π/3) = (1, 7π/3) = (1, π/3),
      (−1, 5π/3) = (1, 8π/3) = (1, 2π/3).
  Case C: rose passes through pole (r = 0 at θ = π/4, 3π/4, 5π/4, 7π/4);
    circle r = 1 never 0. Pole not an intersection.
  Distinct intersections (8 total):
    (1, π/6), (1, π/3), (1, 2π/3), (1, 5π/6),
    (1, 7π/6), (1, 4π/3), (1, 5π/3), (1, 11π/6).
  Geometric check: the rose has four petals at 0°, 90°, 180°, 270° with
  max radius 2. The circle has radius 1. Each petal extends from r = 0 to
  r = 2 and back to r = 0, so the circle crosses each petal twice: 8
  intersections. ✓

WORKED EXAMPLE 7.5 circle and rose (4 intersections)
  Find all intersections of r = 2 cos θ and r = 2 cos(2θ).

  Case A: 2 cos θ = 2 cos(2θ) → cos θ = 2 cos²θ − 1 → 2 cos²θ − cos θ − 1 = 0
    → (2 cos θ + 1)(cos θ − 1) = 0.
    cos θ = −1/2 → θ = 2π/3, 4π/3. At each: f = 2(−1/2) = −1. Points:
      (−1, 2π/3) = (1, 5π/3),
      (−1, 4π/3) = (1, 7π/3) = (1, π/3).
    cos θ = 1 → θ = 0. f = 2. Point (2, 0).
  Case B: 2 cos θ = −2 cos(2(θ + π)) = −2 cos(2θ). So cos θ = −cos(2θ) →
    cos θ = −(2 cos²θ − 1) = 1 − 2 cos²θ → 2 cos²θ + cos θ − 1 = 0 →
    (2 cos θ − 1)(cos θ + 1) = 0.
    cos θ = 1/2 → θ = π/3, 5π/3. f = 1. Points: (1, π/3), (1, 5π/3)
    same as Case A's points from cos θ = −1/2 (which gave (1, π/3) and
    (1, 5π/3)). ✓
    cos θ = −1 → θ = π. f = −2. Point (−2, π) = (2, 0) same as Case A's
    point from cos θ = 1.
  Case C: circle r = 2 cos θ passes through pole at θ = π/2, 3π/2; rose
    r = 2 cos(2θ) passes through pole at θ = π/4, 3π/4, 5π/4, 7π/4. Both
    pass through pole → pole is an intersection.
  Distinct intersections: (2, 0), (1, π/3), (1, 5π/3), pole. FOUR total.
  Geometric check: circle center (1, 0) radius 1 passes through pole and
  (2, 0). Rose has petals at 0°, 90°, 180°, 270° with max radius 2. At (2, 0),
  the rose tip is tangent to the circle. At (1, π/3) and (1, 5π/3), the rose
  crosses the circle. At pole, the rose crosses at four angles and the circle
  passes through tangentially (the circle's tangent at pole is vertical).
  Total four intersections. ✓

WORKED EXAMPLE 7.6 lemniscate and circle (tangent intersections)
  Find all intersections of r² = 4 cos(2θ) and r = 2.

  Case A: 4 = 4 cos(2θ) → cos(2θ) = 1 → 2θ = 2kπ → θ = kπ → θ = 0, π.
    At θ = 0: r = 2 (positive branch). Point (2, 0).
    At θ = π: r = 2 (positive branch). Point (2, π) = (−2, 0).
  Case B: 4 = −4 cos(2(θ + π)) → cos(2θ) = −1 → 2θ = π + 2kπ → θ = π/2 + kπ.
    At θ = π/2: f(π/2) = 2√(cos π) cos π = −1, no real r. The lemniscate
    has no point at θ = π/2. So Case B gives no solutions (the lemniscate does
    not reach the circle at those angles).
  Case C: lemniscate r = 0 at cos(2θ) = 0 → θ = ±π/4, ±3π/4 (pole); circle
    r = 2 never 0. Pole not an intersection.
  Distinct intersections: (2, 0) and (−2, 0). Two tangent intersections.
  Geometric check: lemniscate r² = 4 cos 2θ has horizontal lobes with tips at
  (2, 0) and (−2, 0); the circle r = 2 has radius 2 and passes through those
  points tangentially. ✓

WORKED EXAMPLE 7.7 concentric circles (no intersection)
  Find all intersections of r = 2 and r = 4.

  Case A: 2 = 4 impossible.
  Case B: 2 = −4 impossible.
  Case C: neither curve passes through pole (both r are constant nonzero).
  Answer: no intersection.

WORKED EXAMPLE 7.8 r = cos θ and r = −cos θ (pole only)
  Find all intersections of r = cos θ and r = −cos θ.

  Case A: cos θ = −cos θ → 2 cos θ = 0 → cos θ = 0 → θ = π/2, 3π/2.
    At each, r = 0. Point: the pole.
  Case B: cos θ = −(−cos(θ + π)) = cos(θ + π) = −cos θ → cos θ = −cos θ
    → cos θ = 0 → same as Case A → pole.
  Case C: r = cos θ = 0 at θ = π/2, 3π/2 (pole); r = −cos θ = 0 at
    θ = π/2, 3π/2 (pole). Both pass through pole → pole is an intersection.
  Distinct intersections: the pole only.
  Note: r = cos θ is the circle center (1/2, 0) radius 1/2; r = −cos θ is the
  circle center (−1/2, 0) radius 1/2. Different circles, meeting only at the
  pole. ✓

WORKED EXAMPLE 7.9 r = cos θ and r = cos(θ) shifted
  Find all intersections of r = 2 cos θ and r = −2 cos(θ + π).

  The second equation simplifies: cos(θ + π) = −cos θ, so
  r = −2(−cos θ) = 2 cos θ. The two equations are identical.
  Answer: the curves coincide; every point on the circle is an intersection
  (infinitely many).
  Case A: 2 cos θ = 2 cos θ holds for all θ. The entire curve is the
  intersection.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. GRAPHING VERIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Algebra alone is error-prone; the graph is the sanity check. Before solving,
sketch both curves and ask:

  - Where do the curves appear to cross? Count the crossings in the sketch.
  - Does either curve pass through the pole? If both, the pole is an
    intersection.
  - Does either curve have an inner loop or petals that extend past the
    pole? Negative-radius regions create additional crossings.
  - Are there symmetries (polar axis, y-axis, pole) that predict crossing
    patterns?
  - How many intersections do you expect, based on the geometry?

Then solve algebraically and compare. A mismatch (algebra gives 4, graph
shows 8) is the signal that the naive method missed the negative-radius or
pole cases.

GRAPHING CHECKLIST

  For each curve, identify:
    - the family (circle / cardioid / limaçon / rose / lemniscate / spiral);
    - max |r|;
    - where r = 0 (pole crossings);
    - where r < 0 (these regions contribute to intersections with other
      curves that might otherwise seem missed);
    - the trace-once interval.

  Sketch the curves on the same polar grid. Mark the obvious intersection
  points. Count them. This gives the "expected" answer.

  The rose-circle example (Section 7.4): the rose has 4 petals with max
  radius 2, the circle has radius 1. Each petal crosses the circle twice.
  Sketch predicts 8 intersections. The algebra must produce 8 if it gives
  only 4, it missed the negative-radius case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS INTERSECTIONS AND AREA BETWEEN POLAR CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important application of finding intersections is setting up the
limits of integration for the area between two polar curves.

AREA BETWEEN TWO POLAR CURVES

  If r_outer = f(θ) and r_inner = g(θ) bound a region over [a, b], the area is

    A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

  The limits a and b are often the intersection angles of the two curves. The
  outer/inner assignment (which curve is "outside") may change at an
  intersection angle, requiring the integral to be split.

EXAMPLE area between r = 2 cos θ and r = 2 sin θ

  The two circles intersect at (√2, π/4) and the pole. The overlap region
  consists of two "lune"-like pieces. For the region in the first quadrant
  (where θ ∈ [0, π/2] on both curves), the outer curve is r = 2 sin θ near
  θ = π/4 ... hmm, let me be careful.

  At θ ∈ (0, π/4): which curve is outer? r = 2 sin θ vs r = 2 cos θ:
  sin θ < cos θ on (0, π/4), so 2 sin θ < 2 cos θ, so r = 2 cos θ is outer
  (further from pole) on (0, π/4). On (π/4, π/2), sin θ > cos θ, so
  r = 2 sin θ is outer.

  So the region between the two circles in the first quadrant is split at
  θ = π/4:
    A₁ = (1/2) ∫₀^(π/4) [(2 cos θ)² − (2 sin θ)²] dθ
       = (1/2) ∫₀^(π/4) 4(cos² θ − sin² θ) dθ
       = 2 ∫₀^(π/4) cos(2θ) dθ
       = 2 · (1/2) sin(2θ)|₀^(π/4)
       = sin(π/2) − sin(0) = 1.
    A₂ = (1/2) ∫_(π/4)^(π/2) [(2 sin θ)² − (2 cos θ)²] dθ
       = (1/2) ∫_(π/4)^(π/2) 4(sin² θ − cos² θ) dθ
       = 2 ∫_(π/4)^(π/2) (−cos(2θ)) dθ
       = 2 · (−(1/2) sin(2θ))|_(π/4)^(π/2)
       = −sin(π) + sin(π/2) = 1.
  So the first-quadrant piece has area A₁ + A₂ = 2. The complete "intersection"
  region of the two circles (the lens where the two disks overlap) has area 2
  in the first quadrant plus the mirror image in the third quadrant... wait,
  the two circles are in the upper and right half-planes respectively, so
  their overlap is the first-quadrant "lens" plus its reflection through the
  pole? Actually the two circles r = 2 cos θ and r = 2 sin θ are in the right
  and upper half-planes respectively. Their overlap is in the first quadrant
  only. The area of the first-quadrant lens is 2 · ... hmm, let me not go
  further. The point is that the intersection angle θ = π/4 is the boundary
  where the outer curve switches.

KEY POINTS FOR AREA APPLICATIONS

  1. Find ALL intersections first (using the three-case method).
  2. Determine the angles of intersection.
  3. Identify which curve is outer on each angular subinterval.
  4. Split the integral at each intersection angle where the outer curve
     changes.
  5. Use symmetry to reduce the work when possible.
  6. Integrate and check against the geometric sketch.

The pole as an intersection angle: if both curves pass through the pole, then
the pole is a "common point" and the angle at which each curve passes through
the pole becomes a limit of integration for the respective region. The
important angles are the specific θ values where each curve reaches r = 0,
because those are where the curve "leaves" the pole and the region can
begin or end.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. STOPPING AT f(θ) = g(θ).
     The naive method finds only the same-representation intersections.
     Always also solve f(θ) = −g(θ + π) (Case B) and check the pole (Case C).
     The rose-circle example (Section 7.4) loses half the answer without
     Case B.

  2. FORGETTING THE POLE.
     A curve passes through the pole whenever r = 0 at some angle. The angle
     is irrelevant; two curves reach the pole at different angles and still
     intersect there. Always check whether both curves have a zero.

  3. WRONG NEGATIVE-RADIUS SIGN.
     The correct condition for opposite-representation intersections is
     f(θ) = −g(θ + π), not f(θ) = −g(θ). The two differ unless g is
     π-periodic. Using f(θ) = −g(θ) can miss points for non-π-periodic
     curves such as roses with even n or lemniscates.

  4. FORGETTING TO CHECK ALL SOLUTIONS IN [0, 2π).
     Trigonometric equations like cos(2θ) = 1/2 have multiple solutions in
     [0, 2π); missing some gives an incomplete intersection list. Count the
     number of solutions: cos(kθ) = c with c ∈ (−1, 1) typically has 2k
     solutions in [0, 2π).

  5. NOT DEDUPLICATING.
     The same physical point can appear in Case A and Case B (or be listed
     twice in Case A with θ and θ + π, opposite r). Deduplicate by converting
     to canonical form (r ≥ 0, θ ∈ [0, 2π)) before listing the final answer.

  6. CONFUSING IDENTICAL CURVES WITH DIFFERENT CURVES.
     r = 2 and r = −2 are the SAME circle (at pole). r = cos θ and r = −cos θ
     are DIFFERENT circles (centers (1/2, 0) and (−1/2, 0), meeting at pole
     only). Check carefully using the negative-radius rule before concluding.

  7. MISSING THE "SAME CURVE" CASE.
     If the two equations describe the same curve, the intersection is the
     entire curve. The three-case method detects this: Case A becomes an
     identity (holds for all θ), and the answer is "curves coincide".

  8. ASSUMING f(θ) = g(θ) GIVES UNIQUE PHYSICAL POINTS.
     A single θ solution can correspond to a point that is also given by
     another θ solution (with θ + π and opposite r). Count DISTINCT physical
     points, not distinct parameter values.

  9. MISAPPLYING THE NEGATIVE-RADIUS RULE.
     (−r, θ) = (r, θ + π) is correct. But (−r, θ) = (r, θ − π) is also
     correct. Do not confuse signs.

  10. NOT VERIFYING WITH A GRAPH.
      The graph predicts the number of intersections. If the algebra gives a
      different number, suspect a missed case (usually Case B or Case C).

  11. ASSUMING TANGENT INTERSECTIONS ARE SINGLE POINTS.
      A tangent intersection (where the two curves share the same tangent
      line) is still a valid intersection point, but it may appear as a
      repeated solution. Count it once in the final list.

  12. NOT CONVERTING TO CANONICAL FORM BEFORE LISTING.
      The answer might be (1, 7π/6), which is equivalent to (1, 7π/6) but
      if the same point is also written (−1, π/6), they are the same. Always
      normalize to r ≥ 0, θ ∈ [0, 2π).

  13. SOLVING WITH WRONG PERIODICITY FOR FUNCTIONS OF kθ.
      cos(2θ) = 1/2 has solutions 2θ = ±π/3 + 2kπ. Dividing by 2:
      θ = ±π/6 + kπ. So in [0, 2π), θ = π/6, 5π/6, 7π/6, 11π/6. NOT just
      π/6 and 5π/6. Missing the "+kπ" after division loses half the solutions.

  14. CONFUSING THE POLE WITH A SPECIFIC ANGLE.
      The pole is (0, 0) its Cartesian coordinates. In polar, the pole has
      ALL angles. Do not write "the intersection is at θ = π/2" for the pole;
      write "the intersection is the pole (0, 0)" or "(0, θ) for any θ".

  15. ASSUMING THAT IF ONE CURVE NEVER HAS r = 0, THE POLE IS NOT AN
      INTERSECTION.
      This is correct (if curve 1 never has r = 0, it doesn't pass through the
      pole, so the pole can't be on curve 1, so it can't be on both). But the
      contrapositive if both curves have r = 0 at some angle, the pole IS
      an intersection is also correct. Check both conditions.

  16. FORGETTING THAT r = 0 CAN OCCUR AT MULTIPLE ANGLES ON THE SAME CURVE.
      The rose r = 2 cos(2θ) has r = 0 at θ = π/4, 3π/4, 5π/4, 7π/4 four
      pole crossings. The pole is still a single physical point, so it counts
      once in the intersection list.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find all intersections of r = 2 cos θ and r = 2 sin θ.
     Solution: (√2, π/4) and the pole. (Three-case method.)

  2. Find all intersections of r = 1 and r = 1 + cos θ.
     Solution: (1, π/2) and (1, 3π/2). (No pole: r = 1 never 0.)

  3. Find all intersections of r = 1 and r = 1 + 2 cos θ.
     Solution: (1, 0), (1, π/2), (1, 3π/2). (No pole: r = 1 never 0.)

  4. Find all intersections of r = 2 cos(2θ) and r = 1.
     Solution: 8 points: (1, π/6), (1, π/3), (1, 2π/3), (1, 5π/6), (1, 7π/6),
     (1, 4π/3), (1, 5π/3), (1, 11π/6).

  5. Find all intersections of r = 2 cos θ and r = 2 cos(2θ).
     Solution: (2, 0), (1, π/3), (1, 5π/3), pole.

  6. Find all intersections of r² = 4 cos(2θ) and r = 2.
     Solution: (2, 0) and (−2, 0) (two tangent intersections).

  7. Find all intersections of r = 2 and r = 4.
     Solution: none (concentric circles, different radii).

  8. Find all intersections of r = 2 and r = −2.
     Solution: the curves coincide (same circle of radius 2 at the pole).

  9. Find all intersections of r = cos θ and r = −cos θ.
     Solution: the pole only (different circles, centers (±1/2, 0)).

  10. Find all intersections of r = 2 sin θ and r = 2 sin(2θ).
      Solution: pole, (√3, π/3), (√3, 2π/3). Three intersections.

  11. Find all intersections of r = 2 cos θ and r = 2.
      Solution: (2, 0) only (tangent intersection).

  12. Find all intersections of r = 2 cos θ and r = √2.
      Solution: (√2, π/4) and (√2, 7π/4). Two intersections.

  13. Find all intersections of r = 1 + cos θ and r = 3 cos θ.
      Solution: (3/2, π/3), (3/2, 5π/3), pole. Three intersections.

  14. Find all intersections of r = 1 − cos θ and r = 1 + cos θ.
      Solution: 1 − cos θ = 1 + cos θ → cos θ = 0 → θ = π/2, 3π/2, r = 1.
      Points (1, π/2), (1, 3π/2). Pole: both curves pass through pole
      (r = 1 − cos θ at θ = 0; r = 1 + cos θ at θ = π). Pole is an
      intersection. Three total: (1, π/2), (1, 3π/2), pole.

  15. Find all intersections of r = 1 + cos θ and r = 1 − sin θ.
      Solution: 1 + cos θ = 1 − sin θ → cos θ = −sin θ → tan θ = −1 →
      θ = 3π/4, 7π/4. At θ = 3π/4: r = 1 + cos(3π/4) = 1 − √2/2. At
      θ = 7π/4: r = 1 + cos(7π/4) = 1 + √2/2. Two direct points.
      Case B: 1 + cos θ = −(1 − sin(θ + π)) = −(1 + sin θ) = −1 − sin θ.
      So cos θ = −2 − sin θ → cos θ + sin θ = −2 impossible (max of
      cos + sin is √2). No Case B solutions.
      Case C: r = 1 + cos θ = 0 at θ = π; r = 1 − sin θ = 0 at θ = π/2.
      Both pass through pole → pole is an intersection.
      Total three: (1 − √2/2, 3π/4), (1 + √2/2, 7π/4), pole.

  16. Find all intersections of r = 3 and r = 3 cos θ.
      Solution: 3 = 3 cos θ → cos θ = 1 → θ = 0, r = 3. Point (3, 0).
      Case B: 3 = −3 cos(θ + π) = 3 cos θ → cos θ = 1 → same θ = 0 → same
      point.
      Case C: r = 3 never 0; r = 3 cos θ = 0 at θ = π/2, 3π/2. Pole not an
      intersection.
      One intersection: (3, 0).

  17. Find all intersections of r = 4 and r = 4 cos(2θ).
      Solution: 4 = 4 cos(2θ) → cos 2θ = 1 → θ = 0, π. Points (4, 0) and
      (4, π) = (−4, 0). Case B: 4 = −4 cos(2θ) → cos 2θ = −1 → θ = π/2,
      3π/2. Points (4, π/2) and (4, 3π/2). Case C: r = 4 never 0.
      Total: four intersections: (4, 0), (4, π/2), (4, π), (4, 3π/2).
      Check: circle radius 4, rose r = 4 cos 2θ with 4 petals of max radius 4.
      The circle crosses each petal at the petal's tip (r = 4 at tip). Wait,
      the tip is where r = 4, so the circle is tangent to the rose at the
      four tips: (4, 0), (4, π/2)?? No the rose r = 4 cos 2θ has tips at
      θ = 0, π/2, π, 3π/2? Let me check: at θ = 0, r = 4; at θ = π/2,
      r = 4 cos π = −4, point (−4, π/2) = (4, 3π/2). So the tips are at
      angles 0° (tip at (4, 0)) and 180° (tip at (−4, 0)) and... let me
      re-examine. r = 4 cos 2θ: θ = 0 → r = 4, point (4, 0). θ = π/4 → r = 0,
      pole. θ = π/2 → r = 4 cos π = −4, point (−4, π/2) = (4, 3π/2). θ = 3π/4
      → r = 0, pole. θ = π → r = 4 cos 2π = 4, point (4, π) = (−4, 0). θ =
      5π/4 → r = 0. θ = 3π/2 → r = 4 cos 3π = −4, point (−4, 3π/2) =
      (4, π/2). So the four tips are at (4, 0), (−4, 0), (4, π/2), (4, 3π/2)
      = (0, 4), (0, −4). Wait, (4, π/2) = (0, 4) and (4, 3π/2) = (0, −4). So
      the four tips are (4, 0), (−4, 0), (0, 4), (0, −4). Each is at
      distance 4 from the pole. The circle r = 4 passes through all four
      tips (tangentially). ✓ So four intersections. ✓

  18. Find all intersections of r = 1 + sin θ and r = 1 + cos θ.
      Solution: 1 + sin θ = 1 + cos θ → sin θ = cos θ → tan θ = 1 →
      θ = π/4, 5π/4. At θ = π/4: r = 1 + √2/2. At θ = 5π/4: r = 1 − √2/2.
      Case B: 1 + sin θ = −(1 + cos(θ + π)) = −(1 − cos θ) = cos θ − 1.
      So sin θ − cos θ = −2 → impossible. No Case B.
      Case C: r = 1 + sin θ = 0 at θ = 3π/2; r = 1 + cos θ = 0 at θ = π.
      Both pass through pole → pole is an intersection.
      Total three: (1 + √2/2, π/4), (1 − √2/2, 5π/4), pole.

  19. Find all intersections of r = 2 sin θ and r = 2.
      Solution: 2 sin θ = 2 → sin θ = 1 → θ = π/2, r = 2. Point (2, π/2).
      Case B: 2 sin θ = −2 → sin θ = −1 → θ = 3π/2, r = −2. Point (−2, 3π/2)
      = (2, 3π/2 + π) = (2, 5π/2) = (2, π/2) same point.
      Case C: r = 2 sin θ = 0 at θ = 0, π; r = 2 never 0. Pole not an
      intersection.
      One tangent intersection: (2, π/2). (Circle radius 2 at pole; circle
      center (0, 1) radius 1 tangent at (0, 2) = (2, π/2). ✓)

  20. Find all intersections of r = 2 cos θ and r = 2 + 2 cos θ.
      Solution: 2 cos θ = 2 + 2 cos θ → 0 = 2 impossible. No Case A.
      Case B: 2 cos θ = −(2 + 2 cos(θ + π)) = −(2 − 2 cos θ) = 2 cos θ − 2
      → 0 = −2 impossible. No Case B.
      Case C: r = 2 cos θ = 0 at θ = π/2, 3π/2; r = 2 + 2 cos θ = 0 at
      cos θ = −1 → θ = π. Both pass through pole → pole is an intersection.
      One intersection: the pole.
      (Geometrically: the circle center (1, 0) radius 1 touches the cardioid
      at the pole only the cardioid's cusp at θ = π is at the pole, and the
      circle passes through the pole. They meet only there. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE THREE-CASE METHOD (for r = f(θ) and r = g(θ))

    Case A DIRECT:      solve  f(θ) = g(θ)
                          → intersection point (f(θ), θ)
    Case B OPPOSITE:    solve  f(θ) = −g(θ + π)
                          → intersection point (f(θ), θ) = (g(θ + π), θ + π)
    Case C POLE:        if f has a zero AND g has a zero, the pole (0, 0)
                          is an intersection

    Then DEDUPLICATE by converting all candidates to canonical form
    (r ≥ 0, θ ∈ [0, 2π)) and listing distinct physical points.

  NON-UNIQUENESS RULES
    (r, θ) = (r, θ + 2πk)      for any integer k
    (r, θ) = (−r, θ + π)
    (0, θ) = (0, θ')           for any θ, θ' (pole)

  WHEN CASE B REDUCES TO f(θ) = −g(θ)
    If g is π-periodic (g(θ + π) = g(θ)), then −g(θ + π) = −g(θ), so Case B
    becomes f(θ) = −g(θ). This holds for g = constant and for g = a cos(2θ)
    etc. It does NOT hold in general (e.g., g = 2 cos θ is not π-periodic:
    g(θ + π) = −2 cos θ ≠ g(θ)).

  WORKED RESULTS (quick list)
    r = 2 cos θ, r = 2 sin θ              → (√2, π/4), pole
    r = 1, r = 1 + cos θ                  → (1, π/2), (1, 3π/2)
    r = 1, r = 1 + 2 cos θ                → (1, 0), (1, π/2), (1, 3π/2)
    r = 2 cos 2θ, r = 1                   → 8 points:
                                              (1, π/6), (1, π/3), (1, 2π/3),
                                              (1, 5π/6), (1, 7π/6), (1, 4π/3),
                                              (1, 5π/3), (1, 11π/6)
    r = 2 cos θ, r = 2 cos 2θ             → (2, 0), (1, π/3), (1, 5π/3), pole
    r² = 4 cos 2θ, r = 2                  → (2, 0), (−2, 0) (tangent)
    r = 2, r = 4                          → none (concentric)
    r = 2, r = −2                         → same circle (coincide)
    r = cos θ, r = −cos θ                 → pole only (different circles)
    r = 2 sin θ, r = 2 sin 2θ             → pole, (√3, π/3), (√3, 2π/3)
    r = 2 cos θ, r = 2                    → (2, 0) (tangent)
    r = 2 cos θ, r = √2                   → (√2, π/4), (√2, 7π/4)
    r = 1 + cos θ, r = 3 cos θ            → (3/2, π/3), (3/2, 5π/3), pole
    r = 1 − cos θ, r = 1 + cos θ          → (1, π/2), (1, 3π/2), pole
    r = 1 + cos θ, r = 1 − sin θ          → (1 − √2/2, 3π/4),
                                              (1 + √2/2, 7π/4), pole
    r = 3, r = 3 cos θ                    → (3, 0)
    r = 4, r = 4 cos 2θ                   → (4, 0), (4, π/2), (4, π), (4, 3π/2)
    r = 1 + sin θ, r = 1 + cos θ          → (1 + √2/2, π/4),
                                              (1 − √2/2, 5π/4), pole
    r = 2 sin θ, r = 2                    → (2, π/2) (tangent)
    r = 2 cos θ, r = 2 + 2 cos θ          → pole only

  AREA APPLICATION
    A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ
    Intersection angles split the integral when the outer curve changes.
    Pole crossings on each curve give additional angular landmarks.

  GRAPHING CHECKLIST
    - Identify each curve family.
    - Find max |r| for each curve.
    - Find where each curve has r = 0.
    - Find where each curve has r < 0.
    - Sketch both curves on the same grid.
    - Count crossings in the sketch.
    - Verify the algebraic count matches the sketch.

  COMMON MISTAKES
    - Stopping at f(θ) = g(θ) (missing Case B and Case C).
    - Forgetting the pole.
    - Using f(θ) = −g(θ) instead of f(θ) = −g(θ + π).
    - Missing solutions from "+kπ" after dividing a trig equation.
    - Not deduplicating; listing the same point twice.
    - Confusing identical curves (r = 2 and r = −2) with different curves
      (r = cos θ and r = −cos θ).
    - Assuming f(θ) = g(θ) gives distinct physical points.
    - Not verifying with a graph.
    - Not normalizing answers to canonical form.
    - Treating the pole as a specific angle instead of a single physical point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The intersection of two polar curves is the set of physical points that lie
on both curves. Because polar coordinates are non-unique, the same physical
point can be represented in many ways, and the two curves can arrive at a
common point using different representations. The naive equation
f(θ) = g(θ) detects only the same-representation intersections; the complete
method requires three cases and deduplication.

The five operational truths:

  1. THE NAIVE METHOD IS INCOMPLETE.
     f(θ) = g(θ) finds the "same-angle, same-radius" intersections. It misses
     intersections that occur via the negative-radius rule (Case B) and
     intersections at the pole when the two curves reach the pole at different
     angles (Case C). The rose-circle example (Section 7.4) 4 found by the
     naive method, 8 true intersections is the canonical illustration.

  2. THE THREE-CASE METHOD IS COMPLETE.
     Case A: f(θ) = g(θ).
     Case B: f(θ) = −g(θ + π).
     Case C: both curves have a zero of r (so both pass through the pole).
     These three cases exhaust all possibilities, because any physical
     intersection is either a same-representation match (Case A), an
     opposite-representation match (Case B), or the pole (Case C).

  3. THE POLE IS ONE POINT, NOT MANY.
     The pole (0, 0) has infinitely many polar representations (0, θ). If
     both curves pass through the pole at any angles, the pole is an
     intersection regardless of whether the two angles coincide. If either
     curve never has r = 0, the pole is not an intersection.

  4. NON-UNIQUENESS REQUIRES DEDUPLICATION.
     The same physical point can appear in multiple cases, or multiple times
     in the same case (with θ and θ + π, opposite r). Convert each candidate
     to canonical form (r ≥ 0, θ ∈ [0, 2π)) and list distinct points.

  5. GRAPHING IS THE SANITY CHECK.
     Sketch the two curves, count the crossings, and compare with the
     algebraic result. A mismatch signals a missed case usually Case B
     (negative-radius) or Case C (pole).

The connection to area calculations. Every area-between-polar-curves problem
uses the intersection angles as the limits of integration (or as split points
of the integral when the outer curve changes). Getting all the intersection
points is therefore not just a stand-alone exercise but a prerequisite for
correct area calculations. The pole crossings of each individual curve are
additional angular landmarks that split the integral into the appropriate
pieces.

Master the non-uniqueness rules, the three-case method, the deduplication
discipline, and the graph-checking habit, and polar intersection problems
become systematic and reliable.
  `,
  examples: [
    "r = 2 cos θ and r = 2 sin θ → intersect at (√2, π/4) and the pole",
    "r = 1 and r = 1 + cos θ → intersect at (1, π/2) and (1, 3π/2)",
    "r = 1 and r = 1 + 2 cos θ → intersect at (1, 0), (1, π/2), (1, 3π/2)",
    "r = 2 cos(2θ) and r = 1 → 8 intersections: (1, π/6), (1, π/3), (1, 2π/3), (1, 5π/6), (1, 7π/6), (1, 4π/3), (1, 5π/3), (1, 11π/6)",
    "r = 2 cos θ and r = 2 cos(2θ) → (2, 0), (1, π/3), (1, 5π/3), pole",
    "r² = 4 cos(2θ) and r = 2 → (2, 0) and (−2, 0) (tangent intersections)",
    "r = 2 and r = 4 → no intersection (concentric circles of different radii)",
    "r = 2 and r = −2 → the curves coincide (same circle of radius 2 at the pole)",
    "r = cos θ and r = −cos θ → pole only (different circles, centers (1/2, 0) and (−1/2, 0))",
    "r = 2 sin θ and r = 2 sin(2θ) → pole, (√3, π/3), (√3, 2π/3)",
    "r = 2 cos θ and r = 2 → (2, 0) only (tangent intersection)",
    "r = 2 cos θ and r = √2 → (√2, π/4) and (√2, 7π/4)",
    "r = 1 + cos θ and r = 3 cos θ → (3/2, π/3), (3/2, 5π/3), pole",
    "r = 1 − cos θ and r = 1 + cos θ → (1, π/2), (1, 3π/2), pole",
    "r = 1 + cos θ and r = 1 − sin θ → (1 − √2/2, 3π/4), (1 + √2/2, 7π/4), pole",
    "r = 3 and r = 3 cos θ → (3, 0)",
    "r = 4 and r = 4 cos(2θ) → (4, 0), (4, π/2), (4, π), (4, 3π/2)",
    "r = 1 + sin θ and r = 1 + cos θ → (1 + √2/2, π/4), (1 − √2/2, 5π/4), pole",
    "r = 2 sin θ and r = 2 → (2, π/2) only (tangent intersection)",
    "r = 2 cos θ and r = 2 + 2 cos θ → pole only",
    "r = 2 cos θ and r = −2 cos(θ + π) → same circle (curves coincide)",
    "r = 2 sin θ and r = 2 cos(θ − π/2) → same circle (curves coincide)",
    "Three-case method: Case A f(θ) = g(θ); Case B f(θ) = −g(θ + π); Case C both pass through pole",
    "Case B reduces to f(θ) = −g(θ) when g is π-periodic (e.g. g = constant)",
    "Pole: (0, 0) = (0, θ) for every θ; both curves pass through pole iff each has a zero",
    "Non-uniqueness: (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk); (0, θ) = (0, θ')",
    "Negative-radius rule: (−r, θ) = (r, θ + π)",
    "Deduplication: convert all candidates to r ≥ 0, θ ∈ [0, 2π) and list distinct points",
    "Graphing check: count crossings in the sketch and verify the algebraic count matches",
    "Flagship demonstration: r = 2 cos(2θ) and r = 1 naive method gives 4, complete method gives 8",
    "Why r = 2 and r = −2 coincide: negative radius flips direction but the circle at the pole is symmetric",
    "Why r = cos θ and r = −cos θ differ: circles on opposite sides of the pole (centers (±1/2, 0))",
    "Area application: A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ; intersection angles split the integral when outer curve changes",
    "Warning: stopping at f(θ) = g(θ) misses Case B and Case C intersections",
    "Warning: the pole is a single physical point regardless of the angle at which each curve reaches it",
    "Warning: use f(θ) = −g(θ + π) for Case B, NOT f(θ) = −g(θ), unless g is π-periodic",
    "Warning: after dividing a trig equation by k, remember the +kπ factor missing it loses half the solutions",
    "Warning: deduplicate points found in multiple cases; the same physical point can appear twice",
    "Warning: distinguish identical curves (r = 2 and r = −2) from mirror curves (r = cos θ and r = −cos θ)",
    "Warning: tangent intersections count once in the final list, even though algebra may produce them from multiple cases",
    "Warning: convert to canonical form (r ≥ 0, θ ∈ [0, 2π)) before listing",
    "Warning: the pole cannot be an intersection if either curve never has r = 0",
    "Warning: verify every intersection list against a sketch of the two curves",
  ],
};

export default topic;