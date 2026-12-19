// filename: number-plane-and-graphs-calculus.ts

const topic = {
  id: "number-plane-and-graphs-calculus",
  title: "The Number Plane and Graphs of Equations A Calculus Perspective",
  summary:
    "The Cartesian plane (x-axis, y-axis, origin, quadrants, ordered pairs) as the stage on which calculus is performed: ordered pairs become (x, f(x)), quadrants encode sign information used in sign charts, graphs are the visual form of functions and relations, intercepts are solutions of f(x)=0 and f(0), slope becomes the derivative, and graph shapes (lines, parabolas, V-shapes, cubics, rationals, exponentials) each carry a characteristic calculus profile of monotonicity, concavity, asymptotes, and differentiability.",
  details: `
The number plane also called the coordinate plane or Cartesian plane is the system for locating points and representing relationships visually. In Algebra, it is introduced as a graphing tool. In Calculus, it is the *stage* on which every idea is enacted: limits are taken as points approach along the plane, derivatives are slopes of tangent lines drawn in the plane, integrals are areas of regions bounded by curves in the plane, and the behaviour of a function is read from its graph. This expanded treatment traces the coordinate plane from its algebraic definition into the calculus concepts it makes possible.

  • Axes:         x-axis (horizontal), y-axis (vertical), origin (0, 0).
  • Ordered pair: (x, y) in calculus, (x, f(x)).
  • Quadrants:    sign information (+, +), (-, +), (-, -), (+, -).
  • Graph:        the set {(x, f(x))} the visual form of a function or relation.
  • Calculus:     limits, continuity, derivatives, integrals all read from graphs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE COORDINATE PLANE THE STAGE OF CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The plane is formed by two perpendicular number lines:

  x-axis:  horizontal; positive right, negative left.
  y-axis:  vertical;   positive up,   negative down.
  Origin:  (0, 0) the intersection, and the reference point for every location.

Every point is an ordered pair (x, y). In calculus, the pair is almost always written as (x, f(x)): the input and the output of a function. This is the fundamental shift from algebra to calculus the plane is no longer just a place to plot data; it is the plane on which functions live.

Why the plane matters in calculus:

  • Limits:        the limit lim (x→a) f(x) = L is read by watching the graph
                    as x approaches a from left and right.
  • Continuity:    a graph is continuous where it has no breaks, holes, or jumps.
  • Derivatives:   f'(a) is the slope of the tangent line to the graph at x = a.
  • Integrals:     ∫ from a to b f(x) dx is the signed area between the graph and
                    the x-axis from x = a to x = b.
  • Behaviour:     increasing/decreasing, concavity, extrema, asymptotes, and
                    inflection points are all read directly from the graph.

The coordinate plane is not decoration: it is the geometric representation that makes every analytic concept visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. ORDERED PAIRS AS (x, f(x)) INPUT AND OUTPUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An ordered pair (x, y) has x = horizontal position and y = vertical position. The order matters: (3, 5) ≠ (5, 3).

In calculus, the ordered pair is the coordinate of a point on a function's graph:

  (x, f(x))     input x, output f(x).

  Example:  f(x) = x + 2
    f(-2) = 0   ⇒   point (-2, 0)
    f(0)  = 2   ⇒   point (0, 2)
    f(2)  = 4   ⇒   point (2, 4)

Every point on the graph of f satisfies y = f(x). The graph is the set of all such points:

  Graph of f  =  { (x, f(x)) | x ∈ domain of f }.

This set-theoretic definition is exactly what calculus manipulates. The ordered-pair view becomes:

  • Evaluating f:       computing the y-coordinate for a given x.
  • Solving f(x) = 0:   finding points where the graph meets the x-axis.
  • Evaluating f'(a):   the slope of the tangent line at the point (a, f(a)).
  • The vertical line test: a graph is a function iff no vertical line meets it twice.

Ordered pairs are the atoms of the graph; the graph is the molecule; calculus studies the molecule's motion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE FOUR QUADRANTS SIGN INFORMATION FOR SIGN CHARTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The axes divide the plane into four quadrants, numbered counterclockwise from upper-right:

  Quadrant I:    (+, +)      x > 0, y > 0
  Quadrant II:   (-, +)      x < 0, y > 0
  Quadrant III:  (-, -)      x < 0, y < 0
  Quadrant IV:   (+, -)      x > 0, y < 0

  (Points on the axes are in no quadrant.)

Calculus relevance quadrants encode signs:

  • A point in QI or QII has y > 0, so the graph is *above* the x-axis.
    A point in QIII or QIV has y < 0, so the graph is *below* the x-axis.

  • A point in QI or QIV has x > 0. In sign-chart analysis, this corresponds
    to a region to the right of the y-axis.

  • The sign of f'(x) (positive = increasing, negative = decreasing) and the
    sign of f''(x) (positive = concave up, negative = concave down) are quadrant
    questions in disguise: is the slope rising into QI/II or falling into QIII/IV?

  • Trigonometric functions on the unit circle sine, cosine, tangent have
    signs that depend on the quadrant. The "All Students Take Calculus" mnemonic
    is exactly a quadrant sign chart. In calculus, these sign patterns are used
    to solve trigonometric equations and to compute derivatives of inverse
    trigonometric functions.

Sign charts the calculus tool built on quadrants:

  To solve f(x) > 0, f'(x) > 0, f''(x) > 0, or any inequality involving f,
  mark the zeros of f on the number line and determine the sign in each
  interval. The sign of each interval is the "quadrant" information from
  the graph, reduced to one dimension.

The quadrant system is therefore the training ground for the sign analysis that runs through all of calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PLOTTING POINTS THE FIRST STEP IN GRAPHING A FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To plot (-2, 3): start at the origin, move 2 left (x = -2), then 3 up (y = 3). The point lies in QII.

In calculus, plotting points is the first step in building the graph of a function especially when learning to recognise the relationship between the equation and its shape.

  Example:  plot points of f(x) = x²:
    (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4).
  Connecting them reveals the parabola.

Plotting a handful of points is the geometric origin of every graph. In calculus, the plotting of *specific* points (the intercepts, the extrema, the inflection points) is the technique of curve sketching using derivatives to identify exactly *which* points matter.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHAT IS A GRAPH? THE SET OF ALL SOLUTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A graph is the visual representation of all ordered pairs that satisfy an equation.

  For y = x + 2, the points (-2, 0), (-1, 1), (0, 2), (1, 3), (2, 4) all satisfy
  the equation and lie on the graph. The graph is the collection of *all* such
  points a line.

Calculus restatement:

  The graph of f is the set { (x, f(x)) | x ∈ domain of f }.

Three consequences that matter in calculus:

  (i)  **The graph encodes all values of f.** Every property of f value,
       sign, magnitude is readable from the graph.

  (ii) **The graph is the object on which limits are taken.** "As x approaches a"
       means "as we move along the x-axis toward a," and the graph tells us what
       f(x) does.

  (iii) **The graph makes the derivative visible.** The slope of the tangent
       line invisible in the algebra becomes a geometric fact.

  The equation and the graph are two languages for the same mathematical object.
  Calculus speaks both, and translates between them constantly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. LINES CONSTANT RATE OF CHANGE, THE PROTOTYPE OF THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A linear equation y = mx + b has:

  m = slope       how steep the line is; the constant rate of change.
  b = y-intercept where the line crosses the y-axis (at x = 0).

Slope formula:

  m = (y₂ - y₁)/(x₂ - x₁)   "rise over run."

Types of slope:

  Positive:   line rises left to right        (as x ↑, y ↑)
  Negative:   line falls left to right        (as x ↑, y ↓)
  Zero:       horizontal line  y = c          (constant)
  Undefined:  vertical line    x = c          (no horizontal change)

Calculus significance:

  For a linear function f(x) = mx + b, the derivative is the constant slope:

    f'(x) = m,   for all x.

  This is the simplest possible rate of change, and it is the reference against
  which all nonlinear rates are measured. A curve's derivative at a point is
  the slope of the tangent line there the slope of the line that best matches
  the curve at that point.

The tangent line to a curve at x = a is:

  y - f(a) = f'(a)(x - a).

When f is linear, the tangent line coincides with the line itself (the derivative is constant). When f is nonlinear, the tangent line is the best linear approximation at that point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INTERCEPTS SOLUTIONS OF f(x) = 0 AND f(0)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Intercepts are the points where a graph crosses the axes:

  x-intercept:  where y = 0.  Found by solving f(x) = 0.
  y-intercept:  where x = 0.  Found by computing f(0).

  Example:  f(x) = x - 3
    x-intercept:  solve x - 3 = 0  ⇒  x = 3  ⇒  (3, 0)
    y-intercept:  f(0) = 0 - 3 = -3  ⇒  (0, -3)

Calculus significance:

  • **Roots and sign changes.**  An x-intercept is a root of f. The sign of f
    changes at an x-intercept (unless the root has even multiplicity, in which
    case the graph touches but does not cross). Sign analysis around intercepts
    is the basis of solving inequalities and identifying intervals where f > 0
    or f < 0.

  • **Intercepts of derivative functions.**  The x-intercepts of f' are critical
    points of f where the tangent is horizontal. The x-intercepts of f'' are
    inflection candidates where concavity may change.

  • **Initial conditions.**  The y-intercept f(0) is the value of the function
    at the origin the starting value in many applications (initial position,
    initial cost, initial population).

  • **Intercepts of tangent and normal lines.**  In Newton's method, the next
    approximation is the x-intercept of the tangent line. In related rates,
    intercepts of tangent lines encode geometric constraints.

Intercepts are not just plotting aids they are the points where the graph answers the fundamental calculus question "where is the function zero?"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. COMMON GRAPH SHAPES AND THEIR CALCULUS PROFILES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each equation type has a characteristic graph shape, and each shape has a characteristic calculus profile:

  LINEAR:        y = mx + b
    Graph:       straight line
    f'(x) = m   (constant)
    f''(x) = 0  (no concavity)
    No extrema (unless m = 0, then every point is a flat maximum/minimum).

  QUADRATIC:     y = ax² + bx + c
    Graph:       parabola (U-shaped if a > 0, ∩-shaped if a < 0)
    f'(x) = 2ax + b  (linear, one zero)
    f''(x) = 2a     (constant; concave up if a > 0, down if a < 0)
    One vertex:  local min (a > 0) or local max (a < 0) at x = -b/(2a).

  ABSOLUTE VALUE: y = |x|
    Graph:       V-shape, corner at the origin
    f'(x) = 1 for x > 0, -1 for x < 0, undefined at x = 0
    Continuous everywhere, NOT differentiable at 0 the classic counterexample.

  CUBIC:         y = x³
    Graph:       S-shape through the origin
    f'(x) = 3x²   (always ≥ 0; zero only at x = 0)
    f''(x) = 6x   (changes sign at x = 0 inflection point)
    Increasing everywhere; horizontal tangent at x = 0 (not a local extremum).

  RATIONAL:      y = 1/x
    Graph:       two branches with vertical and horizontal asymptotes
    f'(x) = -1/x² (always negative decreasing on each branch)
    Undefined at x = 0; vertical asymptote there. No global extremum.

  EXPONENTIAL:   y = eˣ  (or 2ˣ)
    Graph:       rapid growth, always positive
    f'(x) = eˣ   (the derivative is the function itself)
    f''(x) = eˣ  (concave up everywhere; no extrema)
    Self-similar the source of the differential equation y' = y.

  LOGARITHMIC:   y = ln x
    Graph:       defined only for x > 0; vertical asymptote at x = 0
    f'(x) = 1/x  (positive increasing; f' → ∞ as x → 0⁺)
    f''(x) = -1/x² (always negative concave down everywhere)
    Inverse of the exponential.

Recognising the shape from the equation allows you to anticipate the behaviour *before* differentiating. In calculus, the shape is the visual summary of f, f', and f''.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. GRAPHING BY TABLE OF VALUES AND ITS CALCULUS UPGRADE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The algebraic method:

  Choose x-values, compute f(x), plot points, connect.

  Example:  f(x) = x²
    x:       -2   -1    0    1    2
    f(x):     4    1    0    1    4
  Plotting these reveals the U-shape.

The calculus upgrade **curve sketching**:

  Rather than choosing arbitrary points, use derivatives to find the *important* ones:

  1. **Domain**         where is f defined?
  2. **Intercepts**     solve f(x) = 0 and compute f(0).
  3. **Asymptotes**     where does f blow up or level off?
  4. **f'(x) = 0**      critical points (horizontal tangents).
  5. **Sign of f'**     intervals of increase/decrease.
  6. **f'(x) undefined* corners, cusps, vertical tangents.
  7. **f''(x) = 0**     inflection candidates.
  8. **Sign of f''**    concavity intervals.
  9. **Behaviour at endpoints** one-sided limits at domain boundaries.
  10. **Plot and connect** plot the found points, connect with the correct shapes.

This is the *full* method of curve sketching in calculus. The algebraic table of values is the entry point; the derivative-based method is the destination. Both serve the same goal: producing an accurate graph from an equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WHY GRAPHS ARE ESSENTIAL IN CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every major calculus concept has a graph-theoretic reading:

  Increasing:       the graph moves upward as x increases  ⇔  f'(x) > 0.
  Decreasing:       the graph moves downward               ⇔  f'(x) < 0.
  Maximum:          the highest point in a region          ⇔  f'(c) = 0, f' changes + to -.
  Minimum:          the lowest point in a region           ⇔  f'(c) = 0, f' changes - to +.
  Concave up:       the graph holds water                  ⇔  f''(x) > 0.
  Concave down:     the graph spills water                 ⇔  f''(x) < 0.
  Inflection point: the graph changes concavity           ⇔  f'' changes sign.
  Limit:            what height does the graph approach?   ⇔  lim (x→a) f(x) = L.
  Continuity:       the graph has no breaks                ⇔  lim (x→a) f(x) = f(a).
  Derivative:       the slope of the tangent line          ⇔  f'(a) = the slope.
  Integral:         the signed area under the graph        ⇔  ∫ from a to b f(x) dx.

Without graphs, calculus is a collection of algebraic rules. With graphs, it becomes a geometric understanding of how functions behave. The graph is not a *representation* of the calculus it is the calculus itself, made visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE COORDINATE PLANE AND MULTIVARIABLE CALCULUS (PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The coordinate plane extends naturally to higher dimensions:

  • ℝ²   2D plane (this topic):  points (x, y), functions y = f(x).
  • ℝ³   3D space:  points (x, y, z), surfaces z = f(x, y).
  • ℝⁿ   n-dimensional space:  points (x₁, x₂, ..., xₙ).

In multivariable calculus:

  • A function f: ℝ² → ℝ is a surface a "graph" in 3D.
  • Its partial derivatives f_x and f_y measure slopes in the x- and y-directions.
  • The gradient ∇f = (f_x, f_y) is a vector in the plane, pointing uphill.
  • Level curves f(x, y) = c are the 2D analogue of contours; they are what you
    would see if you sliced the surface horizontally.
  • Double integrals compute volumes under the surface, just as single integrals
    compute areas under a curve.

The 2D plane is where the geometric intuition is built. Extending to 3D is not a new subject it is the same calculus applied to a richer plane.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. REAL-LIFE APPLICATIONS GRAPHS AS MODELS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Graphs model real quantities by plotting (input, output) pairs:

  Position vs. time:     s(t) graph shows how position changes; slope = velocity.
  Velocity vs. time:     v(t) graph shows how velocity changes; slope = acceleration.
  Cost vs. quantity:     C(q) graph shows how cost rises; slope = marginal cost.
  Population vs. time:   P(t) slope = growth rate.
  Temperature vs. time:  T(t) slope = rate of temperature change.
  Revenue vs. quantity:  R(q) slope = marginal revenue; maximised where R'(q) = 0.

In each case:

  • The **function** is the graph the relationship between two quantities.
  • The **derivative** is the slope the instantaneous rate of change.
  • The **integral** is the area under the graph the accumulated total.

This trio graph, slope, area is the visual language of applied calculus. Every real-world model is a curve on the coordinate plane, and the calculus extracts rates and totals from it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FULL WORKED EXAMPLE FROM EQUATION TO CALCULUS PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  Analyze f(x) = x³ - 3x completely.

  Step 1 Domain:        All real numbers.
  Step 2 Intercepts:
             y-intercept: f(0) = 0  ⇒  (0, 0).
             x-intercepts: x³ - 3x = 0  ⇒  x(x² - 3) = 0  ⇒  x = 0, ±√3.
             Points: (0, 0), (√3, 0), (-√3, 0).
  Step 3 Derivative:
             f'(x) = 3x² - 3 = 3(x - 1)(x + 1).
  Step 4 Critical points:
             f'(x) = 0  ⇒  x = ±1.
             Points: (1, -2) and (-1, 2).
  Step 5 Sign of f':
             x < -1:      f'(x) > 0  (increasing).
             -1 < x < 1:  f'(x) < 0  (decreasing).
             x > 1:       f'(x) > 0  (increasing).
  Step 6 Classification:
             x = -1: f' changes + to -  ⇒  local maximum (-1, 2).
             x = 1:  f' changes - to +  ⇒  local minimum (1, -2).
  Step 7 Second derivative:
             f''(x) = 6x.
  Step 8 Inflection candidate:
             f''(x) = 0  ⇒  x = 0.
             f''(x) > 0 for x > 0  (concave up).
             f''(x) < 0 for x < 0  (concave down).
             So x = 0 is an inflection point (0, 0).
  Step 9 Behaviour at infinity:
             As x → ∞,  f(x) → ∞.
             As x → -∞, f(x) → -∞.
  Step 10 Sketch:
             Plot the intercepts (0, 0), (±√3, 0), the local max (-1, 2)
             and local min (1, -2), the inflection (0, 0). Connect smoothly
             following the sign of f' and f''.

This single example uses:
  • The coordinate plane to locate and plot points.
  • The graph to identify extrema and inflection points.
  • Derivatives to find and classify critical points.
  • Sign charts (quadrant logic) to determine monotonicity and concavity.
  • The complete curve-sketching method.

The number plane is not just where the graph is drawn it is where every calculus operation finds its geometric meaning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE PLANE
  x-axis:           horizontal; positive right, negative left
  y-axis:           vertical;   positive up, negative down
  Origin:           (0, 0)
  Ordered pair:     (x, y) in calculus, (x, f(x))
  Graph of f:       { (x, f(x)) | x ∈ domain of f }

  QUADRANTS
  QI:  (+, +)       QII:  (-, +)       QIII: (-, -)       QIV: (+, -)
  Sign charts use the same sign logic in one dimension.

  INTERCEPTS
  x-intercept:      solve f(x) = 0;  point (root, 0)
  y-intercept:      compute f(0);    point (0, f(0))

  SLOPE AND DERIVATIVE
  Slope:            m = (y₂ - y₁)/(x₂ - x₁) = Δy/Δx
  Line:             y = mx + b,  f'(x) = m (constant)
  Tangent line:     y - f(a) = f'(a)(x - a)

  GRAPH SHAPES AND CALCULUS PROFILES
  Linear:           y = mx + b,     f' = m,         f'' = 0
  Quadratic:        y = ax² + bx + c, f' = 2ax + b, f'' = 2a
  Absolute value:   y = |x|,         continuous, not differentiable at 0
  Cubic:            y = x³,          f' = 3x²,       f'' = 6x
  Rational:         y = 1/x,         f' = -1/x²,     asymptote at 0
  Exponential:      y = eˣ,          f' = eˣ,        f'' = eˣ
  Logarithmic:      y = ln x,        f' = 1/x,       f'' = -1/x²

  CALCULUS READING OF THE GRAPH
  Increasing:       f'(x) > 0
  Decreasing:       f'(x) < 0
  Local maximum:    f'(c) = 0, f' changes + to -
  Local minimum:    f'(c) = 0, f' changes - to +
  Concave up:       f''(x) > 0
  Concave down:     f''(x) < 0
  Inflection:       f'' changes sign
  Limit:            lim (x→a) f(x) = height the graph approaches
  Continuity:       lim (x→a) f(x) = f(a) no break, hole, or jump
  Derivative:       slope of the tangent line at x = a
  Integral:         signed area under the graph from a to b

  CURVE-SKETCHING CHECKLIST
  1. Domain          2. Intercepts       3. Asymptotes
  4. f'(x) = 0       5. Sign of f'       6. f' undefined
  7. f''(x) = 0      8. Sign of f''      9. Endpoint behaviour
  10. Plot and connect.

  EXTENSION TO HIGHER DIMENSIONS
  ℝ²:   points (x, y);    f(x, y) is a surface in ℝ³
  ∇f:   (f_x, f_y) gradient in the plane
  Level curves:   f(x, y) = c 2D contours of the 3D surface

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  An equation describes a relationship; a graph makes that relationship visible.
  In calculus, the graph is the object on which every operation has geometric meaning.

The five operational truths:

  1. The plane is the stage.
       Points are (x, f(x)); the graph is the set of all such points. Every limit,
       derivative, and integral is defined and understood on this plane.

  2. Quadrants encode signs.
       The sign of f (above/below x-axis), f' (rising/falling), and f''
       (concave up/down) are quadrant-level information. Sign charts are the
       one-dimensional reduction of quadrant logic.

  3. Intercepts are the solutions.
       f(x) = 0 finds x-intercepts; f(0) finds the y-intercept. The roots of
       f' are critical points; the roots of f'' are inflection candidates.

  4. Slope is the derivative.
       The slope m = Δy/Δx is the constant derivative of a line. For a curve,
       the derivative at a point is the limit of secant slopes the slope of
       the tangent line. The tangent line y - f(a) = f'(a)(x - a) is the best
       linear approximation of f near a.

  5. Shape is the calculus profile.
       Each equation type line, parabola, V-shape, cubic, rational, exponential,
       logarithmic has a characteristic f' and f'' behaviour. Recognising the
       shape means anticipating the calculus without computing it.

Master the coordinate plane and the graph of an equation, and the calculus
becomes visual: limits are approached along the plane, derivatives are slopes
drawn in the plane, integrals are areas under curves in the plane, and the
behaviour of a function is read from its shape. The plane is not just a picture it is the geometry that makes the analysis meaningful.
  `,
  examples: [
    "Plot (4, 2): move 4 right, 2 up; point lies in Quadrant I",
    "Ordered pair (3, 5) ≠ (5, 3); in calculus, (x, f(x)) is the graph coordinate",
    "Quadrants: QI (+,+), QII (-,+), QIII (-,-), QIV (+,-) sign information for sign charts",
    "Graph of y = x + 2: points (-2,0), (-1,1), (0,2), (1,3), (2,4) a line with slope 1 and y-intercept 2",
    "Linear f(x) = mx + b ⇒ f'(x) = m (constant derivative = constant rate of change)",
    "x-intercept: solve f(x) = 0; for f(x) = x - 3 ⇒ (3, 0)",
    "y-intercept: compute f(0); for f(x) = x - 3 ⇒ (0, -3)",
    "Quadratic f(x) = ax² + bx + c ⇒ f'(x) = 2ax + b, f''(x) = 2a; vertex at x = -b/(2a)",
    "Absolute value f(x) = |x|: continuous everywhere, f' = 1 for x > 0, -1 for x < 0, undefined at 0",
    "Cubic f(x) = x³ ⇒ f'(x) = 3x², f''(x) = 6x; increasing everywhere; inflection at (0, 0)",
    "Rational f(x) = 1/x ⇒ f'(x) = -1/x²; asymptote at x = 0; decreasing on each branch",
    "Exponential f(x) = eˣ ⇒ f'(x) = eˣ (derivative equals function); concave up everywhere",
    "Logarithmic f(x) = ln x ⇒ f'(x) = 1/x, f''(x) = -1/x²; defined only for x > 0",
    "Tangent line to a curve at x = a: y - f(a) = f'(a)(x - a)",
    "Increasing ⇔ f' > 0 (graph rises); decreasing ⇔ f' < 0 (graph falls)",
    "Local max: f'(c) = 0 and f' changes + to -; local min: f'(c) = 0 and f' changes - to +",
    "Concave up ⇔ f'' > 0; concave down ⇔ f'' < 0; inflection ⇔ f'' changes sign",
    "Limit: lim(x→a) f(x) = L is the height the graph approaches as x approaches a",
    "Continuity: lim(x→a) f(x) = f(a) no break, hole, or jump in the graph",
    "Integral: ∫ from a to b f(x) dx is the signed area between the graph and the x-axis",
    "Curve sketching for f(x) = x³ - 3x: intercepts (0,0), (±√3,0); critical points (±1); local max (-1,2), local min (1,-2); inflection (0,0); increasing on (-∞,-1) ∪ (1,∞), decreasing on (-1,1)",
    "Newton's method uses the x-intercept of the tangent line: xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ)",
    "Motion graphs: s(t) position, slope = v(t) velocity; v(t), slope = a(t) acceleration; ∫v dt = displacement",
    "Real-world slope interpretation: marginal cost = C'(q); marginal revenue = R'(q)",
    "Multivariable preview: ℝ², ℝ³, function f(x,y) is a surface; gradient ∇f = (f_x, f_y) points uphill; level curves f(x,y) = c are 2D contours",
    "The plane is the stage: limits approached, derivatives drawn as slopes, integrals read as areas all in the coordinate plane",
  ],
};

export default topic;