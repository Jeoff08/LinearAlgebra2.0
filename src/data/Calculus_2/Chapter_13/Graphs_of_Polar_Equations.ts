// filename: GraphsOfPolarEquations.ts

const topic = {
  id: "graphs-of-polar-equations",
  title: "Graphs of Polar Equations",
  summary:
    "An expanded, self-contained guide to graphing polar equations. It develops the geometry of polar coordinates, the plotting-by-table method, the sign-of-r rule, the complete family of classical polar curves (circles, spirals, rose curves, cardioids, limaçons, lemniscates), the three symmetry tests with their subtleties, the points of interest (r = 0, maximum |r|, negative r), a step-by-step graphing strategy, worked examples for every family, the calculus motivation (area, arc length, slopes), the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A polar equation describes a curve in terms of polar coordinates (r, θ) instead
of Cartesian coordinates (x, y). The variable r is the signed distance from the
pole (the origin), and θ is the angle measured counterclockwise from the polar
axis (the positive x-axis). A polar graph is the set of all points (r, θ) that
satisfy the equation; it is drawn by choosing values of θ, computing r = f(θ),
plotting the points, and connecting them smoothly.

This guide develops the plotting method, the sign rules for r, the standard
curve families, the symmetry tests, the key landmark points, a systematic
graphing strategy, worked examples, the calculus motivation, the common
mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the polar coordinate system: pole (origin), polar axis (positive x-axis),
    radius r, angle θ;
  - the conversion formulas x = r cos θ and y = r sin θ, and r² = x² + y²;
  - the unit circle values of sin and cos at 0, π/6, π/4, π/3, π/2, π, 3π/2,
    2π, and their periodic extensions;
  - the periodicities of sin and cos: period 2π, and cos(−θ) = cos θ,
    sin(−θ) = −sin θ, sin(π − θ) = sin θ, cos(π − θ) = −cos θ,
    sin(θ + π) = −sin θ, cos(θ + π) = −cos θ;
  - the notion that polar coordinates are non-unique: (r, θ) = (r, θ + 2πk) =
    (−r, θ + π + 2πk);
  - the graph shapes of y = sin x and y = cos x (amplitude, period, zeros,
    maxima);
  - radian measure: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π,
    360° = 2π.

The single most important prerequisite is the sign rule for negative r:
(−r, θ) describes the same point as (r, θ + π). Everything interesting about
polar graphs loops, petals, cusps comes from r changing sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA OF GRAPHING POLAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given r = f(θ), the graph is the set of points (f(θ), θ) for all θ in the
domain.

The plotting algorithm:

  1. Choose a value of θ.
  2. Compute r = f(θ).
  3. Plot the point (r, θ): rotate from the polar axis by θ, then move |r|
     units in the direction θ (if r > 0) or in the direction θ + π (if r < 0).
  4. Repeat for enough values of θ to capture the shape.
  5. Connect the points smoothly, respecting where the curve passes through
     the pole (r = 0) and any symmetry.

The critical contrast with Cartesian graphing: in Cartesian graphing the
independent variable x moves along a fixed axis, while in polar graphing the
independent variable θ is an angle, so the "x-axis" of the graph is a rotating
ray. The dependent variable r measures distance along that ray. This is why
polar graphs are naturally circular rather than rectangular.

Worked example 1.1 a spiral
  Graph r = 2θ for θ ≥ 0.
    θ = 0:    r = 0           → point (0, 0), the pole.
    θ = π/4:  r = π/2         → point at radius π/2 ≈ 1.571, direction 45°.
    θ = π/2:  r = π           → point at radius π ≈ 3.142, direction 90°.
    θ = π:    r = 2π          → point at radius 2π ≈ 6.283, direction 180°.
    θ = 3π/2: r = 3π          → point at radius 3π ≈ 9.425, direction 270°.
    θ = 2π:   r = 4π          → point at radius 4π ≈ 12.566, direction 360°
                                (= 0°), so it is back on the positive x-axis,
                                far from the pole.
  Joining these points smoothly gives an Archimedean spiral: the point rotates
  counterclockwise while steadily moving away from the pole. Every revolution
  increases the radius by 4π (for the coefficient 2), so consecutive turns of
  the spiral are evenly spaced.

Worked example 1.2 a circle centered at the pole
  Graph r = 3.
    θ = 0:    r = 3  → (3, 0°)
    θ = π/2:  r = 3  → (3, 90°)
    θ = π:    r = 3  → (3, 180°)
    θ = 3π/2: r = 3  → (3, 270°)
  All points are exactly 3 units from the pole. The graph is the circle of
  radius 3 centered at the pole. One full trace occurs as θ runs over [0, 2π).

Worked example 1.3 a circle through the pole
  Graph r = 2 cos θ.
    θ = 0:     r = 2       → (2, 0°)
    θ = π/6:   r = √3      → (√3, 30°)
    θ = π/4:   r = √2      → (√2, 45°)
    θ = π/3:   r = 1       → (1, 60°)
    θ = π/2:   r = 0       → the pole (the curve passes through the origin)
    θ = 2π/3:  r = −1      → point at (1, 2π/3 + π) = (1, 5π/3) = (1, 300°)
    θ = 3π/4:  r = −√2     → point at (√2, 3π/4 + π) = (√2, 7π/4) = (√2, 315°)
    θ = 5π/6:  r = −√3     → point at (√3, 5π/6 + π) = (√3, 11π/6) = (√3, 330°)
    θ = π:     r = −2      → point at (2, 2π) = (2, 0°)  back to the start
  These points trace the circle of radius 1 centered at (1, 0). The upper
  half of the circle is traced as θ goes from 0 to π/2 with r ≥ 0; the lower
  half is traced as θ goes from π/2 to π with r ≤ 0 (the negative radius puts
  the points on the "opposite" ray). The full circle is traced once as θ goes
  from 0 to π (not 0 to 2π), because the interval [π, 2π] retraces the same
  circle with the sign of r flipped again.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. HOW TO READ A POLAR GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reading a polar graph is like using a compass and a ruler simultaneously:

  - θ is the compass bearing (measured counterclockwise from the polar axis).
  - r is the distance along that bearing.

For each point (r, θ):

  1. Rotate from the polar axis through angle θ.
  2. From the pole, move |r| units along the ray at angle θ if r > 0, or along
     the opposite ray (angle θ + π) if r < 0.
  3. Mark the point.

For example, the point (4, 60°) means: rotate 60° counterclockwise from the
positive x-axis, then move 4 units outward. The point (4, −60°) is the mirror
image across the polar axis: rotate 60° clockwise, then move 4 units.

The grid that guides the sketch: concentric circles r = 1, r = 2, r = 3, ...
(marks of constant distance) and radial rays θ = 0, π/6, π/4, π/3, π/2, ...
(marks of constant angle). Plotting on this grid makes the geometry
transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE EFFECT OF POSITIVE AND NEGATIVE r
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of r is the single most important concept in polar graphing, because
it is the source of loops, cusps, and unexpected shapes.

POSITIVE r (r > 0)

  Move r units from the pole in the direction θ.

  Example: (3, 45°) means: from the pole, along the ray at 45°, move 3 units
  outward.

NEGATIVE r (r < 0)

  Move |r| units from the pole in the direction θ + π (the opposite ray).

  Example: (−3, 45°) means: from the pole, along the ray at 45° + 180° = 225°,
  move 3 units. This is the same point as (3, 225°).

The fundamental identity:

  (−r, θ) = (r, θ + π).

Both describe the same physical point. This is why a polar equation can
produce a loop: as θ varies, r may pass through 0 (the curve goes to the pole)
and then become negative (the curve re-emerges on the opposite side of the
pole), sweeping out a shape that would be hard to describe in Cartesian
coordinates.

Worked example 3.1 negative r
  Plot (−2, π/3).
    Equivalent form: (2, π/3 + π) = (2, 4π/3).
    So the point is on the ray at 240° (4π/3), at distance 2 from the pole.
  Check with Cartesian conversion:
    x = (−2) cos(π/3) = (−2)(1/2) = −1,
    y = (−2) sin(π/3) = (−2)(√3/2) = −√3 ≈ −1.732.
  Alternatively: x = 2 cos(4π/3) = 2(−1/2) = −1, y = 2 sin(4π/3) =
  2(−√3/2) = −√3. Same point. ✓

Worked example 3.2 the origin has infinitely many polar forms
  The origin is (0, θ) for ANY θ. For example, (0, 0°), (0, π/2), (0, π),
  (0, 3π/2) all describe the pole. This is why equations like r = 2 cos θ,
  which give r = 0 at θ = π/2, "pass through the pole" the pole is the point
  (0, π/2) for that equation, and also (0, 0°) for r = 2 sin θ (whose
  equation gives r = 0 at θ = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FAMILY A CIRCLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Four standard polar circle forms.

1) r = a  (a > 0 constant)
   A circle of radius a centered at the pole. Traced once as θ runs over
   [0, 2π).
   Cartesian form: x² + y² = a².

2) r = −a  (a > 0 constant)
   The same circle of radius a centered at the pole (because (−a, θ) = (a, θ +
   π)). Traced once over [0, 2π). Polar form is unusual but valid.

3) r = 2a cos θ  (a > 0)
   A circle of radius a centered at (a, 0). Traced once as θ runs over
   [−π/2, π/2] (where cos θ ≥ 0 and r ≥ 0), or equivalently over [0, π]
   (where cos θ changes sign and the negative-r half re-traces the same
   circle).
   Cartesian form: (x − a)² + y² = a².
   Derivation: multiply both sides by r: r² = 2a r cos θ; substitute
   r² = x² + y² and r cos θ = x: x² + y² = 2ax; complete the square:
   (x − a)² + y² = a².

4) r = 2a sin θ  (a > 0)
   A circle of radius a centered at (0, a). Traced once as θ runs over [0, π].
   Cartesian form: x² + (y − a)² = a².
   Derivation: multiply by r: r² = 2a r sin θ; substitute: x² + y² = 2ay;
   complete the square: x² + (y − a)² = a².

Useful recognition rule:

  If the equation has the form r = k (constant, positive), the circle is
  centered at the pole.
  If the equation has the form r = k cos θ or r = k sin θ (with k > 0), the
  circle passes through the pole and is centered at (k/2, 0) or (0, k/2)
  respectively, with radius k/2.

