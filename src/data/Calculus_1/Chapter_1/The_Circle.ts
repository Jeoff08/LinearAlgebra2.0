// filename: the-circle-calculus.ts

const topic = {
  id: "the-circle-calculus",
  title: "The Circle A Calculus Perspective",
  summary:
    "A circle is the set of all points equidistant from a fixed center, with standard equation (x-h)² + (y-k)² = r². In calculus, circles become the first implicit curve: implicit differentiation gives tangent slopes dy/dx = -(x-h)/(y-k), vertical/horizontal tangent points follow from the geometry, the circle's upper and lower halves are differentiable functions on open arcs, arc length and area connect the algebraic equation to integral formulas, and the circle underlies trigonometric parametrization, related rates, and curvature.",
  details: `
A circle is the set of all points in a plane that are the same distance r from a fixed center (h, k). In Algebra, the circle is studied as a conic section with a standard equation. In Calculus, the circle becomes the prototype of an implicit curve a relation that is not a function globally, but which can still be differentiated, integrated, and analysed. It is where implicit differentiation is first used, where tangent lines first have vertical and horizontal cases, where arc length and area are first computed from a non-polynomial curve, and where the trigonometric parametrization (cos t, sin t) makes its first appearance. This expanded treatment traces the geometry of the circle into the calculus machinery it makes possible.

  • Standard form:   (x - h)² + (y - k)² = r²
  • General form:    x² + y² + Dx + Ey + F = 0
  • Implicit curve:  not a function globally; upper/lower arcs are functions.
  • Calculus:        implicit differentiation, tangent and normal lines, arc length,
                     area, parametrization, related rates, curvature.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE CIRCLE AS AN EQUATION THE DERIVATION RECAST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The standard equation follows directly from the Distance Formula:

  For every point (x, y) on the circle,
    distance from (x, y) to (h, k) = r.
  By the Distance Formula,
    √((x - h)² + (y - k)²) = r.
  Squaring both sides:
    (x - h)² + (y - k)² = r².

This is a "distance = constant" equation. In calculus, any curve of the form
"distance from a fixed point = constant" has two crucial properties:

  (i)  It is smooth (no corners) everywhere.
  (ii) Its tangent slope varies continuously along the curve, but its *rate of
       change of slope* its curvature is constant, equal to 1/r.

The circle is the unique plane curve whose curvature is constant. That fact is
the geometric seed of the curvature formula in differential calculus of curves.

Centered at the origin (h = k = 0):

  x² + y² = r²

This is the simplest implicit curve and the one where implicit differentiation
is first introduced.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CIRCLE IS NOT A FUNCTION BUT ITS ARCS ARE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solving x² + y² = r² for y gives two branches:

  Upper arc:   y =  √(r² - x²),   x ∈ (-r, r)
  Lower arc:   y = -√(r² - x²),   x ∈ (-r, r)

The full circle fails the Vertical Line Test (each x in (-r, r) gives two y-values),
so it is not a function of x. But each arc is a function. This matters for calculus
because differentiability and integration must be done piecewise on each arc, or
on the whole circle using implicit methods.

The domain of each arc is the open interval (-r, r):

  • At x = ±r, the square root is zero, and the tangent is vertical.
    The derivative dy/dx = ∓x/√(r² - x²) → ±∞ as x → ±r.
  • The arcs are differentiable on (-r, r), continuous on [-r, r].
  • This is exactly the pattern of the Mean Value Theorem and the Extreme
    Value Theorem: continuity on the closed interval, differentiability on the
    open interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. IMPLICIT DIFFERENTIATION OF THE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The circle x² + y² = r² is the canonical first exercise in implicit differentiation.
Differentiate both sides with respect to x:

  d/dx [x² + y²] = d/dx [r²]
  2x + 2y · (dy/dx) = 0
  2y · (dy/dx) = -2x
  dy/dx = -x/y,   provided y ≠ 0.

Key points:

  • The derivative depends on BOTH x and y. This is the essential feature of
    implicit differentiation: the slope at a point on the circle depends on
    the *point*, not just on the x-coordinate.

  • The formula is undefined when y = 0. Those are the points (r, 0) and (-r, 0),
    where the tangent line is vertical.

  • The formula is zero when x = 0. Those are the points (0, r) and (0, -r),
    where the tangent line is horizontal.

For a circle centered at (h, k), differentiating (x - h)² + (y - k)² = r² gives

  dy/dx = -(x - h)/(y - k),   provided y ≠ k.

The same geometric interpretation holds: horizontal tangent where x = h
(top and bottom of the circle), vertical tangent where y = k (right and left).

This is the point where the circle teaches the essential calculus lesson:
a relation that is not a function can still have a well-defined tangent slope
almost everywhere, via implicit differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TANGENT AND NORMAL LINES TO A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tangent line at a point (x₀, y₀) on the circle x² + y² = r²:

  Slope:     m = -x₀/y₀,   provided y₀ ≠ 0.
  Equation:  y - y₀ = (-x₀/y₀)(x - x₀)
  Simplify:  x₀ x + y₀ y = r².

The simplified form x₀ x + y₀ y = r² is a beautiful result: the tangent at (x₀, y₀)
is linear, and its coefficients are just the coordinates of the point of tangency.
This formula is a cornerstone of analytic geometry and is proved most cleanly by
implicit differentiation.

Normal line at (x₀, y₀):

  Slope:     m_normal = y₀/x₀,   (the negative reciprocal, provided x₀ ≠ 0).
  Equation:  y - y₀ = (y₀/x₀)(x - x₀)

The normal line through a point on the circle always passes through the center.
This is a geometric fact: the radius to the point of tangency is perpendicular
to the tangent line. In calculus, this fact generalises to the "normal line
passes through the center of curvature" idea.

Special points:

  • At (r, 0) or (-r, 0): y₀ = 0, so the tangent is vertical, x = ±r, and the
    normal is horizontal, y = 0 the x-axis.

  • At (0, r) or (0, -r): x₀ = 0, so the tangent is horizontal, y = ±r, and
    the normal is vertical, x = 0 the y-axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. VERTICAL AND HORIZONTAL TANGENTS WHERE dy/dx BREAKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The formula dy/dx = -x/y shows precisely where the derivative behaves unusually:

  Horizontal tangent:  dy/dx = 0  ⇔  x = 0  ⇔  the points (0, r) and (0, -r).
  Vertical tangent:    dy/dx undefined (y = 0)  ⇔  the points (r, 0) and (-r, 0).

At the vertical-tangent points, the circle has *infinite* slope. The derivative
does not exist there in the usual sense, but the tangent line does it is the
vertical line x = r (or x = -r). This is the cleanest first example of a curve
that has a well-defined tangent line at every point but a derivative that fails
to exist at two points.

In the arc functions y = ±√(r² - x²), this shows up as:

  dy/dx = ∓x / √(r² - x²)

As x → ±r, the denominator → 0, so dy/dx → ±∞. The arcs are differentiable on
(-r, r) but have vertical tangents at the endpoints of that open interval.
This is exactly why differentiability is stated on an open interval: the closed
interval [−r, r] includes the vertical-tangent points, where the two-sided
derivative does not exist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE CIRCLE AND THE TRIGONOMETRIC PARAMETRIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important calculus representation of the circle is the
trigonometric parametrization:

  x(t) = h + r cos t
  y(t) = k + r sin t,   t ∈ [0, 2π]

For the unit circle (h = k = 0, r = 1):
  x(t) = cos t,  y(t) = sin t

Why this matters:

  • It converts the implicit circle into a pair of explicit, smooth functions
    of a single parameter t. Derivatives are now ordinary derivatives:

      dx/dt = -r sin t,   dy/dt = r cos t

  • The speed along the curve is constant:

      √((dx/dt)² + (dy/dt)²) = √(r² sin² t + r² cos² t) = r.

    Constant speed is a special feature of the circle a consequence of its
    constant curvature.

  • The tangent slope as a function of t is

      dy/dx = (dy/dt) / (dx/dt) = (r cos t) / (-r sin t) = -cot t.

    Compare with the implicit formula dy/dx = -x/y = -cos t / sin t = -cot t.
    The two formulas agree, as they must.

  • The parametrization is the gateway to circular motion in physics:
      s(t) = r(cos t, sin t)   position
      v(t) = r(-sin t, cos t)  velocity (tangent to the circle)
      a(t) = -r(cos t, sin t)  acceleration (toward the center centripetal)

    Acceleration is the negative of the position vector, so it points toward
    the center with magnitude r. This is circular motion in one line.

The trigonometric parametrization is the origin of the trigonometric functions
as functions on the circle, and it is where the derivatives of sin and cos first
acquire their geometric meaning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. ARC LENGTH OF A CIRCLE THE INTEGRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The arc length formula from the Distance Formula topic is

  L = ∫ from a to b √(1 + (dy/dx)²) dx

For the upper arc y = √(r² - x²):

  dy/dx = -x / √(r² - x²)
  (dy/dx)² = x² / (r² - x²)
  1 + (dy/dx)² = 1 + x²/(r² - x²) = r²/(r² - x²)

So:
  L = ∫ from -r to r √(r²/(r² - x²)) dx = r ∫ from -r to r dx/√(r² - x²)

The integral ∫ dx/√(r² - x²) is arcsin(x/r), so:

  L = r [arcsin(x/r)] from -r to r = r [arcsin(1) - arcsin(-1)]
    = r [π/2 - (-π/2)] = rπ.

This is the upper semicircle. Doubling gives the full circumference:

  C = 2πr.

The point: the familiar formula C = 2πr is actually an integral formula. It comes
from integrating ds = √(1 + (dy/dx)²) dx along the arc, which in turn comes
from the Distance Formula applied infinitesimally. The circle is where the
arc-length formula first works out to a clean answer.

With the trigonometric parametrization, the computation is even cleaner:

  L = ∫ from 0 to 2π √((dx/dt)² + (dy/dt)²) dt
    = ∫ from 0 to 2π √(r² sin² t + r² cos² t) dt
    = ∫ from 0 to 2π r dt
    = 2πr.

The speed is constant, so the integral is trivial. This is exactly the advantage
of the parametrization: it makes the arc-length integral a one-line computation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. AREA OF A CIRCLE THE INTEGRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The familiar area formula A = πr² is also an integral. Using the upper arc:

  A = 2 ∫ from -r to r √(r² - x²) dx

The integral ∫ √(r² - x²) dx is a standard trigonometric-substitution integral:

  Let x = r sin θ,  dx = r cos θ dθ,  √(r² - x²) = r cos θ.
  Then ∫ √(r² - x²) dx = ∫ r² cos² θ dθ.

With the limits x = -r → θ = -π/2, and x = r → θ = π/2:

  A = 2 ∫ from -π/2 to π/2 r² cos² θ dθ
    = 2r² ∫ from -π/2 to π/2 cos² θ dθ
    = 2r² · (π/2)
    = πr².

The point: the area formula is an integral, and the trigonometric substitution
that computes it is one of the standard techniques of calculus. The circle is
where this substitution is first introduced.

Using the parametric form and Green's theorem (advanced), the area can also be
written as a line integral:

  A = (1/2) ∮ (x dy - y dx)

For x = r cos t, y = r sin t, this gives

  A = (1/2) ∫ from 0 to 2π [r cos t · r cos t - r sin t · (-r sin t)] dt
    = (1/2) ∫ from 0 to 2π r² dt
    = πr².

The circle is the simplest curve for which Green's theorem produces a clean,
familiar answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. CURVATURE THE CIRCLE AS THE CONSTANT-CURVATURE CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The curvature κ of a curve at a point measures how sharply the curve is turning:

  κ = |y''| / (1 + (y')²)^(3/2)

For the upper arc y = √(r² - x²):

  y' = -x / √(r² - x²)
  y'' = -r² / (r² - x²)^(3/2)

Substituting into the curvature formula gives, after simplification:

  κ = 1/r.

The curvature of a circle is the SAME at every point and equals the reciprocal
of its radius. This is the geometric meaning of the radius: a small circle curves
sharply (large κ), a large circle curves gently (small κ). A straight line is
the limiting case r → ∞, with κ = 0.

The circle is the unique plane curve of constant curvature. Every differential
geometry course begins by using the circle as the reference for what "curvature"
means the osculating circle at a point of an arbitrary curve is the circle
that best matches the curve's curvature there, and its radius is 1/κ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. RELATED RATES ON A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The circle is the standard setting for related-rates problems: two quantities
change together, constrained by the circle's equation.

  Example 1 area growing as radius grows:
    A = πr².
    dA/dt = 2πr · (dr/dt).
    If dr/dt is constant, dA/dt is proportional to r the area grows faster
    when the circle is larger.

  Example 2 a point moving on the circle:
    x² + y² = r².
    Differentiate with respect to t:
      2x(dx/dt) + 2y(dy/dt) = 0
      x(dx/dt) + y(dy/dt) = 0.
    This says the velocity vector (dx/dt, dy/dt) is perpendicular to the position
    vector (x, y) a fact that is obvious from the parametrization but which
    the implicit relation gives directly.

  Example 3 ladder sliding against a circle:
    A ladder of fixed length L touches a circular obstacle; the rate at which
    one end moves determines the rate at which the other end moves. The
    constraint is an implicit circle equation, and the method is implicit
    differentiation with respect to time.

Related rates are the applied face of implicit differentiation, and the circle
is where implicit differentiation is first learned. The two topics are inseparable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE CIRCLE AS A CONIC AND CONNECTIONS TO OTHER CURVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The circle belongs to the family of conic sections:

  Circle:       x² + y² = r²                     (a = b, no cross term)
  Ellipse:      x²/a² + y²/b² = 1                (a ≠ b)
  Parabola:     y = ax² + bx + c                 (or x = ay² + by + c)
  Hyperbola:    x²/a² - y²/b² = 1

The circle is the special case of the ellipse where the two axes are equal. This
matters in calculus because:

  • The ellipse generalises the circle, and its implicit differentiation is
    structurally identical:
      x²/a² + y²/b² = 1  ⇒  2x/a² + 2y/b² · y' = 0  ⇒  y' = -(b²/a²)(x/y).

  • When a = b = r, this reduces to y' = -x/y the circle formula. The circle
    is the simplest conic to differentiate, and its formula is the template for
    the others.

  • In polar coordinates, the circle centered at the origin is simply r = R
    (constant). Circles are the simplest curves in polar coordinates, just as
    lines are the simplest in Cartesian coordinates. This dual simplicity is
    why the circle is where polar-coordinate calculus is first introduced.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. GREEN'S THEOREM, POLAR AREA, AND THE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In polar coordinates (r, θ), the area element is dA = (1/2) r² dθ, and the
area of a region is

  A = (1/2) ∫ from α to β r(θ)² dθ.

For a circle of radius R centered at the origin, r(θ) = R for all θ:

  A = (1/2) ∫ from 0 to 2π R² dθ = (1/2) R² · 2π = πR².

The polar area formula is derived from Green's theorem, which itself generalises
the circle area computation. The circle is where the polar-coordinate area
formula is first checked, and where the area element dA = (1/2) r² dθ is
first made intuitive.

The circle is also the reference shape for the polar-coordinate line element:

  ds = √(dr² + r² dθ²).

For a circle (dr = 0), this reduces to ds = R dθ, and the arc length is
∫ R dθ = R Δθ the arc length formula in its simplest form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE FULL CALCULUS PIPELINE ON A CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Consider the circle x² + y² = 25 and the point (3, 4) on it.
Complete every standard calculus task.

  Step 1 Verify the point is on the circle:
    3² + 4² = 9 + 16 = 25.  ✔

  Step 2 Implicit derivative at the point:
    dy/dx = -x/y = -3/4.
    The tangent slope at (3, 4) is -3/4.

  Step 3 Tangent line (point-slope form):
    y - 4 = (-3/4)(x - 3)
    4y - 16 = -3x + 9
    3x + 4y = 25.
    This matches the tangent formula x₀ x + y₀ y = r², with (x₀, y₀) = (3, 4), r² = 25.

  Step 4 Normal line (perpendicular slope):
    m_normal = 4/3.
    y - 4 = (4/3)(x - 3)
    3y - 12 = 4x - 12
    4x - 3y = 0.
    The normal passes through the origin (the center) as expected.

  Step 5 Vertical and horizontal tangent points:
    Horizontal: x = 0 ⇒ (0, 5) and (0, -5),  slope 0.
    Vertical:   y = 0 ⇒ (5, 0) and (-5, 0),  slope undefined.

  Step 6 Upper arc as a function:
    y = √(25 - x²),  x ∈ (-5, 5).
    dy/dx = -x / √(25 - x²).
    At x = 3: -3/√16 = -3/4.  ✔  (consistent with the implicit result)

  Step 7 Arc length of the upper semicircle:
    L = ∫ from -5 to 5 √(1 + (dy/dx)²) dx
      = 5 ∫ from -5 to 5 dx / √(25 - x²)
      = 5 [arcsin(x/5)] from -5 to 5
      = 5 [arcsin(1) - arcsin(-1)] = 5π.
    Full circle: C = 10π = 2π(5).  ✔

  Step 8 Area of the circle:
    A = 2 ∫ from -5 to 5 √(25 - x²) dx = 25π.
    Check: A = πr² = π · 5² = 25π.  ✔

  Step 9 Curvature of the circle:
    κ = 1/r = 1/5 at every point.

  Step 10 Parametrize:
    x(t) = 5 cos t,  y(t) = 5 sin t,  t ∈ [0, 2π].
    Velocity: (-5 sin t, 5 cos t),  speed = 5 (constant).
    Acceleration: (-5 cos t, -5 sin t) = -position, pointing toward the center.

  Every major idea in differential and integral calculus on curves implicit
  differentiation, tangent and normal lines, arc length, area, curvature,
  parametrization, related rates is exhibited in this single example.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. OPTIMIZATION ON THE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A classic optimization problem uses the circle as a constraint:

  Problem:  Find the point on the circle x² + y² = r² that is closest to or
            farthest from a given point (or that maximises a given function).

  Approach:  Use the parametrization x = r cos t, y = r sin t. The problem
             becomes an unconstrained optimization in the single variable t.

  Example:  Maximize the sum S = x + y on x² + y² = r².
    S(t) = r cos t + r sin t
    S'(t) = -r sin t + r cos t = 0
      ⇒ sin t = cos t
      ⇒ t = π/4 or t = 5π/4.
    S(π/4) = r(√2/2 + √2/2) = r√2   (maximum)
    S(5π/4) = -r√2                   (minimum)

  The point (r/√2, r/√2) is the maximum-sum point; the opposite point is the
  minimum-sum point. The solution exploits the parametrization, which reduces a
  two-variable constrained problem to a one-variable unconstrained problem.

  Lagrange multipliers:  Alternatively, maximize f(x, y) = x + y subject to
  g(x, y) = x² + y² - r² = 0 via ∇f = λ∇g:
    (1, 1) = λ(2x, 2y)  ⇒  x = y = 1/(2λ).
  Substituting into the constraint: 2x² = r²  ⇒  x = y = ±r/√2 the same result.
  The circle is the standard first example for Lagrange multipliers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GEOMETRY
  Standard equation:       (x - h)² + (y - k)² = r²
  Centered at origin:      x² + y² = r²
  General form:            x² + y² + Dx + Ey + F = 0
  Center from general:     (-D/2, -E/2)
  Radius from general:     √((D/2)² + (E/2)² - F)
  Circumference:           C = 2πr
  Area:                    A = πr²
  Diameter:                d = 2r

  IMPLICIT DIFFERENTIATION
  dy/dx = -x/y                       (centered at origin)
  dy/dx = -(x - h)/(y - k)           (center at (h, k))
  Tangent line:            x₀x + y₀y = r²   (at point (x₀, y₀) on x² + y² = r²)
  Horizontal tangent:      x = h  (top and bottom of circle)
  Vertical tangent:        y = k  (right and left of circle)

  ARC FUNCTIONS
  Upper arc:               y =  √(r² - x²),   x ∈ (-r, r)
  Lower arc:               y = -√(r² - x²),   x ∈ (-r, r)
  Derivative:              dy/dx = ∓x / √(r² - x²)   (upper: minus; lower: plus)
  Vertical tangent:        at x = ±r  (open-interval endpoints)

  PARAMETRIZATION
  Standard:                x(t) = h + r cos t,  y(t) = k + r sin t,   t ∈ [0, 2π]
  Velocity:                (dx/dt, dy/dt) = (-r sin t, r cos t)
  Speed:                   √((dx/dt)² + (dy/dt)²) = r  (constant)
  Acceleration:            (-r cos t, -r sin t) = -position (centripetal)
  Slope via t:             dy/dx = (dy/dt)/(dx/dt) = -cot t

  ARC LENGTH
  General formula:         L = ∫ √(1 + (dy/dx)²) dx
  For the circle:          C = 2πr  (computed from the integral)
  Parametric form:         L = ∫ √((dx/dt)² + (dy/dt)²) dt  = 2πr
  Semicircle:              L = πr

  AREA
  General formula:         A = 2 ∫ from -r to r √(r² - x²) dx
  Trigonometric sub:       x = r sin θ  ⇒  A = πr²
  Polar area:              A = (1/2) ∫ from 0 to 2π r² dθ = πr²
  Green's theorem:         A = (1/2) ∮ (x dy - y dx) = πr²

  CURVATURE
  κ = |y''| / (1 + (y')²)^(3/2)
  For a circle:            κ = 1/r  (constant)
  Osculating circle:       radius = 1/κ, matches curvature at a point

  POLAR COORDINATES
  Circle centered at origin:   r = R (constant)
  Line element:                ds = √(dr² + r² dθ²)
  Area element:                dA = (1/2) r² dθ

  MOTION AND RELATED RATES
  Position on circle:      s(t) = (r cos t, r sin t)
  Velocity:                s'(t) = (-r sin t, r cos t)
  Acceleration:            s''(t) = -s(t)   (centripetal, magnitude r)
  Constraint:              x² + y² = r²   ⇒  x(dx/dt) + y(dy/dt) = 0
                           (velocity perpendicular to position)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A circle is the set of all points at a fixed distance from a center.
  In calculus, it is the prototype of an implicit curve and the reference
  for constant curvature.

The five operational truths:

  1. The circle is not a function, but it is differentiable almost everywhere.
       The upper and lower arcs are functions on (-r, r), and the full circle
       can be differentiated implicitly:
         x² + y² = r²  ⇒  dy/dx = -x/y,   y ≠ 0.
     This is the first and most important example of implicit differentiation.
     The lesson: differentiability does not require being a function globally;
     it requires being smooth locally.

  2. Tangent and normal lines are determined by the point.
       Tangent at (x₀, y₀):  x₀ x + y₀ y = r².
       Normal at (x₀, y₀) passes through the center.
     The tangent is perpendicular to the radius at every point, which is the
     geometric face of the derivative's sign change around the circle.

  3. Vertical and horizontal tangents locate the endpoints of the arcs.
       Horizontal:  x = h (top and bottom).
       Vertical:    y = k (left and right).
     The derivative dy/dx = -(x - h)/(y - k) is zero at the top/bottom and
     undefined at the left/right. The open-interval domain of each arc
     excludes the vertical-tangent points.

  4. The parametrization (cos t, sin t) is the calculus-native description.
       It converts the implicit circle into two smooth functions of t, gives
       constant speed r, and yields the tangent slope dy/dx = -cot t in agreement
       with the implicit formula. It is the origin of trigonometric functions
       as functions on the circle and the source of all of circular motion.

  5. The familiar formulas for circumference and area are integrals.
       C = 2πr = ∫ √(1 + (y')²) dx  (arc-length integral)
       A = πr²  = 2 ∫ √(r² - x²) dx  (area integral)
     The circle is where the arc-length and area formulas are first evaluated,
     and where trigonometric substitution is first used. The curvature κ = 1/r
     is the third constant of the circle: constant curvature is what makes the
     formulas come out clean.

Master the calculus of the circle, and you have the template for every conic:
implicit differentiation, tangent and normal lines, parametrization, arc length,
area, curvature, and related rates. The circle is not a special case to memorise it is the reference case from which the others follow.
  `,
  examples: [
    "x² + y² = 25 is a circle centered at origin with r = 5",
    "(x - 3)² + (y - 2)² = 16 is a circle centered at (3, 2) with r = 4",
    "Implicit derivative: x² + y² = r² ⇒ dy/dx = -x/y (for y ≠ 0)",
    "Tangent slope at (3, 4) on x² + y² = 25: dy/dx = -3/4",
    "Tangent line formula: x₀x + y₀y = r²; at (3, 4) with r = 5: 3x + 4y = 25",
    "Normal line at (3, 4) on x² + y² = 25: slope 4/3, passes through the origin",
    "Horizontal tangents at (0, r) and (0, -r); vertical tangents at (r, 0) and (-r, 0)",
    "Upper arc y = √(r² - x²), x ∈ (-r, r); derivative dy/dx = -x/√(r² - x²), vertical at x = ±r",
    "Parametrization: x(t) = r cos t, y(t) = r sin t, t ∈ [0, 2π]",
    "Velocity: (-r sin t, r cos t); speed = r (constant)",
    "Acceleration: -position vector, toward center (centripetal motion)",
    "Slope via parametrization: dy/dx = (dy/dt)/(dx/dt) = -cot t, matches -x/y = -cos t/sin t",
    "Arc length of full circle: L = ∫ from 0 to 2π r dt = 2πr (constant speed)",
    "Arc length of upper semicircle via Cartesian: L = r ∫ from -r to r dx/√(r² - x²) = rπ",
    "Area via integral: A = 2 ∫ from -r to r √(r² - x²) dx = πr² (trig sub x = r sin θ)",
    "Polar area of circle: A = (1/2) ∫ from 0 to 2π r² dθ = πr²",
    "Green's theorem area: A = (1/2) ∮ (x dy - y dx) = πr² for the circle",
    "Curvature of circle: κ = 1/r (constant at every point); straight line is r → ∞, κ = 0",
    "Related rates: A = πr² ⇒ dA/dt = 2πr(dr/dt); area grows faster at larger r",
    "Related rates on circle: x² + y² = r² ⇒ x(dx/dt) + y(dy/dt) = 0 (velocity ⟂ position)",
    "Optimization on circle: maximize x + y subject to x² + y² = r² ⇒ point (r/√2, r/√2), max = r√2",
    "Lagrange multipliers on circle: ∇(x+y) = λ∇(x²+y²-r²) gives x = y = r/√2 the same optimum",
    "Ellipse generalisation: x²/a² + y²/b² = 1 ⇒ dy/dx = -(b²/a²)(x/y); circle case a = b = r gives -x/y",
    "Polar form: circle centered at origin is r = R (constant); line element ds = √(dr² + r²dθ²) = R dθ",
    "Full worked pipeline: x²+y²=25 at (3,4) verify point, implicit slope -3/4, tangent 3x+4y=25, normal 4x-3y=0, arc length 5π, area 25π, curvature 1/5, parametrization (5cos t, 5sin t)",
  ],
};

export default topic;