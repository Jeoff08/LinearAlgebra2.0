// filename: PolarEquationsOfTheConics.ts

const topic = {
  id: "polar-equations-of-the-conics",
  title: "Polar Equations of the Conics",
  summary:
    "An expanded, self-contained guide to conic sections in polar coordinates. It develops the focus-directrix definition, the unified polar equation r = ed/(1 + e cos θ) and its sine/cosine/sign variants, the eccentricity classification (circle, ellipse, parabola, hyperbola), the orientation rules, the semi-latus rectum p = ed, the derivation from the focus-directrix ratio, the conversion to Cartesian form for each conic, the focus-at-pole convention, the relationship to Kepler's laws and orbits, worked examples for every conic and orientation, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Polar equations of the conics describe circles, ellipses, parabolas and
hyperbolas in the polar coordinate system (r, θ) rather than in the Cartesian
system (x, y). The polar form is powerful because it places one focus at the
pole and uses eccentricity as the single parameter that classifies the conic.
Every conic can be written with the unified equation

  r = ed / (1 + e cos θ)      (or with sin θ, or with the sign flipped),

where e is the eccentricity and d is the distance from the focus to the
directrix. This guide develops the derivation, the classification, the
orientation rules, the conversion to Cartesian form, the worked examples, the
standard mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the polar coordinate system: pole, polar axis, radius r, angle θ;
  - the conversion formulas: x = r cos θ, y = r sin θ, r² = x² + y²;
  - the focus-directrix definition of a conic:
      distance(P, focus) = e · distance(P, directrix);
  - the Cartesian standard forms of the four conics:
      circle, parabola, ellipse, hyperbola;
  - the eccentricity classification:
      0 < e < 1 → ellipse,  e = 1 → parabola,  e > 1 → hyperbola;
  - the trigonometric functions sin and cos and their sign patterns;
  - the notion of a directed distance and the role of a sign in an equation;
  - algebraic rearrangement of fractions and equations.

The single most important prerequisite is the focus-directrix definition:

  The conic is the set of points P such that the ratio (distance from P to
  focus) / (distance from P to directrix) equals the eccentricity e.

The polar form is a direct translation of that definition when the focus is
placed at the pole. Everything in this topic flows from that one definition.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. POLAR COORDINATES A QUICK RECAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In polar coordinates, a point is written as (r, θ) where:

  - r is the signed distance from the pole (the origin);
  - θ is the angle measured counterclockwise from the polar axis (the
    positive x-axis).

The conversion formulas connecting polar and Cartesian coordinates:

  x = r cos θ
  y = r sin θ
  r² = x² + y²
  tan θ = y/x.

A polar equation is an equation involving r and θ. The graph is the set of
all points (r, θ) that satisfy the equation. For conics, the polar equation
takes the specific form

  r = f(θ) = (constant) / (1 + (constant) · cos θ or sin θ),

which is a direct consequence of the focus-directrix definition (Section 4).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE FOCUS-DIRECTRIX DEFINITION OF A CONIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The unifying definition of a conic:

  A conic is the set of all points P in the plane such that

    (distance from P to the focus F) = e · (distance from P to the directrix L),

  where e > 0 is the eccentricity and L is a fixed line (the directrix) that
  does not pass through the focus.

Equivalent ratio form:

  (distance from P to F) / (distance from P to L) = e.

The eccentricity e determines which conic:

  - 0 < e < 1  →  ellipse (closed, oval)
  - e = 1      →  parabola (open, one branch)
  - e > 1      →  hyperbola (open, two branches)

A CIRCLE is the limit e → 0 (the focus collapses to a center, the directrix
recedes to infinity). The circle can also be defined as e = 0 in the limit, or
as the special case of an ellipse with both foci coinciding.

THE FOCUS-DIRECTRIX TERMS

  - Focus F: a fixed point inside (ellipse), on (parabola), or outside
    (hyperbola) the curve.
  - Directrix L: a fixed line such that the ratio of distances to F and L is
    the eccentricity.
  - For the ellipse and hyperbola, there are two foci and two corresponding
    directrices; the focus-directrix definition uses one focus and its
    paired directrix, and the same conic can be described using either pair.
  - For the parabola, there is one focus and one directrix.

The polar form uses ONE focus and its corresponding directrix, with the focus
at the pole (Section 3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CONVENTION FOCUS AT THE POLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To derive the polar equation of a conic, we place the focus at the pole (the
origin of the polar coordinate system) and place the directrix on one of the
four cardinal lines at distance d from the pole.

There are FOUR choices for the directrix position, each giving one of the four
standard polar forms:

  DIRECTRIX POSITION          POLAR EQUATION
  ──────────────────────────  ──────────────────────────────
  x = d (right of pole)       r = ed / (1 + e cos θ)
  x = −d (left of pole)       r = ed / (1 − e cos θ)
  y = d (above pole)          r = ed / (1 + e sin θ)
  y = −d (below pole)         r = ed / (1 − e sin θ)

where:
  - e is the eccentricity,
  - d is the distance from the pole to the directrix (d > 0),
  - p = ed is the semi-latus rectum (Section 9).

The choice of which form applies depends on where the directrix is relative to
the focus. The four forms describe the same family of conics, just oriented in
the four cardinal directions.

THE SIGN CONVENTION

  - PLUS in the denominator (1 + e cos θ, 1 + e sin θ): the directrix is on
    the POSITIVE side of the pole (right for cos, up for sin), and the conic
    "faces" the negative side (opens left for cos, opens down for sin for the
    parabola; for ellipse/hyperbola the directrix-side focus placement gives
    the corresponding orientation).
  - MINUS in the denominator (1 − e cos θ, 1 − e sin θ): the directrix is on
    the NEGATIVE side of the pole (left for cos, down for sin), and the conic
    faces the positive side.

The sign is the source of the orientation: flipping the sign rotates the conic
by 180° (or mirrors it across the perpendicular axis). Sections 8 and 9 give
the detailed orientation rules.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DERIVATION OF THE POLAR EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Place the focus F at the pole. Place the directrix L at the vertical line
x = d (to the right of the pole, d > 0). Consider a point P = (r, θ) on the
conic.

Step 1 The distance from P to the focus (pole).

  Since the focus is at the pole and r is the distance from the pole to P:

    distance(P, F) = |r|.

  For the standard derivation, we work with r ≥ 0 (or take the absolute value
  consistently). For conics with focus at the pole and directrix on one side,
  r is typically positive on the "conic side" of the pole, so |r| = r.

Step 2 The distance from P to the directrix.

  In Cartesian coordinates, P = (r cos θ, r sin θ). The directrix is the
  vertical line x = d. The perpendicular distance from P to the line x = d is:

    distance(P, L) = |d − r cos θ|.

  For the standard form (e < 1 for ellipse, e = 1 for parabola, e > 1 for
  hyperbola), the conic lies on the side of the directrix facing the pole, so
  d − r cos θ ≥ 0 and the absolute value drops:

    distance(P, L) = d − r cos θ.

Step 3 Apply the focus-directrix definition.

  The definition states:

    distance(P, F) = e · distance(P, L)
    r = e · (d − r cos θ).

Step 4 Solve for r.

  r = ed − er cos θ
  r + er cos θ = ed
  r(1 + e cos θ) = ed
  r = ed / (1 + e cos θ).

This is the standard polar equation of a conic with focus at the pole and
directrix at x = d (to the right of the pole).

Step 5 The other three forms follow by placing the directrix elsewhere:

  - Directrix x = −d (left): distance = d + r cos θ, giving r = ed / (1 − e cos θ).
  - Directrix y = d (above): distance = d − r sin θ, giving r = ed / (1 + e sin θ).
  - Directrix y = −d (below): distance = d + r sin θ, giving r = ed / (1 − e sin θ).

The four forms are the complete family of polar conic equations with the focus
at the pole.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FOUR STANDARD POLAR FORMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORM                          DIRECTRIX       ORIENTATION
  ────────────────────────────  ──────────────  ────────────────────────────────
  r = ed / (1 + e cos θ)        x = d           opens left (parabola);
                                                 major axis horizontal
                                                 (ellipse); transverse axis
                                                 horizontal (hyperbola)
                                                 the directrix is on the
                                                 RIGHT, the near end of the
                                                 conic is on the RIGHT, and
                                                 the conic extends LEFT
  r = ed / (1 − e cos θ)        x = −d          opens right (parabola);
                                                 major/transverse axis
                                                 horizontal directrix on
                                                 the LEFT, conic extends RIGHT
  r = ed / (1 + e sin θ)        y = d           opens down (parabola);
                                                 vertical orientation
                                                 directrix ABOVE, conic
                                                 extends DOWN
  r = ed / (1 − e sin θ)        y = −d          opens up (parabola);
                                                 vertical orientation
                                                 directrix BELOW, conic
                                                 extends UP

Note the terminology: the conic "opens" in the direction opposite the directrix
(for the parabola). For the ellipse and hyperbola, the major/transverse axis is
horizontal for the cos forms and vertical for the sin forms.

AN EQUIVALENT WAY TO REMEMBER THE ORIENTATION

  - The directrix lies in the direction of the "sign-side" (plus → positive
    side; minus → negative side).
  - The conic curves away from the directrix.
  - The focus (pole) is between the conic and the directrix.

For example, r = ed / (1 + e cos θ) has the directrix at x = d (to the right
of the pole), the focus at the pole, and the conic extends to the left of the
pole (the "big" side of the ellipse or the "open" side of the parabola faces
left). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. ECCENTRICITY CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The eccentricity e determines the conic type:

  VALUE OF e      CONIC TYPE
  ──────────────  ─────────────────────────────
  e → 0 (limit)   circle (limiting case of ellipse)
  0 < e < 1       ellipse
  e = 1           parabola
  e > 1           hyperbola
  e → ∞           very "open" hyperbola, nearly two lines

  Note: a "circle" in the polar focus-directrix form is not captured directly
  (a circle has e = 0, but the directrix distance d would need to be infinite).
  Circles are handled separately, either as a limiting case or by the simple
  polar form r = constant (when the center is at the pole) or r = 2a cos θ /
  2a sin θ (when the circle passes through the pole).

CLASSIFICATION IN PRACTICE

  Given r = constant / (1 ± e · (trig θ)), the eccentricity is the COEFFICIENT
  OF THE TRIGONOMETRIC TERM in the denominator:

    If the denominator is (1 + (3/4) cos θ), then e = 3/4.
    If the denominator is (1 − cos θ), then e = 1.
    If the denominator is (1 + 3 cos θ), then e = 3.

  Then compare e to 1: less → ellipse; equal → parabola; greater → hyperbola.

  IMPORTANT: The eccentricity is the coefficient of the trig term, NOT the
  whole denominator, NOT the numerator. (See Section 11 for worked examples.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE POLAR EQUATION OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ellipse has 0 < e < 1. In polar form (focus at the pole):

  r = ed / (1 ± e cos θ)   or   r = ed / (1 ± e sin θ).

KEY PROPERTIES

  - One focus is at the pole (the other focus is on the opposite side of the
    ellipse, along the major axis).
  - The curve is CLOSED (a bounded oval).
  - The denominator 1 ± e cos θ (or 1 ± e sin θ) is always positive (because
    |e cos θ| ≤ e < 1, so 1 ± e cos θ ≥ 1 − e > 0). Thus r > 0 for all θ.
  - The curve is traced once as θ runs from 0 to 2π.
  - The semi-major axis is a = ed / (1 − e²) (derived from the geometry of the
    conic, using the relationship between the polar form and the Cartesian
    form; see Section 15).
  - The semi-minor axis is b = ed / √(1 − e²).
  - The semi-latus rectum is p = ed = a(1 − e²).

RANGE OF r FOR THE ELLIPSE

  For r = ed / (1 + e cos θ):
    - Maximum r = ed / (1 − e), at θ = π (since cos π = −1, the denominator is
      minimized to 1 − e).
    - Minimum r = ed / (1 + e), at θ = 0 (since cos 0 = 1, the denominator is
      maximized to 1 + e).

  For r = ed / (1 − e cos θ): swap the min and max (max at θ = 0, min at
  θ = π).

  The maximum and minimum r values give the distances from the focus to the
  far and near ends of the major axis. Their sum is 2a (the major axis length).

WORKED EXAMPLE 7.1 an ellipse
  Identify and describe r = 6 / (1 + (1/2) cos θ).
    Compare to r = ed / (1 + e cos θ): e = 1/2, ed = 6 → d = 12.
    Since 0 < 1/2 < 1 → ellipse.
    The directrix is x = 12 (to the right of the pole); the conic extends
    leftward (the far end of the major axis is on the left side of the pole).
    Max r = 6 / (1 − 1/2) = 12 (at θ = π, the far point on the negative x-axis).
    Min r = 6 / (1 + 1/2) = 4 (at θ = 0, the near point on the positive x-axis).
    So the major axis lies along the x-axis, from x = −12 to x = +4. Its
    length is 16, so a = 8.
    The center is midway between the ends: x = (−12 + 4)/2 = −4. So the center
    is at (−4, 0) in Cartesian coordinates.
    Check: the focus at the pole is at distance c from the center, and
    c = √(a² − b²); we can compute c from a and e: c = ae = 8(1/2) = 4.
    The focus at the pole is at (−4 + c, 0) = (0, 0) wait, the center is at
    (−4, 0) and the focus at the pole is at (0, 0), so the distance from the
    center to this focus is 4 = c. ✓ And the other focus is at (−8, 0).
    The semi-minor axis: b = a√(1 − e²) = 8√(3/4) = 8(√3/2) = 4√3.
    The semi-latus rectum: p = ed = 6 (which equals a(1 − e²) = 8(3/4) = 6 ✓).

WORKED EXAMPLE 7.2 another ellipse
  Identify and describe r = 12 / (1 + (3/4) cos θ).
    Compare: e = 3/4, ed = 12 → d = 16.
    0 < 3/4 < 1 → ellipse.
    Directrix x = 16. Conic extends left.
    Max r = 12/(1 − 3/4) = 48 (at θ = π).
    Min r = 12/(1 + 3/4) = 12/(7/4) = 48/7 ≈ 6.86 (at θ = 0).
    Major axis length = 48 + 48/7 = (336 + 48)/7 = 384/7, so a = 192/7 ≈ 27.43.
    Center along x-axis at the midpoint of the ends: x = (−48 + 48/7)/2 =
    (−336/7 + 48/7)/2 = (−288/7)/2 = −144/7 ≈ −20.57.
    c = ae = (192/7)(3/4) = 144/7 ≈ 20.57. So the focus at the pole is at
    distance 144/7 from the center at −144/7, i.e., at 0. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE POLAR EQUATION OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola has e = 1. In polar form (focus at the pole):

  r = d / (1 ± cos θ)   or   r = d / (1 ± sin θ).

KEY PROPERTIES

  - One focus is at the pole.
  - One branch, open, extends to infinity in one direction.
  - The denominator becomes zero at the angle where cos θ = ∓1 (for the cos
    forms) or sin θ = ∓1 (for the sin forms). At that angle, r → ∞, which
    corresponds to the parabola extending infinitely in that direction.
  - The vertex is at r = d/2 (for the form r = d/(1 + cos θ), the vertex is at
    θ = π, and the point there has r = d/(1 − 1) wait, let me be careful).
  
  Actually, for r = d / (1 + cos θ), the vertex is where the parabola is
  "closest" to the directrix, at θ = π (the opposite direction of the
  directrix x = d). At θ = π, r = d / (1 + cos π) = d / (1 − 1) = d / 0 = ∞.
  That's the infinite direction, not the vertex. Let me reconsider.

  For r = d / (1 + cos θ): the directrix is x = d (to the right), the focus at
  the pole. The parabola opens LEFT (away from the directrix). The vertex is
  on the negative x-axis, at the point equidistant from the focus (pole) and
  the directrix. The focus-directrix ratio is 1, so the vertex is the midpoint
  between the focus and the directrix. The directrix is at x = d; the focus at
  x = 0. The midpoint is at x = d/2. But the vertex is on the side of the
  parabola closest to the directrix, which is x = d/2 (between focus and
  directrix). Wait: the focus is at the pole (0, 0) and the directrix at x = d.
  For a parabola opening LEFT (with directrix on the RIGHT), the focus is at
  the pole and the vertex is on the left side of the focus? No the focus is
  between the vertex and the directrix in the direction the parabola opens.
  Hmm, let me think again.

  Standard parabola y² = 4px with focus (p, 0) and directrix x = −p: the focus
  is to the right of the vertex (p > 0), and the directrix is to the left. The
  parabola opens right.

  Now, if the focus is at the pole and the directrix is x = d (to the right),
  then the directrix is to the right of the focus, and the parabola opens LEFT
  (away from the directrix). The vertex is between the focus and the directrix
 specifically, at the midpoint: vertex at x = d/2 (if d > 0, this is to the
  right of the focus). Wait, that doesn't match the "opens left" picture.

  Let me redo. Parabola: distance from P to focus = distance from P to
  directrix. Focus at (0, 0), directrix x = d (d > 0). For P = (x, y) on the
  parabola:

    √(x² + y²) = |d − x|.

  For the parabola to be on the side of the focus, we take the branch where
  d − x > 0 (so the absolute value is d − x, and d − x > 0 means x < d):

    √(x² + y²) = d − x
    x² + y² = d² − 2dx + x²
    y² = d² − 2dx
    y² = −2d(x − d/2).

  This is a parabola opening LEFT, with vertex at (d/2, 0). The focus is at
  the pole (0, 0), which is to the LEFT of the vertex (d/2 > 0, so vertex is
  to the right of focus). Wait, that's still confusing.

  Hmm, let me reconsider. In standard form y² = 4p(x − h) with p < 0 (opens
  left), the focus is at (h + p, k) and the directrix at x = h − p. If the
  focus is at the origin (0, 0), then h + p = 0 → h = −p. The directrix at
  x = h − p = −2p. For the directrix to be at x = d, we need −2p = d, i.e.,
  p = −d/2. Then h = −p = d/2. The vertex is at (d/2, 0), which is to the
  RIGHT of the focus at (0, 0). So the parabola opens LEFT, with the focus
  between the vertex and the "left side" of the parabola.

  Wait, no. In y² = 4p(x − h) with p < 0: for a point on the parabola far to
  the left (x very negative), y² = 4p(x − h) with p < 0 and x − h < 0 gives
  y² > 0. So the parabola extends to the left (both up-left and down-left
  branches). The vertex is at (h, k) = (d/2, 0), the rightmost point of the
  parabola. The focus is at (h + p, k) = (d/2 − d/2, 0) = (0, 0), which is the
  pole. ✓ The directrix is at x = h − p = d/2 + d/2 = d. ✓

  So the parabola opens LEFT (away from the directrix at x = d), with vertex
  at (d/2, 0) and focus at the pole. The vertex is to the RIGHT of the focus.

  Now in polar form: r = d / (1 + cos θ). At θ = 0, r = d / (1 + 1) = d/2. So
  the point is at (d/2, 0°) = the vertex. ✓ At θ = π, r = d / (1 + cos π) =
  d / (1 − 1) = d / 0 → ∞. So the parabola extends to infinity in the θ = π
  direction (left). ✓

  At θ = π/2, r = d / (1 + 0) = d. The point is at (0, d) on the positive
  y-axis at height d. Check: y² = −2d(x − d/2) with x = 0 gives y² = d², so
  y = ±d. ✓

  Good. So for r = d / (1 + cos θ):
  - Vertex at (d/2, 0), i.e., polar (d/2, 0°).
  - Focus at the pole.
  - Directrix x = d.
  - Opens LEFT.
  - "Infinite direction": θ = π.

PROPERTIES SUMMARY FOR r = d / (1 ± cos θ)

  - Vertex at r = d/2, at the angle where the denominator is 2 (θ = 0 for
    plus, θ = π for minus check: for 1 + cos θ, cos θ = 1 at θ = 0 gives
    denominator 2 → vertex at d/2, 0°).
  - The parabola passes through the pole? No at the pole, r = 0, but the
    equation never gives r = 0 (d/(1 ± cos θ) is always positive). The focus
    at the pole is INSIDE the parabola, not on it. (The parabola does not
    pass through its focus.)
  - The latus rectum (chord through focus perpendicular to axis) has length
    2d (for r = d/(1 + cos θ), at θ = π/2 and θ = 3π/2 the values are r = d,
    so the latus rectum spans from (0, d) to (0, −d), length 2d). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE POLAR EQUATION OF A HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A hyperbola has e > 1. In polar form (focus at the pole):

  r = ed / (1 ± e cos θ)   or   r = ed / (1 ± e sin θ).

KEY PROPERTIES

  - One focus is at the pole.
  - The curve has TWO branches (one corresponding to r > 0, the other to
    r < 0 or equivalently to the branch on the other side of the pole).
  - The denominator becomes zero at the angles where 1 ± e cos θ = 0 (or
    with sin). These are the directions of the asymptotes (where r → ∞).
  - The conic extends to infinity in the directions where the denominator → 0.
  - The eccentricity e > 1 makes the conic "wider" than a parabola.

CRITICAL the two branches and the negative-r convention

  For r = ed / (1 + e cos θ) with e > 1:
  - The denominator 1 + e cos θ is positive when cos θ > −1/e, i.e., θ is
    "away" from θ = π.
  - The denominator is negative when cos θ < −1/e (θ near π).
  - When the denominator is positive, r > 0 (the point is on the ray at angle
    θ). When the denominator is negative, r < 0 (the point is on the OPPOSITE
    ray at angle θ + π).
  - Together, these trace the two branches of the hyperbola.

  By the convention of r = f(θ) with the standard formula, the polar equation
  traces BOTH branches when θ runs over [0, 2π): part of the interval gives
  r > 0 (one branch), and the rest gives r < 0 (the other branch, plotted on
  the opposite ray).

  The asymptote directions are the angles θ where 1 + e cos θ = 0, i.e.,
  cos θ = −1/e. For e > 1, −1/e is between −1 and 0, so there are two such
  angles (symmetric about the x-axis or y-axis). At those angles, the branches
  run off to infinity.

WORKED EXAMPLE 9.1 a hyperbola
  Identify and describe r = 8 / (1 + 2 cos θ).
    Compare: e = 2, ed = 8 → d = 4.
    Since 2 > 1 → hyperbola.
    Asymptote directions: 1 + 2 cos θ = 0 → cos θ = −1/2 → θ = 2π/3, 4π/3.
    The hyperbola's transverse axis is horizontal (cos form).
    For θ near 0: r = 8/(1 + 2) = 8/3 ≈ 2.667 (positive branch, on the right).
    For θ near π: r = 8/(1 − 2) = −8 (negative branch, on the left; the point
    is at (−8, π) = (8, 0°) wait, (−8, π) means |r| = 8 in the direction
    π + π = 2π = 0°, i.e., at (8, 0°), which is on the RIGHT, not the left.
    Let me re-examine.

    For r = 8 / (1 + 2 cos θ):
    - At θ = 0: r = 8/(1 + 2) = 8/3. Point at (8/3, 0°) on the positive
      x-axis, right side of the pole.
    - At θ = π: r = 8/(1 − 2) = −8. Point at (−8, π) = (8, π + π) = (8, 2π)
      = (8, 0°) SAME point as θ = 0?? No: (−8, π) means the point is at
      distance 8 in the direction opposite to π, i.e., direction 0°, so the
      point is at (8, 0°). That's the same as θ = 0's point (8/3, 0°)? No
      wait, (−8, π) has |r| = 8 and direction π + π = 2π ≡ 0° (positive
      x-axis). So the point (−8, π) is the point at (8, 0°) in Cartesian
      coordinates. But the point from θ = 0 is at (8/3, 0°) a different
      Cartesian point. So they are two different points on the positive
      x-axis: one at distance 8/3 (from θ = 0, the right branch) and one at
      distance 8 (from θ = π, the same "right" branch but further out).

    Hmm, that doesn't seem right for a hyperbola's two branches. Let me think
    again.

    For r = 8 / (1 + 2 cos θ) with e = 2 > 1:
    - Asymptote angles: cos θ = −1/2 → θ = 2π/3, 4π/3. At these angles, the
      denominator → 0 and r → ∞.
    - For θ ∈ (−2π/3, 2π/3) (roughly the right half of the plane), cos θ >
      −1/2, so 1 + 2 cos θ > 0, so r > 0. The curve is on the right side.
    - For θ ∈ (2π/3, 4π/3) (the left half), cos θ < −1/2, so 1 + 2 cos θ < 0,
      so r < 0. The point is on the opposite ray, i.e., on the RIGHT side of
      the pole (opposite to the left direction θ).
    
    So both branches are on the RIGHT side of the pole (positive x-axis side).
    The hyperbola has both branches "bunched" on the right side of the focus?
    No wait, one focus is at the pole, and the hyperbola has two branches
    surrounding its two foci. With the focus at the pole (which is the LEFT
    focus of the hyperbola, say), the two branches are: the right branch
    (closer to the pole, between the two foci) and the left branch (farther
    from the pole, to the left of the left focus). 
    
    Wait, that's not right either. For a hyperbola, the two foci are on the
    same side of the center, one on each side. With the LEFT focus at the pole,
    the right focus is to the right of the pole, the center is to the right of
    the pole (between the foci), the right branch is to the right of the right
    focus, and the left branch is to the left of the left focus (the pole).

    So the two branches: left branch (left of the pole), right branch (right of
    the right focus).
    
    In our example, r = 8/(1 + 2 cos θ) with focus at pole and e = 2, d = 4:
    - The directrix is x = 4 (to the right).
    - The LEFT focus is at the pole (0, 0).
    - The right focus is at some point to the right (compute below).
    - The center is between the foci.
    - The right branch of the hyperbola is on the far right (beyond the right
      focus).
    - The left branch is on the far left (beyond the pole, to the left).

    For r = 8/(1 + 2 cos θ):
    - At θ = 0: r = 8/3 ≈ 2.67 → the point (8/3, 0) is on the positive x-axis
      at x = 8/3 ≈ 2.67. Is this on the left branch or the right branch?
      It's between the pole and the directrix, on the right side of the pole.
      This is the vertex of the LEFT branch? Or the RIGHT branch?
    
    Let me compute the geometry. For a hyperbola with focus at origin, directrix
    at x = d, eccentricity e:
    - The left branch has its vertex at the point on the negative x-axis
      closest to the focus, i.e., at x = ... let me use the standard relation.
    - The "near vertex" of the left branch (closest to the left focus at the
      pole, on the left side): the vertex is at the point equidistant from the
      left focus and the directrix... no, the focus-directrix ratio is e, not 1.
    
    For the hyperbola: distance(P, focus) = e · distance(P, directrix). At the
    vertex of the left branch (on the x-axis, between the left focus and the
    left side): let the vertex be at x = −v (with v > 0, so v is the distance
    from the focus to the vertex on the left side). Then:
      distance to focus = v (since focus at origin and vertex at (−v, 0)).
      distance to directrix x = d = d + v (since vertex is at x = −v, distance
      to x = d is d − (−v) = d + v).
      v = e(d + v) → v(1 − e) = ed → v = ed/(1 − e).
    But e > 1, so 1 − e < 0, making v negative which contradicts v > 0.
    So the left vertex is NOT at (−v, 0) with v > 0 in this formula. Let me
    reconsider.

    Actually, I think the geometry is subtler. Let me think about it from the
    hyperbola's standard form.

    Hyperbola: x²/a² − y²/b² = 1 with center at the origin. Foci at (±c, 0)
    with c = √(a² + b²). Vertices at (±a, 0). Eccentricity e = c/a > 1.

    Now shift so that the LEFT focus (−c, 0) is at the new origin. The shift:
    x' = x + c, y' = y. In new coordinates, the center is at (c, 0), the
    right focus at (2c, 0), the left focus at (0, 0) (= the pole). The left
    vertex at (−a, 0) becomes (−a + c, 0) = (c − a, 0). The right vertex at
    (a, 0) becomes (a + c, 0). 
    
    So the left vertex is at (c − a, 0) in the new frame but c > a (since
    e = c/a > 1), so c − a > 0. The left vertex is to the RIGHT of the pole
    (at positive x). That's surprising but correct: the "left branch" vertex is
    between the left focus (at pole) and the center (at c).
    
    The directrix of the left branch: for the standard hyperbola x²/a² − y²/b²
    = 1, the directrices are x = ±a/e = ±a²/c. In the new frame (shift by c),
    the left directrix (paired with the left focus) is at x = −a²/c, shifted
    to x = c − a²/c = (c² − a²)/c = b²/c.
    
    Wait, the directrix paired with the LEFT focus (origin in the new frame)
    is on the LEFT side of the center (which is at x = c in the new frame).
    In the original frame, the left directrix is at x = −a²/c. Shift by +c:
    new frame left directrix at x = c − a²/c = (c² − a²)/c = b²/c. So in the
    new frame, the left directrix is at x = b²/c, which is POSITIVE (right of
    the pole). 
    
    OK, so the geometry: pole at (0, 0) (left focus), left directrix at
    x = b²/c (to the right of the pole), center at x = c (further right), right
    focus at x = 2c (even further right), right directrix at x = c + a²/c.
    
    The left branch of the hyperbola is the branch on the LEFT side of the
    left focus? No the left branch is the branch on the left side of the
    center, i.e., for x < c (center). This includes the left vertex at x = c − a
    (which is between the pole and the center). So the left branch extends to
    the left, going to x → −∞.
    
    Wait, in the original hyperbola (center at origin, foci at ±c, vertices at
    ±a), the left branch is the piece with x ≤ −a (in original coordinates),
    extending to x → −∞. After shifting by +c (so left focus → pole), the left
    branch is at original x ≤ −a, i.e., new x' = x + c ≤ c − a. So the left
    branch has new x' ≤ c − a. Since c > a, c − a > 0, so the left branch has
    new x' from −∞ up to c − a. The left vertex at new (c − a, 0) is the
    rightmost point of the left branch. ✓
    
    So: the left branch's vertex is at (c − a, 0) in the new frame on the
    positive x-axis, at distance c − a from the pole.

    Now let's check our example: r = 8/(1 + 2 cos θ), e = 2, ed = 8, d = 4.
    
    For a hyperbola with focus at pole and directrix at x = d = 4:
    The left branch's vertex is the point on the positive x-axis closest to
    the focus, at distance v from the pole, where v satisfies:
      v = e(d − v)   [distance to focus = v; distance to directrix x = d is
                      d − v if v < d, and the vertex is between pole and
                      directrix]
    
    Wait, is the vertex between the pole and the directrix? The pole is at
    x = 0, directrix at x = d = 4. The left branch's vertex is at x = c − a
    in the new frame. Let me compute c and a for this hyperbola.
    
    In the new frame (pole at origin, directrix at x = d), the focus-directrix
    relation gives: v = e(d − v) → v(1 + e) = ed → v = ed/(1 + e).
    For our example: v = 8/(1 + 2) = 8/3 ≈ 2.67. So the left vertex is at
    x = 8/3 (between the pole and the directrix at x = 4). ✓
    
    And the right vertex of the LEFT branch? No, the left branch has only one
    vertex, at x = 8/3. The right branch's vertex is on the far side of the
    right focus. To find it, we need the position of the right focus.
    
    From the hyperbola geometry: c = ae, so a = c/e. Also, for the focus-
    directrix relation, the "constant" from the derivation: p = ed = a(e² − 1)
    for a hyperbola (since p = a(e² − 1) for ellipse and hyperbola, with a
    being the semi-major or semi-transverse axis).
    
    Check: a(e² − 1) = 8 → a(4 − 1) = 8 → 3a = 8 → a = 8/3. Then c = ae =
    (8/3)(2) = 16/3. The left focus at pole, so the center is at x = 16/3 in
    the new frame, the right focus at x = 32/3, the right vertex at x = 16/3 +
    a = 16/3 + 8/3 = 24/3 = 8. Check: the right vertex is at x = 8 in the new
    frame, and the left vertex at x = 8/3 (from v = ed/(1+e) = 8/3). The
    transverse axis (left vertex to right vertex) has length 8 − 8/3 = 16/3 =
    2a. ✓ (a = 8/3, 2a = 16/3.)
    
    So the two vertices are at x = 8/3 (left branch) and x = 8 (right branch).
    In polar, the left vertex is at r = 8/3, θ = 0 (the point (8/3, 0°)). The
    right vertex is at r = 8, θ = 0 (the point (8, 0°)) but how do we get
    this from the polar equation?
    
    At θ = 0: r = 8/(1 + 2) = 8/3. This is the LEFT vertex. ✓
    At θ = π: r = 8/(1 − 2) = −8. The point is at (−8, π) = (8, 0°) (opposite
    direction). This is the RIGHT vertex. ✓
    
    So the negative-r representation at θ = π gives the right vertex. The
    polar equation r = 8/(1 + 2 cos θ) traces:
    - For θ near 0 (and away from π): positive r, the right part of the
      LEFT branch (between vertex at 8/3 and asymptote direction at 2π/3).
    - For θ near π: negative r, the RIGHT branch plotted at opposite angles
      (the right branch's left portion, from vertex at 8/3... wait, at θ = π
      the point is at (8, 0°), which is the right vertex. For θ slightly less
      than π, r is slightly less negative (say −7), so the point is at
      (7, 0°+ε) on the positive x-axis slightly above. Hmm.
    
    Let me just trust the math: the negative-r values near θ = π trace the
    right branch. The polar equation with negative r covers the entire
    hyperbola.

    This is a subtle point but the standard textbook result: the polar
    equation r = ed/(1 ± e cos θ) with e > 1 traces BOTH branches of the
    hyperbola as θ runs over [0, 2π), with the branch assignment switching at
    the asymptote directions.

PROPERTIES SUMMARY FOR THE HYPERBOLA

  - The two branches are both traced by the single polar equation over [0, 2π).
  - The asymptote directions are θ where 1 ± e cos θ = 0 (cos θ = ∓1/e),
    which exist only when e > 1.
  - The vertex distances from the focus are v_near = ed/(1 + e) (one vertex)
    and v_far = ed/(e − 1) (other vertex, on the opposite side with negative
    r or computed directly).
  - The semi-transverse axis a = ed/(e² − 1), semi-conjugate b = ed/√(e² − 1),
    focal distance c = ae = ed·e/(e² − 1), eccentricity e = c/a.
  - The latus rectum length is 2p = 2ed (chord through focus perpendicular to
    axis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE SEMI-LATUS RECTUM p = ed
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The numerator of the polar conic equation is ed. This quantity has a name:

  p = ed = semi-latus rectum

where the latus rectum is the chord through the focus perpendicular to the
major axis (ellipse) or axis of symmetry (parabola, hyperbola).

Because p = ed, the polar equation can be written in the equivalent forms:

  r = p / (1 ± e cos θ)
  r = p / (1 ± e sin θ)
  r = ed / (1 ± e cos θ)
  r = ed / (1 ± e sin θ)

Both forms are standard. The form r = p/(1 ± e cos θ) is often used when p is
known directly (for example, in orbital mechanics, where p is related to
angular momentum). The form r = ed/(1 ± e cos θ) is often used when the
directrix distance d and eccentricity e are given explicitly.

KEY RELATIONSHIPS

  - For an ellipse: p = a(1 − e²), where a is the semi-major axis.
  - For a parabola: p = 2·(vertex-to-focus distance) = 2p_std (careful with
    notation: the p in p = ed differs from the p in the Cartesian parabola
    (x − h)² = 4p(y − k)). For the parabola, ed = d (since e = 1), and the
    Cartesian standard form has 4p_Cartesian = 2d (the latus rectum of the
    parabola is 2d, matching 4p_Cartesian = 2d → p_Cartesian = d/2).
  - For a hyperbola: p = a(e² − 1), where a is the semi-transverse axis.

CONVERSION TO d

  Given p and e, the directrix distance is d = p/e.

WORKED EXAMPLE 10.1
  For r = 6/(1 + (1/2) cos θ): p = ed = 6, e = 1/2, so d = p/e = 6/(1/2) = 12.
  (Consistent with Section 7's worked example.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. IDENTIFYING THE CONIC FROM A POLAR EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given an equation of the form

  r = constant / (1 ± (trig coefficient) · (trig θ)),

the procedure is:

  1. Identify the trigonometric coefficient in the denominator this is e.
  2. Compare e to 1: < 1 → ellipse, = 1 → parabola, > 1 → hyperbola.
  3. Identify the orientation from whether the trig function is cos θ
     (horizontal) or sin θ (vertical).
  4. Identify the facing direction from the sign (± in the denominator).
  5. The numerator is p = ed; the directrix distance is d = p/e.

EXAMPLE 11.1
  r = 12 / (1 + (3/4) cos θ).
  e = 3/4. 0 < 3/4 < 1 → ELLIPSE.
  Orientation: cos θ → horizontal.
  Sign: + → directrix at x = d to the right, conic extends left.
  p = 12, d = 12/(3/4) = 16.

EXAMPLE 11.2
  r = 5 / (1 − sin θ).
  e = 1 → PARABOLA.
  Orientation: sin θ → vertical.
  Sign: − → directrix at y = −d, conic extends up.
  p = 5 = d (since e = 1), so d = 5.

EXAMPLE 11.3
  r = 10 / (1 + 3 cos θ).
  e = 3 > 1 → HYPERBOLA.
  Orientation: cos θ → horizontal.
  Sign: + → directrix at x = d to the right.
  p = 10, d = 10/3.

EXAMPLE 11.4
  r = 8 / (1 + 2 sin θ).
  e = 2 > 1 → HYPERBOLA.
  Orientation: sin θ → vertical.
  Sign: + → directrix at y = d above.
  p = 8, d = 8/2 = 4.

EXAMPLE 11.5 the "hidden" e = 1 case
  r = 4 / (1 + cos θ).
  e = 1 → PARABOLA.
  Numerator ed = 4, so d = 4.
  Directrix x = 4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. FINDING THE ECCENTRICITY AND DIRECTRIX PARAMETER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The eccentricity is the coefficient of the trig function in the denominator.

  r = 8 / (1 + 2 sin θ)   →   e = 2.

The numerator is p = ed. Given e and p, the directrix distance is d = p/e.

  r = 6 / (1 + (1/2) cos θ)   →   e = 1/2, p = 6, d = 6/(1/2) = 12.

If the equation is written in the form r = constant / (denominator without a
"1 +" structure) e.g., r = 12/(4 + 2 cos θ) first divide numerator and
denominator by the constant term in the denominator:

  r = 12/(4 + 2 cos θ) = (12/4)/(1 + (2/4) cos θ) = 3/(1 + (1/2) cos θ).

Now e = 1/2, p = 3, d = 3/(1/2) = 6.

CONVERTING TO STANDARD FORM

  For any polar equation of the form r = A/(B + C cos θ) (or sin θ):
  - Divide numerator and denominator by B: r = (A/B)/(1 + (C/B) cos θ).
  - Then e = C/B (sign included), p = A/B, and d = p/e (if e ≠ 0).

WORKED EXAMPLE 12.1
  r = 15/(5 − 3 cos θ).
  Divide by 5: r = (15/5)/(1 − (3/5) cos θ) = 3/(1 − (3/5) cos θ).
  e = 3/5, p = 3, d = 3/(3/5) = 5.
  0 < 3/5 < 1 → ELLIPSE. Directrix: x = −d = −5 (since the sign is −).

WORKED EXAMPLE 12.2
  r = 20/(4 + 4 sin θ).
  Divide by 4: r = 5/(1 + sin θ).
  e = 1, p = 5, d = 5.
  PARABOLA. Directrix: y = 5 (sign is +).

WORKED EXAMPLE 12.3
  r = 18/(2 + 6 cos θ).
  Divide by 2: r = 9/(1 + 3 cos θ).
  e = 3, p = 9, d = 9/3 = 3.
  HYPERBOLA. Directrix: x = 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ORIENTATION THE SIGN AND THE TRIG FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The choice of sin vs cos and the sign ± determines the orientation of the
conic in the plane.

COSINE FORMS (horizontal orientation)

  r = ed / (1 + e cos θ):  directrix x = d (right of pole). The conic faces
    LEFT (for the parabola); the major/transverse axis is horizontal.
    The conic's "big end" (ellipse) or "open direction" (parabola, hyperbola)
    is on the LEFT side of the pole. The far vertex (ellipse) is on the
    negative x-axis; the vertex of the parabola is on the positive x-axis
    between pole and directrix (Section 8).

  r = ed / (1 − e cos θ):  directrix x = −d (left of pole). The conic faces
    RIGHT. The far vertex is on the positive x-axis; the parabola vertex is
    on the negative x-axis.

SINE FORMS (vertical orientation)

  r = ed / (1 + e sin θ):  directrix y = d (above pole). The conic faces
    DOWN. Vertical orientation.

  r = ed / (1 − e sin θ):  directrix y = −d (below pole). The conic faces
    UP. Vertical orientation.

MEMORY AID

  - The directrix is on the "sign side" (plus → positive side of the relevant
    axis; minus → negative side).
  - The conic extends AWAY from the directrix (the "far" side of the ellipse
    or the "open" direction of the parabola).
  - The focus at the pole is between the conic and the directrix for the
    ellipse; for the parabola and hyperbola the focus is on the "far" side of
    the vertex from the directrix.

ROTATION EQUIVALENCE

  - Flipping the sign of the trig term (e.g., +e cos θ → −e cos θ) is
    equivalent to rotating the conic by π (180°) the directrix moves from
    x = d to x = −d, and the conic flips left-to-right.
  - Switching cos to sin is equivalent to rotating the conic by π/2 (90°)
    the directrix moves from x = d to y = d, and the conic flips from
    left/right to up/down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. FINDING THE AXES AND FOCI FROM THE POLAR FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given the polar form r = ed/(1 ± e cos θ), the geometric parameters of the
conic can be computed:

ELLIPSE (0 < e < 1)

  - Semi-latus rectum: p = ed = a(1 − e²).
  - Semi-major axis: a = p/(1 − e²) = ed/(1 − e²).
  - Semi-minor axis: b = a√(1 − e²) = ed/√(1 − e²).
  - Focal distance: c = ae = ed·e/(1 − e²) = ede/(1 − e²).
  - Directrix distance: d = p/e = a(1 − e²)/e.
  - Max/min r: r_max = p/(1 − e) = a(1 + e), r_min = p/(1 + e) = a(1 − e).
    (For the plus-sign form; swap for the minus form.)
  - The two vertices are at distance a(1 − e) and a(1 + e) from the focus,
    on opposite sides, summing to 2a.

PARABOLA (e = 1)

  - p = d (since e = 1).
  - Vertex distance from focus: p/2 = d/2.
  - Vertex at r = d/2, θ = 0 (for r = d/(1 + cos θ)).
  - Latus rectum length: 2p = 2d.
  - Focus at the pole; directrix at x = d (for the plus form).

HYPERBOLA (e > 1)

  - Semi-latus rectum: p = ed = a(e² − 1).
  - Semi-transverse axis: a = p/(e² − 1) = ed/(e² − 1).
  - Semi-conjugate axis: b = a√(e² − 1) = ed/√(e² − 1).
  - Focal distance: c = ae = ed·e/(e² − 1).
  - Near vertex distance from focus (on the positive side for r = ed/(1 + e
    cos θ)): v_near = p/(1 + e) = ed/(1 + e) = a(e − 1). (Check: a(e − 1) =
    (ed/(e² − 1))(e − 1) = ed(e − 1)/((e − 1)(e + 1)) = ed/(e + 1). ✓)
  - Far vertex distance (on the "far side" of the focus, i.e., on the opposite
    side with negative r in the polar form): v_far = p/(e − 1) = ed/(e − 1) =
    a(e + 1). (Wait: a(e + 1) = (ed/(e² − 1))(e + 1) = ed(e + 1)/((e − 1)(e +
    1)) = ed/(e − 1). ✓ But v_far is a DISTANCE from the focus, not a signed r.
    In the polar form for θ = π (where the far vertex appears), r is negative
    (since the denominator 1 + e cos π = 1 − e < 0), so r = ed/(1 − e) =
    −ed/(e − 1) = −v_far. The point is on the opposite ray (positive x-axis
    direction) at distance v_far from the focus. So the "far vertex" is at
    (v_far, 0°) after flipping the sign wait, at θ = π with r = −v_far,
    the point is at (−v_far, π) = (v_far, π + π) = (v_far, 2π) = (v_far, 0°).
    So the far vertex is at (v_far, 0°) in polar, i.e., at distance v_far from
    the focus on the positive x-axis side. ✓ And the near vertex is at (v_near,
    0°) at distance v_near on the positive x-axis side.)
  
  So the two vertices are both on the positive x-axis side (in the new frame),
  at distances v_near = a(e − 1) and v_far = a(e + 1) from the focus. The
  transverse axis (from vertex to vertex) has length v_far − v_near = 2a. ✓
  The center is at distance (v_near + v_far)/2 = a·e from the focus. ✓

THE GENERAL "UNIFIED" RESULT

  For all three (ellipse, parabola, hyperbola) with focus at pole and directrix
  at x = d:
  - Vertex distance on the near side: v_near = ed/(1 + e).
  - Vertex distance on the far side: v_far = ed/|1 − e| = ed/(|1 − e|) for
    the appropriate sign.
    - Ellipse (e < 1): v_far = ed/(1 − e) (both vertices on the same side of
      the focus? No for the ellipse, the near vertex is at (v_near, 0°) and
      the far vertex is at (−v_far, 0°) = (v_far, 180°). So the ellipse's far
      vertex is on the OPPOSITE side of the focus from the near vertex.)
    
    Hmm, let me reconsider. For the ellipse with r = ed/(1 + e cos θ):
    - At θ = 0: r = ed/(1 + e) = v_near. Near vertex at (v_near, 0°) on the
      positive x-axis.
    - At θ = π: r = ed/(1 − e). Since e < 1, this is positive: r = ed/(1 − e)
      = v_far. Point at (v_far, π) = (−v_far, 0°) on the NEGATIVE x-axis
      (the opposite side from the near vertex).
    So the ellipse's two vertices are at +v_near (positive x) and −v_far
    (negative x) on OPPOSITE sides of the focus. The major axis length is
    v_near + v_far = 2a. ✓
    
    For the hyperbola with r = ed/(1 + e cos θ):
    - At θ = 0: r = ed/(1 + e) = v_near, positive. Near vertex at (v_near,
      0°) on the positive x-axis.
    - At θ = π: r = ed/(1 − e). Since e > 1, this is NEGATIVE: r = −ed/(e −
      1) = −v_far. Point at (−v_far, π) = (v_far, 0°). So the far vertex is
      at (v_far, 0°) ALSO on the positive x-axis side (just farther from the
      focus).
    So the hyperbola's two vertices are BOTH on the positive x-axis side, at
    distances v_near and v_far from the focus. The transverse axis length is
    v_far − v_near = 2a. ✓

    This is the fundamental geometric difference: the ellipse has vertices on
    opposite sides of its focus (the focus is inside the ellipse), while the
    hyperbola has its two vertices on the same side of one focus (the focus is
    between the branches, but each branch's vertex is on the same side of the
    focus in this orientation).
    
    Wait, "both vertices on the positive x-axis" but the hyperbola has two
    branches. Each branch has one vertex, so the two vertices are on the two
    branches. If both vertices are at positive x (v_near < v_far), then
    the left branch (which has the near vertex at v_near) curves around the
    left focus (pole) at distance v_near; the right branch (with vertex at
    v_far) is on the far side of the right focus (which is at 2c = 2ae in the
    new frame, not at the pole). Hmm, but the far vertex at x = v_far = a(e +
    1)... let me verify with c and a.

    Center at x = ae = c. Right vertex at x = ae + a = a(e + 1) = v_far. ✓
    Left vertex at x = ae − a = a(e − 1) = v_near. ✓
    Left focus at x = ae − c = ae − ae = 0 (the pole). ✓
    Right focus at x = ae + c = 2ae.
    
    So the left branch's vertex is at x = v_near = a(e − 1), which is between
    the pole (left focus) and the center (at x = ae). The left branch curves
    around the left focus (pole) at distance v_near and extends to the left
    (x → −∞). The right branch's vertex is at x = v_far = a(e + 1), which is
    to the right of the center (at x = ae). The right branch curves around
    the right focus (at x = 2ae) at distance v_far − 2ae = a(e + 1) − 2ae =
    a(1 − e) = −a(e − 1)... wait, that's negative. Let me recompute: distance
    from right focus (2ae) to right vertex (a(e+1)) = a(e+1) − 2ae = a − ae
    = a(1 − e) = −a(e − 1) < 0 since e > 1. So the distance is a(e − 1) = v_near.
    
    That's right: the right branch's vertex is at distance v_near from the
    RIGHT focus (symmetric to the left branch's vertex at distance v_near from
    the left focus). Both branches have their vertices at distance v_near from
    their respective foci. ✓
    
    The transverse axis (from left vertex to right vertex) has length 2a,
    with the center at the midpoint. The distance from left focus to left
    vertex is a(e − 1) = v_near, from left vertex to center is a, from center
    to right vertex is a, from right vertex to right focus is a(e − 1) =
    v_near. ✓

  So for the hyperbola: v_near = a(e − 1), v_far = a(e + 1) = v_near + 2a,
  and the transverse axis has length 2a.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. CONVERTING A POLAR CONIC TO CARTESIAN FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conversion from polar form r = ed/(1 ± e cos θ) to Cartesian form proceeds
by clearing the denominator, substituting x = r cos θ, y = r sin θ, and r² =
x² + y², then eliminating r.

WORKED EXAMPLE 15.1 a parabola
  Convert r = 4/(1 − cos θ) to Cartesian form.

  Multiply both sides by (1 − cos θ):
    r(1 − cos θ) = 4
    r − r cos θ = 4.

  Use r cos θ = x:
    r − x = 4
    r = x + 4.

  Square both sides:
    r² = (x + 4)²
    x² + y² = x² + 8x + 16
    y² = 8x + 16
    y² = 8(x + 2).

  This is a parabola with vertex at (−2, 0), opening right (since the
  coefficient 8 > 0 and the form is y² = 4p(x − h) with 4p = 8, p = 2). The
  focus is at (−2 + 2, 0) = (0, 0) the pole. ✓ The directrix is x = −2 − 2 =
  −4. ✓ (Consistent with the polar form r = 4/(1 − cos θ) having directrix
  x = −d = −4 since the sign is minus.)

WORKED EXAMPLE 15.2 an ellipse
  Convert r = 6/(1 + (1/2) cos θ) to Cartesian form.

  Multiply: r + (1/2) r cos θ = 6
    r + (1/2) x = 6
    r = 6 − x/2.
  Square: r² = 36 − 6x + x²/4
    x² + y² = 36 − 6x + x²/4
    3x²/4 + y² = 36 − 6x
    3x²/4 + 6x + y² = 36
    (3/4)(x² + 8x) + y² = 36
    (3/4)(x² + 8x + 16) + y² = 36 + (3/4)(16) = 36 + 12 = 48
    (3/4)(x + 4)² + y² = 48
    (x + 4)²/64 + y²/48 = 1.

  This is an ellipse with center (−4, 0), a = 8 (horizontal semi-major axis,
  since the larger denominator 64 is under (x + 4)²), b = √48 = 4√3. Focal
  distance c = √(64 − 48) = √16 = 4. Foci at (−4 ± 4, 0) = (−8, 0) and (0, 0).
  ✓ The focus at the pole is (0, 0). ✓ (Consistent with Section 7's worked
  example: a = 8, b = 4√3, center at (−4, 0), foci at (0, 0) and (−8, 0).)

WORKED EXAMPLE 15.3 a hyperbola
  Convert r = 8/(1 + 2 cos θ) to Cartesian form.

  Multiply: r + 2r cos θ = 8
    r + 2x = 8
    r = 8 − 2x.
  Square: r² = 64 − 32x + 4x²
    x² + y² = 64 − 32x + 4x²
    −3x² + 32x + y² = 64
    −3(x² − (32/3)x) + y² = 64
    −3(x² − (32/3)x + (16/3)²) + y² = 64 − 3(16/3)²
    = 64 − 3(256/9) = 64 − 768/9 = 64 − 256/3 = (192 − 256)/3 = −64/3.
    −3(x − 16/3)² + y² = −64/3
    Divide by −64/3:
    (x − 16/3)²/(64/9) − y²/(64/3) = 1.

  So the hyperbola has center (16/3, 0), a = 8/3 (semi-transverse axis,
  horizontal), b = √(64/3) = 8/√3. Focal distance c = √(a² + b²) =
  √(64/9 + 64/3) = √(64/9 + 192/9) = √(256/9) = 16/3. Foci at (16/3 ± 16/3, 0)
  = (0, 0) and (32/3, 0). ✓ The focus at the pole is (0, 0). ✓ (Consistent
  with Section 9: a = 8/3, c = 16/3, left focus at (0, 0), right focus at
  (32/3, 0).)

GENERAL CONVERSION PROCEDURE

  1. Multiply both sides by the denominator: r · (denom) = numerator.
  2. Distribute: r + (coefficient) · (trig) · r = numerator.
  3. Substitute the trig · r as x or y (depending on cos or sin):
     - cos: r cos θ = x,
     - sin: r sin θ = y.
  4. Isolate the remaining r term and square both sides to eliminate the
     square root.
  5. Substitute r² = x² + y².
  6. Rearrange into a standard Cartesian conic equation.

The sign handling requires care: if the isolated r is "r = (some expression in
x)", squaring gives r² = (expression)², and substituting r² = x² + y² leads to
the Cartesian equation. The squaring may introduce extraneous solutions, so
check that the resulting Cartesian equation corresponds to the original polar
conic (its conic type and orientation should match).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE SPECIAL CASE OF THE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A circle is the limiting case e = 0 of the focus-directrix family, but the
standard focus-directrix polar form does not directly describe a circle
(because e = 0 makes the "focus" the center and the directrix infinite).

CIRCLES IN POLAR FORM

  - Circle centered at the pole: r = a (a > 0 is the radius). The pole is the
    center, and the curve is traced once on [0, 2π).
  - Circle of radius a passing through the pole, centered at (a, 0):
    r = 2a cos θ.
  - Circle of radius a passing through the pole, centered at (0, a):
    r = 2a sin θ.
  - Circle of radius a centered at (h, k) in general: the equation is more
    complex in polar form (no simple "focus-directrix" expression).

The focus-directrix form r = ed/(1 + e cos θ) with e → 0 gives r → 0 (a
degenerate point), so the circle is not captured by taking e = 0 in that
formula. Circles are treated separately as limiting ellipses or as the
familiar r = constant and r = 2a cos/sin θ forms.

Eccentricity e = 0 is sometimes listed as the "circle" entry in the
eccentricity classification, with the understanding that the focus-directrix
formula degenerates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE ROLE OF THE FOCUS AT THE POLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The major advantage of the polar form is that the focus is at the pole.

  - r directly measures the distance from the focus to a point on the conic.
  - The focus-directrix definition (distance to focus = e · distance to
    directrix) is translated directly into an equation in r and θ.
  - The orbits of planets and comets around the Sun have one focus at the Sun,
    so placing the Sun at the pole makes the orbit equation clean:
    r = ed/(1 + e cos θ) with the Sun at the pole.
  - The eccentricity directly controls the shape: circular (e = 0), elliptical
    (0 < e < 1, planets), parabolic (e = 1, escape trajectory), hyperbolic
    (e > 1, interstellar objects).

KEY CONSEQUENCES

  - The polar form is the "natural" form for orbital mechanics and
    focus-directrix problems.
  - The Cartesian form is the "natural" form for aligned conics, algebraic
    manipulation, and the standard classification (discriminant test).
  - Converting between the two is a routine algebraic exercise (Section 15).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. APPLICATIONS KEPLER'S LAWS AND ORBITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The polar conic equation is the foundation of orbital mechanics.

KEPLER'S FIRST LAW. Every planet moves in an ellipse with the Sun at one
focus. The orbit equation in polar coordinates (Sun at the pole) is

  r = ed/(1 + e cos θ) = a(1 − e²)/(1 + e cos θ),

where a is the semi-major axis, e is the eccentricity, and θ is measured from
the perihelion direction.

ORBIT CLASSIFICATION BY ECCENTRICITY

  - e = 0: circular orbit (r = constant).
  - 0 < e < 1: elliptical orbit (bound). The planet moves around the Sun
    periodically.
  - e = 1: parabolic trajectory (marginal escape). A body on this trajectory
    has exactly escape velocity.
  - e > 1: hyperbolic trajectory (unbound, interstellar). A body on this
    trajectory arrives from infinity and departs to infinity.

THE PERIHELION AND APHELION

  - Perihelion (closest approach): at θ = 0 (for r = ed/(1 + e cos θ)),
    r_min = ed/(1 + e) = a(1 − e).
  - Aphelion (farthest point, for the ellipse): at θ = π, r_max = ed/(1 − e) =
    a(1 + e).
  - The perihelion direction is θ = 0 (the directrix is on the opposite side
    in the standard orientation with the plus sign in the denominator).
  - The latus rectum through the Sun has length 2p = 2a(1 − e²).

THE VIS-VIVA EQUATION

  The speed v of a body on the orbit satisfies

    v² = GM(2/r − 1/a),

  where GM is the gravitational parameter and a is the semi-major axis (for a
  hyperbolic orbit, a is negative or replaced by the hyperbolic parameter).
  The polar form r = ed/(1 + e cos θ) provides the r-values in this formula.

OTHER APPLICATIONS

  - Comet trajectories: parabolic (e = 1) and hyperbolic (e > 1) trajectories
    are described by the polar conic equation.
  - Spacecraft trajectories: the "Hohmann transfer" and gravity-assist
    maneuvers are analyzed in the polar conic framework.
  - Rutherford scattering (atoms): the hyperbolic trajectory of an alpha
    particle deflected by a nucleus is a polar conic equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMPARISON TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONIC        ECCENTRICITY    POLAR FORM (horizontal)      SHAPE
  ───────────  ──────────────  ───────────────────────────  ────────────────────
  Circle       e = 0 (limit)   r = a (center at pole)       closed, round
                                r = 2a cos θ (through pole)
  Ellipse      0 < e < 1       r = ed/(1 ± e cos θ)         closed, oval
  Parabola     e = 1           r = d/(1 ± cos θ)            open, one branch
  Hyperbola    e > 1           r = ed/(1 ± e cos θ)         open, two branches

  For vertical orientation, replace cos θ with sin θ in each form (and adjust
  the sign interpretation).

ADDITIONAL FEATURES

  CONIC        MAJOR/TRANSVERSE AXIS    ASYMPTOTES       FOCI
  ───────────  ───────────────────────  ───────────────  ─────────────────────
  Circle       (diameter)               none             center only
  Ellipse      horizontal or vertical   none             2 (one at pole)
  Parabola     horizontal or vertical   none             1 (at pole)
  Hyperbola    horizontal or vertical   2 (θ where r → ∞) 2 (one at pole)

  CONIC        DIRECTRIX                LATUS RECTUM
  ───────────  ───────────────────────  ────────────────────
  Circle       not applicable           diameter
  Ellipse      1 (paired with focus)    p = ed = a(1 − e²)
  Parabola     1 (paired with focus)    p = ed = d (length 2d)
  Hyperbola    1 (paired with focus)    p = ed = a(e² − 1)

  CONIC        RANGE OF r (for + cos form)   CLOSED?
  ───────────  ────────────────────────────  ──────────
  Circle       constant                      yes
  Ellipse      ed/(1 + e) ≤ r ≤ ed/(1 − e)  yes
  Parabola     d/2 ≤ r < ∞ (excludes ∞)      no
  Hyperbola    positive and negative values  no

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. STEP-BY-STEP METHOD FOR POLAR CONIC PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a polar conic problem, work through this checklist.

STEP 1 WRITE THE EQUATION IN STANDARD FORM
  If the equation is r = A/(B + C cos θ), divide numerator and denominator by
  B to get r = (A/B)/(1 + (C/B) cos θ). Identify p = A/B and e = C/B.

STEP 2 READ THE ECCENTRICITY
  e is the coefficient of the trig function (with its sign, for the "plus or
  minus" classification). Compare e to 1 to classify the conic:
  - 0 < e < 1 → ellipse
  - e = 1 → parabola
  - e > 1 → hyperbola

STEP 3 IDENTIFY ORIENTATION
  - cos θ → horizontal orientation (directrix at x = ±d).
  - sin θ → vertical orientation (directrix at y = ±d).

STEP 4 IDENTIFY FACING DIRECTION
  - Plus sign in denominator (+e cos θ or +e sin θ): directrix on positive
    side (x = d or y = d); conic faces negative side.
  - Minus sign (−e cos θ or −e sin θ): directrix on negative side (x = −d or
    y = −d); conic faces positive side.

STEP 5 COMPUTE p AND d
  - p = ed = numerator of the standardized equation.
  - d = p/e = distance from focus (pole) to directrix.

STEP 6 COMPUTE OTHER CONIC PARAMETERS (as needed)
  - Ellipse: a = p/(1 − e²), b = a√(1 − e²), c = ae.
  - Parabola: vertex at p/2 from focus.
  - Hyperbola: a = p/(e² − 1), b = a√(e² − 1), c = ae.

STEP 7 FIND LANDMARKS
  - Max/min r (for ellipse).
  - Vertex position(s).
  - Asymptote directions (for hyperbola): θ where 1 ± e cos θ = 0.
  - Foci positions in Cartesian coordinates (if the pole is a focus, the other
    focus is at the appropriate distance 2c along the axis).

STEP 8 CONVERT TO CARTESIAN IF NEEDED
  Use the procedure in Section 15: clear denominator, substitute x = r cos θ,
  y = r sin θ, r² = x² + y², simplify.

STEP 9 VERIFY
  - Check the eccentricity classification.
  - Check the orientation against the sign and trig function.
  - Check that the focus at the pole is correct.
  - For definite/geometric problems, plot a few points.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. READING THE WRONG COEFFICIENT AS e.
     e is the coefficient of the trig function (cos θ or sin θ), NOT the
     denominator's constant term and NOT the numerator. For r = 12/(1 +
     (3/4) cos θ), e = 3/4 (not 12, not 1, not 3/4 · 12).

  2. FORGETTING TO NORMALIZE THE DENOMINATOR TO "1 + ..."
     For r = 15/(5 − 3 cos θ), the eccentricity is NOT 3. Divide first:
     r = 3/(1 − (3/5) cos θ). Then e = 3/5. The coefficient of cos θ after
     normalization is the eccentricity.

  3. MISREADING THE SIGN OF THE TRIG TERM.
     r = ed/(1 + e cos θ) and r = ed/(1 − e cos θ) are different orientations.
     The sign determines the directrix side and the conic's facing direction.

  4. CONFUSING cos AND sin FOR ORIENTATION.
     cos θ → horizontal orientation (left/right facing); sin θ → vertical
     orientation (up/down facing). Mixing them gives a rotated conic.

  5. MISSING THE SECOND BRANCH OF A HYPERBOLA.
     For e > 1, the polar equation r = ed/(1 + e cos θ) traces BOTH branches
     as θ runs over [0, 2π). One branch is traced with r > 0 (positive
     denominator) and the other with r < 0 (negative denominator). Ignoring
     negative r gives only one branch.

  6. ASSUMING r IS ALWAYS POSITIVE.
     For hyperbolas, r can be negative on part of the domain (the second
     branch). The negative-r convention (Section 9) is essential for
     interpreting the polar equation correctly.

  7. CONFUSING THE DIRECTRIX DISTANCE d WITH THE SEMI-LATUS RECTUM p = ed.
     The numerator ed is p (semi-latus rectum), NOT d. If p = 6 and e = 1/2,
     then d = 12 (not 6). The directrix is at distance d from the focus, not p.

  8. MISCOMPUTING THE VERTEX POSITION.
     For r = ed/(1 + e cos θ), the vertex is at the angle θ = 0 (near vertex
     for ellipse/hyperbola) with r = ed/(1 + e). For r = ed/(1 − e cos θ),
     the near vertex is at θ = π with r = ed/(1 + e). Reading the angle wrong
     puts the vertex in the wrong direction.

  9. ASSUMING THE POLE IS THE CENTER OF THE CONIC.
     In the polar form, the focus is at the pole, NOT the center. The center
     (for ellipse or hyperbola) is at a different location (at distance c =
     ae from the pole along the axis).

  10. FORGETTING THAT THE FOCUS IS AT THE POLE, NOT AT THE CENTER.
      Confusing the polar form (focus at pole) with the Cartesian standard form
      (center or vertex at (h, k)) gives wrong landmark positions.

  11. MISIDENTIFYING THE DIRECTRIX SIDE FROM THE SIGN.
      Plus sign (+e cos θ) → directrix at x = +d (positive side, right).
      Minus sign (−e cos θ) → directrix at x = −d (negative side, left).
      Reversing this gives the wrong directrix position.

  12. ASSUMING THE PARABOLA PASSES THROUGH THE POLE.
      The parabola's focus is at the pole, but the parabola itself does NOT
      pass through the pole (the pole is inside the parabola, not on it). The
      equation r = d/(1 + cos θ) gives r > 0 for all θ except θ = π (where
      r → ∞); r never equals 0.

  13. MISCOMPUTING THE ASYMPTOTE DIRECTIONS OF A HYPERBOLA.
      The asymptote directions are the angles where the denominator 1 ± e cos θ
      = 0, i.e., cos θ = ∓1/e. These are the angles at which r → ∞ (the
      branches "leave" along those directions). Not θ = π or other "obvious"
      angles.

  14. FORGETTING THAT THE CIRCLE IS NOT CAPTURED BY THE FOCUS-DIRECTRIX FORM
      WITH e = 0.
      The focus-directrix formula with e = 0 gives r = 0 (a point), not a
      circle. Circles are handled separately (r = a, r = 2a cos θ, r = 2a sin
      θ) or as limiting ellipses.

  15. MIXING UP THE POLAR FORM p = ed WITH THE CARTESIAN PARABOLA p.
      In the Cartesian parabola (x − h)² = 4p(y − k), the "p" is the
      vertex-to-focus distance (or vertex-to-directrix distance). In the polar
      form r = ed/(1 + e cos θ), the "p" (when written as p = ed) is the
      semi-latus rectum. For the parabola (e = 1), ed = d = 2·(Cartesian p).
      (The latus rectum length is 2d = 4·(Cartesian p).)

  16. MISAPPLYING THE POLAR FORM TO A CONIC WHOSE FOCUS IS NOT AT THE POLE.
      The polar form r = ed/(1 + e cos θ) specifically requires the focus at
      the pole. If the conic's focus is not at the pole, the equation is more
      complicated. Converting to a frame with the focus at the pole is part of
      using the polar form correctly.

  17. FORGETTING THE SIGN OF r IN GEOMETRIC INTERPRETATION.
      For the ellipse (e < 1), r is always positive (since |e cos θ| < 1
      guarantees 1 + e cos θ > 0). For the hyperbola (e > 1), r can be
      negative on part of the domain (where 1 + e cos θ < 0). Interpreting
      negative r as "the point is at the opposite direction" is required for
      correct geometry.

  18. NOT CONVERTING TO CARTESIAN CORRECTLY.
      When converting r = ed/(1 + e cos θ) to Cartesian, the standard
      procedure is: multiply by denominator, substitute x = r cos θ and y = r
      sin θ, isolate r, square, substitute r² = x² + y², simplify. Skipping
      steps (for example, squaring without isolating r first) leads to wrong
      or incomplete Cartesian forms.

  19. CONFUSING THE ELLIPSE'S TWO VERTICES WITH ITS TWO FOCI.
      In the polar form, the two vertices are at different distances from the
      focus (v_near and v_far), and the two foci are at the pole (one focus)
      and at distance 2c along the axis (the other focus). The vertices and
      foci are not the same points; the vertices are on the curve, the foci
      are inside the curve.

  20. FORGETTING THAT THE ECCENTRICITY CLASSIFICATION USES THE ABSOLUTE
      VALUE OF THE COEFFICIENT.
      The eccentricity is always positive: e = |coefficient of trig term|.
      A negative coefficient (as in r = ed/(1 − e cos θ)) still has e > 0
      (positive eccentricity), with the sign indicating the directrix side,
      not a negative eccentricity.

  21. MISREADING THE ORIENTATION WHEN THE TRIG FUNCTION HAS A NONZERO PHASE.
      Standard forms use cos θ or sin θ (no phase shift). A phase-shifted form
      such as r = ed/(1 + e cos(θ − θ₀)) requires identifying θ₀ as a rotation
      of the conic by θ₀. Ignoring the phase shift rotates the conic
      incorrectly.

  22. IGNORING THE DOMAIN OF θ FOR HYPERBOLAS.
      For the hyperbola r = ed/(1 + e cos θ) with e > 1, the denominator
      vanishes at cos θ = −1/e. At those angles the equation is undefined
      (r → ∞, asymptote direction). The domain is the set of angles excluding
      these asymptote directions (with a separate branch on each sub-interval).

  23. ASSUMING THE ECCENTRICITY IS THE SAME IN POLAR AND CARTESIAN FORMS.
      The eccentricity is the same, but expressed differently: in the Cartesian
      form e = c/a (for ellipse and hyperbola), and e = 1 for the parabola.
      In the polar form, e is the coefficient of the trig term. These are the
      same number.

  24. NOT VERIFYING THE CONIC TYPE AGAINST THE EQUATION.
      After identifying the conic and computing parameters, verify by
      substituting a few θ values and checking that the r values match the
      expected geometry (max, min, asymptotes, vertex, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify the conic: r = 6/(1 + (1/2) cos θ).
     Solution: e = 1/2 → ellipse. Directrix x = 12 (plus sign). p = 6.

  2. Identify the conic: r = 5/(1 − sin θ).
     Solution: e = 1 → parabola. Directrix y = −5 (minus sign).

  3. Identify the conic: r = 10/(1 + 3 cos θ).
     Solution: e = 3 → hyperbola. Directrix x = 10/3 (plus sign).

  4. Identify the conic: r = 8/(1 + 2 sin θ).
     Solution: e = 2 → hyperbola. Directrix y = 4 (plus sign).

  5. Identify the conic: r = 12/(1 + (3/4) cos θ).
     Solution: e = 3/4 → ellipse. Directrix x = 16.

  6. Identify the conic: r = 4/(1 + cos θ).
     Solution: e = 1 → parabola. Directrix x = 4. p = d = 4.

  7. Normalize and identify: r = 15/(5 − 3 cos θ).
     Solution: Divide by 5: r = 3/(1 − (3/5) cos θ). e = 3/5 → ellipse.
     Directrix x = −5. p = 3.

  8. Normalize and identify: r = 20/(4 + 4 sin θ).
     Solution: Divide by 4: r = 5/(1 + sin θ). e = 1 → parabola.
     Directrix y = 5.

  9. Normalize and identify: r = 18/(2 + 6 cos θ).
     Solution: Divide by 2: r = 9/(1 + 3 cos θ). e = 3 → hyperbola.
     Directrix x = 3.

  10. Normalize and identify: r = 24/(3 − 3 sin θ).
      Solution: Divide by 3: r = 8/(1 − sin θ). e = 1 → parabola.
      Directrix y = −8.

  11. Find p and d for r = 6/(1 + (1/2) cos θ).
      Solution: p = ed = 6, e = 1/2, d = p/e = 12.

  12. Find p and d for r = 9/(1 + (3/4) sin θ).
      Solution: e = 3/4, p = 9, d = 9/(3/4) = 12.

  13. Find p and d for r = 8/(1 + 2 cos θ).
      Solution: e = 2, p = 8, d = 4.

  14. Find p and d for r = 5/(1 − cos θ).
      Solution: e = 1, p = 5, d = 5.

  15. Convert r = 4/(1 − cos θ) to Cartesian.
      Solution: y² = 8(x + 2). (Section 15 worked example.)

  16. Convert r = 6/(1 + (1/2) cos θ) to Cartesian.
      Solution: (x + 4)²/64 + y²/48 = 1. (Section 15 worked example.)

  17. Convert r = 8/(1 + 2 cos θ) to Cartesian.
      Solution: (x − 16/3)²/(64/9) − y²/(64/3) = 1. (Section 15 worked
      example.)

  18. Convert r = 5/(1 + sin θ) to Cartesian.
      Solution: Multiply: r + r sin θ = 5 → r + y = 5 → r = 5 − y.
      Square: r² = 25 − 10y + y² → x² + y² = 25 − 10y + y² → x² = 25 − 10y
      → x² = −10(y − 5/2). Parabola opening down, vertex (0, 5/2).

  19. Convert r = 10/(1 + 2 sin θ) to Cartesian.
      Solution: r + 2y = 10 → r = 10 − 2y. Square: x² + y² = 100 − 40y +
      4y² → x² − 3y² + 40y = 100 → x² − 3(y² − (40/3)y) = 100 →
      x² − 3(y − 20/3)² + 3(400/9) = 100 → x² − 3(y − 20/3)² = 100 − 1200/9
      = 900/9 − 1200/9 = −300/9 = −100/3. Divide: −3x²/100 + 9(y − 20/3)²/100
      = 1 → (y − 20/3)²/(100/9) − x²/(100/3) = 1. Hyperbola, vertical
      transverse axis, center (0, 20/3), a = 10/3, b = 10/√3.

  20. Find the max and min r for r = 6/(1 + (1/2) cos θ).
      Solution: Max r at θ = π (cos π = −1): 6/(1 − 1/2) = 12.
      Min r at θ = 0 (cos 0 = 1): 6/(1 + 1/2) = 4.

  21. Find the max and min r for r = 12/(1 + (3/4) cos θ).
      Solution: Max at θ = π: 12/(1 − 3/4) = 48. Min at θ = 0:
      12/(1 + 3/4) = 48/7.

  22. Find the asymptote directions for r = 8/(1 + 2 cos θ).
      Solution: 1 + 2 cos θ = 0 → cos θ = −1/2 → θ = 2π/3, 4π/3.

  23. Find the asymptote directions for r = 10/(1 + 3 sin θ).
      Solution: 1 + 3 sin θ = 0 → sin θ = −1/3 → θ = arcsin(−1/3) + 2πk
      = −arcsin(1/3) + 2πk and θ = π + arcsin(1/3) + 2πk. Approximate:
      arcsin(1/3) ≈ 0.3398 rad ≈ 19.47°. So θ ≈ −19.47° (or 340.53°) and
      θ ≈ 199.47°.

  24. Identify the conic and find the center in Cartesian for r = 6/(1 + (1/2)
      cos θ).
      Solution: Ellipse, a = 8, b = 4√3, center at (−4, 0), foci at (0, 0) and
      (−8, 0).

  25. Identify the conic and find the center in Cartesian for r = 8/(1 + 2 cos θ).
      Solution: Hyperbola, a = 8/3, b = 8/√3, center at (16/3, 0), foci at
      (0, 0) and (32/3, 0).

  26. Identify the conic: r = 12/(2 − 2 sin θ).
      Solution: Divide by 2: r = 6/(1 − sin θ). e = 1 → parabola. Directrix
      y = −6.

  27. Identify the conic: r = 20/(4 + 8 cos θ).
      Solution: Divide by 4: r = 5/(1 + 2 cos θ). e = 2 → hyperbola.
      Directrix x = 5/2.

  28. Identify the conic: r = 15/(3 + 3 cos θ).
      Solution: Divide by 3: r = 5/(1 + cos θ). e = 1 → parabola.
      Directrix x = 5.

  29. For r = 7/(1 + (1/3) sin θ), find the eccentricity, conic type,
      directrix, and p.
      Solution: e = 1/3 → ellipse. Directrix y = ed/e = 7/(1/3) = 21. Wait:
      p = ed = 7, d = p/e = 7/(1/3) = 21. Directrix y = 21 (plus sign → above
      the pole).

  30. For r = 9/(1 + (3/2) cos θ), find e, conic, and the asymptote angles.
      Solution: e = 3/2 > 1 → hyperbola. Asymptotes: 1 + (3/2) cos θ = 0 →
      cos θ = −2/3 → θ = arccos(−2/3) ≈ 131.81° and θ ≈ 228.19° (or equivalently
      ±131.81° from the positive x-axis, i.e., ±2.301 rad).

  31. For r = 8/(1 + (1/2) cos θ), find the semi-major axis a.
      Solution: p = 8, e = 1/2. a = p/(1 − e²) = 8/(1 − 1/4) = 8/(3/4) = 32/3.

  32. For r = 8/(1 + (1/2) cos θ), find the semi-minor axis b.
      Solution: b = a√(1 − e²) = (32/3)√(3/4) = (32/3)(√3/2) = 16√3/3.

  33. For r = 8/(1 + (1/2) cos θ), find the focal distance c.
      Solution: c = ae = (32/3)(1/2) = 16/3.

  34. For r = 8/(1 + (1/2) cos θ), find the foci positions.
      Solution: One focus at (0, 0) (pole). Other focus along the axis: for
      the plus-sign form (directrix at x = d), the axis is horizontal, and the
      other focus is at (−2c, 0) = (−32/3, 0). (Check: center at (−16/3, 0),
      pole at (0, 0) = center + (16/3, 0), other focus at center − (16/3, 0)
      = (−32/3, 0). ✓)

  35. For r = 8/(1 + 2 cos θ), find the semi-transverse axis a.
      Solution: p = 8, e = 2. a = p/(e² − 1) = 8/(4 − 1) = 8/3.

  36. For r = 8/(1 + 2 cos θ), find the asymptotes (as lines in Cartesian).
      Solution: The asymptotes have slopes given by the conic's standard form.
      From Section 15, the hyperbola is (x − 16/3)²/(64/9) − y²/(64/3) = 1.
      Asymptotes: y = ±(b/a)(x − 16/3) = ±(√(64/3)/√(64/9))(x − 16/3)
      = ±(8/√3)/(8/3)(x − 16/3) = ±(3/√3)(x − 16/3) = ±√3(x − 16/3).
      So y = √3(x − 16/3) and y = −√3(x − 16/3).

  37. Verify that the focus of r = 4/(1 − cos θ) is at the pole by converting
      to Cartesian.
      Solution: y² = 8(x + 2). Vertex (−2, 0). Since it opens right, focus is
      to the right of vertex by p = 2: focus at (−2 + 2, 0) = (0, 0) = pole. ✓

  38. Verify that r = 5/(1 + sin θ) has its focus at the pole.
      Solution: x² = −10(y − 5/2). Parabola, vertex (0, 5/2), opens down. p =
      −5/2 (for the Cartesian form x² = 4p(y − k) with 4p = −10, p = −5/2).
      Focus at (h, k + p) = (0, 5/2 − 5/2) = (0, 0) = pole. ✓

  39. Determine the type of conic with e = 0.5 and p = 7. Find a and b.
      Solution: Ellipse. a = p/(1 − e²) = 7/(1 − 0.25) = 7/0.75 = 28/3.
      b = a√(1 − e²) = (28/3)√(3/4) = (28/3)(√3/2) = 14√3/3.

  40. Determine the type of conic with e = 1.5 and p = 3. Find a and b.
      Solution: Hyperbola. a = p/(e² − 1) = 3/(2.25 − 1) = 3/1.25 = 12/5.
      b = a√(e² − 1) = (12/5)√(1.25) = (12/5)(√5/2) = 6√5/5.

  41. For r = 12/(1 + (2/3) cos θ), find the directrix distance d and the
      latus rectum length.
      Solution: e = 2/3, p = 12, d = p/e = 18. Latus rectum length = 2p = 24.

  42. For r = 5/(1 − cos θ), find the latus rectum length.
      Solution: p = 5, latus rectum length = 2p = 10.

  43. A planet orbits the Sun with eccentricity 0.0167 and semi-major axis
      1 AU. Find the perihelion and aphelion distances.
      Solution: For an ellipse with focus at the Sun: perihelion r_min = a(1
      − e) = 1 · (1 − 0.0167) = 0.9833 AU. Aphelion r_max = a(1 + e) =
      1 · (1 + 0.0167) = 1.0167 AU.

  44. A comet has a hyperbolic trajectory with e = 1.2 and perihelion
      distance 0.5 AU. Find the semi-transverse axis a and the semi-latus
      rectum p.
      Solution: For a hyperbola with focus at the Sun: perihelion r = a(e −
      1). So a = r/(e − 1) = 0.5/(1.2 − 1) = 0.5/0.2 = 2.5 AU. p = a(e² − 1)
      = 2.5(1.44 − 1) = 2.5(0.44) = 1.1 AU.

  45. A body approaches the Sun on a parabolic trajectory with perihelion
      0.3 AU. Find its speed at perihelion, given the gravitational parameter
      μ = GM = 1.327 × 10^11 km³/s². (Convert 0.3 AU ≈ 4.49 × 10^7 km.)
      Solution: At perihelion on a parabola, the speed is the escape speed at
      that distance: v = √(2μ/r) = √(2 · 1.327 × 10^11 / 4.49 × 10^7) =
      √(2 · 1.327 × 10^11 / 4.49 × 10^7) ≈ √(5.91 × 10^3) ≈ 76.9 km/s.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FOCUS-DIRECTRIX DEFINITION
    distance(P, focus) = e · distance(P, directrix)
    e = eccentricity (0 < e < 1 ellipse, e = 1 parabola, e > 1 hyperbola)

  THE FOUR STANDARD POLAR FORMS (focus at pole)
    r = ed / (1 + e cos θ)      directrix x = d (right); conic faces left
    r = ed / (1 − e cos θ)      directrix x = −d (left); conic faces right
    r = ed / (1 + e sin θ)      directrix y = d (above); conic faces down
    r = ed / (1 − e sin θ)      directrix y = −d (below); conic faces up

  SEMI-LATUS RECTUM
    p = ed
    Equivalent forms: r = p/(1 ± e cos θ), r = p/(1 ± e sin θ)
    Directrix distance: d = p/e

  ECCENTRICITY CLASSIFICATION
    e = 0          circle (limiting case; treated separately)
    0 < e < 1      ellipse (closed, oval)
    e = 1          parabola (open, one branch)
    e > 1          hyperbola (open, two branches)

  IDENTIFICATION PROCEDURE
    1. Normalize denominator to "1 + ..." (divide by constant term).
    2. Read e = coefficient of trig term (sign included).
    3. Compare e to 1 → conic type.
    4. Read trig function: cos → horizontal; sin → vertical.
    5. Read sign: + → directrix on positive side; − → directrix on negative side.
    6. p = numerator; d = p/e.

  GEOMETRIC PARAMETERS
    Ellipse:    a = p/(1 − e²), b = a√(1 − e²), c = ae
    Parabola:   vertex at p/2 from focus, latus rectum length 2p = 2d
    Hyperbola:  a = p/(e² − 1), b = a√(e² − 1), c = ae

  VERTEX POSITIONS
    For r = ed/(1 + e cos θ):
      near vertex (ellipse/hyperbola) at θ = 0, r = ed/(1 + e) = p/(1 + e)
      far vertex (ellipse) at θ = π, r = ed/(1 − e) = p/(1 − e)
      far vertex (hyperbola, negative r) at θ = π, point at r_abs = ed/(e − 1)
        = p/(e − 1)
    For r = ed/(1 − e cos θ): swap θ = 0 and θ = π.

  ASYMPTOTE DIRECTIONS (hyperbola, e > 1)
    cos θ = ∓1/e (for the ± cos forms), giving two angles.

  CONVERSION TO CARTESIAN
    1. Multiply by denominator.
    2. Substitute x = r cos θ, y = r sin θ.
    3. Isolate r; square.
    4. Substitute r² = x² + y².
    5. Simplify to standard Cartesian conic form.

  SPECIAL CASE CIRCLE
    e = 0 is the limiting case; the focus-directrix form degenerates.
    Circles: r = a (center at pole), r = 2a cos θ or r = 2a sin θ (through
    pole).

  APPLICATIONS
    - Kepler's first law: planets orbit the Sun in ellipses with the Sun at
      one focus; orbit equation r = a(1 − e²)/(1 + e cos θ).
    - Comet trajectories: parabola (e = 1), hyperbola (e > 1).
    - Rutherford scattering: hyperbolic trajectory of charged particles.
    - Perihelion = a(1 − e), aphelion = a(1 + e) for the elliptical orbit.

  COMMON MISTAKES
    - Reading wrong coefficient as e (must be coefficient of trig term after
      normalization)
    - Forgetting to normalize denominator to "1 + ..."
    - Misreading sign (determines directrix side and facing direction)
    - Confusing cos (horizontal) with sin (vertical)
    - Missing the second branch of a hyperbola (from negative r)
    - Assuming r is always positive
    - Confusing p = ed with d
    - Miscomputing vertex position (wrong angle)
    - Assuming pole is center (pole is FOCUS)
    - Confusing focus-directrix form with Cartesian form (center at (h, k))
    - Reversing directrix side from sign
    - Assuming parabola passes through the pole (it does NOT)
    - Miscomputing asymptote directions (cos θ = ∓1/e, not θ = π)
    - Forgetting circle is not captured by focus-directrix form with e = 0
    - Mixing polar p = ed with Cartesian parabola p (for parabola ed = 2p_cart)
    - Misapplying polar form when focus is not at pole
    - Forgetting negative-r sign in geometric interpretation
    - Skipping steps in Cartesian conversion (isolate r before squaring)
    - Confusing ellipse vertices with foci
    - Using |coefficient| as e (e is always positive; sign is orientation info)
    - Ignoring phase shift in cos(θ − θ₀) form
    - Ignoring domain restrictions for hyperbola (asymptote angles excluded)
    - Assuming e = c/a is the only way to compute e (in polar form, e is the
      trig coefficient)
    - Not verifying parameters against θ value checks

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The polar equations of the conics are the direct translation of the
focus-directrix definition when one focus is placed at the pole. Every conic ellipse, parabola, hyperbola is described by the unified equation

  r = ed / (1 + e cos θ)     (or the sine version, or with the opposite sign),

where e is the eccentricity and d is the focus-to-directrix distance. The
eccentricity classifies the conic, the trig function (cos vs. sin) sets the
orientation, and the sign sets the facing direction.

The five operational truths:

  1. THE FOCUS IS AT THE POLE.
     The polar form is built around the focus at the origin. This makes r a
     direct measure of the distance from the focus to any point on the conic,
     which is the key to both the derivation and the applications (orbits,
     satellite trajectories, Rutherford scattering). It is the fundamental
     difference from Cartesian form, where the center (ellipse, hyperbola) or
     vertex (parabola) is the natural reference point.

  2. THE UNIFIED EQUATION HAS FOUR ORIENTATIONS.
     The four forms r = ed/(1 ± e cos θ) and r = ed/(1 ± e sin θ) cover all
     combinations of horizontal/vertical orientation and positive/negative
     directrix side. The sign and the trig function together encode the
     orientation. Reading them correctly is the key skill.

  3. ECCENTRICITY IS THE SINGLE CLASSIFIER.
     e < 1 → ellipse; e = 1 → parabola; e > 1 → hyperbola. The eccentricity
     is the coefficient of the trig term in the normalized denominator. It
     simultaneously determines the conic type and (through p = ed) the size.
     The circle is the limiting case e = 0 (handled separately because the
     focus-directrix form degenerates).

  4. THE SEMI-LATUS RECTUM p = ed CARRIES THE SCALE.
     The numerator ed is the semi-latus rectum (the half-chord through the
     focus perpendicular to the major axis). Together with e, it determines
     the conic's size: a = p/(1 − e²) for ellipse, a = p/(e² − 1) for
     hyperbola, vertex at p/2 for parabola. The directrix distance d = p/e
     locates the directrix.

  5. CONVERSION TO CARTESIAN IS ROUTINE ALGEBRA.
     The polar form converts to the Cartesian standard form by clearing the
     denominator, using x = r cos θ and y = r sin θ, isolating r, squaring,
     and substituting r² = x² + y². The result is a Cartesian conic with its
     focus at the origin, which can then be translated to the usual
     center-based or vertex-based standard form.

The connection to orbits and applications. Kepler's first law planets move
in ellipses with the Sun at one focus is directly the polar form r = a(1 −
e²)/(1 + e cos θ) with the Sun at the pole. Comet trajectories (parabolic for
e = 1, hyperbolic for e > 1) are the same formula with the Sun at the focus.
The perihelion (r_min = a(1 − e)) and aphelion (r_max = a(1 + e)) are the
extremes of r on the elliptical orbit. The polar form is the natural language
of orbital mechanics precisely because the focus (the central body) is at the
pole.

The connection to Cartesian conics. Every conic has both a polar form (focus
at pole, unified by eccentricity) and a Cartesian form (center or vertex at
(h, k), with the discriminant test and the standard equations). The two are
related by algebraic conversion. The polar form is preferred when the focus is
the natural reference point (orbits, focus-directrix problems, Kepler's laws);
the Cartesian form is preferred for the algebraic classification (discriminant
test) and for aligned conics with axes parallel to the coordinate axes.

Master the focus-directrix definition, the four standard polar forms, the
eccentricity classification, the semi-latus rectum p = ed, the conversion to
Cartesian, and the applications to orbits, and the polar equations of the
conics become a powerful and unified toolkit for describing and analyzing
circles, ellipses, parabolas, and hyperbolas especially those with a focus
of natural physical interest.
  `,
  examples: [
    "r = 6/(1 + (1/2)cosθ) → e = 1/2 → ellipse, directrix x = 12, p = 6",
    "r = 5/(1 − sinθ) → e = 1 → parabola, directrix y = −5",
    "r = 10/(1 + 3cosθ) → e = 3 → hyperbola, directrix x = 10/3",
    "r = 8/(1 + 2sinθ) → e = 2 → hyperbola, directrix y = 4",
    "r = 4/(1 − cosθ) → convert to Cartesian: y² = 8(x + 2) (parabola, focus at pole)",
    "r = 6/(1 + (1/2)cosθ) → convert to Cartesian: (x + 4)²/64 + y²/48 = 1 (ellipse)",
    "r = 8/(1 + 2cosθ) → convert to Cartesian: (x − 16/3)²/(64/9) − y²/(64/3) = 1 (hyperbola)",
    "r = 5/(1 + sinθ) → convert to Cartesian: x² = −10(y − 5/2) (parabola, opens down)",
    "Normalize r = 15/(5 − 3cosθ) → r = 3/(1 − (3/5)cosθ): e = 3/5 (ellipse), directrix x = −5",
    "Normalize r = 18/(2 + 6cosθ) → r = 9/(1 + 3cosθ): e = 3 (hyperbola), directrix x = 3",
    "r = ed/(1 + e·cosθ) → general horizontal form (directrix x = d, faces left)",
    "r = ed/(1 − e·cosθ) → directrix x = −d, faces right",
    "r = ed/(1 + e·sinθ) → directrix y = d (above), faces down",
    "r = ed/(1 − e·sinθ) → directrix y = −d (below), faces up",
    "Eccentricity classification: e = 0 (circle limit); 0 < e < 1 (ellipse); e = 1 (parabola); e > 1 (hyperbola)",
    "Semi-latus rectum: p = ed; directrix distance: d = p/e",
    "r = p/(1 ± e·cosθ) is equivalent to r = ed/(1 ± e·cosθ) with p = ed",
    "Ellipse: a = p/(1 − e²), b = a√(1 − e²), c = ae",
    "Parabola: vertex at p/2 from focus; latus rectum length 2p = 2d",
    "Hyperbola: a = p/(e² − 1), b = a√(e² − 1), c = ae",
    "Ellipse vertices: near at r = ed/(1 + e) = p/(1 + e), far at r = ed/(1 − e) = p/(1 − e) (opposite direction)",
    "Hyperbola vertices: near at r = ed/(1 + e) = p/(1 + e), far (via negative r) at |r| = ed/(e − 1) = p/(e − 1)",
    "Hyperbola asymptote directions: cos θ = ∓1/e (angles where denominator = 0)",
    "Max/min r for ellipse r = ed/(1 + e cosθ): r_max = ed/(1 − e), r_min = ed/(1 + e)",
    "Kepler's first law: r = a(1 − e²)/(1 + e cosθ) with Sun at focus",
    "Perihelion = a(1 − e); aphelion = a(1 + e)",
    "Hyperbolic trajectory: perihelion r = a(e − 1); p = a(e² − 1)",
    "Circular orbit: e = 0, r = constant",
    "Parabolic trajectory (escape): e = 1",
    "Hyperbolic trajectory (unbound): e > 1",
    "Rutherford scattering: hyperbolic trajectory of charged particles around a nucleus",
    "Focus-directrix definition: distance(P, focus) = e · distance(P, directrix)",
    "Derivation: place focus at pole, directrix at x = d, distance(P, directrix) = d − r cosθ → r = ed/(1 + e cosθ)",
    "The pole is the FOCUS, not the center; center of ellipse/hyperbola is at distance c = ae along the axis",
    "Circle is the limiting case e = 0; focus-directrix form degenerates; circles handled separately (r = a, r = 2a cosθ, r = 2a sinθ)",
    "r = 2a cosθ → circle of radius a passing through pole, centered at (a, 0)",
    "r = 2a sinθ → circle of radius a passing through pole, centered at (0, a)",
    "Sign convention: + in denominator → directrix on positive side; − → negative side",
    "cos θ → horizontal orientation; sin θ → vertical orientation",
    "Warning: e is the COEFFICIENT of trig term, not the denominator constant or numerator",
    "Warning: normalize denominator to '1 + ...' before reading e",
    "Warning: sign (+ or −) determines directrix side and facing direction",
    "Warning: cos vs. sin determines horizontal vs. vertical orientation",
    "Warning: hyperbola traces TWO branches; negative r gives the second branch",
    "Warning: p = ed (semi-latus rectum) ≠ d (directrix distance)",
    "Warning: pole is the FOCUS, not the center",
    "Warning: parabola does NOT pass through the pole (focus is inside, not on curve)",
    "Warning: asymptote directions are cos θ = ∓1/e, not θ = π",
    "Warning: circle is NOT captured by focus-directrix form with e = 0",
    "Warning: polar p = ed ≠ Cartesian parabola p (for parabola ed = 2·p_cart)",
    "Warning: polar form requires focus at the pole; do not use if focus is elsewhere",
    "Warning: for hyperbola, r can be negative on part of the domain",
    "Warning: conversion to Cartesian requires isolating r before squaring",
    "Warning: eccentricity is always positive; the sign is orientation information",
    "Warning: phase-shifted forms r = ed/(1 + e cos(θ − θ₀)) represent rotated conics",
    "Warning: hyperbola domain excludes asymptote angles (where denominator = 0)",
    "Warning: verify conic parameters by checking a few θ values",
    "Warning: do not confuse the two vertices of an ellipse with the two foci",
    "Warning: the two foci are not both at the pole one is at the pole, the other is at distance 2c along the axis",
  ],
};

export default topic;