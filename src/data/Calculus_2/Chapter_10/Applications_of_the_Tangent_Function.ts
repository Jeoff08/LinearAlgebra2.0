// filename: ApplicationsOfTheTangentFunction.ts

const topic = {
  id: "applications-of-the-tangent-function",
  title: "Applications of the Tangent Function A Calculus Perspective",
  summary:
    "A comprehensive guide to the practical applications of the tangent function in geometry, physics, engineering, surveying, construction, computer graphics, navigation, and calculus. Tangent relates angles to ratios of sides and slopes. This treatment develops the right-triangle foundation tan θ = opposite/adjacent, the angle-of-elevation and angle-of-depression problems (with the eye-height correction), the slope/grade interpretation m = tan θ, the two-triangle surveying technique (with the general height formula), the vector-direction formula θ = tan⁻¹(F_y/F_x), the computer-graphics atan2 function, the calculus meaning of the tangent line (slope = derivative), and a catalogue of geometric applications including tangents to circles.",
  details: `
The tangent function is not only a topic in trigonometry it is the angle-measure of slope, and it appears throughout mathematics, physics, engineering, surveying, construction, computer graphics, navigation, and calculus. This topic traces the applications of tangent from the basic right-triangle definition to the derivative's interpretation as the slope of the tangent line.

The one-sentence idea:

  tan θ = opposite/adjacent is the ratio of vertical change to horizontal
  change which is exactly what "slope" means, and this single ratio
  appears in every application, from measuring a building to computing a
  derivative.

The one-formula summary:

  RIGHT TRIANGLE:      tan θ = opposite / adjacent.
  HEIGHT FROM ANGLE:   h = d · tan θ.
  DISTANCE FROM ANGLE: d = h / tan θ.
  ANGLE FROM RATIO:    θ = tan⁻¹(h / d)   (or arctan(h/d)).
  SLOPE / GRADE:       m = tan θ    (θ = inclination angle).
  DIRECTION ANGLE:     θ = tan⁻¹(Δy / Δx)   (vector direction).
  TWO-POINT SURVEYING: h = L · (tan α · tan β) / (tan β − tan α) see §11.
  CALCULUS TANGENT LINE: y − f(a) = f′(a)(x − a).

  WITH EYE HEIGHT:     H = h_eye + d · tan θ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE GEOMETRIC FOUNDATION tan θ AS A RATIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, the tangent of an angle is the ratio of the side opposite the angle to the side adjacent to it.

  THE DEFINITION:

    For a right triangle with angle θ:

      tan θ = opposite side / adjacent side.

  THE MEANING:

    tan θ is a pure ratio (dimensionless) that measures the "steepness"
    of the triangle how much the opposite side grows per unit of the
    adjacent side.

    • Small θ (near 0°):   tan θ is small the opposite side is short
      relative to the adjacent. A "shallow" slope.
    • θ = 45°:             tan θ = 1 opposite and adjacent are equal.
      A 45° angle is the "1-to-1" case.
    • θ near 90°:          tan θ is very large the opposite side is
      long relative to the adjacent. A "steep" slope.

  THE SPECIAL VALUES:

    tan 0°    = 0.
    tan 30°   = √3/3 = 1/√3 ≈ 0.5774.
    tan 45°   = 1.
    tan 60°   = √3 ≈ 1.7321.
    tan 90°   = undefined (the triangle degenerates the adjacent side is 0).

  THE IDENTITY:

    tan θ = sin θ / cos θ.

    This connects tangent to sine and cosine: tangent is the ratio of
    the two "components" of a right triangle. It is undefined exactly
    where cos θ = 0 (θ = 90° + n·180°).

  WHY TANGENT DOMINATES APPLICATIONS:

    Of the three basic trigonometric ratios (sin, cos, tan), tangent is
    the one that relates the *ratio* of the two legs directly which is
    exactly what slope measures. Applications that ask "how steep is it?"
    or "how high is it given the distance?" or "what direction?" all
    reduce to a tangent ratio, because they all ask about the ratio of
    vertical to horizontal change.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. FINDING THE HEIGHT OF AN OBJECT THE CANONICAL PROBLEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common application of tangent is finding the height of an object that is difficult or impossible to measure directly.

  THE SETUP:

    Stand at a known horizontal distance d from the base of the object.
    Measure the angle θ of elevation to the top.

    The object's height h (above eye level) satisfies:

      tan θ = h / d.

    Solving for h:

      h = d · tan θ.

  EXAMPLES OF HEIGHT PROBLEMS:

    Building:  stand 20 m away, measure θ = 45°, then h = 20 · tan 45° = 20 m.
    Tree:      stand 15 m away, measure θ = 60°, then h = 15 · √3 ≈ 25.98 m.
    Mountain:  stand 500 m away, measure θ = 30°, then h = 500 · (√3/3) ≈ 288.7 m.
    Tower:     stand 30 m away, measure θ = 60°, then h = 30 · √3 ≈ 51.96 m.
    Pole:      stand 10 m away, measure θ = 30°, then h = 10 · √3/3 ≈ 5.77 m.

  THE EYE-HEIGHT CORRECTION:

    In real problems, the angle is measured from the observer's *eyes*,
    not from the ground. So the total height is:

      H = h_eye + d · tan θ,

    where h_eye is the observer's height above the ground.

    Example: d = 30 m, θ = 40°, h_eye = 1.6 m:

      H = 1.6 + 30 tan 40° ≈ 1.6 + 25.17 ≈ 26.77 m.

    The correction is small but real. Forgetting it introduces an error
    equal to the observer's height about 1.5 to 2 m for an adult.
    (See §15 for a detailed discussion.)

  THE GENERAL PRINCIPLE:

    The height problem converts a *measurement that would require
    climbing or scaffolding* into a *measurement that can be made from
    the ground*. The trade is: you measure the *easy* quantities (the
    horizontal distance and the angle) and *compute* the difficult one
    (the height) via tan θ = h/d.

  THE LIMITATIONS:

    • The object must be vertical (or the angle must be measured to its
      top from a horizontal line of sight).
    • The base of the object must be reachable in a straight line from
      the observation point (otherwise the "horizontal distance" is
      ambiguous see the two-triangle method, §11).
    • The angle-measurement must be accurate (a small error in θ becomes
      a large error in h when θ is near 90°).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. ANGLE OF ELEVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The angle of elevation is the angle measured upward from a horizontal line to the line of sight to an object above.

  THE DEFINITION:

    For an object at height h above eye level, at horizontal distance d:

      angle of elevation θ satisfies: tan θ = h / d.

    So:

      θ = tan⁻¹(h / d).

  THE PICTURE:

    The observer stands on the ground; a horizontal line extends from the
    observer's eyes; the line of sight to the top of the object rises
    above that horizontal by the angle θ.

  EXAMPLES:

    Observer 50 m from a 100 m building:

      θ = tan⁻¹(100/50) = tan⁻¹(2) ≈ 63.43°.

    Observer 100 m from a 50 m tree:

      θ = tan⁻¹(50/100) = tan⁻¹(0.5) ≈ 26.57°.

    Observer 3 m from a 5 m statue, eye height 1.8 m:

      height above eye level = 5 − 1.8 = 3.2 m.
      θ = tan⁻¹(3.2/3) ≈ tan⁻¹(1.067) ≈ 46.85°.

  THE RELATIONSHIP TO SLOPE:

    The angle of elevation is exactly the *inclination angle* of the
    slope from the observer to the object:

      slope = tan θ = h / d.

    The angle of elevation and the slope are two ways of expressing the
    same geometric relationship an angle vs. a ratio. Either can be
    converted to the other via tan / tan⁻¹.

  THE ANGLE RANGES:

    • θ = 0°:  the object is at eye level (horizontal line of sight).
    • 0 < θ < 90°:  the object is above eye level.
    • θ = 90°:  the object is directly overhead (d = 0 degenerate case,
      tan 90° is undefined).

    In practice, θ is almost always in (0°, 90°) a "steep" line of
    sight means θ is large, a "shallow" line of sight means θ is small.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ANGLE OF DEPRESSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The angle of depression is the angle measured downward from a horizontal line to the line of sight to an object below.

  THE DEFINITION:

    For an observer at height h above the ground, looking down at an
    object on the ground at horizontal distance d:

      angle of depression θ satisfies: tan θ = h / d.

    So:

      θ = tan⁻¹(h / d).

  THE PICTURE:

    The observer stands on a high point (a building, cliff, or cliff edge);
    a horizontal line extends outward from the observer's position; the
    line of sight to the object below descends below the horizontal by
    the angle θ.

  THE ANGLE-OF-ELEVATION / ANGLE-OF-DEPRESSION DUALITY:

    The angle of depression from A (looking down at B) equals the angle
    of elevation from B (looking up at A) provided the horizontal
    lines at A and B are parallel (which they are, for an observer on
    the ground and one in a tower).

    This is a consequence of *alternate interior angles* for parallel
    horizontal lines cut by the line of sight. The numerical value of
    tan θ is the same from both ends.

  EXAMPLES:

    Observer 50 m up on a building, looking down at a car at angle of
    depression 30°:

      d = h / tan θ = 50 / (√3/3) = 50 · 3/√3 = 50√3 ≈ 86.60 m.

    Observer 200 m up on a cliff, looking down at a boat at angle of
    depression 15°:

      d = 200 / tan 15° ≈ 200 / 0.2679 ≈ 746.4 m.

    Observer on a lighthouse 30 m high, sees a ship at angle of depression
    20°:

      d = 30 / tan 20° ≈ 30 / 0.3640 ≈ 82.4 m.

  THE CRUCIAL DIFFERENCE FROM ELEVATION:

    The *setup* is the same (tan θ = h/d, with the appropriate roles of
    h and d), but the *direction* of the angle is reversed (downward vs.
    upward). The formula for solving is the same:

      h = d · tan θ   (with θ being the angle of depression).
      d = h / tan θ.

  THE COMMON MISUNDERSTANDING:

    Some students think the angle of depression must be measured from
    "the vertical" (as if the observer is looking straight down first and
    then measuring the deviation). This is *not* the convention. The
    angle of depression is measured from the *horizontal* a downward
    tilt of θ from a horizontal line of sight.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TANGENT AND SLOPE THE BRIDGE TO CALCULUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function is the angle-measure of slope, and this connection is the bridge between trigonometry and calculus.

  THE SLOPE OF A LINE:

    For a line through two points (x₁, y₁) and (x₂, y₂):

      m = (y₂ − y₁) / (x₂ − x₁) = Δy / Δx.

  THE INCLINATION ANGLE:

    The angle θ that the line makes with the positive x-axis satisfies:

      tan θ = m = Δy / Δx.

    Equivalently:

      θ = tan⁻¹(m)   (or θ = arctan(m)).

  THE RANGES:

    • m > 0:  θ ∈ (0°, 90°) the line slopes upward to the right.
    • m = 0:  θ = 0° horizontal line.
    • m < 0:  θ ∈ (−90°, 0°) the line slopes downward to the right.
    • m undefined (vertical line): θ = ±90° vertical line.

  THE SPECIAL SLOPES:

    m = 1:    θ = 45°.
    m = √3:   θ = 60°.
    m = √3/3: θ = 30°.
    m = −1:   θ = −45°  (equivalently 135° measured from positive x-axis).
    m = ∞:    θ = 90°   (vertical).

  THE GRADE:

    "Grade" is slope expressed as a percentage:

      grade (%) = m · 100 = tan θ · 100.

    Examples:

      A road with angle 10° → grade = tan 10° · 100 ≈ 17.63%.
      A road with grade 5% → angle = tan⁻¹(0.05) ≈ 2.86°.
      A roof with pitch 6/12 (rise 6, run 12) → grade = 50%, angle ≈ 26.57°.

  THE CALCULUS CONNECTION:

    This is precisely the meaning of the derivative. For a curve y = f(x),
    the derivative f′(x) at a point gives the *slope* of the tangent line
    at that point. The tangent line's inclination angle is:

      θ(x) = tan⁻¹(f′(x)).

    So:

      f′(x) = tan(θ(x)).

    The derivative and the inclination angle are two languages for the
    same quantity. This is why the derivative of a curve's equation is
    called "the slope of the tangent line" and why the word "tangent"
    (from Latin *tangere*, "to touch") is used for both the trigonometric
    function and the geometric line.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. APPLICATIONS IN CONSTRUCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Construction workers and engineers use tangent for slope-related measurements everywhere.

  ROOF PITCH:

    The pitch of a roof is the ratio of rise to run:

      pitch = rise / run = tan θ.

    Example: a roof rising 3 m over 6 m of horizontal run:

      tan θ = 3 / 6 = 0.5.
      θ = tan⁻¹(0.5) ≈ 26.57°.

    In US construction, "6-in-12 pitch" means 6 inches rise per 12 inches
    run equivalent to tan θ = 0.5, angle ≈ 26.57°, grade 50%.

  RAMP ANGLE:

    For accessibility, ramps are built with a slope of at most 1:12
    (rise:run) in the US:

      tan θ = 1/12 ≈ 0.0833.
      θ = tan⁻¹(1/12) ≈ 4.76°.

    So an accessible ramp rises at about 4.76°. For a 1 m rise, the
    ramp must run about 12 m horizontally.

  STAIR INCLINE:

    Stairs are typically built with a slope of about 30°–35°:

      tan 30° = √3/3 ≈ 0.577.
      tan 35° ≈ 0.700.

    A stair with 18 cm rise and 28 cm run:

      tan θ = 18/28 ≈ 0.643.
      θ ≈ 32.7°.

  ROAD GRADIENTS:

    Mountain roads with steep grades are often marked with the percentage
    slope:

      "6% grade" → tan θ = 0.06 → θ ≈ 3.43°.
      "10% grade" → tan θ = 0.10 → θ ≈ 5.71°.

    Even a 10% grade feels steep to a car 5.71° doesn't sound like much
    but it is significant for heavy vehicles.

  BUILDING HEIGHTS:

    Builders verify stories, roof heights, and structural elements using
    the same tangent formulas as surveying (§7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. APPLICATIONS IN SURVEYING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Surveying measuring land, distances, and elevations is built on the tangent function.

  THE SURVEYOR'S PROBLEM:

    Measuring a height directly (climbing a mountain) is expensive and
    dangerous. Measuring the *horizontal distance* and the *angle of
    elevation* is safe and cheap. The height is then computed:

      h = d · tan θ.

  THE SURVEYOR'S TOOLS:

    • Theodolite measures angles (including angle of elevation) to
      high precision.
    • Level establishes a horizontal reference line.
    • Measuring chain or electronic distance meter (EDM) measures the
      horizontal distance (or slope distance + angle, from which horizontal
      distance is computed).
    • Total station combines theodolite and EDM for direct angle-and-
      distance measurements.

  THE MEASUREMENT SEQUENCE:

    Step 1 Establish a horizontal baseline from the observation point
             toward the object.
    Step 2 Measure the horizontal distance d from the observation point
             to the base of the object (or to a point directly below the
             object).
    Step 3 Measure the angle of elevation θ to the top of the object.
    Step 4 Compute h = d · tan θ.
    Step 5 Add the observer's eye height (or instrument height) if
             needed for the ground-to-top height.

  THE ELEVATION DIFFERENCE:

    The same formula computes elevation differences between any two
    points at different heights:

      Δh = d · tan θ,

    where d is the horizontal distance between the points and θ is
    the angle of elevation (or depression) from the lower point to the
    upper. This is the standard technique for topographic surveys.

  THE SLOPE MEASUREMENT:

    Measuring slope angles directly is often easier than measuring
    horizontal distance the surveyor measures a *slope distance* s
    and an angle θ, then computes horizontal distance d = s · cos θ
    and vertical distance h = s · sin θ. But when measuring height
    from *horizontal* distance, tangent is the tool.

  THE TWO-TRIANGLE TECHNIQUE:

    When the base of the object is inaccessible (e.g., a tower across
    a river), surveyors use two observation points and two angles to
    eliminate the horizontal distance see §11.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. APPLICATIONS IN NAVIGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Navigation uses tangent to determine directions and bearings.

  THE DIRECTION ANGLE:

    If a vessel moves Δx horizontally and Δy vertically (or east and
    north), the direction angle θ (measured from the horizontal) is:

      θ = tan⁻¹(Δy / Δx).

    Examples:

      Boat travels 8 km east, 6 km north:

        θ = tan⁻¹(6/8) = tan⁻¹(0.75) ≈ 36.87° north of east.

      Plane travels 100 km east, 50 km north:

        θ = tan⁻¹(50/100) = tan⁻¹(0.5) ≈ 26.57° north of east.

      Hiker moves 4 km west, 3 km south:

        The direction is southwest. The angle from the west axis is:

        θ = tan⁻¹(3/4) ≈ 36.87° south of west.

  THE BEARING CONVENTION:

    In navigation, bearings are often given as angles measured clockwise
    from north:

      • Boat travels 8 km east, 6 km north:
        The bearing from north is 90° − 36.87° = 53.13°.
      • Or as a compass bearing: NE at about 53° from north.

    The tangent formula gives the *acute angle* between the path and
    the horizontal (or the appropriate reference axis); the full bearing
    is derived by combining this with the quadrant of motion.

  THE HEADING / COURSE:

    For a vessel or aircraft, the heading is the angle the velocity
    vector makes with north. If the components of velocity are (V_east, V_north):

      heading = tan⁻¹(V_east / V_north)   (measured from north).

    The tangent ratio of the two velocity components gives the heading.

  THE QUADRANT ISSUE:

    The formula θ = tan⁻¹(Δy/Δx) gives an angle in (−90°, 90°) the
    "principal" value. To get the correct direction:

      • If Δx > 0, Δy > 0:  θ is in the first quadrant (as computed).
      • If Δx > 0, Δy < 0:  θ is in the fourth quadrant (as computed, negative).
      • If Δx < 0, Δy > 0:  θ is in the second quadrant: θ_correct = θ + 180°.
      • If Δx < 0, Δy < 0:  θ is in the third quadrant: θ_correct = θ + 180°.

    The atan2 function (§10) handles this automatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. APPLICATIONS IN PHYSICS VECTOR DIRECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function appears throughout physics whenever vectors are decomposed into components.

  THE VECTOR DECOMPOSITION:

    Any vector can be written in terms of horizontal and vertical
    components:

      Vector → (F_x, F_y).

    The direction angle θ from the horizontal satisfies:

      tan θ = F_y / F_x.

    Equivalently:

      θ = tan⁻¹(F_y / F_x).

  EXAMPLES:

    FORCE:

      A force of magnitude 50 N acts at 30° above horizontal. Components:

        F_x = 50 cos 30° ≈ 43.30 N.
        F_y = 50 sin 30° = 25 N.

      Conversely, if F_x = 30 N and F_y = 40 N:

        θ = tan⁻¹(40/30) = tan⁻¹(4/3) ≈ 53.13°.

        Magnitude = √(30² + 40²) = 50 N.

    PROJECTILE MOTION:

      For a projectile launched at angle θ with initial speed v₀:

        v_x = v₀ cos θ   (constant horizontal velocity, neglecting air resistance).
        v_y = v₀ sin θ   (initial vertical velocity; decreases due to gravity).

      The launch angle θ = tan⁻¹(v_y / v_x).

      The optimal launch angle for maximum range (on level ground,
      ignoring air resistance) is 45°, because:

        range = (v₀² sin 2θ) / g maximised when 2θ = 90°, i.e., θ = 45°.

    INCLINED PLANES:

      For a block on an inclined plane at angle θ, the components of
      gravity are:

        Along the plane:  mg sin θ  (drives the motion).
        Perpendicular:    mg cos θ  (normal-force compensation).

      The ratio (along / perpendicular) = tan θ again a tangent ratio.

    VELOCITY VECTORS:

      For an object moving at velocity v at angle θ:

        v_x = v cos θ,  v_y = v sin θ.
        θ = tan⁻¹(v_y / v_x).

    ACCELERATION AND FORCE RESOLUTION:

      In any Newton's-law problem involving angles, the components are:

        F_parallel = F cos θ   (along the reference direction).
        F_perpendicular = F sin θ  (perpendicular).

      When the direction is unknown but the components are known, the
      angle is θ = tan⁻¹(F_perpendicular / F_parallel).

  THE UNIVERSAL PATTERN:

    In every physics setting, the direction angle is the arctangent
    of the ratio of two perpendicular components. Tangent is the
    "angle-from-components" function.

  THE SIGN AND QUADRANT:

    The vector direction may point in any of the four quadrants. The
    arctangent function returns a value in (−90°, 90°); the correct
    quadrant must be determined by inspecting the signs of both
    components. (This is the same issue as in navigation, §8.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. APPLICATIONS IN COMPUTER GRAPHICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Computer graphics and game programming use tangent for orientation, rotation, and direction calculations.

  THE DIRECTION FROM ONE POINT TO ANOTHER:

    Given two points (x₁, y₁) and (x₂, y₂):

      Δx = x₂ − x₁.
      Δy = y₂ − y₁.

    The angle of the vector from point 1 to point 2 is:

      θ = tan⁻¹(Δy / Δx).

    This is used to make a player face a target, orient a projectile,
    or aim a camera.

  THE ATAN2 FUNCTION:

    Programming languages provide atan2(y, x) the "two-argument
    arctangent" which returns the angle whose tangent is y/x, but
    *correctly distinguishes quadrants*:

      atan2(Δy, Δx) returns an angle in (−180°, 180°], covering all
      four quadrants.

    Example:

      atan2(1, 1)    ≈ 45°.       (first quadrant)
      atan2(1, −1)   ≈ 135°.      (second quadrant)
      atan2(−1, −1)  ≈ −135°.     (third quadrant)
      atan2(−1, 1)   ≈ −45°.      (fourth quadrant)

    Whereas the naive atan(y/x) would give a value in (−90°, 90°)
    the same result for quadrants 1 and 3 and for quadrants 2 and 4,
    causing errors in orientation.

  THE ROTATION ANGLE:

    In 2D graphics, rotating a shape by angle θ uses cos θ and sin θ:

      x′ = x cos θ − y sin θ.
      y′ = x sin θ + y cos θ.

    The reverse computing the rotation from an old point to a new
    point uses the tangent to determine the angle.

  THE CAMERA ANGLE:

    In 3D graphics, the camera's orientation is determined by:
      • The position (x, y, z).
      • The direction vector (which may be parameterised by tangent-related
        angles, or by quaternion components involving tangent).
      • The field of view (an angular measure).

    Tangent appears in the perspective projection matrix (via the cotangent
    of the half-field-of-view).

  THE SLOPE CALCULATION:

    For a line segment between two points:

      m = Δy / Δx.
      θ = atan2(Δy, Δx).

    The angle of the line is used for:
      • Rotating sprites to align with a path.
      • Determining collision-normal directions.
      • Placing shadows and reflections correctly.
      • Animating motion along a curve.

  THE LINE-LINE INTERSECTION:

    The angle between two lines with slopes m₁, m₂ is:

      tan θ = |(m₂ − m₁) / (1 + m₁ m₂)|.

    This is the angle-difference formula for tangent used in
    computational geometry for detecting intersection angles, drawing
    charts, and detecting collision surfaces.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE TWO-TRIANGLE SURVEYING TECHNIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the base of the object is inaccessible (e.g., a tower across a river), one measurement is not enough. The surveyor takes two observations from different points on a known baseline.

  THE SETUP:

    Two observation points A and B on a horizontal baseline, separated
    by a known distance L. The object (height h) stands on the baseline,
    with its base at a point on the line through A and B, on the far side
    of B from A.

    Measure:
      • α = angle of elevation from A to the top of the object (A is
        farther from the object).
      • β = angle of elevation from B to the top of the object (B is
        closer to the object).

    Let d = horizontal distance from B to the base of the object.

  THE DERIVATION:

    From A (farther from the object, distance d + L to the base):

      tan α = h / (d + L)   ⇒   h = (d + L) tan α.

    From B (nearer to the object, distance d to the base):

      tan β = h / d         ⇒   h = d · tan β.

    Equate the two expressions for h:

      (d + L) tan α = d · tan β
      d tan α + L tan α = d tan β
      L tan α = d (tan β − tan α)
      d = L tan α / (tan β − tan α).

    Then:

      h = d · tan β = L · tan α · tan β / (tan β − tan α).

  THE GENERAL HEIGHT FORMULA:

    h = L · (tan α · tan β) / (tan β − tan α).

    This uses only the known baseline L and the two measured angles
    no need to measure the horizontal distance to the object.

  THE CONFIGURATION:

    The formula assumes:
      • A and B lie on the same horizontal line (the baseline).
      • B is closer to the object than A (so β > α when both are acute).
      • The base of the object lies on the line through A and B, on the
        far side of B from A (the baseline points toward the object).
      • Both angles are measured from the same horizontal plane.
      • The object is vertical.

    For other configurations (e.g., the object's base between A and B,
    or the baseline not aligned with the object), the formula must be
    modified. The general principle equating two expressions for the
    height from two different baseline positions remains.

  WORKED EXAMPLE:

    A tower is on the far side of a river. From point A, angle of
    elevation to the tower is 30°. Walking 100 m toward the tower
    (to point B), the angle of elevation is 60°.

      α = 30°, β = 60°, L = 100 m.

      h = 100 · (tan 30° · tan 60°) / (tan 60° − tan 30°)
        = 100 · (√3/3 · √3) / (√3 − √3/3)
        = 100 · (1) / (2√3/3)
        = 100 · 3 / (2√3)
        = 300 / (2√3)
        = 150 / √3
        = 50√3
        ≈ 86.60 m.

    So the tower is about 86.6 m high.

  THE GENERAL PRINCIPLE:

    The two-triangle technique *eliminates* the horizontal distance
    between the observation point and the object by measuring it in
    terms of the *known* baseline L. It converts an "inaccessible base"
    problem into a "measurable baseline" problem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. APPLICATIONS IN CALCULUS THE TANGENT LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The word "tangent" has a second meaning in calculus: the tangent *line* to a curve. The connection is the slope.

  THE DERIVATIVE AS SLOPE:

    For a curve y = f(x), the derivative f′(x) at a point x = a is
    the *slope* of the tangent line to the curve at the point (a, f(a)).

      f′(a) = slope of the tangent line at (a, f(a)).

  THE TANGENT LINE EQUATION:

    Using the point-slope form:

      y − f(a) = f′(a)(x − a).

    This is the equation of the tangent line.

  THE GEOMETRIC MEANING:

    The tangent line touches the curve at exactly one point (the point
    of tangency) and has the same slope as the curve there. Near the
    point of tangency, the curve and the tangent line are nearly
    indistinguishable the tangent line is the "best straight-line
    approximation" to the curve at that point.

  THE INCLINATION ANGLE OF THE TANGENT LINE:

    The angle θ that the tangent line makes with the positive x-axis
    satisfies:

      tan θ = f′(a)   ⇒   θ = tan⁻¹(f′(a)).

    So:

      • f′(a) > 0:  θ ∈ (0°, 90°) the tangent line slopes up.
      • f′(a) = 0:  θ = 0° horizontal tangent line.
      • f′(a) < 0:  θ ∈ (−90°, 0°) the tangent line slopes down.
      • f′(a) → ∞:  θ → 90° vertical tangent line (derivative undefined).

  WORKED EXAMPLE:

    Find the tangent line to f(x) = x² at x = 2.

      Step 1: Find the point.
        f(2) = 4.   Point: (2, 4).

      Step 2: Find the derivative.
        f′(x) = 2x.   f′(2) = 4.

      Step 3: Write the tangent line equation.
        y − 4 = 4(x − 2)
        y = 4x − 4.

      Step 4: Inclination angle.
        tan θ = 4  ⇒  θ = tan⁻¹(4) ≈ 75.96°.

  ANOTHER EXAMPLE WITH INCLINATION ANGLE:

    Find the tangent line to f(x) = ln x at x = 1 and its inclination
    angle.

      f(1) = ln 1 = 0.   Point: (1, 0).
      f′(x) = 1/x.   f′(1) = 1.
      Tangent line: y − 0 = 1(x − 1), i.e., y = x − 1.
      Inclination angle: tan θ = 1  ⇒  θ = 45°.

  THE FULL TANGENT-LINE FAMILY:

    For each point x = a, the tangent line has:
      • Slope m = f′(a).
      • Point of tangency (a, f(a)).
      • Equation y − f(a) = f′(a)(x − a).
      • Inclination angle θ = tan⁻¹(f′(a)).

    As a varies, the tangent lines "sweep" around the curve the
    family of all tangent lines encodes the entire curve's shape.

  THE CONNECTION TO TRIGONOMETRIC TANGENT:

    The calculus tangent line has its *slope* equal to f′(a). The
    trigonometric tangent of the inclination angle is *the same slope*:

      tan(θ) = f′(a).

    So the trigonometric function tan θ is literally "the slope at
    inclination angle θ," and the calculus "tangent line" is literally
    "the line with slope equal to the trigonometric tangent of its
    inclination angle." The two uses of "tangent" are the same word
    with the same meaning the connection is slope.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. TANGENT TO CIRCLES AND OTHER GEOMETRIC APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function and the geometric tangent to a circle are connected through the radius-perpendicular property.

  THE TANGENT LINE TO A CIRCLE:

    At any point P on a circle, the tangent line is perpendicular
    to the radius to P. This means:

      slope of tangent × slope of radius = −1.

    If the radius has slope m_rad, the tangent has slope m_tan = −1/m_rad.

  THE TANGENT FROM AN EXTERNAL POINT:

    From an external point A to a circle of radius r at centre O,
    the tangent length L satisfies:

      L = √(OA² − r²)   (tangent-chord theorem).

    And the angle between the segment AO and the tangent line satisfies:

      sin(angle) = r / OA,   or   tan(angle) = r / L.

  THE TRIGONOMETRIC CONNECTION:

    The tangent function gives the ratio of the two legs of the
    right triangle formed by:
      • The radius to the tangent point.
      • The tangent segment from the external point.
      • The line from the external point to the centre.

    This is used in geometry problems involving circles, tangents, and
    angles and in applications like optics (the reflection of a light
    ray from a curved mirror, where the tangent to the mirror at the
    reflection point governs the reflection angle).

  OTHER GEOMETRIC APPLICATIONS:

    • The angle between two lines (via the tangent-difference formula):
      tan(θ₁ − θ₂) = (tan θ₁ − tan θ₂) / (1 + tan θ₁ tan θ₂).
    • The angle bisector of two lines (via the tangent formula for
      half-angles).
    • The slope of the tangent to a conic section at a point.
    • Trigonometric substitution in integration (using tan θ to
      parameterise √(a² + x²) forms).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE FOUR MASTER FORMULAS AND THEIR INVERSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Nearly every tangent application reduces to one of four formulas, each with an inverse form for finding a different unknown.

  MASTER FORMULA 1 HEIGHT FROM DISTANCE AND ANGLE:

    h = d · tan θ.

    (Given horizontal distance and angle of elevation, find height.)

  MASTER FORMULA 2 DISTANCE FROM HEIGHT AND ANGLE:

    d = h / tan θ.

    (Given height and angle, find horizontal distance.)

  MASTER FORMULA 3 ANGLE FROM HEIGHT AND DISTANCE:

    θ = tan⁻¹(h / d).

    (Given height and horizontal distance, find angle.)

  MASTER FORMULA 4 SLOPE FROM ANGLE (and its inverse):

    m = tan θ.
    θ = tan⁻¹(m).

    (Convert between angle and slope.)

  THE FOUR FORMULAS ARE ONE RELATIONSHIP:

    All four are equivalent forms of tan θ = h/d, solved for a different
    variable each time. The relationship tan θ = h/d is the underlying
    triangle; the four formulas are the four ways to use it.

  THE EXTENSIONS:

    WITH EYE HEIGHT:         H = h_eye + d · tan θ.
    WITH SLOPE INSTEAD OF ANGLE:  h = m · d.
    TWO-TRIANGLE:            h = L · tan α tan β / (tan β − tan α).
    VECTOR DIRECTION:        θ = tan⁻¹(Δy / Δx).
    TANGENT LINE:            y − f(a) = f′(a)(x − a).

  THE UNIVERSAL PATTERN:

    Every application is a manipulation of tan θ = (vertical change) /
    (horizontal change) with the "change" being lengths, distances,
    slopes, or vector components depending on the application.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE EYE-HEIGHT CORRECTION THE REAL-WORLD DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In real-world height problems, the angle of elevation is measured from the observer's eyes, not from the ground. This introduces a correction term.

  THE ISSUE:

    If the angle is measured from eye height h_eye, the triangle formed
    is:
      • Vertical leg: h_object − h_eye.
      • Horizontal leg: d.
      • Angle: θ.

    So tan θ = (h_object − h_eye) / d, and:

      h_object = h_eye + d · tan θ.

  THE EXAMPLE:

    Distance from observer to building: d = 30 m.
    Angle of elevation to the top: θ = 40°.
    Observer's eye height: h_eye = 1.6 m.

    Height above eye level:
      h = 30 · tan 40° ≈ 30 · 0.8391 ≈ 25.17 m.

    Total building height:
      H = 1.6 + 25.17 ≈ 26.77 m.

    So the building is about 26.77 m tall.

  THE COMMON ERROR:

    Students often forget to add the eye height, reporting 25.17 m
    instead of 26.77 m an error of 1.6 m (~6%). For tall objects
    (mountains, skyscrapers), the error is negligible; for short objects
    (statues, small buildings), it matters.

  THE GENERAL RULE:

    Whenever the angle is measured from a point above the base of the
    object, add the observer's height to the computed h = d·tan θ to
    get the total height. Whenever the angle is measured from the base
    of the object (e.g., by an instrument placed on the ground), no
    correction is needed.

  THE INSTRUMENT HEIGHT:

    In surveying with a theodolite, the instrument is mounted on a
    tripod the "instrument height" is the height of the instrument
    above the ground. If the baseline is measured at the instrument
    level, the correction is the instrument height. In practice, both
    the instrument height and the target height (a prism or reflector
    at the object) are recorded and corrected for.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any tangent application:

  Step 1 Sketch the situation.
    Draw the right triangle: horizontal baseline, vertical height,
    line of sight. Label the known quantities (angle, distance, height)
    and the unknown to solve for.

  Step 2 Identify the right triangle.
    Confirm the triangle is right-angled (at the ground point or the
    observer's position, depending on the setup). If it is not a right
    triangle, use the Law of Sines or Cosines instead.

  Step 3 Assign variables.
    Let θ = angle (elevation, depression, inclination).
    Let d = horizontal distance (adjacent side).
    Let h = vertical height (opposite side).

  Step 4 Choose the appropriate formula.
    tan θ = h / d  (the core relationship).
    • If h is unknown:  h = d · tan θ.
    • If d is unknown:  d = h / tan θ.
    • If θ is unknown:  θ = tan⁻¹(h / d).

  Step 5 Add the eye-height correction if needed.
    If the angle is measured from above the object's base:
      H = h_eye + d · tan θ.

  Step 6 Compute.
    Use a calculator for tan and tan⁻¹ (arctan). Verify the mode
    (degrees vs. radians) most applications use degrees.

  Step 7 Check the result.
    • Is the height reasonable compared to the distance?
    • Does the angle match the expected steepness?
    • Are units consistent (metres, feet, etc.)?

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Using sine or cosine instead of tangent.
    For a height problem, the relevant ratio is vertical/horizontal,
    which is tangent. Sine uses vertical/hypotenuse; cosine uses
    horizontal/hypotenuse. The wrong function gives the wrong answer.
    Check: which sides of the triangle do you know or need? If both are
    legs, use tangent.

  Mistake 2: Forgetting the eye-height correction.
    The angle is measured from eye level, so the computed h = d·tan θ
    is the height *above eye level*, not the total height. Add h_eye
    to get the total. This is the most common practical error.

  Mistake 3: Mixing degrees and radians.
    Most surveying and construction problems use degrees. Some physics
    problems use radians. Using the wrong unit for a trigonometric
    function gives nonsense (e.g., tan(1) with 1 radian ≠ tan(1°) with
    1 degree). Always confirm the calculator mode.

  Mistake 4: Using tan⁻¹ instead of tan (or vice versa).
    If you know the angle and one side, use tan to find the other side.
    If you know two sides, use tan⁻¹ (arctan) to find the angle. Using
    the wrong direction gives a wrong answer.

  Mistake 5: Assuming the triangle is a right triangle when it isn't.
    The tangent formulas (tan θ = h/d) apply to *right triangles*.
    For non-right triangles (oblique triangles), use the Law of Sines
    or Cosines. Verify the right angle before applying the tangent.

  Mistake 6: Confusing angle of elevation with angle of depression.
    Elevation: looking up. Depression: looking down. Both use tan θ = h/d,
    but the "θ" is measured from a horizontal line in different directions.
    The numerical value is often the same (alternate interior angles),
    but the physical setup matters for correctly identifying which
    quantity to compute.

  Mistake 7: Forgetting the "add or subtract" for elevation vs. depression.
    For elevation, the computed h = d·tan θ is *above* the observer.
    For depression, it is *below* the observer. Both give |h| = d·tan θ,
    but the position (above/below) differs. If the question asks "how
    far below the observer" or "how tall the building is" (which
    depends on whether the observer is on the ground or on the roof),
    the sign is essential.

  Mistake 8: Confusing slope angle with slope ratio.
    "Slope" can mean the ratio m = Δy/Δx (= tan θ) OR the angle θ.
    A "10% grade" means m = 0.10, not θ = 10°. Confusing these gives
    the wrong result. The conversion is: m = tan θ, and θ = tan⁻¹(m).

  Mistake 9: Forgetting the quadrant in vector direction.
    θ = tan⁻¹(Δy/Δx) gives an angle in (−90°, 90°). For vectors in the
    second or third quadrant (Δx < 0), the direction needs +180° (or
    −180°). The correct quadrant must be determined from the signs of
    Δx and Δy. Use atan2(Δy, Δx) in programming.

  Mistake 10: Using the two-triangle formula with the wrong configuration.
    The formula h = L · tan α tan β / (tan β − tan α) assumes A and B
    are on a baseline extending toward the object, with B closer to the
    object. Other configurations (object between A and B, baseline not
    aligned with the object) require different formulas. Always derive
    from the specific geometry of the problem.

  Mistake 11: Forgetting that tan 90° is undefined.
    For a vertical line of sight (the object is directly overhead),
    tan 90° = opposite/adjacent = opposite/0, which is undefined. The
    formula h = d · tan θ fails when d = 0. The object is directly above
   the height equals the slant distance directly (no horizontal
    component to use tangent with).

  Mistake 12: Reporting the wrong units.
    Heights are in metres, feet, etc.; angles are in degrees or radians;
    slopes are dimensionless (or expressed as percentages). Reporting
    "the height is 20 degrees" or "the angle is 20 metres" is a sign of
    confusion between the units.

  Mistake 13: Forgetting that tan is periodic with period 180°.
    tan(θ + 180°) = tan θ. The arctangent function returns a "principal
    value" in (−90°, 90°). For a directional angle that should be in
    a different half-plane (e.g., southwest), the answer needs to be
    adjusted by ±180°.

  Mistake 14: Confusing the "tangent line" of calculus with the
    trigonometric tangent.
    The trigonometric tangent is a *function* (angle → ratio). The
    calculus tangent line is a *line* (touching a curve at a point).
    They are related: the slope of the tangent line is the trigonometric
    tangent of the inclination angle. But they are not the same object.

  Mistake 15: Using the tangent line formula (y − f(a) = f′(a)(x − a))
    with a value of f′(a) that was computed by the wrong differentiation
    rule.
    The formula is only valid when f′(a) is the correct derivative. If
    the derivative was computed incorrectly (wrong rule, missing chain
    rule, etc.), the tangent line is wrong.

  Mistake 16: Reporting the tangent line slope without the point.
    The tangent line equation needs both the slope *and* the point of
    tangency. Reporting only the slope gives an incomplete picture
    (infinitely many parallel lines have the same slope). Always give
    the full equation or the point-plus-slope pair.

  Mistake 17: Forgetting that in an angle of elevation problem where
    the observer is on a cliff or elevated point, the "horizontal
    distance" is measured at the observer's level, not at the ground
    level of the object.
    If the object's base is at ground level and the observer is on a
    cliff, the horizontal distance is measured at the cliff level the
    vertical leg of the triangle is (height of object) − (height of
    cliff base relative to ground), which needs careful accounting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE MASTER RATIO:
    tan θ = opposite / adjacent = vertical change / horizontal change.

  FOUR BASIC FORMULAS:
    Height:       h = d · tan θ.
    Distance:     d = h / tan θ.
    Angle:        θ = tan⁻¹(h / d).
    Slope:        m = tan θ.

  WITH EYE HEIGHT:
    H = h_eye + d · tan θ.

  TWO-TRIANGLE SURVEYING:
    h = L · (tan α · tan β) / (tan β − tan α).

  VECTOR DIRECTION:
    θ = tan⁻¹(F_y / F_x),  or  atan2(F_y, F_x)  (proper quadrant).

  SLOPE / GRADE:
    m = tan θ.   Grade (%) = 100 · m = 100 · tan θ.

  INCLINATION ANGLE FROM SLOPE:
    θ = tan⁻¹(m).

  CALCULUS TANGENT LINE:
    y − f(a) = f′(a)(x − a).
    Slope = f′(a).
    Inclination angle = tan⁻¹(f′(a)).

  SPECIAL TANGENT VALUES:
    tan 0° = 0.
    tan 30° = √3/3 ≈ 0.577.
    tan 45° = 1.
    tan 60° = √3 ≈ 1.732.
    tan 90° = undefined.

  COMPLEMENTARY ANGLES:
    tan(90° − θ) = cot θ = 1 / tan θ.

  ANGLE-OF-ELEVATION/DEPRESSION DUALITY:
    Angle of depression from A to B = angle of elevation from B to A
    (alternate interior angles).

  QUADRANT CHECK FOR VECTOR DIRECTION:
    Q1 (Δx > 0, Δy > 0):  θ = tan⁻¹(Δy/Δx)             (0° to 90°).
    Q2 (Δx < 0, Δy > 0):  θ = tan⁻¹(Δy/Δx) + 180°      (90° to 180°).
    Q3 (Δx < 0, Δy < 0):  θ = tan⁻¹(Δy/Δx) + 180°      (180° to 270°).
    Q4 (Δx > 0, Δy < 0):  θ = tan⁻¹(Δy/Δx)             (−90° to 0°, or 270° to 360°).

  STANDARD WORKED EXAMPLES:
    Building 20 m away, θ = 45°:  h = 20 m.
    Building 30 m away, θ = 60°:  h = 30√3 ≈ 51.96 m.
    Tower, depression 30° from 50 m:  d = 50/tan 30° ≈ 86.60 m.
    Road slope 10°:  m = tan 10° ≈ 0.1763, grade ≈ 17.63%.
    Boat 8 km east, 6 km north:  θ = tan⁻¹(6/8) ≈ 36.87° north of east.
    Tower 100 m baseline, α = 30°, β = 60°:  h = 50√3 ≈ 86.60 m.
    f(x) = x² at x = 2:  f′(2) = 4, tangent line y = 4x − 4, angle ≈ 75.96°.
    f(x) = ln x at x = 1:  f′(1) = 1, tangent line y = x − 1, angle = 45°.

  APPLICATIONS SUMMARY:
    Geometry:  height, distance, angle, slope of any right-triangle setup.
    Construction:  roof pitch, ramp angle, stair incline, road grade.
    Surveying:  heights of inaccessible objects, elevation differences,
      two-triangle technique for inaccessible bases.
    Navigation:  direction and bearing from components.
    Physics:  vector direction, projectile launch angles, inclined-plane
      components.
    Computer graphics:  direction from one point to another, atan2,
      rotation angles, line-segment orientation.
    Calculus:  slope of the tangent line to a curve at a point.
    Engineering:  roof load analysis, structural forces at angles,
      cable tension directions.

  CONNECTIONS:
    • Right-triangle trigonometry: sin, cos, tan.
    • Coordinate geometry: slope = Δy/Δx = tan θ.
    • Vectors: components (F_x, F_y), direction tan⁻¹(F_y/F_x).
    • Calculus: derivative = slope of tangent line.
    • Complex numbers: argument of z = x + iy is θ = atan2(y, x).
    • Polar coordinates: θ = tan⁻¹(y/x) the angle coordinate.
    • Trigonometric identities: tan(θ₁ ± θ₂) = (tan θ₁ ± tan θ₂) /
      (1 ∓ tan θ₁ tan θ₂).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The tangent function is the angle-measure of slope. tan θ = opposite/adjacent
  = vertical/horizontal = Δy/Δx which is exactly what "slope" means.
  Every application of tangent from measuring a building's height to
  computing a derivative is a manipulation of this single ratio.

The five operational truths:

  1. Tangent is the slope function.
       tan θ = vertical change / horizontal change. This is the
       definition of slope. Every application is a re-expression of
       this ratio: height/distance, slope/run, rise/run, grade,
       derivative, inclination.

  2. The four basic formulas are one relationship.
       h = d·tan θ, d = h/tan θ, θ = tan⁻¹(h/d), m = tan θ all are
       equivalent forms of tan θ = h/d. Solving for a different unknown
       is just rearranging this single equation.

  3. Real-world problems need real-world corrections.
       Eye height (the observer's height above ground), instrument
       height (for surveying), and the quadrant (for direction) are the
       three most common corrections that must be applied. The
       bare formula tan θ = h/d assumes the base of the triangle is at
       the reference level real problems must account for the offset.

  4. Elevation and depression are the same triangle viewed from opposite
       ends.
       The angle of depression from A to B equals the angle of elevation
       from B to A. The formula tan θ = h/d is symmetric the "height"
       and "distance" play the same roles regardless of which end you
       measure from.

  5. The calculus tangent line is the deepest application.
       The derivative f′(x) at a point is exactly tan θ the
       trigonometric tangent of the inclination angle of the tangent
       line. The word "tangent" in "tangent line" and "tangent function"
       refers to the same thing: a line/curve that touches with a
       well-defined slope. This connection slope = derivative =
       tan(inclination) is the bridge from trigonometry to calculus.

The connection to the rest of calculus:

  The tangent function appears in calculus in two distinct but related
  ways:

    • As the *trigonometric function* tan x a standard elementary
      function with derivative sec² x and integral −ln|cos x| + C. It
      appears in trigonometric integrals, in tangent substitution, and
      in the parametric derivative of polar curves.

    • As the *slope of the tangent line* the geometric interpretation
      of the derivative. The derivative f′(a) is the slope of the
      tangent line at (a, f(a)); the inclination angle is tan⁻¹(f′(a)).
      Every optimization problem, curve-sketching analysis, and
      approximation technique uses this interpretation.

  The two are linked by the identity:

    slope = tan(inclination angle)   and   inclination angle = tan⁻¹(slope).

  Beyond calculus, tangent is a workhorse for:

    • Trigonometry: right-triangle problems, identities (tan(A+B), etc.).
    • Analytic geometry: slope, inclination, angle between lines.
    • Vectors: direction angle from components.
    • Complex analysis: argument of a complex number.
    • Polar coordinates: the angular coordinate from (x, y).
    • Computer graphics: orientations, rotations, and aim directions.
    • Physics: vector decomposition, forces, projectile motion.
    • Engineering: slopes, grades, structural analysis.

  The single most important formula:
    tan θ = opposite / adjacent = vertical / horizontal = Δy / Δx.

  The single most important idea:
    Tangent is the ratio of vertical to horizontal change which is
    slope. Whether measuring a building (h = d tan θ), finding a road
    grade (m = tan θ), aiming a projectile (θ = tan⁻¹(v_y/v_x)), or
    computing a derivative (slope of tangent = f′(x)), the same
    ratio appears. The tangent function is the mathematical language
    of steepness, direction, and rate of change and its applications
    span from the most elementary surveying problem to the most
    abstract calculus computation.
  `,
  examples: [
    "tan 45° = 1 → height equals distance",
    "tan 60° = √3 → height = √3 × distance",
    "tan 30° = √3/3 → height = distance × √3/3",
    "Height: 20 m away, θ = 45° → h = 20 · 1 = 20 m",
    "Height: 30 m away, θ = 60° → h = 30 · √3 ≈ 51.96 m",
    "Height with eye level: 30 m away, θ = 40°, eye = 1.6 m → H = 1.6 + 30 tan 40° ≈ 26.77 m",
    "Depression: 50 m tall building, θ = 30° → d = 50 / tan 30° ≈ 86.60 m",
    "Roof pitch: rise 3 m, run 6 m → tan θ = 0.5, θ = tan⁻¹(0.5) ≈ 26.57°",
    "Ramp: 1:12 slope → tan θ = 1/12, θ ≈ 4.76°",
    "Road grade: 10% → m = 0.10, θ = tan⁻¹(0.10) ≈ 5.71°",
    "Road angle 10° → m = tan 10° ≈ 0.1763, grade ≈ 17.63%",
    "Navigation: 8 km east, 6 km north → θ = tan⁻¹(6/8) ≈ 36.87° north of east",
    "Physics: F_x = 30 N, F_y = 40 N → θ = tan⁻¹(40/30) ≈ 53.13°, |F| = 50 N",
    "Projectile optimum launch angle: 45° (maximum range on level ground)",
    "Two-triangle survey: L = 100 m, α = 30°, β = 60° → h = 50√3 ≈ 86.60 m",
    "Two-triangle general: h = L · (tan α · tan β) / (tan β − tan α)",
    "Tangent line to f(x) = x² at x = 2: f′(2) = 4, tangent y = 4x − 4, inclination ≈ 75.96°",
    "Tangent line to f(x) = ln x at x = 1: f′(1) = 1, tangent y = x − 1, inclination = 45°",
    "Angle between two lines: tan θ = |(m₂ − m₁) / (1 + m₁ m₂)|",
    "Vector direction: θ = atan2(Δy, Δx) handles all four quadrants correctly",
    "Computer graphics: rotation matrix [[cos θ, −sin θ], [sin θ, cos θ]]",
    "Slope from two points: m = (y₂ − y₁)/(x₂ − x₁), θ = tan⁻¹(m)",
    "Tangent from external point to circle: L = √(OA² − r²), tan(angle) = r/L",
    "Eye-height correction is the #1 source of real-world error",
    "Units: degrees vs. radians always check calculator mode",
    "Common error: using sine instead of tangent for a height problem (sine = vertical/hypotenuse, tangent = vertical/horizontal)",
    "Common error: forgetting the eye-height correction h = d·tan θ is height above eye level, not total height",
    "Common error: confusing slope angle with slope ratio (10° ≠ 10% grade)",
    "Common error: forgetting the quadrant in vector direction (atan returns only (−90°, 90°), atan2 handles all quadrants)",
    "Common error: assuming a right triangle when the triangle is oblique use Law of Sines/Cosines",
    "Common error: confusing tangent (trig function) with tangent line (calculus)",
    "Common error: misapplying the two-triangle formula to the wrong configuration of A, B, and the object",
    "Common error: forgetting tan 90° is undefined (vertical line of sight)",
    "Common error: forgetting to report units (metres, feet, degrees, or %)",
    "Common error: confusing angle of elevation with angle of depression in the setup (though the numerical tan is the same)",
    "Procedure (height): sketch → identify right triangle → tan θ = h/d → h = d tan θ → add eye height",
    "Procedure (distance): sketch → tan θ = h/d → d = h / tan θ",
    "Procedure (angle): sketch → tan θ = h/d → θ = tan⁻¹(h/d) → check quadrant",
    "Procedure (slope): m = Δy/Δx → θ = tan⁻¹(m); or m = tan θ if θ is given",
    "Procedure (calculus tangent line): f′(a) → point (a, f(a)) → equation y − f(a) = f′(a)(x − a)",
  ],
};

export default topic;