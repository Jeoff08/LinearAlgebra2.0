// filename: the-differential-calculus.ts

const topic = {
  id: "the-differential-calculus",
  title: "The Differential A Calculus Perspective",
  summary:
    "The differential of y = f(x) at a point is the linear part of the change in y, defined by dy = f'(x) dx. In calculus, the differential is the object that makes linear approximation rigorous (f(x + dx) ≈ f(x) + dy), that quantifies error propagation (|Δf| ≈ |f'(x)| |Δx|), that distinguishes the exact change Δy from the tangent-line change dy (with the difference controlled by the second derivative), that makes the chain rule invariant (dy = (dy/du) du), and that drives the notation of integration and differential equations. This treatment develops the definition, the geometric picture, the Δy vs. dy distinction, linear approximation, absolute/relative/percentage error, the chain rule in differential form, and the applications to related rates, implicit differentiation, and separation of variables.",
  details: `
The differential of a function y = f(x) at a point x is the quantity

  dy = f'(x) dx,

where dx is an arbitrary increment in the input and f'(x) is the derivative at x. The differential dy is the *linear part* of the change in f the change that would occur if f were replaced by its tangent line. It is the most useful single object in calculus for approximation and error analysis, and it is the notation that makes the chain rule, integration by substitution, and separation of variables rigorous.

  • Definition:      dy = f'(x) dx.
  • Geometric:       dy is the vertical change along the tangent line when x moves by dx.
  • Approximation:   f(x + dx) ≈ f(x) + dy,   with error (1/2) f''(c)(dx)².
  • Error:           |Δf| ≈ |f'(x)| |Δx|;   relative error dy/y.
  • Invariance:      dy = (dy/du) du  for any intermediate variable u.
  • Integration:     ∫ f(x) dx  uses dx as the differential of the integration variable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION AND MEANING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a differentiable function y = f(x) and an arbitrary increment dx, the differential is defined by

  dy = f'(x) dx.

The two factors:

  • dx is chosen freely it is an increment in the independent variable x.
  • f'(x) is the derivative at x the local slope of f.
  • dy is the *linear part* of the change in f for that increment.

The formula is not a definition of the derivative (that is a limit); it is a definition of the differential as a new quantity, obtained by *multiplying* the derivative by the chosen increment.

A useful way to think of it: the derivative f'(x) tells you the *rate* at which y changes with respect to x. The differential dy tells you the *amount* by which the tangent line rises when x moves by dx. The first is a rate, the second is an amount.

  dy/dx = f'(x)   (rate of change a derivative)
  dy = f'(x) dx   (linear approximation to the change a differential)

The distinction is exactly the distinction between a slope and a rise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GEOMETRIC PICTURE TANGENT LINE VERSUS CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Draw the graph of y = f(x). At a point (x, f(x)):

  • Draw the tangent line with slope f'(x).
  • Move horizontally by dx.
  • The tangent line rises by dy = f'(x) dx.
  • The curve rises by Δy = f(x + dx) − f(x).

The two rises are different:

  dy = vertical change along the tangent line.
  Δy = vertical change along the actual curve.

For a convex function (f'' > 0), the curve lies above its tangent line, so Δy > dy. For a concave function (f'' < 0), the curve lies below its tangent line, so Δy < dy. The difference is second-order:

  Δy − dy = (1/2) f''(c) (dx)²   for some c between x and x + dx.

This geometric interpretation is the reason dy is called the *linear approximation* to Δy: it is the change measured along the linear object (the tangent line) that best matches the curve at that point.

As dx shrinks:

  • dy stays proportional to dx.
  • Δy → dy, because the second-order term shrinks faster than dx.
  • The tangent line becomes a better and better approximation to the curve.

This is the geometric content of differentiability: the curve is well-approximated by its tangent line, and the differential is the error-free change measured along that tangent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. Δy VERSUS dy THE KEY DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The actual change is

  Δy = f(x + Δx) − f(x).

The differential is

  dy = f'(x) dx,   where we may take dx = Δx.

For small dx, the two are close but not identical:

  Δy = f'(x) dx + (1/2) f''(x) (dx)² + (1/6) f'''(x) (dx)³ + ...
  dy = f'(x) dx.

The differential is the *first-order truncation* of the Taylor expansion of Δy. The difference is second-order in dx:

  Δy − dy = (1/2) f''(c) (dx)²  for some c between x and x + dx.

  Example f(x) = x², x = 3, dx = 0.1:

    dy = f'(3) dx = 2(3)(0.1) = 0.6.
    Δy = f(3.1) − f(3) = 9.61 − 9 = 0.61.
    Δy − dy = 0.01.
    The error is (1/2) f''(c)(dx)² = (1/2)(2)(0.01) = 0.01, with c = 3.05.
    (The second derivative is constant here, so the error formula is exact.)

  Example f(x) = x², x = 3, dx = 0.01:

    dy = 2(3)(0.01) = 0.06.
    Δy = f(3.01) − f(3) = 9.0601 − 9 = 0.0601.
    Δy − dy = 0.0001, a factor of 100 smaller.
    The error shrinks as (dx)², while dy shrinks as dx. So the *relative*
    error between Δy and dy shrinks as dx.

The pattern:

  • dy is exact for a linear function (f'' = 0).
  • dy is a first-order approximation to Δy in general.
  • The error Δy − dy is second-order in dx.

The distinction matters in every application of differentials. When we write f(x + dx) ≈ f(x) + dy, we are writing a *tangent-line approximation* with a second-order error. The approximation is valid when dx is small enough that the second-order term is negligible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. LINEAR APPROXIMATION THE PRIMARY APPLICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Because dy ≈ Δy, we can approximate f at a nearby point:

  f(x + dx) ≈ f(x) + f'(x) dx.

This is the *linear approximation* or *tangent-line approximation*:

  f(x + dx) ≈ f(x) + dy.

The formula is used when f(x) and f'(x) are easy to evaluate at a known point, and dx is small. The approximation is exact for linear functions and has second-order error in general.

  Example √(4.02):

    f(x) = √x,  x = 4,  dx = 0.02.
    f(4) = 2,  f'(4) = 1/(2√4) = 1/4.
    dy = (1/4)(0.02) = 0.005.
    √(4.02) ≈ 2 + 0.005 = 2.005.
    Actual √(4.02) ≈ 2.004995 the approximation is accurate to four decimal places.

  Example sin(0.1):

    f(x) = sin x,  x = 0,  dx = 0.1.
    f(0) = 0,  f'(0) = cos(0) = 1.
    dy = 1 · 0.1 = 0.1.
    sin(0.1) ≈ 0 + 0.1 = 0.1.
    Actual sin(0.1) ≈ 0.09983 accurate to four decimal places.

  Example e^(0.01):

    f(x) = e^x,  x = 0,  dx = 0.01.
    f(0) = 1,  f'(0) = 1.
    dy = 1 · 0.01 = 0.01.
    e^(0.01) ≈ 1 + 0.01 = 1.01.
    Actual e^(0.01) ≈ 1.010050 accurate to four decimal places.

  Example (2.01)⁵:

    f(x) = x⁵,  x = 2,  dx = 0.01.
    f(2) = 32,  f'(2) = 5(2)⁴ = 80.
    dy = 80 · 0.01 = 0.8.
    (2.01)⁵ ≈ 32 + 0.8 = 32.8.
    Actual (2.01)⁵ ≈ 32.80804 the approximation is accurate to about 0.25%.

The pattern: pick a base point x where f and f' are easy, and use the linear approximation to estimate f at x + dx. The approximation is accurate to second order in dx.

The error formula is

  |Δy − dy| = (1/2) |f''(c)| (dx)²   for some c between x and x + dx,

so the error is controlled by the second derivative on the interval. When the second derivative is bounded, the approximation can be made as accurate as desired by shrinking dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. ABSOLUTE, RELATIVE, AND PERCENTAGE ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If x is measured with an error dx (i.e., the true value is x + dx, and we use x), then f(x) has an approximately computed error

  Δf ≈ dy = f'(x) dx.

The absolute error is |dy| = |f'(x)| |dx|.

The *relative* error is

  dy/y = [f'(x)/f(x)] dx.

The *percentage* error is

  (dy/y) × 100% = [f'(x)/f(x)] dx × 100%.

The relative error formula is the source of all error propagation rules:

  • If f(x) = xⁿ, then f'(x)/f(x) = n/x, so dy/y = n (dx/x). The relative
    error in f is n times the relative error in x.
  • If f(x) = kx, then f'(x)/f(x) = 1/x, so dy/y = dx/x. The relative error
    in a linear function equals the relative error in the input.
  • If f(x) = ln x, then f'(x)/f(x) = 1/(x ln x), so the relative error in ln x
    is (1/ln x)(dx/x) much larger than the relative error in x when ln x is
    small (near x = 1), much smaller when ln x is large.

Worked example area of a circle:

  A = πr².
  dA = 2πr dr.
  dA/A = 2πr dr / (πr²) = 2 (dr/r).

  If r = 10 cm and dr = 0.1 cm:
    dr/r = 0.01, so dA/A = 0.02 (2% relative error).
    dA = 2π(10)(0.1) = 2π cm² ≈ 6.28 cm² (absolute error).
    A = 100π cm² ≈ 314.16 cm², so the area has about 2% error ≈ 6.28 cm².

Worked example volume of a cube:

  V = s³.
  dV = 3s² ds.
  dV/V = 3 (ds/s).

  If s = 10 cm and ds = 0.05 cm:
    ds/s = 0.005, so dV/V = 0.015 (1.5% relative error).
    dV = 3(100)(0.05) = 15 cm³ (absolute error).
    V = 1000 cm³, so the volume has about 1.5% error ≈ 15 cm³.

Worked example period of a pendulum:

  T = 2π√(L/g).
  dT/dL = π/(√(gL)).
  dT/T = (1/2) (dL/L).

  If L = 1 m and dL = 0.01 m:
    dL/L = 0.01, so dT/T = 0.005 (0.5% relative error).
    dT = T · 0.005 ≈ 2.007 · 0.005 ≈ 0.010 s (absolute error).

The error-propagation formulas are the *entire content* of first-order error analysis. They follow directly from the differential formula and the algebra of relative errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE CHAIN RULE IN DIFFERENTIAL FORM INVARIANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important structural property of the differential is *invariance under substitution*:

  dy = (dy/du) du,   for any intermediate variable u.

This holds whether u is the original variable x or a function u = g(x) of another variable. The differential notation is therefore *uniform* across all substitutions.

  Example y = (x² + 1)⁵:
    Let u = x² + 1, so y = u⁵.
    dy = 5u⁴ du = 5(x² + 1)⁴ · 2x dx = 10x(x² + 1)⁴ dx.

  Example y = sin(x²):
    Let u = x², so y = sin u.
    dy = cos u du = cos(x²) · 2x dx = 2x cos(x²) dx.

  Example y = e^(√x):
    Let u = √x, so y = e^u.
    dy = e^u du = e^(√x) · (1/(2√x)) dx = e^(√x) dx / (2√x).

The invariance is what makes the differential notation rigorous in:

  • Integration by substitution: ∫ f(g(x)) g'(x) dx = ∫ f(u) du, with
    u = g(x) and du = g'(x) dx.
  • Separation of variables: dy/dx = g(x)h(y) ⇒ dy/h(y) = g(x) dx.
  • Implicit differentiation: F(x, y) = 0 ⇒ F_x dx + F_y dy = 0.
  • Related rates: dV/dt = (dV/dr)(dr/dt), or dV = V'(r) dr.

Without invariance, "cancelling dx" or "substituting du" would be a heuristic. With invariance, it is a theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE DIFFERENTIAL AS THE FOUNDATION OF INTEGRATION NOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The notation ∫ f(x) dx is read as "the integral of f with respect to x." The dx in the notation is the differential of x it tells you the variable of integration and it is the *object* being integrated against.

The relationship to the differential:

  ∫ f(x) dx   is the antiderivative F such that dF = f(x) dx.

That is, the indefinite integral is the function whose differential is f(x) dx. This is a stronger statement than "antiderivative" it is the differential-form statement that

  d[∫ f(x) dx] = f(x) dx.

The dx is not just a notational ornament; it is the differential. Its presence is what makes the expression dimensionally consistent and what justifies substitution, integration by parts, and the change-of-variable formula.

The substitution rule in differential notation:

  ∫ f(g(x)) g'(x) dx = ∫ f(u) du,   with u = g(x),  du = g'(x) dx.

The left-hand dx and the right-hand du are the differentials of the substitution. The equality is the invariance of the differential under composition (§6), read backwards. This is why the substitution rule works: the differential notation is *designed* for it.

The integration-by-parts formula in differential notation:

  ∫ u dv = uv − ∫ v du.

The formula is a rearrangement of the product rule d(uv) = u dv + v du. The differentials du and dv are the same objects that appear in the differential formulas.

The presence of dx in every integral is therefore not a decoration; it is the differential of the integration variable, and it is what makes the chain rule, the product rule, and the separation of variables all consistent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DIFFERENTIALS IN RELATED RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a related-rates problem, two quantities are related by an equation and their rates of change with respect to time are related. The differential form is the key:

  If Q = f(r), then dQ = f'(r) dr, and dividing by dt:
  dQ/dt = f'(r) (dr/dt).

  Worked example a spherical balloon is inflated at 100 cm³/s. At what rate
  is the radius increasing when r = 5 cm?

    V = (4/3)πr³  ⇒  dV = 4πr² dr.
    dV/dt = 4πr² (dr/dt).
    100 = 4π(25) (dr/dt)  ⇒  dr/dt = 1/π ≈ 0.318 cm/s.

  Worked example a ladder 10 m long slides down a wall. The bottom moves
  away at 1 m/s. At what rate is the top descending when the bottom is 6 m
  from the wall?

    x² + y² = 100  ⇒  2x dx + 2y dy = 0  ⇒  x dx/dt + y dy/dt = 0.
    At x = 6: y = 8.
    (6)(1) + (8)(dy/dt) = 0  ⇒  dy/dt = -6/8 = -0.75 m/s.

  Worked example a circular oil slick spreads with radius increasing at
  0.1 m/min. How fast is the area growing when r = 10 m?

    A = πr²  ⇒  dA = 2πr dr.
    dA/dt = 2πr (dr/dt) = 2π(10)(0.1) = 2π ≈ 6.28 m²/min.

The differential form (dQ = f'(r) dr) is often easier to write first, then divide by dt. The chain-rule invariance (§6) guarantees that the differential relationship holds at the level of rates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. DIFFERENTIALS IN IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a curve defined implicitly by F(x, y) = 0, differentiate both sides using the differential operator:

  F_x dx + F_y dy = 0  ⇒  dy/dx = −F_x / F_y.

  Example x² + y² = 25:

    d(x² + y²) = d(25)
    2x dx + 2y dy = 0
    dy/dx = −x/y.

  Example x² + xy + y² = 7:

    2x dx + (x dy + y dx) + 2y dy = 0
    (2x + y) dx + (x + 2y) dy = 0
    dy/dx = −(2x + y)/(x + 2y).

The differential form makes implicit differentiation mechanical: differentiate each term, collect the dx and dy terms, solve for dy/dx. It also directly produces the *tangent line* in differential form:

  F_x(x₀, y₀)(x − x₀) + F_y(x₀, y₀)(y − y₀) = 0.

The differential notation is thus the natural language for implicit differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. DIFFERENTIALS IN SEPARABLE DIFFERENTIAL EQUATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A separable first-order equation dy/dx = g(x)h(y) is solved by writing

  dy/h(y) = g(x) dx

and integrating both sides:

  ∫ dy/h(y) = ∫ g(x) dx.

The validity of this separation depends entirely on the differential notation. The equation dy/dx = g(x)h(y) is an equality of derivatives; multiplying both sides by dx gives an equality of differentials:

  dy = g(x)h(y) dx,
  dy/h(y) = g(x) dx.

The final equation is an equality of differential forms, and integrating both sides gives the solution.

  Example dy/dx = xy:

    dy/y = x dx
    ∫ dy/y = ∫ x dx
    ln|y| = x²/2 + C
    y = Ce^(x²/2).

  Example dy/dx = y²:

    dy/y² = dx
    ∫ y^(-2) dy = ∫ dx
    -1/y = x + C
    y = -1/(x + C).

The differential notation is not decorative here it is the notation that justifies treating dy and dx as objects to be separated, because the chain rule (invariance of the differential) makes them genuine differentials.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. DIFFERENTIALS AND THE DERIVATIVE OF THE INVERSE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For an invertible function y = f(x) with inverse x = f⁻¹(y), the differentials satisfy

  dy = f'(x) dx   and   dx = (f⁻¹)'(y) dy.

Dividing the second by the first:

  dx/dy = 1 / (dy/dx).

The reciprocal relationship between dy/dx and dx/dy is the differential version of the inverse function theorem:

  (f⁻¹)'(y) = 1 / f'(f⁻¹(y)).

  Example y = x³,  inverse x = y^(1/3):

    dy/dx = 3x².
    dx/dy = 1/(3x²) = 1/(3 y^(2/3)) = (1/3) y^(-2/3).
    This matches (f⁻¹)'(y) = (1/3) y^(-2/3). ✔

The reciprocal relationship is what makes the derivative formulas for logarithms (inverse of exponentials), inverse trig functions, and inverse hyperbolic functions derivable from the forward formulas. It is a direct consequence of the differential invariance (§6).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Linear approximation of a radical:

  Approximate √(25.1).

  f(x) = √x,  x = 25,  dx = 0.1.
  f'(25) = 1/(2·5) = 1/10.
  dy = (1/10)(0.1) = 0.01.
  √(25.1) ≈ 5.01.
  Actual √(25.1) ≈ 5.009990 accurate to five decimal places.

Problem 2 Linear approximation of a trigonometric function:

  Approximate sin(0.02).

  f(x) = sin x,  x = 0,  dx = 0.02.
  f'(0) = 1.
  dy = 0.02.
  sin(0.02) ≈ 0.02.
  Actual sin(0.02) ≈ 0.019999 accurate to five decimal places.

Problem 3 Linear approximation of a power:

  Approximate (8.02)^(1/3).

  f(x) = x^(1/3),  x = 8,  dx = 0.02.
  f'(8) = (1/3)(8)^(-2/3) = (1/3)(1/4) = 1/12.
  dy = (1/12)(0.02) = 0.00167.
  (8.02)^(1/3) ≈ 2 + 0.00167 = 2.00167.
  Actual (8.02)^(1/3) ≈ 2.001665 accurate to five decimal places.

Problem 4 Error propagation in a sphere:

  The radius of a sphere is measured as 5 cm with an error of 0.02 cm.
  Estimate the absolute and relative errors in the volume.

  V = (4/3)πr³.
  dV = 4πr² dr = 4π(25)(0.02) = 2π cm³ ≈ 6.28 cm³.
  dV/V = 3 dr/r = 3(0.02/5) = 0.012 (1.2% relative error).
  V = (4/3)π(125) ≈ 523.6 cm³, so the error is about 6.28 cm³ (1.2%).

Problem 5 Related rates:

  A cone's height is twice its radius. If the radius is increasing at 0.5 cm/s,
  how fast is the volume increasing when r = 3 cm?

  h = 2r,  V = (1/3)πr²h = (1/3)πr²(2r) = (2/3)πr³.
  dV = 2πr² dr.
  dV/dt = 2π(9)(0.5) = 9π ≈ 28.27 cm³/s.

Problem 6 Implicit differentiation:

  Find dy/dx for sin(xy) = x.

  cos(xy) · (x dy + y dx) = dx.
  x cos(xy) dy = [1 − y cos(xy)] dx.
  dy/dx = [1 − y cos(xy)] / [x cos(xy)].

Problem 7 Separation of variables:

  Solve dy/dx = 2xy with y(0) = 3.

  dy/y = 2x dx
  ln|y| = x² + C
  y = Ae^(x²)
  y(0) = 3  ⇒  A = 3
  y = 3e^(x²).

These problems cover the full range of the differential: linear approximation, error propagation, related rates, implicit differentiation, and separation of variables. Each uses the differential formula in a different applied context, and each is a mechanical application of dy = f'(x) dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing dy and Δy.
    dy is the linear approximation (tangent-line change); Δy is the actual
    change (curve change). They agree to first order but differ by the second-
    order term (1/2) f''(c)(dx)².

  Mistake 2: Forgetting the derivative factor in dy.
    dy = f'(x) dx, not dy = f(x) dx. The differential is the derivative times
    dx, not the function times dx.

  Mistake 3: Forgetting dx.
    The differential is a product with dx; dropping it converts the differential
    into the derivative. dy = 2x dx (not 2x) for y = x².

  Mistake 4: Applying linear approximation when dx is not small.
    The approximation f(x + dx) ≈ f(x) + f'(x) dx is first-order. When dx is
    large, the second-order term dominates and the approximation fails. Estimate
    the error with the second derivative before relying on the approximation.

  Mistake 5: Using the wrong point for the approximation.
    In f(x + dx) ≈ f(x) + f'(x) dx, f and f' are evaluated at the *starting*
    point x, not at x + dx.

  Mistake 6: Forgetting the error term in error analysis.
    |Δf| ≈ |f'(x)| |dx| is a first-order estimate. The actual error may be
    larger when the second derivative is large. Use it as an approximation,
    not an exact bound.

  Mistake 7: Confusing absolute and relative error.
    Absolute error: |dy|.
    Relative error: |dy/y|.
    Percentage error: (|dy/y|) × 100%.
    These are different quantities; the relative error is usually more
    informative for judging significance.

  Mistake 8: Forgetting the sign in related-rates problems.
    In the ladder problem, dy/dt is negative because the height is decreasing.
    The sign matters: a negative rate means decreasing, a positive rate means
    increasing.

  Mistake 9: Treating dy/dx as a fraction of finite quantities.
    dy/dx is a limit. However, the *differential* notation dy = f'(x) dx is
    valid because of the invariance of the differential (chain rule). Do not
    treat dy/dx as a fraction in proofs; do use dy = f'(x) dx in applications.

  Mistake 10: Forgetting domain restrictions in differentials.
    d(√x) = dx/(2√x) requires x > 0.
    d(ln x) = dx/x requires x > 0 (use ln|x| for x ≠ 0).
    d(arcsin x) = dx/√(1 − x²) requires |x| < 1.
    The differential inherits the domain restrictions of the derivative.

  Mistake 11: Using the linear approximation for non-differentiable functions.
    The differential dy = f'(x) dx exists only when f is differentiable at x.
    At a corner or cusp, the tangent line does not exist, and the linear
    approximation fails.

  Mistake 12: Mishandling the absolute value in error analysis.
    If f'(x) is negative, |f'(x)| = -f'(x). The absolute error is |f'(x)| |dx|,
    not f'(x) dx. The sign of the derivative affects the direction of the error
    but not its magnitude.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    dy = f'(x) dx.

  GEOMETRIC MEANING
    dy is the vertical change along the tangent line when x moves by dx.
    Δy is the vertical change along the curve.
    Δy − dy = (1/2) f''(c)(dx)²  (second-order error).

  LINEAR APPROXIMATION
    f(x + dx) ≈ f(x) + f'(x) dx.

  ERROR
    Absolute error:   |dy| = |f'(x)| |dx|.
    Relative error:   dy/y = (f'(x)/f(x)) dx.
    Percentage error: (|dy/y|) × 100%.

  SPECIAL ERROR FORMULAS
    f(x) = x^n:  dy/y = n (dx/x)   (relative error scales by n).
    f(x) = kx:   dy/y = dx/x       (relative error equals input's).
    f(x) = ln x: dy = dx/x.
    f(x) = √x:   dy/y = (1/2)(dx/x).

  CHAIN RULE IN DIFFERENTIAL FORM
    dy = (dy/du) du,  for any intermediate variable u.

  DIFFERENTIALS OF ELEMENTARY FUNCTIONS
    d(x^n)   = n x^(n-1) dx
    d(√x)    = dx/(2√x)
    d(1/x)   = -dx/x²
    d(e^x)   = e^x dx
    d(ln x)  = dx/x
    d(sin x) = cos x dx
    d(cos x) = -sin x dx
    d(tan x) = sec² x dx
    d(arcsin x) = dx/√(1 - x²)
    d(arctan x) = dx/(1 + x²)

  INTEGRATION
    ∫ f(x) dx  is the antiderivative F with dF = f(x) dx.
    Substitution: ∫ f(g(x)) g'(x) dx = ∫ f(u) du,   u = g(x), du = g'(x) dx.
    Integration by parts: ∫ u dv = uv - ∫ v du.

  RELATED RATES
    dQ/dt = (dQ/dr)(dr/dt),  obtained by dividing dQ = Q'(r) dr by dt.

  IMPLICIT DIFFERENTIATION
    F(x, y) = 0  ⇒  F_x dx + F_y dy = 0  ⇒  dy/dx = -F_x / F_y.

  SEPARATION OF VARIABLES
    dy/dx = g(x)h(y)  ⇒  dy/h(y) = g(x) dx  ⇒  ∫ dy/h(y) = ∫ g(x) dx.

  INVERSE FUNCTION
    dy/dx = 1 / (dx/dy).

  COMMON APPLICATIONS
    Linear approximation of function values.
    Error propagation in measurements.
    Related rates (balloon, ladder, cone, oil slick).
    Implicit differentiation.
    Separation of variables in differential equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The differential is the linear part of the change in a function. It is
  the derivative multiplied by a chosen increment dx: dy = f'(x) dx. It is
  the object that makes linear approximation and error estimation precise,
  and it is the notation that makes the chain rule, substitution, implicit
  differentiation, and separation of variables rigorous.

The five operational truths:

  1. The differential is the derivative times dx.
       dy = f'(x) dx. The derivative is a rate; the differential is an amount.
       The differential measures the change *along the tangent line*, which is
       the linear approximation to the change along the curve.

  2. Δy and dy are different, and the difference is second-order.
       Δy is the actual change; dy is the tangent-line change. They agree to
       first order, and the error is (1/2) f''(c)(dx)². The differential is
       therefore the first-order truncation of the Taylor expansion of Δy
       and this is what makes linear approximation work.

  3. Linear approximation is the primary application.
       f(x + dx) ≈ f(x) + f'(x) dx. The approximation is accurate to second
       order in dx, and the error is controlled by the second derivative. This
       is the tangent-line approximation to a function, and it is the
       foundation of numerical methods.

  4. Error estimation follows directly from the differential.
       |Δf| ≈ |f'(x)| |dx|. The relative error is dy/y = (f'(x)/f(x)) dx,
       and the percentage error is 100% times that. The relative error
       formula gives all the standard propagation rules (n-th power scales
       relative error by n, etc.).

  5. The invariance of the differential makes the notation rigorous.
       dy = (dy/du) du is valid for any intermediate variable u. This is
       what makes ∫ f(g(x)) g'(x) dx = ∫ f(u) du, dy/h(y) = g(x) dx,
       F_x dx + F_y dy = 0, and dQ = Q'(r) dr all valid. The differential
       notation is not decoration it is the notation that makes the chain
       rule's applications mechanical rather than heuristic.

The differential is the smallest object of calculus: a single linear approximation to a change. Yet it is the object that makes the tangent line useful, that quantifies error, that unifies the substitution rule in integration, that structures implicit differentiation, and that underlies every related-rates and separable-equation problem. The derivative is a rate; the differential is an amount. Master both, and the calculus of approximation and application becomes notationally effortless.
  `,
  examples: [
    "y = x² ⇒ dy = 2x dx; at x = 3, dx = 0.1: dy = 0.6, Δy = 0.61 (error 0.01)",
    "y = x³ + 2x² − 5x + 7 ⇒ dy = (3x² + 4x − 5) dx",
    "y = √x ⇒ dy = dx/(2√x); at x = 4, dx = 0.02: √4.02 ≈ 2 + 0.005 = 2.005",
    "y = 1/x² ⇒ dy = −2x^(−3) dx",
    "y = (x² + 1)⁵ ⇒ dy = 10x(x² + 1)⁴ dx (chain rule in differential form)",
    "y = sin(x²) ⇒ dy = 2x cos(x²) dx",
    "y = e^(√x) ⇒ dy = e^(√x) dx / (2√x)",
    "Δy vs dy: f(x) = x², x = 3, dx = 0.1 ⇒ Δy = 0.61, dy = 0.6, error (1/2)(2)(0.01) = 0.01",
    "Linear approximation: √4.02 ≈ 2.005; sin(0.1) ≈ 0.1; e^(0.01) ≈ 1.01; (2.01)⁵ ≈ 32.8",
    "Linear approximation: (8.02)^(1/3) ≈ 2.00167, accurate to five decimal places",
    "Area of circle error: A = πr², dA = 2πr dr; r = 10, dr = 0.1 ⇒ dA = 2π cm² ≈ 6.28 cm²",
    "Relative error in area: dA/A = 2(dr/r); r = 10, dr = 0.1 ⇒ 2% relative error",
    "Volume of cube error: V = s³, dV = 3s² ds; s = 10, ds = 0.05 ⇒ dV = 15 cm³",
    "Relative error in cube volume: dV/V = 3(ds/s); s = 10, ds = 0.05 ⇒ 1.5% relative error",
    "Volume of sphere error: V = (4/3)πr³, dV = 4πr² dr; r = 5, dr = 0.02 ⇒ dV = 2π cm³",
    "Pendulum period error: T = 2π√(L/g), dT/T = (1/2)(dL/L); L = 1, dL = 0.01 ⇒ 0.5% relative error",
    "Percentage error: (|dy/y|) × 100%; circle area example ⇒ 2%",
    "Chain rule invariance: y = f(u), u = g(x) ⇒ dy = (dy/du) du = f'(u) g'(x) dx",
    "Chain rule example: y = (x² + 1)⁵ ⇒ dy = 5(x² + 1)⁴ · 2x dx = 10x(x² + 1)⁴ dx",
    "Substitution: ∫ 2x cos(x²) dx = sin(x²) + C, via u = x², du = 2x dx",
    "Integration by parts in differential form: d(uv) = u dv + v du ⇒ ∫ u dv = uv − ∫ v du",
    "Related rates: balloon V = (4/3)πr³, dV/dt = 100, r = 5 ⇒ dr/dt = 1/π ≈ 0.318 cm/s",
    "Related rates: ladder x² + y² = 100, x = 6, dx/dt = 1 ⇒ dy/dt = −0.75 m/s",
    "Related rates: cone V = (2/3)πr³, r = 3, dr/dt = 0.5 ⇒ dV/dt = 9π ≈ 28.27 cm³/s",
    "Implicit differentiation: x² + y² = 25 ⇒ 2x dx + 2y dy = 0 ⇒ dy/dx = −x/y",
    "Implicit differentiation: x² + xy + y² = 7 ⇒ (2x + y) dx + (x + 2y) dy = 0 ⇒ dy/dx = −(2x + y)/(x + 2y)",
    "Implicit differentiation: sin(xy) = x ⇒ cos(xy)(x dy + y dx) = dx ⇒ dy/dx = [1 − y cos(xy)]/[x cos(xy)]",
    "Separation of variables: dy/dx = xy ⇒ dy/y = x dx ⇒ ln|y| = x²/2 + C ⇒ y = Ce^(x²/2)",
    "Separation of variables: dy/dx = y² ⇒ dy/y² = dx ⇒ −1/y = x + C ⇒ y = −1/(x + C)",
    "Separation of variables: dy/dx = 2xy, y(0) = 3 ⇒ y = 3e^(x²)",
    "Inverse function: dy/dx · dx/dy = 1; for y = x³, dy/dx = 3x², dx/dy = 1/(3x²)",
    "Common error: dy is not Δy dy is the tangent-line change, Δy is the curve change",
    "Common error: forgetting dx in the differential d(x²) = 2x dx, not just 2x",
    "Common error: using the linear approximation when dx is not small the second-order error dominates for large dx",
    "Common error: f and f' in the linear approximation are evaluated at the starting point x, not at x + dx",
    "Common error: confusing absolute and relative error absolute is |dy|, relative is |dy/y|, percentage is 100×relative",
    "Common error: forgetting the sign in related-rates problems dy/dt < 0 means decreasing, > 0 means increasing",
    "Common error: using linear approximation for non-differentiable functions the differential requires f'(x) to exist",
    "Common error: treating dy/dx as a fraction of finite quantities it is a limit; but dy = f'(x) dx is valid via differential invariance",
    "Common error: forgetting domain restrictions d(√x) requires x > 0; d(ln x) requires x > 0; d(arcsin x) requires |x| < 1",
  ],
};

export default topic;