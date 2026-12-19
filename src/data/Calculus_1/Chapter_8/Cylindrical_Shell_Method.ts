// filename: cylindrical-shell-method.ts

const topic = {
  id: "cylindrical-shell-method",
  title: "Cylindrical-Shell Method A Calculus Perspective",
  summary:
    "A technique for computing the volume of a solid of revolution by decomposing the solid into thin hollow cylindrical shells: V = 2π ∫ (radius)(height) d(axis variable). This treatment develops the shell-volume element, the Riemann-sum definition, the rule that slices are parallel to the axis of rotation, worked examples about both coordinate axes and about off-centre lines, the comparison with the disk and washer methods, the strategy for choosing among the three methods, the algebraic-avoidance advantage (no need to invert functions), and the connection to the general Pappus-style sweep-of-area view.",
  details: `
The cylindrical-shell method computes the volume of a solid of revolution by decomposing the solid into thin hollow cylindrical shells like the layers of an onion and integrating the shell volumes. Unlike the disk and washer methods, which slice *perpendicular* to the axis of rotation, the shell method slices *parallel* to the axis. This seemingly small change has large consequences: the shell method often avoids the algebra of solving a function for the other variable, and it is frequently simpler than the washer method for regions described naturally as y = f(x) rotated about a vertical axis.

The one-sentence idea:

  The volume of a solid of revolution is the integral of (circumference) ×
  (height) × (thickness) over the shells that compose it: V = 2π ∫ r h d(axis variable).

The one-formula summary:

  Rotation about the y-axis (vertical axis), vertical strips (dx):
    V = 2π ∫ₐᵇ x · h(x) dx,
    where h(x) = (top curve) − (bottom curve) at position x.

  Rotation about the x-axis (horizontal axis), horizontal strips (dy):
    V = 2π ∫꜀ᵈ y · h(y) dy,
    where h(y) = (right curve) − (left curve) at position y.

  General form:
    V = 2π ∫ r · h d(axis variable),
    where r = distance from the strip to the axis of rotation,
          h = length of the strip (parallel to the axis),
          d(axis variable) = thickness of the shell.

  Volume element (one shell):
    dV = 2π r h d(axis variable).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A CYLINDRICAL SHELL?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cylindrical shell is a thin hollow cylinder like the outer layer of a soda can, a section of pipe, or the peel of an orange. Geometrically, it is the region between two concentric cylinders of nearly equal radii, or equivalently, a very thin rectangular sheet wrapped into a circle.

  GEOMETRIC PARAMETERS:

    Radius r the distance from the central axis to the middle of the
    shell wall.

    Height h the length of the shell along the axis.

    Thickness d(axis) the very small width of the shell wall.

  VOLUME OF A THIN SHELL:

    The shell can be "unrolled" into a thin rectangular sheet:

      Length = circumference = 2πr,
      Height = h,
      Thickness = d(axis).

    The volume of the sheet (which equals the volume of the shell) is:

      dV = (2πr)(h)(d(axis)) = 2π r h d(axis).

  INTUITION:

    Imagine peeling an onion layer by layer. Each layer is a thin shell
    of onion. The volume of each layer is (its circumference) × (its
    height) × (its thickness). Summing all layers gives the volume of
    the onion.

  WHY THE THICKNESS FACTOR IS SMALL:

    In the limit as d(axis) → 0, the shell's inner and outer radii become
    equal, and the shell becomes an infinitesimally thin cylindrical
    surface of area 2πrh. Multiplying by the infinitesimal thickness
    gives the volume element dV = 2πrh d(axis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASIC IDEA BEHIND THE SHELL METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The shell method slices the generating region into thin strips *parallel to the axis of rotation*. When each strip is rotated around the axis, it sweeps out a cylindrical shell.

  SETUP:

    A region R in the xy-plane, rotated about an axis L (vertical or
    horizontal).

  SLICING:

    If L is vertical (e.g., the y-axis), slice R with vertical strips.
    If L is horizontal (e.g., the x-axis), slice R with horizontal strips.

    Key: the strips are PARALLEL to the axis of rotation.

  SHELL FORMATION:

    When a strip at distance r from the axis is rotated about the axis,
    it forms a thin cylindrical shell of radius r, height h (the length
    of the strip), and thickness d(axis).

  VOLUME ELEMENT:

    dV = 2π r h d(axis).

  INTEGRATION:

    Sum the shell volumes over all strips:
      V = 2π ∫ r h d(axis).

The method works because the *sum of the shell volumes* exactly equals the total volume of the solid. Each shell is a layer of the solid; stacking the layers concentrically fills the solid completely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHERE THE FORMULA COMES FROM THE "UNROLLING" DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The 2πrh d(axis) formula can be derived by "unrolling" the shell into a flat rectangle.

  THE UNROLLING:

    Imagine cutting the cylindrical shell along a vertical line and
    unrolling it into a flat sheet. The sheet is a rectangle of:

      Width = circumference of the shell = 2πr,
      Height = h,
      Thickness = d(axis).

    The volume of this rectangular sheet (which is the same as the
    volume of the shell it was unrolled from) is:

      dV = (2πr)(h)(d(axis)) = 2π r h d(axis).

  WHY THE AREA OF THE UNROLLED SHEET IS EXACTLY 2πrh:

    The curved surface of a cylinder of radius r and height h has
    surface area 2πrh (a standard geometry fact). When the cylinder is
    cut and unrolled, this curved surface becomes a flat rectangle of
    dimensions 2πr by h. Adding thickness d(axis) gives a thin slab of
    volume 2πrh d(axis).

  WHY THE APPROXIMATION IS EXACT IN THE LIMIT:

    For a shell of finite thickness Δr, the "average radius" is
    r_avg = r_outer − Δr/2, and the exact volume is:

      ΔV = π r_outer² h − π r_inner² h = π h (r_outer² − r_inner²)
          = π h (r_outer + r_inner)(r_outer − r_inner)
          = 2π h r_avg Δr.

    When Δr → 0, r_avg → r, and ΔV → 2π r h dr. This is exact.

  ALTERNATIVE VIEW WASHER LIMIT:

    The shell volume element can also be derived by taking the difference
    of two disk volumes at slightly different radii:

      dV = [π(r + dr)² − π r²] h = π[r² + 2r dr + (dr)² − r²] h
         = π[2r dr + (dr)²] h
         ≈ 2π r h dr   (dropping the second-order term (dr)²).

    This reinforces the connection between the shell formula and the
    disk formula: the shell is the "infinitesimal difference" of two
    concentric disks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE THREE COMPONENTS RADIUS, HEIGHT, THICKNESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every shell-method problem requires identifying three quantities. Getting them right is the entire setup.

  RADIUS (r):

    The distance from the strip to the axis of rotation.

    Rotation about the y-axis (axis x = 0): r = |x| (usually x, if the
    region is to the right of the y-axis).

    Rotation about the x-axis (axis y = 0): r = |y| (usually y, if the
    region is above the x-axis).

    Rotation about a vertical line x = k: r = |x − k|.

    Rotation about a horizontal line y = k: r = |y − k|.

    KEY POINT: r is a *distance* to the axis, not a coordinate value,
    unless the axis is a coordinate axis.

  HEIGHT (h):

    The length of the strip, parallel to the axis.

    Rotation about the y-axis (vertical strips): h = top(x) − bottom(x),
    the vertical length of the strip at position x.

    Rotation about the x-axis (horizontal strips): h = right(y) − left(y),
    the horizontal length of the strip at position y.

    The height is always measured *along* the strip direction, which is
    parallel to the axis of rotation.

  THICKNESS (d(axis)):

    The infinitesimal width of the strip.

    Vertical strips (parallel to y-axis): thickness = dx, integrate in x.

    Horizontal strips (parallel to x-axis): thickness = dy, integrate in y.

    The choice of dx vs. dy is dictated by the orientation of the strips,
    which is dictated by the axis of rotation (parallel).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE FORMULA ROTATION ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region between x = a and x = b is rotated about the y-axis, use vertical strips (parallel to the y-axis):

  V = 2π ∫ₐᵇ r(x) · h(x) dx.

  For the most common case (region to the right of the y-axis, between
  top curve f(x) and bottom curve g(x)):

    r(x) = x (distance from strip at x to y-axis).
    h(x) = f(x) − g(x) (vertical length of the strip).
    Limits: x from a to b (the region's left and right endpoints).

  So:

    V = 2π ∫ₐᵇ x [f(x) − g(x)] dx.

  INTERPRETATION:

    At each x, a vertical strip of height f(x) − g(x) and width dx is
    rotated about the y-axis. The strip sweeps out a thin cylindrical
    shell of radius x, height f(x) − g(x), and thickness dx. The integral
    sums the shell volumes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE FORMULA ROTATION ABOUT THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region between y = c and y = d is rotated about the x-axis, use horizontal strips (parallel to the x-axis):

  V = 2π ∫꜀ᵈ r(y) · h(y) dy.

  For the most common case (region above the x-axis, between right curve
  f(y) and left curve g(y)):

    r(y) = y (distance from strip at y to x-axis).
    h(y) = f(y) − g(y) (horizontal length of the strip).
    Limits: y from c to d.

  So:

    V = 2π ∫꜀ᵈ y [f(y) − g(y)] dy.

This is the exact mirror image of the y-axis rotation formula: swap x and y, and the structure is identical.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE CRITICAL RULE SLICES PARALLEL TO THE AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important rule for the shell method:

  SLICES ARE PARALLEL TO THE AXIS OF ROTATION.

  Axis of rotation        Slices                Thickness    Variable
  ────────────────────────────────────────────────────────────────────
  Vertical (y-axis, x=k)  Vertical strips       dx           x
  Horizontal (x-axis,     Horizontal strips     dy           y
              y=k)

  CONTRAST WITH DISK / WASHER:

    Disk / Washer: slices perpendicular to axis.
    Shell:         slices parallel to axis.

  WHY THIS RULE:

    A strip parallel to the axis, when rotated, sweeps out a hollow
    cylinder (the shell). A strip perpendicular to the axis, when
    rotated, sweeps out a disk (or washer). The geometric figure
    determines which volume element and which formula apply.

  PRACTICAL CONSEQUENCE:

    If you find yourself wanting to use vertical strips (dx) for rotation
    about the x-axis, you are using the disk or washer method, not shells.
    To use shells about the x-axis, use horizontal strips (dy).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE RIEMANN-SUM DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The shell formula is the limit of a Riemann sum of shell volumes.

  SETUP:

    Region between y = f(x) and y = g(x) on [a, b] (with f ≥ g ≥ 0),
    rotated about the y-axis.

  PARTITION AND SHELL:

    Divide [a, b] into n subintervals of width Δx = (b − a)/n.

    In the i-th subinterval [x_{i−1}, xᵢ], approximate the region by
    a vertical rectangle of height f(xᵢ*) − g(xᵢ*) and width Δx, at
    position xᵢ*.

    Rotating this rectangle about the y-axis sweeps out a cylindrical
    shell of:

      Radius ≈ xᵢ* (the distance from the y-axis).
      Height = f(xᵢ*) − g(xᵢ*).
      Thickness = Δx.
      Volume = 2π xᵢ* [f(xᵢ*) − g(xᵢ*)] Δx.

  RIEMANN SUM:

    Vₙ = Σᵢ₌₁ⁿ 2π xᵢ* [f(xᵢ*) − g(xᵢ*)] Δx.

  LIMIT:

    V = lim(n→∞) Vₙ = 2π ∫ₐᵇ x [f(x) − g(x)] dx.

The convergence requires f and g to be continuous on [a, b].

  WHY THE APPROXIMATION IS EXACT IN THE LIMIT:

    The finite-n shell at position xᵢ* has outer radius xᵢ* + Δx/2 and
    inner radius xᵢ* − Δx/2, giving exact volume:

      π[(xᵢ* + Δx/2)² − (xᵢ* − Δx/2)²] h = 2π xᵢ* h Δx.

    So the shell volume 2πxᵢ* h Δx is *exact*, not approximate, for a
    linearly-positioned rectangle. The Riemann sum is exact at each finite
    n, and the limit is exact.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE TRIANGLE ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region bounded by y = x, y = 0, and x = 2 about the y-axis.

  Step 1 Identify the region.

    The region is a right triangle with vertices (0, 0), (2, 0), (2, 2).
    It lies between y = 0 (bottom) and y = x (top), on [0, 2].

  Step 2 Choose the method.

    Axis of rotation: y-axis (vertical).
    For the shell method: strips parallel to y-axis → vertical strips → dx.

    (The disk/washer method about the y-axis would require expressing
    x as a function of y: x = y, with y ∈ [0, 2]. That's doable here, but
    the shell method is more natural since the region is already described
    as y = f(x).)

  Step 3 Identify radius and height.

    Radius: r(x) = x (distance from vertical strip at x to y-axis).
    Height: h(x) = x − 0 = x (top curve minus bottom curve).

  Step 4 Set up the integral.

    V = 2π ∫₀² r(x) h(x) dx = 2π ∫₀² x · x dx = 2π ∫₀² x² dx.

  Step 5 Integrate.

    V = 2π [x³/3]₀² = 2π (8/3) = 16π/3.

  Result: V = 16π/3 cubic units (≈ 16.76).

  SANITY CHECK VIA DECOMPOSITION:

    The solid is NOT a cone. To see this, examine the region:

      {(x, y) : 0 ≤ y ≤ x, 0 ≤ x ≤ 2} a triangle with vertices
      (0, 0), (2, 0), (2, 2).

    Rotating about the y-axis: for each y ∈ [0, 2], the horizontal extent
    of the region at height y is x from x = y (inner boundary, from the
    line y = x) to x = 2 (outer boundary, the vertical line x = 2).

    So the solid is the region between:

      • The cylinder x = 2 (outer boundary, radius 2 at every height y).
      • The cone x = y (inner boundary, radius y at height y).

    This is a cylinder with a cone-shaped hole NOT a cone.

    Volume of the outer cylinder (radius 2, height 2):
      V_cyl = π · 2² · 2 = 8π.

    Volume of the inner cone (apex at origin, base radius 2 at y = 2):
      V_cone = (1/3)π · 2² · 2 = 8π/3.

    Washer/shell volume:
      V = V_cyl − V_cone = 8π − 8π/3 = 24π/3 − 8π/3 = 16π/3. ✓

    The shell-method result 16π/3 is correct.

  STRUCTURAL OBSERVATIONS:

    • The solid is a cylinder of radius 2 with a cone-shaped hole (not a
      cone the outer boundary is a cylinder, not a slanted line).
    • The shell method integrates over x, from the y-axis (x = 0) to the
      outer edge (x = 2).
    • Each shell has radius x, height x, thickness dx. The inner part of
      each shell (radius from 0 to x) is "empty" but the shell method
      handles this automatically, because the shell's inner and outer
      surfaces lie at the same radius x in the infinitesimal limit.
    • (Compare with what *would* be a cone: rotating the triangle with
      vertices (0, 0), (2, 0), (0, 2) with the right angle at the origin
      and the hypotenuse from (2, 0) to (0, 2) about the y-axis gives a
      cone of radius 2 and height 2. But that is a different triangle
      from the one in this problem.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE REGION BETWEEN TWO CURVES ABOUT THE Y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between y = x² and y = x on [0, 1] about the y-axis.

  Step 1 Identify the region.

    On [0, 1]: x ≥ x² (since x(1 − x) ≥ 0). Top curve: y = x. Bottom
    curve: y = x². The region lies between y = x² and y = x.

  Step 2 Choose the method.

    Axis of rotation: y-axis (vertical).
    Shell method: vertical strips (parallel to y-axis), dx.

    (The washer method would require inverting: x = √y and x = y, and
    integrating in dy. That's also doable, but the shell method avoids
    the inversion.)

  Step 3 Identify radius and height.

    Radius: r(x) = x (distance from strip to y-axis).
    Height: h(x) = x − x² (top minus bottom).

  Step 4 Set up.

    V = 2π ∫₀¹ x (x − x²) dx = 2π ∫₀¹ (x² − x³) dx.

  Step 5 Integrate.

    V = 2π [x³/3 − x⁴/4]₀¹ = 2π (1/3 − 1/4) = 2π (1/12) = π/6.

  Result: V = π/6 cubic units (≈ 0.524).

  COMPARISON WITH THE WASHER METHOD (dy):

    Rewrite the curves as x = √y (from y = x², for x ≥ 0) and x = y
    (from y = x). On y ∈ [0, 1], √y ≥ y (for y ∈ (0, 1)).

    Outer radius (farther from y-axis): R(y) = √y.
    Inner radius: r(y) = y.

    V = π ∫₀¹ [R(y)² − r(y)²] dy = π ∫₀¹ [y − y²] dy = π [y²/2 − y³/3]₀¹
      = π (1/2 − 1/3) = π/6. ✓

    Both methods give π/6 as they must. The shell method avoids the
    square roots and is the easier computation here.

  STRUCTURAL OBSERVATIONS:

    • This is a classic example where the shell method is *much* easier:
      no inversion, no square roots.
    • The shell method integrand x(x − x²) = x² − x³ is a simple
      polynomial. The washer method integrand y − y² is also simple, but
      the setup (inverting the curves) is the extra work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE ROTATION ABOUT THE X-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the volume of the solid generated by rotating the region between x = y and x = 2 on [0, 2] about the x-axis.

  Step 1 Identify the region.

    Region: between the line x = y (or y = x, equivalently) and the
    vertical line x = 2, for y ∈ [0, 2]. This is a triangle with vertices
    (0, 0), (2, 0), (2, 2) the same triangle as §9, but now rotated
    about the x-axis instead of the y-axis.

  Step 2 Choose the method.

    Axis of rotation: x-axis (horizontal).
    Shell method: horizontal strips (parallel to x-axis), dy.

  Step 3 Identify radius and height.

    Radius: r(y) = y (distance from horizontal strip at y to x-axis).
    Height: h(y) = 2 − y (right boundary x = 2, left boundary x = y;
    horizontal length = 2 − y).

  Step 4 Set up.

    V = 2π ∫₀² y (2 − y) dy = 2π ∫₀² (2y − y²) dy.

  Step 5 Integrate.

    V = 2π [y² − y³/3]₀² = 2π [4 − 8/3] = 2π [(12 − 8)/3] = 2π (4/3) = 8π/3.

  Result: V = 8π/3 cubic units (≈ 8.38).

  COMPARISON WITH THE WASHER METHOD (dx):

    The same region rotated about the x-axis. Using vertical slices (dx),
    the washers have:

      Outer radius (from x-axis): R(x) = x (top curve y = x).
      Inner radius: r(x) = 0 (region extends to x-axis).
      This is a *disk* method, not a washer because the region touches
      the x-axis.

    V = π ∫₀² [x]² dx = π [x³/3]₀² = 8π/3. ✓

    So the disk and shell methods agree the volume is 8π/3.
    Here, the disk method (dx) is simpler; the shell method (dy) is an
    alternative.

  STRUCTURAL OBSERVATIONS:

    • This example illustrates that the choice between methods is not
      always one-sided. For this problem, both disk and shell methods
      work well. The disk method avoids the shell factor 2π, and the
      shell method avoids nothing extra both are equally clean.
    • The shell method here confirms the disk result a useful sanity
      check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SHELL METHOD AROUND AN OFF-CENTRE AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The shell method handles off-centre axes naturally the radius is simply the distance from the strip to the axis.

  ROTATION ABOUT A VERTICAL LINE x = k:

    For a vertical strip at position x, the radius is:

      r(x) = |x − k| (the horizontal distance from the strip to the line x = k).

    For strips to the right of x = k (x > k): r = x − k.
    For strips to the left of x = k (x < k): r = k − x.

    The height is h(x) = top(x) − bottom(x), same as before.

    The formula:
      V = 2π ∫ₐᵇ |x − k| · h(x) dx.

  ROTATION ABOUT A HORIZONTAL LINE y = k:

    For a horizontal strip at position y, the radius is:

      r(y) = |y − k| (the vertical distance from the strip to the line y = k).

    The height is h(y) = right(y) − left(y).

    The formula:
      V = 2π ∫꜀ᵈ |y − k| · h(y) dy.

  IMPORTANT:

    If the region is entirely to one side of x = k, the absolute value
    can be dropped: r = x − k if x > k everywhere, or r = k − x if x < k
    everywhere.

    If the region straddles x = k, use |x − k| and integrate the two
    halves separately or use the washer method instead (which naturally
    handles regions crossing the axis by keeping both sides of the region).

  WORKED EXAMPLE:

    Region between y = x² and y = 0 on [0, 1], rotated about x = 2.

    Axis x = 2 (vertical). Region is at x ∈ [0, 1], entirely to the left
    of the axis.

    Radius: r(x) = 2 − x (distance from strip at x to axis x = 2).
    Height: h(x) = x² − 0 = x².

    V = 2π ∫₀¹ (2 − x) x² dx = 2π ∫₀¹ (2x² − x³) dx
      = 2π [2x³/3 − x⁴/4]₀¹
      = 2π (2/3 − 1/4)
      = 2π (8/12 − 3/12)
      = 2π (5/12)
      = 5π/6.

    Result: V = 5π/6 cubic units (≈ 2.62).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. SHELL VS. DISK VS. WASHER THE STRATEGIC CHOICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three methods solve the same problem differently. The choice is a matter of convenience the resulting integral can be dramatically easier or harder depending on the method.

  STRUCTURAL COMPARISON:

    Method    Slice direction            Element       Formula
    ────────────────────────────────────────────────────────────────
    Disk      Perpendicular to axis      Solid disk    π ∫ R² d(axis)
    Washer    Perpendicular to axis      Annulus       π ∫ (R² − r²) d(axis)
    Shell     Parallel to axis           Thin shell    2π ∫ r h d(axis)

  WHEN TO PREFER SHELL:

    • When the axis of rotation is parallel to the natural slicing
      direction (e.g., y-axis rotation when the region is y = f(x)).

    • When inverting the function to solve for the other variable is
      difficult or impossible. Example: y = e^(−x²), rotated about the
      y-axis. Inverting would require x = √(−ln y), which is messy; the
      shell method avoids this.

    • When the region has a "sideways" description (x as a function of y)
      and rotation is about a horizontal axis.

  WHEN TO PREFER DISK / WASHER:

    • When the axis of rotation is perpendicular to the natural slicing
      direction (e.g., x-axis rotation when the region is y = f(x)).

    • When the region touches the axis (disk) or has a natural inner
      radius (washer).

    • When the integrand with perpendicular slices is simpler than the
      shell integrand.

  COMPLEMENTARITY:

    For any given problem, at least one method will work. Often two or
    three will work, with different computational difficulties. It is
    worth spending a moment to choose the method that gives the simplest
    integral.

  SPECIFIC PAIRS:

    y = f(x), rotated about y-axis:
      Shell (dx):  V = 2π ∫ x f(x) dx   (no inversion needed)
      Washer (dy): V = π ∫ [(outer)² − (inner)²] dy   (requires inversion)

    y = f(x), rotated about x-axis:
      Disk (dx):   V = π ∫ f(x)² dx   (direct)
      Shell (dy):  V = 2π ∫ y · (right(y) − left(y)) dy   (requires inversion)

    In both cases, the shell method and disk/washer method require
    *opposite* choices of slice direction. Pick the one that avoids
    inverting the function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE DECOMPOSITION PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The shell method has a natural decomposition that parallels the washer method's decomposition.

  WASHER DECOMPOSITION:

    V_washer = V_outer_solid − V_inner_solid
             = π∫R² dx − π∫r² dx.

  SHELL DECOMPOSITION (does NOT decompose the same way):

    Unlike the washer method, the shell method does *not* naturally
    decompose into "outer solid minus inner solid." Instead, it composes
    the solid "from the axis outward" each shell is a layer.

  HOWEVER, the shell and washer methods give the same result, and the
  shell method can be derived from the washer result by the substitution
  r → r + Δr:

    Washer: V = π∫(r+Δr)² − π∫r².
    Shell:  V = ∫ (2πr h) dr (in the limit Δr → 0).

  In a sense, the shell method is the "integral view" of the washer
  method: instead of computing the volume of a thin annulus as a
  difference of two disks, we compute it directly as a shell of
  circumference 2πr.

  PRACTICAL CONSEQUENCE:

    Both methods must give the same answer this is a strong sanity
    check. When a problem has an easy shell computation and an easy
    washer computation, computing both verifies the answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE INTEGRATION PROCESS WORKING THROUGH A SHELL INTEGRAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Shell integrals typically involve a polynomial, a radical, or a product of functions. Here is a catalogue of common forms and their integrals.

  POLYNOMIAL INTEGRANDS:

    ∫ x^n dx = x^(n+1)/(n+1)   (n ≠ −1).

    Example: ∫ x² dx = x³/3.
    Example: ∫ x³ dx = x⁴/4.
    Example: ∫ (x² − x³) dx = x³/3 − x⁴/4.

  PRODUCT INTEGRANDS (when h(x) is not a simple power):

    ∫ x · f(x) dx requires expanding or integration by parts.

    Example: ∫ x · (2x + 1) dx = ∫ (2x² + x) dx = 2x³/3 + x²/2.
    Example: ∫ x · e^x dx = (x − 1)e^x (integration by parts).
    Example: ∫ x · sin x dx = −x cos x + sin x (integration by parts).

  RADICAL INTEGRANDS:

    ∫ x · √(a − x) dx requires substitution u = a − x or u = √(a − x).

    Example: ∫ x · √(4 − x²) dx: let u = 4 − x², du = −2x dx.
      Integral becomes −1/2 ∫ √u du = −1/2 · (2/3)u^(3/2) = −u^(3/2)/3.

  CONSTANT MULTIPLES AND OFFSETS:

    ∫ (x − k) · f(x) dx: sometimes expansion is easiest.

    Example: ∫ (2 − x)·x² dx = ∫ (2x² − x³) dx = 2x³/3 − x⁴/4.

  GENERAL PRACTICE:

    Expand the product r(x) · h(x) first, then integrate term by term.
    For transcendental factors, integration by parts is the tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE "SWEEP" INTERPRETATION A UNIFIED VIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A powerful way to think about the shell method is via the *area sweep* principle (related to Pappus's theorem).

  THE PRINCIPLE:

    When a plane area is rotated about an axis *external* to the area
    (an axis not intersecting the area's interior), the volume of the
    resulting solid equals:

      V = (area of the region) × (distance travelled by the centroid)

        = A × (2π · r_centroid),

    where r_centroid is the distance from the centroid of the region to
    the axis.

  CONNECTION TO THE SHELL METHOD:

    For a thin strip of area dA = h(x) dx, the centroid of the strip
    is at distance x from the y-axis (approximately). The volume swept
    by the strip is:

      dV = dA × (2π x) = h(x) dx × 2πx = 2π x h(x) dx.

    Integrating over all strips:

      V = 2π ∫ x h(x) dx.

    This is exactly the shell formula.

  WHY IT MATTERS:

    The sweep interpretation explains *why* the shell formula has the
    form 2π r h d(axis): it is the product of the strip's area (h d(axis))
    and the distance its centroid travels (2π r). This makes the shell
    method conceptually aligned with other geometric volume formulas
    (cylinder, torus, etc.) and provides a unified intuition.

  LIMITATION:

    The sweep principle requires that the axis of rotation *not intersect*
    the interior of the region. If the axis passes through the region, the
    region on one side of the axis sweeps through the region on the other
    side, and Pappus's theorem does not apply directly. The shell method,
    however, still works (by taking signed contributions or by splitting
    the integral).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every shell-method problem follows the same procedure.

  Step 1 Sketch the region.
    Draw the curves, the axis of rotation, and the region being rotated.
    Identify intersection points and the x- or y-extent of the region.

  Step 2 Choose the strip direction.
    The strips must be PARALLEL to the axis of rotation.
      Vertical axis (y-axis, x = k) → vertical strips → integrate in x.
      Horizontal axis (x-axis, y = k) → horizontal strips → integrate in y.

  Step 3 Determine the radius.
    The distance from the strip to the axis of rotation.
    For the y-axis: r = |x| (or simply x if x ≥ 0).
    For the x-axis: r = |y| (or simply y if y ≥ 0).
    For x = k: r = |x − k|.
    For y = k: r = |y − k|.

  Step 4 Determine the height.
    The length of the strip parallel to the axis.
    For vertical strips: h = top(x) − bottom(x).
    For horizontal strips: h = right(y) − left(y).

  Step 5 Determine the limits.
    The endpoints of the region along the integration variable.
    For vertical strips: x from a to b (region's x-extent).
    For horizontal strips: y from c to d (region's y-extent).

  Step 6 Write the integral.
    V = 2π ∫ r h d(axis coordinate).

  Step 7 Simplify the integrand.
    Expand r · h, combine like terms, prepare for integration.

  Step 8 Integrate.
    Find an antiderivative.

  Step 9 Evaluate.
    Apply the limits: V = F(b) − F(a).

  Step 10 Report with units.
    Volume is in cubic units (units³).

  Step 11 Sanity check.
    • Is the answer positive?
    • Is it reasonable given the region's extent?
    • Does it match a disk/washer computation (if one is easy)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the 2π factor.
    The shell volume element is 2π r h d(axis), not r h d(axis). The 2π
    comes from the circumference of the shell.

  Mistake 2: Using perpendicular slices.
    Shell method requires slices PARALLEL to the axis. Using perpendicular
    slices (the disk/washer convention) gives the wrong formula entirely.

  Mistake 3: Using the wrong radius.
    The radius is the distance from the strip to the axis. For rotation
    about x = 5, r = |x − 5|, not x. For rotation about the y-axis,
    r = x, not y.

  Mistake 4: Getting the height wrong.
    Height is the length of the strip *parallel to the axis*. For vertical
    strips (y-axis rotation), h = top − bottom. For horizontal strips
    (x-axis rotation), h = right − left. Mixing up the directions gives
    wrong results.

  Mistake 5: Using the wrong variable.
    Vertical strips → integrate in x (dx). Horizontal strips → integrate
    in y (dy). The thickness is the variable of integration.

  Mistake 6: Mixing up which method is which.
    Shell: parallel slices, 2πrh.
    Disk/washer: perpendicular slices, πr² or π(R² − r²).
    Using the disk formula with the shell setup (or vice versa) gives
    wrong answers.

  Mistake 7: Forgetting to expand r · h before integrating.
    For example, ∫ x(x − x²) dx should be expanded to ∫ (x² − x³) dx
    before integrating. Trying to integrate x(x − x²) as one expression
    is possible but error-prone.

  Mistake 8: Missing the absolute value when the region crosses the axis.
    If the axis is x = k and the region straddles x = k, the radius is
    |x − k|. Forgetting the absolute value produces negative contributions
    for the strips on the "wrong side" of the axis.

  Mistake 9: Forgetting cubic units.
    Volume is units³, not units².

  Mistake 10: Not verifying with the disk/washer method.
    When both methods apply, computing both confirms the answer. Skipping
    the check can let algebraic errors slip through.

  Mistake 11: Confusing the shell's "height" with its thickness.
    The height is the length of the strip; the thickness is its width
    (d(axis)). These are different quantities.

  Mistake 12: Misidentifying the integration limits.
    The limits are the region's extent along the integration variable.
    For y-axis rotation with vertical strips, integrate x from the
    region's leftmost x to its rightmost x.

  Mistake 13: Applying the shell method to a non-cylindrical element.
    The shell formula dV = 2πrh d(axis) assumes the element is a thin
    cylinder. If the region is rotated about a curved axis (not a line),
    the shell method does not apply directly.

  Mistake 14: Assuming 2πrh is an approximation that becomes exact only
              in the limit.
    For a linear strip at position x rotated about the y-axis, the shell
    volume is *exactly* 2π x h Δx (as shown in §8). The formula is not
    an approximation it's exact for each finite slice, in the sense of
    the Riemann sum.

  Mistake 15: Forgetting that the shell formula requires the axis to be
              external to the region (for the simple 2πrh form).
    If the region crosses the axis, the swept volume must be computed by
    splitting the region or using the washer method.

  Mistake 16: Not recognizing when the shell method is *harder* than
              the washer method.
    For rotation about the x-axis with y = f(x), the disk method is
    usually simpler than the shell method (which requires inverting to
    x = g(y)). Recognizing this avoids unnecessary computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FORMULA (rotation about the y-axis, vertical strips):
    V = 2π ∫ₐᵇ x · h(x) dx,
    where h(x) = top(x) − bottom(x).

  FORMULA (rotation about the x-axis, horizontal strips):
    V = 2π ∫꜀ᵈ y · h(y) dy,
    where h(y) = right(y) − left(y).

  GENERAL FORMULA (off-centre axis):
    Rotation about x = k: V = 2π ∫ₐᵇ |x − k| · h(x) dx.
    Rotation about y = k: V = 2π ∫꜀ᵈ |y − k| · h(y) dy.

  SHELL VOLUME ELEMENT:
    dV = 2π r h d(axis) = 2π · (radius) · (height) · (thickness).

  THE CRITICAL RULE:
    Slices PARALLEL to the axis of rotation.
    Vertical axis → vertical strips (dx).
    Horizontal axis → horizontal strips (dy).

  COMPONENTS:
    Radius: distance from strip to axis.
    Height: length of strip parallel to axis.
    Thickness: dx or dy.

  COMPARISON WITH DISK / WASHER:
    Disk: perpendicular slices, π∫r².
    Washer: perpendicular slices, π∫(R² − r²).
    Shell: parallel slices, 2π∫r h.

  WHEN TO PREFER SHELL:
    • Axis parallel to natural slicing direction.
    • Inversion of the function would be messy.
    • Region is naturally described in the "other" variable.

  PAPPUS / SWEEP INTERPRETATION:
    V = (area of region) × (distance travelled by centroid)
      = A × 2π r_centroid,  when the axis is external to the region.

  STANDARD WORKED EXAMPLES:
    y = x, y = 0, x = 2 about y-axis: V = 16π/3 (cylinder with conical hole).
    y = x, y = x² on [0, 1] about y-axis: V = π/6.
    x = y, x = 2 on [0, 2] about x-axis: V = 8π/3.
    y = x², y = 0 on [0, 1] about x = 2: V = 5π/6.

  COMMON INTEGRALS:
    ∫ x^n dx = x^(n+1)/(n+1).
    ∫ (x² − x³) dx = x³/3 − x⁴/4.
    ∫ (2x² − x³) dx = 2x³/3 − x⁴/4.
    ∫ x e^x dx = (x − 1)e^x.

  UNITS:
    Volume is in cubic units (units³).

  CONNECTIONS:
    Alternative to disk/washer methods.
    Sweep principle: V = A · 2π r_centroid.
    Underlies the center-of-mass formulas for solids of revolution.
    Generalizes to volume of revolution by any axis (Pappus's theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The cylindrical-shell method computes the volume of a solid of revolution
  by decomposing the solid into thin hollow cylindrical shells parallel to
  the axis of rotation and integrating their volumes: V = 2π ∫ r h d(axis).

The five operational truths:

  1. The shell volume is circumference × height × thickness.
       A thin cylindrical shell, unrolled, is a rectangular sheet of
       dimensions 2πr by h by d(axis). Its volume is 2π r h d(axis). The
       formula is exact for each shell no approximation in the limit.

  2. Slices are parallel to the axis of rotation.
       This is the opposite of the disk/washer convention. The geometric
       reason: a strip parallel to the axis, when rotated, sweeps out a
       cylinder. A strip perpendicular to the axis, when rotated, sweeps
       out a disk or annulus.

  3. The shell method often avoids algebra.
       When the region is naturally described as y = f(x) and the axis
       is vertical, the shell method uses x directly. The washer method
       would require inverting to x = g(y). This can make the shell
       method dramatically simpler for functions that are hard to invert.

  4. The three methods are complementary.
       Disk, washer, and shell all compute the same volume. The choice
       is strategic pick the one that gives the simplest integral.
       The shell method is the natural choice when the axis is parallel
       to the "natural" description of the region.

  5. The formula generalizes with the sweep principle.
       The shell formula can be understood as V = (area) × (centroid
       distance × 2π) when the axis is external. This Pappus-style view
       connects the shell method to other geometric volume formulas
       (cylinder, torus, etc.) and provides a unified intuition.

The connection to the rest of calculus:

  The cylindrical-shell method brings together:

    • Definite integrals: the shell volume is a single integral along
      the direction parallel to the axis of rotation.

    • Volume of revolution: it is the third major technique (alongside
      disk and washer), and it covers cases the other two handle less
      naturally.

    • Center of mass of a solid of revolution: the shell formula
      underlies the moment integrals for solids swept out from the axis.

    • Pappus's theorem: the sweep interpretation generalizes the shell
      formula to areas with arbitrary centroids.

    • Multivariable calculus: the shell method is a prototype of volume
      integration in cylindrical coordinates.

  The single most important formula:
    V = 2π ∫ r h d(axis coordinate),
    where r is the distance from the strip to the axis of rotation,
    h is the length of the strip parallel to the axis, and the integration
    variable is the axis coordinate (x for vertical axes, y for horizontal).

  The single most important idea:
    The shell method is the "parallel-slice" counterpart to the
    "perpendicular-slice" disk and washer methods. It is especially
    powerful when the region is described in the same variable as the
    slice direction avoiding the need to invert the function. The
    shell formula dV = 2π r h d(axis) comes from unrolling the thin
    cylindrical shell into a flat rectangular sheet: circumference (2πr)
    times height (h) times thickness (d(axis)).
  `,
  examples: [
    "y = x, y = 0, x = 2 about y-axis: V = 2π ∫₀² x · x dx = 2π [x³/3]₀² = 16π/3 (cylinder of radius 2 with a cone-shaped hole not a cone)",
    "y = x, y = x² on [0, 1] about y-axis: V = 2π ∫₀¹ x(x − x²) dx = 2π(1/3 − 1/4) = π/6",
    "x = y, x = 2 on [0, 2] about x-axis: V = 2π ∫₀² y(2 − y) dy = 2π [y² − y³/3]₀² = 8π/3",
    "y = x², y = 0 on [0, 1] about x = 2: V = 2π ∫₀¹ (2 − x)x² dx = 2π [2x³/3 − x⁴/4]₀¹ = 5π/6",
    "y = √x, y = 0, x = 4 about y-axis: V = 2π ∫₀⁴ x·√x dx = 2π [2x^(5/2)/5]₀⁴ = 2π · 64/5 = 128π/5",
    "Region between y = x² and y = 0 on [0, 1] about y-axis (shell vs. washer comparison): shell gives 2π∫₀¹ x·x²dx = 2π∫₀¹ x³dx = π/2; washer requires inverting y = x² to x = √y and integrating in dy",
    "Hemisphere via shells: y = √(R² − x²) on [0, R] about y-axis: V = 2π ∫₀^R x√(R²−x²) dx = (2/3)πR³ (hemisphere; double to get (4/3)πR³ for the full sphere)",
    "Shell formula: V = 2π ∫ (radius)(height) d(axis)",
    "Volume element: dV = 2πrh d(axis) = (circumference)(height)(thickness)",
    "The 2π factor comes from the circumference of the shell",
    "Critical rule: slices PARALLEL to axis of rotation",
    "Vertical axis → vertical strips (dx); horizontal axis → horizontal strips (dy)",
    "Radius = distance from strip to axis (not coordinate value unless axis is at origin)",
    "Off-centre axis x = k: r = |x − k|",
    "Off-centre axis y = k: r = |y − k|",
    "Shell vs. disk: shell slices parallel to axis (2πrh); disk slices perpendicular (πr²)",
    "Shell vs. washer: shell slices parallel (2πrh); washer slices perpendicular (π(R² − r²))",
    "Why shell method: avoids inverting functions when axis is parallel to natural slice direction",
    "The 'unrolling' derivation: shell → flat rectangle of (2πr) × h × d(axis)",
    "Sweep principle (Pappus): V = (area) × 2π (centroid distance) when axis is external",
    "Riemann sum: V = lim Σ 2π xᵢ* h(xᵢ*) Δx = 2π ∫ x h(x) dx",
    "Sanity check via decomposition: disk/washer and shell methods should agree when both apply",
    "Common integrands: ∫ x² dx = x³/3; ∫ (x² − x³) dx = x³/3 − x⁴/4; ∫ (2x² − x³) dx = 2x³/3 − x⁴/4",
    "Integration by parts for ∫ x·e^x dx: (x − 1)e^x",
    "Integration by parts for ∫ x·sin x dx: −x cos x + sin x",
    "Substitution for ∫ x·√(a−x²) dx: let u = a − x²",
    "Common error: forgetting 2π",
    "Common error: using perpendicular slices (disk/washer convention) should be parallel",
    "Common error: using wrong radius (not the distance to axis)",
    "Common error: confusing height with thickness",
    "Common error: using wrong variable (dx vs. dy)",
    "Common error: missing absolute value when region crosses off-centre axis",
    "Common error: forgetting cubic units",
    "Common error: not expanding r·h before integrating",
    "Common error: applying shell to non-cylindrical element (curved axis)",
    "Procedure: sketch → choose parallel strips → identify r, h → identify limits → set up 2π∫rh → simplify → integrate → evaluate → report → sanity check",
  ],
};

export default topic;