Worked example 4.1
  Graph r = 2 sin θ.
    θ = 0:    r = 0          → the pole
    θ = π/6:  r = 1          → (1, 30°)
    θ = π/4:  r = √2         → (√2, 45°)
    θ = π/3:  r = √3         → (√3, 60°)
    θ = π/2:  r = 2          → (2, 90°) the top of the circle
    θ = 2π/3: r = √3         → (√3, 120°)
    θ = 3π/4: r = √2         → (√2, 135°)
    θ = 5π/6: r = 1          → (1, 150°)
    θ = π:    r = 0          → the pole again
  The circle has radius 1 and center (0, 1). The interval [0, π] traces the
  full circle once. The interval [π, 2π] retraces the same circle (with the
  sign of r flipped).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. FAMILY B SPIRALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two standard spiral families:

1) ARCHIMEDEAN SPIRAL r = aθ (a ≠ 0)
   As θ increases, r increases linearly. The spiral winds outward with
   consecutive turns equally spaced (the radial gap between turns is 2πa).
   Traced once for θ ≥ 0 (or θ ≤ 0 if a < 0, mirror-imaged).
   Standard example: r = θ.

2) LOGARITHMIC SPIRAL r = a e^(bθ) (a > 0, b ≠ 0)
   As θ increases, r grows exponentially. Consecutive turns are geometrically
   spaced. The spiral has the property that the angle between the tangent and
   the radial direction is constant, which makes it self-similar (scaling the
   spiral gives another copy of itself).

Key properties of Archimedean spirals:

  - The spiral does not close (unlike a circle or a rose). It continues
    outward indefinitely.
  - The distance from the pole to the point (r, θ) is r = aθ, so the spiral
    crosses the polar axis (θ = 0, 2π, 4π, ...) at radii 0, 2πa, 4πa, ...
  - The spiral is symmetric about the line θ = π/2 + something? Not in general.
    It is symmetric about any reflection only in the sense that the
    mirror-imaged spiral corresponds to a → −a.
  - The "trace-once" notion does not apply the way it does for closed curves;
    each θ gives a distinct point (for a ≠ 0), and the spiral is self-
    intersecting in the sense that a ray from the pole intersects the spiral
    infinitely often (once per turn).

Worked example 5.1
  Graph r = θ for 0 ≤ θ ≤ 4π.
    θ = 0:    r = 0             → pole
    θ = π/2:  r = π/2 ≈ 1.571   → 90°, small radius
    θ = π:    r = π ≈ 3.142     → 180°
    θ = 3π/2: r = 3π/2 ≈ 4.712  → 270°
    θ = 2π:   r = 2π ≈ 6.283    → back to 0° direction, radius 6.283
    θ = 5π/2: r = 5π/2 ≈ 7.854  → 90°, radius 7.854
    θ = 3π:   r = 3π ≈ 9.425    → 180°
    θ = 7π/2: r = 7π/2 ≈ 11.00  → 270°
    θ = 4π:   r = 4π ≈ 12.57    → 0°, radius 12.57
  Two full turns of the spiral. The gap between turn 1 and turn 2 along the
  positive x-axis is 4π − 2π = 2π ≈ 6.283, consistent with the radial spacing
  2πa per turn (here a = 1).

Worked example 5.2
  Graph r = e^(θ/4) for −2π ≤ θ ≤ 2π.
    θ = 0:     r = 1
    θ = π/2:   r = e^(π/8) ≈ 1.481
    θ = π:     r = e^(π/4) ≈ 2.193
    θ = 3π/2:  r = e^(3π/8) ≈ 3.248
    θ = 2π:    r = e^(π/2) ≈ 4.810
    θ = −2π:   r = e^(−π/2) ≈ 0.208
  The curve spirals inward as θ → −∞ and outward as θ → +∞. Each full turn
  multiplies r by e^(π/2) ≈ 4.810, so the radial spacing grows geometrically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. FAMILY C ROSE CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rose curves have the form

  r = a sin(nθ)   or   r = a cos(nθ)   (a ≠ 0, n a positive integer).

The petals (loops) are the defining feature.

PETAL COUNT

  - If n is ODD: the curve has n petals.
  - If n is EVEN: the curve has 2n petals.

This rule is the classic exam fact. The reason: when n is even, sin(nθ) or
cos(nθ) has period 2π/n on the level of the "inner" function, but the full
curve requires θ to sweep through 2π to trace all 2n petals; when n is odd,
θ only needs to sweep through π to trace all n petals.

MAXIMUM RADIUS AND PETAL LOCATIONS

  - For r = a sin(nθ):
      max |r| = |a|, occurring when sin(nθ) = ±1, i.e. nθ = π/2 + kπ.
      So petal tips lie at θ = (π/2 + kπ)/n.
  - For r = a cos(nθ):
      max |r| = |a|, occurring when cos(nθ) = ±1, i.e. nθ = kπ.
      So petal tips lie at θ = kπ/n.

In both cases, petals begin and end where r = 0, i.e. where sin(nθ) = 0 or
cos(nθ) = 0.

TRACE-ONCE INTERVALS

  - For n odd:  the full curve is traced once as θ runs over [0, π].
  - For n even: the full curve is traced once as θ runs over [0, 2π].

Worked example 6.1 three-petal rose
  Graph r = 3 cos(3θ).
    n = 3 is odd → 3 petals.
    Max |r| = 3 → petals extend 3 units.
    r = 0 when cos(3θ) = 0, i.e. 3θ = π/2 + kπ, i.e. θ = π/6 + kπ/3.
      For k = 0, 1, 2: θ = π/6, π/2, 5π/6 → the curve passes through the pole
      at these three angles.
    Petal tips: where cos(3θ) = ±1, i.e. θ = kπ/3.
      Tips at θ = 0 (r = 3), θ = π/3 (r = −3, but the negative radius means
      the tip is at θ = π/3 + π = 4π/3 with radius 3), θ = 2π/3 (r = 3, tip
      at θ = 2π/3, radius 3).
    So the three petals lie in the directions 0°, 120° (= 2π/3), and 240°
    (= 4π/3) evenly spaced at 120° intervals.
    Trace once on [0, π].

Worked example 6.2 four-petal rose
  Graph r = 2 cos(2θ).
    n = 2 is even → 2n = 4 petals.
    Max |r| = 2 → petals extend 2 units.
    r = 0 when cos(2θ) = 0, i.e. 2θ = π/2 + kπ, i.e. θ = π/4 + kπ/2.
      θ = π/4, 3π/4, 5π/4, 7π/4 → the curve passes through the pole at these
      four angles.
    Petal tips: cos(2θ) = ±1, i.e. 2θ = kπ, i.e. θ = kπ/2.
      θ = 0 (r = 2), θ = π/2 (r = −2, tip at θ = 3π/2 with radius 2),
      θ = π (r = 2), θ = 3π/2 (r = −2, tip at θ = π/2 with radius 2).
    So petals point at 0°, 90°, 180°, 270° the four cardinal directions.
    Trace once on [0, 2π].

Worked example 6.3 five-petal rose
  Graph r = 2 sin(5θ).
    n = 5 is odd → 5 petals.
    Max |r| = 2 → petals extend 2 units.
    r = 0 when sin(5θ) = 0, i.e. 5θ = kπ, i.e. θ = kπ/5.
      k = 0, 1, 2, 3, 4: θ = 0, π/5, 2π/5, 3π/5, 4π/5 → five zeros.
    Petal tips at sin(5θ) = ±1, i.e. 5θ = π/2 + kπ, i.e.
    θ = π/10 + kπ/5.
      k = 0, 1, 2, 3, 4: θ = π/10, 3π/10, 5π/10 = π/2, 7π/10, 9π/10.
    So the five petals are spaced at 2π/5 = 72° intervals, starting at 18°
    (π/10) and continuing at 54°, 90°, 126°, 162°.
    Trace once on [0, π].

Worked example 6.4 six-petal rose
  Graph r = 4 sin(3θ) careful, n = 3 is odd, so this is THREE petals, not
  six. To get six petals, use even n, e.g. r = 4 sin(2θ) (n = 2 → 4 petals)
  or r = 4 cos(4θ) (n = 4 → 8 petals). To get six petals, use n = 3 with the
  even-symmetry form: actually r = a sin(3θ) has 3 petals (since 3 is odd),
  and r = a sin(6θ) has 6 petals (since 6 is even, 2n = 12? No wait, 2n = 12
  gives 12 petals, not 6).
  Let me recheck: for r = a sin(nθ), petal count is n if n odd, 2n if n even.
    n = 1 → 1 petal.
    n = 2 → 4 petals.
    n = 3 → 3 petals.
    n = 4 → 8 petals.
    n = 5 → 5 petals.
    n = 6 → 12 petals.
  So there is no n for which r = a sin(nθ) gives exactly 6 petals. To get
  6 petals one typically uses a different form (or combines two roses). The
  general rule is important: odd n gives n petals, even n gives 2n petals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. FAMILY D CARDIOIDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cardioid is a heart-shaped curve with a cusp at the pole. The standard forms:

  r = a + a cos θ = a(1 + cos θ)     cusp at θ = π; points right
  r = a − a cos θ = a(1 − cos θ)     cusp at θ = 0; points left
  r = a + a sin θ = a(1 + sin θ)     cusp at θ = 3π/2; points up
  r = a − a sin θ = a(1 − sin θ)     cusp at θ = π/2; points down

with a > 0. The cardioid is traced exactly once as θ runs over [0, 2π).

