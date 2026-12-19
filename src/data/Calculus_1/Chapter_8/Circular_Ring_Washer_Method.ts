// filename: circular-ring-washer-method.ts

const topic = {
  id: "circular-ring-washer-method",
  title: "Circular-Ring / Washer Method A Calculus Perspective",
  summary:
    "A technique for computing the volume of a solid of revolution whose cross-sections perpendicular to the axis of rotation are annuli (rings with a hole): V = π ∫ [R(x)² − r(x)²] dx (rotation about the x-axis) or V = π ∫ [R(y)² − r(y)²] dy (rotation about the y-axis), where R and r are the outer and inner radii from the axis to the farther and nearer curves. This treatment develops the annulus area, the Riemann-sum definition, the relationship to the disk method (r = 0 special case), the crucial criterion for when a solid has a hole, worked examples across curve pairs, offsets for non-coordinate axes, the choice of slice direction, and the structural analogy with the 2D area-between-curves problem.",
  details: `
The circular-ring (washer) method computes the volume of a solid of revolution whose cross-sections are annuli rings with a central hole. It is the natural generalisation of the disk method: when the generating region does not touch the axis of rotation, each slice sweeps out a ring rather than a solid disk. The volume is the integral of the annular areas.

The one-sentence idea:

  The volume of a solid of revolution with a hole is the integral of
  (outer disk area − inner disk area) along the axis of rotation.

The one-formula summary:

  Rotation about the x-axis (region between y = R(x) and y = r(x), R ≥ r ≥ 0):
    V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

  Rotation about the y-axis (region between x = R(y) and x = r(y)):
    V = π ∫꜀ᵈ [R(y)² − r(y)²] dy.

  General form:
    V = π ∫ [R² − r²] d(axis coordinate),

  where R is the *outer* radius (distance from axis to farther curve) and
  r is the *inner* radius (distance from axis to nearer curve).

  Volume element (annulus):
    dV = π (R² − r²) · d(axis coordinate).

  Disk method is the special case r = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A WASHER?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A washer (or circular ring, or annulus) is the shape obtained by removing a smaller concentric disk from the interior of a larger disk.

  GEOMETRIC PARAMETERS:

    Outer radius R distance from the centre to the outer edge.
    Inner radius r distance from the centre to the inner edge (the hole).
    Thickness h perpendicular to the plane of the ring.

  AREA OF THE WASHER FACE:

    Area of the outer disk:   π R².
    Area of the inner hole:   π r².
    Area of the ring:         π R² − π r² = π (R² − r²).

  VOLUME OF A THIN WASHER:

    If the washer has thickness d(axis coordinate), its volume is:

      dV = π (R² − r²) · d(axis coordinate).

  Real-world example: a flat metal washer, a pipe with a hollow core, a
  donut. These are all annuli (with finite thickness in the third direction).

Why the subtraction:

  The solid does not occupy the hole. To compute the volume of material
  actually present, we must exclude the hole's contribution. The area of
  the annulus is the area of the "full" disk (radius R) minus the area of
  the missing disk (radius r). This subtraction is the defining feature
  of the washer method and what distinguishes it from the disk method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHEN THE SOLID HAS A HOLE THE CRITERION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The washer method applies exactly when the solid's cross-sections perpendicular to the axis of rotation are annuli i.e., when the solid has a hole where the axis of rotation is.

  THREE EQUIVALENT CRITERIA:

    CRITERION 1 GEOMETRIC:
      The cross-section perpendicular to the axis is an annulus (a ring
      with a central hole), not a solid disk.

    CRITERION 2 REGION-BASED:
      The generating region does NOT touch the axis of rotation. There is a
      gap between the axis and the region's inner boundary.

    CRITERION 3 RADIUS-BASED:
      Two distinct radii are needed to describe each cross-section an
      outer radius R (to the region's outer boundary) and an inner radius r
      (to the region's inner boundary).

  EXAMPLES THAT REQUIRE THE WASHER METHOD:

    • Region between two curves y = f(x) and y = g(x) (with f > g > 0),
      rotated about the x-axis the region does not touch the x-axis.

    • Region between a curve and a horizontal line y = c (c > 0), rotated
      about the x-axis the region floats above the axis.

    • Annular region (ring-shaped region between two circles), rotated
      about either axis.

    • Region y = x² and y = x (both above x-axis for x ∈ (0, 1)), rotated
      about the x-axis.

  EXAMPLES THAT USE THE DISK METHOD (special case):

    • Region under y = f(x) touching the x-axis, rotated about the x-axis
     the region touches the axis, so r = 0.

    • Region bounded by x = g(y) touching the y-axis, rotated about the
      y-axis.

In short: **if there's a gap between the region and the axis of rotation, use washers. If the region touches the axis, use disks.**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DERIVATION FROM RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The washer formula is the limit of a Riemann sum of annular volumes.

  SETUP:

    Region between y = R(x) (outer, farther from axis) and y = r(x)
    (inner, closer to axis), for x ∈ [a, b], with R(x) ≥ r(x) ≥ 0.
    Rotate about the x-axis.

  PARTITION AND SLICE:

    Divide [a, b] into n equal subintervals of width Δx = (b − a)/n.

    In the i-th subinterval [x_{i−1}, xᵢ], approximate the region by the
    annular region between the outer curve at height R(xᵢ*) and the inner
    curve at height r(xᵢ*).

    Rotating this annular rectangle about the x-axis gives a washer of:

      Outer radius: R(xᵢ*).
      Inner radius: r(xᵢ*).
      Thickness:    Δx.
      Volume:       ΔVᵢ = π [R(xᵢ*)² − r(xᵢ*)²] Δx.

  RIEMANN SUM:

    Vₙ = Σᵢ₌₁ⁿ π [R(xᵢ*)² − r(xᵢ*)²] Δx.

  LIMIT:

    As n → ∞ (Δx → 0), the sum converges to the definite integral:

      V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

The convergence requires R and r to be continuous on [a, b]. Under that hypothesis, the Riemann sums converge to a unique limit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE FORMULA ROTATION ABOUT THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a region between two curves y = R(x) (outer) and y = r(x) (inner) is rotated about the x-axis, the volume is:

  V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

  PARAMETERS:

    R(x) outer radius: the distance from the x-axis to the farther curve.
           (Typically the upper curve, if both curves are above the axis.)

    r(x) inner radius: the distance from the x-axis to the nearer curve.
           (Typically the lower curve, if both are above the axis.)

    a, b endpoints of the x-interval.

    dx thickness of each washer.

  REQUIREMENT:

    R(x) ≥ r(x) ≥ 0 on [a, b]. If the "inner" curve is on the other side
    of the axis (r(x) < 0), use |r(x)| as the inner radius.

  ORDER MATTERS:

    R² − r², NOT r² − R². The outer squared goes first. Reversing gives a
    negative integral, which is physically meaningless for a volume.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FORMULA ROTATION ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a region between x = R(y) (outer) and x = r(y) (inner) is rotated about the y-axis, the volume is:

  V = π ∫꜀ᵈ [R(y)² − r(y)²] dy.

  PARAMETERS:

    R(y) outer radius: distance from y-axis to farther curve.
    r(y) inner radius: distance from y-axis to nearer curve.
    c, d endpoints of the y-interval.
    dy thickness of each washer.

The structure is identical to the x-axis version, with x and y exchanged.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. IDENTIFYING OUTER AND INNER RADII THE CRUCIAL SKILL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common source of errors is reversing R and r. Here are the reliable rules.

  THE RULE:

    R = distance from axis of rotation to the FARTHER boundary.
    r = distance from axis of rotation to the NEARER boundary.

  FOR ROTATION ABOUT THE X-AXIS:

    • Curves above the axis: the curve with the LARGER y-value is farther
      from the x-axis, so it gives R. The curve with the smaller y-value
      gives r.

    • Curves on opposite sides: r is the distance to the nearer curve
      (which may be below the axis). Use absolute value.

  FOR ROTATION ABOUT THE y-AXIS:

    • Curves to the right of the axis: the curve with the LARGER x-value
      is farther from the y-axis, so it gives R. The curve with the
      smaller x-value gives r.

  FOR ROTATION ABOUT AN ARBITRARY LINE y = k (horizontal):

    • Radius = |f(x) − k| (distance from curve to the line y = k).

    • Outer radius R = max of the two distances |R(x) − k| and |r(x) − k|.

  FOR ROTATION ABOUT AN ARBITRARY LINE x = k (vertical):

    • Radius = |f(y) − k|.

    • Outer radius R = max of the two distances |R(y) − k| and |r(y) − k|.

  STRATEGY:

    Always sketch the region and the axis of rotation. Identify which
    curve is farther from the axis and which is nearer. That determines
    R and r without ambiguity. Do not rely on "upper/lower" or "left/right"
    when the axis is not the coordinate axis use actual distances.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE REGION BETWEEN y = 2 AND y = x ON [0, 2]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between y = 2 and y = x on [0, 2] about the x-axis.

  Step 1 Identify the region.

    On [0, 2]: y = 2 is above y = x (since x ≤ 2). Both curves are above
    the x-axis, so the region is entirely in the upper half-plane. The
    region does NOT touch the x-axis (the nearest point of the region to
    the x-axis is y = x, which ranges from 0 to 2 it touches at x = 0
    but only at one point, not along the interval).

    Actually, let me check: at x = 0, the region is a vertical segment from
    y = 0 (inner curve y = x) to y = 2 (outer curve). At x = 0, r = 0, so
    the cross-section at x = 0 is a solid disk (no hole). At x > 0, r = x > 0,
    so the cross-section has a hole. The washer method applies on (0, 2];
    the disk method would apply at the single point x = 0, which doesn't
    affect the integral.

    Conclusion: the washer method applies (r = 0 only at the endpoint).

  Step 2 Identify radii.

    Outer curve: y = 2 (farther from x-axis).
    R = 2.

    Inner curve: y = x (nearer to x-axis).
    r = x.

  Step 3 Set up the integral.

    V = π ∫₀² [R² − r²] dx = π ∫₀² [2² − x²] dx = π ∫₀² (4 − x²) dx.

  Step 4 Integrate.

    ∫ (4 − x²) dx = 4x − x³/3.

  Step 5 Evaluate.

    V = π [4x − x³/3]₀²
      = π [(8 − 8/3) − 0]
      = π (24/3 − 8/3)
      = π (16/3)
      = 16π/3.

  Result: V = 16π/3 cubic units (≈ 16.76).

Structural observations:

  • The solid has a central hole (the inner radius is x, growing from 0 at
    x = 0 to 2 at x = 2). Wait that means the *hole* grows as x increases.
    At x = 2, the inner radius is 2, so the hole is as large as the outer
    radius. That's not right let me recheck.

    The region is *between* y = 2 and y = x on [0, 2]. Rotating about the
    x-axis: at position x, the region extends from y = x (inner) to y = 2
    (outer). Rotating produces a washer with inner radius r = x and outer
    radius R = 2.

    At x = 2: inner radius 2, outer radius 2 the washer has zero
    thickness (area = π(4 − 4) = 0). This is the "closing point" of the
    solid.

    At x = 0: inner radius 0, outer radius 2 the washer is a solid disk
    of radius 2.

    The solid is like a cone with a conical hole a "funnel" or
    "truncated cone with conical hole."

    The volume 16π/3 ≈ 16.76 is correct.

  • Geometric sanity check: the solid is a cone of radius 2 and height 2
    (volume (1/3)π(4)(2) = 8π/3) minus a smaller cone of radius 2 and
    height 2 wait, no. The outer solid is the cone generated by y = 2
    on [0, 2] a cylinder of radius 2 and height 2 volume π(4)(2) = 8π.
    The inner solid (the hole) is the cone generated by y = x on [0, 2]
    volume (1/3)π(2²)(2) = 8π/3. The washer volume is the difference:

      V = 8π − 8π/3 = 24π/3 − 8π/3 = 16π/3. ✓

    The washer integral matches the "solid minus hole" decomposition.

  • The answer is exact: 16π/3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE REGION BETWEEN y = x AND y = x² ON [0, 1]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between y = x and y = x² on [0, 1] about the x-axis.

  Step 1 Identify the region.

    On [0, 1]: x ≥ x² (since x − x² = x(1 − x) ≥ 0). So y = x is above
    y = x².

    Both curves are above the x-axis. The region touches the axis only at
    x = 0 (where x² = 0), so the washer method applies for x > 0.

  Step 2 Identify radii.

    Farther from x-axis: y = x.
    R = x.

    Nearer to x-axis: y = x².
    r = x².

  Step 3 Set up.

    V = π ∫₀¹ [x² − (x²)²] dx = π ∫₀¹ [x² − x⁴] dx.

  Step 4 Integrate.

    ∫ (x² − x⁴) dx = x³/3 − x⁵/5.

  Step 5 Evaluate.

    V = π [x³/3 − x⁵/5]₀¹ = π (1/3 − 1/5) = π (5/15 − 3/15) = π (2/15) = 2π/15.

  Result: V = 2π/15 cubic units (≈ 0.419).

Structural observations:

  • The solid is a "curved funnel" it has a hole that narrows to zero at
    x = 0 and widens to inner radius 1 at x = 1, while the outer radius
    grows from 0 to 1. At x = 1, the annulus has zero width (R = r = 1).

  • Comparison via decomposition: the outer solid is the cone generated
    by y = x on [0, 1] volume π ∫₀¹ x² dx = π/3. The inner solid is the
    paraboloid generated by y = x² on [0, 1] volume π ∫₀¹ x⁴ dx = π/5.
    Difference: π/3 − π/5 = 2π/15. ✓

  • Small volume the region is thin (between y = x² and y = x on [0, 1]),
    so the resulting solid is a thin shell-like shape.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE ROTATION ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between x = 4 and x = y on [0, 4] about the y-axis.

  Step 1 Identify the region.

    On [0, 4] (y-interval): x = 4 is to the right of x = y (since y ≤ 4).
    So x = 4 is farther from the y-axis.

  Step 2 Identify radii.

    Farther from y-axis: x = 4.
    R = 4.

    Nearer to y-axis: x = y.
    r = y.

  Step 3 Set up.

    V = π ∫₀⁴ [4² − y²] dy = π ∫₀⁴ (16 − y²) dy.

  Step 4 Integrate.

    ∫ (16 − y²) dy = 16y − y³/3.

  Step 5 Evaluate.

    V = π [16y − y³/3]₀⁴ = π (64 − 64/3) = π (192/3 − 64/3) = π (128/3) = 128π/3.

  Result: V = 128π/3 cubic units (≈ 134.04).

Structural observations:

  • The solid is a "conical annulus" outer radius 4 (constant, cylinder
    surface), inner radius y (growing cone shape). The washer is widest at
    y = 0 (from inner 0 to outer 4) and narrows to zero width at y = 4
    (inner = outer = 4).

  • Decomposition check: outer solid = cylinder of radius 4 and height 4
   volume π(16)(4) = 64π. Inner solid = cone of radius 4 and height 4
    (generated by x = y) volume (1/3)π(16)(4) = 64π/3. Difference:
    64π − 64π/3 = 128π/3. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE ROTATION ABOUT AN OFF-CENTRE LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between y = x² and y = 0 on [0, 1] about the line y = −1 (the axis is shifted downward).

  Step 1 Identify the region.

    Region: y = x² on [0, 1] above y = 0. It is a small "curved triangle."

  Step 2 Identify radii with the shifted axis.

    Axis is y = −1 (a horizontal line at height −1).

    Distance from each curve to the axis:

      Outer curve y = x²: |x² − (−1)| = x² + 1.
      Inner curve y = 0: |0 − (−1)| = 1.

    Which is outer and which is inner? The axis is at y = −1, and the
    region is at y ∈ [0, 1]. So the region is *above* the axis.

    The farther curve from the axis is the upper one (y = x²), at distance
    x² + 1 from the axis. The nearer curve is y = 0, at distance 1.

    R = x² + 1.
    r = 1.

  Step 3 Set up.

    V = π ∫₀¹ [(x² + 1)² − 1²] dx.

  Step 4 Expand the integrand.

    (x² + 1)² = x⁴ + 2x² + 1.
    So (x² + 1)² − 1² = x⁴ + 2x² + 1 − 1 = x⁴ + 2x².

  Step 5 Integrate.

    ∫ (x⁴ + 2x²) dx = x⁵/5 + 2x³/3.

  Step 6 Evaluate.

    V = π [x⁵/5 + 2x³/3]₀¹ = π (1/5 + 2/3) = π (3/15 + 10/15) = π (13/15) = 13π/15.

  Result: V = 13π/15 cubic units (≈ 2.72).

Structural observations:

  • The axis is at y = −1, so the region floats above the axis, and the
    washer has an *inner* radius of 1 (not 0). Both radii are shifted by
    the axis position.

  • The volume is larger than it would be if rotated about y = 0 (which
    would give π ∫₀¹ x⁴ dx = π/5 ≈ 0.628). The reason: rotating farther
    from the region creates a bigger swept volume the region is farther
    from the axis of rotation, so it sweeps out more volume.

  • This example illustrates the critical point: when the axis is not a
    coordinate axis, the radii are *distances* from the axis, not raw
    coordinate values.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. DISK VS. WASHER STRUCTURAL RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method is the washer method with inner radius r = 0.

  WASHER (general):

    V = π ∫ [R² − r²] d(axis).

  DISK (r = 0):

    V = π ∫ [R² − 0] d(axis) = π ∫ R² d(axis).

The washer formula generalises the disk formula: whenever the region touches the axis, the inner radius is zero, and the washer reduces to a disk.

  WHEN TO USE WHICH:

    • Region touches axis (gap = 0): r = 0 → disk method.
    • Region does not touch axis (gap > 0): r > 0 → washer method.

  PRACTICAL DECISION:

    Look at the region. Does it touch the axis of rotation?

      Yes → disk method.
      No → washer method.

    In practice, students often apply the washer method even for disks
    (setting r = 0), and the formula still works. The two methods are
    not really different the "disk method" is just the special case.
    However, recognising which applies helps set up the integral correctly
    and provides a mental model for what's happening.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE DECOMPOSITION PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The washer volume is the difference between two disk volumes the outer solid minus the inner solid.

  ALGEBRAICALLY:

    V_washer = π ∫ R² dx − π ∫ r² dx
             = V_outer − V_inner.

  GEOMETRICALLY:

    The washer solid is the solid generated by the outer curve minus the
    solid generated by the inner curve (or the solid generated by the
    inner curve, treated as a hole).

  PRACTICAL CONSEQUENCE:

    You can compute the washer volume either by (a) integrating the annular
    area directly, or (b) computing the outer disk volume and subtracting
    the inner disk volume. Both give the same result. This provides a
    powerful sanity check on your work: compute both ways and see if they
    agree.

  WORKED EXAMPLE VERIFICATION:

    Region between y = x and y = x² on [0, 1] about x-axis (Example §8):

      Direct washer: π ∫₀¹ (x² − x⁴) dx = π (1/3 − 1/5) = 2π/15.
      Decomposition: outer disk π∫x² dx = π/3, inner disk π∫x⁴ dx = π/5.
        Difference: π/3 − π/5 = 2π/15. ✓

    The decomposition principle is exact it follows from the linearity of
    the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CHOOSING THE DIRECTION OF SLICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slice direction is dictated by the axis of rotation. Slices must be perpendicular to the axis so that each cross-section is an annulus.

  ROTATION ABOUT THE X-AXIS (horizontal axis):

    Slices: vertical, perpendicular to x-axis.
    Thickness: dx.
    Variable of integration: x.
    Radii: R(x), r(x).
    Formula: V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

  ROTATION ABOUT THE y-AXIS (vertical axis):

    Slices: horizontal, perpendicular to y-axis.
    Thickness: dy.
    Variable of integration: y.
    Radii: R(y), r(y).
    Formula: V = π ∫꜀ᵈ [R(y)² − r(y)²] dy.

  ROTATION ABOUT A HORIZONTAL LINE y = k:

    Slices: vertical, perpendicular to the line y = k.
    Thickness: dx.
    Radii: |f(x) − k| for each curve.
    Formula: V = π ∫ [R(x)² − r(x)²] dx, with R, r as distances from y = k.

  ROTATION ABOUT A VERTICAL LINE x = k:

    Slices: horizontal, perpendicular to the line x = k.
    Thickness: dy.
    Radii: |f(y) − k| for each curve.
    Formula: V = π ∫ [R(y)² − r(y)²] dy.

  WHY PERPENDICULAR:

    The annulus area formula (πR² − πr²) assumes the cross-section is a
    *circle* perpendicular to the axis. If slices are not perpendicular,
    the cross-section is an ellipse (or another shape), and the simple
    annulus formula does not apply.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONNECTION TO AREA BETWEEN CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The washer method is the 3D analogue of the area-between-curves problem.

  AREA BETWEEN CURVES (2D):

    Slice the region into thin strips.
    Each strip: height f(x) − g(x), width dx.
    Area element: dA = [f(x) − g(x)] dx.
    Total area: A = ∫ₐᵇ [f(x) − g(x)] dx.

  WASHER METHOD (3D):

    Slice the solid into thin annular washers.
    Each washer: outer radius R(x), inner radius r(x), thickness dx.
    Annular area: π[R(x)² − r(x)²].
    Volume element: dV = π[R(x)² − r(x)²] dx.
    Total volume: V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

  STRUCTURAL ANALOGY:

    • Both slice perpendicular to the axis of interest.
    • Both subtract an "inner" contribution from an "outer" contribution.
    • Both integrate the difference over the interval.

    The key difference: area uses the *linear* difference [f(x) − g(x)],
    while volume uses the *squared* difference [R² − r²]. This is because
    area is linear in the cross-sectional length, whereas volume is
    quadratic in the cross-sectional radius.

  STRUCTURAL VIEW:

    The washer method is "area between curves" with the added factor of
    rotating the strip into a 3D ring. Both are integral-of-difference
    problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RELATIONSHIP TO THE SHELL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The shell method is an alternative technique for volume of revolution that slices *parallel* to the axis rather than perpendicular to it.

  WASHER:

    Slices perpendicular to axis.
    Each slice is a ring.
    Integrand: π(R² − r²).
    Natural when the region is easily described as a function of x (for
    x-axis rotation) or y (for y-axis rotation).

  SHELL:

    Slices parallel to axis.
    Each slice is a cylindrical shell.
    Integrand: 2π(radius)(height).
    Natural when the region is easily described as a function of x (for
    y-axis rotation) or y (for x-axis rotation) i.e., when the natural
    variable of description matches the axis of rotation.

  THE CHOICE:

    • If the region is naturally described as y = f(x) and rotation is
      about the x-axis: use washers (perpendicular slices, dx).

    • If the region is naturally described as y = f(x) and rotation is
      about the y-axis: use shells (parallel slices, dx, with 2πx as
      the circumference factor) OR washers with dy (requires solving for
      x = f⁻¹(y)).

    • If the region is naturally described as x = f(y) and rotation is
      about the x-axis: use shells (parallel slices, dy) OR washers with
      dx (requires solving for y = f⁻¹(x)).

    • If the region is naturally described as x = f(y) and rotation is
      about the y-axis: use washers (perpendicular slices, dy).

  RULE OF THUMB:

    Use washers when the region is easy to describe in the variable
    *perpendicular* to the axis. Use shells when the region is easy to
    describe in the variable *parallel* to the axis.

  The washer and shell methods are complementary together they cover
  all combinations of description and axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every washer-method problem follows the same procedure.

  Step 1 Sketch the region.
    Draw the curves, the axis of rotation, and the region being rotated.
    Identify intersection points if necessary.

  Step 2 Verify the washer method applies.
    The region must NOT touch the axis of rotation (or must touch it only
    at isolated points). If the region touches along the interval, the
    disk method applies (which is the special case r = 0).

  Step 3 Identify the outer and inner curves.
    For rotation about the x-axis: outer is the curve with the larger
    y-value (or larger |y| if on opposite sides); inner is the curve with
    the smaller y-value.

    For rotation about the y-axis: outer is the curve with the larger
    x-value; inner is the smaller.

    For rotation about y = k or x = k: use distances |f(x) − k| or
    |f(y) − k|.

  Step 4 Determine the limits of integration.
    The endpoints of the interval along the axis of rotation. For x-axis
    rotation, use x-limits. For y-axis rotation, use y-limits.

  Step 5 Write the integral.
    V = π ∫ [R² − r²] d(axis coordinate).

  Step 6 Simplify the integrand.
    Expand squares, subtract, combine like terms. This often reduces the
    integrand to a polynomial or a simple trigonometric expression.

  Step 7 Integrate.
    Find the antiderivative.

  Step 8 Evaluate.
    Apply the limits: V = F(b) − F(a).

  Step 9 Report with units.
    Volume is in cubic units (units³).

  Step 10 Sanity check.
    • Is the answer positive?
    • Is it reasonable compared to a cylinder of the outer radius?
    • Does it match the decomposition principle (V_outer − V_inner)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting to square the radii.
    V = π∫(R² − r²) dx, not π∫(R − r) dx. The squares come from the
    areas of the disks the annular area is πR² − πr², not π(R − r).

  Mistake 2: Reversing the order R² − r² to r² − R².
    The outer squared must come first. Reversing gives a negative volume
    a sign that you've subtracted the wrong way.

  Mistake 3: Mixing up outer and inner radii.
    R is the distance to the *farther* curve; r is the distance to the
    *nearer* curve. Reversing them gives a negative volume. Always sketch
    and check.

  Mistake 4: Measuring radii from the wrong axis.
    For rotation about y = k, the radius of the curve y = f(x) is
    |f(x) − k|, not f(x). Confusing the coordinate value with the
    distance from the axis is a common error, especially when the axis
    is not a coordinate axis.

  Mistake 5: Using the wrong variable of integration.
    For x-axis rotation: use dx. For y-axis rotation: use dy. Using the
    wrong variable gives wrong limits and wrong radii.

  Mistake 6: Forgetting the π.
    Every disk/washer volume has a π. Omitting it gives a wrong answer
    by a factor of π.

  Mistake 7: Applying the washer method when there's no hole (r = 0
              reduces to the disk method not an error, but unnecessary
              work).
    If the region touches the axis, the disk method applies and gives the
    same answer as washers with r = 0. Not technically wrong, but slower
    and potentially confusing.

  Mistake 8: Applying the disk method when there IS a hole.
    If the region doesn't touch the axis, the disk method is wrong (it
    treats the hole as filled). Use washers.

  Mistake 9: Getting the limits of integration wrong.
    The limits are the endpoints of the *interval along the axis*, not
    the endpoints of the *radius*. For rotation about x-axis, the limits
    are x-values, not y-values.

  Mistake 10: Forgetting to simplify the integrand before integrating.
    [R² − r²] can usually be simplified (e.g., x² − x⁴ = x²(1 − x²)).
    Expanding and combining like terms often makes the integration much
    easier. Skipping this step risks errors in integration.

  Mistake 11: Confusing the washer method with the shell method.
    Washer uses perpendicular slices with annular cross-sections
    (π(R² − r²)). Shell uses parallel slices with cylindrical surfaces
    (2πr · h). Different formulas, different slicing directions.

  Mistake 12: Not using absolute values when the curve crosses the axis.
    If the curve being rotated crosses the axis (e.g., f(x) goes from
    positive to negative), the "radius" is not f(x) but |f(x)| the
    distance from the axis. For rotation about the x-axis with f(x)
    crossing, the formula requires |f(x)| as the radius. This is
    equivalent to taking the absolute value of the function over each
    subinterval where it has constant sign.

  Mistake 13: Reporting a negative volume as the answer.
    Volume is always non-negative. A negative answer indicates an
    algebraic error (likely in the order of R² and r²).

  Mistake 14: Forgetting cubic units.
    Volume is in cubic units (units³), not square units (units²). The
    answer is "V = 16π/3 cubic units," not "V = 16π/3."

  Mistake 15: Misidentifying the region when the curves intersect
              inside the interval.
    If the curves cross within [a, b], you must split the integral at the
    crossing points. Otherwise, the "outer" and "inner" curves may swap
    roles within the interval, giving wrong results.

  Mistake 16: Assuming the answer is small when the region is thin.
    A thin region far from the axis sweeps out a large volume the
    distance to the axis is what matters, not just the region's thickness.
    For example, a thin strip at x = 10 rotating about x = 0 sweeps out
    much more volume than the same strip at x = 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA (rotation about the x-axis):
    V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

    R(x) = distance from x-axis to farther curve.
    r(x) = distance from x-axis to nearer curve.
    Limits: x-values of the interval.

  FORMULA (rotation about the y-axis):
    V = π ∫꜀ᵈ [R(y)² − r(y)²] dy.

    R(y) = distance from y-axis to farther curve.
    r(y) = distance from y-axis to nearer curve.
    Limits: y-values of the interval.

  FORMULA (rotation about y = k):
    V = π ∫ₐᵇ [(R(x) − k)² − (r(x) − k)²] dx (when both curves are above k)
    or with absolute values in general.

  FORMULA (rotation about x = k):
    V = π ∫꜀ᵈ [(R(y) − k)² − (r(y) − k)²] dy.

  IDENTIFYING RADII:
    R = distance to the FARTHER curve from the axis.
    r = distance to the NEARER curve from the axis.

  APPLICABILITY:
    Use washers when the region does NOT touch the axis (hole in the solid).
    Use disks (r = 0) when the region touches the axis.

  SLICE DIRECTION:
    Perpendicular to the axis of rotation.
    x-axis → dx (vertical slices).
    y-axis → dy (horizontal slices).

  DECOMPOSITION PRINCIPLE:
    V_washer = V_outer − V_inner, where V_outer is the solid generated by
    the outer curve, and V_inner is the solid generated by the inner curve.

  STANDARD WORKED EXAMPLES:
    y = 2 vs. y = x on [0, 2], about x-axis: V = 16π/3.
    y = x vs. y = x² on [0, 1], about x-axis: V = 2π/15.
    x = 4 vs. x = y on [0, 4], about y-axis: V = 128π/3.
    y = x² vs. y = 0 on [0, 1], about y = −1: V = 13π/15.

  DISK VS. WASHER:
    Disk:   V = π ∫ R² d(axis).
    Washer: V = π ∫ (R² − r²) d(axis).
    Disk is the special case r = 0.

  SHELL METHOD (comparison):
    V = 2π ∫ (radius)(height) d(axis).
    Slices parallel to the axis.
    Use when the region is naturally described in the variable parallel
    to the axis of rotation.

  COMMON INTEGRANDS:
    ∫ x² dx = x³/3.
    ∫ x⁴ dx = x⁵/5.
    ∫ (x² − x⁴) dx = x³/3 − x⁵/5.
    ∫ (x⁴ + 2x²) dx = x⁵/5 + 2x³/3.
    ∫ (4 − x²) dx = 4x − x³/3.
    ∫ (16 − y²) dy = 16y − y³/3.

  UNITS:
    Volume is in cubic units (units³), not square units.

  CONNECTIONS:
    Generalisation of the disk method (r = 0).
    Special case of the general volume formula V = ∫A(axis) d(axis) with
      A = π(R² − r²).
    Analogue of the area-between-curves problem in 2D.
    Complementary to the shell method.
    Prerequisite for center-of-mass computations with annular solids.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The washer method computes the volume of a solid of revolution with a
  central hole by slicing the solid perpendicular to the axis of rotation,
  treating each slice as a thin annulus with outer radius R and inner
  radius r, and integrating the annular areas: V = π∫(R² − r²) d(axis).

The five operational truths:

  1. Volume = integral of annular cross-sectional area.
       Each slice perpendicular to the axis is an annulus of area
       π(R² − r²). Integrating along the axis gives the total volume. This
       is the same principle as the disk method, extended to rings.

  2. The inner radius comes from the hole.
       The subtraction (R² − r²) excludes the hole. Without the inner
       radius, the result would be the volume of a *filled* solid, not the
       actual (hollow) solid. The subtraction is the essential difference
       between the washer and disk methods.

  3. Radii are distances from the axis, not coordinates.
       For rotation about y = k, radius = |f(x) − k|. For rotation about
       x = k, radius = |f(y) − k|. Always measure the distance from the
       axis to the curve, not from the coordinate origin.

  4. The disk method is the r = 0 special case.
       If the region touches the axis, the inner radius is zero, and the
       washer formula reduces to the disk formula. The washer method
       generalises the disk method but in practice, use whichever is
       simplest (r = 0 cases are often easiest to write as disks).

  5. Decomposition verifies the answer.
       V_washer = V_outer − V_inner. Compute the two disk volumes
       separately and subtract; if the result matches the washer integral,
       the computation is correct. This is a powerful sanity check.

The connection to the rest of calculus:

  The washer method brings together:

    • Definite integrals: the volume is a single integral of the annular
      area along the axis.

    • Volume of revolution: it is the natural extension of the disk
      method, handling the case where the solid has a hole.

    • Area between curves: the washer formula mirrors the area-between-
      curves formula, with squared radii replacing linear heights.

    • Center of mass of solids of revolution: the washer volume element
      dV = π(R² − r²) d(axis) is used to compute the center of mass of
      hollow solids.

    • Shell method: the alternative slicing technique (parallel to the
      axis), which is useful when the region is naturally described
      parallel to the axis.

    • Multivariable calculus: the washer method is a prototype of volume
      integration in cylindrical coordinates, with dV = r dr dθ dz.

  The single most important formula:
    V = π ∫ [R² − r²] d(axis coordinate),
    where R is the outer radius (distance to farther curve) and r is the
    inner radius (distance to nearer curve).

  The single most important idea:
    The washer method is the disk method with a hole subtracted. The
    subtraction (R² − r²) not (R − r), not (r² − R²) is the defining
    feature. It captures the geometry of an annulus and correctly excludes
    the hole from the volume. Recognizing when a solid has a hole, and
    correctly identifying outer and inner radii, are the two essential
    skills.
  `,
  examples: [
    "Region between y = 2 and y = x on [0, 2] about x-axis: V = π ∫₀² (2² − x²) dx = π(4x − x³/3)₀² = 16π/3 (annulus: outer 2, inner x)",
    "Region between y = x and y = x² on [0, 1] about x-axis: V = π ∫₀¹ (x² − x⁴) dx = 2π/15 (annulus: outer x, inner x²)",
    "Region between x = 4 and x = y on [0, 4] about y-axis: V = π ∫₀⁴ (16 − y²) dy = 128π/3 (annulus: outer 4, inner y)",
    "Region between y = x² and y = 0 on [0, 1] about y = −1: V = π ∫₀¹ [(x²+1)² − 1²] dx = 13π/15 (offsets: axis at y = −1)",
    "Region between y = √x and y = x/2 about y-axis (shell method alternative)",
    "Washer formula: V = π ∫ [R² − r²] dx (rotation about x-axis)",
    "Washer formula: V = π ∫ [R² − r²] dy (rotation about y-axis)",
    "Identifying radii: R = distance to farther curve, r = distance to nearer curve",
    "Always subtract: Outer² − Inner² (not Inner² − Outer², which gives negative volume)",
    "Disk method is special case r = 0",
    "Decomposition: V_washer = V_outer − V_inner (e.g., cone minus cone = truncated cone)",
    "Slice direction: perpendicular to axis (x-axis → dx; y-axis → dy)",
    "Applicability: use washer when the region does NOT touch the axis (there is a hole)",
    "Region between y = x and y = x² on [0, 1]: region touches x-axis at x = 0 only; washer applies on (0, 1]",
    "Region y = x² on [0, 1] rotated about y = −1: radius = x² + 1 and 1 (both measured from y = −1)",
    "Annulus area: πR² − πr² = π(R² − r²)",
    "Annulus volume element: dV = π(R² − r²) d(axis coordinate)",
    "Riemann sum: V = lim Σ π(R² − r²) Δx = π ∫ (R² − r²) dx",
    "Decomposition check: y = x vs. y = x² on [0, 1] about x-axis: outer disk (y = x) V = π/3, inner disk (y = x²) V = π/5, washer V = π/3 − π/5 = 2π/15 ✓",
    "Decomposition check: y = 2 vs. y = x on [0, 2]: outer cylinder (y = 2) V = 8π, inner cone (y = x) V = 8π/3, washer V = 8π − 8π/3 = 16π/3 ✓",
    "Comparison with disk method: disk uses one radius (r = 0); washer uses two radii (R and r)",
    "Comparison with shell method: washer slices perpendicular to axis; shell slices parallel",
    "Analogy with area between curves: 2D uses f(x) − g(x) (linear); 3D uses R² − r² (squared)",
    "Common error: forgetting to square the radii π(R² − r²), not π(R − r)",
    "Common error: reversing R² and r² gives negative volume",
    "Common error: mixing up outer and inner radii sketch to verify",
    "Common error: measuring radius from the wrong axis for y = k, radius = |f(x) − k|",
    "Common error: using wrong variable dx for x-axis, dy for y-axis",
    "Common error: forgetting the π every washer volume has π",
    "Common error: applying washer when there's no hole use disk instead (r = 0)",
    "Common error: applying disk when there IS a hole use washer",
    "Common error: forgetting cubic units volume is units³, not units²",
    "Common error: missing the absolute value when curve crosses the axis radius = |f(x)|",
    "Common error: not splitting at intersection points within the interval",
    "Common error: reporting a negative volume sign error indicates wrong order of subtraction",
    "Procedure: sketch → verify applicability → identify R and r → determine limits → set up integral → simplify → integrate → evaluate → report → sanity check",
    "Decomposition principle: V_washer = V_outer − V_inner powerful sanity check",
  ],
};

export default topic;