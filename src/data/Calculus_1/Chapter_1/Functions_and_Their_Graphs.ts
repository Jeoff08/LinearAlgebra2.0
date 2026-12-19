// filename: functions-and-their-graphs-calculus.ts

const topic = {
  id: "functions-and-their-graphs-calculus",
  title: "Functions and Their Graphs A Calculus Perspective",
  summary:
    "A function assigns exactly one output to each input; its graph visualises that relationship. In calculus, functions become the objects of study: domain governs where limits and derivatives exist, graph features encode derivative information (increasing/decreasing, extrema, concavity), the Vertical and Horizontal Line Tests govern inverses, and transformations preview the chain rule.",
  details: `
A function is one of the most important concepts in mathematics, and in Calculus it is the central object of study. In Algebra, a function is a rule assigning exactly one output to each input. In Calculus, we ask deeper questions: What value does the function approach (limits)? Is it unbroken (continuity)? How fast is it changing (derivatives)? What is accumulated under its graph (integrals)? The graph of a function is the visual language in which all of these questions are answered. This expanded treatment traces the algebra of functions into the calculus concepts that depend on them.

  • Function:  every input has exactly one output.
  • Graph:     the set of all points (x, f(x)).
  • Calculus:  limits, continuity, derivatives, and integrals are all properties
               of functions, read from their graphs and equations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A FUNCTION (AND WHY CALCULUS CARES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function assigns to each input exactly one output. Write f(x) for the output of f at input x.

  Machine view:   x  →  [rule f]  →  f(x)
  Example:        f(x) = x + 5   ⇒   f(1) = 6,  f(2) = 7,  f(3) = 8

The defining rule one input, exactly one output is what makes a function *analysable* in calculus. Every calculus operation presupposes it:

  • A limit lim (x→a) f(x) = L requires a unique value near a for the expression to have a well-defined target.
  • A derivative f'(a) requires a unique output f(a) to compute f(a + h) - f(a).
  • An integral ∫ f(x) dx requires a unique y-value at each x so the "height" of the region is well-defined.

If a relationship gave two outputs for one input (e.g., x = 2 → y = 3 and y = 5), none of these operations would be defined. The single-output rule is the entry ticket to calculus.

  Not a function:  x = 2 → y = 3  AND  x = 2 → y = 5
  Reason:          the same input has two different outputs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FUNCTION NOTATION AND EVALUATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Function notation f(x) names the function f and its input x. It is not multiplication.

  Example:  f(x) = 3x + 2
    f(4) = 3(4) + 2 = 14

In calculus, the same notation appears inside the difference quotient, where the input is an expression rather than a number:

  f(x + h)   substitute (x + h) for every x.

  For f(x) = 3x + 2:
    f(x + h) = 3(x + h) + 2 = 3x + 3h + 2
    f(x + h) - f(x) = 3h
    [f(x + h) - f(x)] / h = 3
    f'(x) = lim (h→0) 3 = 3

This computation is impossible without correct substitution into f(x + h). Function notation is the grammar of the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DOMAIN AND RANGE THE SETS THAT DEFINE CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain is the set of valid inputs; the range is the set of resulting outputs.

  Example:  f(x) = x + 3
    Domain: (-∞, ∞)     Range: (-∞, ∞)

  Example:  f(x) = √x
    Domain: [0, ∞)      (square root of a negative is not real)
    Range:  [0, ∞)      (square roots are non-negative)

Calculus relevance:

  • Limits are only defined at points in the domain's closure you cannot
    approach a point where the function never exists.

  • Derivatives require the function to be defined on a neighbourhood of the
    point. The domain of f' is a subset of the domain of f.

  • Integrals are taken over intervals contained in the domain. The area under
    f(x) = √x from 0 to 4 is defined; the area from -1 to 4 is not (without
    extending to the complex numbers).

  • Optimization searches for extrema *within* the domain. A critical point
    outside the domain is irrelevant.

Knowing the domain is therefore a prerequisite to asking any calculus question at all.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. FUNCTIONS AS ORDERED PAIRS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function can be given as a set of ordered pairs (x, y):

  Function:      {(1, 3), (2, 5), (3, 7)}      each input appears once
  Not a function: {(1, 3), (1, 5), (2, 7)}     input 1 has two outputs

The criterion no two pairs share the same first coordinate is the discrete version of the Vertical Line Test. In calculus, discrete data is often interpolated into a smooth function before differentiating or integrating; the function criterion ensures the interpolation is well-defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. FUNCTIONS AND GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of f is the set of all points (x, f(x)). Plotting points from a table gives a visual picture of the function:

  f(x) = x + 1:

    x    |  -2  |  -1  |   0  |   1  |   2
    f(x) |  -1  |   0  |   1  |   2  |   3

  Points: (-2, -1), (-1, 0), (0, 1), (1, 2), (2, 3)
  Connecting them yields a straight line.

In calculus, the graph is not just a picture it is the object from which we read:

  • Limits:        does the graph approach a single height near a?
  • Continuity:    are there breaks, holes, or jumps?
  • Derivatives:   what is the slope of the tangent line at each point?
  • Integrals:     what is the signed area between the graph and the x-axis?

Graphs make abstract relationships visible and let us reason geometrically about analytic questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE VERTICAL LINE TEST AND THE HORIZONTAL LINE TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vertical Line Test (function test):
  A graph is the graph of a function if and only if no vertical line intersects it more than once.

  y = x²   passes:  every vertical line meets the parabola exactly once.
  x² + y² = 25   fails:  the vertical line x = 0 meets the circle at (0, 5) and (0, -5).

Horizontal Line Test (inverse-function test the calculus companion):
  A function is one-to-one (and therefore has an inverse function) if and only if no horizontal line intersects its graph more than once.

  f(x) = x³   passes:  strictly increasing, so it has an inverse f⁻¹(x) = ∛x.
  f(x) = x²   fails:  y = 1 meets the graph at x = 1 and x = -1; x² has no inverse on all of ℝ.

The Horizontal Line Test matters in calculus because inverse-function differentiation uses (f⁻¹)'(x) = 1 / f'( f⁻¹(x) ), which requires f⁻¹ to exist. It also tells you when a function is invertible on its domain a prerequisite for the inverse trigonometric functions (arcsin, arccos, etc.) studied in calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. COMMON FUNCTIONS AND THEIR CALCULUS BEHAVIOUR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each basic function type has a characteristic graph and a characteristic calculus profile:

  Linear:        f(x) = mx + b
    Constant derivative f'(x) = m. Simplest rate of change.

  Quadratic:     f(x) = x²
    f'(x) = 2x, zero at the vertex. The V-shaped derivative changes sign the graph has a minimum.

  Cubic:         f(x) = x³
    f'(x) = 3x², zero at x = 0 but never negative. The graph is increasing everywhere,
    with an inflection point at the origin (f'' changes sign).

  Absolute value: f(x) = |x|
    Continuous everywhere, not differentiable at 0. A corner the classic non-differentiable point.

  Square root:   f(x) = √x
    Domain [0, ∞). Derivative f'(x) = 1/(2√x) → ∞ as x → 0⁺, so the graph has a
    vertical tangent at the origin.

  Rational:      f(x) = 1/x
    Undefined at x = 0. Vertical asymptote. Derivative f'(x) = -1/x² is always negative
    decreasing on each branch. The graph is disconnected; calculus must be done piecewise.

  Exponential:   f(x) = 2ˣ
    f'(x) = ln(2) · 2ˣ proportional to the function itself. This self-similarity is why
    exponentials model growth and decay.

  Logarithmic:   f(x) = ln x
    Domain (0, ∞). f'(x) = 1/x steep near 0, flat for large x. The inverse of the exponential.

Recognising the type tells you in advance whether the graph will have corners, asymptotes, or vertical tangents and where calculus will be straightforward or delicate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. GRAPH FEATURES AS DERIVATIVE INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every qualitative feature of a graph has an analytic counterpart in the derivatives:

  Increasing (rising left to right)     ⇔   f'(x) > 0 on that interval
  Decreasing (falling left to right)    ⇔   f'(x) < 0 on that interval
  Local maximum                         ⇔   f'(c) = 0 and f' changes + to -
  Local minimum                         ⇔   f'(c) = 0 and f' changes - to +
  Concave up (holds water)              ⇔   f''(x) > 0
  Concave down (spills water)           ⇔   f''(x) < 0
  Inflection point                      ⇔   f'' changes sign
  x-intercept (where y = 0)             ⇔   f(x) = 0
  y-intercept (where x = 0)             ⇔   f(0)
  Even function: f(-x) = f(x)            ⇔   symmetric about the y-axis
  Odd function:  f(-x) = -f(x)           ⇔   symmetric about the origin

Example f(x) = x²:
  f'(x) = 2x:  negative for x < 0 (decreasing), positive for x > 0 (increasing)
  f''(x) = 2 > 0 everywhere (concave up)
  Minimum at (0, 0), where f'(0) = 0
  Even: f(-x) = (-x)² = x² = f(x) symmetric about the y-axis

The graph is not just an illustration; it is a compact encoding of f, f', and f''.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. TRANSFORMATIONS OF FUNCTIONS (CHAIN-RULE PREVIEW)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Transformations of the parent graph y = f(x) are not merely visual each corresponds to an algebraic change inside or outside the function, and calculus distinguishes the two:

  f(x) + k        vertical shift up by k           derivative unchanged: f'(x)
  f(x - h)        horizontal shift right by h      derivative unchanged: f'(x - h)
  -f(x)           reflection across x-axis          derivative: -f'(x)
  f(-x)           reflection across y-axis          derivative: -f'( -x)
  a·f(x)          vertical stretch by a            derivative: a·f'(x)
  f(ax)           horizontal compression by a      derivative: a·f'(ax)

Example f(x) = x²:

  x² + 3       shifts up 3;        derivative stays 2x
  (x - 2)²     shifts right 2;     derivative becomes 2(x - 2)
  -x²          reflects down;      derivative becomes -2x
  2x²          vertical stretch;   derivative becomes 4x
  (2x)² = 4x²  horizontal compress; derivative becomes 8x

The cases where the input is transformed (f(x - h), f(ax)) are exactly the cases where the chain rule is required. Transformations are the visual preview of composition and differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. FUNCTIONS IN CALCULUS THE FOUR PILLARS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All of single-variable calculus is built on the four operations applied to functions:

  1. Limits:
       lim (x→a) f(x) = L
     The value the function approaches. Found by examining the graph near a,
     or by algebraic manipulation. Underlies every other concept.

  2. Continuity:
       lim (x→a) f(x) = f(a)
     The graph has no breaks, holes, or jumps. Continuous functions are the ones
     to which the Intermediate Value Theorem and Extreme Value Theorem apply.

  3. Derivatives:
       f'(x) = lim (h→0) [f(x + h) - f(x)] / h
     Instantaneous rate of change. Slope of the tangent line. Determines
     increasing/decreasing intervals, extrema, and concavity.

  4. Integrals:
       ∫ from a to b f(x) dx
     Accumulated signed area. Reverses differentiation (Fundamental Theorem of
     Calculus). Computes total change, total distance, area, and volume.

  Example f(x) = x²:
    Limit:        lim (x→3) x² = 9
    Continuity:   x² is continuous everywhere (it is a polynomial)
    Derivative:   f'(x) = 2x, so f'(3) = 6 (instantaneous rate of change at x = 3)
    Integral:     ∫ from 0 to 3 x² dx = [x³/3] from 0 to 3 = 9 (area under the parabola)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. EXTREMA AND OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of a function reveals its high and low points; calculus finds them exactly.

  Critical point:   a point where f'(c) = 0 or f'(c) is undefined.
  Local maximum:    f'(c) = 0 and f' changes from + to - at c.
  Local minimum:    f'(c) = 0 and f' changes from - to + at c.

Worked example f(x) = x² - 4x + 1:
  f'(x) = 2x - 4, set 2x - 4 = 0 ⇒ x = 2.
  f''(x) = 2 > 0, so x = 2 is a local minimum.
  Value: f(2) = 4 - 8 + 1 = -3.  Minimum at (2, -3).

The entire process find f', solve f' = 0, classify with f'' is driven by reading the graph and applying derivatives. Optimization problems in physics, economics, and engineering all reduce to this procedure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. PIECEWISE FUNCTIONS AND DIFFERENTIABILITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Many real functions are defined by different rules on different intervals piecewise functions. The graph may be connected or have jumps. Calculus must treat each piece separately and check what happens at the joins.

  Example f(x) = |x| = { x, if x ≥ 0 ; -x, if x < 0 }
    Continuous at 0:   lim (x→0⁺) = 0 = lim (x→0⁻) = 0 = f(0)
    Not differentiable at 0:   f'(0⁺) = 1, f'(0⁻) = -1
    The graph has a corner the derivative does not exist there.

  Example f(x) = { x², if x < 1 ; 2x - 1, if x ≥ 1 }
    At x = 1:   f(1⁻) = 1 = f(1⁺), so f is continuous.
    f'(x) = { 2x, if x < 1 ; 2, if x > 1 }
    f'(1⁻) = 2 = f'(1⁺), so f is differentiable at x = 1.

Piecewise analysis checking continuity and differentiability at the joins is where the algebra of functions and the calculus of limits and derivatives meet most concretely. Absolute value is the canonical piecewise function and the canonical non-differentiable point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. REAL-LIFE APPLICATIONS (RATES AND ACCUMULATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Functions model how one quantity depends on another; calculus extracts the rate and the total from that model.

  Distance and time:     d = f(t)
    Velocity:            v(t) = d'(t)     instantaneous rate of change of distance
    Acceleration:        a(t) = v'(t) = d''(t)
    Total distance:      ∫ v(t) dt over an interval

  Population:            P = f(t)
    Growth rate:         P'(t)            how fast the population is changing
    Accumulated change:  ∫ P'(t) dt = P(b) - P(a)  (FTC)

  Cost:                  C = f(x)
    Marginal cost:       C'(x)            cost of producing one more unit
    Total cost over q:   C(q)             the function value itself

  Temperature:           T = f(t)
    Rate of change:      T'(t)            warming or cooling per unit time

  Force and motion:      F = f(a)  (force as a function of acceleration)
    Work:                ∫ F(x) dx over a displacement

In every case, the function describes the relationship, the derivative gives the instantaneous rate, and the integral gives the accumulated total. This trio function, derivative, integral is the essence of calculus applied to real phenomena.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Function:               one output per input; f(x)
  Graph:                  all points (x, f(x))
  Domain:                 valid inputs
  Range:                  possible outputs
  Vertical Line Test:     a graph is a function ⇔ no vertical line meets it twice
  Horizontal Line Test:   a function is one-to-one ⇔ no horizontal line meets it twice
  Ordered pairs:          each first coordinate appears exactly once
  Linear:                 f(x) = mx + b,  f'(x) = m
  Quadratic:              f(x) = x²,     f'(x) = 2x
  Cubic:                  f(x) = x³,     f'(x) = 3x²
  Absolute value:         f(x) = |x|,    not differentiable at x = 0
  Square root:            f(x) = √x,     f'(x) = 1/(2√x), vertical tangent at 0
  Rational:               f(x) = 1/x,    asymptote at x = 0, f'(x) = -1/x²
  Exponential:            f(x) = 2ˣ,     f'(x) = ln(2)·2ˣ
  Logarithmic:            f(x) = ln x,   f'(x) = 1/x
  Increasing:             f'(x) > 0
  Decreasing:             f'(x) < 0
  Local maximum:          f'(c) = 0, f' changes + to -
  Local minimum:          f'(c) = 0, f' changes - to +
  Concave up:             f''(x) > 0
  Concave down:           f''(x) < 0
  Inflection point:       f'' changes sign
  Even:                   f(-x) = f(x)        (y-axis symmetry)
  Odd:                    f(-x) = -f(x)       (origin symmetry)
  Transformations:        f(x) + k, f(x - h), a·f(x), f(ax), -f(x), f(-x)
  Difference quotient:    [f(x + h) - f(x)] / h
  Derivative:             f'(x) = lim (h→0) [f(x + h) - f(x)] / h
  Continuity:             lim (x→a) f(x) = f(a)
  Limit:                  lim (x→a) f(x) = L
  Integral:               ∫ f(x) dx  (indefinite);  ∫ from a to b f(x) dx  (definite)
  FTC:                    ∫ from a to b f'(x) dx = f(b) - f(a)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  A function assigns exactly one output to each input.
  Its graph is the picture of that assignment.
  Calculus is the study of how functions change and accumulate.

The four operational truths of this topic:

  1. The single-output rule is the entry ticket to calculus.
       Limits, derivatives, and integrals all presuppose a well-defined f(x).
       Without it, no analytic question is meaningful.

  2. The domain is the stage.
       Limits are taken in the domain; derivatives require a neighbourhood;
       integrals require intervals inside the domain. Ask "where is this defined?"
       before asking "what is its derivative?"

  3. The graph encodes the derivatives.
       Increasing/decreasing ⇔ f' sign.
       Concavity ⇔ f'' sign.
       Extrema ⇔ f' = 0 with sign change.
       Corners and vertical tangents ⇔ f' undefined.
       Reading the graph is reading f' and f''.

  4. The tests are about invertibility and functionhood.
       Vertical Line Test:   is this a function?
       Horizontal Line Test:  is this function one-to-one (invertible)?
     Inverses matter in calculus because (f⁻¹)'(x) = 1 / f'(f⁻¹(x)),
     and because inverse trig functions are built on restricted domains.

Master functions and their graphs, and the entire calculus sequence limits, derivatives, integrals, optimization, and modelling becomes readable. The graph is not decoration; it is the analytic object made visible.
  `,
  examples: [
    "f(x) = 2x + 3 ⇒ f(4) = 11 (function notation, not multiplication)",
    "f(x + h) for f(x) = 3x + 2: 3(x + h) + 2 = 3x + 3h + 2 ⇒ difference quotient = 3 ⇒ f'(x) = 3",
    "f(x) = x² ⇒ domain (-∞, ∞), range [0, ∞); f'(x) = 2x, zero at the minimum (0,0)",
    "f(x) = √x ⇒ domain [0, ∞), range [0, ∞); f'(x) = 1/(2√x) → ∞ at 0 (vertical tangent)",
    "Vertical Line Test: y = x² is a function; x² + y² = 25 is not (fails at x = 0)",
    "Horizontal Line Test: x³ is one-to-one (has inverse ∛x); x² is not (fails at y = 1)",
    "Ordered pairs: {(1,3),(2,5),(3,7)} is a function; {(1,3),(1,5),(2,7)} is not",
    "Linear f(x) = mx + b ⇒ f'(x) = m (constant rate of change)",
    "Quadratic f(x) = x² ⇒ f'(x) = 2x; local min at (0,0); concave up everywhere",
    "Cubic f(x) = x³ ⇒ f'(x) = 3x² ≥ 0; increasing everywhere; inflection at (0,0)",
    "Absolute value f(x) = |x| is continuous but not differentiable at x = 0 (corner)",
    "Rational f(x) = 1/x ⇒ asymptote at x = 0; f'(x) = -1/x² < 0 (decreasing on each branch)",
    "Exponential f(x) = 2ˣ ⇒ f'(x) = ln(2)·2ˣ (derivative proportional to the function)",
    "Logarithmic f(x) = ln x ⇒ f'(x) = 1/x; inverse of the exponential",
    "Increasing ⇔ f' > 0; decreasing ⇔ f' < 0; concave up ⇔ f'' > 0; concave down ⇔ f'' < 0",
    "Local maximum: f'(c) = 0 and f' changes + to -; local minimum: f'(c) = 0 and f' changes - to +",
    "Even: f(-x) = f(x) (y-axis symmetry, e.g., x²); odd: f(-x) = -f(x) (origin symmetry, e.g., x³)",
    "Transformation f(x-2) for f(x) = x²: (x-2)²; derivative becomes 2(x-2) chain rule preview",
    "Transformation f(ax) for f(x) = x²: (ax)² = a²x²; derivative becomes 2a²x chain rule",
    "Worked optimization: f(x) = x² - 4x + 1 ⇒ f'(x) = 2x - 4 = 0 ⇒ x = 2; f''(2) = 2 > 0 ⇒ local min at (2, -3)",
    "Piecewise |x|: continuous at 0, f'(0⁺) = 1 ≠ f'(0⁻) = -1 ⇒ not differentiable at 0",
    "Piecewise {x², x<1; 2x-1, x≥1}: continuous and differentiable at x = 1 (both one-sided derivatives = 2)",
    "Pillars for f(x) = x²: limit at 3 = 9; continuous everywhere; f'(3) = 6; ∫ from 0 to 3 x² dx = 9",
    "Motion: s(t) position, v(t) = s'(t) velocity, a(t) = v'(t) = s''(t) acceleration; ∫v dt = displacement",
    "FTC: ∫ from a to b f'(x) dx = f(b) - f(a) accumulated change equals net change",
  ],
};

export default topic;