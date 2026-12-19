// filename: TheEllipse.ts

const topic = {
  id: "the-ellipse",
  title: "The Ellipse",
  summary:
    "An expanded, self-contained guide to the ellipse as a conic section. It develops the focus-sum definition, the geometric anatomy (center, major and minor axes, vertices, co-vertices, foci, semi-axes, latus rectum, eccentricity), the standard equations in horizontal and vertical orientations, the completing-the-square procedure from general form, the focal relation c² = a² − b², the eccentricity e = c/a, the circle as the limiting case, the reflection property, the parametric and polar forms, the area and perimeter, the tangent-line formulas, worked examples for every orientation and translation, the real-life applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
An ellipse is one of the four major conic sections. It is a closed, oval-shaped
curve defined as the set of all points in a plane for which the SUM of the
distances from two fixed points (the foci) is constant. Equivalently, it is a
slice of a double cone by a plane that cuts one nappe at an angle to the axis
(not perpendicular, not parallel to a generator). It is the special case of a
conic with eccentricity strictly between 0 and 1, and it includes the circle as
the limiting case of equal semi-axes.

Ellipses are important in analytic geometry, calculus, astronomy, physics,
engineering, architecture, acoustics, and medicine. This guide develops the
definition, the geometric parts, the standard forms, the completing-the-square
conversion, the focal relation, the eccentricity, the properties, the
parametric and polar forms, the area and perimeter, the applications, the
standard mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane, the four quadrants, and the distance
    formula d = √((x₂ − x₁)² + (y₂ − y₁)²);
  - the midpoint formula and the Pythagorean theorem;
  - algebraic manipulation of quadratics, including completing the square:
      ax² + bx + c = a(x + b/(2a))² + (c − b²/(4a));
  - the general second-degree equation Ax² + Bxy + Cy² + Dx + Ey + F = 0 and
    the discriminant test B² − 4AC for conic classification;
  - the basic trigonometric identities sin² θ + cos² θ = 1 and the
    parametric representation of curves;
  - the standard circle equation (x − h)² + (y − k)² = r²;
  - the notion of a locus (set of points satisfying a geometric condition).

The single most important prerequisite is the distance formula, because the
ellipse is defined by a distance-sum condition and everything else flows from
translating that condition into algebra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FOCUS-SUM DEFINITION

  Let F₁ and F₂ be two fixed distinct points (the FOCI). An ellipse is the set
  of all points P in the plane such that

    PF₁ + PF₂ = constant,

  where PF₁ denotes the distance from P to F₁, and PF₂ the distance from P to
  F₂. The constant is chosen larger than the distance F₁F₂, so that the locus
  is nonempty and closed.

  The constant is conventionally written as 2a, where a is the semi-major axis
  (half the length of the major axis). So the defining equation is

    PF₁ + PF₂ = 2a.

  In words: no matter where P moves along the ellipse, the TOTAL distance from
  P to the two foci always remains the same.

THE EQUIVALENT DOUBLE-CONE DEFINITION

  An ellipse is also the intersection of a double cone with a plane that cuts
  one nappe at an angle steeper than the generator i.e., a plane that does
  NOT pass through the apex, is NOT perpendicular to the axis (that would give
  a circle), and is NOT parallel to a generator (that would give a parabola).
  The intersection is a closed curve: the ellipse.

THE EQUIVALENT FOCUS-DIRECTRIX DEFINITION

  An ellipse is the set of points P such that

    distance(P, focus) = e · distance(P, directrix),

  for a fixed focus, a fixed directrix line not through the focus, and an
  eccentricity e with 0 < e < 1. This definition unifies all four conics
  through e and leads to the polar form (Section 18). The polar form with the
  focus at the pole is

    r = ed / (1 + e cos θ)   (or with sin, or with the sign flipped),

  where d is the distance from the focus to the directrix. The eccentricity e
  is the same e that enters e = c/a (Section 15).

THE IMPORTANT SPECIAL CASE

  When the two foci coincide (F₁ = F₂), the condition PF₁ + PF₂ = 2a becomes
  2·PF₁ = 2a, i.e., PF₁ = a the set of points at distance a from a fixed
  point, which is a CIRCLE of radius a. So the circle is the special case
  a = b (Section 16).

THE CONSTANT 2a AND THE FOCAL DISTANCE 2c

  The constant in the defining sum is 2a (twice the semi-major axis).
  The distance between the two foci is 2c (twice the focal distance c).
  The defining condition requires 2a > 2c, i.e., a > c, so the foci are
  strictly inside the ellipse (Section 9). When a = c, the "ellipse"
  degenerates to a line segment (a degenerate case); when a < c, no real locus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SHAPE OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ellipse looks like a stretched circle or an oval. Its shape is controlled
by the eccentricity e (Section 15): larger e means a more elongated ellipse,
smaller e means a more circular ellipse.

THE FOUR REGIMES

  - e = 0:        CIRCLE. The two foci coincide at the center.
  - e small (→ 0⁺): almost circular ellipse.
  - e moderate (≈ 0.5–0.8): clearly oval.
  - e close to 1 (→ 1⁻): very elongated, nearly a line segment (degenerate
    limit as e → 1).

THE CIRCLE AS A SPECIAL CASE

  A circle is a special case of an ellipse in which the two foci coincide (and
  the semi-axes are equal: a = b). In the focus-sum definition, both foci sit
  at the center, so PF₁ = PF₂ = the radius for every P, and PF₁ + PF₂ = 2r =
  2a with a = r. So the circle is the a = b ellipse.

FOCI MOVEMENT

  - Foci close together (c small, e small): ellipse nearly circular.
  - Foci far apart (c large, e large): ellipse elongated.
  - Foci at the same point (c = 0): circle.

This gives an intuitive picture of how the ellipse's elongation is controlled
by the separation of its foci.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. IMPORTANT PARTS OF AN ELLIPSE OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The main parts of an ellipse are:

  - CENTER: the midpoint of the ellipse, at the intersection of the major and
    minor axes.
  - MAJOR AXIS: the longest diameter (length 2a), passing through the center,
    both foci, and both vertices.
  - MINOR AXIS: the shortest diameter (length 2b), passing through the center
    and perpendicular to the major axis.
  - VERTICES: the two endpoints of the major axis.
  - CO-VERTICES: the two endpoints of the minor axis.
  - FOCI: the two fixed points inside the ellipse, along the major axis.
  - SEMI-MAJOR AXIS: half the major axis, length a.
  - SEMI-MINOR AXIS: half the minor axis, length b.
  - ECCENTRICITY: e = c/a, measuring elongation.
  - LATUS RECTUM: the chord through a focus perpendicular to the major axis,
    length 2b²/a (Section 12).
  - CENTRAL RECTANGLE (auxiliary rectangle): the rectangle centered at (h, k)
    with sides 2a and 2b, through whose corners the ellipse's tangent lines
    are the boundary guides.

Section 4 through Section 9 develop each part in detail, and Section 10 and
Section 11 give the complete properties for horizontal and vertical
orientations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CENTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The center is the midpoint of the ellipse. It is the common midpoint of:

  - the two vertices: the midpoint of (h − a, k) and (h + a, k) is (h, k);
  - the two co-vertices: the midpoint of (h, k − b) and (h, k + b) is (h, k);
  - the two foci: the midpoint of (h − c, k) and (h + c, k) is (h, k).

For the standard ellipse (x − h)²/a² + (y − k)²/b² = 1, the center is (h, k).
For the axis-aligned ellipse centered at the origin, the center is (0, 0).

The center is a point of symmetry: reflecting the ellipse through its center
gives the same ellipse (a 180° rotation about the center leaves the ellipse
unchanged).

FROM THE GENERAL FORM

  For the general ellipse equation Ax² + Cy² + Dx + Ey + F = 0 (with B = 0,
  A and C same sign, A ≠ C), the center is at

    (h, k) = (−D/(2A), −E/(2C)).

  This is obtained by completing the square and identifying the constants.

WORKED EXAMPLE 4.1
  For 4x² + 9y² − 16x + 18y − 11 = 0, find the center.
    A = 4, C = 9, D = −16, E = 18.
    h = −D/(2A) = 16/8 = 2.
    k = −E/(2C) = −18/18 = −1.
    Center (2, −1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE MAJOR AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The major axis is the longest diameter of the ellipse. It is the segment
passing through:

  - the center,
  - both foci,
  - both vertices.

Its length is

  2a,

where a is the semi-major axis. The major axis is the line segment from
(h − a, k) to (h + a, k) for a horizontal ellipse, or from (h, k − a) to
(h, k + a) for a vertical ellipse.

The semi-major axis a is the distance from the center to either vertex:
a > 0. The quantity 2a equals the constant sum PF₁ + PF₂ in the definition of
the ellipse (Section 1).

PROPERTIES OF THE MAJOR AXIS

  - Length: 2a (the longest chord through the center).
  - Orientation: horizontal or vertical, depending on which denominator is
    larger in the standard form.
  - Contains: the center, both foci, both vertices.
  - It is the axis along which the ellipse is most stretched.
  - Its endpoints (the vertices) are the points on the ellipse farthest from
    the center.
  - The eccentricity is defined relative to a: e = c/a (Section 15).

RELATION TO THE MINOR AXIS AND FOCI

  The major axis and minor axis are perpendicular and bisect each other at the
  center. The foci lie on the major axis, symmetric about the center, at
  distance c from the center. The relation c² = a² − b² connects a, b, c
  (Section 9).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE MINOR AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The minor axis is the shortest diameter of the ellipse. It is the segment
passing through the center and perpendicular to the major axis.

Its length is

  2b,

where b is the semi-minor axis. The minor axis is the segment from (h, k − b)
to (h, k + b) for a horizontal ellipse, or from (h − b, k) to (h + b, k) for
a vertical ellipse.

PROPERTIES OF THE MINOR AXIS

  - Length: 2b (the shortest chord through the center).
  - Orientation: perpendicular to the major axis.
  - Contains: the center and both co-vertices, but NOT the foci.
  - It is the axis along which the ellipse is least stretched.
  - Its endpoints (the co-vertices) are the points on the ellipse closest to
    the center (along the minor axis direction).
  - The relation b² = a² − c² connects b to a and c.

COMPARISON WITH THE MAJOR AXIS

  The major and minor axes are:

  - PERPENDICULAR to each other;
  - BISECTED by each other at the center;
  - share the center;
  - the major axis is LONGER (a > b, so 2a > 2b).

The aspect ratio b/a measures how "flat" the ellipse is: b/a close to 1 means
nearly circular; b/a close to 0 means very elongated. The eccentricity e = c/a
= √(1 − b²/a²) is a monotone function of b/a, so the two measures carry the
same information.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE VERTICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The vertices are the two endpoints of the major axis. They are the points on
the ellipse farthest from the center along the major axis direction.

FOR A HORIZONTAL ELLIPSE

  (h − a, k)   and   (h + a, k),

  i.e., the vertices are at distance a to the left and right of the center
  (h, k).

FOR A VERTICAL ELLIPSE

  (h, k − a)   and   (h, k + a),

  i.e., the vertices are at distance a below and above the center (h, k).

PROPERTIES

  - The vertices are the two points on the ellipse where the curvature is
    smallest (the ellipse is "flattest" at the vertices).
  - They are the two endpoints of the major axis.
  - The center is the midpoint of the segment between the two vertices.
  - The distance from the center to each vertex is a (the semi-major axis).
  - The distance between the two vertices is 2a (the major axis length).

THE VERTEX DISTANCE FROM THE FOCI

  The distance from either focus to the nearer vertex is a − c (since the
  focus is at distance c from the center, and the vertex is at distance a from
  the center, both on the same side). The distance from either focus to the
  farther vertex is a + c.

  Check with the defining condition: for a point P at the vertex (h + a, k)
  with focus F₁ = (h + c, k) and F₂ = (h − c, k):
    PF₁ = |a − c| = a − c (the focus is closer to the vertex than the center),
    PF₂ = a + c (the other focus is farther).
    Sum: (a − c) + (a + c) = 2a ✓ consistent with the defining constant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE CO-VERTICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The co-vertices are the two endpoints of the minor axis. They are the points
on the ellipse closest to the center along the minor-axis direction (though
not actually the closest points to the center overall those are on the major
axis direction, at the vertices).

FOR A HORIZONTAL ELLIPSE

  (h, k − b)   and   (h, k + b),

  i.e., the co-vertices are at distance b below and above the center (h, k).

FOR A VERTICAL ELLIPSE

  (h − b, k)   and   (h + b, k),

  i.e., the co-vertices are at distance b to the left and right of the center
  (h, k).

PROPERTIES

  - The co-vertices are the two endpoints of the minor axis.
  - The center is the midpoint of the segment between the two co-vertices.
  - The distance from the center to each co-vertex is b (the semi-minor axis).
  - The distance between the two co-vertices is 2b (the minor-axis length).

DISTINCTION FROM VERTICES

  The vertices and co-vertices play different roles:

  - VERTICES: on the major axis, at distance a from center, farthest from
    center along the major axis direction, on the longer axis.
  - CO-VERTICES: on the minor axis, at distance b from center, on the shorter
    axis.

  A common error is to swap the labels: the vertices (not the co-vertices)
  lie on the major axis, and the major axis is the LONGER one (length 2a >
  2b). The vertices are therefore the points on the ellipse with the largest
  distance from the center (namely a), while the co-vertices are at the
  smaller distance b.

  Some textbooks call the vertices the "major vertices" and the co-vertices
  the "minor vertices," or refer to them simply as "vertices" and "co-vertices"
  respectively. Both terminologies mean the same thing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE FOCI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The foci are two fixed points INSIDE the ellipse, symmetrically placed about
the center, on the major axis. The distance from the center to each focus is
denoted c.

THE FOCAL RELATION

  c² = a² − b².

  Equivalently:

    c = √(a² − b²).

  Since a > b (a is the semi-major axis and b the semi-minor axis), we have
  c² > 0, so c > 0. Also c² < a² (since b² > 0), so c < a. Thus:

    0 < c < a.

  Therefore the foci are strictly INSIDE the ellipse (closer to the center
  than the vertices are).

GEOMETRIC PICTURE

  The foci lie on the major axis, at distance c from the center in each
  direction. If the center is (h, k) and the major axis is horizontal:

    F₁ = (h − c, k),   F₂ = (h + c, k).

  If the major axis is vertical:

    F₁ = (h, k − c),   F₂ = (h, k + c).

WHY c² = a² − b² DERIVATION

  Consider a point P on the ellipse at the endpoint of the minor axis (the
  co-vertex (h, k + b) for a horizontal ellipse with center (0, 0)). The
  distances from P to the two foci F₁ = (−c, 0) and F₂ = (c, 0) are equal
  (by symmetry), and the defining condition says their sum is 2a. So each
  distance is a:

    PF₁ = PF₂ = a.

  Now PF₁ is the length of the segment from (c, 0) to (0, b) (taking the
  co-vertex on the positive y-axis, w.l.o.g.), which by the Pythagorean
  theorem is

    PF₁ = √(c² + b²).

  Setting PF₁ = a gives

    a = √(c² + b²)   ⇒   a² = c² + b²   ⇒   c² = a² − b². ∎

  This is the geometric derivation of the focal relation: the co-vertex
  forms a right triangle with the two foci, with hypotenuse a and legs c and
  b.

CONSEQUENCES

  - The foci are inside the ellipse (c < a).
  - The vertices and foci coincide only in the degenerate case c = a (which
    occurs when b = 0, giving a line segment the "flat" degenerate ellipse).
  - For a circle, c = 0 (a = b), so the foci coincide at the center.

DISTANCE FROM A POINT P ON THE ELLIPSE TO THE FOCI

  For a point P on the ellipse with parameter t (see Section 17), the
  distances to the foci are

    PF₁ = a + e·x_P'   and   PF₂ = a − e·x_P'

  (in the rotated frame, with x_P' measured along the major axis from the
  center). Equivalently, the sum is PF₁ + PF₂ = 2a (constant) ✓, and the
  difference is PF₁ − PF₂ = 2e·x_P' (varies with the position of P).

  This gives the focus-directrix and polar forms (Section 18).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE HORIZONTAL ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STANDARD EQUATION

  (x − h)²/a² + (y − k)²/b² = 1,    a > b > 0.

The larger denominator is a², which is under the x-term this signals that
the MAJOR AXIS is horizontal.

KEY PROPERTIES

  - Center: (h, k).
  - Major axis: horizontal, length 2a.
  - Minor axis: vertical, length 2b.
  - Vertices (ends of major axis): (h − a, k) and (h + a, k).
  - Co-vertices (ends of minor axis): (h, k − b) and (h, k + b).
  - Foci (on the major axis): (h − c, k) and (h + c, k), with c = √(a² − b²).
  - Eccentricity: e = c/a, with 0 < e < 1.
  - Semi-latus rectum: b²/a, so the latus rectum length is 2b²/a.
  - Symmetry: about x = h, about y = k, and about the center (h, k).
  - Central rectangle: the rectangle with corners (h ± a, k ± b).
  - Bounding box: the rectangle (h − a, k − b) to (h + a, k + b) is exactly
    the central rectangle, and the ellipse is tangent to its four sides.

THE SPECIAL CASE OF A CIRCLE

  When a = b, the denominators are equal, and the equation becomes
  (x − h)² + (y − k)² = a², which is a circle of radius a centered at (h, k).
  This is the e = 0 limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE VERTICAL ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STANDARD EQUATION

  (x − h)²/b² + (y − k)²/a² = 1,    a > b > 0.

The larger denominator is a², which is under the y-term this signals that
the MAJOR AXIS is vertical.

KEY PROPERTIES

  - Center: (h, k).
  - Major axis: vertical, length 2a.
  - Minor axis: horizontal, length 2b.
  - Vertices (ends of major axis): (h, k − a) and (h, k + a).
  - Co-vertices (ends of minor axis): (h − b, k) and (h + b, k).
  - Foci (on the major axis): (h, k − c) and (h, k + c), with c = √(a² − b²).
  - Eccentricity: e = c/a, with 0 < e < 1.
  - Semi-latus rectum: b²/a, latus rectum length 2b²/a.
  - Symmetry: about x = h, about y = k, and about the center (h, k).
  - Central rectangle: the rectangle with corners (h ± b, k ± a).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE LATUS RECTUM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The LATUS RECTUM of an ellipse is the chord through one focus perpendicular to
the major axis, with endpoints on the ellipse.

Its length is

  2b²/a.

The SEMI-LATUS RECTUM is b²/a.

DERIVATION (horizontal ellipse, focus at (c, 0), major axis along x-axis):

  The vertical line through the focus is x = c. Substitute into the standard
  form x²/a² + y²/b² = 1 (centered at the origin, a horizontal):

    c²/a² + y²/b² = 1
    y²/b² = 1 − c²/a² = (a² − c²)/a² = b²/a²
    y² = b⁴/a²
    y = ±b²/a.

  So the endpoints of the latus rectum are (c, ±b²/a), and the length is 2b²/a.

  Notice that the semi-latus rectum b²/a is exactly the numerator "ed" in the
  polar conic equation r = ed/(1 + e cos θ), with the focus at the pole.

THE POLAR CONNECTION

  When the ellipse is written in polar form r = ed/(1 + e cos θ) with the
  focus at the pole, the semi-latus rectum is p = ed = b²/a = a(1 − e²).
  This connects the Cartesian and polar descriptions of the ellipse.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. HOW TO IDENTIFY THE DIRECTION OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given an ellipse in standard form

  (x − h)² / D₁ + (y − k)² / D₂ = 1,

with D₁, D₂ > 0, the DIRECTION of the major axis is determined by WHICH
DENOMINATOR IS LARGER:

  - Larger denominator under the x-term (D₁ > D₂): major axis HORIZONTAL.
  - Larger denominator under the y-term (D₂ > D₁): major axis VERTICAL.
  - Equal denominators (D₁ = D₂): CIRCLE (special case of ellipse).

The semi-major axis a is the square root of the larger denominator; the
semi-minor axis b is the square root of the smaller denominator. Then
c = √(a² − b²) gives the focal distance.

EXAMPLES

  x²/25 + y²/9 = 1    →  25 > 9 under x²  →  major axis HORIZONTAL.
                        a = 5, b = 3, c = 4.

  x²/9 + y²/25 = 1    →  25 > 9 under y²  →  major axis VERTICAL.
                        a = 5, b = 3, c = 4.

  x²/16 + y²/16 = 1   →  equal denominators  →  CIRCLE (radius 4).

  (x − 2)²/36 + (y + 1)²/4 = 1   →  larger denom under x-term  →  HORIZONTAL.
                                   a = 6, b = 2, c = √32 = 4√2.

  (x + 3)²/5 + (y − 4)²/11 = 1   →  larger denom under y-term  →  VERTICAL.
                                   a = √11, b = √5, c = √6.

THE MNEMONIC

  The MAJOR axis is in the direction of the LARGER denominator. If the larger
  denominator is under x², the ellipse is wide (horizontal major axis). If the
  larger denominator is under y², the ellipse is tall (vertical major axis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE FINDING ALL PARTS OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given: x²/25 + y²/9 = 1.

STEP 1 Identify the center.

  No (x − h) or (y − k) shifts, so the center is (0, 0).

STEP 2 Identify a and b.

  a² = 25 → a = 5.
  b² = 9 → b = 3.
  Since a > b, the major axis is horizontal (and the larger denominator 25 is
  under x²).

STEP 3 Find c.

  c² = a² − b² = 25 − 9 = 16 → c = 4.

STEP 4 Find the vertices.

  Horizontal major axis → vertices at (±a, 0) = (−5, 0) and (5, 0).

STEP 5 Find the co-vertices.

  Minor axis vertical → co-vertices at (0, ±b) = (0, −3) and (0, 3).

STEP 6 Find the foci.

  Horizontal major axis → foci at (±c, 0) = (−4, 0) and (4, 0).

STEP 7 Find the eccentricity.

  e = c/a = 4/5 = 0.8.

STEP 8 Find the latus rectum length.

  2b²/a = 2(9)/5 = 18/5 = 3.6.

SUMMARY OF PARTS

  Center: (0, 0)
  Major axis: horizontal, length 10
  Minor axis: vertical, length 6
  a = 5, b = 3, c = 4, e = 0.8
  Vertices: (−5, 0), (5, 0)
  Co-vertices: (0, −3), (0, 3)
  Foci: (−4, 0), (4, 0)
  Latus rectum length: 18/5

A SECOND WORKED EXAMPLE VERTICAL ELLIPSE

Given: x²/9 + y²/25 = 1.

  a² = 25 (under y²) → a = 5 (vertical major axis).
  b² = 9 → b = 3.
  c² = 25 − 9 = 16 → c = 4.
  e = 4/5 = 0.8.

  Center: (0, 0).
  Major axis: vertical, length 10.
  Minor axis: horizontal, length 6.
  Vertices: (0, −5), (0, 5).
  Co-vertices: (−3, 0), (3, 0).
  Foci: (0, −4), (0, 4).
  Latus rectum: 2b²/a = 18/5 = 3.6.

A THIRD WORKED EXAMPLE TRANSLATED ELLIPSE

Given: (x − 2)²/16 + (y + 1)²/9 = 1.

  Center: (2, −1).
  a² = 16 (under (x − 2)²) → a = 4 (horizontal major axis).
  b² = 9 → b = 3.
  c² = 16 − 9 = 7 → c = √7.
  e = √7/4 ≈ 0.661.

  Major axis: horizontal, length 8.
  Minor axis: vertical, length 6.
  Vertices: (2 − 4, −1) = (−2, −1) and (2 + 4, −1) = (6, −1).
  Co-vertices: (2, −1 − 3) = (2, −4) and (2, −1 + 3) = (2, 2).
  Foci: (2 − √7, −1) and (2 + √7, −1).
  Latus rectum: 2b²/a = 18/4 = 9/2 = 4.5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE GRAPH OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the equation x²/25 + y²/9 = 1:

  - Center: (0, 0)
  - Horizontal major axis
  - Major axis length: 2a = 10
  - Minor axis length: 2b = 6
  - Vertices: (−5, 0) and (5, 0)
  - Co-vertices: (0, −3) and (0, 3)
  - Foci: (−4, 0) and (4, 0)
  - Latus rectum length: 2b²/a = 18/5

The graph is a closed oval centered at the origin, wider in the horizontal
direction (the major axis) than tall in the vertical direction (the minor
axis).

HOW TO SKETCH AN ELLIPSE

  1. Mark the center (h, k).
  2. Determine the orientation (larger denominator).
  3. Mark the vertices at distance a along the major axis.
  4. Mark the co-vertices at distance b along the minor axis.
  5. Draw the central rectangle (corners at (h ± a, k ± b) for horizontal,
     (h ± b, k ± a) for vertical) as a guide.
  6. Sketch the ellipse inscribed in the rectangle, touching the rectangle's
     sides at the four vertices/co-vertices.
  7. Mark the foci at distance c from the center along the major axis (inside
     the ellipse).

The ellipse is tangent to the central rectangle at its four midpoints (the
vertices and co-vertices). This tangent property is a useful guide for hand
sketching.

RELATION TO THE GRAPH OF A CIRCLE

  The ellipse x²/25 + y²/9 = 1 can be obtained from the circle of radius 5
  (x²/25 + y²/25 = 1) by scaling the y-coordinate by the factor 3/5. More
  generally, an ellipse is the image of a circle under a uniform scaling in
  each direction (an affine transformation). This is why the ellipse is an
  "affine image of a circle" and why many ellipse properties (area, for
  example, Section 16) can be derived by scaling.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ECCENTRICITY AND OTHER METRIC PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE ECCENTRICITY

  The eccentricity measures how stretched or circular an ellipse is:

    e = c/a.

  For an ellipse:

    0 < e < 1.

  Example: with a = 5 and c = 4, e = 4/5 = 0.8.

INTERPRETATION

  - e close to 0: nearly circular.
  - e close to 1: very elongated.
  - e = 0: circle (a = b, c = 0).
  - e = 1: degenerate line segment (b = 0); not an ellipse.

  The eccentricity also determines the shape of the ellipse: knowing e and a
  determines b = a√(1 − e²) and c = ae.

ALTERNATIVE ECCENTRICITY FORMULAS

  e = c/a = √(a² − b²)/a = √(1 − b²/a²).

  Solving for b: b = a√(1 − e²).
  Solving for c: c = ae.

THE AREA

  The area of an ellipse with semi-axes a and b is

    A = πab.

  This generalizes the circle formula A = πr² (set a = b = r to recover
  πr²). The derivation uses the affine scaling from the circle (or the
  definite integral ∫ −b√(1 − x²/a²) dx from −a to a).

THE PERIMETER (CIRCUMFERENCE)

  Unlike the circle, the ellipse has NO elementary closed-form perimeter
  formula in terms of a and b alone. The exact formula uses the complete
  elliptic integral of the second kind:

    P = 4a · E(e),

  where E is the complete elliptic integral of the second kind with modulus
  e. For numerical purposes, Ramanujan's approximation is remarkably accurate:

    P ≈ π[3(a + b) − √((3a + b)(a + 3b))].

  For near-circles (b ≈ a), the approximation P ≈ π(a + b) (which equals 2πr
  when a = b = r) is reasonable.

  The perimeter being non-elementary is a classical fact: no simple combination
  of a, b, and elementary functions gives the ellipse's perimeter exactly.

THE FOCAL DISTANCE AND LATUS RECTUM

  c = √(a² − b²) = ae.
  Latus rectum length: 2b²/a = 2a(1 − e²).

THE CENTRAL RECTANGLE

  The rectangle with corners (h ± a, k ± b) (horizontal) or (h ± b, k ± a)
  (vertical) is the smallest axis-aligned rectangle containing the ellipse.
  The ellipse is tangent to its four sides at the four midpoints (the vertices
  and co-vertices).

THE ASPECT RATIO

  The aspect ratio b/a ∈ (0, 1] measures how round the ellipse is:
    b/a = 1 → circle;
    b/a small → very elongated.
  The eccentricity e = √(1 − (b/a)²) is a monotone function of b/a, so either
  quantity characterizes the shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. PARAMETRIC FORM OF THE ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ellipse (x − h)²/a² + (y − k)²/b² = 1 (horizontal major axis) can be
parametrized by

  x = h + a cos t,
  y = k + b sin t,

for t ∈ [0, 2π). This is the AFFINE PARAMETRIZATION: the point (x, y) moves
around the ellipse as t increases, with t = 0 at (h + a, k), t = π/2 at
(h, k + b), t = π at (h − a, k), t = 3π/2 at (h, k − b).

Note that t is NOT the polar angle from the center (except in special cases);
it is the "eccentric anomaly" in orbital mechanics.

THE VERTICAL ELLIPSE PARAMETRIZATION

  x = h + b cos t,
  y = k + a sin t,

for t ∈ [0, 2π).

USES OF THE PARAMETRIZATION

  - Computes the area (Section 16) via the integral ∫ y dx over the
    parameter t.
  - Computes the arc length (the perimeter, Section 16) via ∫ √((dx/dt)² +
    (dy/dt)²) dt.
  - Gives the tangent line formulas: the tangent at parameter t has slope
    dy/dx = (dy/dt)/(dx/dt) = (b cos t)/(−a sin t) = −(b/a) cot t.
  - Serves as the "eccentric anomaly" in Keplerian orbits (Section 21).
  - Provides the computational basis for drawing the ellipse in computer
    graphics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. POLAR FORM OF THE ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When one focus is placed at the pole, the ellipse has the polar equation

  r = ed / (1 + e cos θ)   (or with sin, or with the sign flipped),

where e is the eccentricity and d is the distance from the focus to the
directrix.

THE SEMI-LATUS RECTUM

  The numerator is ed = b²/a = a(1 − e²), the semi-latus rectum (Section 12).
  So an equivalent form is

    r = a(1 − e²) / (1 + e cos θ).

PERIHELION AND APHELION

  For r = a(1 − e²)/(1 + e cos θ):
    - Max r (APHELION, farthest from focus) at θ = π: r = a(1 + e).
    - Min r (PERIHELION, closest to focus) at θ = 0: r = a(1 − e).

  The sum of perihelion and aphelion is 2a (the major axis length). ✓

CONVERSION TO CARTESIAN

  The polar form converts to the Cartesian standard form when the focus is
  moved to the origin and the directrix is placed appropriately. The
  Cartesian equation (x − c)²/a² + y²/b² = 1 (with the LEFT focus at the
  origin) corresponds to the polar form with the focus at the pole. This
  makes the polar form natural for problems involving a focus (orbits,
  comets, Kepler's laws).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE REFLECTION PROPERTY OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A signature geometric property of the ellipse is its REFLECTION PROPERTY:

  If a ray (of light, sound, or any other signal) emanates from one focus F₁
  and reflects off the inside of the ellipse, the reflected ray passes
  through the other focus F₂.

EQUIVALENTLY

  The tangent line at any point P on the ellipse makes EQUAL angles with the
  segments PF₁ and PF₂ (the focal radii).

This property has many practical consequences.

ACOUSTICS WHISPERING GALLERIES

  In an elliptical room (or a "whispering gallery"), a sound produced at one
  focus reflects from the elliptical walls and converges at the other focus.
  A person whispering at one focus can be heard clearly at the other focus,
  even at a great distance, while people in between may not hear the whisper.

OPTICS

  Elliptical mirrors focus light from one focus to the other. This is used in
  some specialized optical instruments and in the design of laser-pumping
  cavities (ellipsoidal cavities focus light efficiently).

MEDICINE LITHOTRIPSY

  In extracorporeal shock wave lithotripsy (ESWL), an elliptical reflector
  focuses shock waves from one focus (where the shock wave is generated) onto
  a kidney stone at the other focus, shattering the stone without surgery.

ARCHITECTURE

  Elliptical domes, rooms, and halls exploit the reflection property for
  acoustics and lighting. The "Statuary Hall" in the U.S. Capitol is a famous
  whispering gallery.

PLANETARY ORBITS

  While planetary orbits are governed by gravity, the ellipse appears in
  Kepler's laws; the reflection property is not directly relevant to gravity
  (gravitational attraction is not reflection-like), but the ellipse's shape
  and focal properties are central to orbital mechanics.

THE OPTICAL / ACOUSTIC DERIVATION

  The reflection property follows from the focus-sum definition: the sum
  PF₁ + PF₂ is constant, so the gradient of this sum (the normal direction to
  the ellipse) bisects the angle between PF₁ and PF₂. By the law of reflection
  (equal angles of incidence and reflection), a ray from F₁ reflects toward
  F₂. This is the geometric explanation of the property.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. TANGENT LINE TO AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE TANGENT LINE FORMULA

  For the ellipse (x − h)²/a² + (y − k)²/b² = 1 and a point (x₀, y₀) on the
  ellipse, the tangent line is

    (x₀ − h)(x − h)/a² + (y₀ − k)(y − k)/b² = 1.

  This is the "T = 0" form: replace x² by x·x₀, y² by y·y₀, and 1 by 1 (in
  the normalized form), and simplify.

WORKED EXAMPLE 20.1

  For x²/25 + y²/9 = 1 at the point (3, 12/5) wait, let me use a simpler
  point: the vertex (5, 0).

  Tangent at (5, 0): (5)(x)/25 + (0)(y)/9 = 1 → x/5 = 1 → x = 5. The tangent
  is the vertical line x = 5 (tangent at the rightmost point). ✓

  Check: at the right vertex, the tangent is perpendicular to the major axis
  (which is horizontal), so it's vertical. ✓

WORKED EXAMPLE 20.2

  For x²/25 + y²/9 = 1 at the co-vertex (0, 3):

  Tangent: (0)(x)/25 + (3)(y)/9 = 1 → y/3 = 1 → y = 3. The tangent is the
  horizontal line y = 3 (tangent at the top point). ✓

WORKED EXAMPLE 20.3

  For x²/25 + y²/9 = 1 at the point (4, 9/5) check: 16/25 + 81/25/... let me
  verify. If x = 4, then 16/25 + y²/9 = 1 → y²/9 = 9/25 → y² = 81/25 → y =
  ±9/5. So the point (4, 9/5) is on the ellipse.

  Tangent: (4)(x)/25 + (9/5)(y)/9 = 1 → 4x/25 + y/5 = 1 →
  4x/25 + 5y/25 = 1 → 4x + 5y = 25.

  Check: at the point (4, 9/5), 4(4) + 5(9/5) = 16 + 9 = 25 ✓.

THE PARAMETRIC TANGENT

  For the parametrization x = h + a cos t, y = k + b sin t, the tangent line
  at parameter t is

    (x − h) cos t/a + (y − k) sin t/b = 1,

  or in slope-intercept form (for the centered case),

    y − k = −(b/a) cot t · (x − h).

The tangent line's slope at parameter t is −(b/a) cot t. Vertical tangents
occur at t = 0 and t = π (the vertices along the major axis); horizontal
tangents occur at t = π/2 and t = 3π/2 (the co-vertices).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMPLETING THE SQUARE GENERAL FORM TO STANDARD FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ellipse can appear in general second-degree form:

  Ax² + Cy² + Dx + Ey + F = 0    (B = 0, A and C same sign, A ≠ C).

To convert to standard form:

  STEP 1 Group the x-terms and the y-terms.

    A(x² + (D/A)x) + C(y² + (E/C)y) = −F.

  STEP 2 Complete the square in each bracket.

    A(x² + (D/A)x + (D/(2A))²) + C(y² + (E/C)y + (E/(2C))²)
      = −F + D²/(4A) + E²/(4C).

  STEP 3 Write as perfect squares.

    A(x + D/(2A))² + C(y + E/(2C))² = −F + D²/(4A) + E²/(4C).

  STEP 4 Normalize (divide by the right-hand side) to get

    (x − h)² / (R/A) + (y − k)² / (R/C) = 1,

    where h = −D/(2A), k = −E/(2C), and R = −F + D²/(4A) + E²/(4C).

  Then a² = R/A (if A < C), b² = R/C (if A < C), or the other way around if
  A > C, depending on the relative sizes of A and C (the smaller coefficient
  gets the larger denominator this is the "larger denominator = major axis"
  rule).

WORKED EXAMPLE 21.1

  Convert 4x² + 9y² − 16x + 18y − 11 = 0 to standard form.

  Step 1:  4(x² − 4x) + 9(y² + 2y) = 11.
  Step 2:  4(x² − 4x + 4) + 9(y² + 2y + 1) = 11 + 16 + 9 = 36.
  Step 3:  4(x − 2)² + 9(y + 1)² = 36.
  Step 4:  (x − 2)²/9 + (y + 1)²/4 = 1.

  So a² = 9 (under x²), a = 3, major axis HORIZONTAL; b² = 4, b = 2; c = √5;
  center (2, −1).

  Check: the coefficient 4 (smaller) is under x², and it produces the larger
  denominator 9. The coefficient 9 (larger) produces the smaller denominator
  4. So the major axis is along the variable with the SMALLER coefficient
  (here x²), confirming the horizontal orientation. ✓

WORKED EXAMPLE 21.2

  Convert x² + 4y² − 2x + 16y + 1 = 0 to standard form.

  Step 1:  (x² − 2x) + 4(y² + 4y) = −1.
  Step 2:  (x² − 2x + 1) + 4(y² + 4y + 4) = −1 + 1 + 16 = 16.
  Step 3:  (x − 1)² + 4(y + 2)² = 16.
  Step 4:  (x − 1)²/16 + (y + 2)²/4 = 1.

  So a² = 16 (under x²), a = 4, major axis HORIZONTAL; b² = 4, b = 2; c =
  √(16 − 4) = √12 = 2√3; center (1, −2).

  Check: the coefficient 1 (smaller) is under x², producing the larger
  denominator 16. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. SYMMETRY OF AN ELLIPSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ellipse has two axes of symmetry and one center of symmetry.

THE TWO AXES OF SYMMETRY

  - The line through the major axis (the major axis extended to infinity):
    reflecting the ellipse across this line gives the same ellipse.
  - The line through the minor axis (the minor axis extended to infinity):
    reflecting the ellipse across this line gives the same ellipse.

THE CENTER OF SYMMETRY

  - The center (h, k) is a point of symmetry: reflecting the ellipse through
    the center (a 180° rotation about the center) gives the same ellipse.

FOR THE STANDARD FORM

  (x − h)²/a² + (y − k)²/b² = 1 is symmetric about:

  - the horizontal line y = k (the major axis line if the ellipse is
    horizontal; the minor axis line if vertical);
  - the vertical line x = h;
  - the point (h, k).

SYMMETRY OF THE CENTERED ELLIPSE

  For x²/a² + y²/b² = 1 (centered at the origin), the symmetries are:

  - reflection across the x-axis: (x, y) → (x, −y) leaves the equation
    unchanged;
  - reflection across the y-axis: (x, y) → (−x, y) leaves the equation
    unchanged;
  - reflection across the origin: (x, y) → (−x, −y) leaves the equation
    unchanged;
  - fourfold symmetry of the "ellipse" (not to be confused with the circle's
    infinite rotational symmetry): the ellipse is invariant under a 180°
    rotation about the center, but not under a 90° rotation (unless a = b,
    which gives the circle).

COMPARISON WITH THE CIRCLE

  The circle has INFINITELY MANY axes of symmetry (every diameter), and is
  invariant under EVERY rotation about its center. The ellipse has only two
  axes (major and minor), and is invariant only under rotations that are
  multiples of 180° about its center (unless it is a circle, where a = b).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE ELLIPSE AS A CONIC SECTION ECCENTRICITY AND CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The ellipse is the conic with eccentricity

  0 < e < 1.

THE UNIFIED ECCENTRICITY TABLE

  CONIC       ECCENTRICITY
  ──────────  ────────────────────
  Circle      e = 0
  Ellipse     0 < e < 1
  Parabola    e = 1
  Hyperbola   e > 1

The circle is the LIMITING case e = 0 (a = b, c = 0, both foci at the center).

THE DISCRIMINANT TEST

  For the general equation Ax² + Bxy + Cy² + Dx + Ey + F = 0, the ellipse
  condition is

    B² − 4AC < 0.

  This includes the circle (special case A = C, B = 0) as well as the general
  ellipse (A ≠ C or B ≠ 0).

THE FOCUS-DIRECTRIX CONDITION

  The ellipse satisfies distance(P, focus) = e · distance(P, directrix) with
  0 < e < 1. This is the unifying definition that also leads to the polar form
  (Section 18).

THE SUM-OF-DISTANCES CONDITION (THE DEFINING PROPERTY)

  Every point P on the ellipse satisfies PF₁ + PF₂ = 2a, with the constant
  2a > 2c (twice the distance between the foci). This "sum of distances"
  property is specific to the ellipse and contrasts with the parabola
  (distance to focus = distance to directrix) and the hyperbola (absolute
  difference of distances to foci = constant).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. ELLIPSES IN REAL LIFE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PLANETARY ORBITS

  Planets move in approximately elliptical orbits around the Sun, with the Sun
  located at ONE focus. This is Kepler's FIRST LAW. The eccentricities are
  small for most planets (Earth e ≈ 0.0167), so the orbits are nearly
  circular; Mercury's eccentricity (e ≈ 0.2056) is the largest among the
  planets. Pluto's orbit (e ≈ 0.2488) is more eccentric.

  The semi-major axis a is the average of the perihelion and aphelion
  distances: a = (r_perihelion + r_aphelion)/2. The perihelion is a(1 − e) and
  the aphelion is a(1 + e). Kepler's THIRD LAW relates the semi-major axis to
  the orbital period: T² ∝ a³.

  Comets also follow elliptical orbits (for bound comets) with the Sun at one
  focus. Some comets (and interstellar objects) follow parabolic or hyperbolic
  trajectories.

SATELLITE ORBITS

  Artificial satellites can be placed in elliptical orbits (for example,
  Molniya orbits with high eccentricity, used for high-latitude
  communications, and geostationary transfer orbits). The geometry of the
  ellipse determines the satellite's speed and altitude variations.

ARCHITECTURE

  Elliptical shapes are used in:

  - domes and vaulted ceilings;
  - arches and doorways;
  - oval buildings (e.g., the "Oval Office" and many stadiums);
  - elliptical tracks (for running and racing).

  The ellipse's smooth curve and symmetry make it aesthetically and
  structurally attractive.

WHISPERING GALLERIES

  Some elliptical structures (e.g., the Statuary Hall in the U.S. Capitol, the
  Salt Lake Tabernacle) have special acoustic properties because of the
  reflection property (Section 19). Sound from one focus converges at the
  other focus, making whispers audible across the room.

ENGINEERING AND OPTICS

  - Elliptical mirrors are used in specialized optical systems (e.g., to focus
    light from one focus onto the other).
  - Elliptical gears produce variable speed ratios in mechanical systems.
  - Elliptical pipes, ducts, and structural members are used in engineering.
  - Elliptical orbits and trajectories in aerospace engineering.

MEDICINE

  - Extracorporeal shock wave lithotripsy (ESWL) uses an elliptical reflector
    to focus shock waves onto kidney stones.
  - Some medical imaging and therapeutic devices use elliptical geometry.

ASTRONOMY AND ASTROPHYSICS

  - Exoplanet orbits (discovered via the transit method) are often slightly
    elliptical.
  - Binary star systems: the two stars move in elliptical orbits around their
    common center of mass.
  - Galaxy dynamics: elliptical galaxies are a class of galaxies with
    elliptical shapes (though their stars do not orbit in simple ellipses).

CALCULUS AND INTEGRATION

  The ellipse is a standard curve for integration exercises: computing the
  area via ∫ b√(1 − x²/a²) dx, computing the arc length (which leads to
  elliptic integrals), computing the surface of revolution (ellipsoid), and
  computing the centroid of an elliptical region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. ELLIPSE VS. CIRCLE COMPARISON TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FEATURE                CIRCLE              ELLIPSE (non-circle)
  ─────────────────────  ──────────────────  ────────────────────────
  Eccentricity           e = 0               0 < e < 1
  Semi-axes              a = b = r           a > b > 0
  Foci                   both at center      two distinct points inside
  Focal distance c       c = 0               c = √(a² − b²) > 0
  Standard form          (x−h)²+(y−k)² = r²  (x−h)²/a²+(y−k)²/b² = 1
  Major axis             any diameter        the longer axis (length 2a)
  Minor axis             none (all equal)    the shorter axis (length 2b)
  Vertices               none distinguished  two endpoints of major axis
  Co-vertices            none                two endpoints of minor axis
  Axes of symmetry       infinitely many     two (major and minor)
  Rotational symmetry    every rotation      only 180° rotation
  Area                   πr²                 πab
  Perimeter              2πr (elementary)    elliptic integral (no
                                              elementary formula)
  Focus-sum property     trivial (PF₁ = r)   PF₁ + PF₂ = 2a (constant)
  Reflection property    trivial (radial)    focus-to-focus reflection
  Parabolic/elliptic     circular orbit      elliptical orbit

  The circle is the special case a = b (e = 0) of the ellipse. Every property
  of the ellipse reduces to the corresponding property of the circle when
  a = b (c = 0, e = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  HORIZONTAL ELLIPSE (major axis horizontal):

    (x − h)²/a² + (y − k)²/b² = 1,    a > b > 0.

    Center:      (h, k)
    Vertices:    (h ± a, k)
    Co-vertices: (h, k ± b)
    Foci:        (h ± c, k),    c = √(a² − b²)
    Eccentricity: e = c/a, 0 < e < 1
    Major axis length: 2a
    Minor axis length: 2b
    Latus rectum length: 2b²/a
    Area: πab

  VERTICAL ELLIPSE (major axis vertical):

    (x − h)²/b² + (y − k)²/a² = 1,    a > b > 0.

    Center:      (h, k)
    Vertices:    (h, k ± a)
    Co-vertices: (h ± b, k)
    Foci:        (h, k ± c),    c = √(a² − b²)
    Eccentricity: e = c/a, 0 < e < 1
    Major axis length: 2a
    Minor axis length: 2b
    Latus rectum length: 2b²/a
    Area: πab

  FOCAL RELATION:

    c² = a² − b²   (equivalently c = √(a² − b²))

  ECCENTRICITY:

    e = c/a = √(a² − b²)/a = √(1 − b²/a²),   0 < e < 1

  RECOVERING b FROM a AND e:

    b = a√(1 − e²).

  RECOVERING c FROM a AND e:

    c = ae.

  CIRCLE SPECIAL CASE:

    a = b = r;   c = 0;   e = 0;   (x − h)² + (y − k)² = r²;   area = πr².

  DIRECTION OF MAJOR AXIS:

    Larger denominator under (x − h)²  →  HORIZONTAL major axis.
    Larger denominator under (y − k)²  →  VERTICAL major axis.
    Equal denominators                  →  CIRCLE.

  AREA:

    A = πab.

  PERIMETER (approximate, Ramanujan):

    P ≈ π[3(a + b) − √((3a + b)(a + 3b))].

  TANGENT LINE AT (x₀, y₀):

    (x₀ − h)(x − h)/a² + (y₀ − k)(y − k)/b² = 1.

  PARAMETRIC FORM (horizontal):

    x = h + a cos t,
    y = k + b sin t.

  POLAR FORM (focus at pole):

    r = ed / (1 + e cos θ)   [or with sin, or sign flipped],
    where ed = b²/a = a(1 − e²).

  DISCRIMINANT CONDITION:

    B² − 4AC < 0  →  ellipse-type.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING THE FOCAL RELATION FOR ELLIPSE WITH THAT FOR HYPERBOLA.
     Ellipse: c² = a² − b² (foci INSIDE, c < a).
     Hyperbola: c² = a² + b² (foci OUTSIDE, c > a).
     Using c² = a² + b² for an ellipse gives a c larger than a, which is
     impossible for an ellipse.

  2. MISIDENTIFYING THE MAJOR AXIS.
     The major axis is along the variable with the LARGER denominator, NOT
     the first variable or the one under the numerator. For x²/9 + y²/25 = 1,
     the major axis is VERTICAL (y² denominator is larger), not horizontal.

  3. SWAPPING VERTICES AND CO-VERTICES.
     Vertices are on the MAJOR axis (longer, length 2a); co-vertices are on
     the MINOR axis (shorter, length 2b). Swapping them gives the wrong
     positions.

  4. PUTTING FOCI ON THE MINOR AXIS.
     The foci always lie on the MAJOR axis (distance c from center, in the
     direction of the larger denominator). A common error is to place them on
     the minor axis.

  5. FORGETTING THE CENTER SHIFT (h, k).
     In (x − h)²/a² + (y − k)²/b² = 1, the center is (h, k), NOT (0, 0).
     Vertices, co-vertices, and foci must be shifted accordingly.

  6. COMPUTING c AS √(a² + b²) INSTEAD OF √(a² − b²).
     For an ellipse, c² = a² − b². Adding b² instead of subtracting gives
     c > a, which is inconsistent with the foci being inside the ellipse.

  7. CONFUSING a AND b WITH THE FULL AXIS LENGTHS.
     a is the SEMI-major axis (half of 2a); b is the SEMI-minor axis (half
     of 2b). The major axis length is 2a, the minor axis length is 2b. Do not
     substitute a = 2a or b = 2b.

  8. USING THE AREA FORMULA πab AS π(2a)(2b).
     Area = πab (with a and b as semi-axes), NOT π(2a)(2b) = 4πab.

  9. MIXING UP THE ECCENTRICITY FORMULA.
     e = c/a (always, for the ellipse). Not e = a/c, not e = b/a. The
     eccentricity is always < 1 for an ellipse (so e = a/c > 1 would be
     wrong).

  10. FORGETTING TO CHECK WHETHER DENOMINATORS ARE EQUAL.
      If the denominators are equal (a = b), the "ellipse" is actually a
      circle, with e = 0 and foci coinciding at the center. Treating it as a
      non-circular ellipse (with c ≠ 0) gives wrong foci.

  11. MISPLACING THE CENTER WHEN COMPLETING THE SQUARE.
      When converting a general equation to standard form, the center is
      (−D/(2A), −E/(2C)), not (D/(2A), E/(2C)). Sign error gives wrong
      center.

  12. FORGETTING THE MULTIPLIER WHEN COMPLETING THE SQUARE.
      For A(x² + (D/A)x + (D/(2A))²), the added constant is A·(D/(2A))² =
      D²/(4A), added to the RIGHT-HAND SIDE. Forgetting the factor A gives
      wrong constants.

  13. NOT NORMALIZING TO = 1.
      After completing the square, divide through by the right-hand side to
      get the standard form with = 1. This normalization is essential for
      reading off a² and b² directly.

  14. ASSUMING THE SEMI-LATUS RECTUM IS b.
      The semi-latus rectum is b²/a, not b. The latus rectum length is 2b²/a,
      not 2b or 4p (the 4p form is for the parabola).

  15. CONFUSING THE PARAMETRIC ANGLE WITH THE POLAR ANGLE.
      In x = h + a cos t, y = k + b sin t, the parameter t is NOT the polar
      angle θ from the center (unless a = b, the circle). The tangent slope
      formula −(b/a) cot t uses t, not the polar angle.

  16. WRONG TANGENT SLOPE.
      For the ellipse, the tangent slope is NOT the derivative of y with
      respect to x from the Cartesian equation unless calculated carefully
      (implicit differentiation). The parametric slope is −(b/a) cot t, and
      the Cartesian slope is −(b²/a²)(x − h)/(y − k) (for the centered case).

  17. ASSUMING THE ELLIPSE'S PERIMETER HAS A SIMPLE FORMULA.
      Unlike the circle's 2πr, the ellipse has NO elementary perimeter
      formula. Ramanujan's approximation is used numerically.

  18. CONFUSING THE ELLIPSE'S ECCENTRICITY WITH THE CIRCLE'S.
      Circle: e = 0. Ellipse: 0 < e < 1. Parabola: e = 1. Hyperbola: e > 1.
      Mixing up the classification ranges leads to wrong conic types.

  19. IGNORING THE REFLECTION PROPERTY FOR APPLICATIONS.
      In whispering gallery, lithotripsy, and optical focusing problems, the
      reflection property (rays from one focus go to the other) is the key
      geometric fact. Missing it leads to wrong application reasoning.

  20. NOT CHECKING THE DISCRIMINANT FOR GENERAL EQUATIONS.
      For general form Ax² + Bxy + Cy² + Dx + Ey + F = 0, the ellipse
      condition is B² − 4AC < 0. Students sometimes check only A and C (same
      sign) without checking B (which must be considered in the full
      discriminant).

  21. MISIDENTIFYING THE ORIENTATION AFTER ROTATION.
      If B ≠ 0, the ellipse is ROTATED (its axes are not horizontal/vertical).
      The standard form (x − h)²/a² + (y − k)²/b² = 1 does not apply until
      the xy-term is eliminated by rotation. Ignoring rotation gives wrong
      orientation.

  22. FORGETTING THE FOCI ARE INSIDE THE ELLIPSE.
      The foci are at distance c < a from the center (inside the ellipse).
      If a computation gives c > a (from using the hyperbola's c² = a² + b²),
      the foci would be outside the ellipse geometrically impossible.

  23. CONFUSING THE MAJOR AXIS WITH THE FOCAL DISTANCE.
      The major axis length is 2a, while the distance between the foci is 2c.
      These are different quantities (2a > 2c). Mixing them up gives wrong
      semi-axes and eccentricities.

  24. FORGETTING THE LATUS RECTUM FORMULA FOR THE ELLIPSE.
      The latus rectum length is 2b²/a (not 4p, which is for the parabola).
      Students sometimes confuse the two conic formulas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify the center, a, b, c, vertices, co-vertices, foci, and
     eccentricity of x²/25 + y²/9 = 1.
     Solution: Center (0, 0), a = 5 (horizontal), b = 3, c = 4, vertices
     (±5, 0), co-vertices (0, ±3), foci (±4, 0), e = 0.8.

  2. Identify all parts of x²/9 + y²/25 = 1.
     Solution: Center (0, 0), a = 5 (vertical major axis), b = 3, c = 4,
     vertices (0, ±5), co-vertices (±3, 0), foci (0, ±4), e = 0.8.

  3. Identify all parts of (x − 2)²/16 + (y + 1)²/9 = 1.
     Solution: Center (2, −1), a = 4 (horizontal), b = 3, c = √7, vertices
     (6, −1) and (−2, −1), co-vertices (2, 2) and (2, −4), foci (2 ± √7, −1),
     e = √7/4 ≈ 0.661.

  4. Identify all parts of (x + 3)²/5 + (y − 4)²/11 = 1.
     Solution: Center (−3, 4), a = √11 (vertical major axis), b = √5,
     c = √6, vertices (−3, 4 ± √11), co-vertices (−3 ± √5, 4), foci
     (−3, 4 ± √6), e = √6/√11 ≈ 0.738.

  5. Find the equation of the horizontal ellipse centered at (0, 0) with
     a = 6 and b = 4.
     Solution: x²/36 + y²/16 = 1.

  6. Find the equation of the vertical ellipse centered at (1, 2) with
     a = 5 and b = 3.
     Solution: (x − 1)²/9 + (y − 2)²/25 = 1.

  7. Find the equation of the ellipse with foci at (±3, 0) and major axis
     length 10.
     Solution: The foci are at (±c, 0) with c = 3, and the major axis is
     horizontal with 2a = 10 → a = 5. Then b² = a² − c² = 25 − 9 = 16 →
     b = 4. The equation is x²/25 + y²/16 = 1.

  8. Find the equation of the ellipse with vertices at (±7, 0) and co-vertices
     at (0, ±4).
     Solution: Major axis horizontal, a = 7, b = 4. Equation: x²/49 + y²/16
     = 1.

  9. Find the equation of the ellipse with foci at (0, ±6) and
     co-vertices at (±3, 0).
     Solution: Foci on y-axis → vertical major axis. c = 6, b = 3.
     a² = c² + b² = 36 + 9 = 45. Equation: x²/9 + y²/45 = 1.

  10. Convert 4x² + 9y² − 16x + 18y − 11 = 0 to standard form and identify
      all parts.
      Solution: (x − 2)²/9 + (y + 1)²/4 = 1. Center (2, −1), a = 3
      (horizontal), b = 2, c = √5, vertices (5, −1) and (−1, −1),
      co-vertices (2, 1) and (2, −3), foci (2 ± √5, −1), e = √5/3.

  11. Convert x² + 4y² − 2x + 16y + 1 = 0 to standard form.
      Solution: (x − 1)²/16 + (y + 2)²/4 = 1. Center (1, −2), a = 4
      (horizontal), b = 2, c = √12 = 2√3, vertices (5, −2) and (−3, −2),
      co-vertices (1, 0) and (1, −4), foci (1 ± 2√3, −2), e = √3/2 ≈ 0.866.

  12. Convert 25x² + 9y² − 50x + 36y − 314 = 0 to standard form.
      Solution: 25(x² − 2x) + 9(y² + 4y) = 314.
      25(x − 1)² + 9(y + 2)² = 314 + 25 + 36 = 375.
      (x − 1)²/15 + (y + 2)²/(375/9) = 1 → (x − 1)²/15 + (y + 2)²/(125/3) = 1.
      Let me redo: 25(x − 1)² + 9(y + 2)² = 375. Divide by 375:
      (x − 1)²/15 + (y + 2)²/(375/9) = 1. 375/9 = 125/3 ≈ 41.667.
      So (x − 1)²/15 + (y + 2)²/(125/3) = 1.
      a² = 125/3 (under y, vertical), b² = 15, c² = 125/3 − 15 = 80/3,
      c = √(80/3) = 4√5/√3 = 4√15/3. Center (1, −2), vertical major axis.

  13. Find the eccentricity of x²/169 + y²/144 = 1.
      Solution: a² = 169, b² = 144, c² = 25, c = 5, e = 5/13.

  14. Find the eccentricity of (x + 1)²/49 + (y − 2)²/16 = 1.
      Solution: a² = 49, b² = 16, c² = 33, c = √33, e = √33/7 ≈ 0.821.

  15. Find the area of x²/25 + y²/9 = 1.
      Solution: A = πab = π(5)(3) = 15π.

  16. Find the area of (x − 1)²/36 + (y + 2)²/4 = 1.
      Solution: A = πab = π(6)(2) = 12π.

  17. Find the latus rectum length of x²/25 + y²/16 = 1.
      Solution: 2b²/a = 2(16)/5 = 32/5 = 6.4.

  18. Find the latus rectum length of y²/36 + x²/16 = 1.
      Solution: Vertical major axis (a² = 36, b² = 16), latus rectum = 2b²/a
      = 2(16)/6 = 32/6 = 16/3.

  19. Find the perimeter of x²/25 + y²/9 = 1 using Ramanujan's approximation.
      Solution: a = 5, b = 3. P ≈ π[3(a + b) − √((3a + b)(a + 3b))]
      = π[3(8) − √((15 + 3)(5 + 9))] = π[24 − √(18 · 14)] = π[24 − √252]
      = π[24 − 6√7] = π(24 − 15.875) ≈ π(8.125) ≈ 25.526.

  20. Find the perimeter of the circle x² + y² = 25 (a = b = 5).
      Solution: P ≈ π[3(10) − √((15 + 5)(5 + 15))] = π[30 − √400] = π[30 −
      20] = 10π. ✓ (Exact: 2πr = 10π.)

  21. Find the tangent line to x²/25 + y²/9 = 1 at (3, 12/5) check first
      that the point is on the ellipse.
      Solution: 9/25 + (144/25)/9 = 9/25 + 16/25 = 25/25 = 1 ✓.
      Tangent: (3)(x)/25 + (12/5)(y)/9 = 1 → 3x/25 + 12y/45 = 1 →
      3x/25 + 4y/15 = 1. Multiply by 75: 9x + 20y = 75.

  22. Find the tangent line to x²/25 + y²/9 = 1 at the point (0, 3).
      Solution: (0)(x)/25 + (3)(y)/9 = 1 → y/3 = 1 → y = 3. ✓

  23. Find the tangent line to (x − 2)²/16 + (y + 1)²/9 = 1 at the vertex
      (6, −1).
      Solution: (6 − 2)(x − 2)/16 + (−1 + 1)(y + 1)/9 = 1 → 4(x − 2)/16 = 1
      → (x − 2)/4 = 1 → x = 6. Vertical tangent at the right vertex. ✓

  24. Find the foci of the ellipse with equation 4x² + 9y² = 36.
      Solution: x²/9 + y²/4 = 1, a² = 9, b² = 4, c² = 5, c = √5. Foci
      (±√5, 0).

  25. Find the foci of the ellipse with equation 16x² + 25y² = 400.
      Solution: x²/25 + y²/16 = 1, a² = 25, b² = 16, c² = 9, c = 3. Foci
      (±3, 0).

  26. Find the foci of 9x² + 4y² = 36.
      Solution: x²/4 + y²/9 = 1 (vertical major axis, a² = 9), b² = 4,
      c² = 5, c = √5. Foci (0, ±√5).

  27. A planet orbits the Sun with a = 4 AU and e = 0.25. Find the
      perihelion and aphelion distances.
      Solution: Perihelion = a(1 − e) = 4(0.75) = 3 AU. Aphelion = a(1 + e)
      = 4(1.25) = 5 AU.

  28. Earth's orbit has a ≈ 1 AU and e ≈ 0.0167. Find the perihelion and
      aphelion distances.
      Solution: Perihelion ≈ 1(1 − 0.0167) = 0.9833 AU. Aphelion ≈ 1(1 +
      0.0167) = 1.0167 AU.

  29. A comet follows an elliptical orbit with perihelion 0.6 AU and aphelion
      20 AU. Find a and e.
      Solution: a = (0.6 + 20)/2 = 10.3 AU; e = (20 − 0.6)/(20 + 0.6) =
      19.4/20.6 ≈ 0.9417.

  30. Find the equation of the ellipse with foci at (±5, 0) and vertices at
      (±13, 0).
      Solution: a = 13, c = 5, b² = 169 − 25 = 144, b = 12. Equation
      x²/169 + y²/144 = 1.

  31. Find the equation of the ellipse with foci at (0, ±8) and vertices at
      (0, ±10).
      Solution: a = 10, c = 8, b² = 100 − 64 = 36, b = 6. Equation x²/36 +
      y²/100 = 1.

  32. The ellipse x²/49 + y²/36 = 1 is centered at the origin. Find the
      distance from the center to each focus.
      Solution: c = √(49 − 36) = √13. Distance = √13.

  33. The ellipse (x − 3)²/100 + (y + 2)²/36 = 1 has what focal distance c?
      Solution: c = √(100 − 36) = √64 = 8.

  34. Find the eccentricity of (x − 1)²/9 + (y − 2)²/25 = 1.
      Solution: Vertical major axis, a² = 25, b² = 9, c² = 16, c = 4, e = 4/5
      = 0.8.

  35. Find the eccentricity of the circle (x − 2)² + (y + 1)² = 49.
      Solution: e = 0.

  36. Classify the conic 4x² + 9y² − 16x + 18y − 11 = 0 by its discriminant.
      Solution: A = 4, B = 0, C = 9. B² − 4AC = 0 − 144 = −144 < 0 → ellipse.
      (Verify: (x − 2)²/9 + (y + 1)²/4 = 1, an ellipse. ✓)

  37. Classify the conic x²/9 + y²/25 = 1 by its discriminant.
      Solution: A = 1/9, B = 0, C = 1/25. B² − 4AC = 0 − 4(1/9)(1/25) =
      −4/225 < 0 → ellipse. ✓

  38. Verify that the circle is the limit of ellipses with a = b = r.
      Solution: For a = b = r, the equation (x − h)²/r² + (y − k)²/r² = 1
      becomes (x − h)² + (y − k)² = r², the circle of radius r centered at
      (h, k). The eccentricity becomes e = c/a = 0/a = 0. ✓

  39. A whispering gallery has an elliptical ceiling with semi-major axis 20 m
      and semi-minor axis 12 m. Find the foci separation.
      Solution: c = √(400 − 144) = √256 = 16 m. The foci are 32 m apart.

  40. In a lithotripsy device, the reflector is an ellipsoid with one focus at
      the shock-wave source and the other at the kidney stone. If the
      reflector has a = 15 cm and b = 9 cm, find the distance between the two
      focal points.
      Solution: c = √(225 − 81) = √144 = 12 cm. Distance between foci =
      2c = 24 cm.

  41. Find the coordinates of the points on x²/25 + y²/9 = 1 where the tangent
      is horizontal.
      Solution: Horizontal tangent occurs at the co-vertices (0, ±3), where
      y = ±b. (At the vertices, the tangent is vertical.)

  42. Find the points on x²/25 + y²/9 = 1 where the tangent is vertical.
      Solution: Vertical tangent at the vertices (±5, 0), where x = ±a.

  43. Compute the slope of the tangent to x²/25 + y²/9 = 1 at the point
      (3, 12/5).
      Solution: Implicit differentiation: 2x/25 + 2y y′/9 = 0 → y′ = −9x/(25y).
      At (3, 12/5): y′ = −9(3)/(25 · 12/5) = −27/(60) = −9/20 = −0.45.
      Check via the tangent line 9x + 20y = 75: slope = −9/20 = −0.45 ✓.

  44. Parametrize the ellipse (x − 1)²/16 + (y + 2)²/9 = 1.
      Solution: x = 1 + 4 cos t, y = −2 + 3 sin t, t ∈ [0, 2π).

  45. Find the value of the parametric angle t at which the ellipse (x − 1)²/16
      + (y + 2)²/9 = 1 is at its highest point.
      Solution: Highest point requires y maximum = −2 + 3 = 1 at t = π/2.
      So t = π/2, point (1, 1).

  46. Find the exact area of the region enclosed by the ellipse x²/a² + y²/b²
      = 1 using the integral A = 4 ∫₀^a b√(1 − x²/a²) dx.
      Solution: Let x = a sin t, dx = a cos t dt, √(1 − x²/a²) = cos t.
      A = 4 ∫₀^(π/2) b cos t · a cos t dt = 4ab ∫₀^(π/2) cos² t dt
      = 4ab · (π/4) = πab. ✓

  47. Show that the sum of distances from any point on the ellipse to the two
      foci is 2a (using the vertex).
      Solution: At the right vertex (a, 0) with foci (±c, 0):
      distance to right focus = |a − c| = a − c (since a > c).
      distance to left focus = |a + c| = a + c.
      Sum = (a − c) + (a + c) = 2a. ✓
      At the top co-vertex (0, b) with foci (±c, 0):
      distance to each focus = √(c² + b²) = √(a² − b² + b²) = √a² = a.
      Sum = a + a = 2a. ✓

  48. Find the equation of the ellipse with sum of focal distances 16, foci at
      (±4, 0).
      Solution: 2a = 16 → a = 8; c = 4. b² = a² − c² = 64 − 16 = 48.
      Equation: x²/64 + y²/48 = 1.

  49. Find the length of the latus rectum of the ellipse (x − 2)²/25 + (y + 1)²/16 = 1.
      Solution: Horizontal major axis (a² = 25, a = 5), b² = 16. Latus rectum
      length = 2b²/a = 32/5 = 6.4.

  50. Verify the ellipse's reflection property for the tangent at the co-vertex
      (0, b) of x²/a² + y²/b² = 1.
      Solution: The tangent at (0, b) is horizontal (y = b). The focus-to-
      co-vertex segments from F₁ = (−c, 0) and F₂ = (c, 0) to P = (0, b)
      each make the same angle with the horizontal tangent (by symmetry about
      the y-axis). The angle of incidence equals the angle of reflection
      (both = arctan(b/c) with the horizontal). So a ray from F₁ reflecting
      off the top of the ellipse reflects to F₂ (by symmetry, the two segments
      PF₁ and PF₂ are symmetric about the vertical line x = 0, which is
      perpendicular to the tangent). ✓ (Special case of the general reflection
      property; the general proof uses the gradient of the focal-distance sum.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Set of points P with PF₁ + PF₂ = 2a (constant > 2c = F₁F₂),
    where F₁, F₂ are the foci and a is the semi-major axis.

  STANDARD EQUATIONS
    Horizontal:  (x − h)²/a² + (y − k)²/b² = 1,   a > b > 0.
    Vertical:    (x − h)²/b² + (y − k)²/a² = 1,   a > b > 0.
    Circle:      (x − h)² + (y − k)² = r²,         a = b = r.

  KEY PARTS (horizontal case)

    Center:      (h, k)
    a:           semi-major axis = √(larger denominator)
    b:           semi-minor axis = √(smaller denominator)
    c:           √(a² − b²)   (focal distance)
    Vertices:    (h ± a, k)
    Co-vertices: (h, k ± b)
    Foci:        (h ± c, k)
    Major axis:  horizontal, length 2a
    Minor axis:  vertical, length 2b

  KEY PARTS (vertical case)

    Center:      (h, k)
    Vertices:    (h, k ± a)
    Co-vertices: (h ± b, k)
    Foci:        (h, k ± c)
    Major axis:  vertical, length 2a
    Minor axis:  horizontal, length 2b

  DIRECTION OF MAJOR AXIS
    Larger denominator under (x − h)²  →  horizontal major axis.
    Larger denominator under (y − k)²  →  vertical major axis.
    Equal denominators                  →  circle.

  FOCAL RELATION
    c² = a² − b²   (foci INSIDE the ellipse; c < a)
    Compare: hyperbola c² = a² + b² (foci OUTSIDE).

  ECCENTRICITY
    e = c/a = √(a² − b²)/a = √(1 − b²/a²),   0 < e < 1.
    e = 0 → circle;  e → 1⁻ → degenerate (line segment).

  SEMI-AXES FROM ECCENTRICITY
    b = a√(1 − e²),    c = ae.

  LATUS RECTUM
    Length = 2b²/a;   semi-latus rectum = b²/a = a(1 − e²).

  AREA
    A = πab.

  PERIMETER
    No elementary formula. Ramanujan approximation:
    P ≈ π[3(a + b) − √((3a + b)(a + 3b))].
    Exact: P = 4a · E(e), E = complete elliptic integral of the 2nd kind.

  PARAMETRIC FORM
    x = h + a cos t,  y = k + b sin t   (horizontal major axis)
    x = h + b cos t,  y = k + a sin t   (vertical major axis)

  POLAR FORM (focus at pole)
    r = ed / (1 + e cos θ),   ed = b²/a = a(1 − e²).
    Perihelion: r = a(1 − e) at θ = 0 (for the plus-sign form).
    Aphelion:   r = a(1 + e) at θ = π.

  TANGENT LINE AT (x₀, y₀)
    (x₀ − h)(x − h)/a² + (y₀ − k)(y − k)/b² = 1.

  SYMMETRY
    Two axes of symmetry (major and minor lines) and one center of symmetry.

  REFLECTION PROPERTY
    A ray from one focus reflects off the ellipse to the other focus.
    Applications: whispering galleries, lithotripsy, elliptical mirrors.

  DISCRIMINANT
    B² − 4AC < 0  →  ellipse-type.

  MAJOR-PARTS TABLE
    Part           Exists?
    ─────────────  ──────────
    Center         yes
    Vertices       2 (on major axis)
    Co-vertices    2 (on minor axis)
    Foci           2 (inside, on major axis)
    Major axis     yes (length 2a)
    Minor axis     yes (length 2b)
    Directrices    2 (paired with the 2 foci)
    Axes of sym.   2 (major and minor lines)
    Asymptotes     no
    Eccentricity   0 < e < 1 (e = 0 for circle)

  APPLICATIONS
    Planetary and satellite orbits (Kepler's first law), architecture (domes,
    arches, oval buildings), acoustics (whispering galleries), optics
    (elliptical mirrors), medicine (lithotripsy), engineering (elliptical
    gears, pipes), calculus (area, arc length, surface of revolution).

  COMMON MISTAKES
    - Confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola)
    - Misidentifying major axis (larger denominator, not first variable)
    - Swapping vertices and co-vertices
    - Placing foci on the minor axis (should be on major axis)
    - Forgetting center shift (h, k)
    - Treating a = b case as a non-circular ellipse
    - Completing-the-square sign error (center = (−D/(2A), −E/(2C)))
    - Forgetting the multiplier in completing the square
    - Not normalizing to = 1
    - Using the wrong latus rectum formula (ellipse: 2b²/a; parabola: 4p)
    - Confusing parametric angle t with polar angle θ
    - Assuming an elementary perimeter formula (only circle has one)
    - Wrong tangent slope or tangent line
    - Ignoring the rotation case (B ≠ 0)
    - Confusing a with 2a or b with 2b
    - Using area formula π(2a)(2b) instead of πab
    - Eccentricity formula error (e = c/a, not a/c or b/a)
    - Forgetting foci are inside the ellipse (c < a)
    - Confusing major axis length 2a with focal distance 2c
    - Ignoring the reflection property in applications
    - Using Cartesian formula for tangent without implicit differentiation
      (or wrong parametric slope)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ellipse is the conic section defined by the focus-sum condition
PF₁ + PF₂ = 2a. It is a closed, oval-shaped curve with two foci inside, two
axes of symmetry (major and minor), one center of symmetry, and an
eccentricity 0 < e < 1 that measures how elongated the ellipse is. Its
standard equations are (x − h)²/a² + (y − k)²/b² = 1 (horizontal) and
(x − h)²/b² + (y − k)²/a² = 1 (vertical), with a > b > 0. The focal relation
c² = a² − b² gives the foci distance c from the center; the eccentricity
e = c/a measures elongation; the circle is the special case a = b, e = 0.

The five operational truths:

  1. THE FOCUS-SUM DEFINITION IS THE HEART OF THE ELLIPSE.
     For every point P on the ellipse, PF₁ + PF₂ = 2a (a constant larger than
     the distance 2c between the foci). This gives the ellipse its closed,
     oval shape and its reflection property. The circle is the degenerate
     case where the two foci coincide (c = 0, a = b, e = 0).

  2. THE STANDARD FORM REVEALS THE ORIENTATION AND SEMI-AXES.
     In (x − h)²/a² + (y − k)²/b² = 1 (a > b > 0), the larger denominator
     sits under the major-axis variable: under (x − h)² for a horizontal
     ellipse, under (y − k)² for a vertical ellipse. The semi-axes a and b
     are the square roots of the larger and smaller denominators,
     respectively. The center is (h, k). If the denominators are equal, the
     ellipse is a circle.

  3. THE FOCAL RELATION AND ECCENTRICITY CONNECT THE PARAMETERS.
     The focal distance c satisfies c² = a² − b² (foci inside, c < a). The
     eccentricity e = c/a satisfies 0 < e < 1 and measures elongation:
     e → 0 gives a circle, e → 1⁻ gives a degenerate line segment. The
     relationships b = a√(1 − e²) and c = ae let any pair (a, e), (a, c), or
     (a, b) determine the others. The latus rectum length is 2b²/a = 2a(1 −
     e²).

  4. THE GEOMETRIC PARTS ARE COUPLED.
     Center (h, k); vertices (h ± a, k) or (h, k ± a); co-vertices (h, k ± b)
     or (h ± b, k); foci (h ± c, k) or (h, k ± c). All landmarks are measured
     from the center (h, k). The central rectangle with corners (h ± a, k ± b)
     (or (h ± b, k ± a)) is the bounding box, and the ellipse is tangent to
     its four sides at the four midpoints.

  5. THE ELLIPSE APPEARS EVERYWHERE.
     From Kepler's first law (planetary orbits are ellipses with the Sun at
     one focus) to whispering galleries (reflection property), from optics
     (elliptical mirrors) to lithotripsy (shock-wave focusing), from area
     πab to arc length via elliptic integrals the ellipse's properties have
     both fundamental mathematical interest and rich practical applications.
     The reflection property (rays from one focus reflect to the other) is
     the source of many of these applications.

The connection to the circle. The circle is the special case a = b (e = 0),
where the two foci coincide at the center and the ellipse becomes a perfect
circle of radius a. Every ellipse formula reduces to the corresponding circle
formula when a = b: area πab → πr², focal relation c² = a² − b² → c = 0,
eccentricity e = c/a → 0, symmetry (two axes → infinitely many), tangent
line, parametric form (x = a cos t, y = b sin t → circle), etc. The ellipse is
the natural generalization of the circle, obtained by stretching the circle
independently in two perpendicular directions.

The connection to the other conics. The ellipse is the conic with eccentricity
in (0, 1). Compared with the parabola (e = 1) and hyperbola (e > 1), the
ellipse is the only CLOSED conic (bounded). It has TWO foci, TWO axes of
symmetry, a CENTER, and NO asymptotes. The focal relation c² = a² − b²
contrasts with the hyperbola's c² = a² + b² (the sign of b² distinguishes
the two). The unifying focus-directrix definition (distance to focus = e ·
distance to directrix) and the polar form r = ed/(1 + e cos θ) apply to the
ellipse with 0 < e < 1 and connect it to Keplerian orbits.

The connection to linear algebra and affine geometry. An ellipse is the image
of a circle under an invertible linear transformation (or an affine map):
the linear map diag(a/r, b/r) sends the circle of radius r to the ellipse
with semi-axes a and b. This affine geometry is why so many ellipse formulas
carry over from the circle with just a factor of a·b (for area) or a scaling
in each coordinate (for the parametric form). The quadratic form matrix
[[1/a², 0], [0, 1/b²]] (in the aligned frame) has eigenvalues 1/a² and 1/b²,
whose inverses give the semi-axes squared a linear-algebraic perspective on
the ellipse's principal axes.

Master the focus-sum definition, the standard forms in both orientations, the
completing-the-square procedure, the focal relation c² = a² − b², the
eccentricity e = c/a, the geometric parts (center, vertices, co-vertices,
foci, axes, latus rectum), the area and perimeter formulas, the parametric
and polar forms, the reflection property, and the applications, and the
ellipse becomes a complete and unified topic both mathematically rich and
practically essential. The ellipse is the closed conic, the orbit of planets,
the shape of whispering galleries, and the focus of lithotripters: a curve
whose simple defining condition PF₁ + PF₂ = 2a generates a wealth of geometry
and application.
  `,
  examples: [
    "x²/25 + y²/9 = 1 → center (0, 0), a = 5, b = 3, c = 4, vertices (±5, 0), co-vertices (0, ±3), foci (±4, 0), e = 0.8",
    "x²/9 + y²/25 = 1 → center (0, 0), a = 5 (vertical), b = 3, c = 4, vertices (0, ±5), co-vertices (±3, 0), foci (0, ±4), e = 0.8",
    "(x − 2)²/16 + (y + 1)²/9 = 1 → center (2, −1), a = 4 (horizontal), b = 3, c = √7, vertices (6, −1) and (−2, −1)",
    "(x + 3)²/5 + (y − 4)²/11 = 1 → center (−3, 4), a = √11 (vertical), b = √5, c = √6",
    "c² = a² − b²  (foci inside, c < a)",
    "e = c/a, 0 < e < 1; e = 0 → circle; e → 1⁻ → degenerate",
    "Circle is special case with a = b, c = 0, e = 0",
    "Latus rectum length = 2b²/a; semi-latus rectum = b²/a",
    "Area = πab",
    "Perimeter ≈ π[3(a+b) − √((3a+b)(a+3b))] (Ramanujan)",
    "Parametric: x = h + a cos t, y = k + b sin t",
    "Polar (focus at pole): r = ed/(1 + e cos θ), ed = b²/a = a(1 − e²)",
    "Perihelion = a(1 − e); aphelion = a(1 + e)",
    "Tangent at (x₀, y₀): (x₀ − h)(x − h)/a² + (y₀ − k)(y − k)/b² = 1",
    "Direction: larger denominator under x² → horizontal major axis; under y² → vertical",
    "Equal denominators → circle",
    "Foci on the major axis at distance c = √(a² − b²) from center",
    "Vertices on major axis at distance a; co-vertices on minor axis at distance b",
    "Larger denominator = larger of a², b²; a = √(larger), b = √(smaller)",
    "4x² + 9y² − 16x + 18y − 11 = 0 → complete square → (x − 2)²/9 + (y + 1)²/4 = 1 (ellipse)",
    "x² + 4y² − 2x + 16y + 1 = 0 → (x − 1)²/16 + (y + 2)²/4 = 1 (horizontal ellipse, a = 4)",
    "Ellipse x²/25 + y²/9 = 1: a = 5, b = 3, c = 4, e = 0.8, area = 15π",
    "Ellipse with foci (±3, 0), a = 5 → b² = 25 − 9 = 16 → x²/25 + y²/16 = 1",
    "Ellipse with vertices (±7, 0), co-vertices (0, ±4) → x²/49 + y²/16 = 1",
    "Ellipse with foci (0, ±6), co-vertices (±3, 0) → x²/9 + y²/45 = 1",
    "x²/169 + y²/144 = 1 → c = 5, e = 5/13",
    "x²/49 + y²/36 = 1 → c = √13, e = √13/7 ≈ 0.515",
    "Reflection property: a ray from one focus reflects off the ellipse to the other focus",
    "Whispering gallery: sound from one focus converges at the other focus",
    "Lithotripsy: elliptical reflector focuses shock waves onto a kidney stone at the other focus",
    "Kepler's first law: planetary orbits are ellipses with the Sun at one focus",
    "Earth's orbit: a ≈ 1 AU, e ≈ 0.0167, perihelion ≈ 0.9833 AU, aphelion ≈ 1.0167 AU",
    "Ellipse a = 4 AU, e = 0.25 → perihelion = 3 AU, aphelion = 5 AU",
    "Comet with perihelion 0.6 AU, aphelion 20 AU → a = 10.3 AU, e ≈ 0.9417",
    "Hyperbola c² = a² + b² contrasts with ellipse c² = a² − b²",
    "Discriminant B² − 4AC < 0 → ellipse-type",
    "Circle: infinitely many axes of symmetry; ellipse: exactly two",
    "Circle: rotationally symmetric for every rotation; ellipse: only 180° rotation",
    "Ellipse has 2 foci, 2 vertices, 2 co-vertices, 2 axes of symmetry, 1 center, no asymptotes",
    "Major axis length 2a, minor axis length 2b (a > b)",
    "Semi-latus rectum b²/a = a(1 − e²) = ed in polar form",
    "x²/a² + y²/b² = 1 → (x − h) shift: (x − h)²/a² + (y − k)²/b² = 1",
    "Center of general ellipse Ax² + Cy² + Dx + Ey + F = 0 is (−D/(2A), −E/(2C))",
    "Warning: confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola)",
    "Warning: major axis is along the LARGER denominator, not the first variable",
    "Warning: vertices on major axis (distance a), co-vertices on minor axis (distance b)",
    "Warning: foci lie on the MAJOR axis (not minor axis)",
    "Warning: center of (x − h)²/a² + (y − k)²/b² = 1 is (h, k), not (0, 0)",
    "Warning: a = b makes it a circle (c = 0, e = 0), not a non-circular ellipse",
    "Warning: completing-the-square constant includes the multiplier A (or C)",
    "Warning: center from general form is (−D/(2A), −E/(2C)), not (D/(2A), E/(2C))",
    "Warning: normalize to standard form = 1 before reading a² and b²",
    "Warning: latus rectum length 2b²/a, not 4p (parabola) or 2b",
    "Warning: parametric angle t ≠ polar angle θ",
    "Warning: ellipse has NO elementary perimeter formula (use elliptic integral or Ramanujan)",
    "Warning: area is πab, not π(2a)(2b)",
    "Warning: eccentricity e = c/a < 1, not a/c > 1",
    "Warning: foci are inside the ellipse (c < a); if computation gives c > a, check formula",
    "Warning: major axis length is 2a, focal distance is 2c (different quantities)",
    "Warning: tangent line uses implicit differentiation or parametric slope, not naive y′ = b/a",
    "Warning: ignore reflection property at your peril in application problems",
    "Warning: if B ≠ 0, the ellipse is rotated apply rotation first",
    "Warning: do not confuse the 4p formula of the parabola with the ellipse's 2b²/a",
  ],
};

export default topic;