KEY LANDMARK POINTS (for r = a(1 + cos θ)):

  - θ = 0:  r = 2a  (the far tip, at the pole's right side).
  - θ = π:  r = 0   (the cusp, at the pole).
  - θ = π/2 and θ = 3π/2: r = a (the sides, at radius a in the up and down
    directions).

The cardioid is the boundary case of the limaçon family (|a| = |b| in the
limaçon classification of Section 8).

Worked example 7.1
  Graph r = 2 + 2 cos θ.
    = 2(1 + cos θ).
    θ = 0:     r = 4      → far tip at (4, 0°)
    θ = π/3:   r = 2 + 2(1/2) = 3
    θ = π/2:   r = 2      → (2, 90°)
    θ = 2π/3:  r = 2 + 2(−1/2) = 1
    θ = π:     r = 0      → the cusp at the pole
    θ = 4π/3:  r = 1
    θ = 3π/2:  r = 2
    θ = 5π/3:  r = 3
    θ = 2π:    r = 4      → back to the far tip
  The shape is symmetric about the polar axis, with the heart pointing right.
  Max |r| = 4, achieved at θ = 0.

Worked example 7.2
  Graph r = 3 − 3 sin θ.
    Cusp at θ = π/2 (since sin(π/2) = 1 gives r = 0).
    Far tip at θ = 3π/2 (sin(3π/2) = −1 gives r = 6).
    Heart points downward, with the cusp at the top (touching the pole).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. FAMILY E LIMAÇONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A limaçon has the form

  r = a + b cos θ   or   r = a + b sin θ   (a, b real, b ≠ 0).

The shape depends on the ratio |a| / |b|. There are four cases:

  CASE 1: INNER LOOP |a| < |b|
    The curve has an inner loop (a smaller loop that overlaps the outer
    part). This occurs because r changes sign, so part of the curve is
    traced on the opposite side of the pole.
    Example: r = 1 + 2 cos θ (|a| = 1 < 2 = |b|).

  CASE 2: CARDIOID |a| = |b|
    The inner loop shrinks to a cusp; the curve is a cardioid (Section 7).
    Example: r = 2 + 2 cos θ.

  CASE 3: DIMPLED LIMAÇON |b| < |a| < 2|b|
    The curve has a slight dimple on the side opposite the direction of
    maximum r, but no inner loop.
    Example: r = 3 + 2 cos θ (here |a| = 3, |b| = 2, so |b| = 2 < 3 < 4 = 2|b|).

  CASE 4: CONVEX LIMAÇON |a| ≥ 2|b|
    The curve is convex (no dimple, no loop). The most rounded case.
    Example: r = 5 + 2 cos θ (|a| = 5 ≥ 4 = 2|b|).

KEY LANDMARK POINTS (for r = a + b cos θ with a, b > 0):

  - θ = 0:    r = a + b   (the maximum, on the polar axis).
  - θ = π:    r = a − b   (the minimum; can be zero or negative).
  - θ = π/2, 3π/2:  r = a  (the two "side" points, at radius a in the up and
    down directions).

If a − b < 0 (Case 1), then r becomes negative for θ near π, and the curve
re-emerges on the opposite side of the pole. This negative region is exactly
the inner loop (in the sense that the part of the curve with r < 0 sweeps
across the interior of the outer part, creating a visible loop).

Worked example 8.1 inner loop limaçon
  Graph r = 1 + 2 cos θ.
    |a| = 1 < 2 = |b| → inner loop.
    θ = 0:    r = 3  (far tip on the positive x-axis)
    θ = π/3:  r = 1 + 2(1/2) = 2
    θ = π/2:  r = 1
    θ = 2π/3: r = 1 + 2(−1/2) = 0 → curve passes through the pole here
    θ = π:    r = 1 + 2(−1) = −1  (negative! the point is at (1, 2π) = (1, 0°),
                                      which lies inside the outer loop)
    θ = 4π/3: r = 0 → curve passes through the pole again
    θ = 3π/2: r = 1
    θ = 5π/3: r = 2
    θ = 2π:   r = 3
  The inner loop is traced for θ ∈ (2π/3, 4π/3), where r < 0. The outer
  part is traced for θ ∈ [0, 2π/3] ∪ [4π/3, 2π]. The full curve is traced
  once on [0, 2π).

Worked example 8.2 dimpled limaçon
  Graph r = 3 + 2 cos θ.
    |a| = 3, |b| = 2: |b| < |a| < 2|b| (2 < 3 < 4) → dimpled limaçon.
    θ = 0:    r = 5  (far tip)
    θ = π:    r = 1  (the dimple the smallest r on the curve, at the
                        negative x-axis)
    θ = π/2:  r = 3
  The curve has a slight inward dip at θ = π, but r never reaches 0 or goes
  negative, so there is no inner loop.

Worked example 8.3 convex limaçon
  Graph r = 5 + 2 cos θ.
    |a| = 5 ≥ 4 = 2|b| → convex limaçon.
    θ = 0:    r = 7  (far tip)
    θ = π:    r = 3  (minimum, still positive and large)
    θ = π/2:  r = 5
  The curve is smooth and oval-shaped, with no dip and no loop.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. FAMILY F LEMNISCATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A lemniscate (figure-eight or infinity-shape) has the form

  r² = a² cos(2θ)   or   r² = a² sin(2θ)   (a > 0).

The square makes this a different kind of curve: r² must be nonnegative, so
the curve exists only where the cosine or sine of 2θ is nonnegative.

DOMAIN OF EXISTENCE

  For r² = a² cos(2θ):
    cos(2θ) ≥ 0  ⇔  2θ ∈ [−π/2, π/2] mod 2π  ⇔  θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4].
    Two lobes (along the polar axis, one on each side of the pole).

  For r² = a² sin(2θ):
    sin(2θ) ≥ 0  ⇔  2θ ∈ [0, π] mod 2π  ⇔  θ ∈ [0, π/2] ∪ [π, 3π/2].
    Two lobes along the diagonal directions (rotated 45° from the cos version).

MAXIMUM RADIUS

  For r² = a² cos(2θ): max r² = a² at θ = 0 and θ = π, so max |r| = a at
  θ = 0 and θ = π. The curve reaches distance a from the pole along the
  positive and negative x-axes.
  For r² = a² sin(2θ): max |r| = a at θ = π/4 and θ = 5π/4 (the diagonal
  directions).

TRACE-ONCE INTERVALS

  For r² = a² cos(2θ):
    One lobe on [−π/4, π/4] (traced once).
    The other lobe on [3π/4, 5π/4] (traced once).
    Total: both lobes traced once over [−π/4, π/4] ∪ [3π/4, 5π/4].
  For r² = a² sin(2θ):
    One lobe on [0, π/2].
    The other lobe on [π, 3π/2].

Worked example 9.1
  Graph r² = 4 cos(2θ).
    a² = 4, so a = 2.
    Existence: θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4].
    Key points on the first lobe:
      θ = 0:    r² = 4  → r = ±2 → points (2, 0°) and (−2, 0°) = (2, 180°)
      θ = π/6:  r² = 4 cos(π/3) = 4(1/2) = 2  → r = ±√2
      θ = π/4:  r² = 4 cos(π/2) = 0 → r = 0 (the curve pinches at the pole)
    The first lobe goes from the pole (at θ = π/4), out to (2, 0°) at θ = 0,
    and back to the pole (at θ = −π/4).
    The second lobe is the mirror image across the pole, extending to (−2, 0°)
    at θ = π.
    The overall shape is a horizontal figure-eight (∞).

Worked example 9.2
  Graph r² = 9 sin(2θ).
    a² = 9, so a = 3.
    Existence: θ ∈ [0, π/2] ∪ [π, 3π/2].
    Key points on the first lobe:
      θ = 0:     r² = 0 → the pole
      θ = π/4:   r² = 9 sin(π/2) = 9 → r = ±3 → points (3, π/4) and (−3, π/4)
                 = (3, 5π/4)
      θ = π/2:   r² = 9 sin(π) = 0 → the pole
    The first lobe extends to distance 3 along the diagonal θ = π/4.
    The second lobe extends to distance 3 along the diagonal θ = 5π/4 (= 225°).
    The overall shape is a figure-eight tilted 45° from the polar axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. MAKING A TABLE OF VALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The simplest graphing method is a table of values. Choose angles spaced at
π/12, π/8, or π/6 intervals, compute r for each, plot the points, and connect
smoothly.

For the table, it helps to note the standard cosine and sine values:

  θ       cos θ    sin θ    2θ      cos 2θ    sin 2θ
  ──────  ───────  ───────  ──────  ────────  ───────
  0       1        0        0       1         0
  π/6     √3/2     1/2      π/3     √3/2      1/2
  π/4     √2/2     √2/2     π/2     0         1
  π/3     1/2      √3/2     2π/3    −1/2      √3/2
  π/2     0        1        π       −1        0
  2π/3    −1/2     √3/2     4π/3    −1/2      −√3/2
  3π/4    −√2/2    √2/2     3π/2    0         −1
  5π/6    −√3/2    1/2      5π/3    √3/2      −1/2
  π       −1       0        2π      1         0
  3π/2    0        −1       3π      −1        0
  2π      1        0        4π      1         0

Worked example 10.1 table for r = 2 cos θ
  θ       r = 2 cos θ      Plotted point
  ──────  ───────────────  ───────────────────────
  0       2                (2, 0°)
  π/6     √3               (√3, 30°)
  π/4     √2               (√2, 45°)
  π/3     1                (1, 60°)
  π/2     0                the pole
  2π/3    −1               (1, 2π/3 + π) = (1, 300°)
  3π/4    −√2              (√2, 315°)
  5π/6    −√3              (√3, 330°)
  π       −2               (2, 2π) = (2, 0°)
  Plotting these points and connecting them gives the circle of radius 1
  centered at (1, 0). The negative-r points fill out the lower half of the
  circle.

Note the important rule: when r is negative, plot the point at |r| in the
direction θ + 180°. The points with r < 0 are not "nothing" they are the
other half of the circle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. SYMMETRY TESTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Symmetry simplifies graphing: if a curve is symmetric about an axis or about
the pole, you only need to plot one half (or one quadrant) and reflect.

There are three standard symmetry tests.

SYMMETRY ABOUT THE POLAR AXIS (the positive x-axis)

  Test: replace θ with −θ. If the resulting equation is equivalent to the
  original, the graph is symmetric about the polar axis.

  Example: r = 2 cos θ.
    Replace θ → −θ: r = 2 cos(−θ) = 2 cos θ (since cos is even).
    The equation is unchanged → symmetric about the polar axis.

SYMMETRY ABOUT THE LINE θ = π/2 (the positive y-axis)

  Test: replace θ with π − θ. If the resulting equation is equivalent to the
  original, the graph is symmetric about the line θ = π/2.

  Example: r = 2 sin θ.
    Replace θ → π − θ: r = 2 sin(π − θ) = 2 sin θ (since sin(π − θ) = sin θ).
    The equation is unchanged → symmetric about θ = π/2.

SYMMETRY ABOUT THE POLE (the origin)

  Test: replace r with −r (equivalently, replace θ with θ + π). If the
  resulting equation is equivalent to the original, the graph is symmetric
  about the pole.

  Example: r² = 4 cos 2θ.
    Replace θ → θ + π: cos(2(θ + π)) = cos(2θ + 2π) = cos 2θ.
    The equation is unchanged → symmetric about the pole.

  Example: r = 2 cos θ.
    Replace θ → θ + π: r = 2 cos(θ + π) = −2 cos θ. The equation becomes
    r = −2 cos θ, which is NOT equivalent to r = 2 cos θ (the sign is
    different). So r = 2 cos θ does NOT pass the pole-symmetry test. Indeed,
    the circle of radius 1 centered at (1, 0) is NOT symmetric about the
    origin (the origin lies on the circle, but reflecting the circle across
    the origin gives the circle centered at (−1, 0), a different circle).

