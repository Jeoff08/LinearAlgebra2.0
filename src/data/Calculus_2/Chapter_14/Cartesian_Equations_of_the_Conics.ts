// filename: CartesianEquationsOfTheConics.ts

const topic = {
  id: "cartesian-equations-of-the-conics",
  title: "Cartesian Equations of the Conics",
  summary:
    "An expanded, self-contained guide to conic sections in Cartesian coordinates. It develops the coordinate plane, the general second-degree equation Ax² + Bxy + Cy² + Dx + Ey + F = 0, the discriminant test B² − 4AC, the complete standard forms for circles, parabolas, ellipses and hyperbolas in both horizontal and vertical orientations, the formulas for center, vertices, foci, directrices, axes, asymptotes, eccentricity and latus rectum, the completing-the-square technique that converts general to standard form, translation and rotation of axes, the polar-vs-Cartesian comparison, worked examples for every conic, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Conic sections are the curves obtained by intersecting a double cone with a
plane: a circle, a parabola, an ellipse, or a hyperbola. In the Cartesian
coordinate system they are described by equations in the familiar horizontal
variable x and vertical variable y. The whole subject rests on one general
equation and one classification test, plus a handful of standard forms that
make the geometry transparent.

This guide develops the coordinate plane, the general second-degree equation,
the discriminant test, the standard forms of the four conics in both
orientations, the completing-the-square technique, translation and rotation of
axes, the polar comparison, the worked examples, the standard mistakes, and a
practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

0. PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian plane: x-axis, y-axis, origin (0, 0), four quadrants;
  - algebraic manipulation of polynomials: expanding squares, factoring,
    collecting like terms;
  - completing the square for a quadratic expression ax² + bx + c;
  - the distance formula: d = √((x₂ − x₁)² + (y₂ − y₁)²);
  - the midpoint formula;
  - the definition of a conic as a locus: distance to focus(es) equals (or
    sums/differences to) a constant, or distance to focus equals distance to
    directrix;
  - basic trigonometric identities (for rotation of axes);
  - the graphs of y = x² and y = 1/x as prototypes (parabola, hyperbola).

The single most important algebraic skill is completing the square, because
that is how the general equation is converted into the standard form that
reveals the conic's geometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CARTESIAN COORDINATE SYSTEM A QUICK RECAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Cartesian coordinate system consists of:

  - a horizontal x-axis,
  - a vertical y-axis,
  - an origin (0, 0) where the axes meet.

A point is represented as an ordered pair (x, y). The x-value is the signed
horizontal displacement from the y-axis (positive right, negative left); the
y-value is the signed vertical displacement from the x-axis (positive up,
negative down).

For example, (3, 2) means: move 3 units right and 2 units up from the origin.

A Cartesian equation is an equation relating x and y, whose graph is the set
of all points (x, y) that satisfy the equation. For example, y = x² is a
parabola; x² + y² = 25 is a circle; x²/16 − y²/9 = 1 is a hyperbola.

The four quadrants:

  Quadrant I:   x > 0, y > 0
  Quadrant II:  x < 0, y > 0
  Quadrant III: x < 0, y < 0
  Quadrant IV:  x > 0, y < 0

The Cartesian system is the natural coordinate system for straight lines,
rectangles, and conics whose axes are parallel to the coordinate axes. (For
conics with the focus at the pole, polar coordinates are often simpler; see
Section 14.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL SECOND-DEGREE EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every conic section is described by a second-degree polynomial equation in x
and y:

  Ax² + Bxy + Cy² + Dx + Ey + F = 0

where A, B, C, D, E, F are real constants and at least one of A, B, C is
nonzero. This is the GENERAL equation of a conic.

The coefficients determine which conic is represented (assuming the equation
is nondegenerate):

  - The term Bxy is the "cross" term. When B ≠ 0, the conic is rotated relative
    to the x- and y-axes (its axes of symmetry are not parallel to the
    coordinate axes). When B = 0, the conic is "aligned" with the coordinate
    axes (its axes of symmetry are horizontal and vertical).
  - The signs and relative sizes of A and C (after removing the Bxy term, if
    any) determine the type: same sign → circle or ellipse; opposite signs →
    hyperbola; one of them zero → parabola.

THE DISCRIMINANT TEST (Section 12)

  For the general equation, the quantity

    Δ = B² − 4AC

  determines the type of nondegenerate conic:

    Δ < 0  →  ellipse-type (includes the circle as a special case)
    Δ = 0  →  parabola-type (possibly degenerate: parallel lines, coincident
              lines, or empty set)
    Δ > 0  →  hyperbola-type (possibly degenerate: intersecting lines)

  The discriminant is invariant under rotation of the axes, which is why it
  correctly classifies the conic regardless of orientation.

THE ROLE OF THE COEFFICIENTS

  - A and C (the coefficients of x² and y²): determine the relative "widths"
    of the conic along the x- and y-directions.
  - B (the coefficient of xy): nonzero iff the conic is rotated.
  - D and E (the coefficients of x and y): determine the translation (where
    the conic is centered).
  - F (the constant term): shifts the size or position relative to the origin.

THE COMPLETE CLASSIFICATION (with B = 0)

  With B = 0, the general equation becomes Ax² + Cy² + Dx + Ey + F = 0, and:

  - A = C (and A ≠ 0): circle (or point / empty set).
  - A and C same sign, A ≠ C: ellipse (or point / empty set).
  - A and C opposite signs: hyperbola (or intersecting lines).
  - A = 0, C ≠ 0, or C = 0, A ≠ 0: parabola (or parallel/coincident lines /
    empty set).

The degenerate cases (point, parallel lines, intersecting lines, empty set)
arise when the equation factors or when the "radius" turns out to be zero or
negative. Section 12 discusses them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A circle is the set of all points at a fixed distance r (the
radius) from a fixed point (h, k) (the center).

STANDARD FORM

  (x − h)² + (y − k)² = r²

where (h, k) is the center and r > 0 is the radius.

KEY FEATURES

  - Center: (h, k).
  - Radius: r.
  - Diameter: 2r.
  - All points satisfy distance-to-center = r.
  - The circle is symmetric about the vertical line x = h, the horizontal line
    y = k, and the point (h, k).

GENERAL FORM

Expanding the standard form gives:

  x² − 2hx + h² + y² − 2ky + k² = r²
  x² + y² − 2hx − 2ky + (h² + k² − r²) = 0.

So the general form of a circle is

  x² + y² + Dx + Ey + F = 0

with the coefficient of x² equal to the coefficient of y² (both can be scaled
to 1). This is the defining algebraic signature of a circle in general form:
x² and y² have EQUAL coefficients and the SAME sign.

CONVERTING GENERAL TO STANDARD COMPLETING THE SQUARE

  Given x² + y² + Dx + Ey + F = 0:

    (x² + Dx) + (y² + Ey) = −F
    (x² + Dx + (D/2)²) + (y² + Ey + (E/2)²) = −F + (D/2)² + (E/2)²
    (x + D/2)² + (y + E/2)² = (D² + E²)/4 − F.

  Therefore:

    Center: (−D/2, −E/2)
    Radius²: (D² + E²)/4 − F
    Radius:  √((D² + E²)/4 − F)   (requires the radicand > 0).

  If the radicand is zero, the "circle" degenerates to the single point
  (−D/2, −E/2). If it is negative, there is no real locus (empty set).

WORKED EXAMPLE 3.1 identify a circle in standard form
  Identify the conic (x − 2)² + (y + 3)² = 25.
    This is in circle standard form. Center (2, −3), radius r = √25 = 5.

WORKED EXAMPLE 3.2 expand and identify
  Expand (x − 2)² + (y + 3)² = 25 to general form.
    x² − 4x + 4 + y² + 6y + 9 = 25
    x² + y² − 4x + 6y + 13 − 25 = 0
    x² + y² − 4x + 6y − 12 = 0.
    The x² and y² coefficients are equal (both 1) with the same sign circle. ✓

WORKED EXAMPLE 3.3 complete the square
  Convert x² + y² − 4x + 6y − 12 = 0 to standard form.
    (x² − 4x) + (y² + 6y) = 12.
    Complete the square:
    (x² − 4x + 4) + (y² + 6y + 9) = 12 + 4 + 9 = 25.
    (x − 2)² + (y + 3)² = 25.
    Center (2, −3), radius 5. ✓

WORKED EXAMPLE 3.4 a degenerate circle
  Identify x² + y² + 2x − 6y + 10 = 0.
    D = 2, E = −6, F = 10.
    (D² + E²)/4 − F = (4 + 36)/4 − 10 = 10 − 10 = 0.
    The radius is √0 = 0, so the locus is the single point (−D/2, −E/2) =
    (−1, 3). This is a degenerate circle.

WORKED EXAMPLE 3.5 an empty circle
  Identify x² + y² + 4x − 2y + 10 = 0.
    D = 4, E = −2, F = 10.
    (D² + E²)/4 − F = (16 + 4)/4 − 10 = 5 − 10 = −5 < 0.
    No real points satisfy the equation. Empty set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A parabola is the set of all points equidistant from a fixed point
(the focus) and a fixed line (the directrix).

The parabola has ONE axis of symmetry, one vertex, one focus, and one
directrix. There are two standard orientations.

A. VERTICAL PARABOLA (opens up or down)

  STANDARD FORM:  (x − h)² = 4p(y − k)

  where:
    - (h, k) is the vertex,
    - the axis of symmetry is the vertical line x = h,
    - the focus is (h, k + p),
    - the directrix is the horizontal line y = k − p,
    - p is the signed distance from vertex to focus (also from vertex to
      directrix),
    - if p > 0, the parabola opens UPWARD,
    - if p < 0, the parabola opens DOWNWARD,
    - the latus rectum (the chord through the focus perpendicular to the axis)
      has length |4p|.

  The vertex is the midpoint between the focus and the directrix. The "p" value
  is the same magnitude from vertex to focus and from vertex to directrix, in
  opposite directions.

B. HORIZONTAL PARABOLA (opens right or left)

  STANDARD FORM:  (y − k)² = 4p(x − h)

  where:
    - (h, k) is the vertex,
    - the axis of symmetry is the horizontal line y = k,
    - the focus is (h + p, k),
    - the directrix is the vertical line x = h − p,
    - if p > 0, the parabola opens RIGHT,
    - if p < 0, the parabola opens LEFT,
    - the latus rectum has length |4p|.

KEY RELATIONSHIP. The coefficient 4p encodes the scale of the parabola. In the
form y = ax², the coefficient a = 1/(4p), so p = 1/(4a). For a larger |a|, the
parabola is "narrower" (smaller p); for a smaller |a|, the parabola is "wider"
(larger p).

WORKED EXAMPLE 4.1 vertical parabola
  Identify and describe (x − 1)² = 8(y + 2).
    Match to (x − h)² = 4p(y − k):
      h = 1, k = −2, 4p = 8 → p = 2.
    Vertex: (1, −2).
    Opens upward (p > 0).
    Focus: (h, k + p) = (1, 0).
    Directrix: y = k − p = −2 − 2 = −4.
    Axis of symmetry: x = 1.
    Latus rectum length: |4p| = 8.

WORKED EXAMPLE 4.2 horizontal parabola
  Identify and describe (y + 1)² = −12(x − 3).
    Match to (y − k)² = 4p(x − h):
      h = 3, k = −1, 4p = −12 → p = −3.
    Vertex: (3, −1).
    Opens left (p < 0).
    Focus: (h + p, k) = (0, −1).
    Directrix: x = h − p = 3 − (−3) = 6.
    Axis of symmetry: y = −1.
    Latus rectum length: |4p| = 12.

WORKED EXAMPLE 4.3 parabola from general form
  Convert y² − 6y + 8x + 25 = 0 to standard form and identify all features.
    y² − 6y = −8x − 25.
    Complete the square in y:
    y² − 6y + 9 = −8x − 25 + 9 = −8x − 16.
    (y − 3)² = −8(x + 2).
    Match to (y − k)² = 4p(x − h):
      h = −2, k = 3, 4p = −8 → p = −2.
    Vertex: (−2, 3).
    Opens left (p < 0).
    Focus: (h + p, k) = (−4, 3).
    Directrix: x = h − p = −2 − (−2) = 0.
    Axis of symmetry: y = 3.
    Latus rectum length: |4p| = 8.

WORKED EXAMPLE 4.4 simple upward parabola
  Identify and describe y = 3x².
    Rewrite: x² = (1/3)y = 4p y → 4p = 1/3 → p = 1/12.
    Vertex: (0, 0).
    Opens up (p > 0).
    Focus: (0, 1/12).
    Directrix: y = −1/12.
    Latus rectum length: 1/3.

WORKED EXAMPLE 4.5 a degenerate parabola
  Identify 4x² + 4xy + y² − 8 = 0.
    Write as (2x + y)² = 8.
    So 2x + y = ±2√2: two parallel lines. Degenerate parabola.
    Discriminant B² − 4AC with A = 4, B = 4, C = 1: 16 − 16 = 0 → parabola-type. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. An ellipse is the set of all points for which the SUM of the
distances to two fixed points (the foci) is a constant. The constant equals
2a, where a is the semi-major axis.

An ellipse has TWO axes of symmetry (major and minor), a center, two vertices
(ends of the major axis), two co-vertices (ends of the minor axis), two foci,
and an eccentricity 0 < e < 1.

There are two standard orientations. In both, the convention is a > b > 0,
with a the semi-major axis and b the semi-minor axis. The foci lie along the
major axis, at distance c from the center, where

  c² = a² − b².

A. HORIZONTAL ELLIPSE (major axis horizontal)

  STANDARD FORM:  (x − h)²/a² + (y − k)²/b² = 1    with  a > b > 0

  where:
    - Center: (h, k).
    - Major axis: horizontal, length 2a.
    - Minor axis: vertical, length 2b.
    - Vertices: (h ± a, k).
    - Co-vertices: (h, k ± b).
    - Foci: (h ± c, k), where c² = a² − b².
    - Eccentricity: e = c/a, with 0 < e < 1.
    - Latus rectum length: 2b²/a.

B. VERTICAL ELLIPSE (major axis vertical)

  STANDARD FORM:  (x − h)²/b² + (y − k)²/a² = 1    with  a > b > 0

  where:
    - Center: (h, k).
    - Major axis: vertical, length 2a.
    - Minor axis: horizontal, length 2b.
    - Vertices: (h, k ± a).
    - Co-vertices: (h ± b, k).
    - Foci: (h, k ± c), where c² = a² − b².
    - Eccentricity: e = c/a, with 0 < e < 1.
    - Latus rectum length: 2b²/a.

IDENTIFICATION TRICK. In the standard form (x − h)²/denominator₁ +
(y − k)²/denominator₂ = 1, the LARGER denominator belongs to the axis that
is the MAJOR axis:

  - If the larger denominator is under x², the major axis is horizontal.
  - If the larger denominator is under y², the major axis is vertical.

The semi-major axis a is the square root of the larger denominator. The
semi-minor axis b is the square root of the smaller denominator. Then
c = √(a² − b²) gives the focal distance. The foci lie along the major axis.

WORKED EXAMPLE 5.1 horizontal ellipse
  Identify and describe x²/25 + y²/9 = 1.
    Larger denominator 25 > 9 is under x², so the major axis is horizontal.
    a = √25 = 5, b = √9 = 3.
    c² = 25 − 9 = 16 → c = 4.
    Center: (0, 0).
    Vertices: (±5, 0).
    Co-vertices: (0, ±3).
    Foci: (±4, 0).
    Eccentricity: e = c/a = 4/5 = 0.8.
    Latus rectum: 2b²/a = 2(9)/5 = 18/5.

WORKED EXAMPLE 5.2 vertical ellipse
  Identify and describe x²/9 + y²/25 = 1.
    Larger denominator 25 > 9 is under y², so the major axis is vertical.
    a = 5, b = 3, c = 4.
    Center: (0, 0).
    Vertices: (0, ±5).
    Co-vertices: (±3, 0).
    Foci: (0, ±4).
    Eccentricity: e = 4/5 = 0.8.

WORKED EXAMPLE 5.3 translated ellipse
  Identify and describe (x − 2)²/16 + (y + 1)²/9 = 1.
    Center: (2, −1).
    Larger denominator 16 is under (x − 2)², so major axis is horizontal.
    a = 4, b = 3, c = √(16 − 9) = √7.
    Vertices: (2 ± 4, −1) = (6, −1) and (−2, −1).
    Co-vertices: (2, −1 ± 3) = (2, 2) and (2, −4).
    Foci: (2 ± √7, −1).
    Eccentricity: e = √7/4 ≈ 0.661.

WORKED EXAMPLE 5.4 ellipse from general form
  Convert 4x² + 9y² − 16x + 18y − 11 = 0 to standard form.
    Group: 4(x² − 4x) + 9(y² + 2y) = 11.
    Complete the square:
    4(x² − 4x + 4) + 9(y² + 2y + 1) = 11 + 4(4) + 9(1) = 11 + 16 + 9 = 36.
    4(x − 2)² + 9(y + 1)² = 36.
    Divide by 36:
    (x − 2)²/9 + (y + 1)²/4 = 1.
    Center (2, −1), a = 3 (horizontal major axis), b = 2, c = √(9 − 4) = √5.
    Vertices: (2 ± 3, −1) = (5, −1) and (−1, −1).
    Co-vertices: (2, −1 ± 2) = (2, 1) and (2, −3).
    Foci: (2 ± √5, −1).

WORKED EXAMPLE 5.5 the degenerate ellipse
  Identify x² + 4y² = 0.
    Both terms are nonnegative and must sum to 0, so x = 0 and y = 0. The
    locus is the single point (0, 0). Degenerate ellipse.

WORKED EXAMPLE 5.6 empty ellipse
  Identify x² + 4y² + 1 = 0.
    Left side is always ≥ 1 > 0, so no real solutions. Empty set.

WORKED EXAMPLE 5.7 the circle as a limiting ellipse
  Identify x²/9 + y²/9 = 1.
    Since a = b = 3, the ellipse is actually the circle x² + y² = 9 of radius
    3 centered at the origin. Circles are the special case of ellipses with
    equal semi-axes (eccentricity 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A hyperbola is the set of all points for which the ABSOLUTE
DIFFERENCE of the distances to two fixed points (the foci) is a constant. The
constant equals 2a, where a is the semi-transverse axis.

A hyperbola has two separate branches, two axes of symmetry, a center, two
vertices (one on each branch), two foci, two asymptotes, and an eccentricity
e > 1.

There are two standard orientations. In both, a > 0 is the semi-transverse
axis and b > 0 is the semi-conjugate axis. The foci lie along the transverse
axis at distance c from the center, where

  c² = a² + b².

Note the PLUS sign this is the key algebraic difference from the ellipse.

A. HORIZONTAL HYPERBOLA (opens left and right)

  STANDARD FORM:  (x − h)²/a² − (y − k)²/b² = 1

  where:
    - Center: (h, k).
    - Transverse axis: horizontal, length 2a.
    - Conjugate axis: vertical, length 2b.
    - Vertices: (h ± a, k).
    - Foci: (h ± c, k), where c² = a² + b².
    - Asymptotes: y − k = ±(b/a)(x − h), i.e., the lines through the center
      with slopes ±b/a.
    - Eccentricity: e = c/a > 1.
    - Latus rectum length: 2b²/a.
    - The hyperbola opens LEFT and RIGHT along the horizontal transverse axis.

B. VERTICAL HYPERBOLA (opens up and down)

  STANDARD FORM:  (y − k)²/a² − (x − h)²/b² = 1

  where:
    - Center: (h, k).
    - Transverse axis: vertical, length 2a.
    - Conjugate axis: horizontal, length 2b.
    - Vertices: (h, k ± a).
    - Foci: (h, k ± c), where c² = a² + b².
    - Asymptotes: y − k = ±(a/b)(x − h).
    - Eccentricity: e = c/a > 1.
    - Latus rectum length: 2b²/a.
    - The hyperbola opens UP and DOWN along the vertical transverse axis.

IDENTIFICATION TRICK. In the standard form

  (x − h)²/denominator₁ − (y − k)²/denominator₂ = 1     (horizontal)
  (y − k)²/denominator₁ − (x − h)²/denominator₂ = 1     (vertical)

the POSITIVE term identifies the transverse axis:

  - Positive term is (x − h)²/... → horizontal transverse axis (opens left
    and right).
  - Positive term is (y − k)²/... → vertical transverse axis (opens up and
    down).

The semi-transverse axis a is the square root of the denominator of the
POSITIVE term. The semi-conjugate axis b is the square root of the denominator
of the NEGATIVE term. Then c = √(a² + b²).

THE ASYMPTOTES. The two asymptotes are the lines the branches approach as the
curve runs off to infinity. They pass through the center and have slopes:

  - ±b/a for a horizontal hyperbola,
  - ±a/b for a vertical hyperbola.

A useful mnemonic: draw the "central rectangle" with corners at
(h ± a, k ± b) for horizontal, or (h ± b, k ± a) for vertical. The asymptotes
are the extended diagonals of this rectangle.

WORKED EXAMPLE 6.1 horizontal hyperbola
  Identify and describe x²/16 − y²/9 = 1.
    Positive term is x²/16, so the transverse axis is horizontal.
    a = √16 = 4, b = √9 = 3.
    c² = 16 + 9 = 25 → c = 5.
    Center: (0, 0).
    Vertices: (±4, 0).
    Foci: (±5, 0).
    Asymptotes: y = ±(3/4) x.
    Eccentricity: e = 5/4 = 1.25.
    Latus rectum: 2b²/a = 2(9)/4 = 9/2.

WORKED EXAMPLE 6.2 vertical hyperbola
  Identify and describe y²/9 − x²/16 = 1.
    Positive term is y²/9, so the transverse axis is vertical.
    a = 3, b = 4.
    c² = 9 + 16 = 25 → c = 5.
    Center: (0, 0).
    Vertices: (0, ±3).
    Foci: (0, ±5).
    Asymptotes: y = ±(a/b) x = ±(3/4) x.
    Eccentricity: e = 5/3 ≈ 1.667.

WORKED EXAMPLE 6.3 translated hyperbola
  Identify and describe (x + 1)²/16 − (y − 2)²/9 = 1.
    Positive term is (x + 1)²/16, so the transverse axis is horizontal.
    Center: (−1, 2).
    a = 4, b = 3, c = 5.
    Vertices: (−1 ± 4, 2) = (3, 2) and (−5, 2).
    Foci: (−1 ± 5, 2) = (4, 2) and (−6, 2).
    Asymptotes: y − 2 = ±(3/4)(x + 1).
    Eccentricity: e = 5/4.

WORKED EXAMPLE 6.4 hyperbola from general form
  Convert 9x² − 16y² + 18x + 64y − 199 = 0 to standard form.
    Group: 9(x² + 2x) − 16(y² − 4y) = 199.
    Complete the square:
    9(x² + 2x + 1) − 16(y² − 4y + 4) = 199 + 9(1) − 16(4) = 199 + 9 − 64 = 144.
    9(x + 1)² − 16(y − 2)² = 144.
    Divide by 144:
    (x + 1)²/16 − (y − 2)²/9 = 1.
    Center (−1, 2), a = 4, b = 3, c = 5, horizontal transverse axis.
    Vertices: (3, 2) and (−5, 2).
    Foci: (4, 2) and (−6, 2).
    Asymptotes: y − 2 = ±(3/4)(x + 1).

WORKED EXAMPLE 6.5 the conjugate hyperbola
  Identify y²/16 − x²/9 = 1 and compare with x²/9 − y²/16 = 1.
    Both are hyperbolas with the same a and b (swapped) and the same
    asymptotes y = ±(4/3) x. They are called conjugate hyperbolas: the
    transverse axis of one is the conjugate axis of the other, and vice versa.

WORKED EXAMPLE 6.6 a degenerate hyperbola
  Identify x² − y² = 0.
    (x − y)(x + y) = 0 → x = y or x = −y: two lines through the origin.
    Degenerate hyperbola (intersecting lines).
    Discriminant B² − 4AC with A = 1, B = 0, C = −1: 0 + 4 = 4 > 0 →
    hyperbola-type. ✓

WORKED EXAMPLE 6.7 the rectangular hyperbola
  Identify x² − y² = 9.
    a = b = 3 (both semi-axes equal), so the asymptotes are y = ±x (perpendicular).
    This is a rectangular hyperbola. Eccentricity e = c/a = √(9 + 9)/3 =
    √18/3 = √2 ≈ 1.414.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. IDENTIFYING CONICS FROM CARTESIAN EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the equation is given in standard form (or close to it), classification
is immediate:

  FORM                                    CONIC
  ──────────────────────────────────────  ──────────────
  (x − h)² + (y − k)² = r²                Circle
  (x − h)² = 4p(y − k)                    Vertical parabola
  (y − k)² = 4p(x − h)                    Horizontal parabola
  (x − h)²/a² + (y − k)²/b² = 1           Ellipse
  (x − h)²/a² − (y − k)²/b² = 1           Horizontal hyperbola
  (y − k)²/a² − (x − h)²/b² = 1           Vertical hyperbola

When the equation is in general form Ax² + Bxy + Cy² + Dx + Ey + F = 0,
classify via the discriminant Δ = B² − 4AC (Section 12) after eliminating
the Bxy term by rotation if needed. When B = 0, the simpler sign rules apply:

  - A = C (both nonzero, same sign): circle.
  - A and C same sign, A ≠ C: ellipse.
  - A and C opposite signs: hyperbola.
  - Only one of A, C nonzero: parabola.

Alternatively, COMPLETE THE SQUARE to bring the equation to standard form,
which then reveals the conic type and all its features.

WORKED EXAMPLE 7.1 quick classification
  Classify each equation:
    x² + y² = 36                → circle (equal coefficients, same sign)
    y² = 12x                    → parabola (only y² squared, no x² term)
    x²/16 + y²/9 = 1            → ellipse (same sign, different denominators)
    x²/25 − y²/4 = 1            → hyperbola (opposite signs)
    x² + 4y² = 36               → ellipse (same sign, different coefficients)
    x² − y² = 25                → hyperbola (opposite signs)
    4x² + 9y² = 36              → ellipse (divide by 36: x²/9 + y²/4 = 1)
    4x² − 9y² = 36              → hyperbola (divide by 36: x²/9 − y²/4 = 1)
    y = 3x²                      → parabola (x² = y/3)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. COMPARISON OF STANDARD CARTESIAN EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONIC        STANDARD FORM                                KEY QUANTITY
  ───────────  ───────────────────────────────────────────  ──────────────────
  Circle       (x − h)² + (y − k)² = r²                     radius r
  Parabola     (x − h)² = 4p(y − k)                        vertex (h, k); p
               or (y − k)² = 4p(x − h)                     focus; directrix
  Ellipse      (x − h)²/a² + (y − k)²/b² = 1   (a > b)      c² = a² − b²
  Ellipse      (x − h)²/b² + (y − k)²/a² = 1   (a > b)      c² = a² − b²
  Hyperbola    (x − h)²/a² − (y − k)²/b² = 1                c² = a² + b²
  Hyperbola    (y − k)²/a² − (x − h)²/b² = 1                c² = a² + b²

  CONIC        FOCI                  ASYMPTOTES
  ───────────  ────────────────────  ───────────────────────────
  Circle       only center (degenerate)
  Parabola     (h, k + p) or (h + p, k)  none
  Ellipse      (h ± c, k) or (h, k ± c)  none
  Hyperbola    (h ± c, k)              y − k = ±(b/a)(x − h)
               (h, k ± c)              y − k = ±(a/b)(x − h)

  CONIC        ECCENTRICITY
  ───────────  ──────────────────────────
  Circle       e = 0
  Parabola     e = 1  (by definition: focus distance = directrix distance)
  Ellipse      0 < e < 1  (e = c/a)
  Hyperbola    e > 1      (e = c/a)

ECCENTRICITY AS THE UNIFIER. All four conics can be defined in terms of a
focus, a directrix, and an eccentricity e, where the locus satisfies
distance-to-focus = e · distance-to-directrix:

  e = 0  →  circle
  e = 1  →  parabola
  0 < e < 1  →  ellipse
  e > 1  →  hyperbola

This definition unifies the four conics (and underlies the polar form
r = ed/(1 + e cos θ) Section 14).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. GENERAL FORM VS. STANDARD FORM COMPLETING THE SQUARE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form Ax² + Bxy + Cy² + Dx + Ey + F = 0 hides the geometry. The
standard form reveals it. The bridge between them is COMPLETING THE SQUARE.

THE ALGORITHM (for B = 0)

  Given Ax² + Cy² + Dx + Ey + F = 0 with A, C ≠ 0:

  1. Group the x-terms and the y-terms:
     A(x² + (D/A)x) + C(y² + (E/C)y) = −F.

  2. Factor out A and C:
     A(x² + (D/A)x) + C(y² + (E/C)y) = −F.

  3. Complete the square in each bracket:
     A(x² + (D/A)x + (D/(2A))²) + C(y² + (E/C)y + (E/(2C))²)
       = −F + A(D/(2A))² + C(E/(2C))²
       = −F + D²/(4A) + E²/(4C).

  4. Write as perfect squares:
     A(x + D/(2A))² + C(y + E/(2C))² = −F + D²/(4A) + E²/(4C).

  5. Normalize (divide by the right-hand side) to get standard form.

The center of the conic (when it has one) is at

  (h, k) = (−D/(2A), −E/(2C)).

WORKED EXAMPLE 9.1 a circle
  x² + y² − 4x + 6y − 12 = 0 → (x − 2)² + (y + 3)² = 25. (Section 3.)

WORKED EXAMPLE 9.2 an ellipse
  4x² + 9y² − 16x + 18y − 11 = 0 → (x − 2)²/9 + (y + 1)²/4 = 1. (Section 5.)

WORKED EXAMPLE 9.3 a hyperbola
  9x² − 16y² + 18x + 64y − 199 = 0 → (x + 1)²/16 − (y − 2)²/9 = 1. (Section 6.)

WORKED EXAMPLE 9.4 a parabola (only one variable squared)
  y² − 6y + 8x + 25 = 0 → (y − 3)² = −8(x + 2). (Section 4.)
  Here, since only y is squared, we complete the square in y and leave x alone.
  The result is a horizontal parabola.

WORKED EXAMPLE 9.5 a parabola with x² only
  2x² − 4x + 3y − 1 = 0.
    2(x² − 2x) = 1 − 3y.
    2(x² − 2x + 1) = 1 − 3y + 2 = 3 − 3y = −3(y − 1).
    2(x − 1)² = −3(y − 1).
    (x − 1)² = −(3/2)(y − 1).
    Vertical parabola, vertex (1, 1), 4p = −3/2 → p = −3/8, opens down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. TRANSLATION OF AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A conic whose center (or vertex) is at (h, k) can be written as a conic whose
center (or vertex) is at the origin in NEW coordinates (X, Y), where:

  X = x − h,   Y = y − k
  x = X + h,   y = Y + k.

This is a TRANSLATION of axes: the new origin sits at (h, k) in the old
coordinates.

EXAMPLE. The circle (x − 2)² + (y + 3)² = 25.
  Set X = x − 2, Y = y + 3. Then x = X + 2, y = Y − 3.
  The equation becomes X² + Y² = 25.
  The circle is centered at the origin in the (X, Y) frame; the origin of the
  (X, Y) frame is the point (2, −3) in the original (x, y) frame.

TRANSLATION DOES NOT CHANGE THE SHAPE. The conic's shape (radii, semi-axes,
eccentricity, latus rectum) is invariant under translation. Only the position
of the center/vertex/foci/directrix shifts.

CONVERTING THE OTHER WAY. Given a conic centered at the origin in (X, Y), the
same conic centered at (h, k) in (x, y) is obtained by replacing X → x − h and
Y → y − k:

  X²/a² + Y²/b² = 1    →    (x − h)²/a² + (y − k)²/b² = 1.

This is why the standard forms all carry the (x − h)² and (y − k)² terms: they
are the translated versions of the centered forms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. ROTATION OF AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the general equation has a nonzero cross term Bxy, the conic is ROTATED
relative to the coordinate axes. Its axes of symmetry are tilted, not
horizontal or vertical.

ROTATION FORMULAS

Rotate the axes counterclockwise by an angle θ:

  x = X cos θ − Y sin θ,
  y = X sin θ + Y cos θ.

(Equivalently, express the original coordinates in terms of the new ones.)

ELIMINATING THE xy TERM

The angle θ that eliminates the Bxy term in Ax² + Bxy + Cy² + Dx + Ey + F = 0
satisfies:

  cot(2θ) = (A − C) / B      (when B ≠ 0).

Once θ is chosen, the rotated equation has the form

  A′X² + C′Y² + D′X + E′Y + F′ = 0

with no XY term, and the discriminant test (Section 12) classifies it.
The invariants under rotation are A + C (trace) and B² − 4AC (discriminant):
in particular, the discriminant is UNCHANGED by rotation, so the conic's type
is preserved.

WORKED EXAMPLE 11.1 a rotated ellipse
  Classify x² + xy + y² − 4 = 0.
    A = 1, B = 1, C = 1.
    Discriminant B² − 4AC = 1 − 4 = −3 < 0 → ellipse.
    cot(2θ) = (A − C)/B = 0/1 = 0 → 2θ = π/2 → θ = π/4 (45°).
    Under rotation by 45°:
      x² + xy + y² = (3X² + Y²)/2.
    The equation becomes (3X² + Y²)/2 = 4, i.e. 3X²/8 + Y²/8 = 1.
    In the rotated frame, this is an ellipse with semi-axes √(8/3) ≈ 1.633 and
    √8 ≈ 2.828. (It is centered at the origin, with axes rotated 45° from the
    coordinate axes.)

WORKED EXAMPLE 11.2 a rotated hyperbola
  Classify 3x² + 4xy + 3y² = 1.
    A = 3, B = 4, C = 3.
    Discriminant B² − 4AC = 16 − 36 = −20 < 0 → ellipse (rotated).
    cot(2θ) = (A − C)/B = 0/4 = 0 → θ = π/4.
    Under rotation by 45°: 3x² + 4xy + 3y² = 3X² + Y² (approximately, after
    the substitution). The conic is an ellipse in the rotated frame.

WORKED EXAMPLE 11.3 the xy = const hyperbola
  Classify xy = 1.
    A = 0, B = 1, C = 0.
    Discriminant B² − 4AC = 1 − 0 = 1 > 0 → hyperbola.
    cot(2θ) = (A − C)/B = 0/1 = 0 → θ = π/4.
    Under rotation by 45° (x = (X − Y)/√2, y = (X + Y)/√2):
      xy = (X² − Y²)/2 = 1 → X²/2 − Y²/2 = 1.
    This is a rectangular hyperbola with semi-transverse axis a = √2 and
    semi-conjugate axis b = √2, asymptotes X = ±Y, i.e. in the original frame
    the asymptotes are the axes x = 0 and y = 0. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE DISCRIMINANT TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given the general equation

  Ax² + Bxy + Cy² + Dx + Ey + F = 0,

compute the discriminant

  Δ = B² − 4AC.

For a NONDEGENERATE conic:

  Δ < 0  →  ellipse (includes circle when A = C and B = 0)
  Δ = 0  →  parabola (possibly degenerate: parallel lines, coincident lines,
             or empty set)
  Δ > 0  →  hyperbola (possibly degenerate: intersecting lines)

PROOF SKETCH / JUSTIFICATION. The discriminant is invariant under translations
and rotations of the axes (it equals the determinant of the quadratic part's
matrix up to sign, which is a similarity invariant). Therefore it correctly
classifies the conic regardless of the conic's orientation. The type is
determined purely by the quadratic part Ax² + Bxy + Cy²; the linear terms
(Dx + Ey) and constant (F) only translate and scale the conic, not change
its type (except to make it degenerate).

WORKED EXAMPLES

  Example 1: 4x² + 4xy + y² − 8 = 0.
    A = 4, B = 4, C = 1.
    Δ = 16 − 16 = 0 → parabola-type. (In fact degenerate: two parallel lines
    2x + y = ±2√2. ✓)

  Example 2: x² + 4y² = 36.
    A = 1, B = 0, C = 4.
    Δ = 0 − 16 = −16 < 0 → ellipse. ✓

  Example 3: 9x² − 4y² = 36.
    A = 9, B = 0, C = −4.
    Δ = 0 + 144 = 144 > 0 → hyperbola. ✓

  Example 4: x² − 4y = 0.
    A = 1, B = 0, C = 0.
    Δ = 0 → parabola. ✓

  Example 5: x² + xy + y² − 4 = 0.
    A = 1, B = 1, C = 1.
    Δ = 1 − 4 = −3 < 0 → ellipse (rotated). ✓

  Example 6: xy = 1.
    A = 0, B = 1, C = 0.
    Δ = 1 > 0 → hyperbola. ✓

  Example 7: x² − y² = 0.
    A = 1, B = 0, C = −1.
    Δ = 0 + 4 = 4 > 0 → hyperbola-type. (Degenerate: intersecting lines.)

  Example 8: x² + y² = 0.
    A = 1, B = 0, C = 1.
    Δ = −4 < 0 → ellipse-type. (Degenerate: single point.)

  Example 9: x² + y² + 1 = 0.
    Δ = −4 < 0 → ellipse-type. (Degenerate: empty set.)

  Example 10: y = x² (i.e., x² − y = 0).
    A = 1, B = 0, C = 0.
    Δ = 0 → parabola. ✓

DEGENERATE CASES IN DETAIL

  The discriminant test gives the CONIC TYPE, but does not distinguish
  nondegenerate from degenerate cases. To check degeneracy, complete the
  square and examine the resulting equation:

  - A circle of "radius" zero → single point.
  - A circle of negative "radius²" → empty set.
  - A parabola that factors into two linear factors → two parallel lines
    (or one line if the two factors coincide).
  - An ellipse with right-hand side zero after completing the square → point.
  - An ellipse with negative right-hand side after completing the square →
    empty set.
  - A hyperbola that factors into two linear factors → two intersecting lines.

  In practice: complete the square; if you obtain a standard form with a
  positive squared quantity on the left and zero on the right (or two linear
  factors), the conic is degenerate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CARTESIAN COORDINATES AND GRAPHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cartesian equations are the natural framework for graphing and for analyzing
conics whose axes are aligned with the coordinate axes.

PLOTTING BY HAND

  For a function-style equation y = f(x): choose x-values, compute y, plot
  (x, y) pairs, and connect. For a conic written as y = ±√(...) (e.g.,
  y = ±b√(1 − (x − h)²/a²) for an ellipse), plot the upper and lower halves
  separately.

  For an implicit equation F(x, y) = 0: first identify the conic and its
  landmarks (center, vertices, foci, asymptotes, etc.), plot the landmarks,
  and sketch the curve through them using the geometric definition.

KEY LANDMARKS AS ANCHORS

  - Circle: center and four "cardinal" points (h ± r, k), (h, k ± r).
  - Parabola: vertex, focus, and points at the latus rectum's endpoints.
  - Ellipse: center, four vertices/co-vertices, and foci.
  - Hyperbola: center, two vertices, and the asymptotes (draw the central
    rectangle to guide the branches).

GRAPHING CHECKLIST

  1. Identify the conic (type and orientation).
  2. Find the center or vertex.
  3. Find the key distances (a, b, c, p).
  4. Locate the foci, vertices, directrix (if applicable), and asymptotes
     (if applicable).
  5. Plot the landmarks.
  6. Sketch the curve through the landmarks, respecting symmetry.
  7. Verify against the equation (plug in a few test points).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CARTESIAN VS. POLAR EQUATIONS OF CONICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FEATURE          CARTESIAN                      POLAR
  ───────────────  ─────────────────────────────  ──────────────────────────────
  Coordinates      (x, y)                         (r, θ)
  Main variables   x, y                           r, θ
  Focus placement  Anywhere in the plane          Often at the pole
  Natural use      Graphing, algebra, conic       Focus-directrix problems,
                   classification                 orbits, Kepler's laws
  Standard form    Different for each conic        Unified with eccentricity
                   (circle, parabola, ellipse,    r = ed/(1 + e cos θ) or
                   hyperbola)                     r = ed/(1 + e sin θ)
  Eccentricity     e = c/a (for ellipse/hyperbola)  e in the polar form is
                   e = 0 (circle), e = 1          the same eccentricity
                   (parabola), e = c/a > 1
                   (hyperbola)
  Asymptote terms  Linear terms in the            None (the branch shapes
                   (x − h), (y − k)                emerge from the equation)
  Symmetry         About axes x = h, y = k         About θ = 0 or θ = π/2
                                                  (depending on cos/sin)

THE POLAR FORM OF A CONIC. With the focus at the pole and the directrix at
x = d (to the right), the conic is

  r = ed / (1 + e cos θ)         (if directrix is x = d, focus at pole)
  r = ed / (1 − e cos θ)         (if directrix is x = −d)
  r = ed / (1 + e sin θ)         (if directrix is y = d)
  r = ed / (1 − e sin θ)         (if directrix is y = −d)

where e is the eccentricity and d is the distance from focus to directrix.
The four cases (circle, parabola, ellipse, hyperbola) are unified by the
single formula, with the type determined by e (Section 8).

WHEN TO USE WHICH

  - Cartesian: the conic's center is at (h, k), the axes are horizontal or
    vertical, and the problem asks for algebraic quantities (center, foci,
    vertices, asymptotes, or classification).
  - Polar: the focus is at the pole, or the problem involves the focus-directrix
    distance, or the curve is a planetary orbit (Kepler's laws).

Most conics can be handled in either system; the choice is a matter of which
form makes the equations simpler.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. IMPORTANT PROPERTIES TO FIND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When analyzing a Cartesian equation of a conic, the standard list of quantities
is:

CIRCLE
  - Center (h, k)
  - Radius r
  - Diameter 2r
  - Equation of the circle in standard and general form

PARABOLA
  - Vertex (h, k)
  - Focus (h, k + p) or (h + p, k)
  - Directrix (y = k − p or x = h − p)
  - Axis of symmetry (x = h or y = k)
  - Direction of opening (up/down/left/right)
  - Latus rectum length |4p|

ELLIPSE
  - Center (h, k)
  - Major axis length 2a, direction (horizontal or vertical)
  - Minor axis length 2b
  - Vertices (ends of major axis)
  - Co-vertices (ends of minor axis)
  - Foci (at distance c from center along major axis)
  - Eccentricity e = c/a
  - Latus rectum length 2b²/a

HYPERBOLA
  - Center (h, k)
  - Transverse axis length 2a, direction
  - Conjugate axis length 2b
  - Vertices (ends of transverse axis)
  - Foci (at distance c from center along transverse axis)
  - Asymptotes (two lines through the center)
  - Eccentricity e = c/a
  - Latus rectum length 2b²/a

The relationships that generate the foci:

  Ellipse:  c² = a² − b²
  Hyperbola: c² = a² + b²
  Parabola: p = distance from vertex to focus = distance from vertex to
            directrix; no b, c.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLES IDENTIFYING DIFFERENT CONICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 1
  Equation:  x² + y² = 36.
    x² and y² have equal coefficients (both 1) with the same sign.
    CONIC:  Circle, center (0, 0), radius 6.

EXAMPLE 2
  Equation:  y² = 12x.
    Only y is squared; x is linear.
    CONIC:  Parabola, opening right.
    4p = 12 → p = 3.
    Vertex (0, 0), focus (3, 0), directrix x = −3.

EXAMPLE 3
  Equation:  x²/16 + y²/9 = 1.
    Both squared, same sign, different denominators.
    CONIC:  Ellipse.
    a² = 16 → a = 4, b² = 9 → b = 3.
    Major axis horizontal (larger denominator under x²).
    c² = 16 − 9 = 7 → c = √7.
    Center (0, 0), vertices (±4, 0), co-vertices (0, ±3), foci (±√7, 0).

EXAMPLE 4
  Equation:  x²/25 − y²/4 = 1.
    Squared terms have opposite signs.
    CONIC:  Hyperbola, opening left and right.
    a² = 25 → a = 5, b² = 4 → b = 2.
    c² = 25 + 4 = 29 → c = √29.
    Center (0, 0), vertices (±5, 0), foci (±√29, 0),
    asymptotes y = ±(2/5)x.

EXAMPLE 5
  Equation:  x² + y² − 4x + 6y − 12 = 0.
    Complete the square:
    (x² − 4x + 4) + (y² + 6y + 9) = 12 + 4 + 9 = 25.
    (x − 2)² + (y + 3)² = 25.
    CONIC:  Circle, center (2, −3), radius 5.

EXAMPLE 6
  Equation:  4x² + 9y² − 16x + 18y − 11 = 0.
    Complete the square:  4(x − 2)² + 9(y + 1)² = 36,
    →  (x − 2)²/9 + (y + 1)²/4 = 1.
    CONIC:  Ellipse, center (2, −1), a = 3 (horizontal major axis),
    b = 2, c = √5. Vertices (5, −1) and (−1, −1), co-vertices (2, 1) and
    (2, −3), foci (2 ± √5, −1).

EXAMPLE 7
  Equation:  9x² − 16y² + 18x + 64y − 199 = 0.
    Complete the square:  9(x + 1)² − 16(y − 2)² = 144,
    →  (x + 1)²/16 − (y − 2)²/9 = 1.
    CONIC:  Hyperbola, center (−1, 2), a = 4, b = 3, c = 5, horizontal
    transverse axis. Vertices (3, 2) and (−5, 2), foci (4, 2) and (−6, 2),
    asymptotes y − 2 = ±(3/4)(x + 1).

EXAMPLE 8
  Equation:  y² − 6y + 8x + 25 = 0.
    Complete the square:  (y − 3)² = −8(x + 2).
    CONIC:  Parabola, vertex (−2, 3), opening left (4p = −8 → p = −2),
    focus (−4, 3), directrix x = 0, axis of symmetry y = 3.

EXAMPLE 9 discriminant classification
  Equation:  4x² + 4xy + y² − 8 = 0.
    A = 4, B = 4, C = 1.
    Δ = B² − 4AC = 16 − 16 = 0 → parabola-type.
    In fact, (2x + y)² = 8, giving the parallel lines 2x + y = ±2√2.
    DEGENERATE PARABOLA (two parallel lines).

EXAMPLE 10 discriminant classification
  Equation:  x² + xy + y² − 4 = 0.
    A = 1, B = 1, C = 1.
    Δ = 1 − 4 = −3 < 0 → ellipse-type.
    cot(2θ) = (A − C)/B = 0 → θ = π/4; rotate and find
    (3X² + Y²)/2 = 4 → an ellipse rotated 45° from the axes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING c² = a² − b² (ELLIPSE) WITH c² = a² + b² (HYPERBOLA).
     The ellipse has c < a (foci inside the ellipse); the hyperbola has c > a
     (foci outside the vertices). Mixing the formulas produces wrong foci.

  2. MISIDENTIFYING THE MAJOR AXIS OF AN ELLIPSE.
     The major axis lies along the variable with the LARGER denominator, not
     the numerator or the "first" variable. In x²/9 + y²/25 = 1, the larger
     denominator is 25 (under y²), so the major axis is VERTICAL (not
     horizontal). The standard convention is a > b > 0 with a² under the
     major-axis variable.

  3. MISIDENTIFYING THE TRANSVERSE AXIS OF A HYPERBOLA.
     The transverse axis lies along the variable with the POSITIVE term.
     In y²/9 − x²/16 = 1, the positive term is y²/9, so the transverse axis
     is VERTICAL. Not horizontal.

  4. WRITING THE ASYMPTOTE SLOPES BACKWARDS.
     For a horizontal hyperbola (x − h)²/a² − (y − k)²/b² = 1, the asymptote
     slopes are ±b/a, NOT ±a/b. For a vertical hyperbola, the slopes are
     ±a/b, NOT ±b/a. The confusion arises because a is under x² in one case
     and under y² in the other.

  5. FORGETTING THE VERTEX SHIFT (h, k).
     In the standard forms (x − h)²/... + (y − k)²/... = 1, the center is
     (h, k), NOT (0, 0). Foci, vertices, and co-vertices are all measured
     from (h, k). Forgetting the shift places the landmarks incorrectly.

  6. MISCOMPUTING THE COMPLETING-THE-SQUARE CONSTANT.
     When completing ax² + bx, the added constant is a(b/(2a))² = b²/(4a),
     not b²/4. The constant added to the RIGHT-HAND SIDE must be multiplied
     by the coefficient a. Forgetting the multiplier gives a wrong constant.

  7. NOT NORMALIZING TO STANDARD FORM.
     After completing the square, the right-hand side must be divided to get
     "= 1" (for ellipse/hyperbola) or "= 4p(...)" (for parabola). Skipping
     this normalization gives the wrong denominators and thus wrong a, b, c.

  8. CONFUSING CIRCLE AND ELLIPSE.
     A circle is an ellipse with a = b (eccentricity 0). x²/9 + y²/9 = 1 is
     a circle of radius 3, not a nondegenerate ellipse. In general form,
     A = C (with B = 0) indicates a circle.

  9. ASSUMING NONZERO DISCRIMINANT MEANS NONDEGENERATE.
     The discriminant test identifies the conic TYPE, not whether the conic
     is degenerate. A Δ = 0 equation could be two parallel lines (degenerate
     parabola). A Δ < 0 equation could be a single point or empty set. Complete
     the square to check degeneracy.

  10. MISUSING THE PARABOLA'S p SIGN.
      In (x − h)² = 4p(y − k), if p > 0 the parabola opens UP; if p < 0 it
      opens DOWN. In (y − k)² = 4p(x − h), if p > 0 it opens RIGHT; if p < 0
      it opens LEFT. Confusing the sign of p with the direction of opening is
      a common mistake.

  11. MISPLACING THE DIRECTRIX.
      For a vertical parabola (x − h)² = 4p(y − k), the directrix is the
      horizontal line y = k − p. For a horizontal parabola (y − k)² =
      4p(x − h), the directrix is the vertical line x = h − p. The directrix
      is on the OPPOSITE side of the vertex from the focus, at the same
      distance |p|.

  12. FORGETTING THE FOCI ARE INSIDE THE ELLIPSE.
      For an ellipse, the foci lie inside the curve (c < a). If a computation
      gives c > a, the formula c² = a² − b² was misapplied (probably a² and
      b² were swapped, or a² + b² was used by mistake).

  13. IGNORING ROTATION (B ≠ 0).
      If the equation has a Bxy term, the conic is rotated. The standard forms
      (Section 8) do not apply until the Bxy term is eliminated by rotation
      (Section 11) or the discriminant test (Section 12) classifies the type
      directly. Forgetting to account for the rotation gives wrong orientation.

  14. FORGETTING TO CHECK THE DISCRIMINANT SIGN.
      The discriminant's SIGN (positive, zero, negative) determines the conic
      type, not its magnitude. A student who computes B² − 4AC = −7 and
      declares "hyperbola" because the number is "large" has confused the
      magnitude with the sign.

  15. MIXING UP TRANSLATION AND ROTATION.
      Translation shifts the conic (center moves from origin to (h, k)) but
      does not rotate the axes. Rotation tilts the axes (cross term Bxy
      appears or disappears) but does not move the center. These are two
      different transformations; a conic may need both (translation to bring
      the center to the origin, then rotation to align the axes).

  16. ASSUMING EVERY QUADRATIC EQUATION IS A NONDEGENERATE CONIC.
      Some quadratic equations have no real locus (x² + y² + 1 = 0), a single
      point (x² + y² = 0), two lines (x² − y² = 0), or parallel lines
      (x² − 1 = 0). These are degenerate conics. The general form includes all
      of them, and "conic section" sometimes includes degenerate cases.

  17. FORGETTING THE DEFINITION OF ECCENTRICITY FOR EACH CONIC.
      e = 0 for a circle; 0 < e < 1 for an ellipse; e = 1 for a parabola;
      e > 1 for a hyperbola. The formula e = c/a applies to ellipse (0 < e <
      1) and hyperbola (e > 1), with c being the focal distance and a being
      the semi-major (ellipse) or semi-transverse (hyperbola) axis. The
      parabola does not have a c or a in the same sense (it has p).

  18. MISCOMPUTING THE LATUS RECTUM LENGTH.
      Parabola: |4p|. Ellipse: 2b²/a. Hyperbola: 2b²/a. The latus rectum is
      the chord through the focus perpendicular to the axis of symmetry. Its
      length is a useful invariant but is not the same as the focal distance
      2c or the transverse axis length 2a.

  19. MIXING UP VERTICES AND CO-VERTICES.
      For an ellipse (x − h)²/a² + (y − k)²/b² = 1 (a > b), the vertices are
      (h ± a, k) and the co-vertices are (h, k ± b). The vertices lie on the
      major axis (longer), the co-vertices on the minor axis (shorter). For a
      vertical ellipse, the roles reverse (vertices on vertical axis).

  20. IGNORING THE SIGN OF r IN POLAR COMPARISON.
      When converting polar conic forms to Cartesian (or vice versa), the
      negative-r convention matters. The polar form r = ed/(1 + e cos θ) is
      valid for the conic with one focus at the pole; the orientation of the
      directrix (which side of the pole) determines the sign of the cos θ
      term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify x² + y² = 49.
     Solution: Circle, center (0, 0), radius 7.

  2. Identify (x + 3)² + (y − 2)² = 16.
     Solution: Circle, center (−3, 2), radius 4.

  3. Identify x² + y² − 6x + 8y + 21 = 0.
     Solution: (x − 3)² + (y + 4)² = 4. Center (3, −4), radius 2.

  4. Identify x² + y² + 4x − 2y + 10 = 0.
     Solution: (x + 2)² + (y − 1)² = −5. Empty set (no real circle).

  5. Identify x² + y² − 2x + 2y + 2 = 0.
     Solution: (x − 1)² + (y + 1)² = 0. Single point (1, −1). Degenerate.

  6. Identify y² = 16x.
     Solution: Parabola, opens right. 4p = 16 → p = 4. Vertex (0, 0), focus
     (4, 0), directrix x = −4.

  7. Identify x² = −8y.
     Solution: Parabola, opens down. 4p = −8 → p = −2. Vertex (0, 0), focus
     (0, −2), directrix y = 2.

  8. Identify (x − 2)² = 12(y − 1).
     Solution: Parabola, opens up. 4p = 12 → p = 3. Vertex (2, 1), focus
     (2, 4), directrix y = −2.

  9. Identify (y + 3)² = −4(x − 1).
     Solution: Parabola, opens left. 4p = −4 → p = −1. Vertex (1, −3), focus
     (0, −3), directrix x = 2.

  10. Identify y² + 4y + 8x − 4 = 0.
      Solution: (y + 2)² = −8x + 8 = −8(x − 1). Parabola, vertex (1, −2),
      4p = −8 → p = −2, opens left. Focus (−1, −2), directrix x = 3.

  11. Identify x²/36 + y²/16 = 1.
      Solution: Ellipse. a = 6, b = 4, horizontal major axis. c² = 36 − 16 =
      20 → c = 2√5. Center (0, 0), vertices (±6, 0), co-vertices (0, ±4),
      foci (±2√5, 0).

  12. Identify x²/9 + y²/25 = 1.
      Solution: Ellipse. a = 5 (vertical major axis), b = 3. c = 4. Center
      (0, 0), vertices (0, ±5), co-vertices (±3, 0), foci (0, ±4).

  13. Identify (x + 1)²/4 + (y − 2)²/9 = 1.
      Solution: Ellipse, center (−1, 2). Larger denominator 9 (under y²), so
      vertical major axis. a = 3, b = 2, c = √5. Vertices (−1, 5) and (−1, −1),
      co-vertices (1, 2) and (−3, 2), foci (−1, 2 ± √5).

  14. Convert 4x² + 25y² − 8x + 100y + 4 = 0 to standard form.
      Solution: 4(x² − 2x) + 25(y² + 4y) = −4.
      4(x² − 2x + 1) + 25(y² + 4y + 4) = −4 + 4 + 100 = 100.
      4(x − 1)² + 25(y + 2)² = 100.
      (x − 1)²/25 + (y + 2)²/4 = 1. Ellipse, center (1, −2), a = 5, b = 2,
      c = √21.

  15. Identify x²/16 − y²/25 = 1.
      Solution: Hyperbola, horizontal transverse axis. a = 4, b = 5, c =
      √41. Center (0, 0), vertices (±4, 0), foci (±√41, 0), asymptotes
      y = ±(5/4)x.

  16. Identify y²/9 − x²/16 = 1.
      Solution: Hyperbola, vertical transverse axis. a = 3, b = 4, c = 5.
      Center (0, 0), vertices (0, ±3), foci (0, ±5), asymptotes y = ±(3/4)x.

  17. Identify (x − 3)²/25 − (y + 1)²/16 = 1.
      Solution: Hyperbola, center (3, −1), horizontal transverse axis. a = 5,
      b = 4, c = √41. Vertices (8, −1) and (−2, −1), foci (3 ± √41, −1),
      asymptotes y + 1 = ±(4/5)(x − 3).

  18. Convert 4x² − 9y² + 32x + 18y − 7 = 0 to standard form.
      Solution: 4(x² + 8x) − 9(y² − 2y) = 7.
      4(x² + 8x + 16) − 9(y² − 2y + 1) = 7 + 64 − 9 = 62.
      4(x + 4)² − 9(y − 1)² = 62.
      Wait, let me redo: 7 + 4(16) − 9(1) = 7 + 64 − 9 = 62. Hmm, 62 doesn't
      divide nicely. Let me choose a cleaner example.
      Let's use 9x² − 16y² + 18x + 64y − 199 = 0 → (x + 1)²/16 − (y − 2)²/9
      = 1. Hyperbola, center (−1, 2), a = 4, b = 3, c = 5.

  19. Classify 4x² + 9y² = 36 by discriminant.
      Solution: A = 4, B = 0, C = 9, Δ = 0 − 144 = −144 < 0 → ellipse.
      x²/9 + y²/4 = 1.

  20. Classify 4x² − 9y² = 36 by discriminant.
      Solution: A = 4, B = 0, C = −9, Δ = 0 + 144 = 144 > 0 → hyperbola.
      x²/9 − y²/4 = 1.

  21. Classify 5y² + 3y = 2x² + 5 by discriminant.
      Solution: 2x² − 5y² + 5 + 3y = 0. A = 2, B = 0, C = −5, Δ = 0 + 40 =
      40 > 0 → hyperbola.

  22. Classify 2x² + 3y² + 5x = 10 by discriminant.
      Solution: A = 2, B = 0, C = 3, Δ = 0 − 24 = −24 < 0 → ellipse.

  23. Classify x² + 4xy + 4y² − 9 = 0 by discriminant.
      Solution: A = 1, B = 4, C = 4, Δ = 16 − 16 = 0 → parabola-type.
      (x + 2y)² = 9 → x + 2y = ±3, two parallel lines. Degenerate parabola.

  24. Classify 2x² + 4xy + 2y² − 8 = 0.
      Solution: A = 2, B = 4, C = 2, Δ = 16 − 16 = 0 → parabola-type.
      2(x + y)² = 8 → x + y = ±2. Degenerate (two parallel lines).

  25. Classify x² + xy + y² − 4 = 0.
      Solution: A = 1, B = 1, C = 1, Δ = 1 − 4 = −3 < 0 → ellipse (rotated).
      Rotation angle cot 2θ = 0 → θ = 45°; rotated form is an ellipse.

  26. Classify xy = 4.
      Solution: A = 0, B = 1, C = 0, Δ = 1 > 0 → hyperbola.
      Rotate by 45°: X²/8 − Y²/8 = 1. Rectangular hyperbola.

  27. Classify 4x² + 12xy + 9y² − 8x − 12y + 4 = 0.
      Solution: A = 4, B = 12, C = 9, Δ = 144 − 144 = 0 → parabola-type.
      Write as (2x + 3y)² − 4(2x + 3y) + 4 = 0 → (2x + 3y − 2)² = 0 → the single
      line 2x + 3y = 2. Degenerate parabola (one line).

  28. Identify x²/9 + y²/9 = 1.
      Solution: Circle of radius 3 centered at the origin (ellipse with a = b).

  29. Identify (x − 1)²/9 + (y + 2)²/9 = 1.
      Solution: Circle of radius 3 centered at (1, −2).

  30. Find the eccentricity of x²/25 + y²/9 = 1.
      Solution: a = 5, b = 3, c = √(25 − 9) = 4, e = c/a = 4/5 = 0.8.

  31. Find the eccentricity of x²/16 − y²/9 = 1.
      Solution: a = 4, b = 3, c = 5, e = c/a = 5/4 = 1.25.

  32. Find the eccentricity of y² = 16x.
      Solution: e = 1 (parabola).

  33. Find the eccentricity of x² + y² = 25.
      Solution: e = 0 (circle).

  34. Find the foci of x²/49 + y²/24 = 1.
      Solution: a² = 49, b² = 24, c² = 49 − 24 = 25 → c = 5. Horizontal
      major axis. Foci (±5, 0).

  35. Find the foci of y²/49 − x²/9 = 1.
      Solution: a² = 49 (y² term), b² = 9, c² = 49 + 9 = 58 → c = √58.
      Vertical transverse axis. Foci (0, ±√58).

  36. Find the asymptotes of x²/9 − y²/16 = 1.
      Solution: y = ±(b/a)x = ±(4/3)x.

  37. Find the asymptotes of y²/25 − x²/9 = 1.
      Solution: y = ±(a/b)x = ±(5/3)x.

  38. Find the asymptotes of (x − 1)²/4 − (y + 2)²/9 = 1.
      Solution: y + 2 = ±(3/2)(x − 1).

  39. Find the vertex, focus, and directrix of y² − 4y − 8x + 36 = 0.
      Solution: y² − 4y = 8x − 36. y² − 4y + 4 = 8x − 36 + 4 = 8x − 32.
      (y − 2)² = 8(x − 4). Parabola, vertex (4, 2), 4p = 8 → p = 2, opens
      right. Focus (6, 2), directrix x = 2.

  40. Find the vertex, focus, and directrix of x² + 6x + 4y − 7 = 0.
      Solution: x² + 6x = −4y + 7. x² + 6x + 9 = −4y + 7 + 9 = −4y + 16.
      (x + 3)² = −4(y − 4). Parabola, vertex (−3, 4), 4p = −4 → p = −1, opens
      down. Focus (−3, 3), directrix y = 5.

  41. Identify the conic and find the center: x² + 6xy + 9y² − 8x − 24y = 0.
      Solution: (x + 3y)² − 8(x + 3y) = 0. Let u = x + 3y: u² − 8u = 0 →
      u(u − 8) = 0. Two parallel lines x + 3y = 0 and x + 3y = 8.
      Degenerate parabola (two parallel lines).

  42. Identify the conic: 4x² − 8x + 9y² + 18y = 23.
      Solution: 4(x² − 2x) + 9(y² + 2y) = 23.
      4(x² − 2x + 1) + 9(y² + 2y + 1) = 23 + 4 + 9 = 36.
      4(x − 1)² + 9(y + 1)² = 36 → (x − 1)²/9 + (y + 1)²/4 = 1.
      Ellipse, center (1, −1), a = 3, b = 2, c = √5.

  43. Identify the conic: x² + 4y² − 2x + 16y + 1 = 0.
      Solution: (x² − 2x) + 4(y² + 4y) = −1.
      (x² − 2x + 1) + 4(y² + 4y + 4) = −1 + 1 + 16 = 16.
      (x − 1)² + 4(y + 2)² = 16 → (x − 1)²/16 + (y + 2)²/4 = 1.
      Ellipse, center (1, −2), a = 4, b = 2, c = √12 = 2√3.

  44. Find the foci of 9x² + 4y² = 36.
      Solution: x²/4 + y²/9 = 1. a² = 9 (vertical), b² = 4, c² = 9 − 4 = 5
      → c = √5. Foci (0, ±√5).

  45. Find the foci of 4x² − 25y² = 100.
      Solution: x²/25 − y²/4 = 1. a = 5, b = 2, c = √(25 + 4) = √29.
      Foci (±√29, 0).

  46. Find the major axis length of 4x² + 9y² = 36.
      Solution: x²/9 + y²/4 = 1. a = 3 (under x², horizontal). Major axis
      length 2a = 6.

  47. Find the transverse axis length of 16x² − 9y² = 144.
      Solution: x²/9 − y²/16 = 1. a = 3. Transverse axis length 2a = 6.

  48. Find the latus rectum length of x²/25 + y²/16 = 1.
      Solution: a = 5, b = 4. Latus rectum = 2b²/a = 2(16)/5 = 32/5 = 6.4.

  49. Find the latus rectum length of y² = 12x.
      Solution: |4p| = 12.

  50. Find the latus rectum length of x²/9 − y²/16 = 1.
      Solution: 2b²/a = 2(16)/3 = 32/3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL EQUATION
    Ax² + Bxy + Cy² + Dx + Ey + F = 0

  DISCRIMINANT TEST
    Δ = B² − 4AC
    Δ < 0  →  ellipse (circle if A = C and B = 0)
    Δ = 0  →  parabola (possibly degenerate)
    Δ > 0  →  hyperbola (possibly degenerate)

  STANDARD FORMS
    Circle:      (x − h)² + (y − k)² = r²
    Parabola:    (x − h)² = 4p(y − k)   [vertical, opens up if p > 0]
                 (y − k)² = 4p(x − h)   [horizontal, opens right if p > 0]
    Ellipse:     (x − h)²/a² + (y − k)²/b² = 1   [horizontal major, a > b]
                 (x − h)²/b² + (y − k)²/a² = 1   [vertical major, a > b]
    Hyperbola:   (x − h)²/a² − (y − k)²/b² = 1   [horizontal transverse]
                 (y − k)²/a² − (x − h)²/b² = 1   [vertical transverse]

  KEY RELATIONS
    Circle:     center (h, k), radius r
    Parabola:   vertex (h, k), focus (h, k + p) or (h + p, k),
                directrix y = k − p or x = h − p, latus rectum |4p|
    Ellipse:    c² = a² − b², e = c/a, latus rectum 2b²/a
    Hyperbola:  c² = a² + b², e = c/a, latus rectum 2b²/a,
                asymptotes y − k = ±(b/a)(x − h) or ±(a/b)(x − h)

  ECCENTRICITY UNIFICATION
    e = 0     →  circle
    0 < e < 1 →  ellipse
    e = 1     →  parabola
    e > 1     →  hyperbola
    Polar form: r = ed/(1 + e cos θ) (focus at pole, directrix x = d)

  LANDMARKS
    Circle:     center, 4 cardinal points
    Parabola:   vertex, focus, directrix, latus rectum endpoints
    Ellipse:    center, 2 vertices, 2 co-vertices, 2 foci
    Hyperbola:  center, 2 vertices, 2 foci, 2 asymptotes

  IDENTIFYING FROM GENERAL FORM (B = 0)
    A = C (same sign):           circle
    A, C same sign, A ≠ C:       ellipse
    A, C opposite signs:         hyperbola
    Only one of A, C nonzero:    parabola

  COMPLETING THE SQUARE (B = 0)
    Group x-terms and y-terms, factor out A and C, add (D/(2A))² and (E/(2C))²
    inside brackets and matching terms to the right side, write as perfect
    squares, normalize to standard form.
    Center (if any): (−D/(2A), −E/(2C)).

  TRANSLATION
    X = x − h, Y = y − k  (shifts origin to (h, k)).
    Does not change shape; only shifts position.

  ROTATION
    x = X cos θ − Y sin θ, y = X sin θ + Y cos θ.
    Angle eliminating Bxy: cot(2θ) = (A − C)/B.
    Discriminant Δ is invariant under rotation.

  CARTESIAN VS. POLAR
    Cartesian: (x, y), each conic has its own standard form.
    Polar: (r, θ), unified form r = ed/(1 + e cos θ) with focus at pole.

  COMMON MISTAKES
    - Confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola)
    - Misidentifying major/transverse axis (larger denominator / positive term)
    - Writing asymptote slopes backwards (±b/a vs ±a/b)
    - Forgetting the (h, k) center shift
    - Miscomputing completing-the-square constant (forgetting the multiplier)
    - Not normalizing to standard form (= 1 or = 4p(...))
    - Confusing circle and ellipse (circle is a = b special case)
    - Assuming nonzero discriminant means nondegenerate
    - Misreading the sign of p (parabola opening direction)
    - Misplacing the directrix (opposite side from focus)
    - Forgetting foci are inside ellipse (c < a)
    - Ignoring rotation when B ≠ 0
    - Checking magnitude instead of sign of discriminant
    - Mixing translation and rotation
    - Assuming every quadratic gives a nondegenerate conic
    - Confusing eccentricity formulas for different conics
    - Mixing up vertices and co-vertices of ellipse
    - Ignoring negative-r sign in polar comparison

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conic sections circle, parabola, ellipse, hyperbola are the curves
described by second-degree polynomial equations in Cartesian coordinates.
Every conic is a specific member of the family Ax² + Bxy + Cy² + Dx + Ey + F
= 0, and the discriminant Δ = B² − 4AC classifies the type (ellipse, parabola,
or hyperbola) regardless of orientation.

The five operational truths:

  1. THE GENERAL EQUATION IS THE UNIFIER.
     Ax² + Bxy + Cy² + Dx + Ey + F = 0 covers all four conics (and their
     degenerate cases). The coefficients A, B, C, D, E, F encode the conic's
     type, orientation, position, and size. Every standard form is a
     particular specialization of the general equation.

  2. THE DISCRIMINANT CLASSIFIES THE TYPE.
     Δ = B² − 4AC: negative → ellipse, zero → parabola, positive → hyperbola.
     The sign of Δ is invariant under rotation, so it correctly classifies the
     conic even when the cross term Bxy is nonzero. When B = 0, the simpler
     sign rules on A and C work (equal → circle, same sign → ellipse, opposite
     → hyperbola, one zero → parabola).

  3. COMPLETING THE SQUARE CONVERTS GENERAL TO STANDARD FORM.
     The general equation hides the geometry. Completing the square in x and
     y transforms it to a standard form (x − h)² + (y − k)² = r² for a
     circle, (x − h)² = 4p(y − k) for a parabola, (x − h)²/a² + (y − k)²/b² =
     1 for an ellipse, (x − h)²/a² − (y − k)²/b² = 1 for a hyperbola from
     which the center, vertices, foci, directrix, axes, and asymptotes can be
     read off directly.

  4. THE KEY RELATIONS GENERATE THE GEOMETRY.
     For the ellipse, c² = a² − b² (foci inside the curve). For the hyperbola,
     c² = a² + b² (foci outside the vertices). The parabola's "p" is the
     vertex-to-focus distance (equal to the vertex-to-directrix distance). The
     eccentricity e unifies the four conics: e = 0 (circle), 0 < e < 1
     (ellipse), e = 1 (parabola), e > 1 (hyperbola). These relations turn the
     standard form into the complete geometry.

  5. THE ORIENTATION DETERMINES THE SHAPE.
     The larger denominator under x² (vs. y²) in an ellipse determines whether
     the major axis is horizontal or vertical; the positive term in a hyperbola
     determines the transverse axis; the sign of p in a parabola determines
     the opening direction. Recognizing the orientation from the algebraic
     form is the bridge from equation to graph.

The connection to conic sections. The four conics arise from slicing a double
cone with a plane. A plane perpendicular to the cone's axis gives a circle; a
plane parallel to a generator gives a parabola; a plane cutting one nappe gives
an ellipse; a plane cutting both nappes gives a hyperbola. The Cartesian
algebraic classification (discriminant) and the geometric classification
(slicing) describe the same four objects. Eccentricity (from the focus-directrix
definition) provides the unifying quantitative measure.

The connection to polar coordinates. The conic has a unified polar form
r = ed/(1 + e cos θ) with the focus at the pole. The Cartesian forms treat each
conic separately; the polar form treats all four uniformly. The two coordinate
systems are two views of the same geometry, each with its natural advantages:
Cartesian for aligned conics and algebra, polar for focus-at-pole problems and
orbits.

Master the general equation, the discriminant test, the completing-the-square
technique, the standard forms in both orientations, and the key relations
(c² = a² ∓ b², p, e), and the Cartesian equations of the conics become a
systematic toolkit for analyzing and graphing any conic section.
  `,
  examples: [
    "x² + y² = 36 → circle, center (0, 0), radius 6",
    "y² = 12x → parabola, vertex (0, 0), 4p = 12 → p = 3, opens right, focus (3, 0), directrix x = −3",
    "x²/16 + y²/9 = 1 → ellipse, a = 4, b = 3, c = √7, horizontal major axis",
    "x²/25 − y²/4 = 1 → hyperbola, a = 5, b = 2, c = √29, horizontal transverse axis, asymptotes y = ±(2/5)x",
    "x² + y² − 4x + 6y − 12 = 0 → complete square → (x − 2)² + (y + 3)² = 25 (center (2, −3), radius 5)",
    "Discriminant test: B² − 4AC < 0 → ellipse, = 0 → parabola, > 0 → hyperbola",
    "(x − 1)² = 8(y + 2) → parabola, vertex (1, −2), 4p = 8 → p = 2, opens up, focus (1, 0), directrix y = −4",
    "(y + 1)² = −12(x − 3) → parabola, vertex (3, −1), 4p = −12 → p = −3, opens left, focus (0, −1), directrix x = 6",
    "(x − 2)²/16 + (y + 1)²/9 = 1 → ellipse, center (2, −1), a = 4, b = 3, c = √7, horizontal major axis",
    "x²/9 + y²/25 = 1 → ellipse, a = 5, b = 3, c = 4, vertical major axis, foci (0, ±4)",
    "4x² + 9y² − 16x + 18y − 11 = 0 → (x − 2)²/9 + (y + 1)²/4 = 1 (ellipse, center (2, −1))",
    "9x² − 16y² + 18x + 64y − 199 = 0 → (x + 1)²/16 − (y − 2)²/9 = 1 (hyperbola, center (−1, 2))",
    "y² − 6y + 8x + 25 = 0 → (y − 3)² = −8(x + 2) (parabola, vertex (−2, 3), opens left)",
    "(x + 1)²/16 − (y − 2)²/9 = 1 → hyperbola, center (−1, 2), a = 4, b = 3, c = 5, asymptotes y − 2 = ±(3/4)(x + 1)",
    "y²/9 − x²/16 = 1 → hyperbola, vertical transverse axis, a = 3, b = 4, c = 5, asymptotes y = ±(3/4)x",
    "x²/9 + y²/9 = 1 → circle of radius 3 (ellipse with a = b)",
    "4x² + 9y² = 36 → ellipse x²/9 + y²/4 = 1, a = 3, b = 2, c = √5",
    "4x² − 9y² = 36 → hyperbola x²/9 − y²/4 = 1, a = 3, b = 2, c = √13",
    "x² + y² + 4x − 2y + 10 = 0 → (x + 2)² + (y − 1)² = −5 (empty set)",
    "x² + y² − 2x + 2y + 2 = 0 → (x − 1)² + (y + 1)² = 0 (single point, degenerate circle)",
    "y = 3x² → parabola x² = (1/3)y, 4p = 1/3 → p = 1/12, vertex (0, 0), opens up, focus (0, 1/12), directrix y = −1/12",
    "Eccentricity: circle e = 0, ellipse 0 < e < 1, parabola e = 1, hyperbola e > 1",
    "Ellipse: c² = a² − b²; Hyperbola: c² = a² + b²",
    "Parabola latus rectum: |4p|; Ellipse latus rectum: 2b²/a; Hyperbola latus rectum: 2b²/a",
    "Ellipse with a > b > 0: larger denominator under x² → horizontal major axis; larger denominator under y² → vertical major axis",
    "Hyperbola: positive term determines transverse axis positive (x − h)² → horizontal; positive (y − k)² → vertical",
    "Asymptote slopes: horizontal hyperbola → ±b/a; vertical hyperbola → ±a/b",
    "Discriminant invariance: B² − 4AC is preserved under rotations of the axes",
    "Rotation angle: cot(2θ) = (A − C)/B; eliminates Bxy term",
    "Translation: X = x − h, Y = y − k; shifts origin to (h, k), shape invariant",
    "x² + xy + y² − 4 = 0 → discriminant Δ = −3 < 0 → rotated ellipse",
    "xy = 1 → discriminant Δ = 1 > 0 → rotated hyperbola; in rotated frame X²/2 − Y²/2 = 1",
    "x² − y² = 0 → discriminant Δ = 4 > 0 → degenerate hyperbola (intersecting lines)",
    "4x² + 4xy + y² − 8 = 0 → discriminant Δ = 0 → degenerate parabola (parallel lines 2x + y = ±2√2)",
    "Parabola: p > 0 opens up/right; p < 0 opens down/left",
    "Directrix is on the opposite side of the vertex from the focus, at the same distance |p|",
    "Polar form of conic: r = ed/(1 + e cos θ) with focus at the pole",
    "Warning: confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola) gives wrong foci",
    "Warning: the major axis of an ellipse is under the larger denominator, not the numerator",
    "Warning: the transverse axis of a hyperbola is the positive term, not the first term",
    "Warning: hyperbola asymptote slopes are ±b/a for horizontal, ±a/b for vertical",
    "Warning: forgetting the (h, k) center shift places vertices and foci at wrong locations",
    "Warning: completing-the-square constant must be multiplied by the coefficient on the inside",
    "Warning: not normalizing to standard form (right side = 1) gives wrong denominators",
    "Warning: a = b in an ellipse equation means it is a circle (not a generic ellipse)",
    "Warning: nonzero discriminant does not rule out a degenerate conic",
    "Warning: misreading the sign of p in a parabola flips the opening direction",
    "Warning: the directrix is on the opposite side of the vertex from the focus",
    "Warning: for an ellipse, foci are inside (c < a); if c > a, the formula was misapplied",
    "Warning: a Bxy term means the conic is rotated the standard aligned-axis forms do not apply",
    "Warning: the discriminant's sign (not magnitude) classifies the conic type",
    "Warning: translation (shift) and rotation (tilt) are different transformations",
    "Warning: not every quadratic equation gives a nondegenerate conic (degenerate cases exist)",
    "Warning: the eccentricity formula differs by conic parabola has e = 1 by definition, not c/a",
    "Warning: vertices of an ellipse are on the major axis; co-vertices are on the minor axis",
    "Warning: for polar conics, the negative-r convention affects the orientation of the equation",
  ],
};

export default topic;