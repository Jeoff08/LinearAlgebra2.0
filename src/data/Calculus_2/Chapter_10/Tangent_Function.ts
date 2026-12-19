// filename: TangentFunction.ts

const topic = {
  id: "tangent-function",
  title: "Tangent Function",
  summary:
    "A fundamental trigonometric function defined as the ratio of sine to cosine: tan x = sin x / cos x. Because it is the ratio of sine to cosine, it inherits properties from both: it is undefined where cos x = 0 (i.e., x = π/2 + nπ), producing vertical asymptotes; its range is the entire real line (−∞, ∞), with no upper or lower bound; its period is π (half the period of sine and cosine); and it is an odd function (symmetric about the origin, tan(−x) = −tan x). The tangent function is essential in calculus, geometry, and physics: its derivative is d/dx(tan x) = sec²x (with Chain Rule: d/dx(tan u) = sec²u · u'), its integral is ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C, and the Pythagorean identity 1 + tan²x = sec²x is one of the most frequently used identities in trigonometric integration. Geometrically, tangent represents the slope of a line the ratio of vertical change to horizontal change making it the natural function for angles, slopes, and rates of change. Key values: tan 0 = 0, tan(π/6) = √3/3, tan(π/4) = 1, tan(π/3) = √3, tan(π/2) undefined (vertical asymptote). This treatment develops the definition, the right-triangle interpretation (SOH-CAH-TOA), the unit-circle interpretation, the domain, range, period, and graph (with vertical asymptotes at x = π/2 + nπ and the characteristic S-shaped branches), the x-intercepts at x = nπ, the key values, the slope interpretation, the derivative with full Quotient Rule derivation, the Chain Rule versions, the integral with the full u-substitution derivation, the Pythagorean identity, the comparison with sine and cosine, the inverse tangent function, the applications in geometry/engineering/physics/computer graphics, and the fifteen common mistakes that produce wrong answers.",
  details: `
The tangent function is the ratio of sine to cosine: tan x = sin x / cos x. This deceptively simple definition produces a function with a distinctive combination of properties: vertical asymptotes wherever cosine is zero, an unbounded range (−∞, ∞), a period of π (half that of sine and cosine), odd symmetry, and a characteristic S-shaped graph. The tangent function is essential in calculus its derivative is sec²x, its integral is −ln|cos x| + C, and the Pythagorean identity 1 + tan²x = sec²x is used constantly in trigonometric integration. Geometrically, tangent measures slope the ratio of vertical change to horizontal change making it the natural function for angles, slopes, and rates of change.

The one-sentence idea:

  The tangent function is the ratio of sine to cosine: tan x = sin x / cos x.
  It is defined wherever cos x ≠ 0, has range (−∞, ∞), period π,
  vertical asymptotes at x = π/2 + nπ, x-intercepts at x = nπ,
  derivative sec²x, and integral −ln|cos x| + C = ln|sec x| + C.

The one-formula summary:

  THE DEFINITION:

    tan x = sin x / cos x.

  THE DOMAIN:

    x ≠ π/2 + nπ  for all integers n.

  THE RANGE:

    (−∞, ∞).

  THE PERIOD:

    π  (half of sine/cosine's 2π).

  THE X-INTERCEPTS:

    x = nπ  for all integers n.

  THE VERTICAL ASYMPTOTES:

    x = π/2 + nπ  for all integers n.

  THE DERIVATIVE:

    d/dx (tan x) = sec²x.
    d/dx (tan u) = sec²u · u'.  (Chain Rule).

  THE INTEGRALS:

    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C.
    ∫ sec²x dx = tan x + C.

  THE PYTHAGOREAN IDENTITY:

    1 + tan²x = sec²x.

  THE KEY VALUES:

    tan 0 = 0.
    tan(π/6) = √3/3 ≈ 0.577.
    tan(π/4) = 1.
    tan(π/3) = √3 ≈ 1.732.
    tan(π/2) undefined (vertical asymptote).

  THE PARITY:

    tan(−x) = −tan x  (odd, symmetric about origin).

  THE RIGHT-TRIANGLE RATIO:

    tan θ = opposite / adjacent.

  THE SLOPE INTERPRETATION:

    tan θ = slope of a line at angle θ to the horizontal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function is defined as the ratio of sine to cosine. This definition drives all its properties domain, range, period, graph, derivative, integral.

  THE DEFINITION:

    tan x = sin x / cos x.

    Wherever cosine is defined and nonzero, tangent equals the ratio
    of sine to cosine.

  THE GEOMETRIC MEANING:

    In a right triangle, tan θ = opposite/adjacent. This is the
    SLOPE of the angle: the ratio of vertical rise to horizontal run.

    In the coordinate plane, the tangent of the angle a line makes
    with the positive x-axis equals the slope of the line:
      slope = tan θ.

  THE CONSEQUENCES OF THE DEFINITION:

    • Where cos x = 0, tan x is UNDEFINED this creates vertical
      asymptotes at x = π/2 + nπ.
    • Where sin x = 0 (i.e., x = nπ), tan x = 0 these are the
      x-intercepts.
    • The period of tan is π (not 2π) because tan(x + π) = sin(x + π)
      / cos(x + π) = (−sin x)/(−cos x) = sin x / cos x = tan x.
    • The range of tan is all real numbers because the ratio
      sin x / cos x can take any real value (as cos x approaches 0
      from either side, the ratio blows up to ±∞).
    • tan is odd: tan(−x) = sin(−x)/cos(−x) = (−sin x)/(cos x) =
      −tan x.

  WHY TANGENT IS IMPORTANT IN CALCULUS:

    • Derivative: d/dx(tan x) = sec²x one of the six standard
      trigonometric derivatives.
    • Integral: ∫ tan x dx = −ln|cos x| + C one of the four
      "logarithmic" trigonometric integrals.
    • Pythagorean identity: 1 + tan²x = sec²x used constantly in
      trigonometric integration.
    • Trigonometric substitution: x = a tan θ appears in the
      evaluation of integrals involving √(a² + x²).
    • Slope interpretation: tan θ = slope connects trigonometry
      to differential calculus (the derivative is the slope of the
      tangent line).

  THE CENTRAL DISCIPLINE:

    When working with tan x:
      • Check that cos x ≠ 0 (domain restriction).
      • Use the definition tan x = sin x / cos x to convert.
      • Use 1 + tan²x = sec²x for Pythagorean manipulations.
      • Use d/dx(tan x) = sec²x for derivatives.
      • Use ∫ tan x dx = −ln|cos x| + C for integrals.
      • Use the slope interpretation to connect to calculus.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DEFINITION AND ITS CONSEQUENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function is defined as the ratio of sine to cosine.

  THE DEFINITION:

    tan x = sin x / cos x.

  THE EXAMPLES:

    tan(0) = sin(0)/cos(0) = 0/1 = 0.
    tan(π/4) = sin(π/4)/cos(π/4) = (√2/2)/(√2/2) = 1.
    tan(π/3) = sin(π/3)/cos(π/3) = (√3/2)/(1/2) = √3.
    tan(π/6) = sin(π/6)/cos(π/6) = (1/2)/(√3/2) = 1/√3 = √3/3.
    tan(π/2) = sin(π/2)/cos(π/2) = 1/0 = UNDEFINED.

  THE THREE EQUIVALENT DEFINITIONS:

    1. Ratio definition:  tan x = sin x / cos x.
    2. Right-triangle:    tan θ = opposite / adjacent.
    3. Slope:             tan θ = slope of the line at angle θ.

  THE RECIPROCAL RELATIONSHIPS:

    cot x = 1 / tan x = cos x / sin x.
    sec x = 1 / cos x.
    csc x = 1 / sin x.

  THE PRODUCT/SHIFT RELATIONSHIPS:

    tan x · cot x = 1.
    tan(x + π) = tan x  (periodicity).
    tan(x + π/2) = −cot x  (co-function-like identity).

  THE QUOTIENT REPRESENTATION:

    tan x = sin x / cos x.

  THE IMPORTANCE FOR SIMPLIFICATION:

    When a trigonometric expression contains tan x, you can often
    simplify by replacing tan x with sin x / cos x. For example:
      tan x · cos x = sin x.
      tan x / sin x = 1 / cos x = sec x.

  THE CONNECTION TO SLOPE:

    In a coordinate plane, the slope m of a line making angle θ with
    the positive x-axis is m = tan θ.

    This is why the derivative of a function is called the "tangent"
    slope the derivative gives the slope of the tangent line, and
    the slope is the tangent of the angle of inclination.

    This connection is one of the deepest in calculus: the
    trigonometric tangent function and the geometric tangent line
    share the same mathematical role both measure slope.

  THE COMMON ERROR:

    Confusing tan x with tan⁻¹x (arctan x). The former is a ratio
    (slope); the latter is an angle. They are inverse functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. TANGENT IN A RIGHT TRIANGLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, tangent is the ratio of the opposite side to the adjacent side.

  THE RATIO DEFINITION:

    For an angle θ in a right triangle:
      tan θ = opposite side / adjacent side.

  THE SIX TRIGONOMETRIC RATIOS:

    SOH-CAH-TOA mnemonic:
      SOH:  sin θ = opposite / hypotenuse.
      CAH:  cos θ = adjacent / hypotenuse.
      TOA:  tan θ = opposite / adjacent.

    Plus the three reciprocals:
      csc θ = hypotenuse / opposite  (= 1/sin θ).
      sec θ = hypotenuse / adjacent  (= 1/cos θ).
      cot θ = adjacent / opposite    (= 1/tan θ).

  THE WORKED EXAMPLE:

    A right triangle has:
      opposite side = 3,
      adjacent side = 4,
      hypotenuse = 5.

    Then:
      tan θ = 3/4 = 0.75.
      sin θ = 3/5.
      cos θ = 4/5.

  THE GEOMETRIC INTERPRETATION:

    The tangent measures how STEEP the angle is. A small tangent value
    (close to 0) means the angle is nearly horizontal. A large tangent
    value (large positive or negative) means the angle is nearly
    vertical.

    For example:
      tan θ = 0.01  →  θ ≈ 0.57° (nearly horizontal).
      tan θ = 1     →  θ = 45° (diagonal).
      tan θ = 100   →  θ ≈ 89.4° (nearly vertical).

  THE SLOPE CONNECTION:

    In a right-triangle setup where the adjacent side is the
    horizontal run and the opposite side is the vertical rise:
      slope = rise/run = opposite/adjacent = tan θ.

    This is the fundamental connection between the tangent function
    and the slope of a line.

  THE APPLICATION TO MEASUREMENT:

    If you know the distance to an object and want its height:
      height = distance · tan θ,

    where θ is the angle of elevation from your eye to the top of the
    object.

    This is the classic use of tangent in surveying and navigation.

  THE COMMON ERROR:

    Confusing opposite and adjacent. The tangent is opposite OVER
    adjacent, not adjacent over opposite. (The latter is cotangent.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. TANGENT ON THE UNIT CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

On the unit circle, tangent is the ratio of the vertical coordinate to the horizontal coordinate.

  THE UNIT CIRCLE INTERPRETATION:

    For an angle x on the unit circle:
      sin x = vertical coordinate of the point.
      cos x = horizontal coordinate of the point.

    Therefore:
      tan x = sin x / cos x = (vertical coordinate) / (horizontal
      coordinate).

  THE GEOMETRIC PICTURE (THE TANGENT LINE):

    On the unit circle, draw the vertical tangent line x = 1 (the line
    tangent to the circle at the point (1, 0)). Extend the ray from
    the origin at angle x to intersect this tangent line at a point.
    The y-coordinate of that intersection point equals tan x.

    This is why the function is called "tangent" it is the length
    of a segment on the TANGENT LINE to the unit circle.

  THE BEHAVIOR NEAR THE VERTICAL AXIS:

    When cos x approaches 0 (the angle approaches π/2 or 3π/2):
      tan x = sin x / cos x → ±∞.

    The sign depends on which side of the vertical axis the angle
    is on:
      Just before π/2 (sin x → 1⁺, cos x → 0⁺):
        tan x → +∞.
      Just after π/2 (sin x → 1⁻... actually sin stays near 1, cos → 0⁻):
        tan x → −∞.

    So at π/2 there is a vertical asymptote with +∞ on the left and
    −∞ on the right.

  THE BEHAVIOR NEAR THE HORIZONTAL AXIS:

    When cos x = ±1 (at x = 0, π, 2π, ...), tan x = 0 these are
    the x-intercepts.

  THE RANGE FROM THE UNIT CIRCLE:

    Because the horizontal coordinate can approach 0 from either
    side (positive or negative), the ratio sin x / cos x can take
    any real value. So the range of tan is (−∞, ∞).

  THE PERIOD FROM THE UNIT CIRCLE:

    A point on the unit circle after rotating by π returns to the
    antipodal point (opposite side). The coordinates are negated:
      (cos(x + π), sin(x + π)) = (−cos x, −sin x).
    But the RATIO sin/cos is unchanged: (−sin x)/(−cos x) = sin x/cos x.
    So tan(x + π) = tan x period π.

  THE ODD SYMMETRY:

    Reflecting the point (cos x, sin x) through the origin gives
    (−cos x, −sin x) = (cos(x + π), sin(x + π)). But more directly,
    for the angle −x: (cos(−x), sin(−x)) = (cos x, −sin x) because
    cos is even and sin is odd. So tan(−x) = (−sin x)/(cos x) =
    −tan x. Tangent is ODD.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DOMAIN OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain of tangent is all real numbers except where cosine is zero.

  THE CONDITION:

    tan x = sin x / cos x is undefined when cos x = 0.

  WHERE COSINE IS ZERO:

    cos x = 0  ⇔  x = π/2 + nπ,  for all integers n.

  THE DOMAIN:

    Domain = ℝ \ {π/2 + nπ : n ∈ ℤ}.

    Equivalently, the domain is the union of open intervals:
      ...
      (−5π/2, −3π/2),
      (−3π/2, −π/2),
      (−π/2, π/2),
      (π/2, 3π/2),
      (3π/2, 5π/2),
      ...

    Each interval has length π.

  THE EXCLUDED POINTS:

    π/2, 3π/2, 5π/2, ... (positive side)
    −π/2, −3π/2, −5π/2, ... (negative side)

    These are the vertical asymptotes of the tangent graph.

  THE PHYSICAL INTERPRETATION:

    At x = π/2, the angle is 90° (straight up). The horizontal
    coordinate is 0, so the slope is infinite a vertical line.
    Tangent is undefined (slope is undefined for a vertical line).

  THE PERIODICITY OF THE EXCLUDED POINTS:

    The excluded points repeat every π (not 2π):
      π/2, π/2 + π = 3π/2, π/2 + 2π = 5π/2, ...

    This matches the period π of the tangent function itself.

  THE COMMON ERROR:

    Forgetting that the excluded points are π/2 + nπ (spacing π),
    not π/2 + 2nπ. The vertical asymptotes of tangent repeat every π.

  THE COMPARISON WITH SECANT:

    Secant is also undefined at x = π/2 + nπ (the same zeros of
    cosine). Both secant and tangent share the same vertical
    asymptotes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE RANGE OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Unlike sine and cosine, the tangent function has an unbounded range.

  THE RANGE:

    Range = (−∞, ∞) = all real numbers.

  THE DERIVATION:

    Consider tan x = sin x / cos x.

    As x varies over any interval of length π (say (−π/2, π/2)):
      • At x = 0: tan x = 0.
      • As x → π/2⁻: sin x → 1, cos x → 0⁺, so tan x → +∞.
      • As x → −π/2⁺: sin x → −1, cos x → 0⁺, so tan x → −∞.

    By the Intermediate Value Theorem (applied to tan on (−π/2, π/2)),
    tan takes every real value: from −∞ to +∞.

  THE KEY PROPERTY:

    • Tangent is UNBOUNDED it can take arbitrarily large positive
      values (near π/2 from the left) or arbitrarily large negative
      values (near π/2 from the right).
    • Unlike sine and cosine (which are bounded in [−1, 1]), tangent
      has NO bounds.
    • Every real number y is attained: there exists x with tan x = y.

  THE CONTRAST WITH SINE AND COSINE:

    sin x:  range [−1, 1].
    cos x:  range [−1, 1].
    tan x:  range (−∞, ∞).

    The tangent function is the "wild" one it can take any value.

  THE GEOMETRIC CONSEQUENCE:

    The graph of tangent has no horizontal asymptotes (it is
    unbounded in both directions). But it has vertical asymptotes
    at x = π/2 + nπ (where the value blows up).

  THE CONNECTION TO SLOPE:

    Since tangent measures slope, an unbounded range means slopes can
    be arbitrarily steep. A vertical line has undefined (infinite)
    slope, which corresponds to the vertical asymptotes of tangent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE PERIOD OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function has period π, half that of sine and cosine.

  THE PERIOD:

    tan(x + π) = tan x  for all x in the domain.

  THE DERIVATION:

    tan(x + π) = sin(x + π) / cos(x + π)
               = (−sin x) / (−cos x)      (using sin(x + π) = −sin x,
                                            cos(x + π) = −cos x)
               = sin x / cos x
               = tan x.

    So tangent is periodic with period π.

  THE GRAPHICAL CONSEQUENCE:

    The graph of tan x repeats every π units along the x-axis. The
    vertical asymptotes repeat every π, the x-intercepts repeat
    every π, and the branch pattern repeats every π.

  THE COMPARISON WITH SINE AND COSINE:

    Function    Period
    ───────────┼────────
    sin x      2π
    cos x      2π
    tan x      π
    sec x      2π
    csc x      2π
    cot x      π

    Tangent and cotangent have period π; the other four have period 2π.
    This is because tangent and cotangent are ODD (and their periods
    are "halved" they repeat after a half-turn).

  WHY THE PERIOD IS π AND NOT 2π:

    The trigonometric functions sin x and cos x both satisfy
    f(x + π) = −f(x), but their RATIO satisfies tan(x + π) = tan x
    (the two negatives cancel). So tangent has "half the period."

  THE IMPORTANCE FOR GRAPHING:

    To graph tan x over a large interval, you only need to graph one
    full period (e.g., on (−π/2, π/2)) and then repeat the pattern.
    Each copy is shifted by π.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE X-INTERCEPTS OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function crosses the x-axis at integer multiples of π.

  THE X-INTERCEPTS:

    tan x = 0  ⇔  sin x / cos x = 0  ⇔  sin x = 0  ⇔  x = nπ,  for
    all integers n.

  THE INTERCEPTS:

    ... (−2π, 0), (−π, 0), (0, 0), (π, 0), (2π, 0), ...

  THE DERIVATION:

    tan x = 0 whenever the numerator (sin x) is 0 and the denominator
    (cos x) is not 0.

    sin x = 0 at x = nπ.
    cos(nπ) = ±1 ≠ 0 (so the denominator is nonzero).

    So tan(nπ) = 0 for all integers n.

  THE GRAPHICAL CONSEQUENCE:

    The tangent graph crosses the x-axis at every multiple of π.
    Between two consecutive x-intercepts (e.g., between 0 and π),
    the graph has one complete branch (going from −∞ to +∞, or vice
    versa depending on the interval).

  THE INTERVAL STRUCTURE:

    On each interval (nπ, (n+1)π):
      tan x is continuous and strictly increasing.
      As x → (nπ)⁺, tan x → 0⁺ (if n is even) or 0⁻ (if n is odd)...
      Wait let me check.

    Actually, tan x is strictly increasing on each interval (nπ − π/2,
    nπ + π/2) that is, between consecutive vertical asymptotes.
    The x-intercepts occur at the MIDDLE of each such interval.

    On the interval (−π/2, π/2):  tan goes from −∞ (at −π/2⁺) to +∞
      (at π/2⁻), crossing 0 at x = 0.
    On the interval (π/2, 3π/2):  tan goes from −∞ (at π/2⁺) to +∞
      (at 3π/2⁻), crossing 0 at x = π.
    On the interval (3π/2, 5π/2):  tan goes from −∞ to +∞, crossing 0
      at x = 2π.

    So on EVERY interval between consecutive vertical asymptotes,
    tangent goes from −∞ to +∞, crossing 0 at the midpoint (which
    is nπ for some integer n).

  THE UNIFYING PICTURE:

    Each branch of tan is an increasing S-shaped curve from −∞ to +∞,
    crossing the x-axis at its midpoint. The vertical asymptotes
    separate the branches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE GRAPH OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of tangent consists of S-shaped branches separated by vertical asymptotes.

  THE GRAPHICAL FEATURES:

    • Vertical asymptotes at x = π/2 + nπ.
    • X-intercepts at x = nπ.
    • Each branch is strictly increasing on its interval.
    • No horizontal asymptotes (range is unbounded).
    • Odd symmetry (symmetric about the origin).
    • Period π.

  THE BRANCH STRUCTURE:

    The principal branch on (−π/2, π/2):
      Starts at (−π/2⁺, −∞), rises through (0, 0), and ends at
      (π/2⁻, +∞).
      This is an increasing S-shaped curve.

    The next branch on (π/2, 3π/2):
      Starts at (π/2⁺, −∞), rises through (π, 0), and ends at
      (3π/2⁻, +∞).
      Identical shape, shifted by π.

    And so on the branches repeat every π.

  THE SKETCHING PROCEDURE:

    To sketch y = tan x on an interval:
      1. Draw the vertical asymptotes at x = π/2 + nπ.
      2. Draw the x-intercepts at x = nπ.
      3. On each interval between consecutive asymptotes, draw an
         increasing S-shaped curve from −∞ to +∞, crossing the
         x-axis at the midpoint.

  THE KEY VALUES TO PLOT (for one branch):

    On (−π/2, π/2):
      x = −π/3: tan = −√3.
      x = −π/4: tan = −1.
      x = −π/6: tan = −√3/3.
      x = 0:    tan = 0.
      x = π/6:  tan = √3/3.
      x = π/4:  tan = 1.
      x = π/3:  tan = √3.

  THE RELATIONSHIP TO THE COSINE GRAPH:

    The vertical asymptotes of tangent coincide with the zeros of
    cosine. The x-intercepts of tangent coincide with the zeros of
    sine.

    So the tangent graph can be sketched by:
      • Marking the zeros of cosine (vertical asymptotes).
      • Marking the zeros of sine (x-intercepts).
      • Drawing the increasing S-curves between.

  THE COMMON ERROR:

    Drawing the tangent graph as a single continuous curve. The
    tangent has vertical asymptotes that split it into separate
    branches. Forgetting the asymptotes gives a qualitatively wrong
    graph.

  THE SKETCHING TIP:

    The slope of the tangent curve at the origin is 1 (since
    d/dx(tan x) = sec²x and sec²(0) = 1). This is the steepest
    part of the curve the curve rises through the origin with
    slope 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. IMPORTANT VALUES OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most commonly used tangent values to memorize.

  THE TABLE (FIRST QUADRANT):

    Angle      tan x
    ───────────┼─────────────────────
    0          |  0
    π/6 (30°)  |  1/√3 = √3/3 ≈ 0.577
    π/4 (45°)  |  1
    π/3 (60°)  |  √3 ≈ 1.732
    π/2 (90°)  |  Undefined (asymptote)

  THE EXTENDED VALUES (WITH SIGNS):

    Angle      tan x
    ───────────┼──────────────
    0          |  0
    π/6        |  √3/3
    π/4        |  1
    π/3        |  √3
    π/2        |  undefined
    2π/3       |  −√3
    3π/4       |  −1
    5π/6       |  −√3/3
    π          |  0

  THE DERIVATION OF tan(π/4) = 1:

    tan(π/4) = sin(π/4) / cos(π/4) = (√2/2) / (√2/2) = 1.

    This is why the 45° angle has slope 1 a diagonal line at 45°
    rises 1 unit for every 1 unit of horizontal run.

  THE MEMORY PATTERN:

    tan 0 = 0, tan(π/6) = √3/3, tan(π/4) = 1, tan(π/3) = √3.

    The values are the "standard" slopes: 0, 1/√3, 1, √3, ∞.

    These correspond to the slopes of the standard angles 0°, 30°,
    45°, 60°, 90°.

  THE NEGATIVE-INPUT IDENTITIES:

    Since tan is odd: tan(−x) = −tan x.

    So:
      tan(−π/6) = −√3/3.
      tan(−π/4) = −1.
      tan(−π/3) = −√3.

  THE SHIFT IDENTITIES:

    tan(x + π) = tan x  (periodicity).
    tan(x + π/2) = −cot x  (co-function-like).

  THE PRACTICAL APPLICATION:

    When evaluating tan θ for a standard angle, first evaluate sin θ
    and cos θ (if cos θ ≠ 0), then compute their ratio. If cos θ = 0,
    tan θ is undefined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. TANGENT AND SLOPE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function has a direct interpretation as the slope of a line.

  THE SLOPE INTERPRETATION:

    In a coordinate plane, the slope m of a line making angle θ with
    the positive x-axis is:
      m = tan θ.

  THE DERIVATION:

    In a right triangle formed by the line, the x-axis, and a
    vertical drop:
      tan θ = opposite / adjacent
            = (vertical change) / (horizontal change)
            = slope.

  THE WORKED EXAMPLES:

    tan 45° = 1: the line rises 1 unit for every 1 unit of horizontal
    run. (A 45° diagonal line.)

    tan 30° = 1/√3 ≈ 0.577: the line rises about 0.577 units for
    every 1 unit of horizontal run. (A shallow 30° incline.)

    tan 60° = √3 ≈ 1.732: the line rises about 1.732 units for every
    1 unit of horizontal run. (A steep 60° incline.)

    tan 90° = undefined: the line is vertical. (A 90° line has
    undefined slope.)

  THE CONNECTION TO CALCULUS:

    The derivative of a function f(x) at a point x gives the slope of
    the tangent line to the graph. This slope is the tangent of the
    angle of inclination θ:
      f'(x) = tan θ.

    The angle of inclination is the angle the tangent line makes
    with the positive x-axis. This is the deep connection between
    the trigonometric tangent function and the geometric tangent line.

  THE SIGN INTERPRETATION:

    • tan θ > 0: positive slope (line rises left-to-right).
    • tan θ < 0: negative slope (line falls left-to-right).
    • tan θ = 0: horizontal line (slope 0).
    • tan θ undefined: vertical line (infinite slope).

  THE APPLICATIONS:

    • Engineering: slope of ramps, roads, roofs, and structural
      beams.
    • Physics: angle of incline in mechanics problems.
    • Computer graphics: slope of edges and lines.
    • Navigation: bearing angles from slopes.

  THE COMMON ERROR:

    Confusing the slope with the angle. Slope = tan(angle), but
    slope ≠ angle. An angle of 45° corresponds to a slope of 1,
    not 45.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE DERIVATIVE OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of tangent is sec²x.

  THE FORMULA:

    d/dx (tan x) = sec²x.

  THE DERIVATION (QUOTIENT RULE):

    Step 1: Write tan x = sin x / cos x.

    Step 2: Apply the Quotient Rule (u/v)' = (u'v − uv')/v² with
            u = sin x, v = cos x:

      d/dx(sin x / cos x) = [cos x · cos x − sin x · (−sin x)] / cos²x.

    Step 3: Simplify the numerator:

      cos x · cos x − sin x · (−sin x) = cos²x + sin²x.

    Step 4: Use the Pythagorean identity sin²x + cos²x = 1:

      = 1 / cos²x.

    Step 5: Recognize 1/cos²x = sec²x:

      = sec²x.

    So d/dx(tan x) = sec²x.

  THE ALTERNATIVE DERIVATION (POWER RULE):

    Step 1: Write tan x = sin x · (cos x)⁻¹.

    Step 2: Apply the Product Rule with u = sin x, v = (cos x)⁻¹:

      d/dx[sin x · (cos x)⁻¹] = cos x · (cos x)⁻¹ + sin x · d/dx[(cos x)⁻¹]
                              = 1 + sin x · (−1)(cos x)⁻² · (−sin x)
                              = 1 + sin²x / cos²x
                              = (cos²x + sin²x) / cos²x
                              = 1/cos²x
                              = sec²x.

    Both derivations give the same answer.

  THE SIGN CHECK:

    sec²x is always POSITIVE (because it's a square). So the derivative
    of tan x is always positive tangent is INCREASING on every
    interval of its domain. This matches the graph (each branch is
    an increasing S-curve).

  THE IMPORTANCE IN CALCULUS:

    The derivative formula d/dx(tan x) = sec²x is one of the six
    standard trigonometric derivatives and is used throughout
    calculus, especially in:
      • Differentiation problems involving tangent.
      • Integration problems where sec²x is the integrand.
      • Trigonometric substitution (where tan θ appears).
      • L'Hôpital's Rule (when tan appears in indeterminate forms).

  THE INTEGRAL CONNECTION:

    The reverse of the derivative formula is:
      ∫ sec²x dx = tan x + C.

    This is a fundamental integral used in trigonometric integration.

  THE COMMON ERROR:

    Forgetting the "squared" in sec²x (writing d/dx(tan x) = sec x).
    The derivative is sec²x, NOT sec x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE CHAIN RULE WITH TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of tangent is a function of x, the Chain Rule applies.

  THE CHAIN RULE VERSION:

    d/dx [tan(u)] = sec²u · u'.

  THE PROCEDURE:

    Step 1: Identify the inner function u(x).
    Step 2: Differentiate tan(u) with respect to u: sec²u.
    Step 3: Multiply by u'.

  THE WORKED EXAMPLES:

    Example 1: y = tan(3x).

      u = 3x, u' = 3.
      y' = sec²(3x) · 3 = 3 sec²(3x).

    Example 2: y = tan(x²).

      u = x², u' = 2x.
      y' = sec²(x²) · 2x = 2x sec²(x²).

    Example 3: y = tan(2x + 1).

      u = 2x + 1, u' = 2.
      y' = 2 sec²(2x + 1).

    Example 4: y = tan(1/x).

      u = 1/x = x^(−1), u' = −1/x².
      y' = sec²(1/x) · (−1/x²) = −sec²(1/x)/x².

    Example 5: y = tan(√x).

      u = √x = x^(1/2), u' = 1/(2√x).
      y' = sec²(√x) · 1/(2√x) = sec²(√x)/(2√x).

  THE COMMON ERROR:

    Forgetting the u' factor. For y = tan(3x), the derivative is
    3 sec²(3x), NOT sec²(3x).

  THE EXTENDED EXAMPLE (PRODUCT RULE):

    y = x · tan x.

    By the Product Rule:
      y' = 1 · tan x + x · sec²x
         = tan x + x sec²x.

  THE EXTENDED EXAMPLE (QUOTIENT RULE):

    y = tan x / x.

    By the Quotient Rule:
      y' = [sec²x · x − tan x · 1] / x²
         = (x sec²x − tan x) / x².

  THE EXTENDED EXAMPLE (DOUBLE ANGLE):

    y = tan(2x) the derivative is 2 sec²(2x). Note that
    tan(2x) = 2 tan x / (1 − tan²x), so there is an alternative
    derivation via the double-angle identity, but the Chain Rule
    is simpler.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE INTEGRAL OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of tangent involves a logarithm, derived by u-substitution.

  THE FORMULA:

    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C.

  THE DERIVATION:

    Step 1: Rewrite tan x = sin x / cos x.

    Step 2: Substitute u = cos x, du = −sin x dx.

    Step 3: The integral becomes:
      ∫ (sin x / cos x) dx = ∫ (1/u) · (−du) = −∫ (1/u) du.

    Step 4: Integrate:
      −∫ (1/u) du = −ln|u| + C = −ln|cos x| + C.

  THE EQUIVALENT FORM:

    −ln|cos x| = ln|cos x|^(−1) = ln|1/cos x| = ln|sec x|.

    So ∫ tan x dx = ln|sec x| + C.

  THE ABSOLUTE VALUE:

    The absolute value is essential because cos x (and sec x) can be
    negative on part of the domain. The logarithm is only defined for
    positive arguments, so |cos x| ensures the argument is positive
    wherever tan x is defined.

  THE NEGATIVE SIGN:

    The minus sign in −ln|cos x| comes from du = −sin x dx (the
    negative sign of the derivative of cos x). Forgetting this sign
    is a common error.

  THE WORKED EXAMPLE WITH CHAIN RULE:

    ∫ tan(3x) dx:

      u = 3x, du = 3 dx, dx = du/3.
      = (1/3) ∫ tan u du = (1/3)(−ln|cos u|) + C
        = −(1/3) ln|cos(3x)| + C.

    Or equivalently:
      = (1/3) ln|sec(3x)| + C.

  THE DEFINITE INTEGRAL VERSION:

    ∫₀^(π/4) tan x dx = [−ln|cos x|]₀^(π/4)
                      = −ln|cos(π/4)| − (−ln|cos 0|)
                      = −ln(√2/2) − (−ln 1)
                      = −ln(1/√2) + 0
                      = ln(√2)
                      = (1/2) ln 2.

  THE COMMON ERROR:

    Confusing ∫ tan x dx with ∫ sec²x dx.
      ∫ tan x dx = −ln|cos x| + C (logarithmic).
      ∫ sec²x dx = tan x + C (trigonometric).

    These are completely different integrals with completely
    different answers.

  THE CONNECTION TO THE DERIVATIVE:

    The derivative of tan x is sec²x (a trigonometric function).
    The integral of tan x is a logarithm. This asymmetry is
    characteristic differentiating and integrating are not inverse
    operations in the sense of giving the same "type" of function.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE PYTHAGOREAN IDENTITY INVOLVING TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Pythagorean identity 1 + tan²x = sec²x is one of the most frequently used identities in calculus.

  THE IDENTITY:

    1 + tan²x = sec²x.

  THE DERIVATION:

    Starting from sin²x + cos²x = 1, divide both sides by cos²x:

      sin²x/cos²x + cos²x/cos²x = 1/cos²x.

    Simplify:
      tan²x + 1 = sec²x.

    Rearranging:
      1 + tan²x = sec²x.

  THE REARRANGEMENTS:

    sec²x − 1 = tan²x.
    sec²x − tan²x = 1.
    tan²x = sec²x − 1.

  THE USES IN CALCULUS:

    1. Simplification: replace 1 + tan²x with sec²x (or vice versa)
       to simplify integrands.

       Example: ∫ (1 + tan²x) dx = ∫ sec²x dx = tan x + C.

       Example: ∫ (sec²x − 1) dx = ∫ tan²x dx.

    2. Trigonometric substitution: when substituting x = a tan θ,
       the expression √(a² + x²) = a√(1 + tan²θ) = a sec θ.

    3. Differentiation: when differentiating tan x, the result
       sec²x can be rewritten as 1 + tan²x if needed.

    4. Identities: many trigonometric identities derive from the
       Pythagorean identity. For example:
         sec²x · cos²x = 1.
         tan²x · cos²x = sin²x.

  THE PRACTICAL RULE:

    When you see 1 + tan²x, replace it with sec²x.
    When you see sec²x − 1, replace it with tan²x.

    These substitutions are used constantly in calculus especially
    in trigonometric integration.

  THE ANALOGOUS IDENTITIES:

    The three Pythagorean identities are:
      1. sin²x + cos²x = 1.
      2. 1 + tan²x = sec²x.
      3. 1 + cot²x = csc²x.

    All three derive from the first by dividing by cos²x or sin²x.
    The tangent identity is the second one.

  THE GEOMETRIC INTERPRETATION:

    On the unit circle, if the point is (cos x, sin x), the tangent
    line at x = 1 intersects the ray from the origin at a point
    whose y-coordinate is tan x and whose distance from the origin
    is sec x. The Pythagorean relation between the horizontal
    coordinate (1), the vertical coordinate (tan x), and the
    diagonal (sec x) is:

      1² + tan²x = sec²x.

    This geometric picture makes the identity intuitively clear.

  THE COMMON ERROR:

    Writing 1 + tan²x = sec²x, but then misusing it as
    1 + sec²x = tan²x (WRONG the identity is not symmetric).
    The correct rearrangement is tan²x = sec²x − 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE RELATIONSHIP BETWEEN TANGENT, SINE, AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Tangent is the ratio of sine to cosine, and its properties are systematically derived from those two functions.

  THE COMPARISON TABLE:

    Property          Sine                Cosine              Tangent
    ──────────────────┼───────────────────┼───────────────────┼─────────────────────
    Definition        sin x               cos x               sin x / cos x
    Domain            ℝ                   ℝ                   ℝ \ {π/2 + nπ}
    Range             [−1, 1]             [−1, 1]             (−∞, ∞)
    Period            2π                  2π                  π
    Symmetry          Odd (origin)        Even (y-axis)       Odd (origin)
    Derivative        cos x               −sin x              sec²x
    Integral          −cos x + C          sin x + C           −ln|cos x| + C
    Continuity        Continuous          Continuous          Vertical asymptotes
    X-intercepts      x = nπ              x = π/2 + nπ        x = nπ
    Value at 0        0                   1                   0

  THE KEY DIFFERENCES:

    • Domain: sine and cosine are defined everywhere; tangent has
      infinitely many excluded points (zeros of cosine).

    • Range: sine and cosine are bounded in [−1, 1]; tangent is
      unbounded (−∞, ∞).

    • Period: sine and cosine have period 2π; tangent has period π
      (half as long).

    • Derivative: sine's derivative is cosine; cosine's is negative
      sine; tangent's is sec²x (a squared reciprocal cosine).

    • Integral: sine's integral is −cosine; cosine's is sine; tangent's
      is −ln|cos x| (a logarithm).

  THE COMMON PROPERTIES:

    • All are periodic.
    • All are continuous on their domains.
    • Tangent and sine are odd; cosine is even.

  THE INTERRELATIONSHIP:

    tan x = sin x / cos x.
    sin x = tan x · cos x.
    cos x = sin x / tan x.

    cot x = 1/tan x = cos x / sin x.
    sec x = 1/cos x.
    csc x = 1/sin x.

  THE GRAPHICAL RELATIONSHIP:

    • The zeros of cosine give the vertical asymptotes of tangent.
    • The zeros of sine give the x-intercepts of tangent.
    • The tangent graph is "squeezed" horizontally compared to sine
      and cosine (period π vs. 2π).

  THE DERIVATIVE RELATIONSHIP:

    d/dx(sin x) = cos x.
    d/dx(cos x) = −sin x.
    d/dx(tan x) = sec²x = 1/cos²x.

    The derivative of tangent involves the square of the reciprocal
    of cosine a combination of the derivative of cosine (which
    gives the −sin x in the Quotient Rule) and the Pythagorean
    identity (which converts cos²x + sin²x to 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE INVERSE TANGENT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse tangent function (arctan) reverses the tangent function on a restricted domain.

  THE DEFINITION:

    y = arctan x  ⇔  tan y = x,  with y ∈ (−π/2, π/2).

  THE DOMAIN:

    (−∞, ∞)  (the range of tangent).

  THE RANGE:

    (−π/2, π/2)  (a restricted domain of tangent).

  THE DERIVATIVE:

    d/dx (arctan x) = 1/(1 + x²),  for all x.

  THE KEY VALUES:

    arctan(0) = 0.
    arctan(1/√3) = π/6.
    arctan(1) = π/4.
    arctan(√3) = π/3.
    lim(x→∞) arctan x = π/2.
    lim(x→−∞) arctan x = −π/2.

  THE INTEGRAL YIELDING ARCTAN:

    ∫ 1/(1 + x²) dx = arctan x + C.

    More generally:
      ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C.

  THE IDENTITY:

    arctan x + arctan(1/x) = π/2  for x > 0.
    (For x < 0, adjust by −π/2.)

  THE IMPORTANCE IN CALCULUS:

    The inverse tangent function appears in:
      • Integration problems (∫ 1/(1 + x²) dx = arctan x + C).
      • Trigonometric substitution (x = a tan θ).
      • The derivative formulas.
      • Differential equations (y' = 1/(1 + x²) has solution y =
        arctan x + C).

  THE CONNECTION TO THE TANGENT FUNCTION:

    arctan is the inverse of tan (on the restricted domain). Just
    as tan θ gives the slope of an angle, arctan(slope) gives the
    angle.

  THE COMMON ERROR:

    Confusing arctan x with 1/tan x = cot x. Like the sin⁻¹/1/sin
    confusion, the notation tan⁻¹x can mean arctan (inverse) or
    (tan x)⁻¹ = cot x (reciprocal). Always use "arctan" to avoid
    ambiguity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. REAL-LIFE APPLICATIONS OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The tangent function appears throughout geometry, engineering, physics, and computer graphics.

  MEASURING HEIGHTS (SURVEYING):

    Given the distance d to a building and the angle of elevation θ
    to its top:
      height h = d · tan θ.

    This is one of the most basic applications of tangent measuring
    the height of an inaccessible object from a known distance and
    an observed angle.

  ENGINEERING:

    • Slope of ramps and roads: tan θ = rise/run.
    • Roof pitch: often expressed as a tangent (e.g., a "4/12 pitch"
      has tan θ = 4/12 = 1/3, so θ ≈ 18.4°).
    • Structural angles: engineers compute angles from side ratios
      using tangent.
    • Inclined planes: the angle of inclination is determined by
      tan θ = height/length.

  PHYSICS:

    • Inclined plane problems: the gravitational component along
      the plane involves tan θ (through the relationship between
      sin, cos, and tan of the incline angle).
    • Projectile motion: the launch angle θ and the trajectory
      involve tan θ.
    • Optics: angles of incidence and refraction involve tangent
      (through Snell's law).
    • Vector components: the direction of a vector involves
      tan θ = y/x.

  COMPUTER GRAPHICS:

    • Slope of edges and lines: tan θ gives the slope.
    • Camera angles: tangent appears in the field-of-view
      calculations.
    • 3D transformations: rotations involve tangent and arctan.
    • Normal vector directions: atan2(y, x) for direction angles.

  NAVIGATION:

    • Bearing angles: from coordinate differences, the bearing is
      arctan(Δy/Δx).
    • Elevation angles: measured from horizontal.

  CALCULUS:

    • Slope of tangent lines: the derivative f'(x) is the slope,
      which equals tan(angle of inclination).
    • L'Hôpital's Rule: tan x appears in limits of indeterminate
      forms.
    • Integration: ∫ tan x dx appears in trigonometric integration.

  THE COMMON THREAD:

    Tangent appears wherever SLOPE or ANGLE-ELEVATION is relevant.
    The connection tan θ = slope is the unifying theme across all
    applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Confusing tan x with tan⁻¹x.
    tan x = sin x / cos x (ratio, slope).
    tan⁻¹x = arctan x (angle).
    These are inverse functions of each other one returns a ratio,
    the other returns an angle.

  MISTAKE 2: Forgetting the domain restriction.
    tan x is undefined at x = π/2 + nπ. Evaluating tan(π/2) as 0 or
    ∞ is wrong it is UNDEFINED (the asymptote).

  MISTAKE 3: Assuming the range is [−1, 1].
    The range of tangent is (−∞, ∞), NOT [−1, 1]. Tangent is
    unbounded.

  MISTAKE 4: Using period 2π instead of π.
    tan(x + π) = tan x, NOT tan(x + 2π) = tan x (that's also true
    but not the FUNDAMENTAL period). The fundamental period is π.

  MISTAKE 5: Forgetting the squared in the derivative.
    d/dx(tan x) = sec²x, NOT sec x. The "squared" is essential.

  MISTAKE 6: Forgetting the negative sign in the integral.
    ∫ tan x dx = −ln|cos x| + C, NOT ln|cos x| + C. The negative
    sign comes from du = −sin x dx.

  MISTAKE 7: Forgetting the absolute value in the logarithm.
    ∫ tan x dx = −ln|cos x| + C, NOT −ln(cos x) + C. The absolute
    value handles the sign on part of the domain.

  MISTAKE 8: Confusing ∫ tan x dx with ∫ sec²x dx.
    ∫ tan x dx = −ln|cos x| + C (logarithmic).
    ∫ sec²x dx = tan x + C (trigonometric).
    These are completely different integrals.

  MISTAKE 9: Forgetting the Chain Rule factor u' in d/dx(tan(3x)).
    d/dx(tan(3x)) = 3 sec²(3x), NOT sec²(3x).

  MISTAKE 10: Forgetting the 1/a factor in ∫ tan(ax + b) dx.
    ∫ tan(3x) dx = −(1/3) ln|cos(3x)| + C, NOT −ln|cos(3x)| + C.

  MISTAKE 11: Misusing the Pythagorean identity.
    1 + tan²x = sec²x (correct).
    1 + sec²x = tan²x (WRONG it's sec²x = 1 + tan²x, or
      tan²x = sec²x − 1).

  MISTAKE 12: Assuming tan is even or symmetric about the y-axis.
    tan(−x) = −tan x (odd function, symmetric about the origin).
    NOT even (symmetric about the y-axis).

  MISTAKE 13: Drawing the tangent graph as a single continuous curve.
    The tangent graph has vertical asymptotes at x = π/2 + nπ,
    splitting it into separate branches. Drawing it as continuous
    is qualitatively wrong.

  MISTAKE 14: Confusing tan(x + π/2) with tan x.
    tan(x + π/2) = −cot x, NOT tan x. The shift by π/2 is NOT a
    period the period is π.

  MISTAKE 15: Forgetting that tan is increasing on each branch.
    The derivative sec²x is always positive, so tan is strictly
    increasing on each interval (nπ − π/2, nπ + π/2). It is NOT
    increasing across the asymptotes (the branches are separate).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITION
    tan x = sin x / cos x.

  THE DOMAIN
    x ≠ π/2 + nπ  for all integers n.

  THE RANGE
    (−∞, ∞).

  THE PERIOD
    π.

  THE X-INTERCEPTS
    x = nπ  for all integers n.

  THE VERTICAL ASYMPTOTES
    x = π/2 + nπ  for all integers n.

  THE DERIVATIVE
    d/dx (tan x) = sec²x.
    d/dx (tan u) = sec²u · u'.

  THE INTEGRALS
    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C.
    ∫ sec²x dx = tan x + C.

  THE PYTHAGOREAN IDENTITY
    1 + tan²x = sec²x.
    sec²x − 1 = tan²x.
    sec²x − tan²x = 1.

  THE KEY VALUES
    tan 0 = 0.
    tan(π/6) = √3/3.
    tan(π/4) = 1.
    tan(π/3) = √3.
    tan(π/2) undefined.

  THE PARITY
    tan(−x) = −tan x (odd, symmetric about origin).

  THE RIGHT-TRIANGLE RATIO
    tan θ = opposite / adjacent.

  THE SLOPE INTERPRETATION
    tan θ = slope of the line at angle θ.

  THE GRAPH
    Vertical asymptotes at x = π/2 + nπ.
    X-intercepts at x = nπ.
    S-shaped increasing branches.
    Odd symmetry about the origin.

  THE INVERSE
    arctan x = tan⁻¹x (the inverse function).
    d/dx(arctan x) = 1/(1 + x²).
    ∫ 1/(1 + x²) dx = arctan x + C.

  THE COMMON ERRORS
    Confusing tan x with tan⁻¹x (ratio vs. angle).
    Forgetting the domain restriction (asymptotes at π/2 + nπ).
    Assuming the range is [−1, 1] (should be (−∞, ∞)).
    Using period 2π instead of π.
    Forgetting the squared in the derivative (sec²x, not sec x).
    Forgetting the negative sign in the integral (−ln|cos x|).
    Forgetting the absolute value in the logarithm.
    Confusing ∫ tan x dx with ∫ sec²x dx.
    Forgetting the Chain Rule factor u'.
    Forgetting the 1/a factor in Chain Rule integrals.
    Misusing the Pythagorean identity (1 + tan²x = sec²x, not 1 + sec²x = tan²x).
    Assuming tan is even (should be odd).
    Drawing the graph as continuous (should have asymptotes).
    Confusing tan(x + π/2) with tan x (should be −cot x).
    Forgetting that tan is increasing on each branch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The tangent function is the ratio of sine to cosine: tan x = sin x /
  cos x. This definition drives all its properties vertical
  asymptotes where cosine is zero, an unbounded range, a period of π,
  odd symmetry, and an S-shaped graph. The tangent function is the
  natural function for SLOPE the ratio of vertical change to
  horizontal change making it essential in geometry, calculus,
  physics, engineering, and computer graphics.

The five operational truths:

  1. The definition tan x = sin x / cos x drives everything.
       From this ratio come the domain restriction (cos x ≠ 0), the
       range (all real numbers, since ratios can be arbitrarily
       large near the zeros of cosine), the period π (since both
       sine and cosine flip sign after π, but their ratio does not),
       the x-intercepts at x = nπ (where sin x = 0), and the odd
       symmetry (tan(−x) = −tan x because sin is odd and cos is even).

  2. The domain excludes x = π/2 + nπ.
       These are the zeros of cosine. At these points, the ratio
       sin x / cos x becomes "1/0" (or "−1/0"), which is undefined.
       The graph has vertical asymptotes at these points the
       branches separate there.

  3. The range is (−∞, ∞).
       Unlike sine and cosine (which are bounded in [−1, 1]),
       tangent is unbounded. It can take any real value: near the
       vertical asymptotes, the ratio becomes arbitrarily large
       (positive or negative).

  4. The derivative is sec²x, the integral is −ln|cos x| + C.
       The derivative comes from the Quotient Rule applied to
       sin x / cos x: the numerator simplifies to cos²x + sin²x = 1
       (Pythagorean identity), giving 1/cos²x = sec²x. The integral
       requires u-substitution (u = cos x, du = −sin x dx), giving
       −ln|cos x| + C (or equivalently ln|sec x| + C).

  5. The slope interpretation connects tangent to calculus.
       In a coordinate plane, tan θ = slope. The derivative f'(x)
       of a function gives the slope of the tangent line at x,
       which equals tan(angle of inclination). This is the deep
       connection between the trigonometric tangent function and
       the geometric tangent line both measure slope.

The connection to the rest of calculus:

  The chain of implications is:

    Definition (sin x / cos x)  →  Domain, range, period, x-intercepts,
                                   vertical asymptotes.
    Definition  →  Derivative (sec²x).
    Definition  →  Integral (−ln|cos x| + C).
    Pythagorean identity  →  Trigonometric integration.
    Inverse function  →  arctan x, integral formulas.
    Slope interpretation  →  Applications in calculus, geometry,
                             physics, engineering.

  The topic connects to:

    • Sine and cosine: tangent is the ratio of the two. The zeros of
      cosine give the asymptotes; the zeros of sine give the
      x-intercepts.

    • Trigonometric derivatives: d/dx(tan x) = sec²x is one of the
      six standard trigonometric derivatives.

    • Trigonometric integrals: ∫ tan x dx is one of the four
      "logarithmic" trigonometric integrals (along with sec, cot,
      csc).

    • Pythagorean identities: 1 + tan²x = sec²x is one of the three
      fundamental identities.

    • Trigonometric substitution: x = a tan θ appears in the
      evaluation of integrals involving √(a² + x²).

    • Inverse trigonometric functions: arctan x is the inverse
      tangent, appearing in integral formulas and in the solution
      of differential equations.

    • Calculus of slopes: the derivative f'(x) is the slope of the
      tangent line, which equals tan(angle of inclination).

    • Physics: tangent appears in projectile motion, inclined
      planes, vector components, and optics.

    • Engineering: tangent appears in slope calculations, ramp
      angles, and structural analysis.

    • Computer graphics: tangent appears in transformations, camera
      models, and slope calculations.

  The single most important formula:
    tan x = sin x / cos x, with d/dx(tan x) = sec²x and
    ∫ tan x dx = −ln|cos x| + C = ln|sec x| + C.

  The single most important discipline:
    Use the definition to convert between tangent and sine/cosine.
    Respect the domain restriction (cos x ≠ 0). Use the Pythagorean
    identity 1 + tan²x = sec²x. Apply the Chain Rule for composite
    arguments. Memorize the derivative and integral formulas. Use
    the slope interpretation to connect to calculus. Every tangent
    problem reduces to these principles, and every common error is
    a failure to follow one of them.
  `,
  examples: [
    "tan 0 = 0 sin 0 / cos 0 = 0 / 1 = 0",
    "tan(π/6) = √3/3 ≈ 0.577 sin(π/6)/cos(π/6) = (1/2)/(√3/2) = 1/√3 = √3/3",
    "tan(π/4) = 1 sin(π/4)/cos(π/4) = (√2/2)/(√2/2) = 1",
    "tan(π/3) = √3 ≈ 1.732 sin(π/3)/cos(π/3) = (√3/2)/(1/2) = √3",
    "tan(π/2) is undefined cos(π/2) = 0, so tan = 1/0 = undefined (vertical asymptote)",
    "tan(−x) = −tan x odd symmetry (since sin is odd and cos is even)",
    "tan(x + π) = tan x period π (since sin(x + π) = −sin x and cos(x + π) = −cos x, the negatives cancel)",
    "tan(x + π/2) = −cot x shift by π/2 gives negative cotangent",
    "tan x · cot x = 1 reciprocal relationship",
    "Domain of tan x: x ≠ π/2 + nπ for all integers n zeros of cosine",
    "Range of tan x: (−∞, ∞) unbounded",
    "Period of tan x: π half of sine/cosine's 2π",
    "X-intercepts of tan x: x = nπ zeros of sine",
    "Vertical asymptotes of tan x: x = π/2 + nπ zeros of cosine",
    "Graph of tan x: S-shaped branches, increasing from −∞ to +∞ on each interval between consecutive asymptotes; odd symmetry about origin",
    "d/dx (tan x) = sec²x derivation via Quotient Rule: (cos²x + sin²x)/cos²x = 1/cos²x = sec²x",
    "d/dx (tan(3x)) = 3 sec²(3x) Chain Rule",
    "d/dx (tan(x²)) = 2x sec²(x²) Chain Rule",
    "d/dx (tan(2x + 1)) = 2 sec²(2x + 1) Chain Rule",
    "d/dx (tan(1/x)) = −sec²(1/x)/x² Chain Rule",
    "d/dx (tan(√x)) = sec²(√x)/(2√x) Chain Rule",
    "d/dx (x · tan x) = tan x + x sec²x Product Rule",
    "d/dx (tan x / x) = (x sec²x − tan x)/x² Quotient Rule",
    "∫ tan x dx = −ln|cos x| + C = ln|sec x| + C derivation via u = cos x, du = −sin x dx",
    "∫ tan(3x) dx = −(1/3) ln|cos(3x)| + C Chain Rule with 1/a factor",
    "∫₀^(π/4) tan x dx = (1/2) ln 2 definite integral",
    "∫ sec²x dx = tan x + C reverse of d/dx(tan x) = sec²x",
    "1 + tan²x = sec²x Pythagorean identity",
    "sec²x − 1 = tan²x rearrangement",
    "sec²x − tan²x = 1 rearrangement",
    "tan θ = opposite / adjacent right-triangle ratio (TOA in SOH-CAH-TOA)",
    "tan θ = slope of the line at angle θ slope interpretation",
    "tan 45° = 1 means the line rises 1 unit per 1 unit horizontal run (45° diagonal)",
    "tan 30° = 1/√3 ≈ 0.577 means a shallow incline",
    "tan 60° = √3 ≈ 1.732 means a steep incline",
    "arctan(1) = π/4 inverse tangent",
    "d/dx (arctan x) = 1/(1 + x²) inverse tangent derivative",
    "∫ 1/(1 + x²) dx = arctan x + C integral yielding arctan",
    "Surveying: height = distance · tan(angle of elevation)",
    "Roof pitch: a 4/12 pitch has tan θ = 4/12 = 1/3, θ ≈ 18.4°",
    "Projectile motion: the launch angle θ and trajectory involve tan θ",
    "Inclined plane: the gravitational component along the plane involves tan θ",
    "Computer graphics: atan2(y, x) for direction angles; tan for slopes",
    "Common error: confusing tan x with tan⁻¹x tan x is a ratio (slope), tan⁻¹x is an angle",
    "Common error: forgetting the domain restriction tan(π/2) is undefined, not 0 or ∞",
    "Common error: assuming the range is [−1, 1] should be (−∞, ∞)",
    "Common error: using period 2π instead of π tangent has period π",
    "Common error: forgetting the squared in d/dx(tan x) = sec²x (not sec x)",
    "Common error: forgetting the negative sign in ∫ tan x dx = −ln|cos x| + C",
    "Common error: confusing ∫ tan x dx with ∫ sec²x dx different integrals, different answers",
    "Common error: forgetting the Chain Rule factor u' in d/dx(tan(3x)) = 3 sec²(3x)",
    "Common error: misusing the Pythagorean identity 1 + tan²x = sec²x (not 1 + sec²x = tan²x)",
    "Common error: assuming tan is even tan(−x) = −tan x (odd)",
    "Common error: drawing the tangent graph as continuous it has vertical asymptotes",
    "Common error: confusing tan(x + π/2) with tan x should be −cot x",
    "The Big Idea: tan x = sin x / cos x; domain excludes x = π/2 + nπ; range is (−∞, ∞); period π; x-intercepts at x = nπ; vertical asymptotes at x = π/2 + nπ; derivative sec²x; integral −ln|cos x| + C; Pythagorean identity 1 + tan²x = sec²x; slope interpretation tan θ = slope; inverse arctan x; S-shaped branches in the graph",
  ],
};

export default topic;