CRITICAL SUBTLETY PASSING vs. FAILING A TEST

  - Passing a symmetry test PROVES the symmetry.
  - Failing a symmetry test does NOT prove the absence of symmetry, because
    polar coordinates are non-unique. The same point has infinitely many polar
    representations, and the symmetry may exist under a different
    representation that the test did not try. The three tests above are the
    common ones but are not exhaustive.

  A classic example: r = 2 cos θ fails the pole-symmetry test above, and
  indeed it is not pole-symmetric. But r = sin θ fails the polar-axis test
  (replace θ → −θ gives r = −sin θ, not sin θ), yet the curve r = sin θ (the
  circle of radius 1/2 centered at (0, 1/2)) IS symmetric about the polar
  axis? Actually, no the circle centered at (0, 1/2) is NOT symmetric about
  the x-axis; it is symmetric about the y-axis. So the failure of the test is
  consistent with the absence of the symmetry. The caution is that in some
  cases the symmetry exists but the test is too crude to detect it; in those
  cases you need to try the alternative form (for example, replacing r with
  −r AND θ with θ + π simultaneously, or multiplying both sides by r or r²).

PRACTICAL USE

  - If a curve passes the polar-axis test, plot θ ∈ [0, π] and reflect across
    the x-axis.
  - If a curve passes the θ = π/2 test, plot θ ∈ [−π/2, π/2] and reflect
    across the y-axis.
  - If a curve passes the pole test, plot one half and rotate 180°.
  - If a curve passes two tests, it passes the third (for a "full" symmetry
    group); plot one quadrant and reflect.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. IMPORTANT POINTS WHEN GRAPHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Four landmark questions guide every polar sketch.

QUESTION 1 WHERE IS r = 0?

  Solve f(θ) = 0 for θ. These angles tell you where the curve passes through
  the pole. This is crucial because the pole is where the curve may "pinch"
  (petals, lemniscate lobes, cardioid cusp) or "cross" (rose petals that pass
  through the pole between petals).

  Example: r = 1 + cos θ.
    Set 1 + cos θ = 0 → cos θ = −1 → θ = π. So the curve passes through the
    pole at θ = π (the cusp of the cardioid).

  Example: r = 2 sin(3θ).
    Set sin(3θ) = 0 → 3θ = kπ → θ = kπ/3. So the curve passes through the pole
    at θ = 0, π/3, 2π/3, π, 4π/3, 5π/3 (and continues periodically). These
    are the six angles where the three petals meet at the pole.

QUESTION 2 WHERE IS |r| MAXIMUM?

  The maximum |r| tells you how far the curve extends from the pole.

  Example: r = 3 + 2 cos θ.
    Since −1 ≤ cos θ ≤ 1, the maximum r is 3 + 2(1) = 5 (at θ = 0), and the
    minimum r is 3 + 2(−1) = 1 (at θ = π). The curve extends 5 units from
    the pole at its farthest.

  Example: r = 2 sin(2θ).
    Since −1 ≤ sin(2θ) ≤ 1, the maximum |r| is 2. The petals extend 2 units
    from the pole.

QUESTION 3 WHERE IS r NEGATIVE?

  Negative r creates the visual interest of polar curves. It produces:
    - inner loops (limaçon with |a| < |b|),
    - portions of a circle that are traced on the opposite side,
    - petals of rose curves that swing past the pole,
    - the pinched waist of a lemniscate.

  Example: r = 1 + 2 cos θ.
    r < 0 when 1 + 2 cos θ < 0 → cos θ < −1/2 → θ ∈ (2π/3, 4π/3). On this
    interval, the curve is on the "opposite" side of the pole from the
    direction θ, forming the inner loop.

QUESTION 4 WHERE IS r MAXIMUM / MINIMUM IN MAGNITUDE?

  This is answered by Question 2. The magnitudes of the extremes fix the
  scale of the graph and confirm the family.

ADDITIONAL POINTS

  - Where does the curve cross the polar axis? Solve y = 0, i.e. r sin θ = 0.
    That happens either at r = 0 (the pole) or sin θ = 0 (θ = 0, π, 2π, ...).
    At θ = 0 and θ = π, the points are (r(0), 0°) and (r(π), 180°), which are
    on the positive and negative x-axis.
  - Where does the curve cross the y-axis? Solve x = 0, i.e. r cos θ = 0.
    At θ = π/2 and θ = 3π/2, the points are (r(π/2), 90°) and
    (r(3π/2), 270°), on the positive and negative y-axis.

These four crossings are usually the four "extreme points" of the sketch and
serve as reliable anchors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. STEP-BY-STEP STRATEGY FOR GRAPHING POLAR EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given r = f(θ), work through this checklist.

STEP 1 CLASSIFY THE EQUATION

  Match the equation to a standard family:
    r = a                       → circle centered at pole
    r = a cos θ, a sin θ        → circle through pole
    r = aθ, a e^(bθ)            → spiral
    r = a cos(nθ), a sin(nθ)    → rose
    r = a ± a cos θ, a ± a sin θ → cardioid
    r = a + b cos θ, a + b sin θ → limaçon (classify by |a| vs. |b|)
    r² = a² cos 2θ, a² sin 2θ   → lemniscate

  If the equation does not match any family exactly, it may be a combination
  (for example, r = 1 + 2 cos θ + sin 2θ) then proceed with the general
  table-and-symmetry method.

STEP 2 CHECK SYMMETRY

  Test all three symmetries in Section 11. Use any that hold to reduce the
  work by half or by a quarter.

STEP 3 FIND IMPORTANT ANGLES

  Evaluate r at the standard angles:

    0, π/6, π/4, π/3, π/2, 2π/3, 3π/4, 5π/6, π, 7π/6, 5π/4, 4π/3, 3π/2,
    5π/3, 7π/4, 11π/6, 2π.

  For rose curves with larger n, also evaluate at the petal-tip angles
  θ = (π/2 + kπ)/n (for sin) or θ = kπ/n (for cos).

STEP 4 FIND r = 0

  Solve f(θ) = 0 for θ. These are the pole-crossing angles. Plot the pole as a
  landmark and note where the curve pinches or crosses there.

STEP 5 FIND MAX AND MIN |r|

  Identify the largest and smallest |r|. For equations of the form
  r = a + b(trig), the extremes are a ± |b|.

STEP 6 CHECK SIGN OF r ON THE INTERVAL

  Locate the intervals where r > 0 and where r < 0. For r < 0, the point is on
  the opposite ray, creating loops and opposite-side petals.

STEP 7 FIND AXIS CROSSINGS

  Evaluate r(0) (polar-axis crossing on the positive side), r(π) (negative
  side), r(π/2) (positive y-axis), r(3π/2) (negative y-axis).

STEP 8 PLOT AND CONNECT

  Plot the landmark points and a few intermediate points. Connect smoothly,
  respecting the symmetry and the pole crossings.

STEP 9 VERIFY

  - Is the number of petals correct (for a rose)?
  - Is the maximum radius correct?
  - Does the graph cross the pole where it should?
  - Does the symmetry match what you tested?
  - Does the overall shape match the family (heart for cardioid, infinity for
    lemniscate, flower for rose)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE GRAPHING A ROSE CURVE IN FULL DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graph r = 2 sin(3θ).

Step 1 Classify.
  Form r = a sin(nθ) with a = 2, n = 3. This is a rose curve.

Step 2 Petal count.
  n = 3 is odd → 3 petals.

Step 3 Maximum radius.
  −1 ≤ sin(3θ) ≤ 1 → −2 ≤ r ≤ 2 → max |r| = 2. Petals extend 2 units from
  the pole.

Step 4 r = 0.
  2 sin(3θ) = 0 → sin(3θ) = 0 → 3θ = kπ → θ = kπ/3.
    k = 0: θ = 0
    k = 1: θ = π/3
    k = 2: θ = 2π/3
    k = 3: θ = π
    k = 4: θ = 4π/3
    k = 5: θ = 5π/3
    k = 6: θ = 2π (same as k = 0 mod 2π)
  These are the six angles where the curve passes through the pole. In
  one full trace on [0, π], the curve passes through the pole at
  θ = 0, π/3, 2π/3, π four times.

Step 5 Petal tips.
  Tips at sin(3θ) = ±1, i.e. 3θ = π/2 + kπ, i.e. θ = π/6 + kπ/3.
    k = 0: θ = π/6,    r = 2 · sin(π/2) = 2       → tip at (2, π/6) = (2, 30°)
    k = 1: θ = π/2,    r = 2 · sin(3π/2) = −2     → tip at (−2, π/2) = (2, 3π/2)
                                                     = (2, 270°)
    k = 2: θ = 5π/6,   r = 2 · sin(5π/2) = 2      → tip at (2, 5π/6) = (2, 150°)
  The three petals lie at 30°, 270°, 150°. They are spaced at 120° intervals.

Step 6 Symmetry.
  Test polar axis: replace θ → −θ: r = 2 sin(−3θ) = −2 sin(3θ) ≠ 2 sin(3θ).
  Fails the polar-axis test. (The curve is not symmetric about the x-axis;
  the petals at 30° and 150° are symmetric about the y-axis, but the 270°
  petal breaks the symmetry about the x-axis.)
  Test θ = π/2: replace θ → π − θ: r = 2 sin(3(π − θ)) = 2 sin(3π − 3θ) =
  2 sin(3π) cos(3θ) − 2 cos(3π) sin(3θ) = 0 · cos(3θ) − 2(−1) sin(3θ) =
  2 sin(3θ). Same equation → symmetric about θ = π/2 (the y-axis). ✓
  Test pole: replace θ → θ + π: r = 2 sin(3(θ + π)) = 2 sin(3θ + 3π) =
  2(sin(3θ) cos(3π) + cos(3θ) sin(3π)) = 2(−sin(3θ)) = −2 sin(3θ) ≠ 2 sin(3θ).
  Fails the pole test.
  Conclusion: the curve is symmetric about the y-axis only.

Step 7 Trace interval.
  n = 3 is odd → trace once on [0, π].

