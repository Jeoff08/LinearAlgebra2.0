// filename: circular-disk-method.ts

const topic = {
  id: "circular-disk-method",
  title: "Circular-Disk Method A Calculus Perspective",
  summary:
    "A technique for computing the volume of a solid of revolution whose cross-sections perpendicular to the axis of rotation are solid disks: V = π ∫ₐᵇ [r(x)]² dx (rotation about the x-axis) or V = π ∫꜀ᵈ [r(y)]² dy (rotation about the y-axis). This treatment develops the Riemann-sum definition, the geometric picture of slice-to-disk, the derivation of the πr² factor, worked examples across linear, radical, trigonometric, and exponential generating curves, the dy version, the relationship to the washer method, the criterion for when the disk method applies, and the analogy with the 2D area-under-a-curve problem.",
  details: `
The circular-disk method computes the volume of a solid of revolution by slicing the solid perpendicular to the axis of rotation, approximating each slice by a thin circular disk, and summing the disk volumes with a definite integral. It is the three-dimensional analogue of the "area under a curve" method: instead of summing rectangles to get area, we sum disks to get volume.

The one-sentence idea:

  The volume of a solid of revolution with no hole is the integral of the
  cross-sectional disk areas along the axis of rotation.

The one-formula summary:

  Rotation about the x-axis (region y = f(x) on [a, b], axis is y = 0):
    V = π ∫ₐᵇ [f(x)]² dx.

  Rotation about the y-axis (region x = f(y) on [c, d], axis is x = 0):
    V = π ∫꜀ᵈ [f(y)]² dy.

  General form (radius r varying along the axis):
    V = π ∫ [r]² d(axis coordinate).

  Volume element:
    dV = π r² d(axis coordinate).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT A SOLID OF REVOLUTION IS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A solid of revolution is formed by rotating a plane region about an axis. The rotating region sweeps out a three-dimensional solid whose cross-sections perpendicular to the axis are all circular (or annular, if the region does not touch the axis).

  COMMON EXAMPLES:

    Rotate y = (R/h)x on [0, h] about the x-axis → cone.
    Rotate y = √(R² − x²) on [−R, R] about the x-axis → sphere.
    Rotate y = √(R² − x²) on [0, R] about the x-axis → hemisphere.
    Rotate y = R on [0, h] about the x-axis → cylinder.
    Rotate y = √x on [0, a] about the x-axis → paraboloid.
    Rotate a line x = c about the y-axis → cylinder (of radius c, height = interval).

  CRUCIAL PROPERTY:

    Because each slice perpendicular to the axis is a circle, the volume of
    each slice is (area of the circle) × (thickness). This is what makes the
    method work the cross-sectional area is easy to compute in terms of
    the radius.

  DISTINCT FROM THE WASHER METHOD:

    If the region does NOT touch the axis of rotation, the cross-section is
    an annulus (a ring with a hole), not a solid disk. The washer method is
    then required (V = π∫[R² − r²] d(axis)). The disk method is the special
    case where the inner radius is zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DISK GEOMETRIC DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A disk is the solid obtained by rotating a rectangle about one of its sides. Alternatively, a disk is a right circular cylinder of very small height.

  GEOMETRIC PARAMETERS:

    Radius:    r
    Thickness: Δx (or Δy, or dt, depending on the axis)
    Face area: π r²
    Volume:    π r² · Δx

  When the thickness is infinitesimal:

    dV = π r² dx.

A disk is *not* a sphere, a cone, or a cylinder of finite height. It is a very thin cylinder a "coin" of radius r and negligible thickness. When we sum infinitely many of them, the resulting figure is the solid of revolution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE DERIVATION FROM RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method is the limit of a Riemann sum of disk volumes. The derivation:

  SETUP:

    Region under y = f(x) on [a, b], with f(x) ≥ 0.
    Rotate about the x-axis.

  PARTITION:

    Divide [a, b] into n equal subintervals of width Δx = (b − a)/n.
    Partition points: a = x₀ < x₁ < x₂ < ... < xₙ = b.

  SLICE APPROXIMATION:

    In the i-th subinterval [x_{i−1}, xᵢ], approximate the region by a
    rectangle of height f(xᵢ*) and width Δx (where xᵢ* is any sample point
    in the subinterval).

    Rotating this rectangle about the x-axis gives a thin disk of:

      Radius:    r = f(xᵢ*).
      Thickness: Δx.
      Volume:    ΔVᵢ = π [f(xᵢ*)]² Δx.

  RIEMANN SUM:

    Sum the volumes of all n disks:

      Vₙ = Σᵢ₌₁ⁿ π [f(xᵢ*)]² Δx.

    This is a Riemann sum for the function π[f(x)]² on [a, b].

  LIMIT:

    As n → ∞ (equivalently, Δx → 0), the Riemann sum converges to the
    definite integral:

      V = lim(n→∞) Σᵢ₌₁ⁿ π [f(xᵢ*)]² Δx = π ∫ₐᵇ [f(x)]² dx.

    This is the circular-disk formula.

The convergence requires f to be continuous on [a, b]. Under that hypothesis, the Riemann sums converge to a unique limit independent of the partition and sample-point choices.

  GEOMETRIC MEANING OF THE LIMIT:

    As Δx → 0, each disk's volume shrinks to zero, but the *number* of disks
    grows without bound. The total volume is a finite number the sum of
    infinitely many vanishingly small contributions, which is exactly what
    the definite integral captures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WHY πr² AND NOT πr
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The πr² comes from the *area* of the circular cross-section, which is a quadratic function of the radius. The thickness dx contributes the "third dimension" of the disk's volume.

  DIMENSIONAL ANALYSIS:

    r has units of length (L).
    πr² has units of area (L²).
    dx has units of length (L).
    dV = πr² dx has units of volume (L³).

  If we mistakenly wrote dV = πr dx, the units would be L² square units,
    not cubic which cannot represent a volume.

  GEOMETRIC INTUITION:

    The disk is a cylinder of radius r and height dx. The volume of a
    cylinder is (base area) × (height) = πr² · dx. There is no shortcut:
    the base area is πr², and it cannot be simplified to πr.

  CONTRAST WITH THE 2D CASE:

    In the 2D area-under-a-curve problem, the rectangle has height f(x)
    and width dx, giving area f(x) dx. In 3D, the "height" of the disk is
    the area πr², and the "width" is dx. The pattern is analogous: area =
    height × width (2D), volume = base area × thickness (3D).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FORMULA ROTATION ABOUT THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a region under y = f(x) on [a, b] (with f(x) ≥ 0) is rotated about the x-axis, the volume is:

  V = π ∫ₐᵇ [f(x)]² dx.

  PARAMETERS:

    f(x) the radius of the disk at position x (the distance from the curve
    to the x-axis).

    a the left endpoint of the region.

    b the right endpoint of the region.

    dx the thickness of each disk (infinitesimal).

  REQUIREMENT:

    The region must extend from the x-axis to the curve y = f(x). In other
    words, the axis of rotation (the x-axis) must be a *boundary* of the
    region. If it is not if there is a gap between the axis and the region
   the resulting solid has a hole, and the washer method is needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FORMULA ROTATION ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a region bounded by x = f(y) on [c, d] (with f(y) ≥ 0) is rotated about the y-axis, the volume is:

  V = π ∫꜀ᵈ [f(y)]² dy.

  PARAMETERS:

    f(y) the radius of the disk at height y (the distance from the curve
    to the y-axis).

    c, d the y-endpoints of the region.

    dy the thickness of each disk.

  REQUIREMENT:

    The region must extend from the y-axis to the curve x = f(y), so the
    y-axis is a boundary of the region.

The formula is identical in structure to the x-axis version the variable of integration and the axis of symmetry change, but the disk-volume principle is the same.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE LINE (CONE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating y = x on [0, 3] about the x-axis.

  GEOMETRIC IDENTIFICATION:

    Rotating the line y = x on [0, 3] about the x-axis produces a right
    circular cone with vertex at the origin, height h = 3, and base radius
    R = f(3) = 3.

  Step 1 Identify the radius.

    At each x, the distance from the curve to the x-axis is f(x) = x.

    So r(x) = x.

  Step 2 Set up the integral.

    V = π ∫₀³ [x]² dx = π ∫₀³ x² dx.

  Step 3 Integrate.

    ∫ x² dx = x³/3.

    V = π [x³/3]₀³.

  Step 4 Evaluate.

    V = π (3³/3 − 0³/3) = π (27/3) = 9π.

  Result: V = 9π cubic units.

  VERIFICATION VIA CONE FORMULA:

    Volume of a cone: V = (1/3)πR²h.

    Here R = 3, h = 3, so V = (1/3)π(9)(3) = 9π. ✓

  The integral matches the standard geometric formula the disk method
  reproduces it exactly.

Structural observations:

  • The radius r(x) = x is a linear function the disk radii grow linearly
    from 0 at the vertex to 3 at the base.

  • The integrand [f(x)]² = x² is quadratic reflecting the fact that the
    disk areas grow quadratically along the axis.

  • The volume 9π is between the volume of a cylinder of radius 3 and
    height 3 (27π) and a much smaller shape (0). The cone fills exactly
    1/3 of the cylinder a well-known result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE RADICAL (PARABOLOID)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating y = √x on [0, 4] about the x-axis.

  Step 1 Identify the radius.

    f(x) = √x.

  Step 2 Set up the integral.

    V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx.

  Step 3 Integrate.

    ∫ x dx = x²/2.

    V = π [x²/2]₀⁴.

  Step 4 Evaluate.

    V = π (16/2 − 0) = 8π.

  Result: V = 8π cubic units.

Structural observations:

  • The square root "cancels" against the square in the formula:
    (√x)² = x. This simplification is common in radical-generated solids.

  • The integrand became x (linear), which is easy to integrate.

  • The paraboloid (the solid generated by y = √x) has volume 8π on [0, 4].
    Its cross-sectional radius at x = 4 is √4 = 2, and at x = 0 is 0. The
    volume is intermediate between a cylinder and a cone the paraboloid
    fills more than a cone (which would be (1/3)π(2²)(4) = 16π/3 ≈ 16.76)
    but less than a cylinder (π(2²)(4) = 16π ≈ 50.27). Indeed, 8π ≈ 25.13
    is between the two.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE TRIGONOMETRIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating y = sin x on [0, π] about the x-axis.

  Step 1 Identify the radius.

    f(x) = sin x (which is ≥ 0 on [0, π]).

  Step 2 Set up the integral.

    V = π ∫₀^π sin² x dx.

  Step 3 Integrate (using the half-angle identity sin² x = (1 − cos 2x)/2).

    V = π ∫₀^π [(1 − cos 2x)/2] dx
      = (π/2) ∫₀^π (1 − cos 2x) dx
      = (π/2) [x − (sin 2x)/2]₀^π
      = (π/2) [(π − 0) − (0 − 0)]
      = (π/2)(π)
      = π²/2.

  Result: V = π²/2 cubic units (≈ 4.93).

Structural observations:

  • This requires the trigonometric identity sin² x = (1 − cos 2x)/2 to
    integrate. The identity is essential integrating sin² x directly is
    not elementary.

  • The solid is a "string of beads" shape (sin x arch rotated). The volume
    π²/2 is a clean exact value.

  • The half-angle identity is a standard tool for disk-method problems
    involving sin² or cos².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating y = e^(−x) on [0, 1] about the x-axis.

  Step 1 Identify the radius.

    f(x) = e^(−x) (which is ≥ 0 on [0, 1]).

  Step 2 Set up.

    V = π ∫₀¹ [e^(−x)]² dx = π ∫₀¹ e^(−2x) dx.

  Step 3 Integrate (substitution u = −2x, du = −2 dx).

    V = π [−e^(−2x)/2]₀¹
      = π [−e^(−2)/2 − (−e⁰/2)]
      = π [−e^(−2)/2 + 1/2]
      = (π/2)(1 − e^(−2)).

  Result: V = (π/2)(1 − e^(−2)) ≈ 1.358 cubic units.

Structural observations:

  • The exponential appears in the form [e^(−x)]² = e^(−2x), which integrates
    directly (with a constant factor from the substitution).

  • The result (π/2)(1 − e^(−2)) is exact and positive. Since e^(−2) ≈ 0.135,
    the factor (1 − e^(−2)) ≈ 0.865, so V ≈ 1.36.

  • The upper limit 1 means the solid extends only to x = 1; beyond that,
    the radius decays but the solid continues. The volume from 0 to 1 is
    finite and given by the formula above.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE ROTATION ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating x = √y on [0, 4] about the y-axis.

  Step 1 Identify the radius.

    At each y, the distance from the curve x = √y to the y-axis is √y.

    So r(y) = √y.

  Step 2 Set up.

    V = π ∫₀⁴ (√y)² dy = π ∫₀⁴ y dy.

  Step 3 Integrate.

    V = π [y²/2]₀⁴ = π (16/2 − 0) = 8π.

  Result: V = 8π cubic units.

Structural observations:

  • The setup is identical to Example 2 (§8) with x and y swapped.

  • The curve x = √y (equivalently y = x²) rotated about the y-axis
    produces the same volume as y = √x rotated about the x-axis over the
    corresponding interval. This symmetry between x and y rotations is
    expected the two solid shapes are reflections of each other across
    the line y = x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WHEN THE DISK METHOD APPLIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method applies precisely when the solid has *solid circular cross-sections* no hole in the middle. There are three equivalent ways to state the criterion.

  CRITERION 1 GEOMETRIC:

    The cross-section perpendicular to the axis of rotation is a solid disk
    (not an annulus, i.e., not a ring with a hole).

  CRITERION 2 REGION-BASED:

    The generating region touches the axis of rotation along the entire
    interval. Equivalently, the axis is a *boundary* of the region.

  CRITERION 3 RADIUS-BASED:

    At each position along the axis, the radius of the disk is measured from
    the axis to a single curve. There is only one curve defining the outer
    boundary; no inner boundary is needed.

  EXAMPLES THAT USE THE DISK METHOD:

    • Region under y = f(x) on [a, b] rotated about the x-axis (f ≥ 0).
    • Region between y = f(x) and the x-axis rotated about the x-axis.
    • Region between x = g(y) and the y-axis rotated about the y-axis.

  EXAMPLES THAT REQUIRE THE WASHER METHOD:

    • Region between two curves y = f(x) and y = g(x) rotated about the
      x-axis, where both are above the axis and f > g ≥ 0 the region
      does NOT touch the axis (unless g = 0).
    • Region bounded by a curve and a horizontal line y = c, rotated about
      a horizontal line y = d, where c and d are different the axis is
      not a boundary of the region.

    In these cases, the solid has a hole, and the washer method
    V = π∫(R² − r²) dx is required.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DISK VS. WASHER THE STRUCTURAL RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method is a special case of the washer method with inner radius zero.

  WASHER METHOD (general):

    V = π ∫ [R(x)² − r(x)²] dx,

    where R is the outer radius and r is the inner radius. The region is
    between the outer curve (distance R from axis) and the inner curve
    (distance r from axis).

  DISK METHOD (r = 0):

    When the inner curve *is* the axis, r(x) = 0, and the formula becomes:

      V = π ∫ [R(x)² − 0²] dx = π ∫ [R(x)²] dx.

    This is exactly the disk formula.

  PRACTICAL CONSEQUENCE:

    Recognising a problem as a disk-method problem is equivalent to
    recognising that the inner radius is zero i.e., that the region
    touches the axis of rotation. If the region has a hole, use washers.

  THE TWO FORMULAS SIDE BY SIDE:

    Disk:    V = π ∫ₐᵇ [f(x)]² dx.
    Washer:  V = π ∫ₐᵇ [R(x)² − r(x)²] dx.

    The disk formula is the washer formula with r = 0. Every other feature
    is identical.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CHOOSING THE DIRECTION OF SLICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The key rule: **slice perpendicular to the axis of rotation.** This ensures the cross-sections are circles (disks), which is what makes the disk method apply.

  ROTATION ABOUT THE X-AXIS:

    Axis: horizontal.
    Slices: vertical (perpendicular to x-axis).
    Thickness: dx.
    Variable: x.
    Radius: f(x).
    Formula: V = π ∫ f(x)² dx.

  ROTATION ABOUT THE Y-AXIS:

    Axis: vertical.
    Slices: horizontal (perpendicular to y-axis).
    Thickness: dy.
    Variable: y.
    Radius: f(y).
    Formula: V = π ∫ f(y)² dy.

  ROTATION ABOUT AN ARBITRARY HORIZONTAL LINE y = k:

    Axis: horizontal at height k.
    Slices: vertical.
    Radius: |f(x) − k| (distance from curve to axis).
    Formula: V = π ∫ [f(x) − k]² dx.

  ROTATION ABOUT AN ARBITRARY VERTICAL LINE x = k:

    Axis: vertical at position k.
    Slices: horizontal.
    Radius: |f(y) − k| (distance from curve to axis).
    Formula: V = π ∫ [f(y) − k]² dy.

The radius is always the *distance from the curve to the axis* which may require an offset from the coordinate axis if the rotation axis is not a coordinate axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every disk-method problem follows the same procedure.

  Step 1 Sketch the region.
    Identify the curve(s) bounding the region, the axis of rotation, and
    the interval over which the region is defined.

  Step 2 Verify the disk method applies.
    Check that the region touches the axis of rotation. If there is a gap
    (a hole), the washer method is needed instead.

  Step 3 Identify the radius.
    For rotation about the x-axis: r(x) = distance from curve y = f(x)
    to x-axis = |f(x)| (or f(x) if f ≥ 0).

    For rotation about the y-axis: r(y) = distance from curve x = f(y)
    to y-axis = |f(y)|.

    For rotation about a line y = k: r(x) = |f(x) − k|.

  Step 4 Determine the limits.
    For x-axis rotation: limits are the x-values where the region begins
    and ends.

    For y-axis rotation: limits are the y-values where the region begins
    and ends.

  Step 5 Write the integral.
    V = π ∫ r² d(axis coordinate).

  Step 6 Integrate.
    Find an antiderivative for r² (often using identities or substitutions).

  Step 7 Evaluate.
    Apply the limits: V = [antiderivative](upper) − [antiderivative](lower).

  Step 8 Report.
    State the answer with cubic units.

  Step 9 Sanity check.
    Compare with known formula (if applicable), verify the sign is positive,
    check that the magnitude is reasonable given the region's dimensions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE ANALOGY WITH AREA UNDER A CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method is the direct 3D analogue of the area-under-a-curve method.

  AREA UNDER A CURVE (2D):

    Slice the region into thin rectangles.
    Each rectangle: height f(x), width dx.
    Area element: dA = f(x) dx.
    Total area: A = ∫ₐᵇ f(x) dx.

  DISK METHOD (3D):

    Slice the solid into thin disks.
    Each disk: radius f(x), thickness dx.
    Volume element: dV = π[f(x)]² dx.
    Total volume: V = π ∫ₐᵇ [f(x)]² dx.

  STRUCTURAL COMPARISON:

    • Both use vertical slicing (when rotating about the x-axis).
    • Both sum infinitesimal contributions (rectangles for area, disks for
      volume).
    • Both require continuous f (the disk method additionally requires f ≥ 0
      for the region to be "above" the axis, though the formula works for
      f < 0 with squared values).
    • The 3D integrand is the cross-sectional *area* π[f(x)]², whereas the
      2D integrand is the cross-sectional *length* f(x).

  GENERALISATION:

    This analogy generalises: for a solid with cross-sectional area A(x)
    perpendicular to the x-axis, the volume is:

      V = ∫ₐᵇ A(x) dx.

    The disk method is the special case where A(x) = π[f(x)]². The washer
    method is the case where A(x) = π[R(x)² − r(x)²]. The area-under-a-curve
    method is the case where A(x) = f(x) (no π, no square because it's
    area, not volume).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. VOLUME ELEMENTS AND THE GENERAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The disk method is a special case of the general volume-by-cross-section formula:

  GENERAL VOLUME FORMULA:

    If a solid has cross-sectional area A(x) perpendicular to the x-axis,
    for x ∈ [a, b], then the volume is:

      V = ∫ₐᵇ A(x) dx.

  For a solid of revolution about the x-axis with radius r(x):

    A(x) = π [r(x)]².

    So V = π ∫ₐᵇ [r(x)]² dx.

  For a solid of revolution about the y-axis with radius r(y):

    A(y) = π [r(y)]².

    So V = π ∫꜀ᵈ [r(y)]² dy.

  For a solid of revolution with inner and outer radii R and r:

    A(x) = π [R(x)² − r(x)²] (washer method).

The unified view: **volume = integral of cross-sectional area.** The disk and washer methods are just specific choices of A(x) dictated by the geometry of the solid.

  LIMITS OF THE METHOD:

    The disk method requires the solid to have *circular* cross-sections.
    For solids with non-circular cross-sections (squares, triangles, etc.),
    the general cross-section method applies with the appropriate A(x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting to square the radius.
    The formula is V = π∫r² dx, not V = π∫r dx. The πr² comes from the
    disk's area; without the square, the "volume" has units of length²,
    which is wrong.

  Mistake 2: Forgetting the π.
    The π is part of the disk area. Omitting it gives a wrong answer by a
    factor of π.

  Mistake 3: Using the disk method when there is a hole.
    If the region does not touch the axis of rotation, the solid has a hole.
    Use the washer method: V = π∫(R² − r²) dx.

  Mistake 4: Using dx when rotating about the y-axis (or dy when rotating
              about the x-axis).
    The variable of integration must match the axis of rotation. For x-axis
    rotation, use dx. For y-axis rotation, use dy.

  Mistake 5: Getting the limits of integration wrong.
    The limits are the endpoints of the generating region along the axis
    of rotation. For rotation about the x-axis, the limits are x-values.
    For rotation about the y-axis, the limits are y-values. Mixing these up
    produces nonsense.

  Mistake 6: Forgetting the square in the integrand.
    The integrand is [f(x)]², not f(x). This is the single most common
    error in disk-method problems.

  Mistake 7: Misidentifying the radius when the axis is not a coordinate axis.
    If rotating about y = 3 with the curve at y = f(x), the radius is
    |f(x) − 3|, not f(x). The offset matters.

  Mistake 8: Confusing which variable to use when the region is not described
              in the natural form.
    If the region is described as y = f(x) but is rotated about the y-axis,
    either (a) convert to x = f⁻¹(y) and use dy, or (b) use the shell method.
    Using dy with y = f(x) directly gives wrong limits and wrong radius.

  Mistake 9: Forgetting that (√x)² = x and treating it as √(x²) = |x| or
              some other mistake.
    (√x)² = x for x ≥ 0. This simplification is common and important.

  Mistake 10: Not using trigonometric identities when squaring sin or cos.
    ∫sin² x dx is not sin³ x / 3 (that would be for sin² x cos x).
    Use sin² x = (1 − cos 2x)/2. Similarly for cos².

  Mistake 11: Reporting the answer as the integrand's antiderivative without
              evaluating the limits.
    The disk method gives a *number* (the volume), not a function. Apply
    the limits via the FTC.

  Mistake 12: Forgetting cubic units.
    Volume is in cubic units (units³), not square units (units²). The
    answer is "V = 9π cubic units," not "V = 9π units."

  Mistake 13: Confusing the volume of the solid with the volume of the
              generating region.
    The solid of revolution is a three-dimensional object; the generating
    region is a two-dimensional area. They are different quantities with
    different units.

  Mistake 14: Assuming the disk method applies to a region "above" the axis
              when the axis is not a boundary.
    The region y = x² on [0, 1] rotated about y = −1 does NOT use the disk
    method there's a gap between the region and the axis. The washer
    method is needed.

  Mistake 15: Not verifying continuity.
    The disk method requires f to be continuous on [a, b]. If f has a
    discontinuity, the Riemann-sum limit may not exist, and the volume may
    be undefined or require improper-integral techniques.

  Mistake 16: Switching the order of limits.
    The volume is positive, so the upper limit must be larger than the
    lower limit (in the natural direction). If you reverse the limits,
    you get the negative of the correct volume (via ∫ₐᵇ = −∫_bᵃ). Be
    consistent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA (rotation about the x-axis):
    V = π ∫ₐᵇ [f(x)]² dx.
    Radius: distance from y = f(x) to x-axis.
    Limits: x-values of the region's extent.

  FORMULA (rotation about the y-axis):
    V = π ∫꜀ᵈ [f(y)]² dy.
    Radius: distance from x = f(y) to y-axis.
    Limits: y-values of the region's extent.

  GENERAL FORMULA (rotation about a line y = k):
    V = π ∫ₐᵇ [f(x) − k]² dx.
    (Radius is the distance from curve to the axis.)

  GENERAL FORMULA (rotation about a line x = k):
    V = π ∫꜀ᵈ [f(y) − k]² dy.

  DISK VS. WASHER:
    Disk: V = π ∫ r² d(axis).
    Washer: V = π ∫ (R² − r²) d(axis).
    Disk is the special case r = 0.

  APPLICABILITY:
    Use the disk method when the cross-section perpendicular to the axis
    is a solid circle equivalently, when the generating region touches
    the axis of rotation along the entire interval.

  SLICE DIRECTION:
    Perpendicular to the axis of rotation.
    x-axis rotation → vertical slices (dx).
    y-axis rotation → horizontal slices (dy).

  STANDARD WORKED EXAMPLES:
    y = x on [0, 3] about x-axis: V = 9π (cone, matches (1/3)πR²h).
    y = √x on [0, 4] about x-axis: V = 8π (paraboloid).
    y = sin x on [0, π] about x-axis: V = π²/2 (using half-angle identity).
    y = e^(−x) on [0, 1] about x-axis: V = (π/2)(1 − e^(−2)).
    x = √y on [0, 4] about y-axis: V = 8π.

  COMMON INTEGRANDS:
    ∫ x² dx = x³/3.
    ∫ x dx = x²/2.
    ∫ [e^(kx)]² dx = e^(2kx)/(2k).
    ∫ sin² x dx = x/2 − sin(2x)/4 (via half-angle identity).
    ∫ cos² x dx = x/2 + sin(2x)/4.

  UNITS:
    Volume is in cubic units (units³), not square units.

  CONNECTIONS:
    Analogous to the area-under-a-curve method (rectangles → disks).
    Special case of the washer method (inner radius zero).
    Special case of the general volume-by-cross-section formula
      (V = ∫A(x) dx with A(x) = πf(x)²).
    Prerequisite for center-of-mass of a solid of revolution.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The circular-disk method computes the volume of a solid of revolution by
  slicing the solid perpendicular to the axis of rotation, treating each
  slice as a thin disk of radius f(x) and thickness dx, and integrating the
  disk areas: V = π ∫ [f(x)]² dx.

The five operational truths:

  1. Volume = integral of cross-sectional area.
       The disk method is a special case of the general principle V = ∫ A(x) dx
       where A(x) is the cross-sectional area. For a solid of revolution
       whose cross-sections are circles, A(x) = π[f(x)]².

  2. The radius is the distance from the curve to the axis.
       For rotation about the x-axis: r = f(x). For rotation about the
       y-axis: r = f(y). For rotation about a line y = k: r = |f(x) − k|.
       The radius is *always* the distance from the curve to the axis of
       rotation never just a coordinate value.

  3. The formula requires no hole.
       The disk method applies when the cross-section is a solid circle.
       Equivalently, the generating region must touch the axis of rotation.
       When the region does not touch the axis, the solid has a hole, and
       the washer method (V = π∫[R² − r²]) is needed.

  4. Slice direction is dictated by the axis of rotation.
       Perpendicular slices. x-axis rotation uses vertical slices (dx);
       y-axis rotation uses horizontal slices (dy). The variable of
       integration matches the axis of rotation.

  5. Known formulas verify the method.
       The disk method reproduces classical volume formulas:
         Cone:  (1/3)πR²h.
         Cylinder: πR²h.
         Sphere: (4/3)πR³.
       These provide sanity checks and confirm the method's correctness.

The connection to the rest of calculus:

  The circular-disk method is the bridge between two-dimensional
  integration and three-dimensional volume:

    • Area under a curve: 2D analogue V = ∫f(x) dx becomes V = π∫f(x)² dx
      with the square and π added.

    • Washer method: generalisation the disk method is the washer method
      with inner radius r = 0.

    • General cross-section method: V = ∫ A(x) dx with A(x) chosen by the
      geometry of the solid.

    • Center of mass of a solid of revolution: uses the disk volume element
      dV = π[f(x)]² dx in the moment integrals.

    • Shell method: alternative method for solids of revolution, useful when
      the region is more naturally sliced parallel to (rather than
      perpendicular to) the axis of rotation.

    • Multivariable calculus: the disk method is the prototype of volume
      integration in cylindrical and spherical coordinates.

  The single most important formula:
    V = π ∫ₐᵇ [f(x)]² dx   (rotation about the x-axis),
    V = π ∫꜀ᵈ [f(y)]² dy   (rotation about the y-axis).

  The single most important idea:
    A solid of revolution is a stack of thin circular disks. Each disk's
    volume is πr² dx (or πr² dy). Summing these volumes is a definite
    integral. The method works because the cross-sections are circles
    whose areas are easy to compute, and it fails (requiring washers)
    only when the solid has a hole where the axis of rotation sits.
  `,
  examples: [
    "y = x on [0, 3] about x-axis: V = π ∫₀³ x² dx = 9π (cone with R = 3, h = 3, matches (1/3)πR²h = 9π)",
    "y = √x on [0, 4] about x-axis: V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = 8π (paraboloid)",
    "y = sin x on [0, π] about x-axis: V = π ∫₀^π sin² x dx = π ∫₀^π (1 − cos 2x)/2 dx = π²/2 (trig identity needed)",
    "y = e^(−x) on [0, 1] about x-axis: V = π ∫₀¹ e^(−2x) dx = (π/2)(1 − e^(−2))",
    "x = √y on [0, 4] about y-axis: V = π ∫₀⁴ (√y)² dy = π ∫₀⁴ y dy = 8π",
    "y = x on [0, h] about x-axis: V = π ∫₀^h x² dx = πh³/3 (cone with R = h, matches (1/3)πh²h)",
    "y = R (constant) on [0, h] about x-axis: V = π ∫₀^h R² dx = πR²h (cylinder)",
    "Cone: V = (1/3)πR²h reproduced by disk method with y = (R/h)x",
    "Cylinder: V = πR²h reproduced by disk method with y = R (constant)",
    "Sphere: V = (4/3)πR³ reproduced by disk method with y = √(R² − x²) on [−R, R]",
    "Hemisphere: V = (2/3)πR³ reproduced by disk method with y = √(R² − x²) on [0, R]",
    "Disk volume element: dV = π r² d(axis coordinate) the foundation of the method",
    "Radius interpretation: r is the distance from the curve to the axis of rotation (not just a coordinate value)",
    "Formula (x-axis): V = π ∫ₐᵇ [f(x)]² dx radius is f(x), limits are x-values",
    "Formula (y-axis): V = π ∫꜀ᵈ [f(y)]² dy radius is f(y), limits are y-values",
    "Formula (line y = k): V = π ∫ₐᵇ [f(x) − k]² dx radius is the distance |f(x) − k|",
    "Applicability: use the disk method when the solid has no hole when the region touches the axis of rotation",
    "Disk vs washer: disk is the washer method with inner radius r = 0",
    "Washer method: V = π ∫ [R² − r²] d(axis) used when the solid has a hole",
    "Slice direction: perpendicular to the axis of rotation (x-axis → vertical slices; y-axis → horizontal slices)",
    "Riemann sum derivation: V = lim Σ π[f(xᵢ*)]² Δx = π ∫ [f(x)]² dx",
    "Dimensional check: r has units of length, πr² has units of area, dx has units of length, πr² dx has units of volume",
    "Analogy with area-under-a-curve: 2D slices rectangles (area f(x) dx), 3D slices disks (volume πf(x)² dx)",
    "General volume formula: V = ∫ A(x) dx with A(x) = π[f(x)]² for disks",
    "Common integration: ∫x² dx = x³/3; ∫x dx = x²/2; ∫e^(2kx) dx = e^(2kx)/(2k); ∫sin²x dx = x/2 − sin(2x)/4",
    "Common error: forgetting to square the radius V = π∫r² dx, not π∫r dx",
    "Common error: forgetting π the disk area is πr², not r²",
    "Common error: using dx when rotating about the y-axis (should be dy)",
    "Common error: applying the disk method when the region has a hole use washers instead",
    "Common error: misidentifying the radius when the axis is not a coordinate axis use |f(x) − k| for rotation about y = k",
    "Common error: forgetting to use trig identities for ∫sin²x or ∫cos²x",
    "Common error: reporting the antiderivative instead of the evaluated definite integral",
    "Common error: forgetting cubic units volume is units³, not units²",
    "Common error: reporting a negative volume the limits must be in the standard direction (upper > lower)",
    "Verification via known formulas: cone, cylinder, sphere volumes are reproduced by the disk method",
    "Applications: engineering design, fluid volumes, manufacturing, physics (moments of inertia via dV)",
    "Procedure: sketch region → verify no hole → identify radius → identify limits → set up integral → integrate → evaluate → report with cubic units → sanity check",
  ],
};

export default topic;