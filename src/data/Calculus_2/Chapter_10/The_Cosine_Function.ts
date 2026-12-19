// filename: TheCosineFunction.ts

const topic = {
  id: "the-cosine-function",
  title: "The Cosine Function",
  summary:
    "A fundamental trigonometric function that produces a smooth, repeating wave of period 2π with amplitude 1 and range [−1, 1]. In a right triangle, cos θ = adjacent/hypotenuse (CAH); on the unit circle, cos θ is the horizontal coordinate of the point (cos θ, sin θ). The basic cosine graph y = cos x starts at its maximum (0, 1), descends through the five key points (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1), and repeats every 2π. Cosine is an even function (cos(−x) = cos x, symmetric about the y-axis), unlike sine (which is odd). Its zeros occur at x = π/2 + nπ; its maxima at x = 2πn (value 1); its minima at x = π + 2πn (value −1). In calculus, the cosine function is central: its derivative is d/dx(cos x) = −sin x (with the essential negative sign), its integral is ∫ cos x dx = sin x + C, and it is the source of the secant, tangent, and cotangent functions (via reciprocal and ratio relationships). The general form y = A cos(B(x − C)) + D incorporates four transformations: amplitude |A| (with reflection if A < 0), period 2π/|B|, horizontal phase shift C (right if C > 0), and vertical shift D (midline y = D, range [D − |A|, D + |A|]). Cosine is related to sine by cos x = sin(x + π/2) (cosine is sine shifted left by π/2) and sin x = cos(x − π/2). Cosine models periodic phenomena throughout physics and engineering: circular motion (horizontal position), waves, sound, alternating current, and simple harmonic motion. This treatment develops the definition, right-triangle and unit-circle interpretations, the graph with key points, domain, range, amplitude, period, extrema, zeros, symmetry, the sine-cosine relationship, the derivative and integral, the Chain Rule, the general transformed form, the comparison with sine, the applications across physics/engineering/computer graphics, and the fifteen common mistakes that produce wrong answers.",
  details: `
The cosine function is one of the two fundamental sinusoidal functions (the other being sine). Like sine, it produces a smooth, repeating wave; unlike sine, it starts at its maximum value and is symmetric about the y-axis. In a right triangle, cosine is the ratio of adjacent side to hypotenuse (CAH). On the unit circle, cosine is the horizontal coordinate of the point at angle x. In calculus, its derivative is −sin x and its integral is sin x + C. Cosine models periodic phenomena throughout physics, engineering, and applied mathematics.

The one-sentence idea:

  The cosine function y = cos x is a smooth, repeating wave with
  domain (−∞, ∞), range [−1, 1], amplitude 1, and period 2π; it
  starts at (0, 1), is even (symmetric about the y-axis), has
  derivative −sin x, integral sin x + C, and is the horizontal
  component of circular motion.

The one-formula summary:

  THE DEFINITION:

    Right triangle:  cos θ = adjacent / hypotenuse.
    Unit circle:     cos x = horizontal coordinate of the point at
                     angle x on x² + y² = 1.
    Series:          cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + ...

  THE BASIC GRAPH:

    y = cos x:  starts at (0, 1), descends through (π/2, 0), reaches
    (π, −1), rises through (3π/2, 0), returns to (2π, 1), repeats.

  THE PROPERTIES:

    Domain:   (−∞, ∞).
    Range:    [−1, 1].
    Amplitude: 1.
    Period:   2π.
    Midline:  y = 0.
    Zeros:    x = π/2 + nπ.
    Maxima:   x = 2πn (value 1).
    Minima:   x = π + 2πn (value −1).
    Symmetry: even (cos(−x) = cos x, y-axis symmetry).

  THE DERIVATIVE AND INTEGRAL:

    d/dx (cos x) = −sin x.
    ∫ cos x dx  = sin x + C.

  THE CHAIN RULE VERSION:

    d/dx [cos(u)] = −sin(u) · u'.

  THE GENERAL FORM:

    y = A cos(B(x − C)) + D.
      Amplitude:  |A|.
      Period:     2π/|B|.
      Phase shift: C  (right if C > 0).
      Midline:    y = D.
      Range:      [D − |A|, D + |A|].

  THE SINE-COSINE RELATIONSHIPS:

    cos x = sin(x + π/2)  (cosine is sine shifted left by π/2).
    sin x = cos(x − π/2)  (sine is cosine shifted right by π/2).
    cos²x + sin²x = 1.

  THE PYTHAGOREAN IDENTITIES (WITH COSINE):

    sin²x + cos²x = 1.
    sec x = 1/cos x.
    tan x = sin x / cos x.
    1 + tan²x = sec²x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosine function is one of the two most important trigonometric functions. It produces a smooth, repeating wave and serves as the horizontal component of circular motion and the real part of complex exponentials.

  THE DEFINITION IN WORDS:

    Cosine takes an angle (in radians) and returns a number between
    −1 and 1 specifically, the horizontal coordinate of the point
    at that angle on the unit circle.

  WHY TWO DEFINITIONS:

    • Right-triangle definition: cos θ = adjacent / hypotenuse.
      Useful for geometry, trigonometry, and applied problems.

    • Unit-circle definition: cos θ = horizontal coordinate of (cos θ,
      sin θ) on the unit circle.
      Useful for calculus, extending the domain to all real numbers.

  WHY COSINE MATTERS:

    • Right triangle: the cosine ratio is the basis of the SOH-CAH-TOA
      mnemonic (CAH = cos = adjacent/hypotenuse).

    • Unit circle: cosine gives the horizontal coordinate of a point
      moving on the unit circle the mathematical model of circular
      motion and simple harmonic motion.

    • Calculus: d/dx(cos x) = −sin x and ∫ cos x dx = sin x + C are
      two of the most fundamental results in calculus.

    • Waves: cosine is the real part of a complex exponential (e^(ix)
      = cos x + i sin x), so every wave can be expressed as a sum of
      cosines (Fourier series).

    • Physics: simple harmonic motion, AC circuits, waves, and
      oscillations all use cosine as the horizontal component.

  THE KEY DISTINCTIONS FROM SINE:

    • Sine starts at (0, 0) and rises; cosine starts at (0, 1) and
      falls.
    • Sine is odd (sin(−x) = −sin x); cosine is even (cos(−x) = cos x).
    • Sine has its first maximum at π/2; cosine has its first maximum
      at 0.
    • Sine is the vertical component of circular motion; cosine is
      the horizontal component.
    • cos x = sin(x + π/2) and sin x = cos(x − π/2) the two are
      horizontal shifts of each other by π/2.

  THE CENTRAL DISCIPLINE:

    When working with cos x:
      • Use CAH (adjacent/hypotenuse) for right triangles.
      • Use the horizontal coordinate on the unit circle.
      • Use the five key points for graphing.
      • Use d/dx(cos x) = −sin x for differentiation.
      • Use ∫ cos x dx = sin x + C for integration.
      • Use the general form y = A cos(B(x − C)) + D for transformations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE RIGHT-TRIANGLE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In a right triangle, cosine is the ratio of the adjacent side to the hypotenuse.

  THE DEFINITION:

    cos θ = adjacent side / hypotenuse.

  THE SOH-CAH-TOA MNEMONIC:

    SOH:  sin θ = opposite / hypotenuse.
    CAH:  cos θ = adjacent / hypotenuse.
    TOA:  tan θ = opposite / adjacent.

    The mnemonics "SOH-CAH-TOA" are one of the most famous in
    mathematics every trigonometry student learns them.

  THE SIX TRIGONOMETRIC RATIOS:

    sin θ = opposite / hypotenuse.
    cos θ = adjacent / hypotenuse.
    tan θ = opposite / adjacent.
    csc θ = hypotenuse / opposite   (= 1/sin θ).
    sec θ = hypotenuse / adjacent   (= 1/cos θ).
    cot θ = adjacent / opposite     (= 1/tan θ).

  THE WORKED EXAMPLE:

    A right triangle has:
      adjacent side = 4,
      hypotenuse = 5.

    Then:
      cos θ = 4/5 = 0.8.

  THE GEOMETRIC INTERPRETATION:

    The cosine represents how "long" the adjacent side is relative to
    the hypotenuse. A cosine close to 1 means the angle is small (the
    adjacent side is nearly as long as the hypotenuse). A cosine close
    to 0 means the angle is nearly 90° (the adjacent side is tiny
    compared to the hypotenuse).

  THE ANGLES AND COSINE VALUES:

    The cosine values of the most common right-triangle angles:
      cos 0° = 1  (degenerate: adjacent = hypotenuse).
      cos 30° = √3/2 ≈ 0.866.
      cos 45° = √2/2 ≈ 0.707.
      cos 60° = 1/2 = 0.5.
      cos 90° = 0  (degenerate: adjacent = 0).

  THE APPLICATION:

    Given a right triangle with hypotenuse c and angle θ:
      adjacent = c · cos θ.

    So cosine converts hypotenuse to adjacent useful in surveying,
    navigation, physics problems with vectors, and structural
    analysis.

  THE COMMON ERROR:

    Using opposite instead of adjacent (that gives sine, not cosine).
    The CAH mnemonic (Cos = Adjacent / Hypotenuse) is the safeguard.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE UNIT-CIRCLE DEFINITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

On the unit circle, cosine is the horizontal coordinate of the point at angle x.

  THE UNIT CIRCLE:

    The unit circle is the circle of radius 1 centered at the origin,
    with equation x² + y² = 1.

  THE PARAMETRIZATION:

    For an angle θ (measured counterclockwise from the positive
    x-axis), the point on the unit circle is:

      (cos θ, sin θ).

    So:
      cos θ = x-coordinate (horizontal position).
      sin θ = y-coordinate (vertical position).

  THE EXTENDED DEFINITION:

    The unit-circle definition extends cosine to all real angles
    (not just acute angles of a right triangle):
      • Quadrant I (0 to π/2): cos > 0.
      • Quadrant II (π/2 to π): cos < 0.
      • Quadrant III (π to 3π/2): cos < 0.
      • Quadrant IV (3π/2 to 2π): cos > 0.

  THE REPEATING MOTION:

    As a point moves around the unit circle at constant speed, its
    horizontal coordinate traces the cosine function:
      1 → 0 → −1 → 0 → 1  (as the angle goes 0 → π/2 → π → 3π/2 → 2π).

    This horizontal oscillation is the source of the cosine wave.

  THE PERIOD:

    Completing one full revolution (angle 2π) returns to the starting
    point. So cos(x + 2π) = cos x the cosine function is periodic
    with period 2π.

  THE SYMMETRY:

    The unit circle is symmetric about the y-axis. If (cos x, sin x)
    is on the circle, then (−cos x, sin x) is also on the circle at
    angle (π − x)... and reflecting across the y-axis corresponds to
    changing x to −x: (−cos x, sin x) = (cos(−x), sin(−x)) requires
    cos(−x) = cos x (even) and sin(−x) = −sin x (odd).

    So the unit-circle parametrization makes the evenness of cosine
    visually obvious.

  THE PYTHAGOREAN IDENTITY:

    Since (cos x)² + (sin x)² = 1 (the circle equation):
      cos²x + sin²x = 1.

    This is the fundamental Pythagorean identity.

  THE CONNECTION TO COMPLEX NUMBERS:

    On the unit circle, the point (cos x, sin x) can be written as
    the complex number cos x + i sin x = e^(ix) (Euler's formula).

    Cosine is the REAL PART of e^(ix):
      cos x = Re(e^(ix)) = (e^(ix) + e^(−ix))/2.

    This representation is the basis of Fourier analysis and complex
    trigonometry.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE BASIC GRAPH OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of y = cos x is a smooth, repeating wave that starts at its maximum.

  THE FIVE KEY POINTS (ONE CYCLE):

    x = 0:      cos 0    = 1    (starting at maximum).
    x = π/2:    cos(π/2) = 0    (crossing midline).
    x = π:      cos π    = −1   (minimum).
    x = 3π/2:   cos(3π/2)= 0    (crossing midline).
    x = 2π:     cos(2π)  = 1    (returning to maximum).

  THE MOVEMENT:

    1 → 0 → −1 → 0 → 1.

  THE SHAPE:

    The graph starts at (0, 1), descends through (π/2, 0), reaches
    the valley at (π, −1), rises through (3π/2, 0), and returns to
    the peak at (2π, 1). It then repeats identically.

  THE FIVE KEY POINTS IN COORDINATE FORM:

    (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1).

  THE CONTRAST WITH SINE:

    Sine starts at (0, 0) and rises:
      (0, 0), (π/2, 1), (π, 0), (3π/2, −1), (2π, 0).

    Cosine starts at (0, 1) and falls:
      (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1).

    So sine's pattern is 0 → 1 → 0 → −1 → 0; cosine's pattern is
    1 → 0 → −1 → 0 → 1. The two are horizontal shifts of each other
    by π/2 (see §10).

  THE STEP-BY-STEP SKETCHING:

    Step 1: Plot (0, 1).
    Step 2: Plot (π/2, 0).
    Step 3: Plot (π, −1).
    Step 4: Plot (3π/2, 0).
    Step 5: Plot (2π, 1).
    Step 6: Draw a smooth wave through these points.
    Step 7: Repeat the pattern for additional cycles.

  THE PROPERTIES VISIBLE ON THE GRAPH:

    • Maximum at x = 0, 2π, 4π, ... (value 1).
    • Minimum at x = π, 3π, 5π, ... (value −1).
    • Zeros at x = π/2, 3π/2, 5π/2, ... (crossing the x-axis).
    • Symmetric about the y-axis (even function).
    • Repeats every 2π.

  THE GRAPHICAL INTERPRETATION:

    The cosine graph is the projection of circular motion onto the
    horizontal axis. If a point moves uniformly around the unit
    circle, its horizontal position traces exactly y = cos x.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE DOMAIN, RANGE, AMPLITUDE, AND PERIOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The four fundamental properties of y = cos x are determined by the definition and the unit circle.

  THE DOMAIN:

    Domain = (−∞, ∞).

    Cosine is defined for every real number. You can evaluate cos x
    for any x: positive, negative, small, or large.

  THE RANGE:

    Range = [−1, 1].

    Since cosine is a horizontal coordinate on the unit circle, its
    value is bounded by the circle's radius:
      −1 ≤ cos x ≤ 1.

    Cosine can take any value in [−1, 1], but nothing outside.

  THE AMPLITUDE:

    Amplitude = 1.

    The amplitude is the distance from the midline (y = 0) to the
    maximum (or minimum). For y = cos x:
      Amplitude = (maximum − minimum)/2 = (1 − (−1))/2 = 1.

    Equivalently: |A| in the general form y = A cos(B(x − C)) + D
    with A = 1 gives amplitude 1.

  THE PERIOD:

    Period = 2π.

    The cosine function repeats every 2π units:
      cos(x + 2π) = cos x.

    This is the period of the unit-circle parameterization: one full
    revolution of 2π radians returns to the starting point.

  THE FUNDAMENTAL RELATIONS:

    cos(x + 2π) = cos x  (periodicity).
    −1 ≤ cos x ≤ 1       (range).
    Amplitude = 1         (for y = cos x).

  THE STANDARD FORM COMPARISON:

    For the general form y = A cos(B(x − C)) + D:
      Domain:   (−∞, ∞).
      Range:    [D − |A|, D + |A|].
      Amplitude: |A|.
      Period:   2π/|B|.

  THE QUICK REFERENCE:

    Property    Value
    ────────────┼──────────
    Domain      (−∞, ∞)
    Range       [−1, 1]
    Amplitude   1
    Period      2π
    Midline     y = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE EXTREMA AND ZEROS OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The maxima, minima, and zeros of cosine occur at specific, periodic values of x.

  THE MAXIMA:

    cos x = 1  when  x = 2πn  for all integers n.

    So the maxima are at:
      ..., −4π, −2π, 0, 2π, 4π, ...

    At these points, the cosine graph touches its upper bound y = 1.

  THE MINIMA:

    cos x = −1  when  x = π + 2πn  for all integers n.

    So the minima are at:
      ..., −3π, −π, π, 3π, 5π, ...

    At these points, the cosine graph touches its lower bound y = −1.

  THE ZEROS:

    cos x = 0  when  x = π/2 + nπ  for all integers n.

    So the zeros are at:
      ..., −3π/2, −π/2, π/2, 3π/2, 5π/2, ...

    At these points, the cosine graph crosses the x-axis.

  THE PATTERN:

    The three sets of points maxima, minima, zeros are evenly
    spaced:
      Maxima: x = 2πn (every 2π).
      Minima: x = π + 2πn (every 2π, offset by π from maxima).
      Zeros:  x = π/2 + nπ (every π, offset by π/2 from both).

  THE ILLUSTRATION:

    Within one cycle [0, 2π]:
      x = 0:      maximum (value 1).
      x = π/2:    zero (crossing downward).
      x = π:      minimum (value −1).
      x = 3π/2:   zero (crossing upward).
      x = 2π:     maximum (value 1).

  THE GENERAL FORMULA IN UNIFIED FORM:

    For y = A cos(B(x − C)) + D with A > 0:
      Maxima:    B(x − C) = 2πn  ⇒  x = C + 2πn/B.
      Minima:    B(x − C) = π + 2πn  ⇒  x = C + (π + 2πn)/B.
      Zeros:     B(x − C) = π/2 + nπ  ⇒  x = C + (π/2 + nπ)/B.

  THE APPLICATIONS:

    • Finding the amplitude of an oscillation: read the maximum value.
    • Finding the period: measure the distance between consecutive
      maxima.
    • Finding the phase shift: read the x-value of the first maximum.
    • Finding the zeros: solve cos(...) = 0 in the given model.

  THE COMMON ERROR:

    Forgetting that the minima are at π + 2πn (not at π/2 + nπ, which
    is the zeros). The three sets maxima, minima, zeros are
    distinct and evenly spaced.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE SYMMETRY OF COSINE THE EVEN FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosine is an even function symmetric about the y-axis.

  THE EVEN PROPERTY:

    cos(−x) = cos x  for all x.

  THE DERIVATION:

    On the unit circle, the point at angle x is (cos x, sin x).
    The point at angle −x is (cos(−x), sin(−x)).

    The geometric interpretation: the point at −x is the reflection of
    the point at x across the x-axis (not the y-axis). So cos(−x) =
    cos x (the horizontal coordinate is unchanged), and sin(−x) = −sin x
    (the vertical coordinate flips sign).

    So cos(−x) = cos x cosine is even.

  THE GRAPHICAL CONSEQUENCE:

    The cosine graph is symmetric about the y-axis. The right half
    (x ≥ 0) is the mirror image of the left half (x ≤ 0).

  THE CONCRETE EXAMPLES:

    cos(−π/3) = cos(π/3) = 1/2.
    cos(−π/4) = cos(π/4) = √2/2.
    cos(−π/2) = cos(π/2) = 0.
    cos(−π) = cos π = −1.

  THE COMPARISON WITH SINE:

    Sine is ODD (sin(−x) = −sin x, symmetric about the origin).
    Cosine is EVEN (cos(−x) = cos x, symmetric about the y-axis).

    This distinction is fundamental:
      • Odd functions: odd input gives negative of output.
      • Even functions: odd input gives same output.

  THE CONSEQUENCES FOR CALCULUS:

    • The derivative of an even function is odd: d/dx(cos x) = −sin x
      is odd. ✓
    • The integral of an even function (over a symmetric interval) is
      twice the integral over the positive half:
        ∫₋ₐᵃ cos x dx = 2 ∫₀ᵃ cos x dx.
    • The integral of an even function (over a full period) may or may
      not be zero, but the integral of an odd function over a symmetric
      interval is always zero.

  THE FOURIER SERIES:

    Cosine is the basis of the Fourier cosine series the
    representation of even functions as sums of cosines. Similarly,
    sine is the basis of the Fourier sine series for odd functions.

  THE COMMON ERROR:

    Confusing cosine (even) with sine (odd). Assuming cos(−x) = −cos x
    (which would be odd) is wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE RELATIONSHIP BETWEEN SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sine and cosine are horizontal shifts of each other the two most closely related trigonometric functions.

  THE IDENTITIES:

    cos x = sin(x + π/2)  (cosine is sine shifted LEFT by π/2).
    sin x = cos(x − π/2)  (sine is cosine shifted RIGHT by π/2).

  THE VISUAL CHECK:

    • Sine's first maximum is at x = π/2. Shifting the sine graph
      left by π/2 moves the maximum to x = 0 matching cosine's
      first maximum.

    • Cosine's first maximum is at x = 0. Shifting the cosine graph
      right by π/2 moves the maximum to x = π/2 matching sine's
      first maximum.

  THE DERIVATION:

    Consider the sine function shifted left by π/2:
      sin(x + π/2) = sin x cos(π/2) + cos x sin(π/2)     (angle addition)
                   = sin x · 0 + cos x · 1
                   = cos x.

    So cos x = sin(x + π/2).

  THE COMMON PROPERTIES:

    • Same amplitude (1 for y = sin x and y = cos x).
    • Same period (2π).
    • Same range ([−1, 1]).
    • Same wave shape (the two curves are literally the same wave,
      just shifted).

  THE DIFFERENCES:

    • Starting point: sine at (0, 0), cosine at (0, 1).
    • Symmetry: sine odd (origin), cosine even (y-axis).
    • First maximum: sine at π/2, cosine at 0.
    • First minimum: sine at 3π/2, cosine at π.
    • Zeros: sine at nπ, cosine at π/2 + nπ.

  THE COMPLEMENTARY ANGLE IDENTITIES:

    cos x = sin(π/2 − x)     (co-function identity).
    sin x = cos(π/2 − x)     (co-function identity).

    These are different from the shift identities above. The
    complementary angle identities involve the reflection x → π/2 − x
    (not a shift).

  THE PHASE SHIFT CONNECTION:

    In the general form y = A cos(B(x − C)) + D, the phase shift C
    measures the horizontal displacement from x = 0. For a wave that
    is "cosine-based," the first peak occurs at x = C. For a
    sine-based wave with the same shape, the phase shift differs
    by π/(2B) (accounting for the π/2 horizontal shift between sine
    and cosine).

  THE APPLICATION:

    When modeling physical oscillations (waves, SHM, AC circuits),
    either sine or cosine can be used they differ only in phase.
    Physicists often choose cosine because its first peak is at
    t = 0 (convenient for "start at maximum displacement"), while
    sine is often chosen for "start at zero displacement."

  THE COMMON ERROR:

    Confusing the shift identities (cos x = sin(x + π/2)) with the
    co-function identities (cos x = sin(π/2 − x)). The shift shifts
    the graph horizontally; the co-function reflects and shifts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. THE DERIVATIVE OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of cosine is negative sine.

  THE FORMULA:

    d/dx (cos x) = −sin x.

  THE NEGATIVE SIGN:

    This is the single most important detail. The derivative of
    cosine is NEGATIVE sine, not sine.

  THE DERIVATION (USING THE CO-FUNCTION):

    Since cos x = sin(π/2 − x), differentiate both sides using the
    Chain Rule (with u = π/2 − x, u' = −1):

    d/dx(cos x) = d/dx[sin(π/2 − x)]
                = cos(π/2 − x) · (−1)
                = −sin x.

    (The last step uses cos(π/2 − x) = sin x.)

  THE DERIVATION (USING THE LIMIT DEFINITION):

    f'(x) = lim(h→0) [cos(x+h) − cos x]/h
          = lim(h→0) [cos x cos h − sin x sin h − cos x]/h
          = cos x · lim(h→0) (cos h − 1)/h − sin x · lim(h→0) sin h/h
          = cos x · 0 − sin x · 1
          = −sin x.

  THE GEOMETRIC INTERPRETATION:

    • At x = 0: cos 0 = 1 (peak). The slope should be 0 (flat tangent).
      −sin 0 = 0. ✓

    • At x = π/2: cos(π/2) = 0 (crossing downward). The slope should
      be negative (decreasing). −sin(π/2) = −1 < 0. ✓

    • At x = π: cos π = −1 (valley). The slope should be 0.
      −sin π = 0. ✓

    • At x = 3π/2: cos(3π/2) = 0 (crossing upward). The slope should
      be positive (increasing). −sin(3π/2) = −(−1) = 1 > 0. ✓

  THE SECOND DERIVATIVE:

    d²/dx²(cos x) = d/dx(−sin x) = −cos x.

    So the second derivative of cosine is negative cosine itself:
      (cos x)'' = −cos x.

    This is the defining equation of simple harmonic motion: y'' = −y.

  THE HIGHER-ORDER CYCLE:

    The derivatives of cosine repeat every four steps:
      cos x → −sin x → −cos x → sin x → cos x → ...

    The 100th derivative of cos x is cos x (since 100 = 4 · 25);
    the 99th derivative is sin x (since 99 = 4 · 24 + 3).

  THE INTEGRAL CONNECTION:

    The reverse of the derivative is:
      ∫ −sin x dx = cos x + C.

    Equivalently, the integral of sine is negative cosine:
      ∫ sin x dx = −cos x + C.

  THE COMMON ERROR:

    Forgetting the negative sign: d/dx(cos x) = sin x is WRONG.
    The correct formula is d/dx(cos x) = −sin x. Verify by
    differentiating: the derivative of cosine at x = 0 should be 0,
    and at x = π/2 should be negative.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE CHAIN RULE WITH COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of cosine is a function of x, the Chain Rule introduces a factor of u'.

  THE CHAIN RULE VERSION:

    d/dx [cos(u)] = −sin(u) · u'.

  THE PROCEDURE:

    Step 1: Identify the inner function u(x).
    Step 2: Differentiate cos(u) with respect to u: −sin(u).
    Step 3: Multiply by u'.

  THE WORKED EXAMPLES:

    Example 1: y = cos(3x).

      u = 3x, u' = 3.
      y' = −sin(3x) · 3 = −3 sin(3x).

    Example 2: y = cos(x²).

      u = x², u' = 2x.
      y' = −sin(x²) · 2x = −2x sin(x²).

    Example 3: y = cos(2x + 1).

      u = 2x + 1, u' = 2.
      y' = −2 sin(2x + 1).

    Example 4: y = cos(√x).

      u = √x = x^(1/2), u' = 1/(2√x).
      y' = −sin(√x) · 1/(2√x) = −sin(√x)/(2√x).

    Example 5: y = cos(e^x).

      u = e^x, u' = e^x.
      y' = −e^x sin(e^x).

    Example 6: y = cos(cos x).

      u = cos x, u' = −sin x.
      y' = −sin(cos x) · (−sin x) = sin x · sin(cos x).

      (Note the double negative: −sin(cos x) · (−sin x) = +sin x ·
      sin(cos x).)

  THE COMMON ERROR:

    Forgetting the u' factor. For y = cos(3x), the derivative is
    −3 sin(3x), NOT −sin(3x).

  THE EXTENDED EXAMPLE (PRODUCT RULE):

    y = x · cos x.

    By the Product Rule:
      y' = 1 · cos x + x · (−sin x)
         = cos x − x sin x.

  THE EXTENDED EXAMPLE (QUOTIENT RULE):

    y = cos x / x.

    By the Quotient Rule:
      y' = [−sin x · x − cos x · 1] / x²
         = −(x sin x + cos x) / x².

  THE EXTENDED EXAMPLE (NESTED CHAIN RULE):

    y = cos(sin(x²)).

    Apply the Chain Rule twice:
      Outer: d/du[cos(u)] = −sin(u), with u = sin(x²).
      Inner: d/dx[sin(x²)] = cos(x²) · 2x.
      Result: y' = −sin(sin(x²)) · 2x cos(x²)
                 = −2x cos(x²) sin(sin(x²)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. THE INTEGRAL OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The antiderivative of cosine is sine.

  THE FORMULA:

    ∫ cos x dx = sin x + C.

  THE DERIVATION:

    Since d/dx(sin x) = cos x, the antiderivative of cos x is sin x.

  THE EQUIVALENT FORMS:

    ∫ cos x dx = sin x + C.
    ∫ cos(ax) dx = (1/a) sin(ax) + C.
    ∫ cos(u) du = sin(u) + C (Chain Rule form).

  THE EXAMPLES:

    ∫ 4 cos x dx = 4 sin x + C.
    ∫ cos(3x) dx = (1/3) sin(3x) + C.
    ∫ cos(x²) · 2x dx = sin(x²) + C (u-substitution u = x²).
    ∫ cos(5x + 2) dx = (1/5) sin(5x + 2) + C.

  THE DEFINITE INTEGRAL:

    ∫₀^(π/2) cos x dx = [sin x]₀^(π/2) = sin(π/2) − sin 0 = 1 − 0 = 1.

    ∫₀^(2π) cos x dx = [sin x]₀^(2π) = sin(2π) − sin 0 = 0 − 0 = 0.

    Over a full period, the integral of cosine is 0 (the positive and
    negative lobes cancel).

  THE SECOND INTEGRAL:

    ∫∫ cos x dx dx = ∫ (sin x + C₁) dx = −cos x + C₁x + C₂.

  THE HIGHER-ORDER INTEGRALS:

    The integrals of cosine repeat every four steps (just like the
    derivatives):
      ∫ cos x dx = sin x + C.
      ∫∫ cos x dx dx = −cos x + C.
      ∫∫∫ cos x dx dx dx = −sin x + C.
      ∫∫∫∫ cos x dx dx dx dx = cos x + C.

  THE COMPARISON WITH THE SINE INTEGRAL:

    ∫ sin x dx = −cos x + C (negative cosine).
    ∫ cos x dx = sin x + C (positive sine).

    The two integrals are mirror images the negative sign appears
    on the sine integral because d/dx(cos x) = −sin x.

  THE APPLICATION:

    When integrating oscillatory functions, the antiderivatives
    alternate between sine and cosine. This is why sinusoidal
    integrals in physics (work, energy, etc.) often produce
    oscillating expressions.

  THE COMMON ERROR:

    Forgetting the constant of integration. Every indefinite integral
    needs + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. THE GENERAL COSINE FUNCTION TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form y = A cos(B(x − C)) + D incorporates four transformations.

  THE GENERAL FORM:

    y = A cos(B(x − C)) + D.

  THE FOUR PARAMETERS:

    A:  Amplitude = |A|.  Negative A reflects the graph across the
        midline.
    B:  Period = 2π/|B|.  Larger |B| compresses the graph horizontally;
        smaller |B| stretches it.
    C:  Horizontal shift (phase shift). Shift RIGHT by C if C > 0;
        LEFT by |C| if C < 0.
    D:  Vertical shift (midline). The midline becomes y = D.

  THE RANGE:

    [D − |A|, D + |A|].

  THE MAXIMUM AND MINIMUM VALUES:

    Maximum: D + |A|.
    Minimum: D − |A|.

  THE FIVE KEY POINTS OF ONE CYCLE (for A > 0):

    Starting at x = C (the phase shift):
      (C, D + A)              maximum.
      (C + P/4, D)            midline (descending).
      (C + P/2, D − A)        minimum.
      (C + 3P/4, D)           midline (rising).
      (C + P, D + A)          back to maximum.

    where P = 2π/|B| is the period.

  THE WORKED EXAMPLE: y = 2 cos(3(x − π/4)) + 1.

    A = 2, B = 3, C = π/4, D = 1.

    Amplitude:       |2| = 2.
    Period:          2π/3.
    Phase shift:     π/4 to the RIGHT.
    Vertical shift:  1 unit UPWARD.
    Midline:         y = 1.
    Maximum:         1 + 2 = 3.
    Minimum:         1 − 2 = −1.
    Range:           [−1, 3].

  THE FIVE KEY POINTS:

    Start (C, D + A):           (π/4, 3).
    Quarter-period (C + P/4, D): (π/4 + π/6, 1) = (5π/12, 1).
    Half-period (C + P/2, D−A):  (π/4 + π/3, −1) = (7π/12, −1).
    Three-quarter (C+3P/4, D):   (π/4 + π/2, 1) = (3π/4, 1).
    Full period (C + P, D + A):  (π/4 + 2π/3, 3) = (11π/12, 3).

  THE REFLECTION CASE (A < 0):

    For y = −2 cos x: the amplitude is still 2, but the graph is
    reflected across the midline. The first extreme is a MINIMUM
    (at x = 0, y = −2) instead of a maximum.

  THE ANTI-PERIODICITY:

    For y = A cos(B(x − C)) + D, the function satisfies:
      y(x + π/|B|) = 2D − y(x).

    Meaning: after half a period, the graph flips vertically about
    the midline. This is a consequence of cos(x + π) = −cos x.

  THE COMMON ERROR:

    Forgetting the 1/|B| factor in the period. For y = cos(3x), the
    period is 2π/3, not 2π · 3 = 6π. The 3 divides the period, not
    multiplies it.

  THE COMMON ERROR (SECOND FORM):

    Misreading the phase shift. For y = cos(2x − π/3), the phase shift
    is π/6 (not π/3), because the form must be written as
    cos(2(x − π/6)). Always factor out B from the argument.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. THE COMPARISON WITH SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosine and sine share the same wave shape but differ in starting position and symmetry.

  THE COMPARISON TABLE:

    Property          y = sin x            y = cos x
    ──────────────────┼─────────────────────┼─────────────────────────
    Definition        sin x               cos x
    Domain            (−∞, ∞)             (−∞, ∞)
    Range             [−1, 1]             [−1, 1]
    Amplitude         1                   1
    Period            2π                  2π
    Midline           y = 0               y = 0
    Starting point    (0, 0)              (0, 1)
    Initial slope     +1 (rising)         0 (flat at peak)
    First maximum     π/2                 0
    First minimum     3π/2                π
    Zeros             nπ                  π/2 + nπ
    Symmetry          Odd (origin)        Even (y-axis)
    Derivative        cos x               −sin x
    Integral          −cos x + C          sin x + C

  THE KEY DISTINCTIONS:

    • Starting point: sine at (0, 0), cosine at (0, 1).
    • Symmetry: sine odd, cosine even.
    • First maximum: sine at π/2, cosine at 0.
    • First minimum: sine at 3π/2, cosine at π.

  THE COMMON PROPERTIES:

    • Same amplitude (1 for the basic forms).
    • Same period (2π).
    • Same range ([−1, 1]).
    • Same domain (all real numbers).
    • Same wave shape (same sinusoidal curve, horizontally shifted).

  THE HORIZONTAL SHIFT RELATIONSHIP:

    cos x = sin(x + π/2).
    sin x = cos(x − π/2).

    So cosine is a sine wave shifted LEFT by π/2; sine is a cosine
    wave shifted RIGHT by π/2.

  THE COMPLEMENTARY ANGLE IDENTITIES:

    cos x = sin(π/2 − x).
    sin x = cos(π/2 − x).

    These are the co-function identities (reflection about x = π/4).

  THE PHASE CONNECTION IN PHYSICS:

    A wave written as y = A cos(ωt + φ) can be rewritten as
    y = A sin(ωt + φ') with φ' = φ + π/2. Both forms describe the
    same physical oscillation, differing only in phase convention.

  THE FOURIER CONNECTION:

    Every periodic signal can be decomposed into a sum of sines and
    cosines:
      f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)].

    The sine and cosine functions are the fundamental building blocks
    of periodic analysis.

  THE COMMON ERROR:

    Confusing sin(x + π/2) with sin(x) + π/2. The π/2 must be INSIDE
    the sine function (as an argument), not added to the output.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. THE APPLICATIONS OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosine function models periodic phenomena throughout physics, engineering, and applied mathematics.

  CIRCULAR MOTION:

    A point moving on a circle of radius R at angular velocity ω
    has horizontal position:
      x(t) = R cos(ωt + φ).

    The cosine function is the horizontal projection of circular
    motion. This is the fundamental interpretation every
    application of cosine ultimately derives from this.

  SIMPLE HARMONIC MOTION (SHM):

    A mass on a spring, a pendulum, or any oscillating system follows:
      x(t) = A cos(ωt + φ).

    The equation of motion is x'' + ω²x = 0, whose general solution
    is A cos(ωt + φ) (with amplitude A and phase φ).

    • Position: x(t) = A cos(ωt + φ).
    • Velocity: v(t) = −Aω sin(ωt + φ).
    • Acceleration: a(t) = −Aω² cos(ωt + φ) = −ω² x(t).

  WAVES:

    A traveling wave is often written:
      u(x, t) = A cos(kx − ωt + φ).

    The cosine representation is convenient because it starts at
    maximum amplitude useful for describing crests and troughs.

  SOUND AND VIBRATIONS:

    Sound waves are pressure oscillations that follow sinusoidal
    patterns. The cosine function represents the pressure variation
    at a point as a function of time.

  ALTERNATING CURRENT (AC):

    The voltage and current in AC circuits vary sinusoidally:
      V(t) = V₀ cos(ωt + φ_V).
      I(t) = I₀ cos(ωt + φ_I).

    The phase difference φ_V − φ_I determines the power factor
    and impedance of the circuit.

  OPTICS:

    Electromagnetic waves are sinusoidal. The electric and magnetic
    field components oscillate as cosine (or sine) functions of
    position and time.

  FOURIER ANALYSIS:

    Any periodic signal can be decomposed into a sum of sine and
    cosine functions:
      f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)].

    The cosine coefficients aₙ are computed by integrating the signal
    times cos(nωt) over one period.

  COMPUTER GRAPHICS:

    • Camera field-of-view: relates to cos of the half-angle.
    • Ray tracing: the angle between vectors involves cosine.
    • 3D rotations: rotation matrices contain cosines and sines.
    • Shading: Lambert's cosine law for diffuse reflection uses the
      cosine of the angle between the surface normal and the light
      direction.

  ENGINEERING:

    • Structural analysis: forces projected along axes use cosine.
    • Signal processing: Fourier decomposition uses cosine as the
      basis.
    • Control systems: sinusoidal steady-state analysis uses cosine.

  THE COMMON THREAD:

    Whenever something oscillates or is projected onto an axis,
    cosine appears. The cosine function is the universal language
    of oscillation and projection.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE COSINE FUNCTION AND THE OTHER TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosine is the source of several other trigonometric functions via reciprocal and ratio relationships.

  THE RECIPROCAL:

    sec x = 1 / cos x.

    The secant function is the reciprocal of cosine. Its domain
    excludes the zeros of cosine (x = π/2 + nπ), producing vertical
    asymptotes. Its range is (−∞, −1] ∪ [1, ∞) the reciprocals of
    the cosine's range [−1, 1] with (−1, 1) excluded.

  THE RATIO:

    tan x = sin x / cos x.

    The tangent function is the ratio of sine to cosine. Its domain
    excludes the zeros of cosine (x = π/2 + nπ), and its range is
    (−∞, ∞).

  THE CO-RATIO:

    cot x = cos x / sin x = 1 / tan x.

    The cotangent function is the ratio of cosine to sine. Its domain
    excludes the zeros of sine (x = nπ).

  THE RECIPROCAL OF SINE:

    csc x = 1 / sin x.

    The cosecant function is the reciprocal of sine. Its domain
    excludes the zeros of sine (x = nπ).

  THE PYTHAGOREAN IDENTITIES:

    sin²x + cos²x = 1.
    sec²x = 1/cos²x.
    tan²x = sin²x/cos²x.
    1 + tan²x = sec²x.

    Cosine appears in all the Pythagorean identities involving
    tangent and secant.

  THE DOUBLE-ANGLE IDENTITIES:

    cos 2x = cos²x − sin²x
           = 2 cos²x − 1
           = 1 − 2 sin²x.

    These identities express cos 2x in terms of cos x and sin x.

  THE HALF-ANGLE IDENTITIES:

    cos²x = (1 + cos 2x)/2.
    |cos(x/2)| = √((1 + cos x)/2).

  THE SUM AND DIFFERENCE IDENTITIES:

    cos(a + b) = cos a cos b − sin a sin b.
    cos(a − b) = cos a cos b + sin a sin b.

  THE PRODUCT-TO-SUM IDENTITIES:

    cos a cos b = [cos(a + b) + cos(a − b)]/2.
    sin a sin b = [cos(a − b) − cos(a + b)]/2.
    sin a cos b = [sin(a + b) + sin(a − b)]/2.

  THE IMPORTANCE:

    Every trigonometric identity involving sine, tangent, secant, or
    cotangent ultimately traces back to cosine. The cosine function
    is the "backbone" of trigonometry.

  THE COMMON ERROR:

    Confusing sec x (reciprocal of cos) with cos⁻¹x = arccos x
    (inverse of cos). The former is a ratio; the latter is an angle.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. THE INVERSE COSINE FUNCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The inverse cosine function (arccos) reverses the cosine function on a restricted domain.

  THE DEFINITION:

    y = arccos x  ⇔  cos y = x,  with y ∈ [0, π].

  THE DOMAIN:

    [−1, 1]  (the range of cosine).

  THE RANGE:

    [0, π]  (a restricted domain of cosine).

  THE DERIVATIVE:

    d/dx (arccos x) = −1/√(1 − x²),  for |x| < 1.

  THE KEY VALUES:

    arccos(1) = 0.
    arccos(√3/2) = π/6.
    arccos(√2/2) = π/4.
    arccos(1/2) = π/3.
    arccos(0) = π/2.
    arccos(−1) = π.

  THE INTEGRAL YIELDING ARCCOS:

    ∫ −1/√(1 − x²) dx = arccos x + C.

    Equivalently, ∫ 1/√(1 − x²) dx = arcsin x + C = π/2 − arccos x + C
    (using the identity arccos x + arcsin x = π/2).

  THE IDENTITY:

    arccos x + arcsin x = π/2  for all x ∈ [−1, 1].

    This identity connects the inverse cosine to the inverse sine.

  THE IMPORTANCE IN CALCULUS:

    The inverse cosine appears in:
      • Integration problems.
      • Trigonometric substitution (x = a sin θ).
      • Angle calculations (from side ratios).

  THE CONNECTION TO THE COSINE FUNCTION:

    arccos is the inverse of cos (on the restricted domain [0, π]).
    Just as cos θ gives the adjacent-to-hypotenuse ratio, arccos gives
    the angle from the ratio.

  THE COMMON ERROR:

    Confusing arccos x with 1/cos x = sec x. The notation cos⁻¹x can
    mean arccos (inverse) or (cos x)⁻¹ = sec x (reciprocal). Always
    use "arccos" to avoid ambiguity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. COSINE AND THE DERIVATIVE OF TANGENT, SECANT, AND COTANGENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of cosine is the source of the derivatives of the other trigonometric functions.

  TANGENT:

    tan x = sin x / cos x.
    d/dx(tan x) = sec²x = 1/cos²x.

    The Quotient Rule applied to sin x / cos x gives:
      (cos x · cos x − sin x · (−sin x))/cos²x
      = (cos²x + sin²x)/cos²x
      = 1/cos²x
      = sec²x.

    The cosine's derivative (−sin x) appears in the second term of
    the numerator. The Pythagorean identity cos²x + sin²x = 1 then
    simplifies the numerator to 1.

  SECANT:

    sec x = 1 / cos x = (cos x)⁻¹.
    d/dx(sec x) = sec x · tan x.

    Using the power rule with the Chain Rule:
      d/dx(cos x)⁻¹ = −1 · (cos x)⁻² · (−sin x)
                    = sin x/cos²x
                    = (sin x/cos x) · (1/cos x)
                    = tan x · sec x.

  COTANGENT:

    cot x = cos x / sin x.
    d/dx(cot x) = −csc²x.

    The Quotient Rule:
      (sin x · (−sin x) − cos x · cos x)/sin²x
      = −(sin²x + cos²x)/sin²x
      = −1/sin²x
      = −csc²x.

  COSECANT:

    csc x = 1 / sin x = (sin x)⁻¹.
    d/dx(csc x) = −csc x · cot x.

  THE COMMON THREAD:

    Every trigonometric derivative involves cos x or its reciprocal
    (sec x) or its square. The cosine function is the "hub" of the
    trigonometric derivative network.

  THE IMPORTANCE:

    Knowing d/dx(cos x) = −sin x allows you to derive the derivatives
    of all other trigonometric functions via the Quotient and Power
    rules.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. COSINE IN THE INTEGRALS OF TRIGONOMETRIC FUNCTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cosine function is central to trigonometric integration.

  THE BASIC INTEGRALS INVOLVING COSINE:

    ∫ cos x dx = sin x + C.
    ∫ cos(ax) dx = (1/a) sin(ax) + C.
    ∫ cos²x dx = x/2 + sin(2x)/4 + C  (using the half-angle identity).
    ∫ cos³x dx = sin x − sin³x/3 + C  (using u = sin x).
    ∫ cos⁴x dx = (3/8)x + (1/4) sin(2x) + (1/32) sin(4x) + C.

  THE INTEGRALS OF PRODUCTS INVOLVING COSINE:

    ∫ sin x cos x dx = (1/2) sin²x + C = −(1/4) cos 2x + C.
    ∫ sin²x cos x dx = (1/3) sin³x + C.
    ∫ cos²x sin x dx = −(1/3) cos³x + C.

  THE INTEGRALS YIELDING COSINE:

    ∫ −sin x dx = cos x + C  (equivalently, ∫ sin x dx = −cos x + C).
    ∫ −sin(ax) dx = (1/a) cos(ax) + C.
    ∫ −sin x · f'(cos x) dx = F(cos x) + C (where F' = f).

  THE INTEGRALS INVOLVING COSINE WITH THE PYTHAGOREAN IDENTITY:

    ∫ cos x · (sin x + 1) dx = (sin x + 1)²/2 + C (using u = sin x + 1).
    ∫ sin x cos²x dx = −cos³x/3 + C (using u = cos x).

  THE WEIERSTRASS SUBSTITUTION (FOR RATIONAL FUNCTIONS OF COSINE):

    Using t = tan(x/2), cos x = (1 − t²)/(1 + t²), and dx = 2 dt/(1 + t²).

    This converts many rational functions of cosine (and sine) to
    rational functions of t, which can be integrated by partial
    fractions.

  THE TRIGONOMETRIC SUBSTITUTION:

    For integrals involving √(a² − x²): substitute x = a sin θ,
    dx = a cos θ dθ, √(a² − x²) = a cos θ.

    The cosine appears as the Jacobian of the substitution.

  THE IMPORTANCE:

    Cosine's integral is one of the three fundamental trigonometric
    integrals (with sine's and secant's). Mastering cosine integration
    is essential for all trigonometric integration topics.

  THE COMMON ERROR:

    Forgetting the constant of integration. Every indefinite integral
    needs + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. COSINE AND THE COMPLEX EXPONENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cosine is the real part of the complex exponential function one of the deepest connections in mathematics.

  EULER'S FORMULA:

    e^(ix) = cos x + i sin x.

  THE REAL PART:

    cos x = Re(e^(ix)) = (e^(ix) + e^(−ix))/2.

  THE CONSEQUENCES:

    • Cosine can be expressed as a sum of complex exponentials:
        cos x = (e^(ix) + e^(−ix))/2.

    • Every sinusoidal wave can be expressed as a sum of complex
      exponentials the basis of phasor analysis in physics and
      electrical engineering.

    • The Fourier transform (and Fourier series) uses complex
      exponentials, with cosine as the real part.

    • Differential equations with sinusoidal forcing functions can
      be solved using complex exponentials (much easier than with
      real sine/cosine arithmetic).

  THE DERIVATIVE VIA COMPLEX EXPONENTIALS:

    d/dx(e^(ix)) = i e^(ix) = i(cos x + i sin x) = −sin x + i cos x.

    The real part of the derivative is −sin x = d/dx(cos x). ✓
    The imaginary part is cos x = d/dx(sin x). ✓

  THE IDENTITY PROOFS:

    Euler's formula provides the easiest proofs of the angle addition
    formulas:
      e^(i(a+b)) = e^(ia) · e^(ib)
      ⇒ cos(a+b) + i sin(a+b) = (cos a + i sin a)(cos b + i sin b)
      ⇒ cos(a+b) = cos a cos b − sin a sin b  (real part).

  THE PHYSICS APPLICATIONS:

    In electrical engineering, sinusoidal signals are represented as
    phasors (complex exponentials), and operations like
    differentiation, integration, and multiplication become simple
    arithmetic on complex numbers.

  THE COMMON THREAD:

    Cosine is not just a "trig function" it is the real part of
    the most fundamental function in complex analysis and signal
    processing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Forgetting the negative sign in the derivative.
    The most common error. d/dx(cos x) = −sin x, NOT sin x. The
    negative sign is essential.

  MISTAKE 2: Forgetting the Chain Rule factor u' for composite
    arguments.

    d/dx(cos(3x)) = −3 sin(3x), NOT −sin(3x).

  MISTAKE 3: Confusing cos x with cos⁻¹x = arccos x.
    cos x is a ratio; arccos x is an angle. These are inverse
    functions of each other, not the same function.

  MISTAKE 4: Confusing cosine (even) with sine (odd).
    cos(−x) = cos x (even, y-axis symmetry).
    sin(−x) = −sin x (odd, origin symmetry).

  MISTAKE 5: Confusing the starting point of cosine with sine.
    Cosine starts at (0, 1) (maximum); sine starts at (0, 0) (midline).
    Mixing them up gives the wrong graph.

  MISTAKE 6: Using period 2π but forgetting the |B| scaling for
    transformed functions.

    For y = cos(3x), the period is 2π/3, not 2π. The B factor
    divides the period.

  MISTAKE 7: Misreading the phase shift from the standard form.
    For y = cos(2x − π/3), the phase shift is π/6, not π/3. Factor
    out B first: cos(2(x − π/6)).

  MISTAKE 8: Forgetting that the range of the transformed function
    shifts with D.

    For y = 2 cos x + 3, the range is [1, 5] (midline 3 ± amplitude 2),
    not [−2, 2]. The vertical shift D changes the range.

  MISTAKE 9: Misapplying the amplitude for negative A.
    For y = −3 cos x, the amplitude is 3 (not −3). The negative
    sign indicates a reflection across the midline.

  MISTAKE 10: Confusing the identity cos x = sin(x + π/2) (shift)
    with cos x = sin(π/2 − x) (co-function).

    The first is a horizontal shift (π/2 to the left).
    The second is a reflection+shift (complementary angle).

  MISTAKE 11: Forgetting the constant of integration.
    ∫ cos x dx = sin x + C, NOT sin x.

  MISTAKE 12: Misapplying the Pythagorean identity.
    sin²x + cos²x = 1 (correct).
    sin²x − cos²x = 1 (WRONG this is not an identity; the LHS varies).

  MISTAKE 13: Confusing the zeros of cosine with the zeros of sine.
    Cosine zeros: x = π/2 + nπ.
    Sine zeros: x = nπ.

  MISTAKE 14: Forgetting that cosine is defined for all real numbers.
    Unlike tangent (undefined at π/2 + nπ) or secant (same), cosine
    is defined everywhere. The domain is (−∞, ∞).

  MISTAKE 15: Misapplying the double-angle identity.
    cos 2x = 2 cos²x − 1 (correct).
    cos 2x = cos²x − sin²x (correct).
    cos 2x = 1 − 2 sin²x (correct).
    But cos 2x ≠ 2 cos x (WRONG the double-angle identity does
    not factor this way).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE DEFINITIONS
    Right triangle:  cos θ = adjacent / hypotenuse (CAH).
    Unit circle:     cos x = horizontal coordinate of (cos x, sin x).

  THE BASIC PROPERTIES
    Domain:     (−∞, ∞).
    Range:      [−1, 1].
    Amplitude:  1.
    Period:     2π.
    Midline:    y = 0.
    Symmetry:   even (cos(−x) = cos x, y-axis).
    Zeros:      x = π/2 + nπ.
    Maxima:     x = 2πn (value 1).
    Minima:     x = π + 2πn (value −1).

  THE KEY POINTS (ONE CYCLE)
    (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1).

  THE DERIVATIVE AND INTEGRAL
    d/dx (cos x) = −sin x.
    d/dx [cos(u)] = −sin(u) · u'.
    ∫ cos x dx = sin x + C.
    ∫ cos(ax) dx = (1/a) sin(ax) + C.

  THE GENERAL FORM
    y = A cos(B(x − C)) + D.
      Amplitude:   |A|.
      Period:      2π/|B|.
      Phase shift: C (right if C > 0).
      Midline:     y = D.
      Range:       [D − |A|, D + |A|].

  THE FIVE KEY POINTS (for A > 0)
    Start:        (C, D + A).
    Quarter:      (C + P/4, D) where P = 2π/|B|.
    Half:         (C + P/2, D − A).
    Three-quarter: (C + 3P/4, D).
    Full:         (C + P, D + A).

  THE SINE-COSINE RELATIONSHIPS
    cos x = sin(x + π/2)  (cosine is sine shifted left by π/2).
    sin x = cos(x − π/2)  (sine is cosine shifted right by π/2).
    cos x = sin(π/2 − x)  (co-function identity).
    sin²x + cos²x = 1     (Pythagorean identity).

  THE DOUBLE-ANGLE IDENTITIES
    cos 2x = cos²x − sin²x = 2 cos²x − 1 = 1 − 2 sin²x.

  THE HALF-ANGLE IDENTITIES
    cos²x = (1 + cos 2x)/2.
    |cos(x/2)| = √((1 + cos x)/2).

  THE SUM-DIFFERENCE IDENTITIES
    cos(a + b) = cos a cos b − sin a sin b.
    cos(a − b) = cos a cos b + sin a sin b.

  THE COMPLEX EXPONENTIAL
    e^(ix) = cos x + i sin x.
    cos x = (e^(ix) + e^(−ix))/2.

  THE INVERSE
    arccos x = cos⁻¹x.
    Domain: [−1, 1]; range: [0, π].
    d/dx(arccos x) = −1/√(1 − x²).
    arccos x + arcsin x = π/2.

  THE APPLICATIONS
    Circular motion: x(t) = R cos(ωt + φ).
    SHM: x(t) = A cos(ωt + φ); x'' + ω²x = 0.
    Waves: u(x, t) = A cos(kx − ωt).
    AC circuits: V(t) = V₀ cos(ωt + φ).
    Fourier series: f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)].
    Computer graphics: Lambert's cosine law, camera FOV, rotations.

  THE COMMON ERRORS
    Forgetting the negative sign: d/dx(cos x) = −sin x.
    Forgetting the u' factor in Chain Rule.
    Confusing cos x with arccos x.
    Confusing cosine (even) with sine (odd).
    Confusing cosine's starting point (0, 1) with sine's (0, 0).
    Miscomputing the period: 2π/|B|, not 2π.
    Miscomputing the phase shift: factor out B first.
    Forgetting that D shifts the range.
    Confusing amplitude |A| with signed A.
    Confusing shift identity with co-function identity.
    Forgetting + C in integrals.
    Misapplying the Pythagorean identity.
    Confusing the zeros of cosine with the zeros of sine.
    Forgetting cosine is defined for all real numbers.
    Misapplying the double-angle identity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The cosine function is the horizontal component of circular motion
  and the real part of the complex exponential. It is one of the two
  fundamental sinusoidal functions a smooth, repeating wave with
  period 2π, amplitude 1, range [−1, 1], and even symmetry. Its
  derivative is −sin x, its integral is sin x + C, and its inverse is
  arccos x. Cosine appears throughout trigonometry, calculus, physics,
  engineering, and computer graphics wherever oscillation,
  projection, or periodic motion is modeled.

The five operational truths:

  1. Cosine is the horizontal component of circular motion.
       On the unit circle, cos θ is the horizontal coordinate of the
       point at angle θ. This geometric interpretation explains all
       of cosine's properties: the range [−1, 1] (radius of the
       circle), the period 2π (one full revolution), the even
       symmetry (reflection across y-axis is a symmetry of the
       circle), and the zeros at π/2 + nπ (where the point crosses
       the y-axis).

  2. Cosine starts at its maximum and is symmetric about the y-axis.
       The graph of y = cos x starts at (0, 1), passes through the
       five key points (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1),
       and repeats every 2π. It is even: cos(−x) = cos x. This
       contrasts with sine, which starts at (0, 0) and is odd.

  3. The derivative is −sin x, the integral is sin x + C.
       The negative sign in the derivative is essential forgetting
       it is the most common error. The derivative comes from the
       co-function identity (cos x = sin(π/2 − x)) and the Chain
       Rule. The integral reverses this: ∫ cos x dx = sin x + C.

  4. The general form has four transformation parameters.
       y = A cos(B(x − C)) + D. Amplitude = |A|; period = 2π/|B|;
       phase shift = C; midline = y = D; range = [D − |A|, D + |A|].
       Five key points per cycle locate the maximum, midline crossing,
       minimum, midline crossing, and return to maximum.

  5. Cosine is the source of the other trigonometric functions
     and identities.

       sec x = 1/cos x, tan x = sin x / cos x, cot x = cos x / sin x,
       and all Pythagorean, double-angle, and co-function identities
       trace back to cosine. Cosine is also the real part of the
       complex exponential e^(ix) = cos x + i sin x, making it the
       foundation of Fourier analysis and signal processing.

The connection to the rest of calculus:

  The chain of implications is:

    Unit circle definition  →  Horizontal coordinate of circular motion.
    Definition  →  Graph, domain, range, period, symmetry.
    Definition  →  Derivative (−sin x) and integral (sin x + C).
    Derivative  →  Derivatives of tan, sec, cot, csc.
    Integral  →  Reverse of derivatives; trigonometric integration.
    Complex exponential  →  Fourier analysis, phasor methods.
    General form  →  Modeling of oscillations, waves, SHM.

  The topic connects to:

    • Sine function: cosine is sine shifted by π/2. Together they
      form the pair of fundamental sinusoidal functions.

    • Trigonometric derivatives: cosine's derivative (−sin x) is one
      of the two fundamental trigonometric derivatives.

    • Trigonometric integrals: cosine's integral (sin x + C) is one
      of the two fundamental trigonometric integrals.

    • Pythagorean identities: sin²x + cos²x = 1 is the foundation of
      all Pythagorean identities.

    • Secant function: sec x = 1/cos x; the secant's domain, range,
      and graph derive from cosine's.

    • Tangent function: tan x = sin x / cos x; the tangent's domain
      excludes the zeros of cosine.

    • Inverse cosine: arccos x is the inverse of cosine on [0, π].

    • Complex exponential: e^(ix) = cos x + i sin x; cosine is the
      real part.

    • Physics and engineering: SHM, waves, AC circuits, optics,
      computer graphics, signal processing.

    • Fourier analysis: cosine is the basis of the Fourier cosine
      series for even functions.

  The single most important formula:
    cos x = adjacent/hypotenuse (right triangle),
    d/dx(cos x) = −sin x (derivative),
    ∫ cos x dx = sin x + C (integral),
    y = A cos(B(x − C)) + D (general form).

  The single most important discipline:
    Remember the negative sign in the derivative. Respect the even
    symmetry. Use the five key points for graphing. Apply the Chain
    Rule for composite arguments. Factor out B for phase shifts.
    Use the general form to identify amplitude, period, phase shift,
    and midline. Every cosine problem reduces to these principles,
    and every common error is a failure to follow one of them.
  `,
  examples: [
    "cos 0 = 1 starting point (0, 1), maximum value",
    "cos(π/2) = 0 first zero (crossing the x-axis)",
    "cos π = −1 minimum value at x = π",
    "cos(3π/2) = 0 second zero",
    "cos 2π = 1 returning to maximum, one full cycle",
    "cos(−x) = cos x even symmetry (y-axis)",
    "cos(x + 2π) = cos x periodicity (period 2π)",
    "cos x = sin(x + π/2) cosine is sine shifted left by π/2",
    "sin x = cos(x − π/2) sine is cosine shifted right by π/2",
    "sin²x + cos²x = 1 Pythagorean identity",
    "Zeros of cosine: x = π/2 + nπ (every odd multiple of π/2)",
    "Maxima of cosine: x = 2πn (even multiples of π), value 1",
    "Minima of cosine: x = π + 2πn (odd multiples of π), value −1",
    "Domain of cos x: (−∞, ∞) all real numbers",
    "Range of cos x: [−1, 1] bounded by the unit circle radius",
    "Amplitude of cos x: 1 (distance from midline y = 0 to maximum)",
    "Period of cos x: 2π (one full revolution of the unit circle)",
    "Graph of cos x: starts at (0, 1), descends through (π/2, 0), reaches (π, −1), rises through (3π/2, 0), returns to (2π, 1)",
    "Five key points: (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1)",
    "d/dx (cos x) = −sin x negative sign is essential",
    "d/dx (cos(3x)) = −3 sin(3x) Chain Rule",
    "d/dx (cos(x²)) = −2x sin(x²) Chain Rule",
    "d/dx (cos(2x + 1)) = −2 sin(2x + 1) Chain Rule",
    "d/dx (cos(√x)) = −sin(√x)/(2√x) Chain Rule",
    "d/dx (cos(e^x)) = −e^x sin(e^x) Chain Rule",
    "d/dx (cos(cos x)) = sin x · sin(cos x) double negative from nested Chain Rule",
    "d/dx (x · cos x) = cos x − x sin x Product Rule",
    "d/dx (cos x / x) = −(x sin x + cos x)/x² Quotient Rule",
    "d/dx (cos x) = −sin x means slope at 0 is 0, at π/2 is −1, at π is 0, at 3π/2 is +1",
    "d²/dx²(cos x) = −cos x defining equation of simple harmonic motion",
    "Four-step derivative cycle: cos x → −sin x → −cos x → sin x → cos x",
    "∫ cos x dx = sin x + C",
    "∫ 4 cos x dx = 4 sin x + C",
    "∫ cos(3x) dx = (1/3) sin(3x) + C Chain Rule with 1/a factor",
    "∫ cos(5x + 2) dx = (1/5) sin(5x + 2) + C",
    "∫₀^(π/2) cos x dx = 1 definite integral over one quarter-period",
    "∫₀^(2π) cos x dx = 0 definite integral over full period",
    "y = 3 cos x: amplitude 3, period 2π, range [−3, 3]",
    "y = cos(2x): amplitude 1, period π (compressed by factor 2)",
    "y = cos(x/2): amplitude 1, period 4π (stretched by factor 2)",
    "y = cos x + 2: midline y = 2, range [1, 3], amplitude 1, period 2π",
    "y = −2 cos x: amplitude 2, reflected (starts at (0, −2) instead of (0, 2))",
    "y = 2 cos(3(x − π/4)) + 1: amplitude 2, period 2π/3, phase shift π/4 right, midline y = 1, range [−1, 3]",
    "y = cos(x − π/2): phase shift π/2 right, equivalent to sin x",
    "General form: y = A cos(B(x − C)) + D; amplitude |A|, period 2π/|B|, phase shift C, midline y = D",
    "Five key points for y = A cos(B(x − C)) + D (A > 0): (C, D + A), (C + P/4, D), (C + P/2, D − A), (C + 3P/4, D), (C + P, D + A) where P = 2π/|B|",
    "cos 2x = cos²x − sin²x = 2 cos²x − 1 = 1 − 2 sin²x double-angle identities",
    "cos²x = (1 + cos 2x)/2 half-angle (power-reduction) identity",
    "cos(a + b) = cos a cos b − sin a sin b sum identity",
    "cos(a − b) = cos a cos b + sin a sin b difference identity",
    "cos x = sin(π/2 − x) co-function identity",
    "e^(ix) = cos x + i sin x Euler's formula",
    "cos x = (e^(ix) + e^(−ix))/2 complex exponential representation",
    "sec x = 1/cos x reciprocal; domain excludes zeros of cosine",
    "tan x = sin x / cos x ratio; domain excludes zeros of cosine",
    "cot x = cos x / sin x ratio; domain excludes zeros of sine",
    "arccos(1) = 0, arccos(0) = π/2, arccos(−1) = π",
    "d/dx (arccos x) = −1/√(1 − x²) for |x| < 1",
    "arccos x + arcsin x = π/2 for x ∈ [−1, 1]",
    "Circular motion: x(t) = R cos(ωt + φ) horizontal position",
    "SHM: x(t) = A cos(ωt + φ), x'' + ω²x = 0 simple harmonic motion",
    "Waves: u(x, t) = A cos(kx − ωt + φ) traveling wave",
    "AC circuits: V(t) = V₀ cos(ωt + φ) alternating voltage",
    "Fourier series: f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)] periodic decomposition",
    "Computer graphics: Lambert's cosine law diffuse reflection proportional to cos of angle between normal and light",
    "Common error: forgetting the negative sign in d/dx(cos x) = −sin x the most common mistake",
    "Common error: forgetting the u' factor in d/dx(cos(3x)) = −3 sin(3x), not −sin(3x)",
    "Common error: confusing cos x with cos⁻¹x = arccos x ratio vs. angle",
    "Common error: confusing cosine (even) with sine (odd) different symmetry",
    "Common error: confusing starting points cosine (0, 1), sine (0, 0)",
    "Common error: miscomputing period 2π/|B|, not 2π",
    "Common error: misreading phase shift factor out B first; cos(2x − π/3) has phase shift π/6",
    "Common error: forgetting that D shifts the range y = 2 cos x + 3 has range [1, 5], not [−2, 2]",
    "Common error: confusing amplitude |A| with signed A y = −3 cos x has amplitude 3",
    "Common error: confusing shift identity cos x = sin(x + π/2) with co-function cos x = sin(π/2 − x)",
    "Common error: forgetting + C in integrals",
    "Common error: misapplying the Pythagorean identity sin²x + cos²x = 1, not sin²x − cos²x = 1",
    "Common error: confusing zeros cosine at π/2 + nπ, sine at nπ",
    "Common error: forgetting cosine is defined for all real numbers",
    "Common error: misapplying the double-angle identity cos 2x ≠ 2 cos x",
    "The Big Idea: cos x is the horizontal component of circular motion and the real part of e^(ix); it starts at (0, 1), is even, has period 2π, amplitude 1, range [−1, 1]; derivative −sin x, integral sin x + C; general form y = A cos(B(x − C)) + D with amplitude |A|, period 2π/|B|, phase shift C, midline D; it is the source of the other trigonometric functions and identities, and it models periodic phenomena throughout physics and engineering",
  ],
};

export default topic;