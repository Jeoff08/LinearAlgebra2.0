// filename: PolarCoordinateSystem.ts

const topic = {
  id: "polar-coordinate-system",
  title: "Polar Coordinate System",
  summary:
    "An expanded, self-contained guide to the polar coordinate system. It develops the pole, the polar axis, the radius r, the angle θ, the angle conventions (counterclockwise positive, clockwise negative, radians vs. degrees), the conversion formulas in both directions (x = r cos θ, y = r sin θ, r = √(x² + y²), tan θ = y/x), the quadrant adjustment, the non-uniqueness of polar representations (periodicity, negative radius, the pole), the standard polar curve families (circles, spirals, rose curves, cardioids, limaçons, lemniscates), the calculus applications (area, arc length, slope of the tangent, area between curves), worked examples, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
The polar coordinate system is a way of locating a point in a plane using a
distance and a direction rather than a horizontal and a vertical displacement.
Where the Cartesian system uses (x, y), the polar system uses (r, θ):

  r = signed distance from the origin (called the pole),
  θ = angle measured from the positive horizontal axis (called the polar axis).

This guide develops the geometry of the system, the conversion to and from
Cartesian coordinates, the non-uniqueness of polar representations, the standard
curve families, and the calculus applications (area, arc length, slope).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane: x-axis, y-axis, origin, four quadrants;
  - right-triangle trigonometry: sin θ = opposite/hypotenuse,
    cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent;
  - the Pythagorean theorem: a² + b² = c²;
  - the unit circle: sin and cos at 0°, 30°, 45°, 60°, 90°, 180°, 270°, 360°;
  - the radian measure: 180° = π, 360° = 2π, 90° = π/2, 60° = π/3, 45° = π/4,
    30° = π/6;
  - the inverse tangent function tan⁻¹ (arctan), with range (−π/2, π/2), and
    the fact that it returns an angle in Quadrants I or IV only;
  - the quadrant-sign pattern:
      QI:   x > 0, y > 0
      QII:  x < 0, y > 0
      QIII: x < 0, y < 0
      QIV:  x > 0, y < 0.

The single most important prerequisite is the quadrant-sign pattern, because
the conversion from Cartesian to polar is mostly about correcting the angle
that the inverse tangent returns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In the Cartesian coordinate system, a point is located by moving:

  left or right → x (the horizontal coordinate),
  up or down → y (the vertical coordinate).

For example, (3, 4) means: move 3 units horizontally, 4 units vertically.

In the polar coordinate system, a point is located differently:

  1. Start at the origin.
  2. Rotate through an angle θ from the polar axis.
  3. Move outward a distance r along the resulting ray.

For example, (5, 45°) means: rotate 45° counterclockwise from the positive
x-axis, then move 5 units outward. The result is the point at Cartesian
coordinates (5 cos 45°, 5 sin 45°) = (5√2/2, 5√2/2) ≈ (3.536, 3.536).

The conceptual difference:

  Cartesian: "go right/left by x, then up/down by y."
  Polar:     "turn to angle θ, then walk distance r."

The Cartesian grid is rectangular (vertical and horizontal lines); the polar
grid is circular (concentric circles of radius r = const and rays from the pole
at angle θ = const). This is why polar coordinates are the natural choice for
circles, spirals, roses, cardioids, limaçons, and lemniscates all curves
whose geometry is built around a center and a rotation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PARTS OF THE POLAR COORDINATE SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THE POLE

  The pole is the center of the polar coordinate system. It plays the role of
  the Cartesian origin: (0, 0). A point with r = 0 is at the pole, regardless
  of the angle θ.

  Key fact: the pole has infinitely many polar representations: (0, θ) is the
  pole for EVERY θ.

THE POLAR AXIS

  The polar axis is the starting direction from which angles are measured. By
  convention, it is the positive x-axis. Every angle θ is measured from this
  ray.

  The polar axis itself is the ray θ = 0 (with r > 0). The opposite ray is
  θ = π. The perpendicular rays are θ = π/2 (positive y-axis) and θ = 3π/2
  (negative y-axis).

ANGLE CONVENTION

  - POSITIVE angles are measured COUNTERCLOCKWISE from the polar axis.
  - NEGATIVE angles are measured CLOCKWISE from the polar axis.

  So (3, 90°) is on the positive y-axis; (3, −90°) is on the negative y-axis;
  (3, 450°) is the same as (3, 90°) because 450° − 360° = 90°.

  The angle can be given in DEGREES or RADIANS, provided the choice is
  consistent. The common radian values are: 0, π/6, π/4, π/3, π/2, 2π/3, 3π/4,
  5π/6, π, 7π/6, 5π/4, 4π/3, 3π/2, 5π/3, 7π/4, 11π/6, 2π. Calculus uses radians
  almost exclusively, because the derivative formulas for sin and cos are clean
  only in radians, and the area formula (1/2) ∫ r² dθ requires radians.

RADIUS r

  The value r is the signed distance from the pole.

  - r > 0: the point is on the ray at angle θ, at distance r from the pole.
  - r = 0: the point is the pole itself; θ is arbitrary.
  - r < 0: the point is on the ray at angle θ + 180° (θ + π radians), at
    distance |r| from the pole. Equivalently, (−r, θ) = (r, θ + π).

  The negative-radius convention is the source of much of the geometric
  richness of polar curves (loops, petals that pass through the pole, opposite-
  side traces). It is also the source of the non-uniqueness of polar
  coordinates (Section 7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. UNDERSTANDING THE ANGLE θ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The angle θ determines the direction of the point from the pole. The
magnitude |r| then gives the distance along that direction (or along the
opposite direction if r < 0).

COMMON ANGLES

  DEGREES   RADIANS    DIRECTION
  ───────   ────────   ───────────────────────────────────
  0°        0          positive x-axis (polar axis)
  30°       π/6        first-quadrant, 30° above the positive x-axis
  45°       π/4        first-quadrant, on the line y = x
  60°       π/3        first-quadrant, 60° above the positive x-axis
  90°       π/2        positive y-axis
  120°      2π/3       second-quadrant, 60° above the negative x-axis
  135°      3π/4       second-quadrant, on the line y = −x
  150°      5π/6       second-quadrant, 30° above the negative x-axis
  180°      π          negative x-axis
  210°      7π/6       third-quadrant, 30° below the negative x-axis
  225°      5π/4       third-quadrant, on the line y = x
  240°      4π/3       third-quadrant, 60° below the negative x-axis
  270°      3π/2       negative y-axis
  300°      5π/3       fourth-quadrant, 60° below the positive x-axis
  315°      7π/4       fourth-quadrant, on the line y = −x
  330°      11π/6      fourth-quadrant, 30° below the positive x-axis
  360°      2π         back to the positive x-axis

POSITIVE vs NEGATIVE ANGLES

  A positive angle rotates counterclockwise; a negative angle rotates
  clockwise. So:

    (3, 90°) = (3, π/2)   → on the positive y-axis
    (3, −90°) = (3, −π/2) → on the negative y-axis
    (3, 90°) = (3, 90° − 360°) = (3, −270°) → same direction, same point.

  The two conventions (positive = counterclockwise, negative = clockwise) are
  consistent with the standard mathematical convention. In navigation the
  convention is sometimes reversed (bearings measured clockwise from north),
  but in mathematics the counterclockwise convention is standard.

ANGLES BEYOND [0, 2π)

  Because sin and cos are 2π-periodic, the same direction is reached at θ and
  at θ + 2πk for any integer k. So (3, π/6) = (3, π/6 + 2π) = (3, 13π/6) =
  (3, π/6 − 2π) = (3, −11π/6). These all describe the same direction and,
  with r = 3, the same physical point.

  In practice, one works in the "principal range" [0, 2π) or (−π, π] for a
  unique angle, but the formulas and identities hold for ANY angle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. RELATIONSHIP BETWEEN POLAR AND CARTESIAN COORDINATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polar and Cartesian coordinates describe the same plane, so a point's polar
representation (r, θ) and Cartesian representation (x, y) are connected by
right-triangle trigonometry.

THE FOUR FUNDAMENTAL FORMULAS

  x = r cos θ                  (polar → Cartesian, x-coordinate)
  y = r sin θ                  (polar → Cartesian, y-coordinate)
  r² = x² + y²                 (squared radius)
  tan θ = y / x                (tangent of the angle)

DERIVATION RIGHT-TRIANGLE PICTURE

  Draw the segment from the origin O to the point P(r, θ). Drop a vertical
  segment from P down (or up) to the x-axis, meeting the x-axis at Q. The
  triangle OQP is a right triangle with:

    - hypotenuse OP = |r| (or r if r > 0);
    - horizontal leg OQ = x (signed);
    - vertical leg PQ = y (signed);
    - angle at O = θ (measured from the positive x-axis).

  By right-triangle trigonometry:

    cos θ = (adjacent)/(hypotenuse) = x/r  ⇒  x = r cos θ,
    sin θ = (opposite)/(hypotenuse) = y/r  ⇒  y = r sin θ.

  By the Pythagorean theorem:

    r² = x² + y²  ⇒  r = √(x² + y²).

  By the tangent ratio:

    tan θ = (opposite)/(adjacent) = y/x.

  These four formulas hold for ANY polar point, including r = 0 (giving
  x = y = 0, the pole) and r < 0 (the formulas correctly produce the signed
  Cartesian coordinates of the point in the opposite direction).

WORKED EXAMPLE 4.1 Polar → Cartesian, Quadrant I
  Convert (4, 30°) to Cartesian.
    x = 4 cos 30° = 4(√3/2) = 2√3,
    y = 4 sin 30° = 4(1/2) = 2.
  Answer: (2√3, 2).   (Check: 2√3 ≈ 3.464 > 0, 2 > 0 Quadrant I. ✔)

WORKED EXAMPLE 4.2 Polar → Cartesian, Quadrant II
  Convert (5, 120°) to Cartesian.
    x = 5 cos 120° = 5(−1/2) = −5/2,
    y = 5 sin 120° = 5(√3/2) = 5√3/2.
  Answer: (−5/2, 5√3/2).   (Quadrant II. ✔)

WORKED EXAMPLE 4.3 Polar → Cartesian, Quadrant III
  Convert (5, 225°) to Cartesian.
    x = 5 cos 225° = 5(−√2/2) = −5√2/2,
    y = 5 sin 225° = 5(−√2/2) = −5√2/2.
  Answer: (−5√2/2, −5√2/2).   (Quadrant III. ✔)

WORKED EXAMPLE 4.4 Polar → Cartesian, Quadrant IV
  Convert (4, 300°) to Cartesian.
    x = 4 cos 300° = 4(1/2) = 2,
    y = 4 sin 300° = 4(−√3/2) = −2√3.
  Answer: (2, −2√3).   (Quadrant IV. ✔)

WORKED EXAMPLE 4.5 Polar → Cartesian, angle on axis
  Convert (7, π/2) to Cartesian.
    x = 7 cos(π/2) = 7 · 0 = 0,
    y = 7 sin(π/2) = 7 · 1 = 7.
  Answer: (0, 7).   (On the positive y-axis. ✔)

WORKED EXAMPLE 4.6 Polar → Cartesian, negative r
  Convert (−6, π/3) to Cartesian.
    x = (−6) cos(π/3) = (−6)(1/2) = −3,
    y = (−6) sin(π/3) = (−6)(√3/2) = −3√3.
  Answer: (−3, −3√3).   (Quadrant III. Equivalent to (6, π/3 + π) = (6, 4π/3):
  x = 6 cos 4π/3 = 6(−1/2) = −3, y = 6 sin 4π/3 = 6(−√3/2) = −3√3. ✔)

WORKED EXAMPLE 4.7 Polar → Cartesian, special angle
  Convert (6, π/3) to Cartesian.
    x = 6 cos(π/3) = 6(1/2) = 3,
    y = 6 sin(π/3) = 6(√3/2) = 3√3.
  Answer: (3, 3√3).

WORKED EXAMPLE 4.8 Polar → Cartesian, the pole
  Convert (0, θ) to Cartesian for any θ.
    x = 0 · cos θ = 0, y = 0 · sin θ = 0.
  Answer: (0, 0). The pole.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. CONVERTING CARTESIAN COORDINATES TO POLAR COORDINATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given (x, y), find (r, θ). The two-step procedure is:

  Step 1: r = √(x² + y²).
  Step 2: Find θ using tan θ = y/x, then ADJUST for the quadrant.

WHY THE QUADRANT ADJUSTMENT IS NECESSARY

  The inverse tangent function tan⁻¹ returns a value in the open interval
  (−π/2, π/2) Quadrants I and IV only. It never returns an angle in
  Quadrant II (π/2 to π) or Quadrant III (π to 3π/2). But the physical point
  (x, y) can be in any quadrant. The sign of x tells us whether the point is
  on the left (x < 0) or right (x > 0) side of the y-axis, and the sign of y
  tells us whether the point is above (y > 0) or below (y < 0) the x-axis.
  The angle must match those signs. Since tan⁻¹ does not know the signs, we
  must adjust manually.

THE QUADRANT ADJUSTMENT RULE

  Let α = tan⁻¹(|y|/|x|) be the REFERENCE ANGLE (always in (0, π/2) or
  (0°, 90°)). Then:

    Quadrant I   (x > 0, y > 0):  θ = α
    Quadrant II  (x < 0, y > 0):  θ = π − α       (180° − α)
    Quadrant III (x < 0, y < 0):  θ = π + α       (180° + α)
    Quadrant IV  (x > 0, y < 0):  θ = 2π − α      (360° − α, or equivalently −α)

  The special cases on the axes:

    (x, 0), x > 0:   θ = 0            (polar axis)
    (x, 0), x < 0:   θ = π            (negative x-axis)
    (0, y), y > 0:   θ = π/2          (positive y-axis)
    (0, y), y < 0:   θ = 3π/2 or −π/2 (negative y-axis)
    (0, 0):          r = 0, θ arbitrary (the pole)

  ALTERNATIVE CONVENTION: Use the two-argument arctangent function atan2(y, x),
  which returns the correct quadrant angle in (−π, π]. Formally:

    atan2(y, x) = tan⁻¹(y/x)         if x > 0
                = tan⁻¹(y/x) + π     if x < 0, y ≥ 0
                = tan⁻¹(y/x) − π     if x < 0, y < 0
                = π/2                if x = 0, y > 0
                = −π/2               if x = 0, y < 0
                = undefined (or 0)   if x = 0, y = 0

  Using atan2 is the standard computational approach; doing the adjustment by
  hand is standard in a pure-math context.

WORKED EXAMPLE 5.1 Quadrant I
  Convert (3, 4) to polar.
    r = √(9 + 16) = √25 = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    x > 0, y > 0 → Quadrant I → θ = α ≈ 53.13°.
  Answer: (5, 53.13°) = (5, 0.9273 rad).

WORKED EXAMPLE 5.2 Quadrant II
  Convert (−3, 4) to polar.
    r = √(9 + 16) = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    x < 0, y > 0 → Quadrant II → θ = 180° − 53.13° = 126.87°.
  Answer: (5, 126.87°) = (5, 2.2143 rad).
  Common error: tan⁻¹(4/(−3)) ≈ −53.13°, which is Quadrant IV WRONG for
  (−3, 4). The adjustment 180° − α is essential.

WORKED EXAMPLE 5.3 Quadrant III
  Convert (−3, −4) to polar.
    r = √(9 + 16) = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    x < 0, y < 0 → Quadrant III → θ = 180° + 53.13° = 233.13°.
  Answer: (5, 233.13°) = (5, 4.0690 rad).
  Alternative (range (−π, π]): θ = −(180° − 53.13°) = −126.87° = −2.2143 rad.

WORKED EXAMPLE 5.4 Quadrant IV
  Convert (3, −4) to polar.
    r = √(9 + 16) = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    x > 0, y < 0 → Quadrant IV → θ = 360° − 53.13° = 306.87°.
  Answer: (5, 306.87°) = (5, 5.3561 rad).
  Alternative (negative angle): θ = −53.13° = −0.9273 rad valid because
  θ and θ − 360° describe the same direction. In Quadrant IV, tan⁻¹(y/x) =
  tan⁻¹(−4/3) ≈ −53.13° directly gives the correct angle (as a negative value).

WORKED EXAMPLE 5.5 positive x-axis
  Convert (7, 0) to polar. r = 7, θ = 0°. Answer: (7, 0°).

WORKED EXAMPLE 5.6 positive y-axis
  Convert (0, 5) to polar. r = 5, θ = 90° = π/2. Answer: (5, π/2).

WORKED EXAMPLE 5.7 negative x-axis
  Convert (−7, 0) to polar. r = 7, θ = 180° = π. Answer: (7, π).

WORKED EXAMPLE 5.8 negative y-axis
  Convert (0, −5) to polar. r = 5, θ = 270° = 3π/2 (or −π/2).
  Answer: (5, 3π/2) or equivalently (5, −π/2).

WORKED EXAMPLE 5.9 the pole
  Convert (0, 0) to polar. r = 0, θ arbitrary. Answer: (0, θ) for any θ
  (conventionally written (0, 0°)).

WORKED EXAMPLE 5.10 Pythagorean triple
  Convert (5, 12) to polar.
    r = √(25 + 144) = √169 = 13.
    α = tan⁻¹(12/5) ≈ 67.38°.
    Quadrant I → θ ≈ 67.38°.
  Answer: (13, 67.38°).

WORKED EXAMPLE 5.11 unit circle
  Convert (1/2, √3/2) to polar.
    r = √(1/4 + 3/4) = 1.
    α = tan⁻¹(√3) = 60° = π/3.
    Quadrant I → θ = π/3.
  Answer: (1, π/3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FUNDAMENTAL RELATIONSHIP r² = x² + y²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Since r = √(x² + y²), squaring both sides gives

  r² = x² + y².

This equation is the fundamental bridge between the two coordinate systems. It
is used everywhere in polar calculus, especially in:

  - converting Cartesian equations to polar equations (substitute x² + y² = r²);
  - converting polar equations to Cartesian equations (substitute r² = x² + y²);
  - the derivation of the polar area formula (where the infinitesimal area
    element dA = r dr dθ is derived from the Jacobian);
  - identifying the geometric meaning of r (distance from the pole).

USING THE FUNDAMENTAL RELATIONSHIP EXAMPLES

  Example A: Convert the Cartesian circle x² + y² = 25 to polar.
    Since x² + y² = r², substitute: r² = 25 → r = 5 (for r ≥ 0).
    The polar equation is r = 5.

  Example B: Convert the polar circle r = 4 to Cartesian.
    Square: r² = 16. Substitute r² = x² + y²: x² + y² = 16.

  Example C: Convert the polar circle r = 2 cos θ to Cartesian.
    Multiply by r: r² = 2r cos θ. Substitute r² = x² + y² and r cos θ = x:
    x² + y² = 2x. Complete the square: (x − 1)² + y² = 1.
    This is the circle of radius 1 centered at (1, 0).

  Example D: Convert the polar circle r = 4 sin θ to Cartesian.
    Multiply by r: r² = 4r sin θ. Substitute r² = x² + y² and r sin θ = y:
    x² + y² = 4y. Complete the square: x² + (y − 2)² = 4.
    This is the circle of radius 2 centered at (0, 2).

  Example E: Convert the Cartesian line x = 4 to polar.
    Substitute x = r cos θ: r cos θ = 4 → r = 4 sec θ = 4/cos θ.
    This is a vertical line at x = 4, expressed in polar form.

  Example F: Convert the Cartesian line y = 3 to polar.
    Substitute y = r sin θ: r sin θ = 3 → r = 3 csc θ = 3/sin θ.

  Example G: Convert the Cartesian line x + y = 6 to polar.
    Substitute x = r cos θ, y = r sin θ: r(cos θ + sin θ) = 6 → r = 6/(cos θ + sin θ).

  Example H: Convert the Cartesian line y = x to polar.
    Substitute y = r sin θ, x = r cos θ: r sin θ = r cos θ. For r ≠ 0, divide
    by r: sin θ = cos θ → tan θ = 1 → θ = π/4. The polar equation is θ = π/4
    (a ray from the pole, valid for r > 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. POLAR COORDINATES ARE NOT UNIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A given physical point has INFINITELY MANY polar representations. This is one
of the most important differences between polar and Cartesian coordinates.
There are three sources of non-uniqueness:

(1) ANGLE PERIODICITY

  Because sin and cos are 2π-periodic, the direction θ is the same as
  θ + 2πk for any integer k. So:

    (r, θ) = (r, θ + 2πk)   for any integer k.

  Example: (5, 30°) = (5, 390°) = (5, −330°) = (5, 750°) = (5, −690°) = ...

(2) NEGATIVE RADIUS

  A negative radius flips the direction by 180°. So:

    (−r, θ) = (r, θ + π)   for any real r, any angle θ.

  Example: (5, 30°) = (−5, 210°) = (−5, −150°) = (−5, 570°) = ...

(3) THE POLE DEGENERACY

  The pole is a single physical point with coordinates (0, 0). Any polar
  representation (0, θ) describes the pole. So:

    (0, θ) = (0, θ')   for any angles θ, θ'.

  Example: (0, 0°) = (0, π/2) = (0, π) = (0, 3π/2) = (0, 47°) = (0, −123°) = ...
  These all describe the same physical point: the pole.

THE COMPLETE EQUIVALENCE

  Combining (1) and (2):

    (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)   for any integer k.

  (3) is a special case (with r = 0, where sign and angle both become
  irrelevant).

A USEFUL TEST TWO POINTS ARE THE SAME

  Two polar representations (r₁, θ₁) and (r₂, θ₂) describe the same physical
  point if and only if either:

    (a) r₁ = r₂ AND θ₁ ≡ θ₂ (mod 2π), or
    (b) r₁ = −r₂ AND θ₁ ≡ θ₂ + π (mod 2π).

  The pole (r = 0) is trivially the same physical point for any angle.

CONSEQUENCE FOR CURVES

  Because polar coordinates are non-unique, two equations that look different
  can describe the SAME curve. For example:

    r = 2 and r = −2              describe the same circle of radius 2 at the pole
    r = 2 cos θ and r = −2 cos(θ + π)   describe the same circle (cos(θ+π) = −cos θ)

  This non-uniqueness must be kept in mind when converting, graphing, or
  finding intersections (see the "Intersection of Polar Curves" topic).

A CANONICAL REPRESENTATION

  To have a unique polar representation of each point, one typically imposes:

    r ≥ 0,  θ ∈ [0, 2π)        (standard in most calculus contexts),
    or
    r ≥ 0,  θ ∈ (−π, π]        (standard in complex analysis and computing).

  The pole is conventionally written (0, 0) in the first convention or (0, 0)
  in both.

  These conventions do NOT change the geometry; they merely pick a unique
  representative for each point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. NEGATIVE VALUES OF r THE OPPOSITE-DIRECTION RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A negative radius means the point lies in the opposite direction from the
angle θ. The rule is:

  (−r, θ) = (r, θ + π)   (in radians)
  (−r, θ) = (r, θ + 180°) (in degrees).

DERIVATION

  The point (−r, θ) is defined to have Cartesian coordinates

    x = (−r) cos θ = −r cos θ,
    y = (−r) sin θ = −r sin θ.

  The point (r, θ + π) has Cartesian coordinates

    x = r cos(θ + π) = r(−cos θ) = −r cos θ,
    y = r sin(θ + π) = r(−sin θ) = −r sin θ.

  These are identical, so (−r, θ) and (r, θ + π) describe the same point. ∎

GEOMETRIC MEANING

  Rotate to the angle θ, then instead of walking forward r units, walk BACKWARD
  |r| units. Walking backward along the ray at angle θ is the same as walking
  forward along the ray at angle θ + π. Hence the point ends up in the
  direction θ + 180°, at distance |r| from the pole.

EXAMPLES

  (−3, 30°) = (3, 30° + 180°) = (3, 210°).
  (−4, π/6) = (4, π/6 + π) = (4, 7π/6).
  (−5, 45°) = (5, 45° + 180°) = (5, 225°).
  (−2, π) = (2, π + π) = (2, 2π) = (2, 0°) same as (2, 0°).

A useful check: the point (−3, 30°) has Cartesian coordinates
x = −3 cos 30° = −3(√3/2) = −3√3/2, y = −3 sin 30° = −3(1/2) = −3/2. The
point (3, 210°) has Cartesian coordinates x = 3 cos 210° = 3(−√3/2) = −3√3/2,
y = 3 sin 210° = 3(−1/2) = −3/2. Same. ✓

WHY NEGATIVE r MATTERS

  Negative r is the source of the geometric richness of polar curves:

  - The inner loop of a limaçon r = a + b cos θ (with |a| < |b|) arises because
    r becomes negative for some angles; the curve re-emerges on the opposite
    side of the pole, tracing the loop.
  - The two halves of a rose petal r = a cos(nθ) are traced with r ≥ 0 on one
    angular interval and r ≤ 0 on the next; the negative-r half "flips" the
    direction, creating the symmetric petal shape.
  - The circle r = 2 cos θ is traced with r ≥ 0 on [−π/2, π/2] and with
    r ≤ 0 on [π/2, 3π/2]; the second interval traces the same circle again
    with flipped sign, which is why the "trace-once" interval is only [0, π].

  This negative-r phenomenon is what makes polar curves so flexible and also
  what makes them tricky. Section 9 shows the standard families.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. COMMON POLAR CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One major reason polar coordinates are important in calculus is that certain
curves whose Cartesian descriptions are complicated or non-elementary
have simple polar equations.

A. CIRCLES

  r = a  (a > 0 constant)
    A circle of radius a centered at the pole. Every point is at distance a
    from the origin. Traced once on [0, 2π).

  r = 2a cos θ  (a > 0)
    A circle of radius a centered at (a, 0). Passes through the pole. Traced
    once on [−π/2, π/2] or [0, π].
    Cartesian form: (x − a)² + y² = a².

  r = 2a sin θ  (a > 0)
    A circle of radius a centered at (0, a). Passes through the pole. Traced
    once on [0, π].
    Cartesian form: x² + (y − a)² = a².

  These three forms cover the standard polar circle equations. Any circle
  through the pole can be written as r = 2a cos(θ − θ₀) or r = 2a sin(θ − θ₀),
  where θ₀ is the direction to the circle's center.

B. SPIRALS

  r = aθ   (a ≠ 0)
    The Archimedean spiral. As θ increases, r increases linearly. Consecutive
    turns are equally spaced (radial gap 2π|a| per turn). Not a closed curve.

  r = a e^(bθ)   (a > 0, b ≠ 0)
    The logarithmic spiral. As θ increases, r grows (or decays) exponentially.
    Self-similar: scaling produces another copy of the same spiral.

C. ROSE CURVES

  r = a cos(nθ)  or  r = a sin(nθ)   (a ≠ 0, n a positive integer)

  Petal count:
    n odd  →  n petals
    n even →  2n petals

  Max |r| = |a|. Petal tips for r = a cos(nθ) at θ = kπ/n; for r = a sin(nθ)
  at θ = π/(2n) + kπ/n. Petals meet at the pole where r = 0.

  Example: r = 3 cos(2θ) → n = 2 even → 4 petals, max |r| = 3, tips at
  θ = 0, π/2, π, 3π/2.

  Example: r = 2 sin(3θ) → n = 3 odd → 3 petals, max |r| = 2, tips at
  θ = π/6, π/2, 5π/6.

D. CARDIOIDS

  r = a(1 + cos θ)      heart points right; cusp at θ = π; far tip at θ = 0
  r = a(1 − cos θ)      heart points left; cusp at θ = 0; far tip at θ = π
  r = a(1 + sin θ)      heart points up; cusp at θ = 3π/2; far tip at θ = π/2
  r = a(1 − sin θ)      heart points down; cusp at θ = π/2; far tip at θ = 3π/2

  with a > 0. Max r = 2a at the far tip; r = 0 at the cusp (the pole). Traced
  once on [0, 2π). The cardioid is the boundary case of the limaçon family
  (|a| = |b|).

E. LIMAÇONS

  r = a + b cos θ   or   r = a + b sin θ   (a, b real, b ≠ 0)

  The four shape cases (classified by |a| vs. |b|):

    |a| < |b|          →  inner loop
    |a| = |b|          →  cardioid
    |b| < |a| < 2|b|   →  dimpled limaçon (no inner loop)
    |a| ≥ 2|b|         →  convex limaçon

  Example: r = 1 + 2 cos θ → |a| = 1 < |b| = 2 → inner loop.
  Example: r = 3 + 2 cos θ → |b| = 2 < |a| = 3 < 4 = 2|b| → dimpled limaçon.
  Example: r = 5 + 2 cos θ → |a| = 5 ≥ 4 = 2|b| → convex limaçon.

F. LEMNISCATES

  r² = a² cos(2θ)   or   r² = a² sin(2θ)   (a > 0)

  Figure-eight (∞) shape. Two lobes meeting at the pole.

  For r² = a² cos(2θ):
    Domain: cos(2θ) ≥ 0 → θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4].
    Lobes along the x-axis. Max |r| = a at θ = 0, π.

  For r² = a² sin(2θ):
    Domain: sin(2θ) ≥ 0 → θ ∈ [0, π/2] ∪ [π, 3π/2].
    Lobes along the diagonal y = ±x. Max |r| = a at θ = π/4, 5π/4.

WHY THESE FAMILIES MATTER

  In Cartesian coordinates, many of these curves have complicated implicit
  equations (polynomial equations of high degree, or non-elementary forms
  involving square roots). In polar coordinates, they have simple equations
  r = f(θ). The choice of coordinate system is dictated by the geometry of the
  curve; polar coordinates make radially symmetric curves simple.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY POLAR COORDINATES ARE IMPORTANT IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polar coordinates are especially useful for curves involving:

  - circles centered at the pole or through the pole;
  - rotations and angular geometry;
  - spirals;
  - rotationally symmetric shapes (roses, star-like curves);
  - regions whose boundary is described by a radius as a function of angle
    (this makes polar the natural coordinate system for the area formula).

In Cartesian coordinates, a circle centered at the pole requires the implicit
equation x² + y² = r² (or two explicit halves y = ±√(r² − x²)). In polar
coordinates, the same circle is simply r = a. The polar form is cleaner, and
the polar area formula (Section 11) is built for such regions.

Conversely, straight lines and rectangles are simpler in Cartesian coordinates
(y = mx + b, x = a) than in polar coordinates (r = a sec θ, θ = const). The
choice of coordinate system is a choice of which geometry to emphasize.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. AREA IN POLAR COORDINATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area swept out by a polar curve r = f(θ) as θ runs from a to b (with the
curve traced exactly once over [a, b]) is

  A = (1/2) ∫ₐᵇ [r(θ)]² dθ = (1/2) ∫ₐᵇ r² dθ.

DERIVATION

  Divide the angular interval [a, b] into tiny subintervals of width dθ. On
  each subinterval, the curve at angle θ sweeps out a tiny circular sector of
  radius r(θ) and angular width dθ. The area of a circular sector is

    A_sector = (1/2) r² θ_angle,

  where θ_angle is the central angle in RADIANS. With θ_angle = dθ:

    dA = (1/2) r² dθ.

  Summing all the infinitesimal sectors and taking the limit gives

    A = ∫ dA = (1/2) ∫ₐᵇ r² dθ.

  The three elements of the formula are:

    - r²: the square of the radius (area scales quadratically with length);
    - dθ: the angular width of the infinitesimal sector;
    - 1/2: the sector-area constant.

  ANGLES MUST BE IN RADIANS. If θ is in degrees, the sector area formula is
  A_sector = (π/360) r² θ_deg, and the integral must be adjusted accordingly.
  In calculus, always use radians.

WORKED EXAMPLE 11.1 area of a circle
  Find the area inside r = 2 from θ = 0 to θ = 2π.
    A = (1/2) ∫₀^(2π) 2² dθ = (1/2) ∫₀^(2π) 4 dθ = (4/2) [θ]₀^(2π)
      = 2 · 2π = 4π.
  This matches the geometric area πr² = π(2)² = 4π. ✓

WORKED EXAMPLE 11.2 area of a circle through the pole
  Find the area of r = 2 cos θ.
    The curve is a circle of radius 1 centered at (1, 0) (verify by converting
    to Cartesian: r² = 2r cos θ → x² + y² = 2x → (x − 1)² + y² = 1). Its
    area should be π(1)² = π.
    Trace-once interval: [−π/2, π/2] (where r ≥ 0) or [0, π] (where r changes
    sign but the curve is traced once).
    Using [0, π]:
    A = (1/2) ∫₀^π (2 cos θ)² dθ = (1/2) ∫₀^π 4 cos² θ dθ
      = 2 ∫₀^π cos² θ dθ = 2 ∫₀^π (1 + cos 2θ)/2 dθ
      = [θ + (1/2) sin 2θ]₀^π = π + 0 − 0 = π.   ✓

WORKED EXAMPLE 11.3 area of one petal of a rose
  Find the area of one petal of r = 2 sin(2θ).
    n = 2 even → 4 petals. One petal is traced on [0, π/2] (where sin(2θ) ≥ 0).
    A_petal = (1/2) ∫₀^(π/2) (2 sin 2θ)² dθ
            = (1/2) ∫₀^(π/2) 4 sin²(2θ) dθ
            = 2 ∫₀^(π/2) (1 − cos 4θ)/2 dθ
            = ∫₀^(π/2) (1 − cos 4θ) dθ
            = [θ − (1/4) sin 4θ]₀^(π/2)
            = π/2 − 0 − 0 + 0 = π/2.
    Total area = 4 · (π/2) = 2π.

WORKED EXAMPLE 11.4 area of a cardioid
  Find the area enclosed by r = 1 + cos θ.
    Trace-once interval: [0, 2π).
    A = (1/2) ∫₀^(2π) (1 + cos θ)² dθ
      = (1/2) ∫₀^(2π) (1 + 2 cos θ + cos² θ) dθ
      = (1/2) ∫₀^(2π) (1 + 2 cos θ + (1 + cos 2θ)/2) dθ
      = (1/2) ∫₀^(2π) (3/2 + 2 cos θ + (1/2) cos 2θ) dθ
      = (1/2) [(3/2)θ + 2 sin θ + (1/4) sin 2θ]₀^(2π)
      = (1/2) [(3/2)(2π)] = 3π/2.
    Standard result: cardioid r = a(1 + cos θ) has area 3πa²/2; here a = 1,
    giving 3π/2. ✓

AREA BETWEEN TWO POLAR CURVES

  If r_outer = f(θ) and r_inner = g(θ) bound a region over [a, b], the area
  between them is

    A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

  The outer curve must be the one farther from the pole; if the outer/inner
  roles swap at some angle (because the curves cross), the integral must be
  split at that angle.

WORKED EXAMPLE 11.5 area between two circles
  Find the area between r = 2 and r = 1.
    A = (1/2) ∫₀^(2π) (2² − 1²) dθ = (1/2) ∫₀^(2π) 3 dθ = (1/2)(3)(2π) = 3π.
    Check: π(2)² − π(1)² = 4π − π = 3π. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. ARC LENGTH IN POLAR COORDINATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arc length of a polar curve r = f(θ) as θ runs from a to b is

  L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ.

DERIVATION

  Start with the Cartesian arc length formula

    L = ∫ √(dx² + dy²) = ∫ √((dx/dθ)² + (dy/dθ)²) dθ.

  Differentiate x = r cos θ and y = r sin θ with respect to θ (using the
  product rule and the chain rule):

    dx/dθ = (dr/dθ) cos θ − r sin θ,
    dy/dθ = (dr/dθ) sin θ + r cos θ.

  Square and add:

    (dx/dθ)² + (dy/dθ)²
      = [(dr/dθ) cos θ − r sin θ]² + [(dr/dθ) sin θ + r cos θ]²
      = (dr/dθ)² cos² θ − 2(dr/dθ) r cos θ sin θ + r² sin² θ
        + (dr/dθ)² sin² θ + 2(dr/dθ) r cos θ sin θ + r² cos² θ
      = (dr/dθ)² (cos² θ + sin² θ) + r² (sin² θ + cos² θ)
      = (dr/dθ)² + r².

  Therefore:

    L = ∫ₐᵇ √((dr/dθ)² + r²) dθ = ∫ₐᵇ √(r² + (dr/dθ)²) dθ.   ∎

INTERPRETATION

  The infinitesimal arc element ds = √(r² + (dr/dθ)²) dθ combines two
  contributions:

    - r dθ: the arc length due to changing the angle (a rotation by dθ at
      radius r moves the point by r dθ);
    - dr: the arc length due to changing the radius (a change dr in r moves
      the point radially by dr).

  The two contributions are orthogonal (angular vs. radial), so the total
  arc element is their Pythagorean sum: ds = √((r dθ)² + dr²).

WORKED EXAMPLE 12.1 circumference of a circle
  Find the arc length of r = 3 for θ ∈ [0, 2π].
    dr/dθ = 0 (r is constant).
    L = ∫₀^(2π) √(3² + 0²) dθ = ∫₀^(2π) 3 dθ = 3(2π) = 6π.
    This matches the circumference 2πr = 2π(3) = 6π. ✓

WORKED EXAMPLE 12.2 arc length of an Archimedean spiral
  Find the arc length of r = θ for θ ∈ [0, 2π].
    dr/dθ = 1.
    L = ∫₀^(2π) √(θ² + 1) dθ.
    This integral is not elementary; it evaluates to (1/2)[θ√(θ² + 1) +
    asinh(θ)] from 0 to 2π, approximately 21.256. (The exact expression
    involves the inverse hyperbolic sine.)
    Note: the integral requires the formula ∫ √(u² + 1) du = (1/2)[u√(u² + 1)
    + asinh(u)] + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. SLOPE OF THE TANGENT IN POLAR COORDINATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope of the tangent line to a polar curve r = f(θ) at a point is

  dy/dx = (dy/dθ) / (dx/dθ),

where dx/dθ and dy/dθ are as in Section 12:

  dx/dθ = (dr/dθ) cos θ − r sin θ,
  dy/dθ = (dr/dθ) sin θ + r cos θ.

Special tangents:

  - Horizontal tangent: dy/dθ = 0 (and dx/dθ ≠ 0).
  - Vertical tangent:   dx/dθ = 0 (and dy/dθ ≠ 0).
  - Singular point:     both dx/dθ = 0 and dy/dθ = 0 (for example, the cusp
                        of a cardioid at the pole).

DERIVATION

  By the chain rule applied to y as a function of x (parametrized by θ):

    dy/dx = (dy/dθ) / (dx/dθ),

  provided dx/dθ ≠ 0. This is the standard parametric-slope formula.

WORKED EXAMPLE 13.1 slope of a circle at a point
  Find the slope of the tangent to r = 2 cos θ at θ = π/4.
    r = 2 cos θ, dr/dθ = −2 sin θ.
    dx/dθ = (−2 sin θ) cos θ − (2 cos θ) sin θ = −4 sin θ cos θ = −2 sin 2θ.
    dy/dθ = (−2 sin θ) sin θ + (2 cos θ) cos θ = −2 sin² θ + 2 cos² θ
           = 2(cos² θ − sin² θ) = 2 cos 2θ.
    At θ = π/4: dx/dθ = −2 sin(π/2) = −2, dy/dθ = 2 cos(π/2) = 0.
    dy/dx = 0 / (−2) = 0.
    The tangent is horizontal at θ = π/4.
    Check: the point is (2 cos(π/4), π/4) = (√2, π/4), Cartesian
    (√2·√2/2, √2·√2/2) = (1, 1). The circle r = 2 cos θ has center (1, 0) and
    radius 1; the point (1, 1) is the top of the circle, where the tangent is
    horizontal. ✓

WORKED EXAMPLE 13.2 vertical tangent
  Find where the circle r = 2 cos θ has a vertical tangent.
    dx/dθ = −2 sin 2θ = 0 → 2θ = kπ → θ = kπ/2 → θ = 0, π/2, π, 3π/2.
    At θ = 0: dx/dθ = 0, dy/dθ = 2 cos 0 = 2 ≠ 0 → vertical tangent. Point
    (2, 0). This is the rightmost point of the circle, where the tangent is
    vertical. ✓
    At θ = π/2: dx/dθ = 0, dy/dθ = 2 cos π = −2 ≠ 0 → vertical tangent. Point
    (2 cos(π/2), π/2) = (0, π/2) = the pole. The circle passes through the
    pole with a vertical tangent (the tangent line at the pole of the circle
    (x − 1)² + y² = 1 is the y-axis, which is vertical). ✓
    At θ = π and θ = 3π/2, r = 2 cos π = −2 and r = 2 cos 3π/2 = 0; the
    former gives the point (−2, π) = (2, 0) (same as θ = 0), and the latter
    gives the pole again (same as θ = π/2). These are the same physical points
    as θ = 0 and θ = π/2 due to polar non-uniqueness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONVERTING EQUATIONS IN BOTH DIRECTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CARTESIAN → POLAR

  Substitute x = r cos θ, y = r sin θ, and x² + y² = r². Simplify.

  Common conversions:

    x² + y² = a²           →  r = a               (circle at pole)
    x² + y² = 2ax          →  r = 2a cos θ        (circle through pole)
    x² + y² = 2ay          →  r = 2a sin θ        (circle through pole)
    x = a                  →  r = a sec θ         (vertical line)
    y = b                  →  r = b csc θ         (horizontal line)
    y = mx                 →  θ = tan⁻¹(m)        (line through pole)
    ax + by = c            →  r = c/(a cos θ + b sin θ)
    x² + y² = 2x + 2y      →  r = 2 cos θ + 2 sin θ  (circle)
    x² − y² = a²           →  r² cos 2θ = a²      (hyperbola)
    x²/9 + y²/4 = 1        →  r² = 36/(4 cos² θ + 9 sin² θ)  (ellipse)

POLAR → CARTESIAN

  Substitute r cos θ = x, r sin θ = y, and r² = x² + y². Often one must
  multiply both sides by r or r² first to enable the substitutions.

  Common conversions:

    r = a                  →  x² + y² = a²
    r = 2a cos θ           →  (x − a)² + y² = a²  (multiply by r first)
    r = 2a sin θ           →  x² + (y − a)² = a²  (multiply by r first)
    r = a sec θ            →  x = a              (i.e. r cos θ = a)
    r = b csc θ            →  y = b              (i.e. r sin θ = b)
    θ = α                  →  y = (tan α) x      (ray through pole)
    r = 1 + cos θ          →  (x² + y² − x)² = x² + y²  (cardioid, implicit)
    r² = a² cos 2θ         →  (x² + y²)² = a²(x² − y²)  (lemniscate)
    r = θ                  →  √(x² + y²) = tan⁻¹(y/x)  (spiral, implicit)

THE GENERAL PRINCIPLE

  Conics (circles, parabolas, ellipses, hyperbolas) have simple Cartesian
  forms; classical polar curves (cardioids, roses, lemniscates, spirals) have
  simple polar forms. Choose the representation that matches the curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. NOT CHECKING THE QUADRANT IN CARTESIAN → POLAR.
     tan⁻¹(y/x) returns an angle in (−π/2, π/2) only. For Quadrants II and III,
     the angle must be adjusted by π (adding or subtracting 180°). This is
     the most frequent error.

  2. DROPPING THE √ IN r = √(x² + y²).
     r² = x² + y², not r = x² + y². The square root is essential.

  3. MIXING DEGREES AND RADIANS.
     The formulas work in either unit as long as one is consistent. But
     calculus formulas (derivatives, area, arc length) require radians. Set
     the calculator mode and verify.

  4. ASSUMING POLAR COORDINATES ARE UNIQUE.
     A point has infinitely many representations: (r, θ + 2πk) = (r, θ) =
     (−r, θ + π). The same "point" may be expressed in infinitely many ways.

  5. FORGETTING NEGATIVE r IS ALLOWED.
     (−r, θ) is a valid polar coordinate, representing the point at distance
     |r| in the direction θ + π. Forgetting this can miss curves (inner loops,
     far petals) or produce wrong graphs.

  6. TREATING (0, θ) AS DIFFERENT POINTS FOR DIFFERENT θ.
     The pole is a single physical point. (0, 0°) = (0, π/2) = (0, π) = (0, 3π/2)
     = ... = the pole.

  7. FORGETTING THE "TRACE-ONCE" REQUIREMENT IN AREA INTEGRALS.
     The area formula A = (1/2) ∫ r² dθ must be applied over an interval that
     traces the region exactly once. Integrating over [0, 2π] for r = 2 cos θ
     double-counts the circle and gives 2π instead of π.

  8. SQUARING r INCORRECTLY.
     r² means the square of the WHOLE expression. If r = 1 + cos θ, then
     r² = (1 + cos θ)² = 1 + 2 cos θ + cos² θ, NOT 1 + cos² θ.

  9. USING DEGREES IN THE AREA FORMULA.
     A = (1/2) ∫ r² dθ requires radians. If θ is in degrees, the result must
     be adjusted by π/180 (which is equivalent to using the radian conversion).

  10. FORGETTING THE (dr/dθ)² TERM IN ARC LENGTH.
      L = ∫ √(r² + (dr/dθ)²) dθ, not ∫ r dθ. The ∫ r dθ formula is only
      valid when r is constant (a circle at the pole).

  11. CONFUSING THE POLAR AXIS WITH THE X-AXIS IN ANGLE MEASUREMENTS.
      The polar axis IS the positive x-axis by convention, but this is a
      convention, not a geometric necessity. Some navigation systems measure
      angles differently (from north, clockwise). Always state the convention.

  12. ASSUMING THAT θ = CONSTANT IS A LINE.
      In polar coordinates, θ = α is a RAY from the pole in direction α
      (r ≥ 0), NOT a full line. A full line through the pole is the union of
      two rays: θ = α and θ = α + π (or equivalently r = a line in Cartesian).

  13. CONFUSING r = a (CIRCLE) WITH r = aθ (SPIRAL).
      r = a (constant) is a circle of radius a at the pole. r = aθ is an
      Archimedean spiral. The θ dependence makes all the difference.

  14. NOT RECOGNIZING THE CURVE FAMILY.
      Polar curves have characteristic shapes and equations. Not recognizing
      the family makes it harder to choose the right interval, symmetry, and
      petal count (for roses).

  15. ASSUMING r² = a² cos(2θ) IS THE SAME AS r = a cos(2θ).
      r² = a² cos(2θ) is a lemniscate (two lobes, figure-eight).
      r = a cos(2θ) is a four-petal rose. Completely different curves.

  16. FORGETTING THE DOMAIN RESTRICTION ON LEMNISCATES.
      r² = a² cos(2θ) requires cos(2θ) ≥ 0. The curve exists only where this
      inequality holds. Outside that domain, there are no real points.

  17. INCORRECTLY CONVERTING A POLAR EQUATION WITH r ON BOTH SIDES.
      r = 2 cos θ: multiply both sides by r → r² = 2r cos θ → x² + y² = 2x.
      The multiplication by r is the key step; without it, the conversion fails.

  18. FORGETTING THAT THE AREA FORMULA ASSUMES THE CURVE IS TRACED ONCE.
      Some curves (like r = 2 cos θ) trace the same region twice if integrated
      over [0, 2π]. The trace-once interval must be determined (by symmetry or
      by finding r = 0 crossings).

  19. NOT CONVERTING THE ANSWER UNITS.
      If r is in cm, then area is in cm² and arc length in cm. Units scale
      consistently through the formulas.

  20. MISUSING THE ATAN2 CONVENTION.
      In some programming environments, atan2(y, x) returns an angle in
      (−π, π], which puts Quadrant III points in the (−π, −π/2) range. This
      is equivalent to adding 2π to get [0, 2π). Be consistent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

POLAR → CARTESIAN

  1. Convert (4, 30°) to Cartesian.
     Solution: x = 4 cos 30° = 2√3, y = 4 sin 30° = 2. Answer: (2√3, 2).

  2. Convert (6, π/3) to Cartesian.
     Solution: x = 6(1/2) = 3, y = 6(√3/2) = 3√3. Answer: (3, 3√3).

  3. Convert (5, 120°) to Cartesian.
     Solution: x = 5(−1/2) = −5/2, y = 5(√3/2) = 5√3/2. Answer: (−5/2, 5√3/2).

  4. Convert (5, 225°) to Cartesian.
     Solution: x = 5(−√2/2) = −5√2/2, y = 5(−√2/2) = −5√2/2.
     Answer: (−5√2/2, −5√2/2).

  5. Convert (4, 300°) to Cartesian.
     Solution: x = 4(1/2) = 2, y = 4(−√3/2) = −2√3. Answer: (2, −2√3).

  6. Convert (−6, π/3) to Cartesian.
     Solution: x = (−6)(1/2) = −3, y = (−6)(√3/2) = −3√3.
     Answer: (−3, −3√3).

  7. Convert (7, π/2) to Cartesian.
     Solution: (0, 7).

  8. Convert (8, 5π/6) to Cartesian.
     Solution: x = 8(−√3/2) = −4√3, y = 8(1/2) = 4. Answer: (−4√3, 4).

  9. Convert (−4, π/6) to Cartesian.
     Solution: x = (−4)(√3/2) = −2√3, y = (−4)(1/2) = −2.
     Answer: (−2√3, −2).

  10. Convert (10, 2π/3) to Cartesian.
      Solution: x = 10(−1/2) = −5, y = 10(√3/2) = 5√3. Answer: (−5, 5√3).

CARTESIAN → POLAR

  11. Convert (3, 4) to polar.
      Solution: r = 5, α = tan⁻¹(4/3) ≈ 53.13°, QI → θ ≈ 53.13°.
      Answer: (5, 53.13°).

  12. Convert (−3, 4) to polar.
      Solution: r = 5, α ≈ 53.13°, QII → θ = 180° − 53.13° = 126.87°.
      Answer: (5, 126.87°).

  13. Convert (−3, −4) to polar.
      Solution: r = 5, α ≈ 53.13°, QIII → θ = 180° + 53.13° = 233.13°.
      Answer: (5, 233.13°).

  14. Convert (3, −4) to polar.
      Solution: r = 5, α ≈ 53.13°, QIV → θ = 360° − 53.13° = 306.87°.
      Answer: (5, 306.87°) or (5, −53.13°).

  15. Convert (5, 12) to polar.
      Solution: r = 13, α = tan⁻¹(12/5) ≈ 67.38°, QI. Answer: (13, 67.38°).

  16. Convert (−5, −12) to polar.
      Solution: r = 13, α ≈ 67.38°, QIII → θ = 180° + 67.38° = 247.38°.
      Answer: (13, 247.38°).

  17. Convert (7, 0) to polar.
      Solution: (7, 0°).

  18. Convert (0, 5) to polar.
      Solution: (5, π/2) = (5, 90°).

  19. Convert (−7, 0) to polar.
      Solution: (7, π) = (7, 180°).

  20. Convert (0, −5) to polar.
      Solution: (5, 3π/2) or (5, −π/2).

  21. Convert (0, 0) to polar.
      Solution: (0, θ) for any θ (traditionally (0, 0°)).

  22. Convert (1, 1) to polar.
      Solution: r = √2, α = 45°, QI. Answer: (√2, π/4).

  23. Convert (−1, 1) to polar.
      Solution: r = √2, α = 45°, QII → θ = 135° = 3π/4.
      Answer: (√2, 3π/4).

  24. Convert (1, −1) to polar.
      Solution: r = √2, α = 45°, QIV → θ = 315° = 7π/4.
      Answer: (√2, 7π/4) or (√2, −π/4).

  25. Convert (−1, −1) to polar.
      Solution: r = √2, α = 45°, QIII → θ = 225° = 5π/4.
      Answer: (√2, 5π/4).

  26. Convert (1/2, √3/2) to polar.
      Solution: r = 1, α = 60°, QI → θ = π/3. Answer: (1, π/3).

  27. Convert (−√2/2, √2/2) to polar.
      Solution: r = 1, α = 45°, QII → θ = 135° = 3π/4.
      Answer: (1, 3π/4).

  28. Convert (2, −2) to polar.
      Solution: r = 2√2, α = 45°, QIV → θ = 315° = 7π/4.
      Answer: (2√2, 7π/4) or (2√2, −π/4).

  29. Convert (−2, 2) to polar.
      Solution: r = 2√2, α = 45°, QII → θ = 135° = 3π/4.
      Answer: (2√2, 3π/4).

  30. Convert (3, 4) to polar and verify the conversion back.
      Solution: (3, 4) → (5, 53.13°). Back to Cartesian:
      x = 5 cos 53.13° ≈ 5(0.6) = 3, y = 5 sin 53.13° ≈ 5(0.8) = 4.
      Returns (3, 4). ✓

EQUATION CONVERSIONS

  31. Convert x² + y² = 25 to polar.
      Solution: r² = 25 → r = 5.

  32. Convert x² + y² = 16 to polar.
      Solution: r = 4.

  33. Convert x = 4 to polar.
      Solution: r = 4 sec θ.

  34. Convert y = 3 to polar.
      Solution: r = 3 csc θ.

  35. Convert x + y = 6 to polar.
      Solution: r = 6/(cos θ + sin θ).

  36. Convert y = x to polar.
      Solution: θ = π/4.

  37. Convert y = x² to polar.
      Solution: r sin θ = r² cos² θ → sin θ = r cos² θ → r = sin θ / cos² θ
      = sec θ tan θ (for r ≠ 0).

  38. Convert x² + y² = 2x to polar.
      Solution: r² = 2r cos θ → r = 2 cos θ.

  39. Convert x² + y² = 4y to polar.
      Solution: r² = 4r sin θ → r = 4 sin θ.

  40. Convert x² − y² = 16 to polar.
      Solution: r² cos 2θ = 16 → r² = 16 sec 2θ.

  41. Convert r = 5 to Cartesian.
      Solution: x² + y² = 25.

  42. Convert r = 4 sec θ to Cartesian.
      Solution: r cos θ = 4 → x = 4.

  43. Convert r = 3 csc θ to Cartesian.
      Solution: r sin θ = 3 → y = 3.

  44. Convert r = 2 cos θ to Cartesian.
      Solution: r² = 2r cos θ → x² + y² = 2x → (x − 1)² + y² = 1.

  45. Convert r = 4 sin θ to Cartesian.
      Solution: r² = 4r sin θ → x² + y² = 4y → x² + (y − 2)² = 4.

  46. Convert r = 6 cos θ to Cartesian.
      Solution: x² + y² = 6x → (x − 3)² + y² = 9.

  47. Convert r² = 16 cos 2θ to Cartesian.
      Solution: (x² + y²)² = 16(x² − y²). (Lemniscate.)

  48. Convert θ = π/4 to Cartesian.
      Solution: y = x, x > 0 (first-quadrant ray).

  49. Convert r = 3 sin 2θ to Cartesian.
      Solution: r = 6 sin θ cos θ; multiply by r³: r⁴ = 6(r sin θ)(r cos θ)
      · r? Let me redo carefully. r = 6 sin θ cos θ. Multiply by r:
      r² = 6r sin θ cos θ = 6y cos θ. Still has cos θ without r. Multiply by
      r: r³ = 6(r cos θ)(r sin θ) = 6xy. Since r³ = (x² + y²)^(3/2),
      squaring gives (x² + y²)³ = 36x²y².

CALCULUS APPLICATIONS

  50. Find the area inside r = 2 on [0, 2π].
      Solution: A = (1/2) ∫₀^(2π) 4 dθ = 4π.

  51. Find the area inside r = 3 on [0, 2π].
      Solution: A = (1/2) ∫₀^(2π) 9 dθ = 9π.

  52. Find the area of r = 2 cos θ on its trace-once interval.
      Solution: Trace once on [0, π]. A = (1/2) ∫₀^π (2 cos θ)² dθ =
      (1/2) ∫₀^π 4 cos² θ dθ = 2 ∫₀^π (1 + cos 2θ)/2 dθ = [θ + (1/2) sin 2θ]₀^π
      = π. (Circle of radius 1; check π · 1² = π. ✓)

  53. Find the area of one petal of r = 2 sin(2θ).
      Solution: One petal on [0, π/2]. A_petal = (1/2) ∫₀^(π/2) 4 sin²(2θ) dθ =
      2 ∫₀^(π/2) (1 − cos 4θ)/2 dθ = ∫₀^(π/2) (1 − cos 4θ) dθ = [θ − (1/4) sin
      4θ]₀^(π/2) = π/2. Total area = 4 · π/2 = 2π.

  54. Find the area enclosed by r = 1 + cos θ.
      Solution: A = (1/2) ∫₀^(2π) (1 + cos θ)² dθ = 3π/2.

  55. Find the area enclosed by r = 2 + 2 cos θ.
      Solution: A = (1/2) ∫₀^(2π) (2 + 2 cos θ)² dθ = (1/2) ∫₀^(2π) (4 + 8 cos θ
      + 4 cos² θ) dθ = (1/2)[4θ + 8 sin θ + 2θ + sin 2θ]₀^(2π) = (1/2)(6 · 2π) =
      6π. (Cardioid a = 2; standard result 3πa²/2 = 3π · 4/2 = 6π. ✓)

  56. Find the area between r = 3 and r = 1.
      Solution: A = (1/2) ∫₀^(2π) (9 − 1) dθ = (1/2)(8)(2π) = 8π.

  57. Find the circumference of the circle r = 5.
      Solution: dr/dθ = 0. L = ∫₀^(2π) √(25 + 0) dθ = 5(2π) = 10π.

  58. Find the arc length of the cardioid r = 1 + cos θ (over [0, 2π]).
      Solution: dr/dθ = −sin θ.
      r² + (dr/dθ)² = (1 + cos θ)² + sin² θ = 1 + 2 cos θ + cos² θ + sin² θ
                    = 1 + 2 cos θ + 1 = 2 + 2 cos θ = 2(1 + cos θ)
                    = 4 cos²(θ/2).
      √(r² + (dr/dθ)²) = 2|cos(θ/2)|. On [0, 2π], cos(θ/2) changes sign at θ = π.
      L = ∫₀^π 2 cos(θ/2) dθ + ∫_π^(2π) 2|cos(θ/2)| dθ
        = [4 sin(θ/2)]₀^π + [−4 sin(θ/2)]_π^(2π)
        = 4 sin(π/2) − 4 sin(0) + (−4 sin(π) + 4 sin(π/2))
        = 4 + 0 + (−0 + 4) = 8.
      The cardioid r = 1 + cos θ has total arc length 8. (Standard result for
      r = a(1 + cos θ): L = 8a; here a = 1, so L = 8. ✓)

  59. Find the slope of the tangent to r = 2 sin θ at θ = π/4.
      Solution: r = 2 sin θ, dr/dθ = 2 cos θ.
      dx/dθ = (2 cos θ) cos θ − (2 sin θ) sin θ = 2(cos² θ − sin² θ) = 2 cos 2θ.
      dy/dθ = (2 cos θ) sin θ + (2 sin θ) cos θ = 4 sin θ cos θ = 2 sin 2θ.
      At θ = π/4: dx/dθ = 2 cos(π/2) = 0, dy/dθ = 2 sin(π/2) = 2.
      dy/dx = 2/0 = undefined → vertical tangent.
      Check: the point is (2 sin(π/4), π/4) = (√2, π/4), Cartesian (1, 1). The
      circle r = 2 sin θ has center (0, 1) and radius 1; the point (1, 1) is
      the rightmost point of the circle, where the tangent is vertical. ✓

  60. Find where r = 1 + cos θ has a horizontal tangent.
      Solution: dy/dθ = (dr/dθ) sin θ + r cos θ = (−sin θ) sin θ + (1 + cos θ)
      cos θ = −sin² θ + cos θ + cos² θ = cos² θ − sin² θ + cos θ = cos 2θ +
      cos θ = 2 cos² θ + cos θ − 1 = (2 cos θ − 1)(cos θ + 1).
      dy/dθ = 0 → cos θ = 1/2 or cos θ = −1.
      θ = π/3, 5π/3 (cos θ = 1/2), or θ = π (cos θ = −1).
      At θ = π: r = 1 + (−1) = 0, the cusp a singular point (both dx/dθ and
      dy/dθ vanish). Not a regular horizontal tangent.
      At θ = π/3: r = 1 + 1/2 = 3/2. Check dx/dθ = (−sin θ) cos θ − (1 +
      cos θ) sin θ = −2 sin θ cos θ − sin θ = −sin θ(2 cos θ + 1). At
      θ = π/3: −(√3/2)(1 + 1) = −√3 ≠ 0. So horizontal tangent at θ = π/3.
      At θ = 5π/3: −(−√3/2)(2(1/2) + 1) = (√3/2)(2) = √3 ≠ 0. So horizontal
      tangent at θ = 5π/3.
      Horizontal tangents at θ = π/3 (point (3/2, π/3)) and θ = 5π/3 (point
      (3/2, 5π/3)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    Polar coordinates (r, θ): r = signed distance from pole (origin),
                              θ = angle from polar axis (positive x-axis).

  CONVERSION POLAR → CARTESIAN
    x = r cos θ
    y = r sin θ

  CONVERSION CARTESIAN → POLAR
    r = √(x² + y²)
    α = tan⁻¹(|y|/|x|)  (reference angle)
    Quadrant I:   θ = α
    Quadrant II:  θ = π − α
    Quadrant III: θ = π + α
    Quadrant IV:  θ = 2π − α  (or θ = −α)

  FUNDAMENTAL RELATIONSHIP
    r² = x² + y²

  SPECIAL CASES
    (x, 0), x > 0:  θ = 0
    (x, 0), x < 0:  θ = π
    (0, y), y > 0:  θ = π/2
    (0, y), y < 0:  θ = 3π/2
    (0, 0):         r = 0, θ arbitrary (the pole)

  NON-UNIQUENESS
    (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)  for any integer k
    (0, θ) = (0, θ')  for any angles θ, θ' (the pole)

  NEGATIVE RADIUS
    (−r, θ) = (r, θ + π)
    The point (−r, θ) is on the opposite ray, at distance |r|.

  ANGLE CONVENTION
    Positive: counterclockwise
    Negative: clockwise
    Radians: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 360° = 2π

  STANDARD CURVE FAMILIES
    r = a                       circle at pole (radius a)
    r = 2a cos θ                circle through pole, center (a, 0), radius a
    r = 2a sin θ                circle through pole, center (0, a), radius a
    r = aθ                      Archimedean spiral
    r = a e^(bθ)                logarithmic spiral
    r = a cos(nθ), a sin(nθ)    rose: n petals (n odd) or 2n petals (n even)
    r = a(1 ± cos θ)            cardioid (heart pointing right/left)
    r = a(1 ± sin θ)            cardioid (heart pointing up/down)
    r = a + b cos θ, a + b sin θ  limaçon (four cases by |a| vs. |b|)
    r² = a² cos 2θ              lemniscate (horizontal lobes)
    r² = a² sin 2θ              lemniscate (diagonal lobes)

  LIMAÇON CLASSIFICATION
    |a| < |b|          inner loop
    |a| = |b|          cardioid
    |b| < |a| < 2|b|   dimpled limaçon
    |a| ≥ 2|b|         convex limaçon

  ROSE PETAL COUNT
    n odd  →  n petals
    n even →  2n petals

  TRACE-ONCE INTERVALS
    r = a                       [0, 2π)
    r = 2a cos θ                [−π/2, π/2] or [0, π]
    r = 2a sin θ                [0, π]
    r = a(1 + cos θ)            [0, 2π)
    r = a sin(nθ), n odd        [0, π]
    r = a sin(nθ), n even       [0, 2π]
    r² = a² cos 2θ (one lobe)   [−π/4, π/4]

  CALCULUS FORMULAS
    Area:             A = (1/2) ∫ₐᵇ r² dθ
    Area between:     A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ
    Arc length:       L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ
    Slope:            dy/dx = (dy/dθ)/(dx/dθ)

  COMMON EQUATION CONVERSIONS
    x² + y² = a²  ↔  r = a
    x = a         ↔  r = a sec θ
    y = b         ↔  r = b csc θ
    x² + y² = 2ax ↔  r = 2a cos θ
    x² + y² = 2ay ↔  r = 2a sin θ
    y = mx        ↔  θ = tan⁻¹(m)
    r² = a² cos 2θ ↔ (x² + y²)² = a²(x² − y²)  (lemniscate)

  COMMON MISTAKES
    - Not checking the quadrant in Cartesian → polar
    - Dropping the √ in r = √(x² + y²)
    - Mixing degrees and radians
    - Assuming polar coordinates are unique
    - Forgetting negative r is allowed
    - Treating (0, θ) as different points for different θ
    - Not respecting the trace-once requirement in area integrals
    - Squaring r incorrectly (must square the whole expression)
    - Using degrees in the area formula
    - Forgetting the (dr/dθ)² term in arc length
    - Confusing θ = const (ray) with a full line
    - Confusing r = a (circle) with r = aθ (spiral)
    - Assuming r² = a² cos 2θ is the same as r = a cos 2θ
    - Forgetting the domain restriction on lemniscates
    - Not multiplying by r in equation conversions where needed
    - Forgetting the trace-once requirement for r = 2 cos θ

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The polar coordinate system describes points using a distance (r) and a
direction (θ) rather than a horizontal and a vertical displacement (x, y).
Think of it as a compass-and-ruler description: turn to angle θ, then walk
distance r. The Cartesian system is a grid description: go right/left by x,
then up/down by y. The two describe the same plane, and the conversion
formulas connect them.

The five operational truths:

  1. THE CONVERSION FORMULAS ARE THE BRIDGE.
     x = r cos θ, y = r sin θ, r² = x² + y², tan θ = y/x. From polar to
     Cartesian, the formulas are direct substitutions. From Cartesian to polar,
     the radius is the Pythagorean distance and the angle requires a quadrant
     adjustment (the inverse tangent only returns Quadrants I and IV).

  2. POLAR COORDINATES ARE NOT UNIQUE.
     (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk) for any integer k. The pole
     (0, θ) is the same physical point for every θ. This non-uniqueness is the
     source of everything subtle about polar coordinates: curves that trace the
     same region multiple times, negative-radius traces, intersections that
     the naive equation misses, and equations that look different but describe
     the same curve.

  3. NEGATIVE RADIUS IS THE ENGINE OF POLAR CURVE RICHNESS.
     (−r, θ) = (r, θ + π). When r changes sign along a curve, the curve
     sweeps through the pole and re-emerges on the opposite side. This is what
     creates the inner loop of a limaçon, the two halves of a rose petal, the
     full trace of the circle r = 2 cos θ, and the geometric richness of polar
     curves. The negative-radius rule must be internalized before working with
     polar curves.

  4. THE STANDARD CURVE FAMILIES HAVE SIMPLE POLAR EQUATIONS.
     Circles (r = a, r = 2a cos θ, r = 2a sin θ), spirals (r = aθ, r = a e^(bθ)),
     roses (r = a cos(nθ), a sin(nθ) n petals if n odd, 2n if n even),
     cardioids (r = a(1 ± cos θ), a(1 ± sin θ)), limaçons (r = a + b cos θ,
     four shape cases), lemniscates (r² = a² cos 2θ, r² = a² sin 2θ). Each
     family has a characteristic shape, trace-once interval, and landmark
     points. Recognizing the family makes polar problems predictable.

  5. CALCULUS FORMULAS ARE BUILT ON THE POLAR GEOMETRY.
     Area A = (1/2) ∫ r² dθ (from summing infinitesimal circular sectors).
     Arc length L = ∫ √(r² + (dr/dθ)²) dθ (from Pythagorean combination of
     radial and angular infinitesimals). Slope dy/dx = (dy/dθ)/(dx/dθ)
     (from the parametric-slope formula). These formulas must be applied over
     the correct "trace-once" interval and in radians; the geometry of each
     curve family determines the interval.

The deepest insight: polar coordinates are not just an alternative
representation of the plane; they are a different geometric framework. The
Cartesian grid emphasizes translations (vertical and horizontal movement);
the polar grid emphasizes rotations and radial scaling. When a problem is
naturally about circles, spirals, or rotationally symmetric shapes, polar
coordinates often convert a complicated Cartesian calculation into a simple
one. Choosing the coordinate system to match the geometry is a core skill of
calculus.

Master the conversion formulas, the non-uniqueness rules, the negative-radius
rule, the standard curve families, and the calculus formulas, and the polar
coordinate system becomes a powerful tool for describing and analyzing
rotationally symmetric curves. The reward is a set of formulas (area, arc
length, slope) that are as clean in polar coordinates as their Cartesian
counterparts often cleaner, because the curves they are applied to have
simpler polar equations.
  `,
  examples: [
    "(4, 30°) → Cartesian: (2√3, 2)",
    "(6, π/3) → Cartesian: (3, 3√3)",
    "(5, 120°) → Cartesian: (−5/2, 5√3/2)",
    "(5, 225°) → Cartesian: (−5√2/2, −5√2/2)",
    "(4, 300°) → Cartesian: (2, −2√3)",
    "(−6, π/3) → Cartesian: (−3, −3√3)",
    "(7, π/2) → Cartesian: (0, 7)",
    "(8, 5π/6) → Cartesian: (−4√3, 4)",
    "(3, 4) → Polar: (5, 53.13°)",
    "(−3, 4) → Polar: (5, 126.87°)",
    "(−3, −4) → Polar: (5, 233.13°)",
    "(3, −4) → Polar: (5, 306.87°)",
    "(5, 12) → Polar: (13, 67.38°)",
    "(7, 0) → Polar: (7, 0°)",
    "(0, 5) → Polar: (5, 90°)",
    "(−7, 0) → Polar: (7, 180°)",
    "(0, −5) → Polar: (5, 270°)",
    "(0, 0) → Polar: (0, θ) for any θ",
    "(1, 1) → Polar: (√2, 45°)",
    "(−1, 1) → Polar: (√2, 135°)",
    "(1, −1) → Polar: (√2, 315°)",
    "(−1, −1) → Polar: (√2, 225°)",
    "(1/2, √3/2) → Polar: (1, π/3)",
    "(−√2/2, √2/2) → Polar: (1, 3π/4)",
    "Conversion formulas: x = r cos θ, y = r sin θ, r² = x² + y², tan θ = y/x",
    "Quadrant adjustment: QI θ = α; QII θ = π − α; QIII θ = π + α; QIV θ = 2π − α",
    "Reference angle: α = tan⁻¹(|y|/|x|)",
    "Polar non-uniqueness: (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)",
    "Negative radius: (−r, θ) = (r, θ + π)",
    "Pole: (0, θ) = (0, θ') for any angles θ, θ'",
    "Angle convention: positive = counterclockwise; negative = clockwise",
    "Radians: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 360° = 2π",
    "r = 3 → circle of radius 3 centered at pole",
    "r = θ → Archimedean spiral (radial gap 2π per turn)",
    "r = 3 cos(2θ) → four-petal rose (n = 2 even → 2n = 4 petals)",
    "r = 2 sin(3θ) → three-petal rose (n = 3 odd → 3 petals)",
    "r = 1 + cos θ → cardioid pointing right; cusp at θ = π",
    "r = 1 + 2 cos θ → limaçon with inner loop (|a| = 1 < 2 = |b|)",
    "r = 3 + 2 cos θ → dimpled limaçon (|b| = 2 < |a| = 3 < 4 = 2|b|)",
    "r = 5 + 2 cos θ → convex limaçon (|a| = 5 ≥ 4 = 2|b|)",
    "r² = 4 cos(2θ) → lemniscate with horizontal lobes; max |r| = 2",
    "r² = 9 sin(2θ) → lemniscate with diagonal lobes; max |r| = 3",
    "Rose petal count: n odd → n petals; n even → 2n petals",
    "Trace-once interval for r = 2 cos θ: [−π/2, π/2] or [0, π]",
    "Trace-once interval for r = 2 sin θ: [0, π]",
    "Trace-once interval for r = a(1 + cos θ): [0, 2π)",
    "x² + y² = 25 → Polar: r = 5",
    "x = 4 → Polar: r = 4 sec θ",
    "y = 3 → Polar: r = 3 csc θ",
    "x + y = 6 → Polar: r = 6/(cos θ + sin θ)",
    "y = x → Polar: θ = π/4",
    "x² + y² = 2x → Polar: r = 2 cos θ",
    "x² + y² = 4y → Polar: r = 4 sin θ",
    "x² − y² = 16 → Polar: r² = 16 sec 2θ",
    "r = 5 → Cartesian: x² + y² = 25",
    "r = 4 sec θ → Cartesian: x = 4",
    "r = 3 csc θ → Cartesian: y = 3",
    "r = 2 cos θ → Cartesian: (x − 1)² + y² = 1",
    "r = 4 sin θ → Cartesian: x² + (y − 2)² = 4",
    "r = 6 cos θ → Cartesian: (x − 3)² + y² = 9",
    "r² = 16 cos 2θ → Cartesian: (x² + y²)² = 16(x² − y²)  (lemniscate)",
    "θ = π/4 → Cartesian: y = x, x > 0 (first-quadrant ray)",
    "r = 3 sin 2θ → Cartesian: (x² + y²)³ = 36x²y²",
    "Area formula: A = (1/2) ∫ₐᵇ r² dθ",
    "Area of r = 2 on [0, 2π]: A = 4π (matches π·2² = 4π)",
    "Area of r = 2 cos θ: A = π (circle of radius 1)",
    "Area of one petal of r = 2 sin(2θ): π/2; total: 2π",
    "Area of cardioid r = 1 + cos θ: 3π/2",
    "Area of cardioid r = 2 + 2 cos θ: 6π",
    "Area between r = 3 and r = 1: 8π",
    "Arc length formula: L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ",
    "Circumference of r = 5: L = 10π",
    "Arc length of cardioid r = 1 + cos θ: L = 8",
    "Slope formula: dy/dx = (dy/dθ)/(dx/dθ)",
    "Slope of r = 2 cos θ at θ = π/4: dy/dx = 0 (horizontal tangent)",
    "Vertical tangent of r = 2 cos θ at θ = 0 (point (2, 0))",
    "Slope of r = 2 sin θ at θ = π/4: vertical tangent (dx/dθ = 0)",
    "Horizontal tangents of r = 1 + cos θ at θ = π/3 and 5π/3",
    "Derivation of area: infinitesimal sectors of area (1/2) r² dθ",
    "Derivation of arc length: ds = √(dr² + r² dθ²) = √(r² + (dr/dθ)²) dθ",
    "Derivation of slope: chain rule dy/dx = (dy/dθ)/(dx/dθ)",
    "Warning: tan⁻¹(y/x) returns Quadrants I and IV only; adjust manually for II and III",
    "Warning: r = √(x² + y²), not x² + y²",
    "Warning: mixing degrees and radians produces wrong answers in calculus formulas",
    "Warning: a point has infinitely many polar representations",
    "Warning: negative r is allowed; (−r, θ) = (r, θ + π)",
    "Warning: the pole (0, θ) is a single point for all θ",
    "Warning: the area formula requires the trace-once interval",
    "Warning: r² must square the whole expression r = f(θ)",
    "Warning: area formula requires radians",
    "Warning: arc length includes the (dr/dθ)² term",
    "Warning: θ = α (constant) is a ray, not a full line",
    "Warning: r = a (circle) ≠ r = aθ (spiral)",
    "Warning: r² = a² cos 2θ (lemniscate) ≠ r = a cos 2θ (4-petal rose)",
    "Warning: lemniscate r² = a² cos 2θ exists only where cos 2θ ≥ 0",
    "Warning: converting r = 2 cos θ to Cartesian requires multiplying by r first",
    "Warning: converting θ = const to Cartesian requires noting the ray direction",
    "Warning: check the quadrant adjustment in Cartesian → polar conversions",
    "Warning: (r, θ) and (−r, θ + π) describe the same point do not double-count",
  ],
};

export default topic;