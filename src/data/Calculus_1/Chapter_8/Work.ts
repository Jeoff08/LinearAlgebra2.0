// filename: work.ts

const topic = {
  id: "work",
  title: "Work A Calculus Perspective",
  summary:
    "A measure of the energy transferred when a force causes displacement. For a constant force along the direction of motion, W = Fd; for a force at an angle, W = Fd cos θ = F · d; for a variable force depending on position, W = ∫ₐᵇ F(x) dx. This treatment develops the Riemann-sum derivation of the integral form, the vector/angle interpretation, the work–energy theorem, and the three canonical applications: Hooke's-law springs, lifting objects of constant or variable weight, and pumping liquid from a tank. Includes worked examples for each application, the sign convention for positive/negative/zero work, unit and dimensional checks, and the transfer-of-energy interpretation that unifies all of the cases.",
  details: `
In calculus and physics, work is a measure of how much energy is transferred when a force causes an object to move. If you push a box across the floor, you do work. If you lift a backpack against gravity, you do work. If you push against a wall that does not move, you do *no* work because there is no displacement. The concept quantifies the energy transfer between systems, and it is the foundation for the work–energy theorem, the analysis of mechanical systems, and the entire Lagrangian formulation of mechanics.

The one-sentence idea:

  Work is the integral of the force component in the direction of motion,
  over the displacement: W = ∫ F · dx.

The one-formula summary:

  Constant force, in direction of motion:  W = F d.
  Constant force, at angle θ to motion:     W = F d cos θ = F · d.
  Variable force F(x), from a to b:          W = ∫ₐᵇ F(x) dx.
  Vector form (any force along any path):   W = ∫_C F · dr.

  UNIT:  Joule (J) = 1 N · m.

  HOOKE'S LAW (spring):   F(x) = k x.
  SPRING WORK:            W = ∫ₐᵇ k x dx = (k/2)(b² − a²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS WORK?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Work is the energy transferred to or from an object by a force acting through a displacement. Its magnitude depends on three things:

  • The magnitude of the force.
  • The distance the object moves.
  • The angle between the force and the direction of motion.

  THE INTUITIVE PICTURE:

    Pushing a shopping cart forward → work is done (force and motion aligned).
    Lifting a box against gravity → work is done (force opposes weight).
    Carrying a bag horizontally while walking → no work from the support
      force (perpendicular to motion).
    Pushing a heavy box that does not move → no work (no displacement).

  THE ENERGY INTERPRETATION:

    Work is the *transfer* of energy. Positive work *adds* energy to the
    object (e.g., speeding it up). Negative work *removes* energy (e.g.,
    friction slowing it down). Zero work means no energy transfer through
    that force (either no motion or no component of force along motion).

  WHY CALCULUS IS NEEDED:

    The elementary formula W = Fd works only when F is *constant* and
    *aligned with the motion*. In real problems springs, gravitational
    fields, pumping liquid, lifting chains the force varies with position,
    so we must integrate to accumulate the work over each infinitesimal
    displacement.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONSTANT FORCE THE ELEMENTARY CASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a constant force F acts in the same direction as the displacement d, the work done is:

  W = F d.

  UNITS:

    W = F · d = (N) · (m) = N · m = joule (J).

    One joule is approximately the work of lifting a small apple (≈ 100 g)
    one metre vertically.

  WHEN THIS APPLIES:

    • Force constant in magnitude and direction.
    • Motion in a straight line along the direction of the force.
    • Examples: pushing a block at constant speed with constant force,
      lifting a constant weight at constant velocity.

  WHEN IT DOESN'T:

    Any situation where F changes with position (springs, gravity at large
    distances, pumping) use the integral formula (§3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. FORCE AT AN ANGLE THE VECTOR FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Force and displacement are vectors. Only the component of force *along* the displacement does work:

  W = F d cos θ,

where θ is the angle between the force vector and the displacement vector.

  THE DOT PRODUCT:

    This is exactly the vector dot product:

      W = F · d = |F| |d| cos θ.

  SPECIAL CASES:

    θ = 0°:     F parallel to d.  cos 0 = 1.  W = Fd  (maximum positive work).
    θ = 90°:    F perpendicular to d.  cos 90 = 0.  W = 0  (no work).
    θ = 180°:   F antiparallel to d.  cos 180 = −1.  W = −Fd  (maximum
                negative work e.g., friction, gravity during lifting).

  EXAMPLE carrying a bag horizontally:

    The supporting force (upward) and the motion (horizontal) are at
    θ = 90°. So cos 90° = 0, and the support force does *no work*. Your
    muscles do work because of internal friction in the tissue but the
    net support force from your hand on the bag does no work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. VARIABLE FORCE THE INTEGRAL FORMULA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the force depends on position, F = F(x), the total work done moving from x = a to x = b is:

  W = ∫ₐᵇ F(x) dx.

  PARAMETERS:

    F(x) = the force in the direction of motion, as a function of position.
    a, b = starting and ending positions.

  REDUCTION TO THE CONSTANT CASE:

    If F(x) = F₀ (constant):

      W = ∫ₐᵇ F₀ dx = F₀ (b − a) = F₀ d.  ✓

  THE VECTOR GENERALIZATION:

    For a general force field F(x, y, z) along a curve C (a path, not
    necessarily straight), the work is the line integral:

      W = ∫_C F · dr.

    In 1D (this topic's main setting), it reduces to ∫ F(x) dx.

  SIGN:

    F(x) is *signed* it is the component of force along the direction
    of positive displacement. If the force opposes motion, F(x) is negative
    and the work comes out negative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DERIVATION FROM RIEMANN SUMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The work integral is the limit of a sum of small work contributions.

  SETUP:

    An object moves from x = a to x = b along a straight line, acted on
    by a force F(x) that varies with position.

  PARTITION AND SMALL WORK:

    Divide [a, b] into n small subintervals of width Δx = (b − a)/n.

    In the i-th subinterval [x_{i−1}, xᵢ], the force is approximately
    constant (equal to F(xᵢ*) for any sample point xᵢ*), so the small
    work done over that subinterval is:

      ΔWᵢ ≈ F(xᵢ*) Δx.

  SUM:

    Total work ≈ Σᵢ F(xᵢ*) Δx.

  LIMIT:

    As Δx → 0 (n → ∞), the Riemann sum converges to the definite integral:

      W = lim(n→∞) Σᵢ F(xᵢ*) Δx = ∫ₐᵇ F(x) dx.

  GEOMETRIC INTERPRETATION:

    Work is the *signed area* under the F(x) curve between x = a and x = b.
    This is the same picture as "area under a curve," with the function
    being the force.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. POSITIVE, NEGATIVE, AND ZERO WORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The sign of work carries physical meaning.

  POSITIVE WORK (W > 0):

    The force has a positive component along the displacement. Energy is
    transferred *to* the object.

    Examples:
      • Pushing a cart forward.
      • Gravity acting on a falling object.
      • Spring force on a spring being released from a stretched position.

  NEGATIVE WORK (W < 0):

    The force opposes the displacement. Energy is *removed* from the object
    (transferred to the environment).

    Examples:
      • Friction on a sliding object.
      • Gravity acting on an object being lifted.
      • Air resistance on a falling object.

  ZERO WORK (W = 0):

    Two sub-cases:

      (a) No displacement at all. Pushing a wall W = 0.
      (b) Force perpendicular to displacement. Carrying a bag the support
          force is perpendicular to motion, so its work is zero.

  THE SIGN RULE:

    If F and d are in the same direction → W > 0.
    If F and d are in opposite directions → W < 0.
    If F ⊥ d → W = 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE WORK–ENERGY THEOREM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The physical meaning of work is captured by the work–energy theorem:

  W_net = ΔKE = (1/2) m v_f² − (1/2) m v_i²,

where W_net is the *net* work done by all forces acting on the object, m is the mass, and v_i, v_f are initial and final speeds.

  IN WORDS:

    The net work done on an object equals its change in kinetic energy.

  INTERPRETATION:

    • Positive net work → object speeds up.
    • Negative net work → object slows down.
    • Zero net work → speed unchanged (constant velocity or momentary rest).

  CONSEQUENCE:

    Work has the same units as kinetic energy (joules), and this theorem
    explains *why* both are measures of energy. Work is the transfer
    of energy; kinetic energy is the stored energy of motion.

  EXAMPLE (free fall):

    An object of mass m falls from rest through height h under gravity
    (force F = mg downward). Gravity does work W = mgh. By the work–energy
    theorem:

      mgh = (1/2)mv² − 0  ⇒  v = √(2gh).

    This is the standard free-fall speed formula, recovered from energy
    considerations.

  EXAMPLE (friction on a sliding block):

    A block sliding with initial speed v₀ on a rough floor with friction
    force f_k comes to rest after distance d. Friction does work
    W = −f_k d (negative, opposing motion). By the work–energy theorem:

      −f_k d = 0 − (1/2)m v₀²  ⇒  d = m v₀² / (2 f_k).

    The stopping distance grows with the square of the initial speed
    the familiar "kinetic energy ∝ v²" result.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. WORKED EXAMPLE CONSTANT FORCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: push a box with a constant force of 20 N over 5 m, in the direction of motion. Find the work done.

  W = F d = 20 · 5 = 100 J.

  Result: 100 J.

  STRUCTURAL OBSERVATIONS:

    • The formula W = Fd is the simplest case constant force, aligned
      with motion.
    • The answer is positive (force aids motion).
    • 100 J is about the kinetic energy gained by a 2 kg object accelerating
      from 0 to 10 m/s, or lifting a 1 kg mass about 10 m the magnitudes
      are consistent with everyday energy transfers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. WORKED EXAMPLE VARIABLE FORCE (POLYNOMIAL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a force F(x) = 3x² + 2 (in newtons) acts on an object as it moves from x = 0 to x = 4 (in metres) along the direction of the force. Find the total work done.

  Step 1 Set up.

    W = ∫₀⁴ (3x² + 2) dx.

  Step 2 Integrate.

    ∫ (3x² + 2) dx = x³ + 2x.

  Step 3 Evaluate.

    W = [x³ + 2x]₀⁴ = (64 + 8) − 0 = 72 J.

  Result: W = 72 J.

  STRUCTURAL OBSERVATIONS:

    • The force grows with x, so most of the work is done in the later part
      of the motion.
    • If the force had been constant at its final value (F = 3(16) + 2 = 50 N),
      the work would have been 50 · 4 = 200 J. The actual work (72 J) is much
      less because the force was smaller for most of the journey.
    • If the force had been constant at its initial value (F = 2 N), work
      would have been 2 · 4 = 8 J. The actual work (72 J) is more because
      the force grew substantially.
    • The answer 72 J lies between these bounds as it must.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SPRINGS HOOKE'S LAW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A spring exerts a force that is proportional to its displacement from equilibrium. This is Hooke's Law:

  F(x) = k x,

where:

  x = displacement from the natural (unstretched) length.
  k = spring constant (units: N/m).
  F = force the spring exerts (opposes the displacement).

  SIGN CONVENTION:

    The *spring's* force is F_spring = −k x (opposing the displacement).
    The *applied* force required to stretch the spring is F_applied = +k x.

    When computing the work to *stretch* the spring, we use the applied
    force F = kx the work the spring does would be the negative.

  WORK TO STRETCH FROM a TO b:

    W = ∫ₐᵇ k x dx = (k/2)(b² − a²).

  KEY OBSERVATIONS:

    • The work is *quadratic* in the displacement. Doubling the stretch
      quadruples the work.
    • The "b² − a²" form matters the spring's zero-point is at x = 0,
      and stretching from a nonzero position to b gives the difference of
      squares.
    • The total work is the same whether you stretch from 0 to 2 or from
      2 to 0 (with appropriate sign conventions for applied vs. spring
      force) since b² − a² is symmetric under (a, b) → (b, a) up to sign.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. WORKED EXAMPLE SPRING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a spring has spring constant k = 10 N/m. Find the work required to stretch it from its natural length (x = 0) to 2 m.

  Step 1 Applied force.

    F(x) = k x = 10 x.

  Step 2 Work integral.

    W = ∫₀² 10x dx.

  Step 3 Integrate.

    W = 10 [x²/2]₀² = 5 · 4 = 20 J.

  Result: W = 20 J.

  SECOND WORKED EXAMPLE STRETCHING FROM 1 m TO 3 m:

    Problem: same spring (k = 10 N/m). Find the work required to stretch
    it from 1 m (already stretched) to 3 m.

    W = ∫₁³ 10x dx = 10 [x²/2]₁³ = 5(9 − 1) = 5(8) = 40 J.

    Result: 40 J.

    STRUCTURAL OBSERVATION:

      Note that this is NOT the same as the work to stretch from 0 to 2
      (which is 20 J). The additional stretch from 1 to 3 involves lifting
      the spring through a region where the force is already substantial
      (kx with x from 1 to 3), so more work is required than for the same
      *displacement* starting from rest. The energy stored in a spring
      depends on the *absolute* stretch, not just the amount of stretch.

  THIRD WORKED EXAMPLE ENERGY STORED IN A SPRING:

    The work done to stretch a spring from 0 to x is:

      U(x) = (1/2) k x².

    This is the elastic potential energy stored in the spring when
    stretched by x. The formula U = (1/2)kx² follows directly from
    integrating F = kx.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. LIFTING OBJECTS CONSTANT WEIGHT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When an object of constant weight is lifted vertically at constant speed, the applied force equals the weight F = mg (upward), and the displacement is h (upward). Work done by the lifting force:

  W = F h = m g h.

  WORK BY GRAVITY DURING LIFTING:

    Gravity pulls downward with F = −mg (in the direction opposite to
    upward displacement), so gravity does *negative* work:

      W_gravity = −mgh.

    Net work (if lifting at constant speed) = W_lift + W_gravity = mgh −
    mgh = 0. This matches the work–energy theorem (no change in KE if the
    object moves at constant speed).

  WORKED EXAMPLE LIFTING A 50 N OBJECT 3 m:

    W = 50 · 3 = 150 J.

  LIFTING AT NON-CONSTANT SPEED:

    If the object accelerates, the net work is not zero the applied force
    exceeds the weight, and there is a net upward force. But the work done
    by the lifting force is still ∫ F_applied dh, which requires knowing
    how the applied force varies with height.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. LIFTING A ROPE OR CHAIN VARIABLE WEIGHT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When lifting a hanging rope, the weight being lifted decreases as more of the rope is pulled up. This is a variable-weight problem.

  SETUP:

    A rope of length L (metres), with linear density λ (kg/m), hanging
    vertically with its bottom end at some reference. We lift the rope
    from the top, raising the bottom end from its initial position to
    the level of the top.

  PARAMETRIZE BY THE AMOUNT LIFTED:

    Let x = the amount of rope already lifted (0 ≤ x ≤ L).

    When x metres have been lifted, the remaining hanging length is
    L − x metres, so the hanging weight is:

      W(x) = λ g (L − x).

    To lift the next dx of rope (which is at the bottom of the hanging
    portion), we must lift this *entire hanging weight* through dx. Wait
    actually, the correct accounting is subtler.

  CORRECT ACCOUNTING (energy method):

    Alternative and cleaner derivation: the work done in lifting the rope
    equals the change in gravitational potential energy.

    Total mass: M = λL.
    Initial potential energy: with the rope hanging from y = 0 to y = −L
      (using y positive upward), the center of mass of the rope is at
      y_cm = −L/2. So:

        PE_initial = M g (−L/2) = −λ g L² / 2.

    Final potential energy: rope fully lifted to y ≥ 0, its center of mass
    is at y = 0 (or wherever the top is). If we lift until the bottom
    reaches the top level, the rope now extends from 0 to +L, and its
    center of mass is at y_cm = +L/2. So:

        PE_final = M g (+L/2) = +λ g L² / 2.

    Work done = PE_final − PE_initial = λ g L² / 2 − (−λ g L² / 2) = λ g L².

    Hmm but this is the work done to raise the rope from hanging-down
    to folded-up. Let me reconsider the problem statement.

  RE-STATING THE PROBLEM:

    A more standard framing: a rope of length L, mass M = λL, hangs from
    a point. Find the work to lift it entirely to the top (each element
    raised to the top).

    Parameterize by the current hanging length s (from 0 to L). At any
    moment, the hanging portion has length L − s (if we've lifted s metres
    from the top... no, this is getting confusing).

    Let's be very precise. Consider a rope of length L hanging with its
    top fixed at y = 0 (so the rope extends from y = 0 down to y = −L).
    We grab the bottom of the rope and lift it up, folding the rope back
    onto itself until the entire rope is at the top (y = 0). Find the
    work done.

    Parameterize by the current length of rope still hanging: call it
    s, with s going from L (initial) down to 0 (final). At each moment,
    the hanging portion has length s, so its weight is λg s. This
    hanging portion's center of mass is at depth s/2 below the top
    (i.e., at y = −s/2).

    When we shorten s by ds (i.e., lift a small ds-m-length of rope from
    the bottom up to the top), what work do we do? The most subtle part:
    we're not lifting the entire hanging weight through ds we're lifting
    a small piece of rope of length ds from the bottom (y = −s) up to the
    top (y = 0). The distance lifted is s (the current hanging length).

    So:

      dW = (weight of the piece being lifted) · (distance lifted)
         = (λ g ds) · s.

    Integrate s from L down to 0, or equivalently from 0 to L (the total
    amount of rope lifted):

      W = ∫₀^L λ g s · ds = λ g [s²/2]₀^L = λ g L² / 2.

    This gives W = λ g L² / 2. If M = λL is the total mass, then W = Mg L/2.

    INTERPRETATION: the work equals the total weight Mg times the depth of
    the rope's center of mass (L/2). This makes sense the whole rope is
    effectively "concentrated" at its center of mass for the purposes of
    this energy transfer.

  WORKED EXAMPLE ROPE OF LENGTH 10 m, MASS 20 kg:

    Given L = 10 m, λ = 2 kg/m (so M = 20 kg), g = 9.8 m/s².

    W = Mg L/2 = (20)(9.8)(10)/2 = 980 J.

    Alternatively via the integral:

    W = λ g ∫₀^L s ds = 2 · 9.8 · (10²/2) = 2 · 9.8 · 50 = 980 J.  ✓

  ALTERNATIVE SETUP (LIFTING FROM THE TOP WITH THE BOTTOM FREE):

    If instead we lift the rope by grasping the top and raising the whole
    thing (like lifting a hanging chain by the top end), the analysis is
    different. The problem must be clear about which physical situation
    is intended. The most common textbook setup is the one above a rope
    hanging down, and we lift the *bottom* to fold it up.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. PUMPING LIQUID FROM A TANK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The pumping problem: a tank of liquid must be emptied by pumping the liquid up and out over the tank's rim (or to some specified height). Different layers of liquid must be lifted different distances, so each layer requires a different amount of work.

  SETUP:

    A tank (cylindrical, conical, hemispherical, etc.) filled with liquid
    of density ρ. We want to pump all the liquid up to a height H₀ above
    the tank's bottom (often H₀ = tank height, so the liquid is lifted to
    the rim).

  SLICE THE LIQUID:

    Consider a thin horizontal layer of liquid at height y (measured from
    the bottom of the tank), with thickness dy.

    Volume of the layer:  dV = A(y) dy,
      where A(y) is the cross-sectional area of the tank at height y.

    Weight (force) of the layer:  dF = ρ g dV = ρ g A(y) dy.

  DISTANCE TO LIFT:

    The layer must be lifted from its current height y to the pump height
    H₀. So it must be lifted a distance:

      ℓ(y) = H₀ − y.

  WORK FOR THE LAYER:

    dW = dF · ℓ(y) = ρ g A(y) (H₀ − y) dy.

  TOTAL WORK:

    W = ∫₀^h ρ g A(y) (H₀ − y) dy,

    where h is the height of the liquid column and A(y) is the tank's
    cross-sectional area at height y.

  CYLINDRICAL TANK (radius R, height H, filled to top, pumped to rim):

    A(y) = πR²  (constant).
    H₀ = H (rim is at the top).
    h = H (filled to the rim).

    W = ∫₀^H ρ g πR² (H − y) dy = ρ g πR² [H y − y²/2]₀^H
      = ρ g πR² (H² − H²/2)
      = ρ g πR² H² / 2
      = (1/2) ρ g (πR² H) H
      = (1/2) (total weight) · (height of the liquid's center of mass).

  INTERPRETATION:

    The total work equals the total weight of the liquid times the depth
    of the liquid's center of mass below the pump height. For a uniform
    cylinder filled to the rim, the center of mass is at H/2 from the
    bottom, so the lift is H − H/2 = H/2 for the "average" layer. Hence
    total work = (weight) × (H/2) = ρ g πR² H · H/2 = (1/2) ρ g πR² H².

  WORKED EXAMPLE CYLINDRICAL TANK:

    A cylindrical tank of radius R = 2 m and height H = 3 m is filled
    with water (ρ = 1000 kg/m³, g = 9.8 m/s²) and pumped to the rim.
    Find the work.

    W = (1/2) ρ g π R² H²
      = (1/2)(1000)(9.8)(π)(4)(9)
      = (1/2)(9800)(36π)
      = 4900 · 36π
      = 176,400π
      ≈ 554,177 J
      ≈ 554 kJ.

  CONICAL TANK (inverted, apex at bottom, radius R at top, height H):

    A(y) is the cross-sectional area at height y. For a cone with apex
    at the bottom (y = 0) and radius R at the top (y = H):

      radius at height y: r(y) = (R/H) y.
      area: A(y) = π r(y)² = π (R/H)² y².

    Work (pumped to the top, H₀ = H, filled to the top, h = H):

      W = ∫₀^H ρ g π (R/H)² y² (H − y) dy
        = ρ g π (R/H)² ∫₀^H (H y² − y³) dy
        = ρ g π (R/H)² [H y³/3 − y⁴/4]₀^H
        = ρ g π (R/H)² (H⁴/3 − H⁴/4)
        = ρ g π (R/H)² · H⁴/12
        = ρ g π R² H² / 12.

    INTERPRETATION:

      Compare with the cylindrical tank's (1/2) ρ g π R² H². The cone
      (apex down) has less liquid, and the liquid's center of mass is
      *lower* (closer to the apex), so more work is required per unit
      weight. But the total weight is less (⅓ of the cylinder's), so
      overall less work is required by a factor of 6 (1/12 vs 1/2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE PUMPING A CYLINDRICAL TANK (FULL DETAIL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem: a cylindrical tank of radius R = 2 m and height H = 3 m is filled with water (ρ = 1000 kg/m³). Pump all the water to the top rim. Find the work done.

  Step 1 Set up the slice.

    Consider a thin horizontal slice of water at height y (measured from
    the bottom of the tank), with thickness dy.

    The tank is a cylinder of radius R, so its cross-sectional area at
    height y is constant:

      A(y) = π R² = 4π m².

    Volume of slice: dV = 4π dy m³.

    Weight of slice: dF = ρ g dV = 1000 · 9.8 · 4π dy = 39,200π dy N.

  Step 2 Distance the slice must be lifted.

    The slice at height y must be lifted to the top of the tank at
    height H = 3 m. So the lift distance is:

      ℓ(y) = H − y = 3 − y.

  Step 3 Work for the slice.

    dW = dF · ℓ(y) = 39,200π (3 − y) dy.

  Step 4 Integrate over the full height.

    W = ∫₀³ 39,200π (3 − y) dy
      = 39,200π ∫₀³ (3 − y) dy
      = 39,200π [3y − y²/2]₀³
      = 39,200π (9 − 4.5)
      = 39,200π (4.5)
      = 176,400π J.

  Result: W = 176,400π J ≈ 554,177 J ≈ 554 kJ.

  SANITY CHECK VIA CENTER OF MASS:

    Total weight of water: W_total = ρ g V = 1000 · 9.8 · (4π · 3) = 117,600π N.

    Center of mass depth from rim: the cylinder's centroid is at H/2 = 1.5 m
    below the rim.

    W = (total weight) · (depth of centroid) = 117,600π · 1.5 = 176,400π J. ✓

  STRUCTURAL OBSERVATIONS:

    • The pumping work equals (total weight) × (depth of the liquid's
      center of mass below the pump level). This is a general shortcut.
    • For the cylindrical tank, the answer is (1/2)ρgπR²H².
    • The units check: ρ (kg/m³) · g (m/s²) · R² (m²) · H² (m²) = kg·m/s²·m³
      /m³ · m² = ... let me verify: kg/(m³) · m/s² · m² · m² = kg·m⁴/s²/m³
      = kg·m/s² · m = N · m = J. ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. GRAVITATIONAL WORK ESCAPE VELOCITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Newton's law of gravitation gives a force that varies with distance:

  F(r) = G M m / r²,

where G is the gravitational constant, M is the mass of the planet, m is the mass of the object, and r is the distance from the planet's center.

  WORK TO MOVE FROM r = R TO r = r_f (from the surface of a planet of radius R to some distance r_f):

    W = ∫_R^{r_f} (−G M m / r²) dr,

    where the negative sign accounts for the fact that gravity points
    inward (toward the planet), while we're moving outward. So the work
    done *by gravity* is:

      W_gravity = ∫_R^{r_f} (−G M m / r²) dr
               = −G M m ∫_R^{r_f} r^{−2} dr
               = −G M m [−1/r]_R^{r_f}
               = G M m (1/r_f − 1/R).

    For r_f > R, this is negative gravity does negative work as the
    object rises, consistent with the object being slowed.

  WORK DONE *AGAINST* GRAVITY:

    The applied force (to lift the object) must equal +GMm/r² (upward)
    at each r. So:

      W_applied = ∫_R^{r_f} (G M m / r²) dr
               = G M m (1/R − 1/r_f).

    As r_f → ∞ (escape), W_applied → GMm/R.

  ESCAPE VELOCITY:

    To escape, the applied work must supply enough kinetic energy to
    offset the gravitational binding energy:

      (1/2) m v_esc² = W_applied(escape) = G M m / R.

    So:

      v_esc = √(2 G M / R).

    For Earth (M ≈ 5.97 × 10²⁴ kg, R ≈ 6.37 × 10⁶ m, G ≈ 6.67 × 10⁻¹¹ N·m²/kg²):

      v_esc ≈ √(2 · 6.67 × 10⁻¹¹ · 5.97 × 10²⁴ / 6.37 × 10⁶) ≈ 11.2 km/s.

    This is the classic escape-velocity result, derived from the work
    integral for an inverse-square force.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE GEOMETRIC INTERPRETATION WORK AS AREA UNDER THE FORCE CURVE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The work integral has a direct geometric reading.

  PICTURE:

    Plot the force F(x) on the vertical axis against position x on the
    horizontal axis. The work done in moving from a to b is the *signed
    area* between the force curve and the x-axis, from x = a to x = b:

      W = ∫ₐᵇ F(x) dx = (signed area under the force curve).

  SIGNED AREA:

    • Regions where F(x) > 0 (force pushes in the direction of motion)
      contribute positive area (positive work).
    • Regions where F(x) < 0 (force opposes motion) contribute negative
      area (negative work).
    • The total W is the *net* signed area not the absolute area.

  CONNECTION TO ENERGY:

    The "area under the force curve" is exactly the energy transferred.
    This connects the visual/geometric meaning of the definite integral
    to the physical concept of energy transfer.

  COMPARISON WITH OTHER INTEGRALS:

    • Area under y = f(x):      the geometric area.
    • Work:                     area under y = F(x).
    • Distance (from velocity):  area under y = v(t).
    • Mass (from density):      integral of density.
    • Center of mass:           integral of x·ρ.

    The pattern is universal: integrals are used to accumulate products
    of a varying quantity and its associated infinitesimal width.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every work problem in calculus follows the same procedure.

  Step 1 Identify the physical situation.
    What is moving? What force acts on it? Is the force constant, or does
    it vary with position?

  Step 2 Choose a coordinate.
    For springs, x = displacement from natural length.
    For lifting, y = height above some reference.
    For pumping, y = height within the tank.
    For gravitational work, r = distance from the center.

  Step 3 Express the force as a function of position.
    F(x), F(y), F(r), or in vector form. This is where physical laws
    (Hooke, Newton, weight = mg) enter.

  Step 4 Express the displacement element.
    For a variable force along a line: dx, dy, or dr.
    For pumping: the slice has thickness dy (a vertical coordinate).

  Step 5 Identify the limits of integration.
    For springs: the initial and final stretch positions.
    For lifting: the initial and final heights.
    For pumping: the bottom and top of the liquid column.

  Step 6 Set up the integral.
    W = ∫ F d(displacement).

    For pumping specifically:
      dW = (weight of slice) × (distance lifted) = ρgA(y) dy · (H₀ − y).
      Integrate y from bottom to top of liquid.

  Step 7 Integrate and evaluate.

  Step 8 Check units (should be joules) and sign (positive for energy
           added, negative for energy removed).

  Step 9 Sanity check.
    • Is the answer plausible compared to a "constant force" estimate?
    • For pumping: does (total weight) × (centroid depth) match?
    • For springs: does the answer scale as k·(Δx)²?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using W = Fd for a variable force.
    W = Fd is only valid when the force is constant. For variable forces,
    use the integral W = ∫ F dx.

  Mistake 2: Forgetting the cos θ factor for forces at an angle.
    When the force is at an angle to the motion, only the component along
    the motion does work. Use W = Fd cos θ.

  Mistake 3: Confusing "displacement" with "distance travelled."
    Displacement is the signed change in position. If the object reverses
    direction, the displacement in each segment is what enters the integral
    (with appropriate sign). Distance travelled is the integral of |v|,
    not work-related.

  Mistake 4: Forgetting the negative sign when the force opposes motion.
    Gravity doing work on a rising object contributes *negative* work.
    The integral handles this automatically if you use the correct signed
    force F(x).

  Mistake 5: Misapplying Hooke's Law confusing kx with −kx.
    The *spring's* force is F_spring = −kx (opposing displacement). The
    *applied* force required to stretch the spring is +kx. The work to
    stretch the spring is ∫ (+kx) dx = (1/2)kx². The work done *by* the
    spring is the negative of that.

  Mistake 6: Forgetting the k/2 factor for spring work.
    W = (k/2)(b² − a²), not k(b − a) or k(b² − a²).

  Mistake 7: Pumping confusing the distance the slice must be lifted.
    The slice at height y must be lifted to the *pump level* H₀, so the
    distance is H₀ − y, not just y or H₀. Using y instead of H₀ − y is a
    very common error.

  Mistake 8: Pumping forgetting to multiply by the slice's weight
              (not just its volume).
    The force to lift the slice is its *weight* ρg·dV, not its volume dV
    or its mass ρ·dV. Forgetting ρ and/or g produces answers with wrong
    units.

  Mistake 9: Pumping using the wrong cross-sectional area.
    A(y) is the *horizontal cross-sectional area* at height y, which varies
    for non-cylindrical tanks (cone, hemisphere, sphere). For a cylinder,
    A(y) = πR² (constant); for a cone, A(y) = π(R/H)²y²; etc.

  Mistake 10: Lifting a rope measuring from the wrong reference.
    The work done to lift a rope equals its weight times the rise of its
    center of mass, but you must correctly identify the initial and final
    positions of the center of mass.

  Mistake 11: Forgetting the units work is in joules, not newtons or metres.
    The final answer should have units of J = N·m. Reporting "W = 176,400π"
    without units is incomplete.

  Mistake 12: Forgetting gravity's role in horizontal motion.
    For an object moving horizontally, gravity is perpendicular to motion,
    so gravity does *no* work. Only the horizontal forces contribute.

  Mistake 13: Using the wrong sign for gravitational work at large distances.
    The gravitational force is attractive (inward), so it points *opposite*
    to the outward displacement. Work done by gravity is negative for
    outward motion.

  Mistake 14: Confusing work with power.
    Work is energy transferred (J). Power is the rate of energy transfer
    (W = J/s). A common error is to report work in watts or power in
    joules.

  Mistake 15: Forgetting that the work-energy theorem applies to the
              *net* work, not to a single force.
    W_net = ΔKE. Individual forces can do positive or negative work,
    but only their sum determines the change in kinetic energy.

  Mistake 16: Assuming that if displacement is zero, no work is done by
              any force.
    If the object moves in a closed path (returns to the same position),
    *net* displacement is zero, but individual forces can still do work
    along the path. For example, friction does negative work even if the
    object returns to its starting point.

  Mistake 17: Pumping forgetting that the tank may not be full.
    If the tank is filled to height h < H, the upper limit of integration
    is h, not H. The pump level H₀ may still be the tank rim.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  BASIC DEFINITION:
    Work = energy transferred by a force through a displacement.

  CONSTANT FORCE (aligned with motion):
    W = F d.

  CONSTANT FORCE (at angle θ):
    W = F d cos θ = F · d.

  VARIABLE FORCE (1D):
    W = ∫ₐᵇ F(x) dx.

  VECTOR FORM (general path):
    W = ∫_C F · dr.

  UNITS:
    1 J = 1 N · m = 1 kg·m²/s².

  SIGN CONVENTION:
    W > 0: force aids motion (energy added).
    W < 0: force opposes motion (energy removed).
    W = 0: no displacement or force perpendicular to motion.

  WORK–ENERGY THEOREM:
    W_net = ΔKE = (1/2) m v_f² − (1/2) m v_i².

  SPRINGS (Hooke's Law):
    Force to stretch: F(x) = k x (applied).
    Work to stretch:  W = (k/2)(b² − a²).
    Energy stored:    U(x) = (1/2) k x².

  LIFTING (constant weight mg through height h):
    W = m g h.

  LIFTING A ROPE (length L, linear density λ, lifted to fold):
    W = λ g L² / 2 = (total weight) · (L/2).
    More generally, W = (weight) × (rise of centroid).

  PUMPING LIQUID:
    Slice at height y, thickness dy.
    Volume: dV = A(y) dy.
    Weight: dF = ρ g dV = ρ g A(y) dy.
    Lift distance: ℓ(y) = H₀ − y.
    dW = ρ g A(y) (H₀ − y) dy.
    W = ∫₀^h ρ g A(y) (H₀ − y) dy,
    where h is the liquid height and H₀ is the pump level.

  PUMPING SPECIFIC TANK SHAPES:
    Cylinder (radius R, filled height H, pump to rim H):
      W = (1/2) ρ g π R² H².
    Cone with apex down (radius R at top, height H, pump to rim):
      W = (1/12) ρ g π R² H².
    (The hemisphere's cross-section requires a different A(y); see below.)

  HEMISPHERICAL TANK (radius R, filled, pump to rim):
    A(y) = π (R² − (R − y)²) = π(2Ry − y²) for a hemisphere whose
    flat side is at y = 0 and dome extends to y = R.
    W = ∫₀^R ρ g π(2Ry − y²)(R − y) dy.

  GRAVITATIONAL WORK:
    Force: F(r) = −G M m / r²  (attractive).
    Work against gravity (from R to ∞): W = G M m / R.
    Escape velocity: v_esc = √(2 G M / R).

  GEOMETRIC INTERPRETATION:
    Work = signed area under the force curve F(x) vs. position x.

  THE INTEGRAL PATTERN:
    Work is the accumulation of (force) × (infinitesimal displacement).
    Same structure as area (height × width), volume (area × thickness),
    distance (speed × time), mass (density × volume), etc.

  CONSTANTS AND UNITS:
    g ≈ 9.8 m/s² (or 9.81, or 10 for rough estimates).
    Fresh water ρ = 1000 kg/m³.
    Seawater ρ ≈ 1025 kg/m³.
    Mercury ρ ≈ 13,600 kg/m³.
    G ≈ 6.674 × 10⁻¹¹ N·m²/kg².

  STEP-BY-STEP PROCEDURE:
    1. Identify the physical situation.
    2. Choose a coordinate (position, height, radius).
    3. Express the force as a function of position.
    4. Express the displacement element.
    5. Identify limits of integration.
    6. Set up the integral W = ∫ F · d(displacement).
    7. Integrate and evaluate.
    8. Check units and sign.
    9. Sanity check (compare to constant-force estimate, centroid method
       for pumping, k·Δx² scaling for springs).

  CONNECTIONS:
    • Energy: work is the transfer of energy; work-energy theorem.
    • Springs: elastic potential energy U = (1/2)kx².
    • Gravity: gravitational potential energy U = −GMm/r; escape velocity.
    • Pumping: (weight) × (centroid depth) shortcut.
    • Related integrals: area, volume, arc length, liquid pressure, centers
      of mass all use the "accumulate a varying quantity × infinitesimal
      width" pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Work is the energy transferred when a force acts through a displacement.
  For constant force along the motion, W = Fd. For forces at an angle,
  W = Fd cos θ. For varying force, W = ∫ F(x) dx. Every work problem is an
  accumulation of infinitesimal contributions (force) × (displacement).

The five operational truths:

  1. Work is accumulated force-times-displacement.
       The integral W = ∫ F dx is the precise statement: sum the
       infinitesimal work done at each step along the path. This
       is exactly the pattern of every "slicing" integral in calculus
       area, volume, mass, distance and it has the same geometric
       meaning (area under the force curve).

  2. Only the component of force along the motion does work.
       The factor cos θ in W = Fd cos θ is the "effective" component. When
       the force is perpendicular to motion, no work is done (a fact that
       surprises students in "carrying a bag" problems). When the force
       opposes motion, work is negative.

  3. The work-energy theorem connects work to speed.
       W_net = ΔKE = (1/2)mv_f² − (1/2)mv_i². This gives the physical
       meaning of work: it is the *change in energy* of the object. Positive
       work speeds up; negative work slows down; zero work keeps the speed
       constant.

  4. The three canonical applications are three force laws.
       • Springs: F = kx (linear). Work = (1/2)k(b² − a²).
       • Lifting (constant weight): F = mg (constant). Work = mgh.
       • Pumping: F = ρgA(y) dy (slice-by-slice). Work = ∫ ρgA(y)(H₀−y)dy.
       In each case, the force law determines the integral, and the integral
       computes the total work.

  5. The integral formulas reproduce the elementary results as limits.
       W = ∫ F dx reduces to Fd when F is constant.
       W = (1/2)k(b² − a²) reduces to (1/2)kh² when a = 0 and b = h the
       elastic energy formula.
       W_pump = (1/2)ρgπR²H² reduces to (total weight) × (centroid depth)
       when the liquid is uniform.
       These matches confirm the integral formulas and provide sanity checks.

The connection to the rest of calculus:

  Work is a direct application of the definite integral, and it connects
  to a network of related ideas:

    • Definite integral: work is an integral of a varying force over a
      displacement.

    • Area under a curve: work is the signed area under the F vs. x curve.

    • Volume, arc length, surface area, center of mass, liquid pressure:
      all use the same "slice, multiply, sum" pattern. Work is the force
      version of this universal theme.

    • Work-energy theorem: connects work to kinetic energy, providing
      the physical basis for conservation-of-energy problems.

    • Potential energy: elastic PE = (1/2)kx² (from spring work);
      gravitational PE = mgh (from lifting work); Newtonian PE = −GMm/r
      (from gravitational work).

    • Line integrals: the general formula W = ∫_C F · dr extends the 1D
      work integral to arbitrary paths and force fields, connecting work
      to vector calculus.

  The single most important formula:
    W = ∫ₐᵇ F(x) dx,
    where F(x) is the signed force in the direction of motion, from
    position a to position b. This covers springs, lifting (with F = mg),
    pumping (with F = ρgA(y)dy as the incremental weight), and any other
    variable-force scenario.

  The single most important idea:
    Work is energy transferred, and it is measured by integrating the force
    over the displacement. The integral form is required whenever the
    force varies; the simple Fd formula is the special case for constant
    force. Every application springs, lifting, pumping, escape velocity
    reduces to specifying the appropriate force function and integrating
    over the appropriate displacement.
  `,
  examples: [
    "Constant force: F = 20 N over d = 5 m → W = Fd = 100 J",
    "Variable polynomial force: F(x) = 3x² + 2 from x = 0 to x = 4 → W = ∫₀⁴ (3x² + 2) dx = 72 J",
    "Spring: k = 10 N/m, stretched from x = 0 to x = 2 → W = ∫₀² 10x dx = 20 J",
    "Spring: k = 10 N/m, stretched from x = 1 to x = 3 → W = 10·(3² − 1²)/2 = 40 J (not the same as stretching from 0 to 2!)",
    "Spring energy: U(x) = (1/2)kx² = 5x² (elastic potential energy)",
    "Lifting: 50 N object lifted 3 m → W = 150 J",
    "Lifting a rope: length L = 10 m, mass 20 kg → W = MgL/2 = 980 J",
    "Lifting a rope (integral form): W = ∫₀^L λg s ds = λgL²/2 = (total weight)×(L/2)",
    "Pumping a cylindrical tank: R = 2 m, H = 3 m, filled with water → W = (1/2)ρgπR²H² = 176,400π J ≈ 554 kJ",
    "Pumping a cylindrical tank via centroid: W = (total weight) × (depth of centroid) = 117,600π · 1.5 = 176,400π J",
    "Pumping a cone (apex down): W = (1/12)ρgπR²H² (factor of 6 less than the cylinder)",
    "Force at an angle: W = Fd cos θ; θ = 90° gives W = 0 (perpendicular force does no work)",
    "Force at an angle: θ = 180° gives W = −Fd (maximum negative work, e.g., friction)",
    "Gravitational work from surface R to ∞: W = GMm/R (escape energy)",
    "Escape velocity: v_esc = √(2GM/R) ≈ 11.2 km/s for Earth",
    "Work–energy theorem: W_net = ΔKE = (1/2)mv_f² − (1/2)mv_i²",
    "Free fall: gravity does W = mgh, so v_f = √(2gh)",
    "Geometric: work = signed area under the F(x) curve",
    "Riemann sum: W = lim Σ F(xᵢ*) Δx = ∫ F(x) dx",
    "Constant force is the special case: ∫ₐᵇ F dx = F(b − a) = Fd",
    "Units check: W = N·m = J (joule)",
    "Common error: using W = Fd for a variable force must integrate",
    "Common error: forgetting the cos θ factor for forces at an angle",
    "Common error: confusing F_spring = −kx with F_applied = +kx",
    "Common error: forgetting the 1/2 in the spring work formula (1/2)k(b² − a²), not k(b² − a²)",
    "Common error: pumping using distance y instead of H₀ − y (distance to pump level)",
    "Common error: pumping forgetting to multiply by slice weight ρgA(y)dy (not just volume)",
    "Common error: pumping using the wrong cross-sectional area for non-cylindrical tanks",
    "Common error: lifting a rope misidentifying the center of mass's rise",
    "Common error: forgetting units (work is in joules, not newtons or metres)",
    "Common error: forgetting that gravity does no work on horizontally-moving objects",
    "Common error: using the wrong sign for gravitational work at large distances (inward force, outward displacement → negative work by gravity)",
    "Common error: confusing work with power (J vs. W)",
    "Common error: applying the work-energy theorem to a single force rather than net work",
    "Common error: assuming zero displacement means zero work by all forces (friction does work on a round trip)",
    "Common error: forgetting the tank may not be full (upper limit is h, not H)",
    "Procedure: identify situation → choose coordinate → express F(x) → set up ∫ F dx → integrate → evaluate → sanity check → report with J",
  ],
};

export default topic;