// filename: the-derivative-as-a-rate-of-change.ts

const topic = {
  id: "the-derivative-as-a-rate-of-change",
  title: "The Derivative as a Rate of Change A Calculus Perspective",
  summary:
    "The derivative as the instantaneous rate of change of one quantity with respect to another: f'(x) = lim(h→0) [f(x+h) − f(x)]/h. This treatment develops the average-vs-instantaneous distinction, the limit definition as the collapse of the secant line to the tangent, the triple interpretation of the derivative (algebraic limit, geometric slope, applied rate), the computation of rates with differentiation rules, sign and unit analysis, and a systematic set of applications: velocity, speed, acceleration, marginal cost and revenue, population growth, temperature change, and any other case where a quantity varies with another.",
  details: `
The derivative as a rate of change is the interpretation that makes calculus useful. Slope and limit are its formal and geometric identities; rate of change is its meaning. If y = f(x), then f'(x) = dy/dx is the instantaneous rate at which y changes as x changes the exact amount by which y increases or decreases per unit increase in x, at a given value of x.

The one-sentence idea:

  The derivative is the instantaneous rate of change of one quantity with
  respect to another.

  • Definition:   f'(x) = lim(h→0) [f(x + h) − f(x)] / h
  • Geometric:    f'(x) = slope of the tangent line at (x, f(x))
  • Applied:      f'(x) = amount of change in y per unit change in x, at x
  • Units:        (units of y) / (units of x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A RATE OF CHANGE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A rate of change is a ratio:

  Rate of Change = Change in Output / Change in Input.

If y = f(x), and x changes from x₁ to x₂, then:

  Change in y:   Δy = f(x₂) − f(x₁).
  Change in x:   Δx = x₂ − x₁.

The average rate of change over the interval [x₁, x₂] is:

  Δy / Δx = [f(x₂) − f(x₁)] / (x₂ − x₁).

This is the amount by which y changes, on average, per unit change in x. Its units are (units of y) / (units of x). For example:

  • miles per gallon      (distance per fuel)
  • dollars per hour      (money per time)
  • degrees per minute    (temperature per time)
  • people per year       (population per time)
  • meters per second     (distance per time)
  • cost per unit         (money per item)

All of these are average rates of change. They describe how much one quantity changes relative to another over some interval. The concept is intuitive and familiar the fuel efficiency of a car, the hourly wage of a worker, the rate of population growth. Calculus elevates it by asking: what is the rate *at a specific instant*, rather than over an interval?

That question the instantaneous rate of change is the derivative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. AVERAGE RATE OF CHANGE THE SECANT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The average rate of change of f over [x₁, x₂] has a clean geometric interpretation: it is the slope of the secant line joining the two points (x₁, f(x₁)) and (x₂, f(x₂)) on the graph.

Worked example: f(x) = x², average rate of change from x = 1 to x = 3.

  f(1) = 1
  f(3) = 9

  Δy / Δx = (9 − 1) / (3 − 1) = 8 / 2 = 4.

The average rate of change is 4: on average, the function grows by 4 units of output per unit of input over this interval.

Geometric picture: the secant line through (1, 1) and (3, 9) has slope 4:
  y − 1 = 4(x − 1)  ⇒  y = 4x − 3.

The secant line captures the *net* change over the interval, but it does not capture what happens *inside* the interval. In this example, the function x² is increasing throughout [1, 3], but it is increasing faster near x = 3 than near x = 1. The average rate of 4 is a summary an average and it hides the internal variation.

This limitation is not a defect of the average rate; it is what "average" means. The question that leads to the derivative is: what if we shrink the interval? As the interval shrinks, the average rate becomes a better and better approximation to the local behaviour of the function, and in the limit of zero width, it *is* the local behaviour.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. INSTANTANEOUS RATE OF CHANGE THE TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The instantaneous rate of change of f at x = a is the limit of average rates of change over shrinking intervals starting at a:

  f'(a) = lim(h→0) [f(a + h) − f(a)] / h.

Geometrically, this is the limit of secant slopes as the second point slides toward (a, f(a)). The secant line approaches a limiting line the tangent line and the derivative is the slope of that tangent:

  f'(a) = slope of the tangent line to y = f(x) at x = a.

Worked example: f(x) = x², instantaneous rate of change at x = 3.

  f'(3) = lim(h→0) [f(3 + h) − f(3)] / h
        = lim(h→0) [(3 + h)² − 9] / h
        = lim(h→0) [9 + 6h + h² − 9] / h
        = lim(h→0) (6h + h²) / h
        = lim(h→0) (6 + h)
        = 6.

So the instantaneous rate of change at x = 3 is 6. Compare with the average rate over [1, 3], which was 4. The average is a sort of "blend" of the instantaneous rates across the interval; the instantaneous rate at x = 3 is the local value, at that exact point.

Note the relationship to the average: at x = 3, f'(3) = 6; at x = 1, f'(1) = 2. The average rate over [1, 3] is 4 exactly halfway between 2 and 6, which is what one would expect for the symmetric parabola on this interval. In general, the average rate of change over an interval is a value between the instantaneous rates at the endpoints (for smooth functions; this is the content of the Mean Value Theorem).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE THREE INTERPRETATIONS OF THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative has three equivalent interpretations, and they are not separate concepts they are three ways of seeing the same thing.

  ALGEBRAIC (the limit):

    f'(x) = lim(h→0) [f(x + h) − f(x)] / h.

    The derivative is defined as a limit of a difference quotient. This is the
    rigorous foundation, the definition from which every derivative rule is
    derived.

  GEOMETRIC (the tangent slope):

    f'(x) = slope of the tangent line to the graph at (x, f(x)).

    This is the visual reading of the derivative. The secant slope converges to
    the tangent slope as the two points merge. The tangent line is the "best
    straight-line approximation" to the curve at that point.

  APPLIED (the rate of change):

    f'(x) = instantaneous rate of change of f with respect to x.

    This is the physical/economic/biological reading. If x measures time and f
    measures position, the derivative is velocity. If x measures production and
    f measures cost, the derivative is marginal cost. If x measures time and f
    measures temperature, the derivative is the rate of heating or cooling.

All three say the same thing:

  Derivative = limit of the difference quotient
             = slope of the tangent line
             = instantaneous rate of change.

The choice of which interpretation to invoke is a matter of context. In proving theorems, one uses the algebraic form. In visualising graph behaviour, one uses the geometric form. In applying calculus to the real world, one uses the rate-of-change form. Every problem can be reframed in any of the three, and knowing all three is the key to fluency.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMPUTING RATES WITH DIFFERENTIATION RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once the differentiation rules are known, finding an instantaneous rate of change is a matter of differentiating the function and evaluating at the point.

  Power Rule:        d/dx (x^n)     = n x^(n−1)
  Constant Rule:     d/dx (c)       = 0
  Constant Multiple: d/dx (c f(x))  = c f'(x)
  Sum Rule:          d/dx (f + g)   = f' + g'
  Product Rule:      d/dx (f · g)   = f' g + f g'
  Quotient Rule:     d/dx (f / g)   = (f' g − f g') / g²
  Chain Rule:        d/dx (f(g(x))) = f'(g(x)) · g'(x)

  Exponential:       d/dx (e^x)     = e^x
  Trigonometric:     d/dx (sin x)   = cos x,   d/dx (cos x) = −sin x
  Logarithmic:       d/dx (ln x)    = 1/x

Worked example: f(x) = x². Differentiate: f'(x) = 2x.

  Instantaneous rate at x = 1:     f'(1) = 2.
  Instantaneous rate at x = 3:     f'(3) = 6.
  Instantaneous rate at x = −2:    f'(−2) = −4.
  Instantaneous rate at x = 0:     f'(0) = 0.

The derivative is not a constant it varies with x. This is the essential point:
the instantaneous rate of change is a *function* of x, giving the local behaviour
at each point. The value at x = 1 (rate 2) is different from the value at x = 3
(rate 6). The parabola gets steeper as you move away from the origin, and the
derivative reports this increase in steepness quantitatively.

Worked example: f(x) = x³ − 3x. Differentiate: f'(x) = 3x² − 3.

  At x = 0:  f'(0) = −3  (decreasing rate 3).
  At x = 1:  f'(1) = 0   (momentarily flat).
  At x = 2:  f'(2) = 9   (increasing rate 9).

The signs and magnitudes of these numbers describe the local behaviour completely.

Worked example: f(x) = sin x. Differentiate: f'(x) = cos x.

  At x = 0:   f'(0) = 1     (steepest increase).
  At x = π/2: f'(π/2) = 0   (momentarily flat, maximum).
  At x = π:   f'(π) = −1    (steepest decrease).
  At x = 3π/2: f'(3π/2) = 0 (momentarily flat, minimum).

The cosine function is exactly the rate at which sine is changing the derivative
of sine is cosine, at every point. This is the analytic content of the fact that
sine and cosine are "the same wave, shifted by a quarter period."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. SIGN OF THE DERIVATIVE INCREASING, DECREASING, FLAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of the derivative tells the direction of change.

  f'(x) > 0:   f is increasing at x.
               The tangent line slopes up to the right.
               As x increases by a small amount, f increases by a positive
               amount.

  f'(x) < 0:   f is decreasing at x.
               The tangent line slopes down to the right.
               As x increases by a small amount, f decreases.

  f'(x) = 0:   f is momentarily flat at x.
               The tangent line is horizontal.
               f is neither increasing nor decreasing at that instant.

The magnitudes tell how steeply:

  |f'(x)| large:   steep slope, fast change.
  |f'(x)| small:   shallow slope, slow change.

Worked example: f(x) = x². Then f'(x) = 2x.

  x < 0:   f'(x) < 0    (decreasing).
  x = 0:   f'(x) = 0    (flat, minimum of the parabola).
  x > 0:   f'(x) > 0    (increasing).

This sign analysis is the basis of curve sketching. To find where a function is
increasing, solve f'(x) > 0. To find where it is decreasing, solve f'(x) < 0.
To find its critical points, solve f'(x) = 0 (or where f' is undefined). The
transition from positive to negative derivative at a critical point signals a
local maximum; the transition from negative to positive signals a local minimum.
This is the First Derivative Test.

Note the crucial distinction:

  • The sign of f(x) says whether the function value is positive or negative
    (above or below the x-axis).
  • The sign of f'(x) says whether the function is increasing or decreasing.

These are independent. A function can be:
  • Positive and increasing (e.g. x³ for x > 1).
  • Positive and decreasing (e.g. 1/x for x > 0).
  • Negative and increasing (e.g. −1/x for x > 0).
  • Negative and decreasing (e.g. −x² for x > 0).

Confusing these two is one of the most common errors in calculus (§17, Mistake 3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. UNITS OF THE DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The units of the derivative are always:

  (units of output) / (units of input).

This is not a convention it is forced by the definition:

  f'(x) = lim(h→0) [f(x + h) − f(x)] / h.

The numerator has units of f (output); the denominator has units of x (input).
The ratio therefore has units of output / input.

Worked examples:

  • s(t) is position in meters, t is time in seconds.
    Then s'(t) has units of meters / second (m/s) velocity.

  • C(x) is cost in dollars, x is units produced.
    Then C'(x) has units of dollars / unit marginal cost.

  • P(t) is population in people, t is time in years.
    Then P'(t) has units of people / year population growth rate.

  • T(t) is temperature in °C, t is time in minutes.
    Then T'(t) has units of °C / minute heating or cooling rate.

  • V(r) is volume in cm³, r is radius in cm.
    Then V'(r) has units of cm³ / cm = cm² the rate of volume change
    per unit change in radius (which happens to be the surface area for a
    sphere a nice consistency check).

The units are a powerful diagnostic. If the derivative of a position-in-meters
function comes out in meters not m/s then either the differentiation was
wrong or the interpretation is wrong. Units are a built-in check on every result.

Additionally, the *sign* of the derivative, together with its units, tells the
complete story: "3 m/s" does not say which direction; "+3 m/s" says moving in
the positive direction at 3 m/s; "−3 m/s" says moving in the negative direction
at 3 m/s. (This distinction between velocity and speed is treated in §10.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. PHYSICAL INTERPRETATION VELOCITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most classical application: if s(t) is the position of an object at time t,
then s'(t) is its instantaneous velocity:

  v(t) = s'(t).

This is the rate at which position changes with respect to time. Its units are
(distance) / (time) m/s, km/h, ft/s, etc.

Worked example: s(t) = t² + 3t.

  Differentiate: v(t) = s'(t) = 2t + 3.

  At t = 0:  v(0) = 3     (moving forward at 3 units/s).
  At t = 2:  v(2) = 7     (moving forward at 7 units/s).
  At t = 5:  v(5) = 13    (moving forward at 13 units/s).

The object is speeding up as time goes on the velocity is increasing.

Worked example: s(t) = t³ − 6t² + 9t.

  Differentiate: v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).

  Sign analysis of v(t):

    t < 1:           v > 0    (moving forward).
    1 < t < 3:       v < 0    (moving backward).
    t > 3:           v > 0    (moving forward).

  Zeros of v(t) at t = 1 and t = 3: the object is momentarily at rest at
  those times turning points of the motion.

The sign of the velocity is the physical direction of motion:
  • Positive velocity: moving in the positive direction.
  • Negative velocity: moving in the negative direction.
  • Zero velocity: momentarily at rest.

(For the full analysis of velocity, including speed, acceleration, and the
kinematic hierarchy, see the dedicated topics on instantaneous velocity and
derivatives of higher order.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. VELOCITY VS. SPEED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two quantities that are often confused:

  Velocity:   v(t) = s'(t)   a signed quantity (in one dimension).
                               Includes direction via its sign.

  Speed:      |v(t)|         a non-negative scalar.
                               The magnitude of velocity.

Example: if s'(t) = −20, then:

  • Velocity is −20 units/s (moving in the negative direction at 20 units/s).
  • Speed is |−20| = 20 units/s.

The negative sign is not "slower"; it is "backward." The speed at that moment
is 20 units/s, regardless of direction. The speedometer in a car measures speed,
not velocity which is why it is always non-negative and never says "−15 mph."

For interpretation:
  • A question asking "how fast?" wants speed, |v(t)|.
  • A question asking "at what rate and in what direction?" wants velocity, v(t).
  • A question asking "at what rate is the position changing?" also wants v(t),
    which may be negative.

The distinction matters because related-rates and optimisation problems often
require the signed velocity, while ordinary-language questions about "speed"
typically want the magnitude. Reading the problem carefully resolves the ambiguity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. ACCELERATION THE RATE OF CHANGE OF VELOCITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative can be applied to any function, including the derivative itself.
If s(t) is position, then:

  Position:       s(t)
  Velocity:       v(t) = s'(t)
  Acceleration:   a(t) = v'(t) = s''(t)

Acceleration is the rate of change of velocity how quickly the velocity itself is changing. Its units are distance / time² (m/s², ft/s²).

Worked example: s(t) = t³ − 6t² + 9t.

  v(t) = 3t² − 12t + 9.
  a(t) = 6t − 12.

  At t = 0:  v = 9,   a = −12    (moving forward, slowing down).
  At t = 1:  v = 0,   a = −6     (momentarily stopped, about to reverse).
  At t = 2:  v = −3,  a = 0      (moving backward, speed momentarily constant).
  At t = 3:  v = 0,   a = 6      (momentarily stopped, about to reverse).
  At t = 4:  v = 9,   a = 12     (moving forward, speeding up).

The pattern: the sign of acceleration tells whether velocity is increasing (a > 0)
or decreasing (a < 0). Whether the *speed* is increasing or decreasing depends on
the signs of v and a together:

  v and a same sign:   speeding up.
  v and a opposite:    slowing down.

The hierarchy generalises:

  • s(t)  position.
  • s'(t) velocity (rate of change of position).
  • s''(t) acceleration (rate of change of velocity).
  • s'''(t) jerk (rate of change of acceleration).
  • Higher derivatives if needed.

Every derivative is a rate of change of the previous quantity. This is the
repeated-differentiation hierarchy, and it is the mathematical backbone of
kinematics. (For a full treatment, see the derivatives of higher order topic.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. MARGINAL COST AND ECONOMIC RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In economics, the derivative is called the *marginal* rate of change. If C(x) is
the total cost of producing x units, then C'(x) is the marginal cost the rate
at which cost is changing per additional unit of production.

Worked example: C(x) = 100 + 5x + 0.02x².

  Marginal cost: C'(x) = 5 + 0.04x.

  At x = 100:  C'(100) = 5 + 4 = 9.
  At x = 200:  C'(200) = 5 + 8 = 13.
  At x = 0:    C'(0) = 5.

Interpretation: at 100 units of production, the cost is increasing at about
9 cost units per additional unit produced. At 200 units, it is increasing at
about 13 per unit. The cost accelerates as production grows the quadratic term
0.02x² captures the increasing marginal cost (perhaps due to overtime, resource
scarcity, or diminishing returns).

Note that C'(x) is not "the cost of producing the 101st unit" exactly that
would be C(101) − C(100) = 5(101) + 0.02(101²) − [5(100) + 0.02(100²)] =
505 + 204.02 − (500 + 200) = 9.02. The derivative C'(100) = 9 is the instantaneous
rate, which is an approximation to the discrete increment 9.02 and a very good
one, as expected since the difference C(x + 1) − C(x) ≈ C'(x) for smooth C.

Other economic rates:

  R(x) = revenue from selling x units.    R'(x) = marginal revenue.
  P(x) = R(x) − C(x) = profit.            P'(x) = marginal profit.
  U(x, y) = utility from consuming x and y.  ∂U/∂x = marginal utility of x.

The optimisation of profit uses the derivative explicitly:

  Profit is maximised where P'(x) = 0 and P''(x) < 0
 i.e., where marginal revenue equals marginal cost (R'(x) = C'(x)),
    and the second derivative is negative (concave down a maximum, not a
    minimum).

This is one of the most important applications of the derivative in economics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. POPULATION GROWTH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In biology and demography, the derivative of a population function P(t) gives
the instantaneous growth rate:

  P'(t) = rate of change of population.

  P'(t) > 0:   population increasing.
  P'(t) < 0:   population decreasing.
  P'(t) = 0:   population momentarily stable.

Worked example: P(t) = 5000 + 200t + 10t² (people, t in years).

  P'(t) = 200 + 20t.

  At t = 0:  P'(0) = 200 (growing by 200 people per year).
  At t = 5:  P'(5) = 300 (growing by 300 people per year).
  At t = 10: P'(10) = 400 (growing by 400 people per year).

The growth rate is itself growing the population is accelerating. This is
quadratic growth, faster than linear but slower than exponential.

Contrast with the exponential model:

  P(t) = P₀ e^(kt)   ⇒   P'(t) = k P₀ e^(kt) = k P(t).

The growth rate is proportional to the current population the larger the
population, the faster it grows. This is the Malthusian / exponential model.
Its derivative P'(t) = k P(t) is a differential equation the rate is a
scalar multiple of the quantity.

In practice, models are often logistic (bounded growth):

  P(t) = K / (1 + A e^(−rt)),   where K is the carrying capacity.

The logistic derivative has the form P'(t) = r P(t) (1 − P(t)/K), which is
zero when P = 0 or P = K, and maximal at P = K/2. The derivative captures
the "S-shaped" behaviour of the population curve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. TEMPERATURE CHANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If T(t) is the temperature at time t, then T'(t) is the rate of temperature
change:

  T'(t) > 0:   temperature rising (warming).
  T'(t) < 0:   temperature falling (cooling).
  T'(t) = 0:   temperature momentarily constant.

Worked example: T(t) = 25 + 4t − t² (°C, t in hours).

  T'(t) = 4 − 2t.

  At t = 0:   T'(0) = 4     (warming at 4°C/hour).
  At t = 1:   T'(1) = 2     (warming at 2°C/hour).
  At t = 2:   T'(2) = 0     (momentarily constant turning point).
  At t = 3:   T'(3) = −2    (cooling at 2°C/hour).
  At t = 4:   T'(4) = −4    (cooling at 4°C/hour).

The temperature rises to a maximum at t = 2 (where T'(2) = 0) and then cools.
This is the classic "warm up, peak, cool down" pattern, and the derivative
marks exactly the peak.

Newton's law of cooling is a related-rates equation:

  dT/dt = −k (T − T_env),

where T_env is the ambient temperature and k > 0 is a constant. The rate of
cooling is proportional to the temperature excess above ambient. The derivative
of T is what the law of cooling describes the rate of change of temperature,
which decreases as T approaches T_env.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. COMPARING AVERAGE AND INSTANTANEOUS RATES A WORKED EXAMPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: analyze f(x) = x² on the interval [2, 4].

  Average rate of change over [2, 4]:

    [f(4) − f(2)] / (4 − 2) = (16 − 4) / 2 = 12 / 2 = 6.

  Instantaneous rates at the endpoints:

    f'(x) = 2x.
    f'(2) = 4.
    f'(4) = 8.

  Observations:

    • The average rate is 6 between the endpoint rates 4 and 8.
    • At x = 2, the function is growing at rate 4.
    • At x = 4, it is growing at rate 8.
    • The function is increasing throughout, and it is increasing faster as
      x grows.

The Mean Value Theorem guarantees the existence of at least one point c in (2, 4)
where f'(c) equals the average rate 6. Indeed, f'(c) = 2c = 6 ⇒ c = 3. So at
x = 3, the instantaneous rate matches the average rate over [2, 4]. The tangent
at x = 3 is parallel to the secant between x = 2 and x = 4.

This is the precise relationship between the average rate and the instantaneous
rate: the average rate is the value achieved by the instantaneous rate at
*some point* in the interval. The Mean Value Theorem is the theorem that
guarantees this and it is exactly the statement that the secant slope is
the tangent slope at some intermediate point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE PROJECTILE MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: an object is thrown vertically. Its height in feet after t seconds is:

  h(t) = −16t² + 64t + 5.

Find and interpret the instantaneous rate of change of height at t = 2.

  Step 1 Differentiate:

    h'(t) = −32t + 64.

  Step 2 Evaluate at t = 2:

    h'(2) = −32(2) + 64 = −64 + 64 = 0.

  Step 3 Interpret:

    The instantaneous vertical velocity at t = 2 seconds is 0 ft/s. The object
    is momentarily stationary at the peak of its trajectory neither rising
    nor falling at that exact instant.

Extending the analysis:

  • The velocity function is h'(t) = −32t + 64.

  • The object is rising when h'(t) > 0:  −32t + 64 > 0  ⇒  t < 2.

  • The object is falling when h'(t) < 0:  −32t + 64 < 0  ⇒  t > 2.

  • The peak height occurs at t = 2:
    h(2) = −16(4) + 64(2) + 5 = −64 + 128 + 5 = 69 ft.

  • The acceleration is h''(t) = −32 ft/s² (constant, downward gravity).

  • The initial velocity (at t = 0) is h'(0) = 64 ft/s upward.

  • The object hits the ground when h(t) = 0:
    −16t² + 64t + 5 = 0  ⇒  t = [−64 ± √(64² + 4·16·5)] / (−32)
    ⇒ t = [−64 ± √(4096 + 320)] / (−32)
    ⇒ t = [−64 ± √4416] / (−32)
    ⇒ t = [−64 ± 66.45] / (−32)
    Taking the positive root: t = (−64 − 66.45)/(−32) ≈ 4.08 s.

  • The impact velocity: h'(4.08) = −32(4.08) + 64 ≈ −66.56 ft/s (downward).

This is a complete kinematic analysis from a single function h(t). Every
quantity velocity, acceleration, peak time, peak height, impact time,
impact velocity is derived from derivatives (and, for the impact time,
from solving the position equation). The derivative is the central tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. SECOND DERIVATIVES AS RATES OF CHANGE OF RATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The second derivative f''(x) is the rate of change of the first derivative:

  f''(x) = d/dx [f'(x)].

Its interpretation:

  • It tells how quickly the *rate of change* is itself changing.
  • Physically: if f'(t) is velocity, f''(t) is acceleration.
  • Geometrically: f''(x) describes concavity.
    f''(x) > 0: concave up (rate of change increasing).
    f''(x) < 0: concave down (rate of change decreasing).

Worked example: f(x) = x².

  f'(x) = 2x.
  f''(x) = 2 (constant, positive).

The derivative f'(x) = 2x is increasing as x grows the function is getting
steeper. The second derivative measures this increase of steepness, and it is
a constant 2 (for the parabola, the rate of increase of slope is constant
this is the quadratic's characteristic behaviour).

Worked example: f(x) = x³.

  f'(x) = 3x².
  f''(x) = 6x.

  x < 0:  f'' < 0     (derivative decreasing slope becoming less positive).
  x = 0:  f'' = 0     (inflection point).
  x > 0:  f'' > 0     (derivative increasing slope becoming more positive).

The second derivative is 0 at x = 0, and it changes sign there so x = 0 is
an inflection point. The first derivative f'(x) = 3x² has a minimum at 0 (it
reaches 0 and goes back up), which corresponds to the function being flat
(momentarily) but not changing its increasing/decreasing status (x³ is increasing
everywhere except exactly at 0).

The second derivative gives information the first derivative cannot. It tells not
just *that* the function is changing, but *how the rate of change is changing*.
This layered information is the full content of the higher-derivative hierarchy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing average rate with instantaneous rate.
    Average rate is over an interval: (f(x₂) − f(x₁))/(x₂ − x₁).
    Instantaneous rate is at a point: f'(a) = lim(h→0) [f(a+h) − f(a)]/h.
    These are different notions; one is a summary, the other is a local value.

  Mistake 2: Confusing slope with rate of change.
    Actually, these are the same thing but only when interpreted correctly.
    The slope of the *secant line* is the average rate of change; the slope of
    the *tangent line* is the instantaneous rate of change. Conflating the two
    produces errors.

  Mistake 3: Thinking f(x) > 0 means f'(x) > 0 (or vice versa).
    These are independent. f(x) > 0 says the graph is above the x-axis;
    f'(x) > 0 says the graph is going up. A function can be positive and
    decreasing (e.g. 1/x for x > 0), or negative and increasing (e.g. −1/x).

  Mistake 4: Forgetting units.
    A derivative of "20" is incomplete it must be "20 meters per second,"
    "20 dollars per unit," "20 degrees per hour," depending on the context.
    Without units, the interpretation is unclear and errors are easy to make.

  Mistake 5: Evaluating f(x) when f'(x) is intended (or vice versa).
    f(x) is the function value (position); f'(x) is the rate of change
    (velocity). Plugging t = 5 into f gives the position at t = 5; plugging
    it into f' gives the velocity at t = 5. These are different quantities.

  Mistake 6: Forgetting that a sign in the derivative has physical meaning.
    A negative derivative means the function is decreasing moving backward,
    cooling down, falling, losing money. The sign is not just algebra; it is
    the direction of change.

  Mistake 7: Confusing velocity with speed.
    Velocity is signed; speed is not. A velocity of −20 means moving backward
    at 20; the speed is 20. Question interpretation determines which one is
    wanted.

  Mistake 8: Assuming a zero derivative is always a local extremum.
    f'(c) = 0 means the tangent is horizontal (or undefined) at c. It may be
    a local maximum, a local minimum, or neither (e.g. a saddle point, as in
    f(x) = x³ at x = 0). The first- or second-derivative test resolves the
    ambiguity.

  Mistake 9: Forgetting the Chain Rule for composite functions.
    The derivative of f(g(x)) is f'(g(x)) · g'(x), not just f'(g(x)). For
    example, d/dx [sin(2x)] = 2 cos(2x), not cos(2x). The inner rate multiplies
    the outer rate.

  Mistake 10: Treating the derivative as a constant.
    The derivative is a function it varies with x. f'(1) and f'(3) are
    generally different. The instantaneous rate at one point does not describe
    the rate at another. (For linear functions the derivative is constant, but
    that is the special case.)

  Mistake 11: Confusing d/dx with Δy/Δx.
    d/dx is the derivative the limit of Δy/Δx as Δx → 0. It is not the same
    as a single finite difference. The derivative is the *limit* of average rates,
    not the average rate over any particular interval.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Average rate of change:       Δy/Δx = [f(x₂) − f(x₁)] / (x₂ − x₁)
    Instantaneous rate of change: f'(x) = lim(h→0) [f(x+h) − f(x)]/h
    Notations:                    f'(x), dy/dx, Df(x), (d/dx) f(x)

  THE THREE INTERPRETATIONS
    Algebraic:   limit of the difference quotient
    Geometric:   slope of the tangent line at (x, f(x))
    Applied:     instantaneous rate of change of f with respect to x

  AVERAGE VS. INSTANTANEOUS
    Average:       over an interval  →  slope of secant line
    Instantaneous: at a single point →  slope of tangent line

  SIGN CONVENTIONS
    f'(x) > 0:  f increasing (moving forward, rising, growing)
    f'(x) < 0:  f decreasing (moving backward, falling, shrinking)
    f'(x) = 0:  f momentarily flat (turning point, maximum, minimum, or saddle)

  UNITS
    Always: (units of y) / (units of x)
    Examples: m/s, $/unit, °C/min, people/year, cm³/cm

  STANDARD DERIVATIVES
    d/dx (x^n)     = n x^(n−1)
    d/dx (c)       = 0
    d/dx (sin x)   = cos x
    d/dx (cos x)   = −sin x
    d/dx (e^x)     = e^x
    d/dx (a^x)     = (ln a) a^x
    d/dx (ln x)    = 1/x
    d/dx (√x)      = 1/(2√x)
    d/dx (1/x)     = −1/x²

  KINEMATIC HIERARCHY
    Position:      s(t)
    Velocity:      v(t) = s'(t)
    Acceleration:  a(t) = v'(t) = s''(t)
    Jerk:          j(t) = a'(t) = s'''(t)

  VELOCITY VS. SPEED
    Velocity:  v(t) = s'(t)   signed quantity
    Speed:     |v(t)|          non-negative scalar
    |−20| = 20; the object is moving backward at speed 20.

  ECONOMIC INTERPRETATIONS
    Marginal cost:     C'(x) for total cost C(x)
    Marginal revenue:  R'(x) for revenue R(x)
    Marginal profit:   P'(x) = R'(x) − C'(x)
    Profit maximised:  P'(x) = 0 and P''(x) < 0 (concave down).

  RELATED-RATES / CHAIN RULE
    d/dt [f(x)] = f'(x) · dx/dt   (when x = x(t))
    dy/dt = (dy/dx)(dx/dt)

  SECOND DERIVATIVE
    f''(x) = d/dx [f'(x)]
    Concavity:  f'' > 0 (concave up),  f'' < 0 (concave down).
    Inflection: where f'' changes sign.
    Optimisation: f'(c) = 0 and f''(c) > 0 → local minimum;
                  f'(c) = 0 and f''(c) < 0 → local maximum.

  MEAN VALUE THEOREM
    If f is continuous on [a, b] and differentiable on (a, b), there is c in (a, b)
    with f'(c) = [f(b) − f(a)]/(b − a).
   The instantaneous rate equals the average rate at some interior point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The derivative as a rate of change is the interpretation that makes calculus
  useful. For y = f(x), the derivative f'(x) = dy/dx is the instantaneous rate at
  which y changes as x changes the local velocity, growth rate, cost rate,
  cooling rate, or whatever physical quantity the function happens to represent.

The five operational truths:

  1. The derivative is a limit of average rates of change.
       f'(a) = lim(h→0) [f(a + h) − f(a)]/h.
       The average rate over a shrinking interval converges to the instantaneous
       rate at the point. This is the definition the algebraic content of the
       rate-of-change interpretation.

  2. The three interpretations are one concept.
       Limit, tangent slope, and instantaneous rate are not three things but
       one seen from three angles. Every problem can be reframed in any of
       the three, and fluency comes from switching between them at will.

  3. The derivative is a function, not a constant.
       f'(x) varies with x. It reports the local rate at each point. f'(1)
       and f'(3) are generally different. This is why the derivative captures
       the *dynamics* of a function, not just its overall trend.

  4. The sign and magnitude carry information.
       Sign: increasing, decreasing, or momentarily flat. Magnitude: steep or
       shallow. Together, they describe the direction and rapidity of change.
       The sign of the derivative is the first-derivative test for monotonicity
       and critical points; the magnitude is the steepness.

  5. Units and interpretation complete the answer.
       A rate of "6" is incomplete. "6 m/s," "6 dollars per unit," "6 degrees
       per hour" are complete because the units are part of the mathematical
       content. A numerical derivative without units is like an equation
       without its variables.

The connection to the rest of calculus:

  The rate-of-change interpretation is where calculus and the physical world
  meet. Newton's fluxions, Leibniz's differentials, and every application of
  the derivative in science and engineering rest on this reading. The slope
  and the limit are the formal apparatus; the rate of change is the meaning.

  The chain of implications flows in both directions:

    • Differentiate a position → velocity.
    • Differentiate a velocity → acceleration.
    • Differentiate a cost → marginal cost.
    • Differentiate a population → growth rate.
    • Differentiate a temperature → rate of cooling.
    • Differentiate any quantity → how fast it is changing.

  Every such differentiation is an application of one idea: the derivative is
  the instantaneous rate of change of one quantity with respect to another. The
  chain rule extends this idea to compositions; the product rule to products;
  the implicit differentiation to relations. Related rates applies it to systems
  of interacting quantities; optimisation uses it to find extrema; Taylor series
  uses it to reconstruct functions from their local behaviour. In every case,
  the content is the same: the derivative measures *how fast* something is
  changing.

  The single most important formula:
    f'(a) = lim(h→0) [f(a + h) − f(a)]/h.
  Every rate-of-change computation is this formula, either evaluated directly
  or implemented through the differentiation rules derived from it.

  The single most important idea:
    The derivative is the rate of change of one quantity with respect to another.
    It measures how fast the output responds to a change in the input at a
    specific point, at an exact instant. From this single idea, everything else
    in differential calculus unfolds.
  `,
  examples: [
    "Average rate for f(x) = x² on [1, 3]: (9−1)/(3−1) = 4",
    "Instantaneous rate for f(x) = x² at x = 3 via limit: 6",
    "f(x) = x²: f'(x) = 2x, so rate at x = 1 is 2, at x = 3 is 6, at x = −2 is −4",
    "Sign analysis: f'(x) > 0 → increasing; f'(x) < 0 → decreasing; f'(x) = 0 → momentarily flat",
    "Units: s(t) in meters, t in seconds → s'(t) has units m/s",
    "Velocity: v(t) = s'(t); speed = |v(t)|",
    "s(t) = t² + 3t → v(t) = 2t + 3; at t = 2, v = 7",
    "s(t) = t³ − 6t² + 9t → v(t) = 3(t−1)(t−3); at rest at t = 1 and t = 3; forward t<1, backward 1<t<3, forward t>3",
    "Acceleration: a(t) = s''(t); for s(t) = t³ − 6t² + 9t, a(t) = 6t − 12",
    "Marginal cost: C(x) = 100 + 5x + 0.02x² → C'(x) = 5 + 0.04x; at x = 100, C'(100) = 9",
    "Population: P(t) = 5000 + 200t + 10t² → P'(t) = 200 + 20t; at t = 5, P'(5) = 300 people/year",
    "Temperature: T(t) = 25 + 4t − t² → T'(t) = 4 − 2t; at t = 1 rate is +2 (warming), at t = 2 rate is 0 (peak), at t = 3 rate is −2 (cooling)",
    "Projectile: h(t) = −16t² + 64t + 5 → h'(t) = −32t + 64; h'(2) = 0 (peak of trajectory)",
    "Average vs instantaneous: f(x) = x² on [2, 4] has average rate 6, f'(2) = 4, f'(4) = 8; Mean Value Theorem gives f'(3) = 6 in between",
    "Geometric: f'(a) = slope of tangent line at (a, f(a)); average rate = slope of secant line",
    "Three interpretations: algebraic (limit), geometric (tangent slope), applied (rate of change) all the same derivative",
    "Units rule: (units of f) / (units of x) check every derivative's units for consistency",
    "Velocity vs speed: velocity −20 m/s → speed 20 m/s; the sign gives direction",
    "Second derivative as rate of rate: f''(x) describes concavity and acceleration",
    "Mean Value Theorem: instantaneous rate equals average rate at some interior point c",
    "Common error: f(x) > 0 does not imply f'(x) > 0 one says location, the other says direction",
    "Common error: f'(c) = 0 does not guarantee a local extremum f(x) = x³ at x = 0 is a saddle point",
    "Common error: d/dx (sin(2x)) = 2 cos(2x) the Chain Rule multiplies the inner derivative",
    "Common error: omitting units a derivative of '20' means nothing without '20 what per what'",
    "Common error: confusing the derivative at one point with a constant the derivative is a function, varying with x",
    "Common error: forgetting that the derivative's sign has physical meaning decreasing, cooling, moving backward are all negative derivatives",
  ],
};

export default topic;