// filename: TranslationOfAxes.ts

const topic = {
  id: "translation-of-axes",
  title: "Translation of Axes",
  summary:
    "An expanded, self-contained guide to translation of axes in analytic geometry. It develops the shift of the origin, the forward and inverse translation formulas, the translation vector, the invariance of distances, slopes, angles and areas, the application to lines, circles, parabolas, ellipses and hyperbolas, the general second-degree equation and the elimination of linear terms (the center formula), the distinction between translating the axes and translating the graph, the contrast with rotation of axes, composition of translations, the step-by-step method, worked examples for every conic, extensions to parametric form, polar coordinates and three dimensions, the applications, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Translation of axes is a topic in analytic geometry that involves moving the
coordinate axes from one position to another WITHOUT changing their direction.
Instead of rotating the x- and y-axes, we simply shift their origin to a new
location: the axes remain parallel to their original positions and stay
perpendicular to each other. Only their location changes.

The technique is especially useful when simplifying the equations of conic
sections such as circles, parabolas, ellipses and hyperbolas, because moving
the origin to a conic's center or vertex removes the "awkward" linear terms
and reveals the conic's standard form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane, the four quadrants, and ordered pairs
    (x, y) as distances from the x-axis and y-axis;
  - the distance formula d = √((x₂ − x₁)² + (y₂ − y₁)²) and the midpoint
    formula ((x₁ + x₂)/2, (y₁ + y₂)/2);
  - the slope formula m = (y₂ − y₁)/(x₂ − x₁) and the equation of a line in
    slope-intercept and point-slope form;
  - completing the square: ax² + bx + c = a(x + b/(2a))² + (c − b²/(4a));
  - the standard equations of the conics: (x − h)² + (y − k)² = r² for a
    circle, (x − h)² = 4p(y − k) or (y − k)² = 4p(x − h) for a parabola,
    (x − h)²/a² + (y − k)²/b² = 1 for an ellipse, and
    (x − h)²/a² − (y − k)²/b² = 1 for a hyperbola;
  - the graph of a function y = f(x) and the idea of shifting that graph;
  - the ability to substitute one algebraic expression for a variable and
    simplify the result.

The single most important prerequisite is the ability to SUBSTITUTE and
SIMPLIFY: the translation formulas work by replacing every x with X + h and
every y with Y + k, so fluency with expansion and completing the square is
what makes the technique painless.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION OF TRANSLATION OF AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word TRANSLATION means "moving or shifting."

  TRANSLATION OF AXES: the operation of moving the x-axis, the y-axis and
  therefore the origin to a new location, while keeping the axes parallel to
  their original directions and perpendicular to each other.

Let the original (OLD) origin be O = (0, 0). Let the new (NEW) origin be
O' = (h, k), measured in the original coordinate system. Then:

  - the new x-axis (call it the X-axis) is the line through O' parallel to the
    old x-axis;
  - the new y-axis (call it the Y-axis) is the line through O' parallel to the
    old y-axis;
  - the new origin is O' = (h, k).

We distinguish the two systems by case:

  - OLD coordinates: (x, y), measured from the old origin O.
  - NEW coordinates: (X, Y), measured from the new origin O'.

The defining equations relating the two systems are

  x = X + h,
  y = Y + k      (NEW → OLD)

and conversely

  X = x − h,
  Y = y − k      (OLD → NEW).

The translation is completely determined by the pair (h, k). Nothing else
changes: the axes do not tilt (no rotation), and they do not stretch (no
scaling).

THE KEY IDEA

  A point is a physical location in the plane. Its OLD coordinates (x, y) and
  its NEW coordinates (X, Y) are two different descriptions of the SAME
  physical point, related by the translation formulas. Translating the axes
  changes the DESCRIPTION of every point, but it does not move any point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GEOMETRY OF THE SHIFT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A translation of axes is a RIGID motion of the coordinate frame:

  - the axes stay parallel to their old selves (no rotation);
  - the axes stay perpendicular (the frame is still a rectangle);
  - the axes do not stretch or compress (no scaling);
  - only the ORIGIN moves, from (0, 0) to (h, k).

WHAT MOVES AND WHAT DOES NOT

  MOVES (changes its description):
    - the coordinates of every point (old (x, y) becomes new (X, Y));
    - the equation of every curve (the old equation becomes the new equation);
    - the location of the origin.

  DOES NOT MOVE (is an invariant):
    - the actual plane and all the actual points and curves in it;
    - the distances between points;
    - the slopes of lines;
    - the angles between lines;
    - the areas of regions;
    - the shape and size of every curve (a circle stays a circle of the same
      radius, a parabola keeps its "width", an ellipse keeps its axes);
    - the coefficients of the second-degree terms in a conic's equation.

INTUITIVE PICTURE

  Imagine drawing a figure on a sheet of graph paper, then sliding a transparent
  coordinate grid across the sheet so that the grid's origin lands on a new
  point of the figure. The figure has not moved. But the coordinates you read
  off the grid for each point have changed. If the grid slid by (h, k) in the
  paper's own frame, then the new reading of a point equals its old reading
  MINUS (h, k):

    X = x − h,   Y = y − k.

  Equivalently, a point whose new reading is (X, Y) sits at old position

    x = X + h,   y = Y + k.

THE SIGN WARNING

  The most common confusion in the whole topic is the SIGN of the shift. Both
  facts are true and must be kept straight:

    - If the ORIGIN moves to (h, k), then a point with old coordinates (x, y)
      has new coordinates (x − h, y − k). (Old → New: SUBTRACT the shift.)

    - A point with NEW coordinates (X, Y) sits at OLD position (X + h, Y + k).
      (New → Old: ADD the shift.)

  The two formulas are inverses of one another; using one when you need the
  other is the single most frequent error (Section 26).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. IMPORTANT PARTS OF A TRANSLATION OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The main parts of a translation of axes are:

  - OLD ORIGIN O: the original (0, 0).
  - NEW ORIGIN O': the point (h, k) (in old coordinates) to which the origin
    is moved.
  - OLD AXES: the original x-axis (y = 0) and y-axis (x = 0).
  - NEW AXES: the X-axis (the line Y = 0 in the new system, which is the old
    line y = k) and the Y-axis (the line X = 0 in the new system, which is
    the old line x = h).
  - TRANSLATION VECTOR: the vector (h, k) from O to O'.
  - OLD COORDINATES: (x, y), measured from O.
  - NEW COORDINATES: (X, Y), measured from O'.
  - FORWARD (NEW → OLD) FORMULAS: x = X + h, y = Y + k.
  - INVERSE (OLD → NEW) FORMULAS: X = x − h, Y = y − k.
  - INVARIANTS: distances, slopes, angles, areas, shape, size, and the
    second-degree coefficients of a conic equation.

Section 4 through Section 10 develop each part in detail, and Section 11
through Section 15 apply the technique to lines and to the four conics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE OLD COORDINATE SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The old coordinate system consists of:

  - the old origin O = (0, 0);
  - the old x-axis: the horizontal line y = 0;
  - the old y-axis: the vertical line x = 0.

A point P has old coordinates (x, y), where:

  - x is the signed distance from P to the old y-axis (positive to the right);
  - y is the signed distance from P to the old x-axis (positive upward).

THE OLD AXES AS LINES

  The old x-axis is the set of points with y = 0.
  The old y-axis is the set of points with x = 0.

After a translation, these old axes are still present as geometric lines in
the plane; they are simply no longer the coordinate axes. In the NEW system:

  - the old x-axis (the old line y = 0) has new equation Y = −k;
  - the old y-axis (the old line x = 0) has new equation X = −h;
  - the old origin O has new coordinates (−h, −k).

These facts are useful when a problem asks for the position of the old axes in
the new system.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE NEW COORDINATE SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The new coordinate system consists of:

  - the new origin O' = (h, k);
  - the new X-axis: the line through O' parallel to the old x-axis, i.e., the
    old line y = k;
  - the new Y-axis: the line through O' parallel to the old y-axis, i.e., the
    old line x = h.

A point P has new coordinates (X, Y), where:

  - X is the signed distance from P to the new Y-axis (positive to the right);
  - Y is the signed distance from P to the new X-axis (positive upward).

THE NEW AXES IN OLD COORDINATES

  The new X-axis is the old line y = k.
  The new Y-axis is the old line x = h.
  The new origin is the old point (h, k).

THE NEW COORDINATES OF THE NEW ORIGIN

  By definition, the new origin has new coordinates (0, 0). It has old
  coordinates (h, k). This is consistent with the formulas: X = x − h = h − h
  = 0 and Y = y − k = k − k = 0. ✓

THE NOTATION CONVENTION

  Throughout this guide:

    - capital letters (X, Y) always mean NEW coordinates;
    - lowercase letters (x, y) always mean OLD coordinates;
    - (h, k) always means the NEW ORIGIN written in OLD coordinates.

  Staying strictly with this convention prevents the majority of sign errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE TRANSLATION FORMULAS (NEW TO OLD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose the origin moves from O = (0, 0) to O' = (h, k). The fundamental
translation formulas are

  x = X + h,
  y = Y + k.

THESE GIVE OLD COORDINATES FROM NEW COORDINATES.

DERIVATION

  Let P be a point with new coordinates (X, Y). Measure the position of P
  from the old origin O by adding two displacements:

  - the displacement from O to O', which is (h, k) in old coordinates;
  - the displacement from O' to P, which is (X, Y) measured in the new frame.

  Because the new axes are PARALLEL to the old axes, the displacements add
  componentwise with no rotation or scaling:

    old x = (displacement O → O' in x) + (displacement O' → P in x) = h + X,
    old y = (displacement O → O' in y) + (displacement O' → P in y) = k + Y.

  So x = X + h and y = Y + k. ∎

HOW TO USE THE FORMULAS

  To rewrite a curve's equation in the new coordinates:

  1. Write the old equation in x and y.
  2. Replace every x with (X + h) and every y with (Y + k).
  3. Expand and simplify.
  4. The result is the equation of the same curve in the NEW coordinates
     (X, Y).

  Note carefully: the substitution is x → X + h, NOT x → X − h. The shift is
  ADDED to the new variable because the new variable is measured from a point
  that is displaced by +(h, k) from the old origin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE INVERSE TRANSLATION FORMULAS (OLD TO NEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solving the forward formulas for X and Y gives the inverse formulas:

  X = x − h,
  Y = y − k.

THESE GIVE NEW COORDINATES FROM OLD COORDINATES.

MEANING

  If a physical point has old coordinates (x, y), then in the new system
  (whose origin sits at old position (h, k)) its coordinates are (x − h, y − k).
  The shift is SUBTRACTED.

THE PAIR OF FORMULAS

  New → Old:   x = X + h,   y = Y + k.
  Old → New:   X = x − h,   Y = y − k.

They are exact inverses: substituting X = x − h into x = X + h returns
(x − h) + h = x. ✓

WHICH ONE DO I NEED?

  - If you are GIVEN new coordinates and want old ones: ADD (h, k).
  - If you are GIVEN old coordinates and want new ones: SUBTRACT (h, k).
  - If you are REWRITING AN EQUATION in the new system: substitute
    x = X + h and y = Y + k (that is, use the New → Old formula inside the old
    equation, because the old equation is written in old variables).

  The last rule trips people up constantly: to get the NEW equation, you use
  the NEW-TO-OLD formulas as the substitution. Section 26 lists this as the
  number-one mistake.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE TRANSLATION VECTOR AND THE DIRECTION OF THE SHIFT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The translation is encoded by the TRANSLATION VECTOR

  v = (h, k),

the displacement from the old origin O to the new origin O'. Its components
carry the direction information:

  - h > 0: the origin moves to the RIGHT by h units.
  - h < 0: the origin moves to the LEFT by |h| units.
  - h = 0: no horizontal shift.
  - k > 0: the origin moves UP by k units.
  - k < 0: the origin moves DOWN by |k| units.
  - k = 0: no vertical shift.

THE LENGTH OF THE SHIFT

  The distance from the old origin to the new origin is |v| = √(h² + k²).

THE APPARENT MOTION OF THE CURVE

  Because the coordinates of every point drop by (h, k) in the new frame, the
  curve appears to move by (−h, −k) relative to the new axes. This is exactly
  the "opposite sign" phenomenon that separates translating the AXES from
  translating the GRAPH (Section 16).

THE IDENTITY TRANSLATION

  h = 0, k = 0 gives the identity: the axes do not move and no equation
  changes. Every problem should be checked against this degenerate case.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. TRANSLATION OF A SINGLE POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 9.1 (NEW → OLD)

  Move the origin to (h, k) = (3, 2). Find the old coordinates of the point
  whose new coordinates are (X, Y) = (2, 1).

    x = X + h = 2 + 3 = 5,
    y = Y + k = 1 + 2 = 3.

  Old coordinates: (5, 3).

EXAMPLE 9.2 (OLD → NEW)

  Move the origin to (h, k) = (3, 2). Find the new coordinates of the point
  whose old coordinates are (5, 3).

    X = x − h = 5 − 3 = 2,
    Y = y − k = 3 − 2 = 1.

  New coordinates: (2, 1). (Consistent with Example 9.1. ✓)

EXAMPLE 9.3 (NEW ORIGIN NEGATIVE)

  Move the origin to (−1, 4). Find the new coordinates of the point (2, 1).

    X = 2 − (−1) = 3,
    Y = 1 − 4 = −3.

  New coordinates: (3, −3).

EXAMPLE 9.4 (OLD ORIGIN IN NEW COORDINATES)

  Move the origin to (2, −3). What are the new coordinates of the OLD origin?

    X = 0 − 2 = −2,
    Y = 0 − (−3) = 3.

  The old origin is at (−2, 3) in the new system.

EXAMPLE 9.5 (RECOVERING THE SHIFT)

  A point has old coordinates (5, 5) and new coordinates (2, 7). Where is the
  new origin?

    h = x − X = 5 − 2 = 3,
    k = y − Y = 5 − 7 = −2.

  New origin: (3, −2).

THE GENERAL POINT RULE

  For a point P:
    new = (old_x − h, old_y − k);
    old = (new_X + h, new_Y + k).

  The midpoint of two points has new coordinates equal to the average of their
  new coordinates (and likewise for old), so the midpoint formula is unchanged
  by translation (Section 10).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INVARIANTS UNDER TRANSLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A translation of axes is a rigid motion of the frame. Therefore every
GEOMETRIC quantity is preserved. Formally, if a point has old coordinates
(x, y) and new coordinates (X, Y), then:

  DISTANCES

    For two points P₁, P₂:

      (x₂ − x₁)² + (y₂ − y₁)²
        = ((X₂ + h) − (X₁ + h))² + ((Y₂ + k) − (Y₁ + k))²
        = (X₂ − X₁)² + (Y₂ − Y₁)².

    The h and k cancel. So the distance between two points is the same in both
    systems. In particular, a curve's "size" does not change: a circle of
    radius r stays a circle of radius r; a parabola's focal parameter p is
    unchanged; an ellipse's semi-axes a, b are unchanged.

  SLOPES

    Slope = rise/run = (Δy)/(Δx). Both the numerator and the denominator have
    the shifts cancel:

      Δy = (y₂ − y₁) = (Y₂ + k) − (Y₁ + k) = Y₂ − Y₁ = ΔY,
      Δx = (x₂ − x₁) = (X₂ + h) − (X₁ + h) = X₂ − X₁ = ΔX.

    So slope = ΔY/ΔX = Δy/Δx. Slopes are unchanged.

  ANGLES

    Since slopes are unchanged, the angle between any two lines is unchanged.
    Perpendicularity and parallelism are preserved.

  AREAS

    A translation is a rigid motion, so areas are unchanged. The area of a
    region is the same in both systems.

  MIDPOINTS AND COLLINEARITY

    The midpoint of a segment has old coordinates equal to the average of the
    old endpoint coordinates, and new coordinates equal to the average of the
    new endpoint coordinates. The two descriptions are consistent, so
    midpoint relations are unchanged. Collinearity is likewise preserved
    (three points are collinear in one system if and only if they are
    collinear in the other).

  SECOND-DEGREE COEFFICIENTS OF A CONIC

    In the general second-degree equation

      Ax² + Bxy + Cy² + Dx + Ey + F = 0,

    substitute x = X + h, y = Y + k. Expanding gives

      A X² + B XY + C Y²
        + (2Ah + Bk + D) X
        + (Bh + 2Ck + E) Y
        + (Ah² + Bhk + Ck² + Dh + Ek + F) = 0.

    The coefficients A, B, C of the QUADRATIC terms are UNCHANGED. Translation
    can only modify the linear coefficients D, E and the constant F. This is
    why translation alone can NEVER remove an xy-term: eliminating B requires
    ROTATION (Section 17), not translation.

  THE INVARIANT LIST

    Preserved:    distances, slopes, angles, areas, shape, size, midpoints,
                  collinearity, the second-degree coefficients A, B, C.
    Not preserved: the individual coordinates of points, the linear
                  coefficients D, E, the constant F.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TRANSLATION AND LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A LINE'S equation simplifies under translation in a very specific way: only
its constant term changes, and the constant changes by the amount the line is
"offset" from the new origin.

EXAMPLE 11.1

  Translate the origin to (1, 1) and rewrite the line 2x + 3y = 6.

    Substitute x = X + 1, y = Y + 1:
      2(X + 1) + 3(Y + 1) = 6
      2X + 2 + 3Y + 3 = 6
      2X + 3Y = 1.

  The new equation is 2X + 3Y = 1. The coefficients (2, 3) are unchanged (the
  normal direction is unchanged) and the slope is −2/3 in both systems. ✓

EXAMPLE 11.2 (LINE THROUGH THE NEW ORIGIN)

  Translate the origin to a point ON the line; the new equation becomes
  homogeneous (constant term zero).

  Take the line y = 2x + 1 and move the origin to (1, 3), which lies on the
  line (3 = 2·1 + 1 ✓):

    x = X + 1, y = Y + 3:
      Y + 3 = 2(X + 1) + 1 = 2X + 3
      Y = 2X.

  The new line passes through the new origin. ✓ This is the standard trick for
  simplifying a linear equation: put the new origin on the line (or, more
  generally, at the point where you want the "origin of your problem" to sit).

EXAMPLE 11.3 (A LINE PARALLEL TO AN AXIS)

  The horizontal line y = 5 under the translation to (2, 5) becomes

    Y + 5 = 5  →  Y = 0,

  which is the new X-axis itself. ✓ The new origin was placed on the line.

THE GENERAL LINE FORMULA

  For Ax + By = C and new origin (h, k):

    Ax + By = C
      → A(X + h) + B(Y + k) = C
      → AX + BY = C − Ah − Bk.

  The linear coefficients A, B are unchanged; the constant is adjusted by the
  amount Ah + Bk, i.e., by the value that the old left-hand side takes at the
  new origin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. TRANSLATING A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most transparent use of translation is to turn a general circle equation
into the standard form X² + Y² = r².

THE GENERAL CIRCLE

  x² + y² + Dx + Ey + F = 0.

COMPLETING THE SQUARE

  (x² + Dx) + (y² + Ey) = −F
  (x + D/2)² + (y + E/2)² = D²/4 + E²/4 − F.

  Center: (h, k) = (−D/2, −E/2).
  Radius: r = √(D²/4 + E²/4 − F) = √(h² + k² − F).

  (The circle is real when h² + k² − F > 0, a point when it equals 0, and
  empty when it is negative.)

TRANSLATING THE ORIGIN TO THE CENTER

  Move the origin to (h, k) = (−D/2, −E/2). Then x = X + h, y = Y + k, and the
  equation becomes

    X² + Y² = r².

  This is the cleanest possible form: a circle of radius r centered at the
  new origin.

WORKED EXAMPLE 12.1

  Simplify x² + y² − 6x + 8y + 9 = 0.

  Complete the square:
    (x² − 6x) + (y² + 8y) = −9
    (x − 3)² − 9 + (y + 4)² − 16 = −9
    (x − 3)² + (y + 4)² = 16.

  Center (3, −4), radius 4.

  Translate the origin to (3, −4): x = X + 3, y = Y − 4.
  Then (X + 3 − 3)² + (Y − 4 + 4)² = 16, i.e.,

    X² + Y² = 16.

  VERIFICATION BY DIRECT SUBSTITUTION (without completing the square first):

    x = X + 3, y = Y − 4:
      (X + 3)² + (Y − 4)² − 6(X + 3) + 8(Y − 4) + 9 = 0
      X² + 6X + 9 + Y² − 8Y + 16 − 6X − 18 + 8Y − 32 + 9 = 0
      X² + Y² + (9 + 16 − 18 − 32 + 9) = 0
      X² + Y² − 16 = 0
      X² + Y² = 16. ✓

WORKED EXAMPLE 12.2

  Simplify x² + y² + 2x − 6y − 6 = 0.

  Complete the square:
    (x + 1)² − 1 + (y − 3)² − 9 = 6
    (x + 1)² + (y − 3)² = 16.

  Center (−1, 3), radius 4. Translate the origin to (−1, 3):

    X² + Y² = 16.

WORKED EXAMPLE 12.3 (NON-MONIC LEADING COEFFICIENT)

  Simplify 2x² + 2y² − 8x + 12y − 24 = 0.

  Divide by 2: x² + y² − 4x + 6y − 12 = 0.
  Complete the square:
    (x − 2)² − 4 + (y + 3)² − 9 = 12
    (x − 2)² + (y + 3)² = 25.

  Center (2, −3), radius 5. Translate the origin to (2, −3):

    X² + Y² = 25.

  Note that the leading coefficient must be 1 (divide by 2 first) before
  reading off the center or the radius.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. TRANSLATING A PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a parabola the appropriate translation puts the new origin at the VERTEX
(not at a center, since the parabola has no center).

THE VERTICAL QUADRATIC FORM

  y = ax² + bx + c.

COMPLETING THE SQUARE

    y = a(x + b/(2a))² + (c − b²/(4a)).

  So the vertex is

    (h, k) = (−b/(2a),  c − b²/(4a)).

TRANSLATING THE ORIGIN TO THE VERTEX

  Move the origin to (h, k). Then x = X + h, y = Y + k, and the equation
  becomes

    Y = a X²,

  or, written in conic standard form with 4p = 1/a (so p = 1/(4a)),

    X² = 4pY.

  Both the linear term and the constant term vanish simultaneously. That is
  the signature of the vertex: the point where a translation kills everything
  but the pure quadratic.

WORKED EXAMPLE 13.1

  Simplify y = x² + 4x + 3.

  Complete the square:
    y = (x² + 4x + 4) − 4 + 3 = (x + 2)² − 1.

  Vertex (−2, −1).

  Translate the origin to (−2, −1): x = X − 2, y = Y − 1.

    Y − 1 = ((X − 2) + 2)² − 1 = X² − 1
    Y = X².

  The new equation is Y = X², the canonical parabola. ✓

WORKED EXAMPLE 13.2

  Simplify y = 2x² + 8x + 5.

  Complete the square:
    y = 2(x² + 4x) + 5 = 2((x + 2)² − 4) + 5 = 2(x + 2)² − 3.

  Vertex (−2, −3).

  Translate the origin to (−2, −3): x = X − 2, y = Y − 3.

    Y − 3 = 2 X² − 3
    Y = 2 X².

  ✓

WORKED EXAMPLE 13.3 (HORIZONTAL PARABOLA)

  Simplify x = y² + 4y + 1.

  Complete the square:
    x = (y + 2)² − 4 + 1 = (y + 2)² − 3.

  Vertex (−3, −2).

  Translate the origin to (−3, −2): x = X − 3, y = Y − 2.

    X − 3 = ((Y − 2) + 2)² − 3 = Y² − 3
    X = Y².

  The canonical horizontal parabola X = Y² (equivalently Y² = X). ✓

WORKED EXAMPLE 13.4 (PARABOLA FROM THE STANDARD FORM)

  Rewrite x² = 4y after translating the origin to (−1, 2).

    x = X − 1, y = Y + 2:
      (X − 1)² = 4(Y + 2)
      X² − 2X + 1 = 4Y + 8
      X² − 2X − 4Y − 7 = 0.

  Notice the opposite direction of the calculation: here we START from the
  canonical form and end with a messier equation, because we moved the origin
  AWAY from the vertex. This is a good check on sign fluency.

WORKED EXAMPLE 13.5 (PARABOLA WITH A y² TERM)

  Simplify y² − 8x + 4y + 4 = 0.

    (y + 2)² − 4 − 8x + 4 = 0
    (y + 2)² = 8x.

  Vertex (0, −2). Translate the origin to (0, −2): x = X, y = Y − 2.

    Y² = 8X.

  ✓ (Horizontal parabola opening right; the old vertex was on the y-axis at
  y = −2.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. TRANSLATING AN ELLIPSE OR HYPERBOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For an ellipse or a hyperbola, as for a circle, the right translation puts the
new origin at the CENTER. The linear terms disappear and the equation becomes
one of the standard centered forms:

  Circle:     X² + Y² = r².
  Ellipse:    X²/a² + Y²/b² = 1     (or X²/b² + Y²/a² = 1 if the major axis is
                                      vertical).
  Hyperbola:  X²/a² − Y²/b² = 1     (opens left/right) or
              Y²/a² − X²/b² = 1     (opens up/down).
  Parabola:   X² = 4pY or Y² = 4pX  (origin at the vertex).

WORKED EXAMPLE 14.1 (ELLIPSE)

  Simplify 4x² + 9y² − 16x + 18y − 11 = 0.

  Complete the square:
    4(x² − 4x) + 9(y² + 2y) = 11
    4((x − 2)² − 4) + 9((y + 1)² − 1) = 11
    4(x − 2)² − 16 + 9(y + 1)² − 9 = 11
    4(x − 2)² + 9(y + 1)² = 36.

  Center (2, −1). Translate the origin to (2, −1): x = X + 2, y = Y − 1.

    4X² + 9Y² = 36
    X²/9 + Y²/4 = 1.

  An ellipse with semi-axes 3 (horizontal) and 2 (vertical). ✓

WORKED EXAMPLE 14.2 (ELLIPSE)

  Simplify x² + 4y² + 2x − 16y + 1 = 0.

    (x + 1)² − 1 + 4(y − 2)² − 16 + 1 = 0
    (x + 1)² + 4(y − 2)² = 16.

  Center (−1, 2). Translate the origin to (−1, 2):

    X² + 4Y² = 16
    X²/16 + Y²/4 = 1.

  ✓

WORKED EXAMPLE 14.3 (HYPERBOLA)

  Simplify 9x² − 4y² − 18x − 16y − 43 = 0.

    9(x² − 2x) − 4(y² + 4y) = 43
    9((x − 1)² − 1) − 4((y + 2)² − 4) = 43
    9(x − 1)² − 9 − 4(y + 2)² + 16 = 43
    9(x − 1)² − 4(y + 2)² = 36.

  Center (1, −2). Translate the origin to (1, −2):

    9X² − 4Y² = 36
    X²/4 − Y²/9 = 1.

  A hyperbola opening left/right with a = 2, b = 3. ✓

WORKED EXAMPLE 14.4 (PARABOLA WITH MIXED TERMS)

  Simplify 3x² + 12x + y − 5 = 0.

    3(x² + 4x) + y − 5 = 0
    3((x + 2)² − 4) + y − 5 = 0
    3(x + 2)² + y − 17 = 0.

  Vertex (−2, 17). Translate the origin to (−2, 17): x = X − 2, y = Y + 17.

    3X² + (Y + 17) − 17 = 0
    3X² + Y = 0
    Y = −3X².

  ✓ (A downward-opening parabola with 4p = −1/3, so p = −1/12.)

SUMMARY: WHERE TO PUT THE NEW ORIGIN

  Conic      Put the new origin at
  ─────────  ─────────────────────────────────────────
  Circle     the center
  Ellipse    the center
  Hyperbola  the center
  Parabola   the vertex

  In every case the result is the conic's standard centered or vertex form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE GENERAL SECOND-DEGREE EQUATION AND ELIMINATING THE LINEAR TERMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE GENERAL EQUATION

  Ax² + Bxy + Cy² + Dx + Ey + F = 0.

TRANSLATION SUBSTITUTION

  Substitute x = X + h, y = Y + k. Expanding (Section 10) gives:

    A X² + B XY + C Y²
      + (2Ah + Bk + D) X
      + (Bh + 2Ck + E) Y
      + (Ah² + Bhk + Ck² + Dh + Ek + F) = 0.

THE ELIMINATION CONDITIONS

  The linear terms are eliminated exactly when

    2Ah + Bk + D = 0,
    Bh + 2Ck + E = 0.

  This is a 2 × 2 linear system in the unknowns (h, k). When B = 0 (the common
  case of a diagonal conic), it decouples and gives the familiar formulas

    h = −D/(2A),   k = −E/(2C).

  When B ≠ 0, the two equations must be solved together, and the solution (h, k)
  is the CENTER of the conic. (If the system has no solution, the conic is a
  parabola-type: it has no center, and the best translation puts the origin at
  the vertex instead.)

THE DIAGONAL CASE (B = 0)

  For Ax² + Cy² + Dx + Ey + F = 0 (with A, C not both zero and both of the
  same sign, or opposite signs for a hyperbola):

    h = −D/(2A),   k = −E/(2C).

  After the translation the equation becomes

    A X² + C Y² = R,

    where
    R = D²/(4A) + E²/(4C) − F.

  Then normalize: divide by R to get the standard form.

WORKED EXAMPLE 15.1

  Eliminate the linear terms in 4x² + 9y² + 8x − 36y + 4 = 0.

    A = 4, C = 9, D = 8, E = −36, F = 4.

    h = −8/(2·4) = −1,
    k = 36/(2·9) = 2.

    R = D²/(4A) + E²/(4C) − F
      = 64/16 + 1296/36 − 4
      = 4 + 36 − 4 = 36.

  New equation: 4X² + 9Y² = 36, i.e., X²/9 + Y²/4 = 1.

  Verification by completing the square:
    4(x + 1)² − 4 + 9(y − 2)² − 36 + 4 = 0
    4(x + 1)² + 9(y − 2)² = 36. ✓

WORKED EXAMPLE 15.2

  Eliminate the linear terms in 2x² + 3y² − 8x + 6y = 0.

    h = 8/(2·2) = 2,
    k = −6/(2·3) = −1.
    R = 64/8 + 36/12 − 0 = 8 + 3 = 11.

  New equation: 2X² + 3Y² = 11, i.e., X²/(11/2) + Y²/(11/3) = 1.

  Verification: 2(x − 2)² − 8 + 3(y + 1)² − 3 = 0 → 2(x − 2)² + 3(y + 1)² = 11. ✓

WORKED EXAMPLE 15.3 (CIRCLE)

  Eliminate the linear terms in x² + y² + 6x − 8y = 0.

    h = −6/2 = −3,
    k = 8/2 = 4.
    R = 36/4 + 64/4 − 0 = 9 + 16 = 25.

  New equation: X² + Y² = 25. ✓

WORKED EXAMPLE 15.4 (WHEN TRANSLATION CANNOT HELP)

  Consider x² + xy + y² − 3 = 0. The linear terms are already absent, so no
  translation removes anything further. The quadratic coefficients
  A = 1, B = 1, C = 1 are untouched by any translation. To bring this conic
  (an ellipse rotated by 45°) into standard form requires ROTATION of axes
  (Section 17), not translation. ✓

THE SIGN CONVENTION OF R

  Because R can be negative, the equation A X² + C Y² = R may need a sign flip
  before normalizing. For an ellipse one expects R > 0 with A, C > 0; for a
  hyperbola one expects A and C of opposite signs; for an empty or
  degenerate conic R can be ≤ 0. Interpreting the sign of R is part of
  classifying the conic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. TRANSLATION OF AXES VS. MOVING THE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There is an important difference between these two ideas. They produce the
SAME-looking equations but with OPPOSITE sign patterns, and confusing them is
the classic error of the subject.

TRANSLATING THE GRAPH (the coordinate axes stay fixed)

  The curve itself is moved through the plane. For y = f(x), the graph shifted
  h units right and k units up is

    y = f(x − h) + k.

  The substitution that describes this is x → x − h, y → y + k (or, more
  precisely, replacing x by x − h shifts the graph right).

TRANSLATING THE AXES (the curve stays fixed)

  The origin moves to (h, k), and the coordinate system is re-labeled. The
  SAME physical curve has new equation obtained by substituting

    x = X + h,   y = Y + k

  into the old equation.

  For the old curve y = f(x), the new equation is

    Y + k = f(X + h),   i.e.,   Y = f(X + h) − k.

  This is the graph translated by (−h, −k). The signs are opposite because
  moving the origin right/up makes the curve appear left/down in the new
  frame.

COMPARISON TABLE

  FEATURE                TRANSLATION OF AXES      TRANSLATION OF GRAPH
  ─────────────────────  ───────────────────────  ───────────────────────────
  What moves             the origin and axes      the curve
  What stays fixed       the curve                the axes
  Old/new labels         (x, y) old; (X, Y) new   same labels (x, y) used
  Forward formula        x = X + h, y = Y + k     new y = f(x − h) + k
  Substitution into      x → X + h, y → Y + k     x → x − h, y → y + k
  the old equation
  Sign of horizontal     +h inside the equation   −h inside the equation
  shift                  (x = X + h)              (f(x − h))
  Sign of vertical shift +k inside the equation   +k outside the equation
  Effect on a point      coordinates drop by      coordinates unchanged
                         (h, k) in new frame
  Example: y = x²,       Y = (X + 2)² − 3         y = (x − 2)² + 3
  shift by (2, 3)
  Term for the operation "change of coordinates"   "transformation of graph"

READ THIS TWICE

  If a problem says "translate the axes to (h, k)", you substitute
  x = X + h, y = Y + k. If a problem says "translate the graph by (h, k)",
  you replace x by x − h and add k to the output. The rules are mirror images.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. TRANSLATION OF AXES VS. ROTATION OF AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Translation and rotation are the two elementary changes of coordinates in
analytic geometry. They are independent operations and are often used
together.

  TRANSLATION OF AXES

    - moves the origin, keeps the axes parallel;
    - formula: x = X + h, y = Y + k;
    - effect on a conic: changes the linear coefficients D, E and the constant
      F; leaves A, B, C untouched;
    - can eliminate the linear terms (moving to the center or vertex);
    - can NEVER eliminate an xy-term (B).

  ROTATION OF AXES

    - keeps the origin fixed, tilts the axes by an angle θ;
    - formula: x = X cos θ − Y sin θ, y = X sin θ + Y cos θ;
    - effect on a conic: changes the quadratic coefficients A, B, C; the
      linear coefficients mix with each other; the constant F is unchanged;
    - can eliminate the xy-term (by choosing θ with cot 2θ = (A − C)/B);
    - can NEVER eliminate the linear terms by itself.

USING THEM TOGETHER

  For a general conic Ax² + Bxy + Cy² + Dx + Ey + F = 0:

  1. First ROTATE to remove the xy-term (if B ≠ 0). The linear terms rotate
     into new linear terms.
  2. Then TRANSLATE to remove the new linear terms (moving to the center or
     vertex).

  The order matters only in the sense that the rotation must come first if a
  genuine xy-term is present; otherwise translation alone suffices.

COMPARISON TABLE

  FEATURE            TRANSLATION              ROTATION
  ─────────────────  ───────────────────────  ─────────────────────────────
  Origin             moves to (h, k)          stays at (0, 0)
  Axes               stay parallel            tilt by θ
  Substitution       x = X + h, y = Y + k     x = X cos θ − Y sin θ,
                                              y = X sin θ + Y cos θ
  Removes            linear terms D, E        xy-term B
  Leaves untouched   A, B, C                  F (and the trace A + C)
  Preserves          distances, slopes,       distances, areas, shape,
                     areas, shape             but not slopes (unless θ = 0)
  Typical use        center or vertex at      principal axes of a rotated
                     new origin               conic

THE KEY POINT

  Translation fixes the LOCATION of the conic; rotation fixes the ORIENTATION
  of the conic. A conic whose equation is "messy" because its center is off
  the origin needs translation. A conic whose equation is messy because its
  axes are tilted needs rotation. A conic that is both needs both.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMPOSITION OF TRANSLATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two or more translations compose into a single translation whose vector is
the SUM of the individual vectors. This is a consequence of the axes staying
parallel at every step.

SUPPOSE:

  - the first translation moves the origin by (h₁, k₁);
  - then, in the resulting frame, a second translation moves the origin by
    (h₂, k₂).

Then the combined translation moves the origin by

  (h₁ + h₂, k₁ + k₂)

relative to the original frame, and the total substitution is

  x = X + (h₁ + h₂),
  y = Y + (k₁ + k₂).

DERIVATION

  First: x = X₁ + h₁, y = Y₁ + k₁.
  Second: X₁ = X + h₂, Y₁ = Y + k₂.
  Substitute: x = X + h₂ + h₁, y = Y + k₂ + k₁. ∎

EXAMPLE 18.1

  Translate the origin by (1, 2) and then by (3, −4).

  Net translation: (1 + 3, 2 + (−4)) = (4, −2).

  Combined substitution: x = X + 4, y = Y − 2.

EXAMPLE 18.2 (THREE STEPS)

  The translations (2, 0), (0, −5), (−1, 3) compose to

  (2 + 0 − 1, 0 − 5 + 3) = (1, −2).

THE ADDITIVITY RULE

  Because the sum is commutative, the ORDER of the translations does not
  affect the net result. Translating right and then up gives the same final
  frame as translating up and then right. (For translations this is always
  true; it is NOT true for rotations, which are non-commutative.)

THE ZERO-SUM CANCELLATION

  A translation by (h, k) followed by a translation by (−h, −k) returns the
  axes to their original position. Translations form a group under composition
  (the translation group of the plane), with the identity (0, 0) and inverses
  (−h, −k).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE STEP-BY-STEP METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STEP 1 IDENTIFY THE NEW ORIGIN

  The new origin (h, k) is given by the problem, or it must be discovered:

  - for a circle, ellipse, or hyperbola: put the origin at the CENTER, which
    is found by completing the square or by the formula
    h = −D/(2A), k = −E/(2C) when B = 0;
  - for a parabola: put the origin at the VERTEX, which is found by completing
    the square;
  - for a line: optionally put the origin on the line;
  - for a general conic with B ≠ 0: solve 2Ah + Bk + D = 0 and Bh + 2Ck + E = 0
    for the center (if a solution exists).

STEP 2 WRITE THE FORWARD FORMULAS

  x = X + h,
  y = Y + k.

  (Do NOT write x = X − h. The shift is added to the new variable.)

STEP 3 SUBSTITUTE INTO THE OLD EQUATION

  Replace every occurrence of x with (X + h), and every occurrence of y with
  (Y + k). Take care with squares and with signs inside parentheses.

STEP 4 EXPAND AND COLLECT

  Expand the squares, multiply out, and collect like terms. Group by X², XY,
  Y², X, Y, and constant.

STEP 5 VERIFY THE ELIMINATION

  - For a center-based translation: the X and Y coefficients should come out
    as zero.
  - For a vertex-based translation of a parabola: the X (or Y) coefficient AND
    the constant should come out as zero, leaving only the squared term and
    the linear term of the other variable.
  - The X², XY, Y² coefficients should be UNCHANGED from the original
    equation.

STEP 6 NORMALIZE (FOR CONICS)

  Divide through by the constant (and by the leading coefficient of the
  quadratic terms, if needed) to put the equation into the standard form
  X²/a² ± Y²/b² = 1 or X² = 4pY or Y² = 4pX or X² + Y² = r².

STEP 7 READ OFF THE GEOMETRY

  From the new standard form, read the center (now at the new origin), the
  semi-axes, the vertex, the focal parameter p, the radius, and so on. Convert
  back to OLD coordinates by adding (h, k) when needed.

STEP 8 DOUBLE-CHECK

  Substituting (X, Y) = (0, 0) into the new equation should be consistent with
  the position of the new origin in the old equation: the old equation
  evaluated at (h, k) should equal the new equation evaluated at (0, 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXAMPLE 20.1 (POINT CONVERSION)

  With the origin moved to (3, 2), find the old coordinates of the point whose
  new coordinates are (2, 1), and vice versa.

    New → Old: (2 + 3, 1 + 2) = (5, 3).
    Old → New: (5 − 3, 3 − 2) = (2, 1). ✓

EXAMPLE 20.2 (CIRCLE)

  Translate the axes to (2, −3) and rewrite x² + y² − 4x + 6y = 0.

    x = X + 2, y = Y − 3:
      (X + 2)² + (Y − 3)² − 4(X + 2) + 6(Y − 3) = 0
      X² + 4X + 4 + Y² − 6Y + 9 − 4X − 8 + 6Y − 18 = 0
      X² + Y² + (4 + 9 − 8 − 18) = 0
      X² + Y² − 13 = 0
      X² + Y² = 13.

  The circle has radius √13 and center (2, −3). ✓

EXAMPLE 20.3 (PARABOLA)

  Translate the axes to the vertex of y = x² − 6x + 11 and simplify.

    y = (x − 3)² + 2,   so the vertex is (3, 2).

    x = X + 3, y = Y + 2:
      Y + 2 = ((X + 3) − 3)² + 2 = X² + 2
      Y = X². ✓

EXAMPLE 20.4 (ELLIPSE)

  Reduce 4x² + 9y² − 16x + 18y − 11 = 0 to standard form.

    As in Section 14: 4(x − 2)² + 9(y + 1)² = 36.
    Translate the origin to (2, −1): 4X² + 9Y² = 36,
    i.e., X²/9 + Y²/4 = 1. ✓

EXAMPLE 20.5 (HYPERBOLA)

  Reduce 9x² − 4y² − 18x − 16y − 43 = 0 to standard form.

    As in Section 14: 9(x − 1)² − 4(y + 2)² = 36.
    Translate the origin to (1, −2): 9X² − 4Y² = 36,
    i.e., X²/4 − Y²/9 = 1. ✓

EXAMPLE 20.6 (PARABOLA, HORIZONTAL)

  Reduce y² − 8x + 4y + 4 = 0 to standard form.

    (y + 2)² = 8x,   vertex (0, −2).
    Translate the origin to (0, −2): Y² = 8X. ✓

EXAMPLE 20.7 (RECOVERING THE OLD EQUATION)

  After translating the origin to (3, −1), a circle has the equation
  X² + Y² = 25. Find the old equation.

    x = X + 3 → X = x − 3;   y = Y − 1 → Y = y + 1.
    (x − 3)² + (y + 1)² = 25
    x² − 6x + 9 + y² + 2y + 1 = 25
    x² + y² − 6x + 2y − 15 = 0. ✓

EXAMPLE 20.8 (RECOVERING THE OLD EQUATION FOR AN ELLIPSE)

  After translating the origin to (−2, 5), an ellipse has the equation
  X²/4 + Y²/9 = 1. Find the old equation.

    X = x + 2, Y = y − 5:
      (x + 2)²/4 + (y − 5)²/9 = 1. ✓

EXAMPLE 20.9 (NO SIMPLIFICATION WHEN THE ORIGIN IS WRONG)

  Translate the axes to (1, 0) and rewrite x² + y² = 25.

    x = X + 1, y = Y:
      (X + 1)² + Y² = 25
      X² + 2X + 1 + Y² = 25
      X² + Y² + 2X = 24.

  A linear term appears! Because the new origin (1, 0) is NOT the center of
  the circle, the translation does not simplify the equation; it makes it
  messier. This is a useful cautionary example: the "right" origin for a
  circle is its center. ✓

EXAMPLE 20.10 (LINE)

  Translate the axes to (2, 1) and rewrite 3x − 4y = 7.

    x = X + 2, y = Y + 1:
      3(X + 2) − 4(Y + 1) = 7
      3X + 6 − 4Y − 4 = 7
      3X − 4Y = 5. ✓

  The slope is 3/4 in both systems (unchanged). ✓

EXAMPLE 20.11 (COMPOSITION)

  Translate the origin to (2, −1) and then to another point (3, 4) relative
  to the resulting axes. Find the net translation.

    Net: (2 + 3, −1 + 4) = (5, 3).

  So the final origin is (5, 3) in the original system. ✓

EXAMPLE 20.12 (GENERAL CONIC WITH NO xy-TERM)

  Reduce 4x² + 9y² + 8x − 36y + 4 = 0 to standard form using the formula.

    A = 4, C = 9, D = 8, E = −36, F = 4.
    h = −D/(2A) = −8/8 = −1.
    k = −E/(2C) = 36/18 = 2.
    R = D²/(4A) + E²/(4C) − F = 64/16 + 1296/36 − 4 = 4 + 36 − 4 = 36.
    New equation: 4X² + 9Y² = 36, i.e., X²/9 + Y²/4 = 1. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. TRANSLATING FUNCTION GRAPHS y = f(x − h) + k
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This section records the GRAPH-TRANSLATION rules for quick comparison with the
AXIS-TRANSLATION rules, because the two are easy to confuse.

THE RULES FOR MOVING A GRAPH

  For a function y = f(x):

    - y = f(x − h) shifts the graph RIGHT by h (for h > 0);
    - y = f(x + h) shifts the graph LEFT by h (for h > 0);
    - y = f(x) + k shifts the graph UP by k (for k > 0);
    - y = f(x) − k shifts the graph DOWN by k (for k > 0);
    - y = f(x − h) + k shifts the graph RIGHT by h and UP by k;
    - y = −f(x) reflects across the x-axis;
    - y = f(−x) reflects across the y-axis;
    - y = a f(x) stretches vertically by a (if |a| > 1) or compresses
      (if 0 < |a| < 1);
    - y = f(bx) compresses horizontally by b (if |b| > 1).

THE SIGN PATTERN

  Horizontal shifts act INSIDE the function (on x) with the OPPOSITE sign:
  "minus h" inside means "right by h".

  Vertical shifts act OUTSIDE the function with the SAME sign: "plus k"
  outside means "up by k".

  Axis translations have the mirror-image pattern: the substitution is
  x = X + h (so "plus h" on the old variable means the origin moved right),
  and y = Y + k ("plus k" means the origin moved up). The apparent motion of
  the curve is therefore (−h, −k).

WORKED EXAMPLE 21.1

  Start with y = x². Translate the GRAPH by (2, 3) (right 2, up 3):

    y = (x − 2)² + 3.

  Translate the AXES to (2, 3) and rewrite the same physical curve:

    x = X + 2, y = Y + 3:
      Y + 3 = (X + 2)²
      Y = (X + 2)² − 3.

  The two equations look similar but the signs are reversed. This is the
  canonical illustration of Section 16. ✓

WORKED EXAMPLE 21.2

  Start with y = x² − 4x + 3 = (x − 2)² − 1. To put the vertex at the new
  origin by translating the AXES, move the origin to (2, −1):

    x = X + 2, y = Y − 1:
      Y − 1 = ((X + 2) − 2)² − 1 = X² − 1
      Y = X². ✓

  To do the same by translating the GRAPH, shift the graph LEFT by 2 and UP by
  1:

    y = ((x + 2) − 2)² − 1 + 1 = x². ✓

  Both procedures produce the canonical form; the axis translation keeps the
  curve fixed and relabels, while the graph translation moves the curve and
  keeps the labels. The numerical result is the same canonical equation, but
  the interpretations differ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. EXTENSIONS: PARAMETRIC FORM, POLAR COORDINATES, THREE DIMENSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PARAMETRIC FORM

  If a curve is given parametrically as

    x = f(t),   y = g(t),

  then after translating the origin to (h, k) the same curve has the new
  parametrization

    X = f(t) − h,   Y = g(t) − k.

  The parameter t is unchanged; only the coordinate expressions lose (h, k).

  Equivalently, starting from a new parametrization (X(t), Y(t)) and wanting
  the old one, add (h, k):

    x = X(t) + h,   y = Y(t) + k.

  EXAMPLE 22.1

    The circle x = 3 cos t, y = 3 sin t (centered at the origin) after
    translating the origin to (2, 1) has

      X = 3 cos t − 2,   Y = 3 sin t − 1,

    which is the parametrization of the circle of radius 3 centered at (2, 1)
    in the new system. ✓

POLAR COORDINATES

  Polar coordinates (r, θ) are anchored to the origin, so translating the axes
  does not produce a simple transformation law for (r, θ). If the new origin
  O' has polar coordinates (r₀, θ₀) relative to the old origin, the exact
  conversion involves the law of cosines:

    r² = r₀² + R² − 2 r₀ R cos(θ₀ − Θ),

  where (R, Θ) are the new polar coordinates. The simple special case r₀ = 0
  is the identity.

  For this reason, polar problems are usually solved by converting to Cartesian
  coordinates, translating the axes there, and converting back if needed. The
  conic polar forms (r = ed/(1 + e cos θ), etc.) are naturally centered on a
  FOCUS, not on the conic's center, which is why the polar form is the
  preferred tool for orbit problems and the Cartesian translated form is the
  preferred tool for graphing.

THREE DIMENSIONS

  The translation formulas extend componentwise to three dimensions. Moving
  the origin to (h, k, l):

    x = X + h,   y = Y + k,   z = Z + l,

    X = x − h,   Y = y − k,   Z = z − l.

  All the invariance facts (distances, angles, areas, volumes, shape) hold
  unchanged. The application to quadric surfaces (spheres, ellipsoids,
  paraboloids, hyperboloids) is the exact 3D analogue of Sections 12–15.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. WHY THE NEW ORIGIN IS THE CENTER OR THE VERTEX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a conic, the "right" new origin is the conic's own special point: the
center for a circle, ellipse, or hyperbola, and the vertex for a parabola.
The algebra explains why.

THE CENTER AS THE SOLUTION OF THE ELIMINATION SYSTEM

  For Ax² + Bxy + Cy² + Dx + Ey + F = 0, the linear terms vanish after
  translating to (h, k) exactly when (h, k) solves

    2Ah + Bk + D = 0,
    Bh + 2Ck + E = 0.

  This system is precisely the condition that (h, k) is the CENTER of the
  conic (the point of central symmetry). For a circle, ellipse, or hyperbola,
  the system has a unique solution: the center. For a parabola (discriminant
  B² − 4AC = 0), the system has no solution because the parabola has NO center
  of symmetry: it is unbounded and has only one axis of symmetry.

THE VERTEX AS THE POINT THAT ALSO KILLS THE CONSTANT

  For a parabola, the correct origin is the vertex, the point where the
  parabola "turns." Algebraically, the vertex is the point where the
  remaining linear term (in the un-squared variable) and the constant both
  vanish simultaneously, leaving only the pure quadratic and the other linear
  variable: X² = 4pY or Y² = 4pX.

  For the vertical quadratic form y = ax² + bx + c, this is exactly the
  completed-square form

    y = a(x − h)² + k   with   h = −b/(2a),  k = c − b²/(4a),

  where the origin moves to (h, k) = the vertex.

THE GEOMETRIC MEANING

  - Center: the point of 180° rotational symmetry of the conic. Putting the
    origin there makes the equation even in both X and Y (no linear terms).
  - Vertex: the turning point and the point where the parabola is closest to
    its focus and directrix. Putting the origin there makes the equation even
    in one variable and linear in the other.

  Translation of axes is therefore not an arbitrary relabeling: it is the
  systematic way to place the origin at the conic's natural geometric
  reference point, which is why it "straightens out" the equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. APPLICATIONS AND REAL-LIFE ANALOGIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYTIC GEOMETRY

  - Reducing general conic equations to standard forms;
  - finding centers, vertices, foci, axes of symmetry, and eccentricities;
  - classifying conics from their general equations (Section 15 plus the
    discriminant test);
  - graphing conics accurately by placing the origin at the center or vertex.

CALCULUS

  - Simplifying integrals over conic regions by translating the origin;
  - setting up optimization problems in "centered" coordinates;
  - computing areas, volumes, and centroids of symmetric regions.

PHYSICS

  - Choosing the origin at the center of mass or at the pivot of a system;
  - projectile motion: the origin is often placed at the launch point, which
    is a translation of the "standard" coordinate system;
  - central-force problems (gravity, Coulomb): the origin is naturally placed
    at the attracting body (a focus of the orbit), which is a translation from
    the conic's center;
  - wave and field problems: translating the origin to the source simplifies
    the equation of the wavefront.

ENGINEERING AND DESIGN

  - Computer graphics: the "local coordinate system" of an object is obtained
    by translating and rotating the world coordinate system to the object's
    anchor point;
  - CAD and CAD/CAM: every part is modeled in its own translated frame;
  - surveying and geodesy: coordinates are reported relative to a local
    benchmark or "datum," which is a translation of the global frame;
  - GPS: positions are computed in an earth-centered frame and reported
    relative to local origins (a translation).

EVERYDAY ANALOGIES

  - A map with a "you are here" dot: the local street coordinates are a
    translation of the global latitude/longitude system;
  - A chessboard whose origin you slide to the square of interest;
  - A spreadsheet where the "current cell" becomes the origin of relative
    references;
  - A zoomed-in graph where the window's corner is the new origin;
  - A robot arm whose base is the origin of its own coordinate system.

THE UNIFYING IDEA

  Choosing a convenient origin is not a mathematical trick; it is how every
  coordinate-based discipline works. Translation of axes is the formal rule
  for changing the origin, and it is therefore the most frequently used
  operation in analytic geometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  TRANSLATION FORMULAS (new origin (h, k))

    New → Old:   x = X + h,   y = Y + k.
    Old → New:   X = x − h,   Y = y − k.

  SUBSTITUTION FOR REWRITING AN EQUATION

    Replace x by (X + h) and y by (Y + k) in the old equation.

  POINT CONVERSION

    old → new:   (x, y) ↦ (x − h, y − k).
    new → old:   (X, Y) ↦ (X + h, Y + k).

  OLD AXES IN NEW COORDINATES

    old x-axis (y = 0):   Y = −k.
    old y-axis (x = 0):   X = −h.
    old origin:           (−h, −k).

  GENERAL CONIC ELIMINATION (B = 0)

    h = −D/(2A),   k = −E/(2C),
    A X² + C Y² = R,   with   R = D²/(4A) + E²/(4C) − F.

  GENERAL CONIC ELIMINATION (B ≠ 0)

    Solve 2Ah + Bk + D = 0 and Bh + 2Ck + E = 0 for (h, k) (the center).
    The quadratic coefficients A, B, C are unchanged by the translation.

  STANDARD FORMS AFTER TRANSLATION

    Circle:     X² + Y² = r².
    Parabola:   X² = 4pY   or   Y² = 4pX.
    Ellipse:    X²/a² + Y²/b² = 1   (or X²/b² + Y²/a² = 1 if tall).
    Hyperbola:  X²/a² − Y²/b² = 1   or   Y²/a² − X²/b² = 1.
    Line:       AX + BY = C − Ah − Bk.

  VERTEX OF A PARABOLA (for the vertex-based translation)

    y = ax² + bx + c  →  vertex (−b/(2a),  c − b²/(4a)).

  GRAPH TRANSLATION (contrast)

    y = f(x) shifted right by h and up by k:   y = f(x − h) + k.

  COMPOSITION OF TRANSLATIONS

    (h₁, k₁) then (h₂, k₂)  →  (h₁ + h₂, k₁ + k₂).

  INVARIANTS

    Distances, slopes, angles, areas, midpoints, collinearity, shape, size,
    and the quadratic coefficients A, B, C of a conic equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. USING THE WRONG SIGN IN THE SUBSTITUTION.
     To rewrite an equation in the new coordinates you substitute x = X + h
     and y = Y + k (ADD the shift), NOT x = X − h. The minus sign belongs only
     to the old-to-new conversion X = x − h, Y = y − k.

  2. CONFUSING AXIS TRANSLATION WITH GRAPH TRANSLATION.
     Translating the axes to (h, k) replaces x with X + h. Translating the
     graph by (h, k) replaces x with x − h and adds k outside. The sign
     patterns are mirror images (Section 16).

  3. MIXING CAPITAL AND LOWERCASE VARIABLES.
     (x, y) are OLD coordinates; (X, Y) are NEW coordinates. Writing the new
     equation in lowercase, or the old equation in uppercase, produces
     contradictory formulas and sign errors.

  4. FORGETTING TO SHIFT EVERY TERM.
     In x² + y² − 6x + 8y + 9 = 0, substituting x = X + 3 means replacing
     EVERY x (including the one inside −6x) with (X + 3). Substituting only
     part of the equation leaves the equation inconsistent.

  5. FORGETTING TO COMPLETE THE SQUARE BEFORE TRANSLATING.
     To translate to the "right" origin you must first know where the center
     or vertex is. Jumping straight to a guessed origin often produces a
     non-simplified equation (see Example 20.9). Always complete the square
     (or use the h, k formulas) first.

  6. USING THE WRONG SIGN IN THE h, k FORMULAS.
     For Ax² + Cy² + Dx + Ey + F = 0: h = −D/(2A), k = −E/(2C). The signs are
     MINUS. Using h = D/(2A) puts the origin on the wrong side and leaves
     linear terms behind.

  7. FORGETTING TO DIVIDE BY THE LEADING COEFFICIENT FIRST.
     For 2x² + 2y² − 8x + 12y − 24 = 0, divide by 2 before reading off the
     center or radius. Otherwise the "radius squared" comes out wrong.

  8. ADDING THE WRONG CONSTANT WHEN COMPLETING THE SQUARE.
     For A(x² + (D/A)x), completing the square adds A·(D/(2A))² = D²/(4A) to
     BOTH sides. Forgetting the multiplier A gives a wrong constant.

  9. FORGETTING TO NORMALIZE THE RESULT.
     After obtaining A X² + C Y² = R, divide by R (and, if needed, by A and C)
     to reach the standard form X²/a² ± Y²/b² = 1. Stopping at 4X² + 9Y² = 36
     means the semi-axes 3 and 2 are not yet explicit.

  10. EXPECTING TRANSLATION TO REMOVE AN xy-TERM.
      Translation leaves the quadratic coefficients A, B, C unchanged. An
      xy-term can only be removed by ROTATION (Section 17). Attempting to
      translate it away always fails.

  11. TRYING TO TRANSLATE A PARABOLA'S "CENTER."
      A parabola has no center of symmetry, so the elimination system
      2Ah + Bk + D = 0, Bh + 2Ck + E = 0 has no solution. Put the origin at
      the VERTEX instead (Section 23).

  12. MISTAKING THE NEW ORIGIN FOR THE NEW COORDINATES OF A POINT.
      "Translate the origin to (3, 2)" means O' = (3, 2) in OLD coordinates.
      It does NOT mean that a point with old coordinates (3, 2) becomes the
      origin; it means the point (0, 0) new sits at (3, 2) old, so the old
      point (3, 2) has new coordinates (0, 0).

  13. FORGETTING THAT THE OLD AXES STILL EXIST.
      After the translation, the old x-axis is the new line Y = −k, not the
      new X-axis. A problem that asks "where is the old origin now?" has the
      answer (−h, −k), not (0, 0).

  14. WRONG SIGN IN RECOVERING THE OLD EQUATION.
      Given the new equation in (X, Y), recover the old equation by replacing
      X with (x − h) and Y with (y − k). This is the old-to-new formula applied
      as a substitution, which is the reverse of what you do to get the NEW
      equation. Mixing up the two directions is the same error as #1, viewed
      from the other side.

  15. FORGETTING THAT DISTANCES AND SLOPES ARE INVARIANT.
      A common error is to "rescale" the radius or the semi-axes after a
      translation. Translation is a rigid motion: r, a, b, p, focal lengths,
      and the eccentricity are all UNCHANGED. Only positions change.

  16. CONFUSING THE TRANSLATION VECTOR WITH THE APPARENT MOTION OF THE CURVE.
      The origin moves by (h, k); the curve appears to move by (−h, −k). Both
      statements are correct, and they describe the same phenomenon from two
      viewpoints.

  17. APPLYING THE POLAR FORM WITHOUT ADJUSTING THE POLE.
      A conic's polar form assumes the pole is at the focus (or at the center
      for the r = p/(1 + e cos θ) form). Translating the axes to a different
      point invalidates the standard polar formula; the radius r must be
      measured from the actual pole (Section 22).

  18. FORGETTING THE 3D COMPONENT.
      In three dimensions, translating the origin to (h, k, l) also shifts z:
      z = Z + l. Omitting the z-shift is a common slip in solid-geometry
      problems.

  19. ASSUMING TRANSLATIONS COMMUTE WITH ROTATIONS.
      Translations commute with each other (Section 18), but a translation and
      a rotation do NOT commute in general: rotating after translating gives a
      different frame from translating after rotating. When both are needed,
      follow the standard order (rotate first to remove the xy-term, then
      translate to remove the linear terms).

  20. INTERPRETING A NEGATIVE R INCORRECTLY.
      In A X² + C Y² = R, R may come out negative. That is not an error; it
      signals that the conic (if real) opens along the other axis, or that the
      conic is empty/degenerate. Flip the sign to normalize.

  21. SKIPPING THE VERIFICATION STEP.
      Always check that the new X and Y coefficients vanish (for a center) or
      that the constant vanishes as well (for a vertex). A nonzero leftover
      linear term is the telltale sign of an arithmetic or sign mistake.

  22. MISTAKING THE TRANSLATION FOR A GENERAL AFFINE TRANSFORMATION.
      Translation preserves shape and size; it does not stretch, shear, or
      rotate. A "stretched circle" (ellipse) cannot be obtained from a circle
      by translation; that requires scaling.

  23. USING TRANSLATION ON AN EQUATION THAT ALREADY HAS ITS ORIGIN AT THE
      CENTER.
      For x²/25 + y²/9 = 1 the center is already the origin; translating to
      (0, 0) is the identity, and translating to any other point makes the
      equation worse (linear terms appear).

  24. FORGETTING THE UNITS OR DIMENSION OF THE SHIFT.
      In applied problems, h and k must be in the same units as the
      coordinates. Mixing meters and centimeters in the shift gives a
      mis-scaled equation.

  25. ASSUMING THE NEW ORIGIN MUST LIE ON THE CURVE.
      The new origin is normally at the CENTER of a circle/ellipse/hyperbola,
      which is NOT on the curve. Only for a parabola does the natural origin
      (the vertex) lie on the curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Write the translation formulas when the origin moves to (3, 2).
     Solution: x = X + 3, y = Y + 2; conversely X = x − 3, Y = y − 2.

  2. The origin moves to (3, 2). Find the old coordinates of the point with
     new coordinates (2, 1).
     Solution: (2 + 3, 1 + 2) = (5, 3).

  3. The origin moves to (3, 2). Find the new coordinates of the point with
     old coordinates (5, 3).
     Solution: (5 − 3, 3 − 2) = (2, 1). ✓

  4. The origin moves to (−1, 4). Find the new coordinates of (2, 1).
     Solution: X = 2 − (−1) = 3, Y = 1 − 4 = −3. Answer: (3, −3).

  5. The origin moves to (2, −3). Find the new coordinates of the old origin
     (0, 0).
     Solution: X = 0 − 2 = −2, Y = 0 − (−3) = 3. Answer: (−2, 3).

  6. A point has old coordinates (7, −1) and new coordinates (5, 2). Find the
     new origin.
     Solution: h = 7 − 5 = 2, k = −1 − 2 = −3. New origin (2, −3).

  7. A point has old coordinates (5, 5) and new coordinates (2, 7). Find the
     new origin.
     Solution: h = 5 − 2 = 3, k = 5 − 7 = −2. New origin (3, −2).

  8. Translate the axes to (1, 1) and rewrite 2x + 3y = 6.
     Solution: 2(X + 1) + 3(Y + 1) = 6 → 2X + 3Y = 1.

  9. Translate the axes to (2, 1) and rewrite 3x − 4y = 7.
     Solution: 3(X + 2) − 4(Y + 1) = 7 → 3X − 4Y = 5.

  10. Translate the axes to a point on the line y = 2x + 1 and show the new
      equation has no constant term.
      Solution: Choose (1, 3), which satisfies 3 = 2(1) + 1. Then
      x = X + 1, y = Y + 3 → Y + 3 = 2(X + 1) + 1 = 2X + 3 → Y = 2X. ✓

  11. Simplify x² + y² − 6x + 8y + 9 = 0 by translation.
      Solution: (x − 3)² + (y + 4)² = 16. Translate the origin to (3, −4):
      X² + Y² = 16.

  12. Simplify x² + y² + 2x − 6y − 6 = 0.
      Solution: (x + 1)² + (y − 3)² = 16. Translate the origin to (−1, 3):
      X² + Y² = 16.

  13. Simplify 2x² + 2y² − 8x + 12y − 24 = 0.
      Solution: Divide by 2: x² + y² − 4x + 6y − 12 = 0 →
      (x − 2)² + (y + 3)² = 25. Translate the origin to (2, −3):
      X² + Y² = 25.

  14. Simplify x² + y² + 6x − 8y = 0.
      Solution: (x + 3)² + (y − 4)² = 25. Translate the origin to (−3, 4):
      X² + Y² = 25.

  15. Simplify y = x² + 4x + 3.
      Solution: y = (x + 2)² − 1, vertex (−2, −1). Translate the origin to
      (−2, −1): Y = X².

  16. Simplify y = 2x² + 8x + 5.
      Solution: y = 2(x + 2)² − 3, vertex (−2, −3). Translate the origin to
      (−2, −3): Y = 2X².

  17. Simplify y = x² − 6x + 11.
      Solution: y = (x − 3)² + 2, vertex (3, 2). Translate the origin to
      (3, 2): Y = X².

  18. Simplify x = y² + 4y + 1.
      Solution: x = (y + 2)² − 3, vertex (−3, −2). Translate the origin to
      (−3, −2): X = Y².

  19. Simplify y² − 8x + 4y + 4 = 0.
      Solution: (y + 2)² = 8x, vertex (0, −2). Translate the origin to
      (0, −2): Y² = 8X.

  20. Simplify 3x² + 12x + y − 5 = 0.
      Solution: 3(x + 2)² + y − 17 = 0, vertex (−2, 17). Translate the origin
      to (−2, 17): Y = −3X².

  21. Simplify 4x² + 9y² − 16x + 18y − 11 = 0.
      Solution: 4(x − 2)² + 9(y + 1)² = 36. Translate the origin to (2, −1):
      4X² + 9Y² = 36, i.e., X²/9 + Y²/4 = 1.

  22. Simplify x² + 4y² + 2x − 16y + 1 = 0.
      Solution: (x + 1)² + 4(y − 2)² = 16. Translate the origin to (−1, 2):
      X² + 4Y² = 16, i.e., X²/16 + Y²/4 = 1.

  23. Simplify 9x² − 4y² − 18x − 16y − 43 = 0.
      Solution: 9(x − 1)² − 4(y + 2)² = 36. Translate the origin to (1, −2):
      9X² − 4Y² = 36, i.e., X²/4 − Y²/9 = 1.

  24. Find the point to which the origin must be translated to eliminate the
      linear terms in 4x² + 9y² + 8x − 36y + 4 = 0, and write the reduced
      equation.
      Solution: h = −8/8 = −1, k = 36/18 = 2. Origin (−1, 2).
      R = 64/16 + 1296/36 − 4 = 4 + 36 − 4 = 36. Reduced: 4X² + 9Y² = 36.

  25. Eliminate the linear terms in 2x² + 3y² − 8x + 6y = 0.
      Solution: h = 8/4 = 2, k = −6/6 = −1. Origin (2, −1).
      R = 64/8 + 36/12 = 8 + 3 = 11. Reduced: 2X² + 3Y² = 11.

  26. Eliminate the linear terms in x² + y² + 6x − 8y = 0.
      Solution: h = −3, k = 4. R = 36/4 + 64/4 = 9 + 16 = 25. Reduced:
      X² + Y² = 25.

  27. Rewrite y = x² after translating the origin to (2, 3).
      Solution: x = X + 2, y = Y + 3 → Y + 3 = (X + 2)² → Y = X² + 4X + 1.

  28. Rewrite x² = 4y after translating the origin to (−1, 2).
      Solution: (X − 1)² = 4(Y + 2) → X² − 2X − 4Y − 7 = 0.

  29. After translating the origin to (3, −1), a circle has the equation
      X² + Y² = 25. Find the old equation.
      Solution: (x − 3)² + (y + 1)² = 25 → x² + y² − 6x + 2y − 15 = 0.

  30. After translating the origin to (−2, 5), an ellipse has the equation
      X²/4 + Y²/9 = 1. Find the old equation.
      Solution: (x + 2)²/4 + (y − 5)²/9 = 1.

  31. Two translations, (1, 2) followed by (3, −4), are applied. Find the net
      translation and the combined substitution.
      Solution: net (4, −2); substitution x = X + 4, y = Y − 2.

  32. Three translations, (2, 0), (0, −5), (−1, 3), are applied. Find the net
      translation.
      Solution: (2 + 0 − 1, 0 − 5 + 3) = (1, −2).

  33. Show that translation leaves the distance between (1, 2) and (4, 6)
      unchanged, using the translation to (2, −1).
      Solution: old distance = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = 5.
      New coordinates: (1 − 2, 2 + 1) = (−1, 3) and (4 − 2, 6 + 1) = (2, 7).
      New distance = √((2 + 1)² + (7 − 3)²) = √(9 + 16) = 5. ✓

  34. Show that translation leaves the slope of the line through (1, 2) and
      (4, 6) unchanged, using the translation to (2, −1).
      Solution: old slope = (6 − 2)/(4 − 1) = 4/3. New slope =
      (7 − 3)/(2 + 1) = 4/3. ✓

  35. Show that a translation cannot remove an xy-term: apply the translation
      x = X + h, y = Y + k to xy = 1 and identify the XY coefficient.
      Solution: (X + h)(Y + k) = 1 → XY + kX + hY + hk = 1. The XY coefficient
      is 1, unchanged. Only rotation can remove it. ✓

  36. Find the new origin (h, k) such that y = x² − 8x + 12 becomes Y = X².
      Solution: y = (x − 4)² − 4, so the vertex is (4, −4). Translate the
      origin to (4, −4): Y = X². ✓

  37. Verify that translating the origin to (h, k) and then to (−h, −k)
      returns the identity.
      Solution: net translation = (h + (−h), k + (−k)) = (0, 0). ✓

  38. The old x-axis and old y-axis are still lines in the plane. Write their
      new equations after translating the origin to (3, 2).
      Solution: old x-axis (y = 0) → Y + 2 = 0 → Y = −2. Old y-axis
      (x = 0) → X + 3 = 0 → X = −3. ✓

  39. Find the new origin if the old origin has new coordinates (4, −7).
      Solution: X = 0 − h = 4 → h = −4; Y = 0 − k = −7 → k = 7. New origin
      (−4, 7).

  40. A point is 5 units from the old origin. Translate the origin to (3, 4).
      Find its distance from the new origin.
      Solution: The distance is unchanged because the distance between the
      point and the old origin equals the distance between the point and the
      new origin ONLY if the point is the new origin... In general the
      distance from the new origin to the point is not the same as from the
      old origin. However, the distance from the point to the OLD origin,
      re-expressed in new coordinates, is the same physical distance.
      The correct invariant statement: the distance between ANY two points is
      unchanged. In particular, if P is at (0, 0) old and the new origin is
      (3, 4), then P's new coordinates are (−3, −4) and its distance from the
      new origin is √(9 + 16) = 5, the same as the distance from the old origin
      to (3, 4) in old coordinates. ✓

  41. Translate the axes to (2, 3) and rewrite y = x². Compare with the graph
      translation of y = x² by (2, 3).
      Solution: axis translation: Y = (X + 2)² − 3 = X² + 4X + 1.
      Graph translation: y = (x − 2)² + 3. The signs of the shifts are
      opposite, as expected. ✓

  42. For 4x² + 9y² − 16x + 18y − 11 = 0, verify that the coefficients A = 4,
      C = 9 are unchanged after the translation to (2, −1).
      Solution: After translation the equation is 4X² + 9Y² = 36. The
      coefficients 4 and 9 are unchanged. ✓

  43. Show that the new equation and the old equation agree at the origin:
      for 4x² + 9y² − 16x + 18y − 11 = 0 with origin (2, −1), compute the old
      equation at (2, −1) and the new equation at (0, 0).
      Solution: old at (2, −1): 4(4) + 9(1) − 32 − 18 − 11 = 16 + 9 − 32 − 18
      − 11 = −36. New equation at (0, 0): 4(0) + 9(0) − 36 = −36. Both equal
      −36. ✓

  44. Give an example showing that translating to a non-center point does not
      simplify a circle.
      Solution: x² + y² = 25 translated to (1, 0) gives (X + 1)² + Y² = 25 →
      X² + Y² + 2X = 24. A linear term appears. ✓

  45. Classify the conic 4x² + 9y² − 16x + 18y − 11 = 0 using the translation
      result, and state the semi-axes.
      Solution: 4X² + 9Y² = 36 → X²/9 + Y²/4 = 1, an ellipse with a = 3
      (horizontal major axis) and b = 2 (vertical minor axis). ✓

  46. Classify the conic 9x² − 4y² − 18x − 16y − 43 = 0 and state its
      orientation.
      Solution: 9X² − 4Y² = 36 → X²/4 − Y²/9 = 1, a hyperbola opening
      left/right with a = 2, b = 3. ✓

  47. Find the vertex of y = 3x² + 6x − 1 and the translation that puts it at
      the new origin.
      Solution: x_v = −6/6 = −1; y_v = 3(1) − 6 − 1 = −4. Vertex (−1, −4).
      Translate the origin to (−1, −4): Y = 3X². ✓

  48. Translate the axes to the vertex of y = x² − 4x + 5 and write the new
      equation.
      Solution: y = (x − 2)² + 1, vertex (2, 1). Translate the origin to
      (2, 1): Y = X². ✓

  49. Show that a translation (h, k) followed by the rotation by θ is NOT the
      same as the rotation by θ followed by the translation (h, k).
      Solution: consider the origin. Translation then rotation: origin goes to
      (h cos θ − k sin θ, h sin θ + k cos θ) the rotation moves the shifted
      origin around the old origin. Rotation then translation: the rotation
      leaves the origin fixed, then the translation moves it to (h, k). These
      are different points unless θ = 0. So they do not commute. ✓

  50. A point has old coordinates (x, y) = (0, 0). Translate the axes to
      (h, k) = (5, −2). Find the new coordinates, and then translate back to
      the original.
      Solution: new = (0 − 5, 0 + 2) = (−5, 2). Translating back (using the
      inverse translation): old = (−5 + 5, 2 − 2) = (0, 0). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Moving the origin (and the axes) from O = (0, 0) to O' = (h, k), keeping
    the axes parallel to their original directions.

  THE FORMULAS
    New → Old:   x = X + h,   y = Y + k.
    Old → New:   X = x − h,   Y = y − k.

  REWRITING AN EQUATION IN THE NEW SYSTEM
    Substitute x = X + h and y = Y + k into the old equation, then expand and
    simplify.

  THE TRANSLATION VECTOR
    (h, k): the displacement from O to O'.
    Length: √(h² + k²).

  THE OLD AXES IN NEW COORDINATES
    old x-axis: Y = −k;   old y-axis: X = −h;   old origin: (−h, −k).

  POINTS
    old → new: (x, y) → (x − h, y − k).
    new → old: (X, Y) → (X + h, Y + k).

  THE RIGHT NEW ORIGIN FOR EACH CONIC
    Circle:     the center
    Ellipse:    the center
    Hyperbola:  the center
    Parabola:   the vertex

  CENTER FORMULAS (B = 0)
    For Ax² + Cy² + Dx + Ey + F = 0:
      h = −D/(2A),   k = −E/(2C),
      A X² + C Y² = R,   R = D²/(4A) + E²/(4C) − F.

  CENTER FORMULAS (B ≠ 0)
    Solve 2Ah + Bk + D = 0 and Bh + 2Ck + E = 0 for (h, k).

  VERTEX OF A PARABOLA
    y = ax² + bx + c → vertex (−b/(2a), c − b²/(4a)).

  REDUCED EQUATIONS AFTER TRANSLATION
    Circle:     X² + Y² = r².
    Parabola:   X² = 4pY or Y² = 4pX.
    Ellipse:    X²/a² + Y²/b² = 1.
    Hyperbola:  X²/a² − Y²/b² = 1.
    Line:       AX + BY = C − Ah − Bk.

  INVARIANTS
    Distances, slopes, angles, areas, midpoints, collinearity, shape, size,
    and the quadratic coefficients A, B, C of a conic equation.

  COMPOSITION
    (h₁, k₁) followed by (h₂, k₂) = single translation (h₁ + h₂, k₁ + k₂).
    Translations commute with each other, but NOT with rotations.

  CONTRAST WITH GRAPH TRANSLATION
    Axis translation to (h, k):   substitute x = X + h (ADD the shift).
    Graph translation by (h, k):  y = f(x − h) + k (SUBTRACT inside, ADD
    outside).

  CONTRAST WITH ROTATION
    Translation moves the origin (removes linear terms).
    Rotation tilts the axes (removes the xy-term).

  EXTENSIONS
    Parametric: (x(t), y(t)) → (x(t) − h, y(t) − k) in the new system.
    Three dimensions: z = Z + l in addition to x = X + h, y = Y + k.
    Polar: not simple; convert to Cartesian first.

  COMMON MISTAKES
    - Using x = X − h instead of x = X + h when rewriting an equation
    - Confusing axis translation with graph translation (opposite signs)
    - Mixing (x, y) and (X, Y)
    - Not shifting every term
    - Not completing the square to find the right origin
    - Wrong sign in h = −D/(2A), k = −E/(2C)
    - Forgetting to divide by the leading coefficient before reading the
      radius or center
    - Forgetting to normalize to standard form
    - Expecting translation to remove an xy-term (needs rotation)
    - Trying to find a "center" for a parabola (use the vertex)
    - Treating "translate the origin to (3, 2)" as meaning the point (3, 2)
      is the new origin in new coordinates (it is the new origin in OLD
      coordinates)
    - Forgetting that the old axes persist as lines Y = −k and X = −h
    - Rescaling the radius or semi-axes after a translation (they are
      invariant)
    - Forgetting the z-shift in three dimensions
    - Assuming translations commute with rotations

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

29. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Translation of axes is the operation of moving the origin of a coordinate
system to a new point (h, k) while keeping the axes parallel to their original
directions. The old coordinates (x, y) and the new coordinates (X, Y) describe
the same physical points, related by x = X + h and y = Y + k (equivalently
X = x − h and Y = y − k). The operation is a rigid motion of the frame, so it
preserves distances, slopes, angles, areas, shape, size, and the coefficients
of the second-degree terms of a conic's equation. It modifies only the linear
terms and the constant of a conic's equation, and it is therefore the exact
tool for eliminating the linear terms, which is done by moving the origin to
the conic's center (for a circle, ellipse, or hyperbola) or to the parabola's
vertex.

The five operational truths:

  1. THE TRANSLATION IS COMPLETELY ENCODED BY (h, k).
     The new origin O' = (h, k) (in old coordinates) determines everything.
     The old-to-new conversion subtracts (h, k); the new-to-old conversion adds
     (h, k). The translation vector (h, k) points from the old origin to the
     new one, and its length is √(h² + k²).

  2. TO REWRITE AN EQUATION, SUBSTITUTE x = X + h AND y = Y + k.
     Every occurrence of x is replaced by (X + h), every occurrence of y by
     (Y + k), and the result is simplified. This is the NEW-TO-OLD formula used
     inside the OLD equation, which is why the shift appears with a PLUS sign
     the opposite of the graph-translation rule y = f(x − h) + k.

  3. TRANSLATION IS RIGID, SO GEOMETRIC QUANTITIES ARE INVARIANT.
     Distances, slopes, angles, areas, midpoints, collinearity, shape, size,
     the radius of a circle, the semi-axes of an ellipse, the focal parameter
     of a parabola, and the coefficients A, B, C of a conic equation are all
     unchanged. Only the linear coefficients D, E and the constant F of the
     conic equation change. In particular, translation can NEVER remove an
     xy-term; that requires rotation.

  4. THE RIGHT ORIGIN IS THE CONIC'S OWN SPECIAL POINT.
     For a circle, ellipse, or hyperbola, the center. For a parabola, the
     vertex. Algebraically, the center is the solution of the elimination
     system 2Ah + Bk + D = 0 and Bh + 2Ck + E = 0; for a diagonal conic (B = 0)
     this decouples to h = −D/(2A) and k = −E/(2C). For a parabola the system
     has no solution (there is no center), so the vertex is used instead, and
     the resulting equation has both the linear term in the squared variable
     and the constant vanish, leaving X² = 4pY or Y² = 4pX.

  5. TRANSLATION AND ROTATION ARE INDEPENDENT TOOLS.
     Translation fixes the LOCATION of a conic (removes linear terms);
     rotation fixes the ORIENTATION of a conic (removes the xy-term). A conic
     whose center is off the origin needs translation. A conic whose axes are
     tilted needs rotation. A conic that is both needs rotation first (to
     eliminate the xy-term), then translation (to eliminate the new linear
     terms). Translations commute with each other, but not with rotations.

The connection to the graph of a function. Translating the axes to (h, k) and
translating the graph by (h, k) are different operations with opposite sign
patterns. Moving the origin right by h and up by k makes every point's
coordinates drop by (h, k), which is why the equation of the same physical
curve acquires +h inside the argument when the axes translate: the old curve
y = f(x) becomes Y = f(X + h) − k in the new frame, which is the graph of f
shifted by (−h, −k). Keeping these two rules straight is the practical
mastery of the topic.

The connection to the conics. Translation is the systematic way to place the
origin at the natural geometric reference point of a conic, which is what
"standard form" means: X² + Y² = r² for a circle centered at the new origin,
X²/a² ± Y²/b² = 1 for an ellipse or hyperbola centered at the new origin, and
X² = 4pY or Y² = 4pX for a parabola with its vertex at the new origin. The
completing-the-square procedure and the h = −D/(2A), k = −E/(2C) formulas are
two routes to the same translation, and the second-degree coefficients are
untouched by it.

The connection to the wider world. Choosing a convenient origin is universal
practice: local frames in CAD and computer graphics, local datums in
surveying and geodesy, "you are here" markers on maps, base points on robot
arms, centers of mass in physics, and foci in orbital mechanics. Translation
of axes is the formal rule for the change of origin that underlies all of
these, and its invariance properties are the reason the physics and geometry
of a problem do not depend on where we choose to put the origin.
`,
  examples: [
    "Translate origin to (3,2): x = X + 3, y = Y + 2; conversely X = x − 3, Y = y − 2",
    "Point (X,Y) = (2,1) with (h,k) = (3,2) → old (5,3); conversely (5,3) → new (2,1)",
    "Line 2x + 3y = 6 translated to (1,1) → 2X + 3Y = 1 (slope unchanged)",
    "Circle x² + y² − 6x + 8y + 9 = 0 → translate to (3,−4) → X² + Y² = 16",
    "Parabola y = x² + 4x + 3 = (x + 2)² − 1 → translate to vertex (−2,−1) → Y = X²",
    "Ellipse 4x² + 9y² − 16x + 18y − 11 = 0 → translate to (2,−1) → 4X² + 9Y² = 36 → X²/9 + Y²/4 = 1",
    "Hyperbola 9x² − 4y² − 18x − 16y − 43 = 0 → translate to (1,−2) → 9X² − 4Y² = 36",
    "General elimination (B = 0): h = −D/(2A), k = −E/(2C); A X² + C Y² = R with R = D²/(4A) + E²/(4C) − F",
    "Translation leaves A, B, C unchanged; can remove linear terms but never an xy-term",
    "Axis translation to (2,3) of y = x² gives Y = (X + 2)² − 3; graph translation by (2,3) gives y = (x − 2)² + 3",
    "Composition: (1,2) then (3,−4) = single translation (4,−2)",
    "Invariants: distances, slopes, angles, areas, shape, size, and the quadratic coefficients A, B, C",
  ],
};

export default topic;