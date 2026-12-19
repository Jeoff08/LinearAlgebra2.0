// filename: InverseTrigonometricFunctions.ts

const topic = {
  id: "inverse-trigonometric-functions",
  title: "Inverse Trigonometric Functions",
  summary:
    "A comprehensive guide to the six inverse trigonometric functions arcsin, arccos, arctan, arccot, arcsec, and arccsc which reverse the trigonometric functions by taking a ratio and returning an angle. Because the trigonometric functions are periodic (not one-to-one), each inverse is defined by restricting the original function to a principal domain where it is one-to-one, giving a well-defined principal range: arcsin x ∈ [−π/2, π/2] with domain [−1, 1]; arccos x ∈ [0, π] with domain [−1, 1]; arctan x ∈ (−π/2, π/2) with domain (−∞, ∞); arccot x ∈ (0, π) (under the common calculus convention) with domain (−∞, ∞); arcsec x ∈ [0, π]\\{π/2} with domain (−∞, −1] ∪ [1, ∞); arccsc x ∈ [−π/2, π/2]\\{0} with domain (−∞, −1] ∪ [1, ∞). Two critical facts: (1) the notation sin⁻¹x means INVERSE SINE (arcsin x), NOT the reciprocal 1/sin x (= csc x); (2) sin(arcsin x) = x for all x in [−1, 1], but arcsin(sin x) = x only when x is in [−π/2, π/2] outside that range, the principal-value adjustment gives a different result (e.g., arcsin(sin(5π/6)) = π/6, not 5π/6). The derivatives are algebraic: d/dx(arcsin x) = 1/√(1 − x²); d/dx(arccos x) = −1/√(1 − x²); d/dx(arctan x) = 1/(1 + x²); d/dx(arccot x) = −1/(1 + x²); d/dx(arcsec x) = 1/(|x|√(x² − 1)); d/dx(arccsc x) = −1/(|x|√(x² − 1)). The corresponding integrals reverse these formulas (∫ 1/√(1 − x²) dx = arcsin x + C, ∫ 1/(1 + x²) dx = arctan x + C, etc.). Right-triangle techniques simplify expressions like sin(arctan(x/3)) = x/√(x² + 9). Real-world applications include navigation (bearing angles from arctan), engineering (ramp angles, roof slopes), computer graphics (atan2 for object direction), and probability (Cauchy distribution CDF). This treatment develops the definitions, domains and ranges, principal values, the inverse-vs-reciprocal distinction, the composition subtleties, the derivatives and integrals, the right-triangle technique, the applications, and the fifteen common mistakes that lead to wrong answers.",
  details: `
Inverse trigonometric functions reverse the trigonometric functions: they take a ratio and return an angle. They are the mathematical tools behind "finding the angle" from known sides or ratios, and they appear throughout trigonometry, calculus, physics, engineering, navigation, and computer graphics. Because the trigonometric functions repeat their values, the inverses require carefully chosen principal ranges. Mastering the domains, ranges, principal values, and derivative/integral formulas is essential for working with these functions correctly.

The one-sentence idea:

  The six inverse trigonometric functions (arcsin, arccos, arctan,
  arccot, arcsec, arccsc) reverse the trigonometric functions by
  returning the principal angle whose trig ratio equals the given
  input, with each inverse defined on a restricted range that makes
  the original trig function one-to-one.

The one-formula summary:

  THE DEFINITIONS:

    y = arcsin x  ⇔  sin y = x,  y ∈ [−π/2, π/2],  x ∈ [−1, 1].
    y = arccos x  ⇔  cos y = x,  y ∈ [0, π],       x ∈ [−1, 1].
    y = arctan x  ⇔  tan y = x,  y ∈ (−π/2, π/2),  x ∈ ℝ.
    y = arccot x  ⇔  cot y = x,  y ∈ (0, π),       x ∈ ℝ (common convention).
    y = arcsec x  ⇔  sec y = x,  y ∈ [0, π]\\{π/2}, x ∈ (−∞,−1]∪[1,∞).
    y = arccsc x  ⇔  csc y = x,  y ∈ [−π/2, π/2]\\{0}, x ∈ (−∞,−1]∪[1,∞).

  THE DERIVATIVES:

    d/dx (arcsin x) = 1/√(1 − x²),        |x| < 1.
    d/dx (arccos x) = −1/√(1 − x²),       |x| < 1.
    d/dx (arctan x) = 1/(1 + x²),         all x.
    d/dx (arccot x) = −1/(1 + x²),        all x.
    d/dx (arcsec x) = 1/(|x|√(x² − 1)),   |x| > 1.
    d/dx (arccsc x) = −1/(|x|√(x² − 1)),  |x| > 1.

  THE INTEGRALS (REVERSE):

    ∫ 1/√(1 − x²) dx = arcsin x + C.
    ∫ 1/(1 + x²) dx  = arctan x + C.
    (and their scaled versions with a).

  THE CRITICAL NOTATION WARNING:

    sin⁻¹x = arcsin x (INVERSE sine).
    1/sin x = csc x   (RECIPROCAL sine).
    These are DIFFERENT functions.

  THE COMPOSITION SUBTLETY:

    sin(arcsin x) = x         for x ∈ [−1, 1].
    arcsin(sin x) = x         ONLY for x ∈ [−π/2, π/2].
    (outside that range, arcsin(sin x) returns the principal value).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A trigonometric function takes an angle and produces a ratio. An inverse trigonometric function reverses the process: it takes a ratio and produces the angle.

  THE DIRECTION OF THE OPERATION:

    Trigonometric:   angle  →  ratio.
    Inverse trig:    ratio  →  angle.

  THE CONCRETE EXAMPLE:

    sin(π/6) = 1/2 (forward: angle π/6 gives ratio 1/2).
    arcsin(1/2) = π/6 (backward: ratio 1/2 gives angle π/6).

  WHY INVERSES ARE NEEDED:

    In applications navigation, surveying, engineering, computer
    graphics you often know a ratio (like the slope of a ramp, or
    the ratio of vertical to horizontal motion) and need to find the
    corresponding angle. Inverse trig functions are the tools that
    convert ratios to angles.

  WHY RESTRICTIONS ARE NEEDED:

    The trigonometric functions are periodic they repeat their
    values infinitely many times. For example, sin(π/6) = sin(5π/6)
    = sin(13π/6) = ... = 1/2. So "the angle whose sine is 1/2" is not
    a single angle it is infinitely many angles.

    To define an inverse FUNCTION (which must be single-valued), we
    RESTRICT the original trig function to a principal domain on
    which it is one-to-one (strictly increasing or strictly
    decreasing). The inverse is then defined on the corresponding
    range.

  THE TWO CRITICAL FACTS:

    Fact 1 Notation: sin⁻¹x means arcsin x (the inverse), NOT
    1/sin x (which is csc x). This is a very common source of
    confusion.

    Fact 2 Composition: sin(arcsin x) = x for x in [−1, 1], but
    arcsin(sin x) = x only when x is in [−π/2, π/2]. Outside that
    range, the principal value is adjusted. For example,
    arcsin(sin(5π/6)) = arcsin(1/2) = π/6, NOT 5π/6.

  WHY THESE FACTORS MATTER:

    • In calculus, the derivatives of the inverse trig functions are
      algebraic expressions (1/√(1 − x²), 1/(1 + x²), etc.), which
      makes them useful as antiderivatives of rational and radical
      expressions.

    • In physics and engineering, the principal range ensures that
      "the angle" is a unique, meaningful value.

    • In computer graphics, functions like atan2(y, x) handle the
      principal-range ambiguity automatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. WHAT "INVERSE" MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An inverse operation reverses another operation. Inverse trigonometric functions reverse the trigonometric functions.

  THE GENERAL IDEA OF INVERSES:

    Addition reversed by subtraction:    x + 5 = 10  ⇒  x = 10 − 5.
    Multiplication reversed by division: 3x = 12  ⇒  x = 12/3.
    Square reversed by square root:      x² = 9   ⇒  x = ±3.
    Exponential reversed by logarithm:   e^x = y  ⇒  x = ln y.
    Sine reversed by inverse sine:       sin θ = 1/2  ⇒  θ = arcsin(1/2).

  THE TWO-WAY RELATIONSHIP:

    Forward:  θ → sin θ.
    Backward: ratio → arcsin(ratio).

    The forward and backward operations undo each other, subject to
    the range restrictions (see §5).

  THE SIX INVERSES:

    Trig function    Inverse function
    ───────────────┼─────────────────
    sin x          |  arcsin x  (or sin⁻¹x).
    cos x          |  arccos x  (or cos⁻¹x).
    tan x          |  arctan x  (or tan⁻¹x).
    cot x          |  arccot x  (or cot⁻¹x).
    sec x          |  arcsec x  (or sec⁻¹x).
    csc x          |  arccsc x  (or csc⁻¹x).

  THE ARCSIN NOTATION:

    The prefix "arc" means "arc length." On the unit circle, the
    angle θ corresponds to an arc of length θ (in radians). So
    "arcsin x" literally means "the arc (angle) whose sine is x."

    The alternative notation sin⁻¹x uses a superscript −1 to indicate
    "inverse function" a convention borrowed from function notation
    (f⁻¹ is the inverse of f). Unfortunately, this notation collides
    with the notation for "reciprocal" (x⁻¹ = 1/x). This collision
    causes widespread confusion.

  THE RECOMMENDATION:

    In calculus and higher mathematics, use the "arc-" notation
    (arcsin, arccos, arctan) to avoid ambiguity. The superscript-−1
    notation is common in calculators and in high-school trigonometry
    but is a frequent source of errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE IMPORTANT NOTATION WARNING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The most common error in this topic is confusing sin⁻¹x with 1/sin x.

  THE TWO COMPLETELY DIFFERENT NOTATIONS:

    sin⁻¹x  =  arcsin x  (INVERSE sine returns an angle).
    1/sin x =  csc x     (RECIPROCAL sine returns a ratio).

    These are COMPLETELY DIFFERENT functions. One returns an angle,
    the other returns a ratio (potentially unbounded).

  THE ILLUSTRATION:

    sin⁻¹(1/2) = arcsin(1/2) = π/6 ≈ 0.5236 (an ANGLE, in radians).
    1/sin(1/2) = csc(1/2) ≈ 1.041 (a RATIO, not an angle).

    The outputs are completely different in nature an angle versus
    a ratio and the two functions have completely different domains
    and ranges.

  THE NOTATIONAL CONVENTION THAT CAUSES THE CONFUSION:

    f⁻¹(x) means the inverse function of f, NOT 1/f(x).
    f(x)⁻¹ means 1/f(x), the reciprocal.

    So:
      sin⁻¹(x) means arcsin x (inverse).
      (sin x)⁻¹ means 1/sin x = csc x (reciprocal).

    The superscript −1 in sin⁻¹x is FUNCTION-INVERSE notation, not
    reciprocal notation. The parentheses matter.

  THE PHRASE TO REMEMBER:

    "Sin⁻¹ is inverse. Sin⁻¹x is NOT 1/sin x. Sin⁻¹x means arcsin x."

  THE PRACTICAL RULE:

    In a calculus context, if you see sin⁻¹x, always read it as
    arcsin x. If you need the reciprocal, write csc x or 1/sin x
    explicitly.

  THE DANGER IN CALCULATORS:

    Some calculators have a "sin⁻¹" button that returns the angle
    (arcsin). Others may use "1/sin" or "csc." Always check the
    calculator's behavior. In almost all scientific calculators,
    "sin⁻¹" means arcsin (inverse), not csc (reciprocal).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE SIX INVERSE TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are six inverse trigonometric functions, corresponding to the six basic trigonometric functions.

  THE THREE MOST COMMONLY USED:

    arcsin x inverse sine.
    arccos x inverse cosine.
    arctan x inverse tangent.

    These appear in almost every calculus textbook and in the vast
    majority of applications.

  THE THREE LESS COMMON BUT IMPORTANT:

    arccot x inverse cotangent.
    arcsec x inverse secant.
    arccsc x inverse cosecant.

    These appear in advanced trigonometry, some calculus textbooks,
    and in specialized applications.

  THE NAMES AND NOTATIONS:

    Function   arc-notation   superscript notation
    ─────────┼───────────────┼─────────────────────
    inverse sine     |  arcsin x  |  sin⁻¹x
    inverse cosine   |  arccos x  |  cos⁻¹x
    inverse tangent  |  arctan x  |  tan⁻¹x
    inverse cotangent|  arccot x  |  cot⁻¹x
    inverse secant   |  arcsec x  |  sec⁻¹x
    inverse cosecant |  arccsc x  |  csc⁻¹x

  THE DOMAINS OF THE FORWARD FUNCTIONS (WHY RESTRICTIONS ARE NEEDED):

    sin x:  domain ℝ,  range [−1, 1]  periodic, not one-to-one on ℝ.
    cos x:  domain ℝ,  range [−1, 1]  periodic, not one-to-one on ℝ.
    tan x:  domain ℝ\\{π/2 + kπ},  range ℝ periodic, not one-to-one.
    cot x:  domain ℝ\\{kπ},  range ℝ periodic, not one-to-one.
    sec x:  domain ℝ\\{π/2 + kπ},  range (−∞,−1]∪[1,∞) periodic.
    csc x:  domain ℝ\\{kπ},  range (−∞,−1]∪[1,∞) periodic.

    Each forward function must be RESTRICTED to a principal domain
    where it is one-to-one, so that its inverse can be defined.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. WHY RESTRICTIONS ARE NEEDED THE ONE-TO-ONE REQUIREMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A function has an inverse function only if it is one-to-one (each output corresponds to exactly one input). The trigonometric functions fail this requirement because they are periodic.

  THE ONE-TO-ONE REQUIREMENT:

    A function f is one-to-one if f(a) = f(b) implies a = b.

    Equivalently, the graph of f passes the horizontal line test:
    every horizontal line intersects the graph at most once.

  WHY TRIGONOMETRIC FUNCTIONS FAIL:

    Sine:  sin(π/6) = sin(5π/6) = sin(13π/6) = ... = 1/2.
           The same output 1/2 comes from infinitely many inputs.

    Cosine: cos(π/3) = cos(5π/3) = cos(7π/3) = ... = 1/2.
            Same periodicity problem.

    Tangent: tan(π/4) = tan(5π/4) = tan(9π/4) = ... = 1.
             Same periodicity problem.

    Because the trig functions repeat, "the angle whose sine is 1/2"
    is not a single angle it is an infinite family of angles.

  THE SOLUTION: RESTRICT THE DOMAIN.

    To define an inverse FUNCTION (single-valued), we restrict the
    original trig function to a PRINCIPAL DOMAIN on which it is
    one-to-one. The inverse is defined on the corresponding RANGE.

  THE PRINCIPAL RESTRICTIONS:

    Function   Restricted domain      Range
    ──────────┼───────────────────────┼──────────────
    sin x     |  [−π/2, π/2]          |  [−1, 1]
    cos x     |  [0, π]               |  [−1, 1]
    tan x     |  (−π/2, π/2)          |  ℝ
    cot x     |  (0, π)               |  ℝ
    sec x     |  [0, π]\\{π/2}         |  (−∞,−1]∪[1,∞)
    csc x     |  [−π/2, π/2]\\{0}      |  (−∞,−1]∪[1,∞)

  THE INVERSE FUNCTIONS:

    The inverse trig function is defined by swapping domain and range:
      arcsin x:  domain [−1, 1],  range [−π/2, π/2].
      arccos x:  domain [−1, 1],  range [0, π].
      arctan x:  domain ℝ,        range (−π/2, π/2).
      arccot x:  domain ℝ,        range (0, π).
      arcsec x:  domain (−∞,−1]∪[1,∞),  range [0, π]\\{π/2}.
      arccsc x:  domain (−∞,−1]∪[1,∞),  range [−π/2, π/2]\\{0}.

  WHY THE PRINCIPAL DOMAINS ARE CHOSEN THIS WAY:

    • They make each function one-to-one.
    • They include the "standard" angle (usually 0 or π/2).
    • They are as close to the origin as possible (for consistency).
    • They cover the full range of the function.

  THE CONSEQUENCE FOR EVALUATION:

    When you evaluate arcsin(1/2), the answer is π/6 (the principal
    value), NOT 5π/6, 13π/6, or any other angle whose sine is 1/2.
    The principal range ensures a unique answer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. INVERSE SINE arcsin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse sine function is the most commonly encountered inverse trig function in calculus.

  THE DEFINITION:

    y = arcsin x  ⇔  sin y = x,  with y ∈ [−π/2, π/2].

  THE DOMAIN:

    [−1, 1] (the range of sin).

  THE PRINCIPAL RANGE:

    [−π/2, π/2] (the restricted domain of sin).

  THE GRAPHICAL FEATURES:

    • Starts at (−1, −π/2).
    • Passes through (0, 0).
    • Ends at (1, π/2).
    • Increasing throughout the domain.
    • Vertical tangents at x = ±1 (the derivative 1/√(1 − x²) blows up
      at the endpoints).

  THE EXAMPLES:

    arcsin(0) = 0          (since sin 0 = 0 and 0 ∈ [−π/2, π/2]).
    arcsin(1/2) = π/6      (since sin(π/6) = 1/2).
    arcsin(√2/2) = π/4     (since sin(π/4) = √2/2).
    arcsin(√3/2) = π/3     (since sin(π/3) = √3/2).
    arcsin(1) = π/2        (since sin(π/2) = 1).
    arcsin(−1/2) = −π/6    (since sin(−π/6) = −1/2).

  THE ODD PROPERTY:

    arcsin(−x) = −arcsin x.

    arcsin is an ODD function (symmetric about the origin).

  THE DERIVATIVE:

    d/dx (arcsin x) = 1/√(1 − x²),  for |x| < 1.

  THE EXAMPLE WITH CHAIN RULE:

    d/dx(arcsin(3x)) = 1/√(1 − (3x)²) · 3 = 3/√(1 − 9x²).

  THE KEY PROPERTIES:

    • arcsin is increasing on [−1, 1].
    • arcsin is concave up on (0, 1) and concave down on (−1, 0)
      (due to the vertical tangent at both endpoints).
    • arcsin is odd: arcsin(−x) = −arcsin x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. INVERSE COSINE arccos x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse cosine function is the mirror image of the inverse sine (with a sign and range change).

  THE DEFINITION:

    y = arccos x  ⇔  cos y = x,  with y ∈ [0, π].

  THE DOMAIN:

    [−1, 1].

  THE PRINCIPAL RANGE:

    [0, π] (the restricted domain of cos).

  THE GRAPHICAL FEATURES:

    • Starts at (−1, π).
    • Passes through (0, π/2).
    • Ends at (1, 0).
    • DECREASING throughout the domain.
    • Vertical tangents at x = ±1.

  THE EXAMPLES:

    arccos(1) = 0          (since cos 0 = 1).
    arccos(√3/2) = π/6     (since cos(π/6) = √3/2).
    arccos(√2/2) = π/4     (since cos(π/4) = √2/2).
    arccos(1/2) = π/3      (since cos(π/3) = 1/2).
    arccos(0) = π/2        (since cos(π/2) = 0).
    arccos(−1) = π         (since cos π = −1).

  THE RELATIONSHIP TO ARC SINE:

    arccos x + arcsin x = π/2  for all x ∈ [−1, 1].

    This is why arccos is the mirror image of arcsin (reflected
    across the line y = π/4 and reversed in orientation).

  THE DERIVATIVE:

    d/dx (arccos x) = −1/√(1 − x²),  for |x| < 1.

    Notice the negative sign arccos is decreasing.

  THE EXAMPLE WITH CHAIN RULE:

    d/dx(arccos(2x)) = −1/√(1 − (2x)²) · 2 = −2/√(1 − 4x²).

  THE KEY PROPERTIES:

    • arccos is decreasing on [−1, 1].
    • arccos is neither even nor odd (it is the mirror of the odd
      arcsin with a shift).
    • arccos(0) = π/2 the "crossover" point.
    • arccos(−x) = π − arccos x (a useful identity).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. INVERSE TANGENT arctan x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse tangent function is the most "well-behaved" of the inverse trig functions its domain is all real numbers.

  THE DEFINITION:

    y = arctan x  ⇔  tan y = x,  with y ∈ (−π/2, π/2).

  THE DOMAIN:

    (−∞, ∞) all real numbers.

  THE PRINCIPAL RANGE:

    (−π/2, π/2).

  THE GRAPHICAL FEATURES:

    • Horizontal asymptotes at y = −π/2 (as x → −∞) and y = π/2
      (as x → ∞).
    • Passes through (0, 0).
    • Increasing throughout the domain.
    • S-shaped (inflection point at the origin).

  THE EXAMPLES:

    arctan(0) = 0          (since tan 0 = 0).
    arctan(1/√3) = π/6     (since tan(π/6) = 1/√3).
    arctan(1) = π/4        (since tan(π/4) = 1).
    arctan(√3) = π/3       (since tan(π/3) = √3).
    arctan(−1) = −π/4      (since tan(−π/4) = −1).

  THE ODD PROPERTY:

    arctan(−x) = −arctan x.

    arctan is an ODD function (symmetric about the origin).

  THE DERIVATIVE:

    d/dx (arctan x) = 1/(1 + x²),  for all x.

  THE EXAMPLE WITH CHAIN RULE:

    d/dx(arctan(5x)) = 1/(1 + (5x)²) · 5 = 5/(1 + 25x²).

  THE KEY PROPERTIES:

    • arctan is increasing on ℝ.
    • arctan is concave up on (0, ∞) and concave down on (−∞, 0),
      with an inflection point at the origin.
    • arctan is odd: arctan(−x) = −arctan x.
    • lim(x→∞) arctan x = π/2; lim(x→−∞) arctan x = −π/2.
    • The integral of arctan leads to a classic integration-by-parts
      problem: ∫ arctan x dx = x arctan x − (1/2) ln(1 + x²) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. SUMMARY OF THE THREE MAIN INVERSE FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The three most important inverse trig functions, with their domains, ranges, and derivatives.

  THE TABLE:

    Function    Domain        Range           Derivative
    ───────────┼─────────────┼───────────────┼────────────────────────
    arcsin x   |  [−1, 1]    |  [−π/2, π/2]  |  1/√(1 − x²)
    arccos x   |  [−1, 1]    |  [0, π]       |  −1/√(1 − x²)
    arctan x   |  (−∞, ∞)    |  (−π/2, π/2)  |  1/(1 + x²)

  THE MEMORY PATTERNS:

    • arcsin: domain [−1, 1], range [−π/2, π/2] a "quarter of
      the circle" centered on the origin.
    • arccos: domain [−1, 1], range [0, π] the "other quarter,"
      shifted to cover the upper half.
    • arctan: domain all reals, range (−π/2, π/2) covers the full
      real line with horizontal asymptotes.

  THE GRAPHICAL COMPARISONS:

    • arcsin and arccos both live in the "box" [−1, 1] × [0, π] or
      [−1, 1] × [−π/2, π/2].
    • arctan spreads infinitely along the x-axis but stays bounded
      in y between −π/2 and π/2.
    • arcsin and arctan are odd (increasing); arccos is not (decreasing).

  THE IMPORTANCE OF THE PRINCIPAL RANGES:

    The range of each inverse function determines the "principal
    value" the unique angle returned by the inverse. Without the
    range, the inverse would be multi-valued (infinitely many angles
    for each ratio).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. INVERSE COTANGENT arccot x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse cotangent function has a convention-dependent range that varies between textbooks and software.

  THE DEFINITION (COMMON CONVENTION):

    y = arccot x  ⇔  cot y = x,  with y ∈ (0, π).

  THE DOMAIN:

    (−∞, ∞) all real numbers.

  THE RANGE (COMMON CONVENTION):

    (0, π).

  THE GRAPHICAL FEATURES (COMMON CONVENTION):

    • Starts near (x → −∞, y → π).
    • Passes through (0, π/2).
    • Ends near (x → ∞, y → 0).
    • DECREASING throughout.

  THE DERIVATIVE (COMMON CONVENTION):

    d/dx (arccot x) = −1/(1 + x²),  for all x.

  THE IMPORTANT CAVEAT:

    The range convention for arccot varies. Some textbooks use:
      • (0, π):  the common calculus convention.
      • (−π/2, π/2]:  an alternative convention (used by some
                      software and calculators).
      • (−π/2, π/2):  another alternative.

    The derivative changes sign under the alternative convention. In
    the (0, π) convention, arccot is DECREASING with derivative
    −1/(1 + x²). In the (−π/2, π/2) convention, arccot is INCREASING
    on part of its domain, and the derivative is different.

  THE PRACTICAL RECOMMENDATION:

    Check your textbook's convention for arccot. The (0, π) convention
    is standard in most calculus textbooks (Stewart, Thomas, etc.).
    But calculators and software (like WolframAlpha) may use a
    different convention.

  THE IDENTITY:

    arccot x = π/2 − arctan x  (under the (0, π) convention).

    This identity expresses arccot in terms of arctan. Differentiating
    gives the derivative of arccot as −1/(1 + x²), confirming the
    negative sign.

  THE KEY PROPERTIES:

    • arccot is decreasing (under the (0, π) convention).
    • arccot is not odd (it does not pass through the origin it
      passes through (0, π/2)).
    • lim(x→∞) arccot x = 0; lim(x→−∞) arccot x = π (under the (0, π)
      convention).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. INVERSE SECANT arcsec x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse secant function is defined on the "outer" parts of the real line (where sec x ≥ 1 or sec x ≤ −1).

  THE DEFINITION:

    y = arcsec x  ⇔  sec y = x,  with y ∈ [0, π]\\{π/2}.

  THE DOMAIN:

    (−∞, −1] ∪ [1, ∞).

  THE PRINCIPAL RANGE:

    [0, π]\\{π/2} (the restricted domain of sec, excluding the
    vertical asymptote at π/2).

  THE GRAPHICAL FEATURES:

    • Two branches: one on (−∞, −1], one on [1, ∞).
    • On the negative branch: range is (π/2, π].
    • On the positive branch: range is [0, π/2).
    • Vertical asymptote in the graph at x = 0? No the domain
      excludes [−1, 1], so there is no vertical asymptote at x = 0;
      the domain is "split" into two disjoint intervals, and the
      graph has two separate branches.

  THE EXAMPLES:

    arcsec(1) = 0          (since sec 0 = 1 and 0 ∈ [0, π]\\{π/2}).
    arcsec(2) = π/3        (since sec(π/3) = 2).
    arcsec(√2) = π/4       (since sec(π/4) = √2).
    arcsec(2/√3) = π/6     (since sec(π/6) = 2/√3).
    arcsec(−1) = π         (since sec π = −1 and π ∈ [0, π]\\{π/2}).
    arcsec(−2) = 2π/3      (since sec(2π/3) = −2).

  THE DERIVATIVE:

    d/dx (arcsec x) = 1/(|x| √(x² − 1)),  for |x| > 1.

    The absolute value is essential without it, the derivative would
    be negative on the negative branch (since x < 0), but the actual
    derivative is positive on both branches.

  THE ALTERNATIVE NOTATION:

    Some textbooks write arcsec x with the argument in the range
    [0, π/2) ∪ (π/2, π], matching the (0, π) range with π/2 excluded.

  THE KEY PROPERTIES:

    • arcsec is increasing on [1, ∞) (from 0 to π/2) and increasing
      on (−∞, −1] (from π/2 to π wait, let me check).

    On [1, ∞): arcsec(1) = 0, arcsec(∞) = π/2. Increasing. ✓
    On (−∞, −1]: arcsec(−1) = π, arcsec(−∞) = π/2. Decreasing.
      (So arcsec is NOT increasing on the negative branch.)

    So arcsec is increasing on [1, ∞) and DECREASING on (−∞, −1].
    It has a "jump" at the gap (not defined on (−1, 1)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. INVERSE COSECANT arccsc x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse cosecant function is the mirror of arcsec.

  THE DEFINITION:

    y = arccsc x  ⇔  csc y = x,  with y ∈ [−π/2, π/2]\\{0}.

  THE DOMAIN:

    (−∞, −1] ∪ [1, ∞).

  THE PRINCIPAL RANGE:

    [−π/2, π/2]\\{0} (excluding the vertical asymptote at 0).

  THE GRAPHICAL FEATURES:

    • Two branches: on (−∞, −1] and [1, ∞).
    • On [1, ∞): range is (0, π/2].
    • On (−∞, −1]: range is [−π/2, 0).
    • Separate branches with a gap at [−1, 1].

  THE EXAMPLES:

    arccsc(1) = π/2        (since csc(π/2) = 1).
    arccsc(2) = π/6        (since csc(π/6) = 2).
    arccsc(√2) = π/4       (since csc(π/4) = √2).
    arccsc(−1) = −π/2      (since csc(−π/2) = −1).
    arccsc(−2) = −π/6      (since csc(−π/6) = −2).

  THE DERIVATIVE:

    d/dx (arccsc x) = −1/(|x| √(x² − 1)),  for |x| > 1.

    The negative sign distinguishes arccsc from arcsec.

  THE ALTERNATIVE FORM:

    arccsc x = arcsin(1/x)  for |x| ≥ 1.

    This identity relates arccsc to arcsin. It is sometimes useful
    for evaluation.

  THE KEY PROPERTIES:

    • arccsc is decreasing on [1, ∞) (from π/2 to 0) and decreasing
      on (−∞, −1] (from −π/2 to 0 wait, let me verify).

    On [1, ∞): arccsc(1) = π/2, arccsc(∞) = 0. Decreasing. ✓
    On (−∞, −1]: arccsc(−1) = −π/2, arccsc(−∞) = 0⁻ (approaches 0
      from below). Increasing (from −π/2 to 0). So arccsc is
      INCREASING on the negative branch.

    So arccsc is decreasing on [1, ∞) and INCREASING on (−∞, −1].

  THE COMPARISON WITH ARCSEC:

    arcsec is increasing on [1, ∞) and decreasing on (−∞, −1].
    arccsc is decreasing on [1, ∞) and increasing on (−∞, −1].

    They are mirror images in behavior.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. IMPORTANT INVERSE RELATIONSHIPS AND THE COMPOSITION SUBTLETY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inverse functions undo each other, but the composition order matters for the trigonometric functions because of the range restrictions.

  THE DIRECT RELATIONSHIP (INVERSE INSIDE TRIG):

    For any x in the DOMAIN of the inverse function:

      sin(arcsin x) = x         for x ∈ [−1, 1].
      cos(arccos x) = x         for x ∈ [−1, 1].
      tan(arctan x) = x         for x ∈ ℝ.
      cot(arccot x) = x         for x ∈ ℝ (under (0, π) convention).
      sec(arcsec x) = x         for |x| ≥ 1.
      csc(arccsc x) = x         for |x| ≥ 1.

    These are always true: the inverse function produces an angle,
    and the original function recovers the input.

  THE SUBTLE RELATIONSHIP (TRIG INSIDE INVERSE):

    For any x in the DOMAIN of the trig function, arcsin(sin x) does
    NOT always equal x it equals the PRINCIPAL VALUE of the angle.

      arcsin(sin x) = x    ONLY when x ∈ [−π/2, π/2].
      arcsin(sin x) ≠ x    when x is outside [−π/2, π/2].

    For example:
      arcsin(sin(5π/6)) = arcsin(1/2) = π/6, NOT 5π/6.
      arcsin(sin(π/2)) = arcsin(1) = π/2 (= x, since π/2 is in range).
      arcsin(sin(π/6)) = arcsin(1/2) = π/6 (= x, since π/6 is in range).
      arcsin(sin(3π/4)) = arcsin(√2/2) = π/4, NOT 3π/4.

    The reason: arcsin is DEFINED to return a value in [−π/2, π/2].
    When sin x is evaluated, the result is a ratio (in [−1, 1]).
    When arcsin is applied to that ratio, it returns the principal
    angle in [−π/2, π/2] which may differ from the original x.

  THE PRINCIPAL-VALUE ADJUSTMENT:

    To compute arcsin(sin x) for any x:
      Step 1: Simplify sin x (get the ratio).
      Step 2: Apply arcsin to that ratio.
      Step 3: The result is the principal angle in [−π/2, π/2].

    For example, arcsin(sin(5π/6)):
      sin(5π/6) = 1/2.
      arcsin(1/2) = π/6.
      Result: π/6. (Not 5π/6.)

  THE USEFUL IDENTITIES FOR THE ADJUSTMENT:

    arcsin(sin x) = x  if x ∈ [−π/2, π/2],
                  = π − x  if x ∈ [π/2, 3π/2],
                  = x − 2π  if x ∈ [3π/2, 5π/2],
                  (etc., periodic adjustments).

    Similarly for arccos, arctan, etc.

  THE IMPORTANT LESSON:

    sin(arcsin x) = x always (when x is in the domain), but
    arcsin(sin x) = x only under specific conditions (range of
    arcsin). This asymmetry is a frequent source of errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. EVALUATING COMMON INVERSE TRIGONOMETRIC VALUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A table of the most common inverse trig values to memorize.

  THE TABLE (RADIANS):

    Expression       Result
    ────────────────┼─────────
    arcsin(0)       |  0
    arcsin(1/2)     |  π/6
    arcsin(√2/2)    |  π/4
    arcsin(√3/2)    |  π/3
    arcsin(1)       |  π/2

    arccos(1)       |  0
    arccos(√3/2)    |  π/6
    arccos(√2/2)    |  π/4
    arccos(1/2)     |  π/3
    arccos(0)       |  π/2
    arccos(−1)      |  π

    arctan(0)       |  0
    arctan(1/√3)    |  π/6
    arctan(1)       |  π/4
    arctan(√3)      |  π/3
    arctan(∞)       |  π/2 (limit)

  THE MEMORY PATTERN:

    The values of arcsin and arccos follow the "standard angle"
    values of sine and cosine, in the principal range.

    arcsin:  value → angle in [−π/2, π/2].
    arccos:  value → angle in [0, π].
    arctan:  value → angle in (−π/2, π/2).

  THE NEGATIVE-INPUT IDENTITIES:

    arcsin(−x) = −arcsin x.
    arccos(−x) = π − arccos x.
    arctan(−x) = −arctan x.

    These allow evaluating negative inputs from positive-input values.

  THE CONCRETE EXAMPLES:

    arcsin(−1/2) = −arcsin(1/2) = −π/6.
    arccos(−1/2) = π − arccos(1/2) = π − π/3 = 2π/3.
    arctan(−1) = −arctan(1) = −π/4.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE DERIVATIVES OF ALL SIX INVERSE TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivatives of the inverse trig functions are algebraic expressions, obtained by implicit differentiation.

  THE COMPLETE TABLE:

    Function    Derivative                    Domain
    ───────────┼─────────────────────────────┼──────────────
    arcsin x   |  1/√(1 − x²)                |  |x| < 1
    arccos x   |  −1/√(1 − x²)               |  |x| < 1
    arctan x   |  1/(1 + x²)                 |  all x
    arccot x   |  −1/(1 + x²)                |  all x
    arcsec x   |  1/(|x| √(x² − 1))          |  |x| > 1
    arccsc x   |  −1/(|x| √(x² − 1))         |  |x| > 1

  THE PAIRING STRUCTURE:

    arcsin and arccos: same denominator √(1 − x²), opposite signs.
    arctan and arccot: same denominator 1 + x², opposite signs.
    arcsec and arccsc: same denominator |x|√(x² − 1), opposite signs.

    The "co-" functions have negative derivatives of the
    corresponding non-"co-" functions. This reflects the co-function
    identities (arccos x = π/2 − arcsin x, etc.).

  THE SIGN CONVENTION:

    Positive derivatives: arcsin, arctan, arcsec.
    Negative derivatives: arccos, arccot, arccsc.

    Memory: the "primary" functions (arcsin, arctan, arcsec) are
    positive; the "co-" functions (arccos, arccot, arccsc) are
    negative.

  THE CHAIN RULE VERSIONS:

    d/dx [arcsin(u)] = u' / √(1 − u²).
    d/dx [arccos(u)] = −u' / √(1 − u²).
    d/dx [arctan(u)] = u' / (1 + u²).
    d/dx [arccot(u)] = −u' / (1 + u²).
    d/dx [arcsec(u)] = u' / (|u| √(u² − 1)).
    d/dx [arccsc(u)] = −u' / (|u| √(u² − 1)).

  THE EXAMPLES:

    d/dx(arcsin(3x)) = 3/√(1 − 9x²).
    d/dx(arccos(2x)) = −2/√(1 − 4x²).
    d/dx(arctan(5x)) = 5/(1 + 25x²).
    d/dx(arcsec(x/2)) = (1/2) · [1/(|x/2| √((x/2)² − 1))] ... (careful
      with the absolute value and the chain rule).
    d/dx(arctan(x²)) = 2x/(1 + x⁴).

  THE IMPORTANCE OF THE ABSOLUTE VALUE:

    For arcsec and arccsc, the derivative has |x| in the denominator.
    Without the absolute value, the sign would be wrong on the
    negative branch of the domain (|x| > 1 includes both x > 1 and
    x < −1).

  THE DERIVATION SKETCH:

    For arcsin: let y = arcsin x. Then sin y = x. Differentiating
    implicitly: cos y · y' = 1, so y' = 1/cos y = 1/√(1 − x²)
    (positive because cos y ≥ 0 on [−π/2, π/2]).

    For arctan: let y = arctan x. Then tan y = x. Differentiating:
    sec²y · y' = 1, so y' = 1/sec²y = 1/(1 + tan²y) = 1/(1 + x²).

    For arcsec: let y = arcsec x. Then sec y = x. Differentiating:
    sec y tan y · y' = 1. Using tan²y = sec²y − 1 = x² − 1, we get
    tan y = ±√(x² − 1) (with sign depending on the branch), leading
    to the |x| in the denominator.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. INTEGRALS YIELDING INVERSE TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse trig derivatives reverse into the standard antiderivatives.

  THE THREE MOST IMPORTANT INTEGRALS:

    ∫ 1/√(1 − x²) dx = arcsin x + C.
    ∫ 1/(1 + x²) dx  = arctan x + C.
    ∫ 1/(x √(x² − 1)) dx = arcsec x + C  (for x > 1, with caveats).

  THE SCALED VERSIONS (with parameter a):

    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C,   a > 0.
    ∫ 1/(a² + x²) dx  = (1/a) arctan(x/a) + C,   a > 0.
    ∫ 1/(x √(x² − a²)) dx = (1/a) arcsec(x/a) + C,   x > a > 0.

  THE CHAIN-RULE VERSIONS:

    ∫ u'/√(a² − u²) dx = arcsin(u/a) + C.
    ∫ u'/(a² + u²) dx  = (1/a) arctan(u/a) + C.
    ∫ u'/(|u| √(u² − a²)) dx = (1/a) arcsec(|u|/a) + C.

  THE EXAMPLES:

    ∫ 5/(1 + 25x²) dx:  This matches the derivative of arctan(5x).
      Check: d/dx(arctan(5x)) = 5/(1 + 25x²).
      So ∫ 5/(1 + 25x²) dx = arctan(5x) + C.

    ∫ 1/√(9 − x²) dx = arcsin(x/3) + C.

    ∫ 2x/(1 + x⁴) dx:  Substitute u = x², du = 2x dx:
      ∫ 1/(1 + u²) du = arctan(u) + C = arctan(x²) + C.

  THE RECOGNITION PATTERNS:

    ∫ (something)/√(1 − x²) dx  →  arcsin (after substitution).
    ∫ (something)/(1 + x²) dx   →  arctan (after substitution).
    ∫ (something)/(x√(x² − 1)) dx  →  arcsec (after substitution).

  THE CONNECTION TO TRIGONOMETRIC SUBSTITUTION:

    These integrals are the "output" of trigonometric substitution.
    When you substitute x = a sin θ in an integral involving
    √(a² − x²), the result often reduces to an arcsin integral.

  THE CAUTION:

    The 1/a factor in the arctan integral is essential. For
    ∫ 1/(x² + 4) dx, the answer is (1/2) arctan(x/2) + C, NOT
    arctan(x/2) + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. THE RIGHT-TRIANGLE TECHNIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A right-triangle technique simplifies expressions involving inverse trig functions composed with other functions.

  THE PROBLEM:

    Simplify expressions like sin(arccos x), cos(arctan x), or
    tan(arcsin x) where a trig function is applied to an inverse
    trig function of a different function.

  THE PROCEDURE:

    Step 1: Let θ = (the inverse trig function). Then the
            corresponding trig ratio is known.
    Step 2: Draw a right triangle with that ratio.
    Step 3: Label the sides using the ratio.
    Step 4: Use the Pythagorean theorem to find the third side.
    Step 5: Read off the trig ratio you want.

  THE WORKED EXAMPLE: Simplify sin(arctan(x/3)).

    Step 1: Let θ = arctan(x/3). Then tan θ = x/3.
    Step 2: In a right triangle with angle θ:
              opposite = x,  adjacent = 3.
    Step 3: Hypotenuse = √(x² + 9) (Pythagorean theorem).
    Step 4: sin θ = opposite / hypotenuse = x / √(x² + 9).

    So sin(arctan(x/3)) = x/√(x² + 9).

  THE WORKED EXAMPLE: Simplify cos(arcsin x).

    Step 1: Let θ = arcsin x. Then sin θ = x.
    Step 2: In a right triangle: opposite = x, hypotenuse = 1.
    Step 3: Adjacent = √(1 − x²).
    Step 4: cos θ = adjacent / hypotenuse = √(1 − x²) / 1 = √(1 − x²).

    So cos(arcsin x) = √(1 − x²).

  THE WORKED EXAMPLE: Simplify tan(arccos(x/a)).

    Step 1: θ = arccos(x/a). Then cos θ = x/a.
    Step 2: In a right triangle: adjacent = x, hypotenuse = a.
    Step 3: Opposite = √(a² − x²).
    Step 4: tan θ = opposite / adjacent = √(a² − x²) / x.

    So tan(arccos(x/a)) = √(a² − x²) / x.

  THE IMPORTANCE:

    This technique is used extensively in:
      • Trigonometric substitution (converting back from θ to x).
      • Simplifying derivatives of inverse trig functions.
      • Solving integration problems involving inverse trig.
      • Calculus of curves parametrized with trig functions.

  THE CAVEAT:

    The sign of the "third side" depends on the quadrant of θ,
    which is determined by the principal range of the inverse trig
    function. For the three main inverse trig functions (arcsin,
    arccos, arctan), the angles are in the first or fourth quadrant
    (for arcsin/arctan) or in [0, π] (for arccos). The triangle
    technique works assuming a first-quadrant triangle, with sign
    adjustments for other quadrants.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. REAL-WORLD APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Inverse trigonometric functions are used wherever an angle must be computed from known measurements.

  NAVIGATION:

    Given horizontal displacement Δx and vertical displacement Δy,
    the bearing angle is:
      θ = arctan(Δy / Δx).

    This is used in navigation, surveying, and orienteering.

  ENGINEERING:

    • Ramps and slopes: θ = arctan(rise / run).
    • Roof angles: computed from pitch ratios.
    • Machine tool directions: computed from coordinate differences.
    • Road grades: computed from elevation change and distance.

  COMPUTER GRAPHICS AND GAMES:

    The atan2(y, x) function computes the angle from the positive
    x-axis to the point (x, y), correctly handling all four quadrants.

    For example, if one game object is at (x₁, y₁) and another is
    at (x₂, y₂), the direction angle is:
      θ = atan2(y₂ − y₁, x₂ − x₁).

    This is essential for aiming, camera orientation, and sprite
    rotation in games.

  PHYSICS:

    • Projectile motion: the launch angle for a given range is
      θ = (1/2) arcsin(gR / v²).
    • Wave phase: the phase difference between signals is computed
      using arctan.
    • Optics: the angle of refraction (Snell's law) involves arcsin.

  PROBABILITY AND STATISTICS:

    The Cauchy distribution has cumulative distribution function:
      F(x) = (1/π) arctan(x) + 1/2.

    The arctan function naturally appears in integrals of
    1/(1 + x²) (the Cauchy density).

  ASTRONOMY AND GEODESY:

    Computing angular positions of stars or geographic bearings
    requires arctan and arcsin.

  COMPUTER SCIENCE:

    Computing angles in 3D graphics, robotics (inverse kinematics),
    and machine learning (angle-based features) uses atan2 and
    inverse trig functions.

  THE COMMON THREAD:

    Whenever you know a ratio and need an angle, inverse trig
    functions are the tools. The principal range ensures a unique
    answer; the atan2 function handles quadrant ambiguity for the
    two-argument arctan.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Confusing sin⁻¹x with 1/sin x.
    The most common error. sin⁻¹x = arcsin x (inverse), NOT csc x
    (reciprocal). The superscript −1 indicates function inverse, not
    exponent. Different outputs (angle vs ratio), different domains,
    different ranges.

  MISTAKE 2: Ignoring the principal range.
    arcsin(1/2) = π/6, not 5π/6 or 13π/6. The principal range
    determines the unique answer. Similarly, arccos(1/2) = π/3, not
    5π/3 or −π/3.

  MISTAKE 3: Forgetting the Chain Rule factor.
    For y = arctan(3x), the derivative is 3/(1 + 9x²), NOT
    1/(1 + 9x²). The u' = 3 must be included.

  MISTAKE 4: Assuming arcsin(sin x) = x always.
    arcsin(sin x) = x only when x ∈ [−π/2, π/2]. Outside that range,
    the principal value adjustment gives a different result. For
    example, arcsin(sin(5π/6)) = π/6, not 5π/6.

  MISTAKE 5: Assuming sin(arcsin x) = x always.
    Actually, this IS always true for x in the domain [−1, 1]. The
    asymmetry is only in the other order (arcsin(sin x)).

  MISTAKE 6: Using arcsin for a² + x².
    arcsin is for 1/√(a² − x²) (minus inside square root). For
    a² + x² (sum), the form is arctan. The sign matters.

  MISTAKE 7: Forgetting the negative sign in arccos' derivative.
    d/dx(arccos x) = −1/√(1 − x²), NOT +1/√(1 − x²). The "co-"
    functions have negative derivatives.

  MISTAKE 8: Forgetting the absolute value in arcsec/arccsc.
    The correct formula is 1/(|x|√(x² − 1)) for arcsec, NOT
    1/(x√(x² − 1)). The |x| ensures the derivative is positive on
    both branches of the domain.

  MISTAKE 9: Forgetting the 1/a factor in the arctan integral.
    ∫ 1/(x² + 4) dx = (1/2) arctan(x/2) + C, NOT arctan(x/2) + C.

  MISTAKE 10: Evaluating inverse trig at points outside the domain.
    arcsin(2) is undefined (2 ∉ [−1, 1]). arccos(2) is undefined.
    arcsec(1/2) is undefined (1/2 ∉ (−∞, −1] ∪ [1, ∞)). Always
    check the domain.

  MISTAKE 11: Confusing the range of arccot across conventions.
    The (0, π) convention (common in calculus textbooks) gives
    d/dx(arccot x) = −1/(1 + x²). Some software uses a different
    convention with a different derivative. Check the convention.

  MISTAKE 12: Forgetting that arcsec is not increasing everywhere.
    arcsec is increasing on [1, ∞) but DECREASING on (−∞, −1].
    Treating it as monotonically increasing everywhere gives wrong
    answers.

  MISTAKE 13: Forgetting the sign when using the right-triangle
    technique.

    For sin(arccos(x)), the answer is √(1 − x²), NOT −√(1 − x²) or
    any other sign. The sign is determined by the range of the
    inverse trig function (for arccos, θ ∈ [0, π], so sin θ ≥ 0).

  MISTAKE 14: Confusing the domains of the inverse trig functions.
    arcsin and arccos have domain [−1, 1]. arctan and arccot have
    domain (−∞, ∞). arcsec and arccsc have domain
    (−∞, −1] ∪ [1, ∞). Mixing these up gives wrong answers.

  MISTAKE 15: Forgetting the constant of integration.
    Every indefinite integral needs + C. Omitting it is a common
    error.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    y = arcsin x  ⇔  sin y = x,   y ∈ [−π/2, π/2],   x ∈ [−1, 1].
    y = arccos x  ⇔  cos y = x,   y ∈ [0, π],         x ∈ [−1, 1].
    y = arctan x  ⇔  tan y = x,   y ∈ (−π/2, π/2),    x ∈ ℝ.
    y = arccot x  ⇔  cot y = x,   y ∈ (0, π),         x ∈ ℝ (common).
    y = arcsec x  ⇔  sec y = x,   y ∈ [0, π]\\{π/2},   |x| ≥ 1.
    y = arccsc x  ⇔  csc y = x,   y ∈ [−π/2, π/2]\\{0}, |x| ≥ 1.

  THE DOMAINS AND RANGES (THREE MAIN)
    arcsin:  domain [−1, 1],  range [−π/2, π/2].
    arccos:  domain [−1, 1],  range [0, π].
    arctan:  domain ℝ,        range (−π/2, π/2).

  THE DERIVATIVES
    d/dx(arcsin x) = 1/√(1 − x²).
    d/dx(arccos x) = −1/√(1 − x²).
    d/dx(arctan x) = 1/(1 + x²).
    d/dx(arccot x) = −1/(1 + x²).
    d/dx(arcsec x) = 1/(|x| √(x² − 1)).
    d/dx(arccsc x) = −1/(|x| √(x² − 1)).

  THE INTEGRALS
    ∫ 1/√(1 − x²) dx = arcsin x + C.
    ∫ 1/(1 + x²) dx = arctan x + C.
    ∫ 1/√(a² − x²) dx = arcsin(x/a) + C.
    ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C.

  THE NOTATION WARNING
    sin⁻¹x = arcsin x (INVERSE).
    1/sin x = csc x (RECIPROCAL).
    These are DIFFERENT.

  THE COMPOSITION SUBTLETY
    sin(arcsin x) = x         for x ∈ [−1, 1].
    arcsin(sin x) = x         only for x ∈ [−π/2, π/2].
    arcsin(sin(5π/6)) = π/6, not 5π/6.

  THE COMMON VALUES
    arcsin(0) = 0, arcsin(1/2) = π/6, arcsin(√2/2) = π/4,
    arcsin(√3/2) = π/3, arcsin(1) = π/2.
    arccos(1) = 0, arccos(1/2) = π/3, arccos(0) = π/2,
    arccos(−1) = π.
    arctan(0) = 0, arctan(1) = π/4, arctan(√3) = π/3.

  THE RIGHT-TRIANGLE TECHNIQUE
    To simplify sin(arctan(x/3)):
      Let θ = arctan(x/3), tan θ = x/3.
      Triangle: opposite = x, adjacent = 3, hypotenuse = √(x² + 9).
      sin θ = x/√(x² + 9).

  THE APPLICATIONS
    Navigation: bearing = arctan(Δy/Δx).
    Engineering: ramp angles, roof slopes.
    Computer graphics: atan2(y, x) for object direction.
    Probability: Cauchy distribution CDF involves arctan.
    Physics: projectile angles, wave phases.

  THE COMMON ERRORS
    Confusing sin⁻¹x with 1/sin x.
    Ignoring the principal range.
    Forgetting the Chain Rule factor u'.
    Assuming arcsin(sin x) = x always.
    Forgetting the negative sign in arccos' derivative.
    Forgetting the |x| in arcsec/arccsc derivatives.
    Forgetting the 1/a factor in arctan integrals.
    Evaluating inverse trig outside the domain.
    Confusing arccot conventions.
    Forgetting the sign in the right-triangle technique.
    Forgetting + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Inverse trigonometric functions reverse the trigonometric
  functions: they take a ratio and return the principal angle whose
  trig ratio equals that ratio. Because the trig functions are
  periodic, the inverses require restricted principal ranges. The six
  inverse trig functions (arcsin, arccos, arctan, arccot, arcsec,
  arccsc) are the mathematical tools for "finding the angle" from
  known sides or ratios, and they appear throughout calculus,
  physics, engineering, and computer graphics.

The five operational truths:

  1. The notation sin⁻¹x means arcsin x, NOT 1/sin x.
       The superscript −1 indicates function inverse, not exponent.
       sin⁻¹x returns an angle; 1/sin x = csc x returns a ratio.
       Confusing them is the most common error in the topic.

  2. The principal range determines the unique answer.
       arcsin x ∈ [−π/2, π/2], arccos x ∈ [0, π], arctan x ∈ (−π/2, π/2).
       These ranges make the inverses single-valued. Without them,
       "the angle whose sine is 1/2" would be infinitely many angles.

  3. The composition order matters.
       sin(arcsin x) = x for x in the domain, but arcsin(sin x) = x
       only when x is in [−π/2, π/2]. Outside that range, the
       principal-value adjustment applies. For example,
       arcsin(sin(5π/6)) = π/6, not 5π/6.

  4. The derivatives are algebraic.
       d/dx(arcsin x) = 1/√(1 − x²), d/dx(arctan x) = 1/(1 + x²),
       etc. The "co-" functions have negative derivatives. The
       arcsec/arccsc derivatives involve |x| in the denominator.

  5. The integrals reverse the derivative formulas.
       ∫ 1/√(1 − x²) dx = arcsin x + C, ∫ 1/(1 + x²) dx = arctan x + C.
       These integrals appear in trigonometric substitution and in
       the solution of differential equations.

The connection to the rest of calculus:

  The chain of implications is:

    Trig functions  →  Restricted domains  →  Inverse trig functions.
    Inverse trig functions  →  Derivative formulas (algebraic).
    Derivative formulas  →  Integration formulas (reverse).
    Integration formulas  →  Trigonometric substitution.
    Inverse trig functions  →  Right-triangle simplifications.
    Inverse trig functions  →  Applications (navigation, graphics,
                                physics, probability).

  The topic connects to:

    • Trigonometric functions: the inverses are defined on restricted
      domains of the forward trig functions.

    • Derivatives of inverse trig functions: the algebraic derivatives
      are obtained by implicit differentiation.

    • Integrals yielding inverse trig functions: the reverse of the
      derivative formulas; these integrals appear in trigonometric
      substitution.

    • Trigonometric substitution: converts algebraic integrals to
      inverse trig forms and back.

    • Differential equations: solutions of dy/dx = 1/(1 + x²) involve
      arctan.

    • Computer graphics: atan2(y, x) for direction angles.

    • Probability: the Cauchy distribution's CDF involves arctan.

    • Physics: projectile motion, wave phases, optics.

  The single most important formula:
    The definitions (y = arcsin x ⇔ sin y = x with y ∈ [−π/2, π/2],
    etc.), the principal ranges, and the derivative formulas
    (d/dx(arcsin x) = 1/√(1 − x²), etc.).

  The single most important discipline:
    Distinguish inverse from reciprocal. Respect the principal range.
    Check the domain. Remember the composition order. Apply the
    Chain Rule. Verify by differentiating. Every inverse trig
    problem reduces to these principles, and every common error is
    a failure to follow one of them.
  `,
  examples: [
    "sin(π/6) = 1/2 and arcsin(1/2) = π/6 forward and backward",
    "arcsin(0) = 0, arcsin(1/2) = π/6, arcsin(√2/2) = π/4, arcsin(√3/2) = π/3, arcsin(1) = π/2",
    "arccos(1) = 0, arccos(1/2) = π/3, arccos(0) = π/2, arccos(−1) = π",
    "arctan(0) = 0, arctan(1) = π/4, arctan(√3) = π/3",
    "arcsec(1) = 0, arcsec(2) = π/3, arcsec(−1) = π",
    "arccsc(1) = π/2, arccsc(2) = π/6, arccsc(−1) = −π/2",
    "sin⁻¹x = arcsin x (inverse), NOT 1/sin x = csc x (reciprocal)",
    "arcsin(sin(5π/6)) = arcsin(1/2) = π/6, NOT 5π/6 principal value adjustment",
    "sin(arcsin x) = x for x ∈ [−1, 1] always true",
    "arcsin(−x) = −arcsin x odd function",
    "arccos(−x) = π − arccos x",
    "arctan(−x) = −arctan x odd function",
    "arccos x + arcsin x = π/2 for x ∈ [−1, 1]",
    "d/dx(arcsin x) = 1/√(1 − x²), |x| < 1",
    "d/dx(arccos x) = −1/√(1 − x²), |x| < 1",
    "d/dx(arctan x) = 1/(1 + x²), all x",
    "d/dx(arccot x) = −1/(1 + x²), all x (common convention)",
    "d/dx(arcsec x) = 1/(|x|√(x² − 1)), |x| > 1",
    "d/dx(arccsc x) = −1/(|x|√(x² − 1)), |x| > 1",
    "d/dx(arcsin(3x)) = 3/√(1 − 9x²) Chain Rule",
    "d/dx(arccos(2x)) = −2/√(1 − 4x²)",
    "d/dx(arctan(5x)) = 5/(1 + 25x²)",
    "d/dx(arctan(x²)) = 2x/(1 + x⁴)",
    "∫ 1/√(1 − x²) dx = arcsin x + C",
    "∫ 1/(1 + x²) dx = arctan x + C",
    "∫ 1/√(a² − x²) dx = arcsin(x/a) + C",
    "∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C",
    "∫ 5/(1 + 25x²) dx = arctan(5x) + C",
    "∫ 2x/(1 + x⁴) dx = arctan(x²) + C (u = x²)",
    "Right triangle: sin(arctan(x/3)) = x/√(x² + 9)",
    "Right triangle: cos(arcsin x) = √(1 − x²)",
    "Right triangle: tan(arccos(x/a)) = √(a² − x²)/x",
    "Navigation: bearing angle θ = arctan(Δy/Δx)",
    "Computer graphics: atan2(y, x) for direction of an object",
    "Cauchy distribution CDF: F(x) = (1/π) arctan x + 1/2",
    "Projectile motion: launch angle θ = (1/2) arcsin(gR/v²)",
    "Common error: confusing sin⁻¹x with 1/sin x they are completely different functions",
    "Common error: ignoring the principal range arcsin(1/2) = π/6, not 5π/6 or 13π/6",
    "Common error: forgetting the Chain Rule factor u' in derivatives",
    "Common error: assuming arcsin(sin x) = x always only true for x ∈ [−π/2, π/2]",
    "Common error: using arcsin for a² + x² must use arctan (sum, no square root)",
    "Common error: forgetting the negative sign in d/dx(arccos x) = −1/√(1 − x²)",
    "Common error: forgetting the |x| in arcsec/arccsc derivatives",
    "Common error: forgetting the 1/a factor in ∫ 1/(a² + x²) dx = (1/a) arctan(x/a) + C",
    "Common error: evaluating inverse trig outside the domain arcsin(2) is undefined",
    "Common error: confusing arccot conventions (0, π) vs (−π/2, π/2)",
    "Common error: forgetting the sign in the right-triangle technique",
    "The Big Idea: inverse trig functions reverse trig functions by returning the principal angle; the notation sin⁻¹x means arcsin x (not 1/sin x); the principal ranges determine unique answers; the composition order matters; the derivatives are algebraic; the integrals reverse them; the applications span navigation, graphics, physics, and probability",
  ],
};

export default topic;