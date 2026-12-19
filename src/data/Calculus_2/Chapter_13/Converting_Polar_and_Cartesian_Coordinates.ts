// filename: ConvertingPolarAndCartesianCoordinates.ts

const topic = {
  id: "converting-polar-and-cartesian-coordinates",
  title: "Converting Polar and Cartesian Coordinates",
  summary:
    "An expanded, self-contained guide to converting between polar and Cartesian coordinate systems. It develops the geometry of both systems, the right-triangle derivation of x = r cos θ and y = r sin θ, the Pythagorean-plus-inverse-tangent method for the reverse direction, the quadrant-adjustment rules and the atan2 function, the special cases on the axes and at the origin, the multiple-representation non-uniqueness of polar coordinates, the conversion of entire equations in both directions, the standard polar curve families in Cartesian form, worked examples for every case, common mistakes, a practice set with solutions, and a quick-reference sheet.",
  details: `
The polar coordinate system and the Cartesian coordinate system are two different
ways of describing the location of a point in a plane. The Cartesian system uses
a horizontal and a vertical displacement; the polar system uses a distance from
the origin and a direction. Converting between the two is a foundational skill
because polar curves, polar area, polar arc length and many applications of
calculus are built on the ability to move freely between the two descriptions.

This guide develops the geometry of both systems, the conversion formulas in
both directions, the quadrant rules, the special cases, the conversion of whole
equations, and the standard curve families.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES   WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the Cartesian coordinate plane: x-axis, y-axis, origin, and the four
    quadrants;
  - the polar coordinate system: pole (the origin), polar axis (the positive
    x-axis), radius r, and angle θ;
  - right-triangle trigonometry: sin θ = opposite/hypotenuse,
    cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent;
  - the Pythagorean theorem: a² + b² = c²;
  - the unit circle and the standard angle values (0°, 30°, 45°, 60°, 90°,
    180°, 270°, 360°);
  - the radian measure: 180° = π, 360° = 2π, 90° = π/2, 60° = π/3, 45° = π/4,
    30° = π/6;
  - the inverse tangent function tan⁻¹ (also written arctan), with its range
    of (−π/2, π/2), and the fact that it returns an angle only in Quadrants I
    and IV;
  - the sign conventions in each quadrant:
      Quadrant I:   x > 0, y > 0
      Quadrant II:  x < 0, y > 0
      Quadrant III: x < 0, y < 0
      Quadrant IV:  x > 0, y < 0.

The single most important prerequisite is the quadrant-sign pattern, because
the conversion from Cartesian to polar is mostly about correcting the angle
that the inverse tangent returns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. UNDERSTANDING THE TWO COORDINATE SYSTEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CARTESIAN COORDINATES   (x, y)

A point in the Cartesian plane is specified by an ordered pair (x, y), where

  - x is the signed horizontal displacement from the y-axis (positive to the
    right, negative to the left);
  - y is the signed vertical displacement from the x-axis (positive upward,
    negative downward).

For example, the point (3, 4) means: move 3 units right and 4 units up from
the origin. The point (−3, 4) means: move 3 units left and 4 units up.

The Cartesian system has a rectangular grid structure: vertical lines x =
const and horizontal lines y = const. This is why areas and lengths in
Cartesian coordinates are computed with vertical or horizontal strips.

POLAR COORDINATES   (r, θ)

A point in the polar plane is specified by an ordered pair (r, θ), where

  - r is the signed distance from the pole (the origin). Positive r means
    "in the direction θ"; negative r means "in the direction θ + π" (opposite
    direction);
  - θ is the angle measured counterclockwise from the polar axis (the positive
    x-axis).

For example, the point (5, 45°) means: rotate 45° counterclockwise from the
positive x-axis, then move 5 units outward. The point (5, −45°) means: rotate
45° clockwise from the positive x-axis, then move 5 units outward   the same
point as (5, 315°) or as (5, 45°) with negative angle convention.

The polar system has a circular grid structure: circles r = const centered at
the pole and rays θ = const emanating from the pole. This is why areas and
lengths in polar coordinates are computed with circular sectors.

A crucial non-uniqueness: unlike Cartesian coordinates, which represent each
point uniquely, polar coordinates can represent the same point in infinitely
many ways. For example, the point (5, 45°) is also:

  (5, 45° + 360°) = (5, 405°)
  (5, 45° − 360°) = (5, −315°)
  (−5, 45° + 180°) = (−5, 225°)
  (−5, 45° − 180°) = (−5, −135°)

All four describe the same physical point. This non-uniqueness must be kept in
mind when converting and when interpreting polar equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GEOMETRIC CONNECTION   RIGHT-TRIANGLE DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Imagine a point P with polar coordinates (r, θ). Draw the following:

  - The segment from the origin O to P. Its length is |r| (or r if r > 0).
  - The vertical segment from P down (or up) to the x-axis. Its length is |y|.
  - The horizontal segment from the origin along the x-axis to the base of
    that vertical segment. Its length is |x|.

These three segments form a right triangle with:

  - hypotenuse = r (the distance from the origin to P);
  - horizontal leg = x (the x-coordinate of P, with sign);
  - vertical leg = y (the y-coordinate of P, with sign);
  - angle at the origin = θ (measured from the positive x-axis to the
    segment OP).

Applying the right-triangle trigonometric ratios:

  cos θ = (adjacent) / (hypotenuse) = x / r   ⇒   x = r cos θ,
  sin θ = (opposite) / (hypotenuse) = y / r   ⇒   y = r sin θ.

The ratio of the legs gives the tangent:

  tan θ = (opposite) / (adjacent) = y / x.

The Pythagorean theorem gives the hypotenuse:

  r² = x² + y²   ⇒   r = √(x² + y²).

These four equations are the complete conversion toolkit:

  x = r cos θ
  y = r sin θ
  r² = x² + y²
  tan θ = y / x

Caveat about negative r. The derivation assumed r > 0 so that the hypotenuse
length equals r. If r < 0, the point P lies in the direction θ + π, so the
right-triangle picture is rotated by 180°. Nevertheless, the algebraic
identities

  x = r cos θ,   y = r sin θ

hold for ANY real r (positive, negative, or zero), because cos and sin are
periodic. For example, (r, θ) = (−5, 45°) gives

  x = (−5) cos 45° = (−5)(√2/2) = −5√2/2,
  y = (−5) sin 45° = (−5)(√2/2) = −5√2/2,

which is the point (−5√2/2, −5√2/2). This is the same as (5, 225°), which
gives x = 5 cos 225° = 5(−√2/2) = −5√2/2 and y = 5 sin 225° = 5(−√2/2) = −5√2/2.
So the formulas are universally valid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. CONVERTING POLAR → CARTESIAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To convert (r, θ) to (x, y):

  x = r cos θ
  y = r sin θ

This direction is straightforward: substitute the values and evaluate the
trigonometric functions. There is no quadrant ambiguity in this direction,
because the signs of cos θ and sin θ automatically determine the signs of x
and y.

Worked example 3.1 (degrees, Quadrant I)
  Convert (4, 30°) to Cartesian.
    x = 4 cos 30° = 4(√3/2) = 2√3
    y = 4 sin 30° = 4(1/2) = 2
  Answer: (2√3, 2).   (Check: 2√3 ≈ 3.464, 2 > 0, Quadrant I. ✔)

Worked example 3.2 (radians, Quadrant I)
  Convert (6, π/3) to Cartesian.
    x = 6 cos(π/3) = 6(1/2) = 3
    y = 6 sin(π/3) = 6(√3/2) = 3√3
  Answer: (3, 3√3).   (Check: 3 > 0, 3√3 ≈ 5.196 > 0, Quadrant I. ✔)

Worked example 3.3 (Quadrant II)
  Convert (5, 120°) to Cartesian.
    x = 5 cos 120° = 5(−1/2) = −5/2
    y = 5 sin 120° = 5(√3/2) = 5√3/2
  Answer: (−5/2, 5√3/2).   (Check: x < 0, y > 0, Quadrant II. ✔)

Worked example 3.4 (Quadrant III)
  Convert (5, 225°) to Cartesian.
    x = 5 cos 225° = 5(−√2/2) = −5√2/2
    y = 5 sin 225° = 5(−√2/2) = −5√2/2
  Answer: (−5√2/2, −5√2/2).   (Check: x < 0, y < 0, Quadrant III. ✔)

Worked example 3.5 (Quadrant IV)
  Convert (4, 300°) to Cartesian.
    x = 4 cos 300° = 4(1/2) = 2
    y = 4 sin 300° = 4(−√3/2) = −2√3
  Answer: (2, −2√3).   (Check: x > 0, y < 0, Quadrant IV. ✔)

Worked example 3.6 (negative r)
  Convert (−6, π/3) to Cartesian.
    x = (−6) cos(π/3) = (−6)(1/2) = −3
    y = (−6) sin(π/3) = (−6)(√3/2) = −3√3
  Answer: (−3, −3√3).   (Check: this is Quadrant III. The same point as
  (6, π/3 + π) = (6, 4π/3): x = 6 cos 4π/3 = 6(−1/2) = −3,
  y = 6 sin 4π/3 = 6(−√3/2) = −3√3. ✔)

Worked example 3.7 (angle on an axis)
  Convert (7, π/2) to Cartesian.
    x = 7 cos(π/2) = 7 · 0 = 0
    y = 7 sin(π/2) = 7 · 1 = 7
  Answer: (0, 7)   on the positive y-axis.

Worked example 3.8 (the origin)
  Convert (0, θ) to Cartesian for any θ.
    x = 0 cos θ = 0,   y = 0 sin θ = 0.
  Answer: (0, 0)   the origin. Note: the polar representation of the origin is
  (0, θ) for ANY θ, which is the deepest form of polar non-uniqueness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CONVERTING CARTESIAN → POLAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To convert (x, y) to (r, θ):

  Step 1:  r = √(x² + y²)   (always non-negative).
  Step 2:  Find the reference angle α = tan⁻¹(|y| / |x|) in (0, π/2)   the
           angle of the triangle ignoring signs.
  Step 3:  Adjust α to θ using the quadrant signs of (x, y):

           Quadrant I   (x > 0, y > 0):   θ = α
           Quadrant II  (x < 0, y > 0):   θ = π − α
           Quadrant III (x < 0, y < 0):   θ = π + α
           Quadrant IV  (x > 0, y < 0):   θ = 2π − α   (or equivalently θ = −α)

  Step 4:  Special cases on the axes:
           (x, 0) with x > 0:   θ = 0
           (0, y) with y > 0:   θ = π/2
           (x, 0) with x < 0:   θ = π
           (0, y) with y < 0:   θ = 3π/2
           (0, 0):              r = 0, θ arbitrary

  Step 5:  Write the answer as (r, θ). You may add or subtract 2π to θ to put
           it in a preferred range (for example, [0, 2π) or (−π, π]).

The reason for the quadrant adjustment. The inverse tangent function tan⁻¹
returns a value in the open interval (−π/2, π/2). So tan⁻¹(y/x) with y/x > 0
returns an angle in Quadrant I, and tan⁻¹(y/x) with y/x < 0 returns an angle
in Quadrant IV. In particular, tan⁻¹(y/x) NEVER returns an angle in Quadrant
II or III. The signs of x and y decide which quadrant the actual point lives
in, so you must adjust manually. This is the single most important thing to
remember about Cartesian → polar conversion.

Using atan2. In most programming environments, a two-argument arctangent
function atan2(y, x) automatically returns the correct quadrant angle in
(−π, π]. Its value is:

  atan2(y, x) = θ such that tan θ = y/x, with θ in the right quadrant.

Formally:

  atan2(y, x) = tan⁻¹(y/x)          if x > 0
              = tan⁻¹(y/x) + π       if x < 0, y ≥ 0
              = tan⁻¹(y/x) − π       if x < 0, y < 0
              = π/2                  if x = 0, y > 0
              = −π/2                 if x = 0, y < 0
              = 0                    if x = 0, y = 0 (convention; sometimes
                                       undefined or NaN)

Using atan2 avoids the manual quadrant adjustment and is recommended in
computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FOUR QUADRANTS   SIGN TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  QUADRANT   x     y     θ RANGE         ADJUSTMENT FROM α
  ─────────  ────  ────  ──────────────  ──────────────────────────────
  I          +     +     0° to 90°       θ = α
  II         −     +     90° to 180°     θ = 180° − α  (π − α in radians)
  III        −     −     180° to 270°    θ = 180° + α  (π + α)
  IV         +     −     270° to 360°    θ = 360° − α  (2π − α)

Here α is the reference angle α = tan⁻¹(|y| / |x|), always in (0°, 90°) or
(0, π/2).

Alternative form (range (−π, π]):

  Quadrant I:   θ = α               (0 to π/2)
  Quadrant II:  θ = π − α           (π/2 to π)
  Quadrant III: θ = −(π − α) = α − π  (−π to −π/2)
  Quadrant IV:  θ = −α              (−π/2 to 0)

Both conventions are valid; the choice depends on whether you prefer θ ∈ [0,
2π) or θ ∈ (−π, π].

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLES   CARTESIAN → POLAR, ALL FOUR QUADRANTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example 6.1 (Quadrant I)
  Convert (3, 4) to polar.
    r = √(3² + 4²) = √(9 + 16) = √25 = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    Signs: x > 0, y > 0 ⇒ Quadrant I. θ = α ≈ 53.13° = 0.9273 rad.
  Answer: (5, 53.13°) or (5, 0.9273 rad).

Worked example 6.2 (Quadrant II)
  Convert (−3, 4) to polar.
    r = √((−3)² + 4²) = √25 = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    Signs: x < 0, y > 0 ⇒ Quadrant II.
    θ = 180° − 53.13° = 126.87° = 2.2143 rad.
  Answer: (5, 126.87°) or (5, 2.2143 rad).
  Common error: writing θ = tan⁻¹(4/(−3)) ≈ −53.13° = −0.9273 rad. That is
  in Quadrant IV (which would be the point (3, −4))   WRONG quadrant for
  (−3, 4). The correction 180° − α is essential.

Worked example 6.3 (Quadrant III)
  Convert (−3, −4) to polar.
    r = √((−3)² + (−4)²) = √25 = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    Signs: x < 0, y < 0 ⇒ Quadrant III.
    θ = 180° + 53.13° = 233.13° = 4.0690 rad.
  Answer: (5, 233.13°) or (5, 4.0690 rad).
  Alternative (range (−π, π]): θ = −(180° − 53.13°) = −126.87° = −2.2143 rad.
  Either representation is valid.

Worked example 6.4 (Quadrant IV)
  Convert (3, −4) to polar.
    r = √(3² + (−4)²) = √25 = 5.
    α = tan⁻¹(4/3) ≈ 53.13°.
    Signs: x > 0, y < 0 ⇒ Quadrant IV.
    θ = 360° − 53.13° = 306.87° = 5.3561 rad.
  Answer: (5, 306.87°) or (5, 5.3561 rad).
  Alternative (negative angle): θ = −53.13° = −0.9273 rad. This is a valid
  representation because θ and θ − 360° describe the same direction. In
  quadrant IV, tan⁻¹(y/x) = tan⁻¹(−4/3) ≈ −53.13° actually gives the right
  angle directly (as a negative value), because Quadrant IV IS the range of
  the inverse tangent's negative branch. So the correction here is optional;
  both 306.87° and −53.13° describe the same direction.

Worked example 6.5 (positive x-axis)
  Convert (7, 0) to polar.
    r = 7, θ = 0° (or 0 rad).
  Answer: (7, 0°) or (7, 0).

Worked example 6.6 (positive y-axis)
  Convert (0, 5) to polar.
    r = 5, θ = 90° (π/2 rad).
  Answer: (5, 90°) or (5, π/2).

Worked example 6.7 (negative x-axis)
  Convert (−7, 0) to polar.
    r = 7, θ = 180° (π rad).
  Answer: (7, 180°) or (7, π).
  Alternative: (−7, 0°) is also valid, since negative r flips direction 180°.

Worked example 6.8 (negative y-axis)
  Convert (0, −5) to polar.
    r = 5, θ = 270° (3π/2 rad) or −90° (−π/2 rad).
  Answer: (5, 270°) or (5, 3π/2), or equivalently (5, −90°).

Worked example 6.9 (the origin)
  Convert (0, 0) to polar.
    r = 0, θ arbitrary (traditionally θ = 0 is written, but any angle works).
  Answer: (0, 0°), or (0, θ) for any θ.

Worked example 6.10 (a Pythagorean triple)
  Convert (5, 12) to polar.
    r = √(5² + 12²) = √(25 + 144) = √169 = 13.
    α = tan⁻¹(12/5) ≈ 67.38°.
    Quadrant I ⇒ θ ≈ 67.38°.
  Answer: (13, 67.38°).

Worked example 6.11 (negative both signs)
  Convert (−5, −12) to polar.
    r = √(25 + 144) = 13.
    α = tan⁻¹(12/5) ≈ 67.38°.
    Quadrant III ⇒ θ = 180° + 67.38° = 247.38°.
  Answer: (13, 247.38°).

Worked example 6.12 (a unit-circle point)
  Convert (1/2, √3/2) to polar.
    r = √(1/4 + 3/4) = √1 = 1.
    α = tan⁻¹((√3/2)/(1/2)) = tan⁻¹(√3) = 60° (π/3 rad).
    Quadrant I ⇒ θ = 60° = π/3 rad.
  Answer: (1, 60°) or (1, π/3).

Worked example 6.13 (another unit-circle point)
  Convert (−√2/2, √2/2) to polar.
    r = √(1/2 + 1/2) = 1.
    α = tan⁻¹((√2/2)/(√2/2)) = tan⁻¹(1) = 45° (π/4).
    Quadrant II ⇒ θ = 180° − 45° = 135° (3π/4 rad).
  Answer: (1, 135°) or (1, 3π/4).

Worked example 6.14 (irrational angle)
  Convert (1, 1) to polar.
    r = √(1 + 1) = √2.
    α = tan⁻¹(1/1) = 45° (π/4 rad).
    Quadrant I ⇒ θ = 45°.
  Answer: (√2, 45°) or (√2, π/4).

Worked example 6.15 (radian answer)
  Convert (−2, 2) to polar.
    r = √(4 + 4) = 2√2.
    α = tan⁻¹(2/2) = 45° = π/4 rad.
    Quadrant II ⇒ θ = π − π/4 = 3π/4 rad.
  Answer: (2√2, 3π/4).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SPECIAL CASES ON THE AXES AND AT THE ORIGIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CARTESIAN POINT   POLAR FORM              NOTES
  ───────────────   ────────────────────    ──────────────────────────
  (x, 0), x > 0     (x, 0°)                positive x-axis
  (x, 0), x < 0     (|x|, 180°)            negative x-axis
  (0, y), y > 0     (y, 90°)               positive y-axis
  (0, y), y < 0     (|y|, 270°)            negative y-axis
  (0, 0)            (0, θ) for any θ       the origin (infinitely many
                                            representations)
  (0, 0)            (0, 0°) by convention  conventional choice

These special cases are important because the general formula tan θ = y/x
breaks down when x = 0 (division by zero). The adjustment is to use the sign
of y directly:

  x = 0, y > 0  ⇒  θ = π/2,
  x = 0, y < 0  ⇒  θ = 3π/2 (or −π/2).

Likewise, x = 0 and y = 0 gives the origin, whose polar representation is not
unique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. MULTIPLE POLAR REPRESENTATIONS   NON-UNIQUENESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A single point has infinitely many polar representations. The two sources of
non-uniqueness are:

  (i)  Periodicity of the angle: θ and θ + 2πk (for any integer k) describe
       the same direction. So (r, θ) = (r, θ + 2πk).
  (ii) Sign of the radius: (r, θ) and (−r, θ + π) describe the same point,
       because reversing the radius flips the direction by 180°.

Combining both: (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk) for any integer k.

For example, the point (5, 45°) is equivalently:

  (5, 45°)
  (5, 405°)         [add 360°]
  (5, −315°)        [subtract 360°]
  (−5, 225°)        [flip sign, add 180°]
  (−5, −135°)       [flip sign, subtract 180°]

To pick a canonical representation, common conventions are:

  - r ≥ 0, θ ∈ [0, 2π)   (standard in most calculus contexts);
  - r ≥ 0, θ ∈ (−π, π]   (standard in complex analysis and computer science);
  - r ≥ 0, θ ∈ [0°, 360°) or (−180°, 180°].

Whatever convention is chosen, the conversion from Cartesian to polar gives
one canonical answer; all other representations can be obtained by adding or
subtracting 2π and/or flipping the sign of r.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CONVERTING EQUATIONS   CARTESIAN → POLAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To convert an entire equation from Cartesian to polar, substitute:

  x → r cos θ
  y → r sin θ
  x² + y² → r²

Then simplify the resulting equation in r and θ.

Worked example 9.1 (circle centered at the pole)
  Convert x² + y² = 25 to polar.
    Substitute x² + y² = r²:
    r² = 25   ⇒   r = 5.
  The polar equation r = 5 describes the circle of radius 5 centered at the
  pole.

Worked example 9.2 (general circle centered at the pole)
  Convert x² + y² = a² to polar.
    r² = a²   ⇒   r = a (with a > 0).

Worked example 9.3 (a vertical line)
  Convert x = 4 to polar.
    x = r cos θ, so r cos θ = 4   ⇒   r = 4 sec θ = 4/cos θ.
  This is a vertical line at x = 4, expressed as r as a function of θ.

Worked example 9.4 (a horizontal line)
  Convert y = 3 to polar.
    y = r sin θ, so r sin θ = 3   ⇒   r = 3 csc θ = 3/sin θ.

Worked example 9.5 (a general line)
  Convert x + y = 6 to polar.
    r cos θ + r sin θ = 6   ⇒   r(cos θ + sin θ) = 6   ⇒   r = 6/(cos θ + sin θ).

Worked example 9.6 (a line through the origin)
  Convert y = x to polar.
    r sin θ = r cos θ   ⇒   sin θ = cos θ   ⇒   tan θ = 1   ⇒   θ = π/4.
  (This is valid for r ≠ 0. At the origin, any θ works.)

Worked example 9.7 (a parabola)
  Convert y = x² to polar.
    r sin θ = (r cos θ)² = r² cos² θ.
    If r ≠ 0, divide by r:
    sin θ = r cos² θ   ⇒   r = sin θ / cos² θ = sec θ tan θ.
  (At the origin r = 0 with any θ.)

Worked example 9.8 (an ellipse)
  Convert x²/9 + y²/4 = 1 to polar.
    (r² cos² θ)/9 + (r² sin² θ)/4 = 1
    r² (cos² θ/9 + sin² θ/4) = 1
    r² = 1/(cos² θ/9 + sin² θ/4) = 36/(4 cos² θ + 9 sin² θ)
    r = 6/√(4 cos² θ + 9 sin² θ).

Worked example 9.9 (a circle not centered at the pole)
  Convert x² + y² = 2x to polar.
    r² = 2r cos θ.
    If r ≠ 0, divide by r: r = 2 cos θ.
  This is the circle of radius 1 centered at (1, 0).

Worked example 9.10 (another off-center circle)
  Convert x² + y² = 4y to polar.
    r² = 4r sin θ   ⇒   r = 4 sin θ (for r ≠ 0).
  This is the circle of radius 2 centered at (0, 2).

Worked example 9.11 (a hyperbola)
  Convert x² − y² = 16 to polar.
    r² cos² θ − r² sin² θ = 16
    r² (cos² θ − sin² θ) = 16
    r² cos 2θ = 16
    r² = 16/cos 2θ = 16 sec 2θ.
  This is the hyperbola with polar equation r² = 16 sec 2θ.

Worked example 9.12 (a spiral-like equation)
  Convert y = x to polar and convert x = 1 to polar, then combine:
  from y = x we get θ = π/4 (a ray), and from x = 1 we get r = sec θ. These
  together describe the point (r, θ) = (sec(π/4), π/4) = (√2, π/4), which in
  Cartesian is (1, 1). ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. CONVERTING EQUATIONS   POLAR → CARTESIAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To convert an equation from polar to Cartesian, substitute:

  r cos θ → x
  r sin θ → y
  r² → x² + y²

Often it helps to multiply both sides by r, or by r², to make these
substitutions usable. The goal is to eliminate r and θ entirely.

Worked example 10.1 (a circle)
  Convert r = 5 to Cartesian.
    Square both sides: r² = 25.
    Substitute r² = x² + y²: x² + y² = 25.
  This is the circle of radius 5 centered at the pole.

Worked example 10.2 (a horizontal line)
  Convert r = 3 csc θ to Cartesian.
    Multiply by sin θ: r sin θ = 3.
    Substitute y = r sin θ: y = 3.
  This is the horizontal line y = 3.

Worked example 10.3 (a vertical line)
  Convert r = 4 sec θ to Cartesian.
    Multiply by cos θ: r cos θ = 4.
    Substitute x = r cos θ: x = 4.
  This is the vertical line x = 4.

Worked example 10.4 (a circle through the origin)
  Convert r = 2 cos θ to Cartesian.
    Multiply by r: r² = 2r cos θ.
    Substitute: x² + y² = 2x.
    Rearrange: x² − 2x + y² = 0.
    Complete the square: (x − 1)² + y² = 1.
  This is the circle of radius 1 centered at (1, 0).

Worked example 10.5 (another circle through the origin)
  Convert r = 4 sin θ to Cartesian.
    Multiply by r: r² = 4r sin θ.
    Substitute: x² + y² = 4y.
    Complete the square: x² + (y − 2)² = 4.
  This is the circle of radius 2 centered at (0, 2).

Worked example 10.6 (a cardioid)
  Convert r = 1 + cos θ to Cartesian.
    Multiply by r: r² = r + r cos θ.
    Substitute: x² + y² = √(x² + y²) + x.
    This is not a polynomial in x and y   it retains the radical √(x² + y²).
    The implicit Cartesian form is (x² + y² − x)² = x² + y² (obtained by
    squaring after isolating the radical).
    The cardioid is not a conic; its Cartesian form is not a simple algebraic
    curve, which is why the polar form is preferred.

Worked example 10.7 (a limaçon)
  Convert r = 2 + cos θ to Cartesian.
    Multiply by r: r² = 2r + r cos θ.
    Substitute: x² + y² = 2√(x² + y²) + x.
    Again the radical persists; squaring would produce a higher-degree
    algebraic curve. Polar form is preferred.

Worked example 10.8 (a rose)
  Convert r = 2 sin(2θ) to Cartesian.
    Use sin(2θ) = 2 sin θ cos θ:
    r = 4 sin θ cos θ.
    Multiply by r³: r⁴ = 4 r³ sin θ cos θ = 4(r sin θ)(r cos θ) r²
    Wait   actually:
    r = 4 sin θ cos θ
    r·r² = r·(4 sin θ cos θ)     but we want r² on the left:
    r² = 4 r sin θ cos θ · (r/r)? Let me do this more carefully.
    Multiply both sides by r: r² = 4 r sin θ cos θ = 4 (r sin θ)(cos θ).
    Still has a cos θ with no r factor. Multiply by r again:
    r³ = 4 (r sin θ)(r cos θ) = 4 y x = 4xy.
    But r³ = (r²)^(3/2) = (x² + y²)^(3/2). So (x² + y²)^(3/2) = 4xy.
    Squaring both sides: (x² + y²)³ = 16x²y². 
    This is the implicit Cartesian form of the 4-petal rose r = 2 sin(2θ).

Worked example 10.9 (a lemniscate)
  Convert r² = a² cos 2θ to Cartesian.
    Use cos 2θ = cos² θ − sin² θ = (x² − y²)/r²:
    r² = a² (x² − y²)/r²
    r⁴ = a² (x² − y²)
    (x² + y²)² = a² (x² − y²).
  This is the Cartesian form of the lemniscate.

Worked example 10.10 (a spiral)
  Convert r = θ to Cartesian.
    θ = tan⁻¹(y/x) in the appropriate quadrant, so
    √(x² + y²) = tan⁻¹(y/x)  (with quadrant adjustment).
    The spiral's Cartesian form is not elementary; polar form is preferred.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. STANDARD POLAR CURVES IN CARTESIAN FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POLAR EQUATION          CARTESIAN FORM
  ──────────────────────  ────────────────────────────────────────────
  r = a                   x² + y² = a²  (circle radius a at pole)
  r = 2a cos θ            (x − a)² + y² = a²  (circle radius a at (a, 0))
  r = 2a sin θ            x² + (y − a)² = a²  (circle radius a at (0, a))
  r = a (constant)        x² + y² = a²
  θ = α (constant)        y = (tan α) x  (ray through origin, if α ≠ π/2)
  θ = π/2                 x = 0, y > 0  (positive y-axis ray)
  r cos θ = a             x = a  (vertical line)
  r sin θ = b             y = b  (horizontal line)
  r = 4 sec θ             x = 4
  r = 3 csc θ             y = 3
  r = 2 + 2 cos θ         cardioid (non-elementary Cartesian)
  r = 1 + cos θ           cardioid
  r = a sin(nθ)           rose (non-elementary Cartesian; algebraic for
                          integer n, increasingly high degree)
  r² = a² cos 2θ          lemniscate: (x² + y²)² = a²(x² − y²)
  r² = a² sin 2θ          lemniscate: (x² + y²)² = 2a²xy
  r = θ                   Archimedean spiral (non-elementary Cartesian)
  r = a e^(bθ)            logarithmic spiral (non-elementary Cartesian)

The lesson: conics (circles, parabolas, ellipses, hyperbolas) have relatively
simple Cartesian forms; classical polar curves (cardioids, roses, lemniscates,
spirals) have simple polar forms but complicated Cartesian forms. Choose the
system that matches the curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES   MIXED CONVERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example 12.1 (Polar → Cartesian, non-special angle)
  Convert (10, 2π/3) to Cartesian.
    cos(2π/3) = −1/2,   sin(2π/3) = √3/2.
    x = 10(−1/2) = −5,
    y = 10(√3/2) = 5√3.
  Answer: (−5, 5√3).   (Quadrant II: x < 0, y > 0. ✔)

Worked example 12.2 (Cartesian → Polar, mixed signs)
  Convert (2, −2) to polar.
    r = √(4 + 4) = 2√2.
    α = tan⁻¹(2/2) = π/4.
    Quadrant IV ⇒ θ = 2π − π/4 = 7π/4 (or −π/4).
  Answer: (2√2, 7π/4), or equivalently (2√2, −π/4).

Worked example 12.3 (negative r → Cartesian → back to polar)
  Start with (−3, π/4). Convert to Cartesian:
    x = (−3)(√2/2) = −3√2/2,
    y = (−3)(√2/2) = −3√2/2.
  Now convert back to polar:
    r = √(9/2 + 9/2) = √9 = 3.
    α = tan⁻¹(1) = π/4.
    Quadrant III ⇒ θ = π + π/4 = 5π/4.
  Answer: (3, 5π/4), which is equivalent to (−3, π/4). ✓
  This shows the non-uniqueness: (−3, π/4) and (3, 5π/4) are the same point.

Worked example 12.4 (point on the polar axis)
  Convert (4, 0) to Cartesian: (4, 0).
  Convert back: r = 4, θ = 0. ✓

Worked example 12.5 (angle in a common special form)
  Convert (8, 5π/6) to Cartesian.
    cos(5π/6) = −√3/2,   sin(5π/6) = 1/2.
    x = 8(−√3/2) = −4√3,
    y = 8(1/2) = 4.
  Answer: (−4√3, 4).   (Quadrant II: x < 0, y > 0. ✔)

Worked example 12.6 (large angle)
  Convert (6, 7π/6) to Cartesian.
    cos(7π/6) = −√3/2,   sin(7π/6) = −1/2.
    x = 6(−√3/2) = −3√3,
    y = 6(−1/2) = −3.
  Answer: (−3√3, −3).   (Quadrant III. ✔)

Worked example 12.7 (negative r, positive angle)
  Convert (−4, π/6) to Cartesian.
    cos(π/6) = √3/2,   sin(π/6) = 1/2.
    x = (−4)(√3/2) = −2√3,
    y = (−4)(1/2) = −2.
  Answer: (−2√3, −2).   (Quadrant III. Check: equivalent polar representation
  (4, 7π/6) gives the same. ✔)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE DERIVATION OF THE CONVERSION FORMULAS   COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polar → Cartesian. Place a point P at (r, θ) in the polar plane. Drop a
perpendicular from P to the x-axis, hitting the x-axis at point Q. Then:

  - OQ is the horizontal projection of OP onto the x-axis. Its signed length
    is x. Since OP has length r (for r ≥ 0) and angle θ with the positive
    x-axis, the signed horizontal projection is r cos θ.
  - PQ is the vertical projection of OP onto the y-axis. Its signed length is
    y. The signed vertical projection is r sin θ.

So x = r cos θ and y = r sin θ. The right triangle OQP has hypotenuse OP = r
and legs OQ = |x| and PQ = |y|, so the Pythagorean theorem gives
r² = x² + y².

Cartesian → Polar. Given (x, y):

  - The distance from the origin is r = √(x² + y²). This is immediate from the
    Pythagorean theorem: the segment from the origin to (x, y) is the
    hypotenuse of a right triangle with legs |x| and |y|.
  - The angle θ is the angle between the positive x-axis and the segment from
    the origin to (x, y). The tangent of this angle is |y|/|x| (ignoring
    signs), and the actual angle is determined by which quadrant the point
    lives in. This is the quadrant-adjustment rule.

The four conversion equations (x = r cos θ, y = r sin θ, r² = x² + y²,
tan θ = y/x) are all the same geometric fact seen from different angles. They
are not independent; any one of the four, combined with the quadrant
information, determines the others.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. AREAS AND LENGTHS   WHY CONVERSION MATTERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The conversion between polar and Cartesian coordinates is not just an exercise;
it is the gateway to the main applications of polar coordinates in calculus.

Area in polar coordinates. A region described by r = f(θ) has area computed by

  A = (1/2) ∫ₐᵇ [f(θ)]² dθ,

derived from summing infinitesimal circular sectors. To compute the area of a
region described in Cartesian coordinates using polar techniques, convert the
boundary to polar form, identify the limits of θ, and apply the formula.

Arc length in polar coordinates. The arc length of r = f(θ) for θ ∈ [a, b] is

  L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ.

The derivation uses the differential element ds² = dx² + dy² and substitutes
x = r cos θ, y = r sin θ, giving
dx = (cos θ) dr − (r sin θ) dθ and dy = (sin θ) dr + (r cos θ) dθ, from which

  ds² = dx² + dy² = dr² + r² dθ²,
  ds = √(dr² + r² dθ²) = √((dr/dθ)² + r²) dθ.

Surface area and volume in polar coordinates. Bodies of revolution around the
polar axis (the x-axis) are computed using the Cartesian formulas with x and y
substituted from the polar form. The conversion is essential.

For example, the area between the polar curves r = 2 cos θ and r = 1 requires
converting to Cartesian to sketch and verify the geometry, or staying in polar
and using the polar area formula. Either way, the conversion is a bridge
between the two representations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Not checking the quadrant in Cartesian → polar conversion.
     The single most common mistake. The inverse tangent returns an angle in
     (−π/2, π/2), covering only Quadrants I and IV. For a point in Quadrant II
     or III, the returned angle is off by π (180°). Always check the signs of
     x and y and apply the correct adjustment.

  2. Giving the quadrant I answer for a quadrant III point.
     For example, converting (−3, −4): tan⁻¹(−4/−3) = tan⁻¹(4/3) ≈ 53.13°,
     which is the Quadrant I angle. The correct answer is 180° + 53.13° =
     233.13° (or −126.87°). Not applying the quadrant adjustment gives the
     wrong answer.

  3. Confusing negative signs.
     For (−3, 4), tan⁻¹(4/−3) = tan⁻¹(−4/3) ≈ −53.13°, which is the Quadrant
     IV angle. The point (−3, 4) is in Quadrant II, so the correct angle is
     180° − 53.13° = 126.87°. Getting the sign wrong puts the point in the
     wrong quadrant.

  4. Using degrees and radians interchangeably.
     The conversion formulas work in either unit as long as you are
     consistent. Common errors:
     - writing x = r cos(30) when 30 is meant as degrees, but the calculator
       is in radians mode, giving cos(30 radians) ≈ 0.1543 instead of
       cos(30°) = √3/2 ≈ 0.8660;
     - mixing degrees and radians in the same formula.
     Always set the calculator's angle mode and be consistent.

  5. Dropping the √ in the distance formula.
     r = √(x² + y²), not r = x² + y². The latter is r², not r.

  6. Using r² = x² + y² as if it were r = x² + y².
     r² = x² + y² gives r = √(x² + y²). Remember the square root.

  7. Forgetting that negative r is allowed in polar coordinates.
     The point (−4, 30°) is NOT the same as (4, 30°). It is the same as
     (4, 210°). Negative r flips the direction by 180°.

  8. Not recognizing that polar coordinates are non-unique.
     Writing (5, 45°) and (5, 405°) as if they were different points; both
     represent the same point. Conversely, treating (−3, π/4) and (3, π/4) as
     the same point; they are not   the latter points in the opposite
     direction.

  9. Forgetting the angle adjustment for angles outside [0, 2π).
     If the calculation returns θ = 405°, subtract 360° to get 45°. If it
     returns θ = −45°, add 360° to get 315° (or keep −45° as an alternative
     representation).

  10. Division by zero when x = 0.
      The formula θ = tan⁻¹(y/x) is undefined when x = 0. Use the axis cases:
      x = 0, y > 0 gives θ = π/2; x = 0, y < 0 gives θ = 3π/2 (or −π/2).

  11. The origin's polar form.
      The origin (0, 0) is (0, θ) for ANY θ. There is no unique polar
      representation of the origin. This causes trouble in equations like
      r = 2 cos θ: at r = 0, the equation 0 = 2 cos θ holds for θ = π/2, so the
      curve passes through the pole at θ = π/2, but the pole itself is the
      point (0, θ) for every θ.

  12. Confusing r² = x² + y² with r² = (x + y)² or r = x + y.
      The distance is the SQUARE ROOT of the sum of squares, not the sum
      itself.

  13. Forgetting to square both sides when converting r = a to Cartesian.
      r = a is not x² + y² = a. It is x² + y² = a². Square r to get r² = a²,
      then substitute x² + y² = a².

  14. Multiplying by r in the wrong order.
      When converting r = 2 cos θ to Cartesian, the correct step is
      r² = 2r cos θ (multiply by r), then x² + y² = 2x. Doing r = 2x by
      mistake (forgetting to multiply both sides by r) gives the wrong answer.

  15. Dropping the quadrant adjustment when using atan2.
      In a programming environment, atan2(y, x) handles the quadrant
      automatically. But in a pure math problem solved by hand, the manual
      quadrant adjustment is essential. Know both.

  16. Sign error in the special case of quadrant IV.
      For (x, y) in quadrant IV, tan⁻¹(y/x) is negative, which is already in
      (−π/2, 0). This corresponds to the correct quadrant (IV) with a negative
      angle. So tan⁻¹(y/x) directly works, but it returns a negative angle.
      To get a positive angle in [0, 2π), add 360°.

  17. Converting polar equations that already include r on both sides, and
      forgetting to cancel r ≠ 0.
      When converting r = 2 cos θ to Cartesian, multiply by r to get
      r² = 2r cos θ. Then substitute. When dividing by r (e.g., in
      r = sin θ/cos² θ), remember that r = 0 is a special case (the origin)
      that must be checked separately.

  18. Confusing the meaning of θ = const.
      In polar form, θ = α (constant) is a RAY from the origin in the
      direction α, not a line. In Cartesian form, this is the half-line y =
      (tan α) x for the appropriate sign of x. A full line would need two
      rays (θ = α and θ = α + π).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

POLAR → CARTESIAN

  1. Convert (4, 30°) to Cartesian.
     Solution: x = 4 cos 30° = 4(√3/2) = 2√3; y = 4 sin 30° = 4(1/2) = 2.
     Answer: (2√3, 2).

  2. Convert (6, π/3) to Cartesian.
     Solution: x = 6 cos(π/3) = 3; y = 6 sin(π/3) = 3√3.
     Answer: (3, 3√3).

  3. Convert (5, 120°) to Cartesian.
     Solution: x = 5 cos 120° = −5/2; y = 5 sin 120° = 5√3/2.
     Answer: (−5/2, 5√3/2).

  4. Convert (5, 225°) to Cartesian.
     Solution: x = 5 cos 225° = −5√2/2; y = 5 sin 225° = −5√2/2.
     Answer: (−5√2/2, −5√2/2).

  5. Convert (4, 300°) to Cartesian.
     Solution: x = 4 cos 300° = 2; y = 4 sin 300° = −2√3.
     Answer: (2, −2√3).

  6. Convert (−6, π/3) to Cartesian.
     Solution: x = (−6) cos(π/3) = −3; y = (−6) sin(π/3) = −3√3.
     Answer: (−3, −3√3).

  7. Convert (7, π/2) to Cartesian.
     Solution: x = 7 cos(π/2) = 0; y = 7 sin(π/2) = 7.
     Answer: (0, 7).

  8. Convert (8, 5π/6) to Cartesian.
     Solution: cos(5π/6) = −√3/2, sin(5π/6) = 1/2.
     x = 8(−√3/2) = −4√3; y = 8(1/2) = 4.
     Answer: (−4√3, 4).

  9. Convert (6, 7π/6) to Cartesian.
     Solution: cos(7π/6) = −√3/2, sin(7π/6) = −1/2.
     x = 6(−√3/2) = −3√3; y = 6(−1/2) = −3.
     Answer: (−3√3, −3).

  10. Convert (−4, π/6) to Cartesian.
      Solution: x = (−4)(√3/2) = −2√3; y = (−4)(1/2) = −2.
      Answer: (−2√3, −2).

  11. Convert (10, 2π/3) to Cartesian.
      Solution: cos(2π/3) = −1/2, sin(2π/3) = √3/2.
      x = 10(−1/2) = −5; y = 10(√3/2) = 5√3.
      Answer: (−5, 5√3).

CARTESIAN → POLAR

  12. Convert (3, 4) to polar.
      Solution: r = √(9 + 16) = 5; α = tan⁻¹(4/3) ≈ 53.13°; QI ⇒ θ ≈ 53.13°.
      Answer: (5, 53.13°).

  13. Convert (−3, 4) to polar.
      Solution: r = √(9 + 16) = 5; α = tan⁻¹(4/3) ≈ 53.13°; QII ⇒
      θ = 180° − 53.13° = 126.87°.
      Answer: (5, 126.87°).

  14. Convert (−3, −4) to polar.
      Solution: r = 5; α ≈ 53.13°; QIII ⇒ θ = 180° + 53.13° = 233.13°.
      Answer: (5, 233.13°). Alternative: (5, −126.87°).

  15. Convert (3, −4) to polar.
      Solution: r = 5; α ≈ 53.13°; QIV ⇒ θ = 360° − 53.13° = 306.87°.
      Answer: (5, 306.87°). Alternative: (5, −53.13°).

  16. Convert (5, 12) to polar.
      Solution: r = √(25 + 144) = 13; α = tan⁻¹(12/5) ≈ 67.38°; QI ⇒
      θ ≈ 67.38°.
      Answer: (13, 67.38°).

  17. Convert (−5, −12) to polar.
      Solution: r = 13; α ≈ 67.38°; QIII ⇒ θ = 180° + 67.38° = 247.38°.
      Answer: (13, 247.38°).

  18. Convert (7, 0) to polar.
      Solution: r = 7; θ = 0°.
      Answer: (7, 0°).

  19. Convert (0, 5) to polar.
      Solution: r = 5; θ = 90° (π/2).
      Answer: (5, 90°).

  20. Convert (−7, 0) to polar.
      Solution: r = 7; θ = 180° (π).
      Answer: (7, 180°). Alternative: (−7, 0°).

  21. Convert (0, −5) to polar.
      Solution: r = 5; θ = 270° (3π/2).
      Answer: (5, 270°). Alternative: (5, −90°).

  22. Convert (0, 0) to polar.
      Solution: r = 0; θ arbitrary (traditionally θ = 0°).
      Answer: (0, 0°).

  23. Convert (1, 1) to polar.
      Solution: r = √2; α = tan⁻¹(1) = 45°; QI ⇒ θ = 45°.
      Answer: (√2, 45°).

  24. Convert (−1, 1) to polar.
      Solution: r = √2; α = 45°; QII ⇒ θ = 180° − 45° = 135°.
      Answer: (√2, 135°).

  25. Convert (1, −1) to polar.
      Solution: r = √2; α = 45°; QIV ⇒ θ = 360° − 45° = 315°.
      Answer: (√2, 315°). Alternative: (√2, −45°).

  26. Convert (−1, −1) to polar.
      Solution: r = √2; α = 45°; QIII ⇒ θ = 180° + 45° = 225°.
      Answer: (√2, 225°).

  27. Convert (1/2, √3/2) to polar.
      Solution: r = 1; α = tan⁻¹(√3) = 60°; QI ⇒ θ = 60°.
      Answer: (1, 60°) or (1, π/3).

  28. Convert (−√2/2, √2/2) to polar.
      Solution: r = 1; α = 45°; QII ⇒ θ = 135°.
      Answer: (1, 135°) or (1, 3π/4).

  29. Convert (2, −2) to polar.
      Solution: r = √8 = 2√2; α = 45°; QIV ⇒ θ = 315°.
      Answer: (2√2, 315°) or (2√2, 7π/4). Alternative: (2√2, −π/4).

  30. Convert (−2, 2) to polar.
      Solution: r = 2√2; α = 45°; QII ⇒ θ = 135°.
      Answer: (2√2, 135°) or (2√2, 3π/4).

EQUATIONS   CARTESIAN → POLAR

  31. Convert x² + y² = 25 to polar.
      Solution: r² = 25 ⇒ r = 5.

  32. Convert x² + y² = 16 to polar.
      Solution: r = 4.

  33. Convert x = 4 to polar.
      Solution: r cos θ = 4 ⇒ r = 4 sec θ.

  34. Convert y = 3 to polar.
      Solution: r sin θ = 3 ⇒ r = 3 csc θ.

  35. Convert x + y = 6 to polar.
      Solution: r(cos θ + sin θ) = 6 ⇒ r = 6/(cos θ + sin θ).

  36. Convert y = x to polar.
      Solution: r sin θ = r cos θ ⇒ tan θ = 1 ⇒ θ = π/4.

  37. Convert y = x² to polar.
      Solution: r sin θ = r² cos² θ ⇒ sin θ = r cos² θ ⇒ r = sin θ / cos² θ
      = sec θ tan θ (for r ≠ 0).

  38. Convert x² + y² = 2x to polar.
      Solution: r² = 2r cos θ ⇒ r = 2 cos θ (for r ≠ 0).

  39. Convert x² + y² = 4y to polar.
      Solution: r² = 4r sin θ ⇒ r = 4 sin θ (for r ≠ 0).

  40. Convert x²/9 + y²/4 = 1 to polar.
      Solution: r² (cos² θ/9 + sin² θ/4) = 1 ⇒ r² = 36/(4 cos² θ + 9 sin² θ)
      ⇒ r = 6/√(4 cos² θ + 9 sin² θ).

  41. Convert x² − y² = 16 to polar.
      Solution: r² cos 2θ = 16 ⇒ r² = 16 sec 2θ.

  42. Convert x = 5 to polar.
      Solution: r = 5 sec θ.

  43. Convert y = −2 to polar.
      Solution: r = −2 csc θ.

  44. Convert 2x + 3y = 12 to polar.
      Solution: r(2 cos θ + 3 sin θ) = 12 ⇒ r = 12/(2 cos θ + 3 sin θ).

EQUATIONS   POLAR → CARTESIAN

  45. Convert r = 5 to Cartesian.
      Solution: x² + y² = 25.

  46. Convert r = 4 sec θ to Cartesian.
      Solution: r cos θ = 4 ⇒ x = 4.

  47. Convert r = 3 csc θ to Cartesian.
      Solution: y = 3.

  48. Convert r = 2 cos θ to Cartesian.
      Solution: r² = 2r cos θ ⇒ x² + y² = 2x ⇒ (x − 1)² + y² = 1.

  49. Convert r = 4 sin θ to Cartesian.
      Solution: r² = 4r sin θ ⇒ x² + y² = 4y ⇒ x² + (y − 2)² = 4.

  50. Convert r = 6 cos θ to Cartesian.
      Solution: x² + y² = 6x ⇒ (x − 3)² + y² = 9.

  51. Convert r = 6 sin θ to Cartesian.
      Solution: x² + y² = 6y ⇒ x² + (y − 3)² = 9.

  52. Convert r² = 16 cos 2θ to Cartesian.
      Solution: r⁴ = 16r² cos 2θ = 16(x² − y²) (since r² cos 2θ =
      r² cos² θ − r² sin² θ = x² − y²). Also r⁴ = (x² + y²)².
      So (x² + y²)² = 16(x² − y²). This is the lemniscate.

  53. Convert r = θ to Cartesian.
      Solution: √(x² + y²) = tan⁻¹(y/x), with quadrant adjustment. This is
      the Archimedean spiral, not algebraically simple.

  54. Convert θ = π/4 to Cartesian.
      Solution: y = x, with x > 0 (a ray in the first quadrant).

  55. Convert r = 3 sin 2θ to Cartesian.
      Solution: r = 6 sin θ cos θ. Multiply by r³: r⁴ = 6(r sin θ)(r cos θ)
      · (r² / r?)   let me do this carefully.
      r = 6 sin θ cos θ. Multiply by r: r² = 6r sin θ cos θ = 6y cos θ.
      Multiply by r again: r³ = 6 (r cos θ)(r sin θ) = 6xy.
      r³ = (x² + y²)^(3/2), so (x² + y²)^(3/2) = 6xy, squaring gives
      (x² + y²)³ = 36x²y².

  Combine conversions (check consistency)

  56. Verify that (2, 60°) → Cartesian → Polar returns the same point.
      Cartesian: x = 2 cos 60° = 1, y = 2 sin 60° = √3.
      Back to polar: r = √(1 + 3) = 2, α = tan⁻¹(√3/1) = 60°, QI ⇒ θ = 60°.
      So (2, 60°) → (1, √3) → (2, 60°). ✓

  57. Verify that (−3, π/4) and (3, 5π/4) are the same point.
      (−3, π/4): x = (−3)(√2/2) = −3√2/2, y = (−3)(√2/2) = −3√2/2.
      (3, 5π/4): x = 3(−√2/2) = −3√2/2, y = 3(−√2/2) = −3√2/2.
      Same Cartesian point. ✓

  58. Convert (4, π/6) to Cartesian, then back to polar using a negative r.
      Cartesian: x = 4(√3/2) = 2√3, y = 4(1/2) = 2.
      Back: r = √(12 + 4) = √16 = 4, α = tan⁻¹(2/(2√3)) = tan⁻¹(1/√3) = 30°
      = π/6, QI ⇒ θ = π/6. So (4, π/6) → (2√3, 2) → (4, π/6). ✓
      As a negative-r form: (−4, π/6 + π) = (−4, 7π/6). Check: x = (−4)
      cos(7π/6) = (−4)(−√3/2) = 2√3; y = (−4) sin(7π/6) = (−4)(−1/2) = 2. ✓

  59. Convert (−1, 1) to polar, then back to Cartesian.
      Polar: r = √2, α = tan⁻¹(1) = 45°, QII ⇒ θ = 135° = 3π/4.
      Back: x = √2 cos(3π/4) = √2(−√2/2) = −1; y = √2 sin(3π/4) =
      √2(√2/2) = 1. Same point (−1, 1). ✓

  60. Convert the circle x² + y² = 4x to polar and back.
      Polar: r² = 4r cos θ ⇒ r = 4 cos θ (r ≠ 0).
      Back to Cartesian: r² = 4r cos θ ⇒ x² + y² = 4x ⇒ (x − 2)² + y² = 4.
      Wait   the original was x² + y² = 4x, which corresponds to r = 4 cos θ
      (circle of radius 2 centered at (2, 0)). Let me verify the original:
      x² + y² = 4x ⇒ (x − 2)² + y² = 4, circle of radius 2 centered at
      (2, 0). Polar form: r² = 4r cos θ ⇒ r = 4 cos θ. The polar form is a
      circle of diameter 4 (radius 2) centered at (2, 0), traced on [−π/2,
      π/2]. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POLAR → CARTESIAN
    x = r cos θ
    y = r sin θ

  CARTESIAN → POLAR
    r = √(x² + y²)
    α = tan⁻¹(|y|/|x|)   (reference angle)
    Quadrant I:   θ = α
    Quadrant II:  θ = π − α
    Quadrant III: θ = π + α
    Quadrant IV:  θ = 2π − α   (or θ = −α)

  EQUATION CONVERSIONS
    x = r cos θ
    y = r sin θ
    x² + y² = r²
    tan θ = y/x

  SPECIAL CASES
    (x, 0), x > 0 → (x, 0°)
    (x, 0), x < 0 → (|x|, 180°)
    (0, y), y > 0 → (y, 90°)
    (0, y), y < 0 → (|y|, 270°)
    (0, 0) → (0, θ) for any θ

  QUADRANT SIGN TABLE
    QI:   x > 0, y > 0,  θ ∈ (0, π/2)
    QII:  x < 0, y > 0,  θ ∈ (π/2, π)
    QIII: x < 0, y < 0,  θ ∈ (π, 3π/2)
    QIV:  x > 0, y < 0,  θ ∈ (3π/2, 2π) or (−π/2, 0)

  RADIAN / DEGREE EQUIVALENCES
    30° = π/6,  45° = π/4,  60° = π/3,
    90° = π/2,  120° = 2π/3,  135° = 3π/4,  150° = 5π/6,
    180° = π,  210° = 7π/6,  225° = 5π/4,  240° = 4π/3,
    270° = 3π/2,  300° = 5π/3,  315° = 7π/4,  330° = 11π/6,
    360° = 2π.

  NON-UNIQUENESS
    (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk) for any integer k.

  CANONICAL REPRESENTATIONS
    r ≥ 0, θ ∈ [0, 2π)   (common in calculus)
    r ≥ 0, θ ∈ (−π, π]   (common in complex analysis and computing)

  STANDARD CURVE CONVERSIONS
    r = a           ↔  x² + y² = a²
    r = 2a cos θ    ↔  (x − a)² + y² = a²
    r = 2a sin θ    ↔  x² + (y − a)² = a²
    x = a           ↔  r = a sec θ
    y = b           ↔  r = b csc θ
    r² = a² cos 2θ  ↔  (x² + y²)² = a²(x² − y²)  (lemniscate)
    r² = a² sin 2θ  ↔  (x² + y²)² = 2a²xy        (lemniscate)
    r = 2 + 2 cos θ ↔  cardioid (non-elementary Cartesian)
    r = a sin(nθ)   ↔  rose (high-degree algebraic for integer n)
    r = θ           ↔  Archimedean spiral (non-elementary Cartesian)

  COMMON MISTAKES
    - Not applying the quadrant adjustment in Cartesian → polar.
    - Mixing degrees and radians.
    - Dropping the √ in r = √(x² + y²).
    - Forgetting negative r is allowed.
    - Forgetting polar non-uniqueness.
    - Division by zero when x = 0.
    - The origin has infinitely many polar representations.
    - Confusing r = a with x² + y² = a.
    - Forgetting to multiply by r in equation conversion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The polar and Cartesian coordinate systems are two descriptions of the same
plane. Converting between them is the skill that links the two, and every
application of polar coordinates in calculus graphs, areas, arc lengths,
applications rests on it.

The four operational truths:

  1. Polar → Cartesian is a right-triangle projection:
       x = r cos θ,   y = r sin θ.
     No quadrant adjustment needed; signs of cos θ and sin θ automatically
     determine the signs of x and y.

  2. Cartesian → Polar is a distance plus a quadrant-aware angle:
       r = √(x² + y²),
       θ = tan⁻¹(y/x) adjusted by quadrant.
     The inverse tangent only returns Quadrants I and IV; Quadrant II and III
     require adding or subtracting π.

  3. The connection is the Pythagorean-plus-tangent pair:
       r² = x² + y²,   tan θ = y/x.
     These four formulas (with x = r cos θ and y = r sin θ) capture everything.

  4. Special cases and non-uniqueness.
     The axes (x = 0 or y = 0) and the origin (0, 0) need special handling.
     Polar coordinates are non-unique: (r, θ) = (r, θ + 2πk) = (−r, θ + π +
     2πk). Pick a canonical convention and stick with it.

The bridge between the two systems is complete: the polar grid (concentric
circles and radial rays) and the Cartesian grid (vertical and horizontal lines)
describe the same plane in two different geometries. Moving freely between the
two lets you choose the coordinate system that best suits each problem Cartesian
for rectangular regions and conics, polar for circles, cardioids, roses,
lemniscates, and spirals.

The relationship is symmetric: from any (x, y), you can recover (r, θ) and
from any (r, θ), you can recover (x, y), up to the non-uniqueness of polar
angles and signs. The conversion is the gateway, not the destination but a
gateway that every polar calculation passes through.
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
    "(6, 7π/6) → Cartesian: (−3√3, −3)",
    "(−4, π/6) → Cartesian: (−2√3, −2)",
    "(10, 2π/3) → Cartesian: (−5, 5√3)",
    "(3, 4) → Polar: (5, 53.13°)",
    "(−3, 4) → Polar: (5, 126.87°)",
    "(−3, −4) → Polar: (5, 233.13°)",
    "(3, −4) → Polar: (5, 306.87°)",
    "(5, 12) → Polar: (13, 67.38°)",
    "(−5, −12) → Polar: (13, 247.38°)",
    "(7, 0) → Polar: (7, 0°)",
    "(0, 5) → Polar: (5, 90°)",
    "(−7, 0) → Polar: (7, 180°)",
    "(0, −5) → Polar: (5, 270°)",
    "(0, 0) → Polar: (0, θ) for any θ (traditionally (0, 0°))",
    "(1, 1) → Polar: (√2, 45°)",
    "(−1, 1) → Polar: (√2, 135°)",
    "(1, −1) → Polar: (√2, 315°) or (√2, −45°)",
    "(−1, −1) → Polar: (√2, 225°)",
    "(1/2, √3/2) → Polar: (1, 60°) = (1, π/3)",
    "(−√2/2, √2/2) → Polar: (1, 135°) = (1, 3π/4)",
    "(2, −2) → Polar: (2√2, 315°) = (2√2, 7π/4) = (2√2, −π/4)",
    "(−2, 2) → Polar: (2√2, 135°) = (2√2, 3π/4)",
    "x² + y² = 25 → Polar: r = 5",
    "x² + y² = 16 → Polar: r = 4",
    "x = 4 → Polar: r = 4 sec θ",
    "y = 3 → Polar: r = 3 csc θ",
    "x + y = 6 → Polar: r = 6/(cos θ + sin θ)",
    "y = x → Polar: θ = π/4",
    "y = x² → Polar: r = sin θ / cos² θ = sec θ tan θ",
    "x² + y² = 2x → Polar: r = 2 cos θ",
    "x² + y² = 4y → Polar: r = 4 sin θ",
    "x² + y² = 4x → Polar: r = 4 cos θ (circle radius 2 centered at (2, 0))",
    "x²/9 + y²/4 = 1 → Polar: r = 6/√(4 cos² θ + 9 sin² θ)",
    "x² − y² = 16 → Polar: r² = 16 sec 2θ",
    "2x + 3y = 12 → Polar: r = 12/(2 cos θ + 3 sin θ)",
    "r = 5 → Cartesian: x² + y² = 25",
    "r = 4 sec θ → Cartesian: x = 4",
    "r = 3 csc θ → Cartesian: y = 3",
    "r = 2 cos θ → Cartesian: (x − 1)² + y² = 1",
    "r = 4 sin θ → Cartesian: x² + (y − 2)² = 4",
    "r = 6 cos θ → Cartesian: (x − 3)² + y² = 9",
    "r = 6 sin θ → Cartesian: x² + (y − 3)² = 9",
    "r² = 16 cos 2θ → Cartesian: (x² + y²)² = 16(x² − y²)  (lemniscate)",
    "r² = a² cos 2θ → Cartesian: (x² + y²)² = a²(x² − y²)",
    "r² = a² sin 2θ → Cartesian: (x² + y²)² = 2a²xy",
    "r = 3 sin 2θ → Cartesian: (x² + y²)³ = 36x²y²",
    "r = θ → Cartesian: √(x² + y²) = tan⁻¹(y/x)  (Archimedean spiral)",
    "θ = π/4 → Cartesian: y = x, x > 0  (first-quadrant ray)",
    "θ = π/2 → Cartesian: x = 0, y > 0  (positive y-axis ray)",
    "Conversion formulas: x = r cos θ, y = r sin θ, r² = x² + y², tan θ = y/x",
    "Quadrant adjustment: QI θ = α; QII θ = π − α; QIII θ = π + α; QIV θ = 2π − α",
    "Reference angle: α = tan⁻¹(|y|/|x|), always in (0, π/2)",
    "atan2(y, x) returns the correct quadrant angle in (−π, π]",
    "Non-uniqueness: (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)",
    "Canonical form: r ≥ 0, θ ∈ [0, 2π) or θ ∈ (−π, π]",
    "Derivation: right triangle with hypotenuse r, legs x and y; cos θ = x/r, sin θ = y/r",
    "Derivation: Pythagorean theorem gives r² = x² + y²; tangent ratio gives tan θ = y/x",
    "Radians: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 360° = 2π",
    "Pythagorean triple: (3, 4, 5) → (3, 4) in polar is (5, 53.13°)",
    "Pythagorean triple: (5, 12, 13) → (5, 12) in polar is (13, 67.38°)",
    "Unit circle: (1/2, √3/2) → (1, π/3); (−√2/2, √2/2) → (1, 3π/4)",
    "Verification: (−3, π/4) and (3, 5π/4) give the same Cartesian point (−3√2/2, −3√2/2)",
    "Verification: (2, 60°) → (1, √3) → (2, 60°); conversion is round-trip consistent",
    "Warning: not applying the quadrant adjustment puts Quadrant II/III points in the wrong quadrant",
    "Warning: tan⁻¹(y/x) never returns an angle in Quadrant II or III",
    "Warning: mixing degrees and radians (e.g., cos(30) with radians mode) is a common error",
    "Warning: r = √(x² + y²), NOT x² + y²",
    "Warning: negative r is valid; (−4, 30°) = (4, 210°), not (4, 30°)",
    "Warning: the same point has infinitely many polar representations",
    "Warning: θ = tan⁻¹(y/x) is undefined when x = 0; use axis cases",
    "Warning: the origin (0, 0) has infinitely many polar forms (0, θ)",
    "Warning: r = a converts to x² + y² = a², not x² + y² = a",
    "Warning: when converting r = 2 cos θ to Cartesian, multiply by r first",
    "Warning: θ = α (constant) is a ray, not a full line",
    "Application: area in polar coordinates A = (1/2) ∫ r² dθ requires conversion for setup and verification",
    "Application: arc length in polar coordinates L = ∫ √(r² + (dr/dθ)²) dθ; derivation uses x = r cos θ, y = r sin θ",
    "Application: conics have simple Cartesian forms; cardioids/roses/lemniscates/spirals have simple polar forms",
    "Application: choose the coordinate system that matches the curve's symmetry",
  ],
};

export default topic;