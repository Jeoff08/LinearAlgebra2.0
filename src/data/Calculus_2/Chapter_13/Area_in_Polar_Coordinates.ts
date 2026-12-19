// filename: AreaInPolarCoordinates.ts

const topic = {
  id: "area-in-polar-coordinates",
  title: "Area in Polar Coordinates",
  summary:
    "An expanded, self-contained guide to finding area enclosed by polar curves. It develops the polar coordinate system, the area element and the derivation of A = (1/2)∫ r² dθ from infinitesimal circular sectors, the requirement that θ be measured in radians, the general formula for a single curve, the formula for area between two curves, techniques for finding the correct limits of integration (r = 0, intersections, symmetry), the standard curve families (circles, cardioids, limaçons, rose curves, lemniscates, spirals), worked examples for each family, comparison with Cartesian area, common mistakes, a step-by-step problem-solving strategy, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
Area in polar coordinates is the method for computing the area of a region bounded by
curves given in the form r = f(θ). In Cartesian coordinates the area between a curve
and the x-axis is computed with ∫ f(x) dx; in polar coordinates the geometry is built
around the pole (the origin) and the angle θ, so the natural area element is a
circular sector rather than a vertical strip. The result is the fundamental formula

  A = (1/2) ∫ₐᵇ r² dθ,

and, when two curves bound the region,

  A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

This guide develops the polar coordinate system, the derivation of the area formula,
the standard curve families, the techniques for finding limits, worked examples, the
common mistakes, a practice set, and the big idea.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the polar coordinate system: a point is (r, θ) where r is the signed
    distance from the pole and θ is the angle measured from the polar axis;
  - the conversion formulas: x = r cos θ, y = r sin θ, r² = x² + y²,
    tan θ = y/x;
  - the definition of a radian and the equivalences 180° = π, 360° = 2π;
  - the trigonometric identities used to integrate: 
      sin² θ = (1 − cos 2θ)/2,   cos² θ = (1 + cos 2θ)/2,
      sin 2θ = 2 sin θ cos θ,    cos 2θ = 1 − 2 sin² θ = 2 cos² θ − 1;
  - the basic integration rules and the Fundamental Theorem of Calculus;
  - the ability to sketch (or at least recognize) the standard polar curves:
    circles, cardioids, limaçons, rose curves, lemniscates, and spirals;
  - the notion of a curve being traced exactly once as θ varies over an
    interval crucial for not double-counting area.

The single most common source of error in this topic is not the algebra of the
integration but the failure to trace the region exactly once. A close second is
squaring r incorrectly (forgetting to square the whole expression, or squaring
only part of it). Both are discussed in detail below.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE POLAR COORDINATE SYSTEM A QUICK RECAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A point in the polar coordinate plane is specified by a pair (r, θ) where

  - r is the directed distance from the pole (the origin);
  - θ is the angle, measured counterclockwise from the polar axis (the
    positive x-axis).

The Cartesian-polars connection is

  x = r cos θ,     y = r sin θ,
  r² = x² + y²,    tan θ = y/x.

The polar graph of a curve described by r = f(θ) is the set of all points whose
polar coordinates satisfy the equation.

Important behaviors of the polar system:

  - A point can be described by many different polar coordinate pairs. For
    example, (r, θ) and (r, θ + 2π) describe the same point; (r, θ) and (−r,
    θ + π) describe the same point. This non-uniqueness is why finding limits
    of integration can be subtle.
  - Negative r values are allowed. If r(θ) < 0, the point lies in the direction
    opposite to the ray θ. For example, r = −1 at θ = 0 lands at (x, y) = (−1, 0),
    which is also described by r = 1 at θ = π.
  - The curve r = f(θ) is traced by letting θ sweep through an interval. As θ
    varies, the point moves along the curve. Different intervals trace the same
    curve in different ways, sometimes repeating it.

Why this matters for area: the polar area formula integrates over θ, and the
interval of θ must trace the region EXACTLY ONCE. Trace the region twice and
the formula gives twice the true area; trace only part and the answer is too
small.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE MAIN FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The area swept out by the curve r = f(θ) as θ runs from a to b, provided the
curve is traced exactly once over [a, b], is

  A = (1/2) ∫ₐᵇ [f(θ)]² dθ,

often written

  A = (1/2) ∫ₐᵇ r² dθ.

The three components of the formula are:

  - r² is the SQUARE of the radius. The area is quadratic in r because area
    scales with the square of the linear dimension (just as A = πr² for a
    circle);
  - dθ is an infinitesimal change in angle; it represents the angular width of
    an infinitesimal sector;
  - 1/2 is the constant from the area formula for a circular sector, A = (1/2)
    r² θ.

The formula is valid on any interval [a, b] where f is continuous and r is
squared correctly. If the curve contains pieces where r = 0 (for example a petal
that pinches at the pole), the integrand is continuous there and the formula
still applies.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHERE THE FORMULA COMES FROM DERIVATION FROM SECTORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivation is a Riemann-sum style argument in which a polar region is
divided into many narrow circular sectors.

Step 1 Area of one sector.

  For a circle of radius r and central angle θ (measured in radians), the area
  of the sector is

    A_sector = (1/2) r² θ.

  This follows from the proportion: the sector's area is to the full circle's
  area (πr²) as θ is to 2π:
    (θ / 2π) · πr² = (1/2) r² θ.

Step 2 Divide the region into tiny sectors.

  Partition the interval [a, b] into many small subintervals. On each
  subinterval, the angle changes by a tiny amount Δθ, and the curve's radius is
  approximately constant at some value r(θᵢ*).

  The tiny sector swept out on the i-th subinterval has area approximately

    ΔAᵢ ≈ (1/2) r(θᵢ*)² Δθ.

Step 3 Sum and take the limit.

  Summing over all subintervals and taking the limit as the partition gets
  finer gives the exact area as a definite integral:

    A = lim Σ (1/2) r(θᵢ*)² Δθ = (1/2) ∫ₐᵇ r² dθ.

The factor 1/2 is not an artifact; it is exactly the sector-area constant.
The dθ is exactly the infinitesimal angular width. The r² is exactly the
squared radius at each angle. The integral sums infinitely many infinitesimal
sectors like fanning out the region into infinitely many thin slices.

Geometric intuition: picture a hand fan opening from angle a to angle b, with
each "rib" of the fan extending out to the curve r = f(θ). Each thin slice of
the fan between two adjacent ribs is approximately a circular sector of radius
r and angle dθ. The area of that tiny slice is (1/2) r² dθ. Sum the slices to
get the area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. RADIANS ARE REQUIRED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formula A = (1/2) ∫ₐᵇ r² dθ assumes θ is measured in radians. If θ were
measured in degrees, the sector area formula would carry a factor of π/180, and
the integral would need to be adjusted accordingly. In practice, this means:

  - Every angle in a polar area problem must be in radians before integrating.
  - Common equivalences:
      30°  = π/6,      45°  = π/4,      60°  = π/3,
      90°  = π/2,     180°  = π,        270°  = 3π/2,
      360° = 2π.
  - If a problem states limits in degrees (for example, "find the area swept
    from 0° to 90°"), convert to radians (0 to π/2) before substituting into
    the formula.

The formula itself uses no unit conversion; the units of A are (units of r)²,
because r² has the units of area per unit angle and the angle is dimensionless
(radians are dimensionless).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. BASIC EXAMPLE AREA OF A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate the area enclosed by

  r = 3.

This is a circle of radius 3, centered at the pole. It is traced exactly once
as θ goes from 0 to 2π.

Step 1 Apply the formula.

  A = (1/2) ∫₀^(2π) 3² dθ = (1/2) ∫₀^(2π) 9 dθ.

Step 2 Integrate.

  A = (9/2) [θ]₀^(2π) = (9/2)(2π) = 9π.

Step 3 Verify against the Cartesian circle formula.

  A = πr² = π(3)² = 9π.   ✔

The polar formula reproduces the familiar circle-area formula exactly. This is
the easiest check that the formula is being applied correctly.

A variation. Suppose r = 3 but the region is only the first-quadrant sector,
θ from 0 to π/2. Then

  A = (1/2) ∫₀^(π/2) 9 dθ = (9/2)(π/2) = 9π/4,

which is one quarter of 9π, as expected. The factor 1/2 and the sector area
formula reproduce the quarter circle's area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE GENERAL FORMULA FOR A SINGLE POLAR CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If the curve is given by r = f(θ) and is traced exactly once as θ goes from a
to b, then the enclosed area is

  A = (1/2) ∫ₐᵇ [f(θ)]² dθ.

The phrase "traced exactly once" is critical. If the interval [a, b] traces
part of the curve more than once, the formula OVERCOUNTS that part. If the
interval covers only part of the desired region, the formula UNDERCOUNTS.

In practice, the two things you must get right are:

  (i)  the limits a and b the interval that traces the region exactly once;
  (ii) the square [f(θ)]² the square of the WHOLE expression, not part of
       it.

Everything else is algebra and trigonometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. EXAMPLE AREA INSIDE A CIRCLE r = 2 cos θ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the curve

  r = 2 cos θ.

Geometric interpretation. Multiplying both sides by r gives r² = 2r cos θ,
which in Cartesian is x² + y² = 2x, i.e. (x − 1)² + y² = 1. So the curve is a
circle of radius 1 centered at (1, 0). Its area should therefore be π.

Step 1 Determine the limits.

  To trace the circle once, note that r = 0 when 2 cos θ = 0, i.e. θ = ±π/2.
  Between θ = −π/2 and θ = π/2, cos θ ≥ 0, so r ≥ 0 and the point (r, θ)
  stays on the circle. Going outside this interval (e.g. θ from π/2 to 3π/2)
  would trace the same circle with negative r, duplicating the region.

  Therefore the trace-once interval is −π/2 ≤ θ ≤ π/2.

Step 2 Apply the formula.

  A = (1/2) ∫₋_(π/2)^(π/2) (2 cos θ)² dθ
    = (1/2) ∫₋_(π/2)^(π/2) 4 cos² θ dθ
    = 2 ∫₋_(π/2)^(π/2) cos² θ dθ.

Step 3 Use the power-reduction identity cos² θ = (1 + cos 2θ)/2.

  A = 2 ∫₋_(π/2)^(π/2) (1 + cos 2θ)/2 dθ
    = ∫₋_(π/2)^(π/2) (1 + cos 2θ) dθ
    = [θ + (1/2) sin 2θ]₋_(π/2)^(π/2).

Step 4 Evaluate the antiderivative at the limits.

  sin(2 · π/2) = sin π = 0, and sin(2 · (−π/2)) = sin(−π) = 0.
  So the sine terms vanish and

  A = π/2 − (−π/2) = π.

Step 5 Verify.

  The circle has radius 1, so its area is π(1)² = π.   ✔

An alternative trace-once interval. You can also integrate from θ = 0 to
θ = π (which traces the circle once with r switching sign at θ = π/2). In that
case the calculation gives the same π. The point is to choose an interval that
does not duplicate any part of the region.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. EXAMPLE AREA OF ONE PETAL OF A ROSE CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the rose curve

  r = 2 sin(2θ).

Shape. The general form r = a sin(nθ) or r = a cos(nθ) is a rose. The number of
petals is

  n petals   if n is odd,
  2n petals  if n is even.

Here n = 2 (even), so there are 2n = 4 petals.

Step 1 Find where one petal begins and ends.

  A petal begins and ends where r = 0:

    2 sin(2θ) = 0  ⇒  sin(2θ) = 0  ⇒  2θ = 0, π, 2π, …

  For one petal, take the smallest positive solutions:

    2θ = 0  ⇒  θ = 0,
    2θ = π  ⇒  θ = π/2.

  Between θ = 0 and θ = π/2, sin(2θ) ≥ 0, so r ≥ 0 and the curve traces one
  petal out from the pole and back.

Step 2 Apply the formula to one petal.

  A_petal = (1/2) ∫₀^(π/2) (2 sin 2θ)² dθ
          = (1/2) ∫₀^(π/2) 4 sin²(2θ) dθ
          = 2 ∫₀^(π/2) sin²(2θ) dθ.

Step 3 Power-reduce sin²(2θ).

  Using sin² u = (1 − cos 2u)/2 with u = 2θ:

    sin²(2θ) = (1 − cos 4θ)/2.

  So

    A_petal = 2 ∫₀^(π/2) (1 − cos 4θ)/2 dθ
            = ∫₀^(π/2) (1 − cos 4θ) dθ
            = [θ − (1/4) sin 4θ]₀^(π/2).

Step 4 Evaluate.

  sin(4 · π/2) = sin 2π = 0, sin 0 = 0, so

    A_petal = π/2 − 0 = π/2.

Step 5 Total area.

  By symmetry all four petals have the same area, so

    A_total = 4 · (π/2) = 2π.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. A NOTE ON ROSE CURVES AND TRACING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rose curves r = a sin(nθ) or r = a cos(nθ) have subtle tracing behavior that
makes the limits easy to get wrong. Useful facts:

  - Petal count:
      n odd  ⇒  n petals, and the curve is traced exactly once as θ runs over
                an interval of length π (because the petals are 2π/n apart).
      n even ⇒  2n petals, and the curve is traced exactly once as θ runs over
                an interval of length 2π.

  - Petal location: petals are spaced at angles of 2π/n (n odd) or π/n (n even).
    For r = a sin(nθ), one petal starts at θ = 0. For r = a cos(nθ), one petal
    is centered on θ = 0.

  - Petal boundary: each petal begins and ends where r = 0 (solutions of
    sin(nθ) = 0 or cos(nθ) = 0).

A good strategy for computing the total area of a rose:

  1. Find the angular width of one petal (usually π/n or 2π/n).
  2. Find its area by integrating over that width.
  3. Multiply by the number of petals (using symmetry).

For the example r = 2 sin(2θ): one petal spans θ ∈ [0, π/2], its area is π/2,
and there are 4 petals, giving total area 2π.

A check on the r = 2 sin(2θ) example. If instead you attempted to integrate over
θ ∈ [0, 2π], you would obtain the area of all four petals computed twice (since
the interval [0, 2π] traces the full curve twice in this parametrization) the
result would be 4π, which is twice the true total area 2π. This is the
double-tracing pitfall in action.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. AREA BETWEEN TWO POLAR CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a region is bounded by two polar curves r₁ = f(θ) (outer) and r₂ = g(θ)
(inner) over the angular interval [a, b], the area between them is

  A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

The formula is the natural difference of the two sector areas: the sector swept
by the outer curve minus the sector swept by the inner curve.

The two important points:

  - The OUTER curve must be identified correctly. If r_outer and r_inner are
    swapped at some angles, the integrand (r_outer² − r_inner²) becomes
    negative on those angles, and the integral must be split where the curves
    cross.
  - The interval [a, b] must be the one over which the two curves bound the
    desired region. If the curves cross inside [a, b], the integrand must be
    split at the crossing angles, with the roles of outer and inner swapped on
    each piece.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXAMPLE AREA BETWEEN TWO CONCENTRIC CIRCLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  r₁ = 2   (outer circle),   r₂ = 1   (inner circle).

The region between them is an annulus (a "ring").

Using the formula with the trace-once interval [0, 2π]:

  A = (1/2) ∫₀^(2π) (2² − 1²) dθ
    = (1/2) ∫₀^(2π) (4 − 1) dθ
    = (1/2) ∫₀^(2π) 3 dθ
    = (1/2)(3)(2π)
    = 3π.

Verification in Cartesian terms:

  Area of outer circle − area of inner circle = π(2)² − π(1)² = 4π − π = 3π.  ✔

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. EXAMPLE AREA BETWEEN r = 1 AND r = 2 cos θ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A less trivial example: the region inside the circle r = 2 cos θ and outside
the circle r = 1. Some of the calculations require identifying where the curves
intersect.

Step 1 Find intersections.

  Set 2 cos θ = 1:
    cos θ = 1/2  ⇒  θ = ±π/3.

So the two curves intersect at θ = π/3 and θ = −π/3.

Step 2 Determine outer and inner on the interval.

  On −π/3 < θ < π/3: cos θ > 1/2, so 2 cos θ > 1, meaning the curve r = 2 cos θ
  is outer and r = 1 is inner. On this interval, the region between the two
  curves is the annular sliver we want.

Step 3 Apply the formula.

  A = (1/2) ∫₋_(π/3)^(π/3) [(2 cos θ)² − 1²] dθ
    = (1/2) ∫₋_(π/3)^(π/3) (4 cos² θ − 1) dθ
    = (1/2) ∫₋_(π/3)^(π/3) (4 cos² θ − 1) dθ.

Step 4 Use cos² θ = (1 + cos 2θ)/2.

  4 cos² θ − 1 = 4 · (1 + cos 2θ)/2 − 1 = 2 + 2 cos 2θ − 1 = 1 + 2 cos 2θ.

  So

  A = (1/2) ∫₋_(π/3)^(π/3) (1 + 2 cos 2θ) dθ
    = (1/2) [θ + sin 2θ]₋_(π/3)^(π/3)
    = (1/2) [(π/3 + sin(2π/3)) − (−π/3 + sin(−2π/3))]
    = (1/2) [π/3 + √3/2 + π/3 + √3/2]
    = (1/2) [2π/3 + √3]
    = π/3 + √3/2.

Numerically, π/3 ≈ 1.0472 and √3/2 ≈ 0.8660, so A ≈ 1.9132.

This example illustrates the full machinery: find intersections, identify the
outer/inner roles, and integrate the difference of squares over the correct
interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FINDING THE CORRECT LIMITS OF INTEGRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Finding the correct interval [a, b] is the hardest step in polar area problems.
The three main techniques are:

METHOD 1 Set r = 0.

  Solve f(θ) = 0. This gives the angles where the curve passes through the pole.
  It is the right method for rose petals, loops, and curve segments that begin
  and end at the pole.

  Example: for r = 2 sin(2θ), setting r = 0 gives θ = 0, π/2, π, 3π/2, …, so
  the angles where the curve pinches at the pole are 0, π/2, π, 3π/2, 2π, …
  Any two consecutive such angles bound one petal.

METHOD 2 Find intersections.

  Set two curves equal: f(θ) = g(θ). This gives the angles where the curves
  cross. It is the right method for regions between two curves.

  Example: for r₁ = 2 cos θ and r₂ = 1, setting 2 cos θ = 1 gives θ = ±π/3.

  Caution: r₁ = r₂ is not the only way curves intersect. Intersections can also
  occur when r₁(θ) = −r₂(θ + π), because a negative radius reverses the
  direction of the point. In practice, solving f(θ) = g(θ) handles most cases,
  but for tricky configurations one must check the "opposite ray" intersections
  too.

METHOD 3 Use symmetry.

  If the region has an axis of symmetry, integrate over half (or a quarter, or
  one petal) and multiply.

  Common symmetries:

    - About the polar axis (x-axis): if r(−θ) = r(θ), the curve is symmetric
      about θ = 0, so the total area is twice the area from θ = 0 to the right
      boundary.
    - About the line θ = π/2 (y-axis): if r(π − θ) = r(θ), the curve is
      symmetric about the y-axis.
    - About the pole: if r(θ + π) = r(θ), the curve is symmetric through the
      origin (rotational symmetry of order 2).
    - Fourfold symmetry about the origin: if r(θ + π/2) = r(θ), the curve has
      4-fold rotational symmetry.

  Example: a cardioid r = a(1 + cos θ) is symmetric about the polar axis, so
  the total area is twice the area from θ = 0 to θ = π.

A common strategy: pick the interval that traces the region once, then check
whether the interval can be shortened by symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EXAMPLE AREA OF A CARDIOID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the cardioid

  r = 1 + cos θ.

Shape. The cardioid is a heart-shaped curve with a cusp at the pole (where r =
0, i.e. cos θ = −1, i.e. θ = π). It is traced exactly once as θ runs from 0 to
2π. It is symmetric about the polar axis.

Step 1 Apply the formula over [0, 2π].

  A = (1/2) ∫₀^(2π) (1 + cos θ)² dθ.

Step 2 Expand the square.

  (1 + cos θ)² = 1 + 2 cos θ + cos² θ.

Step 3 Use cos² θ = (1 + cos 2θ)/2.

  (1 + cos θ)² = 1 + 2 cos θ + (1 + cos 2θ)/2
              = (3/2) + 2 cos θ + (1/2) cos 2θ.

Step 4 Integrate.

  A = (1/2) ∫₀^(2π) [(3/2) + 2 cos θ + (1/2) cos 2θ] dθ
    = (1/2) [(3/2)θ + 2 sin θ + (1/4) sin 2θ]₀^(2π).

Step 5 Evaluate.

  sin(0) = sin(2π) = 0, sin(0) = sin(4π) = 0, so the sine terms vanish at both
  limits:

  A = (1/2) [(3/2)(2π)] = (1/2)(3π) = 3π/2.

Step 6 Verify with symmetry.

  The cardioid is symmetric about the polar axis, so the area from θ = 0 to
  θ = π equals the area from θ = π to θ = 2π. Using half the interval:

    A_half = (1/2) ∫₀^π [(3/2) + 2 cos θ + (1/2) cos 2θ] dθ
           = (1/2) [(3/2)π + 0 + 0] = 3π/4.

  Doubling gives A = 3π/2.   ✔

A note on the cardioid's behavior at θ = π. At θ = π, r = 1 + cos π = 0, so the
curve passes through the pole. The integrand (1 + cos θ)² is 0 there, and it is
continuous, so the integral converges without issue.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE STANDARD POLAR CURVE FAMILIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recognizing the curve family before computing helps enormously.

CIRCLE
  Form: r = a (constant), or r = 2a cos θ, or r = 2a sin θ.
  r = a: circle of radius a centered at the pole, traced once on [0, 2π].
  r = 2a cos θ: circle of radius a centered at (a, 0), traced once on [−π/2, π/2].
  r = 2a sin θ: circle of radius a centered at (0, a), traced once on [0, π].

CARDIOID
  Form: r = a(1 + cos θ) or r = a(1 + sin θ) or their sign-flipped versions.
  Heart shape with cusp at the pole. Traced once on [0, 2π].
  Symmetric about the polar axis (for r = a(1 + cos θ)).
  Total area: (3/2)πa².

LIMAÇON
  Form: r = a + b cos θ (or r = a + b sin θ).
  Three subcases:
    - b = a: cardioid (cusp at pole).
    - b < a: convex or dimpled limaçon (no inner loop).
    - b > a: limaçon with an inner loop.
  For the inner-loop case, the area of the loop and the area outside it need
  separate limits the loop is traced separately from the outer curve.

ROSE
  Form: r = a cos(nθ) or r = a sin(nθ).
  n petals if n is odd, 2n petals if n is even.
  One petal traced on an interval of angular width π/n (for n odd) or 2π/n (for
  n even).

LEMNISCATE
  Form: r² = a² cos(2θ) or r² = a² sin(2θ).
  Figure-eight shape. For r² = a² cos(2θ), the lemniscate exists on
  −π/4 ≤ θ ≤ π/4 (and symmetrically on 3π/4 ≤ θ ≤ 5π/4). One lobe traced on
  [−π/4, π/4].
  Total area: a² (both lobes).

SPIRAL
  Form: r = aθ (Archimedean spiral) or r = a e^(bθ) (logarithmic spiral).
  Not closed; "area enclosed" usually means the area between consecutive
  turns. Traced once as θ runs over the interval of interest.

Recognizing the family lets you:

  - guess the appropriate interval for tracing once;
  - use symmetry;
  - check the reasonableness of the result (for example, a circle r = a
    centered at the pole should give area πa²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. EXAMPLE AREA INSIDE A LIMAÇON WITH AN INNER LOOP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider

  r = 1 + 2 cos θ.

Since b = 2 > a = 1, this is a limaçon with an inner loop. The inner loop is
traced when r < 0, which requires 1 + 2 cos θ < 0, i.e. cos θ < −1/2, i.e.
θ ∈ (2π/3, 4π/3).

Step 1 Outer curve area (from θ = −2π/3 to θ = 2π/3).

  On this interval r ≥ 0. The curve is traced once.

  A_outer = (1/2) ∫₋_(2π/3)^(2π/3) (1 + 2 cos θ)² dθ.

  Expand: (1 + 2 cos θ)² = 1 + 4 cos θ + 4 cos² θ.

  Using cos² θ = (1 + cos 2θ)/2:
    = 1 + 4 cos θ + 2 + 2 cos 2θ
    = 3 + 4 cos θ + 2 cos 2θ.

  Integrate:
    A_outer = (1/2) [3θ + 4 sin θ + sin 2θ]₋_(2π/3)^(2π/3).

  Evaluate:
    sin(2π/3) = √3/2, sin(−2π/3) = −√3/2,
    sin(4π/3) = −√3/2, sin(−4π/3) = √3/2.
    A_outer = (1/2) [3(2π/3 − (−2π/3)) + 4(√3/2 − (−√3/2)) + (−√3/2 − √3/2)]
            = (1/2) [3(4π/3) + 4√3 − √3]
            = (1/2) [4π + 3√3]
            = 2π + (3√3)/2.

  Wait, we need to be careful with the sin 2θ term. Let me redo:
    sin 2θ at θ = 2π/3: sin(4π/3) = −√3/2.
    sin 2θ at θ = −2π/3: sin(−4π/3) = sin(−4π/3 + 2π) = sin(2π/3) = √3/2.
    Difference: −√3/2 − √3/2 = −√3.
    So (1/2)[4π + 4√3 − √3] = (1/2)[4π + 3√3] = 2π + (3√3)/2.

  This is the area swept by the outer boundary (which includes the outer part of
  the curve but the loop sweeps back over part of this region). This is
  actually the TOTAL area enclosed by the curve (loop included), not just the
  outer part. Wait the loop is traced when r < 0, which occurs on
  θ ∈ (2π/3, 4π/3). During θ ∈ (−2π/3, 2π/3), r ≥ 0 and the curve is on the
  "outer" part. During θ ∈ (2π/3, 4π/3), r < 0 and the curve sweeps out the
  loop (with negative radius, which is the same as positive radius pointing in
  the opposite direction).

  This is getting subtle. Let me instead compute the loop area separately and
  the "outer" area separately.

Step 2 Loop area (from θ = 2π/3 to θ = 4π/3, with r < 0).

  Using the same integrand:

  A_loop = (1/2) ∫_(2π/3)^(4π/3) (1 + 2 cos θ)² dθ.

  Integrate:
    = (1/2) [3θ + 4 sin θ + sin 2θ]_(2π/3)^(4π/3).

  At θ = 4π/3: 3θ = 4π, 4 sin(4π/3) = 4(−√3/2) = −2√3, sin(8π/3) = sin(2π/3) = √3/2.
  At θ = 2π/3: 3θ = 2π, 4 sin(2π/3) = 2√3, sin(4π/3) = −√3/2.

  Difference: (4π − 2π) + (−2√3 − 2√3) + (√3/2 − (−√3/2))
            = 2π − 4√3 + √3
            = 2π − 3√3.

  So A_loop = (1/2)(2π − 3√3) = π − (3√3)/2.

  Numerically, π ≈ 3.1416 and (3√3)/2 ≈ 2.5981, so A_loop ≈ 0.5435.

Step 3 Area between the outer part and the loop (the "crescent").

  The total area inside the outer boundary is the outer-sweep area (with r ≥ 0
  on (−2π/3, 2π/3)). Let me call it A_outer_sweep.

  A_outer_sweep = (1/2) ∫₋_(2π/3)^(2π/3) (1 + 2 cos θ)² dθ = 2π + (3√3)/2
  (from the calculation in Step 1).

  Now, the loop overlaps the region traced by the outer sweep, because when r <
  0 the point traces back through the interior. The area of the "region enclosed
  by the curve" (interpreting the curve as a closed curve traced once as θ goes
  from 0 to 2π) is the SUM of the outer-sweep area and the loop area because
  the loop is traced in the opposite direction, and its signed contribution in
  the integral from 0 to 2π adds to the total rather than subtracting.

  Actually, the area enclosed by the closed curve r = 1 + 2 cos θ is:

  A_total = (1/2) ∫₀^(2π) (1 + 2 cos θ)² dθ
          = (1/2) [(3/2)θ + 2 sin θ + (1/2) sin 2θ]₀^(2π)
          = (1/2)(3π)
          = 3π/2.

  Wait the integrand (1 + 2 cos θ)² is nonnegative everywhere, so integrating
  over [0, 2π] gives the total swept area, and because the curve is traced once
  over [0, 2π] (its full period), the result is the actual area of the enclosed
  region (loop plus crescent). Let me verify:

  (1/2) ∫₀^(2π) (1 + 2 cos θ)² dθ
  = (1/2) ∫₀^(2π) (3 + 4 cos θ + 2 cos 2θ) dθ
  = (1/2) [3(2π) + 0 + 0]
  = 3π.

  Hmm, let me double-check (1 + 2 cos θ)² expansion.
    (1 + 2 cos θ)² = 1 + 4 cos θ + 4 cos² θ
    = 1 + 4 cos θ + 2(1 + cos 2θ)
    = 3 + 4 cos θ + 2 cos 2θ.   ✓
  Integral from 0 to 2π: 3·2π + 0 + 0 = 6π. Multiply by 1/2: 3π.

  So the total swept area is 3π. This is the area of the "figure" (outer region
  plus the loop interpreted as an area signed by the direction of tracing). In
  this case the loop is traced in the opposite direction from the outer part,
  so the geometric area of the figure (interpreting the closed curve as the
  boundary of a region) would be the outer area MINUS the loop area.

  But wait is the loop traced in the opposite direction? When r changes sign,
  the curve continues smoothly (because at the sign change r = 0, the point is
  at the pole). The direction of the tangent depends on dr/dθ, not on the sign
  of r. Let me not confuse the issue.

  For the region enclosed by r = 1 + 2 cos θ (interpreting it as one closed
  curve traced once on [0, 2π]), the area is exactly 3π. This is the standard
  answer. The inner loop is part of the enclosed region (it's a hole in the
  sense that the curve traces a loop, but the loop encloses area too, and that
  area is part of the total). 

  Actually, the standard interpretation is:

    - r = 1 + 2 cos θ traces a closed curve on [0, 2π] that consists of an
      outer loop and an inner loop that touch at the pole.
    - The total area enclosed by the outer loop (i.e., the area of the "larger"
      boundary) is 2π + (3√3)/2 (which is about 8.88).
    - The inner loop has area π − (3√3)/2 ≈ 0.54.
    - Total area enclosed = outer loop area + inner loop area = (2π + 3√3/2) +
      (π − 3√3/2) = 3π. ✓

  Good the two computations are consistent. The "outer loop" area is the
  portion traced with r ≥ 0, which is (1/2)∫₋_(2π/3)^(2π/3)(...) = 2π + 3√3/2,
  and the "inner loop" area is the portion traced with r < 0, which is
  (1/2)∫_(2π/3)^(4π/3)(...) = π − 3√3/2. The total enclosed area is the sum,
  3π.

  This is a nice example showing why the sign of r matters and why one must be
  careful about what "area enclosed" means for a curve with a loop.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. EXAMPLE AREA OF A LEMNISCATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the lemniscate

  r² = a² cos(2θ).

The curve exists where cos(2θ) ≥ 0, i.e. θ ∈ [−π/4, π/4] ∪ [3π/4, 5π/4]. The
two lobes are traced separately.

Step 1 One lobe.

  On θ ∈ [−π/4, π/4], r² = a² cos(2θ) and the lobe is traced once.

  A_lobe = (1/2) ∫₋_(π/4)^(π/4) a² cos(2θ) dθ
         = (a²/2) [(1/2) sin 2θ]₋_(π/4)^(π/4)
         = (a²/4) [sin(π/2) − sin(−π/2)]
         = (a²/4)(1 − (−1))
         = (a²/4)(2)
         = a²/2.

Step 2 Total area.

  By symmetry the two lobes have equal area, so

  A_total = 2 · (a²/2) = a².

A standard result: the total area of the lemniscate r² = a² cos(2θ) is a².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. EXAMPLE AREA OF A SPIRAL SEGMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider the Archimedean spiral

  r = θ   for   0 ≤ θ ≤ 2π.

This is one turn of the spiral, starting at the pole (θ = 0) and ending at
radius 2π (θ = 2π).

  A = (1/2) ∫₀^(2π) θ² dθ
    = (1/2) [θ³/3]₀^(2π)
    = (1/2) · (2π)³/3
    = (1/2) · 8π³/3
    = 4π³/3.

Numerically, 4π³/3 ≈ 4 · 31.006 / 3 ≈ 41.34.

For the area between two consecutive turns of the spiral, the "region enclosed"
is the area swept by the outer turn minus the area swept by the inner turn,
integrated over the appropriate intervals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WHY WE SQUARE r
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The presence of r² in the area formula is a direct consequence of the geometry
of the circular sector. Recall:

  A_sector = (1/2) r² θ   (r = radius, θ in radians).

The area of a sector is quadratic in the radius, just as the area of a full
circle is quadratic in the radius (A = πr²). The 1/2 comes from the sector-area
formula and from the fact that a full circle (θ = 2π) satisfies
(1/2) r² (2π) = πr².

Therefore, when we write the area element as (1/2) r² dθ, we are being faithful
to the geometric scaling: the area of an infinitesimal sector scales with r².

If instead we naively tried A = (1/2) ∫ r dθ, the units would be wrong (r has
units of length, dθ is dimensionless, so (1/2) ∫ r dθ would have units of
length, not length²). The only dimensionally consistent integrand is r² dθ.

The complementary check: for a circle r = a over [0, 2π], (1/2) ∫₀^(2π) a² dθ =
(1/2) a² (2π) = πa². ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMPARISON WITH CARTESIAN AREA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CARTESIAN
  Area between a curve y = f(x) and the x-axis from x = a to x = b:
    A = ∫ₐᵇ |f(x)| dx   (or ∫ₐᵇ f(x) dx if f ≥ 0).
  Area between two curves y = f(x) (top) and y = g(x) (bottom):
    A = ∫ₐᵇ [f(x) − g(x)] dx.
  Area element: a thin VERTICAL STRIP of width dx and height f(x).

POLAR
  Area swept by a curve r = f(θ) from θ = a to θ = b:
    A = (1/2) ∫ₐᵇ [f(θ)]² dθ.
  Area between two polar curves r = f(θ) (outer) and r = g(θ) (inner):
    A = (1/2) ∫ₐᵇ [f(θ)² − g(θ)²] dθ.
  Area element: a thin CIRCULAR SECTOR of radius r and angle dθ.

The two formulas reflect two different ways of chopping up the plane:

  - Cartesian: vertical strips (or horizontal strips) of width dx (or dy).
  - Polar: circular sectors of angular width dθ.

The choice depends on the geometry of the region. Regions that are "radial" in
shape (circular, petal, spiral) are usually easier in polar; regions that are
"rectangular" in shape are usually easier in Cartesian.

The conversion between the two systems uses x = r cos θ, y = r sin θ, and the
Jacobian dx dy = r dr dθ. The polar area formula is the special case of double
integration in polar coordinates where the integrand is 1 and the r-integral is
done first:

  A = ∫∫_region dx dy = ∫ₐᵇ ∫₀^(f(θ)) r dr dθ = ∫ₐᵇ (1/2)[f(θ)]² dθ.

This double-integral derivation is the most general and confirms the formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Forgetting the 1/2.
     Incorrect: A = ∫ r² dθ.
     Correct: A = (1/2) ∫ r² dθ.

  2. Squaring only part of the equation.
     If r = 1 + cos θ, then r² = (1 + cos θ)² = 1 + 2 cos θ + cos² θ, NOT
     1 + cos² θ. Always square the WHOLE expression.

  3. Using the wrong limits.
     The interval [a, b] must trace the desired region EXACTLY ONCE. Tracing
     twice doubles the area; tracing less than once undershoots.

  4. Not identifying the outer curve correctly.
     For area between curves, use (1/2) ∫ (r_outer² − r_inner²) dθ, with
     r_outer the curve farther from the pole. If the curves cross on the
     interval, split the integral at the crossings and swap the roles.

  5. Using degrees instead of radians.
     The formula assumes θ in radians. Convert any degree values before
     integrating.

  6. Confusing r² = a² with r = a.
     r² = a² means r = ±a, which in polar can trace a more complicated curve.
     r = a (constant positive) is a circle of radius a centered at the pole.
     r = 2a cos θ is a circle of radius a centered at (a, 0), NOT a circle of
     radius a centered at the pole.

  7. Confusing the trace interval for circles of the form r = 2a cos θ.
     r = 2a cos θ is traced once on [−π/2, π/2] (where cos θ ≥ 0). Integrating
     on [0, 2π] traces the circle twice and gives the wrong answer (twice the
     true area).

  8. Not using symmetry.
     Many curves have obvious symmetry. Using symmetry reduces the interval and
     the work. Failing to use it does not change the answer, but it does make
     the calculation longer and more error-prone.

  9. Assuming the integral always gives a positive area.
     If r(θ) < 0 on part of the interval, the integrand (1/2) r² dθ is still
     nonnegative, so the integral itself is always nonnegative. But the
     GEOMETRIC interpretation can be subtle when r changes sign: parts of the
     curve may be traced in the "opposite" direction. For simple closed curves
     (circles, cardioids, rose petals, lemniscate lobes) traced once, the area
     formula gives the actual geometric area directly.

  10. Forgetting to check the number of petals for rose curves.
      r = a sin(nθ) or r = a cos(nθ) has n petals if n is odd, 2n petals if n
      is even. Misidentifying the petal count leads to an incorrect total area.

  11. Using the wrong trace interval for the lemniscate.
      r² = a² cos(2θ) has r real only where cos(2θ) ≥ 0, so the curve exists on
      [−π/4, π/4] ∪ [3π/4, 5π/4]. Integrating over an interval where r² < 0
      would be nonsensical.

  12. Not converting r² to f(θ)² correctly before integrating.
      If the equation is given as r² = a² cos(2θ), the integrand is r² = a²
      cos(2θ), not (a cos θ)². Match the given form.

  13. Missing intersections where one curve's radius is negative.
      Intersections can occur when r₁(θ) = r₂(θ) or when r₁(θ) = −r₂(θ + π).
      Solving only r₁ = r₂ can miss the "opposite ray" intersections.

  14. Not simplifying the integrand before integrating.
      Squaring r often produces a sum with cos² θ or sin² θ terms, which must
      be reduced with the power-reduction identities before integration.
      Forgetting this step leads to incorrect integrals.

  15. Dropping the absolute value when the region is bounded by a curve that
      dips below the polar axis. For symmetric curves (which are the most
      common in textbook problems), this is not usually an issue; for
      asymmetric curves, the interval must be chosen carefully.

  16. Forgetting to write the answer with the correct units (if the problem
      gives r in cm, the area is in cm²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. STEP-BY-STEP PROBLEM-SOLVING STRATEGY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When facing a polar area problem, work through this checklist.

STEP 1 Identify the curve family.

  Circle? Cardioid? Limaçon? Rose? Lemniscate? Spiral?
  Recognizing the family helps you guess the trace-once interval, the number
  of petals, the symmetry, and any check values (for example, a circle r = a
  has area πa²).

STEP 2 Determine the desired region.

  Are you finding:
    - the entire area enclosed by the curve?
    - one petal?
    - one lobe?
    - the inner loop?
    - the area between two curves?
    - the area outside one curve but inside another?

STEP 3 Find the limits of integration.

  - Set r = 0 to find where the curve passes through the pole (petals, loops).
  - Set f(θ) = g(θ) to find intersections between two curves.
  - Use symmetry to shorten the interval (and multiply by the symmetry factor).
  - Check that the interval traces the region exactly once.

STEP 4 Choose the formula.

  Single curve: A = (1/2) ∫ₐᵇ r² dθ.
  Two curves:   A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

STEP 5 Square carefully.

  Expand r² in full. Use the power-reduction identities sin² θ = (1 − cos 2θ)/2
  and cos² θ = (1 + cos 2θ)/2 to reduce even powers of sine and cosine.

STEP 6 Integrate.

  Apply the standard integration rules. Remember that ∫ sin(kθ) dθ =
  −(1/k) cos(kθ) + C and ∫ cos(kθ) dθ = (1/k) sin(kθ) + C.

STEP 7 Evaluate at the limits.

  Substitute a and b carefully. Watch for sin(nπ) = 0 and cos(nπ) = ±1
  simplifications.

STEP 8 Verify.

  - For symmetric curves, check that the result matches the symmetry factor.
  - For circles, compare with πr².
  - For regions with a known area (like an annulus), compare with π(R² − r²).
  - Check the sign and magnitude: the area must be positive.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. KEY FORMULAS TO REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Area enclosed by a single polar curve r = f(θ), traced once on [a, b]:
    A = (1/2) ∫ₐᵇ [f(θ)]² dθ.

  Area between two polar curves r_outer = f(θ) and r_inner = g(θ), on [a, b]:
    A = (1/2) ∫ₐᵇ [f(θ)² − g(θ)²] dθ.

  Area element:  dA = (1/2) r² dθ.

  Sector area (derivation foundation):  A_sector = (1/2) r² θ, θ in radians.

  Power-reduction identities:
    sin² θ = (1 − cos 2θ)/2,
    cos² θ = (1 + cos 2θ)/2.

  Petal count for r = a sin(nθ) or r = a cos(nθ):
    n petals if n is odd, 2n petals if n is even.

  Trace-once intervals (selected):
    r = a         (circle at pole):      [0, 2π]
    r = 2a cos θ  (circle at (a, 0)):    [−π/2, π/2]
    r = 2a sin θ  (circle at (0, a)):    [0, π]
    r = a(1 + cos θ)   (cardioid):       [0, 2π]
    r = a sin(nθ)  (rose, n odd):        [0, π]
    r = a sin(nθ)  (rose, n even):       [0, 2π]
    r² = a² cos(2θ)   (lemniscate, one lobe):  [−π/4, π/4]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the area enclosed by r = 4.
     Solution: A = (1/2) ∫₀^(2π) 16 dθ = 16π. (Circle of radius 4; check: π·16 = 16π. ✓)

  2. Find the area enclosed by r = 2.
     Solution: A = (1/2) ∫₀^(2π) 4 dθ = 4π.

  3. Find the area enclosed by r = 2 cos θ.
     Solution: Traced once on [−π/2, π/2]:
       A = (1/2) ∫₋_(π/2)^(π/2) 4 cos² θ dθ = 2 ∫₋_(π/2)^(π/2) cos² θ dθ.
       Using cos² θ = (1 + cos 2θ)/2:
       = 2 · (1/2) [θ + (1/2) sin 2θ]₋_(π/2)^(π/2) = [θ]₋_(π/2)^(π/2) = π.
       (Circle of radius 1; check: π·1² = π. ✓)

  4. Find the area enclosed by r = 3 sin θ.
     Solution: Traced once on [0, π]:
       A = (1/2) ∫₀^π 9 sin² θ dθ = (9/2) ∫₀^π (1 − cos 2θ)/2 dθ
         = (9/4)[θ − (1/2) sin 2θ]₀^π = (9/4)π.
       (Circle of radius 3/2; check: π·(3/2)² = 9π/4. ✓)

  5. Find the area enclosed by r = 1 + sin θ.
     Solution: Traced once on [0, 2π]:
       A = (1/2) ∫₀^(2π) (1 + sin θ)² dθ
         = (1/2) ∫₀^(2π) (1 + 2 sin θ + sin² θ) dθ
         = (1/2) ∫₀^(2π) (1 + 2 sin θ + (1 − cos 2θ)/2) dθ
         = (1/2) ∫₀^(2π) (3/2 + 2 sin θ − (1/2) cos 2θ) dθ
         = (1/2)[(3/2)(2π) + 0 − 0] = 3π/2.
       (Cardioid; check: standard result 3πa²/2 with a = 1 gives 3π/2. ✓)

  6. Find the area enclosed by r = 2(1 + cos θ).
     Solution: This is a cardioid with a = 2, so standard result gives
       A = (3/2)π(2)² = 6π.

  7. Find the area enclosed by one petal of r = 3 sin(3θ).
     Solution: n = 3 is odd, so 3 petals. One petal spans θ ∈ [0, π/3].
       A_petal = (1/2) ∫₀^(π/3) 9 sin²(3θ) dθ
               = (9/2) ∫₀^(π/3) (1 − cos 6θ)/2 dθ
               = (9/4)[θ − (1/6) sin 6θ]₀^(π/3)
               = (9/4)(π/3 − 0)
               = 3π/4.
       Total area = 3 · 3π/4 = 9π/4.

  8. Find the area enclosed by one petal of r = 2 cos(2θ).
     Solution: n = 2 is even, so 4 petals. One petal spans θ ∈ [−π/4, π/4].
       A_petal = (1/2) ∫₋_(π/4)^(π/4) 4 cos²(2θ) dθ
               = 2 ∫₋_(π/4)^(π/4) (1 + cos 4θ)/2 dθ
               = [θ + (1/4) sin 4θ]₋_(π/4)^(π/4)
               = (π/4 + 0) − (−π/4 + 0) = π/2.
       Total area = 4 · π/2 = 2π.

  9. Find the area enclosed by the lemniscate r² = 4 cos(2θ).
     Solution: a² = 4, so total area = 4 (using the standard result a²).

  10. Find the area enclosed by the lemniscate r² = 9 sin(2θ).
      Solution: By symmetry with r² = a² sin(2θ), the total area is a² = 9.
      (The lobes are rotated relative to the cos version, but the area is the
      same.)

  11. Find the area inside r = 1 and outside r = 1/2.
      Solution: Annulus.
        A = (1/2) ∫₀^(2π) (1² − (1/2)²) dθ = (1/2) ∫₀^(2π) (3/4) dθ = 3π/4.
        Check: π(1)² − π(1/2)² = π − π/4 = 3π/4. ✓

  12. Find the area inside r = 3 cos θ and outside r = 1.
      Solution: Intersections: 3 cos θ = 1 ⇒ cos θ = 1/3 ⇒ θ = ±arccos(1/3).
        On this interval, r_outer = 3 cos θ and r_inner = 1.
        A = (1/2) ∫₋^α_α (9 cos² θ − 1) dθ, where α = arccos(1/3).
        This requires numerical evaluation for the final number, but the setup
        is:
        (1/2) ∫₋^α_α (9 cos² θ − 1) dθ
        = (1/2) ∫₋^α_α (9(1 + cos 2θ)/2 − 1) dθ
        = (1/2) ∫₋^α_α (7/2 + (9/2) cos 2θ) dθ
        = (1/2)[(7/2)θ + (9/4) sin 2θ]₋^α_α.
        At θ = ±α: sin(2α) = 2 sin α cos α = 2 · (√(1 − 1/9)) · (1/3) =
        2(√8/3)(1/3) = 2√8/9 = 4√2/9.
        At θ = α: expression = (7/2)α + (9/4)(4√2/9) = (7/2)α + √2.
        At θ = −α: expression = −(7/2)α − √2.
        Difference = 7α + 2√2.
        A = (1/2)(7α + 2√2) = (7/2)α + √2, where α = arccos(1/3) ≈ 1.2310.
        Numerically A ≈ (7/2)(1.2310) + 1.4142 ≈ 4.3085 + 1.4142 ≈ 5.7227.

  13. Find the area enclosed by r = θ for 0 ≤ θ ≤ π.
      Solution: A = (1/2) ∫₀^π θ² dθ = (1/2)(π³/3) = π³/6.

  14. Find the area enclosed by one loop of the inner loop of r = 1 + 2 cos θ.
      Solution: The inner loop is traced on θ ∈ [2π/3, 4π/3].
        A_loop = (1/2) ∫_(2π/3)^(4π/3) (1 + 2 cos θ)² dθ = π − (3√3)/2 ≈ 0.5435.
        (Computed earlier as Example 16.)

  15. Set up (do not evaluate) the area between r = 2 and r = 2 cos θ.
      Solution: The curves intersect where 2 = 2 cos θ, i.e. cos θ = 1,
        i.e. θ = 0. The curve r = 2 cos θ lies inside r = 2 for θ ∈ (0, 2π)
        except where it crosses the pole. Careful analysis is needed; the
        natural setup would use r_outer = 2, r_inner = 2 cos θ on [−π/2, π/2]
        with the pole-to-curve region considered. This problem illustrates
        that not every two-curve configuration has a clean interval; careful
        sketch analysis is required.

  16. Verify that the total area of r = a sin(2θ) is 2·(area of one petal).
      Solution: One petal spans [0, π/2] (or any width π/2 for n = 2).
        A_petal = (1/2) ∫₀^(π/2) a² sin²(2θ) dθ = (a²/2) ∫₀^(π/2) (1 − cos 4θ)/2 dθ
               = (a²/4)[θ − (1/4) sin 4θ]₀^(π/2) = (a²/4)(π/2) = a²π/8.
        There are 4 petals, so A_total = 4 · a²π/8 = a²π/2.
        Check: for a = 2, A_total = 4π/2 = 2π. Matches the earlier example. ✓

  17. Find the area enclosed by r = cos(3θ).
      Solution: n = 3 is odd, so 3 petals. One petal spans θ ∈ [−π/6, π/6] (or
        equivalently [0, π/3]).
        A_petal = (1/2) ∫₋_(π/6)^(π/6) cos²(3θ) dθ
               = (1/2) ∫₋_(π/6)^(π/6) (1 + cos 6θ)/2 dθ
               = (1/4)[θ + (1/6) sin 6θ]₋_(π/6)^(π/6)
               = (1/4)(π/6 − (−π/6) + 0) = (1/4)(π/3) = π/12.
        Total area = 3 · π/12 = π/4.

  18. Find the area enclosed by the spiral r = 2θ for 0 ≤ θ ≤ π.
      Solution: A = (1/2) ∫₀^π 4θ² dθ = 2 · π³/3 = 2π³/3.

  19. Find the area enclosed by r² = 16 sin(2θ).
      Solution: Total area = a² = 16 (standard result for lemniscate with
        a² = 16).

  20. Find the area enclosed by r = 1 + 2 sin θ (limaçon with inner loop).
      Solution: Same structure as Example 16, with sin instead of cos. By
        symmetry, the total enclosed area is 3π, the outer loop area is
        (2π + 3√3/2), and the inner loop area is (π − 3√3/2).
        (Verify by integrating (1 + 2 sin θ)² = 3 + 4 sin θ − 2 cos 2θ from
        0 to 2π: (1/2) ∫₀^(2π) (3 + 4 sin θ − 2 cos 2θ) dθ =
        (1/2)(3·2π + 0 − 0) = 3π. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MAIN FORMULA
    Single curve:  A = (1/2) ∫ₐᵇ r² dθ = (1/2) ∫ₐᵇ [f(θ)]² dθ.
    Two curves:    A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.
    Area element:  dA = (1/2) r² dθ.

  DERIVATION FOUNDATION
    Sector area:   A_sector = (1/2) r² θ, θ in radians.
    Sum of infinitesimal sectors gives the formula.

  RADIANS
    Always convert degrees to radians before integrating:
      180° = π,  360° = 2π,  90° = π/2.

  LIMITS STRATEGY
    - r = 0 to find petal / loop boundaries.
    - f(θ) = g(θ) to find intersections.
    - Symmetry to shorten the interval.
    - Verify trace-once.

  STANDARD CURVE TRACE-ONCE INTERVALS
    r = a:               [0, 2π]
    r = 2a cos θ:        [−π/2, π/2]
    r = 2a sin θ:        [0, π]
    r = a(1 + cos θ):    [0, 2π]
    r = a sin(nθ), n odd:  [0, π]
    r = a sin(nθ), n even: [0, 2π]
    r² = a² cos(2θ):     [−π/4, π/4] per lobe

  KEY TRIG IDENTITIES
    sin² θ = (1 − cos 2θ)/2
    cos² θ = (1 + cos 2θ)/2
    sin 2θ = 2 sin θ cos θ
    cos 2θ = 1 − 2 sin² θ = 2 cos² θ − 1

  STANDARD AREA RESULTS
    Circle r = a centered at pole:  πa².
    Cardioid r = a(1 ± cos θ):      3πa²/2.
    Lemniscate r² = a² cos(2θ):     a².
    Rose r = a sin(nθ):
      n odd:  n petals, each area πa²/(4n), total πa²/4? Let me verify:
      Actually, for r = a sin(nθ) with n odd, one petal spans π/n, and
      A_petal = (1/2) ∫₀^(π/n) a² sin²(nθ) dθ = (a²/2)(π/(2n)) = πa²/(4n).
      Total = n · πa²/(4n) = πa²/4.
      For n even: 2n petals, each spanning 2π/(2n) = π/n. Same formula per
      petal, total = 2n · πa²/(4n) = πa²/2.
    So:
      n odd:  total area = πa²/4.
      n even: total area = πa²/2.

  STRATEGY CHECKLIST
    1. Recognize the curve family.
    2. Determine the region (whole / petal / lobe / loop / between two curves).
    3. Find the trace-once limits.
    4. Choose the formula.
    5. Square carefully (r², not part of r²).
    6. Power-reduce.
    7. Integrate.
    8. Evaluate at the limits.
    9. Verify with symmetry or known results.

  COMMON MISTAKES
    - Forgetting 1/2.
    - Squaring only part of r.
    - Wrong limits (double-counting or under-counting).
    - Outer/inner roles swapped.
    - Degrees instead of radians.
    - r = 2a cos θ treated as a circle centered at the pole.
    - Not using symmetry.
    - Missing intersections when one curve's radius is negative.
    - Forgetting power reduction.
    - Misidentifying the number of petals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Area in polar coordinates is the method of summing infinitesimal circular
sectors. Each tiny sector has area (1/2) r² dθ, and the integral sums them from
θ = a to θ = b:

  A = (1/2) ∫ₐᵇ r² dθ.

For a region bounded by an outer curve r_outer and an inner curve r_inner,

  A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ.

The four operational truths:

  1. The formula is geometric. The 1/2 comes from the sector-area formula
     A_sector = (1/2) r² θ, the r² from the quadratic scaling of area with
     radius, and the dθ from the angular width of the infinitesimal sector.
     The formula is dimensionally consistent and reduces to πa² for a circle.

  2. Radians are mandatory. Every angle in the integrand must be in radians.
     The formula is derived from the sector-area formula with θ in radians;
     converting degrees is a first step in every problem.

  3. Limits must trace the region exactly once. This is the single most
     important skill in the topic. The interval [a, b] must cover the desired
     region without overlap. Setting r = 0, finding intersections f = g, and
     using symmetry are the three techniques for finding the right interval.

  4. Squaring must be done carefully. r² means the square of the WHOLE
     expression r = f(θ). Partial squaring, or misapplying the power-reduction
     identities, leads to wrong integrals. Power-reduction is mandatory for
     every even power of sin or cos.

The polar area formula is the natural counterpart of the Cartesian area
integral ∫ f(x) dx, with the Cartesian vertical strip replaced by the polar
circular sector. Together with the standard curve families (circles,
cardioids, limaçons, roses, lemniscates, spirals) and the trace-once
discipline, the formula gives a complete toolkit for computing areas of
radially shaped regions.

The most useful check: for a circle r = a, the formula gives πa². For a
cardioid r = a(1 + cos θ), it gives 3πa²/2. For a lemniscate r² = a² cos(2θ),
it gives a². These standard results are worth memorizing as benchmarks for
new problems.
  `,
  examples: [
    "A = (1/2) ∫ₐᵇ r² dθ",
    "A = (1/2) ∫ₐᵇ [f(θ)]² dθ",
    "A = (1/2) ∫ₐᵇ (r_outer² − r_inner²) dθ",
    "dA = (1/2) r² dθ",
    "r = 3 → area = 9π (circle of radius 3, check: π·3² = 9π)",
    "r = 4 → area = 16π",
    "r = 2 → area = 4π",
    "r = 2 cos θ → area = π (circle of radius 1 traced once on [−π/2, π/2])",
    "r = 3 sin θ → area = 9π/4 (circle of radius 3/2, traced once on [0, π])",
    "r = 1 + cos θ → area = 3π/2 (cardioid, traced once on [0, 2π])",
    "r = 1 + sin θ → area = 3π/2 (cardioid)",
    "r = 2(1 + cos θ) → area = 6π (cardioid with a = 2)",
    "r = 2 sin(2θ) → one petal area = π/2, total area = 2π",
    "r = 3 sin(3θ) → one petal area = 3π/4, total area = 9π/4",
    "r = 2 cos(2θ) → one petal area = π/2, total area = 2π",
    "r = cos(3θ) → one petal area = π/12, total area = π/4",
    "r = a sin(nθ), n odd → total area = πa²/4",
    "r = a sin(nθ), n even → total area = πa²/2",
    "r² = 4 cos(2θ) → area = 4 (lemniscate with a² = 4)",
    "r² = 16 sin(2θ) → area = 16 (lemniscate)",
    "r² = a² cos(2θ) → total area = a²",
    "r = θ on [0, 2π] → area = 4π³/3 (one turn of Archimedean spiral)",
    "r = θ on [0, π] → area = π³/6",
    "r = 2θ on [0, π] → area = 2π³/3",
    "r₁ = 2, r₂ = 1 → area between = 3π (annulus)",
    "r = 1 and r = 1/2 → area between = 3π/4 (annulus)",
    "r = 2 cos θ (outer) and r = 1 (inner) → area = π/3 + √3/2, on [−π/3, π/3]",
    "Intersections: r₁ = r₂ → set f(θ) = g(θ); e.g. 2 cos θ = 1 ⇒ θ = ±π/3",
    "Petal boundaries: set r = 0; e.g. 2 sin(2θ) = 0 ⇒ θ = 0, π/2",
    "Trace-once interval for r = a: [0, 2π]",
    "Trace-once interval for r = 2a cos θ: [−π/2, π/2]",
    "Trace-once interval for r = 2a sin θ: [0, π]",
    "Trace-once interval for r = a(1 + cos θ): [0, 2π]",
    "Trace-once interval for r = a sin(nθ), n odd: [0, π]",
    "Trace-once interval for r = a sin(nθ), n even: [0, 2π]",
    "Trace-once interval for one lobe of r² = a² cos(2θ): [−π/4, π/4]",
    "Power reduction: sin² θ = (1 − cos 2θ)/2",
    "Power reduction: cos² θ = (1 + cos 2θ)/2",
    "Double angle: sin 2θ = 2 sin θ cos θ; cos 2θ = cos² θ − sin² θ = 2 cos² θ − 1",
    "Radians: 180° = π, 360° = 2π, 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6",
    "Circle benchmark: r = a → area = πa²",
    "Cardioid benchmark: r = a(1 ± cos θ) → area = 3πa²/2",
    "Lemniscate benchmark: r² = a² cos(2θ) → total area = a²",
    "Limaçon with inner loop: r = 1 + 2 cos θ → total enclosed area = 3π",
    "Limaçon inner loop: r = 1 + 2 cos θ on θ ∈ [2π/3, 4π/3] → area = π − 3√3/2 ≈ 0.5435",
    "Limaçon outer loop: r = 1 + 2 cos θ on θ ∈ [−2π/3, 2π/3] → area = 2π + 3√3/2 ≈ 8.8814",
    "Symmetry: r(−θ) = r(θ) → symmetric about θ = 0 (polar axis)",
    "Symmetry: r(π − θ) = r(θ) → symmetric about θ = π/2 (y-axis)",
    "Symmetry: r(θ + π) = r(θ) → symmetric about the pole (2-fold rotational)",
    "Symmetry: r(θ + π/2) = r(θ) → 4-fold rotational symmetry",
    "Derivation: sector area A_sector = (1/2) r² θ ⇒ sum of infinitesimal sectors gives (1/2) ∫ r² dθ",
    "Warning: forgetting the 1/2 factor gives twice the correct area",
    "Warning: r² = (f(θ))² means square the WHOLE expression, not just part of it",
    "Warning: tracing the region twice doubles the area; trace exactly once",
    "Warning: outer curve must be squared before subtracting inner curve",
    "Warning: use radians, not degrees",
    "Warning: r = 2a cos θ is a circle centered at (a, 0), NOT at the pole",
    "Warning: r = 2a cos θ must be traced on [−π/2, π/2], not [0, 2π]",
    "Warning: for rose curves, n odd gives n petals, n even gives 2n petals",
    "Warning: intersections can occur at r₁ = r₂ OR at r₁ = −r₂ (opposite ray)",
    "Warning: lemniscate r² = a² cos(2θ) exists only where cos(2θ) ≥ 0",
    "Warning: r² = a² cos(2θ) has integrand r², not (a cos θ)²",
    "Warning: use symmetry to shorten the interval and reduce errors",
    "Warning: always simplify the integrand with power reduction before integrating",
    "Warning: check the result against a benchmark (circle → πa², cardioid → 3πa²/2, etc.)",
  ],
};

export default topic;