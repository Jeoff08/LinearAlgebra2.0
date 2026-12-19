// filename: the-sine-function-calculus.ts

const topic = {
  id: "the-sine-function-calculus",
  title: "The Sine Function A Calculus Perspective",
  summary:
    "The sine function sin x is the fundamental periodic function of calculus. Its unit-circle definition makes it the vertical coordinate of a point moving around a circle, its derivative is cos x, and its integral is −cos x + C. In calculus it is the canonical example of a periodic function, the foundation of harmonic motion (sin and cos solve y'' + y = 0), the source of the standard limit sin x / x → 1 that founds every trigonometric derivative, the prototype of the oscillatory function in Fourier series, and the vertical component of circular motion. This treatment develops the definition and unit-circle interpretation, the important values and symmetry, the two standard limits, the derivative and chain-rule extensions, the integral and its sign, the harmonic-oscillator equation y'' + y = 0, the general sinusoidal form A sin(B(x−C)) + D with its calculus profile (periodic derivative, amplitude, phase), the Taylor series, and the applications in physics and engineering.",
  details: `
The sine function sin x is the fundamental periodic function of calculus. Defined on the unit circle as the y-coordinate of a point at angle x, it oscillates between −1 and 1 with period 2π. Its derivative is cos x, its integral is −cos x + C, and its Taylor series is the source of the standard series for sin x. In calculus, sine is the canonical example of a periodic function, the vertical component of circular motion, the model for harmonic oscillation, and the basis of Fourier series. This expanded treatment develops the unit-circle definition, the standard values and identities, the two standard limits, the derivative and integral, the chain-rule extensions, the differential equation y'' + y = 0, the general sinusoidal form and its calculus profile, the Taylor series, and the applications.

  • Definition:       sin x = y-coordinate on the unit circle at angle x.
  • Domain / Range:   ℝ → [−1, 1].
  • Period:           2π;  sin(x + 2π) = sin x.
  • Symmetry:         odd;  sin(−x) = −sin x.
  • Derivative:       d/dx sin x = cos x;  d/dx sin(u) = cos(u)·u'.
  • Integral:         ∫ sin x dx = −cos x + C.
  • ODE:              (sin x)'' = −sin x;  sin x solves y'' + y = 0.
  • Standard limits:  lim(x→0) sin x / x = 1;  lim(x→0) (1 − cos x)/x = 0.
  • Series:           sin x = x − x³/3! + x⁵/5! − x⁷/7! + …

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE DEFINITION UNIT CIRCLE AND TRIANGLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two equivalent definitions:

  • RIGHT-TRIANGLE DEFINITION:
      sin θ = opposite / hypotenuse.
    Valid for acute angles (0 < θ < π/2) in a right triangle.

  • UNIT-CIRCLE DEFINITION:
      On the unit circle (center (0, 0), radius 1), the point at angle θ
      (measured counterclockwise from the positive x-axis) has coordinates
          (cos θ, sin θ).
    Thus sin θ is the y-coordinate of the point at angle θ.

The unit-circle definition extends the triangle definition to all real θ (not just acute angles) and is the calculus-relevant definition. As θ increases, the point (cos θ, sin θ) traces the unit circle counterclockwise; the y-coordinate sin θ oscillates: 0 → 1 → 0 → −1 → 0 → …, producing the sine wave.

The unit-circle definition is what makes sine periodic: after one full revolution (2π radians), the point returns to its starting position, so sin(θ + 2π) = sin θ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. STANDARD VALUES AND THE KEY POINTS OF ONE CYCLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

One full cycle of sin x on [0, 2π]:

  x        0     π/6    π/4    π/3    π/2     π    3π/2    2π
  sin x    0    1/2    √2/2   √3/2    1      0     −1      0

The five key points of the cycle:

  (0, 0),  (π/2, 1),  (π, 0),  (3π/2, −1),  (2π, 0).

The graph rises from 0 to 1 (on [0, π/2]), falls from 1 to 0 (on [π/2, π]), continues falling to −1 (on [π, 3π/2]), and rises back to 0 (on [3π/2, 2π]). The pattern repeats with period 2π.

The sine wave is smooth and continuous: no corners, no jumps, no vertical asymptotes. It is differentiable everywhere on ℝ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE TWO STANDARD LIMITS THE FOUNDATION OF TRIGONOMETRIC DERIVATIVES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Two limits are essential for differentiating any trigonometric function:

  lim(x→0) sin x / x = 1
  lim(x→0) (1 − cos x) / x = 0

The first is the fundamental trigonometric limit. It is proved by the squeeze theorem using the geometric inequality

  cos x < sin x / x < 1   for 0 < |x| < π/2,

which comes from comparing the areas of a triangle, a circular sector, and a tangent triangle in the unit circle. As x → 0, cos x → 1 and 1 → 1, so sin x / x → 1.

The second limit follows from the half-angle identity 1 − cos x = 2 sin²(x/2):

  (1 − cos x)/x = 2 sin²(x/2)/x = sin(x/2) · [sin(x/2)/(x/2)],

and as x → 0, sin(x/2) → 0 and sin(x/2)/(x/2) → 1, giving 0.

These two limits are exactly the derivatives of sin and cos at 0:

  sin'(0) = lim(h→0) sin(h)/h = 1.
  cos'(0) = lim(h→0) (cos(h) − 1)/h = 0.

They are the foundation of every trigonometric derivative, and they are the reason the derivative of sin is cos (not some multiple of cos).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. THE DERIVATIVE OF SIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The derivative of sin x is cos x:

  d/dx (sin x) = cos x.

Proof using the limit definition and the angle-addition formula:

  d/dx sin x = lim(h→0) [sin(x + h) − sin x]/h
             = lim(h→0) [sin x cos h + cos x sin h − sin x]/h
             = sin x · lim(h→0) (cos h − 1)/h + cos x · lim(h→0) sin h/h
             = sin x · 0 + cos x · 1
             = cos x.

The two standard limits of §3 are used in the penultimate step: lim (cos h − 1)/h = 0 and lim sin h/h = 1.

Higher derivatives:

  (sin x)'   = cos x
  (sin x)''  = −sin x
  (sin x)''' = −cos x
  (sin x)⁽⁴⁾ = sin x

The derivatives cycle with period 4:

  sin → cos → −sin → −cos → sin → …

This cyclic derivative structure is the analytic signature of periodicity, and it is why sin and cos solve the harmonic-oscillator equation (§7).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. THE CHAIN RULE FOR SIN(u)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the argument of sine is a function u(x), the chain rule applies:

  d/dx [sin(u(x))] = cos(u(x)) · u'(x).

The outer derivative is cos(u), evaluated at the inner function; the inner derivative is u'(x). Both factors are required.

Worked examples:

  d/dx sin(3x) = cos(3x) · 3 = 3 cos(3x).

  d/dx sin(x²) = cos(x²) · 2x = 2x cos(x²).

  d/dx sin(√x) = cos(√x) · 1/(2√x) = cos(√x)/(2√x).

  d/dx sin(e^x) = cos(e^x) · e^x = e^x cos(e^x).

  d/dx sin(ln x) = cos(ln x) · 1/x = cos(ln x)/x.

  d/dx sin(sin x) = cos(sin x) · cos x = cos x · cos(sin x).

  d/dx [sin x]² = 2 sin x · cos x = sin(2x).  (Product/chain rule.)

Forgetting the inner derivative u'(x) is the single most common error in differentiating composite sine functions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE INTEGRAL OF SIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The antiderivative of sin x is −cos x + C:

  ∫ sin x dx = −cos x + C.

The negative sign is essential: d/dx(−cos x) = −(−sin x) = sin x, whereas d/dx(cos x) = −sin x. Only the negative of cos differentiates to sin.

Worked examples:

  ∫ sin x dx = −cos x + C.
  ∫ 3 sin x dx = −3 cos x + C.
  ∫ sin(2x) dx = −(1/2) cos(2x) + C.  (Substitution u = 2x.)
  ∫ sin(kx) dx = −(1/k) cos(kx) + C.
  ∫ sin² x dx = ∫ (1 − cos 2x)/2 dx = x/2 − (sin 2x)/4 + C.  (Half-angle identity.)
  ∫ x sin x dx = −x cos x + sin x + C.  (Integration by parts: u = x, dv = sin x dx.)

Definite integrals:

  ∫ from 0 to π sin x dx = [−cos x] from 0 to π = 1 + 1 = 2.
  ∫ from 0 to 2π sin x dx = [−cos x] from 0 to 2π = −1 + 1 = 0.  (Full cycle cancels.)

The zero over a full cycle is the integral form of the odd-symmetry cancellation: the positive half-cycle and the negative half-cycle contribute equally and oppositely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. THE HARMONIC-OSCILLATOR EQUATION (sin x)'' = −sin x
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Differentiating sin x twice returns its negative:

  (sin x)'' = −sin x.

This is the simplest second-order linear differential equation:

  y'' + y = 0.

Both sin x and cos x are solutions:

  (sin x)'' + sin x = −sin x + sin x = 0.
  (cos x)'' + cos x = −cos x + cos x = 0.

The general solution is

  y = A sin x + B cos x,

or equivalently

  y = C sin(x + φ)

for suitable constants A, B, C, φ. The solution is a sinusoidal oscillation with period 2π and amplitude √(A² + B²).

The equation y'' + y = 0 is the equation of **simple harmonic motion**: a mass on a spring, a small-angle pendulum, an LC circuit, and any system with a linear restoring force. The sine (and cosine) function is the universal solution of this equation, which is why sinusoidal functions appear everywhere in physics and engineering.

With a frequency parameter ω:

  y'' + ω² y = 0   ⇒   y = A sin(ωx) + B cos(ωx) = C sin(ωx + φ),

with period 2π/ω and amplitude C = √(A² + B²). This is the general solution of the free undamped harmonic oscillator.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. THE GENERAL SINUSOIDAL FORM AND ITS CALCULUS PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The general sinusoidal function is

  y = A sin(B(x − C)) + D,

where:

  • |A| is the amplitude (half the peak-to-peak height).
  • 2π/|B| is the period.
  • C is the horizontal shift (phase shift); C > 0 shifts right.
  • D is the vertical shift (midline y = D).

The calculus profile:

  • Derivative:
      y' = A B cos(B(x − C)).
      The derivative is itself a cosine wave with the same period, amplitude |AB|,
      and midline y = 0 (not D).
  • Second derivative:
      y'' = −A B² sin(B(x − C)) = −B² (y − D).
      So y satisfies y'' = −B²(y − D).
  • Critical points:
      y' = 0 where cos(B(x − C)) = 0, i.e., B(x − C) = π/2 + nπ.
      These are the maxima and minima of the sine wave.
  • Maximum and minimum:
      y_max = D + |A|,  y_min = D − |A|.
  • Inflection points:
      y'' = 0 where sin(B(x − C)) = 0, i.e., B(x − C) = nπ.
      These are the zeros of the sine wave.
  • Average value over one period:
      The average of sin over any full period is 0, so the average of y is D.
  • Integral over one period:
      ∫ from x₀ to x₀ + 2π/|B| y dx = D · (2π/|B|).  (The sinusoid part
      integrates to 0 over a full period; only the midline contributes.)

Worked example y = 2 sin(3(x − π/4)) + 1:

  Amplitude:      |2| = 2.
  Period:         2π/3.
  Phase shift:    π/4 to the right.
  Midline:        y = 1.
  Max / min:      3 / −1.
  Derivative:     y' = 2·3·cos(3(x − π/4)) = 6 cos(3(x − π/4)).
  Second deriv:   y'' = −2·9·sin(3(x − π/4)) = −18 sin(3(x − π/4)) = −9(y − 1).
  Critical pts:   3(x − π/4) = π/2 + nπ ⇒ x = π/4 + π/6 + nπ/3.
  Inflections:    3(x − π/4) = nπ ⇒ x = π/4 + nπ/3.

The calculus profile is entirely determined by the four parameters (A, B, C, D), and every property (amplitude, period, extrema, inflection points, equation of motion) is read off from them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. TAYLOR SERIES OF SIN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Taylor series of sin x centred at 0 is

  sin x = x − x³/3! + x⁵/5! − x⁷/7! + x⁹/9! − …

       = Σ from n=0 to ∞ (−1)^n x^(2n+1) / (2n + 1)!.

The derivation uses the higher derivatives of sin at 0:

  sin 0 = 0,  sin' 0 = cos 0 = 1,  sin'' 0 = −sin 0 = 0,
  sin''' 0 = −cos 0 = −1,  sin⁽⁴⁾ 0 = sin 0 = 0,  …

The derivatives at 0 cycle through 0, 1, 0, −1, 0, 1, 0, −1, … So the Taylor series has only odd powers, with alternating signs:

  sin x = 0 + 1·x + 0·x²/2! + (−1)·x³/3! + 0·x⁴/4! + 1·x⁵/5! + …
        = x − x³/3! + x⁵/5! − …

The series converges for all real x (radius of convergence ∞). It is the basis for computing sin x numerically and for the Fourier analysis of periodic functions.

The companion series for cosine:

  cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + … = Σ from n=0 to ∞ (−1)^n x^(2n)/(2n)!.

The two series are the basis for Euler's formula e^(ix) = cos x + i sin x, which unifies the exponential and trigonometric functions in complex analysis.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. SYMMETRY AND PARITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sin is an odd function:

  sin(−x) = −sin x.

The graph is symmetric about the origin. This odd symmetry has three calculus consequences:

  • Integral over a symmetric interval:
      ∫ from −a to a sin x dx = 0.
      The negative half and positive half cancel.
  • Derivative parity:
      The derivative of an odd function is even: (sin x)' = cos x is even.
  • Fourier structure:
      Odd functions have sine series (no cosine terms).

The odd symmetry is the reason ∫ from −π to π sin x dx = 0, and the reason the derivative of sin is an even function (cos).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. APPLICATIONS IN PHYSICS AND ENGINEERING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Sine is the model for every periodic and oscillatory phenomenon:

  • SIMPLE HARMONIC MOTION:
      A mass on a spring, a pendulum (small angle), an LC circuit all
      satisfy y'' + ω²y = 0 with solution y = A sin(ωt + φ).
      Position, velocity (cos), and acceleration (−sin) oscillate with the
      same period, phase-shifted by π/2.

  • CIRCULAR MOTION:
      An object moving on a circle of radius R at angular speed ω has
      x(t) = R cos(ωt),  y(t) = R sin(ωt).
      The vertical component of circular motion is sinusoidal.
      The velocity is (−Rω sin, Rω cos) and the acceleration is
      (−Rω² cos, −Rω² sin) = −ω² (x, y), pointing toward the center
      (centripetal).

  • WAVES:
      A traveling wave is y(x, t) = A sin(kx − ωt + φ). The spatial and
      temporal variation are both sinusoidal. Sound, light, water waves,
      and seismic waves are modeled this way.

  • ALTERNATING CURRENT:
      Voltage and current in AC circuits are sinusoidal: V(t) = V₀ sin(ωt + φ).
      The RMS value V₀/√2 is the effective voltage.

  • FOURIER SERIES:
      Any periodic function (under mild conditions) can be expressed as a sum
      of sines and cosines. The sine terms are the odd part of the function.
      The Fourier coefficients are computed by definite integrals of the
      function times sin(nx) or cos(nx).

  • OPTICS AND SIGNAL PROCESSING:
      Interference and diffraction patterns are sums of sinusoidal functions.
      Fourier transforms decompose signals into sinusoidal components.

In every application, the calculus of sin its derivative cos, its integral −cos, its ODE y'' + y = 0, its Taylor series is the mathematical foundation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. WORKED EXAMPLES FULL PIPELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1 Value at a point:

  sin(π/6) = 1/2,  sin(π/4) = √2/2,  sin(π/3) = √3/2,  sin(π/2) = 1.

Problem 2 Derivative:

  d/dx sin x = cos x.
  d/dx sin(5x) = 5 cos(5x).
  d/dx sin(x²) = 2x cos(x²).
  d/dx sin(3x + π/4) = 3 cos(3x + π/4).

Problem 3 Higher derivatives:

  f(x) = sin x: f' = cos x, f'' = −sin x, f''' = −cos x, f⁽⁴⁾ = sin x.
  f(x) = sin(2x): f' = 2 cos(2x), f'' = −4 sin(2x), f''' = −8 cos(2x).

Problem 4 Integral:

  ∫ sin x dx = −cos x + C.
  ∫ from 0 to π sin x dx = 2.
  ∫ from 0 to 2π sin x dx = 0.
  ∫ sin(3x) dx = −(1/3) cos(3x) + C.
  ∫ x sin x dx = −x cos x + sin x + C.  (Integration by parts.)

Problem 5 General sinusoidal form:

  y = 3 sin(2(x − π/3)) + 4.
  Amplitude: 3.  Period: π.  Phase shift: π/3 right.  Midline: y = 4.
  Max: 7.  Min: 1.
  Derivative: y' = 6 cos(2(x − π/3)).
  Second derivative: y'' = −12 sin(2(x − π/3)) = −4(y − 4).

Problem 6 Harmonic oscillator:

  Solve y'' + 9y = 0, y(0) = 2, y'(0) = 0.
  General solution: y = A sin(3x) + B cos(3x).
  y(0) = B = 2.
  y'(0) = 3A = 0 ⇒ A = 0.
  Solution: y = 2 cos(3x).
  (Equivalently, y = 2 sin(3x + π/2) the phase-shift form.)

Problem 7 Taylor approximation:

  Approximate sin(0.1) using the first two terms of the Taylor series.
  sin(0.1) ≈ 0.1 − 0.1³/3! = 0.1 − 0.001/6 ≈ 0.1 − 0.0001667 = 0.0998333.
  Actual sin(0.1) ≈ 0.0998334.  Accurate to seven decimal places.

Problem 8 Area under one arch:

  Area under y = sin x from 0 to π = ∫ from 0 to π sin x dx = 2.
  (The area is exactly 2 square units, independent of π a classic result.)

Problem 9 Average value:

  Average of sin x on [0, π] = (1/π) ∫ from 0 to π sin x dx = 2/π.
  Average of sin x on [0, 2π] = (1/(2π)) ∫ from 0 to 2π sin x dx = 0.
  (Over a full cycle the average is 0; over a half-cycle it is 2/π.)

Problem 10 Circular motion:

  Position: r(t) = (cos t, sin t).
  Velocity: v(t) = (−sin t, cos t).
  Speed: |v| = √(sin²t + cos²t) = 1.
  Acceleration: a(t) = (−cos t, −sin t) = −r(t) (centripetal).

These examples cover the full range of sine in calculus: values, derivatives, higher derivatives, integrals, sinusoidal form, harmonic oscillator, Taylor approximation, area, average value, and circular motion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Mistake 1: Forgetting the negative sign in the integral.
    ∫ sin x dx = −cos x + C, not cos x + C.

  Mistake 2: Forgetting the chain-rule factor.
    d/dx sin(3x) = 3 cos(3x), not cos(3x).
    d/dx sin(x²) = 2x cos(x²), not cos(x²).

  Mistake 3: Confusing the derivative and the integral.
    (sin x)' = cos x (positive).
    ∫ sin x dx = −cos x + C (negative).

  Mistake 4: Forgetting the 1/k factor in ∫ sin(kx) dx.
    ∫ sin(3x) dx = −(1/3) cos(3x) + C, not −cos(3x) + C.

  Mistake 5: Confusing period and amplitude.
    Period: 2π/|B| (horizontal).
    Amplitude: |A| (vertical).

  Mistake 6: Forgetting the absolute value in the period.
    The period of sin(Bx) is 2π/|B|, not 2π/B. (The period must be positive.)

  Mistake 7: Misapplying the odd symmetry.
    sin(−x) = −sin x, so ∫ from −a to a sin x dx = 0 (only for symmetric
    intervals). For an asymmetric interval, the integral need not be zero.

  Mistake 8: Using radians and degrees interchangeably.
    In calculus, all trigonometric differentiation and integration formulas
    assume radians. Using degrees gives different numerical results.

  Mistake 9: Forgetting the midline in the average value.
    The average of y = A sin(B(x−C)) + D over one period is D, not 0.
    Only the sine part averages to 0.

  Mistake 10: Confusing sin and cos derivatives.
    (sin x)' = cos x.  (cos x)' = −sin x.  The signs are different.

  Mistake 11: Misapplying the harmonic-oscillator solution.
    y'' + ω²y = 0 has solution y = A sin(ωx) + B cos(ωx) with period 2π/ω.
    The equation y'' − ω²y = 0 has exponential solutions, not sinusoidal.

  Mistake 12: Forgetting the phase shift when writing the general solution.
    y = A sin(ωx + φ) = A sin(ω(x + φ/ω)) the shift is φ/ω, not φ.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. QUICK REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  DEFINITION
    sin θ = y-coordinate on the unit circle at angle θ.
    sin θ = opposite / hypotenuse (right triangle).

  DOMAIN AND RANGE
    Domain: ℝ = (−∞, ∞).
    Range:  [−1, 1].

  PERIOD
    2π;  sin(x + 2π) = sin x.

  SYMMETRY
    Odd;  sin(−x) = −sin x.
    ∫ from −a to a sin x dx = 0.

  STANDARD VALUES
    0 → 0,  π/6 → 1/2,  π/4 → √2/2,  π/3 → √3/2,  π/2 → 1,
    π → 0,  3π/2 → −1,  2π → 0.

  DERIVATIVE
    d/dx sin x = cos x.
    d/dx sin(u) = cos(u) · u'.
    Higher derivatives cycle: sin → cos → −sin → −cos → sin.

  INTEGRAL
    ∫ sin x dx = −cos x + C.
    ∫ sin(kx) dx = −(1/k) cos(kx) + C.
    ∫ from 0 to π sin x dx = 2.
    ∫ from 0 to 2π sin x dx = 0.
    ∫ sin² x dx = x/2 − (sin 2x)/4 + C.

  STANDARD LIMITS
    lim(x→0) sin x / x = 1.
    lim(x→0) (1 − cos x)/x = 0.

  HARMONIC OSCILLATOR
    (sin x)'' = −sin x.
    y'' + ω²y = 0  ⇒  y = A sin(ωx) + B cos(ωx) = C sin(ωx + φ).

  GENERAL SINUSOIDAL FORM
    y = A sin(B(x − C)) + D.
    Amplitude: |A|.
    Period:    2π/|B|.
    Phase shift: C (right if C > 0).
    Midline:    y = D.
    Max:        D + |A|.
    Min:        D − |A|.
    y' = AB cos(B(x − C)).
    y'' = −AB² sin(B(x − C)) = −B²(y − D).

  TAYLOR SERIES
    sin x = x − x³/3! + x⁵/5! − x⁷/7! + …
          = Σ from n=0 to ∞ (−1)^n x^(2n+1)/(2n+1)!.

  APPLICATIONS
    Simple harmonic motion, circular motion, waves, alternating current,
    Fourier series, optics, signal processing.

  WORKED EXAMPLE RESULTS
    sin(π/6) = 1/2;  sin(π/4) = √2/2;  sin(π/3) = √3/2;  sin(π/2) = 1.
    d/dx sin(3x) = 3 cos(3x);  d/dx sin(x²) = 2x cos(x²).
    ∫ from 0 to π sin x dx = 2;  ∫ from 0 to 2π sin x dx = 0.
    y = 3 sin(2(x − π/3)) + 4: amplitude 3, period π, midline 4, max 7, min 1.
    y'' + 9y = 0, y(0) = 2, y'(0) = 0 ⇒ y = 2 cos(3x).
    Taylor: sin(0.1) ≈ 0.0998333 (accurate to seven decimals).
    Circular motion: r = (cos t, sin t), v = (−sin t, cos t), a = −r.

  COMMON MISTAKES
    Forgetting the negative sign in ∫ sin; forgetting the chain-rule factor;
    confusing derivative and integral signs; forgetting 1/k; confusing period
    and amplitude; forgetting the absolute value in the period; misapplying
    odd symmetry; using degrees instead of radians; forgetting the midline in
    the average value; confusing sin' and cos'; misapplying the harmonic-
    oscillator equation; forgetting the phase-shift factor.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

15. THE BIG IDEA (RESTATED FOR CALCULUS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The sine function is the canonical periodic function of calculus. Its
  unit-circle definition gives it period 2π and range [−1, 1]; its derivative
  is cos x, obtained from the standard limit sin x / x → 1; its integral is
  −cos x + C; its second derivative is −sin x, making it (with cos) the
  solution of the harmonic-oscillator equation y'' + y = 0; and its Taylor
  series is the basis for numerical computation and Fourier analysis.

The five operational truths:

  1. The unit-circle definition makes sine periodic and calculus-friendly.
       sin θ is the y-coordinate of the point at angle θ on the unit circle.
       This extends the triangle definition to all real θ and immediately gives
       period 2π and odd symmetry. All calculus of sine is built on this
       definition.

  2. The derivative is cos x, and the foundation is sin x / x → 1.
       The chain rule for sin(u) is cos(u)·u'. Higher derivatives cycle with
       period 4, which is the analytic signature of periodicity. Every
       trigonometric derivative ultimately rests on the two standard limits
       lim sin x / x = 1 and lim (1 − cos x)/x = 0.

  3. The integral is −cos x + C, and the sign is essential.
       Only the negative of cos differentiates to sin. The definite integral
       over a full period is 0 (odd-symmetry cancellation), while the integral
       over a half-period is 2 (the area under one arch). The average over a
       full period is 0; over a half-period it is 2/π.

  4. Sin solves the harmonic-oscillator equation y'' + y = 0.
       This is why sine (and cosine) models every linear restoring-force system:
       mass on a spring, small-angle pendulum, LC circuit. The general solution
       y = A sin(ωx) + B cos(ωx) = C sin(ωx + φ) has period 2π/ω and amplitude C.

  5. The general sinusoidal form A sin(B(x−C)) + D has a complete calculus profile.
       Amplitude |A|, period 2π/|B|, phase shift C, midline D. Its derivative
       is AB cos(B(x−C)), and its second derivative satisfies y'' = −B²(y−D).
       Every property of the sinusoid extrema, inflection points, average
       value, ODE is read off from the four parameters.

The sine function is the first periodic function of calculus and the model for
every oscillatory phenomenon. Master the unit-circle definition, the two
standard limits, the derivative cos x, the integral −cos x + C, the harmonic-
oscillator equation, and the general sinusoidal form, and every trigonometric
problem from differentiation to integration to differential equations to
Fourier analysis becomes a systematic application of these five structures.
  `,
  examples: [
    "Unit circle: sin θ = y-coordinate at angle θ;  sin(x + 2π) = sin x",
    "Standard values: sin 0 = 0, sin(π/6) = 1/2, sin(π/4) = √2/2, sin(π/3) = √3/2, sin(π/2) = 1, sin π = 0, sin(3π/2) = −1, sin(2π) = 0",
    "Standard limits: lim(x→0) sin x / x = 1;  lim(x→0) (1 − cos x)/x = 0",
    "Derivative: d/dx sin x = cos x;  higher derivatives cycle sin → cos → −sin → −cos → sin",
    "Chain rule: d/dx sin(3x) = 3 cos(3x);  d/dx sin(x²) = 2x cos(x²)",
    "Chain rule: d/dx sin(√x) = cos(√x)/(2√x);  d/dx sin(e^x) = e^x cos(e^x)",
    "Integral: ∫ sin x dx = −cos x + C (negative sign essential)",
    "Integral: ∫ sin(3x) dx = −(1/3) cos(3x) + C",
    "Integral: ∫ sin² x dx = x/2 − (sin 2x)/4 + C (half-angle identity)",
    "Integration by parts: ∫ x sin x dx = −x cos x + sin x + C",
    "Definite integrals: ∫ from 0 to π sin x dx = 2;  ∫ from 0 to 2π sin x dx = 0",
    "Odd symmetry: sin(−x) = −sin x;  ∫ from −a to a sin x dx = 0",
    "Harmonic oscillator: (sin x)'' = −sin x;  sin x solves y'' + y = 0",
    "Harmonic oscillator solution: y'' + 9y = 0, y(0) = 2, y'(0) = 0 ⇒ y = 2 cos(3x)",
    "General form: y = A sin(B(x − C)) + D; amplitude |A|, period 2π/|B|, phase shift C, midline D, max D + |A|, min D − |A|",
    "Calculus profile: y' = AB cos(B(x − C));  y'' = −B²(y − D)",
    "Worked: y = 3 sin(2(x − π/3)) + 4 ⇒ amplitude 3, period π, phase π/3 right, midline 4, max 7, min 1, y' = 6 cos(2(x − π/3))",
    "Taylor series: sin x = x − x³/3! + x⁵/5! − x⁷/7! + …",
    "Taylor approximation: sin(0.1) ≈ 0.1 − 0.001/6 ≈ 0.0998333 (actual 0.0998334)",
    "Average value: on [0, π] it is 2/π; on [0, 2π] it is 0",
    "Circular motion: r = (cos t, sin t), v = (−sin t, cos t), speed 1, a = −r (centripetal)",
    "Waves: y(x, t) = A sin(kx − ωt + φ) traveling sinusoidal wave",
    "AC circuits: V(t) = V₀ sin(ωt + φ); RMS value V₀/√2",
    "Fourier series: periodic functions are sums of sines and cosines; sine terms are the odd part",
    "Common error: forgetting the negative sign ∫ sin x dx = −cos x + C, not cos x + C",
    "Common error: forgetting the chain-rule factor d/dx sin(3x) = 3 cos(3x), not cos(3x)",
    "Common error: forgetting 1/k in ∫ sin(kx) dx it is −(1/k) cos(kx) + C",
    "Common error: confusing period 2π/|B| with amplitude |A| they are horizontal and vertical",
    "Common error: forgetting the absolute value in the period 2π/|B|, not 2π/B",
    "Common error: using degrees in calculus all formulas assume radians",
    "Common error: forgetting the midline D in the average value over one period",
    "Common error: confusing (sin x)' = cos x with (cos x)' = −sin x",
    "Common error: misapplying the harmonic-oscillator equation y'' + ω²y = 0 is sinusoidal; y'' − ω²y = 0 is exponential",
    "Common error: forgetting the phase-shift factor y = A sin(ωx + φ) has shift φ/ω, not φ",
  ],
};

export default topic;