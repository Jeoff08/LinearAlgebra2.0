// filename: volume-using-known-cross-sections.ts

const topic = {
  id: "volume-using-known-cross-sections",
  title: "Volume Using Known Cross Sections A Calculus Perspective",
  summary:
    "A method for computing the volume of a solid whose cross-sections perpendicular to an axis have a known shape (squares, equilateral triangles, semicircles, rectangles, etc.): V = ∫ A(x) dx, where A(x) is the cross-sectional area at position x. This treatment develops the general cross-section principle V = ∫ A(t) dt, the Riemann-sum derivation, Cavalieri's principle, the conversion from chord length to area for each classical shape, worked examples (squares, equilateral triangles, semicircles, rectangles, circles on a circular base, trigonometric base), the dy-axis version, the distinction between this method and solids of revolution, and the step-by-step procedure with sanity checks against classical solid formulas.",
  details: `
Volume using known cross sections computes the volume of a three-dimensional solid from the *shape* of its cross-sections perpendicular to an axis. Unlike the disk, washer, and shell methods, no rotation is involved: the solid is described directly by a base region and a rule for what shape the cross-section takes at each position. The volume is the integral of the cross-sectional area over the extent of the solid.

The one-sentence idea:

  The volume of a solid with cross-sectional area A(t) perpendicular to an
  axis is V = ∫ A(t) dt.

The one-formula summary:

  V = ∫ₐᵇ A(x) dx    (cross sections perpendicular to the x-axis),  or
  V = ∫꜀ᵈ A(y) dy    (cross sections perpendicular to the y-axis).

  A(x) is the AREA of the cross section at position x computed from the
  cross-section's shape and its governing chord length ℓ(x).

  CHORD-TO-AREA CONVERSIONS (ℓ = chord length at the slice):
    Square:               A = ℓ².
    Equilateral triangle: A = (√3/4) ℓ².
    Right isosceles triangle (hypotenuse ℓ):  A = ℓ²/4.
    Right isosceles triangle (leg ℓ):          A = ℓ²/2.
    Semicircle (diameter ℓ): A = π ℓ²/8.
    Circle (diameter ℓ):   A = π ℓ²/4.
    General rectangle:     A = (width) × (height).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A CROSS SECTION?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A cross section is the two-dimensional shape revealed when a three-dimensional object is cut by a plane. In calculus, we typically cut perpendicular to a chosen axis, and the exposed face is the cross-section at that position.

  THE PICTURE:

    Imagine a loaf of bread. Each slice exposes a cross-section of the loaf
    perpendicular to its length. As you move along the loaf, the shape of
    the slice may change round at one end, tapering near the other. The
    loaf is a solid; each slice is a cross-section.

  IN CALCULUS:

    The problem specifies:
      • A base region (the 2D "footprint" of the solid in the xy-plane).
      • A rule for the *shape* of each cross-section perpendicular to a
        chosen axis (squares, equilateral triangles, semicircles, etc.).
      • Usually a rule for how the *size* of each cross-section varies
        with position (determined by the base region's chord length).

  CLASSICAL EXAMPLES:

    • Stack of squares on a base → a "square-sectioned" solid.
    • Stack of equilateral triangles → a "triangularly-sectioned" solid.
    • Stack of semicircles → a "semicircular-sectioned" solid.
    • Stack of circles on a circular base → a sphere-like or ellipsoid-like
      solid (if the base is a circle and slices are circles, this is a
      hemisphere-like solid).

  CONTRAST WITH SOLIDS OF REVOLUTION:

    In a solid of revolution, the cross-section shape is *determined* by
    rotation: it is always a circle (disk) or an annulus (washer). In the
    known-cross-section method, the shape is *specified independently* of
    rotation and can be anything.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE UNIFYING PRINCIPLE V = ∫ A(t) dt
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every "volume by slicing" formula including disk, washer, and shell is an instance of a single general principle:

  VOLUME-BY-CROSS-SECTION PRINCIPLE:

    If a solid is sliced into infinitesimally thin slabs perpendicular to
    some axis, and the cross-sectional area at position t is A(t), then
    the total volume is:

      V = ∫ A(t) dt,

    where the integral is taken over the range of positions t that the
    solid occupies.

The known-cross-section method is the *direct* application of this principle: the cross-section shape is given, so A(t) is computed explicitly for each t, and the integral is evaluated.

  WHY THE PRINCIPLE HOLDS:

    Slice the solid into thin slabs of thickness Δt. Each slab's volume
    is approximately A(t) · Δt (cross-sectional area times thickness).
    Summing the slab volumes:

      V ≈ Σ A(tᵢ) Δtᵢ.

    As the slabs become infinitesimally thin (Δt → 0), the Riemann sum
    converges to the definite integral:

      V = ∫ A(t) dt.

  THE THREE SPECIAL CASES:

    • Disk method:    A(t) = π [r(t)]²  (solid circle).
    • Washer method:  A(t) = π [R(t)² − r(t)²]  (annulus).
    • Shell method:   this one does not fit the "perpendicular slice" form
      directly it is best understood as a different application of the
      same idea, summing cylindrical shells parallel to the axis, where the
      shell's contribution is "circumference × height × thickness."

  The known-cross-section method sits alongside the disk and washer methods
  as a direct use of V = ∫ A(t) dt. Its distinguishing feature is that A(t)
  can be any shape, not necessarily circular.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RIEMANN-SUM DERIVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral formula for volume by cross sections is the limit of a Riemann sum of slab volumes.

  SETUP:

    A solid with cross sections perpendicular to the x-axis, defined for
    x ∈ [a, b]. At each x, the cross-sectional area is A(x).

  PARTITION AND SLAB:

    Divide [a, b] into n equal subintervals of width Δx = (b − a)/n.

    In the i-th subinterval [x_{i−1}, xᵢ], approximate the slab by a
    "prism" of cross-sectional area A(xᵢ*) and thickness Δx, where xᵢ*
    is any sample point in the subinterval.

    Volume of the i-th slab:
      ΔVᵢ ≈ A(xᵢ*) Δx.

  RIEMANN SUM:

    Vₙ = Σᵢ₌₁ⁿ A(xᵢ*) Δx.

  LIMIT:

    V = lim(n→∞) Σᵢ₌₁ⁿ A(xᵢ*) Δx = ∫ₐᵇ A(x) dx.

The convergence requires A to be continuous on [a, b] (a mild condition met by any reasonable cross-section shape).

  GEOMETRIC MEANING:

    Each slab is a thin prism-like piece whose cross-section is the given
    shape and whose length is the slab thickness. The prism's volume is
    cross-sectional area times thickness the same product that appears
    in the Riemann sum. The integral sums these prisms to give the solid's
    total volume.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. GENERALIZING THE PRISM FORMULA CAVALIERI'S PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formula V = ∫ A(x) dx is a natural generalization of the volume formula for a prism or cylinder.

  CONSTANT CROSS SECTION (PRISM / CYLINDER):

    If the cross-sectional area is a constant A₀ over a length L:

      V = A₀ · L.

    The integral V = ∫₀^L A₀ dx = A₀ · L reproduces this the integral
    is just "area × length" for a constant-area solid.

  VARIABLE CROSS SECTION:

    If the area A(x) varies along the length, we cannot multiply a single
    area by L. The integral sums the varying areas, each weighted by the
    infinitesimal thickness dx:

      V = ∫ A(x) dx.

    This is the exact generalization: "sum the slabs of varying area."

  CAVALIERI'S PRINCIPLE:

    If two solids have equal cross-sectional areas at every height, then
    they have equal volumes.

    This is the geometric statement of V = ∫ A(x) dx because the volume
    depends only on the cross-sectional area function A(x), not on the
    specific shape at each slice.

    A consequence: a stack of squares can have the same volume as a stack
    of semicircles (of the same "width" ℓ(x)) only if their area formulas
    produce the same A(x). Since A_square = ℓ² and A_semicircle = πℓ²/8,
    the volumes differ by a factor of π/8.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON CROSS-SECTIONAL SHAPES AREA FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important step in a volume-by-cross-section problem is identifying the shape and expressing its area in terms of the single dimension that the base region provides the *chord length* ℓ(x) (see §6).

  SQUARE (side length ℓ):

    A = ℓ².

  EQUILATERAL TRIANGLE (side length ℓ):

    A = (√3 / 4) ℓ².

    The √3/4 factor is characteristic of equilateral triangles and often
    survives into the final answer.

  RIGHT ISOSCELES TRIANGLE (hypotenuse length ℓ):

    The two equal legs have length ℓ/√2, so:

    A = (1/2)(ℓ/√2)² = ℓ² / 4.

  RIGHT ISOSCELES TRIANGLE (leg length ℓ):

    A = (1/2) ℓ · ℓ = ℓ² / 2.

  GENERAL TRIANGLE (base b, height h):

    A = (1/2) b h.

    In applications, b and h are often functions of x e.g., b is the
    chord length, and h is a specified multiple of b (often h = b for
    isosceles or h = (√3/2)b for equilateral).

  SEMICIRCLE (diameter ℓ):

    Radius r = ℓ/2. Area of full circle = π r² = π ℓ² / 4. Half:

    A = π ℓ² / 8.

  SEMICIRCLE (radius r):

    A = (1/2) π r².

  FULL CIRCLE (diameter ℓ):

    A = π ℓ² / 4.

  FULL CIRCLE (radius r):

    A = π r².

  RECTANGLE (width w(x), height h(x)):

    A = w(x) · h(x).

  GENERAL PRINCIPLE:

    Whatever the shape, express its area in terms of the chord length ℓ(x)
    (the dimension provided by the base region) and any specified constants
    (fixed aspect ratios, radii, etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE CRUCIAL STEP FINDING THE CHORD LENGTH ℓ(x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The chord length ℓ(x) is the dimension of the cross-section that the base region determines. It is the length of the segment of the base region at position x, perpendicular to the axis of slicing.

  FOR CROSS SECTIONS PERPENDICULAR TO THE x-AXIS:

    At position x, the base region extends vertically from y = g(x) to
    y = f(x) (with f ≥ g). The chord length is:

      ℓ(x) = f(x) − g(x).

    This chord is the side length (for squares), the diameter (for circles
    or semicircles), or the base (for triangles) of the cross-section.

  FOR CROSS SECTIONS PERPENDICULAR TO THE y-AXIS:

    At position y, the base region extends horizontally from x = g(y) to
    x = f(y) (with f ≥ g). The chord length is:

      ℓ(y) = f(y) − g(y).

  WHY THIS IS THE RIGHT ℓ:

    The cross-section at position x is a 2D shape *perpendicular* to the
    x-axis, meaning it lies in the plane x = const. That shape is bounded
    on the base region by the chord from g(x) to f(x) so its "width"
    (in the y-direction) is ℓ(x). The other dimension (height, radius,
    etc.) is determined by the specified shape and by ℓ(x).

  EXAMPLES:

    • Base = region between y = x² and y = 4, slices perpendicular to
      x-axis. The chord at position x has length ℓ(x) = 4 − x².

    • Base = region under y = x on [0, 2], slices perpendicular to
      x-axis. The chord at position x has length ℓ(x) = x (from y = 0
      to y = x).

    • Base = circular disk x² + y² ≤ R², slices perpendicular to x-axis.
      The chord at position x is the vertical extent of the disk:
      ℓ(x) = 2√(R² − x²).

  MISTAKES TO AVOID:

    • Do not confuse ℓ(x) (the chord) with f(x) alone. The chord is
      f(x) − g(x), the full extent of the base region at x.
    • Do not confuse the chord with the cross-section's height. For a
      shape like a rectangle, the chord might be the *width* and the height
      might be specified separately (e.g., "height = 2 × width").
    • For shapes with a non-standard orientation (e.g., right isosceles
      triangle with leg as base), be careful which dimension corresponds
      to which part of the cross-section.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE SQUARES ON A TRIANGULAR BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid is the region under y = x on [0, 2]. Cross sections perpendicular to the x-axis are squares. Find the volume.

  Step 1 Chord length.

    ℓ(x) = x − 0 = x.

  Step 2 Cross-sectional area.

    A(x) = [ℓ(x)]² = x².

  Step 3 Volume integral.

    V = ∫₀² x² dx.

  Step 4 Evaluate.

    V = [x³/3]₀² = 8/3.

  Result: V = 8/3 cubic units.

  SANITY CHECK (dimensional):

    The base has area (1/2)(2)(2) = 2 square units. The solid is a stack of
    squares whose sides range from 0 (at x = 0) to 2 (at x = 2), in a linear
    taper. The volume is between (base area) × (small side) = 0 and
    (base area) × (largest side) = 2 × 2 = 4. The answer 8/3 ≈ 2.667 is in
    that range. ✓

  COMPARISON:

    If the same base were rotated to form a cone (about the x-axis), the
    volume would be (1/3)π(2²)(2) = 8π/3 ≈ 8.38. The square-stacked solid
    (8/3 ≈ 2.67) is *smaller* because the square side ℓ(x) at each slice
    is the chord length, whereas the cone's circular cross-section has area
    π r² with r = x, which grows faster (by π/1) than ℓ² = x².

  STRUCTURAL OBSERVATION:

    The volume is the *base's area* (in x) weighted by the *cross-section's
    shape factor*. For squares, the shape factor is 1 (area = ℓ²); for
    semicircles, it is π/8; for equilateral triangles, it is √3/4. These
    factors scale the base integral uniformly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE EQUILATERAL TRIANGLES ON A PARABOLIC BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid is the region between y = 4 and y = x². Cross sections perpendicular to the x-axis are equilateral triangles. Find the volume.

  Step 1 Find the interval.

    The curves meet where x² = 4, i.e., x = ±2. The base region is for
    x ∈ [−2, 2].

  Step 2 Chord length.

    ℓ(x) = 4 − x².

  Step 3 Cross-sectional area (equilateral triangle).

    A(x) = (√3/4) [ℓ(x)]² = (√3/4) (4 − x²)².

  Step 4 Volume integral.

    V = (√3/4) ∫_{−2}^{2} (4 − x²)² dx.

  Step 5 Expand and integrate.

    (4 − x²)² = 16 − 8x² + x⁴.

    ∫_{−2}^{2} (16 − 8x² + x⁴) dx = [16x − (8/3)x³ + x⁵/5]_{−2}^{2}.

    At x = 2: 32 − (8/3)(8) + 32/5 = 32 − 64/3 + 32/5.
    At x = −2: the bracket is odd-symmetric, so the definite integral is
    twice the value at x = 2:

    ∫ = 2(32 − 64/3 + 32/5) = 2(480/15 − 320/15 + 96/15) = 2(256/15) = 512/15.

  Step 6 Multiply by the shape factor.

    V = (√3/4)(512/15) = 512√3/60 = 128√3/15.

  Result: V = 128√3/15 cubic units (≈ 14.78).

  SANITY CHECK (shape factor):

    If the cross-sections were *squares* with the same chord ℓ(x) = 4 − x²,
    the volume would be:

      V_sq = ∫_{−2}^{2} (4 − x²)² dx = 512/15 ≈ 34.13.

    The equilateral-triangle factor √3/4 ≈ 0.433 scales this down:

      V_tri = (√3/4)(512/15) ≈ 14.78. ✓

    The triangle-solid's volume is about 43.3% of the square-solid's exactly
    the ratio of the area formulas (√3/4 : 1).

  STRUCTURAL OBSERVATION:

    In any family of problems with the *same base* and *same chord function*
    but *different cross-sectional shapes*, the volumes differ only by the
    ratio of the shapes' area formulas. This is because the integral of the
    chord-based integral ∫ ℓ(x)² dx is common, and the shape factor pulls
    out. This is a strong intuition and a useful sanity check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE SEMICIRCLES WITH A LINEAR DIAMETER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid extends from x = 0 to x = 4, and the diameter of each semicircular cross-section (perpendicular to the x-axis) is d(x) = x. Find the volume.

  Step 1 Diameter and radius.

    d(x) = x, so r(x) = x/2.

  Step 2 Cross-sectional area (semicircle).

    A(x) = (1/2) π [r(x)]² = (1/2) π (x/2)² = πx²/8.

    Equivalently, via the diameter formula:
      A(x) = π [d(x)]² / 8 = π x² / 8.  ✓

  Step 3 Volume integral.

    V = ∫₀⁴ (π/8) x² dx = (π/8) [x³/3]₀⁴ = (π/8)(64/3) = 8π/3.

  Result: V = 8π/3 cubic units (≈ 8.38).

  SANITY CHECK (comparison with the disk-cone):

    If the base region had been rotated to form a cone of height 4 and
    radius 4, its volume would be (1/3)π(16)(4) = 64π/3 ≈ 67.02. The
    semicircle-solid here is much smaller (8π/3 ≈ 8.38) because its
    cross-sections are semicircles of *diameter* x (radius x/2), not full
    circles of *radius* x. The factor of (π/8) versus (π) reflects this.

  STRUCTURAL OBSERVATION:

    The "diameter ℓ" form of the semicircle area (A = πℓ²/8) is the most
    useful in practice, because in most problems the chord ℓ(x) *is* the
    diameter. Using A = (1/2)π(ℓ/2)² = πℓ²/8 avoids an extra factor-of-2
    mistake.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE RECTANGLES WITH VARIABLE DIMENSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid is the region under y = x on [0, 3]. Cross sections perpendicular to the x-axis are rectangles with width ℓ(x) = x (the chord) and height 2x. Find the volume.

  Step 1 Chord length and dimensions.

    Chord: ℓ(x) = x.
    Width = ℓ(x) = x.
    Height = 2x.

  Step 2 Area.

    A(x) = width · height = x · 2x = 2x².

  Step 3 Volume integral.

    V = ∫₀³ 2x² dx = 2 [x³/3]₀³ = 2(9) = 18.

  Result: V = 18 cubic units.

  STRUCTURAL OBSERVATION:

    When the height is a *fixed multiple* of the chord (here, 2×), the area
    is a *constant multiple* of ℓ². This reduces the problem to the
    chord-squared integral:

      A(x) = k · [ℓ(x)]²  →  V = k ∫ [ℓ(x)]² dx.

    Here k = 2 (width 1× chord, height 2× chord gives 2 · ℓ²). The integral
    is the same as the square-cross-section problem with a factor 2 in front.

  SANITY CHECK:

    The square-cross-section problem on the same base gives:

      V_sq = ∫₀³ x² dx = 9.

    The rectangle (2× tall) has volume 18 = 2 · 9. ✓ The factor of 2 matches
    the height-to-width ratio.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE SQUARES ON A CIRCULAR BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid is the circular disk x² + y² ≤ R². Cross sections perpendicular to the x-axis are squares. Find the volume.

  Step 1 Chord length.

    For a circular base of radius R, the vertical extent at position x is:

      ℓ(x) = 2√(R² − x²).

    The domain of x is [−R, R].

  Step 2 Area (square).

    A(x) = [ℓ(x)]² = 4(R² − x²).

  Step 3 Volume integral.

    V = ∫_{−R}^{R} 4(R² − x²) dx.

  Step 4 Evaluate.

    ∫_{−R}^{R} (R² − x²) dx = [R² x − x³/3]_{−R}^{R}
      = (R³ − R³/3) − (−R³ + R³/3)
      = (2R³/3) − (−2R³/3) = 4R³/3.

    V = 4 · (4R³/3) = 16R³/3.

  Result: V = 16R³/3 cubic units.

  SANITY CHECK (comparison with the sphere):

    A sphere of radius R has volume (4/3)πR³ ≈ 4.19 R³. The square-stack
    solid has volume 16R³/3 ≈ 5.33 R³, about 27% larger. This is because a
    square of side 2r has area 4r² > πr² (the circle of the same radius).
    The solid is "larger" than the sphere at every slice, so it has a
    larger volume. ✓

  STRUCTURAL OBSERVATION:

    The chord 2√(R² − x²) is the natural expression for the width of a
    circular base at horizontal position x. Recognizing this form (from
    the equation x² + y² = R² ⇒ y = ±√(R² − x²)) is essential for any
    problem based on a circular or elliptical region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE EQUILATERAL TRIANGLES ON A CIRCULAR BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: same base (circular disk x² + y² ≤ R²), cross sections perpendicular to the x-axis are equilateral triangles. Find the volume.

  Step 1 Chord length.

    Same as before: ℓ(x) = 2√(R² − x²).

  Step 2 Area (equilateral triangle).

    A(x) = (√3/4) [ℓ(x)]² = (√3/4) · 4(R² − x²) = √3(R² − x²).

  Step 3 Volume integral.

    V = √3 ∫_{−R}^{R} (R² − x²) dx = √3 · (4R³/3) = 4√3 R³/3.

  Result: V = 4√3 R³ / 3 cubic units.

  SANITY CHECK (ratio to square-solid):

    Square-solid: 16R³/3 ≈ 5.33 R³.
    Triangle-solid: 4√3 R³/3 ≈ 2.31 R³.

    Ratio: (4√3/3) / (16/3) = √3/4 ≈ 0.433.

    This matches the area ratio A_tri / A_sq = (√3/4) ℓ² / ℓ² = √3/4. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE SEMICIRCLES ON A CIRCULAR BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: same base (circular disk x² + y² ≤ R²), cross sections perpendicular to the x-axis are semicircles with diameters equal to the chord. Find the volume.

  Step 1 Chord length.

    ℓ(x) = 2√(R² − x²).

  Step 2 Area (semicircle with diameter ℓ).

    A(x) = π [ℓ(x)]² / 8 = π · 4(R² − x²) / 8 = π(R² − x²) / 2.

  Step 3 Volume integral.

    V = (π/2) ∫_{−R}^{R} (R² − x²) dx = (π/2)(4R³/3) = 2πR³/3.

  Result: V = 2πR³ / 3 cubic units.

  SANITY CHECK (comparison with hemisphere):

    A hemisphere of radius R has volume (2/3)πR³ = 2πR³/3. It is *exactly*
    the same as this semicircle-stack solid! This is not a coincidence:
    a hemisphere has semicircular cross-sections perpendicular to any
    diameter, with the diameter of each semicircle equal to the chord
    of the circular base at that position. The hemisphere IS the stack
    of semicircles on a circular base. ✓

  STRUCTURAL OBSERVATION:

    This example illustrates a deep connection: certain "known cross-section"
    solids coincide with standard solids of revolution. The hemisphere is
    a stack of semicircles; the sphere is a stack of full circles; the cone
    is a stack of full circles whose diameters shrink linearly; a pyramid
    is a stack of squares whose sides shrink linearly. Recognizing these
    connections provides both intuition and sanity checks.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE SQUARES ON A TRIGONOMETRIC BASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: the base of a solid is the region under y = sin x on [0, π]. Cross sections perpendicular to the x-axis are squares. Find the volume.

  Step 1 Chord length.

    ℓ(x) = sin x.

  Step 2 Area (square).

    A(x) = sin² x.

  Step 3 Volume integral.

    V = ∫₀^π sin² x dx.

  Step 4 Evaluate (half-angle identity).

    sin² x = (1 − cos 2x) / 2.

    ∫₀^π sin² x dx = (1/2)[x − sin(2x)/2]₀^π = (1/2)(π − 0) = π/2.

  Result: V = π/2 cubic units (≈ 1.571).

  SANITY CHECK (dimensional):

    The base region (a single arch of sine) has area ∫₀^π sin x dx = 2. The
    square-stack solid has volumes between the "thin" and "thick" bounds of
    2 × (minimum chord) = 0 and 2 × (maximum chord) = 2 × 1 = 2. The answer
    π/2 ≈ 1.571 is in that range and it makes sense that it is between 0
    and 2. ✓

  STRUCTURAL OBSERVATION:

    Trig integrands of the form sin² x or cos² x appear frequently with
    sine-based bases; the half-angle identity is the standard tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. CROSS SECTIONS PERPENDICULAR TO THE y-AXIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the problem says "cross sections perpendicular to the y-axis," the slicing variable is y and the chord is measured horizontally.

  THE RULE:

    Cross sections perpendicular to the y-axis → integrate in y (thickness dy).
    Chord at position y is the horizontal extent of the base region:
      ℓ(y) = f(y) − g(y), where x = f(y) and x = g(y) bound the base
      region at height y.

  WORKED EXAMPLE:

    Base region: the area in the first quadrant bounded by y = x², x = 0,
    and y = 1. Cross sections perpendicular to the y-axis are squares.

    The base region, in terms of y, has horizontal extent from x = 0 to
    x = √y, for y ∈ [0, 1].

    Chord length: ℓ(y) = √y − 0 = √y.
    Area: A(y) = [ℓ(y)]² = y.
    Volume: V = ∫₀¹ y dy = [y²/2]₀¹ = 1/2.

    Result: V = 1/2 cubic units.

  STRUCTURAL OBSERVATION:

    The dy-based problem is structurally identical to the dx-based problem,
    with x and y exchanged throughout. The choice of dx or dy is dictated
    by the orientation of the cross sections, not by anything intrinsic to
    the solid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. PERPENDICULAR VS. PARALLEL A CLARIFYING NOTE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The known-cross-section method is stated for cross sections *perpendicular* to the slicing axis. This is the standard setting and matches the disk/washer methods.

  PERPENDICULAR CROSS SECTIONS (the standard setting):

    • The cross-section is a 2D shape *in the plane* x = const (for dx) or
      y = const (for dy).
    • The slab is a thin prism of area A(x) and thickness dx.
    • V = ∫ A(x) dx.

  PARALLEL CROSS SECTIONS (the shell-style setting):

    • The cross-section is a 2D shape *parallel to* the axis of rotation
      (for solids of revolution) or parallel to the slicing plane.
    • This is *not* the standard "cross-section" method; it is closer to
      the shell method.
    • For solids with known *parallel* cross-sections, the volume element
      is different: each "shell" contributes (perimeter) × (cross-section
      dimension) × (thickness), not simply A × thickness.

  IN PRACTICE:

    Almost all known-cross-section problems in calculus use *perpendicular*
    cross sections. The formula V = ∫ A(x) dx or V = ∫ A(y) dy is the
    standard. Problems that require parallel slices are rare and usually
    phrased differently (e.g., "cylindrical shells").

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every volume-by-known-cross-section problem follows the same procedure.

  Step 1 Identify the base region.
    What curves bound the base? At what points do they intersect? What is
    the base's extent (in x or y, depending on the slicing direction)?

  Step 2 Determine the slicing direction.
    Does the problem say "perpendicular to the x-axis" or "perpendicular
    to the y-axis"? This determines whether the integration variable is x
    or y.

  Step 3 Identify the cross-sectional shape and its orientation.
    Square, equilateral triangle, right isosceles triangle, semicircle,
    circle, rectangle and any specified aspect ratio or dimension.

  Step 4 Find the chord length ℓ(t).
    ℓ(t) = (upper boundary) − (lower boundary) for dx-based slices,
         or (right boundary) − (left boundary) for dy-based slices.

  Step 5 Write the cross-sectional area A(t).
    Using the shape's area formula and the chord ℓ(t). Express A purely
    in terms of the single integration variable.

  Step 6 Determine the limits of integration.
    The range of the slicing variable over which the solid exists (usually
    the intersection points of the base's boundary curves).

  Step 7 Set up the volume integral.
    V = ∫ A(t) dt.

  Step 8 Integrate and evaluate.

  Step 9 Sanity check.
    • Is the answer positive?
    • Are the units cubic?
    • Does the answer scale correctly with the shape factor (√3/4 for
      equilateral triangles, π/8 for semicircles, etc.)?
    • Does it lie between a lower and upper bound suggested by the base
      region's area?

  Step 10 Report with cubic units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using the chord as the radius (or diameter) without converting.
    If the chord ℓ is the *diameter* of a semicircle, the area is πℓ²/8,
    not πℓ² or (1/2)πℓ². For a full circle with diameter ℓ, the area is
    πℓ²/4, not πℓ².

  Mistake 2: Using the chord as the side but forgetting to square it.
    For squares and equilateral triangles, the area is *quadratic* in ℓ
    (ℓ² and (√3/4)ℓ², respectively). Forgetting to square gives a linear
    integrand and a wrong answer.

  Mistake 3: Using the wrong area formula for the shape.
    • Square: ℓ²
    • Equilateral triangle: (√3/4)ℓ²
    • Right isosceles (hypotenuse ℓ): ℓ²/4
    • Right isosceles (leg ℓ): ℓ²/2
    • Semicircle (diameter ℓ): πℓ²/8
    • Circle (diameter ℓ): πℓ²/4
    Getting the constant factor wrong (e.g., using ℓ²/2 for equilateral
    triangles) gives a wrong answer.

  Mistake 4: Forgetting to express the area as a function of one variable.
    The integral is ∫ A(x) dx (or ∫ A(y) dy). If A contains both x and y,
    the integral is not set up. Use the base region's equation to eliminate
    the unwanted variable.

  Mistake 5: Using the wrong limits of integration.
    The limits are the x- or y-endpoints of the *base region*, not the
    endpoints of the solid's vertical extent. For cross sections
    perpendicular to the x-axis, integrate x from the base's leftmost to
    rightmost intersection points.

  Mistake 6: Confusing dx with dy.
    If the problem says "cross sections perpendicular to the y-axis,"
    integrate with dy and express ℓ in terms of y. Using dx gives the
    wrong chord and the wrong limits.

  Mistake 7: Using f(x) alone as the chord instead of f(x) − g(x).
    If the base is between two curves y = f(x) and y = g(x), the chord is
    f(x) − g(x), not just f(x). Treating the lower curve as the x-axis
    (g(x) = 0) is only valid when the lower curve actually is the x-axis.

  Mistake 8: Confusing the shape of the cross-section with the shape of
              the base.
    The base is a 2D region (circle, parabola-bounded region, etc.). The
    cross-sections are a separate specified shape (square, triangle,
    semicircle, etc.). Do not conflate them.

  Mistake 9: Forgetting the shape factor when comparing or integrating.
    For equilateral triangles, the √3/4 factor is easily lost in the
    shuffle. Check that the final answer has a √3 in it (for triangle
    problems) if not, you likely forgot the factor.

  Mistake 10: Forgetting to square the chord (in square-shaped problems).
    The area is ℓ²; the integrand must be ℓ(x)², not ℓ(x).

  Mistake 11: Using the base region's area as the volume (or vice versa).
    The base region's area is a 2D quantity (units²). The volume of the
    solid is a 3D quantity (units³). They are different.

  Mistake 12: Reporting the answer without cubic units.
    Volume is in units³ (cm³, m³, ft³, etc.). Reporting "8/3" without
    "cubic units" is incomplete.

  Mistake 13: Assuming the solid is a solid of revolution.
    The known-cross-section method does not require rotation. If you find
    yourself setting up a πr² or 2πrh integral for a square-cross-section
    problem, you have confused the methods.

  Mistake 14: Applying Cavalieri's principle without checking the
              "equal areas" hypothesis.
    Cavalieri's principle says: solids with *equal cross-sectional areas
    at every height* have equal volumes. It does not say "solids with
    equal bases" or "solids with similar shapes." Two solids with the
    same base but different cross-section shapes (square vs. semicircle)
    have different volumes.

  Mistake 15: Forgetting that dy-based problems often require inverting
              the curves.
    If the base is given as y = f(x) and the problem asks for
    perpendicular-to-y-axis cross sections, you must invert to x = f⁻¹(y)
    to express the chord ℓ(y) in terms of y.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE FORMULA:
    V = ∫ₐᵇ A(x) dx    (cross sections perpendicular to x-axis),  or
    V = ∫꜀ᵈ A(y) dy    (cross sections perpendicular to y-axis).

  WHERE:
    A(t) = area of the cross section at position t.
    The integral is over the base region's extent in the slicing direction.

  CHORD-TO-AREA CONVERSIONS:
    Shape                                         Area
    ─────────────────────────────────────────────────────────────────
    Square, side ℓ                               ℓ²
    Equilateral triangle, side ℓ                 (√3/4) ℓ²
    Right isosceles, hypotenuse ℓ                ℓ²/4
    Right isosceles, leg ℓ                       ℓ²/2
    Rectangle, width ℓ, height h(ℓ)              ℓ · h(ℓ)
    Semicircle, diameter ℓ                       π ℓ²/8
    Semicircle, radius ℓ/2                        (1/2) π (ℓ/2)²
    Circle, diameter ℓ                            π ℓ²/4
    Circle, radius ℓ/2                            π (ℓ/2)²

  WHERE ℓ COMES FROM:
    ℓ(x) = (upper curve at x) − (lower curve at x)   for dx-slices.
    ℓ(y) = (right curve at y) − (left curve at y)    for dy-slices.

  TYPICAL CHORD FUNCTIONS:
    Linear (from a triangle base):     ℓ(x) = kx or k(1 − x/H).
    Parabolic (from x² vs. constant):  ℓ(x) = H − x².
    Circular (from x² + y² ≤ R²):      ℓ(x) = 2√(R² − x²).
    Trigonometric (from sin/cos):      ℓ(x) = sin x or cos x.

  STANDARD RESULTS (same base, various shapes):
    Base under y = x on [0, 2]:
      Squares:              V = 8/3.
      Equilateral triangles: V = (√3/4)(8/3) = 2√3/3.

    Base between y = 4 and y = x² on [−2, 2]:
      Squares:              V = 512/15.
      Equilateral triangles: V = (√3/4)(512/15) = 128√3/15.

    Circular base x² + y² ≤ R²:
      Squares:              V = 16R³/3.
      Equilateral triangles: V = 4√3 R³/3.
      Semicircles (diameter): V = 2πR³/3 (equals hemisphere!).

    Base under y = sin x on [0, π]:
      Squares:              V = π/2.

  THE SHAPE-FACTOR INTUITION:
    For any fixed base with fixed chord function ℓ(x), the volume for a
    family of cross-section shapes is:

      V = (shape factor) × ∫ [ℓ(x)]² dx.

    The integral ∫ [ℓ(x)]² dx is common to the whole family; the shape
    factor (1 for squares, √3/4 for equilateral triangles, π/8 for
    semicircles, etc.) scales it.

  CAVALIERI'S PRINCIPLE:
    Solids with equal cross-sectional areas at every level have equal
    volumes. The integral V = ∫ A(x) dx is the precise statement.

  UNITS:
    A(x) → units² (area).
    V → units³ (volume).

  CONNECTIONS:
    • Disk and washer methods are special cases where A(x) = πr² or
      π(R² − r²) circular cross-sections arising from rotation.
    • The hemisphere is the stack of semicircles on a circular base.
    • The pyramid and cone are stacks of shrinking squares or circles.
    • The general principle V = ∫ A(x) dx underlies every "slice and
      integrate" volume computation.

  PROCEDURE:
    1. Identify the base region and its extent.
    2. Determine the slicing direction (dx or dy).
    3. Identify the cross-section shape.
    4. Find the chord ℓ(t) at each position.
    5. Express the cross-section area A(t) = (shape factor) × f(ℓ(t)).
    6. Determine the limits.
    7. Set up V = ∫ A(t) dt.
    8. Integrate and evaluate.
    9. Sanity check (units, sign, shape factor, comparison to bounds).
    10. Report with cubic units.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Volume using known cross sections is the most direct application of the
  cross-section principle: if you know the shape of every slice of a solid,
  the volume is the integral of the slice areas.

The five operational truths:

  1. Volume = integral of cross-sectional area.
       V = ∫ A(t) dt. Every volume-of-slicing formula disk, washer, and
       known-cross-section is this principle with a specific choice of
       A(t). The unifying idea is: slice, compute the slice's area, sum
       with an integral.

  2. The chord length ℓ(t) is the bridge between base and cross-section.
       The base region supplies the chord ℓ(t) = (upper − lower) or
       (right − left). The cross-section shape supplies the area formula
       in terms of ℓ(t). Combining them gives A(t) = (shape factor) · f(ℓ(t)).

  3. The shape factor scales the whole volume.
       For fixed base and chord function, V = (shape factor) × ∫ ℓ² dt.
       Squares: factor 1. Equilateral triangles: √3/4. Semicircles: π/8.
       This factor-of-shape scaling is a strong intuition and a useful
       sanity check.

  4. The slicing direction determines dx vs. dy.
       "Perpendicular to x-axis" → integrate in x, chord is vertical.
       "Perpendicular to y-axis" → integrate in y, chord is horizontal.
       Getting this wrong changes the chord function, the limits, and the
       answer.

  5. This method is distinct from solids of revolution.
       No rotation is involved. The shape of the cross-section is given
       directly by the problem, not derived from rotating a curve.
       However, some standard solids *are* stacks of known cross sections
       (the hemisphere is a stack of semicircles, the pyramid a stack of
       squares) so the methods connect when both apply.

The connection to the rest of calculus:

  The known-cross-section method generalizes the entire family of volume
  computations:

    • Prism/cylinder: constant cross-section, V = A · L.
    • Disk/washer: circular/annular cross-sections from rotation.
    • Known cross sections: arbitrary shapes, given by the problem.

  All are instances of V = ∫ A(t) dt. The method also connects to:

    • Cavalieri's principle: equal cross-sections → equal volumes.
    • Center of mass: dV from any method feeds the moment integrals.
    • Surface area: a related "surface" analogue (rotating a curve rather
      than stacking a cross-section).
    • Pappus's theorem: V = 2π r_c A (for solids of revolution).

  The single most important formula:
    V = ∫ₐᵇ A(x) dx,
    where A(x) is the cross-sectional area at position x, computed from
    the cross-section's shape and the chord length ℓ(x) provided by the
    base region.

  The single most important idea:
    Find the area of one typical cross-section as a function of position.
    Once A(x) is known, integration sums the infinitely many infinitesimal
    slabs to give the exact volume. The method requires no rotation and
    applies to any solid whose cross-section shape is specified making
    it the most flexible and general of all the volume methods.
  `,
  examples: [
    "Squares on base under y = x on [0, 2]: ℓ(x) = x, A(x) = x², V = ∫₀² x² dx = 8/3 cubic units",
    "Equilateral triangles on base between y = 4 and y = x² on [−2, 2]: ℓ(x) = 4 − x², A(x) = (√3/4)(4 − x²)², V = 128√3/15 cubic units",
    "Semicircles with diameter d(x) = x on [0, 4]: A(x) = πx²/8, V = (π/8)∫₀⁴ x² dx = 8π/3 cubic units",
    "Rectangles with width x and height 2x on base under y = x on [0, 3]: A(x) = 2x², V = 18 cubic units",
    "Squares on circular base x² + y² ≤ R²: ℓ(x) = 2√(R² − x²), A(x) = 4(R² − x²), V = 16R³/3 cubic units",
    "Equilateral triangles on circular base: A(x) = √3(R² − x²), V = 4√3 R³/3 cubic units",
    "Semicircles (diameter = chord) on circular base: A(x) = π(R² − x²)/2, V = 2πR³/3 cubic units equals the hemisphere of radius R",
    "Squares on base under y = sin x on [0, π]: A(x) = sin² x, V = π/2 cubic units",
    "Squares on base bounded by y = x², x = 0, y = 1 (dy-slices): ℓ(y) = √y, A(y) = y, V = ∫₀¹ y dy = 1/2 cubic units",
    "General principle: V = ∫ A(t) dt, where A(t) is the cross-sectional area perpendicular to the slicing axis",
    "Chord length: ℓ(x) = f(x) − g(x) for dx-slices; ℓ(y) = f(y) − g(y) for dy-slices",
    "Shape-area conversions: square ℓ²; equilateral triangle (√3/4)ℓ²; right isosceles (hypotenuse ℓ) ℓ²/4; semicircle (diameter ℓ) πℓ²/8; circle (diameter ℓ) πℓ²/4",
    "Shape-factor intuition: for fixed base, V = (shape factor) × ∫ ℓ² dt; square factor 1, equilateral triangle √3/4, semicircle π/8, circle π/4",
    "Cavalieri's principle: solids with equal cross-sectional areas at every height have equal volumes the integral is the precise statement",
    "Prism formula V = A · L is the constant-cross-section special case of V = ∫ A dx",
    "Cone via known cross sections: circles of radius r(x) shrinking linearly, V = (1/3)πR²H",
    "Pyramid via known cross sections: squares of side s(x) shrinking linearly, V = (1/3)s₀²H",
    "Hemisphere via known cross sections: semicircles on a circular base, V = (2/3)πR³",
    "Perpendicular to x-axis → integrate in x (dx); perpendicular to y-axis → integrate in y (dy)",
    "The dy method requires inverting the curves: express ℓ(y) using x = f(y)",
    "Common error: using ℓ as radius instead of diameter for semicircles (area πℓ²/8, not πℓ² or (1/2)πℓ²)",
    "Common error: forgetting to square ℓ (area is quadratic in chord length)",
    "Common error: using the wrong shape factor (e.g., ℓ²/2 for equilateral triangles)",
    "Common error: using f(x) instead of f(x) − g(x) as the chord",
    "Common error: mixing up the base region's area with the solid's volume",
    "Common error: assuming the solid is a solid of revolution when it isn't",
    "Common error: misidentifying the slicing direction (dx vs. dy)",
    "Common error: applying Cavalieri's principle when cross-sections are not equal",
    "Common error: forgetting the limits come from the base's intersection points, not from the solid's vertical extent",
    "Common error: reporting volume without cubic units",
    "Procedure: identify base → determine slicing direction → identify shape → find ℓ(t) → write A(t) → set limits → integrate → evaluate → sanity check → report",
  ],
};

export default topic;