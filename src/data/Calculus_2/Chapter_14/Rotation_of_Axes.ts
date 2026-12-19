// filename: RotationOfAxes.ts

const topic = {
  id: "rotation-of-axes",
  title: "Rotation of Axes",
  summary:
    "An expanded, self-contained guide to rotating coordinate axes in analytic geometry. It develops the geometric picture of a rotation, the rotation formulas in both directions, the rotation matrix and its inverse, the distinction between rotating a point and rotating the axes, the xy-term and the general second-degree equation, the derivation of the angle formula tan 2θ = B/(A − C), the special cases A = C and B = 0, the invariants (trace, discriminant, determinant) and the eigenvalue shortcut for the rotated coefficients, the full six-coefficient transformation, worked examples (45° and non-45° rotations, ellipse, parabola, hyperbola, degenerate conics), rotation combined with translation, the discriminant classification, the applications in graphics, robotics, physics and engineering, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Rotation of axes is a coordinate transformation used in analytic geometry to
simplify an equation or analyze a graph that is tilted or rotated relative to
the usual x- and y-axes. It is especially useful for conic sections parabolas,
ellipses and hyperbolas whose equations contain a mixed xy-term, because the
xy-term signals that the conic is rotated relative to the coordinate frame. By
rotating the axes, the mixed term can be eliminated and the conic brought into
a standard, aligned form.

This guide develops the geometric picture, the formulas in both directions,
the rotation matrix, the derivation of the angle formula, the invariants and
their use, the worked examples, the applications, the common mistakes, and a
practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian plane, the four quadrants, and the distance formula;
  - the trigonometric functions sin θ, cos θ and their values at the common
    angles 0°, 30°, 45°, 60°, 90°, 180°, 270°, 360°;
  - the double-angle identities:
      sin 2θ = 2 sin θ cos θ,
      cos 2θ = cos² θ − sin² θ = 2 cos² θ − 1 = 1 − 2 sin² θ;
  - the half-angle identities:
      sin² θ = (1 − cos 2θ)/2,
      cos² θ = (1 + cos 2θ)/2;
  - the inverse tangent function tan⁻¹ (arctan), with range (−π/2, π/2),
    and its periodic extensions;
  - the general second-degree equation Ax² + Bxy + Cy² + Dx + Ey + F = 0 and
    the discriminant test B² − 4AC for conic classification;
  - the standard forms of the conics (circle, parabola, ellipse, hyperbola)
    and the completing-the-square technique;
  - 2×2 matrices and matrix multiplication (for the matrix section).

The single most important prerequisite is the double-angle identity for tan:
tan 2θ = 2 tan θ/(1 − tan² θ). The rotation-angle formula is a direct
consequence of this identity, and understanding it makes the whole topic
transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS ROTATION OF AXES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Normally, the Cartesian coordinate system has:

  - a horizontal x-axis (positive to the right),
  - a vertical y-axis (positive upward),
  - an origin at (0, 0) where the axes intersect.

ROTATION OF AXES is a transformation in which the coordinate axes themselves
are rotated by an angle θ around the origin, while the geometric object (a
curve, a point, a region) stays in the same physical location.

The new axes are labeled X and Y (capital letters, to distinguish them from
the old x and y). The new origin coincides with the old origin (the origin is
the fixed point of the rotation). The directions of the new axes differ from
the old ones by an angle θ.

The relationship between a point's OLD coordinates (x, y) and its NEW
coordinates (X, Y) is given by the rotation formulas:

  x = X cos θ − Y sin θ,
  y = X sin θ + Y cos θ,

where θ is the angle by which the axes have been rotated counterclockwise from
the old frame to the new frame.

Interpretation: the SAME physical point P has coordinates (x, y) in the old
frame and (X, Y) in the new frame. The formulas convert from new coordinates
to old coordinates. The inverse formulas (Section 5) convert from old to new.

The key conceptual point: the point does NOT move. Only the coordinate frame
rotates. Because the frame rotates, the point's coordinate description changes the same geometric location is expressed by different numbers in the two
frames.

A NOTE ON THE DIRECTION CONVENTION

  The rotation angle θ is measured counterclockwise from the old axes to the
  new axes. This is the standard convention. Rotating the axes by +θ
  counterclockwise means the X-axis points in the direction of the old
  positive x-axis rotated counterclockwise by θ, and similarly for the Y-axis.

  If θ is negative, the axes rotate clockwise. Both conventions are valid; the
  formulas handle either sign automatically because sin(−θ) = −sin θ and
  cos(−θ) = cos θ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY ROTATE THE AXES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rotation of axes is mainly used to:

  - SIMPLIFY complicated equations. A general second-degree equation with a
    mixed xy-term is hard to recognize; after rotation, the xy-term can be
    eliminated, leaving a clean equation in X² and Y².
  - ELIMINATE THE xy-TERM. The mixed term arises precisely because the conic's
    natural axes are not aligned with the coordinate axes. Rotating the frame
    to match the conic's axes removes the mixed term.
  - PUT A CONIC EQUATION INTO STANDARD FORM. After rotation (and, if needed,
    translation), the conic appears in one of the standard forms circle,
    parabola, ellipse, hyperbola which makes its geometric features
    immediately readable.
  - DETERMINE THE ACTUAL ORIENTATION of a tilted graph. The rotation angle θ
    is the angle between the conic's axes and the coordinate axes.
  - IDENTIFY the conic type. Rotation preserves the discriminant B² − 4AC, so
    the type (ellipse / parabola / hyperbola) is unchanged. After rotation,
    the type is visible from the signs of the new coefficients.
  - ANALYZE THE GEOMETRY of a tilted conic its center, axes, vertices, foci,
    asymptotes in a frame where those quantities are easy to compute.

THE CONIC MOTIVATION

  Consider 3x² + 4xy + 3y² = 1. The presence of the 4xy term signals that the
  conic is rotated. By rotating the axes by 45°, the equation becomes
  5X² + Y² = 1 an ellipse in a frame aligned with the conic's axes. The xy
  term has disappeared, and the ellipse's semi-axes are immediately visible.

  More generally, any general second-degree equation

    Ax² + Bxy + Cy² + Dx + Ey + F = 0

  with B ≠ 0 describes a conic that is rotated relative to the coordinate
  axes. A rotation eliminates B, reducing the equation to

    A′X² + C′Y² + D′X + E′Y + F = 0

  with no XY-term. If D′ and E′ are also nonzero, a subsequent translation
  (completing the square) brings the equation into standard form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ROTATION FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose the new axes are rotated counterclockwise by an angle θ from the old
axes. The relationships between the old coordinates (x, y) and the new
coordinates (X, Y) of the SAME physical point are:

  x = X cos θ − Y sin θ,
  y = X sin θ + Y cos θ.

These are the MAIN rotation formulas. They express the old coordinates in
terms of the new coordinates.

DERIVATION VECTOR / TRIG VIEW

  Consider a point P with position vector OP. In the old frame, OP = (x, y);
  in the new frame (rotated by θ), OP = (X, Y). The new basis vectors are

    e₁ = (cos θ, sin θ)    (new X-axis direction, in old coordinates),
    e₂ = (−sin θ, cos θ)   (new Y-axis direction, in old coordinates).

  The old coordinates of P are P = X e₁ + Y e₂. Expanding:

    x = X cos θ + Y(−sin θ) = X cos θ − Y sin θ,
    y = X sin θ + Y cos θ.

  So the old coordinates (x, y) are the linear combinations of the new
  coordinates (X, Y) weighted by the new basis vectors. ∎

ANOTHER DERIVATION BY ROTATION MATRIX

  The rotation by angle θ counterclockwise is represented by the matrix

    R(θ) = [[cos θ, −sin θ],
            [sin θ,  cos θ]].

  A point with coordinates (X, Y) in the rotated frame, expressed in the old
  frame, is

    [x]   [cos θ, −sin θ] [X]
    [y] = [sin θ,  cos θ] [Y]

  i.e., x = X cos θ − Y sin θ, y = X sin θ + Y cos θ. ∎

GEOMETRIC INTERPRETATION

  The rotation formulas say: the old coordinate vector (x, y) is obtained from
  the new coordinate vector (X, Y) by applying the rotation matrix R(θ). This
  is because the new frame is the old frame rotated by θ, so the new frame's
  basis vectors are the old frame's basis vectors rotated by θ.

  Equivalently, a point fixed in space has new coordinates (X, Y) obtained by
  applying the INVERSE rotation matrix R(−θ) to the old coordinates (x, y).
  That is the "inverse rotation formula" (Section 5).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. UNDERSTANDING THE ROTATION FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose a physical point P has:

  - new coordinates (X, Y) in the rotated frame;
  - old coordinates (x, y) in the original frame.

The rotation formulas give (x, y) in terms of (X, Y):

  x = X cos θ − Y sin θ,
  y = X sin θ + Y cos θ.

THE KEY IDEA THE POINT DOES NOT MOVE

  The point P stays at the SAME physical location in space. Only the coordinate
  frame has rotated. Therefore, the point's coordinates change the same
  physical point has different coordinate triples (x, y) and (X, Y) in the two
  frames.

  This is the opposite of "rotating a point" (Section 13), where the frame
  stays fixed and the point moves. In rotation of axes, the frame moves and
  the point stays still. The formulas look similar but the interpretation is
  different.

A SMALL EXAMPLE

  Consider the point P = (0, 1) in the OLD frame on the positive y-axis.
  Rotate the axes counterclockwise by θ = 90°. The new X-axis points along
  the old positive y-axis, and the new Y-axis points along the old negative
  x-axis. In the new frame, P = (0, 1) is on the new X-axis at distance 1, so
  its new coordinates are (X, Y) = (1, 0).

  Check via the rotation formula: x = X cos 90° − Y sin 90° = 0 − Y = −Y = 0
  → Y = 0 ✓ (well, x = 0 must equal −Y, giving Y = 0), and y = X sin 90° + Y
  cos 90° = X + 0 = X = 1. ✓ So (X, Y) = (1, 0) in the new frame. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. INVERSE ROTATION FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The rotation formulas express the old coordinates (x, y) in terms of the new
coordinates (X, Y). Often, however, we need to convert the OTHER way from
old coordinates (x, y) to new coordinates (X, Y). The inverse formulas are:

  X = x cos θ + y sin θ,
  Y = −x sin θ + y cos θ.

These undo the rotation.

DERIVATION FROM THE INVERSE MATRIX

  The rotation matrix R(θ) has inverse R(−θ) = R(θ)ᵀ (the transpose), because
  rotation matrices are orthogonal:

    R(θ)⁻¹ = [[cos θ, sin θ],
              [−sin θ, cos θ]].

  Applying R(θ)⁻¹ to the old coordinates (x, y) gives the new coordinates
  (X, Y):

    [X]   [cos θ,  sin θ] [x]
    [Y] = [−sin θ, cos θ] [y]

  i.e., X = x cos θ + y sin θ, Y = −x sin θ + y cos θ. ∎

DIRECT VERIFICATION

  Starting from x = X cos θ − Y sin θ and y = X sin θ + Y cos θ, substitute
  into X = x cos θ + y sin θ:

    X = (X cos θ − Y sin θ) cos θ + (X sin θ + Y cos θ) sin θ
      = X cos² θ − Y sin θ cos θ + X sin² θ + Y sin θ cos θ
      = X(cos² θ + sin² θ)
      = X. ✓

  And substitute into Y = −x sin θ + y cos θ:

    Y = −(X cos θ − Y sin θ) sin θ + (X sin θ + Y cos θ) cos θ
      = −X sin θ cos θ + Y sin² θ + X sin θ cos θ + Y cos² θ
      = Y(sin² θ + cos² θ)
      = Y. ✓

  So the inverse formulas are verified.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE ROTATION MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rotation can be written compactly using a 2×2 matrix. The transformation is:

  [x]   [cos θ  −sin θ] [X]
  [y] = [sin θ   cos θ] [Y]

The matrix

  R(θ) = [[cos θ,  −sin θ],
          [sin θ,   cos θ]]

is called a ROTATION MATRIX.

KEY PROPERTIES OF THE ROTATION MATRIX

  - DETERMINANT: det R(θ) = cos² θ + sin² θ = 1. This means the rotation
    preserves area (it's an area-preserving transformation).
  - ORTHOGONALITY: R(θ)ᵀ R(θ) = R(θ) R(θ)ᵀ = I. The transpose is the inverse:
    R(θ)⁻¹ = R(−θ) = R(θ)ᵀ.
  - COLUMNS: the columns of R(θ) are the unit vectors (cos θ, sin θ) and
    (−sin θ, cos θ), which are the new basis vectors expressed in the old
    frame. This is why the matrix encodes the frame rotation.
  - COMPOSITION: R(α) R(β) = R(α + β). Rotations compose additively.
  - PERIODICITY: R(θ + 2π) = R(θ). The rotation matrix is 2π-periodic in θ.
  - REFLECTION: det R = −1 would be a reflection, not a rotation. The +1
    determinant is the defining property of rotations (as opposed to
    reflections).

APPLICATIONS OF THE ROTATION MATRIX

Rotation matrices are widely used in:

  - linear algebra (as orthogonal matrices),
  - computer graphics (rotating images, sprites, 3D models),
  - game development (player direction, camera orientation),
  - robotics (arm movement, joint orientation, kinematics),
  - engineering (structural analysis, mechanical systems, coordinate
    transformations),
  - physics (rotating reference frames, angular momentum, orbital mechanics),
  - computer vision (aligning coordinate frames between images),
  - satellite navigation (transforming between body-fixed and inertial frames).

INVARIANCE UNDER ROTATION

The transformation's key invariant is the determinant, and the type of conic
(e.g. ellipse vs hyperbola vs parabola) is determined by a rotation-invariant
quantity the discriminant B² − 4AC (Section 17). This is why rotation does
not change the conic type.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE xy-TERM AND THE GENERAL SECOND-DEGREE EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the general second-degree equation:

  Ax² + Bxy + Cy² + Dx + Ey + F = 0

The term Bxy is called the MIXED TERM or CROSS-PRODUCT TERM.

THE SIGNIFICANCE OF B

  - When B = 0: the quadratic part is Ax² + Cy², with no mixed term. The conic
    is ALIGNED with the coordinate axes (its axes of symmetry are horizontal
    and vertical). No rotation is needed.
  - When B ≠ 0: the quadratic part is Ax² + Bxy + Cy², with a mixed term. The
    conic is ROTATED relative to the coordinate axes (its axes of symmetry are
    tilted). A rotation can eliminate B.

THE GOAL

  By rotating the axes appropriately, we want to transform

    Ax² + Bxy + Cy²

  into

    A′X² + C′Y²

  with NO XY-term. (The linear terms Dx and Ey are also transformed, but the
  elimination of the xy-term is the main objective. The linear terms can be
  eliminated separately by translation after the rotation.)

WHY THE xy-TERM ARISES

  The quadratic part Ax² + Bxy + Cy² represents a geometric shape whose natural
  axes (the "principal axes") may not align with the ordinary x- and y-axes.
  The xy-term appears because we are viewing the conic using axes that are
  tilted relative to its natural orientation.

  In linear algebra terms, the quadratic form Ax² + Bxy + Cy² corresponds to
  the symmetric matrix [[A, B/2], [B/2, C]]. Its eigenvectors are the directions
  of the principal axes, and its eigenvalues are the coefficients A′ and C′
  after rotation to the eigenbasis. When the matrix is diagonal (B = 0), the
  conic is aligned. When it's not diagonal (B ≠ 0), a rotation to the eigenbasis
  diagonalizes it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. FINDING THE ANGLE OF ROTATION DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To eliminate the xy-term from Ax² + Bxy + Cy², substitute the rotation
formulas:

  x = X cos θ − Y sin θ,
  y = X sin θ + Y cos θ.

Let c = cos θ and s = sin θ. Compute the three quadratic terms:

  x² = X²c² − 2XYcs + Y²s²,
  y² = X²s² + 2XYsc + Y²c²,
  xy = (Xc − Ys)(Xs + Yc) = X²cs + XYc² − XYs² − Y²cs = X²cs + XY(c² − s²) − Y²cs.

Substitute into Ax² + Bxy + Cy²:

  X² coefficient: A c² + B cs + C s²   (= A′)
  XY coefficient: −2A cs + B(c² − s²) + 2C sc   (= B′)
  Y² coefficient: A s² − B cs + C c²   (= C′)

The XY coefficient B′ is:

  B′ = −2A cs + B(c² − s²) + 2C sc
     = (C − A)(2 sc) + B(c² − s²)
     = (C − A) sin 2θ + B cos 2θ.

The goal is B′ = 0:

  (C − A) sin 2θ + B cos 2θ = 0
  B cos 2θ = (A − C) sin 2θ

DIVIDING BY B cos 2θ (with the appropriate conditions) gives:

  tan 2θ = B / (A − C).

Equivalently:

  cot 2θ = (A − C) / B.

Both forms are standard. The angle θ that makes B′ = 0 (eliminates the xy-term)
is obtained by solving tan 2θ = B/(A − C) for 2θ and then halving.

THE AMBIGUITY OF THE ANGLE

  The equation tan 2θ = B/(A − C) has infinitely many solutions (because tan
  has period π): 2θ = arctan(B/(A − C)) + kπ, so θ = (1/2) arctan(B/(A − C))
  + kπ/2. The solutions differ by π/2 (90°). A rotation by θ + 90° swaps the
  roles of X and Y (it's the same physical conic with the axes relabeled),
  so either choice is acceptable. Usually one picks the solution with
  0 < θ < π/2 (a counterclockwise rotation by an acute angle), or whichever
  gives the conic's axes in the natural order.

A SECOND CAUTION SIGN OF B AND THE QUADRANT

  The formula tan 2θ = B/(A − C) determines 2θ only up to a multiple of π.
  When solving for 2θ, one must choose the branch that satisfies the actual
  sign condition B cos 2θ = (A − C) sin 2θ. Concretely, one takes

    cos 2θ = (A − C) / √((A − C)² + B²),
    sin 2θ = B / √((A − C)² + B²),

  (which satisfies both the tan relation and cos² 2θ + sin² 2θ = 1), and then
  takes half-angles for cos θ and sin θ (Section 9).

THE DERIVATION IS COMPLETE. The formula tan 2θ = B/(A − C) (or cot 2θ = (A − C)/B)
is the exact condition for eliminating the xy-term.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SPECIAL CASES OF THE ANGLE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CASE 1 A = C (symmetric quadratic part)

  If A = C, then the denominator in tan 2θ = B/(A − C) is ZERO. The equation
  becomes tan 2θ = ∞ (or cot 2θ = 0), so

    2θ = 90°   →   θ = 45°.

  Therefore, any equation of the form A x² + B xy + A y² = ... with B ≠ 0 is
  eliminated by rotating 45° (or −45°, which is the same conic with axes
  relabeled).

  Examples with A = C and B ≠ 0:
    3x² + 4xy + 3y² = 1   →   θ = 45°   →   5X² + Y² = 1   (ellipse)
    5x² + 6xy + 5y² = 16  →   θ = 45°   →   8X² + 2Y² = 16 (ellipse)
    x² + 2xy + y² = 1     →   θ = 45°   →   2X² = 1         (degenerate)
    x² + xy + y² = 4      →   θ = 45°   →   (3/2)X² + (1/2)Y² = 4 (ellipse)
    xy = 1                →   θ = 45°   →   X²/2 − Y²/2 = 1  (hyperbola)

  The 45° rotation is the "default" for symmetric quadratic forms.

CASE 2 B = 0 (no mixed term)

  If B = 0, there is no xy-term to eliminate. No rotation is needed (θ = 0 is
  a valid solution). The conic is already aligned.

  Note: if B = 0 and A = C, the conic is a circle-type (circle or degenerate
  ellipse); no rotation is needed.

CASE 3 A = C AND B = 0

  The quadratic part is A(x² + y²), which is a circle-type (if A ≠ 0) or
  degenerate. No rotation is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. ROTATION BY 45° THE SPECIAL FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When θ = 45°, cos 45° = √2/2 and sin 45° = √2/2, so the rotation formulas
simplify to:

  x = (X − Y)/√2 = (√2/2)(X − Y),
  y = (X + Y)/√2 = (√2/2)(X + Y).

Similarly, for θ = −45°, cos(−45°) = √2/2 and sin(−45°) = −√2/2:

  x = (√2/2)(X + Y),
  y = (√2/2)(−X + Y).

The 45° rotation formulas are especially useful when:

  - the quadratic part has A = C (so θ = 45° is the angle that eliminates
    the xy-term);
  - the equation has a symmetric structure (xy-term with equal x² and y²
    coefficients);
  - a "square" pattern like x² + 2xy + y² = (x + y)² suggests a 45° rotation
    to align with the (x + y) and (x − y) directions.

CHECKING THE 45° SUBSTITUTION

  For the equation x² + 2xy + y² = 1:

    x² + 2xy + y² = (x + y)².

    With x = (X − Y)/√2 and y = (X + Y)/√2:
      x + y = 2X/√2 = √2 X
      (x + y)² = 2X²
    → 2X² = 1
    → X² = 1/2.

  The xy-term is gone, and the equation is now simple.

  For xy = 1:
    xy = (X − Y)(X + Y)/2 = (X² − Y²)/2 = 1
    → X² − Y² = 2
    → X²/2 − Y²/2 = 1.

  The equation is now a hyperbola in standard form. The xy-term is gone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INVARIANTS AND THE EIGENVALUE SHORTCUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rotation preserves several quantities of the conic equation. These invariants
allow the new coefficients A′ and C′ to be computed WITHOUT explicitly
substituting the rotation formulas.

THE THREE INVARIANTS

  - TRACE:  A′ + C′ = A + C.
  - DISCRIMINANT (up to the −4 factor):  B′² − 4A′C′ = B² − 4AC.
    In particular, if B′ = 0 (after rotation), then −4A′C′ = B² − 4AC, i.e.
    A′C′ = (4AC − B²)/4 = AC − B²/4.
  - DETERMINANT (up to the 1/4 factor):
    A′C′ − B′²/4 = AC − B²/4.

Together, the trace and the product determine A′ and C′ (as the roots of a
quadratic equation), without any trigonometry.

THE EIGENVALUE FORMULA

  With B′ = 0, the two conditions

    A′ + C′ = A + C,
    A′C′ = AC − B²/4

  make A′ and C′ the roots of the quadratic equation

    t² − (A + C) t + (AC − B²/4) = 0.

  The roots are:

    A′, C′ = [(A + C) ± √((A − C)² + B²)] / 2.

  Equivalently:

    A′ = [(A + C) + D]/2,
    C′ = [(A + C) − D]/2,

  where D = √((A − C)² + B²) ≥ 0.

  These are the EIGENVALUES of the symmetric matrix [[A, B/2], [B/2, C]]. They
  are the semi-axis squared coefficients in the rotated frame.

THE HALF-ANGLE FORMULAS

  The angle θ can also be computed from the values

    cos 2θ = (A − C) / D,
    sin 2θ = B / D,

  with D = √((A − C)² + B²) (choosing the branch consistent with the sign of
  B and A − C, and with 2θ in the appropriate interval). Then

    cos θ = √((1 + cos 2θ)/2),
    sin θ = √((1 − cos 2θ)/2)

  (with the sign of sin θ matching the sign of sin 2θ if a counterclockwise
  rotation in (0, π/2) is desired; the sign convention can vary).

THE EIGENVALUE FORMULA IS A SHORTCUT

  Using the eigenvalue formula, you can compute A′ and C′ directly without
  computing cos θ and sin θ. Then B′ = 0 by construction, and the rotated
  equation is immediately

    A′ X² + C′ Y² + D′ X + E′ Y + F = 0.

  The linear coefficients D′ and E′ still require the rotation formulas
  (Section 12). But for pure quadratic-form problems (no linear terms), the
  eigenvalue formula is the fastest route.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE COMPLETE TRANSFORMATION ALL SIX COEFFICIENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When rotating the axes by angle θ (with c = cos θ, s = sin θ, cs = cos θ sin θ),
the general equation

  Ax² + Bxy + Cy² + Dx + Ey + F = 0

transforms to

  A′X² + B′XY + C′Y² + D′X + E′Y + F = 0

where:

  A′ = A c² + B cs + C s²
  B′ = B cos 2θ + (C − A) sin 2θ
  C′ = A s² − B cs + C c²
  D′ = D c + E s
  E′ = −D s + E c
  F′ = F.

The derivation uses the substitution x = Xc − Ys, y = Xs + Yc into every term.
The linear terms give D(Xc − Ys) + E(Xs + Yc) = X(Dc + Es) + Y(−Ds + Ec),
so D′ = Dc + Es and E′ = −Ds + Ec. The constant term F is unchanged.

ELIMINATING THE XY-TERM

Choose θ such that B′ = 0, i.e., tan 2θ = B/(A − C). After this rotation:

  A′X² + C′Y² + D′X + E′Y + F = 0

with no XY-term. Then complete the square in X and Y to bring to standard form:

  A′(X + D′/(2A′))² + C′(Y + E′/(2C′))² = −F + D′²/(4A′) + E′²/(4C′).

This may be further translated by setting X′ = X + D′/(2A′), Y′ = Y + E′/(2C′)
to eliminate the linear terms entirely (shifting the center or vertex of the
conic to the new origin).

CENTER OF THE CONIC (when it has one)

  In the rotated frame, before translation, the center is at

    (X, Y) = (−D′/(2A′), −E′/(2C′))      (for an ellipse or hyperbola,
                                            where A′, C′ ≠ 0).

  In the original frame, the center is at

    (x, y) = (Xc − Ys, Xs + Yc)          with X, Y as above.

  For a parabola (A′ = 0 or C′ = 0 after rotation), the vertex is the
  appropriate point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ROTATING A POINT VS. ROTATING THE AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

These two transformations are related but different.

ROTATING A POINT (frame fixed, point moves)

  Rotate the point P counterclockwise by angle θ around the origin:

    x′ = x cos θ − y sin θ,
    y′ = x sin θ + y cos θ

  where (x, y) is the old position and (x′, y′) is the new position. The
  coordinate axes remain the same.

ROTATING THE AXES (frame moves, point fixed)

  Rotate the axes counterclockwise by angle θ around the origin:

    x = X cos θ − Y sin θ,
    y = X sin θ + Y cos θ

  where (x, y) are the coordinates in the OLD frame, and (X, Y) are the
  coordinates in the NEW frame, of the SAME physical point. The point has not
  moved.

KEY RELATIONSHIP

  Rotating the axes by +θ counterclockwise is equivalent to rotating the point
  by −θ (clockwise) in the fixed frame. The transformations are inverses of
  each other.

  More precisely:

    - Rotating the point by +θ: point moves counterclockwise; the new
      coordinates of the point are given by R(θ) applied to the old
      coordinates.
    - Rotating the axes by +θ counterclockwise: the frame moves
      counterclockwise; the point's new coordinates (X, Y) in the rotated
      frame are given by R(−θ) = R(θ)ᵀ applied to the old coordinates (x, y).

  In formulas:

    Point rotation:     [x′; y′] = R(θ) [x; y]
    Axes rotation:      [X; Y]  = R(−θ) [x; y]   (inverse rotation)

  The rotation formulas given in Section 3 are the "forward" formulas for
  axes rotation: they express the OLD coordinates (x, y) in terms of the NEW
  coordinates (X, Y), which is the reverse of the inverse-rotation perspective
  above.

  Both interpretations are useful; the difference matters for clarity of
  derivations and for cross-checking results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. GENERAL PROCESS FOR ROTATING AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When solving a rotated conic problem, follow these steps.

STEP 1 WRITE THE EQUATION

  Put the equation in the general second-degree form:

    Ax² + Bxy + Cy² + Dx + Ey + F = 0.

STEP 2 IDENTIFY A, B, C (AND D, E, F)

  For example, for 5x² + 6xy + 5y² = 16:
    A = 5, B = 6, C = 5, D = 0, E = 0, F = −16.

STEP 3 CHECK WHETHER B = 0

  If B = 0, there is no xy-term; no rotation is needed. Proceed to completing
  the square directly (if needed for translation).

STEP 4 FIND THE ROTATION ANGLE

  Use tan 2θ = B/(A − C) (or cot 2θ = (A − C)/B). If A = C, then 2θ = 90°
  and θ = 45°.

STEP 5 COMPUTE THE NEW COEFFICIENTS

  - Use the eigenvalue formula for A′, C′:
      A′ = [(A + C) + √((A − C)² + B²)]/2,
      C′ = [(A + C) − √((A − C)² + B²)]/2,
      B′ = 0.
  - Or substitute cos θ, sin θ into the full transformation formulas for
    A′, B′, C′, D′, E′ (and F′ = F).

STEP 6 WRITE THE ROTATED EQUATION

  A′X² + C′Y² + D′X + E′Y + F = 0.

STEP 7 COMPLETE THE SQUARE (IF NEEDED)

  Complete the square in X and Y to bring the equation to standard form
  (for the conic, with its center or vertex possibly shifted).

STEP 8 IDENTIFY THE CONIC

  The simplified equation (after rotation and possibly translation) reveals
  the conic type:
    A′, C′ same sign → ellipse (or circle if A′ = C′);
    A′ = 0 or C′ = 0 → parabola;
    A′, C′ opposite signs → hyperbola.

STEP 9 COMPUTE CONIC FEATURES

  The center, vertices, foci, axes, asymptotes are computed from the
  rotated (and possibly translated) standard form, then transformed back
  to the original coordinates if needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE ELLIPSE (A = C, θ = 45°)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider 3x² + 4xy + 3y² = 1.

STEP 1 General form: 3x² + 4xy + 3y² − 1 = 0.

STEP 2 A = 3, B = 4, C = 3, D = 0, E = 0, F = −1.

STEP 3 B = 4 ≠ 0, so rotation is needed.

STEP 4 tan 2θ = 4/(3 − 3) = ∞, so 2θ = 90°, θ = 45°.

STEP 5 Compute A′ and C′:

  Eigenvalue formula: (A+C) = 6, (A−C)² + B² = 0 + 16 = 16, √ = 4.
    A′ = (6 + 4)/2 = 5,
    C′ = (6 − 4)/2 = 1,
    B′ = 0.

  Or directly with θ = 45° (c = s = √2/2):
    A′ = 3(1/2) + 4(1/2) + 3(1/2) = 1.5 + 2 + 1.5 = 5,
    C′ = 3(1/2) − 4(1/2) + 3(1/2) = 1.5 − 2 + 1.5 = 1.

STEP 6 Rotated equation: 5X² + Y² = 1 (since F = −1, equation is
  5X² + Y² − 1 = 0).

STEP 7 Complete the square: no linear terms, so already standard.

STEP 8 Conic: ellipse (both coefficients positive). Semi-major axis along
  Y: b = 1 (from Y²/1 = 1 coefficient is 1), semi-minor axis along X:
  a = 1/√5 ≈ 0.447. Actually, the standard form 5X² + Y² = 1 gives
  X²/(1/5) + Y²/1 = 1: semi-axes √(1/5) along X and 1 along Y.

STEP 9 Center at origin in rotated frame; in original frame, center at
  origin. The major axis is along the Y-axis of the rotated frame (which
  points in direction θ + 90° = 135° in original coordinates).

  Summary: ellipse centered at the origin, semi-major axis 1 along 135°,
  semi-minor axis 1/√5 ≈ 0.447 along 45°.

Check discriminant: B² − 4AC = 16 − 36 = −20 < 0 → ellipse ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE ELLIPSE (A = C, θ = 45°, larger semi-axes)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider 5x² + 6xy + 5y² = 16.

STEP 1–2 A = 5, B = 6, C = 5, D = E = 0, F = −16.

STEP 3 B = 6 ≠ 0.

STEP 4 tan 2θ = 6/(5 − 5) = ∞ → 2θ = 90° → θ = 45°.

STEP 5 Eigenvalue formula: (A+C) = 10, √((A−C)² + B²) = √(0 + 36) = 6.
  A′ = (10 + 6)/2 = 8, C′ = (10 − 6)/2 = 2.

  Direct check: A′ = 5(1/2) + 6(1/2) + 5(1/2) = 2.5 + 3 + 2.5 = 8.
  C′ = 5(1/2) − 6(1/2) + 5(1/2) = 2.5 − 3 + 2.5 = 2. ✓

STEP 6 Rotated equation: 8X² + 2Y² = 16.

STEP 7 Divide by 16: X²/2 + Y²/8 = 1.

STEP 8 Ellipse; semi-major axis √8 = 2√2 along Y (at 135° in original
  frame), semi-minor axis √2 along X (at 45°).

STEP 9 Center at origin.

Check discriminant: 36 − 100 = −64 < 0 → ellipse ✓.
Check trace: 5 + 5 = 10 = 8 + 2 ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE DEGENERATE CONIC (θ = 45°)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider x² + 2xy + y² = 1.

STEP 2 A = 1, B = 2, C = 1.

STEP 4 tan 2θ = 2/(1 − 1) = ∞ → 2θ = 90° → θ = 45°.

STEP 5 Eigenvalue formula: A+C = 2, √((A−C)² + B²) = √(0 + 4) = 2.
  A′ = (2 + 2)/2 = 2, C′ = (2 − 2)/2 = 0.

  Direct check: A′ = 1(1/2) + 2(1/2) + 1(1/2) = 0.5 + 1 + 0.5 = 2,
  C′ = 1(1/2) − 2(1/2) + 1(1/2) = 0.5 − 1 + 0.5 = 0. ✓

STEP 6 Rotated equation: 2X² + 0·Y² = 1 → 2X² = 1 → X² = 1/2.

STEP 7 X² = 1/2 → X = ±1/√2 = ±√2/2, two parallel vertical lines in the
  rotated frame.

  Equivalently, the original equation is (x + y)² = 1 → x + y = ±1, two
  parallel lines x + y = 1 and x + y = −1. ✓

Note: this is a DEGENERATE conic the "ellipse" has collapsed to two parallel
lines. The discriminant is B² − 4AC = 4 − 4 = 0 (parabola-type). ✓ The C′ = 0
reflects the degeneracy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE HYPERBOLA (θ = −45°)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider x² − 4xy + y² = 1.

STEP 2 A = 1, B = −4, C = 1.

STEP 4 tan 2θ = −4/(1 − 1) = −∞ → 2θ = −90° (or +90°, the choice is
  equivalent up to swapping X and Y) → θ = −45°.

STEP 5 Eigenvalue formula: A+C = 2, √((A−C)² + B²) = √(0 + 16) = 4.
  A′ = (2 + 4)/2 = 3, C′ = (2 − 4)/2 = −1.

  Direct check with θ = −45° (c = √2/2, s = −√2/2, cs = −1/2):
    A′ = 1(1/2) + (−4)(−1/2) + 1(1/2) = 0.5 + 2 + 0.5 = 3,
    C′ = 1(1/2) − (−4)(−1/2) + 1(1/2) = 0.5 − 2 + 0.5 = −1. ✓

STEP 6 Rotated equation: 3X² − Y² = 1.

STEP 7 Standard form: X²/(1/3) − Y²/1 = 1.

STEP 8 Hyperbola. Transverse axis along X (semi-transverse a = 1/√3 ≈
  0.577), conjugate axis along Y (semi-conjugate b = 1). Asymptotes
  Y = ±√3 X (in the rotated frame), or in the original frame: the
  asymptotes are the lines at −45° ± arctan(√3) = −45° ± 60°, i.e., at
  15° and −105°... or more simply: the asymptotes pass through the origin
  and are the lines of the hyperbola's standard form Y = ±√3 X, which
  in original coordinates are y = tan(angles) x. Let me compute: the
  X-axis in original coordinates is at −45°. The asymptote directions
  are −45° + arctan(√3) = −45° + 60° = 15° and −45° − 60° = −105° (same
  as 75°). So the asymptotes are the lines through the origin at 15°
  and 75°.

  Check: X²/(1/3) − Y²/1 = 1 with X = (x + y)/√2 (from θ = −45°, x = Xc − Ys
  = (√2/2)X + (√2/2)Y, y = (√2/2)X − (√2/2)Y, so X = (x + y)/√2, Y = (x −
  y)/√2). The standard form gives (x + y)²/(2/3) − (x − y)²/2 = 1, i.e.,
  3(x + y)²/2 − (x − y)²/2 = 1, i.e., 3(x + y)² − (x − y)² = 2, which expands
  to 3x² + 6xy + 3y² − (x² − 2xy + y²) = 2, i.e., 2x² + 8xy + 2y² = 2,
  i.e., x² + 4xy + y² = 1. Wait, that's not the same as x² − 4xy + y² = 1.

  Hmm, let me redo the back-substitution carefully.

  With θ = −45°:
    x = X cos(−45°) − Y sin(−45°) = X(√2/2) + Y(√2/2) = (X + Y)/√2,
    y = X sin(−45°) + Y cos(−45°) = X(−√2/2) + Y(√2/2) = (−X + Y)/√2.

  So X + Y = √2 x, i.e., ... solving for X, Y in terms of x, y:
    x + y = (X + Y)/√2 + (−X + Y)/√2 = 2Y/√2 = √2 Y → Y = (x + y)/√2.
    x − y = (X + Y)/√2 − (−X + Y)/√2 = 2X/√2 = √2 X → X = (x − y)/√2.

  So X = (x − y)/√2, Y = (x + y)/√2. (This is the inverse-rotation with
  θ = −45°: X = x cos(−45°) + y sin(−45°) = x(√2/2) − y(√2/2) = (x − y)/√2,
  Y = −x sin(−45°) + y cos(−45°) = x(√2/2) + y(√2/2) = (x + y)/√2. ✓)

  Now substitute into 3X² − Y² = 1:
    3(x − y)²/2 − (x + y)²/2 = 1
    [3(x² − 2xy + y²) − (x² + 2xy + y²)]/2 = 1
    [3x² − 6xy + 3y² − x² − 2xy − y²]/2 = 1
    [2x² − 8xy + 2y²]/2 = 1
    x² − 4xy + y² = 1. ✓

  Good, matches the original equation.

STEP 9 Hyperbola centered at origin with transverse axis along direction
  θ = −45° (the X-axis of the rotated frame) actually wait, the transverse
  axis of 3X² − Y² = 1 is along X. X in original coordinates is the
  direction (cos(−45°), sin(−45°)) = (√2/2, −√2/2), i.e., the line at −45°.
  So the transverse axis is along y = −x. ✓

Check discriminant: B² − 4AC = 16 − 4 = 12 > 0 → hyperbola ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE NON-45° ROTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider 2x² + 4xy + 5y² = 1.

STEP 2 A = 2, B = 4, C = 5.

STEP 4 tan 2θ = 4/(2 − 5) = 4/(−3) = −4/3.

  So 2θ = arctan(−4/3) ≈ −53.13° (or 2θ = 126.87° if we shift by π; both
  are valid, and give θ ≈ −26.565° or θ ≈ 63.435° the two differ by 90°).

STEP 5 Eigenvalue formula: A+C = 7, √((A−C)² + B²) = √(9 + 16) = 5.
  A′ = (7 + 5)/2 = 6, C′ = (7 − 5)/2 = 1.

  Direct check with θ ≈ −26.565°: cos θ = 2/√5, sin θ = −1/√5.
    c² = 4/5, s² = 1/5, cs = −2/5.
    A′ = 2(4/5) + 4(−2/5) + 5(1/5) = 8/5 − 8/5 + 5/5 = 5/5 = 1.
    C′ = 2(1/5) − 4(−2/5) + 5(4/5) = 2/5 + 8/5 + 20/5 = 30/5 = 6.

  So with θ ≈ −26.565°, we get A′ = 1 and C′ = 6 (opposite order from the
  eigenvalue formula's larger-first labeling). Both are correct: they describe
  the same physical ellipse with the axes relabeled.

  Alternatively, with θ ≈ 63.435° (cos θ = 1/√5, sin θ = 2/√5):
    A′ = 2(1/5) + 4(2/5) + 5(4/5) = 2/5 + 8/5 + 20/5 = 6,
    C′ = 2(4/5) − 4(2/5) + 5(1/5) = 8/5 − 8/5 + 5/5 = 1.
  So the labeling depends on the sign of θ: θ ≈ 63.435° gives A′ = 6, C′ = 1
  (matching the eigenvalue formula's larger-first order).

STEP 6 Rotated equation (using θ ≈ 63.435° with A′ = 6, C′ = 1):
  6X² + Y² = 1.

STEP 7 Standard form: X²/(1/6) + Y²/1 = 1. Ellipse with semi-axes 1/√6
  ≈ 0.408 along X (at 63.435°) and 1 along Y (at 153.435°).

Check discriminant: B² − 4AC = 16 − 40 = −24 < 0 → ellipse ✓.
Check trace: 2 + 5 = 7 = 6 + 1 ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE ROTATED PARABOLA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider x² + 2xy + y² − 4x = 0 (i.e., (x + y)² = 4x).

STEP 2 A = 1, B = 2, C = 1, D = −4, E = 0, F = 0.

STEP 4 tan 2θ = 2/(1 − 1) = ∞ → θ = 45°.

STEP 5 Eigenvalue formula: A+C = 2, √(0 + 4) = 2.
  A′ = (2 + 2)/2 = 2, C′ = (2 − 2)/2 = 0.

  Direct check with θ = 45° (c = s = √2/2):
    A′ = 1(1/2) + 2(1/2) + 1(1/2) = 2,
    C′ = 1(1/2) − 2(1/2) + 1(1/2) = 0. ✓

  Also compute D′ and E′:
    D′ = D c + E s = (−4)(√2/2) + 0 = −2√2,
    E′ = −D s + E c = −(−4)(√2/2) + 0 = 2√2.

STEP 6 Rotated equation: 2X² + 0·Y² − 2√2 X + 2√2 Y + 0 = 0.
  Simplifying: 2X² − 2√2 X + 2√2 Y = 0 → 2√2 Y = −2X² + 2√2 X →
  Y = −X²/√2 + X.

STEP 7 Complete the square: Y = −(X² − √2 X)/√2 = −((X − √2/2)² − 1/2)/√2
  = −(X − √2/2)²/√2 + 1/(2√2) = −(1/√2)(X − √2/2)² + √2/4.
  So Y − √2/4 = −(1/√2)(X − √2/2)², or (X − √2/2)² = −√2 (Y − √2/4).

STEP 8 Parabola in the rotated frame: vertex (√2/2, √2/4), 4p = −√2 → p =
  −√2/4, opens down in the rotated frame.

  In original coordinates, the vertex is at (X cos 45° − Y sin 45°, X sin 45°
  + Y cos 45°) with X = √2/2, Y = √2/4:
    x = (√2/2)(√2/2) − (√2/4)(√2/2) = 1/2 − 1/4 = 1/4,
    y = (√2/2)(√2/2) + (√2/4)(√2/2) = 1/2 + 1/4 = 3/4.
  So the vertex is at (1/4, 3/4) in original coordinates.

Check discriminant: B² − 4AC = 4 − 4 = 0 → parabola-type ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. ROTATION COMBINED WITH TRANSLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sometimes an equation needs BOTH rotation AND translation to reach standard
form. The general procedure is:

STEP 1 Rotate to eliminate the xy-term. This produces

  A′X² + C′Y² + D′X + E′Y + F = 0.

STEP 2 Translate (complete the square) to eliminate the linear terms
  D′X and E′Y. This centers the conic at a new origin.

  A′(X + D′/(2A′))² + C′(Y + E′/(2C′))² = −F + D′²/(4A′) + E′²/(4C′).

STEP 3 Shift the origin to (X₀, Y₀) = (−D′/(2A′), −E′/(2C′)) (the conic's
  center in the rotated frame). Let X′ = X + D′/(2A′) and Y′ = Y + E′/(2C′).
  Then

  A′X′² + C′Y′² = constant,

  which is standard form for an ellipse or hyperbola.

EXAMPLE A translated and rotated ellipse

  Consider x² + 2xy + y² − 2x + 2y + 1 = 0.

  STEP 1 Rotation by 45° (A = C = 1): A′ = 2, C′ = 0, B′ = 0.
    D′ = D c + E s = (−2)(√2/2) + (2)(√2/2) = 0,
    E′ = −D s + E c = −(−2)(√2/2) + (2)(√2/2) = 2√2.
    F′ = 1.
    Rotated equation: 2X² + 0·Y² + 0·X + 2√2 Y + 1 = 0,
    i.e., 2X² + 2√2 Y + 1 = 0.

  STEP 2 The equation is a parabola (C′ = 0). Solve for Y:
    2√2 Y = −2X² − 1 → Y = −X²/√2 − 1/(2√2)
    = −(X² + 1/2)/√2.

  Standard form: Y = −(1/√2)(X² + 1/2). This is a parabola in the rotated
  frame, vertex at (0, −1/(2√2)) in the rotated frame.

  The discriminant B² − 4AC = 4 − 4 = 0 → parabola ✓.

A EXAMPLE OF A ROTATED + TRANSLATED ELLIPSE

  Consider 5x² + 6xy + 5y² − 4x + 4y − 4 = 0.

  STEP 1 Rotate by 45° (A = C = 5):
    A′ = 8, C′ = 2, B′ = 0.
    D′ = (−4)(√2/2) + (4)(√2/2) = 0,
    E′ = −(−4)(√2/2) + (4)(√2/2) = 4√2.
    F′ = −4.
    Rotated equation: 8X² + 2Y² + 0·X + 4√2 Y − 4 = 0.

  STEP 2 Complete the square in Y:
    8X² + 2(Y² + 2√2 Y) = 4
    8X² + 2(Y + √2)² − 2(2) = 4
    8X² + 2(Y + √2)² = 8
    X²/1 + (Y + √2)²/4 = 1.

  Standard form: X²/1 + (Y + √2)²/4 = 1. Ellipse centered at (X, Y) = (0, −√2)
  in the rotated frame, semi-axes 1 along X and 2 along Y.

  In original coordinates, the center is at X = 0, Y = −√2:
    x = 0 · cos 45° − (−√2) · sin 45° = √2 · √2/2 = 1,
    y = 0 · sin 45° + (−√2) · cos 45° = −√2 · √2/2 = −1.
  So the center is at (1, −1) in original coordinates. ✓

  Check discriminant: B² − 4AC = 36 − 100 = −64 < 0 → ellipse ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. ROTATION AND CONIC CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For the general second-degree equation

  Ax² + Bxy + Cy² + Dx + Ey + F = 0,

the discriminant

  Δ = B² − 4AC

classifies the conic type (for nondegenerate conics):

  CONDITION         CONIC TYPE
  ────────────────  ──────────────────────
  Δ < 0             Ellipse-type (includes circle)
  Δ = 0             Parabola-type (possibly degenerate)
  Δ > 0             Hyperbola-type (possibly degenerate)

THE ROTATION INVARIANCE OF THE DISCRIMINANT

  The discriminant Δ is INVARIANT under rotation. This is a key fact:

    B′² − 4A′C′ = B² − 4AC

  for ANY rotation angle θ. Therefore, rotating the axes does not change the
  conic type:

  - A rotated ellipse is still an ellipse.
  - A rotated parabola is still a parabola.
  - A rotated hyperbola is still a hyperbola.
  - A rotated circle is still a circle.

  The conic type is a geometric property, not a coordinate-dependent one.

PROOF SKETCH (via the quadratic-form matrix)

  The quadratic part Ax² + Bxy + Cy² corresponds to the symmetric matrix

    M = [[A, B/2], [B/2, C]],

  with determinant det M = AC − B²/4 and trace tr M = A + C. Under a rotation,
  M transforms to RᵀMR (or RMRᵀ), which is similar to M (in the orthogonal-
  matrix sense). Similar matrices have the same eigenvalues and therefore the
  same trace and determinant. The discriminant B² − 4AC = −4·det M + (trace
  terms cancel) more precisely, Δ = B² − 4AC = (A+C)² − 4(AC − B²/4) =
  tr(M)² − 4 det M, which is a function of the invariants. Hence Δ is
  rotation-invariant. ∎

IMPLICATION FOR CLASSIFICATION

  - Compute Δ = B² − 4AC from the ORIGINAL equation. This tells you the conic
    type without needing to rotate.
  - Rotate only to simplify the equation (to compute the actual axes,
    eccentricity, foci, etc.).

THE CLASSIFICATION TABLE (review)

  CIRCLE:      A = C, B = 0, A ≠ 0. (Special case of ellipse with e = 0.)
  ELLIPSE:     A, C same sign, A ≠ C, B = 0.
  PARABOLA:    A = 0 or C = 0, B = 0; or Δ = 0 (general).
  HYPERBOLA:   A, C opposite signs, B = 0; or Δ > 0 (general).

  The full classification uses Δ = B² − 4AC regardless of B. When B = 0, the
  simpler sign rules on A and C apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. WHY DOES ROTATION ELIMINATE THE xy-TERM?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The quadratic part Ax² + Bxy + Cy² represents a geometric shape whose natural
axes (the "principal axes") may not align with the ordinary x- and y-axes.
The xy-term appears because we are viewing the conic using axes that are
tilted relative to its natural orientation.

By rotating the axes to align with the conic's natural axes, the xy-term
disappears. The quadratic part becomes purely in X² and Y²:

  Ax² + Bxy + Cy²   →   A′X² + C′Y²

with no XY term.

A VISUAL ANALOGY

  Imagine a tilted picture frame. If you hold the frame at an angle, the
  picture's "vertical" edges appear tilted. If you rotate the frame until its
  edges are aligned with your own vertical and horizontal, the picture appears
  upright.

  In the same way, rotating the coordinate axes until they align with the
  conic's natural axes eliminates the "tilted" (mixed) term, leaving a clean
  equation in X² and Y².

ALGEBRAIC MECHANISM

  Under rotation, the quadratic part transforms as

  Ax² + Bxy + Cy²  =  A′X² + B′XY + C′Y²

  where

  B′ = B cos 2θ + (C − A) sin 2θ.

  By choosing θ to satisfy B cos 2θ + (C − A) sin 2θ = 0, i.e.,
  tan 2θ = B/(A − C), we kill B′ and eliminate the XY term.

  The rotation "diagonalizes" the quadratic form (in the linear-algebra sense),
  and the eigenvalues A′, C′ are the diagonal entries of the diagonalized
  form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. APPLICATIONS OF ROTATION OF AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rotation of axes is useful well beyond conic sections.

COMPUTER GRAPHICS

  - Rotating images, sprites, characters, 3D models, and other objects.
  - Camera rotation and view transformations.
  - Aligning coordinate frames between different rendering steps.
  - The rotation matrix R(θ) is the fundamental tool for all 2D and 3D
    rotations.

GAME DEVELOPMENT

  - Player direction and facing orientation.
  - Object orientation (rotation of a sprite or model around its center).
  - Camera rotation (first-person camera, orbit camera).
  - Collision detection in rotated frames.

ROBOTICS

  - Describing arm movement (forward and inverse kinematics).
  - Joint orientation (angle of each joint relative to the previous).
  - Object position and orientation (pose estimation).
  - Transformation between world frame, robot frame, and end-effector frame.

ENGINEERING

  - Structural analysis (transforming between local element coordinates and
    global coordinates).
  - Mechanical systems (describing rotations in mechanisms).
  - Coordinate transformations in metrology and surveying.
  - Signal processing (rotating complex numbers, Fourier transforms).

PHYSICS

  - Rotating reference frames (e.g., the rotating frame of a merry-go-round).
  - Angular momentum and rigid-body rotation.
  - Orbital mechanics (transforming between inertial and body-fixed frames).
  - Optics (reflection and rotation of polarization, ray-tracing).
  - Special relativity (Lorentz boosts use an analogous hyperbolic rotation).

ANALYTIC GEOMETRY AND CALCULUS

  - Removing the xy-term from conic equations (the main use in this topic).
  - Simplifying quadric surfaces in 3D (rotations around coordinate axes).
  - Identifying principal axes and eigenvalues of quadratic forms.
  - Finding the orientation of a conic (angle of the major axis relative to
    the coordinate axes).

NAVIGATION AND TRACKING

  - Satellite navigation (transforming between Earth-centered and local
    frames).
  - Radar tracking (converting between radar-fixed and world frames).
  - INS (inertial navigation systems).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. CONFUSING THE DIRECTION OF ROTATION.
     Rotation of axes by +θ (counterclockwise) uses x = X cos θ − Y sin θ,
     y = X sin θ + Y cos θ. Mixing the sign of θ gives the wrong equation.
     Be consistent: which frame is rotating, and in which direction.

  2. MIXING "ROTATING A POINT" WITH "ROTATING THE AXES".
     Rotating a point (frame fixed) and rotating the axes (point fixed) use
     the same-looking formulas but with opposite interpretations. Rotating
     the axes by +θ is equivalent to rotating the point by −θ in the fixed
     frame. Forgetting this gives wrong answers.

  3. USING THE WRONG SIGN IN THE ANGLE FORMULA.
     tan 2θ = B/(A − C) or cot 2θ = (A − C)/B. Reversing numerator and
     denominator, or flipping a sign, gives the wrong angle. Derive the
     formula from B′ = 0 (Section 8) to be sure.

  4. NOT CHECKING THE SPECIAL CASE A = C.
     When A = C, the angle formula tan 2θ = B/(A − C) has a zero denominator;
     the angle is 45° (not undefined, not zero). Handle this case explicitly.

  5. NOT USING THE EIGENVALUE FORMULA.
     For pure quadratic-form problems (no linear terms), the eigenvalue
     formula A′, C′ = [(A + C) ± √((A − C)² + B²)]/2 gives the rotated
     coefficients directly, avoiding trigonometry. Forgetting this shortcut
     makes the calculation unnecessarily long.

  6. FORGETTING THE LINEAR-TERM TRANSFORMATION.
     The linear coefficients also transform: D′ = D cos θ + E sin θ, E′ =
     −D sin θ + E cos θ. Neglecting this (only transforming A, B, C) gives
     wrong D′, E′ and thus wrong center/vertex positions.

  7. NOT COMPLETING THE SQUARE AFTER ROTATION.
     Rotation may leave linear terms D′X and E′Y. These must be eliminated by
     completing the square (translation) to bring the equation to standard
     form. Skipping this step gives an equation that is not in standard form.

  8. FORGETTING TO SHIFT THE CENTER BACK TO ORIGINAL COORDINATES.
     After rotation and translation, the conic's center is at (X₀, Y₀) in
     the rotated frame. To report the center in the original frame, apply the
     rotation formulas: (x, y) = (X₀ cos θ − Y₀ sin θ, X₀ sin θ + Y₀ cos θ).
     Skipping this gives the wrong center position.

  9. WRONG SIGN IN THE ROTATED COEFFICIENT C′.
     C′ = A s² − B cs + C c². The middle term is −B cs (with a MINUS sign).
     Getting the sign wrong gives the wrong C′ and wrong conic parameters.

  10. CONFUSING WHICH ANGLE IS θ AND WHICH IS 2θ.
      tan 2θ = B/(A − C) solves for 2θ. The rotation angle is θ = (1/2) ·
      arctan(B/(A − C)) plus the appropriate multiple of π/2. Halving the
      wrong quantity (e.g., using arctan(B/(A − C)) directly as θ) gives the
      wrong angle.

  11. ASSUMING θ = 45° ALWAYS.
      θ = 45° only when A = C (with B ≠ 0). If A ≠ C, the angle depends on
      B and A − C. Assuming 45° for all problems gives wrong results.

  12. IGNORING THE PERIODICITY OF THE ANGLE.
      tan 2θ = B/(A − C) has infinitely many solutions (differing by π/2 in
      θ). The choice of θ affects the labeling of the axes (which is A′ and
      which is C′), but not the conic itself. However, for computing the
      rotated equation's specific orientation (which axis is X, which is Y),
      the choice matters. Pick a consistent convention (usually θ in (0, π/2)
      for counterclockwise rotation).

  13. NOT VERIFYING B′ = 0.
      After computing θ, substitute into B′ = B cos 2θ + (C − A) sin 2θ to
      verify that B′ = 0. A nonzero B′ indicates an error in θ or in the
      formula.

  14. MISUSING THE DISCRIMINANT AFTER ROTATION.
      The discriminant Δ = B² − 4AC is rotation-invariant. Do not recompute it
      (it's the same); but do not confuse it with A′C′ or other quantities.
      The rotated equation has B′ = 0, so its discriminant is −4A′C′, not
      B² − 4AC (which is the invariant, equal to −4A′C′ only when B′ = 0).

  15. CONFUSING ROTATION WITH REFLECTION.
      A rotation matrix has determinant +1; a reflection has determinant −1.
      The formula x = X cos θ − Y sin θ, y = X sin θ + Y cos θ is a rotation
      (det = +1). If a reflection appears (e.g., from a sign error), the
      conic type (discriminant) might still match, but the orientation would
      be wrong.

  16. IGNORING DEGENERATE CASES.
      After rotation, the equation may factor (e.g., 2X² = 1 → two parallel
      lines) or have no real solutions (e.g., 2X² + 3Y² = −1). These are
      degenerate conics; the discriminant still classifies the type
      (parabola-type for parallel lines, ellipse-type for empty set), but the
      "conic" is degenerate.

  17. FORGETTING TO CHECK THAT A′ AND C′ ARE WELL-DEFINED.
      For some equations (A = C and B = 0), no rotation is needed (θ = 0).
      For A = C and B ≠ 0, θ = 45°. For A ≠ C and B = 0, no rotation needed
      (already aligned). For A ≠ C and B ≠ 0, tan 2θ = B/(A − C) is finite.
      Handling each case correctly is necessary.

  18. CONFUSING ROTATED STANDARD FORM WITH ORIGINAL FRAME.
      After rotation, the standard form 5X² + Y² = 1 applies in the ROTATED
      frame. To convert to the original frame, substitute X = (x + y)/√2 (for
      θ = −45°) or the appropriate inverse rotation. Reporting the rotated
      standard form as if it were in the original frame gives wrong
      descriptions of the conic.

  19. FORGETTING TO APPLY ROTATION TO THE CONIC'S FEATURES.
      The conic's center, vertices, foci, and axes must be computed in the
      rotated frame (where the standard form is simple) and then converted
      to the original frame via the rotation formulas. Skipping this final
      conversion leaves the features in the wrong frame.

  20. TREATING THE ANGLE AS UNIQUE WHEN IT ISN'T.
      The angle θ is determined up to a multiple of 90°. Rotating by θ or
      θ + 90° gives the same conic with the X and Y axes relabeled. Both are
      valid; the conic (as a geometric curve in the plane) is unaffected.

  21. FORGETTING THAT THE ORIGIN IS FIXED UNDER ROTATION.
      Rotation of axes moves the AXES but not the ORIGIN. The origin remains
      at (0, 0). Translation (shifting the origin) is a separate
      transformation (Section 21).

  22. MISUSING THE COTANGENT FORM OF THE ANGLE FORMULA.
      cot 2θ = (A − C)/B is equivalent to tan 2θ = B/(A − C). Using one when
      the other was intended, or reversing numerator/denominator, gives
      wrong angles.

  23. ASSUMING THE DISCRIMINANT CHANGE AFTER ROTATION.
      The discriminant Δ = B² − 4AC is rotation-invariant. Students sometimes
      think Δ changes to −4A′C′ after rotation which is numerically equal
      to B² − 4AC (since B′ = 0), but conceptually the invariant is Δ (not
      −4A′C′ as a separate quantity).

  24. MISAPPLYING ROTATION TO THE CONSTANT TERM F.
      The constant term F is invariant under rotation (F′ = F). The linear
      terms transform, the quadratic terms transform, but F doesn't change.
      Confusing F with D′ or E′ gives wrong equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the angle that eliminates the xy-term in 3x² + 4xy + 3y² = 1.
     Solution: A = C = 3, B = 4. A = C → θ = 45°.

  2. Transform 3x² + 4xy + 3y² = 1 using θ = 45°.
     Solution: A′ = 5, C′ = 1 → 5X² + Y² = 1.

  3. Find the angle that eliminates the xy-term in 5x² + 6xy + 5y² = 16.
     Solution: A = C = 5 → θ = 45°.

  4. Transform 5x² + 6xy + 5y² = 16 using θ = 45°.
     Solution: A′ = 8, C′ = 2 → 8X² + 2Y² = 16 → X²/2 + Y²/8 = 1.

  5. Find the angle for x² − 4xy + y² = 1.
     Solution: tan 2θ = −4/0 = −∞ → θ = −45°.

  6. Transform x² − 4xy + y² = 1 using θ = −45°.
     Solution: A′ = 3, C′ = −1 → 3X² − Y² = 1 (hyperbola).

  7. Find the angle for x² + 2xy + y² = 1.
     Solution: A = C = 1, B = 2 → θ = 45°.

  8. Transform x² + 2xy + y² = 1 using θ = 45°.
     Solution: A′ = 2, C′ = 0 → 2X² = 1 → X² = 1/2 (two parallel lines).

  9. Find the angle for 2x² + 4xy + 5y² = 1.
     Solution: tan 2θ = 4/(2 − 5) = 4/(−3) = −4/3. So 2θ = arctan(−4/3)
     + kπ ≈ −53.13° + kπ. Choose 2θ ≈ 126.87° (k = 1) → θ ≈ 63.435°.

  10. Transform 2x² + 4xy + 5y² = 1 using θ = 63.435°.
      Solution: Eigenvalue formula: A+C = 7, √(9 + 16) = 5, A′ = 6, C′ = 1
      → 6X² + Y² = 1.

  11. Classify 3x² + 4xy + 3y² = 1 using the discriminant.
      Solution: B² − 4AC = 16 − 36 = −20 < 0 → ellipse.

  12. Classify x² − 4xy + y² = 1 using the discriminant.
      Solution: B² − 4AC = 16 − 4 = 12 > 0 → hyperbola.

  13. Classify x² + 2xy + y² = 1 using the discriminant.
      Solution: B² − 4AC = 4 − 4 = 0 → parabola-type (degenerate: parallel
      lines).

  14. Classify xy = 1 using the discriminant.
      Solution: A = 0, B = 1, C = 0. B² − 4AC = 1 > 0 → hyperbola.

  15. Transform xy = 1 using θ = 45°.
      Solution: A′ = 1/2, C′ = −1/2 → X²/2 − Y²/2 = 1 → X² − Y² = 2
      (rectangular hyperbola).

  16. Find the angle for 7x² + 6√3 xy + 13y² = 16.
      Solution: tan 2θ = 6√3/(7 − 13) = 6√3/(−6) = −√3 → 2θ = −60° →
      θ = −30°.

  17. Transform 7x² + 6√3 xy + 13y² = 16 using θ = −30°.
      Solution: A+C = 20, √((−6)² + (6√3)²) = √(36 + 108) = √144 = 12.
      A′ = (20 + 12)/2 = 16, C′ = (20 − 12)/2 = 4.
      Rotated: 16X² + 4Y² = 16 → X² + Y²/4 = 1. (Note: with θ = −30° the
      direct calculation gives A′ = 4, C′ = 16; the eigenvalue formula's
      larger-first labeling corresponds to θ = 60°, which is the
      complementary angle. Both are correct.)

  18. Transform x² + 3xy + y² = 1 using θ = 45°.
      Solution: A+C = 2, √(0 + 9) = 3, A′ = (2+3)/2 = 5/2, C′ = (2−3)/2 = −1/2.
      Rotated: (5/2)X² − (1/2)Y² = 1 → X²/(2/5) − Y²/2 = 1 (hyperbola).

  19. Transform 2x² + 5xy + 2y² = 1 using θ = 45°.
      Solution: A+C = 4, √(0 + 25) = 5, A′ = (4+5)/2 = 9/2, C′ = (4−5)/2 =
      −1/2. Rotated: (9/2)X² − (1/2)Y² = 1 → X²/(2/9) − Y²/2 = 1 (hyperbola).

  20. Transform x² − 2xy + y² = 1 using θ = −45°.
      Solution: A+C = 2, √(0 + 4) = 2, A′ = 2, C′ = 0.
      Rotated: 2X² = 1 → X² = 1/2. (Same as x² + 2xy + y² = 1 with θ =
      45°; the two are related by reflection.)

  21. Find the angle for 3x² − 2xy + 3y² = 1.
      Solution: A = C = 3, B = −2 → θ = 45° (or −45°; same conic with
      relabeled axes; A = C forces 45°).

  22. Transform 3x² − 2xy + 3y² = 1 using θ = 45°.
      Solution: A+C = 6, √(0 + 4) = 2, A′ = 4, C′ = 2.
      Rotated: 4X² + 2Y² = 1 → X²/(1/4) + Y²/(1/2) = 1 (ellipse).

  23. Transform x² + xy + y² = 4 using θ = 45°.
      Solution: A+C = 2, √(0 + 1) = 1, A′ = 3/2, C′ = 1/2.
      Rotated: (3/2)X² + (1/2)Y² = 4 → X²/(8/3) + Y²/8 = 1 (ellipse).

  24. Transform 5x² − 8xy + 5y² = 1 using θ = 45°.
      Solution: A = C = 5, B = −8 → θ = 45°. Eigenvalues: A+C = 10, √(0 + 64)
      = 8. A′ = 9, C′ = 1. Rotated: 9X² + Y² = 1.

  25. Transform x² + 2√3 xy + 3y² = 1 using θ = 30°.
      Solution: A = 1, B = 2√3, C = 3. Note that x² + 2√3 xy + 3y² =
      (x + √3 y)², so this is degenerate. Eigenvalues: A+C = 4, √((1−3)² +
      (2√3)²) = √(4 + 12) = √16 = 4. A′ = 4, C′ = 0. Rotated: 4X² = 1 → X²
      = 1/4, i.e., X = ±1/2, two parallel lines. ✓
      (Check: with θ = 30°, cos θ = √3/2, sin θ = 1/2, and x = (√3/2)X −
      (1/2)Y, y = (1/2)X + (√3/2)Y; substituting and simplifying gives
      4X² = 1. ✓)

  26. Transform the conic x² + 4xy + 4y² − 16 = 0 using θ = arctan(2) (this
      is a degenerate parabola).
      Solution: Actually, A = 1, B = 4, C = 4 (so this is (x + 2y)² − 16 =
      0, i.e., x + 2y = ±4, two parallel lines). To find θ: tan 2θ = 4/(1 −
      4) = 4/(−3) = −4/3 → 2θ ≈ −53.13° → θ ≈ −26.565° (or the complementary
      angle θ ≈ 63.435°). Eigenvalues: A+C = 5, √((1−4)² + 16) = √(9 + 16)
      = 5, A′ = 5, C′ = 0. Rotated: 5X² − 16 = 0 → X² = 16/5 → X = ±4/√5,
      two parallel lines. ✓

  27. Transform 2x² + 4xy + 5y² − 4x + 8y − 1 = 0 using θ = 63.435°.
      Solution: A = 2, B = 4, C = 5, D = −4, E = 8, F = −1.
      θ ≈ 63.435°: cos θ ≈ 0.4472, sin θ ≈ 0.8944, cos 2θ ≈ −0.6, sin 2θ ≈
      0.8.
      A′ = 6, C′ = 1 (from eigenvalues).
      D′ = D cos θ + E sin θ = (−4)(0.4472) + 8(0.8944) ≈ −1.7889 + 7.1554 ≈
      5.3666.
      E′ = −D sin θ + E cos θ = 4(0.8944) + 8(0.4472) ≈ 3.5776 + 3.5776 ≈
      7.1552.
      Rotated: 6X² + Y² + 5.3666X + 7.1552Y − 1 = 0.
      (Complete the square and simplify to standard form; the conic is an
      ellipse.)

  28. Transform the conic x² + 4xy + y² − 2 = 0 using θ = −45°.
      Solution: A = 1, B = 4, C = 1, F = −2.
      A = C → θ = ±45°; take θ = −45° (to match the sign of B = +4, since
      for B > 0 the rotation is by −45° to eliminate xy or equivalently
      θ = 45° gives the same conic with X, Y swapped).
      Eigenvalues: A+C = 2, √(16) = 4. A′ = 3, C′ = −1 (for θ = −45°; the
      eigenvalue formula would say A′ = 3 first if larger-first ordering;
      direct calculation with θ = −45°: A′ = 1(1/2) + 4(−1/2) + 1(1/2) = 0.5
      − 2 + 0.5 = −1, C′ = 1(1/2) − 4(−1/2) + 1(1/2) = 0.5 + 2 + 0.5 = 3).
      So A′ = −1, C′ = 3 with θ = −45°. Rotated: −X² + 3Y² = 2 →
      3Y²/2 − X²/2 = 1 → Y²/(2/3) − X²/2 = 1. Hyperbola with transverse axis
      along Y (in rotated frame).

  29. Classify 4x² + 9y² + 12xy − 8 = 0 by discriminant.
      Solution: A = 4, B = 12, C = 9. B² − 4AC = 144 − 144 = 0 → parabola-type.
      In fact, 4x² + 12xy + 9y² = (2x + 3y)², so the equation is (2x + 3y)²
      = 8 → 2x + 3y = ±2√2, two parallel lines (degenerate parabola).

  30. Classify 3x² − 4xy + 3y² = 1 by discriminant.
      Solution: B² − 4AC = 16 − 36 = −20 < 0 → ellipse. (Rotation by 45°
      gives A′ = 5, C′ = 1 → 5X² + Y² = 1; check: A = 3, B = −4, C = 3 →
      tan 2θ = −4/0 = −∞ → θ = −45°; eigenvalues A+C = 6, √(0+16) = 4, A′ =
      5, C′ = 1. ✓)

  31. Find the rotation angle for 2x² − 4xy + 2y² = 1 and identify the conic.
      Solution: A = C = 2, B = −4 → θ = 45° (or −45°). Discriminant: 16 − 16
      = 0 → parabola-type. In fact 2x² − 4xy + 2y² = 2(x − y)², so 2(x − y)²
      = 1 → x − y = ±1/√2, two parallel lines. Degenerate parabola.

  32. Rotate the conic x² + 2xy + y² = 8x by θ = 45° and identify.
      Solution: A+C = 2, √(0 + 4) = 2, A′ = 2, C′ = 0.
      D′ = 0·(√2/2) + 0·(√2/2) = 0 (D = 0 in this equation wait, the
      equation is x² + 2xy + y² − 8x = 0, so D = −8, E = 0, F = 0).
      D′ = D cos 45° + E sin 45° = (−8)(√2/2) = −4√2.
      E′ = −D sin 45° + E cos 45° = −(−8)(√2/2) = 4√2.
      Rotated: 2X² + 0·Y² − 4√2 X + 4√2 Y = 0.
      Simplify: 2X² − 4√2 X + 4√2 Y = 0 → 4√2 Y = −2X² + 4√2 X →
      Y = −X²/(2√2) + X.
      Complete: Y = −(X² − 2√2 X)/(2√2) = −((X − √2)² − 2)/(2√2) =
      −(X − √2)²/(2√2) + 1/√2.
      Standard: (X − √2)² = −2√2 (Y − 1/√2). Parabola, vertex (√2, 1/√2) in
      rotated frame, opens down.

  33. Find the angle to eliminate xy for 2x² + Bxy + 2y² = 1 where B ≠ 0.
      Solution: A = C = 2 (regardless of B, as long as B ≠ 0), so θ = 45°.

  34. Rotate 4x² − 4xy + y² = 1 to eliminate xy.
      Solution: A = 4, B = −4, C = 1. tan 2θ = −4/(4 − 1) = −4/3. 2θ =
      arctan(−4/3) + kπ; take 2θ ≈ 126.87° → θ ≈ 63.435°.
      Check: A+C = 5, √((4−1)² + 16) = √(9 + 16) = 5, A′ = (5+5)/2 = 5,
      C′ = 0. Rotated: 5X² = 1 → X² = 1/5, two parallel lines (degenerate
      parabola). Alternatively, 4x² − 4xy + y² = (2x − y)², so (2x − y)² = 1
      → 2x − y = ±1. ✓

  35. Rotate the conic 3x² + 2√3 xy + y² = 4 and identify.
      Solution: A = 3, B = 2√3, C = 1. tan 2θ = 2√3/(3 − 1) = 2√3/2 = √3 →
      2θ = 60° → θ = 30°. Eigenvalues: A+C = 4, √((3−1)² + 12) = √(4 + 12) =
      √16 = 4, A′ = 4, C′ = 0. Rotated: 4X² = 4 → X² = 1 → X = ±1, two
      parallel lines. Degenerate parabola. (Check: 3x² + 2√3 xy + y² = (√3 x
      + y)², so (√3 x + y)² = 4 → √3 x + y = ±2. ✓)

  36. For 3x² + 4xy + 3y² = 1, find the discriminant and confirm the rotation
      preserves the conic type.
      Solution: Δ = B² − 4AC = 16 − 36 = −20 < 0 (ellipse). After rotation
      (θ = 45°), A′ = 5, C′ = 1, B′ = 0. Δ′ = B′² − 4A′C′ = 0 − 20 = −20.
      Same discriminant (−20), same conic type (ellipse). ✓

  37. For 5x² + 6xy + 5y² = 16, verify the trace and determinant are
      invariant.
      Solution: A + C = 5 + 5 = 10; A′ + C′ = 8 + 2 = 10. ✓ (trace
      invariant).
      det M = AC − B²/4 = 25 − 9 = 16; det M′ = A′C′ − B′²/4 = 8·2 − 0 =
      16. ✓ (determinant invariant).

  38. Find the angle θ that eliminates the xy-term in xy = 1.
      Solution: A = 0, B = 1, C = 0. A = C → θ = 45°.

  39. Transform xy = 1 using θ = 45°.
      Solution: A′ = 1/2, C′ = −1/2 → (1/2)X² − (1/2)Y² = 1 → X² − Y² = 2.
      Rectangular hyperbola (asymptotes perpendicular).

  40. Transform xy = −1 using θ = 45°.
      Solution: A′ = 1/2, C′ = −1/2 → (1/2)X² − (1/2)Y² = −1 →
      Y² − X² = 2 → Y²/2 − X²/2 = 1. Rectangular hyperbola (transverse
      axis along Y).

  41. Find the angle for 4x² + 2xy + 4y² = 1.
      Solution: A = C = 4 → θ = 45°.

  42. Transform 4x² + 2xy + 4y² = 1 using θ = 45°.
      Solution: A+C = 8, √(0 + 4) = 2, A′ = 5, C′ = 3.
      Rotated: 5X² + 3Y² = 1 → X²/(1/5) + Y²/(1/3) = 1 (ellipse).

  43. Find the angle for x² + 3xy + y² = 1.
      Solution: A = C = 1 → θ = 45°.

  44. Transform x² + 3xy + y² = 1 using θ = 45°.
      Solution: A+C = 2, √(0 + 9) = 3, A′ = 5/2, C′ = −1/2.
      Rotated: (5/2)X² − (1/2)Y² = 1 → hyperbola.

  45. Transform 3x² + 12xy + 12y² = 1 using the eigenvalues.
      Solution: A = 3, B = 12, C = 12. A+C = 15, √((3−12)² + 144) = √(81 +
      144) = √225 = 15. A′ = 15, C′ = 0. Rotated: 15X² = 1 → X² = 1/15.
      Degenerate (two parallel lines).

  46. Transform x² + 4xy + 4y² = 9 using the eigenvalues.
      Solution: A+C = 5, √((1−4)² + 16) = √(9 + 16) = 5. A′ = 5, C′ = 0.
      5X² = 9 → X² = 9/5 → X = ±3/√5. Two parallel lines (degenerate).

  47. A conic has discriminant Δ = 0 and is not degenerate. Identify its type.
      Solution: Δ = 0 → parabola-type; nondegenerate → parabola.

  48. For 2x² − 12xy + 18y² = 1, find the discriminant.
      Solution: A = 2, B = −12, C = 18. B² − 4AC = 144 − 144 = 0 →
      parabola-type. (Check: 2x² − 12xy + 18y² = 2(x − 3y)², so 2(x − 3y)² =
      1 → x − 3y = ±1/√2, two parallel lines. Degenerate.)

  49. A conic has B² − 4AC = −36 and B = 6. Classify it.
      Solution: Δ = −36 < 0 → ellipse-type. (Nondegenerate check: complete
      the square to confirm it's an ellipse, not a point or empty set.)

  50. A conic has B² − 4AC = 36 and B = 6. Classify it.
      Solution: Δ = 36 > 0 → hyperbola-type.

  51. Show that rotating by θ = 90° transforms Ax² + Bxy + Cy² into
      Cx² − Bxy + Ay²... wait, let's derive: θ = 90° → c = 0, s = 1.
      x = X·0 − Y·1 = −Y, y = X·1 + Y·0 = X.
      x² = Y², xy = −YX = −XY, y² = X².
      So Ax² + Bxy + Cy² = AY² + B(−XY) + CX² = CX² − BXY + AY².
      So A′ = C, B′ = −B, C′ = A. Note that the discriminant B′² − 4A′C′ =
      (−B)² − 4CA = B² − 4AC (unchanged ✓). And the conic type is unchanged.
      The quadratic part has swapped A and C and negated B.
      Solution: Yes, verified. Rotation by 90° swaps A and C and negates B;
      discriminant and conic type are preserved.

  52. Show that the rotation matrix R(θ) satisfies R(θ)ᵀ R(θ) = I.
      Solution: R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]].
      Rᵀ = [[cos θ, sin θ], [−sin θ, cos θ]].
      Rᵀ R = [[cos θ, sin θ], [−sin θ, cos θ]] · [[cos θ, −sin θ], [sin θ,
      cos θ]]
      = [[cos² θ + sin² θ, −cos θ sin θ + sin θ cos θ], [−sin θ cos θ +
      cos θ sin θ, sin² θ + cos² θ]]
      = [[1, 0], [0, 1]] = I. ✓

  53. Show that R(θ₁) R(θ₂) = R(θ₁ + θ₂).
      Solution: Each factor is [[cos θᵢ, −sin θᵢ], [sin θᵢ, cos θᵢ]]. Their
      product has top-left entry cos θ₁ cos θ₂ − sin θ₁ sin θ₂ = cos(θ₁ + θ₂)
      (by the cosine addition identity), top-right entry −cos θ₁ sin θ₂ − sin
      θ₁ cos θ₂ = −sin(θ₁ + θ₂) (by the sine addition identity), and similarly
      for the other entries, giving R(θ₁ + θ₂). ✓

  54. Verify the eigenvalue formula for 3x² + 4xy + 3y²: A′ + C′ = A + C = 6,
      and A′C′ = AC − B²/4 = 9 − 4 = 5.
      Solution: If A′, C′ are the roots of t² − 6t + 5 = 0, then (t − 1)(t
      − 5) = 0 → t = 1 or t = 5. So {A′, C′} = {1, 5}. ✓

  55. Verify the eigenvalue formula for 5x² + 6xy + 5y²: A′ + C′ = 10, A′C′
      = 25 − 9 = 16.
      Solution: t² − 10t + 16 = 0 → (t − 2)(t − 8) = 0 → t = 2, 8. So
      {A′, C′} = {2, 8}. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

27. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ROTATION OF AXES (counterclockwise by θ)

    x = X cos θ − Y sin θ,
    y = X sin θ + Y cos θ.

  INVERSE ROTATION (old → new)

    X = x cos θ + y sin θ,
    Y = −x sin θ + y cos θ.

  ROTATION MATRIX

    R(θ) = [[cos θ, −sin θ],
            [sin θ,  cos θ]]

    det R = 1,  R(θ)⁻¹ = R(−θ) = R(θ)ᵀ,  R(α) R(β) = R(α + β).

  ANGLE THAT ELIMINATES THE xy-TERM

    tan 2θ = B / (A − C),
    cot 2θ = (A − C) / B.

  SPECIAL CASE

    A = C (with B ≠ 0):  2θ = 90°,  θ = 45°.
    A = C and B = 0:     θ = 0 (no rotation needed; circle-type).

  COMPLETE TRANSFORMATION (all six coefficients)

    A′ = A c² + B cs + C s²
    B′ = B cos 2θ + (C − A) sin 2θ     (= 0 for the rotation angle)
    C′ = A s² − B cs + C c²
    D′ = D c + E s
    E′ = −D s + E c
    F′ = F

    (c = cos θ, s = sin θ, cs = cos θ sin θ.)

  EIGENVALUE SHORTCUT (for A′ and C′ directly)

    A′, C′ = [(A + C) ± √((A − C)² + B²)] / 2.

    (Larger root = A′ in the conventional ordering; the labeling of A′
    and C′ depends on the sign of θ.)

  INVARIANTS UNDER ROTATION

    A′ + C′ = A + C                     (trace)
    A′C′ − B′²/4 = AC − B²/4            (determinant)
    B′² − 4A′C′ = B² − 4AC              (discriminant)

  DISCRIMINANT CLASSIFICATION (preserved under rotation)

    Δ = B² − 4AC < 0  →  ellipse-type
    Δ = 0             →  parabola-type
    Δ > 0             →  hyperbola-type

  WORKED RESULTS (quick list)

    3x² + 4xy + 3y² = 1        → θ = 45° → 5X² + Y² = 1 (ellipse)
    5x² + 6xy + 5y² = 16       → θ = 45° → 8X² + 2Y² = 16 → X²/2 + Y²/8 = 1
    x² + 2xy + y² = 1          → θ = 45° → 2X² = 1 (parallel lines)
    x² − 4xy + y² = 1          → θ = −45° → 3X² − Y² = 1 (hyperbola)
    xy = 1                     → θ = 45° → X² − Y² = 2 (rectangular hyperbola)
    2x² + 4xy + 5y² = 1        → θ ≈ 63.435° → 6X² + Y² = 1 (ellipse)
    7x² + 6√3xy + 13y² = 16    → θ = −30° (or 60°) → 16X² + 4Y² = 16 (ellipse)
    x² + 2xy + y² − 4x = 0     → θ = 45° → (X − √2/2)² = −√2(Y − √2/4)
                                (parabola)

  ROTATING A POINT VS. ROTATING THE AXES

    Rotating a point (frame fixed):     x′ = x cos θ − y sin θ,
                                        y′ = x sin θ + y cos θ.
    Rotating the axes (point fixed):    x = X cos θ − Y sin θ,
                                        y = X sin θ + Y cos θ
                                        (i.e., new coordinates are obtained
                                        by R(−θ) on old coordinates).
    The two are related: rotating axes by +θ ≡ rotating point by −θ.

  APPLICATIONS

    Computer graphics, game development, robotics, engineering, physics,
    analytic geometry, navigation, satellite tracking, signal processing.

  COMMON MISTAKES

    - Confusing the direction of rotation
    - Mixing "rotating a point" with "rotating the axes"
    - Wrong sign in the angle formula (tan 2θ vs cot 2θ)
    - Not handling A = C special case (θ = 45°)
    - Forgetting the eigenvalue shortcut (avoids trig)
    - Forgetting linear-term transformation (D′, E′)
    - Not completing the square after rotation
    - Not shifting center back to original coordinates
    - Wrong sign in C′ formula (−B cs)
    - Confusing θ with 2θ (halving)
    - Assuming θ = 45° always (only when A = C)
    - Ignoring the periodicity of the angle (θ vs θ + 90°)
    - Not verifying B′ = 0
    - Misusing the discriminant after rotation
    - Confusing rotation (det +1) with reflection (det −1)
    - Ignoring degenerate cases (parallel lines, empty set)
    - Forgetting to check A = C and B = 0 cases separately
    - Confusing rotated-frame standard form with original-frame form
    - Not converting conic features (center, foci, vertices) back to
      original frame
    - Treating the angle as unique when it's determined up to 90°
    - Forgetting the origin is fixed under rotation
    - Misusing cot 2θ vs tan 2θ form
    - Assuming the discriminant changes after rotation (it's invariant)
    - Misapplying the constant term F (it's invariant)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

28. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rotation of axes is a coordinate transformation in which the coordinate frame
is rotated by an angle θ around the origin, while the geometric object stays
fixed. The relationship between the old and new coordinates is given by the
rotation formulas x = X cos θ − Y sin θ, y = X sin θ + Y cos θ (and the
inverse formulas for the other direction). The rotation matrix R(θ) encodes
the transformation in linear-algebra form.

The five operational truths:

  1. THE xy-TERM SIGNALS ROTATION.
     In the general equation Ax² + Bxy + Cy² + Dx + Ey + F = 0, the term Bxy
     indicates that the conic is rotated relative to the coordinate axes. If
     B = 0, the conic is aligned; no rotation is needed. If B ≠ 0, rotating
     the axes can eliminate the mixed term, bringing the equation toward
     standard form.

  2. THE ANGLE FORMULA ELIMINATES THE MIXED TERM.
     tan 2θ = B/(A − C) (equivalently cot 2θ = (A − C)/B) determines the
     rotation angle θ that makes B′ = 0. When A = C, the formula gives
     tan 2θ = ∞, i.e., θ = 45° (the default angle for symmetric quadratic
     forms). The formula is derived by expanding the rotation substitution
     into the quadratic part and setting the coefficient of XY to zero.

  3. THE EIGENVALUE FORMULA COMPUTES THE NEW COEFFICIENTS DIRECTLY.
     The trace and determinant of the quadratic-form matrix [[A, B/2],
     [B/2, C]] are invariant under rotation. This yields the eigenvalue
     formula A′, C′ = [(A + C) ± √((A − C)² + B²)]/2 for the rotated
     coefficients (with B′ = 0). This avoids computing cos θ and sin θ for
     pure quadratic-form problems and gives the new semi-axis coefficients
     directly.

  4. THE DISCRIMINANT IS INVARIANT THE CONIC TYPE IS PRESERVED.
     The discriminant Δ = B² − 4AC is invariant under rotation (and
     translation). This means rotating the axes does not change the conic
     type: a rotated ellipse is still an ellipse, a rotated parabola is still
     a parabola, a rotated hyperbola is still a hyperbola. The type can be
     determined from the original equation before any rotation.

  5. ROTATION IS OFTEN COMBINED WITH TRANSLATION.
     After rotation eliminates the xy-term, the equation may still have
     linear terms D′X and E′Y. Completing the square (translation) eliminates
     these and brings the conic to standard form. The full procedure is:
     rotate → complete the square → identify the conic and its features →
     convert features back to original coordinates if needed.

The connection to linear algebra. The quadratic part Ax² + Bxy + Cy² is a
quadratic form associated with the symmetric matrix M = [[A, B/2], [B/2, C]].
Rotation of the coordinate frame corresponds to conjugation M → RᵀMR, which
diagonalizes M when R is the eigenvector matrix. The eigenvalues of M are
exactly the rotated coefficients A′ and C′, and the eigenvectors give the
directions of the conic's principal axes. The trace and determinant of M are
rotation invariants (as is the discriminant Δ = B² − 4AC). This linear-algebra
perspective unifies the algebraic rotation formulas with the geometric
notion of principal axes.

The connection to conic geometry. Every conic has a natural orientation (the
directions of its axes of symmetry). If those axes are tilted relative to the
coordinate axes, the equation has a mixed xy-term. Rotating the coordinate
frame to align with the conic's axes removes the mixed term and brings the
equation into a standard form from which the conic's geometric features
(center, vertices, foci, axes, eccentricity) are immediately readable. The
rotation angle θ is exactly the angle between the conic's axes and the
coordinate axes.

The connection to applications. Rotation matrices are the fundamental tool
for describing rotations in computer graphics, robotics, physics, and
engineering. The 2D rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]
appears everywhere in rotating images, orienting objects, transforming
between coordinate frames, describing angular motion, and analyzing motion in
rotating reference frames. The conic-section application (eliminating the
xy-term) is one specific instance of this general transformation, and the
mathematical machinery is the same in all cases.

Master the rotation formulas, the angle formula tan 2θ = B/(A − C), the
eigenvalue shortcut, the invariance of the discriminant, and the
rotate-then-translate procedure, and the rotation of axes becomes a systematic
tool for simplifying tilted equations, identifying conic types, and describing
conic geometry in aligned frames. The reward is a unified view of conic
sections in which every conic, regardless of orientation, can be brought to
standard form and analyzed completely.
  `,
  examples: [
    "3x² + 4xy + 3y² = 1 → A=3, B=4, C=3 → tan(2θ) = 4/0 → θ = 45° → 5X² + Y² = 1 (ellipse)",
    "5x² + 6xy + 5y² = 16 → θ = 45° → 8X² + 2Y² = 16 → X²/2 + Y²/8 = 1 (ellipse)",
    "x² + 2xy + y² = 1 → θ = 45° → 2X² = 1 → X² = 1/2 (two parallel lines, degenerate)",
    "x² − 4xy + y² = 1 → θ = −45° → 3X² − Y² = 1 (hyperbola)",
    "xy = 1 → θ = 45° → X² − Y² = 2 (rectangular hyperbola)",
    "2x² + 4xy + 5y² = 1 → θ ≈ 63.435° → 6X² + Y² = 1 (ellipse)",
    "7x² + 6√3 xy + 13y² = 16 → θ = −30° (or 60°) → 16X² + 4Y² = 16 (ellipse)",
    "x² + 2xy + y² − 4x = 0 → θ = 45° → (X − √2/2)² = −√2(Y − √2/4) (parabola)",
    "x² + xy + y² = 4 → θ = 45° → (3/2)X² + (1/2)Y² = 4 (ellipse)",
    "3x² − 4xy + 3y² = 1 → θ = −45° → 5X² + Y² = 1 (ellipse)",
    "4x² + 2xy + 4y² = 1 → θ = 45° → 5X² + 3Y² = 1 (ellipse)",
    "x² + 3xy + y² = 1 → θ = 45° → (5/2)X² − (1/2)Y² = 1 (hyperbola)",
    "2x² + 5xy + 2y² = 1 → θ = 45° → (9/2)X² − (1/2)Y² = 1 (hyperbola)",
    "Rotation formulas: x = X cos θ − Y sin θ, y = X sin θ + Y cos θ",
    "Inverse rotation formulas: X = x cos θ + y sin θ, Y = −x sin θ + y cos θ",
    "Rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]; det R = 1; R(θ)⁻¹ = R(θ)ᵀ = R(−θ)",
    "tan(2θ) = B/(A − C)  or  cot(2θ) = (A − C)/B",
    "Special case A = C: θ = 45° (when B ≠ 0)",
    "Special case B = 0: no rotation needed (conic already aligned)",
    "Special case A = C and B = 0: no rotation needed (circle-type)",
    "Eigenvalue shortcut: A′, C′ = [(A + C) ± √((A − C)² + B²)]/2 (with B′ = 0)",
    "Complete transformation: A′ = A c² + B cs + C s²; B′ = B cos 2θ + (C − A) sin 2θ (= 0); C′ = A s² − B cs + C c²; D′ = D c + E s; E′ = −D s + E c; F′ = F",
    "Invariants: A′ + C′ = A + C (trace); A′C′ − B′²/4 = AC − B²/4 (determinant)",
    "Discriminant invariance: B′² − 4A′C′ = B² − 4AC",
    "B² − 4AC < 0 → ellipse-type; = 0 → parabola-type; > 0 → hyperbola-type",
    "Rotation by 90°: A′ = C, B′ = −B, C′ = A (swaps A and C, negates B)",
    "45° rotation formulas: x = (X − Y)/√2, y = (X + Y)/√2",
    "−45° rotation formulas: x = (X + Y)/√2, y = (−X + Y)/√2",
    "Rotating a point vs. rotating the axes: rotating axes by +θ ≡ rotating point by −θ",
    "Rotating a point: x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ",
    "Rotation preserves conic type: a rotated ellipse is still an ellipse, etc.",
    "Rotation is followed by translation (completing the square) when D′ ≠ 0 or E′ ≠ 0",
    "Derivation: B′ = B cos 2θ + (C − A) sin 2θ; setting B′ = 0 gives tan 2θ = B/(A − C)",
    "Coefficient of XY after rotation: B′ = (C − A) sin 2θ + B cos 2θ",
    "Coefficient of X² after rotation: A′ = A cos² θ + B sin θ cos θ + C sin² θ",
    "Coefficient of Y² after rotation: C′ = A sin² θ − B sin θ cos θ + C cos² θ",
    "Linear coefficients after rotation: D′ = D cos θ + E sin θ, E′ = −D sin θ + E cos θ",
    "Constant term after rotation: F′ = F (invariant)",
    "Center of conic in rotated frame (before translation): (−D′/(2A′), −E′/(2C′))",
    "Origin is fixed under rotation (only the axes rotate)",
    "Rotation formulas work for both directions of rotation (θ can be negative)",
    "Applications: computer graphics, game development, robotics, engineering, physics, navigation, signal processing",
    "Warning: confusing direction of rotation (θ vs −θ) gives wrong coefficients",
    "Warning: mixing 'rotating a point' with 'rotating the axes' gives opposite results",
    "Warning: wrong sign in angle formula (tan 2θ vs cot 2θ) gives wrong angle",
    "Warning: A = C special case gives θ = 45° (not undefined, not zero)",
    "Warning: forgetting eigenvalue shortcut makes calculation unnecessarily long",
    "Warning: forgetting linear-term transformation (D′, E′) gives wrong center/vertex",
    "Warning: not completing the square after rotation leaves equation non-standard",
    "Warning: not shifting center back to original coordinates gives wrong center position",
    "Warning: wrong sign in C′ formula (−B cs) gives wrong C′",
    "Warning: confusing θ with 2θ (must halve)",
    "Warning: assuming θ = 45° always (only when A = C)",
    "Warning: angle has periodicity (θ and θ + 90° give same conic, relabeled axes)",
    "Warning: not verifying B′ = 0 after rotation (indicates error)",
    "Warning: discriminant is invariant (don't recompute; don't expect it to change)",
    "Warning: rotation (det +1) ≠ reflection (det −1)",
    "Warning: degenerate conics (parallel lines, empty set) are possible after rotation",
    "Warning: forget to check A = C and B = 0 special cases",
    "Warning: rotated-frame standard form ≠ original-frame standard form",
    "Warning: conic features (center, foci, vertices) must be converted back to original frame",
    "Warning: angle is determined up to 90° (both θ and θ + 90° are valid)",
    "Warning: origin is fixed under rotation (only axes move)",
    "Warning: F is invariant under rotation (F′ = F)",
    "Warning: discriminant Δ = B² − 4AC is preserved (equal to −4A′C′ when B′ = 0)",
    "Warning: the labeling of A′ and C′ depends on the sign of θ (both correct)",
    "Warning: rotation eliminates xy-term but may leave linear terms D′X, E′Y then translate",
  ],
};

export default topic;