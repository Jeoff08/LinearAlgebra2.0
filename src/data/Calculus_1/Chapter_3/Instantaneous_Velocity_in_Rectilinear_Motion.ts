// filename: instantaneous-velocity-in-rectilinear-motion.ts

const topic = {
  id: "instantaneous-velocity-in-rectilinear-motion",
  title: "Instantaneous Velocity in Rectilinear Motion A Calculus Perspective",
  summary:
    "The velocity of an object at an exact instant while moving along a straight line, defined as the derivative of position with respect to time: v(t) = s'(t) = lim(h→0) [s(t+h) − s(t)]/h. This treatment develops the position function, the average-velocity quotient, the limiting process that produces instantaneous velocity, the sign convention for direction, the distinction between velocity and speed, the position–velocity–acceleration hierarchy, the geometry of the tangent line to the position–time graph, and the analysis of motion (turning points, intervals of forward/backward motion, total distance versus displacement).",
  details: `
Instantaneous velocity is the derivative in its original physical setting. Long before the formal definition of the derivative was abstracted, Newton and Leibniz invented the calculus precisely to answer the question: how fast is a moving object travelling at a single, exact instant? Rectilinear motion motion along a straight line is the simplest setting in which this question has a clean answer, and it is the gateway to everything that follows: acceleration, related rates, optimisation, and the kinematics of physics.

The one-sentence idea:

  Instantaneous velocity is the derivative of position with respect to time.

  • Definition:     v(t) = s'(t) = lim(h→0) [s(t + h) − s(t)] / h
  • Average:        v_avg over [t₁, t₂] = [s(t₂) − s(t₁)] / (t₂ − t₁)
  • Hierarchy:      s(t) → v(t) = s'(t) → a(t) = v'(t) = s''(t)
  • Direction:      v > 0 forward, v < 0 backward, v = 0 at rest
  • Speed:          |v(t)| the magnitude, always non-negative

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. RECTILINEAR MOTION THE SETTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rectilinear motion means motion along a straight line. The term comes from the Latin roots:

  • recti = straight
  • linear = line

So rectilinear motion is the motion of a particle along a single spatial axis. It is the simplest form of motion to analyse mathematically because it involves only one spatial dimension position is a single real number, and the only possible change is along that axis. There are no curves, no turns, no second axis to keep track of.

Examples:
  • A car driving along a straight road
  • An elevator moving up or down a vertical shaft
  • A ball thrown vertically upward and falling back down
  • A train on a straight track
  • A person walking in a straight line
  • A piston sliding in a cylinder
  • A block on an inclined plane (with position measured along the incline)

In calculus, we represent the position of the object along the line by a function of time:

  s(t)  =  the signed position of the object at time t.

The word "signed" is important: s(t) is measured from a chosen origin on the line, and its sign tells us on which side of the origin the object currently is. The choice of origin is arbitrary the physics does not depend on it but once chosen, the sign convention is fixed.

The "straight line" assumption is what makes the theory clean:
  • Position is a single number.
  • Velocity has a single signed component its sign tells you direction.
  • Acceleration likewise.

In two or three dimensions, these quantities become vectors, and the analysis generalises but the one-dimensional case is the foundation. Every multi-dimensional motion can be decomposed into one-dimensional components, and the velocity along each axis is exactly the derivative of the corresponding coordinate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE POSITION FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The position function s(t) tells us where the object is at every time t. It is the fundamental description of the motion everything else (velocity, acceleration, turning points) is derived from it.

Worked example: if s(t) = t² + 3t, then at t = 2:

  s(2) = 2² + 3(2) = 4 + 6 = 10.

So at t = 2 seconds, the object is at position 10 (units of distance from the origin).

Units: the units of s depend on the physical setting meters, kilometers, feet, miles, centimeters. Time is almost always in seconds, minutes, or hours, depending on context. The units of velocity will then be distance per time (m/s, km/h, ft/s), and the units of acceleration will be distance per time² (m/s²).

Two things to note about the position function:

  (1) The value s(t) is a signed coordinate, not a distance travelled.
      The object's "distance from origin" is |s(t)|, not s(t) itself.
      The object's "total distance travelled" over an interval is a different
      quantity entirely (§9), computed by integrating |v(t)| or by summing
      the lengths of the monotonic segments.

  (2) The position function must be differentiable (at least where we want
      velocity to exist). A break or corner in s(t) would mean a jump in
      velocity or an undefined velocity physically implausible for a
      macroscopic object.

In applied problems, s(t) is typically given by:

  • Polynomial formulas the simplest and most common in calculus exercises
    (e.g. s(t) = at² + bt + c for constant acceleration, or s(t) = t³ − 6t² + 9t
    for variable acceleration).
  • Trigonometric formulas for oscillatory motion (e.g. s(t) = A sin(ωt + φ)).
  • Exponential formulas for damped or driven motion.
  • Piecewise formulas for motion with a change of regime (e.g. acceleration
    suddenly changing, as in a car shifting gears).
  • Measured data in experimental science, s(t) is a table of numbers, and
    v(t) is approximated by finite differences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. AVERAGE VELOCITY THE QUOTIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before defining instantaneous velocity, we need average velocity the quantity that instantaneous velocity is a limit of.

Average velocity over the time interval [t₁, t₂] is:

  v_avg = Δs / Δt
        = [s(t₂) − s(t₁)] / (t₂ − t₁).

It is the net displacement divided by the elapsed time. Its units are distance per time.

Worked example: s(t) = t², find the average velocity from t = 1 to t = 3.

  s(1) = 1² = 1
  s(3) = 3² = 9

  v_avg = (9 − 1) / (3 − 1) = 8 / 2 = 4 units per second.

The object covers a net displacement of 8 units over 2 seconds, so its average velocity is 4 units/second.

Three important observations about average velocity:

  (1) It is a net quantity.
      If the object goes forward 10 meters and then back 4 meters, the net
      displacement is 6 meters, not 14. The average velocity is (net displacement)
      / (elapsed time), not (total distance) / (elapsed time).

  (2) It does not know anything about the internal structure of the motion.
      In the t = 1 to 3 interval above, s(t) = t² happens to be strictly
      increasing, so average velocity equals average speed. But if the object
      had turned around mid-interval, the average velocity would still be 4,
      even though the object might have spent most of the interval moving
      backward.

  (3) It depends on the choice of interval.
      The average velocity from t = 1 to t = 3 is 4, but from t = 1 to t = 2
      it is (4 − 1)/(2 − 1) = 3, and from t = 2 to t = 3 it is (9 − 4)/(3 − 2) = 5.
      The average velocity is an interval-dependent notion.

This third observation is the conceptual motivation for instantaneous velocity: as the interval shrinks, the average velocity carries finer and finer information about the motion, and in the limit it captures the motion at a single instant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. INSTANTANEOUS VELOCITY THE LIMIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Instantaneous velocity at time t = a is the velocity of the object at that exact instant. It is defined as the limit of average velocities over intervals of shrinking width:

  v(a) = lim(h→0) [s(a + h) − s(a)] / h

Equivalently, using x → a notation:

  v(a) = lim(t→a) [s(t) − s(a)] / (t − a)

Both expressions are the definition of the derivative of s at the point a. So:

  v(a) = s'(a).

The instantaneous velocity is the derivative of position with respect to time.

What the limit captures, intuitively:

  • When h is small, [s(a + h) − s(a)]/h is the average velocity over a very
    short interval starting at a.
  • As h → 0, this average velocity settles down to a limiting value the
    velocity that the object "actually has" at the instant a, free of the
    averaging over any interval.
  • If the function s is smooth at a, the limit exists. If s has a corner at a
    (a jump in velocity physically implausible for a real object but possible
    for a piecewise model), the limit does not exist and velocity is undefined.

Three conceptual points:

  (1) The definition uses a limit, not a substitution.
      Plugging h = 0 directly into [s(a + h) − s(a)]/h gives 0/0 an
      indeterminate form. The limit is what resolves the indeterminacy.

  (2) The instantaneous velocity is a local quantity.
      It depends on the function s only in an arbitrarily small neighbourhood
      of a.

  (3) It is the quantity a speedometer measures.
      A speedometer reading at a particular instant is an attempt to report
      the instantaneous speed |v(t)| of the vehicle at that moment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE LIMIT DEFINITION IN ACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Worked example: s(t) = t², find the instantaneous velocity at t = 3.

  v(3) = lim(h→0) [s(3 + h) − s(3)] / h

  Compute the pieces:

    s(3 + h) = (3 + h)² = 9 + 6h + h²
    s(3)     = 9

  Subtract:

    s(3 + h) − s(3) = (9 + 6h + h²) − 9 = 6h + h²

  Divide by h:

    [s(3 + h) − s(3)] / h = (6h + h²) / h = 6 + h   (valid for h ≠ 0)

  Take the limit:

    v(3) = lim(h→0) (6 + h) = 6.

  So the instantaneous velocity at t = 3 is 6 units per second.

The entire computation hinged on one algebraic step: factoring h out of the numerator so the h in the denominator could be cancelled. This pattern expand, factor, cancel, take the limit is the universal algorithm for limit-definition derivatives of polynomials. After the derivative rules are established, we no longer need to do it by hand, but the limit definition is what justifies the rules.

Second worked example: s(t) = t³, find the instantaneous velocity at t = a (general a).

  s(a + h) = (a + h)³ = a³ + 3a²h + 3ah² + h³
  s(a)     = a³

  Difference:

    s(a + h) − s(a) = 3a²h + 3ah² + h³ = h(3a² + 3ah + h²)

  Divide by h:

    [s(a + h) − s(a)] / h = 3a² + 3ah + h²

  Take the limit:

    v(a) = lim(h→0) (3a² + 3ah + h²) = 3a².

  So v(t) = 3t² for s(t) = t³, matching the Power Rule.

Third worked example (a case where the limit does not exist): s(t) = |t|, at t = 0.

  The difference quotient is:

    [|0 + h| − |0|] / h = |h| / h.

  For h > 0: |h|/h = h/h = 1.
  For h < 0: |h|/h = (−h)/h = −1.

  The left-hand limit is −1, the right-hand limit is +1 not equal. The limit
  does not exist, and velocity is undefined at t = 0. Physically, this describes
  an instantaneous reversal of direction (a V-shaped position graph) a
  discontinuity in velocity, which would require an infinite acceleration.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. USING THE DERIVATIVE RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In practice, we do not use the limit definition for every problem. Once the differentiation rules are established Power Rule, Constant Multiple Rule, Sum Rule, Product Rule, Quotient Rule, Chain Rule, and the derivatives of exponentials and trigonometric functions we differentiate directly:

  v(t) = s'(t).

The limit definition is the foundation, but the rules are the working method.

Worked example: s(t) = 3t³ − 2t² + 5t.

  Differentiate term by term:

    d/dt (3t³) = 9t²
    d/dt (−2t²) = −4t
    d/dt (5t) = 5

  So:

    v(t) = 9t² − 4t + 5.

  At t = 2:

    v(2) = 9(4) − 4(2) + 5 = 36 − 8 + 5 = 33 units per second.

Worked example: s(t) = sin t.

  v(t) = s'(t) = cos t.

  At t = 0: v(0) = 1. At t = π/2: v(π/2) = 0 (turning point). At t = π: v(π) = −1.

  This is simple harmonic motion the object oscillates, and the velocity is
  the derivative of the position.

Worked example: s(t) = e^(−t) (exponential decay of position).

  v(t) = −e^(−t).

  The velocity is always negative (object moving backward) and decays in
  magnitude the object slows as it recedes.

Worked example: s(t) = ln t (t > 0).

  v(t) = 1/t.

  The velocity is positive for all t > 0 and decreases to zero as t → ∞ the
  object keeps moving forward but more and more slowly.

Note on the chain rule: if s(t) = f(g(t)), then v(t) = f'(g(t)) · g'(t). For
example, s(t) = sin(2t) has v(t) = 2 cos(2t). The inner derivative 2 appears as
a factor, and it is dimensionally significant: it changes the rate at which the
motion oscillates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SIGN OF VELOCITY DIRECTION OF MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Instantaneous velocity is a signed quantity. Its sign carries physical meaning:

  • v(t) > 0:  the object is moving in the positive direction
               (to the right, or upward, or in the +x direction).
  • v(t) < 0:  the object is moving in the negative direction
               (to the left, or downward, or in the −x direction).
  • v(t) = 0:  the object is momentarily at rest.

The word "momentarily" is important: v(t) = 0 at a single instant does not mean the object stays at rest. The object is instantaneously stationary like a ball at the top of its trajectory but it may be about to move in either direction, and its acceleration (a(t) = s''(t)) will determine what happens next.

This sign convention is the one that distinguishes velocity from speed (§8). Speed is the magnitude of velocity, always non-negative; velocity includes the direction through its sign.

Graphically, the sign of velocity corresponds to the slope of the tangent to the position–time graph (§11):

  • Positive slope → tangent going up to the right → object moving forward.
  • Negative slope → tangent going down to the right → object moving backward.
  • Zero slope → horizontal tangent → object at rest.

The sign of velocity is what allows us to answer questions like:

  • When is the object moving forward? → when v(t) > 0.
  • When is it moving backward? → when v(t) < 0.
  • When does it turn around? → when v(t) changes sign.

These questions are the heart of motion analysis and are answered in §§9–10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. VELOCITY VS. SPEED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Velocity and speed are related but distinct:

  Velocity:   a signed quantity (a one-dimensional vector).
              Its sign encodes direction along the axis.
              v(t) ∈ ℝ.

  Speed:      a non-negative scalar.
              It is the magnitude of the velocity.
              speed(t) = |v(t)| ≥ 0.

Everyday language blurs the two people say "the car is going 60 mph" without specifying direction but in physics and calculus, the distinction is essential.

Worked example: if v(t) = −15 m/s, then:

  • Velocity is −15 m/s (object moving in the negative direction at 15 m/s).
  • Speed is |−15| = 15 m/s.

Worked example: if v(t) = +15 m/s, then:

  • Velocity is +15 m/s (object moving in the positive direction at 15 m/s).
  • Speed is |+15| = 15 m/s.

The velocity and speed can differ in sign only if v(t) is negative; the speed loses the sign information. This matters for questions about:

  • "How fast is the object moving?" that asks for speed, |v(t)|.
  • "In what direction, and how fast?" that asks for velocity, v(t).
  • "When does the object reach its top speed?" that asks for max of |v(t)|.
  • "When is the object at rest?" that asks for v(t) = 0, which is the same
    condition as speed = 0.

The speedometer in a car measures speed, |v(t)| it does not distinguish forward from backward (which is why it is always non-negative, and why a car reversing at 5 mph shows "5" on the speedometer).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE POSITION → VELOCITY → ACCELERATION HIERARCHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Three functions fully describe rectilinear motion:

  Position:      s(t)               where the object is.
  Velocity:      v(t) = s'(t)       how fast and in what direction.
  Acceleration:  a(t) = v'(t) = s''(t) how the velocity is changing.

The relationships:

  s(t) → v(t) → a(t)      (differentiate)
  s(t) ← v(t) ← a(t)      (integrate, with initial conditions)

The forward direction (differentiation) is unambiguous: given s(t), compute v(t) by differentiating, then a(t) by differentiating again.

The backward direction (integration) requires initial conditions: given a(t), one integration gives v(t) up to a constant v₀; a second integration gives s(t) up to a constant s₀. These constants are the initial velocity and initial position, respectively precisely the data required by a second-order differential equation (§13).

Physical meaning:

  • a(t) > 0: velocity is increasing the object is speeding up if moving
    forward, slowing down if moving backward.
  • a(t) < 0: velocity is decreasing the object is slowing down if moving
    forward, speeding up if moving backward.
  • a(t) = 0: velocity is momentarily constant.

Crucially, acceleration tells us nothing on its own about whether the object is speeding up or slowing down. Speeding up occurs when v(t) and a(t) have the same sign; slowing down occurs when they have opposite signs. This is the motion analogue of the sign analysis that appears throughout calculus (concavity, inflection, second-derivative test).

Standard example of constant acceleration: freely falling body under gravity.

  a(t) = −g (≈ −9.8 m/s², taking upward as positive).

  Integrating once: v(t) = −g t + v₀.
  Integrating again: s(t) = −½ g t² + v₀ t + s₀.

  This is the classical kinematic formula for projectile motion in one dimension.
  It illustrates the complete position–velocity–acceleration relationship.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SIGN ANALYSIS AND TURNING POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The full motion of an object is described by the sign of v(t) across time. To determine when the object moves forward, backward, or turns around, follow this procedure:

  Step 1: Find v(t) = s'(t).
  Step 2: Solve v(t) = 0 to find the turning times.
  Step 3: Determine the sign of v(t) on each interval between turning times.
  Step 4: Interpret:
    • v(t) > 0: moving in positive direction.
    • v(t) < 0: moving in negative direction.
    • At each turning time where v changes sign: the object reverses direction.

Worked example: s(t) = t³ − 6t² + 9t.

  Step 1: v(t) = 3t² − 12t + 9.

  Step 2: Solve v(t) = 0:

    3t² − 12t + 9 = 0
    3(t² − 4t + 3) = 0
    3(t − 1)(t − 3) = 0
    ⇒ t = 1 or t = 3.

  Step 3: Sign of v(t) on the three intervals:

    t < 1:         v(0) = 9 > 0     (positive)
    1 < t < 3:     v(2) = 3(4) − 24 + 9 = −3 < 0     (negative)
    t > 3:         v(4) = 48 − 48 + 9 = 9 > 0     (positive)

  Step 4: Interpretation:

    t ∈ (−∞, 1):          moving in positive direction
    t = 1:                momentarily at rest (turning point)
    t ∈ (1, 3):           moving in negative direction
    t = 3:                momentarily at rest (turning point)
    t ∈ (3, ∞):           moving in positive direction

  The object's motion is:
    forward → stop at t = 1 → backward → stop at t = 3 → forward again.

Notice that the turning points are where the velocity changes sign. They are precisely the critical points of s(t): the local maxima and minima of position. Between turning points, the position function is monotonic (strictly increasing or strictly decreasing), and the velocity has a constant sign.

The sign analysis of v(t) is the motion analogue of the sign analysis of f'(x) in curve sketching the First Derivative Test, transplanted to kinematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE TANGENT LINE AND THE POSITION–TIME GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The geometric content of instantaneous velocity is the slope of the tangent line to the position–time graph.

On the graph of s(t) (position on the vertical axis, time on the horizontal axis):

  • v(t) at time a is the slope of the tangent line to the curve at (a, s(a)).
  • The tangent slope varies continuously as a varies (if s is smooth).
  • A steep positive slope means fast forward motion.
  • A steep negative slope means fast backward motion.
  • A horizontal tangent (slope zero) means momentarily at rest.

The equation of the tangent line at t = a:

  y − s(a) = v(a) · (t − a).

This tangent line is the linearisation of the position function near a:

  s(t) ≈ s(a) + v(a) · (t − a)   for t near a.

Physically: if the object continued at its instantaneous velocity v(a) from time a onward, its position at time t would be exactly s(a) + v(a)(t − a). This is the first-order approximation to the actual trajectory accurate for very short times, increasingly inaccurate for longer ones as acceleration kicks in.

The relationship to the secant line: the average velocity over [a, a + h] is the slope of the secant line through (a, s(a)) and (a + h, s(a + h)). As h → 0, the secant slides toward the tangent, and the average velocity converges to the instantaneous velocity. This is precisely the geometric picture of the derivative.

This connection is what makes the physical concept (velocity) and the mathematical concept (derivative) the same thing: both are slopes of tangent lines, approached as limits of slopes of secant lines.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. DISPLACEMENT VS. DISTANCE TRAVELLED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two related but distinct quantities describe the "amount of motion" of an object:

  Displacement over [t₁, t₂]:   s(t₂) − s(t₁)
                               The net change in position.
                               Can be positive, negative, or zero.

  Distance travelled over [t₁, t₂]:   total length of path travelled.
                                       Always non-negative.
                                       Computed as the integral of |v(t)|:
                                         distance = ∫_{t₁}^{t₂} |v(t)| dt,
                                       or, without integration, by summing the
                                       lengths of the monotonic segments of s(t).

The two quantities differ whenever the object reverses direction inside the interval. For a single monotonic segment, they are equal in magnitude.

Worked example: s(t) = t³ − 6t² + 9t, over the interval [0, 4].

  From §10:
    t ∈ [0, 1): moving forward.
    t ∈ [1, 3): moving backward.
    t ∈ (3, 4]: moving forward.

  Evaluate s at the turning points and endpoints:

    s(0) = 0
    s(1) = 1 − 6 + 9 = 4
    s(3) = 27 − 54 + 27 = 0
    s(4) = 64 − 96 + 36 = 4

  Displacement over [0, 4]:

    s(4) − s(0) = 4 − 0 = 4 units.

  Distance travelled:

    Segment [0, 1]:   forward from s = 0 to s = 4:   distance = 4.
    Segment [1, 3]:   backward from s = 4 to s = 0:  distance = 4.
    Segment [3, 4]:   forward from s = 0 to s = 4:   distance = 4.
    Total: 4 + 4 + 4 = 12 units.

  So displacement is 4, but distance travelled is 12. The object has wandered
  considerably more than its net change of position suggests.

The difference between these two quantities is often the source of subtle
errors in motion problems. A question that asks "how far did the object travel?"
is asking for distance; a question that asks "what is the object's displacement?"
is asking for s(t₂) − s(t₁). Both answers are correct; they answer different
questions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. ACCELERATION AND THE SECOND DERIVATIVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Acceleration is the rate of change of velocity:

  a(t) = v'(t) = s''(t).

It measures how quickly the velocity itself is changing. Its units are distance per time² (m/s², ft/s²). Its sign has physical meaning:

  • a(t) > 0: velocity is increasing.
              If v > 0, object is speeding up.
              If v < 0, object is slowing down (becoming less negative).
  • a(t) < 0: velocity is decreasing.
              If v > 0, object is slowing down.
              If v < 0, object is speeding up (becoming more negative).
  • a(t) = 0: velocity is momentarily constant.

The subtlety: acceleration alone does not say whether the object is speeding up
or slowing down. It depends on the relationship between v and a:

  • v and a have the same sign: speeding up.
  • v and a have opposite signs: slowing down.

This is the kinematic version of the second-derivative test: acceleration is to
velocity what the second derivative is to the first derivative.

Worked example: s(t) = t³ − 6t² + 9t.

  v(t) = 3t² − 12t + 9
  a(t) = 6t − 12 = 6(t − 2)

  Analysis at t = 0, 1, 2, 3, 4:

    t = 0:  v = 9 (positive), a = −12 (negative) → forward, slowing down.
    t = 1:  v = 0 (at rest), a = −6 (negative) → momentarily stopped, about to reverse.
    t = 2:  v = −3 (negative), a = 0 (zero) → backward, momentarily constant speed.
    t = 3:  v = 0 (at rest), a = 6 (positive) → momentarily stopped, about to reverse.
    t = 4:  v = 9 (positive), a = 12 (positive) → forward, speeding up.

  The object slows down and stops at t = 1, then accelerates backward until t = 2,
  then decelerates backward (still moving backward but with decreasing speed) until
  it stops again at t = 3, then accelerates forward from t = 3 onward.

Newton's second law: F = ma = m s''(t). The second derivative is the kinematic
quantity that force directly controls. This is why second-order differential
equations appear everywhere in mechanics (§14).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE DIFFERENTIAL EQUATION OF MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given the acceleration a(t) as a function of time, the full motion is recovered by two integrations, each introducing a constant of integration. These constants are determined by initial conditions.

Standard example: constant acceleration a(t) = −g (free fall, upward positive).

  a(t) = −g
  v(t) = ∫ a(t) dt = −gt + v₀       (v₀ = initial velocity)
  s(t) = ∫ v(t) dt = −½ gt² + v₀ t + s₀    (s₀ = initial position)

Worked example: a ball is thrown upward from ground level (s₀ = 0) with initial
velocity v₀ = 20 m/s. Take g = 10 m/s² (for simplicity).

  s(t) = −½ (10) t² + 20 t = −5t² + 20t
  v(t) = −10t + 20
  a(t) = −10

  Time to apex (v = 0):   −10t + 20 = 0 ⇒ t = 2 seconds.
  Apex height:            s(2) = −20 + 40 = 20 meters.
  Time to return to ground (s = 0):
    −5t² + 20t = 0 ⇒ t(−5t + 20) = 0 ⇒ t = 0 (launch) or t = 4 seconds.
  Impact speed:           |v(4)| = |−40 + 20| = 20 m/s.

The ball rises for 2 seconds, reaches its apex, and falls back down, arriving at
the ground at t = 4 seconds with the same speed it was launched with (a consequence
of energy conservation in constant gravity). The velocity at the apex is 0; the
acceleration is constant −10 m/s² throughout, including at the apex.

The crucial insight: the acceleration determines the entire motion once the two
initial conditions are fixed. This is the physical content of the position–velocity–acceleration
hierarchy the second-order differential equation s''(t) = a(t) has a two-parameter
family of solutions, and the physical motion is a specific member of that family
chosen by the initial state.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. REAL-WORLD EXAMPLE A CAR'S MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose a car's position is given by:

  s(t) = 5t² + 2t  (meters, with t in seconds).

Find:
  (a) The instantaneous velocity at t = 4 s.
  (b) The acceleration at t = 4 s.
  (c) The time when the car is at rest (if any).

  Step 1: Velocity function.

    v(t) = d/dt (5t² + 2t) = 10t + 2.

  Step 2: Velocity at t = 4.

    v(4) = 10(4) + 2 = 42 m/s.

    The car is moving at 42 meters per second in the positive direction at
    exactly t = 4 seconds.

  Step 3: Acceleration function.

    a(t) = d/dt (10t + 2) = 10 m/s².

    Acceleration is constant at 10 m/s² the car speeds up at a steady rate.

  Step 4: Time when at rest.

    v(t) = 0 ⇒ 10t + 2 = 0 ⇒ t = −0.2 seconds.

    Since t = −0.2 is before the start of the motion (t ≥ 0 typically), the
    car is never at rest during t ≥ 0. It is already in motion at t = 0, with
    v(0) = 2 m/s, and accelerates from there.

This is a typical constant-acceleration problem in kinematics. The position
function is quadratic; the velocity is linear; the acceleration is constant. Such
problems appear throughout introductory physics and engineering designing
braking distances, analysing launch trajectories, and estimating travel times.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE FULL PICTURE COMPLETE KINEMATIC ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a position function s(t), the complete analysis of motion involves:

  Step 1: Compute v(t) = s'(t).
  Step 2: Compute a(t) = v'(t) = s''(t).
  Step 3: Find the turning times by solving v(t) = 0.
  Step 4: Determine the sign of v(t) on each interval between turning times.
  Step 5: Interpret the motion: forward, backward, or at rest on each interval.
  Step 6: Identify where the object speeds up or slows down:
    • Speeding up when v and a have the same sign.
    • Slowing down when v and a have opposite signs.
  Step 7: (Optional) Compute displacement and distance over intervals of interest.
  Step 8: (Optional) Find where the object is at a specific position by solving
    s(t) = target.

Worked example full analysis of s(t) = t³ − 6t² + 9t.

  Step 1: v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).
  Step 2: a(t) = 6t − 12 = 6(t − 2).
  Step 3: Turning times: t = 1, t = 3.
  Step 4: Sign of v(t):
    t < 1:         v > 0     (forward)
    1 < t < 3:     v < 0     (backward)
    t > 3:         v > 0     (forward)
  Step 5: Motion: forward, turn at t = 1, backward, turn at t = 3, forward.
  Step 6: Speeding up / slowing down:
    t < 1:         v > 0, a < 0     → slowing down
    1 < t < 2:     v < 0, a < 0     → speeding up (backward, more negative)
    2 < t < 3:     v < 0, a > 0     → slowing down (backward, less negative)
    t > 3:         v > 0, a > 0     → speeding up (forward)
  At t = 2, acceleration is zero the velocity is momentarily constant (in
  fact, v(2) = −3, the minimum of v(t), i.e., the maximum backward speed).

  So the full story: the object moves forward, slowing down until it stops at
  t = 1; then accelerates backward, reaching maximum backward speed at t = 2;
  then decelerates backward, coming to rest again at t = 3; then accelerates
  forward from then on.

This is the complete kinematic picture. Every feature of the motion direction,
speed, turning, speeding up, slowing down is read off from the signs of v(t)
and a(t). It is the motion analogue of full curve sketching: v(t) is to s(t) as
s'(t) is to f(x), and a(t) is to v(t) as s''(t) is to f'(x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing velocity with speed.
    Velocity is signed; speed is not. A velocity of −15 m/s is not "−15 m/s of
    speed" its speed is 15 m/s, in the negative direction.

  Mistake 2: Confusing average velocity with instantaneous velocity.
    The average velocity over [t₁, t₂] is (s(t₂) − s(t₁))/(t₂ − t₁).
    The instantaneous velocity at t = a is lim(h→0) [s(a+h) − s(a)]/h.
    Average velocity does not depend on the internal structure of the motion;
    instantaneous velocity is a pointwise quantity.

  Mistake 3: Forgetting that v(t) = 0 means momentarily at rest, not permanently.
    A ball at the apex of its throw has v = 0 at that instant, but it continues
    moving (downward) immediately afterward. At rest for an instant ≠ at rest
    forever.

  Mistake 4: Confusing displacement with distance travelled.
    Displacement is s(t₂) − s(t₁), signed; distance is the total path length,
    non-negative. They coincide only if the object does not reverse direction.

  Mistake 5: Assuming the object always moves in the positive direction.
    The sign of v(t) must be checked on each interval. Direction changes occur
    at the zeros of v(t).

  Mistake 6: Confusing acceleration with "speeding up".
    Acceleration is the rate of change of velocity. An object with negative
    velocity and negative acceleration is *speeding up* (in the negative
    direction). To determine whether speed increases, compare the signs of v
    and a.

  Mistake 7: Forgetting units.
    Velocity has units of distance per time (m/s, km/h); acceleration has units
    of distance per time² (m/s²). Leaving units off an answer is an error.

  Mistake 8: Solving s'(t) = 0 without verifying the physics.
    The zeros of v(t) give the moments when the object is at rest but not
    every such moment is a genuine turning point. If v(t) has a double zero
    (e.g. v(t) = (t − a)²), the velocity touches zero without changing sign
    the object slows to a stop and then continues in the same direction. This
    is a stationary inflection of position, not a turn.

  Mistake 9: Using the position function's maximum or minimum as "velocity zero".
    The turning points of motion are the local maxima and minima of position,
    but position maxima and minima also occur at endpoints of an interval.
    Always solve v(t) = 0 directly.

  Mistake 10: Substituting a time into s(t) and calling it the velocity.
    s(t) is position, not velocity. Velocity is s'(t). Substituting t = 5 into
    s(t) gives the position at t = 5, not the velocity at t = 5.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Position:              s(t)
    Average velocity:      v_avg = [s(t₂) − s(t₁)] / (t₂ − t₁)
    Instantaneous velocity: v(t) = lim(h→0) [s(t+h) − s(t)]/h = s'(t)
    Speed:                 |v(t)|
    Acceleration:          a(t) = v'(t) = s''(t)

  THE HIERARCHY
    s(t) → v(t) = s'(t) → a(t) = v'(t) = s''(t)     (differentiate)
    s(t) ← v(t) ← a(t)                                  (integrate, with constants)

  SIGN CONVENTIONS
    v > 0:   moving in positive direction
    v < 0:   moving in negative direction
    v = 0:   momentarily at rest
    a > 0:   velocity increasing
    a < 0:   velocity decreasing
    v · a > 0:   speeding up
    v · a < 0:   slowing down

  TURNING POINTS
    Solve v(t) = 0.
    Check that v(t) changes sign at the zero.
    A zero where the sign does not change is NOT a turning point.

  THE GEOMETRY
    v(a) = slope of tangent to s(t) at t = a.
    Tangent line:   y − s(a) = v(a)(t − a).
    Linearisation:  s(t) ≈ s(a) + v(a)(t − a) for t near a.

  CONSTANT ACCELERATION
    a(t) = a₀ (constant)
    v(t) = a₀ t + v₀
    s(t) = ½ a₀ t² + v₀ t + s₀
    Free fall: a₀ = −g ≈ −9.8 m/s² (upward positive).

  DISPLACEMENT VS. DISTANCE
    Displacement over [t₁, t₂]:     s(t₂) − s(t₁)     (signed)
    Distance over [t₁, t₂]:         ∫ |v(t)| dt       (non-negative)
    Equal when the object does not reverse direction.

  STANDARD DERIVATIVES FOR POSITION FUNCTIONS
    d/dt (t^n) = n t^(n−1)
    d/dt (sin t) = cos t
    d/dt (cos t) = −sin t
    d/dt (e^t) = e^t
    d/dt (e^(kt)) = k e^(kt)
    d/dt (ln t) = 1/t

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Instantaneous velocity is the derivative in the setting where the derivative
  was first invented. It is the velocity of an object at one exact instant of
  rectilinear motion, and it is computed as v(t) = s'(t), the rate of change of
  position with respect to time.

The five operational truths:

  1. The instantaneous velocity is a limit of average velocities.
       v(a) = lim(h→0) [s(a + h) − s(a)] / h.
       This is exactly the definition of the derivative. The limiting process
       collapses the average velocity over an interval into the exact velocity
       at a single instant. Every velocity problem is, at bottom, a problem
       about a limit of slopes of secant lines.

  2. Velocity is signed; speed is not.
       v(t) tells you both how fast and in what direction; |v(t)| tells you
       only how fast. The sign of velocity is the one-dimensional analogue of
       direction vector in higher dimensions. It is what allows you to answer
       "where is the object heading?" rather than just "how fast is it going?".

  3. The velocity function carries the full structure of motion.
       Zeros of v(t) → moments of rest.
       Sign changes of v(t) → turning points (reversals of direction).
       Sign of v(t) on intervals → forward or backward motion.
       Magnitude of v(t) → speed.
       This is the First Derivative Test transplanted to kinematics, and it
       describes the motion completely (in one dimension).

  4. The hierarchy s → v → a is differentiation run forward.
       v(t) = s'(t),  a(t) = v'(t) = s''(t).
       Each quantity is the derivative of the previous. Acceleration tells you
       how the velocity is changing; velocity tells you how the position is
       changing. The chain of derivatives encodes the entire kinematic state.

  5. The hierarchy a → v → s is integration run backward, plus initial conditions.
       Given a(t), two integrations produce v(t) and s(t), each carrying a
       constant of integration initial velocity v₀ and initial position s₀.
       This is why the motion of a falling body is determined by its initial
       state and the acceleration due to gravity: those two data plus the
       constant acceleration characterise the entire trajectory.

The connection to the rest of calculus:

  Instantaneous velocity is the original motivating example for the derivative.
  Newton's fluxions were literally velocities of "flowing quantities", and every
  formal definition of the derivative the difference quotient, the limit of
  secant slopes, the tangent-line interpretation traces back to the question of
  how fast a moving object is travelling at a given instant.

  The full conceptual package position, velocity, acceleration, sign analysis,
  speeding up versus slowing down, displacement versus distance is the kinematic
  analogue of curve sketching. It is the same mathematics (sign of the first and
  second derivatives, first derivative test, second derivative test), applied to
  the special case where the independent variable is time and the dependent
  variable is position.

  The single most important formula:
    v(t) = s'(t) = lim(h→0) [s(t + h) − s(t)] / h.
  Every velocity problem reduces to this: differentiate the position, evaluate
  at the given time, and interpret the sign.

  The single most important idea:
    Velocity is the derivative of position. Acceleration is the derivative of
    velocity. Everything else in one-dimensional kinematics follows.
  `,
  examples: [
    "s(t) = t²: average velocity from t = 1 to t = 3 is (9 − 1)/(3 − 1) = 4",
    "s(t) = t²: instantaneous velocity at t = 3 via limit definition: v(3) = 6",
    "s(t) = t³: instantaneous velocity at t = a via limit definition: v(a) = 3a²",
    "s(t) = 3t³ − 2t² + 5t → v(t) = 9t² − 4t + 5; at t = 2, v(2) = 33",
    "s(t) = t³ − 6t² + 9t → v(t) = 3(t−1)(t−3); at rest at t = 1 and t = 3",
    "s(t) = t³ − 6t² + 9t → motion: forward before t = 1, backward 1 < t < 3, forward after t = 3",
    "s(t) = t³ − 6t² + 9t → a(t) = 6(t − 2); at t = 2, velocity is minimum (−3), object at maximum backward speed",
    "s(t) = t³ − 6t² + 9t → displacement on [0, 4] is 4; distance travelled is 12",
    "s(t) = 5t² + 2t → v(t) = 10t + 2; at t = 4, v = 42 m/s; a(t) = 10 m/s² (constant)",
    "s(t) = sin t → v(t) = cos t; simple harmonic motion",
    "s(t) = e^(−t) → v(t) = −e^(−t); object moving backward and slowing",
    "s(t) = ln t (t > 0) → v(t) = 1/t; positive velocity decreasing to zero",
    "Free fall: a(t) = −g ⇒ v(t) = −gt + v₀, s(t) = −½gt² + v₀t + s₀",
    "Ball thrown up at 20 m/s from ground: s(t) = −5t² + 20t; apex at t = 2s, height 20 m; returns to ground at t = 4s, speed 20 m/s",
    "Speed = |v(t)|: velocity −15 m/s has speed 15 m/s",
    "v · a > 0 → speeding up; v · a < 0 → slowing down",
    "Tangent line to s(t) at t = a: y − s(a) = v(a)(t − a); linearisation s(t) ≈ s(a) + v(a)(t − a)",
    "s(t) = |t| at t = 0: velocity undefined (corner in position graph, infinite acceleration required)",
    "Common error: v(t) = 0 means momentarily at rest, not permanently a ball at the apex of its throw still moves afterward",
    "Common error: displacement is signed; distance travelled is not they differ when direction reverses",
    "Common error: acceleration ≠ 'speeding up'; acceleration has its own sign, and the sign relation v · a determines whether the object speeds up",
    "Procedure: find v(t), solve v(t) = 0 for turning times, sign-analyse v(t), interpret motion on each interval",
  ],
};

export default topic;