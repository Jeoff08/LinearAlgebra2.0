// filename: center-of-mass-of-a-plane-region.ts

const topic = {
  id: "center-of-mass-of-a-plane-region",
  title: "Center of Mass of a Plane Region A Calculus Perspective",
  summary:
    "The balance point (x̄, ȳ) of a flat two-dimensional region, defined as the weighted average of positions weighted by mass. This treatment develops the mass integral, the moments M_x and M_y about the coordinate axes, the centroid formulas for uniform regions (with the derivation of the 1/2[g²−f²] moment formula), the vertical-slice and horizontal-slice methods, the role of symmetry, the distinction between centroid and centre of mass, the comparison with the one-dimensional rod, and the applied interpretation in physics, engineering, and geometry.",
  details: `
The center of mass of a plane region is the point (x̄, ȳ) at which the region would balance if it were a thin, flat sheet. It is the two-dimensional analogue of the balance point of a rod but now the "balance" must hold in both horizontal and vertical directions, so two coordinates are required.

The one-sentence idea:

  The center of mass is the mass-weighted average position of every point in
  the region: (x̄, ȳ) = (M_y/m, M_x/m), where M_y and M_x are the moments
  about the axes and m is the total mass.

The one-formula summary:

  General density ρ(x, y):
    m   = ∬_R ρ(x, y) dA
    M_y = ∬_R x ρ(x, y) dA      (moment about the y-axis)
    M_x = ∬_R y ρ(x, y) dA      (moment about the x-axis)
    x̄ = M_y / m,  ȳ = M_x / m.

  Uniform region between y = f(x) and y = g(x), a ≤ x ≤ b:
    A   = ∫ₐᵇ [g(x) − f(x)] dx
    M_y = ∫ₐᵇ x [g(x) − f(x)] dx
    M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx
    x̄ = M_y / A,  ȳ = M_x / A.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHY CALCULUS IS NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For simple symmetric shapes with uniform density rectangles, circles, equilateral triangles the center of mass is obvious by inspection:

  • Rectangle: the geometric centre.
  • Circle or disk: the centre of the circle.
  • Equilateral triangle: the intersection of the medians.
  • Any shape with two axes of symmetry: the intersection of those axes.

No calculus is needed for these because symmetry *forces* the balance point.

The problem arises for regions whose boundaries are curves parabolas, sine waves, exponential curves, arbitrary functions. Consider the region bounded by y = x² and y = x + 2:

  • The region is not symmetric.
  • The shape has no elementary geometric description.
  • The "balance point" cannot be read off by inspection.

For such regions, calculus provides the only systematic method: divide the region into infinitely many infinitesimal pieces, compute each piece's contribution to the moments, sum via integration, and divide by the total mass. The result is exact not an approximation.

The technique generalises to any region described by continuous functions, whether the density is constant or varies across the region. This is why the center-of-mass problem is one of the fundamental applications of integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. MASS OF A PLANE REGION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose a plane region R has a density function ρ(x, y) mass per unit area at the point (x, y).

  INFINITESIMAL MASS ELEMENT:

    Consider a tiny rectangular piece of the region at (x, y) with dimensions
    dx by dy (so area dA = dx dy). Its mass is:

      dm = ρ(x, y) dA = ρ(x, y) dx dy.

  TOTAL MASS:

    The total mass is the sum (integral) of these infinitesimal masses over
    the whole region:

      m = ∬_R ρ(x, y) dA.

    In Cartesian coordinates with vertical slices, this becomes an iterated
    integral:

      m = ∫ₐᵇ ∫_{f(x)}^{g(x)} ρ(x, y) dy dx,

    where f(x) and g(x) are the lower and upper boundaries of R on [a, b].

  UNIFORM DENSITY:

    If ρ is constant (ρ(x, y) = ρ₀ everywhere), then:

      m = ρ₀ ∬_R dA = ρ₀ · A,

    where A is the geometric area of R. The mass is just density × area.

The mass integral is the denominator of the center-of-mass formulas it normalises the moments into coordinates. Without the mass (or area, for uniform regions), the moments would have the wrong units and could not be interpreted as coordinates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. UNIFORM DENSITY THE SIMPLIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the density is constant, it cancels out of the center-of-mass formulas entirely.

  DERIVATION:

    x̄ = (∬_R x ρ₀ dA) / (∬_R ρ₀ dA) = ρ₀ ∬_R x dA / (ρ₀ ∬_R dA)
       = (∬_R x dA) / (∬_R dA)
       = M_y^{(area)} / A.

    Similarly:

    ȳ = M_x^{(area)} / A.

  Here M_y^{(area)} = ∬_R x dA and M_x^{(area)} = ∬_R y dA are called
  the *first moments of area*.

  INTERPRETATION:

    For a uniform region, the center of mass depends only on the *shape* of
    the region, not on the material. This purely geometric balance point is
    called the *centroid* of the region.

    The centroid of a uniform region is the same regardless of whether the
    sheet is made of steel, aluminium, or paper as long as the density is
    uniform throughout.

  PRACTICAL CONSEQUENCE:

    Most textbook problems assume uniform density. The formulas then involve
    only integrals of 1, x, and y over the region, which are exactly the
    area and first moments of area. The mass does not need to be computed
    separately the area A serves as the denominator.

The centroid is the geometric answer; the center of mass is the physical one. For uniform density, they coincide.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. MOMENTS ABOUT THE AXES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Moments measure how the mass of a region is distributed relative to an axis. The greater the mass and the farther it is from the axis, the larger the moment.

  MOMENT ABOUT THE y-AXIS (M_y):

    The y-axis is the vertical line x = 0. For a mass element dm at (x, y),
    the horizontal distance to the y-axis is x. Its moment about the y-axis
    is therefore:

      dM_y = x · dm = x · ρ(x, y) dA.

    Integrating over the whole region:

      M_y = ∬_R x ρ(x, y) dA.

    M_y measures the "rotational tendency" of the region about the vertical
    axis. A region predominantly on the right side (x > 0) has positive M_y;
    on the left (x < 0), negative.

  MOMENT ABOUT THE x-AXIS (M_x):

    The x-axis is the horizontal line y = 0. For dm at (x, y), the vertical
    distance is y. Its moment about the x-axis is:

      dM_x = y · dm = y · ρ(x, y) dA.

    Integrating:

      M_x = ∬_R y ρ(x, y) dA.

    M_x measures the rotational tendency about the horizontal axis. A region
    predominantly above the x-axis (y > 0) has positive M_x; below (y < 0),
    negative.

  THE ROLE OF MOMENTS:

    The moments are the numerators of the center-of-mass formulas:

      x̄ = M_y / m,   ȳ = M_x / m.

    Each coordinate of the center of mass is a *normalised* moment the
    moment divided by the total mass. This normalisation is what converts
    the moment (which has units of mass × length) into a coordinate (units
    of length).

  SYMMETRY AND MOMENTS:

    • If the region is symmetric about the y-axis (and ρ is symmetric in x),
      then M_y = 0 and x̄ = 0.
    • If symmetric about the x-axis, then M_x = 0 and ȳ = 0.
    • If symmetric about both, then M_x = M_y = 0 and (x̄, ȳ) = (0, 0).

These symmetry facts are consequences of the moments: mass on one side of the axis exactly cancels mass on the other side, giving a zero net moment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CENTER-OF-MASS FORMULAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Combining mass and moments, the general formulas are:

  GENERAL DENSITY:

    x̄ = M_y / m = [∬_R x ρ(x, y) dA] / [∬_R ρ(x, y) dA]
    ȳ = M_x / m = [∬_R y ρ(x, y) dA] / [∬_R ρ(x, y) dA]

  UNIFORM DENSITY:

    x̄ = M_y^{(area)} / A = [∬_R x dA] / [∬_R dA]
    ȳ = M_x^{(area)} / A = [∬_R y dA] / [∬_R dA]

The uniform-density formulas are the *centroid* formulas they depend only on the geometry of the region.

  WHY THE RATIO MAKES SENSE:

    The center of mass is defined as the mass-weighted average position:

      x̄ = (1/m) Σᵢ xᵢ · mᵢ   (in the discrete case),

    where mᵢ is the mass of the i-th particle and xᵢ is its position. In the
    continuous limit, the sum becomes an integral and mᵢ becomes ρ(x, y) dA:

      x̄ = (1/m) ∬_R x · ρ(x, y) dA = M_y / m.

    This is why the center of mass is the "average position weighted by mass."

  PHYSICAL INTERPRETATION:

    The center of mass is the point at which the entire mass of the region
    could be concentrated without changing the region's behaviour under
    forces (torque, rotation, etc.). If you pin the region at (x̄, ȳ), it
    balances in any orientation assuming the pin is a frictionless pivot.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. VERTICAL SLICES THE STANDARD METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the region R is described by two functions of x lower boundary y = f(x) and upper boundary y = g(x) the natural method is to slice vertically.

  GEOMETRIC SETUP:

    For each x in [a, b], the region extends vertically from y = f(x) to
    y = g(x).

    A vertical slice at position x is a rectangle (in the limit) with:
      • Width: dx
      • Height: g(x) − f(x)
      • Area: dA = [g(x) − f(x)] dx.

  IN THIS SETUP, THE MOMENTS AND AREA BECOME SINGLE INTEGRALS:

    AREA:
      A = ∫ₐᵇ [g(x) − f(x)] dx

    MOMENT ABOUT THE y-AXIS:
      Each element at position x has moment arm x, so:
        M_y = ∫ₐᵇ x [g(x) − f(x)] dx.

    MOMENT ABOUT THE x-AXIS:
      The vertical slice's center of mass is at its midpoint, whose y-coordinate
      is the average of the top and bottom: (f(x) + g(x))/2. The moment of
      the slice about the x-axis is (average y) × (area of slice):

        dM_x = [(f(x) + g(x))/2] · [g(x) − f(x)] dx
             = (1/2)[g(x)² − f(x)²] dx.

      Integrating:
        M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx.

  THE COMPLETE FORMULA SET (vertical slices):

    A   = ∫ₐᵇ [g(x) − f(x)] dx
    M_y = ∫ₐᵇ x [g(x) − f(x)] dx
    M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx
    x̄ = M_y / A
    ȳ = M_x / A

  The three formulas for A, M_y, M_x are the workhorses of centroid problems
  for regions between two curves of x. Once memorised and understood, they
  handle the vast majority of textbook problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DERIVATION OF THE M_x FORMULA WHY 1/2[g² − f²]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The M_x formula is the one that most confuses students where does the difference of squares come from? The derivation has two equivalent views.

  VIEW 1 AVERAGE HEIGHT × AREA:

    For a vertical slice at x, the region extends from y = f(x) to y = g(x).
    The "average y" of the slice is:

      ȳ_slice = (f(x) + g(x)) / 2.

    The area of the slice is dA = [g(x) − f(x)] dx. The moment of the slice
    about the x-axis is (average y) × (mass of slice):

      dM_x = ȳ_slice · dA
           = [(f(x) + g(x))/2] · [g(x) − f(x)] dx.

    Now factor the difference of squares:

      (f + g)(g − f) = g² − f².

    So:

      dM_x = (1/2)[g(x)² − f(x)²] dx.

    Integrating:

      M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx.

  VIEW 2 DIFFERENCE OF TWO INTEGRALS:

    The region between f and g is the difference of two regions:
      • The region under g (from y = 0 to y = g(x)).
      • The region under f (from y = 0 to y = f(x)).

    The moment of the "region under g" about the x-axis is:

      ∫ₐᵇ (1/2) g(x)² dx   (since the region under g goes from 0 to g, its
                            average y is g/2, area g dx, so moment = g²/2).

    Similarly, the moment of "region under f" is:

      ∫ₐᵇ (1/2) f(x)² dx.

    The moment of the difference (region between f and g) is the difference
    of the moments:

      M_x = ∫ₐᵇ (1/2) g(x)² dx − ∫ₐᵇ (1/2) f(x)² dx
          = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx.

Both views produce the same formula. The difference of squares is the algebraic expression of "average height times height difference" or equivalently "moment of the whole minus moment of the excluded part."

  Common misconception: The 1/2 is NOT because of the "average of two functions."
  It is because each individual region under a curve has moment (1/2)∫f², and
  we are subtracting two such moments. The average appears in the intermediate
  step but the (1/2) is a factor of each moment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE REGION BETWEEN y = x AND y = x²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the centroid of the region bounded by y = x and y = x² for 0 ≤ x ≤ 1, assuming uniform density.

  Step 1 Identify upper and lower functions.

    For 0 ≤ x ≤ 1: x ≥ x² (since x(1 − x) ≥ 0 on [0, 1]).
    So g(x) = x (upper) and f(x) = x² (lower).

  Step 2 Compute the area A.

    A = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6.

  Step 3 Compute the moment M_y about the y-axis.

    M_y = ∫₀¹ x (x − x²) dx = ∫₀¹ (x² − x³) dx
        = [x³/3 − x⁴/4]₀¹ = 1/3 − 1/4 = 1/12.

  Step 4 Compute x̄.

    x̄ = M_y / A = (1/12) / (1/6) = 6/12 = 1/2.

  Step 5 Compute the moment M_x about the x-axis.

    M_x = (1/2) ∫₀¹ [(x)² − (x²)²] dx = (1/2) ∫₀¹ (x² − x⁴) dx
        = (1/2) [x³/3 − x⁵/5]₀¹
        = (1/2)(1/3 − 1/5)
        = (1/2)(2/15)
        = 1/15.

  Step 6 Compute ȳ.

    ȳ = M_x / A = (1/15) / (1/6) = 6/15 = 2/5.

  Step 7 Result.

    Center of mass = (x̄, ȳ) = (1/2, 2/5) = (0.5, 0.4).

Structural observations:

  • The region is bounded by a line (y = x) and a parabola (y = x²). It is
    the region "between the line and the parabola" on [0, 1], which looks
    like a curved triangle with vertices at (0, 0), (1, 1), and (1, 0)... no,
    actually at (0, 0), (1, 1) the line and parabola meet at x = 0 and
    x = 1. The region is above the parabola and below the line.

  • The x-coordinate 1/2 is intuitive: the region is symmetric-ish about the
    vertical line x = 1/2? Not exactly, but the region is "roughly centred"
    at x = 1/2 because the geometry is between the two curves on [0, 1].
    The value 1/2 comes from the computation, not from exact symmetry.

  • The y-coordinate 2/5 is less than 1/2, suggesting the region's "weight"
    is below the midpoint y = 1/2. This makes sense: the region is
    concentrated near the x-axis (the parabola y = x² is close to 0 over much
    of [0, 1], and the region is wider there).

  • The result lies inside the region. The region is the set {(x, y) : 0 ≤ x ≤ 1,
    x² ≤ y ≤ x}. The point (1/2, 2/5): x = 1/2 satisfies x² = 1/4 ≤ 2/5 ≤ 1/2 = x.
    So (1/2, 2/5) is inside the region. ✓ (This is a sanity check the
    centroid of a region always lies inside the region if the region is convex;
    for non-convex regions, the centroid may still lie inside but this is not
    guaranteed.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE REGION BETWEEN y = 0 AND y = √x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the centroid of the region bounded by y = √x, y = 0, x = 0, x = 4.

  Step 1 Identify the region.

    g(x) = √x (upper), f(x) = 0 (lower), on [0, 4].

  Step 2 Area.

    A = ∫₀⁴ (√x − 0) dx = ∫₀⁴ x^(1/2) dx = [(2/3) x^(3/2)]₀⁴
      = (2/3)(4^(3/2)) = (2/3)(8) = 16/3.

  Step 3 M_y.

    M_y = ∫₀⁴ x · x^(1/2) dx = ∫₀⁴ x^(3/2) dx = [(2/5) x^(5/2)]₀⁴
        = (2/5)(4^(5/2)) = (2/5)(32) = 64/5.

  Step 4 x̄.

    x̄ = M_y / A = (64/5) / (16/3) = (64/5) · (3/16) = 192/80 = 12/5 = 2.4.

  Step 5 M_x.

    M_x = (1/2) ∫₀⁴ [(√x)² − 0²] dx = (1/2) ∫₀⁴ x dx
        = (1/2) [x²/2]₀⁴ = (1/2)(8) = 4.

  Step 6 ȳ.

    ȳ = M_x / A = 4 / (16/3) = 12/16 = 3/4 = 0.75.

  Result: centroid = (12/5, 3/4) = (2.4, 0.75).

Structural observations:

  • The region is the area under y = √x from x = 0 to x = 4. It has area
    16/3 ≈ 5.33 square units.

  • The centroid x-coordinate 12/5 = 2.4 is *less* than the midpoint 2 of
    [0, 4]? No 2.4 > 2. So the centroid is to the right of the midpoint.
    This makes sense: the region is "heavier" on the right, because y = √x
    is taller there (the function increases).

  • The centroid y-coordinate 3/4 = 0.75 is lower than the "average height"
    √x at midpoint (√2 ≈ 1.41) again because the region is concentrated
    near the bottom (the function is smaller at low x, and the region has
    more width there).

  • Verification: the centroid (2.4, 0.75) lies inside the region?
    At x = 2.4, upper boundary is √2.4 ≈ 1.55. The point's y = 0.75 is
    between 0 and 1.55. ✓

  • Interesting ratio: x̄ = 12/5 = 3a/5 when upper limit is a = 4. This is
    a pattern for y = √x on [0, a]: x̄ = 3a/5, ȳ = 3a^(1/2)/4. The 3/5 and 3/4
    come from the integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. HORIZONTAL SLICES THE ALTERNATIVE METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If the region is more naturally described by functions of y, slice horizontally instead of vertically.

  SETUP:

    Region bounded by x = f(y) (left) and x = g(y) (right), for c ≤ y ≤ d.

    A horizontal slice at position y has:
      • Height: dy
      • Width: g(y) − f(y)
      • Area: dA = [g(y) − f(y)] dy.

  FORMULAS FOR HORIZONTAL SLICES:

    Area:
      A = ∫_c^d [g(y) − f(y)] dy

    Moment about the x-axis:
      Each slice at position y has moment arm y (vertical distance from x-axis):
        M_x = ∫_c^d y [g(y) − f(y)] dy

    Moment about the y-axis:
      The horizontal slice's center of mass is at its midpoint x = (f(y) + g(y))/2.
      The moment is (average x) × (area of slice):
        dM_y = [(f(y) + g(y))/2] · [g(y) − f(y)] dy
             = (1/2)[g(y)² − f(y)²] dy.

      Integrating:
        M_y = (1/2) ∫_c^d [g(y)² − f(y)²] dy.

    Center of mass:
      x̄ = M_y / A,   ȳ = M_x / A.

  THE COMPLETE FORMULA SET (horizontal slices):

    A   = ∫_c^d [g(y) − f(y)] dy
    M_x = ∫_c^d y [g(y) − f(y)] dy
    M_y = (1/2) ∫_c^d [g(y)² − f(y)²] dy
    x̄ = M_y / A
    ȳ = M_x / A

Structural symmetry with the vertical-slice formulas:

  • Vertical slices: x is the "free" variable; the "x-projection" gives M_y,
    and the "y-average" gives M_x with the (1/2)[g² − f²] structure.

  • Horizontal slices: y is the "free" variable; the "y-projection" gives M_x,
    and the "x-average" gives M_y with the (1/2)[g² − f²] structure.

  The formulas swap roles. Choose the method that makes the integrals simpler
 usually the one where the region is easier to describe as "between two
  functions of a single variable."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE HORIZONTAL SLICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the centroid of the region bounded by y = x², y = 0, and x = 1.

  Method 1 Vertical slices (natural for this region):

    g(x) = x², f(x) = 0, x ∈ [0, 1].

    A = ∫₀¹ x² dx = 1/3.
    M_y = ∫₀¹ x · x² dx = ∫₀¹ x³ dx = 1/4.
    M_x = (1/2) ∫₀¹ (x²)² dx = (1/2) ∫₀¹ x⁴ dx = (1/2)(1/5) = 1/10.

    x̄ = (1/4) / (1/3) = 3/4.
    ȳ = (1/10) / (1/3) = 3/10.

    Centroid = (3/4, 3/10).

  Method 2 Horizontal slices (verifies the same result):

    The region is bounded by x = √y (right boundary, from y = x²) and x = 0
    (left boundary, y-axis), for y ∈ [0, 1].

    g(y) = √y (right), f(y) = 0 (left).

    A = ∫₀¹ √y dy = [(2/3) y^(3/2)]₀¹ = 2/3.

    M_x = ∫₀¹ y · √y dy = ∫₀¹ y^(3/2) dy = [(2/5) y^(5/2)]₀¹ = 2/5.

    M_y = (1/2) ∫₀¹ [(√y)² − 0²] dy = (1/2) ∫₀¹ y dy = (1/2)(1/2) = 1/4.

    x̄ = (1/4) / (2/3) = (1/4)(3/2) = 3/8.
    ȳ = (2/5) / (2/3) = (2/5)(3/2) = 3/5.

    Wait this gives (3/8, 3/5), not (3/4, 3/10)!

  ERROR CHECK:

    Method 2's region is WRONG. The region "bounded by y = x², y = 0, x = 1"
    is not the same as "bounded by x = √y and x = 0 for y ∈ [0, 1]."

    The region in Method 1 is the area under y = x² from x = 0 to x = 1,
    with y from 0 to x² at each x. This is the same as the region bounded by
    y = x², the x-axis (y = 0), and the vertical line x = 1 a region whose
    right boundary is x = 1 and whose top-right boundary is y = x².

    To describe this region with horizontal slices: for each y ∈ [0, 1], the
    x-values range from x = √y (where y = x², i.e. on the parabola) to x = 1
    (the right boundary). So:

      f(y) = √y (left boundary parabola), g(y) = 1 (right boundary line).

    Redo Method 2:

      A = ∫₀¹ (1 − √y) dy = [y − (2/3) y^(3/2)]₀¹ = 1 − 2/3 = 1/3. ✓ (matches 1/3)

      M_x = ∫₀¹ y (1 − √y) dy = ∫₀¹ (y − y^(3/2)) dy
          = [y²/2 − (2/5) y^(5/2)]₀¹ = 1/2 − 2/5 = 1/10. ✓

      M_y = (1/2) ∫₀¹ [1² − (√y)²] dy = (1/2) ∫₀¹ (1 − y) dy
          = (1/2)[y − y²/2]₀¹ = (1/2)(1/2) = 1/4. ✓

      x̄ = (1/4)/(1/3) = 3/4. ȳ = (1/10)/(1/3) = 3/10. ✓

    Method 2 corrected gives the same result as Method 1: (3/4, 3/10).

The lesson: **the boundaries must match**. The region is the same physical shape; the formulas must reflect the same boundaries. In Method 2, the "left" boundary is the parabola x = √y, and the "right" boundary is the vertical line x = 1. Both give (3/4, 3/10).

This example illustrates both the power of the horizontal-slice method (as an alternative) and the importance of correctly identifying boundaries.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. SYMMETRY THE SHORTCUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Symmetry can eliminate one or both integrations entirely.

  SYMMETRY ABOUT THE y-AXIS:

    If the region R is symmetric about the y-axis (i.e., (x, y) ∈ R iff
    (−x, y) ∈ R) and the density is symmetric (ρ(x, y) = ρ(−x, y)), then:

      x̄ = 0.

    Reason: for every mass element at (x, y), there is an equal mass element
    at (−x, y). Their moments about the y-axis are x · dm and (−x) · dm,
    which cancel in pairs. The total moment M_y = 0.

    Examples:
      • Disk centred at origin: symmetric about y-axis → x̄ = 0.
      • Region between y = x² and y = 1 (a "cap" above a parabola), if
        symmetric about the y-axis → x̄ = 0.

  SYMMETRY ABOUT THE x-AXIS:

    If symmetric about the x-axis and ρ is symmetric in y, then:

      ȳ = 0.

  SYMMETRY ABOUT BOTH AXES:

    If symmetric about both, then:

      (x̄, ȳ) = (0, 0).

  SYMMETRY ABOUT A DIFFERENT AXIS (a line x = h or y = k):

    If symmetric about the vertical line x = h, then x̄ = h (the centroid
    lies on the line of symmetry).

    If symmetric about the horizontal line y = k, then ȳ = k.

  SYMMETRY ABOUT A POINT (x₀, y₀):

    If the region is symmetric about a point (central symmetry), then the
    centroid is at that point: (x̄, ȳ) = (x₀, y₀).

Worked example: region between y = x² and y = 1 on [−1, 1].

  The region is symmetric about the y-axis (replacing x with −x leaves
  both boundaries unchanged).

  So x̄ = 0 by symmetry.

  To verify: M_y = ∫_{−1}^{1} x(1 − x²) dx = [x²/2 − x⁴/4]_{−1}^{1}
  = (1/2 − 1/4) − (1/2 − 1/4) = 0. ✓

  So x̄ = 0.

  For ȳ, compute normally:

    A = ∫_{−1}^{1} (1 − x²) dx = [x − x³/3]_{−1}^{1} = (1 − 1/3) − (−1 + 1/3)
      = 2/3 − (−2/3) = 4/3.

    M_x = (1/2) ∫_{−1}^{1} (1² − (x²)²) dx = (1/2) ∫_{−1}^{1} (1 − x⁴) dx
        = (1/2)[x − x⁵/5]_{−1}^{1} = (1/2)[(1 − 1/5) − (−1 + 1/5)]
        = (1/2)[(4/5) − (−4/5)] = (1/2)(8/5) = 4/5.

    ȳ = (4/5) / (4/3) = (4/5)(3/4) = 3/5.

  Centroid: (0, 3/5).

  The symmetry eliminated the M_y integral a substantial saving.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CENTROID VS. CENTER OF MASS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The two terms are related but distinct.

  CENTROID:

    A purely *geometric* property the average position of all points in
    the region, weighting each point equally.

    Depends only on the shape of the region.
    Independent of density or material.
    Defined via area and first moments of area:
      x̄_c = (∬ x dA) / A,   ȳ_c = (∬ y dA) / A.

  CENTER OF MASS:

    A *physical* property the point at which the region would balance under
    gravity.

    Depends on the shape *and* on the density distribution.
    Defined via mass and moments:
      x̄_cm = (∬ x ρ dA) / (∬ ρ dA),   ȳ_cm = (∬ y ρ dA) / (∬ ρ dA).

  RELATIONSHIP:

    If ρ is constant (uniform density), then ρ factors out and cancels:

      x̄_cm = (ρ ∬ x dA) / (ρ ∬ dA) = (∬ x dA) / A = x̄_c.

    So for uniform density, the center of mass equals the centroid.

    If ρ varies, the center of mass shifts toward the denser regions, while
    the centroid remains at the geometric centre.

Worked example: a rectangular plate with increasing density.

  Consider a rectangle R = [0, 2] × [0, 1] with density ρ(x, y) = x (denser
  on the right side).

  Centroid:
    x̄_c = 1 (center of the rectangle by symmetry of shape).
    ȳ_c = 1/2.

  Center of mass:
    m = ∫₀² ∫₀¹ x dy dx = ∫₀² x dx = 2.
    M_y = ∫₀² ∫₀¹ x · x dy dx = ∫₀² x² dx = 8/3.
    M_x = ∫₀² ∫₀¹ y · x dy dx = ∫₀² x (∫₀¹ y dy) dx = ∫₀² x · (1/2) dx = (1/2)(2) = 1.

    x̄_cm = (8/3) / 2 = 4/3.
    ȳ_cm = 1 / 2 = 1/2.

  So the centroid is at (1, 1/2), but the center of mass is at (4/3, 1/2).
  The center of mass shifted right, toward the denser region as expected.

This example illustrates the difference concretely: the centroid ignores density; the center of mass accounts for it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ROD VS. PLANE REGION THE DIMENSIONAL UPGRADE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The center of mass of a plane region is the two-dimensional generalisation of the one-dimensional rod.

  ROD (1D):

    Position: x ∈ [a, b].
    Density: ρ(x).
    Mass: m = ∫ₐᵇ ρ(x) dx.
    Moment: M = ∫ₐᵇ x ρ(x) dx.
    Center of mass: x̄ = M/m = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).
    One coordinate x̄.

  PLANE REGION (2D):

    Position: (x, y) ∈ R.
    Density: ρ(x, y).
    Mass: m = ∬_R ρ(x, y) dA.
    Moments: M_y = ∬_R x ρ(x, y) dA, M_x = ∬_R y ρ(x, y) dA.
    Center of mass: (x̄, ȳ) = (M_y/m, M_x/m).
    Two coordinates x̄, ȳ.

  STRUCTURAL ANALOGY:

    • 1D: sum weighted positions / total mass = one coordinate.
    • 2D: sum weighted positions / total mass = two coordinates (one per axis).

    The formula is structurally identical the same weighted-average principle.
    The two-dimensional case just requires two independent integrals for the
    two coordinates.

  EXTENSION TO 3D:

    For a solid region V with density ρ(x, y, z):

      m = ∭_V ρ dV
      M_{yz} = ∭_V x ρ dV     (moment about the yz-plane)
      M_{xz} = ∭_V y ρ dV
      M_{xy} = ∭_V z ρ dV
      (x̄, ȳ, z̄) = (M_{yz}/m, M_{xz}/m, M_{xy}/m).

    Three coordinates. The same principle, one dimension higher.

The rod is the base case, the plane region the middle case, the solid the general case. All three use the same weighted-average structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. NON-UNIFORM DENSITY WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the center of mass of the region R = {(x, y) : 0 ≤ x ≤ 1, 0 ≤ y ≤ x}, with density ρ(x, y) = 1 + x (denser on the right).

  Step 1 Mass.

    m = ∫₀¹ ∫₀ˣ (1 + x) dy dx = ∫₀¹ (1 + x) · x dx = ∫₀¹ (x + x²) dx
      = [x²/2 + x³/3]₀¹ = 1/2 + 1/3 = 5/6.

  Step 2 Moment M_y.

    M_y = ∫₀¹ ∫₀ˣ x(1 + x) dy dx = ∫₀¹ x(1 + x) · x dx = ∫₀¹ (x² + x³) dx
        = [x³/3 + x⁴/4]₀¹ = 1/3 + 1/4 = 7/12.

  Step 3 Moment M_x.

    M_x = ∫₀¹ ∫₀ˣ y(1 + x) dy dx = ∫₀¹ (1 + x) [y²/2]₀ˣ dx
        = ∫₀¹ (1 + x) · x²/2 dx = (1/2) ∫₀¹ (x² + x³) dx
        = (1/2)(1/3 + 1/4) = (1/2)(7/12) = 7/24.

  Step 4 Center of mass.

    x̄ = M_y / m = (7/12) / (5/6) = (7/12)(6/5) = 42/60 = 7/10 = 0.7.

    ȳ = M_x / m = (7/24) / (5/6) = (7/24)(6/5) = 42/120 = 7/20 = 0.35.

  Result: (7/10, 7/20).

Structural observations:

  • The region R is the triangle with vertices (0, 0), (1, 0), (1, 1). Its
    centroid (uniform case) is at (2/3, 1/3) ≈ (0.667, 0.333).

  • The density ρ(x, y) = 1 + x increases with x, so the mass is heavier on
    the right side. The center of mass should shift right of the centroid.

  • The computed center of mass (0.7, 0.35) is indeed shifted right of
    (0.667, 0.333) the x-coordinate moved from 2/3 ≈ 0.667 to 7/10 = 0.7,
    a rightward shift of about 0.033.

  • The y-coordinate also shifted slightly upward (0.35 vs 0.333). The
    density 1 + x is higher at the right of the triangle, where y is also
    larger (since the triangle extends up to y = x). So the mass shifts
    toward the "upper-right corner" of the triangle.

  • This example illustrates the non-uniform case a density function
    multiplying every integrand, giving a richer computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE PROBLEM-SOLVING STRATEGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every center-of-mass problem follows the same procedure:

  Step 1 Sketch the region.
    Identify the boundaries and the shape. Sketching reveals symmetries and
    suggests the easiest slicing direction.

  Step 2 Find the limits.
    If the boundaries are given as equations, find their intersection points
    to determine the integration limits.

  Step 3 Determine the density.
    If the problem assumes uniform density, use the centroid formulas
    (area + first moments of area). If density is given as ρ(x, y),
    incorporate it into every integral.

  Step 4 Choose the slicing direction.
    Vertical slices if the region is best described as "between two functions
    of x." Horizontal slices if the region is best described as "between two
    functions of y." Choose whichever makes the integrals simpler.

  Step 5 Check symmetry.
    If symmetric about the y-axis, x̄ = 0. If symmetric about the x-axis,
    ȳ = 0. If symmetric about both, (x̄, ȳ) = (0, 0). Use symmetry to
    skip integrals.

  Step 6 Compute the area (or mass).
    For uniform: A = ∫ₐᵇ [g(x) − f(x)] dx (or horizontal equivalent).
    For non-uniform: m = ∬_R ρ(x, y) dA.

  Step 7 Compute the moments.
    For uniform: M_y = ∫ₐᵇ x [g(x) − f(x)] dx, M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx.
    For non-uniform: multiply each integrand by ρ(x, y) before integrating
    (typically requiring iterated integrals).

  Step 8 Compute the coordinates.

    x̄ = M_y / A (or M_y / m for non-uniform),
    ȳ = M_x / A (or M_x / m for non-uniform).

  Step 9 Sanity check.
    The centroid/center of mass should lie within the region (or at least
    in its convex hull). If the region is symmetric, the answer must respect
    that symmetry. If the density is concentrated in one area, the center of
    mass should be shifted toward that area.

The strategy is: sketch → limits → density → slicing → symmetry → area →
moments → coordinates → check.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing the two moments.
    M_y measures the moment about the *y-axis* it uses the horizontal
    distance x, and it produces x̄. M_x measures the moment about the
    *x-axis* it uses the vertical distance y, and it produces ȳ.

    The notation is confusing: M_y uses x, and M_x uses y. Remember:
      M_y = ∬ x ρ dA   (x is the distance to the y-axis)
      M_x = ∬ y ρ dA   (y is the distance to the x-axis)

  Mistake 2: Confusing x̄ = M_y/m with x̄ = M_x/m.
    x̄ uses M_y (the moment about y); ȳ uses M_x (the moment about x). Because
    M_y uses x, M_y determines x̄. Reversing this produces wrong answers.

  Mistake 3: Forgetting the (1/2) in the M_x formula.
    M_x = (1/2) ∫ [g(x)² − f(x)²] dx. Dropping the 1/2 gives double the
    correct moment, doubling ȳ.

  Mistake 4: Using g(x) − f(x) instead of g² − f² in the M_x formula.
    The M_x formula requires the difference of squares, not the difference.
    Using g − f gives the *area*, not the moment about the x-axis.

  Mistake 5: Using x̄ = M_x / A instead of x̄ = M_y / A.
    Again, the notation is confusing. x̄ comes from M_y, not M_x. The mnemonic:
    x̄ = "horizontal position" comes from "horizontal moment" (about the y-axis).

  Mistake 6: Forgetting to square g and f in M_x (or else, missing the outer (1/2)).
    The full formula is (1/2)∫(g² − f²). Both the squares and the 1/2 are
    necessary.

  Mistake 7: Mixing density into the area.
    For uniform density, the area A (not the mass) is the denominator.
    For non-uniform density, the mass m (not the area) is the denominator.
    Using the wrong denominator gives a wrong answer with wrong units.

  Mistake 8: Not accounting for the density in the moments.
    If density is non-uniform, every integrand must include ρ(x, y). Skipping
    it gives the centroid, not the center of mass.

  Mistake 9: Using vertical slices when the region is easier with horizontal
              (or vice versa).
    The integral must cover the region exactly. If the region is better
    described as "between two functions of y," horizontal slices produce
    simpler integrals. Choosing the wrong direction can produce incorrect
    limits or wrong boundaries.

  Mistake 10: Getting the upper and lower boundaries mixed up.
    The upper boundary is the one with the higher y-value; the lower is the
    one with the lower y-value. Reversing them gives negative area and
    nonsensical coordinates.

  Mistake 11: Ignoring symmetry and doing unnecessary work.
    If the region is symmetric about an axis, one coordinate is immediately
    known. Ignoring this wastes time and increases the chance of arithmetic
    errors.

  Mistake 12: Assuming the centroid is at the "midpoint" of the boundaries.
    The centroid is not simply the average of the boundary values it
    depends on the whole distribution of area. Only for specific shapes
    (rectangles, circles, certain triangles) is there a simple geometric
    shortcut.

  Mistake 13: Reporting the wrong units.
    x̄ and ȳ have units of length (the same as the coordinates). The moments
    have units of (mass × length) for non-uniform, or (length × length²) =
    length³ for uniform (first moment of area). Do not report the moments as
    coordinates.

  Mistake 14: Forgetting that (x̄, ȳ) is a point in the plane, not in the
              region necessarily.
    For convex regions, the centroid is inside the region. For non-convex
    regions, the centroid can be outside. (Example: an annular region with
    a large hole its centroid is at the centre of the ring, which is in
    the hole.)

  Mistake 15: Using symmetry when the density is non-uniform and asymmetric.
    Symmetry of the shape does not imply symmetry of the center of mass if
    the density is asymmetric. If ρ(x, y) = 1 + x on a symmetric region,
    x̄ ≠ 0 even if the region is symmetric about the y-axis. Symmetry
    shortcuts apply only when the density is also symmetric.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GENERAL DENSITY (2D)
    m   = ∬_R ρ(x, y) dA
    M_y = ∬_R x ρ(x, y) dA
    M_x = ∬_R y ρ(x, y) dA
    x̄ = M_y / m,   ȳ = M_x / m.

  UNIFORM DENSITY (CENTROID)
    A   = ∬_R dA
    M_y = ∬_R x dA
    M_x = ∬_R y dA
    x̄ = M_y / A,   ȳ = M_x / A.

  VERTICAL SLICES (region between y = f(x) and y = g(x), a ≤ x ≤ b)
    A   = ∫ₐᵇ [g(x) − f(x)] dx
    M_y = ∫ₐᵇ x [g(x) − f(x)] dx
    M_x = (1/2) ∫ₐᵇ [g(x)² − f(x)²] dx
    x̄ = M_y / A,   ȳ = M_x / A.

  HORIZONTAL SLICES (region between x = f(y) and x = g(y), c ≤ y ≤ d)
    A   = ∫_c^d [g(y) − f(y)] dy
    M_x = ∫_c^d y [g(y) − f(y)] dy
    M_y = (1/2) ∫_c^d [g(y)² − f(y)²] dy
    x̄ = M_y / A,   ȳ = M_x / A.

  SYMMETRY SHORTCUTS (uniform density)
    Symmetric about y-axis: x̄ = 0.
    Symmetric about x-axis: ȳ = 0.
    Symmetric about both:   (x̄, ȳ) = (0, 0).
    Symmetric about x = h:  x̄ = h.
    Symmetric about y = k:  ȳ = k.

  CENTROID VS. CENTER OF MASS
    Centroid: uniform density only, depends on geometry.
    Center of mass: general density, depends on geometry + density.
    For uniform density, they coincide.

  ROD (1D) VS. PLANE REGION (2D)
    Rod: x̄ = (∫x ρ(x) dx) / (∫ρ(x) dx). One coordinate.
    Plane: (x̄, ȳ) = (M_y/m, M_x/m). Two coordinates.
    Structure is the same weighted-average principle.

  NOTATION WARNING
    M_y uses x (distance to y-axis) → produces x̄.
    M_x uses y (distance to x-axis) → produces ȳ.
    The subscript on M indicates which axis the moment is about, not which
    coordinate appears in the integrand.

  DERIVATION OF M_x FORMULA
    Average y of the vertical slice: (f + g)/2.
    Height of slice: g − f.
    Moment of slice: ((f + g)/2)(g − f) = (1/2)(g² − f²).
    Integrate over [a, b]: M_x = (1/2) ∫ (g² − f²) dx.

  PROBLEM-SOLVING STEPS
    1. Sketch region.
    2. Find intersection points (limits).
    3. Determine density (uniform or not).
    4. Choose slicing direction.
    5. Check symmetry (skip integrals if possible).
    6. Compute area (or mass).
    7. Compute M_y and M_x.
    8. Compute x̄ and ȳ.
    9. Sanity-check the result.

  COMMON APPLICATIONS
    Physics: equilibrium, rotation, stability.
    Engineering: design of plates, beams, floating bodies.
    Geometry: centroid of curved regions.
    Statistics: expected values of bivariate distributions.

  WORKED EXAMPLES (summary)
    y = x vs. y = x² on [0, 1]: centroid (1/2, 2/5).
    y = √x on [0, 4]: centroid (12/5, 3/4).
    y = x² on [0, 1]: centroid (3/4, 3/10).
    y = x² vs. y = 1 on [−1, 1] (symmetric): centroid (0, 3/5).
    Rectangle [0, 2] × [0, 1] with ρ(x, y) = x: centroid (1, 1/2),
    center of mass (4/3, 1/2).
    Triangle 0 ≤ y ≤ x ≤ 1 with ρ = 1 + x: center of mass (7/10, 7/20).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The center of mass of a plane region is the point at which the region
  would balance. It is the mass-weighted average of position: x̄ = M_y/m,
  ȳ = M_x/m, where the moments M_y and M_x measure how the mass is
  distributed relative to the y-axis and x-axis respectively.

The five operational truths:

  1. Center of mass = weighted average of position.
       The formula x̄ = M_y/m is a mass-weighted average: sum of (position ×
       mass) divided by total mass. The same idea as the one-dimensional
       rod, extended to two coordinates. The moments are the numerators;
       the mass (or area) is the denominator.

  2. Uniform density reduces to geometry.
       When ρ is constant, it cancels: the center of mass becomes the
       centroid, determined by shape alone. This is why textbook problems
       assume uniform density the integrals become purely geometric
       (area and first moments of area).

  3. The moment formulas encode the geometry.
       For a region between y = f(x) and y = g(x):
         Area uses the height g − f.
         M_y uses x times the height.
         M_x uses (1/2)(g² − f²) the average height times the height difference.
       Each formula captures a different aspect: area is the size, M_y is the
       horizontal distribution, M_x is the vertical distribution.

  4. Symmetry is a shortcut.
       If the region (and density) is symmetric about the y-axis, x̄ = 0;
       about the x-axis, ȳ = 0; about both, (x̄, ȳ) = (0, 0). Symmetry is
       a consequence of the moments cancelling mass on one side balances
       mass on the other.

  5. The slicing direction is a choice.
       Vertical slices work when the region is described by functions of x;
       horizontal slices work when described by functions of y. The formulas
       are structurally identical (with x and y swapped). Choose the direction
       that gives simpler integrals the answer is the same either way.

The connection to the rest of calculus:

  The center of mass of a plane region brings together:

    • Definite integrals: each moment and the area are single integrals
      (for the vertical-slice method) or iterated integrals (for the general
      double-integral formulation).

    • Area between curves: the area computation is exactly the integral
      from that topic. The moment integrals extend it by multiplying the
      area element by x or y.

    • Applications of integration: the center of mass is one of the classic
      applications the same techniques that compute volumes, work,
      arc length, and surface area also apply here.

    • Multivariable calculus: the double-integral formulation m = ∬ρ dA is
      a preview of integration in two dimensions, which generalises further
      to line integrals, surface integrals, and triple integrals.

    • Mechanics: the center of mass is where Newton's laws apply to extended
      bodies. The equations of motion of a rigid body use the center of
      mass as the point at which the total force acts.

  The single most important formula:
    x̄ = M_y/m,  ȳ = M_x/m,
    where M_y = ∫ x ρ dA and M_x = ∫ y ρ dA.

  The single most important idea:
    The center of mass is a *weighted average*. Every mass element dm
    contributes its position (x, y) weighted by dm. Integrate over the
    region, divide by total mass, and you have the balance point. For
    uniform density, the "weight" is area, so the balance point is purely
    geometric. For non-uniform density, the "weight" is mass, and the
    balance point shifts toward the denser regions.
  `,
  examples: [
    "Region between y = x and y = x² on [0, 1] (uniform): A = 1/6, M_y = 1/12, M_x = 1/15, centroid (1/2, 2/5)",
    "Region under y = √x on [0, 4] (uniform): A = 16/3, M_y = 64/5, M_x = 4, centroid (12/5, 3/4)",
    "Region under y = x² on [0, 1] (uniform): A = 1/3, M_y = 1/4, M_x = 1/10, centroid (3/4, 3/10)",
    "Region between y = x² and y = 1 on [−1, 1]: symmetric about y-axis → x̄ = 0; A = 4/3, M_x = 4/5, centroid (0, 3/5)",
    "Rectangle [0, 2] × [0, 1] with density ρ = x: centroid (1, 1/2), center of mass (4/3, 1/2) shifted right",
    "Triangle 0 ≤ y ≤ x ≤ 1 with density ρ = 1 + x: m = 5/6, M_y = 7/12, M_x = 7/24, center of mass (7/10, 7/20)",
    "Semicircle above y = 0 of radius R: centroid at (0, 4R/(3π)) by symmetry about y-axis",
    "Quarter disk x ≥ 0, y ≥ 0, x² + y² ≤ R²: centroid at (4R/(3π), 4R/(3π))",
    "General mass: m = ∬_R ρ(x, y) dA",
    "Moment about y-axis (M_y): ∬_R x ρ(x, y) dA uses x, produces x̄",
    "Moment about x-axis (M_x): ∬_R y ρ(x, y) dA uses y, produces ȳ",
    "Center of mass: (x̄, ȳ) = (M_y/m, M_x/m)",
    "Vertical slice formulas: A = ∫[g−f] dx, M_y = ∫x[g−f] dx, M_x = (1/2)∫[g²−f²] dx",
    "Horizontal slice formulas: A = ∫[g−f] dy, M_x = ∫y[g−f] dy, M_y = (1/2)∫[g²−f²] dy",
    "Symmetry about y-axis → x̄ = 0 (M_y = 0 by symmetry)",
    "Symmetry about x-axis → ȳ = 0 (M_x = 0 by symmetry)",
    "Symmetry about both → (x̄, ȳ) = (0, 0)",
    "Centroid vs. center of mass: centroid = uniform density (geometric); center of mass = general density (physical)",
    "For uniform density, centroid = center of mass",
    "Derivation of M_x formula: (average y) × (height) = ((f+g)/2)(g−f) = (1/2)(g²−f²)",
    "Rod vs. plane region: rod has one coordinate x̄ = (∫xρ dx)/(∫ρ dx); plane has two coordinates (x̄, ȳ)",
    "Application to physics: center of mass is where the total force acts on a rigid body",
    "Application to engineering: design of plates, stability of floating bodies",
    "Common error: M_y uses x (not y) and produces x̄; M_x uses y (not x) and produces ȳ",
    "Common error: forgetting the (1/2) in M_x = (1/2)∫[g²−f²] dx gives double the correct moment",
    "Common error: using (g − f) instead of (g² − f²) in M_x this gives the area, not the moment",
    "Common error: forgetting density in non-uniform case reduces to centroid, not center of mass",
    "Common error: ignoring symmetry when possible wastes computation time",
    "Common error: assuming symmetry of shape implies symmetry of mass distribution when density is asymmetric",
    "Common error: choosing the wrong slicing direction vertical vs. horizontal affects the complexity of the integrals, not the answer",
  ],
};

export default topic;