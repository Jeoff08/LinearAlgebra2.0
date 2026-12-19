// filename: antidifferentiation-and-rectilinear-motion-calculus.ts

const topic = {
  id: "antidifferentiation-and-rectilinear-motion-calculus",
  title: "Antidifferentiation and Rectilinear Motion A Calculus Perspective",
  summary:
    "Rectilinear motion is motion along a straight line, described by position s(t), velocity v(t) = s'(t), and acceleration a(t) = v'(t) = s''(t). Antidifferentiation is the reverse process that recovers velocity from acceleration and position from velocity. This topic develops the antidifferentiation workflow applied to motion: sign conventions (direction along the line), initial value problems with initial position and initial velocity, distance versus displacement, speed versus velocity, the standard constant-acceleration kinematics equations, and the full pipeline from acceleration data to a complete description of motion. It also connects the motion hierarchy to the Fundamental Theorem of Calculus, where displacement is the definite integral of velocity.",
  details: `
Rectilinear motion is motion along a straight line. At every instant, the moving object has a position, a velocity, and an acceleration, all measured along that line. The relationships

  v(t) = s'(t)        velocity is the derivative of position
  a(t) = v'(t) = s''(t)  acceleration is the derivative of velocity

are the forward (differential) direction. **Antidifferentiation** is the reverse direction:

  v(t) = ∫ a(t) dt + C₁     velocity is the antiderivative of acceleration
  s(t) = ∫ v(t) dt + C₂     position is the antiderivative of velocity

This topic is the applied face of antidifferentiation: the constants C₁ and C₂ are the initial velocity and the initial position, the sign conventions encode direction along the line, and the full motion is recovered from a rate law plus two initial conditions. It is also the cleanest applied setting for the Fundamental Theorem of Calculus: the displacement over an interval is the definite integral of velocity, and the accumulated distance is the integral of speed.

  • Position:      s(t)              where the object is on the line
  • Velocity:      v(t) = s'(t)      signed rate of change of position
  • Acceleration:  a(t) = v'(t)      signed rate of change of velocity
  • Antidifferentiation: a(t) → v(t) → s(t), with one constant per step.
  • Key distinction: displacement ≠ distance; velocity ≠ speed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MOTION HIERARCHY POSITION, VELOCITY, ACCELERATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rectilinear motion is described by three related functions of time:

  s(t)   position      (signed distance from a fixed reference point on the line)
  v(t)   velocity      v(t) = s'(t)   (signed rate of change of position)
  a(t)   acceleration  a(t) = v'(t) = s''(t)   (signed rate of change of velocity)

The word **signed** is essential. The object moves on a line, and the line has a positive direction (usually to the right or upward) and a negative direction (left or downward). Position, velocity, and acceleration are all measured with respect to that direction:

  s(t) > 0   object is on the positive side of the reference point
  s(t) < 0   object is on the negative side
  v(t) > 0   object is moving in the positive direction
  v(t) < 0   object is moving in the negative direction
  v(t) = 0   object is momentarily at rest
  a(t) > 0   velocity is increasing (either speeding up in + direction or slowing down in − direction)
  a(t) < 0   velocity is decreasing (either slowing down in + direction or speeding up in − direction)

The differentiation direction of the hierarchy:

  s(t)  --differentiate-->  v(t) = s'(t)  --differentiate-->  a(t) = v'(t)

The antidifferentiation direction (the subject of this topic):

  a(t)  --antidifferentiate-->  v(t) = ∫ a(t) dt + C₁  --antidifferentiate-->  s(t) = ∫ v(t) dt + C₂

The hierarchy is the core structure of the topic. Every motion problem is either a differentiation problem (given s(t), find v and a), an antidifferentiation problem (given a(t), find v and s), or a mixed problem (some combination). The antidifferentiation direction requires **initial conditions** the constants C₁ and C₂ must be determined by knowledge of v and s at some fixed time (usually t = 0).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SIGN CONVENTIONS THE GEOMETRY OF THE LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Rectilinear motion problems always begin by fixing a coordinate system on the line:

  • Choose an **origin** (the reference point s = 0).
  • Choose a **positive direction** (the direction in which s increases).

All subsequent signs refer to this choice. The sign of each quantity tells you its direction:

  POSITION s(t):
    s > 0     the object is to the positive side of the origin
    s < 0     the object is to the negative side
    s = 0     the object is at the origin

  VELOCITY v(t):
    v > 0     the object is moving in the positive direction
    v < 0     the object is moving in the negative direction
    v = 0     the object is instantaneously at rest (a turning point)

  ACCELERATION a(t):
    a > 0     velocity is increasing (becoming more positive, or less negative)
    a < 0     velocity is decreasing (becoming more negative, or less positive)

The subtle part is the relationship between the signs of v and a:

  • v and a have the SAME sign  ⇒  speed is increasing (the object is speeding up).
  • v and a have OPPOSITE signs ⇒  speed is decreasing (the object is slowing down).
  • either v or a is zero        ⇒  the object is momentarily at rest (v = 0)
                                     or has momentarily constant velocity (a = 0).

Examples:

  v = 5, a = 3:     moving in + direction, accelerating in + direction ⇒ speeding up.
  v = 5, a = −3:    moving in + direction, accelerating in − direction ⇒ slowing down.
  v = −5, a = −3:   moving in − direction, accelerating in − direction ⇒ speeding up.
  v = −5, a = 3:    moving in − direction, accelerating in + direction ⇒ slowing down.
  v = 0, a ≠ 0:     momentarily at rest; a decides whether it turns (a ≠ 0) or just pauses.
  a = 0:            velocity is momentarily constant (uniform motion at that instant).

Sign conventions are the source of nearly every motion error. Reading them correctly and remembering that "speeding up" depends on the signs of v and a together is the essential skill of rectilinear motion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE ANTIDIFFERENTIATION WORKFLOW FOR MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Given a(t), v(t), or s(t) or some combination the workflow is:

  Case A: Given a(t), find v(t) and s(t).

    Step 1 Antidifferentiate a(t) to get v(t) = ∫ a(t) dt + C₁.
    Step 2 Use the initial velocity v(0) = v₀ (or v(t₀) = v₁) to solve for C₁.
    Step 3 Antidifferentiate v(t) to get s(t) = ∫ v(t) dt + C₂.
    Step 4 Use the initial position s(0) = s₀ (or s(t₀) = s₁) to solve for C₂.
    Step 5 Write the complete motion functions v(t) and s(t).

  Case B: Given v(t), find s(t) and a(t).

    Step 1 Antidifferentiate v(t) to get s(t) = ∫ v(t) dt + C.
    Step 2 Use the initial position s(0) = s₀ to solve for C.
    Step 3 Differentiate v(t) to get a(t) = v'(t).
    Step 4 Write the complete motion functions.

  Case C: Given s(t), find v(t) and a(t).

    Step 1 Differentiate s(t) to get v(t) = s'(t).
    Step 2 Differentiate v(t) to get a(t) = v'(t).

  Case D: Mixed some information at one time, some at another.
    Use the undetermined constants and the given conditions as an
    over-determined system, solved simultaneously.

The general principle: **every antidifferentiation introduces one constant, and every initial condition fixes one**. For a second-order problem (a(t) given, s(t) sought), two antidifferentiations require two initial conditions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. WORKED EXAMPLE CONSTANT ACCELERATION (THE KINEMATIC EQUATION)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The classic constant-acceleration problem:

  Given:  a(t) = −g (constant acceleration, e.g., free fall)
  Initial conditions:  v(0) = v₀,  s(0) = s₀

  Step 1 Velocity:
    v(t) = ∫ (−g) dt = −gt + C₁.
    v(0) = v₀  ⇒  C₁ = v₀.
    v(t) = −gt + v₀.

  Step 2 Position:
    s(t) = ∫ (−gt + v₀) dt = −(g/2)t² + v₀ t + C₂.
    s(0) = s₀  ⇒  C₂ = s₀.
    s(t) = −(g/2)t² + v₀ t + s₀.

This is the standard kinematic equation:

  s(t) = s₀ + v₀ t − (1/2) g t²
  v(t) = v₀ − g t

Every constant-acceleration motion is a special case of this result. For example, a ball thrown upward with initial velocity v₀ and initial height s₀ follows this trajectory until it hits the ground or another barrier.

Two additional kinematic equations follow by eliminating t or g between s(t) and v(t):

  v² = v₀² + 2a(s − s₀)     (eliminate t)
  s − s₀ = (v₀ + v)t / 2     (average velocity × time)

These are the standard kinematic equations. They are not independent all three come from antidifferentiating constant acceleration and using the initial conditions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE NON-CONSTANT ACCELERATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When acceleration is not constant, the kinematics equations do not apply; the full antidifferentiation workflow must be used.

  Given:  a(t) = 6t (acceleration grows linearly with time)
  Initial conditions:  v(0) = 2,  s(0) = 0

  Step 1 Velocity:
    v(t) = ∫ 6t dt = 3t² + C₁.
    v(0) = 2  ⇒  C₁ = 2.
    v(t) = 3t² + 2.

  Step 2 Position:
    s(t) = ∫ (3t² + 2) dt = t³ + 2t + C₂.
    s(0) = 0  ⇒  C₂ = 0.
    s(t) = t³ + 2t.

  Analysis:
    v(t) = 3t² + 2 > 0 for all t ⇒ the object is always moving in the positive direction.
    a(t) = 6t > 0 for t > 0, a(t) < 0 for t < 0, a(0) = 0.
    For t > 0: v > 0 and a > 0 ⇒ speeding up.
    For t < 0: v > 0 (since 3t² + 2 > 0) and a < 0 ⇒ slowing down.
    At t = 0: acceleration is zero, so velocity is momentarily constant (uniform
    at that instant), but the object continues to move.

This example shows the full pipeline: antidifferentiate twice, apply two initial conditions, then interpret the signs.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DISPLACEMENT VERSUS DISTANCE THE TWO TRAVEL MEASURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two different measures of "how far" are used in rectilinear motion:

  DISPLACEMENT over [a, b]:
    Δs = s(b) − s(a)
    The signed change in position. Positive if the object ends up to the right of
    where it started; negative if it ends up to the left; zero if it returns.

    Computed by the definite integral:
      Δs = ∫ from a to b v(t) dt

  DISTANCE TRAVELED over [a, b]:
    D = ∫ from a to b |v(t)| dt
    The total length of the path followed, regardless of direction. Always
    non-negative. Includes backtracking.

The distinction matters whenever the object changes direction (v changes sign):

  Example:  v(t) = t on [0, 2].
    Displacement:     ∫ from 0 to 2 t dt = [t²/2] from 0 to 2 = 2.
    Distance:         ∫ from 0 to 2 |t| dt = ∫ from 0 to 2 t dt = 2 (no sign change).
    Here they are equal because v ≥ 0 throughout.

  Example:  v(t) = t on [−1, 1].
    Displacement:     ∫ from −1 to 1 t dt = [t²/2] from −1 to 1 = 0.
    Distance:         ∫ from −1 to 1 |t| dt = ∫ from −1 to 0 (−t) dt + ∫ from 0 to 1 t dt = 1/2 + 1/2 = 1.
    Displacement 0 (the object returns to its starting point) but distance 1
    (it traveled 1 unit in total: half backward and half forward).

The distinction is critical in every applied motion problem. "How far did the object travel?" asks for distance; "where is the object now?" asks for position, which depends on displacement. In a problem, the question wording determines which integral to compute.

For a position function s(t) with velocity v(t) = s'(t), both quantities can also be computed by tracking the object's trajectory but the definite integrals are the direct calculus formulation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SPEED VERSUS VELOCITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two related but distinct quantities:

  VELOCITY v(t) = s'(t)   signed; tells direction and rate of change of position.
  SPEED |v(t)|            non-negative; tells only the rate of motion, not direction.

The distinction matters:

  • When the object reverses direction, velocity changes sign but speed remains
    non-negative.

  • Distance traveled over [a, b] is ∫ |v(t)| dt (the integral of speed),
    while displacement is ∫ v(t) dt (the integral of velocity).

  • A problem that asks for "the speed of the object at t = 3" wants |v(3)|.
    A problem that asks for "the velocity at t = 3" wants v(3), with the sign.

In the kinematic equations:

  s(t) = s₀ + v₀ t − (1/2) g t²
  v(t) = v₀ − g t
  speed(t) = |v₀ − g t|

The speed is the absolute value of velocity, so the object is momentarily at rest (speed 0) when v(t) = 0. The maximum speed on an interval is the maximum of |v(t)|, not the maximum of v(t) they can occur at different times if v changes sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. FINDING EXTREMA OF MOTION CRITICAL POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Once v(t) and a(t) are known, extrema questions are answered by the standard calculus toolkit:

  Maximum or minimum position:
    Solve v(t) = s'(t) = 0 for critical times.
    Classify with a(t) = v'(t):  a < 0 ⇒ local maximum;  a > 0 ⇒ local minimum.
    Compare with endpoint positions if the interval is closed.

  Maximum or minimum velocity:
    Solve a(t) = v'(t) = 0 for critical times.
    Compare with endpoint velocities.

  Maximum or minimum speed:
    Consider both v(t) = 0 (where speed = 0, a minimum) and a(t) = 0 (where
    velocity is constant, a possible speed extremum). Also check whether v
    changes sign, because speed = |v| is minimized where v = 0 and can be
    maximized where |v| is greatest.

  Turning points:
    Solve v(t) = 0. These are the instants when the object reverses direction.
    Between consecutive turning points, the object moves monotonically.

Example s(t) = t³ − 6t² + 9t on [0, 5]:

  v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).
  Critical times: t = 1 and t = 3.
  a(t) = 6t − 12.
    a(1) = −6 < 0  ⇒  local maximum of s at t = 1.
    a(3) = 6 > 0   ⇒  local minimum of s at t = 3.
  s(0) = 0, s(1) = 4, s(3) = 0, s(5) = 20.
    Maximum position on [0, 5]: s(5) = 20.
    Minimum position on [0, 5]: s(0) = 0 and s(3) = 0 (both).
  Turning points at t = 1 and t = 3 (v changes sign at both).
  Distance on [0, 5]:
    ∫ from 0 to 1 |v| dt + ∫ from 1 to 3 |v| dt + ∫ from 3 to 5 |v| dt
    = [positive] + [negative sign-flipped] + [positive]
    Computed term by term.

This example shows how the standard optimization and definite-integral techniques apply directly to motion once the antidifferentiation has produced v(t) and s(t).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE A COMPLETE MOTION ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  An object moves along a line with acceleration a(t) = 2t − 4, initial velocity v(0) = 3, and initial position s(0) = −2. Analyse the motion over t ≥ 0.

  Part 1 Velocity:
    v(t) = ∫ (2t − 4) dt = t² − 4t + C₁.
    v(0) = 3  ⇒  C₁ = 3.
    v(t) = t² − 4t + 3 = (t − 1)(t − 3).

  Part 2 Position:
    s(t) = ∫ (t² − 4t + 3) dt = t³/3 − 2t² + 3t + C₂.
    s(0) = −2  ⇒  C₂ = −2.
    s(t) = t³/3 − 2t² + 3t − 2.

  Part 3 Turning points (where v(t) = 0):
    (t − 1)(t − 3) = 0  ⇒  t = 1 and t = 3.
    v > 0 for t < 1, v < 0 for 1 < t < 3, v > 0 for t > 3.
    The object reverses direction at t = 1 and at t = 3.

  Part 4 Extrema of position:
    s(0) = −2, s(1) = 1/3 − 2 + 3 − 2 = −2/3, s(3) = 9 − 18 + 9 − 2 = −2.
    Local maximum at t = 1: s = −2/3.
    Local minimum at t = 3: s = −2.
    (Check with a(t) = 2t − 4: a(1) = −2 < 0 ⇒ maximum; a(3) = 2 > 0 ⇒ minimum.)

  Part 5 Speeding up and slowing down:
    a(t) = 2t − 4. a(t) < 0 for t < 2, a(t) > 0 for t > 2.
    Signs:
      0 < t < 1:   v > 0, a < 0 ⇒ slowing down.
      1 < t < 2:   v < 0, a < 0 ⇒ speeding up (in the negative direction).
      2 < t < 3:   v < 0, a > 0 ⇒ slowing down.
      t > 3:       v > 0, a > 0 ⇒ speeding up (in the positive direction).

  Part 6 Displacement vs distance on [0, 4]:
    Displacement: s(4) − s(0) = (64/3 − 32 + 12 − 2) − (−2) = (64/3 − 22) + 2 = 64/3 − 20 = 4/3.
    Distance:
      From t = 0 to 1: s(1) − s(0) = −2/3 − (−2) = 4/3.
      From t = 1 to 3: |s(3) − s(1)| = |−2 − (−2/3)| = 4/3.
      From t = 3 to 4: s(4) − s(3) = 4/3 − (−2) = 10/3.
      Total distance = 4/3 + 4/3 + 10/3 = 18/3 = 6.
    Displacement = 4/3;  distance = 6.

  Part 7 Speed at t = 2:
    v(2) = 4 − 8 + 3 = −1, so speed = |v(2)| = 1.

This example demonstrates every skill of the topic: antidifferentiation in both directions, initial conditions, turning points, extrema, speeding-up/slowing-down analysis, displacement versus distance, and speed versus velocity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE FUNDAMENTAL THEOREM OF CALCULUS IN MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The connection to the Fundamental Theorem of Calculus is direct:

  Displacement over [a, b]:
    ∫ from a to b v(t) dt = s(b) − s(a)
    (This is FTC Part 2 applied to v(t) = s'(t).)

  Velocity change over [a, b]:
    ∫ from a to b a(t) dt = v(b) − v(a)
    (This is FTC Part 2 applied to a(t) = v'(t).)

Both identities are the motion form of the Fundamental Theorem: the definite integral of a rate is the net change in the quantity.

  Velocity is the antiderivative of acceleration, so the net change in velocity
    is the integral of acceleration.

  Position is the antiderivative of velocity, so the net change in position
    is the integral of velocity.

The FTC Part 1 in motion form:

  If s(t) = s(a) + ∫ from a to t v(τ) dτ,
  then s'(t) = v(t).

The accumulated velocity from a to t, added to the initial position, gives the position at t. This is the fundamental identification: antidifferentiation and accumulation are the same operation.

The FTC is the reason antidifferentiation is central to motion: it converts every "how much has accumulated" question (how far has the object moved, how much has velocity changed) into an antidifferentiation plus an endpoint subtraction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE ACCELERATION FORMULA FOR CONSTANT GRAVITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In free fall near the Earth's surface, acceleration due to gravity is approximately constant:

  a(t) = −g       with g ≈ 9.8 m/s²  (or 32 ft/s²)

The minus sign depends on the sign convention: if upward is positive, gravity is downward (negative); if downward is positive, gravity is positive. The convention must be stated explicitly, and the sign of g must match.

Antidifferentiating twice with initial conditions:

  v(t) = v₀ − g t
  s(t) = s₀ + v₀ t − (1/2) g t²

Standard questions from this model:

  • Time to reach maximum height:  v(t) = 0 ⇒ t = v₀ / g.
  • Maximum height:               s(v₀/g) = s₀ + v₀²/(2g).
  • Time to return to initial height: s(t) = s₀ ⇒ t = 2v₀/g.
  • Impact speed (from height h): v = √(2gh).

Each of these is a direct consequence of antidifferentiating the constant acceleration, applying the initial conditions, and solving the resulting algebraic equations.

Worked example a ball thrown upward at 20 m/s from a 5-meter platform:

  s(t) = 5 + 20t − 4.9 t²
  v(t) = 20 − 9.8 t

  Maximum height:  v(t) = 0  ⇒  t = 20/9.8 ≈ 2.04 s.
  s(2.04) = 5 + 20(2.04) − 4.9(2.04)² ≈ 5 + 40.8 − 20.4 = 25.4 m.

  Return to ground:  s(t) = 0  ⇒  5 + 20t − 4.9t² = 0.
  Quadratic formula:  t = [20 ± √(400 + 98)] / 9.8 ≈ [20 ± 22.3] / 9.8.
  Positive root:  t ≈ 4.32 s.

  Impact velocity:  v(4.32) = 20 − 9.8(4.32) ≈ 20 − 42.3 = −22.3 m/s.
  Impact speed:  |−22.3| = 22.3 m/s.

Every quantity is obtained by antidifferentiation plus algebra. The kinematics equations are the closed-form results.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. COMMON MISTAKES IN MOTION PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing position and displacement.
    Position is s(t) where the object is.
    Displacement is s(b) − s(a) the net change.
    These are different quantities; both are useful, but only one is "where
    the object is."

  Mistake 2: Confusing displacement and distance.
    Displacement: ∫ v(t) dt (signed).
    Distance:     ∫ |v(t)| dt (non-negative).
    They agree only when v does not change sign on the interval.

  Mistake 3: Forgetting to use both initial conditions.
    A second-order problem (a(t) given, s(t) sought) requires both v(0) and s(0).
    Using only one leaves a constant undetermined.

  Mistake 4: Wrong sign for g.
    If upward is positive, g is negative in the acceleration.
    If downward is positive, g is positive.
    State the convention, then use it consistently.

  Mistake 5: Misreading "speeding up" vs "slowing down."
    Speeding up depends on the signs of v and a together, not on the sign of a alone.
    v and a same sign ⇒ speeding up; opposite sign ⇒ slowing down.

  Mistake 6: Forgetting that "momentarily at rest" does not mean "stays at rest."
    v(t) = 0 at an instant, but a(t) ≠ 0 means the velocity continues to change,
    so the object turns around. A true rest state requires both v = 0 and a = 0.

  Mistake 7: Using the kinematics equations when acceleration is not constant.
    s = s₀ + v₀t + (1/2)at² is valid only for constant a.
    For non-constant a, antidifferentiate the full a(t).

  Mistake 8: Missing the constant C in an intermediate step.
    v(t) = ∫ a(t) dt + C₁ and s(t) = ∫ v(t) dt + C₂. Both constants are
    required dropping one breaks the initial conditions.

  Mistake 9: Using t instead of the initial time in an initial condition.
    "v(0) = v₀" uses t = 0. If the motion starts at t = t₀, the condition is
    "v(t₀) = v₁," and the constant is determined using t = t₀, not t = 0.

  Mistake 10: Computing speed as v(t) instead of |v(t)|.
    Speed is |v(t)|. A negative v(t) is a velocity, not a speed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. FULL WORKED EXAMPLE FREE FALL WITH SIGN CONVENTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem:  A stone is dropped from a cliff 45 meters high. Take the downward
direction as positive, with the ground at s = 45 and the release point at s = 0.
Take g = 9.8 m/s² downward. Find:
  (a) the time to hit the ground;
  (b) the impact velocity;
  (c) the distance traveled.

  Setup:  downward is positive, so a(t) = +9.8.
  Initial conditions:  s(0) = 0, v(0) = 0 (dropped from rest).

  Part (a) Velocity and position:
    v(t) = ∫ 9.8 dt = 9.8 t + C₁.
    v(0) = 0  ⇒  C₁ = 0.   v(t) = 9.8 t.

    s(t) = ∫ 9.8 t dt = 4.9 t² + C₂.
    s(0) = 0  ⇒  C₂ = 0.   s(t) = 4.9 t².

  Part (b) Time to hit the ground:
    s(t) = 45  ⇒  4.9 t² = 45  ⇒  t² = 45 / 4.9 ≈ 9.18  ⇒  t ≈ 3.03 s.

  Part (c) Impact velocity:
    v(3.03) = 9.8(3.03) ≈ 29.7 m/s (downward, since downward is positive).
    Impact speed = 29.7 m/s.

  Part (d) Distance traveled:
    Since the stone moves monotonically downward (v ≥ 0 throughout), distance
    equals displacement:
      distance = s(3.03) − s(0) = 45 − 0 = 45 m.
    (The distance traveled is the cliff height, as expected.)

  Sanity check via the energy formula:
    v² = 2 g h = 2 · 9.8 · 45 = 882, so v = √882 ≈ 29.7 m/s.  ✔
    (This matches the antidifferentiation result.)

This example shows the sign-convention discipline: because downward was chosen as positive, g enters with a plus sign and velocities come out positive at impact. The same problem with upward positive would have a(t) = −9.8, s(0) = 45, and v impact ≈ −29.7 the physics is identical, but the signs are flipped.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. CONNECTION TO THE ANTIDIFFERENTIATION TABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every motion problem uses the standard antiderivatives:

  ∫ t^n dt = t^(n+1)/(n+1) + C     (for polynomial accelerations and velocities)
  ∫ (1/t) dt = ln|t| + C            (for velocity laws with a 1/t term)
  ∫ e^(kt) dt = (1/k) e^(kt) + C    (for exponential accelerations)
  ∫ sin(kt) dt = −(1/k) cos(kt) + C (for oscillatory accelerations)
  ∫ cos(kt) dt = (1/k) sin(kt) + C  (for oscillatory accelerations)
  ∫ (constant) dt = (constant)·t + C (for constant acceleration)

The pattern: motion problems ask you to antidifferentiate a given acceleration or velocity, and the standard table supplies the answer. The motion context adds the initial conditions and the physical interpretation.

For example:

  a(t) = 6t² + 4t − 2   ⇒   v(t) = 2t³ + 2t² − 2t + C₁
  a(t) = sin(t)         ⇒   v(t) = −cos(t) + C₁
  a(t) = e^(−t)         ⇒   v(t) = −e^(−t) + C₁
  a(t) = 1/t            ⇒   v(t) = ln|t| + C₁

In each case, the antidifferentiation table handles the integration, and the initial condition fixes the constant. There is no new integration technique in motion problems only the standard table plus initial value bookkeeping.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. RECTILINEAR MOTION IN DIFFERENTIAL EQUATION FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The motion relationships are differential equations:

  ds/dt = v(t)
  dv/dt = a(t)
  d²s/dt² = a(t)

Each is solved by antidifferentiation. The motion form is the simplest differential equation setting:

  • a(t) given explicitly (a function of t): solve by integrating once for v, twice for s.
  • a(s) given as a function of position: solve by the substitution trick
    v dv = a ds, which is the "v dv = a ds" identity from the chain rule.
  • a(v) given as a function of velocity: separable equation.

The first form is the most common in a first course. The second and third are studied in differential equations. All three rest on antidifferentiation as the solution method.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MOTION HIERARCHY
    s(t)   position
    v(t) = s'(t)   velocity
    a(t) = v'(t) = s''(t)   acceleration
    Differentiation:  s → v → a.
    Antidifferentiation:  a → v → s.

  SIGN CONVENTIONS
    s > 0          positive side of origin
    s < 0          negative side
    v > 0          moving in positive direction
    v < 0          moving in negative direction
    v = 0          momentarily at rest (turning point)
    a > 0          velocity increasing
    a < 0          velocity decreasing
    v, a same sign ⇒ speeding up
    v, a opposite signs ⇒ slowing down

  ANTIDIFFERENTIATION WORKFLOW
    1. v(t) = ∫ a(t) dt + C₁  (use v(0) = v₀ for C₁)
    2. s(t) = ∫ v(t) dt + C₂  (use s(0) = s₀ for C₂)

  CONSTANT ACCELERATION
    v(t) = v₀ + a t
    s(t) = s₀ + v₀ t + (1/2) a t²
    v² = v₀² + 2a(s − s₀)

  FREE FALL (downward positive, g > 0)
    a(t) = g
    v(t) = v₀ + g t
    s(t) = s₀ + v₀ t + (1/2) g t²

  FREE FALL (upward positive, g > 0)
    a(t) = −g
    v(t) = v₀ − g t
    s(t) = s₀ + v₀ t − (1/2) g t²

  DISPLACEMENT vs DISTANCE
    Displacement over [a, b]:  s(b) − s(a) = ∫ from a to b v(t) dt
    Distance over [a, b]:      ∫ from a to b |v(t)| dt

  VELOCITY vs SPEED
    Velocity:  v(t)   (signed)
    Speed:     |v(t)| (non-negative)

  TURNING POINTS
    Solve v(t) = 0. Between consecutive turning points, motion is monotonic.

  EXTREMA
    Max/min position:  solve v(t) = 0, classify with a(t).
    Max/min velocity:  solve a(t) = 0.
    Max/min speed:     solve v(t) = 0 and a(t) = 0; compare endpoints.

  FUNDAMENTAL THEOREM OF CALCULUS
    Displacement = ∫ from a to b v(t) dt = s(b) − s(a)
    Velocity change = ∫ from a to b a(t) dt = v(b) − v(a)

  COMMON MISTAKES
    Confusing position and displacement; confusing displacement and distance;
    forgetting an initial condition; wrong sign for g; misreading "speeding up"
    vs "slowing down"; using constant-acceleration equations when a is not
    constant; dropping the constant of integration; using v instead of |v| for
    speed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Rectilinear motion is antidifferentiation in its most concrete setting.
  Acceleration is the derivative of velocity, velocity is the derivative of
  position; antidifferentiation reverses both steps, with one constant per step.

The five operational truths:

  1. The motion hierarchy has two directions.
       Downward (differentiation): s → v → a.
       Upward (antidifferentiation): a → v → s.
     Every motion problem is one direction or the other, or a combination.

  2. Each antidifferentiation introduces one constant.
       v(t) = ∫ a(t) dt + C₁, then s(t) = ∫ v(t) dt + C₂.
       A second-order problem requires two initial conditions initial velocity
       and initial position to determine both constants.

  3. Signs carry the physical meaning.
       Velocity is signed (direction along the line); acceleration is signed;
       position is signed. The sign of v tells direction of motion; the signs
       of v and a together tell whether the object is speeding up or slowing
       down. Speed is |v(t)|, always non-negative.

  4. Displacement and distance are different.
       Displacement = ∫ v(t) dt = s(b) − s(a).  Distance = ∫ |v(t)| dt.
       They agree only when velocity does not change sign on the interval.

  5. The Fundamental Theorem of Calculus makes the motion integrals computable.
       Displacement over [a, b] is s(b) − s(a) the endpoint evaluation of
       the position antiderivative. Velocity change is v(b) − v(a). Every
       "how much has changed" question in motion is an antiderivative evaluated
       at the endpoints, which is exactly what the FTC provides.

Rectilinear motion is where the abstract antiderivative acquires physical meaning.
The constant of integration becomes the initial position or velocity; the family
of antiderivatives becomes the family of possible motions consistent with a given
acceleration; and the Fundamental Theorem turns each antiderivative into a
prediction of total displacement or total distance. Master the antidifferentiation
workflow, the sign conventions, and the displacement–distance distinction, and
every rectilinear motion problem becomes a mechanical application of the
antidifferentiation table plus algebra.
  `,
  examples: [
    "Motion hierarchy: s(t) position, v(t) = s'(t) velocity, a(t) = v'(t) acceleration",
    "Antidifferentiation direction: v(t) = ∫a(t)dt + C₁, s(t) = ∫v(t)dt + C₂",
    "Constant acceleration a(t) = −g with v(0) = v₀, s(0) = s₀ ⇒ v(t) = v₀ − gt, s(t) = s₀ + v₀t − (g/2)t²",
    "Kinematics equation: v² = v₀² + 2a(s − s₀)",
    "Sign conventions: v > 0 moving in + direction; a > 0 velocity increasing",
    "Speeding up: v and a same sign; slowing down: v and a opposite signs",
    "Turning point: v(t) = 0 (momentarily at rest, direction reverses if a ≠ 0)",
    "Displacement: ∫ from a to b v(t) dt = s(b) − s(a)",
    "Distance: ∫ from a to b |v(t)| dt differs from displacement when v changes sign",
    "Speed: |v(t)| always non-negative; velocity v(t) carries direction",
    "Non-constant acceleration: a(t) = 6t, v(0) = 2, s(0) = 0 ⇒ v(t) = 3t² + 2, s(t) = t³ + 2t",
    "Complete analysis: a(t) = 2t − 4, v(0) = 3, s(0) = −2 ⇒ v(t) = t² − 4t + 3 = (t−1)(t−3), s(t) = t³/3 − 2t² + 3t − 2",
    "Turning points at t = 1 and t = 3 (v changes sign); local max at t = 1 (s = −2/3), local min at t = 3 (s = −2)",
    "Speeding-up analysis: v > 0 and a < 0 for 0 < t < 1 (slowing down); v < 0 and a < 0 for 1 < t < 2 (speeding up in negative direction); v < 0 and a > 0 for 2 < t < 3 (slowing down); v > 0 and a > 0 for t > 3 (speeding up in positive direction)",
    "Displacement on [0, 4] for the above: s(4) − s(0) = 4/3; distance = 6 (computed by splitting at turning points)",
    "Free fall (downward positive): a(t) = g, v(t) = gt, s(t) = (1/2)gt²; impact velocity v = √(2gh)",
    "Free fall (upward positive): a(t) = −g, v(t) = v₀ − gt, s(t) = s₀ + v₀t − (1/2)gt²",
    "Ball thrown up at 20 m/s from 5 m platform: max height 25.4 m at t ≈ 2.04 s, hits ground at t ≈ 4.32 s, impact speed 22.3 m/s",
    "Stone dropped from 45 m: t ≈ 3.03 s to hit ground, impact velocity ≈ 29.7 m/s (downward positive)",
    "FTC in motion: displacement = ∫ from a to b v(t) dt = s(b) − s(a); velocity change = ∫ from a to b a(t) dt = v(b) − v(a)",
    "FTC Part 1: s(t) = s(a) + ∫ from a to t v(τ) dτ ⇒ s'(t) = v(t)",
    "Differential equation form: ds/dt = v(t), dv/dt = a(t); solve by antidifferentiation with initial conditions",
    "Standard antiderivatives in motion: a(t) = sin(t) ⇒ v(t) = −cos(t) + C₁; a(t) = e^(−t) ⇒ v(t) = −e^(−t) + C₁; a(t) = 1/t ⇒ v(t) = ln|t| + C₁",
    "Common mistake: forgetting the second initial condition for a second-order problem",
    "Common mistake: using constant-acceleration equations when a(t) is not constant",
    "Common mistake: reporting v(t) as speed instead of |v(t)|",
    "Common mistake: wrong sign for g relative to the chosen positive direction",
    "Common mistake: confusing position s(t) with displacement s(b) − s(a)",
  ],
};

export default topic;