Step 8 Sketch.
  Plot the pole (0, 0°), (0, π/3), (0, 2π/3), (0, π) as the curve's points at
  the pole. Plot the petal tips (2, 30°), (2, 150°), (2, 270°). Plot a few
  intermediate points:
    θ = π/12:  r = 2 sin(π/4) = 2(√2/2) = √2 ≈ 1.414
    θ = π/4:   r = 2 sin(3π/4) = 2(√2/2) = √2 ≈ 1.414
    θ = π/2:   r = −2
    θ = 3π/4:  r = 2 sin(9π/4) = 2(√2/2) = √2 ≈ 1.414
  Connect the points smoothly: one petal in the first quadrant (from pole at
  θ = 0 out to (2, 30°) and back to pole at θ = π/3), one petal in the second
  quadrant (from pole at θ = π/3 out to (2, 150°) and back at θ = 2π/3), and
  one petal pointing straight down (from pole at θ = 2π/3 out to (2, 270°)
  and back at θ = π).

Step 9 Verify.
  - 3 petals ✓ (n = 3 odd).
  - Max |r| = 2 ✓.
  - Passes through pole at θ = 0, π/3, 2π/3, π ✓.
  - Symmetric about y-axis ✓ (petals at 30° and 150° mirror each other;
    the 270° petal is its own mirror).
  - Overall shape: three-petaled flower pointing down and to the upper-left
    and upper-right. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE GRAPHING A LIMAÇON WITH INNER LOOP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graph r = 1 + 2 cos θ.

Step 1 Classify.
  Form r = a + b cos θ with a = 1, b = 2. |a| = 1 < 2 = |b| → limaçon with
  inner loop.

Step 2 Landmark values.
  θ = 0:    r = 1 + 2 = 3 (far tip on the positive x-axis, at (3, 0°)).
  θ = π/2:  r = 1 (top point, at (1, 90°)).
  θ = π:    r = 1 + 2(−1) = −1 (negative! the point is at (1, 180° + 180°) =
            (1, 360°) = (1, 0°), which lies inside the outer loop).
  θ = 3π/2: r = 1 (bottom point, at (1, 270°)).
  r = 0 at 1 + 2 cos θ = 0 → cos θ = −1/2 → θ = 2π/3 or θ = 4π/3. The curve
  passes through the pole at these two angles.

Step 3 Sign of r.
  r > 0 for cos θ > −1/2, i.e. θ ∈ (−2π/3, 2π/3) (the outer part of the
  curve).
  r < 0 for cos θ < −1/2, i.e. θ ∈ (2π/3, 4π/3) (the inner loop).
  r = 0 at the two boundary angles 2π/3 and 4π/3.

Step 4 Symmetry.
  Replace θ → −θ: r = 1 + 2 cos(−θ) = 1 + 2 cos θ. Unchanged → symmetric
  about the polar axis.

Step 5 Sketch.
  Plot the far tip (3, 0°) on the positive x-axis. Plot the pole (at
  θ = 2π/3 and 4π/3). Plot (1, 90°) and (1, 270°) on the y-axis. Plot the
  interior point (1, 0°) = (−1, π) (negative r at θ = π gives the point
  (1, 0°) = (1, 360°), which is on the positive x-axis at distance 1 from the
  pole, inside the outer loop).
  Connect smoothly:
    - The outer part of the curve runs from the far tip (3, 0°), through
      (1, 90°) at the top, down to the pole at θ = 2π/3 (which is the right
      pole-crossing point), then continues from the pole back up through the
      bottom (1, 270°) and returns to the far tip (3, 0°). This traces the
      outer "heart-shaped" boundary.
    - The inner loop runs from the pole, through the point (−1, π) =
      (1, 0°) (the tip of the inner loop, pointing right), and back to the
      pole. This is the small loop overlapping the interior of the outer
      part.
  Overall shape: a heart-like outer curve with a small loop inside, pointing
  to the right (toward the positive x-axis).

Step 6 Verify.
  - |a| < |b| ⇒ inner loop ✓.
  - Symmetric about polar axis ✓.
  - Passes through pole at θ = 2π/3 and 4π/3 ✓.
  - Maximum r = 3 (at θ = 0) ✓.
  - Inner-loop tip at (1, 0°) (r = 1, direction 0°) ✓.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHY POLAR GRAPHS ARE IMPORTANT IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Polar graphs are not just a graphing exercise: they are the gateway to a
family of calculus formulas.

AREA ENCLOSED BY A POLAR CURVE

  The area swept out by r = f(θ) as θ runs from a to b is

    A = (1/2) ∫ₐᵇ [f(θ)]² dθ = (1/2) ∫ₐᵇ r² dθ.

  The formula comes from summing infinitesimal circular sectors of area
  (1/2) r² dθ. The "trace-once" interval [a, b] must be chosen so that the
  curve is traced exactly once over that interval; otherwise the formula
  double-counts the area. For rose curves, this means integrating over one
  petal and multiplying by the petal count (or integrating over the full
  trace-once interval).

  Example: for the circle r = 2 cos θ traced once on [−π/2, π/2]:

    A = (1/2) ∫₋_(π/2)^(π/2) (2 cos θ)² dθ = 2 ∫₋_(π/2)^(π/2) cos² θ dθ = π,

  which agrees with the geometric area π · 1² = π for the circle of radius 1.

AREA BETWEEN TWO POLAR CURVES

  If r_outer = f(θ) and r_inner = g(θ) bound a region over [a, b], the area
  between them is

    A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

ARC LENGTH OF A POLAR CURVE

  The arc length of r = f(θ) for θ ∈ [a, b] is

    L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ.

  The derivation uses ds² = dx² + dy² with x = r cos θ, y = r sin θ, giving
  ds² = dr² + r² dθ².

SLOPE OF A POLAR CURVE

  The slope dy/dx of the tangent to r = f(θ) is computed by

    dy/dx = (dy/dθ)/(dx/dθ),

  where dx/dθ = (dr/dθ) cos θ − r sin θ and
  dy/dθ = (dr/dθ) sin θ + r cos θ.

  Special tangents: horizontal tangents where dy/dθ = 0 (and dx/dθ ≠ 0);
  vertical tangents where dx/dθ = 0 (and dy/dθ ≠ 0).

SURFACE AREA AND VOLUME OF REVOLUTION

  Revolving a polar curve about the polar axis (the x-axis) gives surface
  area and volume formulas that are obtained by substituting the polar form
  into the Cartesian formulas.

The graph shapes the loops, petals, and cusps directly influence the
calculus. A rose petal's area is naturally computed in polar coordinates; the
same region in Cartesian coordinates would require splitting into pieces and
dealing with radicals. The limaçon's inner loop is "inside" the outer curve in
a way that requires careful interval selection in the area integral. Every
family's graph shapes are therefore a prerequisite for the corresponding
calculus calculation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. SUMMARY TABLE OF COMMON POLAR GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  EQUATION FORM              CURVE FAMILY       KEY FEATURES
  ─────────────────────────  ─────────────────  ───────────────────────────
  r = a                      circle at pole     radius a, traced on [0, 2π)
  r = a cos θ                circle through pole  center (a/2, 0), radius a/2
  r = a sin θ                circle through pole  center (0, a/2), radius a/2
  r = aθ                     Archimedean spiral  radial gap 2πa per turn
  r = a e^(bθ)               logarithmic spiral  self-similar; r grows
                                                   exponentially with θ
  r = a cos(nθ)              rose               n petals (n odd); 2n petals
                                                   (n even); max |r| = a
  r = a sin(nθ)              rose               same petal count rule;
                                                   petal tips at θ = π/(2n)
                                                   + kπ/n
  r = a(1 ± cos θ)           cardioid           cusp at pole; one lobe
  r = a(1 ± sin θ)           cardioid           rotated version
  r = a + b cos θ,           limaçon            four cases by |a| vs |b|:
    r = a + b sin θ                               inner loop (|a| < |b|),
                                                  cardioid (|a| = |b|),
                                                  dimple (|b| < |a| < 2|b|),
                                                  convex (|a| ≥ 2|b|)
  r² = a² cos 2θ             lemniscate (horizontal ∞)  two horizontal lobes
  r² = a² sin 2θ             lemniscate (diagonal ∞)    two diagonal lobes
  θ = α                      ray                half-line from pole at angle α
  θ = α, α + π               line through pole   full line through pole

