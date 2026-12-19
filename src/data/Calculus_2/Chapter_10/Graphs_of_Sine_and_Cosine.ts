// filename: GraphsOfSineAndCosine.ts

const topic = {
  id: "graphs-of-sine-and-cosine",
  title: "Graphs of Sine and Cosine",
  summary:
    "A comprehensive guide to the sinusoidal graphs of sine and cosine functions, including their key features (domain, range, amplitude, period, midline, symmetry), transformations (vertical and horizontal shifts, amplitude changes, period changes, reflections), the general form y = A sin(B(x − C)) + D and y = A cos(B(x − C)) + D, the phase relationship cos x = sin(x + π/2), and the connections to their derivatives and integrals. Both y = sin x and y = cos x are smooth, repeating wave patterns called sinusoidal graphs with domain (−∞, ∞), range [−1, 1], amplitude 1, and period 2π. The essential difference is the starting position: sine begins at the midline (0, 0) and rises, while cosine begins at its maximum (0, 1) and falls. This phase difference is captured by the identity cos x = sin(x + π/2), meaning cosine is a sine wave shifted π/2 units to the left (equivalently, sin x = cos(x − π/2): sine is a cosine wave shifted π/2 units to the right). Sine is an odd function (symmetric about the origin, sin(−x) = −sin x); cosine is an even function (symmetric about the y-axis, cos(−x) = cos x). The derivatives d/dx(sin x) = cos x and d/dx(cos x) = −sin x connect the two graphs: the slope of the sine graph is the cosine value, and the slope of the cosine graph is the negative sine value. This treatment develops the basic graphs, the five key points for sketching each, the complete comparison table, the general form with all four transformation parameters (A, B, C, D), the amplitude and period formulas, the midline and range calculations, the reflection cases, the symmetry properties, a full catalogue of worked examples (transformed sine and cosine, multiple cycles, phase shifts), the connection to derivatives and integrals, the real-world applications (sound, waves, periodic motion), and the fifteen common mistakes that produce wrong graphs.",
  details: `
The graphs of sine and cosine are the two most important sinusoidal curves in all of mathematics. They appear in trigonometry, calculus, physics, engineering, signal processing, and every field that deals with periodic phenomena waves, vibrations, alternating current, sound, light, and circular motion. Understanding their graphs is essential for curve sketching, for interpreting derivative and integral results, and for modeling oscillatory behavior in applied problems.

The one-sentence idea:

  y = sin x and y = cos x are smooth, repeating waves with domain
  (−∞, ∞), range [−1, 1], amplitude 1, period 2π; sine starts at
  (0, 0) rising, cosine starts at (0, 1) falling, and the two are
  horizontally shifted versions of each other by π/2.

The one-formula summary:

  THE BASIC GRAPHS:

    y = sin x:  starts at (0, 0), rises to (π/2, 1), crosses (π, 0),
                falls to (3π/2, −1), returns to (2π, 0), repeats.

    y = cos x:  starts at (0, 1), falls to (π/2, 0), reaches (π, −1),
                rises to (3π/2, 0), returns to (2π, 1), repeats.

  THE GENERAL FORMS:

    y = A sin(B(x − C)) + D.
    y = A cos(B(x − C)) + D.

  THE PARAMETERS:

    |A|:  amplitude (vertical stretch/compression).
    B:    affects period: Period = 2π/|B|.
    C:    horizontal shift (phase shift): shift right by C.
    D:    vertical shift (midline): midline is y = D.

  THE KEY IDENTITIES:

    cos x = sin(x + π/2)     (cosine is sine shifted left by π/2).
    sin x = cos(x − π/2)     (sine is cosine shifted right by π/2).

  THE SYMMETRY:

    sin(−x) = −sin x  ⇒  sine is ODD (symmetric about origin).
    cos(−x) = cos x   ⇒  cosine is EVEN (symmetric about y-axis).

  THE DERIVATIVE CONNECTION:

    d/dx(sin x) = cos x     (slope of sine = cosine value).
    d/dx(cos x) = −sin x    (slope of cosine = negative sine value).

  THE INTEGRAL CONNECTION:

    ∫ sin x dx = −cos x + C.
    ∫ cos x dx = sin x + C.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE MAIN IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphs of sine and cosine are wave-shaped curves that repeat periodically. They share the same basic shape but differ in starting position and symmetry.

  THE PICTURE:

    Both y = sin x and y = cos x produce smooth, oscillating curves that
    weave between y = −1 and y = 1, crossing the midline y = 0 regularly
    and repeating exactly after each period of 2π.

    • y = sin x starts at (0, 0), rises to (π/2, 1), crosses (π, 0),
      falls to (3π/2, −1), returns to (2π, 0).

    • y = cos x starts at (0, 1), falls to (π/2, 0), reaches (π, −1),
      rises to (3π/2, 0), returns to (2π, 1).

  THE DIFFERENCE:

    Sine and cosine are horizontally shifted versions of each other by
    π/2. So the shape is identical; only the starting position differs.
    Sine "starts at the middle going up"; cosine "starts at the top
    going down."

  WHY THIS MATTERS:

    • In calculus, the derivative of sine is cosine and the derivative
      of cosine is negative sine the two graphs are mutually linked
      through differentiation.

    • In physics, a sinusoidal wave can be expressed as either a sine
      or a cosine with an appropriate phase shift. Choosing the right
      phase is often a matter of convenience.

    • In signal processing, the Fourier series decomposes any periodic
      signal into sums of sines and cosines the two basic building
      blocks of oscillatory behavior.

  THE CENTRAL DISCIPLINE:

    When sketching a sine or cosine graph:

    1. Identify the amplitude |A| (vertical stretch/compression).
    2. Identify the period 2π/|B| (horizontal stretch/compression).
    3. Identify the horizontal shift C (phase shift).
    4. Identify the vertical shift D (midline).
    5. Identify the starting value (midline for sine, max for cosine).
    6. Plot the five key points of one cycle.
    7. Repeat the pattern for as many cycles as needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. THE BASIC GRAPH OF SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of y = sin x is a smooth wave that starts at the origin.

  THE FIVE KEY POINTS (ONE CYCLE):

    x = 0:      sin 0    = 0    (starting at midline).
    x = π/2:    sin(π/2) = 1    (maximum).
    x = π:      sin π    = 0    (crossing midline).
    x = 3π/2:   sin(3π/2)= −1   (minimum).
    x = 2π:     sin(2π)  = 0    (returning to midline).

  THE MOVEMENT:

    0 → 1 → 0 → −1 → 0.

  THE SHAPE:

    The graph starts at the origin, rises to its peak at x = π/2,
    descends through x = π (the midline), bottoms out at x = 3π/2,
    and returns to the midline at x = 2π. It then repeats identically.

  THE KEY PROPERTIES:

    • Domain: (−∞, ∞).
    • Range: [−1, 1].
    • Amplitude: 1.
    • Period: 2π.
    • Midline: y = 0.
    • Symmetry: origin (odd function).

  THE STEP-BY-STEP SKETCHING:

    Step 1: Plot (0, 0).
    Step 2: Plot (π/2, 1).
    Step 3: Plot (π, 0).
    Step 4: Plot (3π/2, −1).
    Step 5: Plot (2π, 0).
    Step 6: Draw a smooth wave through these points.
    Step 7: Repeat the pattern for additional cycles.

  WHY THE GRAPH HAS THIS SHAPE:

    Sine is the y-coordinate of a point on the unit circle as the angle
    θ increases from 0. When θ = 0, the point is at (1, 0) and y = 0.
    When θ = π/2, the point is at (0, 1) and y = 1. When θ = π, the
    point is at (−1, 0) and y = 0. When θ = 3π/2, the point is at
    (0, −1) and y = −1. When θ = 2π, the point returns to (1, 0) and
    y = 0. The sinusoidal wave is exactly this vertical coordinate
    traced as θ increases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE BASIC GRAPH OF COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graph of y = cos x is a smooth wave that starts at its maximum.

  THE FIVE KEY POINTS (ONE CYCLE):

    x = 0:      cos 0    = 1    (starting at maximum).
    x = π/2:    cos(π/2) = 0    (crossing midline).
    x = π:      cos π    = −1   (minimum).
    x = 3π/2:   cos(3π/2)= 0    (crossing midline).
    x = 2π:     cos(2π)  = 1    (returning to maximum).

  THE MOVEMENT:

    1 → 0 → −1 → 0 → 1.

  THE SHAPE:

    The graph starts at its peak (0, 1), descends through x = π/2
    (midline), reaches the valley at x = π, rises through x = 3π/2
    (midline), and returns to the peak at x = 2π. It then repeats.

  THE KEY PROPERTIES:

    • Domain: (−∞, ∞).
    • Range: [−1, 1].
    • Amplitude: 1.
    • Period: 2π.
    • Midline: y = 0.
    • Symmetry: y-axis (even function).

  THE STEP-BY-STEP SKETCHING:

    Step 1: Plot (0, 1).
    Step 2: Plot (π/2, 0).
    Step 3: Plot (π, −1).
    Step 4: Plot (3π/2, 0).
    Step 5: Plot (2π, 1).
    Step 6: Draw a smooth wave through these points.
    Step 7: Repeat the pattern for additional cycles.

  WHY THE GRAPH HAS THIS SHAPE:

    Cosine is the x-coordinate of a point on the unit circle as the
    angle θ increases from 0. When θ = 0, the point is at (1, 0) and
    x = 1. When θ = π/2, the point is at (0, 1) and x = 0. When θ = π,
    the point is at (−1, 0) and x = −1. When θ = 3π/2, the point is at
    (0, −1) and x = 0. When θ = 2π, the point returns to (1, 0) and
    x = 1. The sinusoidal wave is exactly this horizontal coordinate
    traced as θ increases.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMPARING THE TWO GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sine and cosine share most properties but differ in starting position and symmetry.

  THE COMPARISON TABLE:

    Property          y = sin x            y = cos x
    ─────────────────────────────────────────────────────────────────
    Starting point    (0, 0)               (0, 1)
    Initial slope     +1 (rising)          0 (flat at peak)
    Maximum           1 at x = π/2 + 2πk    1 at x = 2πk
    Minimum           −1 at x = 3π/2 + 2πk  −1 at x = π + 2πk
    Amplitude         1                    1
    Period            2π                   2π
    Domain            (−∞, ∞)              (−∞, ∞)
    Range             [−1, 1]              [−1, 1]
    Midline           y = 0                y = 0
    Symmetry          Origin (odd)         y-axis (even)
    Derivative        cos x                −sin x
    Integral          −cos x + C           sin x + C

  THE STARTING POSITIONS:

    • Sine begins at the MIDDLE (0, 0) and rises. The graph goes
      "up, down, down, up" through one cycle.

    • Cosine begins at the TOP (0, 1) and falls. The graph goes
      "down, down, up, up" through one cycle.

  THE HORIZONTAL SHIFT RELATIONSHIP:

    cos x = sin(x + π/2)  (cosine is sine shifted π/2 LEFT).
    sin x = cos(x − π/2)  (sine is cosine shifted π/2 RIGHT).

  THE SYMMETRY DIFFERENCE:

    • sin(−x) = −sin x: sine is ODD, so the graph is symmetric about
      the ORIGIN (a 180° rotation leaves it unchanged).

    • cos(−x) = cos x: cosine is EVEN, so the graph is symmetric about
      the Y-AXIS (reflection across y = 0 leaves it unchanged).

  THE VISUAL RELATIONSHIP:

    If you take the sine wave and shift it left by π/2 (i.e., replace
    x with x + π/2), you get the cosine wave. Equivalently, if you
    take the cosine wave and shift it right by π/2, you get the sine
    wave. This is why the two graphs look like horizontally shifted
    versions of each other.

  WHY THE SYMMETRY MATTERS:

    The odd/even symmetry of sine/cosine translates into simple
    properties of derivatives and integrals:

    • d/dx(sin x) = cos x is EVEN because the derivative of an odd
      function is even.
    • d/dx(cos x) = −sin x is ODD because the derivative of an even
      function is odd.
    • ∫ sin x dx = −cos x + C: the integral of an odd function is even.
    • ∫ cos x dx = sin x + C: the integral of an even function is odd.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE MOST IMPORTANT GRAPH POINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The five key points of one cycle are the anchors for sketching sine and cosine graphs.

  THE TABLE:

    x         sin x     cos x
    ─────────────────────────
    0         0         1
    π/2       1         0
    π         0         −1
    3π/2      −1        0
    2π        0         1

  THE CONNECTION TO THE UNIT CIRCLE:

    These points correspond to standard angles on the unit circle.
    sin x = y-coordinate, cos x = x-coordinate of the point at angle x.

    At x = 0:      (1, 0)    → sin = 0,    cos = 1.
    At x = π/2:    (0, 1)    → sin = 1,    cos = 0.
    At x = π:      (−1, 0)   → sin = 0,    cos = −1.
    At x = 3π/2:   (0, −1)   → sin = −1,   cos = 0.
    At x = 2π:     (1, 0)    → sin = 0,    cos = 1.

  THE QUARTER-PERIOD PATTERN:

    The five key points divide one cycle into four quarter-periods of
    length π/2. The behavior of sine and cosine across these quarter-
    periods is systematic:

    • Sine: starts at 0, rises to +1, falls through 0 to −1, returns
      to 0. The pattern is "0, +1, 0, −1, 0."

    • Cosine: starts at +1, falls to 0, continues to −1, rises through
      0 back to +1. The pattern is "+1, 0, −1, 0, +1."

  WHY THESE POINTS MATTER:

    When you sketch a transformed sine or cosine graph, you do NOT need
    to plot hundreds of points. You need to plot these five key points
    (adjusted for amplitude, period, phase shift, and vertical shift),
    then connect them with a smooth wave. The five key points are the
    "skeleton" of the entire graph.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE VISUAL RELATIONSHIP BETWEEN SINE AND COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sine and cosine are horizontally shifted versions of each other. The shift is π/2.

  THE IDENTITIES:

    cos x = sin(x + π/2)     (cosine is sine shifted LEFT by π/2).
    sin x = cos(x − π/2)     (sine is cosine shifted RIGHT by π/2).

  WHY "SHIFT LEFT" VS "SHIFT RIGHT":

    • In cos x = sin(x + π/2), the transformation replaces x with
      x + π/2 inside the sine. A shift of x → x + c inside a function
      corresponds to a LEFT shift by c. So cosine is a sine wave
      shifted left by π/2.

    • In sin x = cos(x − π/2), the transformation replaces x with
      x − π/2 inside the cosine. A shift of x → x − c corresponds to
      a RIGHT shift by c. So sine is a cosine wave shifted right by
      π/2.

  THE VISUAL CHECK:

    Look at the graph of y = sin x. Its peak is at x = π/2. Look at
    the graph of y = cos x. Its peak is at x = 0.

    If you shift the sine graph LEFT by π/2, the peak moves from x = π/2
    to x = 0 which matches the cosine graph. ✓

    If you shift the cosine graph RIGHT by π/2, the peak moves from
    x = 0 to x = π/2 which matches the sine graph. ✓

  THE PHASE FORM:

    A general sinusoidal wave can be written as:

      y = A sin(B(x − C)) + D    (sine-based phase form).
      y = A cos(B(x − C)) + D    (cosine-based phase form).

    The same wave can be expressed in multiple equivalent ways,
    differing only in the choice of phase C and the base function
    (sine vs. cosine). The phase-shift relationship cos x = sin(x + π/2)
    allows conversion between the two forms.

  THE APPLICATION:

    In physics and engineering, waves are often written in complex
    exponential or cosine form. Converting between sine and cosine
    phase forms is a routine operation in wave analysis and signal
    processing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. DOMAIN AND RANGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The domain and range of sine and cosine are fundamental properties of the graphs.

  THE DOMAIN:

    Both y = sin x and y = cos x accept every real number as input.

    Domain = (−∞, ∞) for both.

    You can substitute any real x, positive or negative, small or huge.
    The output is always well-defined.

  THE RANGE:

    Both functions produce outputs between −1 and +1:

      −1 ≤ sin x ≤ 1.
      −1 ≤ cos x ≤ 1.

    Range = [−1, 1] for both.

  WHY THE RANGE IS [−1, 1]:

    Because sine and cosine are the coordinates of a point on the unit
    circle. The unit circle has radius 1, so every coordinate lies
    between −1 and +1. No point on the unit circle has a coordinate
    larger than 1 in absolute value.

  THE UNBOUNDED DOMAIN VS. BOUNDED RANGE:

    The domain is unbounded you can evaluate sin or cos at any real
    number, no matter how large. But the range is bounded the output
    is always in [−1, 1]. This is a fundamental property of sinusoidal
    functions: they oscillate forever without ever exceeding their
    bounds.

  THE CONSEQUENCE FOR SKETCHING:

    When sketching a sine or cosine graph, you only need to draw it
    within the horizontal strip y ∈ [−1, 1]. The horizontal extent
    extends infinitely in both directions (repeating the wave
    periodically).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. AMPLITUDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Amplitude measures the vertical extent of a sinusoidal wave the maximum distance from the midline.

  THE DEFINITION:

    Amplitude = (maximum value − minimum value) / 2.

    Equivalently: the distance from the midline to the maximum (or
    minimum).

  FOR y = sin x AND y = cos x:

    Maximum = 1, minimum = −1, midline = 0.
    Amplitude = (1 − (−1)) / 2 = 2/2 = 1.

  FOR A GENERAL TRANSFORMATION y = A sin(B(x − C)) + D:

    The amplitude is |A| the ABSOLUTE VALUE of the coefficient A.

    • If A > 0: the graph has its usual orientation (for sine: starts
      at midline rising; for cosine: starts at maximum falling).

    • If A < 0: the graph is REFLECTED across the midline. For sine,
      the graph starts at midline FALLING; for cosine, the graph
      starts at MINIMUM RISING.

    • If |A| > 1: the graph is vertically stretched (amplitude larger
      than 1).

    • If 0 < |A| < 1: the graph is vertically compressed (amplitude
      smaller than 1).

  THE EXAMPLES:

    y = 3 sin x:      amplitude = 3, range [−3, 3].
    y = −2 cos x:     amplitude = 2, range [−2, 2], reflected.
    y = (1/2) sin x:  amplitude = 1/2, range [−1/2, 1/2].
    y = sin x:        amplitude = 1, range [−1, 1].

  THE GRAPHICAL EFFECT:

    Amplitude is the "vertical stretch factor." A larger amplitude
    makes the wave taller (larger vertical extent); a smaller amplitude
    makes it shorter. But the period (horizontal extent) is unaffected
    by the amplitude.

  THE VISUAL DISTINCTION:

    Amplitude affects the HEIGHT of the wave; period affects the WIDTH
    of one cycle. Do not confuse them. Amplitude is controlled by A;
    period is controlled by B.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. PERIOD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The period is the length of one complete cycle the horizontal distance over which the graph repeats.

  THE DEFINITION:

    A function f is periodic with period T if f(x + T) = f(x) for all x,
    and T is the smallest positive number with this property.

  FOR y = sin x AND y = cos x:

    Period = 2π.

    sin(x + 2π) = sin x for all x.
    cos(x + 2π) = cos x for all x.

    The graphs repeat every 2π units along the x-axis.

  FOR A GENERAL TRANSFORMATION y = A sin(B(x − C)) + D:

    Period = 2π / |B|.

    • If |B| > 1: the graph is horizontally compressed the period is
      SHORTER than 2π.

    • If 0 < |B| < 1: the graph is horizontally stretched the period
      is LONGER than 2π.

    • If B < 0: the reflection also affects the graph (see §12 on
      reflections), but the period is still 2π/|B|.

  THE EXAMPLES:

    y = sin(2x):      period = 2π/2 = π (compressed by factor 2).
    y = sin(x/2):     period = 2π/(1/2) = 4π (stretched by factor 2).
    y = cos(3x):      period = 2π/3 (compressed by factor 3).
    y = sin(πx):      period = 2π/π = 2 (compressed by factor π).

  THE GRAPHICAL EFFECT:

    Period is the "horizontal stretch factor." A shorter period means
    more cycles fit into the same horizontal space; a longer period
    means fewer cycles fit.

  THE RELATIONSHIP TO FREQUENCY:

    Frequency f = 1/Period = |B|/(2π). A larger |B| means higher
    frequency (more cycles per unit length). Angular frequency
    ω = 2πf = |B|.

    In physics, sinusoidal waves are often written as:
      y = A sin(ωt + φ),
    where ω is the angular frequency (in radians per second). The
    period of such a wave is T = 2π/ω, matching the formula above
    with B = ω.

  THE DISTINCTION FROM AMPLITUDE:

    Amplitude is the vertical property (height); period is the
    horizontal property (width). They are controlled by different
    parameters (A and B respectively) and affect the graph in
    perpendicular directions. Changing A does not change the period;
    changing B does not change the amplitude.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. THE GENERAL FORM TRANSFORMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general form of a sinusoidal function incorporates all four transformations in a single expression.

  THE GENERAL FORMS:

    y = A sin(B(x − C)) + D.
    y = A cos(B(x − C)) + D.

  THE FOUR PARAMETERS:

    A: vertical stretch/compression (amplitude = |A|).
       Negative A reflects the graph across the midline.

    B: horizontal stretch/compression (period = 2π/|B|).
       Negative B reflects the graph across the y-axis (for cosine,
       equivalent to phase shift; for sine, same effect as A → −A
       with a phase shift).

    C: horizontal shift (phase shift). The graph is shifted RIGHT by
       C (if C > 0) or LEFT by |C| (if C < 0).

    D: vertical shift. The graph is shifted UP by D (if D > 0) or DOWN
       by |D| (if D < 0). The midline becomes y = D.

  THE EFFECT OF EACH PARAMETER:

    Parameter   Effect on the graph                How to read it
    ────────────┼─────────────────────────────────┼────────────────────
    |A|         Amplitude (vertical extent)        |A|
    sign(A)     Reflection across midline          A < 0 ⇒ flipped
    2π/|B|      Period (length of one cycle)       2π/|B|
    C           Horizontal shift (right if C > 0)  Shift right by C
    D           Vertical shift (midline = D)       Midline y = D

  THE ORDER OF TRANSFORMATIONS:

    When reading y = A sin(B(x − C)) + D, the transformations act in
    this order (from inside out):

    1. Horizontal: the factor B compresses/stretches horizontally,
       and the shift C moves the graph right.
    2. Vertical: the factor A stretches/compresses vertically,
       and the shift D moves the graph up.

    In practice, the standard graphing procedure is:

    1. Identify the period 2π/|B|.
    2. Identify the phase shift C (the start of one cycle).
    3. Identify the amplitude |A|.
    4. Identify the vertical shift D (the midline).
    5. Plot the five key points of one cycle, adjusted for these values.
    6. Sketch and repeat.

  THE KEY POINT FORMULAS:

    For one cycle of y = A sin(B(x − C)) + D, the five key points
    (starting at the phase shift C) are:

      (C, D)                      [midline, start of cycle].
      (C + Period/4, D + |A|)     [maximum if A > 0, min if A < 0].
      (C + Period/2, D)           [midline, midpoint of cycle].
      (C + 3·Period/4, D − |A|)   [minimum if A > 0, max if A < 0].
      (C + Period, D)             [midline, end of cycle].

    For cosine, the pattern starts at the maximum (if A > 0) instead
    of the midline:

      (C, D + |A|)                [maximum if A > 0].
      (C + Period/4, D)           [midline].
      (C + Period/2, D − |A|)     [minimum if A > 0].
      (C + 3·Period/4, D)         [midline].
      (C + Period, D + |A|)       [maximum].

  THE IMPORTANT NOTE:

    The phase shift C is read directly from the form B(x − C). If the
    expression is written as Bx + E instead, then C = −E/B. For
    example, sin(2x − π/3) = sin(2(x − π/6)), so the phase shift is
    π/6 (not π/3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. VERTICAL SHIFT AND MIDLINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The vertical shift moves the entire graph up or down, changing the midline.

  THE RULE:

    For y = A sin(B(x − C)) + D, the midline is y = D.

    The graph oscillates between D + |A| (max) and D − |A| (min).

  THE EXAMPLE:

    y = sin x + 2.

    • Vertical shift: +2 (upward).
    • Midline: y = 2.
    • Maximum: 2 + 1 = 3.
    • Minimum: 2 − 1 = 1.
    • Range: [1, 3].
    • Amplitude: 1 (unchanged).

  THE VISUAL EFFECT:

    The entire sine wave moves up by 2 units. It now oscillates between
    y = 1 and y = 3, centered at y = 2. The shape is identical; only
    the vertical position has changed.

  THE GENERAL RANGE FORMULA:

    For y = A sin(B(x − C)) + D (or the cos version):

      Range = [D − |A|, D + |A|].

    The center of the range is the midline D; the "half-width" of the
    range is the amplitude |A|.

  THE IMPORTANT DISTINCTION:

    Vertical shift D changes the MIDLINE (and hence the range), but
    does NOT change the amplitude or period. Amplitude |A| changes
    the vertical extent around the midline, but does NOT change the
    midline itself.

  THE COMBINED EFFECT:

    The amplitude and vertical shift together determine the full
    vertical extent:

      Top of the wave:    D + |A|.
      Bottom of the wave: D − |A|.

    The midline is the average:

      Midline = (Top + Bottom)/2 = D.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. REFLECTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reflections flip the graph across the midline (vertical) or across the y-axis (horizontal).

  VERTICAL REFLECTION (A < 0):

    For y = A sin(B(x − C)) + D with A < 0: the graph is reflected
    across the midline.

    Example: y = −sin x.

    The graph starts at midline but FALLS instead of rising:
      Instead of 0 → 1 → 0 → −1 → 0,
      the pattern becomes 0 → −1 → 0 → 1 → 0.

    Example: y = −cos x.

    The graph starts at its minimum instead of its maximum:
      Instead of 1 → 0 → −1 → 0 → 1,
      the pattern becomes −1 → 0 → 1 → 0 → −1.

    The amplitude is unchanged (|A| = 1), but the graph is flipped.

  HORIZONTAL REFLECTION (B < 0):

    For y = A sin(B(x − C)) + D with B < 0: the graph is reflected
    across the y-axis (horizontal flip).

    For sine: sin(−Bx) = −sin(Bx), so a horizontal reflection of sine
    is equivalent to a vertical reflection followed by a phase shift.

    For cosine: cos(−Bx) = cos(Bx), so a horizontal reflection of
    cosine leaves the graph UNCHANGED (cosine is an even function).

  THE EQUIVALENCES:

    sin(−x) = −sin x (sine is odd: horizontal reflection = vertical
      reflection).
    cos(−x) = cos x (cosine is even: horizontal reflection = no change).

  THE IMPORTANT NOTE:

    When A < 0, the amplitude is still |A| (positive). Do not confuse
    the negative sign of A with a negative amplitude amplitude is
    always nonnegative. The negative sign indicates a reflection.

  THE GENERAL RULE:

    For y = A sin(B(x − C)) + D:

    • A > 0:  normal orientation (starts at midline rising for sine,
              starts at max falling for cosine).
    • A < 0:  reflected orientation (starts at midline falling for
              sine, starts at min rising for cosine).

    • B > 0:  normal period direction (period = 2π/B).
    • B < 0:  reflected (but the period formula uses |B|; for sine,
              the graph is equivalent to −sin(|B|x) which is a
              vertical reflection; for cosine, equivalent to
              cos(|B|x)).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. SYMMETRY OF THE GRAPHS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sine and cosine have different symmetries, reflecting their odd and even natures.

  THE SYMMETRY PROPERTIES:

    Sine (y = sin x):
      sin(−x) = −sin x.
      ODD function.
      Symmetric about the ORIGIN (a 180° rotation leaves the graph
      unchanged).

    Cosine (y = cos x):
      cos(−x) = cos x.
      EVEN function.
      Symmetric about the Y-AXIS (reflection across the y-axis leaves
      the graph unchanged).

  THE VISUAL INTERPRETATION:

    • Sine's odd symmetry: if you rotate the sine graph 180° about the
      origin, you get the same graph. Equivalently, the graph in the
      right half-plane (x > 0) is the negative of the graph in the
      left half-plane (x < 0): sin(−x) = −sin(x).

    • Cosine's even symmetry: if you reflect the cosine graph across
      the y-axis, you get the same graph. Equivalently, the graph
      for x < 0 is the mirror image of the graph for x > 0:
      cos(−x) = cos(x).

  THE ALGEBRAIC INTERPRETATION:

    The symmetry is captured by the identities:
      sin(−x) = −sin x  (odd).
      cos(−x) = cos x   (even).

    These identities hold for all real x and define the odd/even nature
    of the functions.

  THE CONNECTION TO DERIVATIVES:

    • The derivative of an odd function is even: d/dx(sin x) = cos x
      (even). ✓
    • The derivative of an even function is odd: d/dx(cos x) = −sin x
      (odd). ✓

    This is a general property: differentiating switches parity for
    sin/cos.

  THE CONNECTION TO INTEGRALS:

    • The integral of an odd function (over a symmetric interval) is
      zero: ∫₋ₐᵃ sin x dx = 0.
    • The integral of an even function (over a symmetric interval) is
      twice the integral over the positive half:
      ∫₋ₐᵃ cos x dx = 2∫₀ᵃ cos x dx.

    These are useful shortcuts in integration.

  THE TRIGONOMETRIC IDENTITY CONNECTION:

    The odd/even properties of sine and cosine are fundamental to the
    angle addition formulas (sin(a + b) = sin a cos b + cos a sin b,
    etc.) and to the double-angle identities (sin 2x = 2 sin x cos x,
    etc.).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. WORKED EXAMPLE 1 BASIC SINE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sketching y = sin x for one full cycle.

  THE FUNCTION: y = sin x.

  THE FIVE KEY POINTS:

    (0, 0), (π/2, 1), (π, 0), (3π/2, −1), (2π, 0).

  THE SKETCH:

    1. Plot the five points.
    2. Draw a smooth wave through them: rising from (0, 0) to (π/2, 1),
       descending through (π, 0) to (3π/2, −1), rising back to (2π, 0).
    3. Repeat the pattern to the left and right for additional cycles.

  THE KEY PROPERTIES:

    Domain: (−∞, ∞).
    Range: [−1, 1].
    Amplitude: 1.
    Period: 2π.
    Midline: y = 0.
    Starting point: (0, 0) rising.
    Symmetry: origin.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. WORKED EXAMPLE 2 BASIC COSINE GRAPH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sketching y = cos x for one full cycle.

  THE FUNCTION: y = cos x.

  THE FIVE KEY POINTS:

    (0, 1), (π/2, 0), (π, −1), (3π/2, 0), (2π, 1).

  THE SKETCH:

    1. Plot the five points.
    2. Draw a smooth wave through them: descending from (0, 1) to
       (π/2, 0), continuing to (π, −1), rising through (3π/2, 0) back
       to (2π, 1).
    3. Repeat the pattern to the left and right.

  THE KEY PROPERTIES:

    Domain: (−∞, ∞).
    Range: [−1, 1].
    Amplitude: 1.
    Period: 2π.
    Midline: y = 0.
    Starting point: (0, 1) falling.
    Symmetry: y-axis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

16. WORKED EXAMPLE 3 TRANSFORMED SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete analysis of y = 2 sin(3x) + 1.

  THE FUNCTION: y = 2 sin(3x) + 1.

  STEP 1 IDENTIFY THE PARAMETERS.

    A = 2, B = 3, C = 0, D = 1.

  STEP 2 AMPLITUDE AND REFLECTION.

    Amplitude = |A| = 2.
    A > 0, so no reflection (starts at midline rising).

  STEP 3 PERIOD.

    Period = 2π/|B| = 2π/3.

  STEP 4 PHASE SHIFT.

    C = 0, so no horizontal shift.

  STEP 5 MIDLINE AND RANGE.

    Midline: y = D = 1.
    Range: [D − |A|, D + |A|] = [1 − 2, 1 + 2] = [−1, 3].

  STEP 6 FIVE KEY POINTS.

    Starting at x = 0 (since C = 0):

      Start (midline):        (0, 1).
      Quarter-period (max):   (0 + (2π/3)/4, 1 + 2) = (π/6, 3).
      Half-period (midline):  (0 + (2π/3)/2, 1) = (π/3, 1).
      Three-quarter (min):    (0 + 3(2π/3)/4, 1 − 2) = (π/2, −1).
      Full period (midline):  (0 + 2π/3, 1) = (2π/3, 1).

  STEP 7 THE SKETCH.

    The graph is a sine wave with:
      • Amplitude 2 (oscillates from 1 up to 3 and down to −1).
      • Period 2π/3 (faster oscillation).
      • Midline y = 1 (shifted up by 1).
      • Starting point (0, 1) rising.

    One cycle fits in [0, 2π/3]. Repeating to the left and right gives
    the full graph.

  THE KEY OBSERVATION:

    The frequency is higher (period shorter than 2π), the wave is
    taller (amplitude 2 vs. 1), and the midline is higher (y = 1 vs.
    y = 0). But the basic sinusoidal shape is unchanged.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17. WORKED EXAMPLE 4 TRANSFORMED COSINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A complete analysis of y = 3 cos(2(x − π/4)) − 1.

  THE FUNCTION: y = 3 cos(2(x − π/4)) − 1.

  STEP 1 IDENTIFY THE PARAMETERS.

    A = 3, B = 2, C = π/4, D = −1.

  STEP 2 AMPLITUDE AND REFLECTION.

    Amplitude = |A| = 3.
    A > 0, so no reflection (starts at maximum falling).

  STEP 3 PERIOD.

    Period = 2π/|B| = 2π/2 = π.

  STEP 4 PHASE SHIFT.

    C = π/4, so the graph is shifted RIGHT by π/4.

  STEP 5 MIDLINE AND RANGE.

    Midline: y = D = −1.
    Range: [−1 − 3, −1 + 3] = [−4, 2].

  STEP 6 FIVE KEY POINTS.

    Starting at x = π/4 (since C = π/4):

      Start (max):             (π/4, −1 + 3) = (π/4, 2).
      Quarter-period (mid):    (π/4 + π/4, −1) = (π/2, −1).
      Half-period (min):       (π/4 + π/2, −1 − 3) = (3π/4, −4).
      Three-quarter (mid):     (π/4 + 3π/4, −1) = (π, −1).
      Full period (max):       (π/4 + π, −1 + 3) = (5π/4, 2).

  STEP 7 THE SKETCH.

    The graph is a cosine wave with:
      • Amplitude 3 (oscillates from −4 to 2).
      • Period π (compressed by factor 2).
      • Phase shift π/4 right (starts at x = π/4).
      • Midline y = −1 (shifted down by 1).
      • Starting point (π/4, 2) falling.

    One cycle fits in [π/4, 5π/4]. Repeating gives the full graph.

  THE KEY OBSERVATION:

    The phase shift C = π/4 moves the start of the cycle to x = π/4.
    The graph does NOT start at x = 0; instead, it starts at x = π/4
    with a maximum value of 2. This is the effect of the horizontal
    shift, combined with the vertical shift D = −1 and the amplitude
    A = 3.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

18. WORKED EXAMPLE 5 REFLECTED SINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Analysis of a sine wave with a negative amplitude.

  THE FUNCTION: y = −2 sin(x).

  STEP 1 PARAMETERS.

    A = −2, B = 1, C = 0, D = 0.

  STEP 2 AMPLITUDE AND REFLECTION.

    Amplitude = |A| = 2.
    A < 0, so the graph is REFLECTED across the midline.

  STEP 3 PERIOD.

    Period = 2π/1 = 2π.

  STEP 4 MIDLINE AND RANGE.

    Midline: y = 0.
    Range: [−2, 2].

  STEP 5 FIVE KEY POINTS.

    Because A < 0, the sine starts at midline but FALLS (instead of
    rising). The five key points become:

      Start (midline):        (0, 0).
      Quarter-period (min):   (π/2, −2)   [minimum instead of max].
      Half-period (midline):  (π, 0).
      Three-quarter (max):    (3π/2, 2)   [maximum instead of min].
      Full period (midline):  (2π, 0).

  STEP 6 THE SKETCH.

    The graph is the standard sine wave but flipped upside down across
    the midline y = 0. It falls from (0, 0) to (π/2, −2), rises to
    (π, 0), peaks at (3π/2, 2), and returns to (2π, 0).

  THE KEY OBSERVATION:

    The negative sign of A does NOT change the amplitude (still 2) or
    the period (still 2π). It only flips the graph vertically. The
    effect is equivalent to a phase shift of π (since −sin x =
    sin(x + π), and the sine wave is shifted by π, which is half a
    period the graph is inverted).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

19. WORKED EXAMPLE 6 MULTIPLE CYCLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sketching y = sin(2x) over an extended interval showing multiple cycles.

  THE FUNCTION: y = sin(2x).

  STEP 1 PARAMETERS.

    A = 1, B = 2, C = 0, D = 0.

  STEP 2 PROPERTIES.

    Amplitude: 1.
    Period: 2π/2 = π.
    Midline: y = 0.

  STEP 3 FIVE KEY POINTS OF ONE CYCLE (for x from 0 to π).

    (0, 0), (π/4, 1), (π/2, 0), (3π/4, −1), (π, 0).

  STEP 4 MULTIPLE CYCLES.

    Since the period is π, one cycle fits in [0, π]. Two cycles fit in
    [0, 2π]:

    Cycle 1: x ∈ [0, π] the five key points above.
    Cycle 2: x ∈ [π, 2π] the same five key points shifted by π.

  STEP 5 THE SKETCH.

    The graph shows a "faster" sine wave twice as many cycles in the
    same horizontal space compared to y = sin x. Over [0, 2π], there
    are two complete cycles instead of one.

  THE COMPARISON TO y = sin x:

    y = sin x:     one cycle in [0, 2π] (period 2π).
    y = sin(2x):   two cycles in [0, 2π] (period π).

    The frequency has doubled, but the amplitude and midline are
    unchanged.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

20. WORKED EXAMPLE 7 PHASE SHIFT WITH NEGATIVE SIGN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Handling a phase shift written in the form Bx + E (not B(x − C)).

  THE FUNCTION: y = sin(2x − π/3).

  STEP 1 REWRITE IN STANDARD FORM.

    y = sin(2x − π/3) = sin(2(x − π/6)).

    So B = 2, C = π/6 (not π/3!).

  THE COMMON ERROR:

    A common mistake is to read the phase shift as π/3 because the
    expression contains "−π/3." But the phase shift is C = π/6,
    because the coefficient B = 2 must be factored out.

  THE RULE:

    For y = A sin(Bx + E) + D, rewrite as y = A sin(B(x + E/B)) + D.
    Then C = −E/B.

    For y = A sin(Bx − E) + D, rewrite as y = A sin(B(x − E/B)) + D.
    Then C = E/B.

    In the example: y = sin(2x − π/3) = sin(2(x − π/6)), so C = π/6
    (shift right by π/6).

  STEP 2 PROPERTIES.

    Amplitude: 1.
    Period: 2π/2 = π.
    Phase shift: π/6 right.
    Midline: y = 0.

  STEP 3 FIVE KEY POINTS.

    Starting at x = π/6:

      Start (midline):        (π/6, 0).
      Quarter-period (max):   (π/6 + π/4, 1) = (5π/12, 1).
      Half-period (midline):  (π/6 + π/2, 0) = (2π/3, 0).
      Three-quarter (min):    (π/6 + 3π/4, −1) = (11π/12, −1).
      Full period (midline):  (π/6 + π, 0) = (7π/6, 0).

  THE LESSON:

    When reading a phase shift, ALWAYS factor out the coefficient B
    first. The phase shift is not the constant term E; it is E/B (with
    the sign adjusted). This is a common source of error in
    sinusoidal transformations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

21. THE DERIVATIVE CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative formulas for sine and cosine connect the two graphs through their slopes.

  THE DERIVATIVE RULES:

    d/dx(sin x) = cos x.
    d/dx(cos x) = −sin x.

  THE GRAPHICAL INTERPRETATION:

    • The slope of the sine graph at any point x is the cosine value
      at that point. Where cosine is positive, sine is rising; where
      cosine is negative, sine is falling; where cosine is zero, sine
      has a horizontal tangent.

    • The slope of the cosine graph at any point x is the negative
      sine value at that point. Where sine is positive, cosine is
      falling (negative slope); where sine is negative, cosine is
      rising (positive slope); where sine is zero, cosine has a
      horizontal tangent.

  THE CONSISTENCY CHECK:

    • At x = 0: sin 0 = 0 and cos 0 = 1. The sine graph has slope 1
      (rising steeply), and the cosine graph has slope 0 (flat at
      peak). Matches.

    • At x = π/2: sin(π/2) = 1 and cos(π/2) = 0. The sine graph is at
      its peak (slope 0), and the cosine graph is at its midline
      (slope −1, falling steeply). Matches.

    • At x = π: sin π = 0 and cos π = −1. The sine graph has slope −1
      (falling steeply), and the cosine graph is at its minimum
      (slope 0). Matches.

  THE CHAIN RULE VERSIONS:

    d/dx[sin(u)] = cos(u) · u'.
    d/dx[cos(u)] = −sin(u) · u'.

    For transformed sine/cosine graphs, the chain rule adds the factor
    from the inner function B(x − C).

  THE SECOND DERIVATIVE CONNECTION:

    d²/dx²(sin x) = −sin x.
    d²/dx²(cos x) = −cos x.

    The second derivative of sine is −sine, and the second derivative
    of cosine is −cosine. This is the defining property of simple
    harmonic motion: y'' = −y.

  THE HIGHER-ORDER CYCLE:

    The derivatives repeat every 4 steps:
      sin → cos → −sin → −cos → sin.
      cos → −sin → −cos → sin → cos.

    This cycle reflects the four-step rotation structure of the
    derivative operator on sinusoidal functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

22. THE INTEGRAL CONNECTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The integral formulas for sine and cosine are the reverse of the derivative formulas.

  THE INTEGRAL RULES:

    ∫ sin x dx = −cos x + C.
    ∫ cos x dx = sin x + C.

  THE INTERPRETATION:

    • Integrating sine gives negative cosine (plus constant).
    • Integrating cosine gives sine (plus constant).

    The negative sign in the first formula comes from the derivative
    of cosine being negative sine (so we need the negative sign to
    "undo" it).

  THE CHAIN RULE VERSION:

    ∫ sin(u) · u' dx = −cos(u) + C.
    ∫ cos(u) · u' dx = sin(u) + C.

    These are the u-substitution versions of the basic integrals.

  THE DEFINITE INTEGRAL CONNECTION:

    For a full period, both integrals vanish:

      ∫₀^(2π) sin x dx = 0.
      ∫₀^(2π) cos x dx = 0.

    Because sine and cosine have equal positive and negative areas
    over a full period.

    For a half-period, the integrals have specific values:

      ∫₀^π sin x dx = 2.
      ∫₀^π cos x dx = 0.

    These are the "areas under the curve" of one arch of the sine wave
    (area 2) and the full cosine cycle (net area 0).

  THE IMPORTANCE FOR PHYSICS:

    The area under a sine or cosine curve over one period is zero,
    reflecting the "no net displacement" of a full oscillation. Over
    half a period, the area is 2 (for sine) or 0 (for cosine),
    reflecting the net displacement during a half-cycle.

  THE CONNECTION TO FOURIER ANALYSIS:

    The integrals of sin and cos times other trig functions give the
    Fourier coefficients the basis of Fourier series. The orthogonality
    of sin(mx) and cos(nx) over a period is what makes Fourier
    decomposition possible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

23. REAL-WORLD APPLICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The graphs of sine and cosine model periodic phenomena across physics, engineering, and applied mathematics.

  SIMPLE HARMONIC MOTION:

    A mass on a spring, a pendulum, a vibrating guitar string all
    follow sinusoidal graphs with varying amplitude, period, and phase.

    Position: x(t) = A cos(ωt + φ).
    Velocity: v(t) = −Aω sin(ωt + φ).
    Acceleration: a(t) = −Aω² cos(ωt + φ) = −ω² x(t).

    The graphs of position, velocity, and acceleration are all
    sinusoidal, with phase relationships (velocity leads position by
    π/2; acceleration leads position by π).

  WAVES AND SOUND:

    Sound waves, light waves, water waves, electromagnetic waves all
    are sinusoidal in their basic form. The amplitude determines
    intensity (loudness of sound, brightness of light); the period
    (or frequency) determines pitch or color; the phase determines
    interference patterns.

  ALTERNATING CURRENT (AC):

    The voltage and current in electrical circuits vary sinusoidally:
      V(t) = V₀ sin(ωt + φ_V).
      I(t) = I₀ sin(ωt + φ_I).

    The phase difference between voltage and current determines power
    factor, impedance, and resonance behavior.

  CIRCULAR MOTION AND PROJECTION:

    A point moving uniformly on a circle has coordinates:
      x(t) = R cos(ωt).
      y(t) = R sin(ωt).

    These are sinusoidal graphs in time. The projection of circular
    motion onto a line produces simple harmonic motion.

  FOURIER ANALYSIS:

    Any periodic signal can be decomposed into a sum of sinusoids:
      f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)].

    The coefficients aₙ, bₙ are computed from integrals of f(t) times
    sin and cos. This is the foundation of signal processing, image
    compression (JPEG, MP3), and spectral analysis.

  THE COMMON THREAD:

    Whenever something oscillates whether mechanical, electrical,
    acoustic, or electromagnetic the graph is sinusoidal. The
    language of amplitude, period, phase, and frequency is universal
    across these applications.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

24. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  MISTAKE 1: Confusing sine and cosine starting points.
    Sine starts at (0, 0) the midline, rising. Cosine starts at
    (0, 1) the maximum, falling. Mixing them up gives the wrong
    starting position.

  MISTAKE 2: Using degrees instead of radians.
    The period 2π and the five key points (0, π/2, π, 3π/2, 2π) are
    all in RADIANS. Using degrees (360° period, 90° key points) gives
    wrong numerical values. In calculus and graphing, always use radians
    unless explicitly stated.

  MISTAKE 3: Confusing amplitude with period.
    Amplitude is the vertical extent (controlled by A); period is the
    horizontal extent (controlled by B). They are perpendicular
    properties and are computed differently.

  MISTAKE 4: Forgetting the absolute value in amplitude.
    Amplitude = |A|, not A. For y = −3 sin x, the amplitude is 3 (not
    −3). The negative sign indicates a reflection, not a negative
    amplitude.

  MISTAKE 5: Using the wrong period formula.
    Period = 2π/|B|, not 2π·B or π/|B|. For y = sin(2x), the period is
    2π/2 = π, not 2π·2 = 4π.

  MISTAKE 6: Misreading the phase shift from Bx + E form.
    For y = sin(2x − π/3), the phase shift is π/6 (not π/3), because
    the expression must first be rewritten as sin(2(x − π/6)). The
    phase shift is C = π/6, not E = π/3.

  MISTAKE 7: Forgetting the sign of the phase shift.
    For y = sin(x + π/4), the phase shift is π/4 LEFT (not right),
    because inside the function it's x + π/4 = x − (−π/4), so
    C = −π/4 (which means shift right by −π/4, i.e., left by π/4).

    A shift of x → x + c corresponds to a LEFT shift by c.
    A shift of x → x − c corresponds to a RIGHT shift by c.

  MISTAKE 8: Confusing the midline with the x-axis.
    The midline is y = D. For y = sin x + 2, the midline is y = 2,
    not y = 0. The graph oscillates around y = 2, not y = 0.

  MISTAKE 9: Forgetting to adjust the range for vertical shift.
    For y = 2 sin x + 3, the range is [1, 5] (midline 3 ± amplitude 2),
    not [−2, 2]. The vertical shift D must be included in the range
    calculation.

  MISTAKE 10: Misapplying the reflection when A < 0.
    For y = −sin x, the graph is reflected across the midline. It
    starts at (0, 0) but FALLS instead of rising. The key points are
    different from y = sin x. Confusing normal and reflected
    orientation gives wrong graphs.

  MISTAKE 11: Confusing the symmetry of sine and cosine.
    Sine is ODD (symmetric about origin); cosine is EVEN (symmetric
    about y-axis). Mixing them up leads to incorrect symmetry claims
    and wrong application of even/odd properties in integration.

  MISTAKE 12: Forgetting that cos x = sin(x + π/2) shifts LEFT.
    The identity cos x = sin(x + π/2) means cosine is sine shifted
    LEFT by π/2. But some students read "x + π/2" and think "shift
    right." The sign inside the function is opposite the direction of
    the shift (x + c means shift left; x − c means shift right).

  MISTAKE 13: Applying the derivative formulas to transformed functions
    without the Chain Rule.

    d/dx[sin(2x)] = 2 cos(2x), NOT cos(2x). The Chain Rule factor
    from the inner function must be included.

  MISTAKE 14: Misinterpreting the period formula when B is negative.
    For y = sin(−2x), the period is 2π/|−2| = π, not −π or 2π/(−2).
    The absolute value of B is used. The negative sign indicates a
    horizontal reflection (equivalent to −sin(2x) by oddness of sine).

  MISTAKE 15: Forgetting that sin²x ≠ sin(x²).
    In the context of sine graphs, sin²x = (sin x)² is the square of
    the sine function (range [0, 1], period π, different shape);
    sin(x²) is the sine of x² (much more complicated, non-periodic in
    the usual sense). These are entirely different functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

25. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  THE BASIC GRAPHS
    y = sin x: starts (0, 0), rises, period 2π, amplitude 1.
    y = cos x: starts (0, 1), falls, period 2π, amplitude 1.

  THE GENERAL FORM
    y = A sin(B(x − C)) + D.
    y = A cos(B(x − C)) + D.

  THE PARAMETER EFFECTS
    |A|:    amplitude (vertical stretch).
    sign(A): reflection across midline if A < 0.
    B:      horizontal stretch; period = 2π/|B|.
    C:      horizontal shift (right if C > 0).
    D:      vertical shift (midline y = D).

  THE KEY PROPERTIES (for y = A sin(B(x − C)) + D or cos)
    Amplitude:  |A|.
    Period:     2π/|B|.
    Midline:    y = D.
    Range:      [D − |A|, D + |A|].
    Max value:  D + |A|.
    Min value:  D − |A|.

  THE FIVE KEY POINTS (one cycle, for A > 0)

    Sine:    (C, D), (C + P/4, D + A), (C + P/2, D),
             (C + 3P/4, D − A), (C + P, D).

    Cosine:  (C, D + A), (C + P/4, D), (C + P/2, D − A),
             (C + 3P/4, D), (C + P, D + A).

    where P = period = 2π/|B|.

    For A < 0, swap the max and min roles in the key points.

  THE PHASE IDENTITIES
    cos x = sin(x + π/2)   (cosine is sine shifted left by π/2).
    sin x = cos(x − π/2)   (sine is cosine shifted right by π/2).

  THE SYMMETRY
    sin(−x) = −sin x (odd, symmetric about origin).
    cos(−x) = cos x  (even, symmetric about y-axis).

  THE DERIVATIVES
    d/dx(sin x) = cos x.
    d/dx(cos x) = −sin x.
    d²/dx²(sin x) = −sin x.
    d²/dx²(cos x) = −cos x.

  THE INTEGRALS
    ∫ sin x dx = −cos x + C.
    ∫ cos x dx = sin x + C.
    ∫₀^(2π) sin x dx = 0.
    ∫₀^(2π) cos x dx = 0.

  THE DOMAIN AND RANGE
    Domain: (−∞, ∞) for both.
    Range:  [−1, 1] for basic; [D − |A|, D + |A|] for transformed.

  THE WORKED EXAMPLES (summary)
    y = sin x:                 amplitude 1, period 2π, starts (0, 0) rising.
    y = cos x:                 amplitude 1, period 2π, starts (0, 1) falling.
    y = 2 sin(3x) + 1:         amp 2, period 2π/3, midline y = 1,
                               range [−1, 3].
    y = 3 cos(2(x − π/4)) − 1: amp 3, period π, phase π/4 right,
                               midline y = −1, range [−4, 2].
    y = −2 sin(x):             amp 2, reflected, starts (0, 0) falling.
    y = sin(2x):               amp 1, period π (two cycles in [0, 2π]).
    y = sin(2x − π/3):         phase shift π/6 (not π/3), period π.

  THE COMMON ERRORS
    Confusing sine/cosine starting points.
    Using degrees instead of radians.
    Confusing amplitude with period.
    Forgetting |A| for amplitude (negative A means reflection, not
      negative amplitude).
    Using wrong period formula (2π/|B|, not 2π·B).
    Misreading phase shift from Bx + E form (must factor out B).
    Forgetting the sign convention for phase shift (x + c = left,
      x − c = right).
    Confusing midline with x-axis.
    Forgetting to adjust range for vertical shift.
    Misapplying the reflection when A < 0.
    Confusing sine odd symmetry with cosine even symmetry.
    Forgetting the Chain Rule in derivatives of transformed functions.
    Misinterpreting the period when B is negative.
    Confusing sin²x with sin(x²).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

26. THE BIG IDEA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The graphs of sine and cosine are the fundamental sinusoidal waves
  of mathematics. They are smooth, periodic curves with domain
  (−∞, ∞), range [−1, 1], amplitude 1, and period 2π. The two differ
  only in starting position (sine at midline rising, cosine at maximum
  falling) and symmetry (sine odd, cosine even). The phase identity
  cos x = sin(x + π/2) connects them, and the general form
  y = A sin(B(x − C)) + D (or cos) incorporates all four
  transformations that generate every sinusoidal graph.

The five operational truths:

  1. The graphs are shifts of each other by π/2.
       Sine and cosine share the same wave shape; the only difference
       is where the cycle starts. Sine begins at the midline (0, 0)
       rising; cosine begins at the maximum (0, 1) falling. The
       identity cos x = sin(x + π/2) captures this horizontal shift,
       and the choice between sine and cosine is a matter of
       convenience.

  2. The general form has four transformation parameters.
       y = A sin(B(x − C)) + D (or cos). Each parameter controls one
       aspect: A sets the amplitude (|A|) and reflection (sign);
       B sets the period (2π/|B|); C sets the horizontal phase shift;
       D sets the vertical midline (y = D). Reading these parameters
       from the equation and applying them in sequence generates any
       sinusoidal graph.

  3. The five key points are the sketching skeleton.
       One cycle of a sinusoid is completely determined by five key
       points spaced by quarter-periods. For sine with A > 0:
       (C, D), (C + P/4, D + A), (C + P/2, D), (C + 3P/4, D − A),
       (C + P, D). For cosine, the pattern starts at maximum instead
       of midline. Plotting these five points and connecting them
       smoothly produces an accurate sketch.

  4. Symmetry and parity govern the derivatives and integrals.
       Sine is odd (sin(−x) = −sin x), symmetric about the origin;
       cosine is even (cos(−x) = cos x), symmetric about the y-axis.
       This parity determines the behavior of derivatives (d/dx(sin) =
       cos is even; d/dx(cos) = −sin is odd) and integrals (∫ sin
       over a symmetric interval is 0; ∫ cos over a symmetric interval
       is twice the positive half).

  5. The graphs model oscillatory phenomena universally.
       Sinusoidal graphs appear wherever something oscillates:
       simple harmonic motion, sound waves, light waves, AC current,
       circular motion, and Fourier decomposition of arbitrary
       periodic signals. The four parameters (amplitude, period,
       phase, midline) are the universal language of oscillation.

The connection to the rest of calculus:

  The chain of implications is:

    Trig definitions  →  y = sin x and y = cos x as functions.
    Graphs  →  sinusoidal waves with period 2π, amplitude 1.
    Derivatives  →  d/dx(sin) = cos, d/dx(cos) = −sin; higher-order
                    cycle every 4 derivatives.
    Integrals  →  ∫ sin = −cos + C, ∫ cos = sin + C; over a full
                  period, both integrals are 0.
    Transformations  →  general form y = A sin(B(x − C)) + D.
    Applications  →  SHM, waves, oscillations, Fourier analysis.

  The topic connects to:

    • Trigonometry: the unit circle definitions of sin and cos; the
      key angles and their values; the fundamental identity
      sin²x + cos²x = 1.

    • Differentiation: d/dx(sin x) = cos x and d/dx(cos x) = −sin x
      are the trigonometric derivatives; the Chain Rule applies to
      compositions.

    • Integration: the reverse formulas; the area under one arch of
      the sine curve is 2; the orthogonality of sin/cos over a period
      underlies Fourier series.

    • Differential equations: y'' = −y has solutions A sin x + B cos x;
      simple harmonic motion; wave equations.

    • Physics: waves, vibrations, oscillations, AC circuits,
      electromagnetic radiation all sinusoidal.

    • Signal processing: Fourier series and Fourier transforms
      decompose signals into sinusoidal components.

  The single most important formula:
    y = A sin(B(x − C)) + D  with:
      • amplitude = |A|,
      • period = 2π/|B|,
      • phase shift = C,
      • midline = D.

  The single most important discipline:
    Identify the four parameters (A, B, C, D), compute amplitude and
    period, plot the five key points of one cycle, connect smoothly,
    and repeat. Use radians, account for reflections (A < 0), read
    phase shifts correctly (factor out B), and adjust the range for
    vertical shift. Every sinusoidal graph problem reduces to this
    sequence, and every common error is a failure to follow one of
    these steps.
  `,
  examples: [
    "y = sin x: starts (0, 0), five key points (0,0), (π/2,1), (π,0), (3π/2,−1), (2π,0); amplitude 1, period 2π, midline y = 0",
    "y = cos x: starts (0, 1), five key points (0,1), (π/2,0), (π,−1), (3π/2,0), (2π,1); amplitude 1, period 2π, midline y = 0",
    "cos x = sin(x + π/2): cosine is sine shifted LEFT by π/2",
    "sin x = cos(x − π/2): sine is cosine shifted RIGHT by π/2",
    "sin(−x) = −sin x: sine is odd, symmetric about origin",
    "cos(−x) = cos x: cosine is even, symmetric about y-axis",
    "Domain of sin and cos: (−∞, ∞); range: [−1, 1]; amplitude: 1; period: 2π",
    "The five key points for y = sin x: (0,0), (π/2,1), (π,0), (3π/2,−1), (2π,0) pattern 0, 1, 0, −1, 0",
    "The five key points for y = cos x: (0,1), (π/2,0), (π,−1), (3π/2,0), (2π,1) pattern 1, 0, −1, 0, 1",
    "General form: y = A sin(B(x − C)) + D; amplitude = |A|, period = 2π/|B|, phase shift = C, midline = D",
    "y = 2 sin(3x) + 1: amplitude 2, period 2π/3, midline y = 1, range [−1, 3]; five key points (0,1), (π/6,3), (π/3,1), (π/2,−1), (2π/3,1)",
    "y = 3 cos(2(x − π/4)) − 1: amplitude 3, period π, phase shift π/4 right, midline y = −1, range [−4, 2]; five key points (π/4,2), (π/2,−1), (3π/4,−4), (π,−1), (5π/4,2)",
    "y = −2 sin x: amplitude 2, reflected across midline (starts at (0,0) falling); period 2π, midline y = 0, range [−2, 2]",
    "y = sin(2x): amplitude 1, period π (two cycles in [0, 2π]); faster oscillation than y = sin x",
    "y = sin(2x − π/3): rewrite as sin(2(x − π/6)), so phase shift is π/6 (not π/3), period π, amplitude 1",
    "y = sin x + 2: vertical shift +2, midline y = 2, range [1, 3], amplitude 1, period 2π",
    "y = −cos x: reflected cosine, starts at (0, −1) rising; amplitude 1, period 2π, midline y = 0",
    "y = cos(3x): amplitude 1, period 2π/3 (compressed by factor 3), midline y = 0",
    "y = sin(x/2): amplitude 1, period 4π (stretched by factor 2), midline y = 0",
    "The derivative connection: d/dx(sin x) = cos x means slope of sine = cosine value; d/dx(cos x) = −sin x means slope of cosine = negative sine value",
    "At x = 0: sin 0 = 0 and cos 0 = 1, so sine graph has slope 1 (rising steeply) and cosine graph has slope 0 (flat at peak)",
    "At x = π/2: sin(π/2) = 1 and cos(π/2) = 0, so sine graph is at peak (slope 0) and cosine graph has slope −1 (falling steeply)",
    "The second derivative: d²/dx²(sin x) = −sin x; d²/dx²(cos x) = −cos x; this is the SHM equation y'' = −y",
    "The four-step derivative cycle: sin → cos → −sin → −cos → sin (repeats every 4 derivatives)",
    "The integral connection: ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C",
    "Definite integrals over full period: ∫₀^(2π) sin x dx = 0; ∫₀^(2π) cos x dx = 0; over half-period ∫₀^π sin x dx = 2",
    "SHM: x(t) = A cos(ωt + φ), v(t) = −Aω sin(ωt + φ), a(t) = −Aω² cos(ωt + φ) = −ω² x(t)",
    "Waves: sound, light, water, EM waves are sinusoidal amplitude determines intensity, period/frequency determines pitch/color",
    "AC circuits: V(t) = V₀ sin(ωt + φ_V), I(t) = I₀ sin(ωt + φ_I); phase difference determines power factor",
    "Circular motion: x(t) = R cos(ωt), y(t) = R sin(ωt) projection of circular motion onto a line gives SHM",
    "Fourier series: f(t) = a₀ + Σ[aₙ cos(nωt) + bₙ sin(nωt)] any periodic signal decomposes into sinusoidal components",
    "Common error: confusing sine and cosine starting points sine starts (0, 0), cosine starts (0, 1)",
    "Common error: using degrees instead of radians period is 2π not 360, key points are π/2, π, 3π/2, 2π not 90, 180, 270, 360",
    "Common error: confusing amplitude (|A|, vertical extent) with period (2π/|B|, horizontal extent)",
    "Common error: forgetting |A| for amplitude for y = −3 sin x, amplitude is 3 (not −3); negative sign means reflection",
    "Common error: misreading phase shift from Bx + E form y = sin(2x − π/3) has phase shift π/6 (not π/3); factor out B first",
    "Common error: forgetting sign convention for phase shift x + c = left, x − c = right",
    "Common error: confusing midline with x-axis for y = sin x + 2, midline is y = 2, not y = 0",
    "Common error: forgetting to adjust range for vertical shift y = 2 sin x + 3 has range [1, 5], not [−2, 2]",
    "Common error: misapplying reflection when A < 0 y = −sin x starts at (0, 0) falling, not rising",
    "Common error: confusing sine odd symmetry with cosine even symmetry sin(−x) = −sin x (odd), cos(−x) = cos x (even)",
    "Common error: forgetting the Chain Rule for transformed functions d/dx[sin(2x)] = 2 cos(2x), not cos(2x)",
    "Common error: misinterpreting period when B is negative use |B|, not B",
    "The Big Idea: sine and cosine graphs are shifts of each other by π/2; the general form y = A sin(B(x − C)) + D has amplitude |A|, period 2π/|B|, phase shift C, midline D; five key points per cycle; odd/even symmetry; derivatives and integrals connect them; sinusoidal graphs model all oscillatory phenomena",
  ],
};

export default topic;