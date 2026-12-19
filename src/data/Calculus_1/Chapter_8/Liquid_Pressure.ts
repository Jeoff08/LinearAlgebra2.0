// filename: liquid-pressure.ts

const topic = {
  id: "liquid-pressure",
  title: "Liquid Pressure A Calculus Perspective",
  summary:
    "The hydrostatic pressure at depth h in a liquid of density ρ is P = ρgh, and the total force exerted by the liquid on a submerged vertical surface is F = ρg ∫ h(y) w(y) dy = ρg ȳ A, where ȳ is the depth of the surface's centroid and A is its area. This treatment develops the physical origin of pressure (weight of the liquid column), the distinction between gauge and absolute pressure, the differential-strip derivation of the force integral, the centroid shortcut, worked examples (rectangle, triangle apex-at-surface, triangle base-at-surface, semicircle, trapezoid, hinged gate with torque), the essential distinction between pressure and force, the geometry catalogue (how to compute w(y) for each shape), the procedure for solving any liquid-force problem, and the connection to hydrostatics, dam design, and the broader principle of integration of a varying pressure over an area.",
  details: `
Liquid pressure is the force per unit area exerted by a liquid on a submerged surface, arising from the weight of the liquid column above it. The deeper you go, the more liquid is above you, and the greater the pressure. For a single point, this gives the classical hydrostatic formula P = ρgh. For a submerged *surface* (a plate, a dam wall, a gate), the pressure varies with depth, so the total force must be obtained by integrating the pressure over the surface: F = ∫ P dA = ρg ∫ y w(y) dy.

The one-sentence idea:

  Hydrostatic pressure increases linearly with depth (P = ρgh), and the
  total force on a submerged surface is the integral of pressure over area.

The one-formula summary:

  Pressure at depth h:        P = ρ g h           (gauge pressure).
  Differential force on a strip at depth y:
                              dF = P(y) · w(y) dy = ρ g y w(y) dy.
  Total force on a vertical surface:
                              F = ρ g ∫ₐᵇ y w(y) dy.
  Centroid shortcut:          F = ρ g ȳ A,
                              where ȳ = depth of the centroid, A = area.

  Where: ρ = liquid density, g = gravitational acceleration (≈ 9.8 m/s²),
         y = depth below the surface, w(y) = width of the surface at depth y.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS LIQUID PRESSURE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Liquid pressure is the force exerted by a liquid on a surface due to the weight of the liquid above it. A liquid such as water has mass, and gravity pulls that mass downward. Because of this, the deeper you go into a liquid, the more liquid is above you, and therefore the greater the pressure.

  EVERYDAY OBSERVATIONS:

    • At the surface of a swimming pool, water pressure is relatively low.
    • At the bottom of the pool, the pressure is greater.
    • A deep-sea diver experiences much greater pressure than a swimmer
      near the surface.
    • A dam is made thicker at its base than at its top because the
      water pressure at the base is greater.

  THE BASIC PRINCIPLE:

    The deeper an object is submerged in a liquid, the greater the liquid
    pressure acting on it.

  WHY IT MATTERS:

    Understanding liquid pressure is essential in engineering (dam design,
    submarine hulls, underwater pipelines, storage tanks), hydraulics
    (pistons, presses), and any problem involving submerged structures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PRESSURE FORMULA P = ρgh
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The pressure at depth h in a liquid of uniform density ρ is:

  P = ρ g h.

  PARAMETERS:

    P = pressure at depth h (Pascals, Pa = N/m²).
    ρ = density of the liquid (kg/m³).
    g = acceleration due to gravity (≈ 9.8 m/s², sometimes 9.81 or 10).
    h = depth below the liquid surface (metres).

  DERIVATION (from the weight of the liquid column):

    Consider a vertical column of liquid of cross-sectional area A and
    height h (from the surface to the point of interest). The volume of
    the column is V = A · h. The mass of the liquid in the column is
    m = ρ · V = ρ · A · h. The weight of this liquid is W = m g = ρ A h g.
    This weight is distributed over the cross-sectional area A, so the
    pressure is:

      P = W / A = (ρ A h g) / A = ρ g h.

    The A cancels the pressure depends on depth, not on the size of the
    column. This is why pressure at a given depth is the same regardless
    of the shape of the container.

  UNITS:

    P = ρgh = (kg/m³)(m/s²)(m) = (kg·m/s²)/m² = N/m² = Pa.

  LINEARITY:

    P is directly proportional to h. Doubling the depth doubles the
    pressure. This linear dependence is what makes the force integral on
    a flat rectangular surface reduce to a simple quadratic in the height.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. GAUGE VS. ABSOLUTE PRESSURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are two conventions for "pressure" in fluid statics.

  GAUGE PRESSURE:

    The pressure *due to the liquid column only*, measured relative to
    atmospheric pressure. It is P = ρgh.

    This is the pressure that drives liquid-force calculations when both
    sides of a submerged surface are exposed to the same atmosphere (or
    when the surface's "outer" face is dry and exposed to atmospheric
    pressure). The atmospheric pressure acts on both sides and cancels
    in the net force.

  ABSOLUTE PRESSURE:

    The total pressure, including atmospheric:

      P_abs = P_atm + ρ g h.

    With P_atm ≈ 101,325 Pa at sea level.

  WHEN EACH IS USED:

    • For the *force of the liquid on a submerged surface* (the standard
      calculus problem), the answer is almost always the gauge pressure,
      because atmospheric pressure acts equally on both sides of the plate
      and cancels. The net force on the plate is due to the liquid column
      only.

    • For absolute pressure calculations (e.g., what a submerged pressure
      gauge reads, or what stress a hull must withstand internally), use
      the absolute pressure.

  CONVENTION IN THIS TOPIC:

    Unless stated otherwise, "P = ρgh" and "F = ρg ∫ y w(y) dy" refer to
    gauge pressure the pressure and force attributable to the liquid
    column alone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PRESSURE ACTS IN ALL DIRECTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pascal's principle: in a fluid at rest, pressure at a point acts equally in all directions. This is a fundamental fact of hydrostatics.

  CONSEQUENCES:

    • A submerged vertical plate experiences a *horizontal* force from the
      liquid (the liquid pushes sideways against it). The magnitude of this
      force is the same as if the plate were horizontal the direction of
      the surface doesn't change the pressure at a point, only the way that
      pressure translates into force.

    • A dam experiences a horizontal force from the water behind it. The
      dam must be designed to withstand this side-load which is why dam
      walls are thick.

    • A submarine hull experiences pressure from all sides. The forces
      *balance* at any interior point if the submarine is in equilibrium,
      but the hull material must withstand the compressive stress.

  IMPORTANT POINT:

    The formulas in this topic F = ρg ∫ y w(y) dy assume the surface
    is *vertical*. If the surface is inclined at an angle θ to the
    vertical, the projection of the surface onto the vertical plane is
    what enters the integral (the "effective width" is w(y) · sin θ, or
    the same formula with the "projected width").

    For most problems in single-variable calculus, the surface is vertical
    (or horizontal, where pressure is constant and F = P · A).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. PRESSURE VS. FORCE THE FUNDAMENTAL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pressure and force are related but fundamentally different.

  PRESSURE:

    • Force per unit area at a point.
    • Units: Pa (N/m²).
    • Depends on depth, density, and g NOT on the size or shape of the
      surface.
    • At a given depth in a given liquid, it is the same regardless of
      what's submerged.

  FORCE:

    • The total push exerted by the liquid on an entire surface.
    • Units: N.
    • Depends on the pressure distribution *and* the area.
    • Two plates at the same depth but with different areas experience
      different forces (larger plate → larger force) despite the same
      pressure.

  RELATIONSHIP:

    On a horizontal surface at constant depth h:    F = P · A = ρgh · A.

    On a vertical or inclined surface (pressure varies):  F = ∫ P dA.

  PRACTICAL EXAMPLE:

    Two windows in a submarine at the same depth (say 100 m). Both
    experience the same pressure (≈ 10⁶ Pa). But the larger window
    experiences more force because it has more area. The pressure
    is the *intensity* of the push; the force is the *total* push.

  MEMORY AID:

    Pressure = how strongly the liquid pushes at a point.
    Force = the total push on the whole surface.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WHY CALCULUS IS NEEDED THE VARIABLE-PRESSURE PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider a *vertical* wall submerged in water:

  • At the top of the wall, the depth is small the pressure is low.
  • At the bottom of the wall, the depth is large the pressure is high.
  • The pressure varies continuously along the height of the wall.

Because the pressure changes with depth, we cannot simply multiply one pressure value by the whole area. We must account for the variation.

  THE METHOD:

    Divide the surface into many thin horizontal strips. Each strip is at
    a nearly constant depth, so on each strip the pressure is essentially
    uniform. Compute the small force on each strip, then sum all these
    small forces by integration.

  WHY THIS WORKS:

    Each strip is infinitesimally thin, so treating the pressure as
    constant on it introduces only a higher-order error. In the limit of
    infinitely many, infinitely thin strips, the sum becomes exact a
    definite integral.

This is exactly the same "divide into strips, sum with an integral" logic that underlies area, volume, arc length, and every other application of integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE DIFFERENTIAL FORCE ON A STRIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider a submerged vertical surface described by a width function w(y) at depth y below the liquid surface.

  SETUP:

    y = depth below the liquid surface (metres).
    w(y) = width of the surface at depth y (metres).
    dy = thickness of a thin horizontal strip at depth y (metres).

  THE STRIP:

    At depth y, a horizontal strip of the surface has:
      Width: w(y)
      Thickness: dy
      Area: dA = w(y) dy.

  PRESSURE ON THE STRIP:

    At depth y, the pressure is (gauge):
      P(y) = ρ g y.

  DIFFERENTIAL FORCE:

    The force on the strip is pressure × area:
      dF = P(y) dA = ρ g y · w(y) dy = ρ g y w(y) dy.

This is the infinitesimal force element the force on one horizontal strip.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE MASTER INTEGRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Integrating dF over the full depth of the submerged surface gives the total force:

  F = ∫ₐᵇ ρ g y w(y) dy = ρ g ∫ₐᵇ y w(y) dy.

  WHERE:

    a = depth of the top edge of the surface (a = 0 if the top is at
        the surface).
    b = depth of the bottom edge of the surface.

  THE INTEGRAND:

    y w(y) is the "moment arm times width" at depth y it encodes both
    how deep the strip is (y, the pressure factor) and how wide it is
    (w(y), the area factor).

  THE CONSTANT ρg:

    ρ and g are constants (for a given liquid and planet), so they
    factor out of the integral. The remaining integral ∫ y w(y) dy has
    units of m³ (depth × width × thickness), and multiplying by ρg
    (kg/m³ · m/s² = N/m³) gives N (force) the units check.

  RECOGNITION:

    The integral ∫ₐᵇ y w(y) dy is exactly the *first moment of area*
    about the liquid surface. This connects liquid pressure to centroids
    (see §9).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE CENTROID SHORTCUT F = ρg ȳ A
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral ∫ₐᵇ y w(y) dy has a beautiful geometric interpretation. Define the area of the surface:

  A = ∫ₐᵇ w(y) dy,

and the depth of its centroid:

  ȳ = (1/A) ∫ₐᵇ y w(y) dy.

Then:

  ∫ₐᵇ y w(y) dy = ȳ · A,

so the total force becomes:

  F = ρ g ȳ A.

  IN WORDS:

    The total force on a submerged vertical surface equals the pressure
    at the *centroid* of the surface times the surface's total area.

  THIS IS A POWERFUL SHORTCUT:

    When the centroid's depth ȳ is known (by symmetry, or from a table),
    no integration is needed. For simple shapes:

      • Rectangle:  centroid at mid-height, ȳ = (top + bottom) / 2.
      • Triangle:   centroid at 1/3 from the base.
      • Semicircle (flat edge up): ȳ = 4R/(3π).
      • Circle (flat side up):     ȳ = R.

  INTUITION:

    The pressure varies linearly with depth, so the total force is as
    if the whole area were concentrated at the centroid's depth. This is
    the same principle that makes a distributed load's total effect
    reducible to a single force acting at the centroid.

  CAVEAT:

    The shortcut gives the total force. If you need the *location* of the
    force (the "center of pressure" where the force effectively acts,
    for torque calculations), you need the second moment, which is a
    separate computation (§15).

  WORKED MINI-EXAMPLE:

    A rectangle of width w and height H, top at the surface. Its
    centroid is at ȳ = H/2, area A = wH. So:

      F = ρ g (H/2)(wH) = (1/2) ρ g w H².

    Check against the integral:

      F = ρ g ∫₀^H y w dy = ρ g w [y²/2]₀^H = (1/2) ρ g w H². ✓

    The shortcut and the integral agree.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE VERTICAL RECTANGULAR WALL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a rectangular wall of width 4 m and height 3 m is submerged vertically with its top at the water surface. Find the total force exerted by the water on the wall.

  Step 1 Set up.

    Let y = depth below the water surface.
    The wall extends from y = 0 (top, at the surface) to y = 3 (bottom).
    Width is constant: w(y) = 4 m.

  Step 2 Pressure at depth y.

    P(y) = ρ g y = (1000)(9.8) y = 9800 y Pa.

  Step 3 Differential force on a strip.

    dA = w(y) dy = 4 dy.
    dF = P(y) dA = (9800 y)(4 dy) = 39200 y dy.

  Step 4 Integrate.

    F = ∫₀³ 39200 y dy = 39200 [y²/2]₀³ = 39200 · 9/2 = 176,400 N.

  Result: F = 176,400 N (≈ 1.76 × 10⁵ N, or about 17.6 tonnes-force).

  SANITY CHECK VIA CENTROID SHORTCUT:

    Rectangle, top at surface, height H = 3. Centroid depth ȳ = 1.5 m.
    Area A = 4 · 3 = 12 m².

    F = ρ g ȳ A = 1000 · 9.8 · 1.5 · 12 = 176,400 N. ✓

  STRUCTURAL OBSERVATIONS:

    • The force is *not* just the pressure at the midpoint times the area
      computed naively but it *is* the pressure at the *centroid* times
      the area. This is not a coincidence; it is the content of §9.

    • The integrand 39200 y grows linearly with depth, so the integral is
      quadratic the force scales as H² for a fixed width. Doubling the
      wall's height quadruples the force on it (for a top-at-surface
      configuration).

    • The pressure on the wall varies from 0 at the top to 29,400 Pa at
      the bottom. The single number 176,400 N is the *total* the sum
      of all these varying pressures over all the strips.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE TRIANGLE WITH APEX AT SURFACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a triangular plate is submerged vertically with its apex at the water surface and its base (width b = 6 m) at depth H = 4 m. Find the total force on the plate.

  Step 1 Find the width function w(y).

    The triangle has apex at y = 0 (depth 0) and base at y = H = 4.
    Its width grows linearly from 0 at the apex to b = 6 at the base:

      w(y) = (b/H) y = (6/4) y = 1.5 y.

  Step 2 Differential force.

    P(y) = ρ g y = 9800 y.
    dF = ρ g y · w(y) dy = 9800 y · (1.5 y) dy = 14,700 y² dy.

  Step 3 Integrate.

    F = ∫₀⁴ 14,700 y² dy = 14,700 [y³/3]₀⁴ = 14,700 · 64/3 = 14,700 · 21.333...
      = 313,600 N.

  Result: F = 313,600 N ≈ 3.14 × 10⁵ N.

  SANITY CHECK VIA CENTROID SHORTCUT:

    Triangle with apex at top, base at depth H. Its centroid is 2/3 of
    the way from the apex toward the base (equivalently, 1/3 of the way
    from the base toward the apex). From the apex (at depth 0), the
    centroid is at:

      ȳ = 2H/3 = 8/3 ≈ 2.667 m.

    Area A = (1/2) b H = (1/2)(6)(4) = 12 m².

    F = ρ g ȳ A = 1000 · 9.8 · (8/3) · 12 = 1000 · 9.8 · 32 = 313,600 N. ✓

  STRUCTURAL OBSERVATIONS:

    • The triangle with apex at the top has less area near the surface
      (where pressure is low) and more area near the bottom (where
      pressure is high). The force is therefore *larger* than the
      rectangle of the same bounding dimensions would produce (the
      rectangle's F = (1/2)ρg b H² = 0.5 · 1000 · 9.8 · 6 · 16 = 470,400 N
     wait, that's *larger* than the triangle's 313,600 N).

    Let me recheck: For the triangle with apex at surface and base at H,
    the width at depth y is (b/H) y. The force is:
      F = ρg ∫₀^H y (b/H) y dy = (ρg b/H) · H³/3 = (1/3) ρg b H².

    For b = 6, H = 4: F = (1/3)(1000)(9.8)(6)(16) = (1/3)(1000)(9.8)(96)
      = (1/3)(940,800) = 313,600 N. ✓

    For the rectangle (same bounding box, b = 6, H = 4, top at surface):
      F = ρg ∫₀^H y · b dy = (1/2) ρg b H² = (1/2)(1000)(9.8)(6)(16)
        = (1/2)(940,800) = 470,400 N.

    So the triangle force (313,600 N) is *less* than the rectangle force
    (470,400 N), because the triangle has less area near the bottom (where
    pressure is highest). The ratio is 2/3, which matches the ratio of
    (1/3) to (1/2).

    • Note: the triangle's width *increases* with depth (wider at the
      bottom), which means more area at high pressure. But the triangle
      has *less total area* than the rectangle of the same bounding box
      (A_tri = 12 m², A_rect = 24 m²). The net effect is that the triangle
      experiences less force because the total area matters more than
      the distribution here.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE TRIANGLE WITH BASE AT SURFACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a triangular plate is submerged vertically with its base (width b = 6 m) at the water surface and its apex at depth H = 4 m. Find the total force on the plate.

  Step 1 Find w(y).

    Width decreases linearly from b at y = 0 to 0 at y = H:

      w(y) = b (1 − y/H) = 6 (1 − y/4) = 6 − (6/4) y = 6 − 1.5 y.

  Step 2 Differential force.

    dF = ρ g y (6 − 1.5 y) dy = 9800 y (6 − 1.5 y) dy
       = 9800 (6y − 1.5 y²) dy.

  Step 3 Integrate.

    F = 9800 ∫₀⁴ (6y − 1.5 y²) dy
      = 9800 [3y² − 0.5 y³]₀⁴
      = 9800 [(3 · 16) − (0.5 · 64)]
      = 9800 [48 − 32]
      = 9800 · 16
      = 156,800 N.

  Result: F = 156,800 N ≈ 1.57 × 10⁵ N.

  SANITY CHECK VIA CENTROID SHORTCUT:

    Triangle with base at top, apex at bottom. Its centroid is 1/3 of the
    way down from the base toward the apex (equivalently, 2/3 of the way
    from apex toward base). From the surface:

      ȳ = H/3 = 4/3 ≈ 1.333 m.

    Area A = (1/2) b H = (1/2)(6)(4) = 12 m².

    F = ρ g ȳ A = 1000 · 9.8 · (4/3) · 12 = 1000 · 9.8 · 16 = 156,800 N. ✓

  STRUCTURAL OBSERVATIONS:

    • This triangle (base up) has *more area near the surface* (where
      pressure is low) and less near the bottom (where pressure is high).
      Its centroid is higher than the apex-up triangle's centroid
      (ȳ = 4/3 vs. 8/3). So it experiences *less* force.

    Compare:
      Triangle apex-up:     F = 313,600 N  (centroid at 2H/3, deeper).
      Triangle base-up:     F = 156,800 N  (centroid at H/3, shallower).

    The base-up triangle experiences exactly half the force, because its
    centroid is at half the depth.

    • Both triangles have the same area (12 m²) and the same bounding box
      (6 m × 4 m). The *only* difference is the orientation and that
      changes the force by a factor of 2. This is why the centroid
      location, not just the area, matters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE SEMICIRCULAR PLATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a semicircular plate of radius R = 3 m is submerged vertically with its flat (diameter) edge at the water surface and its curved edge below. Find the total force on the plate.

  Step 1 Find w(y).

    The semicircle is centered at the surface, extending from y = 0 to
    y = R. Its equation (in the coordinate system with y downward and the
    flat edge along the x-axis) is x² + y² = R². The width at depth y is:

      w(y) = 2x = 2√(R² − y²).

  Step 2 Differential force.

    dF = ρ g y · 2√(R² − y²) dy.

  Step 3 Integrate.

    F = 2ρg ∫₀^R y √(R² − y²) dy.

    Let u = R² − y², du = −2y dy, so y dy = −du/2.

    When y = 0: u = R². When y = R: u = 0.

    F = 2ρg ∫_{R²}^{0} √u · (−du/2) = 2ρg · (1/2) ∫₀^{R²} u^{1/2} du
      = ρg · [(2/3) u^{3/2}]₀^{R²}
      = ρg · (2/3) R³.

  Result: F = (2/3) ρ g R³.

  With R = 3, ρ = 1000, g = 9.8:

    F = (2/3)(1000)(9.8)(27) = (2/3)(264,600) = 176,400 N.

  SANITY CHECK VIA CENTROID SHORTCUT:

    The centroid of a semicircle (flat edge at top, curved part below) is
    at distance 4R/(3π) below the flat edge:

      ȳ = 4R/(3π) = 4·3/(3π) = 4/π ≈ 1.273 m.

    Area A = (1/2)πR² = (1/2)π(9) = 4.5π ≈ 14.137 m².

    F = ρg ȳ A = 1000 · 9.8 · (4/π)(4.5π) = 1000 · 9.8 · 18 = 176,400 N. ✓

  STRUCTURAL OBSERVATIONS:

    • The semicircle's centroid is relatively shallow (about R/2.36,
      not R/2). This is because most of the semicircle's area is near
      the flat edge (the curved edge has less area but more width
      concentrated at the shallow regions).

    • The formula F = (2/3) ρ g R³ is a standard result worth
      remembering for orientation-checking on similar problems.

    • For a full circle (diameter vertical, so the circle spans depths
      −R to +R), the centroid is at the circle's center, ȳ = R below
      the surface, and F = ρg R · πR² = πρgR³. The semicircle's
      F = (2/3)ρgR³ is smaller, which makes sense the semicircle has
      less area and is shallower.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE TRAPEZOIDAL PLATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a trapezoidal plate has its top edge (width a = 2 m) at the water surface and its bottom edge (width b = 4 m) at depth H = 3 m. Find the total force on the plate.

  Step 1 Find w(y).

    Width increases linearly from a at y = 0 to b at y = H:

      w(y) = a + (b − a)(y/H) = 2 + (4 − 2)(y/3) = 2 + (2/3) y.

  Step 2 Differential force.

    dF = ρ g y (2 + (2/3) y) dy.

  Step 3 Integrate.

    F = ρ g ∫₀³ y (2 + (2/3) y) dy = ρ g ∫₀³ [2y + (2/3) y²] dy
      = ρ g [y² + (2/9) y³]₀³
      = ρ g [9 + (2/9)(27)]
      = ρ g [9 + 6]
      = 15 ρ g.

    With ρ = 1000, g = 9.8:

      F = 15 · 9800 = 147,000 N.

  Result: F = 147,000 N ≈ 1.47 × 10⁵ N.

  SANITY CHECK VIA CENTROID SHORTCUT:

    For a trapezoid with top width a, bottom width b, height H, the
    centroid is at depth:

      ȳ = H(a + 2b) / [3(a + b)] = 3(2 + 8)/[3(2 + 4)] = 3·10/(3·6) = 30/18 = 5/3 ≈ 1.667 m.

    Area A = (a + b)H/2 = (6)(3)/2 = 9 m².

    F = ρg ȳ A = 1000 · 9.8 · (5/3) · 9 = 1000 · 9.8 · 15 = 147,000 N. ✓

  STRUCTURAL OBSERVATIONS:

    • The trapezoid's centroid is at ȳ ≈ 1.67 m, which is below the
      mid-height of 1.5 m because the trapezoid is wider at the bottom
      (more area at greater depth).

    • The force 147,000 N is *larger* than a rectangle of width a = 2
      would produce (F = (1/2)ρg a H² = (1/2)(9800)(2)(9) = 88,200 N)
      but *smaller* than a rectangle of width b = 4 would produce
      (F = (1/2)(9800)(4)(9) = 176,400 N). The trapezoid's answer is
      a weighted blend closer to the wider rectangle's, since the
      wider end is at the deeper (higher-pressure) position.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE HINGED GATE (TORQUE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a submerged surface is hinged, the liquid's force creates a *torque* about the hinge. To compute this torque, we integrate the differential torque dτ = (moment arm) × dF.

Problem: a rectangular gate of width w = 2 m and height H = 4 m is hinged at its top edge, which is at the water surface. Find the total force on the gate and the torque about the hinge.

  Step 1 Total force on the gate.

    Rectangle, top at surface, height H:

      F = (1/2) ρ g w H² = (1/2)(1000)(9.8)(2)(16) = 156,800 N.

  Step 2 Torque about the hinge.

    The hinge is at the surface (y = 0). For a strip at depth y, the
    moment arm about the hinge is y (since the hinge is at depth 0).
    So:

      dτ = y · dF = y · (ρ g y w dy) = ρ g w y² dy.

    Integrating from y = 0 to y = H:

      τ = ρ g w ∫₀^H y² dy = ρ g w · H³/3
        = 1000 · 9.8 · 2 · 64/3 = 19,600 · 64/3 · 2/2
        = 19,600 · 64/3
        ≈ 418,133 N·m.

  Result: Torque τ ≈ 4.18 × 10⁵ N·m about the hinge.

  LOCATION OF THE RESULTANT FORCE (CENTER OF PRESSURE):

    The resultant force acts at the depth where a single force F would
    produce the same torque:

      ȳ_cp = τ / F = (ρ g w H³/3) / (ρ g w H²/2) = (2/3) H.

    So the resultant force acts at depth 2H/3 = 8/3 ≈ 2.67 m below the
    surface (equivalently, 2/3 of the way down the gate).

  STRUCTURAL OBSERVATIONS:

    • The torque about the hinge is *not* F × (H/2). If the resultant
      acted at the centroid (H/2), the torque would be F · H/2 = 156,800 ·
      2 = 313,600 N·m. But the actual torque is 418,133 N·m larger.

    • The reason: the pressure is greater at the bottom, so the "extra"
      force at the bottom contributes disproportionately to the torque.
      The result is that the effective point of application (the center
      of pressure) is *below* the centroid. For a rectangle with top at
      the surface, it is at 2H/3 deeper than the centroid at H/2.

    • The center of pressure is always at or below the centroid for a
      vertically-submerged surface (because pressure increases with depth).
      It equals the centroid only when pressure is uniform (horizontal
      surface).

  ENGINEERING RELEVANCE:

    This calculation is essential for designing gates, locks, and dam
    sluices the hinge and the latch must withstand the torque, not just
    the total force. The hinge bears the torque; the latch (or the motor
    that opens the gate) must be sized to overcome it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE GEOMETRY CATALOGUE FINDING w(y)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The hardest part of most liquid-force problems is setting up the width function w(y) correctly. Here is a reference for the common shapes.

  RECTANGLE (width w, height H, top at surface):

    w(y) = w (constant, for 0 ≤ y ≤ H).

  RECTANGLE (width w, height H, top at depth d):

    w(y) = w (constant, for d ≤ y ≤ d + H).

  TRIANGLE (apex at surface, base width b at depth H):

    w(y) = (b/H) y    for 0 ≤ y ≤ H.

  TRIANGLE (base width b at surface, apex at depth H):

    w(y) = b(1 − y/H) = (b/H)(H − y)    for 0 ≤ y ≤ H.

  TRIANGLE (base width b at depth d, apex at depth d + H):

    w(y) = (b/H)(y − d)    for d ≤ y ≤ d + H.

  SEMICIRCLE (radius R, flat edge at surface, curved below):

    w(y) = 2√(R² − y²)    for 0 ≤ y ≤ R.

  SEMICIRCLE (flat edge at depth d, curved below):

    w(y) = 2√(R² − (y − d)²)    for d ≤ y ≤ d + R.

  CIRCLE (radius R, center at depth d):

    w(y) = 2√(R² − (y − d)²)    for d − R ≤ y ≤ d + R.

  TRAPEZOID (top width a at surface, bottom width b at depth H):

    w(y) = a + (b − a)(y/H)    for 0 ≤ y ≤ H.

  PARABOLA (width from y = √x or x = y²-type curves):

    Depends on the exact curve; compute from the equation.

  GENERAL RULE:

    Draw the shape, identify the top and bottom depths, and express the
    horizontal width at an arbitrary depth y in terms of y (often using
    similar triangles or the equation of the boundary curve).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every liquid-pressure problem follows the same procedure.

  Step 1 Draw the situation.
    Sketch the liquid surface, the submerged object, and the depth
    axis. Label all given dimensions.

  Step 2 Choose the depth variable.
    Usually y, measured downward from the liquid surface. (Some problems
    measure depth from the bottom if so, convert to depth-below-surface
    before proceeding.)

  Step 3 Find the width function w(y).
    Express the horizontal width of the surface at depth y. This is often
    the hardest step; use similar triangles, the equation of the boundary,
    or a table (§16).

  Step 4 Find the pressure at depth y.
    P(y) = ρ g y (gauge pressure). Confirm the liquid's density
    (freshwater 1000 kg/m³, seawater ~1025, mercury ~13,600, etc.).

  Step 5 Write the differential force.
    dF = P(y) · w(y) dy = ρ g y w(y) dy.

  Step 6 Set up the integral.
    F = ρ g ∫ₐᵇ y w(y) dy, with limits a and b corresponding to the top
    and bottom depths of the submerged surface.

  Step 7 Simplify and integrate.
    Factor out constants (ρ, g, and any scalar in w(y)). Integrate the
    resulting polynomial, radical, or rational expression.

  Step 8 Evaluate.
    Substitute the limits.

  Step 9 Sanity check.
    • Compare with the centroid shortcut F = ρ g ȳ A.
    • Verify the answer's units are Newtons.
    • Check the order of magnitude against a simple estimate.

  Step 10 Report with units.
    Force is in Newtons (N). If torque is asked, it is in Newton-metres
    (N·m).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using the depth from the bottom instead of from the surface.
    The pressure formula P = ρ g h uses h measured *downward from the
    liquid surface*, not from the bottom. If the problem gives you y from
    the bottom, convert: h = total_depth − y_from_bottom.

  Mistake 2: Forgetting g.
    The pressure is ρgh, not ρh. The factor g ≈ 9.8 m/s² is essential.
    Omitting it gives an answer that is wrong by a factor of 9.8.

  Mistake 3: Using the wrong density.
    Freshwater: 1000 kg/m³. Seawater: ~1025 kg/m³. Mercury: ~13,600 kg/m³.
    Oil: ~800–900 kg/m³. Read the problem carefully to identify the liquid.

  Mistake 4: Confusing pressure with force.
    Pressure is a point quantity (Pa); force is an integrated quantity (N).
    Reporting a "force" in Pa, or a "pressure" in N, is dimensionally wrong.

  Mistake 5: Using a single pressure value × total area for a vertical surface.
    F = P × A works only when pressure is uniform (horizontal surface at
    constant depth). For a vertical surface with varying depth, you must
    integrate.

  Mistake 6: Getting the width function w(y) wrong.
    This is the most common source of errors. If w(y) is incorrect, the
    entire integral is wrong. Draw the shape carefully and double-check.

  Mistake 7: Using the wrong limits of integration.
    The limits are the *depth* values at the top and bottom of the
    submerged portion of the surface. If the top is at the surface,
    the lower limit is 0. If the top is at depth d, the lower limit
    is d.

  Mistake 8: Forgetting that pressure is a *scalar* direction doesn't matter in the formula.
    P(y) = ρgy is a scalar. The force on a vertical surface is horizontal
    (perpendicular to the surface), but its *magnitude* is computed by
    integrating the scalar pressure over the area. Do not try to introduce
    angles or vector components into the integral unless the surface is
    inclined (in which case, use the projected width).

  Mistake 9: Using "gauge" pressure when "absolute" pressure is asked.
    For net force on a plate exposed to atmosphere on both sides, gauge
    pressure (P = ρgh) is correct. For internal stress on a hull or a
    submerged gauge reading, absolute pressure (P_atm + ρgh) is needed.
    Read the problem carefully.

  Mistake 10: Computing the force but not the location.
    For a gate, sluice, or structure that pivots, the force's total
    magnitude is not enough you also need the torque (and hence the
    center of pressure). See §15.

  Mistake 11: Confusing the centroid with the center of pressure.
    The centroid is the geometric center of area. The center of pressure
    is where the resultant force acts, which is at or below the centroid
    for a vertical surface. For force, F = ρg ȳ A uses the *centroid*
    depth. For torque, you need the *center of pressure*.

  Mistake 12: Reporting the answer without units or with wrong units.
    Force is in N (not Pa, not J). Torque is in N·m. Pressure is in Pa.

  Mistake 13: Assuming density is constant when it varies.
    For most liquids (especially water) at typical depths, density is
    essentially constant. For gases or for very deep oceans, compressibility
    matters, and P(y) is no longer ρgy. For elementary problems, assume
    constant density unless stated otherwise.

  Mistake 14: Forgetting to convert units consistently.
    If density is in g/cm³ and depth is in metres, the units are mixed.
    Convert everything to SI (kg/m³, m, m/s²) before integrating.

  Mistake 15: Applying the formula to an inclined surface without adjustment.
    The formula F = ρg ∫ y w(y) dy assumes a *vertical* surface. For an
    inclined surface at angle θ from horizontal, the "effective width"
    is w(y) · sin θ (the projection onto a vertical plane). Many
    calculus problems avoid inclination by assuming vertical plates
    but if the surface is inclined, account for the projection.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PRESSURE FORMULA (gauge):
    P = ρ g h,
    where h = depth below the surface, ρ = density, g ≈ 9.8 m/s².

  PRESSURE UNITS:
    Pascal (Pa) = N/m².

  ABSOLUTE PRESSURE:
    P_abs = P_atm + ρgh  (P_atm ≈ 101,325 Pa).

  PRESSURE VS. FORCE:
    Pressure = force per unit area (a point quantity).
    Force = total push on a surface (an integrated quantity).

  DIFFERENTIAL FORCE ON A STRIP:
    dF = P(y) · w(y) dy = ρ g y w(y) dy,
    where w(y) = width of the surface at depth y.

  TOTAL FORCE (vertical surface):
    F = ρ g ∫ₐᵇ y w(y) dy,
    with a = depth of top edge, b = depth of bottom edge.

  CENTROID SHORTCUT:
    F = ρ g ȳ A,
    where ȳ = depth of the surface's centroid, A = area of the surface.

  WIDTH FUNCTION w(y) FOR STANDARD SHAPES:
    Rectangle:          w(y) = constant.
    Triangle (apex up): w(y) = (b/H) y.
    Triangle (base up): w(y) = b(1 − y/H).
    Semicircle (flat up): w(y) = 2√(R² − y²).
    Trapezoid:          w(y) = a + (b − a)(y/H).

  STANDARD INTEGRALS USED:
    ∫ y dy = y²/2.
    ∫ y² dy = y³/3.
    ∫ y³ dy = y⁴/4.
    ∫ y √(R² − y²) dy = −(1/3)(R² − y²)^(3/2)  [via u = R² − y²].
    ∫ y(a + cy) dy = a y²/2 + c y³/3.

  STANDARD RESULTS:
    Rectangle (top at surface, width w, height H):   F = (1/2) ρg w H².
    Triangle (apex at surface, base b at H):         F = (1/3) ρg b H².
    Triangle (base at surface, apex at H):           F = (1/6) ρg b H².
    Semicircle (flat edge up, radius R):             F = (2/3) ρg R³.
    Full circle (center at depth d, radius R):       F = ρg d · πR².

  CENTROID DEPTHS (below flat/top edge):
    Rectangle:              ȳ = H/2.
    Triangle (apex up):     ȳ = 2H/3.
    Triangle (base up):     ȳ = H/3.
    Semicircle (flat up):   ȳ = 4R/(3π) ≈ 0.424R.
    Trapezoid (a up, b down): ȳ = H(a + 2b)/[3(a+b)].

  TORQUE ABOUT A HINGE AT DEPTH d:
    τ = ρ g ∫ₐᵇ (y − d) · y · w(y) dy.

  CENTER OF PRESSURE (where resultant acts):
    ȳ_cp = τ_about_surface / F = [∫ y² w dy] / [∫ y w dy].

  LIQUID DENSITIES (kg/m³):
    Freshwater:   1000.
    Seawater:     ~1025.
    Mercury:      ~13,600.
    Oil:          ~800–900.
    Glycerin:     ~1260.

  UNITS SUMMARY:
    ρ → kg/m³.
    g → m/s² (≈ 9.8).
    h, y → m.
    P → Pa = N/m².
    F → N.
    τ → N·m.

  PROCEDURE:
    1. Sketch.
    2. Choose depth variable y.
    3. Find w(y).
    4. P(y) = ρgy.
    5. dF = ρgy w(y) dy.
    6. F = ρg ∫ y w(y) dy.
    7. Integrate and evaluate.
    8. Sanity check via F = ρg ȳ A.
    9. Report with units.

  CONNECTIONS:
    Centroids (first moments of area) the shortcut F = ρg ȳ A.
    Moments of inertia (second moments) the center of pressure and torque.
    Applications of integration (same "slice and sum" logic as area,
      volume, arc length, and center of mass).
    Hydrostatics (Pascal's principle, Archimedes' principle, etc.).
    Engineering (dam design, hull stress, gate and sluice mechanics).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Liquid pressure is the force per unit area exerted by a liquid on a
  submerged surface. It increases linearly with depth (P = ρgh). The
  total force on a submerged vertical surface is the integral of pressure
  over the surface: F = ρg ∫ y w(y) dy, which simplifies to F = ρg ȳ A
  via the centroid shortcut.

The five operational truths:

  1. Pressure increases linearly with depth.
       P = ρgh. Doubling the depth doubles the pressure. This linear
       dependence is the geometric foundation of every calculation in
       this topic.

  2. Pressure is a point quantity; force is an integrated quantity.
       Pressure is measured in Pa (N/m²) and describes the intensity of
       the push at a single point. Force is measured in N and is the total
       push on an entire surface. The two are related by F = ∫ P dA, which
       becomes F = PA only when pressure is uniform (horizontal surface).

  3. The strip-summation method handles varying pressure.
       For vertical or inclined surfaces, the pressure varies with depth.
       Divide the surface into thin horizontal strips, each at nearly
       constant depth. The force on each strip is dF = P(y) w(y) dy, and
       the total is the integral. This is the same "slice and integrate"
       logic that underlies every application of the definite integral.

  4. The centroid shortcut gives the total force instantly.
       F = ρg ȳ A. This follows from the definition of the centroid as
       the depth-averaged position of the area. For symmetric shapes and
       known centroids, no integration is needed.

  5. For torque, the center of pressure lies at or below the centroid.
       When a submerged surface pivots (a hinge, a gate), the force creates
       a torque about the pivot. The effective point of application the
       center of pressure is deeper than the centroid for a vertical
       surface, because the pressure is greater at the bottom. This
       distinction is critical for designing gates and sluices.

The connection to the rest of calculus and physics:

  Liquid pressure is a natural and concrete application of several earlier
  ideas:

    • Definite integrals (single-variable calculus): the total force is a
      single integral of the pressure over the depth.

    • Areas and centroids: the centroid shortcut F = ρg ȳ A is a direct
      consequence of the first moment of area.

    • Moments of inertia: the center of pressure (for torque calculations)
      is computed from the second moment of area the same quantity that
      governs rotational inertia.

    • Applications of integration: liquid pressure joins area, volume,
      arc length, surface area, and center of mass as one of the classic
      applications of the definite integral.

    • Hydrostatics (physics): the P = ρgh formula and Pascal's principle
      are foundational results in fluid mechanics. Liquid-pressure problems
      apply them to engineering settings: dams, hulls, tanks, gates,
      sluices, and submerged plates.

  The single most important formula:
    F = ρg ∫ y w(y) dy = ρg ȳ A,
    where w(y) is the width at depth y, and ȳ is the depth of the centroid
    of the submerged area.

  The single most important idea:
    The total force on a submerged surface is the sum of (pressure × area)
    over all infinitesimal strips of the surface. Because pressure varies
    with depth, this sum is a definite integral not a simple product.
    The centroid shortcut converts the integral into a product, provided
    the centroid's depth is known. For shapes requiring torque calculations
    (hinged gates), the location of the force the center of pressure
    must be computed separately from the second moment of area, and it
    lies at or below the centroid.
  `,
  examples: [
    "Pressure at 5 m depth in freshwater: P = (1000)(9.8)(5) = 49,000 Pa (gauge)",
    "Force on rectangular wall: width 4 m, height 3 m, top at surface → F = (1/2)(1000)(9.8)(4)(9) = 176,400 N",
    "Rectangle force via centroid: F = ρg · (H/2) · (wH) = (1/2) ρg w H²",
    "Triangle apex at surface, base b at depth H: w(y) = (b/H) y, F = ρg ∫₀^H y·(b/H)y dy = (1/3) ρg b H²",
    "Triangle apex at surface, b = 6 m, H = 4 m: F = (1/3)(1000)(9.8)(6)(16) = 313,600 N",
    "Triangle base at surface, apex at depth H: w(y) = b(1 − y/H), F = ρg ∫₀^H y·b(1−y/H) dy = (1/6) ρg b H²",
    "Triangle base at surface, b = 6 m, H = 4 m: F = (1/6)(1000)(9.8)(6)(16) = 156,800 N",
    "Semicircle (flat edge at surface, radius R): w(y) = 2√(R²−y²), F = ρg ∫₀^R y·2√(R²−y²) dy = (2/3) ρg R³",
    "Semicircle R = 3 m: F = (2/3)(1000)(9.8)(27) = 176,400 N",
    "Trapezoid (a at surface, b at depth H): w(y) = a + (b−a)(y/H), F = ρg H²(a + 2b)/6",
    "Trapezoid a = 2, b = 4, H = 3: F = (1000)(9.8)(9)(2+8)/6 = 147,000 N",
    "Gate hinged at top edge (at surface), rectangle width w height H: torque τ = ρg w H³/3; center of pressure ȳ_cp = 2H/3",
    "Rectangle w = 2, H = 4 hinged at top: F = 156,800 N, τ ≈ 418,133 N·m, ȳ_cp = 8/3 ≈ 2.67 m",
    "Centroid shortcut: F = ρg ȳ A verify the integral answer against the centroid formula",
    "Centroid depths: rectangle H/2; triangle apex-up 2H/3; triangle base-up H/3; semicircle 4R/(3π)",
    "Pressure formula: P = ρ g h (gauge pressure)",
    "Absolute pressure: P_abs = P_atm + ρgh (P_atm ≈ 101,325 Pa)",
    "Differential force: dF = P(y) · w(y) dy = ρg y w(y) dy",
    "Total force: F = ρg ∫ₐᵇ y w(y) dy, where a is top depth, b is bottom depth",
    "Torque about hinge at depth d: τ = ρg ∫ₐᵇ (y − d) · y · w(y) dy",
    "Center of pressure: ȳ_cp = τ_surface / F = ∫ y² w dy / ∫ y w dy",
    "Densities: freshwater 1000 kg/m³, seawater ~1025, mercury ~13,600, oil ~800–900",
    "Units: P in Pa, F in N, τ in N·m, ρ in kg/m³, g in m/s², y in m",
    "Pressure vs force: pressure is a point quantity (intensity), force is the integrated total",
    "Pressure acts in all directions (Pascal's principle) the horizontal force on a vertical plate comes from this",
    "Gauge vs absolute: gauge pressure is ρgh (net liquid pressure); absolute adds atmospheric pressure",
    "Width functions: rectangle constant; triangle apex-up (b/H)y; triangle base-up b(1−y/H); semicircle 2√(R²−y²); trapezoid a+(b−a)y/H",
    "Step-by-step: sketch → depth variable → w(y) → P(y)=ρgy → dF → integrate → evaluate → sanity check via F=ρg·ȳ·A",
    "Common error: measuring depth from bottom instead of surface convert h = total_depth − y_from_bottom",
    "Common error: forgetting g pressure is ρgh, not ρh",
    "Common error: using wrong density (freshwater vs. seawater vs. mercury)",
    "Common error: confusing pressure with force (Pa vs. N)",
    "Common error: using P·A on a vertical surface when pressure varies",
    "Common error: getting w(y) wrong draw the shape, use similar triangles",
    "Common error: wrong limits of integration use depths of the submerged portion's top and bottom",
    "Common error: computing force but not torque for a hinged gate",
    "Common error: confusing centroid (geometric center) with center of pressure (where the resultant acts deeper)",
    "Common error: forgetting units answer should be in N (force) or N·m (torque), not Pa",
    "Common error: inconsistent units convert everything to SI before integrating",
    "Inclined surface: effective width is w(y)·sin θ (projected onto a vertical plane)",
  ],
};

export default topic;