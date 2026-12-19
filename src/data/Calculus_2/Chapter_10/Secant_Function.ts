// filename: SecantFunction.ts

const topic = {
  id: "secant-function",
  title: "Secant Function",
  summary:
    "A fundamental trigonometric function defined as the reciprocal of cosine: sec x = 1/cos x. Because it is the reciprocal of cosine, it inherits cosine's period (2π) and even symmetry, but has a fundamentally different domain, range, and graph: it is undefined where cos x = 0 (i.e., x = π/2 + nπ), which produces vertical asymptotes; its range is (−∞, −1] ∪ [1, ∞), excluding the interval (−1, 1); and its graph consists of separate U-shaped branches alternating between y ≥ 1 and y ≤ −1. The secant function is essential in calculus: its derivative is d/dx(sec x) = sec x · tan x (with Chain Rule: d/dx(sec u) = sec u · tan u · u'), its integral is ∫ sec x dx = ln|sec x + tan x| + C (a famous 'trick' derivation via multiplication by (sec x + tan x)/(sec x + tan x)), and the Pythagorean identity 1 + tan²x = sec²x is one of the most frequently used identities in trigonometric integration. Key values: sec 0 = 1, sec(π/3) = 2, sec(π/4) = √2, sec(π/6) = 2√3/3, sec(π/2) undefined (asymptote). This treatment develops the definition, the right-triangle interpretation, the unit-circle interpretation, the domain, range, period, and graph (with vertical asymptotes and U-shaped branches), the key values, the derivative with full derivation, the Chain Rule versions, the integral with the 'multiply by (sec x + tan x)/(sec x + tan x)' trick, the integral of sec²x, the Pythagorean identity and its rearrangements, the comparison with cosine, the inverse secant function, the applications in geometry/calculus/physics/computer graphics, and the fifteen common mistakes that produce wrong answers.",
  details: `
The secant function is the reciprocal of cosine: sec x = 1/cos x. This simple definition hides a function with a dramatically different behavior from cosine a function with vertical asymptotes, a range that excludes the interval (−1, 1), U-shaped branches, and a distinctive derivative (sec x · tan x) and integral (ln|sec x + tan x| + C). Understanding the secant function is essential for calculus it appears in derivatives, integrals, trigonometric substitution, and the Pythagorean identity 1 + tan²x = sec²x.

The one-sentence idea:

  The secant function is the reciprocal of cosine: sec x = 1/cos x.
  It is defined wherever cos x ≠ 0, has range (−∞, −1] ∪ [1, ∞),
  period 2π, vertical asymptotes at x = π/2 + nπ, derivative
  sec x · tan x, and integral ln|sec x + tan x| + C.

The one-formula summary:

  THE DEFINITION:

    sec x = 1 / cos x.

  THE RECIPROCAL RELATIONSHIP:

    sec x · cos x = 1  (whenever both are defined).

  THE DOMAIN:

    x ≠ π/2 + nπ  for all integers n.

  THE RANGE:

    (−∞, −1] ∪ [1, ∞).

  THE PERIOD:

    2π  (same as cosine).

  THE DERIVATIVE:

    d/dx (sec x) = sec x · tan x.
    d/dx (sec u) = sec u · tan u · u'.  (Chain Rule).

  THE INTEGRALS:

    ∫ sec x dx = ln|sec x + tan x| + C.
    ∫ sec²x dx = tan x + C.
    ∫ sec x · tan x dx = sec x + C.

  THE PYTHAGOREAN IDENTITY:

    1 + tan²x = sec²x.
    sec²x − 1 = tan²x.
    sec²x − tan²x = 1.

  THE KEY VALUES:

    sec 0 = 1.
    sec(π/6) = 2/√3 = 2√3/3.
    sec(π/4) = √2.
    sec(π/3) = 2.
    sec(π/2) undefined (vertical asymptote).

  THE PARITY:

    sec(−x) = sec x  (even, symmetric about y-axis).
    sec(x + π) = −sec x  (anti-periodic).

  THE GRAPH:

    Vertical asymptotes at x = π/2 + nπ.
    U-shaped branches alternating between y ≥ 1 and y ≤ −1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The secant function is the reciprocal of the cosine function. This means it inherits the periodicity and symmetry of cosine but with critical changes to its domain, range, and graph.

  THE DEFINITION:

    sec x = 1 / cos x.

    Wherever cosine is defined and nonzero, secant is defined and
    equals the reciprocal of the cosine value.

  THE CONSEQUENCES OF THE RECIPROCAL RELATIONSHIP:

    • Where cos x = 1, sec x = 1.  (Matches: sec 0 = 1.)
    • Where cos x = −1, sec x = −1.  (Matches: sec π = −1.)
    • Where cos x is close to 0, sec x is enormous (positive or
      negative, depending on the sign of cos x).
    • Where cos x = 0, sec x is UNDEFINED this creates vertical
      asymptotes.

  WHY THE SECANT IS DIFFERENT FROM COSINE:

    • Cosine has range [−1, 1]; secant has range (−∞, −1] ∪ [1, ∞).
      Secant CANNOT take any value in (−1, 1).
    • Cosine is defined for all x; secant is undefined at x = π/2 + nπ.
    • Cosine's graph is a continuous wave; secant's graph has
      vertical asymptotes and consists of separate U-shaped branches.
    • Cosine's derivative is −sin x; secant's derivative is
      sec x · tan x.

  WHY SECANT IS IMPORTANT IN CALCULUS:

    • Pythagorean identity: 1 + tan²x = sec²x used constantly in
      trigonometric integration and trigonometric substitution.
    • Derivative: d/dx(sec x) = sec x · tan x a standard formula
      used throughout differentiation.
    • Integral: ∫ sec x dx = ln|sec x + tan x| + C a classic
      "trick" integral whose derivation uses a clever multiplication
      by (sec x + tan x)/(sec x + tan x).
    • Inverse: arcsec x is the inverse secant function, which
      appears in integral formulas.

  THE CENTRAL DISCIPLINE:

    When working with sec x:
      • Check that cos x ≠ 0 (domain restriction).
      • Use the reciprocal relationship sec x = 1/cos x to convert
        between secant and cosine.
      • Use 1 + tan²x = sec²x for Pythagorean manipulations.
      • Use d/dx(sec x) = sec x · tan x for derivatives.
      • Use ∫ sec x dx = ln|sec x + tan x| + C for integrals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE DEFINITION AND RECIPROCAL RELATIONSHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The secant function is defined as the reciprocal of cosine.

  THE DEFINITION:

    sec x = 1 / cos x.

  THE EXAMPLES:

    If cos x = 1/2, then sec x = 1/(1/2) = 2.
    If cos x = 2/3, then sec x = 1/(2/3) = 3/2.
    If cos x = −1/2, then sec x = 1/(−1/2) = −2.
    If cos x = 0, then sec x is UNDEFINED (division by zero).

  THE RECIPROCAL RELATIONSHIP:

    sec x · cos x = 1  (for all x where both are defined).

    This is the defining relationship. Secant and cosine are
    "multiplicative inverses" of each other.

  THE INVERSE vs. RECIPROCAL DISTINCTION:

    • RECIPROCAL:  sec x = 1/cos x = (cos x)⁻¹.
    • INVERSE:     arcsec x = sec⁻¹x (the inverse function).

    These are completely different:
      sec x = 1/cos x  (a value, potentially unbounded).
      arcsec x = the angle whose secant is x.

    The superscript −1 on sec⁻¹x means "inverse," not "reciprocal."
    The superscript −1 on (sec x)⁻¹ means "reciprocal."

  THE EQUIVALENT FORMS:

    sec x = 1/cos x.
    cos x = 1/sec x.
    sec x · cos x = 1.

  THE IMPORTANCE FOR SIMPLIFICATION:

    When a trigonometric expression contains sec x, you can often
    simplify by replacing sec x with 1/cos x. For example:
      sec x · sin x = sin x/cos x = tan x.

    This "reciprocal conversion" is a fundamental simplification tool.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. SECANT IN A RIGHT TRIANGLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, secant is the ratio of hypotenuse to adjacent side.

  THE RATIO DEFINITION:

    For an angle θ in a right triangle:
      cos θ = adjacent / hypotenuse.

    Since sec θ = 1/cos θ:
      sec θ = hypotenuse / adjacent.

  THE COMPARISON:

    Function    Ratio
    ───────────┼────────────────────────
    sin θ       opposite / hypotenuse.
    cos θ       adjacent / hypotenuse.
    tan θ       opposite / adjacent.
    csc θ       hypotenuse / opposite.
    sec θ       hypotenuse / adjacent.
    cot θ       adjacent / opposite.

  THE MNEMONIC:

    • SOH-CAH-TOA: sin = opp/hyp, cos = adj/hyp, tan = opp/adj.
    • Secant is the reciprocal of cosine: sec = hyp/adj.
    • Cosecant is the reciprocal of sine: csc = hyp/opp.
    • Cotangent is the reciprocal of tangent: cot = adj/opp.

  THE WORKED EXAMPLE:

    A right triangle has:
      adjacent side = 4,
      hypotenuse = 5.

    Then:
      cos θ = 4/5,
      sec θ = 5/4 = 1.25.

  THE GEOMETRIC INTERPRETATION:

    The secant represents the ratio of the hypotenuse to the adjacent
    side a "stretch factor" showing how much longer the hypotenuse
    is than the adjacent side. When the adjacent side is short
    (angle near π/2), the hypotenuse is much longer, so secant is
    large. When the adjacent side is long (angle near 0), the
    hypotenuse and adjacent are similar, so secant is near 1.

  THE APPLICATION TO TRIGONOMETRIC PROBLEMS:

    In right-triangle problems, if you know the adjacent side and the
    angle, you can find the hypotenuse using:
      hypotenuse = adjacent · sec θ.

    This is sometimes easier than using cosine directly with division
    (which introduces fractions).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. SECANT ON THE UNIT CIRCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

On the unit circle, secant is the reciprocal of the horizontal coordinate.

  THE UNIT CIRCLE INTERPRETATION:

    For an angle x on the unit circle:
      cos x = horizontal coordinate of the point.

    Since sec x = 1/cos x:
      sec x = 1 / (horizontal coordinate).

  THE BEHAVIOR NEAR THE VERTICAL AXIS:

    When cos x approaches 0 (the angle approaches π/2 or 3π/2):
      sec x = 1/cos x → ±∞.

    The sign depends on which side of the vertical axis the angle
    is on:
      Just before π/2 (cos x > 0, small positive):  sec x → +∞.
      Just after π/2 (cos x < 0, small negative):   sec x → −∞.

    This is the origin of the vertical asymptotes in the graph.

  THE BEHAVIOR NEAR THE HORIZONTAL AXIS:

    When cos x = 1 (at x = 0), sec x = 1.
    When cos x = −1 (at x = π), sec x = −1.

    These are the "closest-to-zero" values of secant.

  THE RANGE FROM THE UNIT CIRCLE:

    Because the horizontal coordinate of a unit-circle point is in
    [−1, 1], its reciprocal (sec x) is in:
      (−∞, −1] ∪ [1, ∞).

    The interval (−1, 1) is impossible for sec x because cosine
    cannot be in (−1, 1) with a reciprocal in that range (the
    reciprocal of a value in (−1, 1) is outside (−1, 1)).

  THE GEOMETRIC PICTURE:

    Imagine drawing the unit circle. A line from the origin through
    the circle at angle x meets the vertical tangent line x = 1 at
    a point whose y-coordinate is tan x (and whose distance from the
    origin is sec x). This geometric interpretation is why "secant"
    (from Latin secare, "to cut") means "cutting line" the secant
    line cuts through the circle.

  THE VISUALIZATION:

    The secant line is the line from the origin that intersects the
    circle at the point (cos x, sin x) and continues to the vertical
    tangent line at x = 1. The length from the origin to that
    intersection point is |sec x|.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DOMAIN OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain of secant is all real numbers except where cosine is zero.

  THE CONDITION:

    sec x = 1/cos x is undefined when cos x = 0.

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

  THE EXCLUDED POINTS:

    π/2, 3π/2, 5π/2, ... (positive side)
    −π/2, −3π/2, −5π/2, ... (negative side)

    These are the points where cosine crosses zero and secant blows
    up. They become the locations of vertical asymptotes.

  THE PHYSICAL/GEOMETRIC INTERPRETATION:

    At x = π/2, the angle is 90° (straight up on the unit circle).
    The horizontal coordinate is 0, so the secant is the reciprocal
    of zero undefined. Similarly at every odd multiple of π/2.

  THE PERIODICITY OF THE DOMAIN:

    The excluded points are spaced by π (not 2π), because the zeros
    of cosine repeat every π:
      cos(π/2) = 0,  cos(π/2 + π) = cos(3π/2) = 0, etc.

    But the function itself has period 2π (because sec(x + 2π) = sec x
    for all x in the domain).

  THE COMMON ERROR:

    Forgetting that the excluded points are π/2 + nπ (spacing π),
    not π/2 + 2nπ. The zeros of cosine occur every π, not every 2π.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE RANGE OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The range of secant excludes the interval (−1, 1).

  THE DERIVATION:

    Since −1 ≤ cos x ≤ 1 for all x:

      • When cos x = 1:  sec x = 1.
      • When cos x = −1: sec x = −1.
      • When cos x is small and positive (→ 0⁺):  sec x → +∞.
      • When cos x is small and negative (→ 0⁻):  sec x → −∞.

    Therefore:
      sec x can be any value ≥ 1 (when cos x ∈ (0, 1]).
      sec x can be any value ≤ −1 (when cos x ∈ [−1, 0)).
      sec x can NEVER be in (−1, 1).

  THE RANGE:

    Range = (−∞, −1] ∪ [1, ∞).

  THE INTERPRETATION:

    • Secant can be arbitrarily large (positive or negative).
    • But secant can never be "small" its magnitude is always at
      least 1.
    • Values like sec x = 1/2, sec x = 0, or sec x = −0.5 are
      IMPOSSIBLE.

  THE COMMON ERROR:

    Assuming that because cosine has range [−1, 1], secant has a
    similar bounded range. In fact, secant is UNBOUNDED it can take
    arbitrarily large values (positive and negative) near the
    asymptotes.

  THE GEOMETRIC CONSEQUENCE:

    The graph of secant lies entirely outside the horizontal strip
    −1 < y < 1. The strip is "forbidden territory" for the secant
    graph.

  THE CONNECTION TO THE RECIPROCAL RELATIONSHIP:

    The range of the reciprocal of a function with range [−1, 1] is
    the union of the reciprocals of the positive and negative parts:
      reciprocals of (0, 1] → [1, ∞).
      reciprocals of [−1, 0) → (−∞, −1].
      reciprocal of 0 → undefined.

    So the range of secant is the union of [1, ∞) and (−∞, −1],
    missing (−1, 1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE PERIOD OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The secant function has period 2π, matching the cosine function.

  THE PERIOD:

    sec(x + 2π) = sec x  for all x in the domain.

  THE DERIVATION:

    sec(x + 2π) = 1/cos(x + 2π) = 1/cos x = sec x.

    Because cosine has period 2π (cos(x + 2π) = cos x), its reciprocal
    also has period 2π.

  THE GRAPHICAL CONSEQUENCE:

    The graph of sec x repeats identically every 2π units along the
    x-axis. The vertical asymptotes repeat every π (zeros of cosine),
    but the branch pattern repeats every 2π:
      Upper branch on (0, π/2), lower branch on (π/2, 3π/2),
      upper branch on (3π/2, 5π/2), ...

    The "U-shape" pattern (opening up vs. opening down) alternates
    every π, but the full periodic repetition is 2π.

  THE COMPARISON WITH COSINE:

    Both cos x and sec x have period 2π. The periodicity matches
    because sec is the reciprocal of cos (and reciprocals preserve
    the period for functions with the same argument shift).

  THE COMPARISON WITH TANGENT:

    Tangent has period π, not 2π. This is because tan(x + π) =
    tan x (tangent repeats after a half-turn). Secant, however, does
    NOT satisfy sec(x + π) = sec x (in fact, sec(x + π) = −sec x
    because cos(x + π) = −cos x). So secant's period is 2π, not π.

  THE IDENTITY:

    sec(x + π) = −sec x.

    This "anti-periodicity" means the graph shifts by π and flips
    sign the upper branches become lower branches and vice versa.

  THE IMPORTANCE FOR GRAPHING:

    To graph sec x over a large interval, you only need to graph
    one full period (e.g., on [0, 2π]) and then repeat the pattern.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE GRAPH OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of secant consists of U-shaped branches separated by vertical asymptotes.

  THE GRAPHICAL FEATURES:

    • Vertical asymptotes at x = π/2 + nπ.
    • U-shaped branches (alternating up/down).
    • No graph in the strip −1 < y < 1.
    • Points at (0, 1), (π, −1), (2π, 1), etc. the "closest-to-zero"
      points.

  THE BRANCH STRUCTURE:

    Upper branch on (−π/2, π/2):
      Opens upward; minimum at (0, 1).
      Goes to +∞ at both ends (x → −π/2 and x → π/2).

    Lower branch on (π/2, 3π/2):
      Opens downward; maximum at (π, −1).
      Goes to −∞ at both ends (x → π/2⁺ and x → 3π/2⁻).

    Upper branch on (3π/2, 5π/2):
      Opens upward; minimum at (2π, 1).
      Goes to +∞ at both ends.

    (And the pattern repeats.)

  THE RELATIONSHIP TO THE COSINE GRAPH:

    The secant graph is obtained from the cosine graph by taking
    reciprocals at each x:
      Where cos x = 1, sec x = 1 (the secant curve touches cosine at
        these points).
      Where cos x = −1, sec x = −1 (the secant curve touches cosine).
      Where cos x is small positive, sec x is large positive.
      Where cos x is small negative, sec x is large negative.

    The vertical asymptotes of secant coincide with the zeros of
    cosine.

  THE GRAPHICAL SKETCH:

    To sketch y = sec x on [0, 2π]:
      1. Draw the vertical asymptotes at x = π/2 and x = 3π/2.
      2. On (0, π/2): draw a curve that starts at (0, 1) and rises
         to +∞ as x → π/2⁻.
      3. On (π/2, 3π/2): draw a curve that comes from −∞ as
         x → π/2⁺, rises through (π, −1), and returns to −∞ as
         x → 3π/2⁻.
      4. On (3π/2, 2π): draw a curve that comes from +∞ as
         x → 3π/2⁺ and descends to (2π, 1).

  THE SKETCHING TIP:

    The cosine graph helps sketch the secant graph. Plot the cosine
    graph (as a dashed guide), then draw the secant branches that
    touch cosine at its peaks and valleys, and blow up where cosine
    crosses zero.

  THE COMMON ERROR:

    Drawing the secant graph as a single continuous curve (it is not
   it has vertical asymptotes that split it into branches).
    Forgetting the asymptotes gives a qualitatively wrong graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. IMPORTANT VALUES OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most commonly used secant values to memorize.

  THE TABLE:

    Angle     cos x     sec x = 1/cos x
    ──────────┼─────────┼─────────────────
    0         |  1      |  1
    π/6       |  √3/2   |  2/√3 = 2√3/3
    π/4       |  √2/2   |  √2
    π/3       |  1/2    |  2
    π/2       |  0      |  Undefined (asymptote)

  THE EXTENDED VALUES (with signs):

    Angle     cos x     sec x
    ──────────┼─────────┼─────────
    0         |  1      |  1
    π/6       |  √3/2   |  2√3/3
    π/4       |  √2/2   |  √2
    π/3       |  1/2    |  2
    π/2       |  0      |  undefined
    2π/3      |  −1/2   |  −2
    3π/4      |  −√2/2  |  −√2
    5π/6      |  −√3/2  |  −2√3/3
    π         |  −1     |  −1

  THE MEMORY PATTERN:

    The secant values are the reciprocals of the cosine values.

    sec 0 = 1, sec(π/3) = 2 (a "nice" integer value),
    sec(π/4) = √2, sec(π/6) = 2/√3 ≈ 1.155.

    Notice: as the angle increases from 0 to π/2, cos decreases from
    1 to 0, and sec increases from 1 to ∞.

  THE NEGATIVE-VALUE IDENTITIES:

    Since cosine is even (cos(−x) = cos x), secant is also even:
      sec(−x) = sec x.

    And since cos(x + π) = −cos x:
      sec(x + π) = −sec x.

  THE PRACTICAL APPLICATION:

    When evaluating sec θ for a standard angle, first evaluate
    cos θ, then take the reciprocal. If cos θ = 0, sec θ is undefined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE DERIVATIVE OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of secant is sec x · tan x.

  THE FORMULA:

    d/dx (sec x) = sec x · tan x.

  THE DERIVATION (USING THE RECIPROCAL):

    Step 1: Write sec x = (cos x)⁻¹.

    Step 2: Apply the power rule with the Chain Rule:

      d/dx (cos x)⁻¹ = −1 · (cos x)⁻² · d/dx(cos x)
                     = −1 · (cos x)⁻² · (−sin x)
                     = sin x / cos²x.

    Step 3: Separate into two factors:

      sin x / cos²x = (sin x / cos x) · (1 / cos x)
                    = tan x · sec x.

    So:

      d/dx (sec x) = sec x · tan x.

  THE ALTERNATIVE DERIVATION (QUOTIENT RULE):

    Step 1: Write sec x = 1/cos x.

    Step 2: Apply the Quotient Rule (u/v)' = (u'v − uv')/v² with
            u = 1, v = cos x:

      d/dx(1/cos x) = [0 · cos x − 1 · (−sin x)] / cos²x
                    = sin x / cos²x
                    = sec x · tan x.

    Both derivations give the same answer.

  THE SIGN CHECK:

    The derivative is POSITIVE when both sec x and tan x have the
    same sign (both positive or both negative), and NEGATIVE when
    they have opposite signs. This matches the behavior of the
    secant graph (increasing when moving away from the "closest-to-
    zero" points, decreasing when approaching them).

  THE IMPORTANCE IN CALCULUS:

    The derivative formula d/dx(sec x) = sec x · tan x appears
    constantly in calculus, especially in:
      • Differentiation problems involving secant.
      • Integration problems where sec x · tan x is an antiderivative
        of sec x... wait, ∫ sec x · tan x dx = sec x + C.
      • Trigonometric substitution (where sec θ appears).

  THE INTEGRAL CONNECTION:

    The reverse of the derivative formula is:
      ∫ sec x · tan x dx = sec x + C.

    This is a fundamental integral used in trigonometric integration.

  THE COMMON ERROR:

    Forgetting the tan x factor (writing d/dx(sec x) = sec x alone)
    or forgetting the sec x factor (writing d/dx(sec x) = tan x alone).
    Both are wrong the derivative requires BOTH factors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE CHAIN RULE WITH SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of secant is a function of x, the Chain Rule applies.

  THE CHAIN RULE VERSION:

    d/dx [sec(u)] = sec(u) · tan(u) · u'.

  THE PROCEDURE:

    Step 1: Identify the inner function u(x).
    Step 2: Differentiate sec(u) with respect to u: sec(u) · tan(u).
    Step 3: Multiply by u'.

  THE WORKED EXAMPLES:

    Example 1: y = sec(3x).

      u = 3x, u' = 3.
      y' = sec(3x) · tan(3x) · 3 = 3 sec(3x) tan(3x).

    Example 2: y = sec(x²).

      u = x², u' = 2x.
      y' = sec(x²) · tan(x²) · 2x = 2x sec(x²) tan(x²).

    Example 3: y = sec(2x + 1).

      u = 2x + 1, u' = 2.
      y' = 2 sec(2x + 1) tan(2x + 1).

    Example 4: y = sec(1/x).

      u = 1/x = x^(−1), u' = −x^(−2) = −1/x².
      y' = sec(1/x) · tan(1/x) · (−1/x²)
         = −(1/x²) sec(1/x) tan(1/x).

    Example 5: y = sec(√x).

      u = √x = x^(1/2), u' = 1/(2√x).
      y' = sec(√x) · tan(√x) · 1/(2√x)
         = sec(√x) tan(√x) / (2√x).

  THE COMMON ERROR:

    Forgetting the u' factor. For y = sec(3x), the derivative is
    3 sec(3x) tan(3x), NOT sec(3x) tan(3x).

  THE EXTENDED EXAMPLE (PRODUCT RULE):

    y = x · sec x.

    By the Product Rule:
      y' = 1 · sec x + x · sec x tan x
         = sec x + x sec x tan x
         = sec x (1 + x tan x).

    Here the Chain Rule is not needed (the inner function is x
    itself, with derivative 1), but the Product Rule is.

  THE EXTENDED EXAMPLE (QUOTIENT RULE):

    y = sec x / x.

    By the Quotient Rule:
      y' = [sec x tan x · x − sec x · 1] / x²
         = (x sec x tan x − sec x) / x²
         = sec x (x tan x − 1) / x².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE INTEGRAL OF SECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of secant is a classic "trick" integral whose derivation uses a clever multiplication.

  THE FORMULA:

    ∫ sec x dx = ln|sec x + tan x| + C.

  THE DERIVATION:

    Step 1: Multiply the integrand by 1 in the form (sec x + tan x)
            / (sec x + tan x):

      ∫ sec x dx = ∫ sec x · (sec x + tan x)/(sec x + tan x) dx.

    Step 2: Distribute the numerator:

      = ∫ (sec²x + sec x tan x)/(sec x + tan x) dx.

    Step 3: Notice that the numerator is the derivative of the
            denominator:

      d/dx(sec x + tan x) = sec x tan x + sec²x.

    Step 4: Substitute u = sec x + tan x, du = (sec²x + sec x tan x) dx:

      = ∫ (1/u) du.

    Step 5: Integrate:

      = ln|u| + C = ln|sec x + tan x| + C.

  THE KEY TRICK:

    The multiplication by (sec x + tan x)/(sec x + tan x) is not
    obvious it is a "magic" algebraic manipulation that creates
    an integrand of the form g'(x)/g(x). This is one of the most
    famous "trick" derivations in calculus.

  THE EQUIVALENT FORM:

    ln|sec x + tan x| = ln|tan(π/4 + x/2)|.

    (This comes from the identity sec x + tan x = tan(π/4 + x/2).)

    Both forms are correct. The sec + tan form is more common in
    calculus textbooks.

  THE ABSOLUTE VALUE:

    The absolute value ensures the argument of the logarithm is
    positive. For x in the domain of sec x (where cos x ≠ 0), the
    argument sec x + tan x can be positive or negative, so the
    absolute value is needed.

  THE DEFINITE INTEGRAL VERSION:

    ∫₀^(π/3) sec x dx = [ln|sec x + tan x|]₀^(π/3)
                      = ln|sec(π/3) + tan(π/3)| − ln|sec 0 + tan 0|
                      = ln|2 + √3| − ln|1 + 0|
                      = ln(2 + √3).

  THE WORKED EXAMPLE WITH CHAIN RULE:

    ∫ sec(3x) dx:

      u = 3x, du = 3 dx, dx = du/3.

      = (1/3) ∫ sec u du = (1/3) ln|sec u + tan u| + C
        = (1/3) ln|sec(3x) + tan(3x)| + C.

  THE COMMON ERROR:

    Confusing ∫ sec x dx with ∫ sec²x dx.
      ∫ sec x dx = ln|sec x + tan x| + C (logarithmic).
      ∫ sec²x dx = tan x + C (trigonometric).

    These are completely different integrals with completely
    different answers. Do not confuse sec with sec².

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE INTEGRAL OF SECANT SQUARED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of sec²x is the reverse of the derivative of tangent.

  THE FORMULA:

    ∫ sec²x dx = tan x + C.

  THE DERIVATION:

    Since d/dx(tan x) = sec²x, the antiderivative of sec²x is tan x.

  THE EXAMPLE:

    ∫ 5 sec²x dx = 5 tan x + C.

  THE CHAIN RULE VERSION:

    ∫ sec²(u) · u' dx = tan(u) + C.

    Example: ∫ sec²(3x) · 3 dx = tan(3x) + C.
    Example: ∫ sec²(4x) dx = (1/4) tan(4x) + C.

  THE IMPORTANCE:

    This integral appears constantly in trigonometric substitution
    (where √(a² + x²) becomes sec²θ after substitution x = a tan θ)
    and in the evaluation of integrals involving 1 + tan²x.

  THE COMPARISON WITH ∫ sec x dx:

    ∫ sec²x dx = tan x + C  (trigonometric antiderivative).
    ∫ sec x dx = ln|sec x + tan x| + C  (logarithmic antiderivative).

    The extra "squared" dramatically changes the nature of the
    antiderivative.

  THE PYTHAGOREAN CONNECTION:

    Using 1 + tan²x = sec²x:

    ∫ sec²x dx = ∫ (1 + tan²x) dx = x + ∫ tan²x dx.

    This identity is sometimes used in trigonometric integration to
    reduce integrals involving tan²x to integrals involving sec²x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE PYTHAGOREAN IDENTITY INVOLVING SECANT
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
    The secant identity is the second one.

  THE GEOMETRIC INTERPRETATION:

    On the unit circle, if the point is (cos x, sin x), the tangent
    line at x = 1 intersects the ray from the origin at a point
    whose y-coordinate is tan x and whose distance from the origin
    is sec x. The Pythagorean relation between the horizontal
    coordinate (1), the vertical coordinate (tan x), and the
    diagonal (sec x) is:

      1² + tan²x = sec²x.

    This geometric picture makes the identity intuitively clear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE RELATIONSHIP BETWEEN SECANT AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Secant and cosine are reciprocal functions with systematically different properties.

  THE COMPARISON TABLE:

    Property          Cosine                Secant
    ──────────────────┼─────────────────────┼──────────────────────────
    Definition        cos x                 1 / cos x
    Domain            ℝ                     ℝ \ {π/2 + nπ}
    Range             [−1, 1]               (−∞, −1] ∪ [1, ∞)
    Period            2π                    2π
    Symmetry          Even (y-axis)         Even (y-axis)
    Derivative        −sin x                sec x · tan x
    Integral          sin x + C             ln|sec x + tan x| + C
    Continuity        Continuous everywhere Has vertical asymptotes
    Graph shape       Smooth wave           U-shaped branches
    Value at 0        1                     1
    Value at π/2      0                     Undefined

  THE KEY DIFFERENCES:

    • Domain: cosine is defined everywhere; secant has infinitely
      many excluded points (zeros of cosine).

    • Range: cosine is bounded in [−1, 1]; secant is unbounded,
      with a gap at (−1, 1).

    • Continuity: cosine is continuous everywhere; secant has
      vertical asymptotes.

    • Derivative: cosine's derivative is bounded (−sin x); secant's
      derivative is unbounded (sec x · tan x can be arbitrarily large).

    • Integral: cosine's integral is elementary (sin x + C); secant's
      integral involves a logarithm.

  THE COMMON PROPERTIES:

    • Both have period 2π.
    • Both are even functions: cos(−x) = cos x, sec(−x) = sec x.
    • Both have value 1 at x = 0.
    • Both are periodic and smooth (within their respective domains).

  THE RECIPROCAL RELATIONSHIP:

    sec x = 1/cos x.
    cos x = 1/sec x.
    sec x · cos x = 1.

    Every property of secant is derived from the corresponding
    property of cosine (with appropriate changes for the reciprocal
    and the domain restriction).

  THE GRAPHICAL RELATIONSHIP:

    When you graph both on the same axes:
      • They intersect where sec x = cos x, i.e., cos²x = 1, so
        cos x = ±1, so x = nπ.
      • At these points, sec x = cos x = ±1.
      • Where cos x is close to 1, sec x is close to 1 (secant is
        tangent to the cosine curve from above).
      • Where cos x is close to −1, sec x is close to −1 (secant is
        tangent from below).
      • Where cos x = 0, secant has a vertical asymptote (cosine
        crosses the x-axis).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE INVERSE SECANT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse secant function reverses the secant function on a restricted domain.

  THE DEFINITION:

    y = arcsec x  ⇔  sec y = x,  with y ∈ [0, π]\\{π/2}.

  THE DOMAIN:

    (−∞, −1] ∪ [1, ∞)  (the range of secant).

  THE RANGE:

    [0, π]\\{π/2}  (a restricted domain of secant).

  THE DERIVATIVE:

    d/dx (arcsec x) = 1/(|x| √(x² − 1)),  for |x| > 1.

  THE KEY VALUES:

    arcsec(1) = 0.
    arcsec(√2) = π/4.
    arcsec(2) = π/3.
    arcsec(−1) = π.
    arcsec(−2) = 2π/3.

  THE INTEGRAL YIELDING ARCSEC:

    ∫ 1/(x √(x² − 1)) dx = arcsec(x) + C  (for x > 1, with caveats).

    More generally:
      ∫ 1/(|x| √(x² − 1)) dx = arcsec(|x|) + C.

  THE IDENTITY:

    arcsec x = arccos(1/x)  for |x| ≥ 1.

    This identity relates arcsec to arccos, which can be useful for
    evaluation.

  THE IMPORTANCE IN CALCULUS:

    The inverse secant function appears in:
      • Integration problems (∫ 1/(x√(x² − 1)) dx = arcsec x + C).
      • Trigonometric substitution (x = a sec θ).
      • The derivative formulas.

  THE CONNECTION TO THE SECANT FUNCTION:

    arcsec is the inverse of sec (on the restricted domain).
    Just as sec x = 1/cos x, arcsec x = arccos(1/x).

  THE COMMON ERROR:

    Confusing arcsec x with 1/sec x = cos x. Like the sin⁻¹/1/sin
    confusion, the notation sec⁻¹x can mean arcsec (inverse) or
    (sec x)⁻¹ = cos x (reciprocal). Always use "arcsec" to avoid
    ambiguity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. APPLICATIONS OF THE SECANT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The secant function appears throughout geometry, calculus, physics, and computer graphics.

  GEOMETRY:

    • In right triangles, sec θ = hypotenuse/adjacent.
    • The secant line from the origin intersects the circle and
      extends to the tangent line at x = 1 the geometry that gives
      secant its name (from Latin secare, "to cut").
    • The "secant method" in numerical analysis (root finding) is
      named after the secant line that cuts the curve at two points.

  CALCULUS:

    • Derivatives: d/dx(sec x) = sec x · tan x.
    • Integrals: ∫ sec x dx = ln|sec x + tan x| + C.
    • Trigonometric substitution: x = a sec θ transforms expressions
      involving √(x² − a²).
    • Pythagorean identity: 1 + tan²x = sec²x.
    • Integration of powers of secant: ∫ sec³x dx, ∫ sec⁴x dx, etc.

  PHYSICS AND ENGINEERING:

    • Wave analysis: secant appears in some wave equations.
    • Coordinate transformations: secant appears in the transformation
      between certain coordinate systems.
    • Projectile motion: the range equation involves 1/cos θ and
      sec²θ (the optimum launch angle is 45°, where sec²45° = 2).
    • Optics: the refractive index and Snell's law involve reciprocals
      of trigonometric functions.

  COMPUTER GRAPHICS:

    • 3D transformations: rotations, projections, and perspective
      transformations involve trigonometric functions (including
      secant in some camera models).
    • Viewing frustum calculations: involve secant and tangent.
    • Camera field-of-view: related to secant of the half-angle.

  THE COMMON THREAD:

    Secant appears wherever the reciprocal of cosine appears in
    angle calculations, coordinate transformations, and any context
    where a "stretch factor" (hypotenuse / adjacent) is relevant.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Confusing sec x with sec⁻¹x.
    sec x = 1/cos x (the RECIPROCAL).
    sec⁻¹x = arcsec x (the INVERSE FUNCTION).
    These are completely different one gives a ratio, the other
    gives an angle.

  MISTAKE 2: Forgetting the domain restriction.
    sec x is undefined at x = π/2 + nπ. Evaluating sec(π/2) as 0 or
    ∞ is wrong it is UNDEFINED (the asymptote).

  MISTAKE 3: Assuming the range is [−1, 1].
    The range of secant is (−∞, −1] ∪ [1, ∞), NOT [−1, 1]. The
    interval (−1, 1) is forbidden.

  MISTAKE 4: Forgetting the tan x factor in the derivative.
    d/dx(sec x) = sec x · tan x, NOT just sec x. Both factors are
    required.

  MISTAKE 5: Forgetting the sec x factor in the derivative.
    d/dx(sec x) = sec x · tan x, NOT just tan x. Both factors are
    required.

  MISTAKE 6: Confusing ∫ sec x dx with ∫ sec²x dx.
    ∫ sec x dx = ln|sec x + tan x| + C (logarithmic).
    ∫ sec²x dx = tan x + C (trigonometric).
    These are completely different integrals.

  MISTAKE 7: Forgetting the 1/a factor in ∫ sec²(ax + b) dx.
    ∫ sec²(3x) dx = (1/3) tan(3x) + C, NOT tan(3x) + C.

  MISTAKE 8: Forgetting the |·| in the logarithm for ∫ sec x dx.
    The correct answer is ln|sec x + tan x| + C, NOT
    ln(sec x + tan x) + C. The absolute value handles the sign on
    part of the domain.

  MISTAKE 9: Forgetting the Chain Rule factor in d/dx(sec(3x)).
    d/dx(sec(3x)) = 3 sec(3x) tan(3x), NOT sec(3x) tan(3x).

  MISTAKE 10: Misusing the Pythagorean identity.
    1 + tan²x = sec²x (correct).
    1 + sec²x = tan²x (WRONG it's sec²x = 1 + tan²x, or
      tan²x = sec²x − 1).

  MISTAKE 11: Assuming sec(x + π) = sec x.
    sec(x + π) = −sec x, NOT sec x. The period is 2π, not π. The
    "anti-periodicity" with π means the graph flips sign after π.

  MISTAKE 12: Forgetting the vertical asymptotes in the graph.
    The secant graph has vertical asymptotes at x = π/2 + nπ. Drawing
    it as a continuous curve is wrong.

  MISTAKE 13: Confusing sec x · cos x with sec x + cos x.
    sec x · cos x = 1 (the reciprocal relationship).
    sec x + cos x is not generally 1 (it's a sum, not a product).

  MISTAKE 14: Misapplying the reciprocal to "sec(2x) = 2 sec x."
    There is no such identity. sec(2x) = 1/cos(2x), and cos(2x) =
    2cos²x − 1, so sec(2x) = 1/(2cos²x − 1) NOT 2 sec x.

  MISTAKE 15: Forgetting that sec is even, not odd.
    sec(−x) = sec x (even), NOT −sec x (odd). The graph is symmetric
    about the y-axis, not the origin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITION
    sec x = 1 / cos x.

  THE RECIPROCAL RELATIONSHIP
    sec x · cos x = 1.

  THE DOMAIN
    x ≠ π/2 + nπ  for all integers n.

  THE RANGE
    (−∞, −1] ∪ [1, ∞).

  THE PERIOD
    2π.

  THE DERIVATIVE
    d/dx (sec x) = sec x · tan x.
    d/dx (sec u) = sec u · tan u · u'.

  THE INTEGRALS
    ∫ sec x dx = ln|sec x + tan x| + C.
    ∫ sec²x dx = tan x + C.
    ∫ sec x · tan x dx = sec x + C.

  THE PYTHAGOREAN IDENTITY
    1 + tan²x = sec²x.
    sec²x − 1 = tan²x.
    sec²x − tan²x = 1.

  THE KEY VALUES
    sec 0 = 1.
    sec(π/6) = 2√3/3.
    sec(π/4) = √2.
    sec(π/3) = 2.
    sec(π/2) undefined.

  THE PARITY
    sec(−x) = sec x (even).
    sec(x + π) = −sec x (anti-periodic).

  THE INVERSE
    arcsec x = 1/cos⁻¹... no, arcsec x is the inverse of sec x.
    arcsec x = arccos(1/x) for |x| ≥ 1.
    d/dx(arcsec x) = 1/(|x|√(x² − 1)).

  THE GRAPH
    Vertical asymptotes at x = π/2 + nπ.
    U-shaped branches alternating above and below the x-axis.
    Upper branches y ≥ 1, lower branches y ≤ −1.
    No graph in the strip −1 < y < 1.

  THE RIGHT-TRIANGLE RATIO
    sec θ = hypotenuse / adjacent.

  THE COMMON ERRORS
    Confusing sec x with sec⁻¹x (reciprocal vs. inverse).
    Forgetting the domain restriction (asymptotes).
    Assuming the range is [−1, 1] (should be (−∞, −1] ∪ [1, ∞)).
    Forgetting the tan x factor in the derivative.
    Forgetting the sec x factor in the derivative.
    Confusing ∫ sec x dx with ∫ sec²x dx.
    Forgetting the 1/a factor in Chain Rule integrals.
    Forgetting the |·| in the logarithm.
    Forgetting the Chain Rule factor u' in derivatives.
    Misusing the Pythagorean identity (1 + tan²x = sec²x, not 1 + sec²x = tan²x).
    Assuming sec(x + π) = sec x (should be −sec x).
    Forgetting the vertical asymptotes in the graph.
    Confusing sec x · cos x with sec x + cos x.
    Misapplying the reciprocal to composite arguments.
    Confusing even symmetry with odd symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The secant function is the reciprocal of cosine. Its definition
  sec x = 1/cos x makes it inherit the periodicity (2π) and even
  symmetry of cosine, but the reciprocal relationship produces
  dramatic changes: vertical asymptotes where cos x = 0, a range
  that excludes the interval (−1, 1), U-shaped branches in the graph,
  a distinctive derivative (sec x · tan x), and a "trick" integral
  (ln|sec x + tan x| + C). The Pythagorean identity 1 + tan²x = sec²x
  is one of the most frequently used identities in calculus.

The five operational truths:

  1. The definition sec x = 1/cos x drives everything.
       From the reciprocal relationship come the domain restriction
       (cos x ≠ 0), the range (reciprocals of [−1, 1]), the graph
       (vertical asymptotes at zeros of cosine, U-shaped branches),
       and the key values (sec 0 = 1, sec(π/3) = 2, etc.).

  2. The domain excludes x = π/2 + nπ.
       These are the zeros of cosine. The domain restriction is not
       a technicality the function is genuinely undefined there,
       and the graph has vertical asymptotes.

  3. The range is (−∞, −1] ∪ [1, ∞).
       Secant cannot take any value in (−1, 1) because the reciprocal
       of a value in that interval is either > 1 or < −1. This is a
       fundamental property of the reciprocal relationship.

  4. The derivative is sec x · tan x, the integral is ln|sec x + tan x| + C.
       These formulas are the core calculus results for secant. The
       derivative comes from the chain rule applied to (cos x)⁻¹.
       The integral requires the famous "multiply by (sec x + tan x)
       / (sec x + tan x)" trick. Both formulas should be memorized.

  5. The Pythagorean identity 1 + tan²x = sec²x is ubiquitous.
       This identity is used constantly in trigonometric integration
       and substitution. It allows conversion between sec² and tan²,
       which is essential for evaluating integrals of trig powers.

The connection to the rest of calculus:

  The chain of implications is:

    Definition (1/cos x)  →  Domain, range, period.
    Definition  →  Derivative (sec x · tan x).
    Definition  →  Integral (ln|sec x + tan x| + C).
    Pythagorean identity  →  Trigonometric integration.
    Inverse function  →  arcsec x, integral formulas.
    Graph  →  Applications in physics and engineering.

  The topic connects to:

    • Cosine function: secant is the reciprocal of cosine, so all
      cosine properties (period, symmetry) carry over with
      modifications.

    • Trigonometric derivatives: d/dx(sec x) = sec x · tan x is one
      of the six standard trigonometric derivatives.

    • Trigonometric integrals: ∫ sec x dx is one of the four
      "logarithmic" trigonometric integrals (along with tan, cot,
      csc).

    • Pythagorean identities: 1 + tan²x = sec²x is one of the three
      fundamental identities.

    • Trigonometric substitution: x = a sec θ appears in the
      evaluation of integrals involving √(x² − a²).

    • Inverse trigonometric functions: arcsec x is the inverse
      secant, appearing in integral formulas and in the solution
      of differential equations.

    • Physics and engineering: secant appears in wave analysis,
      coordinate transformations, and angle calculations.

    • Computer graphics: secant and its inverse appear in camera
      models and 3D transformations.

  The single most important formula:
    sec x = 1/cos x, with d/dx(sec x) = sec x · tan x and
    ∫ sec x dx = ln|sec x + tan x| + C.

  The single most important discipline:
    Use the reciprocal relationship to convert between sec and cos.
    Respect the domain restriction (cos x ≠ 0). Use the Pythagorean
    identity 1 + tan²x = sec²x. Apply the Chain Rule for composite
    arguments. Memorize the derivative and integral formulas.
    Every secant problem reduces to these principles, and every
    common error is a failure to follow one of them.
  `,
  examples: [
    "sec 0 = 1 cos 0 = 1, so sec 0 = 1/1 = 1",
    "sec(π/6) = 2√3/3 ≈ 1.155 cos(π/6) = √3/2, so sec = 2/√3",
    "sec(π/4) = √2 cos(π/4) = √2/2, so sec = 2/√2 = √2",
    "sec(π/3) = 2 cos(π/3) = 1/2, so sec = 2",
    "sec(π/2) is undefined cos(π/2) = 0, so sec = 1/0 = undefined (vertical asymptote)",
    "sec(−x) = sec x even symmetry (since cos(−x) = cos x)",
    "sec(x + π) = −sec x anti-periodicity (since cos(x + π) = −cos x)",
    "sec x · cos x = 1 reciprocal relationship",
    "Domain of sec x: x ≠ π/2 + nπ for all integers n zeros of cosine",
    "Range of sec x: (−∞, −1] ∪ [1, ∞) excludes (−1, 1)",
    "Period of sec x: 2π same as cosine",
    "Vertical asymptotes of sec x: x = π/2 + nπ where cos x = 0",
    "Graph of sec x: U-shaped branches alternating above and below the x-axis; upper branches y ≥ 1, lower branches y ≤ −1",
    "d/dx (sec x) = sec x · tan x derivation via (cos x)⁻¹ or Quotient Rule",
    "d/dx (sec(3x)) = 3 sec(3x) tan(3x) Chain Rule",
    "d/dx (sec(x²)) = 2x sec(x²) tan(x²) Chain Rule",
    "d/dx (sec(2x + 1)) = 2 sec(2x + 1) tan(2x + 1) Chain Rule",
    "d/dx (x · sec x) = sec x + x sec x tan x = sec x (1 + x tan x) Product Rule",
    "d/dx (sec x / x) = sec x (x tan x − 1)/x² Quotient Rule",
    "∫ sec x dx = ln|sec x + tan x| + C derivation via multiplying by (sec x + tan x)/(sec x + tan x)",
    "∫ sec²x dx = tan x + C reverse of d/dx(tan x) = sec²x",
    "∫ sec x · tan x dx = sec x + C reverse of d/dx(sec x)",
    "∫ sec(3x) dx = (1/3) ln|sec(3x) + tan(3x)| + C Chain Rule with 1/a factor",
    "∫ 5 sec²x dx = 5 tan x + C",
    "∫₀^(π/3) sec x dx = ln(2 + √3) definite integral",
    "1 + tan²x = sec²x Pythagorean identity",
    "sec²x − 1 = tan²x rearrangement",
    "sec²x − tan²x = 1 rearrangement",
    "sec θ = hypotenuse / adjacent right-triangle ratio",
    "arcsec(1) = 0, arcsec(√2) = π/4, arcsec(2) = π/3, arcsec(−1) = π",
    "d/dx (arcsec x) = 1/(|x| √(x² − 1)) for |x| > 1",
    "arcsec x = arccos(1/x) for |x| ≥ 1 identity",
    "Projectile motion: range equation involves 1/cos θ and sec²θ; optimum launch angle is 45°",
    "Computer graphics: camera field of view relates to secant of the half-angle",
    "Common error: confusing sec x with sec⁻¹x sec x is 1/cos x (reciprocal), sec⁻¹x is arcsec x (inverse)",
    "Common error: forgetting the domain restriction sec(π/2) is undefined, not 0 or ∞",
    "Common error: assuming the range is [−1, 1] should be (−∞, −1] ∪ [1, ∞)",
    "Common error: forgetting the tan x factor in d/dx(sec x) = sec x · tan x",
    "Common error: confusing ∫ sec x dx = ln|sec x + tan x| + C with ∫ sec²x dx = tan x + C",
    "Common error: forgetting the 1/a factor in Chain Rule integrals like ∫ sec²(3x) dx = (1/3) tan(3x) + C",
    "Common error: forgetting the absolute value in ln|sec x + tan x|",
    "Common error: misusing the Pythagorean identity 1 + tan²x = sec²x (not 1 + sec²x = tan²x)",
    "Common error: assuming sec(x + π) = sec x should be −sec x",
    "Common error: forgetting the vertical asymptotes in the graph",
    "The Big Idea: sec x = 1/cos x; domain excludes x = π/2 + nπ; range is (−∞, −1] ∪ [1, ∞); period 2π; derivative sec x · tan x; integral ln|sec x + tan x| + C; Pythagorean identity 1 + tan²x = sec²x; graph has vertical asymptotes and U-shaped branches; inverse arcsec x",
  ],
};

export default topic;