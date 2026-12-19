// filename: CosecantFunction.ts

const topic = {
  id: "cosecant-function",
  title: "Cosecant Function A Calculus Perspective",
  summary:
    "The reciprocal of sine: csc x = 1/sin x. This treatment develops the definition, the right-triangle and unit-circle interpretations, the domain (x ≠ nπ) and range ((−∞, −1] ∪ [1, ∞)), the period 2π and odd symmetry, the U-shaped branch graph with vertical asymptotes at multiples of π, the key values at π/6, π/4, π/3, π/2, the Pythagorean identity 1 + cot²x = csc²x, the derivative d/dx(csc x) = −csc x cot x and its Chain Rule version, the integral ∫ csc x dx = ln|csc x − cot x| + C (with the half-angle form ln|tan(x/2)| + C), the integral ∫ csc²x dx = −cot x + C, and the applications to integration, identities, and trigonometric substitution.",
  details: `
The cosecant function is the reciprocal of sine: csc x = 1/sin x. It is one of the six basic trigonometric functions, and it appears throughout calculus as the antiderivative of sec x (via its co-function), as the partner of cotangent in the Pythagorean identity, and as the target of trigonometric substitutions. Understanding cosecant is essential for handling integrals that involve reciprocal-trig patterns.

The one-sentence idea:

  csc x = 1/sin x the reciprocal of sine is undefined where sin x = 0,
  takes values with |csc x| ≥ 1, and has derivative −csc x cot x.

The one-formula summary:

  DEFINITION:       csc x = 1 / sin x.
  DOMAIN:           x ≠ nπ          (n any integer).
  RANGE:            (−∞, −1] ∪ [1, ∞).
  PERIOD:           2π.
  SYMMETRY:         Odd:  csc(−x) = −csc x.
  DERIVATIVE:       d/dx (csc x) = −csc x · cot x.
  CHAIN RULE:       d/dx [csc u] = −csc u · cot u · u′.
  INTEGRAL:         ∫ csc x dx = ln|csc x − cot x| + C
                                = −ln|csc x + cot x| + C
                                = ln|tan(x/2)| + C.
  INTEGRAL (csc²):  ∫ csc² x dx = −cot x + C.
  IDENTITY:         1 + cot² x = csc² x.

  RECIPROCAL RELATIONS:
    csc x = 1 / sin x.
    sin x = 1 / csc x.
    csc x · sin x = 1.

  CO-FUNCTION IDENTITY:
    csc(π/2 − x) = sec x.
    sec(π/2 − x) = csc x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DEFINITION THE RECIPROCAL OF SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosecant function is defined as the reciprocal of the sine function:

  csc x = 1 / sin x.

  RECIPROCAL MEANING:

    For every x where sin x ≠ 0, csc x is the reciprocal of sin x.
    Where sin x = 0 (i.e., x = nπ), csc x is undefined.

  WORKED EXAMPLES:

    If sin x = 1/2, then csc x = 2.
    If sin x = −1/2, then csc x = −2.
    If sin x = √2/2, then csc x = 2/√2 = √2.
    If sin x = 1, then csc x = 1.
    If sin x = −1, then csc x = −1.
    If sin x = 0, then csc x is undefined.

  THE RECIPROCAL RELATIONSHIP:

    csc x · sin x = 1     (whenever both are defined).

    This is the algebraic content of the reciprocal relationship the
    product of cosecant and sine is 1. It is the same relationship as
    sin x = 1/csc x, just written as a product.

  NOTATION:

    • csc x standard notation (from Latin *cosecant*).
    • cosec x alternate notation (used in some countries and
      in British textbooks).
    • The "co-" prefix indicates "complementary": cosecant of x is the
      secant of the complement of x. Symbolically: csc x = sec(π/2 − x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. RIGHT-TRIANGLE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, the trigonometric ratios are defined as:

  sin θ = Opposite / Hypotenuse.

Since cosecant is the reciprocal:

  csc θ = Hypotenuse / Opposite.

  COMPARISON:

    Function    Ratio
    ──────────────────────────
    sin θ       Opposite / Hypotenuse
    csc θ       Hypotenuse / Opposite

  WORKED EXAMPLE:

    Suppose a right triangle has:
      Opposite side = 3
      Hypotenuse = 5

    Then:
      sin θ = 3/5
      csc θ = 5/3.

  THE GEOMETRIC MEANING:

    The cosecant of an angle is the ratio of the hypotenuse to the side
    opposite the angle. It is the "hypotenuse-per-opposite" ratio the
    reciprocal of the "opposite-per-hypotenuse" ratio of sine.

  RANGE IMPLICATION FROM THE TRIANGLE:

    In any right triangle, the hypotenuse is always the longest side (it
    is opposite the right angle, which is the largest angle). So:

      Hypotenuse > Opposite  ⇒  csc θ = Hypotenuse/Opposite > 1

    for any positive acute angle θ (0° < θ < 90°). This geometric fact
    is why |csc θ| ≥ 1 in the range for acute angles, csc θ ≥ 1;
    for obtuse or reflex angles, csc can be negative with |csc| ≥ 1.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. UNIT-CIRCLE INTERPRETATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

On the unit circle x² + y² = 1, the point corresponding to angle θ is (cos θ, sin θ). So:

  sin θ = the vertical coordinate of the point.

Since:

  csc θ = 1 / sin θ = 1 / (vertical coordinate),

cosecant is the reciprocal of the vertical coordinate.

  BEHAVIOUR FROM THE UNIT CIRCLE:

    • At θ = π/2:  point is (0, 1), so sin θ = 1, csc θ = 1.
    • At θ = −π/2 (or 3π/2):  point is (0, −1), so sin θ = −1, csc θ = −1.
    • At θ = 0, π, 2π:  point is on the x-axis (sin θ = 0), so csc θ is
      undefined.

  ASYMPTOTIC BEHAVIOUR:

    As θ approaches 0, π, 2π, ... (any multiple of π), sin θ approaches 0.
    Therefore:

      csc θ = 1 / sin θ → ±∞.

    The sign of the infinity depends on which side of the asymptote you
    approach from:

      • From the right of x = nπ (where sin is positive for even n, negative
        for odd n):  csc → +∞ (for even n) or −∞ (for odd n).
      • From the left of x = nπ:  sign flips.

    This is why every multiple of π is a vertical asymptote of the
    cosecant graph.

  NUMERICAL ILLUSTRATION:

    sin x = 0.1  ⇒  csc x = 10.
    sin x = 0.01  ⇒  csc x = 100.
    sin x = 0.001  ⇒  csc x = 1000.
    sin x → 0⁺  ⇒  csc x → +∞.
    sin x → 0⁻  ⇒  csc x → −∞.

    As sine shrinks toward zero, cosecant blows up the vertical
    asymptotes appear at the zeros of sine.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. DOMAIN AND RANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DOMAIN:  x ≠ nπ   (n any integer).

    The domain excludes every multiple of π 0, ±π, ±2π, ±3π, ...
    because sin x = 0 at those points. There are infinitely many
    exclusions (one per multiple of π), and the domain is the union of
    open intervals:

      ..., (−2π, −π), (−π, 0), (0, π), (π, 2π), (2π, 3π), ...

    At each excluded point, cosecant has a vertical asymptote.

  RANGE:  (−∞, −1] ∪ [1, ∞).

    Since |sin x| ≤ 1 for all real x, we have:

      |csc x| = 1 / |sin x| ≥ 1  whenever sin x ≠ 0.

    The range is therefore the two intervals (−∞, −1] and [1, ∞).
    There are NO values strictly between −1 and 1:

      csc x ≠ 0     (never csc is undefined at x = nπ).
      |csc x| < 1   (never the reciprocal of |sin| ≥ 1 must have
                     magnitude ≤ 1, wait: 1/|sin| where |sin| ≤ 1 gives
                     1/|sin| ≥ 1, so |csc| ≥ 1; correct).

  WORKED EXAMPLES OF THE RANGE:

    csc x = 1     is possible (at x = π/2 + 2πn).
    csc x = 2     is possible (at x = π/6 + 2πn and x = 5π/6 + 2πn).
    csc x = 1/2   is impossible (would require sin x = 2, no real solution).

  THE DOMAIN-RANGE SUMMARY:

    | Property   | Value                                    |
    |------------|------------------------------------------|
    | Domain     | ℝ \ {nπ : n ∈ ℤ}                         |
    | Range      | (−∞, −1] ∪ [1, ∞)                        |
    | Undefined  | x = nπ  (all integer multiples of π)     |
    | Never      | 0, ±1/2, ±1/3, ... (values inside (−1,1)) |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. PERIOD AND SYMMETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PERIOD:  2π.

    Since sin(x + 2π) = sin x, we have:

      csc(x + 2π) = 1 / sin(x + 2π) = 1 / sin x = csc x.

    So cosecant repeats every 2π radians (360°).

    Note: the *smallest* positive period of cosecant is 2π. Unlike
    tangent and cotangent (which have period π), cosecant shares its
    period with sine.

  ODD SYMMETRY:

    Since sin is odd (sin(−x) = −sin x), cosecant is also odd:

      csc(−x) = 1 / sin(−x) = 1 / (−sin x) = −1 / sin x = −csc x.

    So csc(−x) = −csc x the cosecant graph is symmetric about the origin.

  GEOMETRIC CONSEQUENCE:

    The cosecant graph has point symmetry about the origin: the part
    in the first quadrant mirrors to the part in the third quadrant.
    Equivalently, the positive branch on (0, π) reflects across the x-axis
    to the negative branch on (π, 2π) but shifted by π, not by 0.

  CONNECTION TO SINE:

    csc x shares its period (2π) and parity (odd) with sine. This is
    expected the reciprocal of a periodic odd function is a periodic
    odd function (on its domain).

  RELATED SYMMETRY (co-function):

    csc(π/2 − x) = 1 / sin(π/2 − x) = 1 / cos x = sec x.

    So cosecant is the co-function of secant: shifting the argument
    by π/2 converts csc to sec. Equivalently, csc x = sec(π/2 − x).

  ANOTHER SYMMETRY (half-period shift):

    csc(x + π) = 1 / sin(x + π) = 1 / (−sin x) = −csc x.

    So shifting by π negates cosecant. This is why the graph's branches
    alternate between positive and negative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. GRAPH OF THE COSECANT FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of y = csc x is built from the graph of y = sin x by taking reciprocals.

  VERTICAL ASYMPTOTES:

    At every x = nπ, sin x = 0, so csc x is undefined. Therefore:

      Vertical asymptotes:  x = 0, ±π, ±2π, ±3π, ...

    Between any two consecutive asymptotes, cosecant forms a single
    "U"-shaped branch.

  THE BRANCHES:

    On the interval (0, π):
      sin x > 0 for all x in (0, π), so csc x > 0 an upward U-branch.
      It has a minimum value of 1 at x = π/2 (where sin x = 1).
      It approaches +∞ at both ends (as x → 0⁺ and as x → π⁻).

    On the interval (π, 2π):
      sin x < 0 for all x in (π, 2π), so csc x < 0 a downward U-branch.
      It has a maximum value of −1 at x = 3π/2 (where sin x = −1).
      It approaches −∞ at both ends (as x → π⁺ and as x → 2π⁻).

    On the interval (−π, 0):
      sin x < 0, so csc x < 0 another downward U-branch.
      Maximum of −1 at x = −π/2.

    On the interval (−2π, −π):
      sin x > 0, so csc x > 0 another upward U-branch.
      Minimum of 1 at x = −3π/2.

  THE SHAPE:

    The cosecant graph consists of disconnected U-shaped branches,
    alternating between upward-opening (positive, y ≥ 1) and
    downward-opening (negative, y ≤ −1). The branches are separated by
    the vertical asymptotes at x = nπ.

    • Each positive branch reaches its lowest point of y = 1 at the
      midpoint of the interval between asymptotes (where sin = 1).
    • Each negative branch reaches its highest point of y = −1 at the
      midpoint of the interval (where sin = −1).

    The "U" shape reflects the fact that near the endpoints (multiples of
    π), csc blows up, while at the midpoint (where sin = ±1), csc = ±1.

  INTERVAL-BY-INTERVAL PICTURE:

    (0, π):   U-shape opening upward.   Min at (π/2, 1).  Asymptotes at
              x = 0⁺, x = π⁻.
    (π, 2π):  U-shape opening downward. Max at (3π/2, −1). Asymptotes
              at x = π⁺, x = 2π⁻.
    (−π, 0):  U-shape opening downward. Max at (−π/2, −1).
    (π, 2π):  U-shape opening upward.   Min at (3π/2, 1).  (Same as (0, π)
              shifted by 2π, since period is 2π.)

  THE CONCAVITY:

    Positive branches (csc > 0) are concave up (csc'' = csc(2csc² − 1);
    since csc > 0 and 2csc² − 1 ≥ 1 > 0, csc'' > 0).
    Negative branches (csc < 0) are concave down (same formula, but
    csc < 0 makes csc'' < 0).

    The sign of the second derivative matches the sign of the function
    itself the branches "cup" in the direction of the asymptote.

  THE DERIVATIVE ZEROS:

    csc'(x) = −csc x cot x. Setting to zero:
      csc x ≠ 0 always (on domain).
      cot x = 0 ⇒ x = π/2 + nπ.

    So the "extrema" of cosecant (per branch) are at x = π/2 + nπ:
      At x = π/2 + 2πn:  sin = 1, csc = 1  a local minimum.
      At x = −π/2 + 2πn:  sin = −1, csc = −1  a local maximum.

  GRAPH COMPARISON WITH SINE:

    Sine oscillates between −1 and 1, crossing zero at x = nπ.
    Cosecant oscillates between ±1 and ±∞, with asymptotes at x = nπ.
    The two graphs share the same period (2π), the same odd symmetry, and
    the same "key points" at odd multiples of π/2 (where sin = ±1 and
    csc = ±1).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY VALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    Angle (rad)   Angle (deg)   sin θ      csc θ
    ──────────────────────────────────────────────────
    0             0°            0          undefined
    π/6           30°           1/2        2
    π/4           45°           √2/2       √2
    π/3           60°           √3/2       2√3/3  (= 2/√3)
    π/2           90°           1          1
    2π/3          120°          √3/2       2√3/3
    3π/4          135°          √2/2       √2
    5π/6          150°          1/2        2
    π             180°          0          undefined
    7π/6          210°          −1/2       −2
    5π/4          225°          −√2/2      −√2
    4π/3          240°          −√3/2      −2√3/3
    3π/2          270°          −1         −1
    5π/3          300°          −√3/2      −2√3/3
    7π/4          315°          −√2/2      −√2
    11π/6         330°          −1/2       −2
    2π            360°          0          undefined

  KEY OBSERVATIONS:

    • csc π/6 = 2 a clean integer value (because sin π/6 = 1/2).
    • csc π/4 = √2 the standard 45° value.
    • csc π/3 = 2√3/3 equivalently 2/√3, because sin π/3 = √3/2.
    • csc π/2 = 1 the minimum positive value (the "bottom" of the
      positive U-branch).
    • csc 3π/2 = −1 the maximum negative value (the "top" of the
      negative U-branch).
    • csc 0, csc π, csc 2π undefined (vertical asymptotes).

  SPECIAL VALUES OF THE RECIPROCAL:

    Since csc x = 1/sin x, csc x = c exactly when sin x = 1/c:

    If csc x = 2:  sin x = 1/2, so x = π/6 + 2πn or x = 5π/6 + 2πn.
    If csc x = √2:  sin x = 1/√2, so x = π/4 + 2πn or x = 3π/4 + 2πn.
    If csc x = 1:  sin x = 1, so x = π/2 + 2πn.
    If csc x = −1:  sin x = −1, so x = 3π/2 + 2πn.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. IDENTITIES INVOLVING COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  RECIPROCAL IDENTITIES:

    csc x = 1 / sin x.
    sin x = 1 / csc x.
    csc x · sin x = 1.

  PYTHAGOREAN IDENTITY (the cosecant version):

    1 + cot² x = csc² x.

    DERIVATION:  Start with sin²x + cos²x = 1. Divide both sides by sin²x:

      sin²x/sin²x + cos²x/sin²x = 1/sin²x
      1 + cot²x = csc²x.  ✓

    EQUIVALENT FORMS:

      csc²x − cot²x = 1.
      csc²x − 1 = cot²x.
      cot²x = csc²x − 1.

  CO-FUNCTION IDENTITY:

    csc(π/2 − x) = sec x.
    sec(π/2 − x) = csc x.

    This connects cosecant to secant the two "reciprocal" functions
    (reciprocals of sine and cosine, respectively).

  SHIFT IDENTITIES:

    csc(x + π) = −csc x.
    csc(x + 2π) = csc x.
    csc(x + π/2) = sec x.
    csc(x − π/2) = −sec x.

  ODD/EVEN:

    csc(−x) = −csc x    (odd function).

  DOUBLE-ANGLE (via sine double-angle):

    sin(2x) = 2 sin x cos x
    ⇒ csc(2x) = 1/(2 sin x cos x) = (1/2) csc x sec x.

  QUOTIENT RELATIONS:

    cot x = cos x / sin x = csc x · cos x.
    csc x / cot x = 1 / cos x = sec x.

  THE IDENTITY SET IS COMPLETE:

    Together, the reciprocal, Pythagorean, co-function, shift, and parity
    identities cover every standard simplification involving cosecant.
    They are the tools for converting cosecant expressions into sine-based
    expressions (or vice versa) during integration and differentiation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE DERIVATIVE d/dx(csc x) = −csc x · cot x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of cosecant is:

  d/dx (csc x) = −csc x · cot x.

  THE NEGATIVE SIGN IS ESSENTIAL:  It comes from the fact that cosecant
  is the reciprocal of sine (a "decreasing" relationship near sin's
  zeros) and from the negative derivative of the inner reciprocal-power
  function.

  DERIVATION (via reciprocal + Power Rule + Chain Rule):

    Write csc x = (sin x)^(−1).

    Differentiate using the Power Rule (bring down −1, subtract 1 from
    the exponent), with the Chain Rule (multiply by the derivative of
    the inner function sin x):

      d/dx [(sin x)^(−1)] = −1 · (sin x)^(−2) · cos x
                          = −cos x / sin²x.

    Rewrite using identities:

      −cos x / sin²x = −(1/sin x) · (cos x/sin x)
                     = −csc x · cot x.

    Therefore:  d/dx(csc x) = −csc x · cot x.  ✓

  THE SECOND DERIVATIVE:

    d²/dx²(csc x) = d/dx[−csc x cot x]
                  = −[csc' cot x + csc x · cot' x]
                  = −[−csc x cot x · cot x + csc x · (−csc²x)]
                  = −[−csc x cot²x − csc³x]
                  = csc x cot²x + csc³x
                  = csc x (cot²x + csc²x).

    Using cot²x = csc²x − 1:

      = csc x (2csc²x − 1).

    The sign of csc'' matches the sign of csc (since 2csc²x − 1 ≥ 1 > 0
    on the domain): positive branches are concave up, negative branches
    concave down.

  THE DERIVATIVE INTERPRETATION:

    Since csc is odd and its derivative is −csc·cot, and cot is odd, the
    product −csc·cot is even (even = odd × odd). So csc' is an even
    function consistent with the graph's symmetry about the y-axis
    being broken by the odd function's derivative being even.

    More concretely: at x = π/2, csc = 1 (minimum) and cot = 0, so
    csc' = 0. The derivative vanishes at the extrema of each branch.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE d/dx[csc u] = −csc u · cot u · u′
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of cosecant is a function u(x), the Chain Rule applies:

  d/dx [csc u(x)] = −csc(u(x)) · cot(u(x)) · u′(x).

  STRUCTURE:

    Derivative of the outer function (csc) evaluated at u, times
    derivative of the inner function u′. The result carries the negative
    sign, both cosecant and cotangent factors, and the u′ factor.

  WORKED EXAMPLES:

    d/dx [csc(3x)]:
      u = 3x, u′ = 3.
      = −csc(3x) cot(3x) · 3
      = −3 csc(3x) cot(3x).

    d/dx [csc(x²)]:
      u = x², u′ = 2x.
      = −csc(x²) cot(x²) · 2x
      = −2x csc(x²) cot(x²).

    d/dx [csc(sin x)]:
      u = sin x, u′ = cos x.
      = −csc(sin x) cot(sin x) · cos x.

    d/dx [csc(2x + 1)]:
      u = 2x + 1, u′ = 2.
      = −2 csc(2x + 1) cot(2x + 1).

    d/dx [csc(√x)]:
      u = √x, u′ = 1/(2√x).
      = −csc(√x) cot(√x) / (2√x).

    d/dx [e^x · csc x]:
      Product Rule: (e^x)′ · csc x + e^x · (csc x)′
      = e^x csc x + e^x · (−csc x cot x)
      = e^x csc x (1 − cot x).

    d/dx [csc x / x]:
      Quotient Rule: [x · (−csc x cot x) − csc x · 1] / x²
      = −csc x (x cot x + 1) / x².

    d/dx [ln(csc x)]:
      = (1/csc x) · (−csc x cot x)
      = −cot x.

      (Equivalently, ln(csc x) = −ln(sin x), whose derivative is
      −cos x / sin x = −cot x.  ✓)

    d/dx [ln(csc x − cot x)]:
      This is the antiderivative-check for ∫csc x dx:
      = (1/(csc x − cot x)) · (−csc x cot x + csc²x)
      = csc x (csc x − cot x) / (csc x − cot x)
      = csc x.  ✓

  THE PATTERN:

    Differentiating any expression containing csc(u) produces
    −csc(u) cot(u) u′ wherever csc appears. The full Product, Quotient,
    or nested Chain Rules may then apply on the outside.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INTEGRAL ∫ csc x dx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral of cosecant is:

  ∫ csc x dx = ln|csc x − cot x| + C.

  EQUIVALENT FORMS:

    ∫ csc x dx = −ln|csc x + cot x| + C.
    ∫ csc x dx = ln|tan(x/2)| + C.
    ∫ csc x dx = ln|1 − cos x| − ln|sin x| + C   (equivalent).

  These are all the same antiderivative, differing only by constants
  (since ln|tan(x/2)| = ln|sin x/(1 + cos x)| = ln|(csc x − cot x)|, etc.).

  DERIVATION THE STANDARD TECHNIQUE:

    Multiply the integrand by (csc x − cot x)/(csc x − cot x):

      ∫ csc x dx = ∫ csc x · (csc x − cot x)/(csc x − cot x) dx
                 = ∫ (csc² x − csc x cot x)/(csc x − cot x) dx.

    Let u = csc x − cot x. Then:

      du = (−csc x cot x + csc²x) dx = (csc²x − csc x cot x) dx.

    The numerator is exactly du, so the integral becomes:

      ∫ (1/u) du = ln|u| + C = ln|csc x − cot x| + C.

  VERIFICATION:

    d/dx[ln|csc x − cot x|] = (1/(csc x − cot x)) · d/dx[csc x − cot x]
    = (1/(csc x − cot x)) · (−csc x cot x + csc²x)
    = csc x (csc x − cot x)/(csc x − cot x)
    = csc x.  ✓

  THE HALF-ANGLE FORM:

    Using the identity (proved via half-angle formulas):

      csc x − cot x = tan(x/2).

    So:

      ln|csc x − cot x| = ln|tan(x/2)|.

    This gives the equivalent antiderivative:

      ∫ csc x dx = ln|tan(x/2)| + C.

    The half-angle form is often the cleanest for definite integrals.

  WORKED EXAMPLES:

    ∫ csc x dx = ln|csc x − cot x| + C.

    ∫ 5 csc x dx = 5 ln|csc x − cot x| + C.

    ∫ csc(3x) dx:
      Let u = 3x, du = 3 dx:
      = (1/3) ∫ csc u du = (1/3) ln|csc u − cot u| + C
      = (1/3) ln|csc(3x) − cot(3x)| + C.

    ∫ csc(x) cot(x) dx:
      This is −csc'(x) · csc x's derivative? No csc' = −csc cot.
      So ∫ csc x cot x dx = −∫ csc' dx = −csc x + C.
      The antiderivative of csc cot is −csc.

    ∫ csc²x dx = −cot x + C  (see §12).

    ∫ x csc x dx:
      No elementary antiderivative this requires special functions
      (the "polylogarithm" family). Such integrals arise in advanced
      applications but do not appear in elementary calculus.

  THE GENERAL FORM:

    ∫ csc(ax + b) dx = (1/a) ln|csc(ax + b) − cot(ax + b)| + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE INTEGRAL OF csc² x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Since:

  d/dx (cot x) = −csc² x,

the antiderivative is:

  ∫ csc² x dx = −cot x + C.

  THE PATTERN:

    csc² x is the derivative of −cot x. This is the "Pythagorean-partner"
    of ∫sec² x dx = tan x + C the two integrals that are immediate
    (no technique needed, just recognising the derivative).

  WORKED EXAMPLES:

    ∫ csc² x dx = −cot x + C.

    ∫ 4 csc² x dx = −4 cot x + C.

    ∫ csc²(2x) dx:
      Let u = 2x, du = 2 dx:
      = (1/2) ∫ csc² u du = −(1/2) cot u + C = −(1/2) cot(2x) + C.

    ∫ csc² x / (1 + cot x) dx:
      Let u = 1 + cot x, du = −csc² x dx:
      = −∫ (1/u) du = −ln|1 + cot x| + C.

    ∫ cot x · csc² x dx:
      Let u = cot x, du = −csc² x dx:
      = −∫ u du = −u²/2 + C = −cot²x / 2 + C.

  THE COMPARISON WITH SECANT:

    ∫ sec² x dx = tan x + C.
    ∫ csc² x dx = −cot x + C.

    The co-function relationship (csc x = sec(π/2 − x), cot x = tan(π/2 − x))
    explains the structural similarity the negative sign in the csc²
    integral is the same negative sign that appears in d/dx(cot x) = −csc² x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. INTEGRATION TECHNIQUES INVOLVING COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosecant appears in several integration contexts beyond the two "immediate" forms.

  ODD-POWER COSECANT INTEGRALS:

    ∫ csc³x dx:
      Use integration by parts (or the reduction formula):
      ∫ csc³ x dx = −(1/2) csc x cot x + (1/2) ln|csc x − cot x| + C.

    ∫ csc⁵x dx:
      Requires repeated integration by parts or a reduction formula.

  EVEN-POWER COSECANT INTEGRALS:

    ∫ csc⁴x dx:
      Use the identity csc²x = 1 + cot²x:
      csc⁴x = (csc²x)(csc²x) = (1 + cot²x)(csc²x).
      Let u = cot x, du = −csc²x dx:
      ∫ csc⁴x dx = −∫ (1 + u²) du = −u − u³/3 + C = −cot x − cot³x/3 + C.

  COSECANT-TANGENT MIXED INTEGRALS:

    ∫ csc x · cot x dx = −csc x + C.
      (Because d/dx(−csc x) = csc x cot x.)

    ∫ csc³x · cot x dx:
      Let u = csc x, du = −csc x cot x dx:
      = −∫ u² du = −u³/3 + C = −csc³x/3 + C.

    ∫ csc x · tan x dx:
      = ∫ (1/sin x)(sin x/cos x) dx = ∫ (1/cos x) dx = ∫ sec x dx
      = ln|sec x + tan x| + C.

  TRIGONOMETRIC SUBSTITUTION:

    When an integral contains √(x² − a²), substitute x = a sec θ this
    brings in sec²θ = 1 + tan²θ, and the integral may involve csc θ
    after transformation.

    When an integral contains √(a² + x²), substitute x = a tan θ this
    brings in sec²θ, and the integral may involve csc θ after transformation.

    When an integral contains √(a² − x²), substitute x = a sin θ this
    brings in cos²θ, and the integral may involve csc θ after
    transformation via co-function identities.

    The exact appearance of csc depends on the choice of substitution.

  INTEGRALS WITH csc²(u) · u′ PATTERN:

    ∫ csc²(u) · u′ dx = −cot(u) + C  (where u is the argument of csc²).

    This is the Chain Rule pattern for the csc² antiderivative.

  WALLIS / REDUCTION FORMULAS:

    For ∫ cscⁿ x dx, a reduction formula relates the integral of power n
    to the integral of power n − 2:

      ∫ cscⁿ x dx = −(csc^(n−2) x · cot x)/(n − 1) + ((n − 2)/(n − 1)) ∫ csc^(n−2) x dx.

    This allows any even power to reduce to ∫ csc²x dx = −cot x + C,
    and any odd power to reduce to ∫ csc x dx = ln|csc x − cot x| + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. APPLICATIONS OF COSECANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosecant appears in geometry, calculus, physics, and engineering.

  GEOMETRY:

    • Right-triangle ratios: csc θ = hypotenuse/opposite.
    • Relations with cotangent: csc²θ − cot²θ = 1.
    • Graphs and symmetries of trigonometric functions.
    • Triangle area formulas (via csc).

  CALCULUS:

    • Derivative and integral formulas (immediate antiderivative families).
    • Trigonometric substitution (√(x² − a²) → sec substitution brings
      csc into the resulting trigonometric integrals).
    • Integration of odd and even powers of csc.
    • Reduction formulas for ∫cscⁿx dx.
    • Limits involving csc (e.g., lim(x→0) x csc x = 1).

  PHYSICS:

    • Wave analysis: csc appears when modelling reciprocal-sine behaviour
      in periodic phenomena (e.g., certain potential wells).
    • Optics: refraction and reflection formulas with 1/sin θ.
    • Mechanics: resolving forces along inclined planes with cosecant
      denominators (e.g., 1/sin θ relations).
    • Electromagnetic theory: csc appears in solutions of certain
      boundary-value problems (cylindrical/spherical wave problems).

  ENGINEERING:

    • Signal processing: cosecant appears in filter designs and in some
      Fourier-analysis formulas.
    • Structural analysis: csc appears in truss-force formulas
      (forces along a diagonal, resolved against a vertical).
    • Computer graphics: trigonometric functions and their reciprocals
      appear in rotation matrices, projection matrices (perspective
      projection involves cot of half-field-of-view, the co-function of
      csc).

  THE "CO-" PREFIX IN COMPUTING:

    • csc (cosecant) is related to sec (secant) by the co-function
      identity csc x = sec(π/2 − x).
    • Many programming languages provide both sin, cos, tan and their
      inverses asin, acos, atan but rarely csc, sec, cot as built-in
      functions. These are computed as 1/sin, 1/cos, 1/tan.

  LIMITS INVOLVING COSECANT:

    lim(x→0) x csc x = 1  (because x csc x = x/sin x → 1).

    lim(x→0⁺) csc x = +∞.
    lim(x→0⁻) csc x = −∞.
    lim(x→π⁻) csc x = +∞  (sin → 0⁺ from the left).
    lim(x→π⁺) csc x = −∞  (sin → 0⁻ from the right).

    The vertical asymptotes at x = nπ have signs determined by the
    direction of approach.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE STEP-BY-STEP PROCEDURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Depending on the problem type:

  DIFFERENTIATION d/dx[csc u]:

    Step 1 Identify u (the argument of csc).
    Step 2 Compute u′.
    Step 3 Apply: (csc u)′ = −csc u · cot u · u′.
    Step 4 Simplify (often cot u · csc u can be rewritten, or u′ may
             combine with other factors).

  INTEGRATION ∫ csc u du:

    Step 1 If the integrand is csc u exactly: apply the standard
             antiderivative ln|csc u − cot u| + C (or ln|tan(u/2)| + C).
    Step 2 If the integrand is csc(ax + b): substitute u = ax + b,
             du = a dx, integrate (1/a) ln|csc u − cot u| + C.
    Step 3 If the integrand is cscⁿ u for n ≥ 3: use reduction formulas.
    Step 4 If the integrand is a product (e.g., csc u · cot u),
             identify the pattern and substitute.

  INTEGRATION ∫ csc² u du:

    Step 1 If the integrand is csc² u exactly: antiderivative
             −cot u + C.
    Step 2 If the argument is linear: substitute u = ax + b,
             du = a dx, integrate (1/a) · (−cot u) + C.
    Step 3 If the integrand is csc² u · u′: substitute u = argument,
             du = u′ dx, integrate −cot u + C.

  EVALUATING csc VALUES:

    Step 1 Identify the angle in radians or degrees.
    Step 2 Compute sin(angle).
    Step 3 Take the reciprocal: csc(angle) = 1/sin(angle).
    Step 4 Report be careful with signs (csc is negative in
             quadrants III and IV where sin is negative).
    Step 5 At multiples of π, csc is undefined report "undefined"
             or "vertical asymptote".

  GRAPHING y = csc x:

    Step 1 Draw the vertical asymptotes at x = nπ.
    Step 2 On each interval (nπ, (n+1)π), draw a U-shaped branch:
             • If n is even, the branch is positive (opens up, minimum 1
               at the midpoint).
             • If n is odd, the branch is negative (opens down, maximum −1
               at the midpoint).
    Step 3 Mark the extrema at x = π/2 + nπ with y = ±1.
    Step 4 Confirm period 2π and odd symmetry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Confusing csc with sin.
    csc x = 1/sin x, not sin x. csc is the reciprocal its range is
    (−∞,−1] ∪ [1,∞), not [−1,1]. If your answer is between −1 and 1,
    it's wrong for csc.

  Mistake 2: Forgetting the negative sign in the derivative.
    d/dx(csc x) = −csc x cot x. Without the minus sign, the derivative
    would be wrong. This is one of the most common errors the minus
    sign is essential.

  Mistake 3: Confusing the derivative of csc with the derivative of cot.
    d/dx(csc x) = −csc x cot x.
    d/dx(cot x) = −csc² x.
    Both have minus signs, but the factors differ. cot's derivative has
    csc², while csc's derivative has csc·cot.

  Mistake 4: Forgetting the Chain Rule factor u′.
    d/dx[csc(3x)] = −csc(3x) cot(3x) · 3, not just −csc(3x) cot(3x).

  Mistake 5: Applying the Power Rule to csc u incorrectly.
    csc u is not "uⁿ" it's a trigonometric function. The Power Rule
    applies only after rewriting as (sin u)^(−1).

  Mistake 6: Forgetting the absolute value in the integral.
    ∫ csc x dx = ln|csc x − cot x| + C. Without the absolute value, the
    logarithm is undefined when csc x − cot x < 0. The absolute value
    extends the domain of the antiderivative.

  Mistake 7: Confusing the integral of csc with the integral of sec.
    ∫ csc x dx = ln|csc x − cot x| + C.
    ∫ sec x dx = ln|sec x + tan x| + C.
    Both are ln-form, but the signs and functions differ. Note the
    "minus cot" vs "plus tan" distinction.

  Mistake 8: Forgetting the negative sign in ∫csc²x dx.
    ∫ csc² x dx = −cot x + C, not +cot x + C. The negative sign comes
    from d/dx(cot x) = −csc²x.

  Mistake 9: Writing csc 0 = 0 or csc 0 = 1.
    csc 0 is undefined, not 0 or 1. Sine is 0 at x = 0, so cosecant is
    undefined (division by zero).

  Mistake 10: Assuming csc x is defined for all real x.
    csc x is undefined at every multiple of π. The domain is x ≠ nπ.

  Mistake 11: Assuming csc x can take values between −1 and 1.
    csc x = 0, csc x = 1/2, etc., are all impossible. The range is
    (−∞, −1] ∪ [1, ∞). Any proposed value in (−1, 1) is wrong.

  Mistake 12: Confusing the Pythagorean identity.
    sin²x + cos²x = 1     (the base identity).
    1 + cot²x = csc²x     (the cosecant version).
    tan²x + 1 = sec²x     (the secant version).
    All three are the same identity rearranged but mixing them up
    (writing 1 + csc²x = cot²x, for example) gives wrong results.

  Mistake 13: Forgetting that csc is odd.
    csc(−x) = −csc x, not csc x. The graph has point symmetry about the
    origin, not reflection symmetry about the y-axis (which would be
    even symmetry).

  Mistake 14: Misidentifying the period.
    The period of csc is 2π, not π. (The period of tan and cot is π;
    the period of csc, sec, sin, and cos is 2π.) Confusing these gives
    wrong periodic analyses.

  Mistake 15: Confusing csc x with sec x.
    csc x = 1/sin x.
    sec x = 1/cos x.
    Related via csc x = sec(π/2 − x), but they are different functions.
    Their graphs, derivatives, and integrals differ.

  Mistake 16: Misapplying the half-angle form of the integral.
    ln|csc x − cot x| = ln|tan(x/2)|, and both are valid antiderivatives
    of csc x. But replacing ln|csc x − cot x| with ln|tan(x/2)| in a
    context that requires the explicit ln-form (e.g., a limit) can
    change the presentation though the value is the same.

  Mistake 17: Forgetting that csc is undefined at the very points where
    sin has its zeros.
    If a problem asks "evaluate csc at x = 5π", the answer is "undefined"
    (since 5π is a multiple of π) not "some large number". The
    vertical asymptote is genuinely a non-value.

  Mistake 18: Confusing reciprocal with inverse.
    csc x = (sin x)⁻¹ (reciprocal) this means 1/sin x.
    csc⁻¹ x = arcsin(1/x) this is the inverse function (where defined),
    which is a different thing.
    The notation "csc⁻¹" means "inverse cosecant", not "reciprocal of
    cosecant".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION:
    csc x = 1 / sin x.

  DOMAIN:
    x ≠ nπ  (n any integer).  Undefined at every multiple of π.

  RANGE:
    (−∞, −1] ∪ [1, ∞).  |csc x| ≥ 1 always.

  PERIOD:
    2π.

  SYMMETRY:
    Odd:  csc(−x) = −csc x.

  RECIPROCAL IDENTITIES:
    csc x · sin x = 1.
    sin x = 1 / csc x.

  PYTHAGOREAN IDENTITY:
    1 + cot² x = csc² x.
    csc² x − cot² x = 1.
    csc² x − 1 = cot² x.

  CO-FUNCTION IDENTITY:
    csc(π/2 − x) = sec x.
    sec(π/2 − x) = csc x.

  SHIFT IDENTITIES:
    csc(x + π) = −csc x.
    csc(x + 2π) = csc x.
    csc(x + π/2) = sec x.

  DERIVATIVE:
    d/dx (csc x) = −csc x · cot x.
    d/dx [csc u] = −csc u · cot u · u′.
    d²/dx² (csc x) = csc x (2 csc² x − 1).

  INTEGRAL:
    ∫ csc x dx = ln|csc x − cot x| + C
                = −ln|csc x + cot x| + C
                = ln|tan(x/2)| + C.
    ∫ csc u du = ln|csc u − cot u| + C.
    ∫ csc(ax + b) dx = (1/a) ln|csc(ax + b) − cot(ax + b)| + C.

  INTEGRAL OF csc²:
    ∫ csc² x dx = −cot x + C.
    ∫ csc²(ax + b) dx = −(1/a) cot(ax + b) + C.

  INTEGRAL OF csc · cot:
    ∫ csc x · cot x dx = −csc x + C.

  INTEGRAL OF csc³ x:
    ∫ csc³ x dx = −(1/2) csc x cot x + (1/2) ln|csc x − cot x| + C.

  INTEGRAL OF csc⁴ x:
    ∫ csc⁴ x dx = −cot x − cot³ x / 3 + C.

  KEY VALUES:
    csc 0 = undefined.
    csc(π/6) = 2.
    csc(π/4) = √2.
    csc(π/3) = 2√3/3 = 2/√3.
    csc(π/2) = 1.
    csc π = undefined.
    csc(3π/2) = −1.
    csc(2π) = undefined.

  LIMITS:
    lim(x→0⁺) csc x = +∞.
    lim(x→0⁻) csc x = −∞.
    lim(x→π⁻) csc x = +∞.
    lim(x→π⁺) csc x = −∞.
    lim(x→0) x csc x = 1.

  GRAPH FEATURES:
    Vertical asymptotes at x = nπ.
    U-shaped branches between asymptotes.
    Positive branches (csc ≥ 1) on intervals (2πn, (2n+1)π) where sin > 0.
    Negative branches (csc ≤ −1) on intervals ((2n+1)π, (2n+2)π) where sin < 0.
    Minima at (π/2 + 2πn, 1).
    Maxima at (3π/2 + 2πn, −1).
    Concave up on positive branches, concave down on negative branches.

  APPLICATIONS:
    • Right-triangle ratios (hypotenuse/opposite).
    • Calculus: derivative −csc·cot, integral ln|csc − cot|.
    • Trigonometric substitutions in integration.
    • Reduction formulas for ∫cscⁿ x dx.
    • Odd-power and even-power csc integral techniques.
    • Wave analysis in physics, signal processing, optics.
    • Truss-force and structural formulas.

  CONNECTIONS:
    • Reciprocal of sine (the base function).
    • Co-function of secant: csc x = sec(π/2 − x).
    • Pythagorean partner of cotangent: 1 + cot²x = csc²x.
    • Same period and parity as sine: 2π, odd.
    • Appears in every "reciprocal-trig" family: csc, sec, cot.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The cosecant function csc x = 1/sin x is the reciprocal of sine. It
  is undefined wherever sine vanishes (x = nπ), takes values with
  magnitude at least 1, has period 2π and odd symmetry, and appears
  throughout calculus as the reciprocal-trig partner of sine with
  derivative −csc x cot x and integral ln|csc x − cot x| + C.

The five operational truths:

  1. Cosecant is the reciprocal of sine.
       csc x = 1/sin x. This single definition generates the domain
       (x ≠ nπ), the range (|csc x| ≥ 1), the period (2π), the odd
       symmetry, and the co-function identity csc x = sec(π/2 − x). Every
       property of cosecant is a property of sine, viewed through the
       lens of reciprocation.

  2. The vertical asymptotes are at the zeros of sine.
       Where sin x = 0 (i.e., x = nπ), csc x is undefined. The cosecant
       graph has vertical asymptotes at every multiple of π, and the
       branches between asymptotes alternate between up (positive) and
       down (negative).

  3. The derivative has a negative sign.
       d/dx(csc x) = −csc x cot x. The negative sign is essential. It
       comes from the reciprocal-power rule (bringing down −1 from
       (sin x)⁻¹) combined with the Chain Rule factor cos x. The
       derivative formula, like all derivative formulas for reciprocal-
       trig functions, carries the negative sign.

  4. The integral uses a clever substitution.
       ∫ csc x dx = ln|csc x − cot x| + C. The integral is obtained by
       multiplying by (csc x − cot x)/(csc x − cot x) a "rationalising"
       trick that exposes the antiderivative. The half-angle form
       ln|tan(x/2)| + C is equivalent, and the two together illustrate
       that antiderivatives are unique only up to constants.

  5. Cosecant appears throughout integration.
       Beyond ∫csc x dx and ∫csc²x dx, cosecant appears in odd-power
       integrals (via reduction formulas), even-power integrals (via
       Pythagorean identity + substitution), trigonometric-substitution
       integrals (from substituting x = a sec θ or a tan θ), and
       mixed-trig integrals (csc·cot patterns). It is one of the six
       standard trigonometric functions a workhorse of integration.

The connection to the rest of calculus:

  The cosecant function brings together:

    • Trigonometric definitions (as a ratio of triangle sides or as
      a coordinate on the unit circle).
    • Periodic behaviour (period 2π, sharing sine's period).
    • Reciprocal-trig identities (csc²x − cot²x = 1, csc x = sec(π/2 − x)).
    • Derivative rules (with the essential negative sign).
    • Integral techniques (ln-form antiderivative; reduction formulas
      for higher powers).
    • Trigonometric substitution (for √(x² − a²) integrals, the "sec"
      substitution brings csc into the picture).
    • The family of reciprocal-trig functions (csc, sec, cot) each
      with its own derivative/integral, but all connected by co-function
      and Pythagorean identities.

  Beyond calculus, cosecant appears in:

    • Geometry: right-triangle ratios, laws of sines/cosines.
    • Physics: wave analysis (reciprocal-sine relations in potential
      wells and boundary-value problems).
    • Engineering: truss-force analysis, signal processing, optics.
    • Trigonometry: identities, equation solving, unit-circle analysis.
    • Fourier analysis: trigonometric basis functions including csc
      (in special contexts).

  The single most important formula:
    csc x = 1 / sin x,   d/dx(csc x) = −csc x cot x,   ∫ csc x dx = ln|csc x − cot x| + C.

  The single most important idea:
    Cosecant is the reciprocal of sine, but its calculus is distinct:
    its derivative has a negative sign (unlike sine's positive cos),
    its integral is a logarithm (unlike sine's −cos), and its graph has
    asymptotes at the zeros of sine. Every property follows from the
    reciprocal relationship csc x = 1/sin x including the range
    (|csc x| ≥ 1), the domain (x ≠ nπ), the period (2π), and the
    Pythagorean identity (1 + cot²x = csc²x). Mastering cosecant is
    essential for the full integration toolkit and for understanding
    the reciprocal-trigonometric family.
  `,
  examples: [
    "csc 0 is undefined (sin 0 = 0; division by zero)",
    "csc(π/6) = 2 (since sin π/6 = 1/2)",
    "csc(π/4) = √2 (since sin π/4 = √2/2)",
    "csc(π/3) = 2√3/3 (since sin π/3 = √3/2)",
    "csc(π/2) = 1 (since sin π/2 = 1)",
    "csc(π) is undefined",
    "csc(3π/2) = −1 (since sin 3π/2 = −1)",
    "csc x · sin x = 1 (reciprocal identity)",
    "1 + cot²x = csc²x (Pythagorean identity, csc version)",
    "csc²x − cot²x = 1",
    "csc(−x) = −csc x (odd symmetry)",
    "csc(π/2 − x) = sec x (co-function identity)",
    "csc(x + π) = −csc x (half-period shift negates)",
    "csc(x + 2π) = csc x (period 2π)",
    "Domain: x ≠ nπ; range: (−∞, −1] ∪ [1, ∞)",
    "Vertical asymptotes at x = nπ",
    "d/dx (csc x) = −csc x · cot x",
    "d/dx (csc(3x)) = −3 csc(3x) cot(3x) (Chain Rule)",
    "d/dx (csc(x²)) = −2x csc(x²) cot(x²)",
    "d/dx (csc(sin x)) = −cos x · csc(sin x) · cot(sin x)",
    "d/dx (e^x csc x) = e^x csc x (1 − cot x) (Product Rule)",
    "d/dx (csc x / x) = −csc x (x cot x + 1) / x² (Quotient Rule)",
    "d/dx (ln(csc x)) = −cot x",
    "d²/dx² (csc x) = csc x (2csc²x − 1)",
    "∫ csc x dx = ln|csc x − cot x| + C",
    "∫ csc x dx = −ln|csc x + cot x| + C (equivalent)",
    "∫ csc x dx = ln|tan(x/2)| + C (half-angle form)",
    "∫ csc(3x) dx = (1/3) ln|csc(3x) − cot(3x)| + C",
    "∫ csc² x dx = −cot x + C",
    "∫ 4 csc² x dx = −4 cot x + C",
    "∫ csc²(2x) dx = −(1/2) cot(2x) + C",
    "∫ csc x · cot x dx = −csc x + C",
    "∫ csc³ x dx = −(1/2) csc x cot x + (1/2) ln|csc x − cot x| + C",
    "∫ csc⁴ x dx = −cot x − cot³x/3 + C",
    "∫ csc²x / (1 + cot x) dx = −ln|1 + cot x| + C",
    "∫ cot x · csc²x dx = −cot²x/2 + C",
    "lim(x→0⁺) csc x = +∞;  lim(x→0⁻) csc x = −∞",
    "lim(x→π⁻) csc x = +∞;  lim(x→π⁺) csc x = −∞",
    "lim(x→0) x csc x = 1 (since x/sin x → 1)",
    "Graph: U-shaped branches between asymptotes at x = nπ",
    "Positive branches on (2πn, (2n+1)π); negative on ((2n+1)π, (2n+2)π)",
    "Minima of csc x at (π/2 + 2πn, 1); maxima at (3π/2 + 2πn, −1)",
    "Common error: confusing csc with sin (reciprocal, not the same function)",
    "Common error: forgetting the negative sign in d/dx(csc x) = −csc x cot x",
    "Common error: forgetting the absolute value in ∫csc x dx = ln|csc x − cot x| + C",
    "Common error: forgetting the negative sign in ∫csc²x dx = −cot x + C",
    "Common error: writing csc 0 = 0 or csc 0 = 1 (it is undefined)",
    "Common error: assuming csc x can be between −1 and 1 (range is |csc x| ≥ 1)",
    "Common error: confusing csc with sec (csc x = 1/sin x; sec x = 1/cos x)",
    "Common error: confusing reciprocal with inverse (csc vs. csc⁻¹ = arccsc)",
    "Common error: forgetting the Chain Rule factor u′ in d/dx(csc u)",
    "Common error: assuming period π (csc has period 2π, not π)",
    "Procedure (derivative): identify u → u′ → apply −csc u cot u · u′",
    "Procedure (integral): csc u → ln|csc u − cot u| + C; csc²u → −cot u + C",
    "Procedure (higher-power csc integrals): reduction formulas for cscⁿx",
    "Procedure (graphing): asymptotes at nπ; U-shaped branches alternating up/down",
  ],
};

export default topic;