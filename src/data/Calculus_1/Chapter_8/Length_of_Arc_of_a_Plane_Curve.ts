// filename: length-of-arc-of-a-plane-curve.ts

const topic = {
  id: "length-of-arc-of-a-plane-curve",
  title: "Length of Arc of a Plane Curve A Calculus Perspective",
  summary:
    "The distance measured along a curve between two points, computed as the integral of the differential arc length: L = ∫ √(1 + (dy/dx)²) dx, L = ∫ √(1 + (dx/dy)²) dy, L = ∫ √((dx/dt)² + (dy/dt)²) dt, or L = ∫ √(r² + (dr/dθ)²) dθ depending on the curve's representation. This treatment develops the polygonal approximation, the chord-to-derivative limit, the four formula variants, worked examples (line, parabola, circle, cycloid, catenary), the differential arc length ds as a reusable object, the cases where the integral is elementary versus requiring trig substitution or numerical methods, the connection to Pappus and surface area, and the geometrical meaning of ds as the Pythagorean infinitesimal.",
  details: `
The arc length of a plane curve is the actual distance measured along the curve between two points not the straight-line distance between them, but the length of the curved path. For a straight line segment, ordinary distance formula suffices. For a curve, the slope changes continuously, so ordinary distance formula is inadequate. Calculus supplies the correct answer by approximating the curve with many tiny straight-line segments, taking the limit as the segments become infinitesimal, and integrating.

The one-sentence idea:

  The arc length of a smooth curve is the integral of the infinitesimal
  Pythagorean distance ds = √(dx² + dy²) along the curve.

The one-formula summary:

  For y = f(x) on [a, b]:
    ds = √(1 + [f'(x)]²) dx
    L = ∫ₐᵇ √(1 + [f'(x)]²) dx.

  For x = g(y) on [c, d]:
    ds = √(1 + [g'(y)]²) dy
    L = ∫꜀ᵈ √(1 + [g'(y)]²) dy.

  For parametric x = x(t), y = y(t) on [α, β]:
    ds = √([x'(t)]² + [y'(t)]²) dt
    L = ∫_α^β √([x'(t)]² + [y'(t)]²) dt.

  For polar r = f(θ) on [α, β]:
    ds = √(r² + [r'(θ)]²) dθ
    L = ∫_α^β √(r² + [r'(θ)]²) dθ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE GEOMETRIC PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given two points on a curve, there are two natural "distance" questions:

  STRAIGHT-LINE (CHORD) DISTANCE:

    The length of the straight segment joining the two points the
    Euclidean distance, computed by the Pythagorean theorem:

      d = √((Δx)² + (Δy)²).

    This is the *shortest* distance between the two points.

  ARC LENGTH:

    The distance measured *along the curve* between the two points the
    length of the curved path.

    For any non-straight curve, arc length > straight-line distance
    (a consequence of the triangle inequality).

The problem: how do you compute the arc length of a curved path?

  For a straight line, arc length = chord length, and the Pythagorean
  formula suffices.

  For a circle arc, arc length = rθ, where θ is the central angle. This
  is a special formula.

  For a general curve, there is no elementary formula until calculus.

The calculus approach: approximate the curve by a polygonal path of many small straight segments, compute the length of the polygon, and take the limit as the segments become infinitesimal. The limit is the arc length, and it is computable as a definite integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE POLYGONAL APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivation begins by approximating the curve with a polygonal path.

  SETUP:

    A curve y = f(x), continuous on [a, b], possibly with a continuous
    derivative. Partition [a, b] into n subintervals with points:

      a = x₀ < x₁ < x₂ < ... < xₙ = b.

    The corresponding points on the curve are:

      P₀ = (x₀, f(x₀)), P₁ = (x₁, f(x₁)), ..., Pₙ = (xₙ, f(xₙ)).

  POLYGONAL APPROXIMATION:

    Connect consecutive points P_{i−1} and Pᵢ with straight segments. The
    sum of segment lengths is:

      Lₙ = Σᵢ₌₁ⁿ |P_{i−1} Pᵢ|,

    where |P_{i−1} Pᵢ| is the Euclidean distance between consecutive points:

      |P_{i−1} Pᵢ| = √((xᵢ − x_{i−1})² + (f(xᵢ) − f(x_{i−1}))²)
                   = √((Δxᵢ)² + (Δyᵢ)²).

  LIMIT:

    If f is smooth (continuously differentiable) and the partition is
    refined (Δxᵢ → 0), then Lₙ converges to a limit the arc length:

      L = lim(n→∞) Σᵢ₌₁ⁿ √((Δxᵢ)² + (Δyᵢ)²).

  GEOMETRIC INTUITION:

    As the segments shrink, the polygon "hugs" the curve more closely. In
    the limit, the polygon *is* the curve in the sense that the sum of
    segment lengths converges to the arc length. This is the definition
    of arc length for a rectifiable curve.

  RECTIFIABILITY:

    A curve is *rectifiable* if the polygonal approximating lengths Lₙ
    converge to a finite limit. Continuously differentiable curves on
    closed bounded intervals are always rectifiable. Piecewise smooth
    curves are also rectifiable (split at the corners, sum the pieces).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FROM CHORD TO DERIVATIVE DERIVING THE FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The polygonal sum is converted to an integral by the Mean Value Theorem.

  THE CHORD LENGTH:

    For the i-th segment, the length is:

      Δsᵢ = √((Δxᵢ)² + (Δyᵢ)²).

  FACTOR OUT (Δxᵢ)²:

    Δsᵢ = √((Δxᵢ)²[1 + (Δyᵢ/Δxᵢ)²]) = √(1 + (Δyᵢ/Δxᵢ)²) · Δxᵢ.

  MEAN VALUE THEOREM:

    By the Mean Value Theorem applied to f on [x_{i−1}, xᵢ], there exists
    xᵢ* ∈ (x_{i−1}, xᵢ) such that:

      Δyᵢ/Δxᵢ = f'(xᵢ*).

    So:

      Δsᵢ = √(1 + [f'(xᵢ*)]²) Δxᵢ.

  RIEMANN SUM:

    Summing over all segments:

      Lₙ = Σᵢ₌₁ⁿ √(1 + [f'(xᵢ*)]²) Δxᵢ.

    This is a Riemann sum for the function √(1 + [f'(x)]²) over [a, b].

  LIMIT:

    As the partition is refined (max Δxᵢ → 0), the Riemann sum converges
    to the definite integral:

      L = ∫ₐᵇ √(1 + [f'(x)]²) dx.

This is the arc length formula for y = f(x). The derivation shows that the derivative f'(x) enters through the Mean Value Theorem it is the local slope of the curve, and √(1 + [f'(x)]²) is the local ratio of arc length to horizontal distance.

  THE DIFFERENTIAL VIEW:

    In differential notation, the same derivation reads:

      ds² = dx² + dy²   (Pythagoras in infinitesimal form),
      dy = f'(x) dx     (chain rule),
      ds² = dx² + [f'(x)]² dx² = [1 + (f'(x))²] dx²,
      ds = √(1 + [f'(x)]²) dx.

    Integrating ds from a to b gives the arc length.

The two views (Riemann-sum with Mean Value Theorem, or differential with Pythagoras) are equivalent. The differential view is the intuitive one; the Riemann-sum view is the rigorous one.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE CARTESIAN FORMULA y = f(x)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a curve y = f(x) with continuous derivative on [a, b]:

  L = ∫ₐᵇ √(1 + [f'(x)]²) dx = ∫ₐᵇ √(1 + (dy/dx)²) dx.

  PARAMETERS:

    f'(x) = the derivative (slope at each point).
    a, b = endpoints of the x-interval.
    dx = infinitesimal horizontal step.

  INTEGRAND:

    √(1 + [f'(x)]²) = the local ratio ds/dx how much arc length is
    produced per unit horizontal distance.

  CASES:

    f'(x) = 0 (horizontal line): integrand = 1, L = b − a (the horizontal
    distance correct, because a horizontal line has length equal to
    its x-extent).

    f'(x) = c (constant slope, straight line): integrand = √(1 + c²),
    L = √(1 + c²)(b − a). This matches the Pythagorean distance:
    √((b − a)² + (c(b − a))²) = (b − a)√(1 + c²). ✓

    f'(x) large (steep curve): integrand ≈ |f'(x)|, L ≈ ∫|f'(x)| dx
    the arc length is dominated by vertical movement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE x = g(y) FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the curve is more naturally described as x as a function of y, use:

  L = ∫꜀ᵈ √(1 + [g'(y)]²) dy = ∫꜀ᵈ √(1 + (dx/dy)²) dy.

The derivation is identical by symmetry, or by applying the Cartesian formula after swapping roles. The choice between the two is a matter of convenience: use whichever representation gives the simpler derivative (and the simpler integrand).

  WHEN TO USE x = g(y):

    • The curve is vertical or nearly vertical, and inverting it as a
      function of x would be difficult.

    • The curve is given explicitly as x = g(y) in the problem.

    • The integral in y is easier to evaluate than the integral in x.

  RELATIONSHIP:

    If the curve is y = f(x) on [a, b] with f monotone, the same curve can
    be written as x = f⁻¹(y) on [c, d] = [f(a), f(b)]. The two arc length
    formulas must give the same answer:

      ∫ₐᵇ √(1 + [f'(x)]²) dx = ∫_c^d √(1 + [(f⁻¹)'(y)]²) dy.

    This is an identity (both compute the same arc length).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE PARAMETRIC FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a curve given parametrically by x = x(t), y = y(t) with continuous derivatives on [α, β]:

  L = ∫_α^β √([x'(t)]² + [y'(t)]²) dt.

  DERIVATION (from the differential):

    ds² = dx² + dy²,
    dx = x'(t) dt,
    dy = y'(t) dt,
    ds² = [x'(t)]² dt² + [y'(t)]² dt² = ([x'(t)]² + [y'(t)]²) dt²,
    ds = √([x'(t)]² + [y'(t)]²) dt.

    Integrating from α to β gives L.

  WHY THIS IS THE MOST GENERAL:

    The Cartesian formulas are special cases of the parametric formula:

      For y = f(x): parametrize by t = x, so x(t) = t, y(t) = f(t).
        x'(t) = 1, y'(t) = f'(t).
        ds = √(1 + [f'(t)]²) dt = √(1 + [f'(x)]²) dx.

      For x = g(y): parametrize by t = y.

    The parametric form handles curves that are not functions (closed
    loops, spirals, figures that fail the vertical-line test) and curves
    where the natural parameter is neither x nor y (e.g., angle, time,
    arc length itself).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE POLAR FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a curve given in polar coordinates by r = f(θ) on [α, β]:

  L = ∫_α^β √(r² + (dr/dθ)²) dθ.

  DERIVATION (from the parametric form):

    Polar coordinates to Cartesian:
      x = r cos θ = f(θ) cos θ,
      y = r sin θ = f(θ) sin θ.

    Differentiate with respect to θ:

      dx/dθ = f'(θ) cos θ − f(θ) sin θ,
      dy/dθ = f'(θ) sin θ + f(θ) cos θ.

    Square and add:

      (dx/dθ)² + (dy/dθ)²
        = [f'(θ) cos θ − f(θ) sin θ]²
        + [f'(θ) sin θ + f(θ) cos θ]².

    Expand:

        = [f'(θ)]² cos² θ − 2 f'(θ) f(θ) sin θ cos θ + [f(θ)]² sin² θ
        + [f'(θ)]² sin² θ + 2 f'(θ) f(θ) sin θ cos θ + [f(θ)]² cos² θ
        = [f'(θ)]² (cos² θ + sin² θ) + [f(θ)]² (sin² θ + cos² θ)
        = [f'(θ)]² + [f(θ)]².

    So:

      ds = √([f'(θ)]² + [f(θ)]²) dθ = √(r² + (dr/dθ)²) dθ.

    Integrating gives the polar arc length formula.

  GEOMETRIC INTERPRETATION:

    In polar coordinates, an infinitesimal element of the curve has two
    components: a radial component dr (along the direction of increasing
    r) and an angular component r dθ (perpendicular, due to the swing of
    the angle). These are perpendicular, so Pythagoras gives:

      ds² = dr² + (r dθ)² = (dr/dθ)² dθ² + r² dθ².

    This is the geometric content of the polar formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE DIFFERENTIAL ARC LENGTH ds THE UNIFYING OBJECT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All four formulas are integrals of the same object the *differential arc length* ds:

  CARTESIAN (y = f(x)):
    ds = √(1 + (dy/dx)²) dx.

  CARTESIAN (x = g(y)):
    ds = √(1 + (dx/dy)²) dy.

  PARAMETRIC:
    ds = √((dx/dt)² + (dy/dt)²) dt.

  POLAR:
    ds = √(r² + (dr/dθ)²) dθ.

  FUNDAMENTAL (coordinate-free):
    ds = √(dx² + dy²).

The fundamental form is the Pythagorean distance between two infinitesimally close points. All other formulas are obtained by expressing dx and dy in terms of the chosen parameter.

  WHY ds MATTERS BEYOND ARC LENGTH:

    The differential arc length ds appears in many other integration
    contexts:

    • Wire with variable density ρ(x, y): mass = ∫_C ρ ds.
    • Center of mass of a wire: x̄ = (1/m) ∫_C x ρ ds, ȳ = (1/m) ∫_C y ρ ds.
    • Surface area of a solid of revolution: S = ∫ 2πr ds (rotating a curve
      about an axis, where r is the distance from the axis to the curve).
    • Work done along a curved path: W = ∫_C F · ds (with vector form).
    • Average value of a function along a curve: f_avg = (1/L) ∫_C f ds.

    In every case, ds is the "measure of length" along the curve the
    correct weight for integrating a quantity distributed along the curve.

  THE KEY POINT:

    Arc length is not just about measuring curves it introduces ds, the
    geometric weight that makes any line integral well-defined. The four
    arc length formulas are different coordinate expressions for the same
    underlying quantity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE STRAIGHT LINE (VERIFIES PYTHAGORAS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the arc length of y = x on [0, 3].

  Step 1 Derivative.

    f(x) = x, so f'(x) = 1.

  Step 2 Integrand.

    √(1 + 1²) = √2.

  Step 3 Integrate.

    L = ∫₀³ √2 dx = √2 · 3 = 3√2.

  Result: L = 3√2 ≈ 4.24.

  VERIFICATION VIA PYTHAGORAS:

    The curve is a straight line from (0, 0) to (3, 3).

    Distance = √(3² + 3²) = √18 = 3√2. ✓

  The arc length formula reproduces the Pythagorean distance exactly for
  a straight line as it must, since the "curve" in this case is a
  straight segment.

Structural observations:

  • For a straight line, the integral is trivial because f' is constant.
    The formula reduces to √(1 + m²) × (b − a), where m is the slope.

  • The arc length is longer than the horizontal distance b − a = 3
    (because the line rises), and shorter than the total of horizontal
    and vertical movement 3 + 3 = 6. In fact 3√2 ≈ 4.24 is between 3 and
    6 as expected (arc length is always between the horizontal/vertical
    distances and their sum).

  • This example is a good sanity check on the arc length formula, but
    it doesn't illustrate the power of the formula the formula's real
    value is in computing the length of *curved* paths.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE PARABOLA (NON-ELEMENTARY INTEGRAL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the arc length of y = x²/2 on [0, 2].

  Step 1 Derivative.

    f(x) = x²/2, so f'(x) = x.

  Step 2 Integrand.

    √(1 + x²).

  Step 3 Set up the integral.

    L = ∫₀² √(1 + x²) dx.

  Step 4 Evaluate.

    This integral requires trigonometric substitution (or, equivalently, a
    standard formula). Let x = tan θ, dx = sec² θ dθ:

      ∫ √(1 + x²) dx = ∫ √(1 + tan² θ) sec² θ dθ
                     = ∫ sec θ · sec² θ dθ
                     = ∫ sec³ θ dθ.

    The integral of sec³ θ is a standard result:

      ∫ sec³ θ dθ = (1/2)(sec θ tan θ + ln|sec θ + tan θ|) + C.

    Substitute back (tan θ = x, sec θ = √(1 + x²)):

      ∫ √(1 + x²) dx = (1/2)[x√(1 + x²) + ln|x + √(1 + x²)|] + C.

  Step 5 Apply limits.

    L = (1/2)[x√(1 + x²) + ln(x + √(1 + x²))]₀².

    At x = 2: (1/2)[2√5 + ln(2 + √5)].
    At x = 0: (1/2)[0 + ln(1)] = 0.

    L = (1/2)[2√5 + ln(2 + √5)]
      = √5 + (1/2) ln(2 + √5).

  Result: L = √5 + (1/2) ln(2 + √5) ≈ 2.236 + (1/2)(1.444) ≈ 2.958.

Structural observations:

  • The integral ∫ √(1 + x²) dx is *not* elementary in terms of polynomials,
    exponentials, and sines it requires either the sec³ θ integral or
    a standard formula for √(a² + x²) integrals.

  • This is typical of arc length problems: the derivation is straightforward,
    but the integral often requires advanced techniques (trigonometric
    substitution, hyperbolic functions, or a lookup table).

  • The answer is a mix of algebraic (√5) and transcendental (ln) terms
    not a "nice" number, but exact and computable to any precision.

  • Sanity check: the parabola goes from (0, 0) to (2, 2). The straight-line
    distance is √8 ≈ 2.83. The parabola's arc length 2.958 is slightly
    longer as expected for a curved path.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE CIRCLE (PARAMETRIC)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the arc length of the circle x = r cos t, y = r sin t for 0 ≤ t ≤ 2π.

  Step 1 Derivatives.

    x'(t) = −r sin t.
    y'(t) = r cos t.

  Step 2 Integrand.

    √([x'(t)]² + [y'(t)]²) = √(r² sin² t + r² cos² t)
                            = √(r²(sin² t + cos² t))
                            = √(r² · 1)
                            = r.

    The integrand simplifies to the constant r reflecting the fact that
    the circle has constant "speed" in the parameter t.

  Step 3 Integrate.

    L = ∫₀^{2π} r dt = r · (2π − 0) = 2πr.

  Result: L = 2πr the circumference of the circle.

Structural observations:

  • The calculus reproduces the classical circumference formula exactly.
    This is a powerful confirmation that the arc length formula is correct.

  • The simplification (sin² + cos² = 1) is the key step without it,
    the integrand would look complicated. The trigonometric identity
    reduces it to the constant r.

  • The formula is *independent* of the radius in the sense that the
    arc length scales linearly with r: doubling the radius doubles the
    circumference. This is expected from geometry and confirmed by the
    calculus.

  • For an arc of the circle covering central angle θ, the arc length is
    rθ. This follows from restricting the t-interval to [0, θ] (in the
    standard parametrization).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE CYCLOID (CLASSIC PARAMETRIC)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the arc length of one arch of the cycloid:

  x(t) = r(t − sin t),
  y(t) = r(1 − cos t),

for 0 ≤ t ≤ 2π.

  GEOMETRIC CONTEXT:

    A cycloid is the curve traced by a point on the rim of a circle of
    radius r as the circle rolls along a straight line. One arch is traced
    out as the circle makes one full revolution (t from 0 to 2π).

  Step 1 Derivatives.

    x'(t) = r(1 − cos t).
    y'(t) = r sin t.

  Step 2 Sum of squares.

    [x'(t)]² + [y'(t)]²
      = r²(1 − cos t)² + r² sin² t
      = r²[(1 − cos t)² + sin² t]
      = r²[1 − 2 cos t + cos² t + sin² t]
      = r²[1 − 2 cos t + 1]
      = r²[2 − 2 cos t]
      = 2r²(1 − cos t).

  Step 3 Integrand.

    √(2r²(1 − cos t)) = r√2 · √(1 − cos t).

  Step 4 Half-angle simplification.

    Use the identity 1 − cos t = 2 sin²(t/2):

    √(1 − cos t) = √(2 sin²(t/2)) = √2 · |sin(t/2)|.

    On [0, 2π], sin(t/2) ≥ 0, so |sin(t/2)| = sin(t/2).

    So:

      ds/dt = r√2 · √2 sin(t/2) = 2r sin(t/2).

  Step 5 Integrate.

    L = ∫₀^{2π} 2r sin(t/2) dt.

    Let u = t/2, du = (1/2) dt, dt = 2 du. Limits: t = 0 → u = 0,
    t = 2π → u = π.

    L = 2r ∫₀^π sin(u) · 2 du
      = 4r ∫₀^π sin(u) du
      = 4r [−cos u]₀^π
      = 4r (−cos π + cos 0)
      = 4r (1 + 1)
      = 8r.

  Result: L = 8r the arc length of one arch of the cycloid.

Structural observations:

  • The arc length of one arch of a cycloid is *exactly* 8r twice the
    diameter of the generating circle. This is a beautiful geometric
    result: the "rolling" motion produces an arc of length exactly equal
    to 4 diameters.

  • The key simplifications were: the sum of squares reducing to
    2r²(1 − cos t), then the half-angle identity 1 − cos t = 2 sin²(t/2),
    then the fact that sin(t/2) is non-negative on [0, 2π].

  • This is a classic example of arc length in parametric form the
    cycloid has no simple Cartesian representation (it's transcendental),
    but the parametric arc length integral is tractable.

  • Historical note: the cycloid was studied intensely in the 17th
    century. Its length was one of the first successes of the new
    calculus (by Wren, 1658, before Newton/Leibniz formalized calculus).
    It was also the answer to several brachistochrone and tautochrone
    problems.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE A CURVE WITH ELEMENTARY ARC LENGTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find the arc length of y = (2/3)(x − 1)^(3/2) on [1, 4].

  Step 1 Derivative.

    f(x) = (2/3)(x − 1)^(3/2).
    f'(x) = (2/3) · (3/2)(x − 1)^(1/2) = (x − 1)^(1/2).

  Step 2 Integrand.

    1 + [f'(x)]² = 1 + (x − 1) = x.

    So:

      ds = √x dx.

  Step 3 Integrate.

    L = ∫₁⁴ √x dx = ∫₁⁴ x^(1/2) dx = [(2/3) x^(3/2)]₁⁴
      = (2/3)(4^(3/2) − 1^(3/2))
      = (2/3)(8 − 1)
      = (2/3)(7)
      = 14/3.

  Result: L = 14/3 ≈ 4.667.

Structural observations:

  • The integrand simplified to √x because 1 + [f'(x)]² = 1 + (x − 1) = x.
    This is not an accident the function y = (2/3)(x − 1)^(3/2) is
    specifically chosen so that 1 + (f')² is a perfect square (here, x
    itself is not a perfect square, but √x is elementary to integrate).

  • Compare with the previous examples: the parabola y = x²/2 led to
    ∫√(1 + x²) dx (non-elementary), while this chosen curve leads to
    ∫√x dx (elementary). The difference is the choice of function
    some curves are engineered for elementary arc length.

  • This type of problem is common in textbooks: functions are chosen so
    that the arc length integral is elementary. For "real" curves, the
    integral often requires numerical methods.

  • Sanity check: the curve goes from (1, 0) to (4, (2/3)(4 − 1)^(3/2)) =
    (4, (2/3)(27)) = (4, 18). Wait, that seems off. Let me recheck:
    (4 − 1)^(3/2) = 3^(3/2) = 3√3 ≈ 5.196. (2/3)(5.196) ≈ 3.464. So the
    endpoint is (4, 3.464). Straight-line distance = √((4−1)² + 3.464²)
    = √(9 + 12) = √21 ≈ 4.583. Arc length 14/3 ≈ 4.667 is slightly longer. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. ARC LENGTH VS. STRAIGHT-LINE DISTANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two distances between the same two points:

  STRAIGHT-LINE (CHORD) DISTANCE:

    d = √((Δx)² + (Δy)²), where (Δx, Δy) is the vector from the start
    point to the end point.

    This is the *shortest possible path* between the two points.

  ARC LENGTH:

    L = ∫ ds = the length of the actual curved path between the points.

    This is the length of the *given curve* between the two points.

THE INEQUALITY:

  For any curve connecting two points, arc length ≥ straight-line distance,
  with equality if and only if the curve is the straight line segment
  between the points.

  This is a consequence of the triangle inequality: the polygonal
  approximation of the curve is a path from A to B; its length is at least
  the direct distance |AB|. The arc length (being the limit of these
  polygonal lengths) is at least |AB|.

  WHY THIS MATTERS IN APPLICATIONS:

    • The straight-line distance is what a surveyor might measure between
      two landmarks.
    • The arc length is what a driver would travel along a curved road
      between those landmarks.
    • The arc length is always longer (except for straight roads).

  EXAMPLE:

    For the parabola y = x²/2 on [0, 2]:
      Straight-line distance from (0, 0) to (2, 2): √8 ≈ 2.83.
      Arc length (from §10): √5 + (1/2) ln(2 + √5) ≈ 2.958.
      Difference: about 0.13 (≈ 4.6% longer).

    For the cycloid arch (§12):
      Straight-line distance from (0, 0) to (2πr, 0): 2πr ≈ 6.28r.
      Arc length: 8r ≈ 8r.
      Difference: about 1.72r (≈ 27% longer) the cycloid is a "wavy"
      curve that travels up and down along the way, adding substantial
      length.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WHEN THE INTEGRAL IS HARD TECHNIQUES AND NUMERICAL METHODS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arc length formula is conceptually simple, but the integral ∫√(1 + (f')²) dx is often non-elementary. Several techniques and alternatives exist.

  ELEMENTARY CASES (integral evaluates exactly):

    • f' is constant (straight lines).
    • f' is a simple polynomial whose square plus 1 is a perfect square
      (engineered functions like y = (2/3)(x−1)^(3/2), or y = cosh x).
    • Certain trigonometric functions (arc length of a circle, or curves
      with engineered trig integrands).
    • Certain hyperbolic functions (arc length of catenary, the curve of
      a hanging chain see §16).

  NON-ELEMENTARY CASES (need special techniques):

    • f' = x (parabola-like): ∫√(1 + x²) dx requires trig substitution
      or hyperbolic substitution.
    • f' = x² (cubic-like): ∫√(1 + x⁴) dx is an elliptic integral not
      expressible in elementary functions at all.
    • f' = sin x or similar: usually requires advanced techniques or
      numerical methods.

  SPECIAL TECHNIQUES:

    • TRIGONOMETRIC SUBSTITUTION:

      For ∫√(1 + x²) dx, substitute x = tan θ.
      For ∫√(a² − x²) dx, substitute x = a sin θ.
      For ∫√(x² − a²) dx, substitute x = a sec θ.

    • HYPERBOLIC SUBSTITUTION:

      For ∫√(1 + x²) dx, substitute x = sinh u. Then √(1 + sinh² u) =
      cosh u, and the integral becomes ∫ cosh² u du, which is elementary.

      This is often cleaner than trig substitution for arc length problems
      involving √(1 + x²) or √(a² + x²).

    • STANDARD FORMULAS:

      ∫ √(a² + x²) dx = (x/2)√(a² + x²) + (a²/2) ln(x + √(a² + x²)) + C.

      ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) arcsin(x/a) + C.

      ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.

    • NUMERICAL INTEGRATION:

      When the integral is non-elementary and not in a standard table,
      numerical methods (Simpson's rule, trapezoidal rule, Gaussian
      quadrature) provide accurate approximations. In practice, most
      "real-world" arc length computations are done numerically.

      Example: arc length of a Bézier curve in computer graphics is
      almost always computed numerically (there is no closed-form formula
      in general).

  THE STRATEGIC POINT:

    The arc length formula *always* gives the answer in the form of a
    definite integral. Whether that integral is evaluable in closed form
    is a separate question. In applied work, numerical evaluation is
    standard; in textbook problems, functions are chosen to make the
    integral elementary.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. CATENARY A NATURALLY ELEMENTARY ARC LENGTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The catenary is the curve assumed by a hanging chain under its own weight. Its equation is y = a cosh(x/a). Its arc length is remarkably simple a consequence of the hyperbolic identity cosh² − sinh² = 1.

  CURVE:

    y = a cosh(x/a) = (a/2)(e^(x/a) + e^(−x/a)).

  DERIVATIVE:

    y' = sinh(x/a).

  INTEGRAND:

    1 + (y')² = 1 + sinh²(x/a) = cosh²(x/a).

  SQUARE ROOT:

    √(1 + sinh²(x/a)) = cosh(x/a) the perfect-square structure.

  ARC LENGTH FROM x = 0 TO x = X:

    L = ∫₀^X cosh(x/a) dx = a sinh(x/a)|₀^X = a sinh(X/a).

  This is exact and elementary. The catenary's arc length is "the sinh
  of the scaled x-coordinate, times the scale factor."

  WHY THIS IS BEAUTIFUL:

    The catenary's arc length involves only the *hyperbolic sine* function
   the natural partner of the cosh that defines the curve. The
    relationship ds = cosh(x/a) dx is the geometric content of the
    hyperbolic identity.

  APPLICATIONS:

    • Hanging chains and cables (bridges, power lines).
    • Arch structures (Gateway Arch in St. Louis is approximately a
      catenary, or rather an inverted one).
    • Textile drape (the shape of hanging cloth).

  This example shows that *some* curves have naturally elementary arc
  length. The choice of function determines the difficulty of the
  integration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every arc length problem follows the same procedure.

  Step 1 Identify the curve representation.
    Is the curve given as y = f(x), x = g(y), parametrically (x(t), y(t)),
    or in polar form r(θ)?

  Step 2 Determine the interval.
    Find the limits of integration (x from a to b, y from c to d, t from
    α to β, or θ from α to β).

  Step 3 Differentiate.
    Compute the appropriate derivative(s):
      y = f(x): f'(x) = dy/dx.
      x = g(y): g'(y) = dx/dy.
      Parametric: x'(t), y'(t).
      Polar: r'(θ) = dr/dθ.

  Step 4 Form the differential arc length.
    ds = √(1 + (dy/dx)²) dx,  or  ds = √(1 + (dx/dy)²) dy,
    or  ds = √((dx/dt)² + (dy/dt)²) dt,  or  ds = √(r² + (dr/dθ)²) dθ.

  Step 5 Simplify the integrand.
    Look for:
      • Perfect squares (e.g., 1 + sinh² = cosh², 1 + tan² = sec²).
      • Trigonometric or hyperbolic identities (sin² + cos² = 1, etc.).
      • Algebraic simplifications (factor out constants, combine terms).

  Step 6 Set up the integral.
    L = ∫ ds over the appropriate interval.

  Step 7 Evaluate.
    Use standard integration techniques: power rule, trigonometric
    substitution, hyperbolic substitution, or a standard formula.

  Step 8 Report with units.
    Arc length is a length (metres, centimetres, etc.) a scalar, not
    a coordinate.

  Step 9 Sanity check.
    • Is the answer positive? (Arc length is always non-negative.)
    • Is it ≥ the straight-line distance between the endpoints?
    • Is it reasonable given the curve's shape?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the square root.
    The integrand is √(1 + (f')²), not (1 + (f')²). Dropping the square
    root gives a wrong (typically too large) answer.

  Mistake 2: Forgetting to square the derivative.
    The integrand is √(1 + (f')²), not √(1 + f'). The square is essential
   it comes from the Pythagorean sum of dx² + dy².

  Mistake 3: Using the wrong derivative (dy/dx vs. dx/dy).
    For y = f(x), use dy/dx. For x = g(y), use dx/dy. Mixing these up
    gives the wrong integrand (or nonsensical limits).

  Mistake 4: Using the wrong limits.
    The limits must match the variable of integration. For dx, use
    x-limits. For dy, use y-limits. For dt, use t-limits. For dθ, use
    θ-limits.

  Mistake 5: Confusing arc length with the function value.
    Arc length is a *distance*, not f(x) or f(b) − f(a). The integral
    ∫f(x) dx gives area, not arc length.

  Mistake 6: Confusing arc length with straight-line distance.
    Arc length is the length of the curved path, which is ≥ the
    straight-line distance. They are equal only for a straight line.

  Mistake 7: Not simplifying the integrand before integrating.
    The square-root integrands often simplify dramatically with identities
    (1 + tan² = sec², 1 + sinh² = cosh², sin² + cos² = 1). Spotting these
    makes the integration elementary; missing them makes it hard.

  Mistake 8: Forgetting the interval when the curve is closed.
    For a closed curve (like a circle), the total arc length is the
    integral over the *full* parameter range (e.g., 0 to 2π for a circle).
    Using half the range gives half the length.

  Mistake 9: Dropping the absolute value in |sin(t/2)| or similar.
    In the cycloid example, √(sin²(t/2)) = |sin(t/2)|, not sin(t/2). On
    [0, 2π], sin(t/2) ≥ 0, so the absolute value can be dropped but
    this must be checked, not assumed.

  Mistake 10: Treating arc length as a coordinate.
    Arc length is a scalar (a length), not a point. The output is "the
    length of the curve is L," not "the curve is at L."

  Mistake 11: Applying the arc length formula to a curve with vertical
              tangent without using the correct representation.
    If the curve is vertical at some point (e.g., a circle at the top or
    bottom), the slope is infinite, and √(1 + (f')²) becomes infinite.
    In such cases, either use a parametric representation or split the
    integral at the vertical-tangent point.

  Mistake 12: Using the wrong parametrization for a parametric curve.
    For a circle, x = r cos t, y = r sin t is standard. But other
    parametrizations (e.g., x = r cos(2t), y = r sin(2t)) trace the same
    circle at different speeds; the arc length integral is unchanged, but
    the parameter limits must be adjusted (0 to π instead of 0 to 2π).

  Mistake 13: Numerical evaluation without checking.
    If using numerical integration, verify the result against the
    straight-line distance and against any known limiting case. A large
    discrepancy indicates a bug.

  Mistake 14: Reporting a non-integer answer as if it were exact.
    If the integral was evaluated numerically, say so. Do not report
    "L = 2.958" as if it were exact when the exact answer is
    √5 + (1/2) ln(2 + √5).

  Mistake 15: Forgetting that the answer is a length, not an area or volume.
    The arc length is in linear units (metres, cm, etc.), not square or
    cubic units. It has units of length.

  Mistake 16: Ignoring the differential ds in applications.
    When using arc length in broader problems (mass of a wire, surface
    area, center of mass of a wire), the correct weight is ds, not dx or
    dy alone. Confusing these gives incorrect results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DIFFERENTIAL ARC LENGTH
    ds = √(dx² + dy²).

  FORMULA (Cartesian, y = f(x)):
    ds = √(1 + [f'(x)]²) dx,
    L = ∫ₐᵇ √(1 + [f'(x)]²) dx.

  FORMULA (Cartesian, x = g(y)):
    ds = √(1 + [g'(y)]²) dy,
    L = ∫꜀ᵈ √(1 + [g'(y)]²) dy.

  FORMULA (parametric):
    ds = √([x'(t)]² + [y'(t)]²) dt,
    L = ∫_α^β √([x'(t)]² + [y'(t)]²) dt.

  FORMULA (polar):
    ds = √(r² + [r'(θ)]²) dθ,
    L = ∫_α^β √(r² + [r'(θ)]²) dθ.

  THE PYTHAGOREAN INTERPRETATION
    ds is the length of the infinitesimal segment connecting (x, y) to
    (x + dx, y + dy). It is the infinitesimal version of the distance
    formula d = √(Δx² + Δy²).

  ARC LENGTH VS. STRAIGHT-LINE DISTANCE
    For any curve, arc length ≥ straight-line distance between endpoints,
    with equality iff the curve is a straight line.

  WHEN THE INTEGRAL IS ELEMENTARY
    When 1 + (f')² simplifies to a perfect square (or a standard form):
      • Straight line (f' constant).
      • Catenary (1 + sinh² = cosh²).
      • Circle (sin² + cos² = 1 in parametric form).
      • Engineered examples (y = (2/3)(x−1)^(3/2), etc.).

  WHEN THE INTEGRAL IS NON-ELEMENTARY
    For most curves, the arc length integral requires:
      • Trigonometric substitution (∫√(1 + x²) dx).
      • Hyperbolic substitution (often cleaner than trig).
      • Standard formulas (table of √(quadratic) integrals).
      • Numerical methods (Simpson, trapezoidal, quadrature).

  STANDARD ARC LENGTH INTEGRALS
    ∫ √(a² + x²) dx = (x/2)√(a² + x²) + (a²/2) ln(x + √(a² + x²)) + C.
    ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) arcsin(x/a) + C.
    ∫ √(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.

  STANDARD WORKED EXAMPLES
    y = x on [0, 3]: L = 3√2 (verifies Pythagoras).
    y = x²/2 on [0, 2]: L = √5 + (1/2) ln(2 + √5) (trig substitution).
    Circle x = r cos t, y = r sin t on [0, 2π]: L = 2πr (parametric).
    Cycloid x = r(t−sin t), y = r(1−cos t) on [0, 2π]: L = 8r.
    y = (2/3)(x−1)^(3/2) on [1, 4]: L = 14/3 (elementary).
    Catenary y = a cosh(x/a) from 0 to X: L = a sinh(X/a).

  APPLICATIONS BEYOND ARC LENGTH
    Mass of a wire: m = ∫ ρ ds.
    Center of mass of a wire: x̄ = (1/m) ∫ x ρ ds, ȳ = (1/m) ∫ y ρ ds.
    Surface area of revolution: S = ∫ 2πr ds.
    Work along a curve: W = ∫ F · ds.
    Average value of f along a curve: (1/L) ∫ f ds.

  PROCEDURE
    1. Identify curve representation.
    2. Identify limits.
    3. Differentiate.
    4. Form ds.
    5. Simplify (look for identities, perfect squares).
    6. Integrate.
    7. Evaluate.
    8. Report with units.
    9. Sanity-check against straight-line distance.

  CONNECTIONS
    Pythagorean theorem (basis of ds).
    Integration (the limit of polygonal sums).
    Area, volume, surface area (all siblings of arc length via ds).
    Differential geometry (generalizes to curves in 3D, surfaces, etc.).
    Physics (trajectory length, work, path integrals).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The arc length of a plane curve is the distance measured along the curve.
  It is computed by integrating the differential arc length ds = √(dx² + dy²)
  over the curve. The four formulas (Cartesian, x = g(y), parametric, polar)
  are all expressions of the same fundamental quantity, adapted to the
  coordinate system used to describe the curve.

The five operational truths:

  1. ds is the Pythagorean infinitesimal.
       The differential arc length ds = √(dx² + dy²) is the length of the
       infinitesimal segment connecting two nearby points on the curve.
       Integrating ds gives the arc length. Every other formula is an
       expression of ds in a specific coordinate system.

  2. The derivative captures the curve's local geometry.
       For y = f(x), the slope f'(x) determines how much the curve rises
       for a given horizontal step. The factor √(1 + [f'(x)]²) is the
       "stretch factor" the ratio of arc length to horizontal distance.
       When f' = 0 (horizontal), the stretch factor is 1; when f' is large
       (steep), the stretch factor is large.

  3. Arc length is a distance along a curve, not a straight-line distance.
       For any non-straight curve, arc length > straight-line distance.
       The difference is the "extra length" contributed by the curve's
       wiggling. The arc length formula captures this extra length by
       integrating the local Pythagorean distance.

  4. The integral often requires advanced techniques.
       The formula is conceptually simple, but the integral ∫√(1 + (f')²) dx
       is often non-elementary. Recognizing when the integrand simplifies
       (catenary, circle, engineered functions) versus when it requires
       trigonometric/hyperbolic substitution or numerical methods is a
       crucial skill.

  5. ds is the unifying object across calculus applications.
       Beyond arc length, ds appears in the mass of a wire, the surface
       area of a solid of revolution, the center of mass of a wire, the
       work along a path, and the average value of a function on a curve.
       In each case, ds is the correct geometric weight for integrating
       quantities distributed along a curve. Understanding ds is
       understanding the "measure of length" along a curve the key to
       a wide range of integration problems.

The connection to the rest of calculus:

  Arc length brings together several strands:

    • Pythagorean theorem (geometry): the infinitesimal version of the
      distance formula.

    • Derivative (differentiation): the local slope of the curve, which
      determines the "stretch factor" √(1 + (f')²).

    • Integration (integration): summing the infinitesimal lengths via
      a definite integral.

    • Differential notation (Leibniz): ds = √(dx² + dy²) is the natural
      way to express arc length, and it unifies the four formulas as
      different parametrizations of the same object.

    • Area and volume (applications of integration): arc length is one
      of the three major integration applications (area, volume, arc
      length), and ds is the weight used when a quantity is distributed
      *along* a curve rather than over an area or volume.

  The single most important formula:
    L = ∫ √(1 + (dy/dx)²) dx,
    or equivalently ds = √(dx² + dy²), with L = ∫ ds.

  The single most important idea:
    Arc length is the integral of the local Pythagorean distance. The
    differential ds = √(dx² + dy²) captures the "length per unit of
    parameter" of the curve. Whether the curve is expressed as y = f(x),
    x = g(y), parameterically, or in polar form, the arc length is the
    integral of ds over the appropriate parameter. The integral may or
    may not be elementary depending on the curve the catenary is
    elementary, the parabola is not, the cycloid is elementary but the
    formula is universal. And ds, the differential arc length, is the
    foundation of every line integral that computes a quantity distributed
    along a curve.
  `,
  examples: [
    "y = x on [0, 3]: L = ∫₀³ √2 dx = 3√2 ≈ 4.24 (matches Pythagorean distance from (0,0) to (3,3))",
    "y = x²/2 on [0, 2]: L = ∫₀² √(1 + x²) dx = √5 + (1/2) ln(2 + √5) ≈ 2.958 (requires trig/hyperbolic substitution)",
    "Circle x = r cos t, y = r sin t on [0, 2π]: L = ∫₀^{2π} r dt = 2πr (parametric, reproduces circumference)",
    "Cycloid x = r(t−sin t), y = r(1−cos t) on [0, 2π]: L = 8r (classic parametric example)",
    "y = (2/3)(x−1)^(3/2) on [1, 4]: L = ∫₁⁴ √x dx = 14/3 (elementary engineered function)",
    "Catenary y = a cosh(x/a) from x=0 to x=X: L = a sinh(X/a) (elementary hyperbolic identity)",
    "x = y² on [0, 2] (using x = g(y) formula): L = ∫₀² √(1 + 4y²) dy",
    "Polar circle r = a (constant): L = ∫₀^{2π} √(a² + 0) dθ = 2πa (constant radius, arc length of circle)",
    "Archimedean spiral r = θ on [0, 2π]: L = ∫₀^{2π} √(θ² + 1) dθ",
    "Cardioid r = 1 + cos θ on [0, 2π]: L = ∫₀^{2π} √((1+cos θ)² + sin² θ) dθ = 8 (evaluable via half-angle identities)",
    "The 4 arc length formulas: ds = √(1 + (dy/dx)²) dx, ds = √(1 + (dx/dy)²) dy, ds = √((dx/dt)² + (dy/dt)²) dt, ds = √(r² + (dr/dθ)²) dθ all coordinate expressions of ds = √(dx² + dy²)",
    "Standard integral: ∫ √(1 + x²) dx = (1/2)[x√(1 + x²) + ln(x + √(1 + x²))] + C",
    "Hyperbolic approach: substitute x = sinh u, then √(1 + sinh² u) = cosh u, and ∫ √(1 + x²) dx = ∫ cosh² u du",
    "Trig substitution: substitute x = tan θ, then √(1 + tan² θ) = sec θ, and ∫ √(1 + x²) dx = ∫ sec³ θ dθ",
    "Arc length of straight line: L = √(1 + m²) (b − a), where m is the slope reproduces Pythagorean formula",
    "Arc length ≥ straight-line distance, with equality iff the curve is a straight line",
    "Derivation via MVT: Δyᵢ/Δxᵢ = f'(xᵢ*) for some point in each subinterval this converts the polygonal sum to a Riemann sum",
    "Riemann sum: L = lim Σ √(1 + [f'(xᵢ*)]²) Δx = ∫ₐᵇ √(1 + [f'(x)]²) dx",
    "Differential derivation: ds² = dx² + dy², dy = f'(x) dx → ds = √(1 + [f'(x)]²) dx",
    "Polar derivation: x = r cos θ, y = r sin θ, x'(θ)² + y'(θ)² = r² + (dr/dθ)² → ds = √(r² + (dr/dθ)²) dθ",
    "Applications of ds: mass of a wire = ∫ρ ds; center of mass = (∫xρ ds / m, ∫yρ ds / m); surface area = ∫2πr ds; work = ∫F·ds",
    "Sanity checks: answer is positive; answer ≥ straight-line distance; answer in linear units (not square, not cubic)",
    "Common error: forgetting the square root integrand is √(1 + (f')²), not (1 + (f')²)",
    "Common error: forgetting to square the derivative (f')², not f'",
    "Common error: wrong derivative dy/dx for y = f(x), dx/dy for x = g(y)",
    "Common error: wrong limits limits must match the variable of integration",
    "Common error: confusing arc length (distance) with area (integral of f) or volume",
    "Common error: not simplifying the integrand look for perfect squares, trig/hyperbolic identities",
    "Common error: forgetting absolute value for √(sin² t) = |sin t| must check the interval",
    "Common error: applying y = f(x) formula to a vertical-tangent curve (division by zero) use parametric or x = g(y)",
    "Procedure: identify curve → limits → differentiate → form ds → simplify integrand → integrate → evaluate → report with units → sanity check",
    "Applications: measuring curved roads, cable lengths, planetary paths, computer graphics Bézier curves, hanging chains (catenary)",
    "Connection to Pappus: surface area of revolution S = ∫2πr ds (uses ds from arc length)",
    "Connection to center of mass of a wire: uses ds as the geometric weight",
    "Numerical evaluation: when the integral is non-elementary, use Simpson's rule, trapezoidal rule, or Gaussian quadrature",
    "Elliptic integrals: some arc length integrals (e.g., ∫√(1 + x⁴) dx) have no elementary antiderivative require numerical or special-function treatment",
  ],
};

export default topic;