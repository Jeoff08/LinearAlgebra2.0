// filename: differential-formulas-calculus.ts

const topic = {
  id: "differential-formulas-calculus",
  title: "Differential Formulas A Calculus Perspective",
  summary:
    "The differential of a function is dy = f'(x) dx, obtained from the derivative rule and used to approximate changes, estimate errors, and justify integration by substitution. In calculus, differentials are the linear part of the change in a function the tangent-line approximation Δy ≈ dy and they are the object that makes the chain rule invariant (dy = (dy/du) du), that underlies the substitution rule in integration (du = g'(x) dx), and that appears in every differential equation as dy/dx = f(x) ⇔ dy = f(x) dx. This treatment develops the general formula d[f(x)] = f'(x) dx, the linearity of the differential operator, the product/quotient/chain rules in differential form, the differential of every elementary function, linear approximation and error estimation, and the role of differentials in integration and differential equations.",
  details: `
The differential of a function y = f(x) is defined by

  dy = f'(x) dx,

where dx is an independent variable (a small change in x) and dy is the corresponding linear approximation to the change in y. The differential formulas are the rules for computing dy from the derivative of f. In calculus, the differential is not just a notational convenience it is the linear part of the change in f, the object that makes the chain rule invariant, the notation that drives integration by substitution, and the quantity that appears in every differential equation when written in separated form. This expanded treatment develops the general formula, the linearity of the differential operator, the product/quotient/chain rules in differential form, the differentials of every elementary function, linear approximation and error estimation, and the role of differentials in integration and differential equations.

  • Definition:     dy = f'(x) dx.
  • General rule:   d[f(x)] = f'(x) dx.
  • Linearity:      d(αf + βg) = α df + β dg.
  • Invariance:     dy = (dy/du) du, for any intermediate variable u.
  • Application:    Δy ≈ dy  for small dx  (linear approximation).
  • Integration:    ∫ f(x) dx is notation for the antiderivative; the dx is the
                    differential of x, and u-substitution writes du = g'(x) dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DIFFERENTIAL DEFINITION AND MEANING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a differentiable function y = f(x) and a chosen increment dx, the differential dy is defined by

  dy = f'(x) dx.

The interpretation:

  • dx is an arbitrary increment in the input (a real number, chosen freely).
  • f'(x) is the derivative at the point x (the local slope).
  • dy is the corresponding change in the tangent-line approximation to f.

Geometrically, dy is the change in the height of the tangent line when x changes by dx. It is not the actual change in f (which is Δy = f(x + dx) − f(x)), but its linear approximation:

  Δy ≈ dy = f'(x) dx,   with the error controlled by the second derivative:
  Δy = f'(x) dx + (1/2) f''(c) (dx)²   for some c between x and x + dx.

The differential is therefore the linear part of the change in f the part that is proportional to dx. The curvature contributes a term of order (dx)², which is negligible for sufficiently small dx.

The definition also fixes the differential of the independent variable:

  d(x) = 1 · dx = dx.

This is why the formula dy = f'(x) dx is consistent: the differential of x is dx, and the differential of f(x) is f'(x) times the differential of x.

In one line: the differential is the derivative multiplied by dx, but the multiplication by dx is what makes it a genuine quantity (an approximation to a change) rather than just a slope.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE GENERAL FORMULA AND THE DIFFERENTIAL OPERATOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single general rule is:

  d[f(x)] = f'(x) dx.

The operator d acts on a function to produce its differential. The relationship to the derivative is exact:

  d[f(x)] / dx = f'(x)   (when dx ≠ 0).

So the differential is the derivative written in a form that includes dx explicitly. This is why every derivative rule has a differential counterpart: apply d to both sides of the derivative rule and multiply the result by dx.

Examples:

  d(x³) = 3x² dx          (from d/dx(x³) = 3x²)
  d(sin x) = cos x dx     (from d/dx(sin x) = cos x)
  d(e^x) = e^x dx         (from d/dx(e^x) = e^x)
  d(ln x) = dx/x          (from d/dx(ln x) = 1/x)
  d(√x) = dx/(2√x)        (from d/dx(√x) = 1/(2√x))
  d(arctan x) = dx/(1 + x²)  (from d/dx(arctan x) = 1/(1 + x²))

The operator d is linear, so it respects sums, differences, and constant multiples:

  d(αf + βg) = α df + β dg.

It is also multiplicative with respect to products (product rule) and quotients (quotient rule), and it is compatible with compositions (chain rule). These properties make it a derivation on the algebra of differentiable functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. LINEARITY SUM, DIFFERENCE, CONSTANT MULTIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differential operator is linear:

  d(f + g) = df + dg
  d(f − g) = df − dg
  d(c·f) = c·df       (c constant)

These follow directly from the linearity of the derivative:

  (f + g)' = f' + g',   (f − g)' = f' − g',   (cf)' = c·f'.

Examples:

  d(x³ + x²) = d(x³) + d(x²) = 3x² dx + 2x dx = (3x² + 2x) dx.

  d(x⁴ − x²) = d(x⁴) − d(x²) = 4x³ dx − 2x dx = (4x³ − 2x) dx.

  d(7x³) = 7 d(x³) = 7 · 3x² dx = 21x² dx.

  d(x³ + sin x − e^x) = 3x² dx + cos x dx − e^x dx = (3x² + cos x − e^x) dx.

The linearity is what makes term-by-term differentiation and term-by-term antidifferentiation valid: a differential of a linear combination is the same linear combination of the differentials. This is the differential-level statement of the linearity of the derivative and of the integral.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PRODUCT RULE IN DIFFERENTIAL FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a product y = uv, the differential is

  d(uv) = u dv + v du.

This is the product rule in differential form. It is derived from the derivative product rule:

  (uv)' = u'v + uv'  ⇒  d(uv) = (u'v + uv') dx = u(v' dx) + v(u' dx) = u dv + v du.

Examples:

  d(x² sin x) = x² d(sin x) + sin x d(x²) = x² cos x dx + sin x · 2x dx
              = (x² cos x + 2x sin x) dx.

  d(x e^x) = x d(e^x) + e^x d(x) = x e^x dx + e^x dx = (x + 1) e^x dx.

  d(x ln x) = x d(ln x) + ln x d(x) = x · (dx/x) + ln x · dx = (1 + ln x) dx.

  d(sin x cos x) = sin x d(cos x) + cos x d(sin x)
                 = sin x(−sin x dx) + cos x(cos x dx)
                 = (cos² x − sin² x) dx = cos(2x) dx.

The product rule in differential form is the version used in integration by parts: from d(uv) = u dv + v du, we get the integration-by-parts identity ∫ u dv = uv − ∫ v du. The differential notation is what makes this derivation transparent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. QUOTIENT RULE IN DIFFERENTIAL FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a quotient y = u/v (with v ≠ 0), the differential is

  d(u/v) = (v du − u dv) / v².

This is the quotient rule in differential form, derived from (u/v)' = (u'v − uv')/v²:

  d(u/v) = [(u'v − uv')/v²] dx = [v(u' dx) − u(v' dx)]/v² = (v du − u dv)/v².

Examples:

  d(x²/(x + 1)) = [(x + 1) d(x²) − x² d(x + 1)] / (x + 1)²
                = [(x + 1)(2x dx) − x² dx] / (x + 1)²
                = [2x(x + 1) − x²] dx / (x + 1)²
                = (x² + 2x) dx / (x + 1)².

  d(sin x / x) = [x d(sin x) − sin x d(x)] / x²
               = [x cos x dx − sin x dx] / x²
               = (x cos x − sin x) dx / x².

  d(1/x) = d(x⁻¹) = −x⁻² dx = −dx/x².
  (This is also the power rule with n = −1, and the quotient rule with u = 1, v = x.)

The quotient rule in differential form is the natural way to differentiate rational functions and to derive the derivative of reciprocal functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. CHAIN RULE IN DIFFERENTIAL FORM THE INVARIANCE OF dy
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most important property of differentials is their invariance under substitution. If y = f(u) and u = g(x), then

  dy = (dy/du) du = (dy/du)(du/dx) dx.

This is the chain rule in differential form. It says that the formula dy = f'(u) du is valid regardless of whether u is the independent variable or a function of x.

Example y = (x² + 3)⁴:

  Let u = x² + 3, so y = u⁴.
  dy = 4u³ du = 4(x² + 3)³ · 2x dx = 8x(x² + 3)³ dx.

Example y = sin(e^x):

  Let u = e^x, so y = sin u.
  dy = cos u du = cos(e^x) · e^x dx = e^x cos(e^x) dx.

Example y = √(1 + x²):

  Let u = 1 + x², so y = u^(1/2).
  dy = (1/2)u^(−1/2) du = (1/2)(1 + x²)^(−1/2) · 2x dx = x dx / √(1 + x²).

The invariance is why the differential notation is so powerful:

  • In the chain rule, dy = (dy/du) du looks the same whether u is x or a
    function of x. The notation is uniform across all substitutions.
  • In integration by substitution, the rule ∫ f(g(x)) g'(x) dx = ∫ f(u) du
    is exactly the chain rule read backwards, written in differentials.
  • In differential equations, the equation dy/dx = g(x)h(y) is written
    as dy/h(y) = g(x) dx, and the separation of variables is justified by
    the invariance of the differential under composition.

The invariance of the differential is the single most important structural property of differential notation. It is what makes "cancelling dx" and "substituting du" rigorous rather than heuristic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DIFFERENTIALS OF ALL ELEMENTARY FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CONSTANT AND IDENTITY
    d(C) = 0
    d(x) = dx

  POWER (n ≠ −1)
    d(x^n) = n x^(n−1) dx

  SPECIAL CASE n = −1
    d(1/x) = −dx/x²

  ROOTS (via fractional powers)
    d(√x)    = dx/(2√x)
    d(x^(1/3)) = (1/3)x^(−2/3) dx

  EXPONENTIAL
    d(e^x) = e^x dx
    d(e^(kx)) = k e^(kx) dx
    d(a^x) = a^x ln(a) dx

  LOGARITHMIC
    d(ln x) = dx/x
    d(ln|x|) = dx/x
    d(log_a x) = dx/(x ln a)

  TRIGONOMETRIC
    d(sin x) = cos x dx
    d(cos x) = −sin x dx
    d(tan x) = sec² x dx
    d(cot x) = −csc² x dx
    d(sec x) = sec x tan x dx
    d(csc x) = −csc x cot x dx

  INVERSE TRIGONOMETRIC
    d(arcsin x) = dx/√(1 − x²)
    d(arccos x) = −dx/√(1 − x²)
    d(arctan x) = dx/(1 + x²)
    d(arccot x) = −dx/(1 + x²)
    d(arcsec x) = dx/(|x|√(x² − 1))
    d(arccsc x) = −dx/(|x|√(x² − 1))

  HYPERBOLIC (optional)
    d(sinh x) = cosh x dx
    d(cosh x) = sinh x dx
    d(tanh x) = sech² x dx

Every entry follows from the general formula d[f(x)] = f'(x) dx. The differential table is the derivative table with every derivative multiplied by dx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. COMPOSITES DIFFERENTIALS OF INNER FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For a composite f(g(x)), the differential is

  d[f(g(x))] = f'(g(x)) · g'(x) dx = f'(g(x)) · d[g(x)].

The inner differential d[g(x)] is computed separately and then substituted. This is the operational form of the chain rule.

Examples:

  d(sin(x²)) = cos(x²) · d(x²) = cos(x²) · 2x dx = 2x cos(x²) dx.

  d(e^(x²)) = e^(x²) · d(x²) = e^(x²) · 2x dx = 2x e^(x²) dx.

  d(ln(sin x)) = d(sin x)/sin x = cos x dx / sin x = cot x dx.

  d(√(1 + x²)) = d(1 + x²) / (2√(1 + x²)) = 2x dx / (2√(1 + x²)) = x dx / √(1 + x²).

  d(arctan(3x)) = d(3x) / (1 + (3x)²) = 3 dx / (1 + 9x²).

The pattern: differentiate the outer function with respect to its argument, then multiply by the differential of the inner function. This is the chain rule written as a sequence of differential substitutions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. LINEAR APPROXIMATION Δy ≈ dy
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The differential is used to approximate the actual change in f for small dx:

  Δy = f(x + dx) − f(x)  ≈  dy = f'(x) dx.

The error is second-order in dx:

  Δy − dy = (1/2) f''(c) (dx)²  for some c between x and x + dx.

So for small dx, the linear approximation is accurate to order (dx)².

Worked example approximate √(4.02):

  f(x) = √x,  x = 4,  dx = 0.02.
  f'(x) = 1/(2√x),  f'(4) = 1/4.
  dy = f'(4) dx = (1/4)(0.02) = 0.005.
  √(4.02) ≈ √4 + dy = 2 + 0.005 = 2.005.
  Actual √(4.02) ≈ 2.004995 the approximation is excellent.

Worked example approximate sin(0.1):

  f(x) = sin x,  x = 0,  dx = 0.1.
  f'(0) = cos(0) = 1.
  dy = 1 · 0.1 = 0.1.
  sin(0.1) ≈ sin(0) + dy = 0 + 0.1 = 0.1.
  Actual sin(0.1) ≈ 0.09983 the approximation is accurate to four decimal places.

Worked example approximate e^(0.01):

  f(x) = e^x,  x = 0,  dx = 0.01.
  f'(0) = 1.
  dy = 1 · 0.01 = 0.01.
  e^(0.01) ≈ 1 + 0.01 = 1.01.
  Actual e^(0.01) ≈ 1.01005 the approximation is accurate to four decimal places.

The linear approximation is the tangent-line approximation:

  f(x + dx) ≈ f(x) + f'(x) dx.

The differential dy is the "correction term" f'(x) dx. The tangent line y = f(x₀) + f'(x₀)(x − x₀) is the graph of the linearisation, and dy is the change along it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. ERROR ESTIMATION THE DIFFERENTIAL AS A PROPAGATED ERROR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In measurement, if a quantity x is measured with an error dx, the resulting error in f(x) is approximately dy = f'(x) dx. This is the standard first-order error propagation formula:

  |Δf| ≈ |f'(x)| |Δx|.

Worked example area of a circle with radius error:

  A = πr²,  A' = 2πr.
  If r = 5 cm and dr = 0.1 cm:
    dA = 2π(5)(0.1) = π cm² ≈ 3.14 cm².
  The area is 25π ≈ 78.54 cm², with an error of about 3.14 cm² (about 4%).

Worked example volume of a sphere with radius error:

  V = (4/3)πr³,  V' = 4πr².
  If r = 10 cm and dr = 0.05 cm:
    dV = 4π(100)(0.05) = 20π cm³ ≈ 62.83 cm³.
  The volume is (4/3)π(1000) ≈ 4188.79 cm³, with an error of about 62.83 cm³
  (about 1.5%).

Worked example period of a pendulum with length error:

  T = 2π√(L/g),  T'(L) = π/√(gL).
  If L = 1 m, g = 9.8 m/s², dL = 0.01 m:
    T'(1) = π/√9.8 ≈ 1.0038.
    dT = 1.0038 × 0.01 ≈ 0.010 s.
  The period is T = 2π√(1/9.8) ≈ 2.007 s, with an error of about 0.01 s (0.5%).

The first-order error formula is the standard tool of experimental error analysis. It is the differential, and the approximation is exact in the limit of infinitesimal errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. DIFFERENTIALS IN INTEGRATION THE SUBSTITUTION RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The substitution rule in integration is the chain rule read backwards, written in differentials:

  ∫ f(g(x)) g'(x) dx = ∫ f(u) du,   with u = g(x),  du = g'(x) dx.

The differential notation is what makes the substitution mechanical: compute du = g'(x) dx, substitute it into the integral, and the integral becomes an integral in u.

Worked example ∫ 2x cos(x²) dx:

  Let u = x², so du = 2x dx.
  The integral becomes ∫ cos(u) du = sin(u) + C = sin(x²) + C.

Worked example ∫ e^(x²) · 2x dx:

  Let u = x², so du = 2x dx.
  The integral becomes ∫ e^u du = e^u + C = e^(x²) + C.

Worked example ∫ x dx / (1 + x²):

  Let u = 1 + x², so du = 2x dx, i.e., x dx = du/2.
  The integral becomes (1/2) ∫ du/u = (1/2) ln|u| + C = (1/2) ln(1 + x²) + C.

Worked example ∫ sin(3x) dx:

  Let u = 3x, so du = 3 dx, i.e., dx = du/3.
  The integral becomes (1/3) ∫ sin(u) du = −(1/3) cos(u) + C = −(1/3) cos(3x) + C.

The differential notation du = g'(x) dx is exactly the differential of u = g(x). The substitution rule is therefore an application of the invariance of the differential (chain rule) to the integration process. Without differentials, the substitution rule would be an unmotivated algebraic trick; with differentials, it is a direct consequence of the chain rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. DIFFERENTIALS IN DIFFERENTIAL EQUATIONS SEPARATION OF VARIABLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A first-order differential equation written as dy/dx = g(x)h(y) is separated as

  dy/h(y) = g(x) dx.

The left side involves only y and dy, the right side only x and dx. Integrating both sides gives the solution. The separation is rigorous because dy = (dy/dx) dx is the differential of y (by the invariance property), so writing dy/h(y) = g(x) dx is just the original equation multiplied by dx.

Example dy/dx = xy:

  dy/y = x dx
  ∫ dy/y = ∫ x dx
  ln|y| = x²/2 + C
  y = Ce^(x²/2).

Example dy/dx = y²:

  dy/y² = dx
  ∫ y^(−2) dy = ∫ dx
  −1/y = x + C
  y = −1/(x + C).

Example dy/dx = e^x · y:

  dy/y = e^x dx
  ln|y| = e^x + C
  y = Ce^(e^x).

The differential notation is what makes the separation rigorous: dy is the differential of y, dx is the differential of x, and the equality dy/h(y) = g(x) dx is an equality of differentials (the original differential equation multiplied by dx).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. DIFFERENTIALS AND THE CHAIN RULE IN IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In implicit differentiation, the equation F(x, y) = 0 defines y implicitly as a function of x. Differentiating both sides with respect to x, using the differential operator, gives

  dF = ∂F/∂x dx + ∂F/∂y dy = 0,

so

  dy/dx = − (∂F/∂x) / (∂F/∂y).

This is the differential form of implicit differentiation. It is used throughout calculus (to find the slope of a curve given by an equation, to derive the derivative of inverse functions, and to solve related-rates problems).

Worked example x² + y² = 25:

  Differentiate: 2x dx + 2y dy = 0.
  Solve for dy: dy = −(x/y) dx.
  So dy/dx = −x/y.

Worked example sin(xy) = x:

  Differentiate: cos(xy) · d(xy) = dx.
  d(xy) = x dy + y dx.
  So cos(xy)(x dy + y dx) = dx.
  Solve for dy: x cos(xy) dy = dx − y cos(xy) dx.
  dy = [1 − y cos(xy)] dx / [x cos(xy)].
  So dy/dx = [1 − y cos(xy)] / [x cos(xy)].

The differential form makes implicit differentiation a systematic process: differentiate each side, collect the dx and dy terms, and solve for dy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. DIFFERENTIALS AND RELATED RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In related-rates problems, two quantities are related by an equation, and their rates of change are related by differentiating with respect to time:

  dV/dt = (dV/dr)(dr/dt),   i.e.,   dV = V'(r) dr.

The differential form dV = V'(r) dr is the rate relation written at the level of infinitesimals. The time derivative is obtained by dividing by dt:

  dV/dt = V'(r) (dr/dt).

Worked example a balloon is inflated at 100 cm³/s. How fast is the radius growing when r = 5 cm?

  V = (4/3)πr³, so dV/dr = 4πr².
  At r = 5: dV/dr = 100π.
  dV/dt = (dV/dr)(dr/dt),   so 100 = 100π (dr/dt)  ⇒  dr/dt = 1/π cm/s.

Worked example a ladder of length 10 m slides down a wall. The bottom moves away at 1 m/s. How fast is the top descending when the bottom is 6 m from the wall?

  x² + y² = 100, so 2x dx/dt + 2y dy/dt = 0,  i.e., x dx + y dy = 0.
  At x = 6: y = 8.
  dx/dt = 1 (given), so 6(1) + 8(dy/dt) = 0  ⇒  dy/dt = −6/8 = −3/4 m/s.
  The top descends at 3/4 m/s.

The differential form is what makes related rates a mechanical process: write the geometric or physical relation, differentiate with respect to time, and substitute.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. DIFFERENTIALS AND THE INVERSE FUNCTION THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If y = f(x) is invertible near x, and x = f⁻¹(y), then differentiating both sides of f(f⁻¹(y)) = y gives

  f'(f⁻¹(y)) · (f⁻¹)'(y) = 1,

so

  (f⁻¹)'(y) = 1 / f'(f⁻¹(y)).

In differential form:

  dx = (dx/dy) dy  ⇒  dy = (dy/dx) dx  and  (dy/dx)(dx/dy) = 1.

The differential form is the statement that differentials are invariant under inverse functions: dy/dx and dx/dy are reciprocals. This is the differential-level statement of the inverse function theorem.

Worked example inverse of y = x³:

  dy/dx = 3x², so dx/dy = 1/(3x²).  At x = 2: dy/dx = 12, dx/dy = 1/12.
  The inverse is x = y^(1/3), and dx/dy = (1/3)y^(−2/3).
  At y = 8: dx/dy = (1/3)(8)^(−2/3) = (1/3)(1/4) = 1/12.  ✔

The reciprocal relationship dx/dy = 1/(dy/dx) is the differential version of the inverse function theorem. It is the source of the derivative formulas for logarithms (inverse of exponentials), inverse trigonometric functions (inverses of trig functions), and inverse hyperbolic functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. TAYLOR APPROXIMATION DIFFERENTIALS AT HIGHER ORDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The first-order differential dy = f'(x) dx is the linear part of the change in f. The second-order differential captures the quadratic part:

  Δf ≈ f'(x) dx + (1/2) f''(x) (dx)².

The second-order differential is d²f = f''(x) (dx)², and the Taylor expansion is

  f(x + dx) = f(x) + f'(x) dx + (1/2) f''(x)(dx)² + (1/6) f'''(x)(dx)³ + ...

Each term is a higher-order differential contribution. The first-order differential is the leading term of the Taylor expansion, and the higher-order terms provide the corrections.

The Taylor polynomial of degree n is

  P_n(x + dx) = f(x) + f'(x) dx + (1/2) f''(x)(dx)² + ... + (1/n!) f^(n)(x)(dx)^n,

and the remainder is bounded by the (n+1)-th derivative:

  R_n = (1/(n+1)!) f^(n+1)(c) (dx)^(n+1).

The differential viewpoint makes Taylor's theorem transparent: the differentials of increasing order are the successive corrections to the linear approximation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting dx.
    d(x³) = 3x² dx, not 3x². The dx is the differential of the input,
    and it is what makes the result a differential.

  Mistake 2: Treating dx/dy as a fraction of finite quantities.
    dy/dx is a derivative (a limit). The notation dy/dx is a reminder of the
    differential origin, but dy and dx are not finite numbers being divided.
    (However, the invariance of differentials makes manipulation of dx and dy
    in separated equations rigorous, because it is justified by the chain rule.)

  Mistake 3: Forgetting the chain rule for composites.
    d(sin(x²)) = cos(x²) · d(x²) = 2x cos(x²) dx, not just cos(x²) dx.

  Mistake 4: Sign errors in trig and inverse trig.
    d(cos x) = −sin x dx (negative).
    d(arccos x) = −dx/√(1 − x²) (negative).
    d(cot x) = −csc² x dx (negative).
    d(csc x) = −csc x cot x dx (negative).
    All the "co-" functions carry the minus sign (except sec x, which does not
   the secant differential is positive, sec x tan x dx).

  Mistake 5: Using the quotient rule with the wrong sign.
    d(u/v) = (v du − u dv)/v². The du term is multiplied by v and appears
    first; the dv term is multiplied by u and is subtracted.

  Mistake 6: Forgetting the reciprocal in the exponential.
    d(e^(kx)) = k e^(kx) dx, not just e^(kx) dx. The inner factor k comes
    from the chain rule.

  Mistake 7: Forgetting the 1/x factor in the logarithm.
    d(ln u) = du/u, not just du. The u in the denominator is the inner
    function, not the independent variable.

  Mistake 8: Treating the differential as the actual change.
    Δy ≠ dy in general; Δy ≈ dy for small dx. The differential is a linear
    approximation to the actual change, with a second-order error.

  Mistake 9: Confusing d²y with (dy)².
    d²y = f''(x)(dx)² is the second-order differential.
    (dy)² = [f'(x)]²(dx)² is the square of the first-order differential.
    These are different quantities (compare the chain rule's second-order
    term, which involves f'', not [f']²).

  Mistake 10: Using the differential notation without the invariance.
    The formula dy = (dy/du) du is valid because of the invariance of the
    differential under composition. Without this, "cancelling du" would be
    unjustified. The invariance is what makes substitution and separation
    of variables rigorous.

  Mistake 11: Forgetting the domain restrictions.
    d(√x) = dx/(2√x) is valid for x > 0 (not x = 0).
    d(ln x) = dx/x is valid for x > 0 (or use ln|x| for x ≠ 0).
    d(arcsin x) = dx/√(1 − x²) is valid for |x| < 1.

  Mistake 12: Forgetting the absolute value in ln.
    d(ln|x|) = dx/x is valid for x ≠ 0, but d(ln x) = dx/x is only valid
    for x > 0. The absolute value extends the domain.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Differential of a polynomial:

  y = 3x⁴ − 2x³ + 5x − 7.

  dy = 12x³ dx − 6x² dx + 5 dx = (12x³ − 6x² + 5) dx.

Problem 2 Differential of a product:

  y = x² e^x.

  dy = x² d(e^x) + e^x d(x²) = x² e^x dx + e^x (2x) dx = x e^x (x + 2) dx.

Problem 3 Differential of a quotient:

  y = (x² + 1)/(x − 2).

  dy = [(x − 2) d(x² + 1) − (x² + 1) d(x − 2)] / (x − 2)²
     = [(x − 2)(2x dx) − (x² + 1) dx] / (x − 2)²
     = [2x² − 4x − x² − 1] dx / (x − 2)²
     = (x² − 4x − 1) dx / (x − 2)².

Problem 4 Differential of a composite:

  y = sin(√x).

  dy = cos(√x) · d(√x) = cos(√x) · dx/(2√x) = cos(√x) dx / (2√x).

Problem 5 Differential of a composite with an exponential:

  y = e^(sin x).

  dy = e^(sin x) · d(sin x) = e^(sin x) cos x dx.

Problem 6 Linear approximation:

  Approximate √(9.02).

  f(x) = √x,  x = 9,  dx = 0.02.
  f'(9) = 1/(2 · 3) = 1/6.
  dy = (1/6)(0.02) = 0.00333...
  √(9.02) ≈ 3 + 0.00333 ≈ 3.00333.
  Actual √(9.02) ≈ 3.00333.  ✔

Problem 7 Error propagation:

  The edge of a cube is measured as 10 cm with an error of 0.05 cm.
  Estimate the error in the computed volume.

  V = s³,  dV = 3s² ds = 3(100)(0.05) = 15 cm³.
  The volume is 1000 cm³ with an error of about 15 cm³ (1.5%).

Problem 8 Substitution in integration:

  Evaluate ∫ x e^(x²) dx.

  Let u = x², so du = 2x dx, i.e., x dx = du/2.
  ∫ x e^(x²) dx = (1/2) ∫ e^u du = (1/2) e^u + C = (1/2) e^(x²) + C.

Problem 9 Separation of variables:

  Solve dy/dx = 2xy.

  dy/y = 2x dx
  ln|y| = x² + C
  y = Ce^(x²).

Problem 10 Implicit differentiation:

  Find dy/dx for x² + xy + y² = 7.

  2x dx + (x dy + y dx) + 2y dy = 0
  (2x + y) dx + (x + 2y) dy = 0
  dy/dx = −(2x + y)/(x + 2y).

These examples cover the full range: polynomials, products, quotients, composites, linear approximation, error propagation, integration, differential equations, and implicit differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    dy = f'(x) dx
    d[f(x)] = f'(x) dx
    d(x) = dx
    d(C) = 0

  LINEARITY
    d(f + g) = df + dg
    d(f − g) = df − dg
    d(cf) = c df

  PRODUCT RULE
    d(uv) = u dv + v du

  QUOTIENT RULE
    d(u/v) = (v du − u dv)/v²,   v ≠ 0

  CHAIN RULE (INVARIANCE)
    dy = (dy/du) du,   for any intermediate variable u
    d[f(g(x))] = f'(g(x)) g'(x) dx

  POWER AND ROOTS
    d(x^n) = n x^(n−1) dx
    d(x^(1/2)) = dx/(2√x)
    d(x^(−1)) = −dx/x²

  EXPONENTIAL
    d(e^x) = e^x dx
    d(e^(kx)) = k e^(kx) dx
    d(a^x) = a^x ln a dx

  LOGARITHMIC
    d(ln x) = dx/x
    d(ln u) = du/u

  TRIGONOMETRIC
    d(sin x) = cos x dx
    d(cos x) = −sin x dx
    d(tan x) = sec² x dx
    d(cot x) = −csc² x dx
    d(sec x) = sec x tan x dx
    d(csc x) = −csc x cot x dx

  INVERSE TRIGONOMETRIC
    d(arcsin x) = dx/√(1 − x²)
    d(arccos x) = −dx/√(1 − x²)
    d(arctan x) = dx/(1 + x²)

  LINEAR APPROXIMATION
    Δy ≈ dy = f'(x) dx
    f(x + dx) ≈ f(x) + f'(x) dx
    Error: Δy − dy = (1/2) f''(c)(dx)²

  ERROR PROPAGATION
    |Δf| ≈ |f'(x)| |Δx|

  INTEGRATION BY SUBSTITUTION
    ∫ f(g(x)) g'(x) dx = ∫ f(u) du,   u = g(x),  du = g'(x) dx

  SEPARATION OF VARIABLES
    dy/dx = g(x)h(y)  ⇒  dy/h(y) = g(x) dx  ⇒  ∫ dy/h(y) = ∫ g(x) dx

  IMPLICIT DIFFERENTIATION
    F(x, y) = 0  ⇒  F_x dx + F_y dy = 0  ⇒  dy/dx = −F_x / F_y

  RELATED RATES
    dV/dt = (dV/dr)(dr/dt),   or equivalently   dV = V'(r) dr.

  INVERSE FUNCTION
    dy/dx = 1 / (dx/dy)

  TAYLOR
    Δf ≈ f'(x) dx + (1/2) f''(x)(dx)² + (1/6) f'''(x)(dx)³ + ...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The differential is the linear part of the change in a function. It is the
  derivative multiplied by dx, and it is the object that makes approximation,
  error estimation, substitution, and separation of variables rigorous.

The five operational truths:

  1. The differential is the derivative times dx.
       dy = f'(x) dx. Every differential formula is a derivative formula with
       dx multiplied at the end. The table of differentials is the table of
       derivatives in differential form.

  2. The differential operator is linear, and it obeys product, quotient,
     and chain rules.
       d(αf + βg) = α df + β dg,  d(uv) = u dv + v du,
       d(u/v) = (v du − u dv)/v²,  d(f(g(x))) = f'(g(x)) g'(x) dx.
     These are the derivative rules in differential form; they are the same
     rules, applied to the differential rather than to the derivative.

  3. The invariance of the differential is the key structural property.
       dy = (dy/du) du, for any intermediate variable u. This is why
       "substituting du" in integration is rigorous, why separation of
       variables works, and why the differential notation is uniform across
       compositions. Without invariance, the differential would be a
       notational accident; with invariance, it is a genuine structural object.

  4. The differential approximates the change in the function.
       Δy ≈ dy = f'(x) dx, with error of order (dx)². This is the linear
       approximation, the tangent-line approximation, and the first-order
       error propagation formula. The differential is the linear term in the
       Taylor expansion of the change in f.

  5. Differentials are the notation of integration and differential equations.
       The substitution rule ∫ f(g(x)) g'(x) dx = ∫ f(u) du is the chain rule
       read backwards, written in differentials. Separation of variables
       dy/h(y) = g(x) dx is the differential equation multiplied by dx.
       Implicit differentiation (F_x dx + F_y dy = 0) and related rates
       (dV = V'(r) dr) are differential statements. The differential notation
       is the natural language of every application of the chain rule.

The differential is the smallest version of the derivative the derivative without the quotient by dx. It carries the chain rule inside it, which makes it invariant, and it approximates changes in f linearly. Its notation is what makes substitution and separation of variables mechanical rather than heuristic. Master the differential formulas, and the calculus of approximation, integration, and differential equations becomes notationally effortless: each rule is a derivative rule, and each application is a chain-rule substitution.
  `,
  examples: [
    "d(C) = 0 for a constant C",
    "d(x) = dx (identity)",
    "d(x^5) = 5x^4 dx (power rule)",
    "d(7x^3) = 21x^2 dx (constant multiple)",
    "d(x^3 + x^2) = (3x^2 + 2x) dx (sum rule)",
    "d(x^4 − x^2) = (4x^3 − 2x) dx (difference rule)",
    "d(x^2 sin x) = (x^2 cos x + 2x sin x) dx (product rule)",
    "d(x^2/(x+1)) = (x^2 + 2x)/(x+1)^2 dx (quotient rule)",
    "d((x^2 + 3)^4) = 8x(x^2 + 3)^3 dx (chain rule)",
    "d(√x) = dx/(2√x)",
    "d(1/x) = −dx/x^2",
    "d(e^x) = e^x dx; d(e^(x^2)) = 2x e^(x^2) dx",
    "d(ln x) = dx/x; d(ln(x^2 + 1)) = 2x dx/(x^2 + 1)",
    "d(sin x) = cos x dx; d(sin(x^2)) = 2x cos(x^2) dx",
    "d(cos x) = −sin x dx",
    "d(tan x) = sec^2 x dx; d(cot x) = −csc^2 x dx",
    "d(sec x) = sec x tan x dx; d(csc x) = −csc x cot x dx",
    "d(arcsin x) = dx/√(1 − x^2); d(arccos x) = −dx/√(1 − x^2); d(arctan x) = dx/(1 + x^2)",
    "General rule: d[f(x)] = f'(x) dx",
    "Chain rule in differential form: d(f(g(x))) = f'(g(x)) g'(x) dx",
    "Linear approximation: √(4.02) ≈ 2 + (1/4)(0.02) = 2.005",
    "Linear approximation: sin(0.1) ≈ 0.1; e^(0.01) ≈ 1.01",
    "Error propagation: area of circle with r = 5 cm, dr = 0.1 cm ⇒ dA = 2π(5)(0.1) = π cm²",
    "Error propagation: volume of cube with s = 10 cm, ds = 0.05 cm ⇒ dV = 3(100)(0.05) = 15 cm³",
    "Substitution: ∫ 2x cos(x^2) dx with u = x^2, du = 2x dx ⇒ ∫ cos(u) du = sin(x^2) + C",
    "Substitution: ∫ x e^(x^2) dx with u = x^2, du = 2x dx ⇒ (1/2)e^(x^2) + C",
    "Substitution: ∫ x/(1 + x^2) dx with u = 1 + x^2, du = 2x dx ⇒ (1/2)ln(1 + x^2) + C",
    "Separation of variables: dy/dx = xy ⇒ dy/y = x dx ⇒ ln|y| = x^2/2 + C ⇒ y = Ce^(x^2/2)",
    "Separation of variables: dy/dx = y^2 ⇒ dy/y^2 = dx ⇒ −1/y = x + C ⇒ y = −1/(x + C)",
    "Implicit differentiation: x^2 + y^2 = 25 ⇒ 2x dx + 2y dy = 0 ⇒ dy/dx = −x/y",
    "Implicit differentiation: x^2 + xy + y^2 = 7 ⇒ (2x + y) dx + (x + 2y) dy = 0 ⇒ dy/dx = −(2x + y)/(x + 2y)",
    "Related rates: balloon inflated at 100 cm³/s, r = 5 cm ⇒ dr/dt = 1/π cm/s (from dV = 4πr² dr)",
    "Related rates: ladder of length 10 m, bottom moves at 1 m/s, bottom at 6 m ⇒ top descends at 3/4 m/s",
    "Inverse function: dy/dx · dx/dy = 1; e.g., y = x^3, dy/dx = 3x^2, dx/dy = 1/(3x^2)",
    "Taylor expansion: Δf ≈ f'(x) dx + (1/2) f''(x)(dx)^2 + ...",
    "Common error: forgetting dx in the differential d(x^3) = 3x^2 dx, not just 3x^2",
    "Common error: sign errors in co-functions d(cos x) = −sin x dx (negative), d(cot x) = −csc^2 x dx (negative), d(csc x) = −csc x cot x dx (negative)",
    "Common error: forgetting the inner factor in composites d(e^(kx)) = k e^(kx) dx, not e^(kx) dx",
    "Common error: confusing Δy with dy the differential is a linear approximation, not the actual change",
    "Common error: forgetting the domain restrictions d(√x) = dx/(2√x) is only valid for x > 0",
  ],
};

export default topic;