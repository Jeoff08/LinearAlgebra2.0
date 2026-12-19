// filename: center-of-mass-of-a-rod.ts

const topic = {
  id: "center-of-mass-of-a-rod",
  title: "Center of Mass of a Rod A Calculus Perspective",
  summary:
    "The point x̄ at which a one-dimensional rod would balance, defined as the mass-weighted average position x̄ = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx). This treatment develops the linear-density concept, the mass element dm = ρ(x) dx, the total-mass integral, the first moment M = ∫ₐᵇ x ρ(x) dx, the weighted-average interpretation of x̄, the derivation of the midpoint formula for uniform rods, the symmetry principle, the relationship to discrete point masses, the physical meaning as a balance point and point-mass equivalent, the analogy with the two-dimensional plane region, and the applications to stability, equilibrium, and rigid-body motion.",
  details: `
The center of mass of a rod is the point where the rod would balance if supported there. For a rod of varying density, this point must be computed by integration it is not simply the midpoint. The mass-weighted average structure, x̄ = M/m, is the one-dimensional prototype of the center-of-mass concept, and the pattern generalises to plane regions and to solid volumes.

The one-sentence idea:

  The center of mass of a rod is the mass-weighted average of the positions
  of all its mass elements: x̄ = (∫ x dm) / (∫ dm), where dm = ρ(x) dx.

The one-formula summary:

  Mass element:       dm = ρ(x) dx.
  Total mass:         m = ∫ₐᵇ ρ(x) dx.
  First moment:       M = ∫ₐᵇ x ρ(x) dx.
  Center of mass:     x̄ = M / m = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).

  Uniform rod (ρ constant):  x̄ = (a + b) / 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT THE CENTER OF MASS MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The center of mass of a rod is the point at which the mass of the rod can be considered to be concentrated for purposes of analysing its behaviour under forces and its motion.

  BALANCE INTERPRETATION:

    If you support the rod at its center of mass, it balances no net torque
    tends to rotate it in one direction or the other. The mass on one side
    of the pivot exerts exactly the same torque (in the opposite sense) as
    the mass on the other side.

  POINT-MASS EQUIVALENT:

    For translational motion, the rod behaves as though all its mass were
    concentrated at the center of mass. The equation F = ma applies to the
    center of mass regardless of whether the object is a point particle, a
    rod, or a more complicated body.

  ROTATION POINT:

    For rotation about an axis through the center of mass, the rod's
    rotational behaviour is simplest the center of mass is the natural
    pivot for rotation when no external torque is applied.

A concrete illustration: imagine a wooden ruler balanced on your finger. There is a specific point where the ruler sits level without tipping that point is its center of mass. If you shift your finger slightly toward one end, that end dips; if you shift it toward the other, the other end dips. The balance point is where both tendencies are equal.

For a uniform rod, the center of mass is at the midpoint by symmetry. For a nonuniform rod, the center of mass shifts toward the denser region the balance point moves to where the mass is heavier.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. UNIFORM RODS THE SYMMETRIC CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A uniform rod has the same linear density throughout its length: ρ(x) = ρ₀ (a constant).

  For a uniform rod, the center of mass is exactly the midpoint:

    x̄ = (a + b) / 2.

  Proof:

    The total mass is:
      m = ∫ₐᵇ ρ₀ dx = ρ₀ (b − a).

    The moment is:
      M = ∫ₐᵇ x ρ₀ dx = ρ₀ (x²/2)ₐᵇ = ρ₀ (b² − a²)/2 = ρ₀ (b − a)(b + a)/2.

    The center of mass is:
      x̄ = M / m = [ρ₀ (b − a)(b + a)/2] / [ρ₀ (b − a)]
                = (b + a)/2 = (a + b)/2.

    The constant ρ₀ cancels the center of mass is independent of the
    material's density, provided the density is uniform.

  Examples:

    Rod from x = 0 to x = 10: x̄ = (0 + 10)/2 = 5.
    Rod from x = −2 to x = 8: x̄ = (−2 + 8)/2 = 3.
    Rod from x = 1 to x = 4: x̄ = (1 + 4)/2 = 2.5.

  Intuition: symmetry forces the balance point to the midpoint. The left half
  and the right half of a uniform rod are mirror images, so the balance must
  lie at the geometric centre. There is no reason for the balance to favour
  one side over the other.

In introductory physics, uniform rods are assumed unless the problem states otherwise. The midpoint formula then applies without any integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. NONUNIFORM RODS WHY CALCULUS IS NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A nonuniform rod has a variable linear density: ρ(x) is a function of position.

Common physical reasons for nonuniformity:

  • Variable thickness. A rod that tapers thick at one end, thin at the
    other has higher density at the thick end (assuming the same material).

  • Different materials. A rod joined from two materials (e.g. a weighted
    baton) has a density that changes abruptly or smoothly along its length.

  • Non-uniform material. Even a single material might have density that
    varies due to manufacturing, temperature gradient, or internal structure.

  • A physical model. In some problems, the density is specified by a
    formula (e.g. ρ(x) = x + 1) to model a gradual thickening or a
    thermal gradient.

For a nonuniform rod, the center of mass is no longer the midpoint it shifts toward the denser region. Specifically:

  • If ρ(x) increases with x (denser on the right), x̄ > (a + b)/2.
  • If ρ(x) decreases with x (denser on the left), x̄ < (a + b)/2.

Computing the exact shift requires integration. The uniform formula x̄ = (a+b)/2 fails when ρ varies, because the mass is no longer symmetrically distributed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. LINEAR DENSITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Linear density is the mass per unit length of a rod:

  ρ(x) = mass per unit length at position x.

  Units: kg/m, g/cm, lb/ft, etc.

  Notation: ρ(x), sometimes δ(x) or λ(x).

Properties:

  • ρ(x) ≥ 0 for all x (density is non-negative).
  • If ρ is constant, the rod is uniform.
  • If ρ varies, the rod is nonuniform.
  • The total mass is the integral of ρ over the rod's length.

Examples:

  ρ(x) = 2.       The rod has 2 kg/m everywhere (uniform, 2 kg per metre).
  ρ(x) = x + 1.   The density at x is x + 1 kg/m; increases linearly.
  ρ(x) = e^x.     The density grows exponentially (very dense at the right).
  ρ(x) = 1/x.     The density decreases; dense at the left (but undefined at 0).

The linear density completely characterises the mass distribution of the rod. Given ρ(x) and the interval [a, b], both the mass and the center of mass are determined by integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE MASS ELEMENT dm = ρ(x) dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The infinitesimal mass element is the foundation of the whole computation.

  Consider a tiny segment of the rod, from position x to x + dx.

  Its length is dx.
  Its mass is approximately ρ(x) · dx:

    dm = ρ(x) dx.

  As dx → 0, this becomes exact the mass of an infinitesimal segment.

Why this is justified:

  • For a uniform segment of length dx, the mass is exactly ρ · dx.
  • For a nonuniform rod, ρ varies over the segment, but as the segment
    shrinks, ρ(x) becomes an increasingly accurate approximation to the
    average density over the segment.
  • In the limit dx → 0, the approximation becomes exact this is the
    standard argument for the integral.

The mass element captures the "amount of matter" in each infinitesimal slice. Everything else total mass, moment, center of mass is built from dm.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. TOTAL MASS m = ∫ₐᵇ ρ(x) dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The total mass is the sum of all the infinitesimal mass elements:

  m = ∫ₐᵇ ρ(x) dx.

Interpretation: this is the integral of the density over the length of the rod. It accumulates the mass-per-length into a total mass.

Special case uniform rod:

  If ρ(x) = ρ₀ (constant), then:
    m = ρ₀ ∫ₐᵇ dx = ρ₀ (b − a).

  The mass is the density times the length. This is exactly what intuition
  would suggest a uniform rod of density 3 kg/m and length 4 m has mass
  12 kg.

Worked example: ρ(x) = x + 1 on [0, 4].

  m = ∫₀⁴ (x + 1) dx = [x²/2 + x]₀⁴ = (8 + 4) − (0 + 0) = 12.

  The total mass is 12 (kg, if ρ is in kg/m and x in metres).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE MOMENT M = ∫ₐᵇ x ρ(x) dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The moment of the rod about the origin is the mass-weighted sum of positions:

  M = ∫ₐᵇ x ρ(x) dx = ∫ₐᵇ x dm.

Each mass element dm at position x contributes x · dm to the moment. Elements far from the origin contribute more; elements near the origin contribute less. The total moment measures how "spread out" the mass is relative to the origin.

  UNITS:

    The moment has units of mass × length (e.g. kg·m). This is the units of
    torque, which is not a coincidence the moment is exactly the quantity
    that appears in torque calculations when you take the center of mass
    as the reference point.

  SIGN:

    For a rod extending from a to b with a ≥ 0, M > 0 (all mass is on the
    positive side of the origin).

    If the rod extends across the origin (e.g. from −2 to 3), M may be
    positive, negative, or zero depending on the mass distribution. If the
    center of mass is at 0, then M = 0.

  ROLE:

    The moment is the numerator of the center-of-mass formula. It is the
    "weighted sum of positions" that gets normalised by the total mass to
    give the average position.

Worked example: ρ(x) = x + 1 on [0, 4].

  M = ∫₀⁴ x(x + 1) dx = ∫₀⁴ (x² + x) dx
    = [x³/3 + x²/2]₀⁴
    = (64/3 + 8) − 0
    = 64/3 + 24/3
    = 88/3.

  The moment is 88/3 (kg·m).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE CENTER-OF-MASS FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The center of mass is the ratio of the moment to the total mass:

  x̄ = M / m = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).

  NUMERATOR: the moment M the weighted sum of positions.
  DENOMINATOR: the total mass m the normalisation.
  RATIO: the weighted average position.

This is a *weighted average*: each position x is weighted by the mass dm = ρ(x) dx at that position. Positions with more mass (larger ρ) contribute more to the average. Positions with less mass contribute less.

The structure is the same as the discrete weighted average:

  Discrete:  x̄ = Σ xᵢ mᵢ / Σ mᵢ.

  Continuous: x̄ = ∫ x ρ(x) dx / ∫ ρ(x) dx.

In the discrete case, each mass mᵢ sits at a specific position xᵢ. In the continuous case, the mass is spread out as dm = ρ(x) dx, and the sum becomes an integral.

Worked example: ρ(x) = x + 1 on [0, 4].

  x̄ = M / m = (88/3) / 12 = 88/36 = 22/9 ≈ 2.444.

  The center of mass is at x̄ ≈ 2.444. Since the rod extends from 0 to 4,
  the midpoint is 2. The center of mass is to the right of the midpoint,
  consistent with the density ρ(x) = x + 1 increasing toward the right.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WHY THE FORMULA IS A WEIGHTED AVERAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The weighted-average structure is best understood by comparing with the discrete case.

  DISCRETE EXAMPLE:

    Suppose you have two masses:
      m₁ = 1 kg at x₁ = 1.
      m₂ = 9 kg at x₂ = 8.

    Total mass: m = m₁ + m₂ = 10 kg.

    Moment: M = x₁ m₁ + x₂ m₂ = (1)(1) + (8)(9) = 1 + 72 = 73 kg·m.

    Center of mass: x̄ = M/m = 73/10 = 7.3.

    The center of mass is at 7.3 much closer to 8 (the heavier mass)
    than to 1 (the lighter mass). This makes sense: the heavy mass dominates
    the balance point.

  CONTINUOUS GENERALISATION:

    Replace discrete masses mᵢ with infinitesimal elements dm = ρ(x) dx.
    Replace the sum Σ with the integral ∫. The formula becomes:

      x̄ = (∫ x ρ(x) dx) / (∫ ρ(x) dx).

    The principle is identical more mass contributes more to the average.

PHYSICAL INTERPRETATION OF THE BALANCE:

  Suppose the rod is supported at x̄. The torque from the mass to the left
  equals the torque from the mass to the right:

    ∫ₐ^{x̄} (x̄ − x) ρ(x) dx = ∫_{x̄}ᵇ (x − x̄) ρ(x) dx.

  Expanding both sides and using the definition of x̄, both sides equal zero
 confirming that the rod balances at x̄.

The "pull" of each mass element on the balance point is proportional to dm times its distance from the pivot. The center of mass is the point where all these pulls cancel.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE UNIFORM ROD (VERIFIES MIDPOINT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the center of mass of a uniform rod from x = 0 to x = 6 with density ρ(x) = 4.

  Step 1 Total mass.

    m = ∫₀⁶ 4 dx = [4x]₀⁶ = 24.

  Step 2 Moment.

    M = ∫₀⁶ x · 4 dx = 4 ∫₀⁶ x dx = 4 [x²/2]₀⁶ = 4 · 18 = 72.

  Step 3 Center of mass.

    x̄ = M / m = 72 / 24 = 3.

  Result: x̄ = 3.

  Check: the midpoint of [0, 6] is (0 + 6)/2 = 3. ✓

  This confirms the general rule: for a uniform rod, the center of mass
  is at the midpoint, regardless of the constant density value. The 4 in
  ρ(x) = 4 cancels in the ratio M/m (the numerator gets multiplied by 4 and
  the denominator gets multiplied by 4).

  Additional check: if we doubled the density to ρ(x) = 8, we would get
  m = 48, M = 144, x̄ = 3 the same center of mass. The constant density
  never affects the center of mass for a uniform rod.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE NONUNIFORM ROD (DENSITY INCREASES RIGHT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the center of mass of a rod from x = 0 to x = 4 with density ρ(x) = x + 1.

  Step 1 Total mass.

    m = ∫₀⁴ (x + 1) dx = [x²/2 + x]₀⁴ = (16/2 + 4) − 0 = 8 + 4 = 12.

  Step 2 Moment.

    M = ∫₀⁴ x(x + 1) dx = ∫₀⁴ (x² + x) dx
      = [x³/3 + x²/2]₀⁴
      = (64/3 + 8) − 0
      = 64/3 + 24/3
      = 88/3.

  Step 3 Center of mass.

    x̄ = M / m = (88/3) / 12 = 88/36 = 22/9 ≈ 2.444.

  Result: x̄ = 22/9 ≈ 2.44.

Structural observations:

  • The midpoint of [0, 4] is 2. The center of mass is 2.44, which is to
    the right of the midpoint as expected, because the density ρ(x) = x + 1
    increases toward the right (heavier on the right side).

  • The shift is about 0.44 units. This is a modest shift the density
    varies only by a factor of (4+1)/(0+1) = 5 across the rod. A stronger
    density variation (e.g. ρ(x) = x³ + 1) would shift the center of mass
    further toward the right.

  • The mass is 12 (for density in kg/m, mass in kg). The moment is 88/3
    kg·m. The center of mass is 22/9 metres from the origin.

  • Sanity check: x̄ lies within the rod [0, 4]. ✓ (The center of mass of a
    rod always lies within the rod if the density is non-negative and
    continuous on the interval.)

  • Exact vs. approximate: 22/9 is exact. 2.44 is approximate (2.4444...).
    Prefer exact fractions in the final answer unless a decimal is requested.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE DENSITY DECREASES RIGHT (LEFT-HEAVY ROD)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the center of mass of a rod from x = 0 to x = 4 with density ρ(x) = 5 − x (denser on the left, lighter on the right).

  Step 1 Total mass.

    m = ∫₀⁴ (5 − x) dx = [5x − x²/2]₀⁴ = (20 − 8) − 0 = 12.

  Step 2 Moment.

    M = ∫₀⁴ x(5 − x) dx = ∫₀⁴ (5x − x²) dx
      = [5x²/2 − x³/3]₀⁴
      = (5·16/2 − 64/3) − 0
      = (40 − 64/3)
      = 120/3 − 64/3
      = 56/3.

  Step 3 Center of mass.

    x̄ = M / m = (56/3) / 12 = 56/36 = 14/9 ≈ 1.556.

  Result: x̄ = 14/9 ≈ 1.56.

Structural observations:

  • The midpoint of [0, 4] is 2. The center of mass is 1.56, which is to
    the LEFT of the midpoint as expected, because the density ρ(x) = 5 − x
    decreases toward the right (heavier on the left).

  • The shift is about 0.44 units to the left comparable in magnitude to
    the previous example's shift to the right (which makes sense: the two
    densities ρ(x) = x + 1 and ρ(x) = 5 − x are mirror images in some sense,
    and both have the same "spread" across the rod).

  • Verification by symmetry: if we reflect the rod from 0 to 4 to a rod
    from −4 to 0 and use density ρ(x) = x + 5 (mirror of ρ(x) = 5 − x),
    the center of mass should be at −22/9 (mirror of the previous example's
    +22/9). Indeed, on [−4, 0] with density x + 5, a similar computation
    gives x̄ = −22/9, and reflecting back gives 22/9 on [0, 4]... wait, that
    doesn't match.

  Let me recompute: the mirror of ρ(x) = 5 − x on [0, 4] is ρ'(t) = 5 + t on
  [−4, 0], where t = −x. The center of mass on [−4, 0] with ρ'(t) = t + 5:

    m' = ∫_{−4}^0 (t + 5) dt = [t²/2 + 5t]_{−4}^0 = 0 − (8 − 20) = 12. ✓
    M' = ∫_{−4}^0 t(t + 5) dt = [t³/3 + 5t²/2]_{−4}^0 = 0 − (−64/3 + 40) = 64/3 − 40 = 64/3 − 120/3 = −56/3.
    x̄' = M'/m' = (−56/3)/12 = −14/9 ≈ −1.556.

  Reflect back: x̄ = −x̄' = 14/9. ✓

  So the mirror symmetry works correctly the center of mass of the
  mirrored rod is at the mirror image of the original.

  • The answer is exact: 14/9. It lies within the rod [0, 4]. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. IMPORTANT CASES PREDICTING THE SHIFT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before doing any integration, you can often predict where the center of mass lies relative to the midpoint.

  CASE 1 CONSTANT DENSITY:

    ρ(x) = c (constant).
    x̄ = (a + b)/2.

    The center of mass is exactly the midpoint.

  CASE 2 DENSITY INCREASES TO THE RIGHT:

    ρ(x) increases as x increases (e.g. ρ(x) = x, ρ(x) = e^x, ρ(x) = x³).
    More mass on the right.
    x̄ > (a + b)/2.

    The center of mass shifts to the right of the midpoint.

  CASE 3 DENSITY DECREASES TO THE RIGHT:

    ρ(x) decreases as x increases (e.g. ρ(x) = 1 − x/4, ρ(x) = e^(−x)).
    More mass on the left.
    x̄ < (a + b)/2.

    The center of mass shifts to the left of the midpoint.

  CASE 4 SYMMETRIC DENSITY ABOUT THE MIDPOINT:

    If ρ(a + h) = ρ(b − h) for all h (density is symmetric about the
    midpoint (a+b)/2), then x̄ = (a + b)/2 the center of mass is at the
    midpoint by symmetry.

    Example: ρ(x) = 1 + sin(π(x − a)/(b − a)) on [a, b] symmetric about
    the midpoint gives x̄ = (a + b)/2.

These predictions are useful as sanity checks on your integration results. If the density increases to the right but your computed x̄ is less than the midpoint, you have an algebra error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. SYMMETRY THE SHORTCUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If the rod and its density are symmetric about the midpoint, the center of mass is at the midpoint no integration required.

  SYMMETRY CONDITION:

    ρ(a + h) = ρ(b − h)   for all h ∈ [0, (b − a)/2].

    Equivalently: ρ is symmetric about the vertical line x = (a + b)/2.

  CONSEQUENCE:

    x̄ = (a + b)/2.

  PROOF (sketch):

    Under the substitution u = a + b − x (reflection about the midpoint),
    the interval [a, b] maps to itself and the density maps to itself
    (ρ(u) = ρ(x)). The moment transforms:

      M = ∫ₐᵇ x ρ(x) dx.

    Let u = a + b − x, so x = a + b − u, dx = −du. As x goes from a to b,
    u goes from b to a.

      M = ∫_b^a (a + b − u) ρ(a + b − u) (−du)
        = ∫ₐᵇ (a + b − u) ρ(u) du     (flipping limits absorbs the minus sign)
        = (a + b) ∫ₐᵇ ρ(u) du − ∫ₐᵇ u ρ(u) du
        = (a + b) m − M.

    So M = (a + b) m − M, i.e. 2M = (a + b) m, i.e. x̄ = M/m = (a + b)/2.

  This shows the symmetry shortcut is exact no computational effort
  required for symmetric rods.

Examples:

  • Rod from 0 to 10 with density ρ(x) = 1 (constant): symmetric → x̄ = 5.
  • Rod from 0 to 10 with density ρ(x) = 1 + sin(πx/10): symmetric about
    x = 5 → x̄ = 5.
  • Rod from −3 to 3 with density ρ(x) = 1 + cos(πx/3): symmetric about
    x = 0 → x̄ = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE ORIGIN DEPENDENCE OF THE MOMENT (AND THE ORIGIN INDEPENDENCE OF x̄)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The moment M = ∫ₐᵇ x ρ(x) dx depends on where the origin is. If you shift the origin, M changes. But the center of mass x̄ is invariant under shifts of the origin it is a property of the rod itself, not of the coordinate system.

  DEMONSTRATION:

    Suppose the rod is on [a, b] and the origin is at 0. Then:

      x̄ = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).

    Now suppose we shift the origin to a point h i.e., we use coordinates
    x' = x − h. The rod is now on [a − h, b − h] with density ρ'(x') = ρ(x' + h).
    The center of mass in the new coordinates:

      x̄' = (∫ x' ρ'(x') dx') / (∫ ρ'(x') dx').

    Using x' = x − h and ρ'(x') = ρ(x):

      x̄' = (∫ (x − h) ρ(x) dx) / (∫ ρ(x) dx)
          = (∫ x ρ(x) dx) / (∫ ρ(x) dx) − h · (∫ ρ(x) dx) / (∫ ρ(x) dx)
          = x̄ − h.

    So the center of mass in the new coordinates is the original center of
    mass minus the shift exactly the expected transformation. The *physical*
    point is the same; only its numerical coordinate changes.

  PRACTICAL CONSEQUENCE:

    You can choose the origin wherever convenient for the computation. The
    physical answer (the point x̄ on the rod) does not depend on this choice.
    Common choices:

      • Origin at the left end (a = 0): simplifies integrals.
      • Origin at the middle: uses symmetry if the rod is symmetric.
      • Origin at a natural reference point: matches the problem statement.

  WARNING:

    Do not confuse the choice of origin with the choice of physical point.
    If the problem says "the rod extends from x = 2 to x = 8," do not shift
    the origin to make a = 0 unless you want to convert back at the end.
    Either compute directly with the given coordinates, or compute with a
    convenient origin and shift back.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. ADDITIVITY RODS MADE OF PIECES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a rod is made of several segments, the total mass and total moment are the sums of the masses and moments of the segments.

  Suppose a rod is composed of two pieces:
    Piece 1 on [a, c] with mass m₁ and center of mass x̄₁.
    Piece 2 on [c, b] with mass m₂ and center of mass x̄₂.

  Then the whole rod has:

    Total mass: m = m₁ + m₂.
    Total moment: M = m₁ x̄₁ + m₂ x̄₂.
    Center of mass: x̄ = (m₁ x̄₁ + m₂ x̄₂) / (m₁ + m₂).

  This is exactly the discrete weighted-average formula applied to the two
  segments.

Worked example: a rod with a heavy end.

  Rod A: uniform, length 2, density 1, from x = 0 to x = 2.
    m_A = 2, x̄_A = 1.

  Rod B: uniform, length 2, density 5, from x = 2 to x = 4 (heavier piece).
    m_B = 10, x̄_B = 3.

  Combined rod (x = 0 to x = 4):

    m = m_A + m_B = 12.
    M = m_A x̄_A + m_B x̄_B = 2·1 + 10·3 = 2 + 30 = 32.
    x̄ = 32 / 12 = 8/3 ≈ 2.667.

  The combined center of mass is closer to the heavy piece (x̄_B = 3) than
  to the light piece (x̄_A = 1) as expected.

Additivity is useful for piecewise-defined density functions. Split the rod at the points where the density formula changes, compute the mass and center of mass of each segment separately, and combine using the weighted-average formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. PIECEWISE DENSITY A WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the center of mass of a rod from x = 0 to x = 4 with density

  ρ(x) = { 1 for 0 ≤ x ≤ 2 (light segment)
           5 for 2 < x ≤ 4 (heavy segment) }.

  Method 1 Direct integration (split into two pieces).

    Mass of left piece:
      m₁ = ∫₀² 1 dx = 2.

    Mass of right piece:
      m₂ = ∫₂⁴ 5 dx = 10.

    Total mass: m = 12.

    Moment of left piece:
      M₁ = ∫₀² x · 1 dx = [x²/2]₀² = 2.

    Moment of right piece:
      M₂ = ∫₂⁴ x · 5 dx = 5 [x²/2]₂⁴ = 5(8 − 2) = 30.

    Total moment: M = 2 + 30 = 32.

    Center of mass: x̄ = 32 / 12 = 8/3 ≈ 2.667.

  Method 2 Additivity using individual centers of mass.

    Left piece: m₁ = 2, x̄₁ = 1 (midpoint of [0, 2]).
    Right piece: m₂ = 10, x̄₂ = 3 (midpoint of [2, 4]).

    Combined: x̄ = (m₁ x̄₁ + m₂ x̄₂) / (m₁ + m₂)
               = (2·1 + 10·3) / (2 + 10)
               = 32/12 = 8/3.

  Both methods give x̄ = 8/3 ≈ 2.667, which is closer to the heavy piece.

Structural observation:

  • The center of mass is 8/3, between the midpoint of the rod (2) and the
    center of the heavy piece (3). It is closer to the heavy piece, as
    expected.

  • The "jump" in density at x = 2 requires splitting the integral at x = 2.
    This is exactly the piecewise-integration technique.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. PHYSICAL MEANING BALANCE, ROTATION, AND MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The center of mass has three distinct physical interpretations.

  BALANCE:

    If you support the rod at x̄, it balances. The torques from the two sides
    cancel exactly. This is the operational definition of "center of mass."

  POINT-MASS EQUIVALENT:

    For translational motion, the rod behaves as though all its mass were
    concentrated at x̄. Newton's second law becomes:

      F_total = m · a_cm,

    where a_cm is the acceleration of the center of mass. The distribution
    of mass affects only rotation, not translation this is a fundamental
    theorem of mechanics.

  ROTATION POINT:

    For rotation about an axis through x̄, the rod's rotational inertia is
    minimal (compared to other axes). The center of mass is the natural
    reference point for describing the rod's rotation when no external
    torque is applied. In free space, an object rotates about its center of
    mass not about any other point.

  APPLICATIONS:

    • Engineering: centre-of-gravity calculations for vehicle stability,
      bridge design, and aerospace balance.
    • Physics: rigid-body dynamics, torque problems, equilibrium conditions.
    • Sports: centre of mass in gymnastics, diving, and martial arts (body
      control depends on centre-of-mass position).
    • Biomechanics: gait analysis, posture, and balance assessment.
    • Robotics: modelling a robot as a point mass at its centre of mass
      for motion planning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE STEP-BY-STEP METHOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every center-of-mass problem for a rod follows the same procedure.

  Step 1 Identify the interval.
    Determine a and b (the endpoints of the rod).

  Step 2 Identify the density function.
    Write ρ(x). Check whether it is constant (uniform) or variable
    (nonuniform). If piecewise, note the break points.

  Step 3 Check symmetry.
    If ρ(x) is symmetric about the midpoint, then x̄ = (a + b)/2 immediately
   no integration needed. Verify before computing.

  Step 4 Compute the total mass.

    m = ∫ₐᵇ ρ(x) dx.

    If piecewise, split the integral at the break points.

  Step 5 Compute the moment.

    M = ∫ₐᵇ x ρ(x) dx.

    Same splitting rule for piecewise density.

  Step 6 Compute the center of mass.

    x̄ = M / m.

  Step 7 Sanity check.
    • Is x̄ within [a, b]? (It should be, since ρ ≥ 0.)
    • If ρ increases to the right, is x̄ > (a+b)/2?
    • If ρ is uniform, does x̄ = (a+b)/2?
    • If symmetric about the midpoint, does x̄ = (a+b)/2?

The procedure is the same whether the density is a constant, a polynomial, an exponential, or a piecewise function. The only variation is the integration difficulty.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Assuming the center of mass is always at the midpoint.
    Only true for uniform rods (or symmetric density). A rod with density
    ρ(x) = x + 1 on [0, 4] has x̄ = 22/9 ≈ 2.44, not 2.

  Mistake 2: Forgetting to divide by the mass.
    The center of mass is M/m, not M alone. Reporting M (the moment) as x̄
    gives a value with the wrong units (mass·length instead of length).

  Mistake 3: Using the wrong formula for the numerator.
    Numerator is ∫ x ρ(x) dx the moment, weighted by x. Using ∫ ρ(x) dx
    (which is the mass) or ∫ x dx (which ignores density) gives a wrong
    answer.

  Mistake 4: Forgetting the constant in the numerator when density is constant.
    If ρ(x) = 4, then M = ∫ x · 4 dx = 4 ∫ x dx. Dropping the 4 gives
    M = ∫ x dx, which has the wrong scale. (However, in the ratio x̄ = M/m,
    a uniform constant cancels see Mistake 5.)

  Mistake 5: Thinking the density value affects x̄ for uniform rods.
    For a uniform rod, ρ(x) = c, and c cancels in M/m. The center of mass
    is (a+b)/2 regardless of c. A uniform rod of density 1 and a uniform
    rod of density 100 have the same center of mass.

  Mistake 6: Forgetting to split the integral for piecewise density.
    If ρ(x) has different formulas on different segments, the integral must
    be split at the break points. Integrating a single formula across the
    whole interval gives wrong mass and moment.

  Mistake 7: Getting the limits wrong.
    The integral is from a to b the endpoints of the rod. Using 0 as the
    lower limit when the rod starts at a ≠ 0 shifts the moment by an offset,
    leading to a wrong x̄.

  Mistake 8: Confusing the rod's coordinate with its physical position.
    If the rod is on [2, 8], then x̄ = 5 is the position 5 units from the
    origin a specific physical point on the rod. Not to be confused with
    "x̄ = 5 means 5 units from the rod's left end."

  Mistake 9: Sign errors when the rod crosses the origin.
    If the rod extends from −2 to 3, the moment M = ∫_{−2}^3 x ρ(x) dx may
    have positive contributions from the positive part and negative from the
    negative part. The integral handles this automatically, but algebra
    errors (forgetting the negative signs) can produce a wrong sign for M
    and a wrong x̄.

  Mistake 10: Forgetting that x̄ is a weighted AVERAGE not a sum.
    The center of mass is normalized by mass. It is between the minimum and
    maximum x-values of the rod (when ρ ≥ 0). Reporting a value outside [a, b]
    indicates an error.

  Mistake 11: Confusing center of mass with center of area.
    For a rod, "center of mass" and "centroid" coincide *if* the density
    (mass per length) is uniform. If the rod is nonuniform, they differ.
    (For a rod, "centroid" usually refers to the geometric midpoint of the
    shape the same as the uniform-density center of mass.)

  Mistake 12: Mis-applying symmetry.
    Symmetry shortcuts apply only when the density is also symmetric. A rod
    from −3 to 3 with density ρ(x) = 1 + x is NOT symmetric (it is heavier
    on the right), so x̄ ≠ 0. Computing x̄ = 0 by "symmetry" would be wrong.

  Mistake 13: Using an incorrect density for the moment.
    The moment uses x · ρ(x) dx, not ρ(x) dx. Using ρ(x) dx gives the mass,
    not the moment.

  Mistake 14: Not converting units properly.
    If ρ is in g/cm and x in metres, the units are inconsistent. Convert to
    consistent units before integrating.

  Mistake 15: Reporting a decimal when exact fractions are expected.
    The center of mass is 22/9, not 2.44 (unless a decimal is requested).
    Exact fractions preserve the precision of the answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITIONS
    Linear density:    ρ(x) = mass per unit length at position x.
    Mass element:      dm = ρ(x) dx.
    Total mass:        m = ∫ₐᵇ ρ(x) dx.
    Moment:            M = ∫ₐᵇ x ρ(x) dx.
    Center of mass:    x̄ = M / m = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).

  UNIFORM ROD
    ρ(x) = ρ₀ (constant).
    x̄ = (a + b) / 2.
    The constant ρ₀ cancels in the ratio.

  IMPORTANT CASES
    ρ increasing rightward: x̄ > (a + b)/2 (shift right).
    ρ decreasing rightward: x̄ < (a + b)/2 (shift left).
    ρ symmetric about midpoint: x̄ = (a + b)/2 (symmetry shortcut).

  SYMMETRY CONDITION
    ρ(a + h) = ρ(b − h) for all h (density symmetric about midpoint)
    ⇒ x̄ = (a + b)/2.
    Proof: the moment transforms under the reflection x → a + b − x, showing
    M = (a+b)m/2.

  ADDITIVITY (piecewise density or composite rod)
    Split at break points c:
      m = m₁ + m₂,  M = m₁ x̄₁ + m₂ x̄₂,
      x̄ = (m₁ x̄₁ + m₂ x̄₂) / (m₁ + m₂).

  ORIGIN DEPENDENCE
    M depends on the choice of origin.
    x̄ is invariant under shifting the origin it is the physical position
    of the balance point.

  PHYSICAL MEANING
    Balance point: supporting at x̄ balances the rod.
    Point-mass equivalent: F = m a_cm for translational motion.
    Rotation point: natural pivot for free rotation.

  STEP-BY-STEP PROCEDURE
    1. Identify interval [a, b].
    2. Identify density ρ(x) (uniform, variable, or piecewise).
    3. Check symmetry (shortcut if applicable).
    4. Compute m = ∫ρ dx.
    5. Compute M = ∫xρ dx.
    6. Compute x̄ = M/m.
    7. Sanity-check x̄ (within [a, b], on the correct side of midpoint,
       respects symmetry).

  STANDARD EXAMPLES
    Uniform [0, 6], ρ = 4:  m = 24, M = 72, x̄ = 3.
    ρ(x) = x + 1 on [0, 4]:  m = 12, M = 88/3, x̄ = 22/9 ≈ 2.44 (shift right).
    ρ(x) = 5 − x on [0, 4]:  m = 12, M = 56/3, x̄ = 14/9 ≈ 1.56 (shift left).
    Piecewise ρ = {1 on [0,2]; 5 on [2,4]}:  m = 12, M = 32, x̄ = 8/3 ≈ 2.67
      (heavy piece dominates).

  ANALOGIES
    Rod (1D): x̄ = (∫xρ dx)/(∫ρ dx). One coordinate.
    Plane region (2D): (x̄, ȳ) = (M_y/m, M_x/m). Two coordinates.
    Solid (3D): (x̄, ȳ, z̄) = (M_yz/m, M_xz/m, M_xy/m). Three coordinates.
    Same weighted-average principle at each dimension.

  CONNECTIONS
    Definite integrals: everything is a single integral over [a, b].
    Weighted average: x̄ is the mass-weighted average of position.
    Physics: balance, torque, translational equivalence, rigid-body dynamics.
    Engineering: centre of gravity, stability, structural design.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The center of mass of a rod is the point at which the rod would balance.
  It is the mass-weighted average of the positions of all the rod's mass
  elements: x̄ = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx).

The five operational truths:

  1. Center of mass = weighted average of position.
       The formula x̄ = M/m is a mass-weighted average: sum of (position ×
       mass) divided by total mass. Each mass element dm at position x
       contributes x · dm to the moment; the moment divided by the total
       mass gives the average position. This is the one-dimensional prototype
       of every center-of-mass formula.

  2. Uniform density → midpoint by symmetry.
       For a uniform rod (constant ρ), the center of mass is (a + b)/2. This
       follows from symmetry there is no reason for the balance to favour
       one side. The constant density cancels in the ratio M/m. This is the
       simplest case and the one most often assumed in introductory problems.

  3. Nonuniform density shifts the balance point.
       If ρ increases toward one side, the center of mass shifts toward
       that side. The heavier side "pulls" the balance point toward it. The
       exact shift requires integration the density function determines
       the exact position.

  4. The formula is universal.
       Whether the density is constant, linear, exponential, or piecewise,
       the same formula x̄ = M/m applies. The only variation is the integration
       technique (polynomial integration, substitution, splitting at piecewise
       breakpoints, etc.).

  5. The center of mass simplifies mechanics.
       For translational motion, the rod behaves as a point mass at x̄. For
       rotation, x̄ is the natural pivot. For balance, x̄ is where to support.
       These three physical interpretations make the center of mass one of
       the most useful concepts in classical mechanics.

The connection to the rest of calculus:

  The center of mass of a rod is the one-dimensional entry point into a
  family of concepts that generalise to higher dimensions:

    • Rod (1D): one coordinate x̄, mass dm = ρ(x) dx, moment M = ∫xρ dx.
    • Plane region (2D): two coordinates (x̄, ȳ), mass dm = ρ(x,y) dA, moments
      M_x = ∬yρ dA and M_y = ∬xρ dA.
    • Solid (3D): three coordinates, mass dm = ρ(x,y,z) dV, three moments.

  The weighted-average structure is the same in every dimension. The
  one-dimensional case develops the intuition every higher-dimensional
  formula is a direct extension of x̄ = M/m with more coordinates and more
  integrals.

  Beyond center of mass, the same integration techniques are used for:

    • Moments of inertia (for rotation).
    • Centroids of areas and volumes.
    • Expected values in probability (E[X] = ∫ x p(x) dx).
    • Centre of gravity in engineering.

  The single most important formula:
    x̄ = (∫ₐᵇ x ρ(x) dx) / (∫ₐᵇ ρ(x) dx) = M / m.

  The single most important idea:
    The center of mass is the mass-weighted average position of the rod's
    material. For uniform density, symmetry places it at the midpoint. For
    nonuniform density, the balance shifts toward the heavier side, and
    integration determines exactly where. This is the foundational example
    of calculus applied to a physical balance problem the one-dimensional
    prototype of every center-of-mass computation in mechanics.
  `,
  examples: [
    "Uniform rod on [0, 10]: x̄ = (0+10)/2 = 5 (midpoint by symmetry)",
    "Uniform rod on [0, 6] with ρ = 4: m = 24, M = 72, x̄ = 3 (midpoint, density cancels)",
    "Nonuniform rod on [0, 4] with ρ(x) = x + 1: m = 12, M = 88/3, x̄ = 22/9 ≈ 2.44 (shift right, denser on right)",
    "Nonuniform rod on [0, 4] with ρ(x) = 5 − x: m = 12, M = 56/3, x̄ = 14/9 ≈ 1.56 (shift left, denser on left)",
    "Symmetric density about midpoint: ρ(a+h) = ρ(b−h) ⇒ x̄ = (a+b)/2 (symmetry shortcut)",
    "Piecewise density ρ = {1 on [0,2]; 5 on [2,4]}: m = 12, M = 32, x̄ = 8/3 ≈ 2.67 (heavy piece dominates)",
    "Mass element: dm = ρ(x) dx (the foundation of all center-of-mass computations)",
    "Total mass: m = ∫ₐᵇ ρ(x) dx (integral of density over the rod)",
    "Moment: M = ∫ₐᵇ x ρ(x) dx (mass-weighted sum of positions)",
    "Center of mass: x̄ = M/m = (∫ₐᵇ x ρ(x) dx)/(∫ₐᵇ ρ(x) dx)",
    "Uniform rod proof: x̄ = ρ(b²−a²)/2 / (ρ(b−a)) = (a+b)/2 (density cancels)",
    "Weighted average interpretation: x̄ = Σxᵢmᵢ/Σmᵢ in the discrete limit becomes the integral formula",
    "Balance interpretation: rod supported at x̄ balances equal torque on both sides",
    "Additivity: composite rod with pieces m₁, m₂ at x̄₁, x̄₂ has x̄ = (m₁x̄₁ + m₂x̄₂)/(m₁+m₂)",
    "Symmetry proof: under reflection x → a+b−x, the moment transforms as M = (a+b)m − M, giving M = (a+b)m/2",
    "Origin invariance: x̄ is independent of origin choice (M changes, but M/m doesn't)",
    "Point-mass equivalent: F = ma_cm for translational motion of the rod",
    "Rod vs. plane region analogy: 1D formula x̄ = M/m extends to 2D (x̄, ȳ) = (M_y/m, M_x/m)",
    "Predicting shift: if ρ increases rightward, x̄ > (a+b)/2; if decreases, x̄ < (a+b)/2",
    "Common error: assuming x̄ = midpoint for nonuniform rods (only true for uniform density)",
    "Common error: forgetting to divide by mass M alone has units of mass·length, not length",
    "Common error: using ∫ρ dx instead of ∫xρ dx in the numerator (that gives mass, not moment)",
    "Common error: forgetting to split at breakpoints for piecewise density",
    "Common error: using the wrong lower limit when rod starts at a ≠ 0",
    "Common error: assuming symmetry when density is asymmetric (a symmetric-shape rod with asymmetric density has x̄ ≠ midpoint)",
    "Common error: reporting M instead of x̄ = M/m (M has wrong units)",
    "Common error: sign errors when rod crosses origin (negative contribution from left part)",
    "Common error: decimal approximations when exact fractions are expected (22/9, not 2.44)",
    "Procedure: identify interval → density → check symmetry → compute m → compute M → compute x̄ = M/m → sanity check",
    "Physical applications: balance, torque problems, centre of gravity, rigid-body dynamics, stability analysis",
  ],
};

export default topic;