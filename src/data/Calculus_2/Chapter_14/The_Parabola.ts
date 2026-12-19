// filename: TheParabola.ts

const topic = {
  id: "the-parabola",
  title: "The Parabola",
  summary:
    "An expanded, self-contained guide to the parabola as a conic section. It develops the focus-directrix definition, the geometric anatomy (vertex, focus, directrix, axis of symmetry, focal parameter p, latus rectum, focal width), the standard equations in vertical and horizontal orientations, the completing-the-square procedure from general form, the quadratic function form, the parametric and polar forms, the tangent-line formulas, the reflection property, the area under a parabolic arch, worked examples for every orientation and translation, the real-life applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A parabola is one of the four major conic sections. It is the set of all points in
a plane that are equally distant from a fixed point (the FOCUS) and a fixed
line (the DIRECTRIX). Equivalently, it is the slice of a double cone by a plane
parallel to a generator (not through the apex), and it is the special case of a
conic with eccentricity exactly 1. Unlike the ellipse and the hyperbola, the
parabola is UNBOUNDED, and it is the only conic with a single focus, a single
directrix, and no center of symmetry.

Parabolas are important in analytic geometry, algebra, physics, engineering,
architecture, optics, and calculus. This guide develops the definition, the
geometric parts, the standard forms, the completing-the-square conversion,
the quadratic function form, the properties, the parametric and polar forms,
the tangent-line formulas, the reflection property, the applications, the
standard mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane, the four quadrants, and the distance
    formula d = √((x₂ − x₁)² + (y₂ − y₁)²);
  - the midpoint formula and the Pythagorean theorem;
  - the distance from a point (x₀, y₀) to a line Ax + By + C = 0, namely
    |Ax₀ + By₀ + C|/√(A² + B²);
  - algebraic manipulation of quadratics, including completing the square:
      ax² + bx + c = a(x + b/(2a))² + (c − b²/(4a));
  - the general second-degree equation Ax² + Bxy + Cy² + Dx + Ey + F = 0 and
    the discriminant test B² − 4AC for conic classification;
  - the graph of a quadratic function y = ax² + bx + c, its vertex, and its
    axis of symmetry;
  - the notion of a locus (set of points satisfying a geometric condition).

The single most important prerequisite is the combination of the distance
formula and the point-to-line distance formula, because the parabola is
defined by equating the two and everything else flows from that equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE FOCUS-DIRECTRIX DEFINITION

  Let F be a fixed point (the FOCUS) and let ℓ be a fixed line not passing
  through F (the DIRECTRIX). A parabola is the set of all points P in the
  plane such that

    distance(P, F) = distance(P, ℓ).

  In words: every point on the parabola is at the same distance from the
  focus as it is from the directrix. This single equation of distances is
  what carves out the U-shaped curve.

  The condition distance(P, F) = distance(P, ℓ) is equivalent to the
  focus-directrix form with eccentricity exactly 1:

    distance(P, F) = 1 · distance(P, ℓ).

  The parabola is therefore the conic with eccentricity e = 1 (Section 23).

THE EQUIVALENT DOUBLE-CONE DEFINITION

  A parabola is the intersection of a double cone with a plane that is
  parallel to exactly one generator of the cone (a plane that does NOT pass
  through the apex). Because the plane runs parallel to a generator, the
  intersection does not close up (unlike the ellipse) and does not produce
  two branches (unlike the hyperbola): it produces a single unbounded curve
  that opens in one direction. The plane is not perpendicular to the axis
  (that would give a circle) and not steep enough to cut both nappes (that
  would give a hyperbola).

THE EQUIVALENT LOCUS FORM IN COORDINATES

  Place the focus at F = (0, p) and the directrix at y = −p (a horizontal
  line p units below the origin, symmetric with the focus about the origin).
  Let P = (x, y) be a point on the parabola. Then

    distance(P, F) = √(x² + (y − p)²),
    distance(P, ℓ) = |y + p|.

  Setting them equal and squaring:

    x² + (y − p)² = (y + p)²
    x² + y² − 2py + p² = y² + 2py + p²
    x² = 4py.

  This is the standard form (Section 10, with h = k = 0) x² = 4py. The vertex
  is at the origin, the focus is at (0, p), and the directrix is y = −p.

THE IMPORTANT SPECIAL / DEGENERATE CASE

  If the focus lies ON the directrix (F ∈ ℓ), the "parabola" degenerates to
  the straight line through F perpendicular to ℓ. This is the DEGENERATE
  parabola: the set of points equidistant from a point and a line that passes
  through that point is the line through the point perpendicular to the given
  line. It is excluded from the standard definition (which requires F ∉ ℓ),
  but it is worth knowing as the limiting degenerate case.

THE DISTANCE p (FOCAL PARAMETER)

  The number p (signed) is the distance from the vertex to the focus, and
  also the distance from the vertex to the directrix, and half the distance
  from the focus to the directrix. The focus-directrix distance is 2|p|.
  The sign of p controls which way the parabola opens (Section 13). The
  quantity 4|p| is the focal width, i.e., the length of the latus rectum
  (Section 9).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SHAPE OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola looks like a symmetric U-shaped curve (or a horizontal C-shape
when it opens sideways). Its shape is controlled by the parameter p: larger
|p| gives a wider parabola (the focus is farther from the vertex, the
directrix is farther from the vertex), smaller |p| gives a narrower parabola.

THE FOUR REGIMES

  - |p| small:    narrow, sharply curved parabola (opens quickly).
  - |p| moderate: typical classroom parabola (e.g., x² = 4y, p = 1).
  - |p| large:    wide, gently curved parabola.
  - p → ∞:        the parabola flattens toward a horizontal line (degenerate
                  limit; the focus and directrix are at infinity).

THE QUADRATIC-FUNCTION PICTURE

  In y = ax² + bx + c, the coefficient a controls the width of the parabola:
  a = 1/(4p) (for a parabola opening up or down with focus (h, k + p)). Small
  |a| gives a wide parabola (large |p|); large |a| gives a narrow parabola
  (small |p|). The sign of a controls the opening direction: a > 0 upward,
  a < 0 downward (Section 16).

OPENING DIRECTION

  - Vertical parabola opens up (p > 0) or down (p < 0).
  - Horizontal parabola opens right (p > 0) or left (p < 0).
  - Sideways parabolas cannot be written as y = f(x), only as x = f(y).

THE ASYMPTOTIC DIRECTION

  Unlike the hyperbola, a parabola has no asymptotes. Its two arms become
  ever more vertical (for a vertical parabola) as |x| grows, but they do not
  approach any fixed line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. IMPORTANT PARTS OF A PARABOLA OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The main parts of a parabola are:

  - VERTEX: the turning point of the parabola; the point of the parabola
    closest to both the focus and the directrix.
  - FOCUS: the fixed point inside the parabola, at distance |p| from the
    vertex on the axis of symmetry.
  - DIRECTRIX: the fixed line outside the parabola, at distance |p| from the
    vertex on the opposite side of the axis of symmetry from the focus.
  - AXIS OF SYMMETRY: the line through the vertex and the focus, perpendicular
    to the directrix. It divides the parabola into two mirror-image halves.
  - FOCAL PARAMETER p: the signed distance from the vertex to the focus (also
    the signed distance from the vertex to the directrix).
  - LATUS RECTUM: the chord through the focus perpendicular to the axis of
    symmetry, with endpoints on the parabola. Its length is 4|p|.
  - FOCAL WIDTH: another name for the latus rectum length, 4|p|.
  - OPENING DIRECTION: up, down, left, or right, controlled by the sign of p
    and the orientation of the equation.

Section 4 through Section 9 develop each part in detail, and Section 10 and
Section 11 give the complete properties for vertical and horizontal
orientations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE VERTEX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The vertex is the turning point of the parabola: the point where the curve
reverses direction along the axis of symmetry. It is the point of the
parabola that is closest to both the focus and the directrix (the focus and
the directrix are each at distance |p| from the vertex).

For the standard form (x − h)² = 4p(y − k), the vertex is (h, k).
For the standard form (y − k)² = 4p(x − h), the vertex is (h, k).
For the quadratic form y = ax² + bx + c, the vertex is at

  (−b/(2a),  (4ac − b²)/(4a)).

GEOMETRIC LOCATION

  The vertex is the midpoint of the segment joining the focus to the foot of
  the perpendicular from the focus to the directrix. More simply: the vertex
  is halfway between the focus and the directrix along the axis of symmetry.

  Vertex = midpoint of (focus, foot of focus-perpendicular on directrix).

PROPERTIES

  - The vertex lies on the axis of symmetry.
  - The vertex is the lowest point if the parabola opens up, the highest point
    if it opens down, the leftmost point if it opens right, the rightmost
    point if it opens left.
  - The tangent at the vertex is parallel to the directrix (horizontal for a
    vertical parabola, vertical for a horizontal parabola).
  - The vertex is the point where the curvature of the parabola is largest
    (the parabola bends most sharply there).

WORKED EXAMPLE 4.1

  For y = x² − 4x + 3, find the vertex.
    a = 1, b = −4, c = 3.
    x_v = −b/(2a) = 4/2 = 2.
    y_v = (4ac − b²)/(4a) = (12 − 16)/4 = −1.
    Vertex: (2, −1).

  Check by completing the square: y = (x − 2)² − 1, so the vertex is (2, −1).
  ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FOCUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The focus is the fixed point inside the parabola from which every point on
the parabola is at the same distance as it is from the directrix.

POSITION OF THE FOCUS

  For (x − h)² = 4p(y − k) (vertical parabola):   F = (h, k + p).
  For (y − k)² = 4p(x − h) (horizontal parabola): F = (h + p, k).

  For y = ax² + bx + c (with h = −b/(2a), k = (4ac − b²)/(4a), p = 1/(4a)):
    F = (h, k + 1/(4a)).

PROPERTIES

  - The focus lies on the axis of symmetry, inside the "cup" of the parabola.
  - The focus is at distance |p| from the vertex.
  - The focus is at distance 2|p| from the directrix.
  - The focus is NOT on the parabola (the parabola curves around the focus).
  - Every point on the parabola is equidistant from the focus and the
    directrix (the defining property).

THE FOCAL PARAMETER p

  The signed quantity p is the distance from the vertex to the focus, with
  sign indicating direction:

    p > 0: focus is on the positive side of the vertex along the axis
           (up for vertical, right for horizontal).
    p < 0: focus is on the negative side (down for vertical, left for
           horizontal).

  The magnitude |p| is the actual distance. The number p is sometimes called
  the focal parameter or the focal length of the parabola.

  For the vertical standard form (x − h)² = 4p(y − k), the focus is at
  (h, k + p) and the directrix is y = k − p, so the distance from focus to
  directrix is 2|p|.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE DIRECTRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The directrix is the fixed line outside the parabola. Every point on the
parabola is at the same distance from the directrix as from the focus.

POSITION OF THE DIRECTRIX

  For (x − h)² = 4p(y − k) (vertical parabola):   ℓ: y = k − p.
  For (y − k)² = 4p(x − h) (horizontal parabola): ℓ: x = h − p.

  For y = ax² + bx + c (with h = −b/(2a), k = (4ac − b²)/(4a), p = 1/(4a)):
    ℓ: y = k − 1/(4a) = (4ac − b² − 1)/(4a).

PROPERTIES

  - The directrix is perpendicular to the axis of symmetry.
  - The directrix is at distance |p| from the vertex, on the opposite side of
    the vertex from the focus.
  - The directrix is at distance 2|p| from the focus.
  - The directrix does NOT intersect the parabola (the parabola stays on the
    focus side of the directrix).
  - For a vertical parabola, the directrix is a horizontal line; for a
    horizontal parabola, the directrix is a vertical line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE AXIS OF SYMMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The axis of symmetry is the line through the vertex and the focus, perpendicular
to the directrix. It divides the parabola into two mirror-image halves.

POSITION OF THE AXIS

  For (x − h)² = 4p(y − k) (vertical parabola):   x = h.
  For (y − k)² = 4p(x − h) (horizontal parabola): y = k.
  For y = ax² + bx + c:                            x = −b/(2a).

PROPERTIES

  - The axis of symmetry passes through the vertex and the focus.
  - The axis of symmetry is perpendicular to the directrix.
  - Reflecting the parabola across the axis of symmetry leaves the parabola
    unchanged.
  - The axis of symmetry is the line along which the parabola "opens": the
    parabola opens along the axis in the direction from the vertex toward the
    focus.
  - The axis of symmetry is NOT part of the parabola; it is an auxiliary line
    used for sketching and symmetry arguments.

THE TWO ARMS

  The two branches of the parabola are the two arms extending from the vertex
  along the axis of symmetry direction. They are mirror images of each other
  about the axis of symmetry. As one moves away from the vertex, the arms
  grow farther apart symmetrically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE FOCAL PARAMETER p
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The focal parameter p is the signed distance from the vertex to the focus
(equivalently, the signed distance from the vertex to the directrix, measured
in the opposite direction). Its magnitude |p| is the actual distance, and its
sign indicates the opening direction.

THE ROLE OF p

  - p determines the width of the parabola: larger |p| → wider parabola;
    smaller |p| → narrower parabola.
  - p determines the position of the focus relative to the vertex: focus is
    at distance |p| from the vertex along the axis of symmetry.
  - p determines the position of the directrix: at distance |p| from the
    vertex, on the opposite side from the focus.
  - p determines the latus rectum length: 4|p|.
  - The sign of p determines the opening direction:
      vertical parabola: p > 0 opens up, p < 0 opens down;
      horizontal parabola: p > 0 opens right, p < 0 opens left.

THE FOCUS-DIRECTRIX DISTANCE

  The distance from the focus to the directrix is 2|p| (twice |p|). This is
  because the focus is at distance |p| from the vertex on one side, and the
  directrix is at distance |p| from the vertex on the other side, so the
  total separation is 2|p|.

  In the standard form (x − h)² = 4p(y − k), the coefficient 4p is the
  product of 4 and the focal parameter p. The factor 4 is fixed by the
  geometry of the focus-directrix definition.

RELATION TO THE QUADRATIC COEFFICIENT a

  For y = ax² + bx + c (opening up or down), the coefficient a and the focal
  parameter p are related by

    a = 1/(4p),   i.e.,   p = 1/(4a).

  So |a| large means |p| small (narrow parabola), and |a| small means |p|
  large (wide parabola). This is the algebraic reflection of the geometric
  width-versus-focus-distance relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE LATUS RECTUM AND FOCAL WIDTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The LATUS RECTUM of a parabola is the chord through the focus perpendicular
to the axis of symmetry, with endpoints on the parabola.

Its length is

  4|p|.

Equivalently, the focal width of the parabola is 4|p|. This is the width of
the parabola at the height (or horizontal position) of the focus.

DERIVATION (vertical parabola, focus at (0, p), standard form x² = 4py):

  The vertical line through the focus is y = p. Substitute into x² = 4py:

    x² = 4p · p = 4p²
    x = ±2|p|.

  So the endpoints of the latus rectum are (2|p|, p) and (−2|p|, p), and the
  length is 4|p|.

  More generally, for (x − h)² = 4p(y − k) with focus at (h, k + p), the
  latus rectum is the horizontal chord y = k + p. Substituting:

    (x − h)² = 4p((k + p) − k) = 4p²
    x − h = ±2|p|
    x = h ± 2|p|.

  The endpoints are (h − 2|p|, k + p) and (h + 2|p|, k + p), and the length
  is 4|p|.

THE SEMI-LATUS RECTUM

  The semi-latus rectum is 2|p| (half the latus rectum length). This is the
  distance from the focus to either endpoint of the latus rectum, measured
  perpendicular to the axis of symmetry.

THE POLAR CONNECTION

  When the parabola is written in polar form r = 2|p|/(1 + cos θ) with the
  focus at the pole (and the directrix on the appropriate side), the numerator
  2|p| is the semi-latus rectum. The latus rectum length 4|p| is twice the
  semi-latus rectum. This connects the Cartesian and polar descriptions of the
  parabola (Section 18).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE VERTICAL PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STANDARD EQUATION

  (x − h)² = 4p(y − k).

The x-term is squared, and the y-term is linear. This signals a VERTICAL
parabola (axis of symmetry vertical, opening up or down).

KEY PROPERTIES

  - Vertex: (h, k).
  - Axis of symmetry: x = h (vertical line).
  - Opens up if p > 0, down if p < 0.
  - Focus: (h, k + p).
  - Directrix: y = k − p (horizontal line).
  - Latus rectum length: 4|p|, endpoints (h ± 2|p|, k + p).
  - Symmetry: about the vertical line x = h.
  - Focal width: 4|p|.
  - Focal distance (focus to directrix): 2|p|.

SPECIAL CASE: p > 0 (OPENING UP)

  The focus is above the vertex (k + p > k); the directrix is below the vertex
  (y = k − p < k). The parabola opens upward, with the vertex as the lowest
  point.

SPECIAL CASE: p < 0 (OPENING DOWN)

  The focus is below the vertex (k + p < k); the directrix is above the vertex
  (y = k − p > k). The parabola opens downward, with the vertex as the highest
  point.

CANONICAL FORM

  With h = k = 0: x² = 4py. Focus (0, p), directrix y = −p, vertex (0, 0).
  Opens up if p > 0, down if p < 0.

  Example: x² = 8y → 4p = 8 → p = 2 → opens up. Vertex (0, 0), focus (0, 2),
  directrix y = −2, latus rectum length 8, endpoints (±4, 2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE HORIZONTAL PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE STANDARD EQUATION

  (y − k)² = 4p(x − h).

The y-term is squared, and the x-term is linear. This signals a HORIZONTAL
parabola (axis of symmetry horizontal, opening left or right).

KEY PROPERTIES

  - Vertex: (h, k).
  - Axis of symmetry: y = k (horizontal line).
  - Opens right if p > 0, left if p < 0.
  - Focus: (h + p, k).
  - Directrix: x = h − p (vertical line).
  - Latus rectum length: 4|p|, endpoints (h + p, k ± 2|p|).
  - Symmetry: about the horizontal line y = k.
  - Focal width: 4|p|.
  - Focal distance (focus to directrix): 2|p|.

SPECIAL CASE: p > 0 (OPENING RIGHT)

  The focus is to the right of the vertex (h + p > h); the directrix is to the
  left of the vertex (x = h − p < h). The parabola opens to the right, with
  the vertex as the leftmost point.

SPECIAL CASE: p < 0 (OPENING LEFT)

  The focus is to the left of the vertex (h + p < h); the directrix is to the
  right of the vertex (x = h − p > h). The parabola opens to the left, with
  the vertex as the rightmost point.

CANONICAL FORM

  With h = k = 0: y² = 4px. Focus (p, 0), directrix x = −p, vertex (0, 0).
  Opens right if p > 0, left if p < 0.

  Example: y² = −12x → 4p = −12 → p = −3 → opens left. Vertex (0, 0),
  focus (−3, 0), directrix x = 3, latus rectum length 12, endpoints (−3, ±6).

NOTE

  A horizontal parabola is NOT the graph of a function y = f(x) because it
  fails the vertical-line test. It can however be written as x = g(y), a
  quadratic in y. The two arms of a horizontal parabola give two y-values
  for each x inside the range of the parabola (when it opens sideways).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE LATUS RECTUM DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The latus rectum of a parabola is the chord through the focus perpendicular
to the axis of symmetry, with endpoints on the parabola. Its length is 4|p|
for any parabola.

ENDPOINTS

  For (x − h)² = 4p(y − k), focus at (h, k + p):
    endpoints = (h − 2|p|, k + p) and (h + 2|p|, k + p).

  For (y − k)² = 4p(x − h), focus at (h + p, k):
    endpoints = (h + p, k − 2|p|) and (h + p, k + 2|p|).

FOCAL WIDTH

  The focal width of the parabola is another name for the latus rectum
  length: 4|p|. It measures how wide the parabola is at the level of the
  focus.

  For a vertical parabola with vertex at the origin and focus at (0, p),
  the parabola's width at height y = p is exactly 4|p| (spanning from
  x = −2|p| to x = +2|p|).

DERIVATION (for y² = 4px, horizontal, focus at (p, 0)):

  The vertical line through the focus is x = p. Substitute into y² = 4px:

    y² = 4p · p = 4p²
    y = ±2|p|.

  Endpoints: (p, 2|p|) and (p, −2|p|). Length: 4|p|.

THE POLAR CONNECTION

  When a parabola is written in polar form r = 2|p|/(1 + cos θ) with the
  focus at the pole, the numerator 2|p| is the semi-latus rectum. The latus
  rectum length is 4|p| = 2 × (semi-latus rectum). The latus rectum gives a
  convenient intrinsic scale for the parabola.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. HOW TO IDENTIFY THE DIRECTION OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a parabola in standard form, look at WHICH VARIABLE IS SQUARED:

  Equation form                  Type         Opens
  ─────────────────────────────  ───────────  ─────────────────────
  (x − h)² = 4p(y − k)           Vertical     up (p > 0) or down (p < 0)
  (y − k)² = 4p(x − h)           Horizontal   right (p > 0) or left (p < 0)

EASY RULE

  - x²  →  vertical parabola   (opens up or down).
  - y²  →  horizontal parabola (opens left or right).

The SIGN of p then determines the exact direction: positive p means the
parabola opens toward the positive side of the axis (up for vertical, right
for horizontal); negative p means the opposite.

EXAMPLES

  x² = 8y            →  x² term  →  vertical;  4p = 8 → p = 2 > 0  →  up.
  (x − 1)² = −4(y + 2) → x² term →  vertical;  4p = −4 → p = −1 < 0 → down.
  y² = 12x           →  y² term  →  horizontal; 4p = 12 → p = 3 > 0 → right.
  (y + 3)² = −8(x − 5) → y² term →  horizontal; 4p = −8 → p = −2 < 0 → left.

THE MNEMONIC

  The variable that is SQUARED determines the orientation: squared x → the
  parabola is "up-down"; squared y → the parabola is "sideways". The linear
  variable gives the direction: if the linear variable appears with a positive
  coefficient (in standard form), the parabola opens toward the positive
  side of that linear variable; if negative, toward the negative side.

  Careful: to apply this rule you must put the equation into STANDARD FORM
  (square on one side, linear on the other, coefficient of the linear side
  equal to 4p). For a general quadratic, complete the square first
  (Section 21).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLES FINDING ALL PARTS OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 14.1 x² = 8y

  x² is squared → vertical parabola.
  Compare with x² = 4py (canonical form, h = k = 0): 4p = 8 → p = 2 > 0.
  Opens up.

  Vertex: (0, 0).
  Focus: (0, 2).
  Directrix: y = −2.
  Axis of symmetry: x = 0 (y-axis).
  Latus rectum length: 4|p| = 8; endpoints (±4, 2).

EXAMPLE 14.2 y² = −12x

  y² is squared → horizontal parabola.
  Compare with y² = 4px: 4p = −12 → p = −3 < 0.
  Opens left.

  Vertex: (0, 0).
  Focus: (−3, 0).
  Directrix: x = 3.
  Axis of symmetry: y = 0 (x-axis).
  Latus rectum length: 4|p| = 12; endpoints (−3, ±6).

EXAMPLE 14.3 (x − 2)² = −8(y + 1)

  x² squared → vertical parabola.
  Compare with (x − h)² = 4p(y − k): h = 2, k = −1, 4p = −8 → p = −2 < 0.
  Opens down.

  Vertex: (2, −1).
  Focus: (h, k + p) = (2, −3).
  Directrix: y = k − p = −1 − (−2) = 1.
  Axis of symmetry: x = 2.
  Latus rectum length: 4|p| = 8; endpoints (2 ± 4, −3) = (−2, −3) and (6, −3).

EXAMPLE 14.4 (y + 3)² = 4(x − 1)

  y² squared → horizontal parabola.
  Compare with (y − k)² = 4p(x − h): h = 1, k = −3, 4p = 4 → p = 1 > 0.
  Opens right.

  Vertex: (1, −3).
  Focus: (h + p, k) = (2, −3).
  Directrix: x = h − p = 0.
  Axis of symmetry: y = −3.
  Latus rectum length: 4|p| = 4; endpoints (2, −3 ± 2) = (2, −5) and (2, −1).

EXAMPLE 14.5 y = x² − 4x + 3 (quadratic form)

  Complete the square:
    y = (x² − 4x) + 3 = (x − 2)² − 4 + 3 = (x − 2)² − 1.
  So (x − 2)² = y + 1 = 4p(y − k) with h = 2, k = −1, 4p = 1 → p = 1/4.

  Vertex: (2, −1).
  Focus: (2, −1 + 1/4) = (2, −3/4).
  Directrix: y = −1 − 1/4 = −5/4.
  Axis of symmetry: x = 2.
  Opens up (p = 1/4 > 0).
  Latus rectum length: 4p = 1; endpoints (2 ± 1/2, −3/4) = (3/2, −3/4) and
  (5/2, −3/4).

EXAMPLE 14.6 y = 2x² + 4x − 1

  Complete the square:
    y = 2(x² + 2x) − 1 = 2((x + 1)² − 1) − 1 = 2(x + 1)² − 3.
  So (x + 1)² = (y + 3)/2 = 4p(y − k) with h = −1, k = −3, 4p = 1/2 →
  p = 1/8.

  Vertex: (−1, −3).
  Focus: (−1, −3 + 1/8) = (−1, −23/8).
  Directrix: y = −3 − 1/8 = −25/8.
  Axis of symmetry: x = −1.
  Opens up (p > 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE GRAPH OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the parabola y = x² (equivalently x² = 4(1/4)y, p = 1/4, vertex (0, 0)):

  x    y = x²
  ───  ──────
  −2   4
  −1   1
   0   0
   1   1
   2   4

Plotting these points gives the classic U-shaped curve opening upward.

KEY FEATURES

  - Vertex: (0, 0).
  - Opens up (p = 1/4 > 0).
  - Focus: (0, 1/4).
  - Directrix: y = −1/4.
  - Axis of symmetry: x = 0 (the y-axis).
  - Symmetric about the y-axis (reflecting left and right halves coincide).

HOW TO SKETCH A PARABOLA

  1. Mark the vertex (h, k).
  2. Determine the orientation (which variable is squared, and the sign of p).
  3. Mark the focus at distance |p| from the vertex along the axis of symmetry.
  4. Draw the directrix at distance |p| on the opposite side of the vertex.
  5. Mark the two endpoints of the latus rectum (at distance 2|p| on either
     side of the focus perpendicular to the axis).
  6. Sketch the parabola passing through the vertex and the latus-rectum
     endpoints, opening away from the directrix.
  7. Check symmetry by plotting a few additional points symmetrically on both
     sides of the axis.

THE LATUS RECTUM AS A SKETCHING GUIDE

  The latus rectum gives four key points (vertex, two endpoints of the latus
  rectum, and the focus itself) that guide the hand sketch. The parabola
  passes through the vertex and the latus-rectum endpoints, curving around the
  focus. It is symmetric about the axis of symmetry, so only half needs to be
  drawn accurately.

RELATION TO THE GRAPH OF A CIRCLE OR ELLIPSE

  Unlike the ellipse, the parabola is UNBOUNDED. It is not the image of a
  circle under a linear map; instead it is the limit of ellipses as the
  eccentricity approaches 1 from below (Section 23). It is the curve traced
  by points equidistant from a point and a line, which distinguishes its
  shape from the ellipse (sum of two distances constant) and the hyperbola
  (difference of two distances constant).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE QUADRATIC FUNCTION FORM AND METRIC PROPERTIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE QUADRATIC FORM

  y = ax² + bx + c,   a ≠ 0.

  This is the algebraic form most often seen in algebra courses. It describes
  a VERTICAL parabola (opening up if a > 0, down if a < 0). It cannot describe
  a horizontal parabola (those have the form x = ay² + by + c).

CONVERTING TO STANDARD FORM

  Complete the square:

    y = a(x + b/(2a))² + (c − b²/(4a)).

  So:

    h = −b/(2a),   k = c − b²/(4a) = (4ac − b²)/(4a),
    p = 1/(4a).

  The standard form is therefore

    (x − h)² = 4p(y − k) = (1/a)(y − k),

  i.e., a(x − h)² = y − k, which rearranges to the completed-square form.

THE VERTEX FROM THE QUADRATIC FORM

  h = −b/(2a),   k = (4ac − b²)/(4a).

  The x-coordinate of the vertex is −b/(2a), and the y-coordinate is obtained
  by substituting x = −b/(2a) into the quadratic.

THE AXIS OF SYMMETRY

  x = −b/(2a).

THE FOCUS AND DIRECTRIX FROM THE QUADRATIC FORM

  Focus: (h, k + 1/(4a)) = (−b/(2a), (4ac − b² + 1)/(4a)).
  Directrix: y = k − 1/(4a) = (4ac − b² − 1)/(4a).

THE ROLE OF a (WIDTH AND DIRECTION)

  - a > 0: opens up.
  - a < 0: opens down.
  - |a| large: narrow parabola (small |p| = 1/(4|a|)).
  - |a| small: wide parabola (large |p| = 1/(4|a|)).
  - a = 0: not a parabola (a straight line).

THE Y-INTERCEPT

  Set x = 0: y = c. The point (0, c) lies on the parabola.

THE X-INTERCEPTS

  Set y = 0: ax² + bx + c = 0. Solutions:

    x = (−b ± √(b² − 4ac))/(2a).

  The discriminant Δ = b² − 4ac determines the number of x-intercepts:
    Δ > 0: two distinct x-intercepts (two real roots);
    Δ = 0: one x-intercept (double root; the vertex touches the x-axis);
    Δ < 0: no real x-intercepts (the parabola lies entirely above or below
           the x-axis).

  Note: the discriminant of the QUADRATIC FUNCTION b² − 4ac is different from
  the conic discriminant B² − 4AC that classifies a general second-degree
  equation (Section 23). For a conic of the form y = ax² + bx + c written as
  ax² + 0·xy + 0·y² − y + bx + c = 0, the conic discriminant is 0² −
  4(a)(0) = 0, which classifies as a parabola (the degenerate test confirms
  a genuine parabola for a ≠ 0).

INTERCEPTS OF A GENERAL PARABOLA

  The x-intercepts (where y = 0) and y-intercepts (where x = 0) are found by
  substitution just as for any curve. For a horizontal parabola (y − k)² =
  4p(x − h), the "x-intercept" (where y = 0) gives (0 − k)² = 4p(x − h), i.e.,
  x = h + k²/(4p), a single point (unless k = 0, then x = h). The
  "y-intercepts" (where x = 0) give (y − k)² = 4p(0 − h) = −4ph, which gives
  y = k ± √(−4ph) when −4ph ≥ 0 (or none when −4ph < 0).

METRIC PROPERTIES SUMMARY

  - Latus rectum length: 4|p|.
  - Focal distance (focus to directrix): 2|p|.
  - Distance from vertex to focus: |p|.
  - Distance from vertex to directrix: |p|.
  - Area under a parabolic arch: depends on the bounding chord (see below).
  - Arc length: HAS an elementary closed form in terms of logarithms and
    radicals (unlike the ellipse's perimeter). See the note below.

AREA UNDER A PARABOLIC ARCH (SEGMENT)

  Archimedes proved that the area between a parabolic arch and its chord is
  4/3 of the area of the largest inscribed triangle with the same base and
  height. In particular, if the arch is bounded below by the x-axis (for a
  parabola opening up with a horizontal chord), the area under the arch
  between x = x₁ and x = x₂ is

    A = ∫_{x₁}^{x₂} (ax² + bx + c) dx.

  For the canonical segment bounded by x² = 4py (opening up) and the chord
  y = Y (a horizontal line at height Y > 0), the enclosed area is

    A = (2/3) · (chord length) · (height) = (2/3) · 4√(pY) · Y
      = (8/3) Y^{3/2} √p.

  This 2/3 factor is the classical "two-thirds rule" for a parabolic segment
  (the area is 2/3 of the product of base and height, not 1/2 as for a
  triangle).

ARC LENGTH (BRIEF NOTE)

  For a parabola, the arc length integral ∫ √(1 + (y')²) dx generally involves
  √(1 + (2ax + b)²), which integrates in closed form in terms of logarithms
  and radicals (via asinh). So unlike the ellipse, the parabola's arc length
  has an elementary closed form. The arc length from x = x₁ to x = x₂ of
  y = ax² + bx + c is

    L = ∫_{x₁}^{x₂} √(1 + (2ax + b)²) dx,

  which evaluates to expressions involving asinh or ln. (This is not needed
  for basic conic work but is worth knowing as a contrast with the ellipse.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. PARAMETRIC FORM OF THE PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The parabola (x − h)² = 4p(y − k) (vertical, opening up if p > 0) can be
parametrized by

  x = h + 2pt,
  y = k + pt²,

for t ∈ (−∞, ∞). This is the standard parametrization: the parabola is
traced once as t runs over the real line, with t = 0 at the vertex (h, k).
For p > 0 (opening up), t → ±∞ gives points going up on both sides; t = ±1
gives the latus-rectum endpoints (h ± 2p, k + p).

THE HORIZONTAL PARABOLA PARAMETRIZATION

  For (y − k)² = 4p(x − h) (horizontal):

    x = h + pt²,
    y = k + 2pt,

  for t ∈ (−∞, ∞). At t = 0, the point is the vertex (h, k). As t → ±∞, the
  parabola extends in the direction of the opening.

For the canonical x² = 4py (opening up, h = k = 0):
  x = 2pt, y = pt².

For the canonical y² = 4px (opening right):
  x = pt², y = 2pt.

USES OF THE PARAMETRIZATION

  - Computes the tangent line (Section 20): the tangent at parameter t has
    slope dy/dx = (dy/dt)/(dx/dt) = (2pt)/(2p) = t for the vertical case
    (x = h + 2pt, y = k + pt²).
  - Provides a computational basis for drawing the parabola in computer
    graphics.
  - Gives a convenient way to express points on the parabola using a single
    parameter t (the "parabolic parameter") instead of x or y.
  - Leads to the tangent equation (Section 20) and to the "parametric"
    form of the chord and focal chord formulas.

THE TANGENT SLOPE FROM THE PARAMETER

  For x = h + 2pt, y = k + pt²:
    dx/dt = 2p, dy/dt = 2pt,
    dy/dx = t.

  So the slope of the tangent at parameter t is exactly t. This is a
  remarkably clean result and makes the parabola the "easiest" conic for
  tangent-line computations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. POLAR FORM OF THE PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the focus is placed at the pole (origin) and the directrix is a vertical
line to one side of the focus, the parabola has a polar equation of the form

  r = 2|p| / (1 ± cos θ)     or     r = 2|p| / (1 ± sin θ),

where the sign and the choice of cos vs. sin depend on the orientation and on
which side the directrix lies. For example:

  - r = 2|p|/(1 + cos θ) describes a parabola opening to the LEFT, with
    focus at the pole, vertex at (|p|, 0), directrix x = 2|p|.
  - r = 2|p|/(1 − cos θ) describes a parabola opening to the RIGHT, with
    focus at the pole, vertex at (−|p|, 0), directrix x = −2|p|.

In every case the numerator 2|p| is the semi-latus rectum (half the latus
rectum length 4|p|).

THE SEMI-LATUS RECTUM IN POLAR FORM

  The numerator 2|p| is the semi-latus rectum (half the latus rectum length
  4|p|). So the polar form can be written

    r = (semi-latus rectum) / (1 ± cos θ or 1 ± sin θ).

THE FOCUS-DIRECTRIX UNIFICATION

  The general focus-directrix polar form is

    r = ed / (1 + e cos θ),

  where e is the eccentricity and d is the distance from the focus to the
  directrix. For the parabola, e = 1 and d = 2|p| (the focus-directrix
  distance), so r = 2|p|/(1 + cos θ) (with the directrix on the appropriate
  side). This unifies the parabola with the ellipse and hyperbola: each conic
  is the polar curve r = ed/(1 + e cos θ) with its own eccentricity range.

BEHAVIOR OF r FOR r = 2|p|/(1 + cos θ)

  - θ = 0: r = 2|p|/(1 + 1) = |p| (the point closest to the focus, namely
    the vertex, at distance |p| from the focus).
  - θ = π/2: r = 2|p|/(1 + 0) = 2|p| (the latus-rectum level).
  - θ → π: cos θ → −1, denominator → 0⁺, so r → +∞. The parabola opens
    away along the negative x-direction (the direction θ = π) and becomes
    unbounded there.

CONVERSION TO CARTESIAN

  The polar form r = 2|p|/(1 + cos θ) with focus at the origin corresponds to
  the Cartesian standard form

    y² = 4|p|(|p| − x)

  (a horizontal parabola opening left, with vertex at (|p|, 0), focus at
  the origin, directrix x = 2|p|). The polar form with the focus at the pole
  is natural for problems involving the focus (orbits, comets, parabolic
  antennas, projectile-reach problems near the focus).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE REFLECTION PROPERTY OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A signature geometric property of the parabola is its REFLECTION PROPERTY:

  Any ray parallel to the axis of symmetry that strikes the inside of the
  parabola reflects through the focus. Conversely, any ray emanating from the
  focus reflects off the parabola parallel to the axis of symmetry.

EQUIVALENTLY

  The tangent line at any point P on the parabola makes equal angles with
  the segment PF (from P to the focus) and the line through P parallel to the
  axis of symmetry.

This "parallel-to-focus" (or "focus-to-parallel") property is what makes the
parabola the shape of choice for reflectors and antennas.

APPLICATIONS OF THE REFLECTION PROPERTY

  SATELLITE DISHES

    A parabolic dish reflects incoming parallel signals (from a distant
    satellite, which arrive as essentially parallel rays) to the focus,
    where the receiver (LNB, feed horn) is placed. The dish collects the weak
    signal over its entire area and concentrates it at the focus.

  CAR HEADLIGHTS

    The bulb is placed at the focus of a parabolic reflector. Light emitted
    from the bulb reflects off the reflector as a nearly parallel beam
    directed along the axis of symmetry, projecting ahead of the car.

  TELESCOPES

    Parabolic mirrors in reflecting telescopes (Newtonian, Cassegrain, etc.)
    collect parallel starlight and focus it at the prime focus. The primary
    mirror is parabolic to avoid spherical aberration for on-axis rays.

  PARABOLIC MICROPHONES

    Shotgun and parabolic microphones use a parabolic reflector to collect
    sound from a distance and concentrate it at the focus (where the
    microphone capsule sits), improving directionality and sensitivity.

  SOLAR COOKERS AND SOLAR CONCENTRATORS

    A parabolic mirror concentrates parallel sunlight onto a focal point,
    producing a high-temperature spot for cooking or generating steam.

  RADAR AND MICROWAVE ANTENNAS

    Parabolic antennas (both transmitting and receiving) use the same
    principle: signals from the focus reflect to a parallel beam, or parallel
    signals reflect to the focus.

THE GEOMETRIC DERIVATION

  The reflection property follows from the focus-directrix definition. At any
  point P on the parabola, the distance to the focus equals the distance to
  the directrix. The tangent line at P bisects the angle between the focal
  radius PF and the line through P parallel to the axis of symmetry (in the
  reflection context). By the law of reflection (equal angles of incidence
  and reflection), a ray parallel to the axis reflects through the focus, and
  vice versa. The gradient of the distance-to-focus-minus-distance-to-directrix
  function formalizes this bisection.

  More concretely, for the standard parabola x² = 4py with focus F = (0, p)
  and directrix y = −p, let P = (x, x²/(4p)) be a point on the parabola. The
  tangent line at P has slope x/(2p). The angle the tangent makes with the
  vertical (the axis of symmetry) equals the angle between PF and the vertical
  (the direction of the incoming parallel ray), by the equal-distance
  definition and elementary trigonometry. This shows the reflection property
  geometrically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. TANGENT LINE TO A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE TANGENT LINE FORMULA (VERTICAL PARABOLA)

  For (x − h)² = 4p(y − k) and a point (x₀, y₀) on the parabola, the tangent
  line is

    (x₀ − h)(x − h) = 2p(y + y₀ − 2k).

  This is a "T = 0" form: replace (x − h)² by (x₀ − h)(x − h), and replace
  4p(y − k) appropriately. In the centered canonical case (h = k = 0),
  x² = 4py:

    x₀ x = 2p(y + y₀).

  Since y₀ = x₀²/(4p), this can also be written y = (x₀ x)/(2p) − x₀²/(4p).

THE TANGENT LINE FORMULA (HORIZONTAL PARABOLA)

  For (y − k)² = 4p(x − h) and a point (x₀, y₀) on the parabola, the tangent
  line is

    (y₀ − k)(y − k) = 2p(x + x₀ − 2h).

THE PARAMETRIC TANGENT

  For the parametrization x = h + 2pt, y = k + pt², the tangent at parameter
  t (i.e., at the point (h + 2pt, k + pt²)) is

    y − (k + pt²) = t · (x − (h + 2pt)),

  because the slope is dy/dx = t (Section 17). Simplifying:

    y − k = t(x − h) − pt².

  Check at t = 0 (vertex (h, k)): y − k = 0, i.e., y = k, the horizontal
  tangent at the vertex (for a vertical parabola, correct because the vertex
  is the lowest point when p > 0). ✓

THE SLOPE VIA IMPLICIT DIFFERENTIATION

  For (x − h)² = 4p(y − k), differentiate implicitly:

    2(x − h) = 4p y'   →   y' = (x − h)/(2p).

  At the point (x₀, y₀), the slope is (x₀ − h)/(2p). This matches the
  tangent-line formula above (the coefficient of (x − h) in the tangent
  equation is (x₀ − h)/(2p)).

WORKED EXAMPLE 20.1

  For x² = 8y at the point (4, 2) (check: 16 = 8·2 ✓), find the tangent.
  Using (x₀ − h)(x − h) = 2p(y + y₀ − 2k) with h = k = 0, p = 2, x₀ = 4,
  y₀ = 2:

    4x = 2(2)(y + 2 − 0) = 4(y + 2)
    4x = 4y + 8
    x = y + 2,  i.e.,  y = x − 2.

  Check via slope: y' = x/(2p) = 4/4 = 1. Tangent through (4, 2) with slope 1:
  y − 2 = x − 4 → y = x − 2. ✓

WORKED EXAMPLE 20.2

  For y² = 12x at the point (3, 6) (check: 36 = 36 ✓), find the tangent.
  Using (y₀ − k)(y − k) = 2p(x + x₀ − 2h) with h = k = 0, p = 3, y₀ = 6,
  x₀ = 3:

    6y = 2(3)(x + 3) = 6(x + 3)
    y = x + 3.

  Check via implicit differentiation: 2y y' = 12 → y' = 6/y. At (3, 6),
  y' = 1. Tangent: y − 6 = 1(x − 3) → y = x + 3. ✓

WORKED EXAMPLE 20.3 (VERTEX TANGENT)

  For y = x², the vertex is (0, 0). Tangent at the vertex: y' = 2x = 0, so
  the tangent is y = 0 (the x-axis). ✓ (Horizontal tangent at the vertex of an
  upward-opening parabola.)

THE TANGENT AT THE LATUS RECTUM ENDPOINTS

  For x² = 4py (vertical, focus at (0, p)), the latus rectum endpoints are
  (±2|p|, p). The tangent at (2|p|, p) has slope (2|p|)/(2p) = sign(p)·1,
  i.e., the tangent is at 45° to the axis (for p > 0). This 45° angle is a
  useful special case of the reflection property: a vertical ray reflecting
  at a 45° tangent turns exactly horizontal toward the focus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMPLETING THE SQUARE GENERAL FORM TO STANDARD FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola can appear in general second-degree form:

  Ax² + Cy² + Dx + Ey + F = 0,   with B = 0 and one of A, C equal to 0
  (parabola condition: B² − 4AC = 0 and not both A and C zero).

Two main cases:

  CASE 1: A ≠ 0, C = 0 (vertical parabola from the x² term).
  CASE 2: A = 0, C ≠ 0 (horizontal parabola from the y² term).

(If B ≠ 0, the parabola is ROTATED; its axis is not horizontal or vertical.
The standard-form equation (x − h)² = 4p(y − k) or (y − k)² = 4p(x − h)
applies only after rotating the xy-term away. Most textbook problems use
B = 0.)

CONVERSION PROCEDURE (VERTICAL CASE, A ≠ 0, C = 0):

  STEP 1 Group the x-terms and y-terms; isolate the linear variable:

    A x² + D x = −E y − F.

  STEP 2 Complete the square in x:

    A(x² + (D/A)x + (D/(2A))²) = −E y − F + D²/(4A).

  STEP 3 Write as a perfect square:

    A(x + D/(2A))² = −E y − F + D²/(4A).

  STEP 4 Solve for y (if E ≠ 0):

    y = −(A/E)(x + D/(2A))² + (D²/(4A) − F)/E.

  In the standard form (x − h)² = 4p(y − k):

    h = −D/(2A),   4p = −E/A,   k = (D²/(4A) − F)/E,
    p = −E/(4A).

  The sign of p (i.e., the sign of −E/A) tells the opening direction; the
  sign of the coefficient A tells whether it is a genuine x² parabola
  (A ≠ 0). If A = 0, it is a horizontal parabola (CASE 2).

CONVERSION PROCEDURE (HORIZONTAL CASE, A = 0, C ≠ 0):

  STEP 1 Group the y-terms and x-terms; isolate the linear variable:

    C y² + E y = −D x − F.

  STEP 2 Complete the square in y:

    C(y + E/(2C))² = −D x − F + E²/(4C).

  STEP 3 Solve for x:

    x = −(C/D)(y + E/(2C))² + (E²/(4C) − F)/D.

  In standard form (y − k)² = 4p(x − h):

    k = −E/(2C),   4p = −D/C,   h = (E²/(4C) − F)/D,
    p = −D/(4C).

WORKED EXAMPLE 21.1 (VERTICAL)

  Convert x² − 4x − 8y + 28 = 0 to standard form.

  Step 1:  x² − 4x = 8y − 28.
  Step 2:  x² − 4x + 4 = 8y − 28 + 4 = 8y − 24.
  Step 3:  (x − 2)² = 8(y − 3).
  Step 4:  Compare with (x − h)² = 4p(y − k): h = 2, k = 3, 4p = 8 → p = 2.

  Vertex: (2, 3). Focus: (2, 5). Directrix: y = 1. Axis: x = 2.
  Opens up (p = 2 > 0). Latus rectum: 4|p| = 8.

WORKED EXAMPLE 21.2 (HORIZONTAL)

  Convert y² − 6y − 8x + 25 = 0 to standard form.

  Step 1:  y² − 6y = 8x − 25.
  Step 2:  y² − 6y + 9 = 8x − 25 + 9 = 8x − 16.
  Step 3:  (y − 3)² = 8(x − 2).
  Step 4:  Compare with (y − k)² = 4p(x − h): h = 2, k = 3, 4p = 8 → p = 2.

  Vertex: (2, 3). Focus: (4, 3). Directrix: x = 0. Axis: y = 3.
  Opens right (p = 2 > 0). Latus rectum: 8.

WORKED EXAMPLE 21.3 (VERTICAL WITH LEADING COEFFICIENT)

  Convert 2x² − 8x − 4y + 10 = 0 to standard form.

  Step 1:  2x² − 8x = 4y − 10.
  Step 2:  2(x² − 4x + 4) = 4y − 10 + 8 = 4y − 2.
  Step 3:  2(x − 2)² = 4y − 2.
  Step 4:  (x − 2)² = 2y − 1 = 2(y − 1/2).
           Compare with (x − h)² = 4p(y − k): h = 2, k = 1/2, 4p = 2 →
           p = 1/2.

  Vertex: (2, 1/2). Focus: (2, 1). Directrix: y = 0. Axis: x = 2.
  Opens up (p = 1/2 > 0). Latus rectum: 2.

WORKED EXAMPLE 21.4 (HORIZONTAL WITH LEADING COEFFICIENT)

  Convert 4y² + 16y − 12x + 4 = 0 to standard form.

  Step 1:  4y² + 16y = 12x − 4.
  Step 2:  4(y² + 4y + 4) = 12x − 4 + 16 = 12x + 12.
  Step 3:  4(y + 2)² = 12x + 12.
  Step 4:  (y + 2)² = 3x + 3 = 3(x + 1).
           Compare with (y − k)² = 4p(x − h): h = −1, k = −2, 4p = 3 →
           p = 3/4.

  Vertex: (−1, −2). Focus: (−1 + 3/4, −2) = (−1/4, −2). Directrix: x = −1 − 3/4
  = −7/4. Axis: y = −2. Opens right (p = 3/4 > 0). Latus rectum: 3.

NOTE ON SIGN ERRORS

  A common error is to misidentify the vertex (h, k) when completing the
  square. For A x² + D x + ... = 0, h = −D/(2A), not D/(2A). Similarly, when
  you add a constant to complete the square, you must add the SAME multiplied
  constant to the other side (accounting for the multiplier A). See Section 27
  for the common mistakes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. SYMMETRY OF A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola has ONE axis of symmetry and NO center of symmetry.

THE AXIS OF SYMMETRY

  - The line through the vertex and the focus, perpendicular to the directrix,
    is the axis of symmetry of the parabola.
  - Reflecting the parabola across its axis of symmetry gives the same
    parabola.
  - The axis of symmetry is the ONLY line of symmetry of a nondegenerate
    parabola.

NO CENTER OF SYMMETRY

  - The parabola has no center of symmetry: reflecting through any point does
    not map the parabola to itself. This contrasts with the ellipse and the
    hyperbola, which have a center of symmetry (the midpoint of the axes).
  - The absence of a center is why the parabola has only one focus and one
    directrix, while the ellipse and hyperbola each have two foci and two
    directrices.

FOR THE STANDARD FORM

  (x − h)² = 4p(y − k) is symmetric about the vertical line x = h.
  (y − k)² = 4p(x − h) is symmetric about the horizontal line y = k.
  x² = 4py is symmetric about the y-axis (x = 0).
  y² = 4px is symmetric about the x-axis (y = 0).

POINTWISE SYMMETRY ALONG THE AXIS

  If (x₀, y₀) is on the parabola (x − h)² = 4p(y − k), then its mirror image
  across the axis x = h is (2h − x₀, y₀), which is also on the parabola. This
  "two arms" symmetry is what makes the parabola easy to sketch: plot one
  side and reflect.

COMPARISON WITH OTHER CONICS

  - Circle: infinitely many axes of symmetry, a center.
  - Ellipse: two axes of symmetry, a center.
  - Hyperbola: two axes of symmetry, a center.
  - Parabola: one axis of symmetry, NO center.

This "one-axis, no-center" symmetry is the geometric signature of the
parabola and is closely tied to its eccentricity e = 1 (the boundary case
between the closed, centered ellipse and the open, centered hyperbola).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. THE PARABOLA AS A CONIC SECTION ECCENTRICITY AND CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The parabola is the conic with eccentricity

  e = 1.

THE UNIFIED ECCENTRICITY TABLE

  CONIC       ECCENTRICITY
  ──────────  ────────────────────
  Circle      e = 0
  Ellipse     0 < e < 1
  Parabola    e = 1
  Hyperbola   e > 1

The parabola sits exactly at the boundary between the bounded conics (circle
and ellipse, e < 1) and the unbounded two-branch hyperbola (e > 1). The
parabola is unbounded but has ONE branch (unlike the hyperbola's two
branches), and it has ONE focus and ONE directrix (unlike the ellipse and
hyperbola, which each have two of each).

THE DISCRIMINANT TEST

  For the general equation Ax² + Bxy + Cy² + Dx + Ey + F = 0, the parabola
  condition is

    B² − 4AC = 0

  with at least one of A, C nonzero (and the equation not reducing to a pair
  of parallel lines or a single line, which are the degenerate cases).

THE FOCUS-DIRECTRIX CONDITION

  The parabola satisfies distance(P, focus) = 1 · distance(P, directrix).
  This is the unifying definition that also applies to the ellipse
  (with 0 < e < 1) and the hyperbola (with e > 1), and leads to the polar
  form r = ed/(1 + e cos θ) with e = 1 (Section 18).

THE DIFFERENCE BETWEEN THE PARABOLA AND THE OTHER CONICS

  - CIRCLE (e = 0): one focus at the center, no directrix in the standard
    definition (a circle is the limit of an ellipse as the two foci merge).
  - ELLIPSE (0 < e < 1): sum of distances to two foci is constant (2a);
    two foci and two directrices.
  - PARABOLA (e = 1): distance to focus equals distance to directrix; one
    focus and one directrix; no center.
  - HYPERBOLA (e > 1): absolute difference of distances to two foci is
    constant (2a); two branches; two foci and two directrices.

  The parabola is the "middle case" where the constant in the distance
  condition is zero for the sum/difference formulation (no two-focus version
  makes sense) and the focus-directrix definition applies directly with e = 1.

THE CONIC SECTION INTERPRETATION

  Take a double right circular cone. A plane that cuts:
  - both nappes → hyperbola (e > 1);
  - one nappe, not parallel to a generator → ellipse (0 < e < 1);
  - one nappe, perpendicular to the axis → circle (e = 0);
  - one nappe, parallel to exactly one generator → parabola (e = 1);
  - through the apex → degenerate conic (point, line, or pair of lines).

The parabola is the transitional case: not steep enough to cut both nappes
(hyperbola), not shallow enough to close up on one nappe (ellipse). The plane
being parallel to a generator is the exact condition for e = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. PARABOLAS IN REAL LIFE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROJECTILE MOTION

  When an object is thrown or launched and air resistance is neglected, its
  trajectory is a parabola. The horizontal position is linear in time
  (x = v₀ₓt), the vertical position is quadratic (y = v₀ᵧt − ½gt²), and
  eliminating t gives a quadratic in x, i.e., a parabola:

    y = x tan θ − (g/(2v₀² cos²θ)) x².

  Examples: a thrown basketball, a kicked football, a launched artillery
  shell, a water stream from a fountain. The path is a downward-opening
  parabola, with the vertex at the apex of the trajectory.

SATELLITE DISHES AND PARABOLIC ANTENNAS

  A parabolic reflector focuses incoming parallel signals to the focus (and
  conversely sends signals from the focus out as parallel rays). Satellite
  dishes, radar antennas, and radio telescopes use parabolic reflectors
  because of this reflection property (Section 19).

CAR HEADLIGHTS AND SEARCHLIGHTS

  The bulb at the focus of a parabolic reflector sends light out in nearly
  parallel rays, illuminating the road ahead. This is why headlights and
  searchlights use parabolic mirrors.

TELESCOPES AND OPTICS

  Parabolic mirrors in reflecting telescopes (Newtonian, Cassegrain) bring
  parallel starlight to a focus without spherical aberration. The parabolic
  shape is essential for high-quality astronomical imaging on-axis.

ARCHITECTURE AND ENGINEERING

  Parabolic arches and roofs appear in architecture (the Gateway Arch in
  St. Louis is often described as a flattened catenary close to a parabola;
  parabolic bridges, parabolic vaults, and parabolic shells in modern
  architecture). Parabolic shapes are used in cable-stayed bridges, parabolic
  solar concentrators, and parabolic reflectors in lighting design.

SUSPENSION BRIDGES

  The main cables of a suspension bridge under a uniform load approximate a
  parabola (strictly, a catenary under its own weight; but under a uniform
  deck load, the cable shape is parabolic). Parabolic cable profiles are
  standard in bridge design.

FOUNTAINS AND WATER JETS

  Water jets from a fountain follow parabolic arcs when air resistance is
  neglected. The parabolic profile is used in fountain design and in
  estimating the range of the jet.

SATELLITE AND PLANETARY TRAJECTORIES

  Comets and spacecraft on parabolic trajectories are on the boundary between
  bound (elliptical) and unbound (hyperbolic) orbits. A parabolic orbit has
  exactly the escape velocity at any point: it is the limiting case between
  a bound orbit and an escaping hyperbola. Interplanetary probes sometimes
  use parabolic or near-parabolic trajectories for gravity assists.

MEDICINE AND LITHOTRIPSY

  While the classic lithotripsy (shock-wave kidney stone treatment) uses an
  elliptical reflector, the parabolic shape appears in other medical devices
  (parabolic reflectors in ultrasound transducers, parabolic focusing in
  some therapeutic beams).

PARABOLIC MICROPHONES AND AUDIO

  Parabolic reflectors are used in shotgun microphones to improve
  directionality, in parabolic sound-collection dishes, and in parabolic
  acoustic concentrators.

CALCULUS AND OPTIMIZATION

  Parabolas are the standard example of quadratic functions in calculus:
  finding the vertex (maximum or minimum), computing the derivative (linear),
  computing the integral (area under the parabola), and solving optimization
  problems (maximizing the range of a projectile, minimizing the cost of a
  parabolic-arch design, etc.).

PHYSICS AND ENGINEERING

  - The parabola is the path of a charged particle in a uniform electric
    field perpendicular to its velocity (e.g., an electron in a cathode-ray
    tube deflected by a plate).
  - Parabolic flight trajectories are used for "zero-g" training aircraft
    (the "vomit comet") during a parabolic arc, passengers experience
    near-weightlessness.
  - Parabolic troughs and parabolic dishes are used in concentrated solar
    power (CSP) systems to focus sunlight.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. PARABOLA VS. QUADRATIC FUNCTION COMPARISON TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The parabola is BOTH a geometric object (a conic section) and the graph of a
quadratic function (when it is a vertical parabola). The two viewpoints have
different emphasis; this table lines them up.

  FEATURE                GEOMETRIC PARABOLA       QUADRATIC FUNCTION
  ─────────────────────  ───────────────────────  ───────────────────────────
  Definition             focus-directrix locus    y = ax² + bx + c
  Orientation            vertical or horizontal   vertical only
  Eccentricity           e = 1 (always)           not part of the formulation
  Focus                  (h, k + p) or (h+p, k)   derivable: (h, k + 1/(4a))
  Directrix              y = k − p or x = h − p   derivable: y = k − 1/(4a)
  Axis of symmetry       x = h or y = k           x = −b/(2a)
  Vertex                 (h, k)                   (−b/(2a), (4ac−b²)/(4a))
  Focal parameter p      4p = coefficient of      p = 1/(4a)
                         linear term (in standard
                         form)
  Opens                  up/down/left/right       up (a > 0) or down (a < 0)
  Width                  |p| large → wide         |a| small → wide
  Standard form          (x−h)²=4p(y−k) or        y = a(x−h)² + k
                         (y−k)²=4p(x−h)
  Focal width (latus     4|p|                     1/|a| = 4|p|
  rectum length)
  Focus-directrix        yes (defining property)  implied by the algebra
  relation
  Reflection property    yes (parallel ↔ focus)   implied by the geometry
  Asymptotes             none                     none
  Center of symmetry     none                     none
  Number of foci         1                        1 (one geometric focus)
  Number of branches     1                        1 (the graph is one curve)

  The geometric definition (focus-directrix) is broader because it includes
  horizontal parabolas (y² = 4px, etc.), which are NOT functions of x (they
  fail the vertical-line test). The quadratic function form only describes
  VERTICAL parabolas (graphs of functions y = f(x)). Conversely, the
  quadratic function form makes the algebraic structure transparent (vertex
  at x = −b/(2a), roots from the discriminant, etc.) but hides the focus and
  directrix.

  CONVERSION

    Geometric standard form → quadratic function form:

      (x − h)² = 4p(y − k)   ⟺   y = (1/(4p))(x − h)² + k,
      so a = 1/(4p), b = −h/(2p), c = h²/(4p) + k.

    Quadratic function form → geometric standard form:

      y = ax² + bx + c   ⟺   (x + b/(2a))² = (1/a)(y − (c − b²/(4a))),
      so h = −b/(2a), k = c − b²/(4a), p = 1/(4a).

  The conversion is direct and elementary (just completing the square).
  Whenever you see y = ax² + bx + c, you can immediately read off the
  geometric quantities: vertex, focus, directrix, opening direction, width.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  VERTICAL PARABOLA (axis vertical, opens up or down):

    (x − h)² = 4p(y − k).

    Vertex:      (h, k)
    Focus:       (h, k + p)
    Directrix:   y = k − p
    Axis:        x = h
    Opens:       up (p > 0), down (p < 0)
    Latus rectum length: 4|p|
    Latus rectum endpoints: (h ± 2|p|, k + p)
    Focal distance: 2|p|

  HORIZONTAL PARABOLA (axis horizontal, opens left or right):

    (y − k)² = 4p(x − h).

    Vertex:      (h, k)
    Focus:       (h + p, k)
    Directrix:   x = h − p
    Axis:        y = k
    Opens:       right (p > 0), left (p < 0)
    Latus rectum length: 4|p|
    Latus rectum endpoints: (h + p, k ± 2|p|)
    Focal distance: 2|p|

  QUADRATIC FUNCTION FORM:

    y = ax² + bx + c.

    Vertex x:       x = −b/(2a)
    Vertex y:       y = (4ac − b²)/(4a)
    Axis:           x = −b/(2a)
    p = 1/(4a),     a = 1/(4p)
    Focus:          (−b/(2a), (4ac − b² + 1)/(4a))
    Directrix:      y = (4ac − b² − 1)/(4a)
    Opens:          up (a > 0), down (a < 0)
    Width:          |a| large → narrow; |a| small → wide

  FOCAL PARAMETER:

    |p| = distance from vertex to focus = distance from vertex to directrix
    = half the focus-directrix distance.

  LATUS RECTUM:

    Length = 4|p|.   Semi-latus rectum = 2|p|.

  DIRECTRIX-FOCUS DISTANCE:

    2|p|.

  PARAMETRIC FORM:

    Vertical:    x = h + 2pt,   y = k + pt².
    Horizontal:  x = h + pt²,   y = k + 2pt.
    Tangent slope in parameter t: t (for the vertical parametrization).

  POLAR FORM (focus at pole, directrix on the appropriate side):

    r = 2|p| / (1 ± cos θ)   [or with sin, sign depending on orientation].

  TANGENT LINE (vertical form, at (x₀, y₀) on the parabola):

    (x₀ − h)(x − h) = 2p(y + y₀ − 2k).

  TANGENT LINE (horizontal form, at (x₀, y₀)):

    (y₀ − k)(y − k) = 2p(x + x₀ − 2h).

  REFLECTION PROPERTY:

    Rays parallel to the axis reflect through the focus; rays from the focus
    reflect parallel to the axis.

  DISCRIMINANT CONDITION (general conic):

    B² − 4AC = 0   →   parabola-type (with nondegenerate condition).

  ECCENTRICITY:

    e = 1   (the defining value for a parabola).

  FOCUS-DIRECTRIX FORM:

    distance(P, focus) = distance(P, directrix).

  AREA UNDER A PARABOLIC ARCH:

    Segment bounded by a chord: 2/3 · (base) · (height) (Archimedes).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING THE TWO STANDARD FORMS.
     (x − h)² = 4p(y − k) is VERTICAL (x squared); (y − k)² = 4p(x − h) is
     HORIZONTAL (y squared). Swapping them puts the focus and directrix on
     the wrong axis.

  2. MISREADING THE SIGN OF p.
     p > 0 opens toward the positive side of the linear variable (up for
     vertical, right for horizontal). p < 0 opens toward the negative side.
     Forgetting the sign flips the opening direction.

  3. FORGETTING THE 4 IN 4p.
     The standard form is (x − h)² = 4p(y − k), not (x − h)² = p(y − k). If
     you forget the 4, p comes out four times too large and the focus and
     directrix are misplaced.

  4. CONFUSING THE VERTEX WITH THE FOCUS OR THE ORIGIN.
     The vertex is (h, k), not the focus (h, k + p). In the canonical form
     (h = k = 0) the vertex is at the origin, but the focus is at (0, p) not
     at the origin. Many students mistakenly put the focus at the vertex.

  5. PUTTING THE FOCUS ON THE DIRECTRIX.
     The focus and the directrix are on opposite sides of the vertex, each
     at distance |p| from the vertex. The focus is not on the directrix
     (that's the degenerate case).

  6. USING p = 4p OR p = 2p.
     In (x − h)² = 4p(y − k), the coefficient of the linear term is 4p, so
     p = (linear coefficient)/4. Not p = linear coefficient, and not
     p = linear coefficient/2.

  7. MIS-COMPUTING THE LATUS RECTUM.
     Length is 4|p|, not 2|p|, not p, not 2p. The endpoints are at distance
     2|p| on each side of the focus, so the total length is 4|p|.

  8. USING THE WRONG SIGN IN THE DIRECTRIX.
     For (x − h)² = 4p(y − k), the directrix is y = k − p, NOT y = k + p.
     The directrix is on the opposite side of the vertex from the focus.

  9. FORGETTING THE VERTEX SHIFT (h, k).
     In (x − h)² = 4p(y − k), the vertex is (h, k), not (0, 0), and the focus
     is (h, k + p), not (0, p). The directrix is y = k − p, not y = −p.

  10. ADDING INSTEAD OF SUBTRACTING WHEN COMPLETING THE SQUARE.
      For x² − 4x, completing the square gives (x − 2)² − 4. The vertex
      x-coordinate is 2 (since h = −D/(2A) = −(−4)/(2·1) = 2), not −2.

  11. FORGETTING THE MULTIPLIER WHEN COMPLETING THE SQUARE.
      In A x² + D x, you add A(D/(2A))² = D²/(4A) to the other side. If you
      forget A, the constant is wrong.

  12. NOT PUTTING THE EQUATION IN STANDARD FORM BEFORE READING p.
      In y = ax² + bx + c, the coefficient a is NOT 4p (or p). You must
      complete the square to (x − h)² = 4p(y − k). Equivalently, p = 1/(4a).

  13. MISTAKING THE QUADRATIC DISCRIMINANT FOR THE CONIC DISCRIMINANT.
      The quadratic discriminant b² − 4ac tells the number of x-intercepts
      of y = ax² + bx + c. The conic discriminant B² − 4AC (of
      Ax² + Bxy + Cy² + Dx + Ey + F = 0) tells the conic type; for a parabola
      it must be 0. Don't confuse the two.

  14. ASSUMING A HORIZONTAL PARABOLA IS A FUNCTION.
      y² = 4px is not a function of x (it fails the vertical-line test).
      A horizontal parabola cannot be written as y = f(x) globally. Don't try
      to "solve for y" and treat the result as a single function; it is two
      branches (±√(4px)).

  15. CONFUSING THE PARABOLA WITH A CATENARY.
      A hanging chain is a catenary (cosh), not a parabola (they are close
      for short spans but not identical). A suspension-bridge deck-load cable
      is parabolic, but the free-hanging chain is a catenary. Don't call a
      catenary a parabola without noting the distinction.

  16. USING THE ELLIPSE FORMULA FOR THE PARABOLA.
      The ellipse has two foci, two directrices, a center, and eccentricity
      < 1. The parabola has one focus, one directrix, no center, and e = 1.
      Mixing the formula sets (e.g., using c² = a² − b² for the parabola, or
      using 2b²/a for the latus rectum) gives wrong results.

  17. WRONG TANGENT LINE FORMULA.
      For (x − h)² = 4p(y − k), the tangent at (x₀, y₀) is
      (x₀ − h)(x − h) = 2p(y + y₀ − 2k). Using 2(x₀ − h)(x − h) = 4p(y − y₀)
      (wrong factor) or (x₀ − h)(x − h) = 4p(y + y₀ − 2k) (wrong factor of 2)
      gives wrong results.

  18. USING IMPLICIT DIFFERENTIATION INCORRECTLY.
      For (x − h)² = 4p(y − k): differentiate to get 2(x − h) = 4p y', so
      y' = (x − h)/(2p). Don't forget the chain rule or the factor of 4p.

  19. ASSUMING THE PARABOLA HAS A CENTER.
      The parabola has NO center of symmetry (unlike the ellipse and
      hyperbola). It is a single-branch, single-focus curve. Don't try to
      compute "the center" (the vertex is not a center).

  20. CONFUSING THE FOCAL PARAMETER p WITH THE FOCUS-DIRECTRIX DISTANCE.
      |p| is the distance from the VERTEX to the focus, and ALSO from the
      vertex to the directrix, and HALF the focus-to-directrix distance
      (which is 2|p|). Mixing these up gives a focus or directrix off by a
      factor of 2.

  21. IGNORING THE SIGN OF p IN THE STANDARD FORM.
      (x − h)² = −4p(y − k) with p > 0 is equivalent to (x − h)² = 4p'(y − k)
      with p' = −p < 0, opening DOWN. Don't treat the minus sign as
      cosmetic; it flips the opening direction.

  22. ASSUMING THE PARABOLA'S ARC LENGTH NEEDS AN ELLIPTIC INTEGRAL.
      Unlike the ellipse (whose perimeter is a non-elementary elliptic
      integral), the parabola's arc length DOES have an elementary closed form
      in terms of logarithms (asinh) and radicals. This is a common
      misconception carried over from the ellipse.

  23. FORGETTING THE LATUS RECTUM IN SKETCHING.
      The latus-rectum endpoints give the key points for sketching the
      parabola. Omitting them leads to an inaccurate sketch.

  24. CONFUSING THE PARABOLA'S REFLECTION PROPERTY WITH THE ELLIPSE'S.
      The parabola's reflection property maps parallel rays ↔ focus rays
      (parallel-to-axis ↔ focus). The ellipse's reflection property maps
      focus-to-focus rays (focus₁ → focus₂). Mixing them up confuses the
      applications (satellite dishes are parabolic; whispering galleries are
      elliptical).

  25. MISIDENTIFYING THE ORIENTATION AFTER A ROTATION.
      If B ≠ 0 in the general equation Ax² + Bxy + Cy² + Dx + Ey + F = 0, the
      parabola is ROTATED (its axis is not horizontal or vertical). The
      standard-form equations (x − h)² = 4p(y − k) and (y − k)² = 4p(x − h)
      do not apply until the xy-term is eliminated by rotation. Ignoring the
      rotation gives the wrong orientation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify the vertex, focus, directrix, and opening direction of
     x² = 8y.
     Solution: x² = 4py with 4p = 8 → p = 2. Vertex (0, 0), focus (0, 2),
     directrix y = −2, opens up. Latus rectum length 8.

  2. Identify all parts of y² = −12x.
     Solution: y² = 4px with 4p = −12 → p = −3. Vertex (0, 0), focus (−3, 0),
     directrix x = 3, axis y = 0, opens left. Latus rectum length 12.

  3. Identify all parts of (x − 1)² = 4(y + 2).
     Solution: Vertical, h = 1, k = −2, 4p = 4 → p = 1. Vertex (1, −2),
     focus (1, −1), directrix y = −3, axis x = 1, opens up. Latus rectum
     length 4, endpoints (1 ± 2, −1) = (−1, −1) and (3, −1).

  4. Identify all parts of (y + 3)² = −8(x − 2).
     Solution: Horizontal, h = 2, k = −3, 4p = −8 → p = −2. Vertex (2, −3),
     focus (0, −3), directrix x = 4, axis y = −3, opens left. Latus rectum
     length 8, endpoints (0, −3 ± 4) = (0, −7) and (0, 1).

  5. Find the standard-form equation of the vertical parabola with vertex
     (0, 0) and focus (0, 3).
     Solution: Vertical, p = 3, so 4p = 12. Equation: x² = 12y. Directrix:
     y = −3.

  6. Find the standard-form equation of the horizontal parabola with vertex
     (0, 0) and focus (2, 0).
     Solution: Horizontal, p = 2, 4p = 8. Equation: y² = 8x. Directrix:
     x = −2.

  7. Find the standard-form equation of the parabola with vertex (1, 2) and
     focus (1, 5).
     Solution: Vertical (focus above vertex), p = 3, 4p = 12. Equation:
     (x − 1)² = 12(y − 2).

  8. Find the standard-form equation of the parabola with vertex (−2, 3) and
     focus (−5, 3).
     Solution: Horizontal (focus left of vertex), p = −3, 4p = −12. Equation:
     (y − 3)² = −12(x + 2).

  9. Find the equation of the parabola with vertex (0, 0), axis the y-axis,
     and passing through (4, 2).
     Solution: Vertical, x² = 4py. At (4, 2): 16 = 8p → p = 2. Equation:
     x² = 8y.

  10. Find the equation of the parabola with vertex (0, 0), opening right,
      and passing through (2, 4).
      Solution: Horizontal, y² = 4px. At (2, 4): 16 = 8p → p = 2. Equation:
      y² = 8x.

  11. Find the equation of the parabola with focus (0, −1) and directrix
      y = 1.
      Solution: The vertex is halfway between focus and directrix: (0, 0).
      The parabola opens down (focus below vertex), p = −1, 4p = −4. Equation:
      x² = −4y.

  12. Find the equation of the parabola with focus (2, 0) and directrix
      x = −2.
      Solution: Vertex (0, 0), opens right, p = 2, 4p = 8. Equation: y² = 8x.

  13. Find the vertex, focus, and directrix of y = x² − 4x + 3.
      Solution: Complete the square: y = (x − 2)² − 1. Vertex (2, −1),
      (x − 2)² = y + 1 = 4p(y − k) with 4p = 1 → p = 1/4. Focus (2, −3/4),
      directrix y = −5/4. Opens up.

  14. Find the vertex, focus, and directrix of y = −2x² + 4x − 5.
      Solution: y = −2(x² − 2x) − 5 = −2((x − 1)² − 1) − 5 = −2(x − 1)² − 3.
      Vertex (1, −3), −2(x − 1)² = y + 3 → (x − 1)² = −(y + 3)/2 = 4p(y + 3)
      with 4p = −1/2 → p = −1/8. Focus (1, −3 − 1/8) = (1, −25/8),
      directrix y = −3 + 1/8 = −23/8. Opens down.

  15. Find the vertex of y = 3x² + 6x − 1.
      Solution: x_v = −b/(2a) = −6/6 = −1. y_v = 3(1) − 6 − 1 = −4.
      Vertex (−1, −4). Opens up (a = 3 > 0).

  16. Find the x-intercepts of y = x² − 4x + 3.
      Solution: x² − 4x + 3 = 0 → (x − 1)(x − 3) = 0 → x = 1 or x = 3.
      x-intercepts: (1, 0) and (3, 0).

  17. Find the y-intercept of y = x² − 4x + 3.
      Solution: Set x = 0: y = 3. y-intercept (0, 3).

  18. Find the x-intercepts of y = x² + 2x + 5.
      Solution: x² + 2x + 5 = 0 → discriminant 4 − 20 = −16 < 0 → no real
      x-intercepts. The parabola lies entirely above the x-axis.

  19. Convert x² + 6x − 4y + 13 = 0 to standard form and identify all parts.
      Solution: x² + 6x = 4y − 13 → (x + 3)² = 4y − 13 + 9 = 4y − 4 = 4(y − 1).
      Vertex (−3, 1), 4p = 4 → p = 1, focus (−3, 2), directrix y = 0, axis
      x = −3, opens up. Latus rectum length 4, endpoints (−3 ± 2, 2) = (−5, 2)
      and (−1, 2).

  20. Convert y² − 4y + 8x − 12 = 0 to standard form and identify all parts.
      Solution: y² − 4y = −8x + 12 → (y − 2)² = −8x + 12 + 4 = −8x + 16
      = −8(x − 2). Vertex (2, 2), 4p = −8 → p = −2, focus (0, 2), directrix
      x = 4, axis y = 2, opens left. Latus rectum length 8, endpoints
      (0, 2 ± 4) = (0, −2) and (0, 6).

  21. Convert 4x² − 16x + 3y − 4 = 0 to standard form.
      Solution: 4x² − 16x = −3y + 4 → 4(x² − 4x + 4) = −3y + 4 + 16 = −3y
      + 20 → 4(x − 2)² = −3y + 20 = −3(y − 20/3) → (x − 2)² = −(3/4)(y − 20/3)
      = 4p(y − k) with 4p = −3/4 → p = −3/16. Vertex (2, 20/3), focus
      (2, 20/3 − 3/16) = (2, (320 − 9)/48) = (2, 311/48), directrix
      y = 20/3 + 3/16 = (320 + 9)/48 = 329/48. Opens down.

  22. Convert y² + 2y − 4x + 9 = 0 to standard form.
      Solution: y² + 2y = 4x − 9 → (y + 1)² = 4x − 9 + 1 = 4x − 8 = 4(x − 2).
      Vertex (2, −1), 4p = 4 → p = 1, focus (3, −1), directrix x = 1, axis
      y = −1, opens right. Latus rectum length 4.

  23. Find the tangent line to x² = 8y at the point (4, 2).
      Solution: (x₀ − h)(x − h) = 2p(y + y₀ − 2k) with h = k = 0, p = 2,
      x₀ = 4, y₀ = 2: 4x = 4(y + 2) → x = y + 2 → y = x − 2.

  24. Find the tangent line to y² = 12x at the point (3, 6).
      Solution: (y₀)(y) = 2p(x + x₀) with p = 3: 6y = 6(x + 3) → y = x + 3.

  25. Find the tangent line to y = x² at the point (1, 1).
      Solution: y' = 2x = 2 at x = 1. Tangent: y − 1 = 2(x − 1) → y = 2x − 1.

  26. Find the tangent line to y = x² − 4x + 3 at x = 2 (the vertex).
      Solution: y' = 2x − 4 = 0 at x = 2. Tangent: y = −1 (horizontal, as
      expected at the vertex of an upward-opening parabola).

  27. Find the tangent line to (x − 1)² = 4(y + 2) at the point (3, −1).
      Solution: Check: (3 − 1)² = 4 and 4(−1 + 2) = 4 ✓. Slope:
      y' = (x − 1)/(2p) = (3 − 1)/(2·1) = 1. Tangent: y + 1 = 1(x − 3) →
      y = x − 4.

  28. Find the tangent line to (y + 3)² = −8(x − 2) at the vertex (2, −3).
      Solution: At the vertex (2, −3), the tangent is the vertical line x = 2.
      (For a horizontal parabola, the tangent at the vertex is vertical.)
      Verify: implicit differentiation 2(y + 3) y' = −8 → y' = −4/(y + 3),
      undefined at y = −3 (vertical tangent). ✓

  29. Find the latus rectum length and endpoints of x² = 4y.
      Solution: p = 1, latus rectum length 4|p| = 4. Endpoints (±2|p|, p) =
      (2, 1) and (−2, 1).

  30. Find the latus rectum length of (y − 2)² = 12(x + 1).
      Solution: 4p = 12 → p = 3. Latus rectum length 4|p| = 12.

  31. Find the latus rectum length of y = 2x² + 4x + 5.
      Solution: a = 2, so p = 1/(4a) = 1/8. Latus rectum length 4|p| = 4/8
      = 1/2.

  32. Find the area under the parabolic arch y = 4 − x² between x = −2 and
      x = 2.
      Solution: ∫_{−2}^{2} (4 − x²) dx = [4x − x³/3]_{−2}^{2} = (8 − 8/3) −
      (−8 + 8/3) = 16 − 16/3 = 32/3. (This is the classical 2/3 rule:
      (2/3)·(base 4)·(height 4) = 32/3. ✓)

  33. Find the focus of y = x² (canonical form).
      Solution: a = 1 → p = 1/4. Focus (0, 1/4). Directrix y = −1/4.

  34. Find the focus of y = 4x².
      Solution: a = 4 → p = 1/16. Focus (0, 1/16). Directrix y = −1/16.
      (Narrower parabola, focus closer to vertex than for y = x².)

  35. Find the focus of y = (1/4)x².
      Solution: a = 1/4 → p = 1. Focus (0, 1). Directrix y = −1. (Wider
      parabola, focus farther from vertex.)

  36. Classify the conic x² − 4x − 8y + 28 = 0 by its discriminant.
      Solution: A = 1, B = 0, C = 0. B² − 4AC = 0 − 0 = 0 → parabola-type.
      (It's (x − 2)² = 8(y − 3), a genuine parabola. ✓)

  37. Classify the conic y² − 6y − 8x + 25 = 0 by its discriminant.
      Solution: A = 0, B = 0, C = 1. B² − 4AC = 0 − 0 = 0 → parabola-type.
      (It's (y − 3)² = 8(x − 2), a horizontal parabola. ✓)

  38. Verify that the vertex of x² = 4py is at the origin and the focus is at
      (0, p), regardless of the sign of p.
      Solution: Standard form with h = k = 0: vertex (0, 0). Focus (0, 0 + p)
      = (0, p). If p > 0, focus above the vertex (opens up); if p < 0, focus
      below the vertex (opens down). The directrix y = −p is on the opposite
      side. ✓

  39. A parabolic satellite dish has a cross-section x² = 4py with focus at
      2 m above the vertex. Find the equation and the directrix.
      Solution: p = 2 (focus above the vertex), 4p = 8. Equation x² = 8y.
      Directrix y = −2. Latus rectum length 8 m.

  40. A parabolic arch has the equation y = 10 − (x²)/40 for −20 ≤ x ≤ 20
      (the base is 40 m wide). Find the height of the arch and the focal
      parameter p.
      Solution: At x = 0, y = 10 (maximum height 10 m). Complete the square
      to standard form: y = 10 − x²/40 → x² = −40(y − 10) → 4p = −40 →
      p = −10. Opens down, vertex (0, 10), focus (0, 0), directrix y = 20.

  41. A projectile is launched from the ground at the origin with velocity
      components vₓ = 10 m/s and v_y = 20 m/s (g = 10 m/s², neglect air
      resistance). Find its trajectory, maximum height, and range.
      Solution: x = 10t → t = x/10. y = 20t − 5t² = 2x − 5(x/10)² = 2x −
      x²/20. Max height at x = 20 (t = 2): y = 2(20) − 400/20 = 40 − 20 = 20 m.
      Range: y = 0 when 2x − x²/20 = 0 → x(2 − x/20) = 0 → x = 40 m.

  42. Find the equation of the parabola with focus at (1, 2) and directrix
      y = 0.
      Solution: The vertex is halfway between the focus and the directrix
      along the perpendicular: midpoint of (1, 2) and (1, 0) is (1, 1). The
      parabola opens up (focus above directrix), p = 1, 4p = 4. Equation:
      (x − 1)² = 4(y − 1).

  43. Find the equation of the parabola with focus at (3, −1) and directrix
      x = 1.
      Solution: The vertex is the midpoint of the focus and its projection on
      the directrix: the foot is (1, −1), midpoint = (2, −1). Opens right
      (focus to the right of directrix), p = 1, 4p = 4. Equation:
      (y + 1)² = 4(x − 2).

  44. Determine whether the point (3, 4) lies on the parabola y² = 4x.
      Solution: 4² = 16, 4(3) = 12. 16 ≠ 12, so (3, 4) is NOT on the
      parabola. (Check: y² = 16 → 4x = 16 → x = 4, so the point (4, 4) would
      be on the parabola.)

  45. Determine whether the point (2, 1) lies on the parabola x² = 4y.
      Solution: 2² = 4, 4(1) = 4. 4 = 4, so (2, 1) IS on the parabola. ✓

  46. Parametrize the parabola (x − 1)² = 8(y − 2) and find the point at
      parameter t = 2.
      Solution: p = 2, h = 1, k = 2. x = 1 + 4t, y = 2 + 2t². At t = 2:
      x = 1 + 8 = 9, y = 2 + 8 = 10. Point (9, 10). Check: (9 − 1)² = 64,
      8(10 − 2) = 64 ✓.

  47. Find the point on x² = 8y where the tangent line is parallel to the
      line y = 2x + 1.
      Solution: Slope of the given line is 2. The tangent slope to x² = 8y
      is y' = x/(2p) = x/4. Set x/4 = 2 → x = 8. Then y = 64/8 = 8. Point
      (8, 8).

  48. Find the point on y² = 12x where the tangent line is perpendicular to
      the line x + 2y = 5.
      Solution: The given line has slope −1/2; perpendicular slope is 2.
      Implicit differentiation: 2y y' = 12 → y' = 6/y. Set 6/y = 2 → y = 3.
      Then 9 = 12x → x = 3/4. Point (3/4, 3).

  49. Show that the parabola x² = 4py reflects a ray from the focus
      parallel to the axis at the point (2p, p).
      Solution: At the point P = (2p, p) (a latus-rectum endpoint), the
      tangent slope is x/(2p) = 2p/(2p) = 1, so the tangent is at 45°. The
      focal radius PF connects F = (0, p) to P = (2p, p): it is horizontal
      (slope 0). The incoming ray parallel to the axis (vertical, in the
      upward direction) reflects off the 45° tangent and turns horizontal
      toward the focus F. The angle of incidence equals the angle of
      reflection because the tangent makes 45° with both the vertical (the
      incoming ray) and the horizontal (the reflected ray). ✓

  50. A parabolic mirror has the equation x² = 4y (focus at (0, 1)). A ray
      parallel to the y-axis strikes the mirror at the point (2, 1) and
      reflects toward the focus. Verify the reflection property numerically.
      Solution: At (2, 1), the tangent slope is y' = x/(2p) = 2/2 = 1
      (tangent: y = x − 1). The incoming ray direction is (0, −1) (straight
      down, parallel to the axis but pointing toward the vertex). The
      reflected ray goes from (2, 1) toward F = (0, 1), direction (−2, 0)
      (horizontal, pointing left). Check the angle: the tangent direction is
      (1, 1)/√2. The angle between the incoming ray (0, −1) and the tangent
      is 135° (obtuse) or equivalently the angle of incidence measured from
      the normal. The normal direction is (−1, 1)/√2 (perpendicular to the
      tangent). The reflected direction, from the incoming (0, −1) reflected
      across the normal (−1, 1)/√2, gives (−2, 0)/2 = (−1, 0), pointing
      toward the focus. ✓ (The reflection property holds: parallel incoming
      rays reflect to the focus.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Set of points P with distance(P, focus) = distance(P, directrix).
    Equivalently, the conic with eccentricity e = 1.

  STANDARD EQUATIONS
    Vertical:    (x − h)² = 4p(y − k)   [opens up (p > 0) or down (p < 0)].
    Horizontal:  (y − k)² = 4p(x − h)   [opens right (p > 0) or left (p < 0)].
    Canonical:   x² = 4py (vertical, vertex origin);
                 y² = 4px (horizontal, vertex origin).

  KEY PARTS (vertical case)

    Vertex:       (h, k)
    Focus:        (h, k + p)
    Directrix:    y = k − p
    Axis:         x = h
    Focal parameter: p (signed; |p| = vertex-to-focus distance)
    Latus rectum:  length 4|p|, endpoints (h ± 2|p|, k + p)
    Focal distance: 2|p| (focus to directrix)

  KEY PARTS (horizontal case)

    Vertex:       (h, k)
    Focus:        (h + p, k)
    Directrix:    x = h − p
    Axis:         y = k
    Latus rectum:  length 4|p|, endpoints (h + p, k ± 2|p|)
    Focal distance: 2|p|

  QUADRATIC FORM
    y = ax² + bx + c.
    Vertex:  (−b/(2a), (4ac − b²)/(4a)).
    Axis:    x = −b/(2a).
    p = 1/(4a);   a = 1/(4p).
    Opens up (a > 0) or down (a < 0).
    Width: large |a| → narrow; small |a| → wide.

  ORIENTATION
    x² squared → vertical parabola (up or down).
    y² squared → horizontal parabola (left or right).
    Sign of p → opening direction.

  FOCUS-DIRECTRIX CONDITION
    distance(P, focus) = distance(P, directrix).

  ECCENTRICITY
    e = 1   (always, for a parabola).

  PARAMETRIC FORM
    Vertical:    x = h + 2pt, y = k + pt²  (t ∈ ℝ).
    Horizontal:  x = h + pt², y = k + 2pt.
    Tangent slope in parameter t: t (for the vertical parametrization).

  POLAR FORM (focus at pole)
    r = 2|p| / (1 ± cos θ)   [or with sin, sign depending on orientation].

  TANGENT LINE (vertical, at (x₀, y₀))
    (x₀ − h)(x − h) = 2p(y + y₀ − 2k).

  TANGENT LINE (horizontal, at (x₀, y₀))
    (y₀ − k)(y − k) = 2p(x + x₀ − 2h).

  REFLECTION PROPERTY
    Parallel rays (parallel to axis) ↔ focus rays.

  SYMMETRY
    One axis of symmetry; no center of symmetry.

  AREA UNDER A PARABOLIC ARCH
    Segment bounded by a chord: 2/3 · (base) · (height) (Archimedes).

  ARC LENGTH
    Has an elementary closed form (in terms of logarithms and radicals),
    unlike the ellipse's perimeter.

  DISCRIMINANT
    B² − 4AC = 0  →  parabola-type (with nondegenerate condition).

  APPLICATIONS
    Projectile motion, satellite dishes, car headlights, telescopes,
    parabolic microphones, solar concentrators, radar antennas, suspension
    bridges, parabolic arches, zero-g parabolic flights, lithotripsy (via
    related focusing), calculus optimization.

  COMMON MISTAKES
    - Confusing vertical and horizontal standard forms
    - Misreading the sign of p (opening direction)
    - Forgetting the factor of 4 in 4p
    - Confusing vertex with focus
    - Putting focus on directrix (degenerate)
    - Using wrong sign in the directrix (should be k − p, not k + p)
    - Forgetting (h, k) shift
    - Completing-the-square sign errors
    - Forgetting the multiplier when completing the square
    - Not putting the equation into standard form before reading p
    - Confusing quadratic discriminant with conic discriminant
    - Treating a horizontal parabola as a function y = f(x)
    - Calling a catenary a parabola
    - Using ellipse formulas for the parabola (or vice versa)
    - Wrong tangent-line formula
    - Assuming the parabola has a center
    - Confusing |p| with the focus-directrix distance (which is 2|p|)
    - Assuming the parabola's arc length needs an elliptic integral
    - Confusing parabola reflection (parallel ↔ focus) with ellipse reflection
      (focus ↔ focus)
    - Ignoring rotation when B ≠ 0 in general form

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

30. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A parabola is the conic section defined by the focus-directrix condition
distance(P, focus) = distance(P, directrix). It is an open, symmetric,
U-shaped (or sideways C-shaped) curve with one focus, one directrix, one
axis of symmetry, no center of symmetry, and eccentricity e = 1. Its standard
equations are (x − h)² = 4p(y − k) (vertical) and (y − k)² = 4p(x − h)
(horizontal), where (h, k) is the vertex and p is the signed focal parameter
(positive p opens toward the positive side of the linear variable, negative
p opens the other way). The focal parameter |p| is the vertex-to-focus
distance and the vertex-to-directrix distance; the focus-directrix distance
is 2|p|; the latus rectum (focal width) has length 4|p|. In quadratic-
function form y = ax² + bx + c, the parabola is always vertical, with vertex
at (−b/(2a), (4ac − b²)/(4a)), axis x = −b/(2a), and p = 1/(4a).

The five operational truths:

  1. THE FOCUS-DIRECTRIX CONDITION IS THE HEART OF THE PARABOLA.
     For every point P on the parabola, distance(P, focus) = distance(P,
     directrix). This single condition (eccentricity e = 1) is what makes the
     curve open, symmetric, and unbounded. It distinguishes the parabola from
     the ellipse (sum of two distances constant, e < 1) and the hyperbola
     (difference of two distances constant, e > 1). It also implies the
     reflection property (parallel rays ↔ focus rays).

  2. THE STANDARD FORM REVEALS ORIENTATION, DIRECTION, AND SIZE.
     In (x − h)² = 4p(y − k) the x-term is squared, so the parabola is
     vertical; the sign of p gives up/down. In (y − k)² = 4p(x − h) the y-term
     is squared, so the parabola is horizontal; the sign of p gives left/right.
     The magnitude |p| controls the width: larger |p| is wider, smaller |p| is
     narrower. The vertex is (h, k), the focus is (h, k + p) or (h + p, k),
     and the directrix is y = k − p or x = h − p.

  3. THE QUADRATIC FUNCTION FORM CONNECTS ALGEBRA AND GEOMETRY.
     y = ax² + bx + c describes a vertical parabola with vertex
     (−b/(2a), (4ac − b²)/(4a)), axis x = −b/(2a), and focal parameter
     p = 1/(4a). The coefficient a controls width (large |a| narrow; small |a|
     wide) and direction (a > 0 up; a < 0 down). Completing the square gives
     the standard form (x − h)² = 4p(y − k) directly. Conversely, the
     standard form gives the quadratic form by solving for y.

  4. THE GEOMETRIC LANDMARKS AND THE LATUS RECTUM GOVERN SKETCHING AND
     TANGENTS.
     The vertex, focus, directrix, axis of symmetry, and latus-rectum
     endpoints are all coupled through p. The latus rectum (length 4|p|)
     passes through the focus perpendicular to the axis and gives the width
     of the parabola at the focus level. The tangent at the vertex is
     parallel to the directrix (perpendicular to the axis); the tangent at a
     latus-rectum endpoint makes 45° with the axis (for the canonical
     parabola x² = 4py). The tangent-line formula at (x₀, y₀) is
     (x₀ − h)(x − h) = 2p(y + y₀ − 2k) for the vertical form.

  5. THE REFLECTION PROPERTY MAKES THE PARABOLA THE OPTIMAL REFLECTOR.
     A parabola reflects any ray parallel to its axis through its focus, and
     any ray from its focus emerges parallel to its axis. This is the source
     of its applications in satellite dishes, car headlights, telescopes,
     parabolic microphones, solar concentrators, and radar antennas. It also
     underlies projectile motion (the trajectory of a thrown object is a
     parabola; the focus and directrix are geometric auxiliary objects, while
     the physical trajectory comes from constant vertical acceleration).

The connection to the ellipse and hyperbola. The parabola is the conic with
eccentricity 1, sitting between the ellipse (0 < e < 1) and the hyperbola
(e > 1). It has one focus and one directrix (the others have two of each),
no center of symmetry (the others have a center), and one unbounded branch
(the hyperbola has two). The focus-directrix form distance(P, focus) =
e · distance(P, directrix) is the unifying definition, and the polar form
r = ed/(1 + e cos θ) applies to all conics with the appropriate e: e < 1
gives a closed polar curve (ellipse), e = 1 gives an open polar curve
(parabola), and e > 1 gives two polar branches (hyperbola). The parabola is
the boundary: it separates bound, closed conics from unbound, two-branch
conics.

The connection to the quadratic function. The geometric parabola (as a conic
section) and the algebraic quadratic function (as y = ax² + bx + c) are two
views of the same curve when the parabola is vertical. The geometric view
gives the focus, directrix, and reflection property (hence the applications),
while the algebraic view gives the vertex formula, the discriminant, and the
calculus-friendly form (derivative linear, integral cubic). Completing the
square is the bridge between the two views.

The connection to physics and engineering. Projectile motion, parabolic
antennas, headlight reflectors, telescopes, and suspension-bridge cables (under
uniform deck load) all exploit the parabola's shape. The parabola is also the
limiting case of a bound orbit at escape velocity, the path of a charged
particle in a uniform transverse electric field, and the standard model for
"zero-g" parabolic flights. Its ubiquity in physics and engineering is a
direct consequence of the focus-directrix definition and the reflection
property.
`,
  examples: [
    "x² = 8y → vertex (0,0), focus (0,2), directrix y = −2, opens up, latus rectum 8",
    "y² = −12x → vertex (0,0), focus (−3,0), directrix x = 3, opens left, latus rectum 12",
    "(x − 2)² = −8(y + 1) → vertex (2,−1), focus (2,−3), directrix y = 1, opens down",
    "(y + 3)² = 4(x − 1) → vertex (1,−3), focus (2,−3), directrix x = 0, opens right",
    "y = x² − 4x + 3 → vertex (2,−1), axis x = 2, p = 1/4, opens up, focus (2,−3/4)",
    "y = 2x² + 4x − 1 → vertex (−1,−3), axis x = −1, p = 1/8, opens up",
    "y = 5x² → narrower than y = x² (p = 1/20 vs p = 1/4)",
    "y = (1/2)x² → wider than y = x² (p = 1/2 vs p = 1/4)",
    "Projectile motion, satellite dishes, headlights, telescopes, parabolic microphones, suspension bridges, parabolic arches",
    "Focus-directrix: distance(P, focus) = distance(P, directrix); e = 1",
  ],
};

export default topic;