COMMON LANDMARK VALUES

  For r = a cos θ or r = a sin θ:  r = 0 at the pole; |r| = |a| at the far
  side of the circle.

  For r = a(1 + cos θ):  r = 2a at θ = 0; r = 0 at θ = π; r = a at θ = ±π/2.

  For r = a + b cos θ:  max r = a + b (at θ = 0); min r = a − b (at θ = π).

  For r = a cos(nθ) or a sin(nθ):  max |r| = |a|; r = 0 at the petal
  boundaries.

  For r² = a² cos 2θ:  max |r| = a (at θ = 0, π); r = 0 at θ = ±π/4, ±3π/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POLAR EQUATION
    r = f(θ)

  CONVERSION
    x = r cos θ,   y = r sin θ,   r² = x² + y²,   tan θ = y/x

  NEGATIVE RADIUS
    (−r, θ) = (r, θ + π)

  NON-UNIQUENESS
    (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)

  SYMMETRY TESTS
    About polar axis:       r(−θ) = r(θ)
    About θ = π/2:          r(π − θ) = r(θ)
    About pole:             r(θ + π) = r(θ)  (equivalently r → −r unchanged)

  PETAL COUNT (rose curves)
    n odd  → n petals
    n even → 2n petals

  PETAL TIPS
    For r = a sin(nθ):  θ = π/(2n) + kπ/n
    For r = a cos(nθ):  θ = kπ/n

  TRACE-ONCE INTERVALS
    r = a:                    [0, 2π)
    r = 2a cos θ:             [−π/2, π/2]
    r = 2a sin θ:             [0, π]
    r = a(1 + cos θ):         [0, 2π)
    r = a sin(nθ), n odd:     [0, π]
    r = a sin(nθ), n even:    [0, 2π]
    r² = a² cos 2θ (one lobe): [−π/4, π/4]

  LIMAÇON CLASSIFICATION
    |a| < |b|          → inner loop
    |a| = |b|          → cardioid
    |b| < |a| < 2|b|   → dimpled limaçon
    |a| ≥ 2|b|         → convex limaçon

  KEY LANDMARKS (for r = a + b cos θ, a, b > 0)
    max r = a + b at θ = 0
    min r = a − b at θ = π
    r = a at θ = π/2 and θ = 3π/2

  CALCULUS FORMULAS (for use in applications)
    Area:        A = (1/2) ∫ₐᵇ r² dθ
    Area between two curves:  A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ
    Arc length:  L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ
    Slope:       dy/dx = (dy/dθ)/(dx/dθ)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Forgetting the negative-r rule.
     When r < 0, the point is at |r| in the direction θ + 180°, not at |r|
     in the direction θ. Plotting negative r "forward" gives the wrong graph
     (a reflected version of the correct one).

  2. Miscomputing the petal count for a rose curve.
     n odd → n petals; n even → 2n petals. Confusing the rule (for example,
     writing "n petals" for all n) gives the wrong count. Examples:
     r = 3 cos(3θ) → 3 petals (not 6). r = 3 cos(2θ) → 4 petals (not 2).

  3. Misidentifying the petal directions.
     For r = a cos(nθ), petal tips are at θ = kπ/n. For r = a sin(nθ), petal
     tips are at θ = π/(2n) + kπ/n. Using the wrong formula rotates the
     entire graph by π/(2n), giving the wrong sketch.

  4. Integrating or tracing over the wrong interval.
     For r = 2 cos θ, the full circle is traced once on [0, π] (or
     [−π/2, π/2]), not on [0, 2π]. Integrating over [0, 2π] double-counts the
     circle and gives area 2π instead of π.

  5. Misclassifying a limaçon.
     The classification is by |a| vs. |b|, not by a vs. b or by the sign of a.
     For example, r = 1 + 2 cos θ has |a| = 1 < 2 = |b| → inner loop.
     r = 2 + 1 cos θ has |a| = 2 > 1 = |b| and 2 < 2(1) = 2? Wait, 2 = 2|b|
     so this is the boundary case? Let me recheck: |b| = 1 < |a| = 2 = 2|b|.
     The condition for dimple is |b| < |a| < 2|b|; here 2 is not < 2, so this
     is the boundary between dimple and convex. At |a| = 2|b|, the curve is
     convex (with zero curvature at θ = π). So r = 2 + cos θ is convex (or
     the boundary of convex). The standard classification is: |a| = 2|b| gives
     a convex limaçon (with a flat spot but no dimple).

  6. Testing symmetry incorrectly.
     The three tests (θ → −θ, θ → π − θ, θ → θ + π) prove a symmetry when
     they pass, but failing a test does not prove absence of the symmetry.
     Also, for the pole test, some textbooks test θ → θ + π instead of
     r → −r; both are valid and equivalent (given the non-uniqueness of polar
     coordinates).

  7. Confusing r = a (a constant) with r = aθ (a spiral).
     r = a is a circle of radius a centered at the pole.
     r = aθ is an Archimedean spiral.
     r = a cos θ is a circle through the pole.
     These three look superficially similar but are completely different
     curves.

  8. Treating r² = a² cos(2θ) as if r = a cos(2θ).
     The square matters. r² = a² cos(2θ) is a lemniscate (two lobes);
     r = a cos(2θ) is a four-petal rose. Two completely different curves.

  9. Misplacing the lemniscate lobes.
     r² = a² cos(2θ) has lobes along the x-axis.
     r² = a² sin(2θ) has lobes along the diagonals y = ±x.
     The orientation is determined by the trig function (cos vs. sin).

  10. Forgetting the domain restriction on the lemniscate.
      r² = a² cos(2θ) exists only where cos(2θ) ≥ 0. Outside that interval,
      the equation has no real solution; the graph has no points there.
      Trying to plot for θ outside the domain gives "empty" regions.

  11. Drawing a spiral as if it were closed.
      A spiral r = aθ does not close. It continues outward indefinitely as
      θ increases. There is no "one full trace" for a spiral; the sketch
      shows a portion of an infinite curve.

  12. Confusing cardioid with limaçon.
      A cardioid is a special case of a limaçon (|a| = |b|). Calling every
      limaçon a cardioid is a mistake; only the |a| = |b| case is a cardioid.

  13. Dropping the "±" in r² equations.
      r² = a² cos 2θ means r = ±a√(cos 2θ). The "±" is important: the
      lemniscate has two lobes, one from each sign, and ignoring the negative
      branch makes the two-lobe lemniscate look like a one-lobe figure.

  14. Misreading the direction of the cardioid.
      r = a(1 + cos θ) points to the right (cusp at θ = π, far tip at θ = 0).
      r = a(1 − cos θ) points to the left (cusp at θ = 0, far tip at θ = π).
      r = a(1 + sin θ) points up (cusp at θ = 3π/2, far tip at θ = π/2).
      r = a(1 − sin θ) points down (cusp at θ = π/2, far tip at θ = 3π/2).
      Reversing the sign rotates the cardioid by π or by π/2.

  15. Not recognizing that some polar equations trace a curve multiple times
      as θ runs over [0, 2π).
      For example, r = 2 cos θ traces the circle once on [0, π], and again
      on [π, 2π]. If you plot θ from 0 to 2π and connect the dots in order,
      you retrace the same circle twice (the same set of points, just
      visited twice). The graph itself is correct; the mistake is in area
      integrals or in statements about the "trace-once" interval.

  16. Misidentifying the petal direction for a rose when the equation is a
      cos vs. sin form.
      r = a cos(nθ) with n odd: one petal points along the positive x-axis
      (tip at θ = 0), and the other petals are at θ = ±2π/n, ±4π/n, ...
      r = a sin(nθ) with n odd: one petal points along θ = π/(2n) (slightly
      rotated off the x-axis), and the petals are at θ = π/(2n) + kπ/n for
      appropriate k.
      Swapping cos and sin rotates the rose by π/(2n).

  17. Misapplying the conversion between polar and Cartesian.
      A "circle" in polar r = 2 cos θ is the Cartesian (x − 1)² + y² = 1, NOT
      the circle x² + y² = 2. The r factor on the right-hand side is what
      produces the shifted center; forgetting this gives the wrong Cartesian
      form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Identify and describe the curve r = 5.
     Solution: Circle of radius 5 centered at the pole. Traced once on
     [0, 2π).

  2. Identify and describe the curve r = θ for 0 ≤ θ ≤ 2π.
     Solution: Archimedean spiral, starting at the pole and winding once
     around, ending at (2π, 2π) with radius 2π ≈ 6.283 on the positive
     x-axis.

  3. Identify and describe the curve r = 2 cos θ.
     Solution: Circle of radius 1 centered at (1, 0). Traced once on
     [−π/2, π/2] or on [0, π].

  4. Identify and describe the curve r = 4 sin θ.
     Solution: Circle of radius 2 centered at (0, 2). Traced once on [0, π].

  5. Identify and describe the curve r = 3 sin(2θ).
     Solution: Rose curve with 2n = 4 petals (n = 2 is even). Max |r| = 3.
     Petal tips at θ = π/4, 3π/4, 5π/4, 7π/4 (diagonal directions).

  6. Identify and describe the curve r = 2 cos(3θ).
     Solution: Rose curve with n = 3 petals (n is odd). Max |r| = 2.
     Petal tips at θ = 0, 2π/3, 4π/3.

  7. Identify and describe the curve r = 2 sin(5θ).
     Solution: Rose curve with n = 5 petals. Max |r| = 2. Petal tips at
     θ = π/10, 3π/10, π/2, 7π/10, 9π/10.

  8. Identify and describe the curve r = 2 + 2 cos θ.
     Solution: Cardioid (a = b = 2). Cusp at pole (θ = π). Far tip at
     (4, 0°). Traced on [0, 2π).

  9. Identify and describe the curve r = 1 + 2 cos θ.
     Solution: Limaçon with inner loop (|a| = 1 < 2 = |b|). Inner loop traced
     on θ ∈ (2π/3, 4π/3) (where r < 0). Outer curve points to the right with
     far tip at (3, 0°).

  10. Identify and describe the curve r = 3 + 2 cos θ.
      Solution: Dimpled limaçon (|b| = 2 < |a| = 3 < 4 = 2|b|). Far tip at
      (5, 0°), dimple at θ = π (r = 1). No inner loop.

  11. Identify and describe the curve r = 5 + 2 cos θ.
      Solution: Convex limaçon (|a| = 5 ≥ 4 = 2|b|). Oval-shaped, no dimple,
      no loop. Far tip at (7, 0°), minimum at θ = π (r = 3).

  12. Identify and describe the curve r² = 4 cos(2θ).
      Solution: Lemniscate with two horizontal lobes (a = 2). Exists on
      θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4]. Max |r| = 2 at θ = 0 and θ = π.

  13. Identify and describe the curve r² = 9 sin(2θ).
      Solution: Lemniscate with two diagonal lobes (a = 3). Exists on
      θ ∈ [0, π/2] ∪ [π, 3π/2]. Max |r| = 3 at θ = π/4 and θ = 5π/4.

  14. Test r = 3 + 2 sin θ for symmetry.
      Solution: Replace θ → π − θ: r = 3 + 2 sin(π − θ) = 3 + 2 sin θ.
      Unchanged → symmetric about θ = π/2 (the y-axis).

  15. Test r = 4 cos θ for symmetry.
      Solution: Replace θ → −θ: r = 4 cos(−θ) = 4 cos θ. Unchanged →
      symmetric about the polar axis. (This makes sense: the circle of radius
      2 centered at (2, 0) is symmetric about the x-axis.)

  16. Test r = 2 sin θ for symmetry about the polar axis.
      Solution: Replace θ → −θ: r = 2 sin(−θ) = −2 sin θ. Not equal to
      2 sin θ, so the crude test fails. The actual circle (center (0, 1),
      radius 1) is NOT symmetric about the x-axis, consistent with the
      failure. ✓

  17. Find the petal count for r = 2 cos(6θ).
      Solution: n = 6 is even, so 2n = 12 petals.

  18. Find the petal count for r = 3 sin(4θ).
      Solution: n = 4 is even, so 2n = 8 petals.

  19. Find where r = 0 for the rose r = 2 sin(3θ).
      Solution: sin(3θ) = 0 → 3θ = kπ → θ = kπ/3. For the trace-once
      interval [0, π], the curve passes through the pole at θ = 0, π/3,
      2π/3, π.

  20. Find where r = 0 for the cardioid r = 1 + cos θ.
      Solution: 1 + cos θ = 0 → cos θ = −1 → θ = π. The cusp is at the pole,
      approached from θ = π.

  21. Find where r is negative for the limaçon r = 1 + 2 cos θ.
      Solution: 1 + 2 cos θ < 0 → cos θ < −1/2 → θ ∈ (2π/3, 4π/3). This
      interval corresponds to the inner loop.

  22. Find the maximum |r| for the spiral r = 2θ on [0, 4π].
      Solution: |r| = 2θ is increasing on [0, 4π], so max |r| = 2(4π) = 8π ≈
      25.13 at θ = 4π.

  23. Identify the shape of r = 5 + 0·cos θ = 5.
      Solution: Circle of radius 5 centered at the pole (the "b cos θ" term
      vanishes).

  24. Identify the shape of r = 0 + 5 cos θ = 5 cos θ.
      Solution: Circle of radius 5/2 centered at (5/2, 0). Passes through
      the pole. This is the boundary case |a| = 0 < |b| = 5 → inner-loop
      limit? Actually |a| = 0 and |b| = 5: the "inner loop" case is
      |a| < |b|, which is 0 < 5 → yes, this is the limiting case of the
      inner-loop limaçon, but the inner loop shrinks to a single point (the
      pole) and the curve becomes a circle. This is the degenerate limaçon
      that is a circle through the pole.

  25. Identify the shape of r = 3 (constant).
      Solution: Circle of radius 3 centered at the pole.

  26. Verify that r = 2 cos θ and r = −2 cos θ are the same curve.
      Solution: (−2 cos θ) = 2 cos(θ + π) (using cos(θ + π) = −cos θ). By the
      negative-r identity, (r, θ) = (2 cos θ, θ) is the same point as
      (−2 cos θ, θ + π) but wait, we need (−2 cos θ, θ + π) which is
      (−(2 cos θ), θ + π) and by the rule this is the same point as
      (2 cos θ, θ). Hmm, let me redo.
      Actually: r = −2 cos θ as an equation means: for each θ, the point is at
      r(θ) = −2 cos θ in the direction θ. Compare with r = 2 cos θ: at angle
      θ, the point is at r = 2 cos θ. The point (−2 cos θ, θ) is the same
      point as (2 cos θ, θ + π). So the equation r = −2 cos θ, evaluated at
      θ, describes the same physical points as the equation r = 2 cos θ
      evaluated at θ + π. Since θ varies over all angles, the two equations
      describe the same set of points. Both are the circle of radius 1
      centered at (1, 0).

  27. For the rose r = 2 sin(2θ), find the angles of the petal tips.
      Solution: sin(2θ) = ±1 → 2θ = π/2 + kπ → θ = π/4 + kπ/2. So
      θ = π/4, 3π/4, 5π/4, 7π/4 (four petal tips, one per petal). Max |r| = 2.

  28. For the rose r = 3 cos(3θ), find the angles of the petal tips.
      Solution: cos(3θ) = ±1 → 3θ = kπ → θ = kπ/3. So θ = 0, π/3, 2π/3
      (three petal tips in [0, π), corresponding to the three petals of the
      odd-n rose). Max |r| = 3.

  29. For the lemniscate r² = 4 cos(2θ), find where r = 0 and where |r| is
      maximum.
      Solution: r = 0 → 4 cos(2θ) = 0 → cos(2θ) = 0 → 2θ = π/2 + kπ →
      θ = π/4 + kπ/2 → θ = ±π/4, ±3π/4 (the pinch points at the pole).
      |r| max → 4 cos(2θ) = 4 → cos(2θ) = 1 → 2θ = 2kπ → θ = kπ → θ = 0, π
      (the outer tips of the lobes). Max |r| = 2.

  30. Convert r = 2 cos θ to Cartesian and identify the curve.
      Solution: Multiply by r: r² = 2r cos θ. Substitute r² = x² + y² and
      r cos θ = x: x² + y² = 2x. Complete the square:
      (x − 1)² + y² = 1. This is the circle of radius 1 centered at (1, 0).

  31. Convert r = 4 sin θ to Cartesian and identify the curve.
      Solution: r² = 4r sin θ → x² + y² = 4y → x² + (y − 2)² = 4. Circle of
      radius 2 centered at (0, 2).

  32. Convert r² = 4 cos 2θ to Cartesian and identify the curve.
      Solution: r⁴ = 4r² cos 2θ = 4(x² − y²). Since r⁴ = (x² + y²)², we have
      (x² + y²)² = 4(x² − y²). This is the lemniscate.

  33. What is the difference between r = 2 cos θ and r = 2 + cos θ?
      Solution: r = 2 cos θ is a circle of radius 1 centered at (1, 0)
      (traced once on [0, π] or [−π/2, π/2]). r = 2 + cos θ is a convex
      limaçon with |a| = 2 ≥ 2|b| = 2 → convex limaçon (boundary case; since
      2 = 2(1), |a| = 2|b|, the curve has a flat spot at θ = π but no
      dimple). The two curves are very different: the circle passes through
      the pole (at θ = π/2), while the limaçon stays at radius ≥ 1 and does
      not pass through the pole.

  34. Sketch r = 3 + 3 sin θ and identify the landmarks.
      Solution: Cardioid (a = b = 3) with cusp at θ = 3π/2 (where
      1 + sin(3π/2) = 0). Far tip at θ = π/2 (r = 3 + 3 = 6, pointing up).
      Symmetric about θ = π/2 (the y-axis). Max r = 6. Traced on [0, 2π).

  35. Sketch r = 2 − 2 sin θ and identify the landmarks.
      Solution: Cardioid with cusp at θ = π/2 (r = 2 − 2 = 0). Far tip at
      θ = 3π/2 (r = 2 − 2(−1) = 4, pointing down). Symmetric about θ = π/2
      (the y-axis)? Let's check: replace θ → π − θ gives r = 2 − 2 sin(π −
      θ) = 2 − 2 sin θ unchanged! So symmetric about θ = π/2 (the y-axis).
      Wait, but the cardioid points down (far tip at 3π/2) is that
      consistent with y-axis symmetry? The y-axis reflection of the point
      (0, −4) (far tip) is (0, −4) itself (on the y-axis). Yes, the far tip
      is ON the y-axis, so y-axis symmetry holds. ✓

  36. For r = 2 sin(4θ), determine the petal count and petal directions.
      Solution: n = 4 is even → 2n = 8 petals. Petal tips at sin(4θ) = ±1 →
      4θ = π/2 + kπ → θ = π/8 + kπ/4. For k = 0, ..., 7: θ = π/8, 3π/8,
      5π/8, 7π/8, 9π/8, 11π/8, 13π/8, 15π/8. Eight petals spaced at π/4 = 45°
      intervals, starting at π/8 = 22.5°.

  37. Identify the curve r = 5.
      Solution: Circle of radius 5 centered at the pole.

  38. Identify the curve r = 5 cos θ + 5 sin θ.
      Solution: This is r = 5(cos θ + sin θ) = 5√2 cos(θ − π/4). By the
      rotated-cos form, this is a circle of radius 5√2/2 centered at
      (5√2/2 cos(π/4), 5√2/2 sin(π/4)) = (5/2, 5/2), passing through the pole.
      Check: multiply by r: r² = 5r cos θ + 5r sin θ → x² + y² = 5x + 5y →
      (x − 5/2)² + (y − 5/2)² = 25/4 + 25/4 = 25/2, so radius √(25/2) = 5/√2
      = 5√2/2. ✓

  39. Identify the curve r = θ (with θ ≥ 0) and describe its growth.
      Solution: Archimedean spiral. Radius grows linearly with angle. Each
      full turn increases r by 2π. There is no "closed" trace interval the
      curve continues outward indefinitely.

  40. Identify the curve r² = −4 cos(2θ).
      Solution: The negative sign on the right means cos(2θ) ≤ 0 is required
      for real r, so the lemniscate lobes lie where cos(2θ) ≤ 0, i.e.
      θ ∈ [π/4, 3π/4] ∪ [5π/4, 7π/4]. This is the same shape as
      r² = 4 cos(2θ) rotated by 90° (lobes along the y-axis instead of the
      x-axis). Max |r| = 2 at θ = π/2 and θ = 3π/2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  POLAR EQUATION:  r = f(θ)
  PLOTTING:        for each θ, plot (r(θ), θ); negative r → opposite direction
  NEGATIVE r:      (−r, θ) = (r, θ + π)

  STANDARD CURVE FAMILIES
    r = a                          circle at pole (radius a)
    r = a cos θ                    circle through pole (center (a/2, 0))
    r = a sin θ                    circle through pole (center (0, a/2))
    r = aθ                         Archimedean spiral (radial gap 2πa/turn)
    r = a e^(bθ)                   logarithmic spiral (self-similar)
    r = a cos(nθ), r = a sin(nθ)   rose (n petals if n odd; 2n if n even)
    r = a(1 ± cos θ), a(1 ± sin θ) cardioid (cusp at pole)
    r = a + b cos θ, a + b sin θ   limaçon (classified by |a| vs. |b|)
    r² = a² cos 2θ, r² = a² sin 2θ lemniscate (two lobes)

  LIMAÇON CLASSIFICATION
    |a| < |b|          inner loop
    |a| = |b|          cardioid
    |b| < |a| < 2|b|   dimpled limaçon
    |a| ≥ 2|b|         convex limaçon

  SYMMETRY TESTS
    Polar axis (x-axis):  replace θ → −θ; check if unchanged
    Vertical line θ = π/2: replace θ → π − θ; check if unchanged
    Pole (origin):        replace r → −r, or θ → θ + π; check if unchanged
    (Passing a test proves symmetry. Failing a test does NOT prove absence
    of the symmetry, because of non-uniqueness of polar coordinates.)

  KEY LANDMARKS TO FIND
    - where r = 0 (pole crossings, cusps, pinch points)
    - max |r| and min |r| (scale and orientation)
    - where r changes sign (intervals of negative r)
    - axis crossings: evaluate r at θ = 0, π/2, π, 3π/2

  TRACE-ONCE INTERVALS
    r = a                       [0, 2π)
    r = 2a cos θ                [−π/2, π/2] (or [0, π])
    r = 2a sin θ                [0, π]
    r = a(1 + cos θ)            [0, 2π)
    r = a sin(nθ), n odd        [0, π]
    r = a sin(nθ), n even       [0, 2π]
    r² = a² cos 2θ (one lobe)   [−π/4, π/4]

  PETAL TIPS
    r = a sin(nθ):  θ = π/(2n) + kπ/n
    r = a cos(nθ):  θ = kπ/n

  PLOTTING STRATEGY
    1. Classify the family.
    2. Check symmetry.
    3. Evaluate r at standard angles (0, π/6, ..., 2π).
    4. Find r = 0 (pole crossings).
    5. Find max |r| (outermost extent).
    6. Find where r < 0 (loops, opposite-side traces).
    7. Find axis crossings (θ = 0, π/2, π, 3π/2).
    8. Plot landmark points.
    9. Connect smoothly.
   10. Verify against the family's expected shape.

  CALCULUS APPLICATIONS
    Area:             A = (1/2) ∫ₐᵇ r² dθ
    Area between:     A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ
    Arc length:       L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ
    Slope of tangent: dy/dx = (dy/dθ)/(dx/dθ)

  COMMON MISTAKES
    - Forgetting the negative-r rule
    - Wrong petal count (n odd → n petals; n even → 2n petals)
    - Wrong petal directions (cos vs. sin offset)
    - Wrong trace-once interval (double-counting)
    - Misclassifying a limaçon
    - Treating r² = a² cos 2θ as r = a cos 2θ
    - Forgetting the domain restriction on a lemniscate
    - Drawing a spiral as if it closed
    - Dropping the ± in r² equations
    - Misreading cardioid orientation (sign of the trig term)
    - Confusing cos-rose vs. sin-rose petal positions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A graph of a polar equation shows how the distance r changes as the angle θ
