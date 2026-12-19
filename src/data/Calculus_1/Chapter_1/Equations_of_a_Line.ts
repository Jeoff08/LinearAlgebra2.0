// filename: equations-of-a-line-calculus.ts

const topic = {
  id: "equations-of-a-line-calculus",
  title: "Equations of a Line A Calculus Perspective",
  summary:
    "Linear equations (slope-intercept, point-slope, standard form) as the prototype of constant rate of change, developed into their calculus roles: the derivative as the slope of the tangent line, tangent and normal lines, linearization and differentials, secant-to-tangent limits, and the linear models behind motion and approximation.",
  details: `
An equation of a line describes the position and direction of a straight line on the coordinate plane. In Algebra, lines are studied as relations between two variables. In Calculus, they become something more: the line is the simplest model of a constant rate of change, and every derivative, tangent line, and linear approximation is built on the algebra of lines. This expanded treatment traces each standard form into the calculus concepts that depend on it.

  • Slope-intercept:  y = mx + b
  • Point-slope:      y - y₁ = m(x - x₁)
  • Standard:         Ax + By = C

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE LINE AS CONSTANT RATE OF CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any two distinct points (x₁, y₁) and (x₂, y₂) on a line:

  m = (y₂ - y₁)/(x₂ - x₁) = Δy/Δx

This ratio is the same for every pair of points on the line that is what makes the line straight. In calculus language:

  A line is a function whose average rate of change is constant on every interval.

For a function f(x), the average rate of change on [a, b] is the slope of the secant line through (a, f(a)) and (b, f(b)):

  Average rate of change = (f(b) - f(a))/(b - a)

For a linear function f(x) = mx + b, this equals m for every a and b. The constant slope is the defining property of linearity, and it is the benchmark against which all nonlinear rates of change are measured.

Example:  For y = 2x + 3, every 1-unit increase in x produces a 2-unit increase in y.
  Δy/Δx = 2  constant, independent of x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SLOPE AND THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope of a line is the prototype of the derivative. For a general function f, the derivative at x = a is defined as the limit of the slopes of secant lines as the second point approaches the first:

  f'(a) = lim (h→0) [f(a + h) - f(a)] / h

For a linear function f(x) = mx + b:

  f'(a) = lim (h→0) [m(a + h) + b - (ma + b)] / h
        = lim (h→0) [mh] / h
        = m

So a linear function is the unique class of functions whose derivative is constant everywhere. This is why "linear" and "constant rate of change" are synonyms, and why the slope of a line is the reference point for understanding instantaneous rates of change of curves.

  Key fact:  If f(x) = mx + b, then f'(x) = m for all x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FROM SECANT TO TANGENT WHY THE POINT-SLOPE FORM MATTERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The point-slope form y - y₁ = m(x - x₁) is the calculus workhorse. It is exactly the equation you use to write the tangent line.

Definition of the tangent line at x = a:
  The tangent line to y = f(x) at the point (a, f(a)) is the line through that point whose slope equals f'(a):

  y - f(a) = f'(a)(x - a)

Compare directly with point-slope form:

  y - y₁ = m(x - x₁),   with (x₁, y₁) = (a, f(a))  and  m = f'(a).

So every tangent-line problem in calculus is a point-slope problem in disguise. Given a curve and a point, you (i) compute the derivative at the point to get m, then (ii) write the point-slope equation.

Worked example:  Find the tangent line to f(x) = x² at x = 3.
  Step 1 Point:      f(3) = 9, so the point is (3, 9).
  Step 2 Slope:      f'(x) = 2x, so f'(3) = 6.
  Step 3 Equation:   y - 9 = 6(x - 3)
  Step 4 Simplify:   y = 6x - 9

Check: the line passes through (3, 9) and has slope 6, matching the curve's instantaneous slope there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. NORMAL LINES AND THE PERPENDICULAR-SLOPE RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The perpendicular-slope rule from algebra,

  m₁ · m₂ = -1  (i.e., m₂ = -1/m₁),

becomes the tool for finding normal lines in calculus. The normal line to a curve at a point is the line perpendicular to the tangent line at that point.

  Normal line at x = a:   y - f(a) = -1/f'(a) · (x - a),   provided f'(a) ≠ 0.

Worked example:  Normal to f(x) = x² at x = 3.
  Tangent slope:  f'(3) = 6.
  Normal slope:   -1/6.
  Equation:       y - 9 = -1/6 (x - 3),  i.e.  y = -x/6 + 19/2.

Special cases:
  • Horizontal tangent (f'(a) = 0): the normal line is vertical, x = a.
  • Vertical tangent (f' undefined at a): the normal line is horizontal, y = f(a).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. LINEARIZATION AND THE TANGENT-LINE APPROXIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent line is the best linear approximation to a curve near the point of tangency. This is the idea of linearization:

  L(x) = f(a) + f'(a)(x - a)

For x near a, f(x) ≈ L(x). The point-slope form is again the exact structure of this approximation. The error is second-order in (x - a), controlled by the second derivative (Taylor's theorem):

  f(x) = f(a) + f'(a)(x - a) + (1/2) f''(c)(x - a)²,  for some c between a and x.

Differential form:  dy = f'(a) dx a linear relation between small changes, which is a line through the origin with slope f'(a). This is the calculus version of "Δy ≈ m Δx" for a line, made rigorous for curves over short intervals.

Worked example:  Approximate √9.1 using f(x) = √x at a = 9.
  f(9) = 3,  f'(x) = 1/(2√x),  f'(9) = 1/6.
  L(x) = 3 + (1/6)(x - 9)
  L(9.1) = 3 + (1/6)(0.1) = 3 + 0.01666... = 3.01666...
  (Actual √9.1 ≈ 3.01662... very close.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SLOPE-INTERCEPT FORM AS A DIFFERENTIAL EQUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The slope-intercept form y = mx + b is the general solution of the simplest differential equation:

  dy/dx = m   (a constant)

Integrating both sides:
  y = ∫ m dx = mx + b

So a line is the solution of a constant-rate differential equation. This is the first example of solving a differential equation by integration, and it establishes the pattern: constant derivative ⇔ linear function. The constant of integration b is exactly the y-intercept an arbitrary constant determined by an initial condition (a point on the line).

  Initial value problem:   dy/dx = m,  y(x₀) = y₀   ⇒   y = m(x - x₀) + y₀
  This is precisely the point-slope form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. STANDARD FORM AND IMPLICIT DIFFERENTIATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Standard form Ax + By = C, with B ≠ 0, defines y implicitly as a function of x. Differentiating implicitly:

  A + B (dy/dx) = 0   ⇒   dy/dx = -A/B

So the slope of the line in standard form is -A/B consistent with the slope-intercept conversion y = -(A/B)x + C/B. This is the simplest application of implicit differentiation, and it prepares you for curves given in implicit form (e.g., x² + y² = 25), where the same technique yields the tangent slope at any point.

Example:  2x + 3y = 6  ⇒  2 + 3y' = 0  ⇒  y' = -2/3.
Same slope as the slope-intercept form y = -2/3 x + 2.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. PARALLEL AND PERPENDICULAR LINES IN CURVE ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The algebra of parallel and perpendicular lines becomes a set of standard calculus problem types:

  • Find where the tangent is parallel to a given line.
      Solve f'(x) = m_given.

  • Find where the tangent is perpendicular to a given line.
      Solve f'(x) = -1/m_given.

  • Find where the tangent is horizontal.
      Solve f'(x) = 0  (critical points).

  • Find where the tangent is vertical.
      Find where f' is undefined (or infinite).

Worked example:  Where is the tangent to f(x) = x² - 4x + 1 parallel to y = 2x + 5?
  f'(x) = 2x - 4.  Set 2x - 4 = 2  ⇒  x = 3.
  Point: f(3) = 9 - 12 + 1 = -2, so (3, -2).
  Tangent line:  y + 2 = 2(x - 3)  ⇒  y = 2x - 8.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTERCEPTS AS SPECIAL POINTS (CALCULUS CONTEXT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • y-intercept: set x = 0. For y = mx + b, it is (0, b).
  • x-intercept: set y = 0. For y = mx + b, it is (-b/m, 0), provided m ≠ 0.

In calculus, intercepts of tangent and normal lines are often needed:
  • The x-intercept of the tangent line is used in Newton's method:
      x₍ₙ₊₁₎ = xₙ - f(xₙ)/f'(xₙ)
    This is exactly the x-intercept of the tangent at xₙ.
  • Intercepts appear in optimization when finding where a tangent crosses an axis, and in related-rates problems where a moving point crosses an axis.

Newton's method derivation:  The tangent to f at xₙ is
  y - f(xₙ) = f'(xₙ)(x - xₙ).
Setting y = 0 and solving for x gives the next iterate x₍ₙ₊₁₎ above. The entire method is "find the x-intercept of the tangent line" a point-slope application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. HORIZONTAL AND VERTICAL LINES IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Horizontal line  y = c:   slope 0. Tangent lines at local extrema are horizontal
                            (Fermat's theorem: f'(a) = 0 at a local extremum).

  Vertical line    x = c:   slope undefined. Vertical tangents occur where f'(x) → ±∞
                            (e.g., at a cusp or where the curve turns vertically).

  Vertical lines fail the vertical-line test and are not functions of x but they are
  perfectly valid tangent/normal lines and arise whenever the derivative is infinite
  or the normal slope is zero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LINEAR MODELS IN MOTION AND APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A line y = mx + b models constant-rate processes:

  • Position with constant velocity:   s(t) = v t + s₀.
      The slope v is the velocity; the intercept s₀ is the initial position.
      This is the solution of ds/dt = v (constant).

  • Cost with constant marginal cost:  C(q) = m q + b.
      Slope m = marginal cost; intercept b = fixed cost.

  • Temperature change at constant rate, linear depreciation, proportional
    relationships, and any quantity whose rate of change is constant.

In each case, the derivative of the linear model is the constant slope, and the intercept is the initial condition. These are the first models students differentiate and integrate, and they establish the link between the algebra of lines and the calculus of rates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE FULL CALCULUS PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  For f(x) = x³ - 3x, find the tangent and normal lines at x = 2.

  Step 1 Point:
    f(2) = 8 - 6 = 2   →   point (2, 2)

  Step 2 Derivative:
    f'(x) = 3x² - 3
    f'(2) = 12 - 3 = 9

  Step 3 Tangent line (point-slope form):
    y - 2 = 9(x - 2)
    y = 9x - 16

  Step 4 Normal line (perpendicular slope):
    m_normal = -1/9
    y - 2 = -1/9 (x - 2)
    y = -x/9 + 20/9

  Step 5 Linearization at a = 2:
    L(x) = 2 + 9(x - 2)
    Approximate f(2.1) ≈ L(2.1) = 2 + 9(0.1) = 2.9
    (Actual: f(2.1) = 9.261 - 6.3 = 2.961 close for a small step.)

  Step 6 Horizontal tangent (parallel to y = 0):
    Solve f'(x) = 0:  3x² - 3 = 0  ⇒  x = ±1.
    Points: (1, -2) and (-1, 2) the critical points.

  Step 7 Tangent parallel to y = 6x + 1:
    Solve f'(x) = 6:  3x² - 3 = 6  ⇒  x² = 3  ⇒  x = ±√3.

  This single problem exercises slope, point-slope form, perpendicular slopes,
  linearization, critical points, and parallel-line conditions every calculus
  use of the line equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Slope:                    m = (y₂ - y₁)/(x₂ - x₁) = Δy/Δx
  Slope-intercept:          y = mx + b
  Point-slope:              y - y₁ = m(x - x₁)
  Standard:                 Ax + By = C          (slope = -A/B)
  Horizontal:               y = c                (m = 0)
  Vertical:                 x = c                (m undefined)
  Parallel:                 m₁ = m₂
  Perpendicular:            m₁ · m₂ = -1         (m₂ = -1/m₁)
  Derivative of line:       f(x) = mx + b  ⇒  f'(x) = m
  Average rate of change:   (f(b) - f(a))/(b - a)  the secant slope
  Tangent line:             y - f(a) = f'(a)(x - a)
  Normal line:              y - f(a) = -1/f'(a) · (x - a)
  Linearization:            L(x) = f(a) + f'(a)(x - a)
  Differential:             dy = f'(a) dx
  Newton's method:          x₍ₙ₊₁₎ = xₙ - f(xₙ)/f'(xₙ)   (x-intercept of tangent)
  Constant-rate ODE:        dy/dx = m  ⇒  y = mx + b
  Motion model:             s(t) = v t + s₀   (v = constant velocity)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A line is the graph of a constant rate of change.
  Its slope is the prototype of the derivative.

In calculus this translates into four operational truths:

  1. Slope ⇔ Derivative:
       For f(x) = mx + b, f'(x) = m everywhere.
       For a curve, f'(a) is the limit of secant slopes the instantaneous
       analogue of the line's constant slope.

  2. Point-slope form ⇔ Tangent line:
       y - f(a) = f'(a)(x - a) is the point-slope equation with m = f'(a).
       Every tangent-line problem is a point-slope problem.

  3. Perpendicular rule ⇔ Normal lines:
       m_normal = -1/f'(a). The algebra of perpendicular slopes becomes
       the geometry of normal lines.

  4. Linearization ⇔ Approximation:
       L(x) = f(a) + f'(a)(x - a) is the tangent line used as the best
       local linear model. The differential dy = f'(a) dx is its
       infinitesimal version.

The line is the simplest function in calculus, but it is not a trivial one: it is the model against which every nonlinear behaviour is compared, the tool used to approximate every differentiable curve locally, and the first solution of every constant-rate differential equation. Master the equation of a line, and the derivative, the tangent, the normal, and the linear approximation all follow from the same three forms.
  `,
  examples: [
    "Slope from (2,3) to (6,11): m = (11-3)/(6-2) = 2 a constant rate of change",
    "Linear function y = 2x + 3 ⇒ f'(x) = 2 everywhere (derivative of a line)",
    "Tangent to f(x) = x² at x = 3: point (3,9), slope f'(3) = 6 ⇒ y - 9 = 6(x - 3) ⇒ y = 6x - 9",
    "Normal to f(x) = x² at x = 3: slope -1/6 ⇒ y - 9 = -1/6(x - 3)",
    "Linearization of √x at a = 9: L(x) = 3 + (1/6)(x - 9); L(9.1) ≈ 3.0167",
    "Differential: dy = f'(a) dx a line through the origin with slope f'(a)",
    "Solve dy/dx = m: y = mx + b (slope-intercept form as an ODE solution)",
    "Initial value problem dy/dx = m, y(x₀) = y₀ ⇒ y = m(x - x₀) + y₀ (point-slope form)",
    "Implicit differentiation of Ax + By = C ⇒ dy/dx = -A/B",
    "Horizontal tangent at extrema: f'(x) = 0 (Fermat's theorem)",
    "Tangent parallel to y = 2x + 5 for f(x) = x² - 4x + 1: solve 2x - 4 = 2 ⇒ x = 3",
    "Tangent perpendicular to a line: solve f'(x) = -1/m_given",
    "Newton's method: x₍ₙ₊₁₎ = xₙ - f(xₙ)/f'(xₙ) the x-intercept of the tangent line",
    "Motion model: s(t) = v t + s₀, slope v = constant velocity, intercept s₀ = initial position",
    "Cost model: C(q) = m q + b, slope m = marginal cost, intercept b = fixed cost",
    "Parallel lines y = 2x + 1 and y = 2x - 5 have equal slopes and no intersection",
    "Perpendicular lines: m₁ · m₂ = -1 (e.g., 2 and -1/2)",
    "Horizontal line y = 5 (slope 0); vertical line x = 4 (slope undefined)",
  ],
};

export default topic;