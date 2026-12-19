// filename: TangentLinesOfPolarCurves.ts

const topic = {
  id: "tangent-lines-of-polar-curves",
  title: "Tangent Lines of Polar Curves",
  summary:
    "An expanded, self-contained guide to finding tangent lines to polar curves. It develops the parametric viewpoint (x = r cos θ, y = r sin θ), the product-rule derivation of dx/dθ and dy/dθ, the slope formula dy/dx = (r′ sin θ + r cos θ)/(r′ cos θ − r sin θ), the horizontal/vertical tangent conditions and their edge cases, the pole singularities, the equation of the tangent line, worked examples for circles, cards, roses, limaçons and spirals, the connection to arc length and curvature, the standard mistakes, a practice set with solutions, a quick-reference sheet, and the big idea.",
  details: `
A polar curve r = f(θ) is not written in the form y = f(x) that Cartesian
tangent-line theory assumes. To find the slope and the equation of a tangent
line at a point on a polar curve, we first re-express the curve in parametric
form via the conversion formulas

  x = r cos θ = f(θ) cos θ,
  y = r sin θ = f(θ) sin θ.

The parameter is θ. The slope of the tangent line is then the parametric slope

  dy/dx = (dy/dθ) / (dx/dθ),

which, after applying the product rule and simplifying, gives the polar-slope
formula

  dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ),

where r′ = dr/dθ. From this, the horizontal-tangent condition is the vanishing
of the numerator, the vertical-tangent condition is the vanishing of the
denominator, and the singular points (including the pole for many curves) are
where both vanish.

This guide develops the formula, its derivation, the edge cases, the equation
of the tangent line, the worked examples, the connection to arc length and
curvature, the standard mistakes, and a practice set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PREREQUISITES WHAT YOU SHOULD ALREADY KNOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before starting, be comfortable with:

  - the polar coordinate system: pole, polar axis, radius r, angle θ;
  - the conversion formulas x = r cos θ, y = r sin θ, r² = x² + y²;
  - parametric curves: x = x(t), y = y(t), slope dy/dx = (dy/dt)/(dx/dt);
  - the product rule: (uv)′ = u′v + uv′;
  - the chain rule and the derivatives of sin and cos;
  - the tangent-line equation in point-slope form: y − y₁ = m(x − x₁);
  - the standard polar curve families (circles, roses, cardioids, limaçons,
    spirals) and their basic equations;
  - the trigonometric identities sin 2θ = 2 sin θ cos θ,
    cos 2θ = cos² θ − sin² θ.

The single most important prerequisite is the parametric viewpoint: a polar
curve is a parametric curve with parameter θ, and the tangent slope is the
parametric derivative. This one insight unlocks the entire topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE BASIC IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A polar curve is given by an equation of the form

  r = f(θ).

Substituting the conversion formulas

  x = r cos θ,   y = r sin θ

gives a parametric description:

  x(θ) = f(θ) cos θ,
  y(θ) = f(θ) sin θ.

Both x and y are now functions of the same parameter θ. The slope of the
tangent line to a parametric curve is

  dy/dx = (dy/dθ) / (dx/dθ).

So a polar curve can be treated exactly like a parametric curve. This is the
central idea: polar curves are parametric curves whose parameter is the angle
θ.

At a point on the curve corresponding to parameter θ = θ₀, the tangent line
has:

  - slope m = dy/dx evaluated at θ₀;
  - passing through the point (x₀, y₀) = (f(θ₀) cos θ₀, f(θ₀) sin θ₀);
  - equation y − y₀ = m(x − x₀).

The rest of the topic is the derivation of dx/dθ, dy/dθ, the simplification to
the polar-slope formula, and the handling of the special cases (horizontal,
vertical, singular, and at the pole).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE PARAMETRIC SLOPE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a parametric curve x = x(t), y = y(t), the slope at parameter t is

  dy/dx = (dy/dt) / (dx/dt),   provided dx/dt ≠ 0.

The derivation uses the chain rule: y is a function of x through t, so
dy/dx = (dy/dt)/(dx/dt) whenever the division is well-defined.

Applying this to a polar curve with parameter θ:

  dy/dx = (dy/dθ) / (dx/dθ).

We compute dx/dθ and dy/dθ from x = r cos θ and y = r sin θ using the product
rule (because both r and cos θ, or both r and sin θ, depend on θ).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DERIVING dx/dθ AND dy/dθ THE PRODUCT RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DIFFERENTIATING x = r cos θ

  x is the product of two functions of θ: r = r(θ) and cos θ.

  By the product rule:

    dx/dθ = (dr/dθ)(cos θ) + r (d/dθ cos θ)
          = r′ cos θ + r(−sin θ)
          = r′ cos θ − r sin θ.

  So:

    dx/dθ = r′ cos θ − r sin θ.

DIFFERENTIATING y = r sin θ

  y is the product of two functions of θ: r = r(θ) and sin θ.

  By the product rule:

    dy/dθ = (dr/dθ)(sin θ) + r (d/dθ sin θ)
          = r′ sin θ + r cos θ.

  So:

    dy/dθ = r′ sin θ + r cos θ.

CRITICAL WARNING THE PRODUCT RULE IS NOT OPTIONAL

  The single most common mistake is to forget that r depends on θ. If one
  incorrectly treats r as constant, one writes dx/dθ = −r sin θ (the
  derivative of r cos θ with r constant), missing the r′ cos θ term. The
  correct derivative includes BOTH the r′ term (from the changing radius) and
  the −r sin θ term (from the changing angle). Similarly for dy/dθ.

  The product rule is the entire content of the derivation. Both r′ and r
  contribute to each derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE POLAR-SLOPE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Substitute dx/dθ and dy/dθ into the parametric slope formula:

  dy/dx = (dy/dθ) / (dx/dθ)
        = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ).

This is the polar-slope formula:

  dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ),

where r′ = dr/dθ and r = f(θ).

The formula is valid at any angle θ where the denominator is nonzero. Where
the denominator vanishes, the slope may be vertical (if the numerator is also
nonzero) or indeterminate (if the numerator also vanishes a singular point).

A COMPACT ALTERNATIVE FORM

  Some references write the slope as

    dy/dx = tan(θ + ψ),

  where ψ is the angle between the radius vector OP and the tangent line.
  The relation is tan ψ = r / r′. The form dy/dx = tan(θ + ψ) has the
  geometric interpretation that the tangent direction is the sum of the
  position angle θ and the tangent-relative-to-radius angle ψ. This form is
  occasionally handy, but the algebraic form above is the one used in
  calculations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a polar curve r = f(θ) and a point specified by θ = θ₀, follow these
steps.

STEP 1 COMPUTE r AT θ₀

  r₀ = f(θ₀).

STEP 2 COMPUTE r′ = dr/dθ

  Differentiate f with respect to θ.

STEP 3 EVALUATE r′ AT θ₀

  r′₀ = f′(θ₀).

STEP 4 COMPUTE dx/dθ AND dy/dθ AT θ₀

  dx/dθ |_{θ₀} = r′₀ cos θ₀ − r₀ sin θ₀,
  dy/dθ |_{θ₀} = r′₀ sin θ₀ + r₀ cos θ₀.

STEP 5 COMPUTE THE SLOPE m = dy/dx AT θ₀

  m = (r′₀ sin θ₀ + r₀ cos θ₀) / (r′₀ cos θ₀ − r₀ sin θ₀).

  If the denominator is zero and the numerator is nonzero, the tangent is
  vertical (slope undefined). If both numerator and denominator are zero, the
  point may be singular; examine the limit.

STEP 6 COMPUTE THE POINT (x₀, y₀)

  x₀ = r₀ cos θ₀,
  y₀ = r₀ sin θ₀.

STEP 7 WRITE THE EQUATION OF THE TANGENT LINE

  If the slope m is finite:

    y − y₀ = m(x − x₀).

  If the tangent is vertical at x = x₀:

    x = x₀.

WORKED EXAMPLE 5.1 a circle at one point
  Find the tangent line to r = 2 cos θ at θ = π/4.

  Step 1: r = 2 cos(π/4) = 2(√2/2) = √2.
  Step 2: r′ = −2 sin θ.
  Step 3: r′ at θ = π/4: −2(√2/2) = −√2.
  Step 4:
    dx/dθ = (−√2)(√2/2) − (√2)(√2/2) = −1 − 1 = −2.
    dy/dθ = (−√2)(√2/2) + (√2)(√2/2) = −1 + 1 = 0.
  Step 5: dy/dx = 0 / (−2) = 0. The tangent is horizontal.
  Step 6:
    x₀ = √2 · (√2/2) = 1,
    y₀ = √2 · (√2/2) = 1.
  Step 7: y − 1 = 0 · (x − 1) → y = 1.

  The tangent line is the horizontal line y = 1. (Check: the circle r = 2 cos θ
  has center (1, 0) and radius 1; the point (1, 1) is the top of the circle,
  where the tangent is horizontal. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. HORIZONTAL TANGENT LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tangent line is horizontal if its slope is 0. Since

  dy/dx = (dy/dθ) / (dx/dθ),

the slope is 0 when:

  dy/dθ = 0 AND dx/dθ ≠ 0.

In polar terms:

  r′ sin θ + r cos θ = 0    (numerator = 0)
  r′ cos θ − r sin θ ≠ 0    (denominator ≠ 0).

The condition "numerator = 0, denominator ≠ 0" ensures the tangent is genuinely
horizontal (not vertical and not a singular point).

SOLVING THE HORIZONTAL-TANGENT EQUATION

  The equation r′ sin θ + r cos θ = 0 must be solved for θ. In practice this
  is:

    - trigonometric if r′ and r are trig functions of θ;
    - sometimes simplified by dividing by cos θ (if cos θ ≠ 0), giving
      r′ tan θ + r = 0 → tan θ = −r/r′.

  After finding candidate angles, check dx/dθ ≠ 0 at each to exclude vertical
  tangents and singular points.

WORKED EXAMPLE 6.1 horizontal tangents of a circle
  Find the horizontal tangents of r = 2 cos θ.
    r′ = −2 sin θ.
    Condition: r′ sin θ + r cos θ = 0
              (−2 sin θ)(sin θ) + (2 cos θ)(cos θ) = 0
              −2 sin² θ + 2 cos² θ = 0
              2(cos² θ − sin² θ) = 0
              2 cos 2θ = 0
              cos 2θ = 0
              2θ = π/2 + kπ
              θ = π/4 + kπ/2.
    Candidates in [0, 2π): θ = π/4, 3π/4, 5π/4, 7π/4.
    Check dx/dθ = r′ cos θ − r sin θ = (−2 sin θ)(cos θ) − (2 cos θ)(sin θ)
                = −4 sin θ cos θ = −2 sin 2θ.
    At θ = π/4: dx/dθ = −2 sin(π/2) = −2 ≠ 0 ✓ → horizontal tangent.
    At θ = 3π/4: dx/dθ = −2 sin(3π/2) = 2 ≠ 0 ✓ → horizontal tangent.
    At θ = 5π/4: dx/dθ = −2 sin(5π/2) = −2 ≠ 0 ✓ → horizontal tangent (but
      r = 2 cos 5π/4 = −√2, so the point is at the opposite direction the
      same physical point as θ = π/4 with r = √2).
    At θ = 7π/4: dx/dθ = −2 sin(7π/2) = 2 ≠ 0 ✓ → horizontal tangent (same
      physical point as θ = 3π/4 with r = −√2 → opposite direction).
    So the circle r = 2 cos θ (center (1, 0), radius 1) has TWO horizontal
    tangents: y = 1 (top) and y = −1 (bottom). The four candidate angles
    collapse to two physical tangent lines because of the negative-r
    double-counting.

WORKED EXAMPLE 6.2 horizontal tangents of a cardioid
  Find the horizontal tangents of r = 1 + cos θ.
    r′ = −sin θ.
    Condition: r′ sin θ + r cos θ = 0
              (−sin θ)(sin θ) + (1 + cos θ)(cos θ) = 0
              −sin² θ + cos θ + cos² θ = 0
              cos² θ − sin² θ + cos θ = 0
              cos 2θ + cos θ = 0
              2 cos² θ − 1 + cos θ = 0
              2 cos² θ + cos θ − 1 = 0
              (2 cos θ − 1)(cos θ + 1) = 0
              cos θ = 1/2 or cos θ = −1.
    cos θ = 1/2 → θ = π/3 or θ = 5π/3.
    cos θ = −1 → θ = π (this gives r = 0, the cusp a singular point).
    Check dx/dθ = r′ cos θ − r sin θ = (−sin θ)(cos θ) − (1 + cos θ)(sin θ)
                = −sin θ cos θ − sin θ − sin θ cos θ = −sin θ(2 cos θ + 1).
    At θ = π/3: −sin(π/3)(2(1/2) + 1) = −(√3/2)(2) = −√3 ≠ 0 ✓ → horizontal.
    At θ = 5π/3: −sin(5π/3)(2(1/2) + 1) = −(−√3/2)(2) = √3 ≠ 0 ✓ → horizontal.
    At θ = π: dx/dθ = −sin π(2 cos π + 1) = 0 · (−1) = 0. Both numerator and
    denominator vanish at θ = π singular point (the cusp at the pole).
    Horizontal tangent lines at θ = π/3 and θ = 5π/3.
    At θ = π/3: r = 1 + 1/2 = 3/2, point (3/2 cos π/3, 3/2 sin π/3) = (3/4,
    3√3/4).
    At θ = 5π/3: r = 3/2, point (3/4, −3√3/4).
    The two horizontal tangents are y = 3√3/4 and y = −3√3/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. VERTICAL TANGENT LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tangent line is vertical if its slope is undefined. This happens when

  dx/dθ = 0 AND dy/dθ ≠ 0.

In polar terms:

  r′ cos θ − r sin θ = 0    (denominator = 0)
  r′ sin θ + r cos θ ≠ 0    (numerator ≠ 0).

The condition "denominator = 0, numerator ≠ 0" ensures a genuine vertical
tangent (not horizontal and not a singular point).

The vertical tangent line has the equation

  x = x₀,

where x₀ = r₀ cos θ₀ is the x-coordinate of the point.

WORKED EXAMPLE 7.1 vertical tangents of a circle
  Find the vertical tangents of r = 2 cos θ.
    dx/dθ = −2 sin 2θ (computed in Section 6).
    Set dx/dθ = 0: sin 2θ = 0 → 2θ = kπ → θ = kπ/2 → θ = 0, π/2, π, 3π/2.
    Check dy/dθ = r′ sin θ + r cos θ = (−2 sin θ)(sin θ) + (2 cos θ)(cos θ)
                = 2(cos² θ − sin² θ) = 2 cos 2θ.
    At θ = 0: dy/dθ = 2 cos 0 = 2 ≠ 0 ✓ → vertical tangent.
      Point: r = 2 cos 0 = 2, (x, y) = (2, 0). Tangent line x = 2.
    At θ = π/2: dy/dθ = 2 cos π = −2 ≠ 0 ✓ → vertical tangent.
      Point: r = 2 cos π/2 = 0, (x, y) = (0, 0). Tangent line x = 0 (y-axis).
      (The circle passes through the pole with a vertical tangent.)
    At θ = π: dy/dθ = 2 cos 2π = 2 ≠ 0 ✓ → vertical tangent.
      Point: r = 2 cos π = −2, (x, y) = (2, 0). Same as θ = 0 (because r is
      negative and (x, y) = (−2 cos π, −2 sin π)?? Wait: r = −2, θ = π gives
      x = −2 cos π = 2, y = −2 sin π = 0. So the point is (2, 0) again the
      same physical point as θ = 0. Double-counting due to non-uniqueness of
      polar coordinates.)
    At θ = 3π/2: dy/dθ = 2 cos 3π = −2 ≠ 0 ✓ → vertical tangent.
      Point: r = 2 cos 3π/2 = 0, (x, y) = (0, 0). Same as θ = π/2 (the pole).
    Distinct vertical tangents: x = 2 (at the point (2, 0)) and x = 0 (at the
    pole, the y-axis).
    (The circle r = 2 cos θ has center (1, 0) and radius 1. Its vertical
    tangents are x = 0 and x = 2. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. TANGENT LINES AT THE POLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The pole (r = 0) is a special place for polar curves. Many standard curves
pass through the pole (circles through the pole, cardioids, roses, limaçons,
lemniscates). At the pole, the polar-slope formula

  dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ)

often becomes 0/0 indeterminate. The tangent line must then be determined
by a limit or by using the curve's behavior near the pole.

THE KEY FACT TANGENT DIRECTION AT THE POLE

  Suppose r = f(θ) passes through the pole at θ = θ₀, i.e. f(θ₀) = 0. Then
  near θ₀, the point (r cos θ, r sin θ) ≈ (f(θ₀) cos θ₀, f(θ₀) sin θ₀) with
  f(θ₀) = 0. The tangent direction at the pole is the limit of the slope as
  θ → θ₀.

  A practical computation: substitute r(θ₀) = 0 into dx/dθ and dy/dθ:

    dx/dθ |_{θ₀} = r′(θ₀) cos θ₀ − 0 = r′(θ₀) cos θ₀,
    dy/dθ |_{θ₀} = r′(θ₀) sin θ₀ + 0 = r′(θ₀) sin θ₀.

  So the slope at the pole (when r′(θ₀) ≠ 0) is

    dy/dx |_{θ₀} = (r′(θ₀) sin θ₀) / (r′(θ₀) cos θ₀) = tan θ₀.

  This says: the tangent line at the pole is the line through the pole with
  angle θ₀ the direction of the ray at θ₀. In geometric terms, the curve
  arrives at the pole along the ray at angle θ₀.

  CAVEAT IF r′(θ₀) = 0 TOO

    If both r(θ₀) = 0 and r′(θ₀) = 0, the curve approaches the pole
    "tangentially" (the cusp of a cardioid, for example). In that case, the
    tangent direction may require a higher-order expansion and is the
    angle θ₀ (or the direction of the leading term in the Taylor expansion
    of r near θ₀).

  WORKED EXAMPLE 8.1 the pole of a circle through the pole
    r = 2 cos θ reaches the pole at θ = π/2 (r = 2 cos π/2 = 0). The tangent
    at the pole is along the ray θ = π/2 the positive y-axis so the
    tangent line is x = 0 (the y-axis). ✓
    (Check: the circle (x − 1)² + y² = 1 passes through the pole and is
    tangent to the y-axis at the pole. ✓)

  WORKED EXAMPLE 8.2 the pole of a cardioid
    r = 1 + cos θ reaches the pole at θ = π (r = 1 + cos π = 0). The tangent
    at the pole is along the ray θ = π the negative x-axis so the tangent
    line is y = 0 (the x-axis). ✓
    (Check: the cardioid has its cusp at the pole pointing leftward; the
    cusp opens along the negative x-axis.)

  WORKED EXAMPLE 8.3 the pole of a rose petal
    r = 2 sin(2θ) reaches the pole at θ = 0 (r = 2 sin 0 = 0) and at θ = π/2
    (r = 2 sin π = 0). The tangent at the pole from the first petal is along
    the ray θ = 0 the positive x-axis so the tangent is y = 0.
    The tangent at the pole from the second petal is along the ray θ = π/2
   the positive y-axis so the tangent is x = 0.
    (The rose petal passes through the pole with tangents along both axes.)

  THE GENERAL RULE

    For a curve r = f(θ) that passes through the pole at angle θ₀ (with
    f(θ₀) = 0 and f′(θ₀) ≠ 0), the tangent line at the pole is the ray at
    angle θ₀. The slope of the tangent line is tan θ₀. If the curve passes
    through the pole at multiple angles θ₀, θ₁, ..., there is one tangent
    line at the pole for each angle (the tangent lines are the rays at
    those angles).

    Distinguish carefully:
    - the TANGENT LINE at the pole for the angle θ₀ is the line through the
      pole with angle θ₀ (which is the same as θ₀ + π as a line);
    - the CURVE near the pole arrives along the ray at angle θ₀.

    If the curve has multiple pole crossings (a rose with several petals, or
    a lemniscate with two lobes), the pole has multiple tangent lines one
    per crossing angle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SINGULAR POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A singular point of a polar curve is a point where BOTH dx/dθ = 0 and
dy/dθ = 0. At such a point, the polar-slope formula is 0/0, and the tangent
line (if it exists) requires a limiting argument.

SINGULAR POINTS OFTEN OCCUR AT:

  - Cusps (e.g., the cardioid r = 1 + cos θ at θ = π, where r = 0 and
    r′ = −sin π = 0).
  - Corners where two branches of a curve meet with the same tangent.
  - The pole of curves where r has a multiple zero.

CHECKING FOR SINGULARITY

  Solve the system dx/dθ = 0 and dy/dθ = 0 simultaneously. In polar terms:

    r′ cos θ − r sin θ = 0,
    r′ sin θ + r cos θ = 0.

  Multiply the first by cos θ and the second by sin θ, then add:
    r′ cos² θ − r sin θ cos θ + r′ sin² θ + r sin θ cos θ = r′(cos² + sin²)
    = r′.
  So the system implies r′ = 0.

  Multiply the first by sin θ and the second by cos θ, then subtract:
    r′ cos θ sin θ − r sin² θ − (r′ sin θ cos θ + r cos² θ) = −r(sin² +
    cos²) = −r.
  So the system implies r = 0.

  CONCLUSION: A polar curve has a singular point precisely where BOTH r = 0
  and r′ = 0 simultaneously. (In Cartesian terms, this is a necessary
  condition; sufficiency depends on higher-order terms.)

  This is a useful diagnostic: if a point has r = 0 but r′ ≠ 0, the point is
  not singular; the tangent at the pole is well-defined and is the ray at
  angle θ₀ (Section 8). If r = 0 AND r′ = 0, the point is singular and
  requires further analysis (typically a higher-order Taylor expansion).

WORKED EXAMPLE 9.1 cardioid cusp
  r = 1 + cos θ.
  r = 0 at θ = π. r′ = −sin θ, r′ = 0 at θ = π. So r = 0 and r′ = 0
  simultaneously → singular point at (0, 0) with angle θ = π.
  This is the cusp of the cardioid.
  The tangent at the cusp: expand r near θ = π. Let θ = π + ε. Then
  cos(π + ε) = −cos ε = −(1 − ε²/2 + ...) ≈ −1 + ε²/2. So r = 1 + cos(π + ε)
  ≈ ε²/2. In Cartesian terms, x = r cos θ ≈ (ε²/2)(−1) = −ε²/2 (negative,
  small), y = r sin θ ≈ (ε²/2)(−ε) = −ε³/2 (cubic, smaller). So as ε → 0,
  the point approaches (0, 0) along the negative x-axis (x dominates y by a
  factor of ε). The tangent at the cusp is the x-axis (y = 0). ✓
  (The cusp opens along the negative x-axis, consistent with the cusp
  pointing leftward in the cardioid r = 1 + cos θ.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE A COMPLETE TANGENT-LINE PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Find the equation of the tangent line to r = 2 sin θ at θ = π/3.

Step 1 Compute r at θ = π/3.
  r = 2 sin(π/3) = 2(√3/2) = √3.

Step 2 Compute r′ = dr/dθ.
  r′ = 2 cos θ.

Step 3 Evaluate r′ at θ = π/3.
  r′ = 2 cos(π/3) = 2(1/2) = 1.

Step 4 Compute dx/dθ and dy/dθ.
  dx/dθ = r′ cos θ − r sin θ = (1)(1/2) − (√3)(√3/2) = 1/2 − 3/2 = −1.
  dy/dθ = r′ sin θ + r cos θ = (1)(√3/2) + (√3)(1/2) = √3/2 + √3/2 = √3.

Step 5 Compute the slope.
  m = dy/dx = (√3) / (−1) = −√3.

Step 6 Compute the point.
  x₀ = r cos θ = √3 · 1/2 = √3/2.
  y₀ = r sin θ = √3 · √3/2 = 3/2.
  Point: (√3/2, 3/2).

Step 7 Write the tangent line.
  y − 3/2 = −√3 (x − √3/2)
  y − 3/2 = −√3 x + 3/2
  y = −√3 x + 3.

So the tangent line is y = −√3 x + 3 (equivalently √3 x + y = 3).

Check: the point (√3/2, 3/2) satisfies the line: −√3(√3/2) + 3 = −3/2 + 3
= 3/2 = y ✓.

Geometric check: r = 2 sin θ is the circle of radius 1 centered at (0, 1).
The point (√3/2, 3/2) is on the circle (distance from (0, 1) is
√(3/4 + 1/4) = 1 ✓). The radius vector from (0, 1) to (√3/2, 3/2) is
(√3/2, 1/2), and the tangent is perpendicular to the radius. The radius slope
is (1/2)/(√3/2) = 1/√3. The tangent slope is −√3 (the negative reciprocal).
✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE ROSE CURVE SLOPE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Consider r = 2 sin(2θ). Find the general slope formula and the slope at
θ = π/6.

Step 1 r and r′.
  r = 2 sin(2θ),
  r′ = 4 cos(2θ).

Step 2 General slope formula.
  dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ)
        = (4 cos(2θ) sin θ + 2 sin(2θ) cos θ) / (4 cos(2θ) cos θ − 2 sin(2θ) sin θ).

Step 3 Evaluate at θ = π/6.
  r = 2 sin(π/3) = 2(√3/2) = √3.
  r′ = 4 cos(π/3) = 4(1/2) = 2.
  sin θ = 1/2, cos θ = √3/2.
  sin(2θ) = sin(π/3) = √3/2, cos(2θ) = cos(π/3) = 1/2.
  Numerator: 4(1/2)(1/2) + 2(√3/2)(√3/2) = 1 + 2(3/4) = 1 + 3/2 = 5/2.
  Denominator: 4(1/2)(√3/2) − 2(√3/2)(1/2) = √3 − √3/2 = √3/2.
  Slope: (5/2) / (√3/2) = 5/√3 = 5√3/3 ≈ 2.8868.

Step 4 Point.
  x₀ = √3 cos(π/6) = √3(√3/2) = 3/2.
  y₀ = √3 sin(π/6) = √3(1/2) = √3/2.
  Point: (3/2, √3/2).

Step 5 Tangent line.
  y − √3/2 = (5√3/3)(x − 3/2)
  y = (5√3/3) x − (5√3/3)(3/2) + √3/2
  y = (5√3/3) x − (5√3/2) + √3/2
  y = (5√3/3) x − 2√3.

So the tangent line is y = (5√3/3) x − 2√3.

(Note: (5√3/3) x − 2√3; at x = 3/2, y = (5√3/3)(3/2) − 2√3 = 5√3/2 − 2√3 =
5√3/2 − 4√3/2 = √3/2 = y₀ ✓.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. CONNECTION TO ARC LENGTH AND CURVATURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent-line derivation is a companion to the arc-length and curvature
formulas for polar curves.

ARC LENGTH

  In Cartesian coordinates, arc length is L = ∫ √(dx² + dy²). Substituting
  dx = (dx/dθ) dθ and dy = (dy/dθ) dθ gives

    L = ∫ √((dx/dθ)² + (dy/dθ)²) dθ.

  Using the polar-slope derivatives (Section 3):

    (dx/dθ)² + (dy/dθ)²
      = (r′ cos θ − r sin θ)² + (r′ sin θ + r cos θ)²
      = r′² cos² θ − 2r r′ cos θ sin θ + r² sin² θ
        + r′² sin² θ + 2r r′ sin θ cos θ + r² cos² θ
      = r′² (cos² θ + sin² θ) + r² (sin² θ + cos² θ)
      = r′² + r².

  Therefore:

    L = ∫ₐᵇ √(r² + r′²) dθ.

  The same dx/dθ and dy/dθ derivatives that give the tangent slope also give
  the arc length. The two topics are two views of the same differentiation.

CURVATURE

  The curvature of a polar curve can be expressed in terms of r, r′, and r″:

    κ = |r² + 2r′² − r r″| / (r² + r′²)^(3/2).

  This formula is the polar analogue of the Cartesian curvature formula. It
  involves the same r′ term that the tangent slope uses, plus the second
  derivative r″.

SLOPE AND PARAMETRIC VIEW

  The polar-slope formula is the parametric slope formula in disguise:

    dy/dx = (dy/dθ) / (dx/dθ).

  The derivatives dx/dθ and dy/dθ are the ones computed in Section 3. The
  entire apparatus of parametric calculus (slope, arc length, curvature,
  speed, acceleration) applies directly to polar curves with θ as the
  parameter.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TANGENT-LINE PROBLEMS

  The primary application is finding the equation of a tangent line at a
  specified point on a polar curve, either for its own sake or as a step in
  analyzing the geometry of the curve.

HORIZONTAL AND VERTICAL TANGENTS

  Finding where a curve has horizontal or vertical tangents is a common
  analysis task. The conditions "numerator = 0, denominator ≠ 0" and
  "denominator = 0, numerator ≠ 0" give the horizontal and vertical tangents,
  respectively.

PLOTTING CURVES

  Knowing where the horizontal and vertical tangents occur helps plot the
  curve accurately (these are the "top," "bottom," "left," and "right" extreme
  points of each branch).

FINDING NORMAL LINES

  The normal line to a curve at a point is perpendicular to the tangent line.
  Its slope is the negative reciprocal of the tangent slope:

    m_normal = −1 / m_tangent = −(dx/dθ)/(dy/dθ).

  The normal line's equation is y − y₀ = m_normal (x − x₀).

INTERSECTIONS OF CURVES

  Two polar curves intersect where they share a physical point. The tangent
  lines at such an intersection reveal the angle at which the curves cross.
  The angle between the two curves is the angle between their tangent lines,
  computed from the two slopes.

ARC LENGTH AND CURVATURE

  As noted in Section 12, the tangent-line derivatives feed directly into the
  arc length formula L = ∫ √(r² + r′²) dθ and the curvature formula.

KINEMATICS

  In polar coordinates, a particle moving along a curve has velocity and
  acceleration components in the radial and tangential directions. The tangent
  direction is the direction of the velocity vector; the slope dy/dx is the
  ratio of the y and x velocity components. The polar-slope formula is the
  spatial version of the velocity-direction formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. FORGETTING THE PRODUCT RULE FOR dx/dθ AND dy/dθ.
     The most common mistake. x = r cos θ is a PRODUCT of two functions of θ;
     the derivative is r′ cos θ − r sin θ, NOT −r sin θ. Similarly for y.
     Treating r as constant misses the r′ terms.

  2. DIVIDING BY ZERO WITHOUT CHECKING THE DENOMINATOR.
     In dy/dx = (dy/dθ)/(dx/dθ), if dx/dθ = 0 and dy/dθ ≠ 0, the tangent is
     vertical and the slope is undefined not 0 or "error." If both vanish,
     the point may be singular and requires a limit.

  3. CONFUSING HORIZONTAL AND VERTICAL TANGENT CONDITIONS.
     Horizontal: dy/dθ = 0 (numerator = 0), dx/dθ ≠ 0.
     Vertical:   dx/dθ = 0 (denominator = 0), dy/dθ ≠ 0.
     Swapping these gives the wrong tangent orientation.

  4. TREATING A SINGULAR POINT AS A REGULAR TANGENT.
     At a singular point (both dx/dθ = 0 and dy/dθ = 0), the slope formula is
     0/0 and no unique slope is given by the formula. The tangent may not
     exist or may require a higher-order analysis.

  5. MISSING THE TANGENT AT THE POLE.
     Many polar curves pass through the pole (r = 0). The tangent there is
     often well-defined (the ray at the crossing angle) but the slope formula
     gives 0/0. Use the r = 0 analysis (Section 8): the tangent at the pole is
     the ray at angle θ₀ where r(θ₀) = 0, provided r′(θ₀) ≠ 0.

  6. NOT CHECKING WHICH CANDIDATE ANGLES ARE GENUINE TANGENTS.
     Solving dy/dθ = 0 gives candidate angles for horizontal tangents, but
     some candidates may also have dx/dθ = 0 (singular points) or may be
     negative-r double-counts. Always check both numerator and denominator.

  7. IGNORING NEGATIVE-r DOUBLE-COUNTING.
     In polar coordinates, (−r, θ + π) is the same physical point as (r, θ).
     When finding tangent lines, the same physical tangent may appear from
     multiple (r, θ) pairs. Deduplicate: the physical tangent line is what
     matters, not the number of parameter values that produce it.

  8. MISAPPLYING THE POINT-SLOPE FORMULA AT A VERTICAL TANGENT.
     The point-slope formula y − y₀ = m(x − x₀) requires a finite slope m.
     For vertical tangents, use the form x = x₀ instead.

  9. USING THE WRONG SIGN IN dx/dθ OR dy/dθ.
     The product rule signs:
       dx/dθ = r′ cos θ − r sin θ  (MINUS on the second term),
       dy/dθ = r′ sin θ + r cos θ  (PLUS on the second term).
     The signs come from d/dθ(cos θ) = −sin θ and d/dθ(sin θ) = +cos θ.
     Reversing them gives incorrect slopes.

  10. NOT SIMPLIFYING THE SLOPE FORMULA WITH TRIG IDENTITIES.
      The raw slope formula often has sin 2θ or cos 2θ terms hidden. Using
      identities (sin 2θ = 2 sin θ cos θ, cos 2θ = cos² θ − sin² θ) can
      simplify the slope and reveal its behavior (for example, showing where
      the numerator or denominator vanishes).

  11. IGNORING THE DOMAIN OF THE CURVE.
      Some polar curves have restricted domains (for example, the lemniscate
      r² = a² cos 2θ exists only where cos 2θ ≥ 0). The tangent-line analysis
      must respect the domain; otherwise the "point" might not exist.

  12. CONVERTING THE PARAMETER WRONG AT THE POLE.
      At the pole, the polar angle θ is the direction of the tangent line
      (assuming r′(θ₀) ≠ 0). But if the curve is retraced in the opposite
      direction (r < 0 near the pole), the tangent line may flip direction by
      π. The line itself (as an undirected line) is unchanged, but the ray
      direction along which the curve approaches the pole must be determined
      by the sign of r near θ₀.

  13. FORGETTING THAT THE TANGENT LINE'S POINT MUST BE COMPUTED WITH THE
      CORRECT SIGN OF r.
      If r(θ₀) < 0, the point is (r₀ cos θ₀, r₀ sin θ₀) with the negative r
      contributing the sign. The physical point is at distance |r₀| in the
      opposite direction. Computing the point as (|r₀| cos θ₀, |r₀| sin θ₀)
      is wrong.

  14. NOT VERIFYING THE TANGENT AGAINST THE GRAPH.
      A sketch of the polar curve and the proposed tangent line confirms that
      they touch at the intended point with the intended slope. Verification
      catches sign errors and wrong points.

  15. APPLYING THE CARTESIAN TANGENT FORMULA y = f′(x₀)(x − x₀) + f(x₀) TO
      POLAR CURVES.
      The Cartesian formula assumes y = f(x), with x as the independent
      variable. Polar curves are r = f(θ), and the relationship between x and
      y involves the parameter θ. The correct procedure is to convert to
      parametric form (x(θ), y(θ)), find dy/dx via the parametric slope, and
      then use the point-slope form with the computed point (x₀, y₀) and slope.

  16. MISUSING THE POLE TANGENT RULE FOR CURVES WITH r′(θ₀) = 0.
      The rule "tangent at the pole is the ray at angle θ₀" requires
      r′(θ₀) ≠ 0. If r′(θ₀) = 0 (as at the cardioid cusp), the rule must be
      replaced by a higher-order analysis (Section 9).

  17. FORGETTING TO CHECK dx/dθ ≠ 0 FOR HORIZONTAL TANGENTS.
      The condition dy/dθ = 0 alone is not sufficient for a horizontal
      tangent; one must also have dx/dθ ≠ 0. At a point where both vanish,
      the tangent may be vertical or the point may be singular.

  18. FORGETTING TO CHECK dy/dθ ≠ 0 FOR VERTICAL TANGENTS.
      Similarly, dx/dθ = 0 alone is not sufficient; the numerator must also be
      nonzero.

  19. CONFUSING THE PARAMETER θ WITH THE POLAR ANGLE OF THE POINT.
      For a given physical point, the polar angle is ambiguous (non-uniqueness
      of polar coordinates). The parameter θ used in the tangent calculation
      must be the one that produces the point (via (r(θ) cos θ, r(θ) sin θ)).
      Different parameter values giving the same point (due to periodicity or
      negative r) are the same physical tangent.

  20. FORGETTING TO COMPUTE THE POINT BEFORE WRITING THE EQUATION.
      The tangent line requires both a slope AND a point. The point is
      (r₀ cos θ₀, r₀ sin θ₀), computed at the specific θ₀. Skipping the point
      and writing only "the tangent is y − 1 = 0(x − 1)" without checking the
      point is a recipe for errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. PRACTICE PROBLEMS WITH SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Find the slope of the tangent to r = 2 cos θ at θ = π/4.
     Solution: r = √2, r′ = −√2. dx/dθ = −2, dy/dθ = 0. Slope = 0 (horizontal).

  2. Find the equation of the tangent line to r = 2 cos θ at θ = π/4.
     Solution: Point (1, 1), slope 0. Tangent: y = 1.

  3. Find the equation of the tangent line to r = 2 cos θ at θ = π/6.
     r = 2 cos(π/6) = √3. r′ = −2 sin(π/6) = −1.
     dx/dθ = (−1)(√3/2) − (√3)(1/2) = −√3/2 − √3/2 = −√3.
     dy/dθ = (−1)(1/2) + (√3)(√3/2) = −1/2 + 3/2 = 1.
     Slope: 1/(−√3) = −√3/3.
     Point: (√3 · √3/2, √3 · 1/2) = (3/2, √3/2).
     Tangent: y − √3/2 = (−√3/3)(x − 3/2).
     Simplify: y = −(√3/3)x + (√3/3)(3/2) + √3/2
             = −(√3/3)x + √3/2 + √3/2
             = −(√3/3)x + √3.
     So y = −(√3/3)x + √3.

  4. Find the horizontal tangents of r = 2 sin θ.
     r′ = 2 cos θ. Condition: r′ sin θ + r cos θ = 0.
     (2 cos θ)(sin θ) + (2 sin θ)(cos θ) = 4 sin θ cos θ = 2 sin 2θ = 0.
     sin 2θ = 0 → θ = kπ/2 → θ = 0, π/2, π, 3π/2.
     Check dx/dθ = (2 cos θ)(cos θ) − (2 sin θ)(sin θ) = 2 cos 2θ.
     At θ = 0: dx/dθ = 2 ≠ 0 → horizontal. r = 0 → pole. Not a normal
       horizontal tangent at the pole (the tangent at the pole is the ray at
       angle θ = 0, i.e. the positive x-axis, which is horizontal so
       consistent).
     At θ = π/2: dx/dθ = 2 cos π = −2 ≠ 0 → horizontal. r = 2 sin(π/2) = 2.
       Point: (0, 2). Tangent: y = 2.
     At θ = π: dx/dθ = 2 ≠ 0 → horizontal. r = 0 → pole.
     At θ = 3π/2: dx/dθ = 2 cos 3π = −2 ≠ 0 → horizontal. r = −2.
       Point: (0, −2). Tangent: y = −2.
     Horizontal tangents: y = 2, y = −2 (and at the pole, the horizontal
     tangent y = 0 coincides with the curve's own tangent there).

  5. Find the vertical tangents of r = 2 sin θ.
     dx/dθ = 2 cos 2θ = 0 → cos 2θ = 0 → θ = π/4, 3π/4, 5π/4, 7π/4.
     Check dy/dθ = (2 cos θ)(sin θ) + (2 sin θ)(cos θ) = 4 sin θ cos θ = 2 sin 2θ.
     At θ = π/4: dy/dθ = 2 sin(π/2) = 2 ≠ 0 → vertical.
       r = 2 sin(π/4) = √2. Point: (√2 · √2/2, √2 · √2/2) = (1, 1).
       Tangent: x = 1.
     At θ = 3π/4: dy/dθ = 2 sin(3π/2) = −2 ≠ 0 → vertical.
       r = √2. Point: (−1, 1). Tangent: x = −1.
     At θ = 5π/4: dy/dθ = 2 sin(5π/2) = 2 ≠ 0 → vertical.
       r = −√2. Point: (−√2 · (−√2/2), −√2 · (−√2/2)) = (1, 1) same as θ
       = π/4 (double-count).
     At θ = 7π/4: dy/dθ = 2 sin(7π/2) = −2 ≠ 0 → vertical.
       r = −√2. Point: (−1, 1) same as θ = 3π/4.
     Vertical tangents: x = 1, x = −1.

  6. Find the tangent line to r = 2 sin θ at θ = π/3.
     r = 2 sin(π/3) = √3. r′ = 2 cos(π/3) = 1.
     dx/dθ = (1)(1/2) − (√3)(√3/2) = 1/2 − 3/2 = −1.
     dy/dθ = (1)(√3/2) + (√3)(1/2) = √3.
     Slope = −√3.
     Point: (√3 · 1/2, √3 · √3/2) = (√3/2, 3/2).
     Tangent: y − 3/2 = −√3(x − √3/2) → y = −√3 x + 3.

  7. Find the tangent line to r = 3 at any point.
     r = 3 (constant), r′ = 0. dx/dθ = −3 sin θ, dy/dθ = 3 cos θ.
     Slope = (3 cos θ)/(−3 sin θ) = −cot θ.
     At θ = 0: slope = −cot 0 = undefined (vertical). Point (3, 0). Tangent x = 3.
     At θ = π/2: slope = −cot(π/2) = 0 (horizontal). Point (0, 3). Tangent y = 3.
     At θ = π: slope = −cot π = undefined (vertical). Point (−3, 0). Tangent x = −3.
     At θ = 3π/2: slope = −cot(3π/2) = 0 (horizontal). Point (0, −3). Tangent y = −3.
     (Circle of radius 3; the four tangent lines are the sides of the bounding
     square x = ±3, y = ±3. ✓)

  8. Find the tangent line to r = θ at θ = π/2.
     r = π/2. r′ = 1.
     dx/dθ = (1) cos(π/2) − (π/2) sin(π/2) = 0 − π/2 = −π/2.
     dy/dθ = (1) sin(π/2) + (π/2) cos(π/2) = 1 + 0 = 1.
     Slope = 1/(−π/2) = −2/π.
     Point: (r cos θ, r sin θ) = ((π/2)(0), (π/2)(1)) = (0, π/2).
     Tangent: y − π/2 = (−2/π)(x − 0) → y = (−2/π)x + π/2.

  9. Find the tangent line to r = 1 + cos θ at θ = π/2.
     r = 1 + cos(π/2) = 1. r′ = −sin(π/2) = −1.
     dx/dθ = (−1)(0) − (1)(1) = −1.
     dy/dθ = (−1)(1) + (1)(0) = −1.
     Slope = (−1)/(−1) = 1.
     Point: (1 · 0, 1 · 1) = (0, 1).
     Tangent: y − 1 = 1(x − 0) → y = x + 1.

  10. Find the slope of the tangent to r = 1 + cos θ at θ = π/3.
      r = 1 + 1/2 = 3/2. r′ = −sin(π/3) = −√3/2.
      dx/dθ = (−√3/2)(1/2) − (3/2)(√3/2) = −√3/4 − 3√3/4 = −√3.
      dy/dθ = (−√3/2)(√3/2) + (3/2)(1/2) = −3/4 + 3/4 = 0.
      Slope = 0 (horizontal).
      Point: ((3/2)(1/2), (3/2)(√3/2)) = (3/4, 3√3/4).
      Tangent: y = 3√3/4.

  11. Find where r = 1 + cos θ has a vertical tangent.
      dx/dθ = r′ cos θ − r sin θ = −sin θ cos θ − (1 + cos θ) sin θ
              = −sin θ(2 cos θ + 1).
      Set = 0: sin θ = 0 (θ = 0, π) or 2 cos θ + 1 = 0 (cos θ = −1/2,
      θ = 2π/3, 4π/3).
      Check dy/dθ = r′ sin θ + r cos θ = −sin² θ + cos θ + cos² θ = cos 2θ +
      cos θ = (2 cos θ − 1)(cos θ + 1).
      At θ = 0: dy/dθ = (2(1) − 1)(1 + 1) = 2 ≠ 0 → vertical.
        r = 1 + 1 = 2. Point (2, 0). Tangent x = 2.
      At θ = π: dy/dθ = (2(−1) − 1)(−1 + 1) = 0. Singular (cusp).
      At θ = 2π/3: dy/dθ = (2(−1/2) − 1)(−1/2 + 1) = (−2)(1/2) = −1 ≠ 0 →
        vertical. r = 1 − 1/2 = 1/2. Point: ((1/2)(−1/2), (1/2)(√3/2)) = (−1/4,
        √3/4). Tangent x = −1/4.
      At θ = 4π/3: dy/dθ = (2(−1/2) − 1)(−1/2 + 1) = −1 ≠ 0 → vertical.
        r = 1/2. Point: (−1/4, −√3/4). Tangent x = −1/4.
      Vertical tangents: x = 2 (at the rightmost point (2, 0)) and x = −1/4
      (at the two points with y = ±√3/4 the "notch" of the cardioid).

  12. Find the tangent line to the circle r = 4 sin θ at θ = π/4.
      r = 4 sin(π/4) = 2√2. r′ = 4 cos(π/4) = 2√2.
      dx/dθ = (2√2)(√2/2) − (2√2)(√2/2) = 2 − 2 = 0.
      dy/dθ = (2√2)(√2/2) + (2√2)(√2/2) = 2 + 2 = 4.
      Slope undefined (vertical).
      Point: ((2√2)(√2/2), (2√2)(√2/2)) = (2, 2).
      Tangent: x = 2.

  13. Find the tangent line to r = 2 at θ = π/4.
      r = 2, r′ = 0. dx/dθ = −2 sin(π/4) = −√2. dy/dθ = 2 cos(π/4) = √2.
      Slope = √2/(−√2) = −1.
      Point: (2 cos(π/4), 2 sin(π/4)) = (√2, √2).
      Tangent: y − √2 = −(x − √2) → y = −x + 2√2.

  14. Find the horizontal tangents of the lemniscate r² = 4 cos(2θ).
      Differentiate both sides: 2r r′ = −8 sin(2θ) → r′ = −4 sin(2θ)/r.
      (Valid where r ≠ 0.)
      Horizontal condition: r′ sin θ + r cos θ = 0.
      Multiply by r: −4 sin(2θ) sin θ + r² cos θ = 0.
      Substitute r² = 4 cos(2θ): −4 sin(2θ) sin θ + 4 cos(2θ) cos θ = 0.
      Divide by 4: −sin(2θ) sin θ + cos(2θ) cos θ = 0.
      Use cos(2θ) cos θ − sin(2θ) sin θ = cos(2θ + θ) = cos 3θ.
      So cos 3θ = 0 → 3θ = π/2 + kπ → θ = π/6 + kπ/3.
      Candidates: θ = π/6, π/2, 5π/6, 7π/6, 3π/2, 11π/6.
      Check each for r real (r² = 4 cos 2θ ≥ 0, i.e. cos 2θ ≥ 0):
        θ = π/6: 2θ = π/3, cos(π/3) = 1/2 > 0 ✓. r = √2. Point: (√2 cos π/6,
          √2 sin π/6) = (√6/2, √2/2).
        θ = π/2: 2θ = π, cos π = −1 < 0 ✗ (no real r).
        θ = 5π/6: 2θ = 5π/3, cos(5π/3) = 1/2 > 0 ✓. r = √2. Point: (−√6/2, √2/2).
        θ = 7π/6: 2θ = 7π/3 = 2π + π/3, cos(π/3) = 1/2 ✓. r = √2. Point:
          (−√6/2, −√2/2).
        θ = 3π/2: 2θ = 3π, cos 3π = −1 < 0 ✗ (no real r).
        θ = 11π/6: 2θ = 11π/3 = 4π − π/3, cos(−π/3) = 1/2 ✓. r = √2. Point:
          (√6/2, −√2/2).
      Four horizontal tangents, at y = ±√2/2. (The lemniscate r² = 4 cos 2θ has
      four "corners" the tips of the two lobes where the tangent is
      horizontal. ✓)

  15. Find the slope of the tangent to r = 2 at the pole (θ such that r = 0).
      r = 2 is constant and never equals 0, so the curve does not pass through
      the pole. No pole tangent. (This is a check: the circle of radius 2
      centered at the pole does not pass through the pole.)

  16. Find the tangent at the pole for r = 3 cos θ.
      r = 0 at θ = π/2 (cos π/2 = 0). r′ = −3 sin θ, r′(π/2) = −3 ≠ 0.
      By the pole-tangent rule (Section 8), the tangent at the pole is the
      ray at angle θ = π/2 the positive y-axis. Tangent line: x = 0 (y-axis).
      Check: circle center (3/2, 0) radius 3/2 passes through pole and is
      tangent to the y-axis there. ✓

  17. Find the tangent at the pole for r = 1 + cos θ.
      r = 0 at θ = π. r′ = −sin θ, r′(π) = 0. So r = 0 AND r′ = 0 singular
      point (cusp). The tangent requires the limit analysis of Section 9; the
      tangent at the cusp is the x-axis (y = 0).

  18. Find the tangent at the pole for r = 2 sin(3θ).
      r = 0 at 3θ = kπ → θ = kπ/3 → θ = 0, π/3, 2π/3, π, 4π/3, 5π/3 (in
      [0, 2π)).
      r′ = 6 cos(3θ).
      At θ = 0: r′ = 6 ≠ 0 → tangent at pole is the ray θ = 0 (positive
        x-axis), i.e. y = 0.
      At θ = π/3: r′ = 6 cos π = −6 ≠ 0 → tangent ray θ = π/3, i.e. line
        y = √3 x (through origin, slope √3).
      At θ = 2π/3: r′ = 6 cos 2π = 6 ≠ 0 → tangent ray θ = 2π/3, i.e. line
        y = −√3 x (through origin, slope −√3).
      At θ = π: r′ = 6 cos 3π = −6 ≠ 0 → tangent ray θ = π, i.e. y = 0 (same
        line as θ = 0, opposite ray direction).
      At θ = 4π/3: r′ = 6 cos 4π = 6 ≠ 0 → tangent ray θ = 4π/3, i.e.
        y = √3 x (same line as θ = π/3).
      At θ = 5π/3: r′ = 6 cos 5π = −6 ≠ 0 → tangent ray θ = 5π/3, i.e.
        y = −√3 x (same line as θ = 2π/3).
      Three-petal rose: each petal passes through the pole with a tangent along
      the petal's direction. The three tangent lines at the pole are y = 0,
      y = √3 x, y = −√3 x. ✓

  19. Find the point of vertical tangency for r = 4 sin θ.
      dx/dθ = r′ cos θ − r sin θ = 4 cos² θ − 4 sin² θ = 4 cos 2θ.
      Set = 0: cos 2θ = 0 → θ = π/4, 3π/4, 5π/4, 7π/4.
      Check dy/dθ = 4 cos θ sin θ + 4 sin θ cos θ = 8 sin θ cos θ = 4 sin 2θ.
      At θ = π/4: dy/dθ = 4 sin(π/2) = 4 ≠ 0 ✓ vertical.
        r = 4 sin(π/4) = 2√2. Point: (2√2 · √2/2, 2√2 · √2/2) = (2, 2).
        Tangent: x = 2.
      At θ = 3π/4: dy/dθ = 4 sin(3π/2) = −4 ≠ 0 ✓ vertical.
        r = 2√2. Point: (−2, 2). Tangent: x = −2.
      At θ = 5π/4: dy/dθ = 4 sin(5π/2) = 4 ≠ 0 ✓ vertical.
        r = −2√2. Point: (2, 2) (same as θ = π/4).
      At θ = 7π/4: dy/dθ = 4 sin(7π/2) = −4 ≠ 0 ✓ vertical.
        r = −2√2. Point: (−2, 2) (same as θ = 3π/4).
      Vertical tangents: x = 2, x = −2. (Circle r = 4 sin θ has center (0, 2)
      radius 2; vertical tangents x = ±2. ✓)

  20. Find the tangent line to r = 2 sin(2θ) at θ = π/6.
      r = 2 sin(π/3) = √3. r′ = 4 cos(π/3) = 2.
      dx/dθ = (2)(√3/2) − (√3)(1/2) = √3 − √3/2 = √3/2.
      dy/dθ = (2)(1/2) + (√3)(√3/2) = 1 + 3/2 = 5/2.
      Slope = (5/2)/(√3/2) = 5/√3 = 5√3/3.
      Point: (√3 · √3/2, √3 · 1/2) = (3/2, √3/2).
      Tangent: y − √3/2 = (5√3/3)(x − 3/2).
      Simplify: y = (5√3/3)x − (5√3/3)(3/2) + √3/2 = (5√3/3)x − 5√3/2 + √3/2
             = (5√3/3)x − 2√3.

  21. Find the tangent at θ = 0 for r = 2 + 2 cos θ.
      r = 4 (the far tip of the cardioid). r′ = −2 sin 0 = 0.
      dx/dθ = (0) cos 0 − (4) sin 0 = 0.
      dy/dθ = (0) sin 0 + (4) cos 0 = 4.
      Slope undefined (vertical).
      Point: (4, 0). Tangent: x = 4. (The cardioid's far tip, where the
      tangent is vertical.) ✓

  22. Find the tangent line to r = 3 sin θ at θ = π/3.
      r = 3 sin(π/3) = 3√3/2. r′ = 3 cos(π/3) = 3/2.
      dx/dθ = (3/2)(1/2) − (3√3/2)(√3/2) = 3/4 − 9/4 = −6/4 = −3/2.
      dy/dθ = (3/2)(√3/2) + (3√3/2)(1/2) = 3√3/4 + 3√3/4 = 3√3/2.
      Slope = (3√3/2)/(−3/2) = −√3.
      Point: (3√3/2 · 1/2, 3√3/2 · √3/2) = (3√3/4, 9/4).
      Tangent: y − 9/4 = −√3(x − 3√3/4) → y = −√3 x + 9/4 + 9/4 = −√3 x + 9/2.

  23. Find the horizontal tangents of r = 2 + 2 cos θ.
      r′ = −2 sin θ.
      Condition: r′ sin θ + r cos θ = 0
      (−2 sin θ)(sin θ) + (2 + 2 cos θ)(cos θ) = 0
      −2 sin² θ + 2 cos θ + 2 cos² θ = 0
      Divide by 2: −sin² θ + cos θ + cos² θ = 0
      cos² θ − sin² θ + cos θ = 0
      cos 2θ + cos θ = 0
      2 cos² θ + cos θ − 1 = 0
      (2 cos θ − 1)(cos θ + 1) = 0
      cos θ = 1/2 → θ = π/3, 5π/3.
      cos θ = −1 → θ = π (cusp, singular point).
      At θ = π/3: r = 2 + 1 = 3, point (3/2, 3√3/2). Tangent y = 3√3/2.
      At θ = 5π/3: r = 3, point (3/2, −3√3/2). Tangent y = −3√3/2.
      (Cardioid r = 2 + 2 cos θ; far tip at (4, 0), cusp at pole (θ = π).
      The horizontal tangents are at the two "shoulder" points. ✓)

  24. Find the tangent line to r = θ at θ = π.
      r = π. r′ = 1.
      dx/dθ = (1) cos π − (π) sin π = −1 − 0 = −1.
      dy/dθ = (1) sin π + (π) cos π = 0 − π = −π.
      Slope = (−π)/(−1) = π.
      Point: (π cos π, π sin π) = (−π, 0).
      Tangent: y − 0 = π(x + π) → y = πx + π².

  25. Find the vertical tangent of r = θ at θ = 0.
      r = 0 (pole). r′ = 1.
      dx/dθ = (1) cos 0 − (0) sin 0 = 1.
      dy/dθ = (1) sin 0 + (0) cos 0 = 0.
      Slope = 0/1 = 0 (horizontal).
      At the pole, tangent is horizontal (the ray θ = 0, positive x-axis).
      (The spiral r = θ starts at the pole tangent to the positive x-axis. ✓)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PARAMETRIC VIEWPOINT
    Polar curve r = f(θ) is the parametric curve
      x(θ) = f(θ) cos θ,
      y(θ) = f(θ) sin θ,
    with parameter θ.

  SLOPE FORMULA
    r′ = dr/dθ.
    dx/dθ = r′ cos θ − r sin θ
    dy/dθ = r′ sin θ + r cos θ
    dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ)

  HORIZONTAL TANGENT
    dy/dθ = 0  ⇔  r′ sin θ + r cos θ = 0
    AND dx/dθ ≠ 0  ⇔  r′ cos θ − r sin θ ≠ 0

  VERTICAL TANGENT
    dx/dθ = 0  ⇔  r′ cos θ − r sin θ = 0
    AND dy/dθ ≠ 0  ⇔  r′ sin θ + r cos θ ≠ 0

  SINGULAR POINT
    Both dx/dθ = 0 and dy/dθ = 0  ⇔  r = 0 and r′ = 0 simultaneously
    Higher-order analysis required.

  TANGENT AT THE POLE
    If r(θ₀) = 0 and r′(θ₀) ≠ 0, the tangent at the pole is the ray at
    angle θ₀ (line through pole with slope tan θ₀).
    If r(θ₀) = 0 and r′(θ₀) = 0, the point is singular use a limit or
    higher-order expansion.

  TANGENT LINE EQUATION
    Finite slope:  y − y₀ = m(x − x₀),  where m = dy/dx at θ₀ and
                   (x₀, y₀) = (r₀ cos θ₀, r₀ sin θ₀).
    Vertical:      x = x₀.

  PRODUCT RULE WARNING
    Both r and cos θ (or sin θ) depend on θ. The derivatives are
    dx/dθ = r′ cos θ − r sin θ (NOT just −r sin θ) and
    dy/dθ = r′ sin θ + r cos θ (NOT just r cos θ).

  APPLICATIONS
    - Tangent-line equations at a specified angle.
    - Horizontal and vertical tangent locations.
    - Normal lines (perpendicular to tangent).
    - Angle of intersection between two polar curves.
    - Arc length: L = ∫ √(r² + r′²) dθ.
    - Curvature: κ = |r² + 2r′² − r r″| / (r² + r′²)^(3/2).
    - Kinematics: velocity direction along the curve.

  WORKED RESULTS (quick list)
    r = 2 cos θ at θ = π/4:  slope 0, tangent y = 1 (point (1, 1))
    r = 2 cos θ at θ = π/6:  slope −√3/3, tangent y = −(√3/3)x + √3
    r = 2 cos θ:             horizontal tangents at y = ±1 (θ = π/4, 3π/4 + kπ)
    r = 2 cos θ:             vertical tangents x = 0, x = 2 (θ = 0, π/2)
    r = 2 sin θ at θ = π/3:  slope −√3, tangent y = −√3 x + 3
    r = 2 sin θ:             horizontal tangents at y = ±2 (θ = π/2, 3π/2)
    r = 2 sin θ:             vertical tangents at x = ±1 (θ = π/4, 3π/4)
    r = 2 sin(2θ) at θ = π/6: slope 5√3/3, tangent y = (5√3/3)x − 2√3
    r = 2 sin(2θ) at θ = π/4: petal tip; tangent horizontal at (0, 2)
    r = 3 (circle at pole):  tangents x = ±3, y = ±3
    r = 1 + cos θ at θ = π/2: slope 1, tangent y = x + 1
    r = 1 + cos θ at θ = π/3: slope 0, tangent y = 3√3/4
    r = 1 + cos θ:           horizontal tangents y = ±3√3/4; vertical x = 2,
                              x = −1/4
    r = 1 + cos θ:           cusp at pole (θ = π), tangent y = 0
    r² = 4 cos 2θ:           horizontal tangents y = ±√2/2 (four points)
    r = 3 cos θ:             pole tangent x = 0 (y-axis), at θ = π/2
    r = 2 sin(3θ):           pole tangents y = 0, y = √3 x, y = −√3 x
    r = θ at θ = π/2:        slope −2/π, tangent y = (−2/π)x + π/2
    r = θ at θ = π:          slope π, tangent y = πx + π²

  COMMON MISTAKES
    - Forgetting the product rule (missing the r′ terms)
    - Dividing by zero without checking the denominator (vertical vs horizontal)
    - Confusing horizontal and vertical tangent conditions
    - Treating singular points as regular tangents
    - Missing the tangent at the pole
    - Not checking which candidate angles give genuine tangents
    - Ignoring negative-r double-counting (same physical tangent from multiple
      parameter values)
    - Using point-slope form for a vertical tangent
    - Wrong signs in dx/dθ or dy/dθ
    - Not simplifying with trig identities
    - Ignoring the domain of the curve
    - Wrong tangent direction at the pole (opposite ray due to negative r)
    - Forgetting to compute the point (with correct sign of r)
    - Not verifying the tangent against a sketch of the curve
    - Applying y = f′(x₀)(x − x₀) + f(x₀) to polar curves (must convert first)
    - Missing the r′(θ₀) = 0 exception at the pole (cusp, singular)
    - Forgetting dx/dθ ≠ 0 for horizontal tangents
    - Forgetting dy/dθ ≠ 0 for vertical tangents
    - Confusing the parameter θ with the polar angle of the point

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tangent lines to polar curves are found by treating the polar curve r = f(θ)
as a parametric curve with parameter θ. The conversion x = r cos θ, y = r sin θ
turns the polar equation into x(θ) = f(θ) cos θ, y(θ) = f(θ) sin θ, and the
slope of the tangent is the parametric derivative dy/dx = (dy/dθ)/(dx/dθ).

The five operational truths:

  1. POLAR CURVES ARE PARAMETRIC CURVES WITH θ AS THE PARAMETER.
     The whole topic reduces to the parametric slope formula dy/dx =
     (dy/dθ)/(dx/dθ), once x and y are expressed in terms of θ. This is the
     conceptual anchor: everything else is the application of the product rule
     to x = r cos θ and y = r sin θ.

  2. THE PRODUCT RULE IS THE ENTIRE DERIVATION.
     x = r cos θ is a product of r(θ) and cos θ; its derivative is
     r′ cos θ − r sin θ, with BOTH the r′ term (from the changing radius) and
     the −r sin θ term (from the changing angle). Similarly y = r sin θ gives
     r′ sin θ + r cos θ. Dropping the r′ term is the most common error.

  3. THE SLOPE FORMULA ENCODES HORIZONTAL AND VERTICAL TANGENTS.
     dy/dx = (r′ sin θ + r cos θ)/(r′ cos θ − r sin θ).
     Horizontal tangent: numerator = 0 (and denominator ≠ 0).
     Vertical tangent: denominator = 0 (and numerator ≠ 0).
     Singular point: both zero requires a limit and higher-order analysis.
     The formula is a complete classification of tangent orientations at
     regular points.

  4. THE POLE HAS ITS OWN TANGENT RULE.
     At the pole (r = 0), the slope formula often gives 0/0. When r = 0 and
     r′ ≠ 0 at angle θ₀, the tangent line is the ray at angle θ₀ (line through
     the pole with slope tan θ₀). When r = 0 and r′ = 0, the point is singular
     (cusp or similar) and the tangent requires a limit. Multiple pole
     crossings give multiple tangent lines at the pole (one per crossing
     angle). Singular points are precisely where both r = 0 and r′ = 0.

  5. THE TANGENT EQUATION USES THE POINT AND SLOPE TOGETHER.
     The tangent line is determined by the point (r₀ cos θ₀, r₀ sin θ₀) and
     the slope m = dy/dx at θ₀: y − y₀ = m(x − x₀), or x = x₀ for vertical
     tangents. Both the point and the slope must be computed at the same θ₀,
     and the sign of r₀ must be respected (negative r flips the point to the
     opposite direction).

The deeper picture: a polar curve is a parametric curve in disguise. The
derivatives dx/dθ and dy/dθ that give the tangent slope also give the arc
length element ds = √(r² + r′²) dθ, the curvature formula, the normal line,
and the angle of intersection with other curves. Mastering the parametric
viewpoint unifies all of these into a single framework the tangent slope is
just one of its immediate consequences.

The practical takeaway: when facing a tangent-line problem for a polar curve,
(a) write x = r cos θ, y = r sin θ; (b) differentiate using the product rule
to get dx/dθ and dy/dθ; (c) compute dy/dx = (dy/dθ)/(dx/dθ); (d) find the
point (r cos θ, r sin θ); (e) write the tangent line in point-slope form (or
x = x₀ for vertical). Watch for the edge cases: horizontal (numerator = 0),
vertical (denominator = 0), singular (both = 0), and the pole (r = 0,
tangent ray at θ₀). Verify against a sketch. That procedure handles every
tangent-line problem for polar curves.
  `,
  examples: [
    "r = 2 cos θ at θ = π/4 → slope = 0, tangent line y = 1 at point (1, 1)",
    "r = 2 cos θ at θ = π/6 → slope = −√3/3, tangent line y = −(√3/3)x + √3",
    "r = 2 sin θ at θ = π/3 → slope = −√3, tangent line y = −√3 x + 3",
    "r = 2 sin θ → horizontal tangents when sin(2θ) = 0 → y = 2, y = −2 (and pole)",
    "r = 2 sin θ → vertical tangents when cos(2θ) = 0 → x = 1, x = −1",
    "r = 2 sin(2θ) → slope formula: (4 cos(2θ) sin θ + 2 sin(2θ) cos θ) / (4 cos(2θ) cos θ − 2 sin(2θ) sin θ)",
    "r = 2 sin(2θ) at θ = π/6 → slope = 5√3/3, tangent line y = (5√3/3)x − 2√3",
    "r = 3 → circle at pole; tangents x = ±3, y = ±3 (at θ = 0, π/2, π, 3π/2)",
    "r = 1 + cos θ at θ = π/2 → slope = 1, tangent line y = x + 1",
    "r = 1 + cos θ at θ = π/3 → slope = 0 (horizontal), tangent y = 3√3/4",
    "r = 1 + cos θ → horizontal tangents y = ±3√3/4; vertical tangents x = 2, x = −1/4",
    "r = 1 + cos θ → cusp at pole (θ = π), tangent line y = 0 (x-axis)",
    "r² = 4 cos(2θ) → horizontal tangents y = ±√2/2 (four points)",
    "r = 3 cos θ → pole tangent x = 0 (y-axis), at θ = π/2 (r = 0)",
    "r = 2 sin(3θ) → pole tangents y = 0, y = √3 x, y = −√3 x (three petals)",
    "r = θ at θ = π/2 → slope = −2/π, tangent line y = (−2/π)x + π/2",
    "r = θ at θ = π → slope = π, tangent line y = πx + π²",
    "r = 2 at θ = π/4 → slope = −1, tangent line y = −x + 2√2",
    "r = 4 sin θ at θ = π/4 → vertical tangent x = 2",
    "r = 2 + 2 cos θ at θ = 0 → vertical tangent x = 4 (far tip of cardioid)",
    "r = 2 + 2 cos θ → horizontal tangents y = ±3√3/2 (at θ = π/3, 5π/3)",
    "dx/dθ = r′ cos θ − r sin θ",
    "dy/dθ = r′ sin θ + r cos θ",
    "dy/dx = (r′ sin θ + r cos θ) / (r′ cos θ − r sin θ)",
    "Horizontal tangent: numerator r′ sin θ + r cos θ = 0, denominator ≠ 0",
    "Vertical tangent: denominator r′ cos θ − r sin θ = 0, numerator ≠ 0",
    "Singular point: both numerator and denominator = 0, which is equivalent to r = 0 and r′ = 0",
    "Pole tangent (when r = 0 and r′ ≠ 0): ray at angle θ₀ through the pole, i.e. line with slope tan θ₀",
    "Product rule: d/dθ(r cos θ) = r′ cos θ − r sin θ (missing r′ term is the common error)",
    "Product rule: d/dθ(r sin θ) = r′ sin θ + r cos θ (missing r′ term is the common error)",
    "Tangent-line equation (finite slope): y − y₀ = m(x − x₀)",
    "Tangent-line equation (vertical): x = x₀",
    "Arc length formula: L = ∫ₐᵇ √(r² + r′²) dθ",
    "Curvature formula: κ = |r² + 2r′² − r r″| / (r² + r′²)^(3/2)",
    "Normal line slope: m_normal = −1/m_tangent = −(dx/dθ)/(dy/dθ)",
    "Parametric viewpoint: polar curve r = f(θ) is parametric curve x(θ) = f(θ) cos θ, y(θ) = f(θ) sin θ",
    "Slope is parametric derivative: dy/dx = (dy/dθ)/(dx/dθ)",
    "Warning: forgetting the product rule (missing r′ terms) is the most common error",
    "Warning: at dx/dθ = 0 with dy/dθ ≠ 0, tangent is vertical slope undefined, not 0",
    "Warning: at dy/dθ = 0 with dx/dθ ≠ 0, tangent is horizontal",
    "Warning: at both dx/dθ = 0 and dy/dθ = 0, the point may be singular (cusp or similar)",
    "Warning: do not use point-slope form for vertical tangents use x = x₀",
    "Warning: negative r flips the point to the opposite direction; the sign of r matters",
    "Warning: at the pole, use the pole-tangent rule (ray at angle θ₀) when r′ ≠ 0",
    "Warning: at the pole with r′ = 0, the point is singular (cusp) use a higher-order analysis",
    "Warning: multiple parameter values can give the same physical point and tangent (deduplicate)",
    "Warning: convert to parametric form before applying the Cartesian tangent formula",
    "Warning: check the domain of the curve (e.g. lemniscate exists only where the radicand ≥ 0)",
    "Warning: verify the tangent against a sketch of the curve",
    "Warning: the Cartesian formula y = f′(x₀)(x − x₀) + f(x₀) requires y = f(x), not r = f(θ)",
    "Warning: distinguishing horizontal vs vertical tangent conditions (numerator vs denominator)",
    "Warning: the pole can have multiple tangent lines (one per crossing angle)",
    "Application: normal line is perpendicular to the tangent (slope = negative reciprocal)",
    "Application: angle of intersection between two polar curves is the angle between their tangent lines",
    "Application: arc length and curvature formulas both use the same dx/dθ and dy/dθ derivatives",
    "Application: in kinematics, the tangent direction is the direction of the velocity vector",
  ],
};

export default topic;