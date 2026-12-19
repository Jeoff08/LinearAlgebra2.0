// filename: related-rates.ts

const topic = {
  id: "related-rates",
  title: "Related Rates A Calculus Perspective",
  summary:
    "An application of the Chain Rule for finding the rate at which one quantity changes, given the rate at which a related quantity changes, when both are functions of time. This treatment develops the time-dependent viewpoint, the Chain Rule engine that produces every related-rates equation, the systematic seven-step procedure, a comprehensive set of worked examples (circle, sphere, ladder, conical tank, similar-triangle shadow, two-car Pythagorean, cylinder, angle-of-elevation, draining tank), the crucial 'differentiate before substituting' rule, sign and unit analysis, the multivariable chain rule that underlies the technique, the Implicit Function Theorem connection, and a taxonomy of problem types.",
  details: `
Related rates is the application of the derivative to situations in which two or more changing quantities are connected by an equation. If one quantity changes with time, the other must change too and the rates of change are linked by a relation obtained by differentiating the connecting equation with respect to time. This is the differential-calculus counterpart of implicit differentiation, with the independent variable replaced by time.

The one-sentence idea:

  If two or more quantities are connected by an equation, differentiating that
  equation with respect to time produces a relation between their rates of change.

  • The engine:     the Chain Rule applied to functions of time
  • The rule:       differentiate first, substitute the numbers afterward
  • The form:       dy/dt = (dy/dx) · (dx/dt)      (single-variable version)
  • The template:   relate → differentiate → substitute → solve → interpret

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT ARE RELATED RATES?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Suppose two quantities are connected by an equation, such as y = x². If both quantities change with time, they are functions of time:

  y = y(t),   x = x(t).

Differentiate the relationship y = x² with respect to t, using the Chain Rule:

  dy/dt = 2x · dx/dt.

This new equation connects the two rates of change dy/dt and dx/dt. If one is known, the other is determined (given the current value of x). This is the entire content of related rates: given one rate, find another, using the relationship between the quantities and the current values at the moment of interest.

  Example:    y = x²
  Rates:      dy/dt = 2x · dx/dt
  Reading:    The rate of change of y is 2x times the rate of change of x.

The key structural point: in ordinary differentiation, we find dy/dx, treating y as a function of x. In related rates, we differentiate with respect to time, so both x and y are treated as functions of t. The Chain Rule supplies the dy/dt or dx/dt factors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHY TIME IS THE INDEPENDENT VARIABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In principle, one could ask how one quantity changes with respect to another how the area changes with respect to the radius, say, which is dA/dr. But most real-world situations describe quantities changing over time. The radius of a balloon grows as time passes; the water level in a tank falls as time passes; a ladder slides down a wall as time passes. So time is the natural independent variable, and the rates we care about are derivatives with respect to t:

  dr/dt,  dA/dt,  dV/dt,  dh/dt,  dx/dt,  dy/dt,  dθ/dt,  dP/dt,  ...

Time is the universal parameter that governs change. Rates with respect to time have familiar units (units of quantity per second, per minute, per hour), and they describe the physical rate at which the situation is evolving.

Notation summary:

  • dr/dt      rate at which radius changes       (length / time)
  • dA/dt      rate at which area changes          (area / time)
  • dV/dt      rate at which volume changes        (volume / time)
  • dh/dt      rate at which height changes        (length / time)
  • dx/dt      rate at which a length changes      (length / time)
  • dθ/dt      rate at which an angle changes      (radians / time)
  • ds/dt      rate at which a distance changes    (length / time)

The problem always tells you one or more rates (or lets you infer them from context), and asks for another. The variables and the relationship are what connect them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE CHAIN RULE ENGINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every related-rates equation is an application of the Chain Rule. When a variable depends on time, any function of that variable also depends on time, and the derivative picks up an extra factor.

  Single-variable version:

    If A = f(r) and r = r(t), then A = A(r(t)), and:

      dA/dt = (dA/dr) · (dr/dt) = f'(r) · dr/dt.

  Example:  A = πr²  ⇒  dA/dt = 2πr · dr/dt.
  Example:  V = (4/3)πr³  ⇒  dV/dt = 4πr² · dr/dt.
  Example:  V = (π/12)h³  ⇒  dV/dt = (π/4)h² · dh/dt.
  Example:  y = x²  ⇒  dy/dt = 2x · dx/dt.
  Example:  y = sin x  ⇒  dy/dt = cos x · dx/dt.
  Example:  y = e^x  ⇒  dy/dt = e^x · dx/dt.

  Two-variable version (when both variables depend on time):

    If A = f(x, y) and x = x(t), y = y(t), then:

      dA/dt = (∂A/∂x) · (dx/dt) + (∂A/∂y) · (dy/dt).

  Example:  A = lw  ⇒  dA/dt = l · dw/dt + w · dl/dt.
  Example:  V = πr²h  ⇒  dV/dt = πr² · dh/dt + 2πrh · dr/dt.
  Example:  x² + y² = z²  ⇒  2x dx/dt + 2y dy/dt = 2z dz/dt.

The two-variable version is what makes related rates genuinely more general than simple chain-rule substitution: when several quantities change simultaneously, their contributions to the rate of change of the composite quantity add up.

The structural insight: every occurrence of a time-varying variable in the relation contributes its own rate, weighted by the partial derivative of the composite quantity with respect to that variable. The whole method is the multivariable Chain Rule applied to functions of time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SYSTEMATIC PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every related-rates problem from the simplest to the most complex follows the same sequence of steps.

  Step 1 Draw a diagram (if geometric).
    Sketch the configuration, label the variable quantities, and mark the
    constant quantities with their numerical values. A diagram reduces errors
    dramatically, especially for similar-triangle and Pythagorean problems.

  Step 2 Identify the variables and the constants.
    Assign a symbol to each quantity that changes (r, h, V, x, y, s, θ, ...).
    Assign numerical values to the quantities that do not change (ladder
    length, tank proportions, person's height, etc.).

  Step 3 Identify the known rate(s).
    Read the problem carefully for the rates of change it supplies. Note the
    sign: "increasing" means positive rate; "decreasing," "falling," or
    "draining" means negative rate.

  Step 4 Identify the unknown rate.
    Read the question carefully for what it wants. This determines which
    variable's derivative is the target.

  Step 5 Write an equation relating the variables.
    This is a geometric identity (Pythagorean theorem, similar triangles, area
    or volume formula, trigonometry), not a rate equation. The relation must
    hold at every moment, not just at the moment of interest.

  Step 6 Differentiate both sides with respect to time.
    Apply the Chain Rule to every time-varying variable. Constants differentiate
    to zero. Every variable that changes with time picks up its rate as a factor.

  Step 7 Substitute the known values and solve.
    Substitute the known quantities and rates into the differentiated equation,
    then solve algebraically for the unknown rate. Attach units and interpret
    the sign.

Crucially: Step 7 comes after Step 6. The substitution of numerical values happens only at the end after the relationship between the rates has been established. See §6 for why this order matters.

  Relate  →  Differentiate  →  Substitute  →  Solve  →  Interpret

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WORKED EXAMPLE AREA OF A GROWING CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a circle's radius is increasing at 3 cm/s. How fast is the area increasing when the radius is 5 cm?

  Step 2 Variables:
    r = radius (cm), A = area (cm²), t = time (s).

  Step 3 Known rate:
    dr/dt = 3 cm/s.

  Step 4 Unknown rate:
    dA/dt when r = 5.

  Step 5 Relation:
    A = πr².

  Step 6 Differentiate:
    dA/dt = 2πr · dr/dt.

  Step 7 Substitute and solve:
    dA/dt = 2π(5)(3) = 30π ≈ 94.25 cm²/s.

Interpretation: at the instant when the radius is 5 cm, the area is growing at about 94.25 square centimetres per second.

Structural points worth noticing:

  • The rate dA/dt depends on r, so the answer is a function of the instant.
    At r = 5 cm the area grows at 30π cm²/s; at r = 10 cm (same dr/dt)
    it would grow at 60π cm²/s twice as fast. The rate of change of area
    scales linearly with the radius.

  • The factor 2πr is the derivative dA/dr the "conversion factor"
    between rate of radius change and rate of area change at a given
    radius. This is the geometric interpretation of the Chain Rule: locally,
    dA ≈ (dA/dr) dr, so dA/dt = (dA/dr)(dr/dt).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. DIFFERENTIATE BEFORE SUBSTITUTING THE CRUCIAL RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This rule is the single most important discipline in related rates.

  Do NOT substitute numerical values into the relation before differentiating.

Reasoning, by counterexample. Suppose A = πr², and at the moment of interest r = 5. If we were to substitute r = 5 first, we would get A = 25π a constant. Differentiating this with respect to t gives dA/dt = 0, which is wrong: the area is changing because the radius is changing. Substituting first has illegally frozen the variable.

The correct order:

  1. Differentiate A = πr² with respect to t, treating r as a function of t.
     Result: dA/dt = 2πr · dr/dt.
  2. Then substitute r = 5 and dr/dt = 3:
     dA/dt = 2π(5)(3) = 30π.

The reason the order matters: r is a function of t. It takes different values at different instants. Substituting a specific value freezes r at that instant, but differentiation requires the functional dependence of A on t, which exists only before the substitution. Differentiation reveals the relationship between the rates; substitution then evaluates that relationship at a particular instant.

  Where this rule goes wrong most often:

    • Substituting a numerical value for a variable (r = 5) before
      differentiating produces dA/dt = 0, which is nonsense.

    • Substituting a numerical value for a rate (dr/dt = 3) before
      differentiating also wrong, because the rate itself may vary
      (though many textbook problems treat rates as constant; this is a
      special case, not the general rule).

    • Substituting the current value of a *dependent* variable (e.g. h when
      both r and h change) before differentiating destroys the Chain Rule
      contribution from that variable.

  The rule of thumb: substitute only after the differentiated equation is
  written in full. Never before.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. WORKED EXAMPLE VOLUME OF A SPHERE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a spherical balloon's radius is increasing at 2 cm/s. How fast is its volume increasing when the radius is 4 cm?

  Variables: r (cm), V (cm³), t (s).

  Known rate: dr/dt = 2 cm/s.

  Unknown: dV/dt at r = 4.

  Relation:

    V = (4/3)πr³.

  Differentiate:

    dV/dt = 4πr² · dr/dt.

  Substitute:

    dV/dt = 4π(4)²(2) = 4π(16)(2) = 128π ≈ 402.1 cm³/s.

Interpretation: when the radius is 4 cm, the volume is growing at about 402 cm³/s.

Comparison with the circle:

  • dA/dt = 2πr · dr/dt       (area grows linearly with radius)
  • dV/dt = 4πr² · dr/dt      (volume grows quadratically with radius)

The sphere's volume grows much faster than the circle's area for the same radius because volume scales as r³ while area scales as r². For the same rate dr/dt, doubling r multiplies dA/dt by 2 but multiplies dV/dt by 4.

This kind of scaling observation is often the qualitative question at the end of a problem: "does the volume grow faster or slower than the area as the balloon gets bigger?" The answer is read directly off the differentiated equation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE THE LADDER PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a 10-foot ladder rests against a vertical wall. The bottom of the ladder is sliding away from the wall at 2 ft/s. How fast is the top sliding down the wall when the bottom is 6 ft from the wall?

  Step 1 Diagram:
    Right triangle: wall (vertical), floor (horizontal), ladder (hypotenuse).
    Let x = distance from wall to ladder's bottom.
    Let y = height of ladder's top on the wall.

  Step 2 Variables and constants:
    x (ft), y (ft), t (s). Ladder length = 10 ft (constant).

  Step 3 Known rate:
    dx/dt = +2 ft/s  (positive because x is increasing bottom moving away).

  Step 4 Unknown:
    dy/dt when x = 6 ft.

  Step 5 Relation:
    Pythagorean theorem applied to the right triangle:

    x² + y² = 10² = 100.

  Step 6 Differentiate:

    d/dt (x² + y²) = d/dt (100)
    2x · dx/dt + 2y · dy/dt = 0.

  Step 7 Substitute and solve.

    Find y when x = 6:

      6² + y² = 100
      36 + y² = 100
      y² = 64
      y = 8 ft.

    Substitute x = 6, y = 8, dx/dt = 2:

      2(6)(2) + 2(8)(dy/dt) = 0
      24 + 16 · dy/dt = 0
      dy/dt = −24 / 16
      dy/dt = −3/2 ft/s.

Interpretation: when the bottom of the ladder is 6 ft from the wall, the top is sliding down at 1.5 ft/s.

Points to notice:

  • The sign: dy/dt is negative, confirming the top is moving *downward*
    (its height y is decreasing). The rate is 1.5 ft/s in magnitude.

  • The dependence on position: dy/dt is not constant. At x = 6, dy/dt = −1.5;
    at x = 8 (a different moment), the roles of x and y swap, and dy/dt = −8/3 ≈
    −2.67. The rate of descent of the top accelerates as the bottom moves farther
    out the ladder is sliding faster and faster at the top.

  • The limit case: as x → 10, y → 0 and the formula shows dy/dt → −∞. This is
    the physical divergence at the moment the ladder hits the floor. The model
    breaks down at that point (the top cannot move infinitely fast), but the
    mathematics correctly signals the singularity.

  • The structure: the differentiated equation 2x dx/dt + 2y dy/dt = 0 has the
    form of a constraint the two velocities are locked to each other by the
    geometry. Solving for one in terms of the other is the algebraic core of
    the problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE THE CONICAL TANK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: water is poured into an inverted cone-shaped tank at 4 m³/min. The cone has radius r and height h with the proportion r = h/2. How fast is the water level rising when the depth of water is 6 m?

  Variables: r (m), h (m), V (m³), t (min).

  Known rate: dV/dt = +4 m³/min.

  Unknown: dh/dt when h = 6 m.

  Relation:

    V = (1/3)πr²h.

  Simplify using the proportion r = h/2:

    V = (1/3)π(h/2)² h = (1/3)π · h²/4 · h = (π/12) h³.

  Differentiate (with V now a function of h alone):

    dV/dt = (π/12) · 3h² · dh/dt = (π/4) h² · dh/dt.

  Substitute dV/dt = 4, h = 6:

    4 = (π/4)(36) · dh/dt
    4 = 9π · dh/dt
    dh/dt = 4 / (9π) ≈ 0.1415 m/min.

Interpretation: the water level rises at about 0.14 m/min when the depth is 6 m.

The critical step: eliminating one variable. The cone problem has three geometric quantities (r, h, V), but the proportion r = h/2 fixes r in terms of h, so V becomes a function of h alone. This is what allows us to find dh/dt from dV/dt a single chain of dependence.

Without the proportion elimination, we would have:

  dV/dt = (1/3)π [ r² · dh/dt + 2rh · dr/dt ],

which relates dV/dt to two unknowns (dh/dt and dr/dt) underdetermined. The proportion is what closes the system.

The general lesson: whenever the problem gives a geometric constraint between two variables (r = h/2, r = 3h/4, similar-triangle ratios, etc.), use it to reduce the relation to a single independent variable *before* differentiating. This is the crucial preliminary step that distinguishes related-rates problems with two simultaneous unknowns.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. WORKED EXAMPLE THE MOVING SHADOW (SIMILAR TRIANGLES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a 6-ft person walks away from an 18-ft lamp post at 4 ft/s. How fast is the person's shadow growing?

  Step 1 Diagram:
    Lamp post at the origin, extending vertically 18 ft.
    Person at distance x from the base of the lamp, extending 6 ft.
    Shadow extends from the person to the tip of the shadow, of length y,
    so the tip of the shadow is at distance x + y from the lamp.

  Step 2 Variables:
    x = distance from person to lamp (ft).
    y = shadow length (ft).
    Constants: lamp height = 18 ft, person height = 6 ft.

  Step 3 Known rate:
    dx/dt = +4 ft/s.

  Step 4 Unknown:
    dy/dt.

  Step 5 Relation by similar triangles:

    The big triangle (lamp post and shadow tip) is similar to the small
    triangle (person and shadow tip):

      18 / (x + y) = 6 / y.

    Cross-multiply:

      18y = 6(x + y)
      18y = 6x + 6y
      12y = 6x
      y = x/2.

  Step 6 Differentiate:

    dy/dt = (1/2) dx/dt.

  Step 7 Substitute:

    dy/dt = (1/2)(4) = 2 ft/s.

Interpretation: the shadow grows at 2 ft/s.

Points to notice:

  • The relation y = x/2 is linear, so dy/dt = (1/2) dx/dt is a constant
    proportion. The shadow always grows at half the rate the person walks
    independent of how far the person is from the lamp.

  • Why? Because the lamp is 3× the person's height. This produces the
    proportionality y = x/(3 − 1) = x/2. If the lamp were k times the person's
    height, the shadow ratio would be y = x/(k − 1) and dy/dt = dx/dt/(k − 1).

  • The tip of the shadow moves at rate d(x + y)/dt = dx/dt + dy/dt = 4 + 2
    = 6 ft/s faster than the person. This is sometimes asked as a follow-up
    ("how fast is the tip of the shadow moving?"), and it requires only one
    extra line of algebra from the same relation.

The similar-triangle technique is used in any geometry where two triangles share an angle and have parallel sides shadows, mirrors, converging lines of sight, and many optics problems. The general method: identify the two triangles, write the proportion, cross-multiply, simplify to an equation in the variables of interest, then differentiate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE TWO MOVING CARS (PYTHAGOREAN, TWO RATES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: two cars leave the same intersection at the same time. Car A travels east at 60 km/h; car B travels north at 80 km/h. How fast is the distance between them increasing 2 hours later?

  Variables:
    x = car A's position east (km).
    y = car B's position north (km).
    s = straight-line distance between them (km).

  Known rates:
    dx/dt = 60 km/h,   dy/dt = 80 km/h.

  Unknown rate:
    ds/dt at t = 2 hours.

  Relation (Pythagorean, since east and north are perpendicular):

    s² = x² + y².

  Differentiate:

    2s · ds/dt = 2x · dx/dt + 2y · dy/dt
    s · ds/dt = x · dx/dt + y · dy/dt.

  Find the current values (at t = 2 hours, since the cars left at t = 0):

    x = 60 · 2 = 120 km
    y = 80 · 2 = 160 km
    s = √(120² + 160²) = √(14400 + 25600) = √40000 = 200 km.

  Substitute:

    200 · ds/dt = 120 · 60 + 160 · 80
    200 · ds/dt = 7200 + 12800
    200 · ds/dt = 20000
    ds/dt = 100 km/h.

Interpretation: the distance between the two cars is increasing at 100 km/h two hours after they leave.

Points to notice:

  • Two rate terms appear on the right one for each car. Both contribute to
    the rate of change of s. This is the two-variable Chain Rule at work
    (§3): each variable's contribution is weighted by its partial derivative
    of s with respect to that variable.

  • Sanity check: at t = 0, both x and y are 0, so s = 0, and the formula
    s · ds/dt = x · dx/dt + y · dy/dt gives 0 = 0 indeterminate. The rate
    of separation at t = 0 is not well-defined (the cars are at the same point
    and just starting to separate), but the limit as t → 0⁺ gives
    √(60² + 80²) = 100 km/h consistent with the result at any t > 0.

  • General principle: for the two-car problem with perpendicular constant
    speeds, the rate of separation is constant and equals √(v_A² + v_B²) the
    magnitude of the relative velocity vector. This comes from the same
    differentiation, once the algebra settles.

  • Contrast with §8 (ladder): there, one rate is given and the constraint is
    rigid (fixed ladder length); here, two rates are given and the constraint
    is geometric (perpendicular motion). The methodology is identical write
    the relation, differentiate, substitute, solve.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLE CYLINDER FILLING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: water pours into a cylindrical tank of radius 2 m at 10 m³/min. How fast is the water level rising?

  Variables: r = 2 (constant), h = depth of water (m), V (m³), t (min).

  Known rate: dV/dt = 10 m³/min.

  Unknown: dh/dt.

  Relation:

    V = πr²h = π(2)²h = 4πh.

  Differentiate:

    dV/dt = 4π · dh/dt.

  Substitute:

    10 = 4π · dh/dt
    dh/dt = 10 / (4π) = 5 / (2π) ≈ 0.796 m/min.

Interpretation: the water level rises at about 0.8 m/min.

Points to notice:

  • The answer is constant independent of h because a cylinder has a
    constant cross-section. The rise of the water level is the same whether
    the tank is nearly empty or nearly full. Contrast with the cone (§9),
    where dh/dt depends on h because the cone's cross-section varies with
    depth.

  • The general formula for any tank of constant cross-sectional area A is
    dV/dt = A · dh/dt. For a cylinder, A = πr². This is why the water level
    rises proportionally to the fill rate and inversely to the cross-section.

  • The variable cross-section principle: for a tank with varying cross-section,
    dV/dt = A(h) · dh/dt where A(h) is the cross-sectional area at height h.
    This is the "calculus shortcut" for tank problems, and it yields the
    differentiated relation without writing V explicitly. For the cone, A(h)
    is the area of the water surface which for the standard cone of §9 is
    πr² = π(h/2)² = (π/4)h², and indeed dV/dt = (π/4)h² · dh/dt matching.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. WORKED EXAMPLE ANGLE OF ELEVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a hot-air balloon rises vertically at 5 m/s. A camera sits 100 m horizontally from the launch point. How fast is the camera's angle of elevation changing when the balloon is 100 m high?

  Variables:
    h = balloon height (m).
    x = 100 m (horizontal distance, constant).
    θ = angle of elevation (radians).

  Known rate:
    dh/dt = +5 m/s.

  Unknown:
    dθ/dt when h = 100 m.

  Relation (right-triangle trigonometry):

    tan θ = h / x = h / 100.

  Differentiate with respect to t (Chain Rule on the left):

    sec² θ · dθ/dt = (1/100) · dh/dt.

  Find the current value of θ (at h = 100, x = 100):

    tan θ = 1  ⇒  θ = π/4.

    At θ = π/4:  cos θ = √2/2,  sec² θ = 1/cos² θ = 2.

  Substitute:

    2 · dθ/dt = (1/100) · 5
    2 · dθ/dt = 1/20
    dθ/dt = 1/40 rad/s ≈ 0.025 rad/s.

Interpretation: at the moment the balloon passes 100 m altitude, the angle of elevation is increasing at 0.025 rad/s about 1.43 degrees per second.

Points to notice:

  • Trigonometric related-rates problems require differentiating the trig
    function itself, which produces sec²θ (or −csc²θ, or −csc θ cot θ,
    depending on the trig relation). The derivative of tan θ is sec² θ;
    the derivative of sin θ is cos θ; the derivative of sec θ is sec θ tan θ.
    Each enters as a factor of the corresponding time derivative via the
    Chain Rule.

  • The angle changes fastest when the balloon is closest (small h, large
    sec²θ grows as θ → 0? no actually sec²θ → 1 as θ → 0, so dθ/dt → 5/100
    = 0.05 rad/s as h → 0; and sec²θ → ∞ as h → ∞, but dh/dt stays constant,
    so dθ/dt → 0. Wait: sec²θ = 1 + h²/x² grows with h, so dθ/dt = (dh/dt)/(100
    sec²θ) → 0 as h → ∞. And dθ/dt → dh/dt/100 = 0.05 rad/s as h → 0.). The
    angle is changing fastest when the balloon is low, slowest when it is high
   because at large h the balloon appears nearly overhead and moving it
    further up hardly changes the angle.

  • The differentiation is with respect to the same time t throughout; the
    trigonometric nature of the relation is what makes this example different,
    but the methodology (relate → differentiate → substitute → solve) is
    identical.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE GEOMETRY TOOLKIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The relation between the variables (Step 5) determines the geometry of the problem. The following formulas cover almost every standard case.

  PLANE GEOMETRY

    Circle area:        A = πr²                ⇒  dA/dt = 2πr · dr/dt
    Circle circumference: C = 2πr              ⇒  dC/dt = 2π · dr/dt
    Square area:        A = s²                 ⇒  dA/dt = 2s · ds/dt
    Rectangle area:     A = lw                 ⇒  dA/dt = l · dw/dt + w · dl/dt
    Triangle area:      A = (1/2) b h          ⇒  dA/dt = (1/2)(b · dh/dt + h · db/dt)

  SOLID GEOMETRY

    Cube volume:        V = s³                 ⇒  dV/dt = 3s² · ds/dt
    Cube surface:       S = 6s²                ⇒  dS/dt = 12s · ds/dt
    Sphere volume:      V = (4/3)πr³           ⇒  dV/dt = 4πr² · dr/dt
    Sphere surface:     S = 4πr²               ⇒  dS/dt = 8πr · dr/dt
    Cylinder volume:    V = πr²h               ⇒  dV/dt = πr² · dh/dt + 2πrh · dr/dt
    Cylinder (r const): V = πr²h               ⇒  dV/dt = πr² · dh/dt
    Cone volume:        V = (1/3)πr²h          ⇒  dV/dt = (1/3)π [ r² · dh/dt + 2rh · dr/dt ]
    Cone (r = h/k):     V = (π/(3k²)) h³       ⇒  dV/dt = (π/k²) h² · dh/dt

  PYTHAGOREAN

    Two perpendicular displacements:  x² + y² = s²
                          ⇒  2x dx/dt + 2y dy/dt = 2s ds/dt
                          ⇒  s · ds/dt = x · dx/dt + y · dy/dt

  TRIGONOMETRY

    tan θ = h / x       ⇒  sec² θ · dθ/dt = (x · dh/dt − h · dx/dt) / x²
    sin θ = h / s       ⇒  cos θ · dθ/dt = (s · dh/dt − h · ds/dt) / s²
    cos θ = x / s       ⇒  −sin θ · dθ/dt = (s · dx/dt − x · ds/dt) / s²

  SIMILAR TRIANGLES (proportionality)

    If triangle ABC ~ triangle A'B'C', then corresponding sides are proportional.
    In shadow problems:  H / (x + y) = h / y   where H = lamp height, h = person
    height, x = person's distance from lamp, y = shadow length.
    This solves to:     y = hx / (H − h),  or with the proportional form,
                        y = x · [h / (H − h)].

Every entry in this table follows from differentiating the geometric relation with
respect to time, applying the Chain Rule to each variable that changes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. SIGNS AND UNITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Signs. The sign of a rate encodes the direction of change.

  dr/dt > 0:      r is increasing (growing radius, rising water, etc.)
  dr/dt < 0:      r is decreasing (shrinking radius, draining tank, etc.)
  ds/dt > 0:      s is increasing (growing distance, receding objects)
  ds/dt < 0:      s is decreasing (closing distance, approaching objects)
  dθ/dt > 0:      θ is increasing (rising angle of elevation)
  dθ/dt < 0:      θ is decreasing (falling angle)

When setting up a problem, choose positive directions consistently. For the
ladder: x increasing means the bottom moves away from the wall; y increasing
means the top rises; if the top is falling, dy/dt < 0. For the shadow: x
increasing means the person walks away from the lamp; y increasing means the
shadow lengthens. For the two-car problem: both dx/dt and dy/dt positive if
the cars move away from the intersection along the positive axes.

Signs are not decorative they answer the "is it growing or shrinking?" half
of the question. A numerical answer without an interpretation of its sign is
incomplete.

Units. Every rate carries units: (units of the quantity) / (units of time).

  dr/dt        cm/s, m/s, ft/s, km/h
  dA/dt        cm²/s, m²/s, ft²/s
  dV/dt        cm³/s, m³/min, ft³/h
  dh/dt        cm/min, m/s, ft/h
  dθ/dt        rad/s, rad/min  (angles are dimensionless but conventionally rad)

The rule: the units of the answer are automatically correct if the units of
every input are consistent. If the radius is in cm and the rate is in cm/s,
the area's rate is in cm²/s no conversion needed. If the radius is in cm
and the rate is in m/s, convert one to the other *before* substituting.
Mixed units are the second-most common source of wrong answers (after
substituting too early).

Always include units in the final answer. "30π" without a unit is not a
complete answer; "30π cm²/s" is.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE MULTIVARIABLE VIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Related rates is the single-variable entry point into a more general idea: when
a quantity depends on several changing variables, its rate of change is a sum
of contributions from each variable.

Suppose A = f(x, y) where both x = x(t) and y = y(t) depend on time. The
multivariable Chain Rule gives:

  dA/dt = (∂A/∂x) · (dx/dt) + (∂A/∂y) · (dy/dt).

Each term is a "contribution" to the rate of A from one variable. The partial
derivative ∂A/∂x measures how sensitive A is to x, and dx/dt measures how fast
x is changing their product is x's contribution. The two contributions add.

  Example (rectangle):
    A = lw
    dA/dt = w · dl/dt + l · dw/dt.
    (The ∂A/∂l = w and ∂A/∂w = l contributions appear.)

  Example (cylinder):
    V = πr²h
    dV/dt = 2πrh · dr/dt + πr² · dh/dt.
    (Radius change and height change both contribute.)

  Example (Pythagorean):
    s² = x² + y²
    2s ds/dt = 2x dx/dt + 2y dy/dt
    s ds/dt = x dx/dt + y dy/dt.
    (Contribution from each leg of the triangle.)

  Example (temperature along a curve):
    T = f(x, y, z)
    dT/dt = ∂f/∂x · dx/dt + ∂f/∂y · dy/dt + ∂f/∂z · dz/dt.
    (This is the general form the gradient of f dotted with the velocity
    vector.)

The single-variable form of related rates (A = f(r) with r = r(t)) is exactly
this with only one variable. As soon as the relation involves two or more
independent variables, the multivariable version takes over and it is the
formula used throughout multivariable calculus (gradient and directional
derivatives, thermodynamics, fluid mechanics, optimisation).

The differentiated equation of every related-rates problem is the multivariable
Chain Rule, written for the specific function and variables of that problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. A TAXONOMY OF RELATED-RATES PROBLEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Related-rates problems fall into several structural categories. Recognising
the category of a problem immediately suggests the relation to write down.

  Type 1 Single-variable geometric (one rate in, one rate out):

    A = πr², V = (4/3)πr³, V = πr²h (r constant), A = s², V = s³, ...
    One variable changes; its rate drives the rate of the dependent quantity.
    Examples: circle expanding (§5), sphere inflating (§7), cylinder filling (§12).

  Type 2 Constrained two-variable (relation + proportionality):

    r = h/2 (cone), r = 3h (cylinder of fixed aspect), etc.
    One variable is eliminated using the constraint, reducing to Type 1.
    Examples: conical tank (§9).

  Type 3 Pythagorean (two independent legs):

    x² + y² = s² (ladder, two cars, aircraft, distance between moving objects).
    Both x and y can vary; s is determined by them.
    Examples: ladder (§8), two cars (§11).

  Type 4 Similar triangles:

    Fixed ratios from similar figures (shadow problems, converging sight lines,
    mirror problems).
    Example: moving shadow (§10).

  Type 5 Trigonometric:

    tan θ = h/x,  sin θ = h/s,  cos θ = x/s.
    The dependent quantity is an angle; its rate involves sec²θ, csc²θ, etc.
    Example: angle of elevation (§13).

  Type 6 Multi-variable (both variables change independently):

    V = πr²h with both r and h changing, A = lw with both l and w changing.
    The multivariable Chain Rule applies; each variable contributes a term.
    Example: cylinder with changing radius and height (in §14 table).

  Type 7 Implicit / non-geometric:

    Any equation F(x, y) = 0 with x = x(t) and y = y(t).
    Example: x² + 3y² = 5 with both x and y changing.

  The recognition step: read the problem, draw the picture, and identify which
  of these seven structures fits. The relation to differentiate is determined
  by the structure.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. CONNECTIONS TO OTHER TOPICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Related rates is the time-parametrised version of implicit differentiation.

    Implicit differentiation:
      F(x, y) = 0, differentiate w.r.t. x → gives dy/dx.

    Related rates:
      F(x, y) = 0, differentiate w.r.t. t (both x and y functions of t) →
      gives an equation relating dx/dt and dy/dt.

  Related rates is the Chain Rule in its most physical form.

    dy/dt = (dy/dx) · (dx/dt)
   the rate of y is the rate of y per unit of x times the rate of x.
    This is the same Chain Rule that appears in every composite function,
    applied to time as the outer variable.

  Related rates is the foundation of kinematics.

    Position, velocity, acceleration every kinematic relation is a
    related-rates equation, with time as the independent variable.
    (See §14 of the instantaneous velocity topic.)

  Related rates is the entry point to the multivariable Chain Rule.

    The single-variable version (dy/dt = (dy/dx)(dx/dt)) generalises to
    the gradient form dF/dt = ∇F · v, which is the backbone of multivariable
    calculus and vector analysis.

  Related rates is the Implicit Function Theorem in time.

    If F(x, y) = 0 with F_y ≠ 0, then y = y(x) locally and dy/dx = −F_x/F_y.
    If both x = x(t) and y = y(t), then:

      F_x · dx/dt + F_y · dy/dt = 0,

    which relates the two rates. The same theorem underlies both the
    spatial and the temporal versions.

  Related rates appears throughout the physical sciences:

    • Physics:  kinematics, thermodynamics (rate of change of gas pressure
      and volume), electromagnetism (rate of change of flux), optics (moving
      shadows, mirrors).
    • Chemistry:  reaction rates (concentration as a function of time).
    • Biology:  population dynamics, drug clearance rates, tumour growth.
    • Economics:  rate of change of revenue from changing price and quantity,
      marginal cost from changing inputs.
    • Engineering:  moving parts, fluid flow, structural deflection rates.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Substituting numbers before differentiating.
    A = πr² at r = 5 is NOT a constant it is a snapshot of a moving
    quantity. Substituting first gives dA/dt = 0, which is wrong. Always
    differentiate first, substitute afterwards (§6).

  Mistake 2: Forgetting the Chain Rule factor.
    Incorrect:  d/dt (r²) = 2r.
    Correct:    d/dt (r²) = 2r · dr/dt.
    Every time-varying variable picks up its time derivative as a factor.

  Mistake 3: Sign errors on the known rate.
    "Falling at 3 m/s" means dh/dt = −3, not +3.
    "Draining at 5 L/min" means dV/dt = −5, not +5.
    Read the direction words carefully and translate them to signs.

  Mistake 4: Using the wrong formula or wrong relation.
    Ladder problems use the Pythagorean theorem, not the circle area formula.
    Shadow problems use similar triangles, not the Pythagorean theorem
    (although either works if applied correctly). Choosing the wrong relation
    produces the wrong rate equation.

  Mistake 5: Not reducing to one variable when there is a constraint.
    The cone V = (1/3)πr²h has two variables; without the constraint r = h/2,
    the equation is underdetermined. Always use geometric constraints to
    eliminate one variable (§9).

  Mistake 6: Forgetting that a "constant" quantity has zero rate.
    In the ladder problem, the ladder length is constant: its derivative
    with respect to t is zero, so x² + y² = 100 differentiates to
    2x dx/dt + 2y dy/dt = 0 (not 2x dx/dt + 2y dy/dt = 2L dL/dt with dL/dt = 0,
    which would be the same result, but only if you remember the ladder is
    not changing).

  Mistake 7: Forgetting a contribution in the multivariable case.
    For V = πr²h with both r and h changing:
    dV/dt = πr² · dh/dt + 2πrh · dr/dt BOTH terms are needed. Dropping the
    2πrh · dr/dt term (because you forgot r changes) produces the wrong answer.

  Mistake 8: Solving for the wrong quantity.
    The problem may ask for dy/dt but the algebra naturally gives y. Be
    careful to isolate the derivative, not the variable.

  Mistake 9: Omitting units or using mixed units.
    If lengths are in cm and time is in s, rates must be in cm/s. If dr/dt
    is in m/s but r is in cm, convert one before substituting. And always
    attach the final units to the answer.

  Mistake 10: Not interpreting the sign.
    A numerical answer of "−1.5" is incomplete. The complete answer is
    "the top is moving downward at 1.5 ft/s." The sign carries the direction;
    the magnitude carries the speed. State both.

  Mistake 11: Confusing dV/dt with dV/dr (or any other pair of derivatives).
    In related rates, we always differentiate with respect to t. dV/dr is a
    rate with respect to radius, useful as an intermediate step, but it is
    not the answer to a related-rates problem unless the problem asks for it.

  Mistake 12: Assuming the rate is constant when it isn't.
    In the ladder problem, dy/dt changes as the ladder slides. The answer
    dy/dt = −1.5 is the *instantaneous* rate when x = 6, not a constant
    that holds for all time. Related rates asks for the rate at a specific
    moment; the rate may change from moment to moment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE IDEA
    If two or more quantities are connected by an equation, differentiating
    that equation with respect to time produces a relation between their rates.

  THE ENGINE
    Chain Rule: d/dt [f(x)] = f'(x) · dx/dt
    Multivariable: d/dt [f(x, y)] = ∂f/∂x · dx/dt + ∂f/∂y · dy/dt

  THE PROCEDURE
    1. Draw a diagram (if geometric).
    2. Identify variables and constants.
    3. Identify the known rate(s).
    4. Identify the unknown rate.
    5. Write the relation between the variables.
    6. Differentiate with respect to time.
    7. Substitute known values and solve.
    8. Interpret sign and units.

  THE CRUCIAL RULE
    Differentiate first, substitute the numbers afterward.
    Substituting before differentiating produces zero or nonsense.

  THE GEOMETRY TOOLKIT
    A = πr²            →  dA/dt = 2πr · dr/dt
    V = (4/3)πr³       →  dV/dt = 4πr² · dr/dt
    V = πr²h           →  dV/dt = πr² · dh/dt + 2πrh · dr/dt
    V = (1/3)πr²h      →  dV/dt = (1/3)π[r² · dh/dt + 2rh · dr/dt]
    A = lw             →  dA/dt = l · dw/dt + w · dl/dt
    A = s²             →  dA/dt = 2s · ds/dt
    V = s³             →  dV/dt = 3s² · ds/dt
    x² + y² = s²       →  s · ds/dt = x · dx/dt + y · dy/dt
    tan θ = h/x        →  sec²θ · dθ/dt = (x · dh/dt − h · dx/dt) / x²
    Similar triangles: proportion → eliminate one variable → differentiate

  SIGNS AND UNITS
    + rate:  quantity increasing
    − rate:  quantity decreasing
    Units:   (units of quantity) / (units of time)
    Always interpret the sign in words and attach units to the answer.

  WHEN TO REDUCE TO ONE VARIABLE
    When a geometric constraint links two variables (r = h/2, r = 3h, similar-
    triangle ratio), eliminate one before differentiating. Otherwise the rate
    equation will have two unknowns.

  MULTIVARIABLE GENERALISATION
    dF/dt = ∇F · v
    Each variable contributes a term weighted by its partial derivative
    of the composite quantity.

  CONNECTIONS
    Related rates = implicit differentiation with t as the independent variable.
    Related rates = the Chain Rule in its physical form.
    Related rates = the first-order content of the multivariable Chain Rule.
    Related rates = the temporal form of the Implicit Function Theorem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Related rates uses derivatives to determine how fast one changing quantity
  changes when another related quantity is changing. It is the Chain Rule
  applied to functions of time.

The five operational truths:

  1. Every relation between time-varying quantities is a hidden derivative.
       Any equation F(x, y) = 0 that holds at every instant, with x = x(t)
       and y = y(t), can be differentiated with respect to time to give a
       relation between dx/dt and dy/dt. The differentiated equation is the
       related-rates equation. The original equation is the setup; the
       derivative is the solution.

  2. The Chain Rule is the engine.
       Every time a time-varying variable is differentiated, its rate
       appears as a factor. In the single-variable case, dy/dt = (dy/dx)(dx/dt).
       In the multivariable case, dF/dt = Σ(∂F/∂x_i)(dx_i/dt). The whole
       method and all of multivariable calculus that follows is the Chain
       Rule in different guises.

  3. Differentiate before substituting.
       This is the discipline that separates correct solutions from wrong
       ones. Substituting numbers first freezes the variables and produces
       either zero or nonsense. Differentiate with the variables still as
       functions of time; substitute after the rate equation is established.
       The order is non-negotiable.

  4. The answer is instantaneous, not constant.
       A rate computed at a specific moment (r = 5, h = 6, t = 2) is the
       rate at that moment. As the variables change, the rate may change
       too often dramatically (the ladder's dy/dt accelerates as it slides;
       the balloon's dV/dt quadruples when r doubles). The instantaneous
       nature of the answer is part of its meaning.

  5. Signs and units complete the answer.
       A rate of "−1.5" is not a complete answer. The complete answer is
       "the top is sliding down at 1.5 ft/s" sign and magnitude, direction
       and speed. Likewise, units are part of the mathematical content, not
       decoration: 30π cm²/s is a different physical statement from 30π in³/s.
       The problem is finished only when the answer is expressed in physical
       units with the direction indicated by the sign.

The connection to the rest of calculus:

  Related rates is where the derivative meets the physical world. The
  derivative was invented to answer "how fast is the position changing at
  this instant?" the question of velocity. Related rates generalises that
  question to any quantity: how fast is the volume changing, the area, the
  angle, the distance? Every such question is answered by writing the
  relationship, differentiating with respect to time, and evaluating at
  the instant of interest.

  The technique is also the point of entry to the multivariable world.
  Single-variable related rates is the case dF/dt = F'(x) · dx/dt. The
  general case dF/dt = ∇F · v is the multivariable Chain Rule, and it
  underlies gradient ascent, directional derivatives, the heat and wave
  equations, and the Lagrangian formulation of mechanics. The conceptual
  move one relation between quantities, differentiated with respect to
  time, gives a relation between rates is the same at every level.

  The single most important formula:
    dy/dt = (dy/dx) · (dx/dt)
  Every related-rates problem is this formula applied to the specific
  relation F(x, y) = 0 of the problem.

  The single most important discipline:
    Differentiate first, substitute afterward. Everything else is algebra.
  `,
  examples: [
    "y = x² → dy/dt = 2x · dx/dt (the prototype related-rates equation)",
    "Circle area: dr/dt = 3 cm/s, r = 5 → dA/dt = 30π ≈ 94.25 cm²/s",
    "Sphere volume: dr/dt = 2 cm/s, r = 4 → dV/dt = 128π ≈ 402 cm³/s",
    "Circle ripple: dr/dt = 5 m/s, r = 10 → dA/dt = 100π m²/s",
    "Ladder: 10 ft ladder, x = 6, dx/dt = 2 → y = 8, dy/dt = −1.5 ft/s (top sliding down)",
    "Conical tank: dV/dt = 4 m³/min, r = h/2, h = 6 → V = (π/12)h³, dV/dt = (π/4)h² · dh/dt, dh/dt = 4/(9π) ≈ 0.14 m/min",
    "Shadow: 6 ft person, 18 ft lamp, dx/dt = 4 ft/s → y = x/2, dy/dt = 2 ft/s",
    "Two cars: A at 60 km/h east, B at 80 km/h north → s = √(x²+y²), ds/dt = 100 km/h",
    "Cylinder: r = 2 m constant, dV/dt = 10 m³/min → dh/dt = 5/(2π) ≈ 0.8 m/min",
    "Angle of elevation: balloon rising at 5 m/s, x = 100 m, h = 100 → tan θ = h/100, sec²θ · dθ/dt = (1/100)(dh/dt), dθ/dt = 1/40 rad/s at θ = π/4",
    "Multivariable: V = πr²h with both r and h changing → dV/dt = πr² · dh/dt + 2πrh · dr/dt",
    "Rectangle area: A = lw with both changing → dA/dt = l · dw/dt + w · dl/dt",
    "Pythagorean general: x² + y² = s² → s · ds/dt = x · dx/dt + y · dy/dt",
    "Trig general: tan θ = h/x → sec²θ · dθ/dt = (x · dh/dt − h · dx/dt) / x²",
    "Draining tank: dV/dt < 0 → dh/dt < 0 (water level falling)",
    "The crucial rule: differentiate first (dA/dt = 2πr · dr/dt), substitute afterward (r = 5, dr/dt = 3)",
    "Why substitute later: A = πr² at r = 5 is not a constant substituting first gives dA/dt = 0, which is wrong",
    "Chain Rule basis: d/dt [f(x)] = f'(x) · dx/dt for every time-varying x",
    "Multivariable Chain Rule: dF/dt = Σ (∂F/∂x_i)(dx_i/dt) each variable contributes its own term",
    "Reduction to one variable: in the cone, use r = h/2 to eliminate r before differentiating",
    "Sign convention: 'falling,' 'draining,' 'decreasing' → negative rate; 'rising,' 'filling,' 'growing' → positive rate",
    "Units rule: rate units are (quantity units) / (time units); convert mixed units before substituting",
    "Taxonomy: single-variable geometric, constrained, Pythagorean, similar-triangle, trigonometric, multivariable, implicit",
    "Connection: related rates is implicit differentiation with time as the independent variable",
    "Common error: d/dt (r²) = 2r is wrong; the correct derivative is 2r · dr/dt (Chain Rule)",
    "Common error: substituting r = 5 into A = πr² before differentiating gives dA/dt = 0 wrong",
    "Common error: dropping the 2πrh · dr/dt term when both r and h change in V = πr²h",
    "Common error: assuming dy/dt is constant in the ladder problem the rate changes as the ladder slides",
    "Procedure: relate → differentiate → substitute → solve → interpret (with signs and units)",
  ],
};

export default topic;