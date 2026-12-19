// filename: CotangentFunction.ts

const topic = {
  id: "cotangent-function",
  title: "Cotangent Function A Calculus Perspective",
  summary:
    "The ratio of cosine to sine (equivalently the reciprocal of tangent): cot x = cos x / sin x = 1 / tan x. This treatment develops the definition, the right-triangle and unit-circle interpretations, the domain (x ≠ nπ) and range ((−∞, ∞)), the period π and odd symmetry, the decreasing branch graph with vertical asymptotes at multiples of π and zeros at π/2 + nπ, the key values at π/6, π/4, π/3, π/2, the Pythagorean identity 1 + cot²x = csc²x, the co-function identity cot(π/2 − x) = tan x, the derivative d/dx(cot x) = −csc²x (with quotient-rule and reciprocal-power derivations), the Chain Rule form, the integral ∫ cot x dx = ln|sin x| + C (and its equivalent forms), higher-power cot integrals via reduction, and the applications to integration, physics, engineering, and trigonometric equations.",
  details: `
The cotangent function is the reciprocal of tangent and the ratio of cosine to sine: cot x = cos x / sin x = 1 / tan x. It is one of the six basic trigonometric functions, and it appears throughout calculus as the partner of cosecant in the Pythagorean identity, as the target of certain integration techniques, and as the "inverse slope" ratio in applications where the ratio of horizontal to vertical change is what matters.

The one-sentence idea:

  cot x = cos x / sin x = 1 / tan x the reciprocal of tangent is
  undefined where sin x = 0, has period π, is decreasing on each branch,
  and has derivative −csc² x.

The one-formula summary:

  DEFINITION:       cot x = cos x / sin x = 1 / tan x.
  DOMAIN:           x ≠ nπ          (n any integer).
  RANGE:            (−∞, ∞)         (all real numbers).
  PERIOD:           π.
  SYMMETRY:         Odd:  cot(−x) = −cot x.
  DERIVATIVE:       d/dx (cot x) = −csc² x = −1/sin²x.
  CHAIN RULE:       d/dx [cot u] = −csc² u · u′.
  INTEGRAL:         ∫ cot x dx = ln|sin x| + C
                                = −ln|csc x| + C
                                = −ln|cos x · cot x| + C  (equivalent forms).
  INTEGRAL (cot²):  ∫ cot² x dx = −cot x − x + C.
  IDENTITY:         1 + cot² x = csc² x.

  RECIPROCAL RELATIONS:
    cot x = 1 / tan x.
    tan x = 1 / cot x.
    cot x · tan x = 1.

  CO-FUNCTION IDENTITY:
    cot(π/2 − x) = tan x.
    tan(π/2 − x) = cot x.

  OTHER IDENTITIES:
    cot x = cos x / sin x.
    cot(x + π) = cot x       (period π).
    cot(−x) = −cot x         (odd).
    cot(x + π/2) = −tan x    (half-period shift).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION THE RECIPROCAL OF TANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cotangent function is defined in two equivalent ways:

  DEFINITION 1 (reciprocal of tangent):

    cot x = 1 / tan x.

  DEFINITION 2 (ratio of cosine to sine):

    cot x = cos x / sin x.

  THE EQUIVALENCE:

    Since tan x = sin x / cos x, its reciprocal is cos x / sin x. So the
    two definitions are the same thing.

  WORKED EXAMPLES:

    cot(π/4) = cos(π/4)/sin(π/4) = (√2/2)/(√2/2) = 1.
    cot(π/6) = cos(π/6)/sin(π/6) = (√3/2)/(1/2) = √3.
    cot(π/3) = cos(π/3)/sin(π/3) = (1/2)/(√3/2) = 1/√3 = √3/3.
    cot(π/2) = cos(π/2)/sin(π/2) = 0/1 = 0.
    cot(0) = cos(0)/sin(0) = 1/0 undefined.

  THE RECIPROCAL RELATIONSHIP:

    cot x · tan x = 1     (whenever both are defined).

    This is the algebraic content of the reciprocal relationship.

  NOTATION:

    • cot x standard notation (from Latin *cotangent*).
    • cotg x, ctg x alternate notations (used in some countries).
    • The "co-" prefix indicates "complementary": cotangent of x is the
      tangent of the complement of x. Symbolically: cot x = tan(π/2 − x).

  MEMORY AID:

    tan x = sin x / cos x  (sine over cosine).
    cot x = cos x / sin x  (cosine over sine).

    The two ratios are reciprocals the numerator and denominator swap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. RIGHT-TRIANGLE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, the trigonometric ratios are:

  tan θ = Opposite / Adjacent.

Since cotangent is the reciprocal:

  cot θ = Adjacent / Opposite.

  COMPARISON:

    Function    Ratio
    ──────────────────────────
    tan θ       Opposite / Adjacent
    cot θ       Adjacent / Opposite

  THE GEOMETRIC MEANING:

    Tangent measures "how much vertical per unit horizontal" the rise
    over run. Cotangent measures "how much horizontal per unit vertical"
   the run over rise. They are inverse slope ratios.

  WORKED EXAMPLE:

    Suppose a right triangle has:
      Opposite side = 3
      Adjacent side = 4

    Then:
      tan θ = 3/4
      cot θ = 4/3.

    Notice: (3/4) · (4/3) = 1 the reciprocal check.

  APPLICATION MEANING:

    Cotangent is the natural function when the *horizontal* distance is
    the unknown and the *vertical* distance is known. For example:

      • A road with a 10% grade (rise/run = 0.10): the cotangent is
        run/rise = 1/0.10 = 10. So the horizontal distance is ten times
        the vertical rise.
      • A ladder leaning at angle θ from the floor: the base distance
        is height × cot θ.

    Whenever tangent gives the "steepness," cotangent gives the "flatness"
   the reciprocal of steepness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. UNIT-CIRCLE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

On the unit circle x² + y² = 1, the point corresponding to angle θ is (cos θ, sin θ). So:

  cot θ = cos θ / sin θ = (horizontal coordinate) / (vertical coordinate).

  BEHAVIOUR FROM THE UNIT CIRCLE:

    • At θ = π/2:  point is (0, 1), so cos = 0, sin = 1, cot = 0/1 = 0.
    • At θ = 0, π, 2π:  point is on the x-axis (sin = 0), so cot is
      undefined division by zero.
    • At θ = π/4:  point is (√2/2, √2/2), so cot = 1 (horizontal = vertical).
    • At θ = 3π/4:  point is (−√2/2, √2/2), so cot = −1 (horizontal is
      the negative of vertical).
    • At θ = 5π/4:  point is (−√2/2, −√2/2), so cot = 1.

  ASYMPTOTIC BEHAVIOUR:

    As θ approaches any multiple of π (0, π, 2π, ...), sin θ → 0 while
    cos θ stays near ±1, so cot θ = cos θ / sin θ → ±∞.

    The sign of the infinity depends on the direction of approach:

      • From the right of 0 (small positive x):  sin → 0⁺, cos → 1, so
        cot → +∞.
      • From the left of 0 (small negative x):  sin → 0⁻, cos → 1, so
        cot → −∞.

    This is why every multiple of π is a vertical asymptote of the
    cotangent graph.

  NUMERICAL ILLUSTRATION:

    sin x = 0.1  ⇒  cot x ≈ 1/0.1 = 10   (when cos ≈ 1).
    sin x = 0.01  ⇒  cot x ≈ 100.
    sin x = 0.001  ⇒  cot x ≈ 1000.
    sin x → 0⁺  ⇒  cot x → +∞.
    sin x → 0⁻  ⇒  cot x → −∞.

    As sine shrinks toward zero, cotangent blows up the vertical
    asymptotes appear at the zeros of sine.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DOMAIN AND RANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DOMAIN:  x ≠ nπ   (n any integer).

    The domain excludes every multiple of π 0, ±π, ±2π, ±3π, ...
    because sin x = 0 at those points (and cot x = cos x / sin x would
    involve division by zero). The domain is the union of open intervals:

      ..., (−2π, −π), (−π, 0), (0, π), (π, 2π), (2π, 3π), ...

    At each excluded point, cotangent has a vertical asymptote.

  RANGE:  (−∞, ∞).

    Cotangent can produce every real number. Unlike sine and cosine
    (which are bounded between −1 and 1), cotangent is unbounded in
    both directions.

    WHY:  For any real value y, the equation cot x = y (i.e.,
    cos x / sin x = y, or cos x = y sin x, or tan x = 1/y) has a
    solution on each interval (nπ, (n+1)π).

  CONTRAST WITH TANGENT:

    Both tan and cot have range (−∞, ∞) both are unbounded.
    Sine and cosine are the only basic trig functions with range [−1, 1].
    Secant and cosecant have range (−∞, −1] ∪ [1, ∞).

  WORKED EXAMPLES OF THE RANGE:

    cot x = 0      is possible (at x = π/2 + nπ).
    cot x = 1      is possible (at x = π/4 + nπ).
    cot x = −5     is possible (at the appropriate angle in the second
                   or fourth quadrant).
    cot x = 1000   is possible (at an angle very close to a multiple
                   of π).
    cot x = anything in ℝ the range is all real numbers.

  THE DOMAIN-RANGE SUMMARY:

    | Property   | Value                                    |
    |------------|------------------------------------------|
    | Domain     | ℝ \ {nπ : n ∈ ℤ}                         |
    | Range      | (−∞, ∞)                                  |
    | Undefined  | x = nπ  (all integer multiples of π)     |
    | Zeros      | x = π/2 + nπ                             |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. PERIOD AND SYMMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PERIOD:  π.

    Since tan(x + π) = tan x, and cot = 1/tan, we have:

      cot(x + π) = 1/tan(x + π) = 1/tan x = cot x.

    So cotangent repeats every π radians (180°).

    Note: this is HALF the period of sine and cosine (which have period
    2π) but the SAME as tangent. Cotangent shares tangent's period.

    CONSEQUENCE: The cotangent graph has infinitely many vertical
    asymptotes, spaced π apart twice as many per unit length as sine
    or cosine would have (if they had vertical asymptotes, which they
    don't).

  ODD SYMMETRY:

    Since cos is even (cos(−x) = cos x) and sin is odd (sin(−x) = −sin x):

      cot(−x) = cos(−x)/sin(−x) = cos x / (−sin x) = −cos x / sin x
              = −cot x.

    So cot(−x) = −cot x the cotangent graph is symmetric about the
    origin.

  HALF-PERIOD SHIFT:

    cot(x + π/2) = cos(x + π/2)/sin(x + π/2) = (−sin x)/(cos x)
                  = −tan x.

    So a shift of π/2 converts cotangent to negative tangent. This is the
    co-function relation expressed as a shift.

  CO-FUNCTION IDENTITY:

    cot(π/2 − x) = tan x.
    tan(π/2 − x) = cot x.

    The cotangent of the complement of x is the tangent of x.

  RELATED SYMMETRY:

    cot(x + 2π) = cot x      (since 2π is a multiple of the period π).
    cot(x + nπ) = cot x      (for any integer n the period π).

  THE COMPARISON WITH TANGENT:

    tan and cot share:
      • Period π.
      • Range (−∞, ∞).
      • Odd symmetry.
      • Asymptotes at multiples of π.
      • Zeros at π/2 + nπ.

    They differ in:
      • Monotonicity:  tan is INCREASING on each branch; cot is DECREASING.
      • Derivative:    tan' = +sec²x; cot' = −csc²x (opposite signs).
      • Asymptote direction:  tan → +∞ at right of asymptote; cot → +∞
        at LEFT of asymptote (opposite orientation of the "S" shape).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. GRAPH OF THE COTANGENT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of y = cot x is closely related to the graph of y = tan x, but with a different orientation.

  VERTICAL ASYMPTOTES:

    At every x = nπ, sin x = 0, so cot x is undefined. Therefore:

      Vertical asymptotes:  x = 0, ±π, ±2π, ±3π, ...

  ZEROS (X-INTERCEPTS):

    cot x = 0 when cos x = 0, i.e., at x = π/2 + nπ. Therefore:

      Zeros:  x = π/2, 3π/2, −π/2, −3π/2, ...

    Notice the zeros and asymptotes alternate: asymptote at 0, zero at π/2,
    asymptote at π, zero at 3π/2, asymptote at 2π, ...

  THE SHAPE:

    On each interval (nπ, (n+1)π), the cotangent graph is a single
    decreasing "S-shaped" curve:

      • As x → nπ⁺ (from the right of the asymptote at nπ), cot x → +∞.
      • As x → (n+1)π⁻ (from the left of the next asymptote), cot x → −∞.
      • The curve is STRICTLY DECREASING throughout the interval.
      • It crosses zero at the midpoint, x = π/2 + nπ.

    The orientation of the curve:

      On (0, π):   cot x starts at +∞ (near x = 0), passes through 0 at
                   x = π/2, and ends at −∞ (near x = π).

      On (π, 2π):  cot x starts at +∞ (near x = π), passes through 0 at
                   x = 3π/2, and ends at −∞ (near x = 2π).

      On (−π, 0):  cot x starts at +∞ (near x = −π), passes through 0 at
                   x = −π/2, and ends at −∞ (near x = 0).

    Each branch is a "descending" curve positive on the left half of
    the interval, negative on the right half.

  COMPARISON WITH TANGENT:

    The tangent graph:
      On (−π/2, π/2):  tan x starts at −∞, passes through 0 at x = 0,
                        and ends at +∞.
      INCREASING throughout.

    The cotangent graph:
      On (0, π):       cot x starts at +∞, passes through 0 at x = π/2,
                        and ends at −∞.
      DECREASING throughout.

    The cotangent graph is the tangent graph reflected across the line
    x = π/4 (or, more precisely, rotated by π/2 around the origin, with a
    sign flip). Equivalently, cot x = tan(π/2 − x) the cotangent curve
    is the tangent curve reflected across the vertical line x = π/4 and
    horizontally compressed by factor 1.

  THE CONCAVITY:

    cot''(x) = 2 csc²x cot x.

    Since csc²x > 0 on the domain, the sign of cot'' is the sign of cot x:

      • On (0, π/2):  cot x > 0, so cot'' > 0 CONCAVE UP.
      • On (π/2, π):  cot x < 0, so cot'' < 0 CONCAVE DOWN.
      • On (π, 3π/2):  cot x > 0, so cot'' > 0 CONCAVE UP.
      • On (3π/2, 2π):  cot x < 0, so cot'' < 0 CONCAVE DOWN.

    The concavity flips at x = π/2 + nπ (the zeros). So each zero of
    cotangent is also an INFLECTION POINT the curve changes from concave
    up (left of the zero) to concave down (right of the zero).

  THE GRAPH INTERPRETATION:

    Each branch of the cotangent graph looks like an "inverted S":
    starting high on the left, dropping through zero in the middle,
    ending low on the right. The asymptotes at the ends are the vertical
    walls; the zero in the middle is the inflection point.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY VALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    Angle (rad)   Angle (deg)   cos θ      sin θ      cot θ = cos/sin
    ─────────────────────────────────────────────────────────────────
    0             0°            1          0          undefined
    π/6           30°           √3/2       1/2        √3
    π/4           45°           √2/2       √2/2       1
    π/3           60°           1/2        √3/2       √3/3  (= 1/√3)
    π/2           90°           0          1          0
    2π/3          120°          −1/2       √3/2       −√3/3
    3π/4          135°          −√2/2      √2/2       −1
    5π/6          150°          −√3/2      1/2        −√3
    π             180°          −1         0          undefined
    7π/6          210°          −√3/2      −1/2       √3
    5π/4          225°          −√2/2      −√2/2      1
    4π/3          240°          −1/2       −√3/2      √3/3
    3π/2          270°          0          −1         0
    5π/3          300°          1/2        −√3/2      −√3/3
    7π/4          315°          √2/2       −√2/2      −1
    11π/6         330°          √3/2       −1/2       −√3
    2π            360°          1          0          undefined

  KEY OBSERVATIONS:

    • cot π/6 = √3 a clean radical value.
    • cot π/4 = 1 the 45° balanced case.
    • cot π/3 = √3/3 = 1/√3 the reciprocal of √3.
    • cot π/2 = 0 the zero of the cotangent function.
    • cot 0, cot π, cot 2π undefined (vertical asymptotes).

  SPECIAL VALUES OF THE RECIPROCAL:

    Since cot x = 1/tan x, cot x = c exactly when tan x = 1/c:

      If cot x = 1:    tan x = 1,  so x = π/4 + nπ.
      If cot x = √3:   tan x = 1/√3 = √3/3, so x = π/6 + nπ.
      If cot x = √3/3: tan x = √3, so x = π/3 + nπ.
      If cot x = 0:    tan x is undefined, so x = π/2 + nπ.

  THE MEMORY PATTERN:

    The cotangent table is the "opposite-direction" version of the tangent
    table:
      tan(π/6) = √3/3  ↔  cot(π/6) = √3.
      tan(π/4) = 1     ↔  cot(π/4) = 1.
      tan(π/3) = √3    ↔  cot(π/3) = √3/3.
      tan(π/2) undefined  ↔  cot(π/2) = 0.

    Each cotangent value is the reciprocal of the corresponding tangent
    value.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. IDENTITIES INVOLVING COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  RECIPROCAL IDENTITIES:

    cot x = 1 / tan x.
    tan x = 1 / cot x.
    cot x · tan x = 1.
    cot x = cos x / sin x.

  PYTHAGOREAN IDENTITY (the cotangent version):

    1 + cot² x = csc² x.

    DERIVATION:  Start with sin²x + cos²x = 1. Divide both sides by sin²x:

      sin²x/sin²x + cos²x/sin²x = 1/sin²x
      1 + cot²x = csc²x.  ✓

    EQUIVALENT FORMS:

      csc²x − cot²x = 1.
      csc²x − 1 = cot²x.
      cot²x = csc²x − 1.

  CO-FUNCTION IDENTITY:

    cot(π/2 − x) = tan x.
    tan(π/2 − x) = cot x.

    The cotangent of the complement is the tangent.

  SHIFT IDENTITIES:

    cot(x + π) = cot x        (period π).
    cot(x + 2π) = cot x       (period 2π is also valid, just not minimal).
    cot(x + π/2) = −tan x     (quarter-period shift).
    cot(x − π/2) = −tan x     (same, by odd symmetry).

  PARITY:

    cot(−x) = −cot x          (odd function).

  QUOTIENT RELATIONS:

    cot x = cos x / sin x.
    cot x = csc x · cos x.
    cot x / csc x = cos x.

  DOUBLE-ANGLE (via tangent double-angle):

    cot(2x) = (cot²x − 1) / (2 cot x)     (when cot x is defined).
    Equivalently:  cot(2x) = (1 − tan²x) / (2 tan x)  but this requires
    tan x, not cot x, to be defined.

  SUM AND DIFFERENCE (via tangent):

    cot(A + B) = (cot A cot B − 1) / (cot A + cot B).
    cot(A − B) = (cot A cot B + 1) / (cot B − cot A).

    These are the "reciprocal versions" of the tangent addition formulas.

  THE IDENTITY SET IS COMPLETE:

    Together, the reciprocal, Pythagorean, co-function, shift, parity,
    double-angle, and sum/difference identities cover every standard
    simplification involving cotangent. They are the tools for converting
    cotangent expressions into sine/cosine-based expressions (or vice
    versa) during integration and differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE DERIVATIVE d/dx(cot x) = −csc² x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of cotangent is:

  d/dx (cot x) = −csc² x = −1/sin²x.

  THE NEGATIVE SIGN IS ESSENTIAL:  It is the source of the "decreasing"
  behaviour of the cotangent graph. Every derivative formula for a
  co-function (cot, csc) carries a negative sign, unlike the "primary"
  functions (tan, sec) whose derivatives are positive.

  DERIVATION 1 VIA QUOTIENT RULE (the standard):

    Write cot x = cos x / sin x. Then:

      d/dx (cos x / sin x)
        = [(cos x)′ · sin x − cos x · (sin x)′] / sin²x
        = [(−sin x) · sin x − cos x · cos x] / sin²x
        = (−sin²x − cos²x) / sin²x
        = −(sin²x + cos²x) / sin²x.

    Use the Pythagorean identity sin²x + cos²x = 1:

        = −1 / sin²x
        = −csc²x.

    Therefore:  d/dx(cot x) = −csc²x.  ✓

  DERIVATION 2 VIA RECIPROCAL POWER RULE:

    Write cot x = (tan x)^(−1). Then:

      d/dx [(tan x)^(−1)]
        = −1 · (tan x)^(−2) · (tan x)′           (Power Rule + Chain Rule)
        = −1 · (tan x)^(−2) · sec²x
        = −sec²x / tan²x.

    Rewrite using sec²x = 1/cos²x and tan²x = sin²x/cos²x:

        = −(1/cos²x) / (sin²x/cos²x)
        = −1 / sin²x
        = −csc²x.  ✓

    Both derivations give the same result the derivative is
    unambiguously −csc²x.

  THE SECOND DERIVATIVE:

    d²/dx²(cot x) = d/dx[−csc²x]
                  = −2 csc x · (csc x)′
                  = −2 csc x · (−csc x cot x)
                  = 2 csc²x · cot x.

    Since csc²x > 0 on the domain, the sign of cot'' matches the sign of
    cot x:

      • cot'' > 0 where cot x > 0 (concave up).
      • cot'' < 0 where cot x < 0 (concave down).
      • cot'' = 0 where cot x = 0 (inflection point).

  THE DERIVATIVE INTERPRETATION:

    Since csc²x ≥ 1 > 0 on the domain, the derivative −csc²x < 0 always.
    This is why cotangent is STRICTLY DECREASING on every interval of its
    domain unlike tangent (which is strictly increasing). The two
    functions are "opposite" in their monotonicity, consistent with
    cot x = 1/tan x and the reciprocal relationship.

  THE DERIVATIVE AT KEY POINTS:

    cot'(π/4) = −csc²(π/4) = −(√2)² = −2.
    cot'(π/2) = −csc²(π/2) = −1² = −1.
    cot'(π/6) = −csc²(π/6) = −2² = −4.
    cot'(π/3) = −csc²(π/3) = −(2/√3)² = −4/3.

    The slope is always negative the cotangent curve descends everywhere
    it is defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE d/dx[cot u] = −csc² u · u′
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of cotangent is a function u(x), the Chain Rule applies:

  d/dx [cot u(x)] = −csc²(u(x)) · u′(x).

  STRUCTURE:

    Derivative of the outer function (cot) evaluated at u, times the
    derivative of the inner function u′. The result carries the negative
    sign and the csc² factor, plus the u′ factor.

  WORKED EXAMPLES:

    d/dx [cot(3x)]:
      u = 3x, u′ = 3.
      = −csc²(3x) · 3
      = −3 csc²(3x).

    d/dx [cot(x²)]:
      u = x², u′ = 2x.
      = −csc²(x²) · 2x
      = −2x csc²(x²).

    d/dx [cot(sin x)]:
      u = sin x, u′ = cos x.
      = −csc²(sin x) · cos x.

    d/dx [cot(2x + 1)]:
      u = 2x + 1, u′ = 2.
      = −2 csc²(2x + 1).

    d/dx [cot(√x)]:
      u = √x, u′ = 1/(2√x).
      = −csc²(√x) / (2√x).

    d/dx [e^x · cot x]:
      Product Rule: (e^x)′ · cot x + e^x · (cot x)′
      = e^x cot x + e^x · (−csc²x)
      = e^x (cot x − csc²x).

    d/dx [cot x / x]:
      Quotient Rule: [x · (−csc²x) − cot x · 1] / x²
      = −(x csc²x + cot x) / x².

    d/dx [ln(cot x)]:
      = (1/cot x) · (−csc²x)
      = −csc²x / cot x
      = −1/(sin²x) · (sin x / cos x)
      = −1/(sin x cos x)
      = −2/sin(2x).

      (Using the double-angle identity sin(2x) = 2 sin x cos x.)

    d/dx [ln(sin x)]:
      = (1/sin x) · cos x = cot x.

      (This is the "reverse" of the antiderivative differentiating the
      antiderivative of cot x recovers cot x.)

    d/dx [ln|sin x|] = cot x.  ✓

  THE PATTERN:

    Differentiating any expression containing cot(u) produces
    −csc²(u) · u′ wherever cot appears. The full Product, Quotient, or
    nested Chain Rules may then apply on the outside.

  THE COMPARISON WITH TANGENT:

    d/dx [tan x] = sec²x  (positive).
    d/dx [cot x] = −csc²x  (negative).

    The two derivatives are the "positive and negative versions" of each
    other's co-function: sec²x ↔ −csc²x. The negative sign in cot's
    derivative is the source of the decreasing behaviour of cotangent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INTEGRAL ∫ cot x dx = ln|sin x| + C
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of cotangent is:

  ∫ cot x dx = ln|sin x| + C.

  EQUIVALENT FORMS:

    ∫ cot x dx = −ln|csc x| + C.
    ∫ cot x dx = −ln|cos x · cot x| + C  (rare; usually not written).
    ∫ cot x dx = ln|sin x| + C            (the standard form).

  The most common and cleanest form is ln|sin x| + C.

  DERIVATION THE U-SUBSTITUTION:

    Write cot x = cos x / sin x. Then:

      ∫ cot x dx = ∫ (cos x / sin x) dx.

    Let u = sin x. Then du = cos x dx. The integral becomes:

      ∫ (1/u) du = ln|u| + C.

    Substitute back u = sin x:

      ∫ cot x dx = ln|sin x| + C.  ✓

    This is the natural substitution: since the numerator is the
    derivative of the denominator, the integral is a logarithm.

  VERIFICATION:

    d/dx[ln|sin x|] = (1/sin x) · cos x = cos x / sin x = cot x.  ✓

  EQUIVALENCE OF THE TWO FORMS:

    Since csc x = 1/sin x, we have sin x = 1/csc x. So:

      ln|sin x| = ln|1/csc x| = ln(1/|csc x|) = −ln|csc x|.

    Therefore:

      ∫ cot x dx = ln|sin x| + C = −ln|csc x| + C.

    Both forms are the same antiderivative, differing only in how they
    present the logarithm argument.

  WORKED EXAMPLES:

    ∫ cot x dx = ln|sin x| + C.

    ∫ 5 cot x dx = 5 ln|sin x| + C.

    ∫ cot(3x) dx:
      Let u = 3x, du = 3 dx:
      = (1/3) ∫ cot u du = (1/3) ln|sin u| + C
      = (1/3) ln|sin(3x)| + C.

    ∫ cot(x/2) dx:
      Let u = x/2, du = (1/2) dx, so dx = 2 du:
      = 2 ∫ cot u du = 2 ln|sin u| + C
      = 2 ln|sin(x/2)| + C.

    ∫ cos x · cot x dx:
      = ∫ cos x · (cos x / sin x) dx = ∫ cos²x / sin x dx.
      Rewrite cos²x = 1 − sin²x:
      = ∫ (1 − sin²x)/sin x dx = ∫ (1/sin x − sin x) dx
      = ∫ csc x dx − ∫ sin x dx
      = ln|csc x − cot x| + cos x + C.
      (Not the cleanest, but doable.)

    ∫ cot x · csc²x dx:
      Let u = cot x, du = −csc²x dx:
      = −∫ u du = −u²/2 + C = −cot²x / 2 + C.

    ∫ tan x · cot x dx:
      = ∫ 1 dx = x + C.  (Since tan · cot = 1 on the domain.)

  THE GENERAL FORM:

    ∫ cot(ax + b) dx = (1/a) ln|sin(ax + b)| + C.

  THE HALF-ANGLE / RELATED FORMS:

    Sometimes it is useful to note:

      ∫ cot x dx = ln|sin x| + C = −ln|cos x| + ... wait, no
      ln|cos x| has derivative −tan x, not cot x.

    Let me check: d/dx[ln|cos x|] = (1/cos x)(−sin x) = −tan x.
    So ln|cos x| is NOT an antiderivative of cot x.

    The correct antiderivative is ln|sin x| (or its equivalent −ln|csc x|).

    One more equivalent: since sin x = 2 sin(x/2) cos(x/2), we have
      ln|sin x| = ln|2 sin(x/2) cos(x/2)| = ln 2 + ln|sin(x/2)| + ln|cos(x/2)|.
    This isn't simpler than the standard form, but it's a valid identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE INTEGRAL OF cot² x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Using the Pythagorean identity cot²x = csc²x − 1:

  ∫ cot² x dx = ∫ (csc²x − 1) dx = −cot x − x + C.

  THE DERIVATION:

    cot²x = csc²x − 1    (rearranged from 1 + cot²x = csc²x).
    ∫ cot²x dx = ∫ csc²x dx − ∫ 1 dx
               = −cot x − x + C.

  WORKED EXAMPLES:

    ∫ cot² x dx = −cot x − x + C.

    ∫ 3 cot² x dx = 3(−cot x − x) + C = −3 cot x − 3x + C.

    ∫ cot²(2x) dx:
      Let u = 2x, du = 2 dx:
      = (1/2) ∫ cot² u du = (1/2)(−cot u − u) + C
      = −(1/2) cot(2x) − (1/2)(2x) + C
      = −(1/2) cot(2x) − x + C.

  COMPARISON WITH tan² x:

    ∫ tan² x dx = ∫ (sec²x − 1) dx = tan x − x + C.
    ∫ cot² x dx = ∫ (csc²x − 1) dx = −cot x − x + C.

    Notice the sign pattern: tan² integrates to tan − x; cot² integrates
    to −cot − x. The signs differ reflecting the derivative's signs
    (tan' = sec², cot' = −csc²).

  THE INTEGRAL OF HIGHER POWERS:

    ∫ cot³ x dx:
      Write cot³x = cot x · cot²x = cot x · (csc²x − 1):
      = ∫ cot x csc² x dx − ∫ cot x dx
      = −cot²x/2 − ln|sin x| + C.

    ∫ cot⁴ x dx:
      cot⁴x = (csc²x − 1)² = csc⁴x − 2 csc²x + 1:
      = ∫ csc⁴x dx − 2∫ csc²x dx + ∫ 1 dx
      = (−cot x − cot³x/3) − 2(−cot x) + x + C
      = cot x − cot³x/3 + x + C.

    REDUCTION FORMULA:

      ∫ cotⁿ x dx = −cot^(n−1)x / (n−1) − ∫ cot^(n−2)x dx     for n ≥ 2.

      This reduces the power by 2 at each step, eventually reaching
      cot² x (→ −cot x − x + C) for even powers, or cot x (→ ln|sin x| + C)
      for odd powers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COTANGENT VS. TANGENT STRUCTURAL COMPARISON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PROPERTY              TANGENT                    COTANGENT
  ─────────────────────────────────────────────────────────────────────────────
  Definition            sin x / cos x              cos x / sin x
  Reciprocal            cot x                      tan x
  Domain                x ≠ π/2 + nπ               x ≠ nπ
  Range                 (−∞, ∞)                    (−∞, ∞)
  Period                π                          π
  Symmetry              Odd: tan(−x) = −tan x      Odd: cot(−x) = −cot x
  Vertical asymptotes   x = π/2 + nπ               x = nπ
  Zeros                 x = nπ                     x = π/2 + nπ
  Monotonicity          INCREASING on each branch  DECREASING on each branch
  Concavity             Changes at zeros           Changes at zeros
  Derivative            +sec²x                     −csc²x
  Second derivative     +2 sec²x tan x             +2 csc²x cot x
  Integral              −ln|cos x| + C             +ln|sin x| + C
  Integral of square    +tan x − x + C             −cot x − x + C
  Co-function           tan(π/2 − x) = cot x       cot(π/2 − x) = tan x
  Pythagorean partner   1 + tan²x = sec²x          1 + cot²x = csc²x

  THE KEY CONTRASTS:

    • Monotonicity:  tan increases; cot decreases. This is the single most
      important qualitative difference.
    • Derivative signs:  tan' > 0; cot' < 0. The negative sign in cot's
      derivative is the source of the decreasing behaviour.
    • Zeros and asymptotes:  They SWAP tan's zeros (nπ) become cot's
      asymptotes, and tan's asymptotes (π/2 + nπ) become cot's zeros.

  THE UNIFYING RELATIONSHIP:

    cot x = 1 / tan x     and     cot x = tan(π/2 − x).

    The two functions are the same "shape" reflected and reciprocated.
    Understanding one gives you the other the differences are entirely
    traceable to the negative sign in the derivative.

  THE "S" SHAPES:

    Tangent:    ascending S from −∞ to +∞ on each interval.
    Cotangent:  descending S from +∞ to −∞ on each interval.

    The shapes are mirror images: the cotangent "S" is the tangent "S"
    reflected across the vertical axis (with a horizontal shift of π/2).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. APPLICATIONS OF COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  GEOMETRY:

    • Right-triangle ratios: cot θ = adjacent/opposite.
    • Slope problems: the "run per rise" ratio the inverse of grade.
    • Surveying: when the horizontal distance is unknown and the vertical
      is known, cot θ = horizontal/vertical.
    • Angles of elevation and depression: cot θ gives "distance per height."
    • Circles and chords: cot appears in some chord-angle formulas.

  CALCULUS:

    • Derivative and integral formulas (immediate antiderivative).
    • Integration of cot x, cot²x, cot³x, and higher powers.
    • Reduction formulas for ∫cotⁿ x dx.
    • Trigonometric substitution (substituting u = cot θ turns certain
      integrals into rational ones).
    • Partial fractions: linear factors (x + a) and quadratic factors
      (x² + a²) produce ln|sin| and arctan forms cot appears in
      trigonometric relations.
    • Limits: lim(x→0) x cot x = 1, lim(x→0) tan x / x = 1, and related
      limits.
    • Differentiation of cot-containing expressions (Product, Quotient,
      Chain rules).

  PHYSICS:

    • Projectile motion: cot appears in trajectory equations when
      expressed as x per y instead of y per x.
    • Optics: refraction formulas (Snell's law) and the Brewster angle
      relation.
    • Mechanics: inclined-plane problems where "horizontal per vertical"
      is the natural ratio.
    • Wave mechanics: phase relations, boundary conditions.
    • Celestial navigation: cot appears in spherical trigonometry formulas
      for astronomical calculations.

  ENGINEERING:

    • Structural analysis: truss-force formulas with members at angles
      cot θ gives the ratio of "run to rise" for diagonals.
    • Signal processing: filter design, phase response formulas.
    • Surveying: gradient expressed as 1/n (run:rise ratio), related to
      cot.
    • Fluid mechanics: cot appears in flow-net relations and in boundary
      layer analysis.

  COMPUTER SCIENCE / GRAPHICS:

    • Rotation and orientation: cot is the "inverse tangent" ratio, useful
      when the vertical is the known quantity.
    • Perspective projection: cot(θ/2) gives the focal-length relation
      for the field of view.
    • Trigonometric calculations in shaders: cot appears when a shader
      needs "1/tan" without a separate cot built-in.

  LIMITS INVOLVING COTANGENT:

    lim(x→0) x cot x = 1  (because x cot x = x cos x / sin x → 1).

    lim(x→0⁺) cot x = +∞.
    lim(x→0⁻) cot x = −∞.
    lim(x→π⁻) cot x = −∞.
    lim(x→π⁺) cot x = +∞.

    The signs at each asymptote depend on which side of the asymptote
    you approach from (and on the sign of cos at that multiple of π).

  SOLVING TRIGONOMETRIC EQUATIONS:

    cot x = c  ⇔  tan x = 1/c.

    So cot equations can be converted to tan equations via the reciprocal
    relationship. This is often easier than solving cot directly,
    especially when using inverse trigonometric functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the problem type:

  DIFFERENTIATION d/dx[cot u]:

    Step 1 Identify u (the argument of cot).
    Step 2 Compute u′.
    Step 3 Apply: (cot u)′ = −csc² u · u′.
    Step 4 Simplify (often the result can be expressed via sin or cos
             using csc = 1/sin, or combined with other factors).

  INTEGRATION ∫ cot u du:

    Step 1 If the integrand is cot u exactly: apply the standard
             antiderivative ln|sin u| + C (or −ln|csc u| + C).
    Step 2 If the integrand is cot(ax + b): substitute u = ax + b,
             du = a dx, integrate (1/a) ln|sin u| + C.
    Step 3 If the integrand is cot u · csc²u (or cot u · csc u · u′):
             substitute u = cot x, du = −csc²x dx.
    Step 4 If the integrand is cot u · (other function): look for
             substitution opportunities.

  INTEGRATION ∫ cot² u du:

    Step 1 Use cot²u = csc²u − 1.
    Step 2 Integrate: −cot u − u + C.
    Step 3 For ∫ cotⁿ u du with n ≥ 2: use the reduction formula.

  EVALUATING cot VALUES:

    Step 1 Identify the angle in radians or degrees.
    Step 2 Compute sin(angle) and cos(angle).
    Step 3 Take the ratio: cot(angle) = cos(angle)/sin(angle).
    Step 4 If sin(angle) = 0 (angle is a multiple of π), cot is
             undefined.
    Step 5 Be careful with signs (cot is negative in quadrants II and IV).

  GRAPHING y = cot x:

    Step 1 Draw the vertical asymptotes at x = nπ.
    Step 2 On each interval (nπ, (n+1)π), draw a decreasing branch:
             • Starts at +∞ on the left (as x → nπ⁺).
             • Crosses zero at x = π/2 + nπ.
             • Ends at −∞ on the right (as x → (n+1)π⁻).
    Step 3 Mark the zeros at x = π/2 + nπ with y = 0.
    Step 4 Confirm period π and odd symmetry.

  SOLVING cot x = c:

    Step 1 Convert to tan x = 1/c (when c ≠ 0).
    Step 2 Solve the tan equation: x = arctan(1/c) + nπ.
    Step 3 If c = 0: cot x = 0 means x = π/2 + nπ.
    Step 4 Check the domain (cot is undefined at x = nπ; the solutions
             of the equation are automatically on the domain).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing cot with tan.
    cot x = 1/tan x, NOT tan x. They are reciprocals. cot's derivative
    is −csc²x, not sec²x. cot is decreasing, not increasing.

  Mistake 2: Forgetting the negative sign in the derivative.
    d/dx(cot x) = −csc²x. Without the minus sign, the derivative would
    be wrong. This is one of the most common errors the negative sign
    is essential (and distinguishes cot from tan).

  Mistake 3: Confusing cot with csc.
    cot x = cos x / sin x.
    csc x = 1 / sin x.
    They both have sin x in the denominator, but cot has cos x in the
    numerator while csc has 1. Different functions!

  Mistake 4: Using the wrong derivative.
    d/dx(cot x) = −csc²x, NOT −sec²x, NOT −cot·csc, NOT −tan·sec.
    The "-csc²" is specific to cot.

  Mistake 5: Forgetting the negative sign in ∫cot x dx.
    ∫ cot x dx = ln|sin x| + C, NOT −ln|sin x| + C.
    (This is because cot x = cos x / sin x, and the numerator IS the
    derivative of sin x. The substitution u = sin x, du = cos x dx works
    directly, with no negative sign.)

  Mistake 6: Getting the antiderivative sign wrong.
    ∫ cot x dx = ln|sin x| + C  ✓  (positive log of sine).
    ∫ cot x dx = −ln|sin x| + C  ✗  (would give −cot x as derivative).
    The sign is positive because cos x is the derivative of sin x.

  Mistake 7: Confusing the period.
    The period of cot is π, not 2π. (Tangent and cotangent have period π;
    sine, cosine, secant, and cosecant have period 2π.) Confusing these
    gives wrong periodic analyses.

  Mistake 8: Wrong asymptote locations.
    cot has vertical asymptotes at x = nπ (multiples of π), NOT at
    x = π/2 + nπ (those are the ZEROS of cot). Tangent's asymptotes are
    at π/2 + nπ; cot's are at nπ. Do not mix these up.

  Mistake 9: Wrong zero locations.
    cot x = 0 at x = π/2 + nπ (where cos x = 0), NOT at x = nπ (where
    sin x = 0 and cot is undefined). Tangent's zeros are at nπ; cot's
    zeros are at π/2 + nπ.

  Mistake 10: Assuming cot has a restricted range.
    Cot can take ANY real value, just like tangent. It is not restricted
    to [−1, 1] (that's sine and cosine). Range is (−∞, ∞).

  Mistake 11: Forgetting cot is decreasing.
    cot is strictly decreasing on each interval of its domain. If you
    sketch it as increasing, you have confused it with tangent.

  Mistake 12: Forgetting the absolute value in ln|sin x|.
    ∫ cot x dx = ln|sin x| + C. Without the absolute value, the log is
    undefined when sin x < 0 (intervals like (π, 2π)). The absolute value
    extends the domain of the antiderivative to cover all intervals
    where cot is defined.

  Mistake 13: Confusing cot x = cos x / sin x with cot x = −cos x / sin x.
    Cot x is cos x / sin x (positive ratio). There is no minus sign in
    the definition of cot. The minus sign appears in cot's DERIVATIVE
    (−csc²x) and INTEGRAL relationships, but not in the definition itself.

  Mistake 14: Confusing cot x = 1/tan x with cot x = −1/tan x.
    Cot x is the POSITIVE reciprocal of tan. cot x · tan x = 1.
    The negative sign in cot's derivative is a consequence of the Chain
    Rule + Power Rule (and the sign of tan's derivative), not a negative
    sign in the reciprocal relationship.

  Mistake 15: Applying the Power Rule to cot u incorrectly.
    cot u is not "uⁿ" it's a trigonometric function. The Power Rule
    applies only after rewriting as (tan u)^(−1) and using the Chain Rule.

  Mistake 16: Misapplying the Pythagorean identity.
    1 + cot²x = csc²x  ✓  (the cotangent version).
    1 + tan²x = sec²x  ✓  (the tangent version).
    sin²x + cos²x = 1  ✓  (the base identity).
    Mixing them up (writing 1 + cot²x = sec²x, for example) gives wrong
    results. Each reciprocal-trig function has its own Pythagorean partner.

  Mistake 17: Forgetting cot is undefined at x = nπ.
    At every multiple of π, sin x = 0 and cot is undefined. The domain
    is x ≠ nπ. If a problem asks "evaluate cot at x = 3π," the answer is
    "undefined," not a number.

  Mistake 18: Forgetting the co-function relationship.
    cot(π/2 − x) = tan x, NOT cot x. The co-function identity relates
    cot to tan (its co-function), not to itself.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    cot x = cos x / sin x = 1 / tan x.

  DOMAIN:
    x ≠ nπ  (n any integer).  Undefined at every multiple of π.

  RANGE:
    (−∞, ∞).  All real numbers.

  PERIOD:
    π.

  SYMMETRY:
    Odd:  cot(−x) = −cot x.

  ZEROS:
    x = π/2 + nπ  (where cos x = 0).

  VERTICAL ASYMPTOTES:
    x = nπ  (where sin x = 0).

  MONOTONICITY:
    Strictly decreasing on each interval (nπ, (n+1)π).

  CONCAVITY:
    Changes sign at each zero. Concave up where cot x > 0; concave down
    where cot x < 0.

  RECIPROCAL IDENTITIES:
    cot x = 1 / tan x.
    cot x · tan x = 1.
    tan x = 1 / cot x.

  PYTHAGOREAN IDENTITY:
    1 + cot² x = csc² x.
    csc² x − cot² x = 1.
    cot² x = csc² x − 1.

  CO-FUNCTION IDENTITY:
    cot(π/2 − x) = tan x.
    tan(π/2 − x) = cot x.

  SHIFT IDENTITIES:
    cot(x + π) = cot x         (period π).
    cot(x + 2π) = cot x        (period 2π also valid).
    cot(x + π/2) = −tan x      (half-period shift).
    cot(−x) = −cot x           (odd symmetry).

  DERIVATIVE:
    d/dx (cot x) = −csc² x = −1/sin²x.
    d/dx [cot u] = −csc² u · u′.
    d²/dx² (cot x) = 2 csc²x cot x.

  INTEGRAL:
    ∫ cot x dx = ln|sin x| + C
                = −ln|csc x| + C.
    ∫ cot(ax + b) dx = (1/a) ln|sin(ax + b)| + C.
    ∫ cot u du = ln|sin u| + C.

  INTEGRAL OF cot²:
    ∫ cot² x dx = −cot x − x + C.
    ∫ cot²(ax + b) dx = −(1/a) cot(ax + b) − x + C.

  INTEGRAL OF cot³:
    ∫ cot³ x dx = −cot²x/2 − ln|sin x| + C.

  INTEGRAL OF cot · csc²:
    ∫ cot x · csc² x dx = −cot²x/2 + C.

  REDUCTION FORMULA:
    ∫ cotⁿ x dx = −cot^(n−1)x / (n−1) − ∫ cot^(n−2)x dx    for n ≥ 2.

  KEY VALUES:
    cot 0 = undefined.
    cot(π/6) = √3.
    cot(π/4) = 1.
    cot(π/3) = √3/3 = 1/√3.
    cot(π/2) = 0.
    cot(2π/3) = −√3/3.
    cot(3π/4) = −1.
    cot(5π/6) = −√3.
    cot π = undefined.
    cot(3π/2) = 0.
    cot(2π) = undefined.

  LIMITS:
    lim(x→0⁺) cot x = +∞.
    lim(x→0⁻) cot x = −∞.
    lim(x→π⁻) cot x = −∞.
    lim(x→π⁺) cot x = +∞.
    lim(x→0) x cot x = 1.

  GRAPH FEATURES:
    Vertical asymptotes at x = nπ.
    Zeros at x = π/2 + nπ.
    Each interval (nπ, (n+1)π) has a decreasing "inverted S" branch.
    Starts at +∞ on left, ends at −∞ on right.
    Period π; odd symmetry; range ℝ.

  APPLICATIONS:
    • Right-triangle ratios (adjacent/opposite).
    • "Run per rise" inverse of slope/grade.
    • Surveying: horizontal distance from height.
    • Calculus: integration of cot, cot², cot³, higher powers.
    • Reduction formulas for ∫cotⁿ x dx.
    • Trigonometric substitution in integration.
    • Physics: projectile motion, optics, mechanics.
    • Engineering: truss-force formulas, signal processing.

  CONNECTIONS:
    • Reciprocal of tangent: cot x = 1/tan x.
    • Ratio of cosine to sine: cot x = cos x / sin x.
    • Co-function of tangent: cot(π/2 − x) = tan x.
    • Pythagorean partner of csc: 1 + cot²x = csc²x.
    • Same period as tan: π.
    • Same range as tan: (−∞, ∞).
    • Opposite monotonicity to tan: decreasing vs. increasing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The cotangent function cot x = cos x / sin x = 1/tan x is the reciprocal
  of tangent. It is undefined wherever sine vanishes (x = nπ), has range
  all real numbers, has period π and odd symmetry, is strictly decreasing
  on each branch of its domain, and appears throughout calculus as the
  partner of cosecant in the Pythagorean identity with derivative
  −csc²x and integral ln|sin x| + C.

The five operational truths:

  1. Cotangent is the reciprocal of tangent.
       cot x = 1/tan x = cos x / sin x. This single definition generates
       the domain (x ≠ nπ), the range (all reals), the period (π), the
       odd symmetry, the zeros (π/2 + nπ), the asymptotes (nπ), and the
       co-function identity cot(π/2 − x) = tan x. Every property of
       cotangent is a property of tangent, viewed through the lens of
       reciprocation.

  2. The asymptotes and zeros are swapped relative to tangent.
       Tangent's zeros (x = nπ) are cotangent's asymptotes; tangent's
       asymptotes (x = π/2 + nπ) are cotangent's zeros. This swap is a
       consequence of the reciprocal relationship cot = 1/tan: a zero of
       tan is an asymptote of cot, and vice versa.

  3. The derivative has a negative sign and cot is decreasing.
       d/dx(cot x) = −csc²x < 0 on the domain. The negative sign comes
       from the reciprocal-power rule (bringing down −1 from (tan x)^(−1))
       combined with the positive derivative of tan. This is why cot is
       strictly decreasing the opposite monotonicity of tangent.

  4. The integral uses a natural u-substitution.
       ∫ cot x dx = ln|sin x| + C. The substitution u = sin x, du = cos x dx
       works because cot = cos x / sin x has the derivative of the
       denominator as its numerator the f′/f pattern that produces a
       logarithm. The absolute value is needed because sin x can be
       negative.

  5. Cotangent is a workhorse of integration.
       Beyond ∫cot x dx, cotangent appears in cot² integrals (via the
       Pythagorean identity), cotⁿ integrals (via reduction formulas),
       cot·csc² integrals (via substitution), and trigonometric
       substitution integrals (where cot θ appears in the parameterisation
       of √(a² + x²) forms). It is one of the six standard trigonometric
       functions a fundamental tool of the integration toolkit.

The connection to the rest of calculus:

  The cotangent function brings together:

    • Trigonometric definitions (as cos/sin or 1/tan).
    • Periodic behaviour (period π shared with tangent, half of sine's).
    • Reciprocal-trig identities (1 + cot²x = csc²x; cot x · tan x = 1).
    • Derivative rules (with the essential negative sign).
    • Integral techniques (ln|sin x| + C; reduction formulas for higher
      powers).
    • Trigonometric substitution (cot θ in the parameterisation of
      √(a² + x²) forms).
    • The family of reciprocal-trig functions (cot, csc, sec) each
      with its own derivative/integral, but all connected by co-function
      and Pythagorean identities.

  Beyond calculus, cotangent appears in:

    • Geometry: right-triangle ratios, "run per rise" slope, surveying.
    • Physics: projectile motion (trajectory expressed as x per y),
      optics (Brewster angle), mechanics (inclined planes).
    • Engineering: truss-force formulas, signal processing, surveying.
    • Trigonometry: identities, equation solving, unit-circle analysis.
    • Computer graphics: perspective projection (cot of half-field-of-view).

  The single most important formula:
    cot x = cos x / sin x = 1 / tan x,
    d/dx(cot x) = −csc² x,
    ∫ cot x dx = ln|sin x| + C.

  The single most important idea:
    Cotangent is the reciprocal of tangent, but its calculus is distinct:
    its derivative has a negative sign (unlike tangent's positive sec²),
    its integral is a logarithm of sine (unlike tangent's −ln|cos|), and
    its graph has asymptotes at the zeros of sine (nπ) rather than at
    π/2 + nπ. Every property follows from the reciprocal relationship
    cot x = 1/tan x = cos x / sin x including the domain (x ≠ nπ),
    the range (all reals), the period (π), the zero at π/2 + nπ, and the
    Pythagorean identity 1 + cot²x = csc²x. Mastering cotangent is
    essential for the full integration toolkit and for understanding
    the reciprocal-trigonometric family.
  `,
  examples: [
    "cot 0 is undefined (sin 0 = 0; division by zero)",
    "cot(π/6) = √3 (since cos π/6 = √3/2, sin π/6 = 1/2)",
    "cot(π/4) = 1 (since cos π/4 = sin π/4)",
    "cot(π/3) = √3/3 = 1/√3 (since cos π/3 = 1/2, sin π/3 = √3/2)",
    "cot(π/2) = 0 (since cos π/2 = 0, sin π/2 = 1)",
    "cot(2π/3) = −√3/3",
    "cot(3π/4) = −1",
    "cot(5π/6) = −√3",
    "cot(π) is undefined",
    "cot(3π/2) = 0",
    "cot(2π) is undefined",
    "cot x · tan x = 1 (reciprocal identity)",
    "cot x = cos x / sin x (ratio definition)",
    "cot x = 1 / tan x (reciprocal definition)",
    "1 + cot²x = csc²x (Pythagorean identity, cotangent version)",
    "csc²x − cot²x = 1",
    "csc²x − 1 = cot²x",
    "cot(−x) = −cot x (odd symmetry)",
    "cot(x + π) = cot x (period π)",
    "cot(x + π/2) = −tan x (quarter-period shift)",
    "cot(π/2 − x) = tan x (co-function identity)",
    "cot(2x) = (cot²x − 1)/(2 cot x) (double-angle formula)",
    "cot(A + B) = (cot A cot B − 1)/(cot A + cot B) (sum formula)",
    "Domain: x ≠ nπ; range: (−∞, ∞); period: π",
    "Vertical asymptotes at x = nπ (where sin x = 0)",
    "Zeros at x = π/2 + nπ (where cos x = 0)",
    "Strictly decreasing on each interval (nπ, (n+1)π)",
    "d/dx (cot x) = −csc²x = −1/sin²x",
    "d/dx (cot(3x)) = −3 csc²(3x) (Chain Rule)",
    "d/dx (cot(x²)) = −2x csc²(x²)",
    "d/dx (cot(sin x)) = −cos x · csc²(sin x)",
    "d/dx (e^x cot x) = e^x (cot x − csc²x) (Product Rule)",
    "d/dx (cot x / x) = −(x csc²x + cot x) / x² (Quotient Rule)",
    "d/dx (ln(cot x)) = −2/sin(2x)",
    "d/dx (ln|sin x|) = cot x (verification of the integral)",
    "d²/dx² (cot x) = 2 csc²x cot x",
    "∫ cot x dx = ln|sin x| + C",
    "∫ cot x dx = −ln|csc x| + C (equivalent form)",
    "∫ cot(3x) dx = (1/3) ln|sin(3x)| + C",
    "∫ cot(x/2) dx = 2 ln|sin(x/2)| + C",
    "∫ cot² x dx = −cot x − x + C (via csc²x − 1)",
    "∫ 3 cot² x dx = −3 cot x − 3x + C",
    "∫ cot²(2x) dx = −(1/2) cot(2x) − x + C",
    "∫ cot³ x dx = −cot²x/2 − ln|sin x| + C",
    "∫ cot⁴ x dx = cot x − cot³x/3 + x + C",
    "∫ cot x · csc²x dx = −cot²x/2 + C (u = cot x)",
    "∫ cot x · tan x dx = x + C (since cot · tan = 1)",
    "Reduction: ∫cotⁿx dx = −cot^(n−1)x/(n−1) − ∫cot^(n−2)x dx",
    "lim(x→0⁺) cot x = +∞;  lim(x→0⁻) cot x = −∞",
    "lim(x→π⁻) cot x = −∞;  lim(x→π⁺) cot x = +∞",
    "lim(x→0) x cot x = 1 (since x cos x / sin x → 1)",
    "Graph: decreasing S-shaped branches between asymptotes at x = nπ",
    "Zero at midpoint of each branch (x = π/2 + nπ)",
    "Concave up where cot > 0; concave down where cot < 0",
    "Inflection point at each zero (x = π/2 + nπ)",
    "Period of cot is π (not 2π) half of sine's period",
    "cot is odd (cot(−x) = −cot x), symmetric about origin",
    "Common error: confusing cot with tan (reciprocal, not same function)",
    "Common error: forgetting the negative sign in d/dx(cot x) = −csc²x",
    "Common error: forgetting the negative sign in ∫cot²x dx = −cot x − x + C",
    "Common error: wrong antiderivative sign ∫cot x dx = +ln|sin x| + C, not −ln|sin x|",
    "Common error: wrong period π vs 2π (cot has period π)",
    "Common error: wrong asymptote locations cot's are at nπ, not π/2 + nπ",
    "Common error: wrong zero locations cot's are at π/2 + nπ, not nπ",
    "Common error: assuming cot has restricted range (it is all reals)",
    "Common error: forgetting cot is decreasing (not increasing like tan)",
    "Common error: forgetting the absolute value in ln|sin x|",
    "Common error: confusing cot with csc (cot = cos/sin; csc = 1/sin)",
    "Common error: applying Power Rule to cot u incorrectly",
    "Common error: misapplying Pythagorean identity (1 + cot² = csc², not sec²)",
    "Common error: forgetting cot is undefined at x = nπ",
    "Procedure (derivative): identify u → compute u′ → apply −csc²u · u′",
    "Procedure (integral): cot u → ln|sin u| + C; cot²u → −cot u − u + C",
    "Procedure (higher-power cot integrals): reduction formulas for cotⁿx",
    "Procedure (graphing): asymptotes at nπ; decreasing branch with zero at π/2 + nπ",
    "Procedure (solving cot x = c): convert to tan x = 1/c, solve for x = arctan(1/c) + nπ",
  ],
};

export default topic;