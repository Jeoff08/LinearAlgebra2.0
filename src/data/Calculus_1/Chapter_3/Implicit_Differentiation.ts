// filename: implicit-differentiation.ts

const topic = {
  id: "implicit-differentiation",
  title: "Implicit Differentiation A Calculus Perspective",
  summary:
    "A technique for finding dy/dx when y is not isolated, by differentiating both sides of an equation with respect to x and applying the Chain Rule to every term containing y. This treatment develops the explicit/implicit distinction, the Chain Rule engine behind d/dx[y^n] = n y^(n-1) dy/dx, the systematic five-step procedure, worked examples (circle, hyperbola, folium of Descartes, trigonometric, exponential, logarithmic), the slope at a point, tangent and normal lines, second-order implicit derivatives, the role of the Implicit Function Theorem, and the classification of points where dy/dx fails to exist (vertical tangents).",
  details: `
Implicit differentiation is the technique for finding the derivative of a relation in which y is not isolated on one side of the equation. In many calculus problems, y is given explicitly, as in y = x² + 3, and the derivative follows from the standard rules. But many important curves circles, ellipses, hyperbolas, the folium of Descartes, the lemniscate, indifference curves, level sets are given implicitly, as an equation F(x, y) = 0 with x and y mixed together. For such relations, solving for y may be difficult, algebraically impossible, or may produce multiple branches; implicit differentiation bypasses all of this by differentiating the equation directly.

The one-sentence idea:

  Differentiate both sides with respect to x, treating y as a function of x,
  so every derivative of a y-term carries a factor of dy/dx.

  • Explicit:    y = f(x)                 →  differentiate directly
  • Implicit:    F(x, y) = 0              →  differentiate both sides, solve for dy/dx
  • Chain Rule:  d/dx [ y^n ] = n y^(n-1) · dy/dx
  • Product:     d/dx [ x · y ] = y + x · dy/dx

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. EXPLICIT VS. IMPLICIT THE DEFINITIONAL DISTINCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function is given explicitly when y is isolated on one side of the equals sign:

  y = f(x).

  Example:   y = x² + 4x − 1
  Then:      dy/dx = 2x + 4.
  No special technique is needed; the standard differentiation rules apply directly.

A relation is given implicitly when x and y appear together in a single equation,
with y not isolated:

  F(x, y) = 0.

  Example:   x² + y² = 25.

  Here y is not isolated. In principle, one could solve for y:
    y = ±√(25 − x²),
  but this produces two separate branches, each requiring its own differentiation,
  and each defined only on a restricted domain (−5 ≤ x ≤ 5). For more complicated
  relations x³ + y³ = 6xy, or e^y + xy = ln(x) solving for y explicitly may be
  algebraically impossible.

Implicit differentiation handles all of these cases uniformly: differentiate the
equation as it stands, treat y as a function of x, and solve algebraically for dy/dx.

  The distinction:

    Explicit form:  y = f(x)                 one equation, y isolated
    Implicit form:  F(x, y) = 0              one equation, y not isolated

  Every explicit function can be written implicitly (y − f(x) = 0), but the converse
  is far from true: many implicit relations are not functions at all, and many more
  cannot be solved for y in closed form.

A geometric observation worth remembering: an implicit equation typically describes
a curve, not a function. The circle x² + y² = 25 fails the vertical-line test; it is a
relation, not a function. Implicit differentiation computes the slope dy/dx of the
tangent line at a point on this curve a quantity that makes sense regardless of
whether the curve is a function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE CORE IDEA DIFFERENTIATE BOTH SIDES WITH RESPECT TO x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The central principle:

  Differentiate both sides of the equation with respect to x, treating y as a
  differentiable function of x, and then solve the resulting equation for dy/dx.

Worked example the circle x² + y² = 25.

  Step 1 Differentiate both sides with respect to x:

    d/dx (x² + y²) = d/dx (25)

  Step 2 Differentiate each term.

    d/dx (x²) = 2x.
    d/dx (y²) = 2y · (dy/dx)  the factor dy/dx comes from the Chain Rule (§3).
    d/dx (25) = 0.

  Step 3 Write the differentiated equation:

    2x + 2y (dy/dx) = 0.

  Step 4 Solve for dy/dx:

    2y (dy/dx) = −2x
    dy/dx = −x / y.

  This is the derivative of the circle. It gives the slope of the tangent line at
  any point (x, y) on the circle, provided y ≠ 0. It is one formula that covers
  both branches (upper and lower semicircle) simultaneously.

Compare with the explicit approach:

  Upper branch:  y = √(25 − x²)   ⇒   dy/dx = −x / √(25 − x²)
  Lower branch:  y = −√(25 − x²)  ⇒   dy/dx = x / √(25 − x²)

  Both are captured by dy/dx = −x/y once we note that y = ±√(25 − x²).
  The implicit form is both shorter and unified across branches.

The logic of the method: if two expressions are equal for every point on the curve,
then their derivatives with respect to x are equal at every point on the curve. This
is a consequence of differentiability equal functions have equal derivatives.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. WHY y² BECOMES 2y · dy/dx THE CHAIN RULE ENGINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the step students most often get wrong, and it is the entire content of
implicit differentiation. The reasoning:

  y is not an independent variable it is a function of x, namely y = y(x).

  So the expression y² is really the composite function [y(x)]².

  By the Chain Rule:   d/dx [g(y(x))] = g'(y(x)) · y'(x).

  Apply this with g(u) = u², so g'(u) = 2u:

    d/dx [ y(x)² ] = 2y(x) · y'(x) = 2y · dy/dx.

The general pattern for powers of y:

  d/dx (yⁿ) = n yⁿ⁻¹ · dy/dx,   for any real n.

  Examples:
    d/dx (y)    = dy/dx
    d/dx (y²)   = 2y · dy/dx
    d/dx (y³)   = 3y² · dy/dx
    d/dx (y⁴)   = 4y³ · dy/dx
    d/dx (y^(1/2)) = (1/2) y^(−1/2) · dy/dx
    d/dx (y^(−1))  = −y^(−2) · dy/dx

The same logic applies to any function of y. Write g(y) and use the Chain Rule:

  d/dx [ g(y) ] = g'(y) · dy/dx.

  d/dx (sin y)  = cos y · dy/dx
  d/dx (cos y)  = −sin y · dy/dx
  d/dx (tan y)  = sec² y · dy/dx
  d/dx (e^y)    = e^y · dy/dx
  d/dx (a^y)    = (ln a) a^y · dy/dx
  d/dx (ln y)   = (1/y) · dy/dx
  d/dx (√y)     = 1/(2√y) · dy/dx
  d/dx (arctan y) = 1/(1 + y²) · dy/dx

The structural insight: whenever you differentiate an expression containing y, the
result contains dy/dx as a factor. This is the fingerprint of implicit differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any implicit relation F(x, y) = 0, follow these five steps:

  Step 1 Differentiate both sides with respect to x.
    Apply d/dx to every term of the equation, including the constant side.

  Step 2 Apply the Chain Rule to every y-term.
    Every expression containing y produces a factor of dy/dx:
      d/dx [g(y)] = g'(y) · dy/dx.

  Step 3 Apply the Product Rule wherever x and y are multiplied.
    d/dx [x · y]    = y + x · dy/dx
    d/dx [x² · y]   = 2xy + x² · dy/dx
    d/dx [x · y²]   = y² + x · 2y · dy/dx
    d/dx [x · sin y] = sin y + x cos y · dy/dx

  Step 4 Collect all dy/dx terms on one side.
    Move every term containing dy/dx to one side and every term without it to
    the other.

  Step 5 Factor dy/dx and solve.
    Extract dy/dx as a common factor, then divide by the remaining expression.

The final result is an expression in x and y not just in x which is why the
derivative of an implicitly defined curve is a two-variable function.

  Differentiate  →  Chain / Product Rules  →  Collect dy/dx  →  Factor  →  Solve

This procedure handles equations of any complexity. Every worked example in §§5–9
uses exactly this five-step process.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: Find dy/dx for the circle x² + y² = 16.

  Step 1 Differentiate both sides:

    d/dx (x²) + d/dx (y²) = d/dx (16)

  Step 2 Differentiate each term:

    2x + 2y · dy/dx = 0.

  Step 3 Solve for dy/dx:

    2y · dy/dx = −2x
    dy/dx = −x / y.

  Interpretation:

    • At (0, 4)  on the top of the circle:  slope = 0/4  = 0     (horizontal tangent).
    • At (4, 0)  on the rightmost point:    slope = −4/0 undefined (vertical tangent).
    • At (3, √7) in the first quadrant:     slope = −3/√7       (negative, decreasing).
    • At (−3, √7):                          slope = 3/√7        (positive, increasing).

  The formula breaks down when y = 0 the points (±4, 0) where the tangent line
  is vertical and the slope is infinite. Implicit differentiation reports this
  correctly: the denominator vanishes exactly at the vertical tangents.

Geometric picture: the tangent vector to the circle at (x, y) is perpendicular to
the radius vector (x, y). The dot product (x, y) · (1, dy/dx) = x + y · dy/dx = 0,
which gives dy/dx = −x/y matching the computation. Implicit differentiation
reproduces the geometry automatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. WORKED EXAMPLE PRODUCT OF x AND y (HYPERBOLA)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: Find dy/dx for the hyperbola xy = 10.

  Step 1 Differentiate both sides:

    d/dx (xy) = d/dx (10).

  Step 2 Apply the Product Rule to xy:

    d/dx (xy) = (dx/dx) · y + x · (dy/dx)
              = y + x · dy/dx.

  Step 3 The right side is a constant, so:

    y + x · dy/dx = 0.

  Step 4 Solve for dy/dx:

    x · dy/dx = −y
    dy/dx = −y / x.

  Cross-check with the explicit form y = 10/x:
    dy/dx = −10/x².
    Using y = 10/x: −y/x = −(10/x)/x = −10/x². ✓

  The two forms agree. The implicit form is often more elegant because it is
  symmetric in x and y and stays on the curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE A CUBIC POWER OF y
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: Find dy/dx for x² + y³ = 12.

  Step 1 Differentiate both sides:

    d/dx (x²) + d/dx (y³) = d/dx (12).

  Step 2 d/dx(x²) = 2x;  d/dx(y³) = 3y² · dy/dx;  d/dx(12) = 0.

    2x + 3y² · dy/dx = 0.

  Step 3 Solve:

    3y² · dy/dx = −2x
    dy/dx = −2x / (3y²).

  The derivative is defined wherever y ≠ 0. On the curve x² + y³ = 12, this means
  at every point except where y = 0, i.e. x² = 12, the points (±2√3, 0). At those
  two points the tangent is vertical.

  Compare with the explicit form:
    y = (12 − x²)^(1/3)  ⇒  dy/dx = (1/3)(12 − x²)^(−2/3) · (−2x) = −2x / (3(12 − x²)^(2/3)),
    which equals −2x/(3y²) because y² = (12 − x²)^(2/3). Same answer, harder work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE PRODUCT x · y²
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: Find dy/dx for x² + xy² = 10.

  Step 1 Differentiate both sides:

    d/dx (x²) + d/dx (xy²) = 0.

  Step 2 x² → 2x.  For xy², apply the Product Rule:

    d/dx (xy²) = (dx/dx) · y² + x · d/dx (y²)
              = y² + x · 2y · dy/dx
              = y² + 2xy · dy/dx.

    Therefore:

    2x + y² + 2xy · dy/dx = 0.

  Step 3 Collect the dy/dx term:

    2xy · dy/dx = −2x − y².

  Step 4 Divide by 2xy:

    dy/dx = (−2x − y²) / (2xy)     provided xy ≠ 0.

  The result contains both x and y, as expected the slope depends on which point
  on the curve we are evaluating at. The two structural features (Chain Rule on y²,
  Product Rule on xy²) appear together, which is exactly why this example is a good
  drill.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE THE FOLIUM OF DESCARTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: Find dy/dx for the folium of Descartes x³ + y³ = 6xy.

  Step 1 Differentiate both sides:

    d/dx (x³) + d/dx (y³) = d/dx (6xy).

  Step 2 Left side:

    d/dx (x³) = 3x²,  d/dx (y³) = 3y² · dy/dx.

    Right side apply the Product Rule (6 is constant):

    d/dx (6xy) = 6 [ y + x · dy/dx ] = 6y + 6x · dy/dx.

    So:

    3x² + 3y² · dy/dx = 6y + 6x · dy/dx.

  Step 3 Collect all dy/dx terms on the left:

    3y² · dy/dx − 6x · dy/dx = 6y − 3x².

  Step 4 Factor:

    (3y² − 6x) · dy/dx = 6y − 3x².

  Step 5 Solve:

    dy/dx = (6y − 3x²) / (3y² − 6x).

    Dividing numerator and denominator by 3:

    dy/dx = (2y − x²) / (y² − 2x).

  This formula gives the slope of the folium at any point where y² ≠ 2x. The
  equation y² = 2x picks out the points where the tangent is vertical on the
  folium, the point at the origin is where the curve crosses itself, and the curve
  has no well-defined slope there. The formula reports this: at (0, 0) both
  numerator and denominator vanish, giving 0/0 an indeterminate form.

  Application: at the point (3, 3) on the folium (which lies on the loop):
    dy/dx = (2·3 − 3²) / (3² − 2·3) = (6 − 9) / (9 − 6) = −3 / 3 = −1.

  The tangent at (3, 3) has slope −1. This is the point where the loop of the
  folium reaches its maximum extent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE IS THE ENGINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every step of implicit differentiation is Chain Rule in disguise. The mechanism:

  • d/dx [x]           = 1              (x is the free variable)
  • d/dx [y]           = dy/dx          (y is a function of x Chain Rule with g(y) = y)
  • d/dx [y^n]         = n y^(n−1) dy/dx (Chain Rule with g(y) = y^n)
  • d/dx [sin y]       = cos y · dy/dx
  • d/dx [e^y]         = e^y · dy/dx
  • d/dx [ln y]        = (1/y) · dy/dx

The pattern: differentiate the outer function with respect to y (treating y as
the input), then multiply by dy/dx (because the input is itself a function of x).

  d/dx [g(y(x))] = g'(y(x)) · y'(x) = g'(y) · dy/dx.

If you forget the dy/dx factor, you are implicitly assuming that y is independent
of x which is precisely the assumption the whole method is designed to avoid.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. DERIVATIVES OF COMMON y-EXPRESSIONS REFERENCE TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ALGEBRAIC

    d/dx [ y ]          = dy/dx
    d/dx [ y² ]         = 2y · dy/dx
    d/dx [ y³ ]         = 3y² · dy/dx
    d/dx [ y^n ]        = n y^(n−1) · dy/dx
    d/dx [ √y ]         = 1/(2√y) · dy/dx
    d/dx [ 1/y ]        = −1/y² · dy/dx

  EXPONENTIAL

    d/dx [ e^y ]        = e^y · dy/dx
    d/dx [ a^y ]        = (ln a) a^y · dy/dx

  LOGARITHMIC

    d/dx [ ln y ]       = (1/y) · dy/dx
    d/dx [ log_a y ]    = 1/(y ln a) · dy/dx

  TRIGONOMETRIC

    d/dx [ sin y ]      = cos y · dy/dx
    d/dx [ cos y ]      = −sin y · dy/dx
    d/dx [ tan y ]      = sec² y · dy/dx
    d/dx [ cot y ]      = −csc² y · dy/dx
    d/dx [ sec y ]      = sec y tan y · dy/dx
    d/dx [ csc y ]      = −csc y cot y · dy/dx

  INVERSE TRIGONOMETRIC

    d/dx [ arcsin y ]   = 1/√(1 − y²) · dy/dx
    d/dx [ arccos y ]   = −1/√(1 − y²) · dy/dx
    d/dx [ arctan y ]   = 1/(1 + y²) · dy/dx

  PRODUCTS (Product Rule + Chain Rule)

    d/dx [ x · y ]      = y + x · dy/dx
    d/dx [ x² · y ]     = 2xy + x² · dy/dx
    d/dx [ x · y² ]     = y² + 2xy · dy/dx
    d/dx [ x · sin y ]  = sin y + x cos y · dy/dx
    d/dx [ y · sin x ]  = sin x · dy/dx + y cos x
    d/dx [ e^x · y ]    = e^x y + e^x · dy/dx

  This table is the working vocabulary of implicit differentiation. Every entry is
  an application of the Chain Rule or the Product Rule with y treated as a function
  of x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. TRIGONOMETRIC FUNCTIONS OF y
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example: find dy/dx for x + sin y = 4.

  Step 1 Differentiate both sides:

    d/dx (x) + d/dx (sin y) = d/dx (4)

    1 + cos y · dy/dx = 0.

  Step 2 Solve:

    cos y · dy/dx = −1
    dy/dx = −1 / cos y = −sec y.

  The derivative is expressed in terms of y. On the curve x + sin y = 4, this is
  natural: for a given y, sin y is determined, so x = 4 − sin y, and y determines
  the slope. The formula is undefined where cos y = 0 (y = π/2 + nπ), which are the
  points where the curve has vertical tangents.

Worked example: find dy/dx for y + cos x = 2 sin y.

  Step 1 Differentiate:

    dy/dx − sin x = 2 cos y · dy/dx.

  Step 2 Collect dy/dx:

    dy/dx − 2 cos y · dy/dx = sin x.

    (1 − 2 cos y) · dy/dx = sin x.

  Step 3 Solve:

    dy/dx = sin x / (1 − 2 cos y).

  The derivative is undefined where cos y = 1/2 (y = ±π/3 + 2πn). Those points are
  where the curve has vertical tangents.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. EXPONENTIAL AND LOGARITHMIC FUNCTIONS OF y
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example: find dy/dx for x e^y + y = 3.

  Step 1 Differentiate both sides:

    d/dx (x e^y) + d/dx (y) = 0.

  Step 2 Apply the Product Rule to x e^y:

    d/dx (x e^y) = (1) · e^y + x · d/dx (e^y)
                = e^y + x · e^y · dy/dx.

    And d/dx (y) = dy/dx.

    So:

    e^y + x e^y · dy/dx + dy/dx = 0.

  Step 3 Collect dy/dx:

    (x e^y + 1) · dy/dx = −e^y.

  Step 4 Solve:

    dy/dx = −e^y / (x e^y + 1).

Worked example: find dy/dx for x ln y + y² = 4.

  Step 1 Differentiate:

    d/dx (x ln y) + d/dx (y²) = 0.

  Step 2 Product Rule on x ln y:

    d/dx (x ln y) = (1) · ln y + x · d/dx (ln y)
                = ln y + x · (1/y) · dy/dx.

    And d/dx (y²) = 2y · dy/dx.

    So:

    ln y + (x/y) · dy/dx + 2y · dy/dx = 0.

  Step 3 Collect:

    ((x/y) + 2y) · dy/dx = −ln y.

  Step 4 Solve:

    dy/dx = −ln y / (x/y + 2y)
          = −y · ln y / (x + 2y²).

  Both examples show the same structural pattern: products involving y need the
  Product Rule, and the y-parts need the Chain Rule, and dy/dx gets collected and
  factored at the end.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE SLOPE OF THE TANGENT AT A SPECIFIC POINT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative dy/dx obtained implicitly is an expression in x and y. To find the
slope at a particular point (x₀, y₀) on the curve, substitute x = x₀ and y = y₀ into
the formula.

Worked example: circle x² + y² = 25 at the point (3, 4).

  From §2:  dy/dx = −x/y.

  Substitute:

    dy/dx at (3, 4) = −3/4.

  The slope of the tangent line at (3, 4) is −3/4.

  Sanity check: the radius from the origin to (3, 4) has slope 4/3. The tangent is
  perpendicular to the radius slopes −3/4 and 4/3 multiply to −1. ✓

Worked example: folium x³ + y³ = 6xy at the point (3, 3).

  From §9:  dy/dx = (2y − x²) / (y² − 2x).

  Substitute x = 3, y = 3:

    dy/dx = (6 − 9) / (9 − 6) = −3/3 = −1.

  The tangent line at (3, 3) has slope −1 the point at which the loop of the
  folium has its top.

Precondition: the point must actually lie on the curve. Substituting arbitrary
coordinates into the derivative formula produces a number, but it is the slope of
nothing if the point is not on the relation.

When the derivative formula is undefined at a point because the denominator
vanishes the curve has a vertical tangent there (see §15). When numerator and
denominator both vanish, the formula gives 0/0 and needs further analysis (typically
the curve crosses itself, as at the origin of the folium).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. TANGENT AND NORMAL LINES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once the slope m = dy/dx is known at a point (x₀, y₀), the tangent and normal
lines follow from the point-slope form.

  Tangent line:      y − y₀ = m (x − x₀)
  Normal line:       y − y₀ = (−1/m) (x − x₀)     (perpendicular to the tangent)

Worked example: circle x² + y² = 25 at (3, 4).

  Slope of tangent: m = −3/4.

  Tangent line:

    y − 4 = (−3/4)(x − 3)
    ⇒ 4y − 16 = −3x + 9
    ⇒ 3x + 4y = 25.

  (This is the classical tangent line to the circle at (3, 4).)

  Slope of normal: −1/m = 4/3.

  Normal line:

    y − 4 = (4/3)(x − 3)
    ⇒ 3y − 12 = 4x − 12
    ⇒ 3y = 4x
    ⇒ y = (4/3)x.

  (This is the line through the origin and (3, 4), as expected for the normal to
  a circle it passes through the centre.)

Worked example: xy = 10 at (2, 5).

  From §6:  dy/dx = −y/x.

  At (2, 5):  m = −5/2.

  Tangent line:

    y − 5 = (−5/2)(x − 2)
    ⇒ 2y − 10 = −5x + 10
    ⇒ 5x + 2y = 20.

  Normal line: slope 2/5.

    y − 5 = (2/5)(x − 2)
    ⇒ 5y − 25 = 2x − 4
    ⇒ 2x − 5y = −21.

These are the standard applications of implicit differentiation finding tangent
and normal lines to curves that cannot be written as explicit functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WHEN DOES dy/dx FAIL TO EXIST?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative dy/dx of an implicit curve may fail to exist at certain points:

  (1) Vertical tangents:
      The denominator of dy/dx vanishes while the numerator does not.
      The curve has a vertical tangent there, and the slope is infinite.

      Example: x² + y² = 25 has dy/dx = −x/y.
        At (±5, 0), y = 0, denominator zero, numerator ±5 ≠ 0.
        Vertical tangent at (±5, 0).

      Example: x² + y³ = 12 has dy/dx = −2x/(3y²).
        At (±2√3, 0), denominator zero, numerator nonzero.
        Vertical tangent at those two points.

  (2) Singular points (crossings, cusps, isolated points):
      Both numerator and denominator vanish an indeterminate form 0/0.
      The curve may have a self-intersection, a cusp, or an isolated point, and
      the slope may not be well-defined.

      Example: folium x³ + y³ = 6xy has dy/dx = (2y − x²)/(y² − 2x).
        At (0, 0): numerator = 0, denominator = 0. 0/0.
        The folium has a self-intersection at the origin, with two different tangent
        lines (both coinciding with the x- and y-axes in the limit). The single
        derivative formula cannot distinguish them.

  (3) Points off the curve:
      Substituting arbitrary coordinates into dy/dx produces a number, but it does
      not represent the slope of a tangent, because no tangent exists off the curve.

The condition for dy/dx to exist and be finite at a point (x₀, y₀) on the curve is:

  F_y(x₀, y₀) ≠ 0,

where F is the defining equation F(x, y) = c and F_y = ∂F/∂y. This is the content
of the Implicit Function Theorem (§17).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE IMPLICIT FUNCTION THEOREM WHY THE METHOD WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Implicit differentiation computes dy/dx without proving that y is a differentiable
function of x. The justification is the Implicit Function Theorem:

  Suppose F(x, y) is continuously differentiable in a neighbourhood of a point
  (x₀, y₀), with F(x₀, y₀) = 0 and F_y(x₀, y₀) ≠ 0. Then there exists a
  neighbourhood of x₀ on which y can be written as a continuously differentiable
  function y = y(x), and its derivative satisfies:

    dy/dx = − F_x(x, y) / F_y(x, y).

Derivation from the total differential: differentiating F(x, y(x)) = 0 by the
multivariable Chain Rule gives

  F_x · dx/dx + F_y · dy/dx = 0
  F_x + F_y · dy/dx = 0
  dy/dx = − F_x / F_y.

This is precisely the formula the method produces in every worked example.

Worked illustration: the circle F(x, y) = x² + y² − 25 = 0.

  F_x = 2x,  F_y = 2y.

  So dy/dx = −(2x)/(2y) = −x/y.

  Matches §2 exactly. The condition F_y ≠ 0 (i.e. y ≠ 0) is precisely when the
  circle fails to have a vertical tangent matching §16.

The Implicit Function Theorem guarantees three things at once:

  (i)   y really is a function of x locally (a differentiable branch exists);
  (ii)  that function is differentiable;
  (iii) the derivative is given by −F_x / F_y.

This is why implicit differentiation is valid: it is not merely a heuristic it is
the differential form of a rigorous theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. SECOND-ORDER IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To find d²y/dx², differentiate dy/dx with respect to x again treating y as a
function of x. Every time a y-term appears, the Chain Rule produces a factor of
dy/dx. Then substitute the first derivative where it appears.

Worked example: circle x² + y² = 25.

  From §2:  dy/dx = −x/y.

  Differentiate dy/dx with respect to x, using the Quotient Rule:

    d²y/dx² = d/dx [ −x/y ]

    Let u = −x, v = y. Then:

    d/dx [ u/v ] = (v u' − u v') / v²
                  = (y · (−1) − (−x) · dy/dx) / y²
                  = (−y + x · dy/dx) / y².

  Substitute dy/dx = −x/y:

    = (−y + x · (−x/y)) / y²
    = (−y − x²/y) / y²
    = (−y² − x²) / y³
    = −(x² + y²) / y³.

  Now use the constraint x² + y² = 25:

    d²y/dx² = −25 / y³.

  This is a surprisingly clean result. The second derivative of the circle depends
  only on y, and is always negative when y > 0 (concave down on the upper half) and
  positive when y < 0 (concave up on the lower half). This is exactly the
  concavity a circle should have.

Worked example: hyperbola xy = 10.

  First derivative:  dy/dx = −y/x.

  Differentiate again with respect to x (Quotient Rule, then Chain Rule):

    d²y/dx² = d/dx [ −y/x ]
            = − (x · dy/dx − y) / x²
            = − (x · (−y/x) − y) / x²
            = − (−y − y) / x²
            = 2y / x².

  Using the constraint xy = 10, so y = 10/x:

    d²y/dx² = 20 / x³.

  This matches the explicit computation: y = 10/x ⇒ y' = −10/x² ⇒ y'' = 20/x³. ✓

The pattern for second-order implicit differentiation:

  1. Differentiate the first-derivative formula.
  2. Every occurrence of dy/dx is replaced by the known expression from step 1.
  3. Simplify, often using the original constraint to eliminate one variable.
  4. The answer is usually in terms of x alone or y alone (or, occasionally, both),
     depending on which constraint is easier to invoke.

Applications: concavity and inflection points of implicit curves, curvature of a
plane curve (κ = |y''| / (1 + y'²)^{3/2}), and the second-order conditions of
constrained optimisation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WHY USE IMPLICIT DIFFERENTIATION?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Legitimate alternatives exist solving for y explicitly and differentiating. But
implicit differentiation is often preferable, and sometimes indispensable:

  • Unity across branches.  x² + y² = 25 defines two functions, y = ±√(25 − x²).
    Each requires its own derivative. Implicit differentiation produces one formula
    (dy/dx = −x/y) that covers both branches at once.

  • Algebraic impossibility.  The equation x³ + y³ = 6xy has no elementary explicit
    solution for y in terms of x. Implicit differentiation produces the derivative
    without ever solving for y.

  • Simpler formulas.  For xy = 10, the implicit derivative −y/x is often more
    useful than the explicit −10/x², especially when the answer needs to stay on
    the curve.

  • Tangent lines and normal lines.  Finding the tangent to a conic or algebraic
    curve is far more direct with dy/dx = −x/y than via separate branch-by-branch
    computations.

  • Related rates.  When x and y both depend on time t, differentiating the
    relation with respect to t (implicit differentiation in time) yields an
    equation relating dx/dt and dy/dt. This is the standard technique of
    related-rates problems.

  • Higher-order derivatives.  Curvature, concavity, and second-order conditions
    are computed via repeated implicit differentiation.

  • Multivariable generalisation.  The Implicit Function Theorem (§17) and the
    Lagrange-multiplier method for constrained optimisation are both built on the
    same idea: differentiate an equation relating the variables, treat one variable
    as a function of the others, and solve.

The honest comparison:

  Explicit method:   solve for y  →  differentiate  →  result is a function of x.
  Implicit method:   differentiate  →  solve for dy/dx  →  result is a function of x and y.

Implicit differentiation trades explicit solving (often hard) for algebraic
collection (usually easy). It is not merely a shortcut it is the natural language
for curves defined by equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WHERE IMPLICIT DIFFERENTIATION APPEARS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Common settings for the technique:

  • Conic sections:
      Circle:     x² + y² = r²
      Ellipse:    x²/a² + y²/b² = 1
      Hyperbola:  x²/a² − y²/b² = 1
      Parabola:   y² = 4px

  • Algebraic curves:
      Folium of Descartes:  x³ + y³ = 6xy
      Lemniscate:           (x² + y²)² = 2a²(x² − y²)
      Astroid:              x^(2/3) + y^(2/3) = a^(2/3)
      Cardioid (implicit):  (x² + y² + ax)² = a²(x² + y²)

  • Transcendental curves:
      x + sin y = 4
      x e^y + y = 3
      x ln y + y² = 4
      e^x cos y + y = x

  • Related rates (implicit in t):
      x² + y² = 25  ⇒  2x (dx/dt) + 2y (dy/dt) = 0
      Differentiating with respect to time t rather than x gives a relation
      between the rates of change.

  • Economics:
      Indifference curves U(x, y) = constant the marginal rate of substitution
      is −dy/dx computed implicitly from the utility function.

  • Physics:
      Trajectories and level sets, potential surfaces, constrained mechanical
      systems.

  • Constrained optimisation:
      Lagrange multipliers the optimality condition is an implicit differentiation
      of the constraint along the level set.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. WORKED EXAMPLE PUTTING IT ALL TOGETHER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: find dy/dx for x² + 3xy + y² = 12.

  Step 1 Differentiate both sides with respect to x:

    d/dx (x²) + d/dx (3xy) + d/dx (y²) = d/dx (12).

  Step 2 Differentiate each term:

    d/dx (x²)     = 2x.
    d/dx (3xy)    = 3 · [ y + x · dy/dx ]   Product Rule (constant 3 factored out).
    d/dx (y²)     = 2y · dy/dx              Chain Rule.
    d/dx (12)     = 0.

  Step 3 Write the differentiated equation:

    2x + 3y + 3x · dy/dx + 2y · dy/dx = 0.

  Step 4 Collect the dy/dx terms:

    3x · dy/dx + 2y · dy/dx = −2x − 3y.

    (3x + 2y) · dy/dx = −2x − 3y.

  Step 5 Solve:

    dy/dx = (−2x − 3y) / (3x + 2y).

  Interpretation: this is the slope of the tangent line to the ellipse-like curve
  x² + 3xy + y² = 12 at any point (x, y) on the curve where 3x + 2y ≠ 0.

  Evaluating at a specific point, say (1, 2):

    Check the point is on the curve: 1 + 6 + 4 = 11. Not 12. Not on the curve.

  Try (2, 1): 4 + 6 + 1 = 11. Not 12 either. Hmm.

  Try (1, 1): 1 + 3 + 1 = 5. Not 12.

  Try (2, 2): 4 + 12 + 4 = 20. Not 12.

  The curve is an ellipse-like closed curve around the origin. Points on it satisfy
  the constraint. To find a point on the curve, we can try (x, y) with x = y:
  3x² + 3x² = 6x² = 12, so x² = 2, x = ±√2. At (√2, √2):

    dy/dx = (−2√2 − 3√2) / (3√2 + 2√2) = (−5√2) / (5√2) = −1.

  The slope at (√2, √2) is −1, as expected by symmetry (the curve is symmetric
  under swapping x and y, so the diagonal is a line of symmetry; the tangent at the
  diagonal must be perpendicular to the diagonal, i.e., slope −1).

  This example is the standard "combine Product Rule, Chain Rule, and collecting"
  exercise. Every feature of the technique appears:

    • The Product Rule handles the 3xy term.
    • The Chain Rule handles the y² term.
    • The dy/dx factor appears wherever y or y² appears.
    • The final step factors dy/dx and divides.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the dy/dx factor on a y-term.
    Incorrect:  d/dx (y²) = 2y.
    Correct:    d/dx (y²) = 2y · dy/dx.
    Every derivative of a y-expression must carry dy/dx otherwise the Chain Rule
    has been ignored and y has been treated as independent of x.

  Mistake 2: Forgetting the Product Rule when x and y are multiplied.
    Incorrect:  d/dx (xy) = 1.
    Correct:    d/dx (xy) = y + x · dy/dx.
    The product of two functions, each of which may depend on x, needs the Product
    Rule. The derivative of x is 1, but the derivative of y is dy/dx both
    contributions appear.

  Mistake 3: Differentiating the constant side incorrectly.
    Incorrect:  d/dx (10) = 10.
    Correct:    d/dx (10) = 0.
    The derivative of a constant is zero. This error occasionally appears when a
    student conflates the value of the constant with its derivative.

  Mistake 4: Not collecting dy/dx terms before solving.
    If dy/dx appears in several terms, it must be factored out:
      a · dy/dx + b · dy/dx = (a + b) · dy/dx.
    Solving prematurely dividing by one of the coefficients before collecting
    produces a wrong answer.

  Mistake 5: Stopping too early.
    Suppose the differentiated equation reads:
      2y · dy/dx = −2x.
    This is not the answer. It must still be solved:
      dy/dx = −2x / (2y) = −x/y.
    The derivative is only computed once dy/dx is isolated on one side.

  Mistake 6: Using dy/dx from a previous step without substituting.
    In second-order implicit differentiation, every occurrence of dy/dx in the
    differentiated equation must be replaced by the known first-derivative formula.
    Leaving dy/dx unsubstituted produces an answer that mixes the first and second
    derivatives.

  Mistake 7: Confusing d²y/dx² with (dy/dx)².
    d²y/dx²  is the second derivative the derivative of dy/dx.
    (dy/dx)² is the square of the first derivative.
    These are entirely different objects.

  Mistake 8: Substituting arbitrary coordinates into dy/dx and calling it a slope.
    The derivative formula gives the slope of the tangent at a point *on the curve*.
    If (x₀, y₀) does not satisfy the original equation, the number produced by the
    formula is not the slope of anything.

  Mistake 9: Ignoring the denominator.
    The formula dy/dx = −x/y is undefined when y = 0. Those are the points where
    the circle has vertical tangents. The derivative formula "breaks" there for a
    geometric reason, and this must be reported.

  Mistake 10: Forgetting that y can appear in the final answer.
    Unlike explicit differentiation, implicit differentiation typically yields a
    result in both x and y. This is correct, not an error. The answer
    dy/dx = −x/y is complete as it stands; do not try to eliminate y unless the
    problem asks for it.

  Mistake 11: Applying the Power Rule incorrectly to y^n.
    d/dx (y^n) = n y^(n−1) · dy/dx. The power drops, and the Chain Rule factor
    dy/dx must be present. Writing n y^n · dy/dx or n y^(n−1) without dy/dx are
    both wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE IDEA
    Differentiate both sides with respect to x, treat y as a function of x,
    so every derivative of a y-term carries a factor dy/dx.

  THE PROCEDURE
    (1) Differentiate both sides.
    (2) Apply the Chain Rule to every y-term: d/dx[g(y)] = g'(y) · dy/dx.
    (3) Apply the Product Rule wherever x · y appears.
    (4) Collect all dy/dx terms on one side.
    (5) Factor dy/dx and solve.

  CORE DERIVATIVE FORMULAS
    d/dx [ y ]       = dy/dx
    d/dx [ y^n ]     = n y^(n−1) · dy/dx
    d/dx [ x · y ]   = y + x · dy/dx
    d/dx [ sin y ]   = cos y · dy/dx
    d/dx [ cos y ]   = −sin y · dy/dx
    d/dx [ e^y ]     = e^y · dy/dx
    d/dx [ ln y ]    = (1/y) · dy/dx
    d/dx [ √y ]      = 1/(2√y) · dy/dx

  STANDARD RESULTS
    x² + y² = r²         →  dy/dx = −x/y
    x²/a² + y²/b² = 1    →  dy/dx = −(b² x)/(a² y)
    xy = k               →  dy/dx = −y/x
    x^n + y^n = a^n      →  dy/dx = −x^(n−1) / y^(n−1)
    x³ + y³ = 6xy        →  dy/dx = (2y − x²)/(y² − 2x)
    x² + 3xy + y² = 12   →  dy/dx = (−2x − 3y)/(3x + 2y)

  TANGENT AND NORMAL
    Tangent at (x₀, y₀):  y − y₀ = m (x − x₀),  m = dy/dx at (x₀, y₀)
    Normal:               y − y₀ = (−1/m)(x − x₀)

  WHERE dy/dx FAILS TO EXIST
    • Denominator of dy/dx is zero (numerator nonzero) → vertical tangent.
    • Numerator and denominator both zero → singular point (crossing or cusp).
    • Point not on the curve → slope meaningless.

  IMPLICIT FUNCTION THEOREM
    If F(x₀, y₀) = 0 and F_y(x₀, y₀) ≠ 0, then locally y = y(x), and
    dy/dx = − F_x / F_y.

  SECOND DERIVATIVE
    Differentiate dy/dx again with respect to x, substituting the known
    dy/dx whenever it appears. Use the constraint to simplify if possible.
    Example: x² + y² = 25  ⇒  d²y/dx² = −25/y³.

  WHEN IT IS USEFUL
    Circles, ellipses, hyperbolas, folium of Descartes, related rates,
    tangent/normal lines, higher-order derivatives, constrained optimisation,
    indifference curves in economics, level sets in physics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Implicit differentiation is the technique of differentiating an equation F(x, y) = 0
  with respect to x, treating y as a differentiable function of x, to obtain dy/dx
  without ever solving for y explicitly.

The five operational truths:

  1. y is a function of x even when it does not look like one.
       The whole method rests on one structural fact: y is not an independent
       variable but a dependent variable, defined implicitly by the equation. Every
       time y is differentiated, the Chain Rule produces a factor of dy/dx. This is
       not a trick it is a rigorous consequence of the Implicit Function Theorem.

  2. The Chain Rule is the engine, the Product Rule is the handmaiden.
       Every y-term needs the Chain Rule (dy/dx appears). Every product of x and y
       needs the Product Rule (both factors differentiated, both contributions
       retained). These two rules, applied faithfully, handle any implicit equation.

  3. The answer is usually in both x and y.
       Unlike explicit differentiation, which produces a function of x alone,
       implicit differentiation produces a two-variable expression. This is correct
       and necessary: the slope of a curve at a point depends on the point, and on
       an implicitly defined curve, both coordinates matter. The constraint can
       sometimes eliminate one variable, but usually the two-variable form is the
       cleanest answer.

  4. The formula tells you where the derivative fails.
       When the denominator vanishes, the tangent is vertical a genuine geometric
       feature of the curve. When numerator and denominator both vanish, the point
       is singular a crossing or a cusp. The implicit derivative reports these
       features rather than hiding them, which makes it a diagnostic tool as well
       as a computational one.

  5. It unlocks the curves that cannot be written as functions.
       Circles, ellipses, hyperbolas, folia, lemniscates, cardioids, indifference
       curves, level sets of multivariable functions, and trajectories in physics
       none of these can be expressed as y = f(x) in closed form, yet all of them
       have well-defined tangent slopes. Implicit differentiation is the language
       in which these curves are analysed.

The relationship to the rest of calculus:

  Implicit differentiation is the Chain Rule taken seriously. It says: whenever you
  differentiate an equation relating two variables, you are differentiating a level
  set a curve of constant value and the derivative is measuring the slope of
  that level set. This idea generalises to the multivariable Implicit Function
  Theorem (dy/dx = −F_x/F_y), to Lagrange multipliers in constrained optimisation,
  to the method of characteristics in PDEs, and to the analysis of trajectories in
  physics.

  The single most important formula:
    d/dx [ y^n ] = n y^(n−1) · dy/dx.
  Every worked example in this topic every circle, every hyperbola, every folium,
  every trigonometric or exponential relation begins with this rule applied to
  each y-term, followed by collection and solution.

  The single most important idea:
    y is a function of x. That is all. Everything else follows from the Chain Rule.
  `,
  examples: [
    "x² + y² = 25 → 2x + 2y·dy/dx = 0 → dy/dx = −x/y",
    "x² + y² = 16 → dy/dx = −x/y; at (3, √7) the slope is −3/√7",
    "x² + y² = 25 at (3, 4): slope = −3/4; tangent: 3x + 4y = 25; normal: y = (4/3)x",
    "xy = 10 → x·dy/dx + y = 0 → dy/dx = −y/x (matches explicit −10/x²)",
    "x² + y³ = 12 → 2x + 3y²·dy/dx = 0 → dy/dx = −2x/(3y²)",
    "x² + xy² = 10 → 2x + y² + 2xy·dy/dx = 0 → dy/dx = (−2x − y²)/(2xy)",
    "x³ + y³ = 6xy (folium) → dy/dx = (2y − x²)/(y² − 2x); at (3, 3) slope = −1",
    "x + sin y = 4 → 1 + cos y·dy/dx = 0 → dy/dx = −sec y",
    "y + cos x = 2 sin y → dy/dx = sin x / (1 − 2 cos y)",
    "x e^y + y = 3 → e^y + x e^y·dy/dx + dy/dx = 0 → dy/dx = −e^y / (x e^y + 1)",
    "x ln y + y² = 4 → ln y + (x/y)·dy/dx + 2y·dy/dx = 0 → dy/dx = −y ln y / (x + 2y²)",
    "x² + 3xy + y² = 12 → dy/dx = (−2x − 3y)/(3x + 2y)",
    "Second derivative of circle x² + y² = 25: dy/dx = −x/y ⇒ d²y/dx² = −25/y³",
    "Second derivative of hyperbola xy = 10: dy/dx = −y/x ⇒ d²y/dx² = 2y/x² = 20/x³",
    "Implicit Function Theorem: if F(x₀,y₀)=0 and F_y(x₀,y₀)≠0, then dy/dx = −F_x/F_y",
    "Circle vertical tangents at (±5, 0) where dy/dx = −x/y has denominator 0",
    "Folium singular point at the origin dy/dx = (2y−x²)/(y²−2x) gives 0/0",
    "Product Rule in implicit form: d/dx(xy) = y + x·dy/dx; d/dx(x²y) = 2xy + x²·dy/dx",
    "Chain Rule in implicit form: d/dx(sin y) = cos y·dy/dx; d/dx(e^y) = e^y·dy/dx; d/dx(ln y) = (1/y)·dy/dx",
    "Why not solve explicitly? x²+y²=25 gives two branches y=±√(25−x²); dy/dx=−x/y covers both",
    "Some implicit curves have no explicit form: x³+y³=6xy cannot be solved for y in closed form",
    "Related rates: differentiating x²+y²=25 with respect to t gives 2x(dx/dt) + 2y(dy/dt) = 0",
    "Common error: d/dx(y²) = 2y is wrong; correct is 2y·dy/dx (Chain Rule)",
    "Common error: d/dx(xy) = 1 is wrong; correct is y + x·dy/dx (Product Rule)",
    "Common error: d²y/dx² is not (dy/dx)² the second derivative is not the square of the first",
    "Procedure: differentiate → chain/product rules → collect dy/dx → factor → solve",
  ],
};

export default topic;