changes. Unlike Cartesian graphing (where the independent variable x moves
along a fixed axis), polar graphing has a rotating ray on which r is measured,
so the natural shapes are circular, radial, and rotationally symmetric.

The four operational truths:

  1. The negative-radius rule is the engine of the interesting shapes.
     (−r, θ) = (r, θ + π). When r changes sign along a curve, the curve sweeps
     through the pole and re-emerges on the opposite side, creating loops
     (limaçons), petals (roses), and pinch points (lemniscates). Any polar
     sketch that ignores the sign of r will be wrong.

  2. The curve families are defined by simple templates.
     Circles: r = a (at pole) or r = 2a cos θ, r = 2a sin θ (through pole).
     Spirals: r = aθ (Archimedean), r = a e^(bθ) (logarithmic).
     Roses: r = a sin(nθ) or a cos(nθ), with n petals (n odd) or 2n petals
     (n even).
     Cardioids: r = a(1 ± cos θ) or a(1 ± sin θ), with cusp at the pole.
     Limaçons: r = a + b cos θ or a + b sin θ, with four cases by |a| vs. |b|.
     Lemniscates: r² = a² cos 2θ or r² = a² sin 2θ, with two lobes.
     Recognizing the family lets you predict the shape, the symmetry, the
     trace-once interval, and the petal/loop count before plotting a single
     point.

  3. Symmetry tests are powerful but not infallible.
     The three tests (θ → −θ, θ → π − θ, r → −r) prove symmetry when they
     pass. Because polar coordinates are non-unique, failing a test does not
     prove the absence of the symmetry. Use passing tests to halve or quarter
     the plotting work; use failing tests cautiously.

  4. Landmark points drive the sketch.
     For each curve, find: where r = 0 (pole crossings), where |r| is maximum
     (outer extent), where r changes sign (loops and opposite-side traces),
     and the four axis crossings r(0), r(π/2), r(π), r(3π/2). These anchor
     the shape. Connect them smoothly and check the family's expected
     features (petal count, loop presence, cusp location).

