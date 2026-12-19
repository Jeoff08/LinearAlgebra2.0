// filename: PropertiesOfConics.ts

const topic = {
  id: "properties-of-conics",
  title: "Properties of Conics",
  summary:
    "An expanded, self-contained guide to the properties of conic sections: circles, parabolas, ellipses and hyperbolas. It develops the double-cone definition, the general second-degree equation and its discriminant test, the complete geometric anatomy of each conic (center, vertices, co-vertices, foci, directrix, axes, asymptotes, latus rectum), the eccentricity classification, the focus-directrix definition, the symmetries, the algebraic identification rules, the major-parts comparison table, the standard formulas (c² = a² − b² for ellipses, c² = a² + b² for hyperbolas, e = c/a), the real-life applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Conics, or conic sections, are the curves obtained when a plane intersects a
double cone (two cones joined at their tips) at different angles. The four
nondegenerate conics are the circle, the parabola, the ellipse and the
hyperbola; the degenerate cases include a point, a line, two intersecting
lines, two parallel lines, and the empty set. Every conic is described by a
second-degree equation in two variables, and every conic has a characteristic
set of geometric features center, vertices, foci, directrix, axes,
asymptotes, latus rectum together with an eccentricity that classifies it
and measures how far it departs from a circle.

This guide develops the definitions, the classification tools, the geometric
anatomy of each conic, the standard formulas, the applications, the common
mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane, the four quadrants, and the distance
    formula: d = √((x₂ − x₁)² + (y₂ − y₁)²);
  - the midpoint formula: ((x₁ + x₂)/2, (y₁ + y₂)/2);
  - algebraic manipulation of quadratic expressions, including completing the
    square: ax² + bx + c = a(x + b/(2a))² + (c − b²/(4a));
  - the standard forms of the four conics (they are reviewed here, but prior
    exposure helps);
  - the notion of a locus: the set of all points satisfying a geometric
    condition;
  - the Pythagorean theorem and the definition of absolute value;
  - the basic trigonometric functions and their graphs (for the polar-conic
    connection, noted briefly).

The two algebraic skills used most heavily are COMPLETING THE SQUARE (to
convert a general equation into standard form) and FACTORING / sign analysis
(to identify the conic type from its equation).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT ARE CONIC SECTIONS?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE DOUBLE-CONE PICTURE

Imagine two identical right circular cones joined at their vertices (tips),
sharing the same axis of symmetry. This is a "double cone" or "double nappe"
(two nappes meeting at the apex). Now slice the double cone by a flat plane.
Depending on the angle of the plane relative to the cone's axis, the
intersection is one of five shapes:

  ANGLE OF THE CUTTING PLANE                     RESULTING CONIC
  ─────────────────────────────────────────────  ────────────────────────
  perpendicular to the axis                      circle
  parallel to one generator (slant) of the cone  parabola
  cutting one nappe at an angle (not parallel)   ellipse
  cutting both nappes                            hyperbola
  through the apex                               degenerate conic
                                                 (point, line, pair of lines)

The double-cone picture is the historical and geometric origin of the term
"conic section." It also reveals why the four curves share algebraic
properties (all satisfy a second-degree equation) yet behave differently
(closed vs. open, one branch vs. two).

EQUIVALENT DEFINITIONS

Each conic also has an equivalent "locus" definition in the plane:

  - Circle:      set of points at a fixed distance (the radius) from a fixed
                 point (the center).
  - Parabola:    set of points equidistant from a fixed point (the focus) and
                 a fixed line (the directrix).
  - Ellipse:     set of points for which the SUM of the distances to two fixed
                 points (the foci) is a constant.
  - Hyperbola:   set of points for which the ABSOLUTE DIFFERENCE of the
                 distances to two fixed points (the foci) is a constant.

The focus-directrix definition (Section 9) unifies the four conics through the
eccentricity e, and the polar form r = ed/(1 + e cos θ) (Section 16) makes the
unification explicit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL SECOND-DEGREE EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every conic (nondegenerate or degenerate) is described by a second-degree
polynomial equation in two variables:

  Ax² + Bxy + Cy² + Dx + Ey + F = 0

where A, B, C, D, E, F are real constants, and at least one of A, B, C is
nonzero. This is called the GENERAL EQUATION of a conic.

THE ROLE OF EACH COEFFICIENT

  - A (coefficient of x²): determines the horizontal "width" of the conic and
    whether the x²-term contributes positively or negatively.
  - C (coefficient of y²): determines the vertical "width" and its sign.
  - B (coefficient of xy): the CROSS-PRODUCT TERM. When B ≠ 0, the conic is
    ROTATED relative to the coordinate axes (its axes of symmetry are not
    parallel to the x- and y-axes). When B = 0, the conic is ALIGNED with the
    coordinate axes (axes horizontal and vertical).
  - D (coefficient of x): contributes to a horizontal translation of the
    conic's center.
  - E (coefficient of y): contributes to a vertical translation of the center.
  - F (constant term): affects the size and the position relative to the
    origin; with the other coefficients fixed, changing F grows or shrinks the
    conic (or makes it degenerate).

THE FOUR STANDARD ALIGNED FORMS (B = 0)

When B = 0, the equation simplifies to Ax² + Cy² + Dx + Ey + F = 0. The signs
of A and C determine the conic type:

  - A = C (both nonzero, same sign):            CIRCLE
  - A and C same sign, A ≠ C:                   ELLIPSE
  - A and C opposite signs:                     HYPERBOLA
  - One of A, C is zero (only one squared):     PARABOLA

The full classification is given by the discriminant test (Section 13), which
also handles the rotated case B ≠ 0.

DEGENERATE CASES

The general equation can also describe degenerate conics:

  - A POINT:             x² + y² = 0 (single point at the origin).
  - A LINE:              x² = 0 (the y-axis, counted twice).
  - TWO INTERSECTING LINES:  x² − y² = 0 → y = ±x.
  - TWO PARALLEL LINES:   x² − 1 = 0 → x = ±1.
  - THE EMPTY SET:        x² + y² + 1 = 0 (no real solutions).

These degenerate cases arise when the quadratic equation factors, when a
"radius" is zero or imaginary, or when a parabola-type equation has no
solutions. The discriminant test identifies the TYPE (ellipse-type, parabola-
type, hyperbola-type) but not whether the conic is degenerate; completing the
square reveals degeneracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE FOUR MAIN CONICS OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONIC       BASIC SHAPE        DEFINING PROPERTY
  ──────────  ─────────────────  ────────────────────────────────────────
  Circle      round, closed      every point equidistant from the center
  Parabola    U-shaped, open     every point equidistant from focus and
                                 directrix
  Ellipse     oval, closed       sum of distances to two foci is constant
  Hyperbola   two open branches  absolute difference of distances to two
                                 foci is constant

Each conic has its own set of geometric features. The table below previews the
"major parts" (Section 11 develops this in detail):

  CONIC       CENTER  VERTICES  FOCI       DIRECTRIX  AXES OF        ASYMPTOTES
                                               SYMMETRY
  ──────────  ──────  ────────  ─────────  ─────────  ─────────────  ──────────
  Circle      yes     none      center     not used   infinitely     no
                               (special)               many
  Parabola    no      one       one        one        one            no
  Ellipse     yes     two       two        two        two            no
  Hyperbola   yes     two       two        two        two            yes

The "asymptotes" of a hyperbola are the two straight lines that the branches
approach as they extend to infinity (they are never actually reached).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PROPERTIES OF A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A circle is the set of all points at a fixed distance (the radius
r) from a fixed point (the center (h, k)).

STANDARD EQUATION

  (x − h)² + (y − k)² = r²

where (h, k) is the center and r > 0 is the radius.

GENERAL FORM

  x² + y² + Dx + Ey + F = 0

The defining algebraic signature of a circle: x² and y² have EQUAL coefficients
(both can be normalized to 1) and the SAME sign; the cross term Bxy is absent.

KEY FEATURES

  - Center: (h, k).
  - Radius: r = √((x − h)² + (y − k)²) for any point on the circle.
  - Diameter: 2r.
  - Circumference: 2πr.
  - Area: πr².
  - Equation of a circle centered at the origin: x² + y² = r².

FROM GENERAL TO STANDARD COMPLETING THE SQUARE

  Given x² + y² + Dx + Ey + F = 0:

    (x² + Dx) + (y² + Ey) = −F
    (x² + Dx + (D/2)²) + (y² + Ey + (E/2)²) = −F + (D/2)² + (E/2)²
    (x + D/2)² + (y + E/2)² = (D² + E²)/4 − F.

  Therefore:

    center: (−D/2, −E/2),
    radius²: (D² + E²)/4 − F,
    radius: √((D² + E²)/4 − F)      (requires the radicand > 0).

  If the radicand is 0: degenerate circle (single point).
  If the radicand is negative: empty set (no real circle).

SYMMETRY

  A circle is symmetric about:

  - the horizontal line through its center (y = k);
  - the vertical line through its center (x = h);
  - EVERY diameter (infinitely many axes of symmetry).

The center is a point of symmetry: reflecting the circle through its center
gives the same circle.

ECCENTRICITY

  e = 0.

The circle is the special case of the ellipse in which both foci coincide at
the center (so c = 0, e = c/a = 0).

WORKED EXAMPLE 4.1 identify a circle
  Identify (x − 3)² + (y + 2)² = 16.
    Standard circle form. Center (3, −2), radius r = √16 = 4.
    Eccentricity e = 0.

WORKED EXAMPLE 4.2 expand and identify
  Expand (x − 3)² + (y + 2)² = 16 to general form.
    x² − 6x + 9 + y² + 4y + 4 = 16
    x² + y² − 6x + 4y + 13 − 16 = 0
    x² + y² − 6x + 4y − 3 = 0.
    The x² and y² coefficients are equal (both 1) with the same sign → circle. ✓

WORKED EXAMPLE 4.3 complete the square
  Convert x² + y² − 4x + 6y − 12 = 0 to standard form.
    (x² − 4x + 4) + (y² + 6y + 9) = 12 + 4 + 9 = 25.
    (x − 2)² + (y + 3)² = 25.
    Center (2, −3), radius 5.

WORKED EXAMPLE 4.4 a degenerate circle
  Identify x² + y² + 2x − 6y + 10 = 0.
    D = 2, E = −6, F = 10.
    (D² + E²)/4 − F = (4 + 36)/4 − 10 = 10 − 10 = 0.
    Radius is 0 → single point (−1, 3). Degenerate circle.

WORKED EXAMPLE 4.5 an empty circle
  Identify x² + y² + 4x − 2y + 10 = 0.
    (D² + E²)/4 − F = (16 + 4)/4 − 10 = 5 − 10 = −5 < 0.
    No real points. Empty set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. PROPERTIES OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A parabola is the set of all points equidistant from a fixed point
(the focus) and a fixed line (the directrix).

STANDARD FORMS

  VERTICAL PARABOLA (opens up or down):

    (x − h)² = 4p(y − k)

  HORIZONTAL PARABOLA (opens right or left):

    (y − k)² = 4p(x − h)

where (h, k) is the vertex and p is the signed distance from the vertex to the
focus (also from the vertex to the directrix, in the opposite direction).

OBSERVATION the algebraic signature of a parabola is that only ONE variable
is squared; the other appears linearly.

KEY FEATURES VERTICAL PARABOLA (x − h)² = 4p(y − k)

  - Vertex: (h, k) the turning point of the parabola.
  - Axis of symmetry: the vertical line x = h.
  - Focus: (h, k + p) inside the parabola (concave side).
  - Directrix: the horizontal line y = k − p outside the parabola.
  - Direction of opening:
      p > 0 → opens UP,
      p < 0 → opens DOWN.
  - Latus rectum: the chord through the focus perpendicular to the axis;
    its length is |4p|.
  - Focal length: |p| (distance from vertex to focus).
  - Focal parameter: |p| = the same distance from vertex to directrix.

KEY FEATURES HORIZONTAL PARABOLA (y − k)² = 4p(x − h)

  - Vertex: (h, k).
  - Axis of symmetry: the horizontal line y = k.
  - Focus: (h + p, k).
  - Directrix: the vertical line x = h − p.
  - Direction of opening:
      p > 0 → opens RIGHT,
      p < 0 → opens LEFT.
  - Latus rectum length: |4p|.

RELATIONSHIP WITH THE y = ax² FORM

  If y = ax², write x² = (1/a)y = 4p y with p = 1/(4a). So the vertex is
  (0, 0), the focus is (0, 1/(4a)), and the directrix is y = −1/(4a). Larger
  |a| → smaller |p| → "narrower" parabola. Smaller |a| → larger |p| →
  "wider" parabola.

SYMMETRY

  A parabola is symmetric about its axis of symmetry only (one axis). It does
  NOT have a second axis of symmetry and it does NOT have a center of symmetry
  (the center is not a well-defined feature of a parabola).

ECCENTRICITY

  e = 1.

By definition, every point on the parabola is equidistant from the focus and
directrix; the focus-directrix ratio is exactly 1.

WORKED EXAMPLE 5.1 vertical parabola
  Identify (x − 1)² = 8(y + 2).
    Compare to (x − h)² = 4p(y − k): h = 1, k = −2, 4p = 8 → p = 2.
    Vertex (1, −2); opens up; axis x = 1; focus (1, 0); directrix y = −4;
    latus rectum length 8; eccentricity 1.

WORKED EXAMPLE 5.2 horizontal parabola
  Identify (y + 1)² = −12(x − 3).
    Compare to (y − k)² = 4p(x − h): h = 3, k = −1, 4p = −12 → p = −3.
    Vertex (3, −1); opens left; axis y = −1; focus (0, −1); directrix x = 6;
    latus rectum length 12; eccentricity 1.

WORKED EXAMPLE 5.3 parabola from general form
  Convert y² − 6y + 8x + 25 = 0 to standard form and identify all features.
    y² − 6y = −8x − 25.
    Complete square in y: (y − 3)² − 9 = −8x − 25 → (y − 3)² = −8x − 16
    = −8(x + 2).
    Vertex (−2, 3); opens left; 4p = −8 → p = −2; focus (−4, 3); directrix
    x = 0; axis y = 3; latus rectum length 8.

WORKED EXAMPLE 5.4 simple upward parabola
  Identify y = 3x².
    Rewrite x² = y/3 = 4p y → p = 1/12.
    Vertex (0, 0); opens up; focus (0, 1/12); directrix y = −1/12; latus
    rectum length 1/3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. PROPERTIES OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. An ellipse is the set of all points P for which the SUM of the
distances from P to two fixed points (the foci) is constant. The constant
equals 2a, where a is the semi-major axis (half of the major axis length).

STANDARD FORMS (both with a > b > 0)

  HORIZONTAL MAJOR AXIS:

    (x − h)²/a² + (y − k)²/b² = 1

  VERTICAL MAJOR AXIS:

    (x − h)²/b² + (y − k)²/a² = 1

where (h, k) is the center, a is the semi-major axis (half the length of the
longer axis), and b is the semi-minor axis (half the length of the shorter
axis).

IDENTIFICATION TRICK find the major axis by locating the LARGER denominator:

  - larger denominator under (x − h)² → major axis HORIZONTAL;
  - larger denominator under (y − k)² → major axis VERTICAL.

The number a is the square root of the LARGER denominator; b is the square
root of the SMALLER denominator. Then c = √(a² − b²) is the distance from the
center to each focus.

KEY FEATURES HORIZONTAL ELLIPSE

  - Center: (h, k).
  - Major axis: horizontal, length 2a.
  - Minor axis: vertical, length 2b.
  - Vertices (ends of the major axis): (h ± a, k).
  - Co-vertices (ends of the minor axis): (h, k ± b).
  - Foci: (h ± c, k), where c² = a² − b².
  - Eccentricity: e = c/a, with 0 < e < 1.
  - Latus rectum length: 2b²/a.

KEY FEATURES VERTICAL ELLIPSE

  - Center: (h, k).
  - Major axis: vertical, length 2a.
  - Minor axis: horizontal, length 2b.
  - Vertices: (h, k ± a).
  - Co-vertices: (h ± b, k).
  - Foci: (h, k ± c), with c² = a² − b².
  - Eccentricity: e = c/a, with 0 < e < 1.
  - Latus rectum length: 2b²/a.

THE FOCAL RELATION

  c² = a² − b².

This is the fundamental relation for ellipses. Because a > b, we get c < a
(and c > 0), so the foci are INSIDE the ellipse, on the major axis, at
distance c from the center.

FOCI INSIDE THE CURVE

  The ellipse condition is that, for every point P on the ellipse,
  distance(P, F₁) + distance(P, F₂) = 2a. Because the sum of the two focal
  distances is 2a and the foci are on the major axis at distance c < a from
  the center, the foci lie strictly inside the ellipse.

SYMMETRY

  An ellipse is symmetric about:

  - the horizontal line through its center (y = k);
  - the vertical line through its center (x = h);
  - the center (h, k) a point of symmetry.

An ellipse has TWO axes of symmetry (major and minor) and one center of
symmetry.

ECCENTRICITY

  e = c/a, with 0 < e < 1.

  - e → 0: the ellipse approaches a circle.
  - e → 1⁻: the ellipse becomes very elongated.

The circle is the limiting ellipse with c = 0 (foci coincide at the center),
so e = 0.

WORKED EXAMPLE 6.1 horizontal ellipse
  Identify and describe x²/25 + y²/9 = 1.
    Larger denominator 25 > 9 is under x² → major axis horizontal.
    a = √25 = 5, b = √9 = 3, c² = 25 − 9 = 16 → c = 4.
    Center (0, 0); vertices (±5, 0); co-vertices (0, ±3); foci (±4, 0);
    eccentricity e = 4/5 = 0.8; latus rectum 2b²/a = 18/5.

WORKED EXAMPLE 6.2 vertical ellipse
  Identify and describe x²/9 + y²/25 = 1.
    Larger denominator 25 is under y² → major axis vertical.
    a = 5, b = 3, c = 4.
    Center (0, 0); vertices (0, ±5); co-vertices (±3, 0); foci (0, ±4);
    eccentricity e = 4/5 = 0.8.

WORKED EXAMPLE 6.3 translated ellipse
  Identify and describe (x − 2)²/16 + (y + 1)²/9 = 1.
    Center (2, −1). Larger denominator 16 under (x − 2)² → major axis
    horizontal. a = 4, b = 3, c = √7.
    Vertices (2 ± 4, −1) = (6, −1) and (−2, −1).
    Co-vertices (2, −1 ± 3) = (2, 2) and (2, −4).
    Foci (2 ± √7, −1).
    Eccentricity e = √7/4 ≈ 0.661.

WORKED EXAMPLE 6.4 ellipse from general form
  Convert 4x² + 9y² − 16x + 18y − 11 = 0 to standard form.
    4(x² − 4x) + 9(y² + 2y) = 11.
    4(x² − 4x + 4) + 9(y² + 2y + 1) = 11 + 16 + 9 = 36.
    4(x − 2)² + 9(y + 1)² = 36.
    (x − 2)²/9 + (y + 1)²/4 = 1.
    Center (2, −1); a = 3 (horizontal major axis); b = 2; c = √5.
    Vertices (5, −1) and (−1, −1); co-vertices (2, 1) and (2, −3); foci
    (2 ± √5, −1); e = √5/3 ≈ 0.745.

WORKED EXAMPLE 6.5 the circle as a limiting ellipse
  Identify x²/9 + y²/9 = 1.
    Denominators are equal (both 9), so a = b = 3, c = 0.
    The ellipse degenerates to the circle x² + y² = 9 (radius 3).
    Eccentricity e = 0. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. PROPERTIES OF A HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DEFINITION. A hyperbola is the set of all points P for which the ABSOLUTE
DIFFERENCE of the distances from P to two fixed points (the foci) is a
constant. The constant equals 2a, where a is the semi-transverse axis.

STANDARD FORMS

  HORIZONTAL TRANSVERSE AXIS (opens left and right):

    (x − h)²/a² − (y − k)²/b² = 1

  VERTICAL TRANSVERSE AXIS (opens up and down):

    (y − k)²/a² − (x − h)²/b² = 1

where (h, k) is the center, a is the semi-transverse axis (the positive term),
and b is the semi-conjugate axis (the negative term).

IDENTIFICATION TRICK the POSITIVE term identifies the transverse axis:

  - positive (x − h)² term → transverse axis HORIZONTAL (opens left and right);
  - positive (y − k)² term → transverse axis VERTICAL (opens up and down).

KEY FEATURES HORIZONTAL HYPERBOLA

  - Center: (h, k).
  - Transverse axis: horizontal, length 2a.
  - Conjugate axis: vertical, length 2b.
  - Vertices (ends of the transverse axis): (h ± a, k).
  - Foci: (h ± c, k), where c² = a² + b².
  - Asymptotes: y − k = ±(b/a)(x − h) (two lines through the center).
  - Eccentricity: e = c/a, with e > 1.
  - Latus rectum length: 2b²/a.

KEY FEATURES VERTICAL HYPERBOLA

  - Center: (h, k).
  - Transverse axis: vertical, length 2a.
  - Conjugate axis: horizontal, length 2b.
  - Vertices: (h, k ± a).
  - Foci: (h, k ± c), with c² = a² + b².
  - Asymptotes: y − k = ±(a/b)(x − h).
  - Eccentricity: e = c/a, with e > 1.
  - Latus rectum length: 2b²/a.

THE FOCAL RELATION

  c² = a² + b².

This is the fundamental relation for hyperbolas. Because c² > a², we get c > a,
so the foci lie OUTSIDE the vertices (on the extension of the transverse axis,
farther from the center than the vertices).

ASYMPTOTES

The hyperbola's two branches approach two straight lines the asymptotes
as they extend to infinity. The asymptotes pass through the center (h, k):

  - For a horizontal hyperbola: slopes ±b/a (steeper or flatter depending on
    the ratio b/a);
  - For a vertical hyperbola: slopes ±a/b.

A useful construction: draw the "central rectangle" with corners at
(h ± a, k ± b) for a horizontal hyperbola (or (h ± b, k ± a) for a vertical
hyperbola). The asymptotes are the extended diagonals of this rectangle.

The branches approach the asymptotes but never actually meet them (the
distance to each asymptote tends to 0 as the curve extends to infinity).

CONJUGATE HYPERBOLAS

The hyperbolas (x − h)²/a² − (y − k)²/b² = 1 and (y − k)²/b² − (x − h)²/a² =
1 are CONJUGATE: they share the same asymptotes and the same central rectangle,
with the roles of a and b swapped. The transverse axis of one is the conjugate
axis of the other.

SYMMETRY

A hyperbola is symmetric about:

  - the horizontal line through its center (y = k);
  - the vertical line through its center (x = h);
  - the center (h, k) a point of symmetry.

A hyperbola has TWO axes of symmetry (transverse and conjugate) and one center
of symmetry.

ECCENTRICITY

  e = c/a, with e > 1.

  - e close to 1: the hyperbola is "tight" (narrow branches).
  - e → ∞: the hyperbola widens (branches approach straight lines through
    the center degenerate case).

WORKED EXAMPLE 7.1 horizontal hyperbola
  Identify and describe x²/16 − y²/9 = 1.
    Positive term is x²/16 → transverse axis horizontal.
    a = 4, b = 3, c² = 16 + 9 = 25 → c = 5.
    Center (0, 0); vertices (±4, 0); foci (±5, 0); asymptotes y = ±(3/4)x;
    eccentricity e = 5/4 = 1.25; latus rectum 2(9)/4 = 9/2.

WORKED EXAMPLE 7.2 vertical hyperbola
  Identify and describe y²/9 − x²/16 = 1.
    Positive term is y²/9 → transverse axis vertical.
    a = 3, b = 4, c = 5.
    Center (0, 0); vertices (0, ±3); foci (0, ±5); asymptotes y = ±(3/4)x;
    eccentricity e = 5/3 ≈ 1.667.

WORKED EXAMPLE 7.3 translated hyperbola
  Identify and describe (x + 1)²/16 − (y − 2)²/9 = 1.
    Positive term is (x + 1)²/16 → transverse axis horizontal.
    Center (−1, 2); a = 4, b = 3, c = 5.
    Vertices (3, 2) and (−5, 2); foci (4, 2) and (−6, 2); asymptotes
    y − 2 = ±(3/4)(x + 1); eccentricity e = 5/4.

WORKED EXAMPLE 7.4 hyperbola from general form
  Convert 9x² − 16y² + 18x + 64y − 199 = 0 to standard form.
    9(x² + 2x) − 16(y² − 4y) = 199.
    9(x² + 2x + 1) − 16(y² − 4y + 4) = 199 + 9(1) − 16(4) = 199 + 9 − 64
    = 144.
    9(x + 1)² − 16(y − 2)² = 144.
    (x + 1)²/16 − (y − 2)²/9 = 1.
    Center (−1, 2); a = 4, b = 3, c = 5 (horizontal transverse axis).
    Vertices (3, 2) and (−5, 2); foci (4, 2) and (−6, 2); asymptotes
    y − 2 = ±(3/4)(x + 1).

WORKED EXAMPLE 7.5 rectangular hyperbola
  Identify x² − y² = 9.
    a = b = 3, c = √(9 + 9) = √18 = 3√2.
    Center (0, 0); vertices (±3, 0); foci (±3√2, 0); asymptotes y = ±x (which
    are perpendicular, since slopes are ±1);
    eccentricity e = c/a = 3√2/3 = √2 ≈ 1.414.
    When a = b, the hyperbola is RECTANGULAR (asymptotes are perpendicular).

WORKED EXAMPLE 7.6 the degenerate hyperbola
  Identify x² − y² = 0.
    (x − y)(x + y) = 0 → x = y or x = −y.
    Two intersecting lines through the origin.
    The discriminant B² − 4AC = 0 + 4 = 4 > 0 → hyperbola-type (degenerate). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. ECCENTRICITY OF THE CONICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Eccentricity is the single most important classifier of the conics: it
measures how far the conic departs from a circle (e = 0).

  CONIC       ECCENTRICITY    DEFINITION
  ──────────  ──────────────  ───────────────────────────────────────
  Circle      e = 0           e = c/a with c = 0
  Ellipse     0 < e < 1       e = c/a with c² = a² − b²
  Parabola    e = 1           e = (distance to focus)/(distance to directrix)
  Hyperbola   e > 1           e = c/a with c² = a² + b²

A NOTE ABOUT THE CIRCLE

  For the circle, the formulas c² = a² − b² and e = c/a are valid with a = b
  and c = 0, giving e = 0. In practice the circle is treated as a special
  ellipse (both foci coincide at the center).

  In the focus-directrix polar form (Section 16), e = 0 makes the equation
  degenerate to r = 0 (a single point), so the circle is handled separately
  (as r = constant, or r = 2a cos θ, r = 2a sin θ when the circle passes
  through the pole).

THE ORDERING BY ECCENTRICITY

  e = 0:        circle (perfectly round)
  0 < e < 1:    ellipse (oval)
  e = 1:        parabola (open, one branch)
  e > 1:        hyperbola (open, two branches)
  e → ∞:        hyperbola approaching two lines

The circle is the least eccentric (0), the hyperbola the most eccentric (> 1),
and the parabola sits at the boundary e = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE FOCUS-DIRECTRIX DEFINITION AND ITS RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The focus-directrix definition unifies all four conics through the ratio e:

  For any point P on the conic:

    e = (distance from P to focus) / (distance from P to directrix).

Equivalently:

  distance(P, focus) = e · distance(P, directrix).

THE FOUR CASES

  e = 0:    CIRCLE. The focus-directrix form is degenerate (the "focus" is
            the center and the "directrix" is infinitely far away).
  0 < e < 1: ELLIPSE. The point is closer to the focus than to the directrix
            (ratio < 1).
  e = 1:    PARABOLA. The point is equidistant from the focus and directrix
            (ratio = 1).
  e > 1:    HYPERBOLA. The point is farther from the directrix than from the
            focus (ratio > 1).

THE POLAR FORM (a preview)

When the focus is placed at the pole, the focus-directrix definition yields
the polar conic equation

  r = ed / (1 + e cos θ)   (or with sin θ, or with the sign flipped),

where d is the distance from the focus to the directrix. This is the subject
of a companion topic; the focus-directrix ratio e is the same eccentricity
that classifies the conic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SYMMETRY OF THE CONICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each conic has a characteristic symmetry structure.

  CONIC       AXES OF SYMMETRY                    POINT OF SYMMETRY
  ──────────  ──────────────────────────────────  ──────────────────────
  Circle      infinitely many (every diameter)    the center
  Parabola    one (the axis of symmetry)          none
  Ellipse     two (major axis, minor axis)        the center
  Hyperbola   two (transverse, conjugate axis)    the center

DEFINITIONS

  - An AXIS OF SYMMETRY is a line such that reflecting the curve across the
    line gives the same curve.
  - A POINT OF SYMMETRY is a point such that reflecting the curve through the
    point (a 180° rotation) gives the same curve.

OBSERVATIONS

  - The CIRCLE is the most symmetric: it is invariant under reflection across
    every line through its center, and under rotation through every angle
    about its center.
  - The PARABOLA has only one axis of symmetry (the line through the vertex
    and the focus) and NO point of symmetry. It is NOT symmetric about any
    other line.
  - The ELLIPSE has two axes of symmetry (the major and minor axes) and one
    point of symmetry (the center). The two axes are perpendicular.
  - The HYPERBOLA has two axes of symmetry (the transverse and conjugate axes,
    through the center) and one point of symmetry (the center). The two axes
    are perpendicular. The asymptotes are also lines through the center, but
    they are NOT axes of symmetry (they are the asymptotes of the curve, not
    lines about which it is symmetric in the same sense).

SYMMETRY IN THE STANDARD EQUATIONS

  - Circle: (x − h)² + (y − k)² = r² is invariant under x − h → −(x − h) (the
    y-axis reflection about the line x = h) and under y − k → −(y − k) (the
    x-axis reflection about y = k).
  - Parabola: (x − h)² = 4p(y − k) is invariant under x − h → −(x − h)
    (reflection about the vertical line x = h, the axis of symmetry). It is
    NOT invariant under y − k → −(y − k) unless p = 0 (degenerate).
  - Ellipse: (x − h)²/a² + (y − k)²/b² = 1 is invariant under both x − h → −(x
    − h) and y − k → −(y − k), so it has two axes of symmetry (x = h and
    y = k).
  - Hyperbola: (x − h)²/a² − (y − k)²/b² = 1 is invariant under both x − h →
    −(x − h) and y − k → −(y − k), so it has two axes of symmetry (x = h and
    y = k).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE MAJOR PARTS OF THE CONICS COMPLETE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PART                CIRCLE      PARABOLA     ELLIPSE     HYPERBOLA
  ──────────────────  ──────────  ───────────  ──────────  ──────────
  Center              yes         no           yes         yes
  Vertex / Vertices   no          one          two         two
  Co-vertex/-ices     no          no           two         no
  Focus / Foci        center      one          two         two
  Directrix           not used    one          two         two
  Axis / Axes of      infinitely  one          two         two
    symmetry          many
  Asymptotes          no          no           no          yes
  Transverse axis     n/a         no           no          yes
  Conjugate axis      n/a         no           no          yes
  Major axis          no          no           yes         no
  Minor axis          no          no           yes         no
  Latus rectum        diameter    yes          yes         yes
  Eccentricity e      0           1            0 < e < 1   e > 1

A FEW CLARIFICATIONS

  - CIRCLE: has no "vertices" in the conic-section sense (because every point
    is at the same distance from the center, so no point is distinguished as an
    "end of the major axis"). The "focus" degenerates to the center.
  - PARABOLA: has one vertex (the turning point), one focus, one directrix,
    one axis of symmetry. It has no center (the reflection that would map the
    parabola onto itself is about the axis of symmetry, not about a point).
  - ELLIPSE: has two vertices (ends of the major axis), two co-vertices (ends
    of the minor axis), two foci, two directrices (each paired with a focus),
    two axes of symmetry (major and minor), and one center.
  - HYPERBOLA: has two vertices (ends of the transverse axis), two foci, two
    directrices (each paired with a focus), two axes of symmetry (transverse
    and conjugate), one center, and two asymptotes.

THE LATUS RECTUM

The LATUS RECTUM is the chord through a focus, perpendicular to the axis of
symmetry (major axis for the ellipse, transverse axis for the hyperbola, axis
of symmetry for the parabola), with endpoints on the curve.

  - Parabola: length |4p|.
  - Ellipse: length 2b²/a.
  - Hyperbola: length 2b²/a.

The semi-latus rectum (half of the latus rectum) is the numerator p = ed of
the polar conic equation (when the focus is at the pole).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMPARING THE STANDARD EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONIC       STANDARD EQUATION
  ──────────  ────────────────────────────────────────────────────────────
  Circle      (x − h)² + (y − k)² = r²
  Parabola    (x − h)² = 4p(y − k)  or  (y − k)² = 4p(x − h)
  Ellipse     (x − h)²/a² + (y − k)²/b² = 1   [horizontal major]
              (x − h)²/b² + (y − k)²/a² = 1   [vertical major]
  Hyperbola   (x − h)²/a² − (y − k)²/b² = 1   [horizontal transverse]
              (y − k)²/a² − (x − h)²/b² = 1   [vertical transverse]

THE ALGEBRAIC SIGNATURES

  - CIRCLE: both x² and y² present with EQUAL coefficients and SAME sign; no
    xy term. The right-hand side is a positive constant (after completing the
    square and normalizing).
  - PARABOLA: only ONE variable is squared; the other is linear. No xy term.
  - ELLIPSE: both x² and y² present with SAME sign (same-side denominators
    after normalization); different denominators. No xy term.
  - HYPERBOLA: both x² and y² present with OPPOSITE signs. No xy term.

These signatures are the basis of the quick identification rules (Section 13)
and the discriminant test (Section 14).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. HOW TO IDENTIFY A CONIC FROM ITS EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the equation is close to standard form (B = 0, or after rotation), the
identification is immediate:

  SIGNATURE OF THE EQUATION                          CONIC
  ─────────────────────────────────────────────────  ──────────────
  Only ONE variable squared (x² or y², not both)     parabola
  Both x² and y², EQUAL coefficients, SAME sign      circle
  Both x² and y², SAME sign, DIFFERENT coefficients  ellipse
  Both x² and y², OPPOSITE signs                     hyperbola

EXAMPLES OF QUICK IDENTIFICATION

  x² = 4y                  → only x² squared     → parabola
  y² = 12x                 → only y² squared     → parabola
  x² + y² = 25             → equal coefficients  → circle
  x²/9 + y²/4 = 1          → same sign, diff den → ellipse
  4x² + 9y² = 36           → same sign, diff coeff → ellipse
  x²/9 − y²/4 = 1          → opposite signs      → hyperbola
  4x² − 9y² = 36           → opposite signs      → hyperbola
  y = 3x²                  → x² = y/3 (only x²)  → parabola

WHEN THE EQUATION IS IN GENERAL FORM (with B ≠ 0 or with x, y terms):

  - First COMPLETE THE SQUARE (if needed) to bring it to standard form.
  - Or use the DISCRIMINANT TEST (Section 14) to identify the type directly
    without completing the square.
  - Then verify non-degeneracy by checking that the resulting standard form
    has a nonempty real locus (positive radius², positive denominators with a
    positive right-hand side, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE DISCRIMINANT TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the general second-degree equation

  Ax² + Bxy + Cy² + Dx + Ey + F = 0,

the DISCRIMINANT

  Δ = B² − 4AC

classifies the conic type:

  Δ < 0  →  ellipse-type (includes circle as a special case)
  Δ = 0  →  parabola-type (possibly degenerate)
  Δ > 0  →  hyperbola-type (possibly degenerate)

KEY PROPERTIES OF THE DISCRIMINANT

  - It is INVARIANT under rotation and translation of the axes. This means the
    classification is the same regardless of the conic's orientation.
  - The SIGN (not the magnitude) of Δ classifies the conic.
  - Δ classifies the TYPE but does not distinguish nondegenerate from
    degenerate cases (a degenerate ellipse-type could be a point or empty set;
    a degenerate hyperbola-type could be two intersecting lines; a degenerate
    parabola-type could be two parallel lines or one line or empty set).

EXAMPLES OF THE DISCRIMINANT TEST

  x² + y² − 25 = 0:           A=1, B=0, C=1. Δ = 0 − 4 = −4 < 0 → ellipse-
                              type (here, circle). ✓
  x²/9 + y²/4 = 1:            A=1/9, B=0, C=1/4. Δ = 0 − 4(1/9)(1/4) = −1/9
                              < 0 → ellipse-type. ✓
  x²/9 − y²/4 = 1:            A=1/9, B=0, C=−1/4. Δ = 0 + 4(1/9)(1/4) = 1/9
                              > 0 → hyperbola-type. ✓
  y² = 4x:                    A=0, B=0, C=1 (with y² − 4x = 0). Δ = 0 − 0 = 0
                              → parabola-type. ✓
  xy = 1:                     A=0, B=1, C=0. Δ = 1 − 0 = 1 > 0 → hyperbola-
                              type (rotated). ✓
  x² + xy + y² = 4:           A=1, B=1, C=1. Δ = 1 − 4 = −3 < 0 → ellipse-
                              type (rotated). ✓
  4x² + 4xy + y² − 8 = 0:     A=4, B=4, C=1. Δ = 16 − 16 = 0 → parabola-type
                              (degenerate: two parallel lines). ✓

CONNECTION TO THE SIGNATURE RULES

When B = 0, the discriminant reduces to Δ = −4AC:

  - Δ < 0  ⇔  AC > 0  ⇔  A and C same sign → ellipse-type ✓
  - Δ = 0  ⇔  AC = 0  ⇔  A = 0 or C = 0 → parabola-type ✓
  - Δ > 0  ⇔  AC < 0  ⇔  A and C opposite signs → hyperbola-type ✓

So the discriminant test and the sign-signature rules agree when B = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. IMPORTANT RELATIONSHIPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FOCAL RELATIONS

  - ELLIPSE:    c² = a² − b²   (foci INSIDE, c < a)
  - HYPERBOLA:  c² = a² + b²   (foci OUTSIDE, c > a)
  - PARABOLA:   no "a, b, c" relation; p is the vertex-to-focus (and
                vertex-to-directrix) distance.
  - CIRCLE:     c = 0 (both foci at the center); c² = a² − b² with a = b.

THE ECCENTRICITY RELATIONS

  - e = c/a for ellipse and hyperbola (and circle, with c = 0).
  - e = 1 for parabola (by definition).
  - e = 0 for circle.

THE CONSTANT SUM OR DIFFERENCE

  - Ellipse:    distance(P, F₁) + distance(P, F₂) = 2a for every point P.
  - Hyperbola:  |distance(P, F₁) − distance(P, F₂)| = 2a for every point P.
  - Parabola:   distance(P, focus) = distance(P, directrix).

THE SEMI-AXES

  - Ellipse:    semi-major axis a, semi-minor axis b.
  - Hyperbola:  semi-transverse axis a, semi-conjugate axis b.
  - Parabola:   no semi-axes; the "p" is the focal parameter.

THE LATUS RECTUM LENGTH

  - Parabola:   |4p|.
  - Ellipse:    2b²/a.
  - Hyperbola:  2b²/a.
  - Circle:     2r (the diameter the "latus rectum" of a circle is any
                diameter).

THE FOCAL DISTANCE (CENTER TO FOCUS)

  - Ellipse:    c = √(a² − b²).
  - Hyperbola:  c = √(a² + b²).
  - Circle:     c = 0.
  - Parabola:   distance from vertex to focus is |p|, and distance from focus
                to directrix is 2|p|.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. POLAR FORM A BRIEF NOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conics also have a unified polar form when one focus is placed at the pole:

  r = ed / (1 + e cos θ)   (or with sin θ, or with the sign flipped),

where e is the eccentricity and d is the distance from the focus to the
directrix.

The eccentricity classifies the conic:

  - e = 0:        circle (degenerate polar form; handled separately as r = a,
                  r = 2a cos θ, r = 2a sin θ);
  - 0 < e < 1:    ellipse (closed);
  - e = 1:        parabola (opens infinitely);
  - e > 1:        hyperbola (two branches).

The polar form is particularly useful for orbital mechanics (Kepler's first
law: the planets move in ellipses with the Sun at one focus) and for problems
involving the focus-directrix definition. The Cartesian form is used for the
algebraic classification and for aligned conics with horizontal/vertical
axes.

These two forms describe the same four conics; the choice depends on which
geometric features are emphasized (center vs. focus).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. REAL-LIFE APPLICATIONS OF THE CONICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CIRCLE

  - Wheels, gears, pulleys, clocks (rotational symmetry).
  - Circular buildings, arenas, domes (uniform distance from center).
  - Circular motion in physics (uniform circular motion).
  - Circles in maps (distance from a point).

PARABOLA

  - SATELLITE DISHES (parabolic antenna): all incoming signals parallel to the
    axis reflect to the focus (the receiver).
  - CAR HEADLIGHTS: a source at the focus reflects out as parallel rays.
  - REFLECTING TELESCOPES: parabolic mirrors focus incoming parallel light to
    a single point.
  - PROJECTILE MOTION: ignoring air resistance, a thrown or launched object
    follows a parabolic trajectory.
  - THE CATENARY (hanging cable) is NOT a parabola it's a hyperbolic cosine
    curve (cosh). But a parabola is a close approximation for shallow cables.
  - BRIDGE ARCHES: some arch designs approximate parabolic shapes.

ELLIPSE

  - PLANETARY ORBITS: planets orbit the Sun in ellipses with the Sun at one
    focus (Kepler's first law).
  - WHISPERING GALLERIES: a sound emitted at one focus reflects to the other
    focus (property of the ellipse).
  - ELLIPTICAL MIRRORS: reflect light from one focus to the other.
  - ARCHITECTURAL DESIGNS: elliptic domes, tracks, and rooms.
  - LITHOTRIPSY (medical): an ellipse-shaped reflector focuses shock waves
    from one focus to a kidney stone at the other focus.
  - SATELLITE ORBITS: communication satellites and global positioning
    constellations use various orbital types, including elliptical.

HYPERBOLA

  - GPS AND NAVIGATION: a receiver computes the difference in arrival times of
    signals from two transmitters; the set of points with constant time
    difference is one branch of a hyperbola. Multiple such differences
    intersect at the receiver's position.
  - RADIO SIGNAL LOCATION: the same hyperbola-based triangulation for radio
    signals.
  - ASTRONOMY: cometary and interstellar trajectories are hyperbolic (e > 1);
    hyperbolic orbits do not return.
  - HYPERBOLIC STRUCTURES: cooling towers (hyperboloid of revolution), saddle-
    shaped roofs, and curtain-wall designs.
  - SPECIAL RELATIVITY: the "hyperbola" of constant proper time, the rapidity
    parametrization of Lorentz boosts.
  - NAVIGATION: LORAN (long-range navigation) uses hyperbolic positioning.

OTHER RELATED APPEARANCES

  - DEGENERATE CONICS: pairs of straight lines, points, and the empty set
    appear in many algebraic contexts.
  - CONIC SECTIONS IN ART AND OPTICS: parabolas, ellipses, and hyperbolas in
    architecture, lenses, and mirrors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CIRCLE:     (x − h)² + (y − k)² = r²
              e = 0; focus at center; no directrix used.

  PARABOLA:   (x − h)² = 4p(y − k)   or   (y − k)² = 4p(x − h)
              vertex (h, k); focus (h, k + p) or (h + p, k);
              directrix y = k − p or x = h − p; e = 1.

  ELLIPSE:    (x − h)²/a² + (y − k)²/b² = 1   [horizontal major]
              (x − h)²/b² + (y − k)²/a² = 1   [vertical major]
              a > b > 0; c² = a² − b²; e = c/a; 0 < e < 1.
              vertices (h ± a, k) or (h, k ± a);
              co-vertices (h, k ± b) or (h ± b, k);
              foci (h ± c, k) or (h, k ± c);
              latus rectum 2b²/a.

  HYPERBOLA:  (x − h)²/a² − (y − k)²/b² = 1   [horizontal transverse]
              (y − k)²/a² − (x − h)²/b² = 1   [vertical transverse]
              a > 0, b > 0; c² = a² + b²; e = c/a; e > 1.
              vertices (h ± a, k) or (h, k ± a);
              foci (h ± c, k) or (h, k ± c);
              asymptotes y − k = ±(b/a)(x − h) or y − k = ±(a/b)(x − h);
              latus rectum 2b²/a.

  DISCRIMINANT:  Δ = B² − 4AC
                 Δ < 0 → ellipse-type; Δ = 0 → parabola-type; Δ > 0 →
                 hyperbola-type.

  FOCUS-DIRECTRIX:  e = distance(P, focus) / distance(P, directrix)
                     for every point P on the conic.

  ECCENTRICITY CLASSIFICATION:
    e = 0 → circle; 0 < e < 1 → ellipse; e = 1 → parabola; e > 1 → hyperbola.

  POLAR FORM:  r = ed / (1 + e cos θ)   (or with sin, or sign flipped).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING c² = a² − b² (ELLIPSE) WITH c² = a² + b² (HYPERBOLA).
     The ellipse has c < a (foci inside); the hyperbola has c > a (foci
     outside). Mixing the formulas gives wrong focal positions and eccentricity.

  2. MISIDENTIFYING THE MAJOR AXIS OF AN ELLIPSE.
     The major axis lies along the variable with the LARGER denominator in
     standard form. Not "the first variable" or "the one under the numerator".

  3. MISIDENTIFYING THE TRANSVERSE AXIS OF A HYPERBOLA.
     The transverse axis lies along the variable with the POSITIVE term (not
     the "first" variable).

  4. WRITING ASYMPTOTE SLOPES BACKWARDS.
     For a horizontal hyperbola (x − h)²/a² − (y − k)²/b² = 1, the asymptote
     slopes are ±b/a. For a vertical hyperbola, the slopes are ±a/b. Swapping
     them gives the wrong asymptote lines.

  5. CONFUSING THE ECCENTRICITY FORMULA FOR DIFFERENT CONICS.
     e = c/a applies to ellipse (0 < e < 1), hyperbola (e > 1), and circle
     (e = 0 with c = 0). The parabola has e = 1 by definition (it does not
     have an "a" in the same sense it has p).

  6. MISREADING THE DIRECTION OF OPENING FOR A PARABOLA.
     p > 0 → opens up (vertical) or right (horizontal). p < 0 → opens down or
     left. The sign of p determines the opening direction.

  7. MISPLACING THE DIRECTRIX OF A PARABOLA.
     For a vertical parabola (x − h)² = 4p(y − k), the directrix is y = k − p.
     For a horizontal parabola (y − k)² = 4p(x − h), the directrix is x = h − p.
     The directrix is on the opposite side of the vertex from the focus, at
     distance |p|.

  8. ASSUMING THE CIRCLE HAS A DIRECTRIX OR FOCI (OTHER THAN THE CENTER).
     A circle has no nondegenerate directrix (the e = 0 focus-directrix form
     degenerates), and its two foci coincide at the center. The "foci" of a
     circle are not two distinct points.

  9. ASSUMING A PARABOLA HAS A CENTER.
     The parabola has NO center of symmetry. It has one axis of symmetry
     (through the vertex and focus). The "center" is not a feature of a
     parabola.

  10. MISIDENTIFYING THE CONIC FROM ITS GENERAL EQUATION.
      Without B = 0 or without the discriminant test, a general equation like
      4x² + 9y² − 16x + 18y − 11 = 0 is not obviously an ellipse. Complete the
      square or apply the discriminant test to identify it.

  11. FORGETTING TO CHECK DEGENERACY.
      The discriminant test identifies the TYPE (ellipse, parabola, hyperbola)
      but not whether the conic is degenerate (point, line, empty set). A
      "circle" with negative radius² has no real locus; a "parabola" that
      factors into two parallel lines is degenerate.

  12. MIS-USING THE DISCRIMINANT (SIGN VS. MAGNITUDE).
      The classification depends on the SIGN of Δ = B² − 4AC, not on its
      magnitude. Δ = −7 is ellipse-type, not "large" or "hyperbola".

  13. FORGETTING THE Bxy TERM INDICATES ROTATION.
      If B ≠ 0, the conic is rotated. The standard aligned-axis forms do not
      apply until rotation. The discriminant test handles this automatically
      (it is rotation-invariant), but the standard-form formulas (for a, b, c,
      foci, etc.) require eliminating the xy term first (or computing the
      parameters in the rotated frame).

  14. MISCOMPUTING THE LATUS RECTUM.
      Parabola: |4p|. Ellipse/hyperbola: 2b²/a. Not 2c, not 2a, not 2b. The
      latus rectum is the chord through the focus perpendicular to the major
      axis (or axis of symmetry).

  15. FORGETTING THE SIGN IN THE PARABOLA'S p.
      p = 2 for (x − h)² = 8(y − k) (opens up). p = −2 for (x − h)² = −8(y −
      k) (opens down). The sign matters.

  16. CONVERTING A GENERAL EQUATION TO STANDARD FORM INCORRECTLY.
      When completing the square, the constant added to the right-hand side
      must be multiplied by the coefficient on the bracketed terms:
      A(x² + (D/A)x + (D/(2A))²) adds A·(D/(2A))² = D²/(4A) to the RHS.
      Forgetting this multiplier gives the wrong constant.

  17. CONFUSING VERTICES AND CO-VERTICES OF AN ELLIPSE.
      Vertices lie on the major axis (longer, length 2a); co-vertices lie on
      the minor axis (shorter, length 2b). Swapping them gives the wrong
      orientation and wrong foci.

  18. ASSUMING THE FOCI OF AN ELLIPSE ARE OUTSIDE THE ELLIPSE.
      The foci of an ellipse are INSIDE the curve (c < a). The foci of a
      hyperbola are OUTSIDE (beyond the vertices, c > a).

  19. MISUSING THE ASYMPTOTES OF A HYPERBOLA.
      The branches of a hyperbola approach the asymptotes but NEVER intersect
      them (except in the degenerate case). Students sometimes draw the
      branches crossing the asymptotes this is wrong.

  20. CONFUSING THE TRANSVERSE AND CONJUGATE AXES OF A HYPERBOLA.
      The transverse axis is the axis through the vertices and foci (the
      hyperbola opens along it). The conjugate axis is perpendicular to the
      transverse, through the center, with no vertices or foci on it.

  21. IGNORING THE CENTER SHIFT (h, k).
      In standard forms with (x − h)² and (y − k)², the center is (h, k), not
      (0, 0). Foci, vertices, co-vertices, asymptotes all use the center as
      reference. Forgetting the shift places landmarks at wrong positions.

  22. TREATING THE DISCRIMINANT AS DEFINITIVE FOR ALL CASES.
      Δ = 0 can be a nondegenerate parabola (like y = x²) OR degenerate (like
      (2x + y)² = 8, two parallel lines). The discriminant identifies the
      TYPE, not the nondegeneracy. Complete the square to verify.

  23. MISCOMPUTING THE ECCENTRICITY OF A PARABOLA.
      e = 1 for a parabola, ALWAYS. Do not try to compute e = c/a for a
      parabola (it has no c or a in the standard sense).

  24. CONFUSING THE STANDARD FORMS IN DIFFERENT ORIENTATIONS.
      The horizontal ellipse has larger denominator under x²; the vertical
      ellipse has larger denominator under y². The horizontal hyperbola has
      the positive term under x²; the vertical hyperbola has the positive term
      under y². Mixing these up gives rotated orientations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify the conic and its features: (x − 3)² + (y + 2)² = 16.
     Solution: circle, center (3, −2), radius 4, eccentricity 0.

  2. Identify the conic and its features: x²/25 + y²/9 = 1.
     Solution: ellipse, center (0, 0), a = 5 (horizontal major axis), b = 3,
     c = 4, vertices (±5, 0), co-vertices (0, ±3), foci (±4, 0), e = 4/5 = 0.8.

  3. Identify the conic and its features: x²/9 + y²/25 = 1.
     Solution: ellipse, center (0, 0), a = 5 (vertical major axis), b = 3,
     c = 4, vertices (0, ±5), co-vertices (±3, 0), foci (0, ±4), e = 0.8.

  4. Identify the conic and its features: x²/16 − y²/9 = 1.
     Solution: hyperbola, center (0, 0), a = 4 (horizontal transverse axis),
     b = 3, c = 5, vertices (±4, 0), foci (±5, 0), asymptotes y = ±(3/4)x,
     e = 5/4 = 1.25.

  5. Identify the conic and its features: y²/9 − x²/16 = 1.
     Solution: hyperbola, center (0, 0), a = 3 (vertical transverse axis),
     b = 4, c = 5, vertices (0, ±3), foci (0, ±5), asymptotes y = ±(3/4)x,
     e = 5/3 ≈ 1.667.

  6. Identify the conic and its features: (x − 1)² = 8(y + 2).
     Solution: parabola, vertex (1, −2), 4p = 8 → p = 2, opens up, focus (1, 0),
     directrix y = −4, axis of symmetry x = 1, latus rectum length 8, e = 1.

  7. Identify the conic and its features: (y + 1)² = −12(x − 3).
     Solution: parabola, vertex (3, −1), 4p = −12 → p = −3, opens left, focus
     (0, −1), directrix x = 6, axis y = −1, latus rectum length 12, e = 1.

  8. Identify the conic: x² + y² − 4x + 6y − 12 = 0.
     Solution: complete the square: (x − 2)² + (y + 3)² = 25. Circle, center
     (2, −3), radius 5, e = 0.

  9. Identify the conic: 4x² + 9y² − 16x + 18y − 11 = 0.
     Solution: complete the square: 4(x − 2)² + 9(y + 1)² = 36 →
     (x − 2)²/9 + (y + 1)²/4 = 1. Ellipse, center (2, −1), a = 3 (horizontal),
     b = 2, c = √5, e = √5/3 ≈ 0.745.

  10. Identify the conic: 9x² − 16y² + 18x + 64y − 199 = 0.
      Solution: complete the square: 9(x + 1)² − 16(y − 2)² = 144 →
      (x + 1)²/16 − (y − 2)²/9 = 1. Hyperbola, center (−1, 2), a = 4
      (horizontal), b = 3, c = 5, e = 5/4 = 1.25.

  11. Identify the conic: y² − 6y + 8x + 25 = 0.
      Solution: (y − 3)² = −8(x + 2). Parabola, vertex (−2, 3), p = −2, opens
      left, focus (−4, 3), directrix x = 0.

  12. Identify the conic: x² + 4y² − 2x + 16y + 1 = 0.
      Solution: (x − 1)² + 4(y + 2)² = 16 → (x − 1)²/16 + (y + 2)²/4 = 1.
      Ellipse, center (1, −2), a = 4, b = 2, c = √12 = 2√3, e = 2√3/4 = √3/2
      ≈ 0.866.

  13. Identify the conic from the discriminant: 4x² + 9y² = 36.
      Solution: A = 4, B = 0, C = 9. Δ = 0 − 4(4)(9) = −144 < 0 → ellipse-type.
      Normalized: x²/9 + y²/4 = 1 → ellipse.

  14. Identify the conic from the discriminant: 4x² − 9y² = 36.
      Solution: A = 4, B = 0, C = −9. Δ = 0 + 144 = 144 > 0 → hyperbola-type.
      Normalized: x²/9 − y²/4 = 1 → hyperbola.

  15. Identify the conic from the discriminant: xy = 1.
      Solution: A = 0, B = 1, C = 0. Δ = 1 − 0 = 1 > 0 → hyperbola-type
      (rotated). In the rotated frame (45° rotation), X²/2 − Y²/2 = 1.

  16. Identify the conic from the discriminant: x² + xy + y² = 4.
      Solution: A = 1, B = 1, C = 1. Δ = 1 − 4 = −3 < 0 → ellipse-type
      (rotated 45°).

  17. Identify the conic from the discriminant: 4x² + 4xy + y² − 8 = 0.
      Solution: A = 4, B = 4, C = 1. Δ = 16 − 16 = 0 → parabola-type.
      Degenerate: (2x + y)² = 8 → two parallel lines 2x + y = ±2√2.

  18. Identify the conic: x² − y² = 0.
      Solution: factors as (x − y)(x + y) = 0 → two intersecting lines y = ±x.
      Degenerate hyperbola.

  19. Identify the conic: x² + y² = 0.
      Solution: only x = y = 0. Degenerate ellipse (single point).

  20. Identify the conic: x² + y² + 1 = 0.
      Solution: no real solutions. Empty set (degenerate ellipse).

  21. Find the eccentricity of x²/49 + y²/24 = 1.
      Solution: ellipse, a² = 49, b² = 24, c² = 25, c = 5, e = c/a = 5/7.

  22. Find the eccentricity of x²/16 − y²/9 = 1.
      Solution: hyperbola, a² = 16, b² = 9, c² = 25, c = 5, e = c/a = 5/4 =
      1.25.

  23. Find the foci of x²/169 + y²/144 = 1.
      Solution: ellipse with a² = 169 (a = 13), b² = 144 (b = 12),
      c² = 169 − 144 = 25, c = 5. Foci (±5, 0).

  24. Find the foci of y²/169 − x²/144 = 1.
      Solution: hyperbola with a² = 169 (transverse vertical, a = 13), b² = 144
      (b = 12), c² = 169 + 144 = 313, c = √313 ≈ 17.69. Foci (0, ±√313).

  25. Find the asymptotes of x²/9 − y²/16 = 1.
      Solution: y = ±(b/a)x = ±(4/3)x.

  26. Find the asymptotes of y²/25 − x²/9 = 1.
      Solution: y = ±(a/b)x = ±(5/3)x.

  27. Find the eccentricity of x² + y² = 25.
      Solution: circle, e = 0.

  28. Find the eccentricity of y² = 12x.
      Solution: parabola, e = 1.

  29. Given (x − 2)²/25 + (y + 3)²/9 = 1, find center, vertices, co-vertices,
      foci, eccentricity.
      Solution: center (2, −3), a = 5 (horizontal major axis), b = 3, c = 4.
      Vertices (7, −3) and (−3, −3); co-vertices (2, 0) and (2, −6); foci
      (6, −3) and (−2, −3); e = 4/5 = 0.8.

  30. Given (y + 2)²/16 − (x − 1)²/9 = 1, find center, vertices, foci,
      asymptotes, eccentricity.
      Solution: center (1, −2), a = 4 (vertical transverse axis), b = 3,
      c = 5. Vertices (1, 2) and (1, −6); foci (1, 3) and (1, −7); asymptotes
      y + 2 = ±(4/3)(x − 1); e = 5/4 = 1.25.

  31. Given (x + 3)² = −12(y − 1), find vertex, focus, directrix, axis, latus
      rectum length.
      Solution: vertex (−3, 1), 4p = −12 → p = −3, opens down, focus (−3, −2),
      directrix y = 4, axis x = −3, latus rectum length 12.

  32. Determine the type of conic with e = 0.5 and p = 8. Find a and b.
      Solution: ellipse. p = a(1 − e²) → a = 8/(1 − 0.25) = 8/0.75 = 32/3 ≈
      10.67. b = a√(1 − e²) = (32/3)(√3/2) = 16√3/3 ≈ 9.24.

  33. Determine the type of conic with e = 1.5 and p = 4. Find a and b.
      Solution: hyperbola. p = a(e² − 1) → a = 4/(2.25 − 1) = 4/1.25 = 16/5 =
      3.2. b = a√(e² − 1) = (16/5)(√5/2) = 8√5/5 ≈ 3.58.

  34. A planet orbits the Sun with semi-major axis a = 5 AU and eccentricity
      e = 0.2. Find the perihelion and aphelion distances.
      Solution: perihelion = a(1 − e) = 5(0.8) = 4 AU; aphelion = a(1 + e) =
      5(1.2) = 6 AU.

  35. A comet has a hyperbolic trajectory with e = 1.4 and perihelion
      0.8 AU. Find the semi-transverse axis a.
      Solution: for a hyperbolic orbit, perihelion = a(e − 1) → a = 0.8/0.4
      = 2 AU.

  36. Convert x² + y² − 6x + 8y + 21 = 0 to standard form and identify.
      Solution: (x − 3)² + (y + 4)² = 4. Circle, center (3, −4), radius 2.

  37. Convert 4x² + 25y² − 8x + 100y + 4 = 0 to standard form.
      Solution: 4(x − 1)² + 25(y + 2)² = 100 → (x − 1)²/25 + (y + 2)²/4 = 1.
      Ellipse, center (1, −2), a = 5, b = 2, c = √21.

  38. Convert 4x² − 9y² + 32x + 18y − 7 = 0 to standard form.
      Solution: 4(x + 4)² − 9(y − 1)² = 62. Divide by 62:
      (x + 4)²/(31/2) − (y − 1)²/(62/9) = 1. Hyperbola, center (−4, 1),
      horizontal transverse axis.

  39. Convert 3x² − 6x + 4y + 5 = 0 to standard form and identify.
      Solution: 3(x − 1)² + 4y + 2 = 0 → 3(x − 1)² = −4y − 2 → (x − 1)² =
      −(4/3)(y + 1/2). Parabola, vertex (1, −1/2), opens down.

  40. Identify the conic: x² + 4xy + 4y² − 9 = 0.
      Solution: A = 1, B = 4, C = 4. Δ = 16 − 16 = 0 → parabola-type.
      Factor: (x + 2y)² = 9 → x + 2y = ±3. Two parallel lines (degenerate
      parabola).

  41. Identify the conic: 2x² + 4xy + 2y² − 8 = 0.
      Solution: A = 2, B = 4, C = 2. Δ = 16 − 16 = 0 → parabola-type.
      Factor: 2(x + y)² = 8 → x + y = ±2. Two parallel lines (degenerate).

  42. Identify the conic: 3x² + 4xy + 3y² = 1.
      Solution: A = 3, B = 4, C = 3. Δ = 16 − 36 = −20 < 0 → ellipse-type
      (rotated). Rotate by 45°: 3X² + Y² = 1.

  43. Identify the conic: 4x² − 8x + 9y² + 18y = 23.
      Solution: 4(x − 1)² + 9(y + 1)² = 36 → (x − 1)²/9 + (y + 1)²/4 = 1.
      Ellipse, center (1, −1), a = 3, b = 2, c = √5.

  44. Find the latus rectum length of x²/25 + y²/16 = 1.
      Solution: a = 5, b = 4. Latus rectum = 2b²/a = 2(16)/5 = 32/5 = 6.4.

  45. Find the latus rectum length of y² = 12x.
      Solution: |4p| = 12.

  46. Find the latus rectum length of x²/9 − y²/16 = 1.
      Solution: 2b²/a = 2(16)/3 = 32/3.

  47. Find the latus rectum length of x² + y² = 25.
      Solution: 2r = 10 (a diameter).

  48. For the ellipse x²/36 + y²/16 = 1, find the distance from the center to
      each focus.
      Solution: c = √(36 − 16) = √20 = 2√5. Distance is 2√5.

  49. For the hyperbola y²/25 − x²/144 = 1, find the distance from the center
      to each focus.
      Solution: c = √(25 + 144) = √169 = 13. Distance is 13.

  50. Show that the circle is the limit of ellipses as e → 0.
      Solution: For an ellipse with a fixed and e → 0: b = a√(1 − e²) → a,
      so the ellipse becomes x²/a² + y²/a² = 1, i.e., x² + y² = a², a circle
      of radius a centered at (h, k) = (0, 0). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL EQUATION
    Ax² + Bxy + Cy² + Dx + Ey + F = 0

  DISCRIMINANT TEST
    Δ = B² − 4AC
    Δ < 0 → ellipse-type; Δ = 0 → parabola-type; Δ > 0 → hyperbola-type.

  FOUR STANDARD FORMS (aligned, B = 0)

    CIRCLE:      (x − h)² + (y − k)² = r²
    PARABOLA:    (x − h)² = 4p(y − k)   [vertical, up if p > 0, down if p < 0]
                 (y − k)² = 4p(x − h)   [horizontal, right if p > 0, left if p < 0]
    ELLIPSE:     (x − h)²/a² + (y − k)²/b² = 1   [horizontal major, a > b > 0]
                 (x − h)²/b² + (y − k)²/a² = 1   [vertical major, a > b > 0]
    HYPERBOLA:   (x − h)²/a² − (y − k)²/b² = 1   [horizontal transverse]
                 (y − k)²/a² − (x − h)²/b² = 1   [vertical transverse]

  IDENTIFICATION FROM EQUATION (B = 0)
    Only one variable squared → parabola
    Both squared, equal coefficients, same sign → circle
    Both squared, same sign, different coefficients → ellipse
    Both squared, opposite signs → hyperbola

  MAJOR AXIS / TRANSVERSE AXIS IDENTIFICATION
    Ellipse:     larger denominator under x² → horizontal; under y² → vertical
    Hyperbola:   positive term under x² → horizontal; under y² → vertical
    Parabola:    x² term → vertical orientation; y² term → horizontal orientation

  KEY RELATIONS
    Ellipse:     c² = a² − b²   (foci INSIDE, c < a)
    Hyperbola:   c² = a² + b²   (foci OUTSIDE, c > a)
    Parabola:    |p| = vertex-to-focus = vertex-to-directrix distance
    Circle:      c = 0, foci at center

  ECCENTRICITY
    Circle:      e = 0
    Ellipse:     0 < e < 1,  e = c/a
    Parabola:    e = 1
    Hyperbola:   e > 1,  e = c/a

  LATUS RECTUM LENGTH
    Parabola:    |4p|
    Ellipse:     2b²/a
    Hyperbola:   2b²/a
    Circle:      2r (diameter)

  ASYMPTOTES (hyperbola)
    Horizontal:  y − k = ±(b/a)(x − h)
    Vertical:    y − k = ±(a/b)(x − h)

  FOCUS-DIRECTRIX DEFINITION
    e = distance(P, focus) / distance(P, directrix) for every point P on the
    conic.

  SYMMETRY
    Circle:      infinitely many axes (every diameter); center point of symmetry
    Parabola:    one axis (through vertex and focus); no point of symmetry
    Ellipse:     two axes (major, minor); center point of symmetry
    Hyperbola:   two axes (transverse, conjugate); center point of symmetry

  MAJOR PARTS TABLE
    Part           Circle  Parabola  Ellipse  Hyperbola
    ─────────────  ──────  ────────  ───────  ─────────
    Center         yes     no        yes      yes
    Vertices       no      1         2        2
    Co-vertices    no      no        2        no
    Foci           center  1         2        2
    Directrix            1         2        2
    Axes of sym.   ∞       1         2        2
    Asymptotes     no      no        no       2 (yes)

  APPLICATIONS
    Circle:      wheels, clocks, gears, circular motion
    Parabola:    satellite dishes, headlights, telescopes, projectile motion
    Ellipse:     planetary orbits, whispering galleries, elliptical mirrors
    Hyperbola:   GPS/navigation, radio signals, hyperbolic trajectories, cooling
                 towers

  COMMON MISTAKES
    - Confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola)
    - Misidentifying major/transverse axis (larger denominator / positive term)
    - Asymptote slopes backwards (±b/a vs ±a/b)
    - Confusing eccentricity formulas across conic types
    - Misreading parabola opening direction (sign of p)
    - Misplacing the parabola's directrix (opposite side of vertex from focus)
    - Assuming circle has a nondegenerate directrix or distinct foci
    - Assuming parabola has a center
    - Not identifying conic from general form (need complete square or
      discriminant)
    - Forgetting to check degeneracy (point, line, empty set)
    - Mis-using discriminant (sign, not magnitude)
    - Forgetting B ≠ 0 means rotation; standard forms need B = 0
    - Wrong latus rectum (it's |4p| for parabola, 2b²/a for ellipse/hyperbola)
    - Forgetting sign of p in parabola (opening direction)
    - Completing-the-square error (forgetting the multiplier on the RHS)
    - Confusing ellipse vertices and co-vertices
    - Assuming ellipse foci are outside (they're inside, c < a)
    - Drawing hyperbola branches crossing the asymptotes (they never do)
    - Confusing transverse and conjugate axes of hyperbola
    - Ignoring center shift (h, k)
    - Treating Δ = 0 as always nondegenerate (can be parallel lines)
    - Miscomputing parabola eccentricity (it's 1, by definition)
    - Mixing up standard-form orientations (larger denominator / positive term)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conic sections are the curves produced by slicing a double cone with a plane:
circles, parabolas, ellipses, and hyperbolas. Every conic is a second-degree
algebraic curve, and every conic has a characteristic set of geometric
features center, vertices, foci, directrix, axes, asymptotes, latus rectum governed by the eccentricity e and the focal relation c² = a² − b² (ellipse)
or c² = a² + b² (hyperbola).

The five operational truths:

  1. THE ECCENTRICITY CLASSIFIES THE CONIC.
     e = 0 → circle; 0 < e < 1 → ellipse; e = 1 → parabola; e > 1 → hyperbola.
     Eccentricity measures departure from circularity and is the single
     unifying parameter of the conic family.

  2. THE DISCRIMINANT CLASSIFIES THE TYPE FROM THE GENERAL EQUATION.
     Δ = B² − 4AC: Δ < 0 → ellipse-type, Δ = 0 → parabola-type, Δ > 0 →
     hyperbola-type. This works even when the conic is rotated (B ≠ 0). It
     identifies the type but not degeneracy; completing the square checks
     degeneracy.

  3. THE STANDARD FORMS MAKE THE GEOMETRY TRANSPARENT.
     Circle: (x − h)² + (y − k)² = r².
     Parabola: (x − h)² = 4p(y − k) or (y − k)² = 4p(x − h).
     Ellipse: (x − h)²/a² + (y − k)²/b² = 1 or with a/b swapped for vertical.
     Hyperbola: (x − h)²/a² − (y − k)²/b² = 1 or with a/b swapped for vertical.
     In each form, the parameters (h, k, r, p, a, b) directly encode the center
     or vertex, the axes, the focal distances, and the eccentricity.

  4. THE FOCAL RELATIONS GENERATE THE FOCI AND THE CURVE.
     Ellipse: c² = a² − b² (foci inside, c < a); e = c/a < 1.
     Hyperbola: c² = a² + b² (foci outside, c > a); e = c/a > 1.
     Parabola: |p| = vertex-to-focus = vertex-to-directrix distance; e = 1.
     Circle: c = 0, foci at center; e = 0.

  5. THE FOCUS-DIRECTRIX DEFINITION UNIFIES ALL FOUR.
     Every conic satisfies distance(P, focus) = e · distance(P, directrix),
     with the classification determined by e. Placing the focus at the pole
     yields the polar form r = ed/(1 + e cos θ), which makes the unification
     explicit and connects the conics to orbital mechanics (Kepler's first
     law).

The five structural differences between the conics:

  - CIRCLE (closed): most symmetric, e = 0, focus collapsed to center, no
    directrix.
  - ELLIPSE (closed): two foci, sum-of-distances constant, two axes of
    symmetry, foci inside, 0 < e < 1.
  - PARABOLA (open, one branch): one focus, one directrix, one axis of
    symmetry, e = 1, no center, no asymptotes.
  - HYPERBOLA (open, two branches): two foci, difference-of-distances
    constant, two axes of symmetry, two asymptotes, foci outside, e > 1.

The connection to applications. The four conics appear everywhere in nature
and technology: circles in wheels and clocks; parabolas in satellite dishes
and projectile motion; ellipses in planetary orbits and optical devices;
hyperbolas in GPS, navigation, and hyperbolic trajectories. The properties
of the conics foci, directrices, eccentricity, axes, asymptotes are
exactly the properties that make these applications work (focusing parallel
rays for a parabola, reflecting from focus to focus for an ellipse,
triangulating by time-difference for a hyperbola).

Master the general equation, the discriminant test, the four standard forms,
the focal relations, the eccentricity classification, and the geometric
anatomy of each conic, and the properties of conics become a systematic and
unified toolkit for identifying, graphing, and analyzing any conic section.
  `,
  examples: [
    "Circle: (x − 3)² + (y + 2)² = 16 → center (3, −2), radius 4, e = 0",
    "Parabola: x² = 8y → vertex (0, 0), 4p = 8 → p = 2, opens up, focus (0, 2), directrix y = −2, e = 1",
    "Ellipse: x²/9 + y²/4 = 1 → center (0, 0), a = 3, b = 2, c = √5, e = √5/3, horizontal major axis",
    "Ellipse: x²/4 + y²/9 = 1 → center (0, 0), a = 3 (vertical), b = 2, c = √5, e = √5/3",
    "Hyperbola: x²/9 − y²/4 = 1 → center (0, 0), a = 3, b = 2, c = √13, e = √13/3, asymptotes y = ±(2/3)x",
    "Hyperbola: y²/9 − x²/4 = 1 → center (0, 0), a = 3 (vertical transverse), b = 2, c = √13, asymptotes y = ±(3/2)x",
    "Ellipse: c² = a² − b² (foci inside, c < a)",
    "Hyperbola: c² = a² + b² (foci outside, c > a)",
    "Parabola: e = 1, |p| = vertex-to-focus distance, latus rectum |4p|",
    "Circle: e = 0, foci coincide at center",
    "Discriminant test: B² − 4AC < 0 → ellipse, = 0 → parabola, > 0 → hyperbola",
    "Eccentricity classification: circle e = 0, ellipse 0 < e < 1, parabola e = 1, hyperbola e > 1",
    "Latus rectum: parabola |4p|, ellipse 2b²/a, hyperbola 2b²/a, circle 2r",
    "Asymptotes: hyperbola horizontal → y − k = ±(b/a)(x − h); vertical → y − k = ±(a/b)(x − h)",
    "(x − 1)² = 8(y + 2) → parabola, vertex (1, −2), 4p = 8 → p = 2, focus (1, 0), directrix y = −4",
    "(y + 1)² = −12(x − 3) → parabola, vertex (3, −1), 4p = −12 → p = −3, focus (0, −1), directrix x = 6",
    "x² + y² − 4x + 6y − 12 = 0 → complete square → (x − 2)² + (y + 3)² = 25, circle center (2, −3), radius 5",
    "4x² + 9y² − 16x + 18y − 11 = 0 → (x − 2)²/9 + (y + 1)²/4 = 1, ellipse center (2, −1), a = 3, b = 2, c = √5",
    "9x² − 16y² + 18x + 64y − 199 = 0 → (x + 1)²/16 − (y − 2)²/9 = 1, hyperbola center (−1, 2), a = 4, b = 3, c = 5",
    "y² − 6y + 8x + 25 = 0 → (y − 3)² = −8(x + 2), parabola vertex (−2, 3), p = −2, opens left",
    "x² + y² + 4x − 2y + 10 = 0 → (x + 2)² + (y − 1)² = −5 → empty set",
    "x² + y² − 2x + 2y + 2 = 0 → (x − 1)² + (y + 1)² = 0 → single point (1, −1), degenerate circle",
    "x² + y² = 25 → circle radius 5, e = 0",
    "y = 3x² → x² = y/3, p = 1/12, vertex (0, 0), opens up, focus (0, 1/12), directrix y = −1/12",
    "x²/25 + y²/9 = 1 → ellipse, a = 5, b = 3, c = 4, e = 0.8, foci (±4, 0)",
    "x²/9 + y²/25 = 1 → ellipse, a = 5 (vertical major), b = 3, c = 4, foci (0, ±4)",
    "x²/16 − y²/9 = 1 → hyperbola, a = 4, b = 3, c = 5, e = 1.25, asymptotes y = ±(3/4)x",
    "y²/9 − x²/16 = 1 → hyperbola, vertical transverse axis, a = 3, b = 4, c = 5, asymptotes y = ±(3/4)x",
    "x²/169 + y²/144 = 1 → ellipse, a = 13, b = 12, c = 5, foci (±5, 0)",
    "y²/169 − x²/144 = 1 → hyperbola, c = √313, foci (0, ±√313)",
    "x²/9 + y²/9 = 1 → circle radius 3 (limiting ellipse with e = 0)",
    "x² − y² = 0 → (x − y)(x + y) = 0, two intersecting lines (degenerate hyperbola)",
    "x² − y² = 9 → rectangular hyperbola, a = b = 3, c = 3√2, e = √2, asymptotes y = ±x",
    "xy = 1 → rotated hyperbola, Δ = 1 > 0, rotated frame X²/2 − Y²/2 = 1",
    "x² + xy + y² = 4 → rotated ellipse, Δ = −3 < 0, rotation angle 45°",
    "4x² + 4xy + y² − 8 = 0 → (2x + y)² = 8, two parallel lines (degenerate parabola), Δ = 0",
    "Focus-directrix definition: e = distance(P, focus)/distance(P, directrix) for every point P on the conic",
    "Major-parts table: circle has no vertices; parabola has no center; ellipse has 2 co-vertices; hyperbola has 2 asymptotes",
    "Symmetry: circle has infinitely many axes; parabola has 1 axis, no point of symmetry; ellipse has 2 axes; hyperbola has 2 axes",
    "Circle has c = 0 (both foci at center); ellipse c < a (foci inside); hyperbola c > a (foci outside)",
    "Parabola e = 1; circle e = 0; ellipse 0 < e < 1; hyperbola e > 1",
    "Application: satellite dishes use parabolic focusing of parallel rays to the focus",
    "Application: elliptical whisper gallery reflects sound from one focus to the other",
    "Application: planetary orbits are ellipses with the Sun at one focus (Kepler's first law)",
    "Application: GPS uses hyperbola branches for position triangulation",
    "Application: hyperbolic trajectories describe comets and interstellar objects",
    "Warning: confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola) gives wrong foci",
    "Warning: major axis of ellipse is under the larger denominator; transverse axis of hyperbola is the positive term",
    "Warning: hyperbola asymptote slopes are ±b/a (horizontal) or ±a/b (vertical)",
    "Warning: parabola opens up/right if p > 0, down/left if p < 0",
    "Warning: parabola's directrix is on the opposite side of the vertex from the focus",
    "Warning: circle has no nondegenerate directrix (focus-directrix form degenerates with e = 0)",
    "Warning: parabola has NO center of symmetry (one axis only)",
    "Warning: discriminant Δ = B² − 4AC classifies type, not degeneracy; complete square to verify",
    "Warning: B ≠ 0 means rotation standard aligned-axis forms require B = 0",
    "Warning: latus rectum is |4p| (parabola) or 2b²/a (ellipse/hyperbola), NOT 2c or 2a or 2b",
    "Warning: completing-the-square multiplier (A·(D/(2A))² = D²/(4A)) must be added to RHS",
    "Warning: ellipse vertices are on major axis; co-vertices on minor axis",
    "Warning: ellipse foci are INSIDE the curve (c < a); hyperbola foci are OUTSIDE (c > a)",
    "Warning: hyperbola branches approach but never cross the asymptotes (nondegenerate case)",
    "Warning: transverse axis of hyperbola is through vertices and foci; conjugate axis is perpendicular",
    "Warning: (h, k) center shift must be applied to all landmarks (foci, vertices, asymptotes)",
    "Warning: Δ = 0 can be nondegenerate parabola OR two parallel lines (check by factoring)",
    "Warning: parabola eccentricity is e = 1 (no c/a computation applies)",
    "Warning: standard-form orientations matter (larger denominator / positive term)",
    "Warning: complete the square (or use discriminant) when equation is in general form",
    "Warning: some general equations describe degenerate conics (point, line, pair of lines, empty set)",
    "Warning: radius² must be positive for a real circle; zero gives a point; negative gives empty set",
  ],
};

export default topic;