The connection to calculus. Every polar area, arc length, and slope
calculation is built on the geometry of the polar graph. The area formula
A = (1/2) ∫ r² dθ integrates over the "trace-once" interval; the arc length
formula L = ∫ √(r² + (r')²) dθ integrates the infinitesimal arc; the slope
formula uses the derivatives of x and y. Recognizing the shape including
where the curve passes through the pole and where it doubles back is the
prerequisite for choosing the right limits and the right number of pieces.

Master the negative-r rule, the family templates, the petal-count rule, the
symmetry tests, and the landmark-point method, and every polar graph becomes
predictable. The plotting method is a compass-and-ruler discipline: rotate to
an angle, move to a distance, mark the point, and connect smoothly watching
for the pole crossings and the sign flips of r that create the characteristic
shape of each family.
  `,
  examples: [
    "r = 4 → circle of radius 4 centered at pole",
    "r = 2 cos θ → circle of radius 1 centered at (1, 0); passes through pole; traced once on [0, π]",
    "r = 2 sin θ → circle of radius 1 centered at (0, 1); passes through pole; traced once on [0, π]",
    "r = θ → Archimedean spiral; radial gap 2π per turn",
    "r = e^(θ/4) → logarithmic spiral; each turn multiplies r by e^(π/2) ≈ 4.81",
    "r = 3 cos(3θ) → rose curve with 3 petals (n = 3 odd); petal tips at θ = 0, 2π/3, 4π/3; max |r| = 3",
    "r = 3 cos(2θ) → rose curve with 4 petals (n = 2 even); petal tips at θ = 0, π/2, π, 3π/2",
    "r = 2 sin(5θ) → rose curve with 5 petals; petal tips at θ = π/10, 3π/10, π/2, 7π/10, 9π/10",
    "r = 2 sin(3θ) → rose curve with 3 petals; petal tips at θ = π/6, π/2, 5π/6",
    "r = 2 sin(4θ) → rose curve with 8 petals; petal tips at θ = π/8 + kπ/4",
    "r = 2 + 2 cos θ → cardioid (a = b = 2); cusp at pole (θ = π); far tip at (4, 0°); max r = 4",
    "r = 2 − 2 sin θ → cardioid pointing down; cusp at θ = π/2; far tip at θ = 3π/2 (r = 4)",
    "r = 1 + 2 cos θ → limaçon with inner loop (|a| = 1 < 2 = |b|); inner loop traced on θ ∈ (2π/3, 4π/3); far tip at (3, 0°)",
    "r = 3 + 2 cos θ → dimpled limaçon (|b| = 2 < |a| = 3 < 4 = 2|b|); far tip at (5, 0°), dimple at θ = π (r = 1)",
    "r = 5 + 2 cos θ → convex limaçon (|a| = 5 ≥ 4 = 2|b|); far tip at (7, 0°), minimum at θ = π (r = 3)",
    "r² = 4 cos(2θ) → lemniscate with horizontal lobes; exists on θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4]; max |r| = 2",
    "r² = 9 sin(2θ) → lemniscate with diagonal lobes; exists on θ ∈ [0, π/2] ∪ [π, 3π/2]; max |r| = 3",
    "r = 3 (constant) → circle of radius 3 centered at pole; traced once on [0, 2π)",
    "r = 4 sin θ → circle of radius 2 centered at (0, 2); traced once on [0, π]",
    "r = 5 cos θ + 5 sin θ → circle of radius 5√2/2 centered at (5/2, 5/2)",
    "Negative radius rule: (−r, θ) = (r, θ + π)",
    "Non-uniqueness: (r, θ) = (r, θ + 2πk) = (−r, θ + π + 2πk)",
    "Symmetry about polar axis: replace θ → −θ; unchanged ⇒ symmetric",
    "Symmetry about θ = π/2: replace θ → π − θ; unchanged ⇒ symmetric",
    "Symmetry about pole: replace r → −r, or θ → θ + π; unchanged ⇒ symmetric",
    "Failing a symmetry test does NOT prove absence of the symmetry (polar non-uniqueness)",
    "r = 2 cos θ: symmetric about polar axis (θ → −θ unchanged)",
    "r = 2 sin θ: symmetric about θ = π/2 (θ → π − θ unchanged)",
    "r² = 4 cos 2θ: symmetric about pole (θ → θ + π unchanged)",
    "r = 2 sin(3θ): symmetric about θ = π/2 (not about polar axis, not about pole)",
    "r = 3 + 2 sin θ: symmetric about θ = π/2",
    "Petal count: n odd → n petals; n even → 2n petals",
    "Petal tips for r = a sin(nθ): θ = π/(2n) + kπ/n",
    "Petal tips for r = a cos(nθ): θ = kπ/n",
    "Trace-once interval: r = a sin(nθ), n odd → [0, π]; n even → [0, 2π]",
    "Trace-once interval: r = 2a cos θ → [0, π] or [−π/2, π/2]",
    "Trace-once interval: r = 2a sin θ → [0, π]",
    "Trace-once interval: r = a(1 + cos θ) → [0, 2π)",
    "Limaçon classification: |a| < |b| → inner loop; |a| = |b| → cardioid; |b| < |a| < 2|b| → dimple; |a| ≥ 2|b| → convex",
    "Limaçon landmarks: max r = a + b at θ = 0; min r = a − b at θ = π; r = a at θ = π/2 and 3π/2",
    "Cardioid landmarks: r = 2a at θ = 0; r = 0 at θ = π (cusp); r = a at θ = π/2 and 3π/2",
    "r = 0: sin(3θ) = 0 → θ = kπ/3 (three-petal rose pole crossings)",
    "r = 0: 1 + cos θ = 0 → θ = π (cardioid cusp at pole)",
    "r < 0 for r = 1 + 2 cos θ on θ ∈ (2π/3, 4π/3) (inner loop)",
    "r < 0 for r = 2 cos θ on θ ∈ (π/2, 3π/2) (lower half of circle traced with negative r)",
    "Convert r = 2 cos θ: multiply by r → x² + y² = 2x → (x − 1)² + y² = 1",
    "Convert r = 4 sin θ: multiply by r → x² + y² = 4y → x² + (y − 2)² = 4",
    "Convert r² = 4 cos 2θ: (x² + y²)² = 4(x² − y²) (lemniscate)",
    "Area formula: A = (1/2) ∫ₐᵇ r² dθ",
    "Area for circle r = 2 cos θ on [−π/2, π/2]: A = π (matches π·1² = π)",
    "Arc length formula: L = ∫ₐᵇ √(r² + (dr/dθ)²) dθ",
    "Slope formula: dy/dx = (dy/dθ)/(dx/dθ)",
    "Warning: negative r means plot at opposite direction θ + π, not at θ",
    "Warning: n odd → n petals, not 2n petals; n even → 2n petals, not n",
    "Warning: r = 2 cos θ traces the circle once on [0, π], not [0, 2π]",
    "Warning: r² = a² cos 2θ is a lemniscate (two lobes), NOT a rose",
    "Warning: r = a cos 2θ is a 4-petal rose, NOT a lemniscate",
    "Warning: lemniscate exists only where cos 2θ ≥ 0 (or sin 2θ ≥ 0)",
    "Warning: a spiral does not close; it continues outward indefinitely",
    "Warning: cardioid orientation depends on the sign: r = a(1 + cos θ) points right; r = a(1 − cos θ) points left",
    "Warning: cos-rose and sin-rose petal positions are offset by π/(2n)",
    "Warning: r = 2 + cos θ is NOT a cardioid; it is a convex limaçon (|a| = 2 ≥ 2|b| = 2)",
    "Warning: r = a + b cos θ with a = 0 and b > 0 is a circle through the pole, not a limaçon with loop",
    "Warning: r = 5 is a circle of radius 5, not a spiral; r = 5θ is a spiral",
    "Warning: r² = a² cos 2θ has a ± on r = ±a√(cos 2θ); both branches trace the two lobes",
  ],
};

export default topic;